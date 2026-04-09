from pydantic import BaseModel


class VehicleBase(BaseModel):
    make: str
    model: str
    year: int
    vehicle_multiplier: float


class VehicleCreate(VehicleBase):
    pass


class Vehicle(VehicleBase):
    id: int

    class Config:
        orm_mode = True
