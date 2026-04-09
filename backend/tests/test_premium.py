from app.services.premium_calculator import calculate_premium

default_base_rate = 500.0

def test_calculate_premium():
    """Test case for calculating premium with valid inputs."""
    ncb_percentage = 0.2
    vehicle_multiplier = 1.0
    expected_premium = 400.0
    assert (
        calculate_premium(default_base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )

def test_calculate_premium_with_max_ncb():
    """Test case for calculating premium with maximum NCB."""
    ncb_percentage = 0.5
    vehicle_multiplier = 1.0
    expected_premium = 250.0
    assert (
        calculate_premium(default_base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )

def test_calculate_premium_with_capped_ncb():
    """Test case for calculating premium with NCB greater than the cap."""
    ncb_percentage = 0.6
    vehicle_multiplier = 1.0
    expected_premium = 250.0
    assert (
        calculate_premium(default_base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )

def test_calculate_premium_with_min_vehicle_multiplier():
    """Test case for calculating premium with minimum vehicle multiplier."""
    ncb_percentage = 0.2
    vehicle_multiplier = 0.8
    expected_premium = 320.0
    assert (
        calculate_premium(default_base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )

def test_calculate_premium_with_max_vehicle_multiplier():
    """Test case for calculating premium with maximum vehicle multiplier."""
    ncb_percentage = 0.2
    vehicle_multiplier = 1.6
    expected_premium = 640.0
    assert (
        calculate_premium(default_base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )

def test_calculate_premium_with_zero_base_rate():
    """Test case for calculating premium with zero base rate."""
    base_rate = 0.0
    ncb_percentage = 0.2
    vehicle_multiplier = 1.0
    expected_premium = 0.0
    assert (
        calculate_premium(base_rate, ncb_percentage, vehicle_multiplier)
        == expected_premium
    )
