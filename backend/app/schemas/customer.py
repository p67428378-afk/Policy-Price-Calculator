from pydantic import BaseModel


class CustomerBase(BaseModel):
    first_name: str
    last_name: str
    email: str
    phone_number: str


class CustomerCreate(CustomerBase):
    pass


class Customer(CustomerBase):
    id: int

    class Config:
        orm_mode = True
