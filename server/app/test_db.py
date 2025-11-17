from pymongo import MongoClient

MONGO_URI= "mongodb://onyekachukwuorji8112_db_user:orji2002@cluster0.oywxt0j.mongodb.net/shoper?retryWrites=true&w=majority"

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)  # 5 seconds timeout

try:
    print(client.list_database_names())
    print("MongoDB connection successful ✅")
except Exception as e:
    print("MongoDB connection failed ❌", e)
