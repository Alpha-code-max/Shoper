from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from datetime import datetime

from app.core.database import get_expenses_collection

router = APIRouter(tags=["Expenses"])


# -----------------------------
# 🧩 Pydantic Models
# -----------------------------
class ExpenseCreate(BaseModel):
    title: str
    amount: float
    category: str
    description: str | None = None


class ExpenseResponse(BaseModel):
    id: str
    title: str
    amount: float
    category: str
    description: str | None
    created_at: datetime


# -----------------------------
# ➕ Create Expense
# -----------------------------
@router.post("/", response_model=ExpenseResponse)
async def create_expense(expense: ExpenseCreate):
    expenses_collection = get_expenses_collection()

    expense_dict = expense.dict()
    expense_dict["created_at"] = datetime.utcnow()

    result = await expenses_collection.insert_one(expense_dict)
    created = await expenses_collection.find_one({"_id": result.inserted_id})

    created["id"] = str(created["_id"])
    return created


# -----------------------------
# 🔍 Get One Expense
# -----------------------------
@router.get("/{expense_id}", response_model=ExpenseResponse)
async def get_expense(expense_id: str):
    expenses_collection = get_expenses_collection()
    expense = await expenses_collection.find_one({"_id": ObjectId(expense_id)})

    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")

    expense["id"] = str(expense["_id"])
    return expense


# -----------------------------
# ✏️ Update Expense
# -----------------------------
@router.put("/{expense_id}", response_model=ExpenseResponse)
async def update_expense(expense_id: str, expense: ExpenseCreate):
    expenses_collection = get_expenses_collection()

    result = await expenses_collection.update_one(
        {"_id": ObjectId(expense_id)},
        {"$set": expense.dict()}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Expense not found")

    updated = await expenses_collection.find_one({"_id": ObjectId(expense_id)})
    updated["id"] = str(updated["_id"])
    return updated


# -----------------------------
# 📜 Get All Expenses
# -----------------------------
@router.get("/", response_model=list[ExpenseResponse])
async def get_all_expenses():
    expenses_collection = get_expenses_collection()
    cursor = expenses_collection.find().sort("created_at", -1)

    expenses = []
    async for expense in cursor:
        expense["id"] = str(expense["_id"])
        expenses.append(expense)

    return expenses


# -----------------------------
# ❌ Delete Expense
# -----------------------------
@router.delete("/{expense_id}")
async def delete_expense(expense_id: str):
    expenses_collection = get_expenses_collection()

    result = await expenses_collection.delete_one({"_id": ObjectId(expense_id)})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Expense not found")

    return {"message": "Expense deleted successfully"}
