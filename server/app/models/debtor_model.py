from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class DebtorBase(BaseModel):
    name: str
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    amount_owed: float


class DebtorCreate(DebtorBase):
    sale_id: str  # link each debtor to a sale


class DebtorUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    amount_owed: Optional[float] = None


class DebtorResponse(DebtorBase):
    id: str
    sale_id: str
    created_at: datetime
