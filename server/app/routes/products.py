from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from bson import ObjectId
from datetime import datetime
from typing import Optional, List
from app.core.database import get_products_collection

router = APIRouter(tags=["Products"])


# -----------------------------
# Pydantic models
# -----------------------------
class ProductCreate(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    quantity: int
    category: Optional[str] = None


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    quantity: Optional[int] = None
    category: Optional[str] = None


class ProductResponse(BaseModel):
    id: str
    name: str
    description: Optional[str] = None
    price: float
    quantity: int
    category: Optional[str] = None
    created_at: str


# -----------------------------
# CRUD Routes
# -----------------------------
@router.post("/", response_model=ProductResponse)
async def create_product(product: ProductCreate):
    collection = get_products_collection()

    product_dict = product.dict()
    product_dict["created_at"] = datetime.utcnow().isoformat()

    result = await collection.insert_one(product_dict)
    created = await collection.find_one({"_id": result.inserted_id})

    created["id"] = str(created["_id"])
    return created


@router.get("/", response_model=List[ProductResponse])
async def get_all_products():
    collection = get_products_collection()
    products = await collection.find().to_list(length=None)

    for product in products:
        product["id"] = str(product["_id"])
    return products


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(product_id: str):
    collection = get_products_collection()
    product = await collection.find_one({"_id": ObjectId(product_id)})

    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    product["id"] = str(product["_id"])
    return product


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(product_id: str, product: ProductUpdate):
    collection = get_products_collection()

    update_data = product.dict(exclude_unset=True)
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")

    result = await collection.update_one(
        {"_id": ObjectId(product_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    updated = await collection.find_one({"_id": ObjectId(product_id)})
    updated["id"] = str(updated["_id"])
    return updated


@router.delete("/{product_id}")
async def delete_product(product_id: str):
    collection = get_products_collection()
    result = await collection.delete_one({"_id": ObjectId(product_id)})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    return {"message": "Product deleted successfully"}
