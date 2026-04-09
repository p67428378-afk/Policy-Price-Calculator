from sqlalchemy import Column, Integer, String, Float

from app.db.base import Base


class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    make = Column(String, index=True)
    model = Column(String, index=True)
    year = Column(Integer)
    vehicle_multiplier = Column(Float, default=1.0)
