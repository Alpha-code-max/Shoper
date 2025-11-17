from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional, Literal

class SaleBase(BaseModel):
    product_id: str
    buyer_name: str                # 👈 the person buying
    quantity: int
    price: float
    amount_paid: float = 0.0

class SaleCreate(SaleBase):
    pass

class SaleUpdate(BaseModel):
    quantity: Optional[int]
    price: Optional[float]
    amount_paid: Optional[float]

class SaleResponse(SaleBase):
    id: str
    created_at: datetime
    status: Literal["fully_paid", "partially_paid", "not_paid"]
    unpaid_amount: float = 0.0

    @field_validator("status", mode="before")
    @classmethod
    def compute_status(cls, v, values):
        total = values.get("price", 0) * values.get("quantity", 0)
        paid = values.get("amount_paid", 0)
        if paid >= total:
            return "fully_paid"
        elif 0 < paid < total:
            return "partially_paid"
        else:
            return "not_paid"

    @field_validator("unpaid_amount", mode="before")
    @classmethod
    def compute_unpaid(cls, v, values):
        total = values.get("price", 0) * values.get("quantity", 0)
        paid = values.get("amount_paid", 0)
        return max(total - paid, 0)
