from fastapi import APIRouter

from app.schemas.policy import PremiumCalculationRequest, PremiumCalculationResponse
from app.services.premium_calculator import calculate_premium

router = APIRouter()


@router.post("/calculate-premium", response_model=PremiumCalculationResponse)
def calculate_premium_endpoint(request: PremiumCalculationRequest):
    """
    Calculates the insurance premium based on the provided data.
    """
    premium = calculate_premium(
        base_rate=request.base_rate,
        ncb_percentage=request.ncb_percentage,
        vehicle_multiplier=request.vehicle_multiplier,
    )
    return {"calculated_premium": premium, "currency": "USD"}
