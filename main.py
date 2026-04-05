from fastapi import FastAPI, Depends, Request, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import engine, get_db
from auth import hash_password, verify_password, create_access_token, decode_access_token
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# Re-create tables
models.Base.metadata.create_all(bind=engine)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="QuickBite API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, change to specifically allow localhost:5173
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

import os
os.makedirs("static", exist_ok=True)
os.makedirs("templates", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

# Frontend Template Routes
@app.get("/")
async def read_root(request: Request):
    return templates.TemplateResponse(request=request, name="index.html")

@app.get("/index.html")
async def read_index(request: Request):
    return templates.TemplateResponse(request=request, name="index.html")

@app.get("/menu.html")
async def read_menu(request: Request):
    return templates.TemplateResponse(request=request, name="menu.html")

@app.get("/about.html")
async def read_about(request: Request):
    return templates.TemplateResponse(request=request, name="about.html")

@app.get("/contact.html")
async def read_contact(request: Request):
    return templates.TemplateResponse(request=request, name="contact.html")

# Backend API Routes
@app.get("/api/restaurants", response_model=List[schemas.RestaurantSchema])
def get_restaurants(db: Session = Depends(get_db)):
    return db.query(models.Restaurant).all()

@app.get("/api/restaurants/{restaurant_id}", response_model=schemas.RestaurantDetailSchema)
def get_restaurant(restaurant_id: int, db: Session = Depends(get_db)):
    restaurant = db.query(models.Restaurant).filter(models.Restaurant.id == restaurant_id).first()
    if not restaurant:
        raise HTTPException(status_code=404, detail="Restaurant not found")
    return restaurant

@app.get("/api/menu-items", response_model=List[schemas.MenuItemSchema])
def get_menu_items(db: Session = Depends(get_db)):
    items = db.query(models.MenuItem).all()
    return items

@app.post("/api/orders", response_model=schemas.OrderSchema)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    db_order = models.Order(
        customer_name=order.customer_name,
        customer_phone=order.customer_phone,
        customer_address=order.customer_address,
        payment_method=order.payment_method,
        total_amount=order.total_amount
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)

    for item in order.items:
        db_order_item = models.OrderItem(
            order_id=db_order.id,
            menu_item_id=item.menu_item_id,
            quantity=item.quantity,
            price=item.price
        )
        db.add(db_order_item)
    
    db.commit()
    return db_order


# ── Auth Routes ───────────────────────────────────────────────────────────────
security = HTTPBearer(auto_error=False)

@app.post("/api/register", response_model=schemas.TokenSchema)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    db_user = models.User(
        name=user.name,
        email=user.email,
        hashed_password=hash_password(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    token = create_access_token({"sub": str(db_user.id), "email": db_user.email})
    return {"access_token": token, "token_type": "bearer", "user": db_user}

@app.post("/api/login", response_model=schemas.TokenSchema)
def login(credentials: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == credentials.email).first()
    if not db_user or not verify_password(credentials.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({"sub": str(db_user.id), "email": db_user.email})
    return {"access_token": token, "token_type": "bearer", "user": db_user}

@app.get("/api/me", response_model=schemas.UserOut)
def get_me(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    payload = decode_access_token(credentials.credentials)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    user = db.query(models.User).filter(models.User.id == int(payload["sub"])).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
