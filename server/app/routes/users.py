from fastapi import APIRouter, HTTPException, status, Depends, Request
from fastapi.responses import RedirectResponse
from datetime import timedelta
from bson import ObjectId
import httpx
import os

from app.core.database import get_users_collection
from app.core.security import hash_password, verify_password, create_access_token, decode_access_token
from app.models.user_model import UserModel, user_helper
from pydantic import BaseModel
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter(tags=["Authentication"])

# -----------------------------
# Pydantic models
# -----------------------------
class RegisterUser(BaseModel):
    name: str
    username: str
    email: str
    password: str

class LoginUser(BaseModel):
    username: str
    password: str

# -----------------------------
# Classic register/login
# -----------------------------
@router.post("/register")
async def register_user(user: RegisterUser):
    users_collection = get_users_collection()
    existing = await users_collection.find_one({"email": user.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_pwd = hash_password(user.password)
    new_user = UserModel(user.name, user.username, user.email, hashed_pwd)
    result = await users_collection.insert_one(new_user.to_dict())
    created_user = await users_collection.find_one({"_id": result.inserted_id})

    return {"message": "User registered successfully", "user": user_helper(created_user)}


@router.post("/login")
async def login_user(data: LoginUser):
    users_collection = get_users_collection()
    
    # Find user by username
    user_in_db = await users_collection.find_one({"username": data.username})
    
    if not user_in_db:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username"
        )
    
    # Verify password
    if not verify_password(data.password, user_in_db["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid password"
        )
    
    # Create JWT token
    access_token_expires = timedelta(minutes=60)
    access_token = create_access_token(
        data={"sub": str(user_in_db["_id"])},
        expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_helper(user_in_db)
    }
# -----------------------------
# Facebook OAuth login
# -----------------------------
FACEBOOK_CLIENT_ID = os.getenv("FACEBOOK_CLIENT_ID")
FACEBOOK_CLIENT_SECRET = os.getenv("FACEBOOK_CLIENT_SECRET")
FACEBOOK_REDIRECT_URI = os.getenv("FACEBOOK_REDIRECT_URI")

@router.get("/facebook/login")
async def facebook_login():
    """
    Redirect user to Facebook OAuth login.
    """
    fb_auth_url = (
        f"https://www.facebook.com/v17.0/dialog/oauth"
        f"?client_id={FACEBOOK_CLIENT_ID}"
        f"&redirect_uri={FACEBOOK_REDIRECT_URI}"
        f"&state=123"  # optional: CSRF protection
        f"&scope=email"
    )
    return RedirectResponse(fb_auth_url)


@router.get("/facebook/callback")
async def facebook_callback(code: str, state: str):
    """
    Handle Facebook OAuth callback, exchange code for token, and get user info.
    """
    token_url = "https://graph.facebook.com/v17.0/oauth/access_token"
    async with httpx.AsyncClient() as client:
        token_resp = await client.get(token_url, params={
            "client_id": FACEBOOK_CLIENT_ID,
            "redirect_uri": FACEBOOK_REDIRECT_URI,
            "client_secret": FACEBOOK_CLIENT_SECRET,
            "code": code
        })
        token_data = token_resp.json()
        access_token = token_data.get("access_token")
        if not access_token:
            raise HTTPException(status_code=400, detail="Failed to get access token from Facebook")

        user_info_resp = await client.get(
            "https://graph.facebook.com/me",
            params={"fields": "id,name,email", "access_token": access_token}
        )
        fb_user = user_info_resp.json()
        email = fb_user.get("email")
        name = fb_user.get("name")
        fb_id = fb_user.get("id")

        if not email:
            raise HTTPException(status_code=400, detail="Facebook account does not provide email")

    users_collection = get_users_collection()
    user_in_db = await users_collection.find_one({"email": email})

    if not user_in_db:
        new_user = UserModel(name=name, username=fb_id, email=email, password=hash_password(fb_id))
        result = await users_collection.insert_one(new_user.to_dict())
        user_in_db = await users_collection.find_one({"_id": result.inserted_id})

    access_token = create_access_token(
        data={"sub": str(user_in_db["_id"])},
        expires_delta=timedelta(minutes=60)
    )

    return {"access_token": access_token, "token_type": "bearer", "user": user_helper(user_in_db)}

# -----------------------------
# NEW: Logout
# -----------------------------
@router.post("/logout")
async def logout_user():
    """
    For stateless JWT auth, logout is handled client-side by deleting the token.
    This endpoint exists mainly for client consistency.
    """
    return {"message": "User logged out successfully"}

# -----------------------------
# NEW: Get current user (/me)
# -----------------------------
@router.get("/me")
async def get_current_user(request: Request):
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")

    token = auth_header.split(" ")[1]
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user_id = payload.get("sub")
    users_collection = get_users_collection()
    
    try:
        user = await users_collection.find_one({"_id": ObjectId(user_id)})
    except:
        raise HTTPException(status_code=400, detail="Invalid user ID")

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {"user": user_helper(user)}