from fastapi import FastAPI
from app.routes import users, products, sales, debtors, expenses
from app.core.database import connect_to_mongo, close_mongo_connection
from app.middleware.auth_middleware import AuthMiddleware
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Shoper Backend",
    version="1.0.0",
    description="FastAPI backend with MongoDB"
)

# Add custom middleware first
app.add_middleware(AuthMiddleware)

# ✅ Add CORS middleware last (so it runs first)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://172.31.240.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(users.router, prefix="/auth", tags=["Auth"])
app.include_router(products.router, prefix="/products", tags=["Products"])
app.include_router(sales.router, prefix="/sales", tags=["Sales"])
app.include_router(debtors.router, prefix="/debtors", tags=["Debtors"])
app.include_router(expenses.router, prefix="/expenses", tags=["Expenses"])



@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

@app.get("/")
async def root():
    return {"message": "Welcome to FastAPI + MongoDB!"}
