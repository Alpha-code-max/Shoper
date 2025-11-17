from datetime import datetime, timedelta
from jose import JWTError, jwt
from passlib.context import CryptContext
import os
import bcrypt
# ======================================
# CONFIG
# ======================================
SECRET_KEY = os.getenv("SECRET_KEY", "your_secret_key")  # fallback if .env missing
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))

# ======================================
# PASSWORD CONTEXT
# ======================================
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# ======================================
# PASSWORD FUNCTIONS
# ======================================
# Hash a password
def hash_password(password: str) -> str:
    # bcrypt only supports 72 bytes max
    password = password.strip()[:72].encode("utf-8")
    hashed = bcrypt.hashpw(password, bcrypt.gensalt())
    return hashed.decode("utf-8")

# Verify a password
def verify_password(plain_password: str, hashed_password: str) -> bool:
    plain_password = plain_password.strip()[:72].encode("utf-8")
    hashed_password = hashed_password.encode("utf-8")
    return bcrypt.checkpw(plain_password, hashed_password)

# ======================================
# JWT TOKEN FUNCTIONS
# ======================================
def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    """
    Create a JWT access token.
    """
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_access_token(token: str) -> dict:
    """
    Decode a JWT access token.
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return {}
