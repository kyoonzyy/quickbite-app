from pydantic import BaseModel
from typing import List, Optional

class RestaurantBase(BaseModel):
    name: str
    cuisine: str
    rating: float
    image_url: str
    logo_url: str

class RestaurantSchema(RestaurantBase):
    id: int
    class Config:
        orm_mode = True

class MenuItemBase(BaseModel):
    name: str
    description: str
    price: float
    image_url: str
    category: str
    restaurant_id: int

class MenuItemSchema(MenuItemBase):
    id: int
    restaurant: Optional[RestaurantSchema] = None
    
    class Config:
        orm_mode = True

class RestaurantDetailSchema(RestaurantSchema):
    menu_items: List[MenuItemSchema]

class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int
    price: float

class OrderCreate(BaseModel):
    customer_name: str
    customer_phone: str
    customer_address: str
    payment_method: str
    total_amount: float
    items: List[OrderItemCreate]

class OrderSchema(OrderCreate):
    id: int
    class Config:
        orm_mode = True


# ── Auth schemas ──────────────────────────────────────────────────────────────
class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str
    class Config:
        orm_mode = True

class TokenSchema(BaseModel):
    access_token: str
    token_type: str
    user: UserOut
