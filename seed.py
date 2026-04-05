from database import engine, SessionLocal
import models
from sqlalchemy.orm import Session

# Safely recreate schema
try:
    models.Base.metadata.drop_all(bind=engine)
    models.Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Schema Recreation Info: {e}")

def seed_data():
    db = SessionLocal()
    try:
        if db.query(models.Restaurant).count() == 0:
            restaurants = [
                {
                    "name": "McDonald's", "cuisine": "Fast Food", "rating": 4.5, 
                    "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=mcdonalds.com&sz=128"
                },
                {
                    "name": "KFC", "cuisine": "Fast Food, Chicken", "rating": 4.3, 
                    "image_url": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=kfc.com&sz=128"
                },
                {
                    "name": "Domino's Pizza", "cuisine": "Pizza, Italian", "rating": 4.2, 
                    "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=dominos.co.in&sz=128"
                },
                {
                    "name": "Subway", "cuisine": "Healthy, Sandwiches", "rating": 4.6, 
                    "image_url": "https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?w=800&q=80", # Actual beautiful Unsplash sub
                    "logo_url": "https://www.google.com/s2/favicons?domain=subway.com&sz=128"
                },
                {
                    "name": "Haldiram's", "cuisine": "Indian, Sweets", "rating": 4.7, 
                    "image_url": "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=haldirams.com&sz=128"
                },
                {
                    "name": "Burger King", "cuisine": "Fast Food, Burgers", "rating": 4.4, 
                    "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=bk.com&sz=128"
                },
                {
                    "name": "Pizza Hut", "cuisine": "Pizza, Italian", "rating": 4.1, 
                    "image_url": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=pizzahut.co.in&sz=128"
                },
                {
                    "name": "Taco Bell", "cuisine": "Mexican", "rating": 4.0, 
                    "image_url": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=tacobell.com&sz=128"
                },
                {
                    "name": "Starbucks", "cuisine": "Beverages, Cafe", "rating": 4.8, 
                    "image_url": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=starbucks.in&sz=128"
                },
                {
                    "name": "Baskin Robbins", "cuisine": "Desserts, Ice Cream", "rating": 4.5, 
                    "image_url": "https://images.unsplash.com/photo-1570197781417-0cce3fbc4ee2?w=800&q=80",
                    "logo_url": "https://www.google.com/s2/favicons?domain=baskinrobbinsindia.com&sz=128"
                }
            ]

            db_rests = []
            for r in restaurants:
                db_r = models.Restaurant(**r)
                db.add(db_r)
                db_rests.append(db_r)
            db.commit()

            # INR Data Values Seed
            items = [
                {"restaurant_id": 1, "name": "Maharaja Mac", "description": "Classic beef replacement towering burger with cheese.", "price": 289.0, "category": "Burgers", "image_url": "img/foods/smash_burger.png"},
                {"restaurant_id": 1, "name": "Peri Peri Medium Fries", "description": "Golden fries with spicy peri peri seasoning.", "price": 129.0, "category": "Sides", "image_url": "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&q=80"},
                
                {"restaurant_id": 2, "name": "Zinger Burger", "description": "Signature crispy chicken fillet with spicy mayo.", "price": 219.0, "category": "Burgers", "image_url": "https://images.unsplash.com/photo-1626082895617-2c6e1cb2ad76?w=800&q=80"},
                {"restaurant_id": 2, "name": "Bucket of 8", "description": "8 pcs of signature hot and crispy chicken.", "price": 899.0, "category": "Chicken", "image_url": "https://images.unsplash.com/photo-1626082929543-6bbf20ceecf3?w=800&q=80"},

                {"restaurant_id": 3, "name": "Farmhouse Pizza", "description": "Premium veggies on an authentic Italian crust.", "price": 459.0, "category": "Pizza", "image_url": "img/foods/margherita.png"},
                {"restaurant_id": 3, "name": "Peppy Paneer", "description": "Chunky paneer with crisp capsicum and spicy red pepper.", "price": 399.0, "category": "Pizza", "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"},

                {"restaurant_id": 4, "name": "Roasted Chicken Sub", "description": "Freshly baked 6-inch bread stuffed with roasted chicken breast.", "price": 240.0, "category": "Sandwiches", "image_url": "https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?w=800&q=80"},
                {"restaurant_id": 4, "name": "Paneer Tikka Sub", "description": "Spicy Indian paneer tikka toasted to perfection.", "price": 265.0, "category": "Sandwiches", "image_url": "img/foods/paneer_sub.png"}, # Fallback handled by UI

                {"restaurant_id": 5, "name": "Chole Bhature", "description": "Spicy chickpea curry served with fried bread.", "price": 180.0, "category": "Indian", "image_url": "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80"},
                {"restaurant_id": 5, "name": "Raj Kachori", "description": "Crispy sweet and spicy chaat bowl.", "price": 140.0, "category": "Indian", "image_url": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"},
                
                {"restaurant_id": 6, "name": "Crispy Veg Double Patty", "description": "Double crunchy veg patties with cheese.", "price": 149.0, "category": "Burgers", "image_url": "img/foods/smash_burger.png"},
                
                {"restaurant_id": 7, "name": "Veggie Supreme", "description": "Black olives, capsicum, mushroom, onion, and corn.", "price": 549.0, "category": "Pizza", "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80"},
                
                {"restaurant_id": 8, "name": "Crunchy Taco Supreme", "description": "Crispy shell loaded with seasoned beef and sour cream.", "price": 115.0, "category": "Mexican", "image_url": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80"},
                
                {"restaurant_id": 9, "name": "Caramel Macchiato", "description": "Freshly steamed milk with vanilla-flavored syrup.", "price": 320.0, "category": "Beverages", "image_url": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80"},
                
                {"restaurant_id": 10, "name": "Mint Chocolate Scoop", "description": "Creamy mint ice cream with chocolate chips.", "price": 110.0, "category": "Desserts", "image_url": "https://images.unsplash.com/photo-1570197781417-0cce3fbc4ee2?w=800&q=80"},
            ]

            for item in items:
                db_item = models.MenuItem(**item)
                db.add(db_item)
            
            db.commit()
            print("Successfully seeded DB with explicit INR amounts and localized Logos!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
