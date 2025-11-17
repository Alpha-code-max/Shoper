# app/core/database.py
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
print("Loaded MONGO_URI =", MONGO_URI)


# Global variables
client = None
db = None
users_collection = None
products_collection = None
sales_collection = None
debtors_collection = None

async def connect_to_mongo():
    """Connect to MongoDB and initialize collections."""
    global client, db, users_collection, products_collection, sales_collection, debtors_collection
    client = AsyncIOMotorClient(MONGO_URI)
    db = client["shoper"]
    users_collection = db["users"]
    products_collection = db["products"]
    sales_collection = db["sales"]
    debtors_collection = db["debtors"]
    print("✅ Connected to MongoDB")

async def close_mongo_connection():
    """Close MongoDB connection."""
    global client
    if client:
        client.close()
        print("✅ MongoDB connection closed")

# -----------------------------
# Getter functions for routes
# -----------------------------
def get_users_collection():
    if users_collection is None:
        raise RuntimeError("MongoDB not connected yet. Did you call connect_to_mongo()?") 
    return users_collection
def get_products_collection():
    if db is None:
        raise RuntimeError("MongoDB not connected yet. Did you call connect_to_mongo()?") 
    return db["products"]

def get_sales_collection():
    if db is None:
        raise RuntimeError("MongoDB not connected yet.")
    return db["sales"]

def get_debtors_collection():
    if db is None:
        raise RuntimeError("MongoDB not connected yet.")
    return db["debtors"]

def get_expenses_collection():
    if db is None:
        raise RuntimeError("MongoDB not connected yet. Did you call connect_to_mongo()?") 
    return db["expenses"]
