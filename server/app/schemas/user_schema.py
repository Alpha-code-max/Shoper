# app/schemas/user_schema.py
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional

# ============================
# SCHEMAS FOR REQUESTS/RESPONSES
# ============================

class UserBase(BaseModel):
    """Base user schema shared across create/read operations."""
    name: str = Field(..., min_length=2, max_length=50)
    email: EmailStr

class UserCreate(UserBase):
    """Schema for creating a new user."""
    password: str = Field(..., min_length=6, description="User password (will be hashed)")

class UserLogin(BaseModel):
    """Schema for logging in a user."""
    email: EmailStr
    password: str

class UserResponse(UserBase):
    """Schema for returning user data in API responses."""
    id: str
    created_at: datetime

    class Config:
        orm_mode = True  # allows returning ORM/mongo dicts safely
