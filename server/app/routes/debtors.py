from fastapi import APIRouter, HTTPException
from bson import ObjectId
from datetime import datetime

from app.core.database import get_debtors_collection
from app.models.debtor_model import DebtorCreate, DebtorUpdate, DebtorResponse

router = APIRouter(tags=["Debtors"])

# ----------------------------------------
# 🧩 Utility: Convert Mongo document to dict
# ----------------------------------------
def debtor_helper(debtor) -> dict:
    return {
        "id": str(debtor["_id"]),
        "name": debtor["name"],
        "email": debtor.get("email"),
        "phone": debtor.get("phone"),
        "amount_owed": debtor["amount_owed"],
        "sale_id": debtor["sale_id"],
        "created_at": debtor["created_at"],
    }

# ----------------------------------------
# ✳️ CREATE Debtor (manually or via sale)
# ----------------------------------------
@router.post("/", response_model=DebtorResponse)
async def create_debtor(debtor: DebtorCreate):
    collection = get_debtors_collection()
    debtor_data = debtor.dict()
    debtor_data["created_at"] = datetime.utcnow()

    result = await collection.insert_one(debtor_data)
    created = await collection.find_one({"_id": result.inserted_id})
    return debtor_helper(created)

# ----------------------------------------
# 📋 READ Debtor
# ----------------------------------------
@router.get("/{debtor_id}", response_model=DebtorResponse)
async def get_debtor(debtor_id: str):
    collection = get_debtors_collection()
    debtor = await collection.find_one({"_id": ObjectId(debtor_id)})
    if not debtor:
        raise HTTPException(status_code=404, detail="Debtor not found")
    return debtor_helper(debtor)

# ----------------------------------------
# 🧾 UPDATE Debtor
# ----------------------------------------
@router.put("/{debtor_id}", response_model=DebtorResponse)
async def update_debtor(debtor_id: str, debtor: DebtorUpdate):
    collection = get_debtors_collection()
    result = await collection.update_one(
        {"_id": ObjectId(debtor_id)},
        {"$set": {k: v for k, v in debtor.dict().items() if v is not None}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Debtor not found")
    updated = await collection.find_one({"_id": ObjectId(debtor_id)})
    return debtor_helper(updated)

# ----------------------------------------
# ❌ DELETE Debtor
# ----------------------------------------
@router.delete("/{debtor_id}")
async def delete_debtor(debtor_id: str):
    collection = get_debtors_collection()
    result = await collection.delete_one({"_id": ObjectId(debtor_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Debtor not found")
    return {"message": "Debtor deleted successfully"}

# ----------------------------------------
# 🔁 AUTO-SYNC: Used by Sale route
# ----------------------------------------
async def sync_debtor_with_sale(sale_data: dict):
    """
    Automatically sync debtor records based on sale status.
    Called inside your Sale creation/update route.
    """
    collection = get_debtors_collection()

    sale_id = sale_data["id"]
    buyer_name = sale_data.get("buyer_name", "Unknown")
    amount_owed = sale_data.get("unpaid_amount", 0)
    status = sale_data.get("status")

    # If sale is fully paid → remove debtor if exists
    if status == "fully_paid":
        await collection.delete_one({"sale_id": sale_id})
        return

    # If sale is partially paid or not paid → upsert debtor
    if status in ["partially_paid", "not_paid"]:
        existing = await collection.find_one({"sale_id": sale_id})
        debtor_data = {
            "name": buyer_name,
            "email": sale_data.get("buyer_email"),
            "phone": sale_data.get("buyer_phone"),
            "amount_owed": amount_owed,
            "sale_id": sale_id,
            "created_at": datetime.utcnow(),
        }

        if existing:
            await collection.update_one({"_id": existing["_id"]}, {"$set": debtor_data})
        else:
            await collection.insert_one(debtor_data)
