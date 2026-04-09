from pydantic import BaseModel
from datetime import date


class PolicyBase(BaseModel):
    base_rate: float
    ncb_percentage: float
    calculated_premium: float
    currency: str = "USD"
    start_date: date
    end_date: date
    status: str = "Active"


class PolicyCreate(PolicyBase):
    customer_id: int
    vehicle_id: int


class Policy(PolicyBase):
    id: int
    policy_number: str
    customer_id: int
    vehicle_id: int

    class Config:
        orm_mode = True


class PremiumCalculationRequest(BaseModel):
    base_rate: float
    ncb_percentage: float
    vehicle_multiplier: float


class PremiumCalculationResponse(BaseModel):
    calculated_premium: float
    currency: str = "USD"
