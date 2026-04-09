from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship

from app.db.base import Base


class Policy(Base):
    __tablename__ = "policies"

    id = Column(Integer, primary_key=True, index=True)
    policy_number = Column(String, unique=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))
    base_rate = Column(Float)
    ncb_percentage = Column(Float)
    calculated_premium = Column(Float)
    currency = Column(String, default="USD")
    start_date = Column(Date)
    end_date = Column(Date)
    status = Column(String, default="Active")

    customer = relationship("Customer")
    vehicle = relationship("Vehicle")
