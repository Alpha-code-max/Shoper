# app/models/user_model.py
from datetime import datetime
from bson import ObjectId

# -----------------------------
# Helper function to convert MongoDB document to JSON-serializable dict
# -----------------------------
def user_helper(user: dict) -> dict:
    return {
        "id": str(user.get("_id", "")),
        "name": user.get("name", ""),
        "username": user.get("username", ""),
        "email": user.get("email", ""),
        "created_at": user.get("created_at")
    }

# -----------------------------
# User model for internal use
# -----------------------------
class UserModel:
    def __init__(
        self,
        name: str,
        username: str,
        email: str,
        password: str,
        created_at: datetime | None = None
    ):
        self.name = name
        self.username = username
        self.email = email
        self.password = password
        self.created_at = created_at or datetime.utcnow()

    def to_dict(self) -> dict:
        """Convert the UserModel instance to a dictionary for MongoDB."""
        return {
            "name": self.name,
            "username": self.username,
            "email": self.email,
            "password": self.password,
            "created_at": self.created_at
        }
