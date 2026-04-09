def calculate_premium(base_rate: float, ncb_percentage: float, vehicle_multiplier: float) -> float:
    """Calculates the insurance premium based on the base rate, NCB, and vehicle multiplier."""
    if ncb_percentage > 0.5:
        ncb_percentage = 0.5
    return base_rate * (1 - ncb_percentage) * vehicle_multiplier
