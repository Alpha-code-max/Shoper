from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from datetime import datetime

from app.core.database import get_sales_collection, get_products_collection
from app.routes.debtors import sync_debtor_with_sale

router = APIRouter(tags=["Sales"])

# -----------------------------
# 🧩 Pydantic Models
# -----------------------------
class SaleCreate(BaseModel):
    product_id: str
    quantity: int
    total_price: float
    amount_paid: float
    buyer_name: str
    buyer_email: str | None = None
    buyer_phone: str | None = None


class SaleResponse(BaseModel):
    id: str
    product_id: str
    product_name: str
    quantity: int
    total_price: float
    amount_paid: float
    unpaid_amount: float
    status: str
    buyer_name: str
    buyer_email: str | None
    buyer_phone: str | None
    created_at: datetime


# -----------------------------
# 💰 Helper Function
# -----------------------------
def calculate_sale_status(total_price: float, amount_paid: float):
    """Determine sale status and unpaid amount."""
    unpaid_amount = round(total_price - amount_paid, 2)
    if unpaid_amount <= 0:
        return "fully_paid", 0.0
    elif 0 < unpaid_amount < total_price:
        return "partially_paid", unpaid_amount
    else:
        return "not_paid", total_price


# -----------------------------
# 🧾 Create Sale
# -----------------------------
@router.post("/", response_model=SaleResponse)
async def create_sale(sale: SaleCreate):
    sales_collection = get_sales_collection()
    products_collection = get_products_collection()

    # Fetch product
    product = await products_collection.find_one({"_id": ObjectId(sale.product_id)})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Calculate unpaid + status
    status, unpaid_amount = calculate_sale_status(sale.total_price, sale.amount_paid)

    sale_dict = sale.dict()
    sale_dict["product_name"] = product["name"]
    sale_dict["unpaid_amount"] = unpaid_amount
    sale_dict["status"] = status
    sale_dict["created_at"] = datetime.utcnow()

    # Save to DB
    result = await sales_collection.insert_one(sale_dict)
    created = await sales_collection.find_one({"_id": result.inserted_id})
    created["id"] = str(created["_id"])

    # Auto-sync debtor
    await sync_debtor_with_sale(created)

    return created


# -----------------------------
# 🔍 Get Sale
# -----------------------------
@router.get("/{sale_id}", response_model=SaleResponse)
async def get_sale(sale_id: str):
    sales_collection = get_sales_collection()
    sale = await sales_collection.find_one({"_id": ObjectId(sale_id)})
    if not sale:
        raise HTTPException(status_code=404, detail="Sale not found")
    sale["id"] = str(sale["_id"])
    return sale


# -----------------------------
# ✏️ Update Sale
# -----------------------------
@router.put("/{sale_id}", response_model=SaleResponse)
async def update_sale(sale_id: str, sale: SaleCreate):
    sales_collection = get_sales_collection()
    products_collection = get_products_collection()

    # Verify product
    product = await products_collection.find_one({"_id": ObjectId(sale.product_id)})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Calculate unpaid + status
    status, unpaid_amount = calculate_sale_status(sale.total_price, sale.amount_paid)

    sale_dict = sale.dict()
    sale_dict["product_name"] = product["name"]
    sale_dict["unpaid_amount"] = unpaid_amount
    sale_dict["status"] = status

    result = await sales_collection.update_one(
        {"_id": ObjectId(sale_id)}, {"$set": sale_dict}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Sale not found")

    updated = await sales_collection.find_one({"_id": ObjectId(sale_id)})
    updated["id"] = str(updated["_id"])

    # Auto-sync debtor record
    await sync_debtor_with_sale(updated)

    return updated

# -----------------------------
# 📜 Get All Sales
# -----------------------------
@router.get("/", response_model=list[SaleResponse])
async def get_all_sales():
    sales_collection = get_sales_collection()
    sales_cursor = sales_collection.find().sort("created_at", -1)

    sales = []
    async for sale in sales_cursor:
        sale["id"] = str(sale["_id"])
        sales.append(sale)

    return sales

# -----------------------------
# ❌ Delete Sale
# -----------------------------
@router.delete("/{sale_id}")
async def delete_sale(sale_id: str):
    sales_collection = get_sales_collection()
    result = await sales_collection.delete_one({"_id": ObjectId(sale_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Sale not found")

    # Optional: remove associated debtor
    from app.core.database import get_debtors_collection
    debtors_collection = get_debtors_collection()
    await debtors_collection.delete_one({"sale_id": sale_id})

    return {"message": "Sale and associated debtor deleted successfully"}
