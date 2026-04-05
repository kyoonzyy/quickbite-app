"""
Download the 3 user-specified food images and populate all restaurants with 4-5 real menu items each.
"""
import sqlite3
import urllib.request
import os

os.makedirs('static/img/foods', exist_ok=True)

opener = urllib.request.build_opener()
opener.addheaders = [('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')]
urllib.request.install_opener(opener)

# ── Image downloads for the 3 specific items the user specified ──────────────
specific_images = {
    # Roasted Chicken Sub  – classic deli sub on wooden board (image 1)
    'roasted_chicken_sub.jpg': 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80',
    # Paneer Tikka Sub – grilled paneer sub (image 2)
    'paneer_tikka_sub.jpg': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
    # Mint Chocolate Scoop – mint ice cream (image 3)
    'mint_choc_scoop.jpg': 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&q=80',
}

for fname, url in specific_images.items():
    path = f'static/img/foods/{fname}'
    if not os.path.exists(path):
        try:
            urllib.request.urlretrieve(url, path)
            print(f'  Downloaded {fname}')
        except Exception as e:
            print(f'  FAIL {fname}: {e}')
    else:
        print(f'  Already exists: {fname}')

# ── Database updates ──────────────────────────────────────────────────────────
conn = sqlite3.connect('quickbite.db')
c = conn.cursor()

# Update the 3 specific items
specific_updates = [
    # (name_match, new_image_url)
    ("Roasted Chicken Sub", "img/foods/roasted_chicken_sub.jpg"),
    ("Paneer Tikka Sub",    "img/foods/paneer_tikka_sub.jpg"),
    ("Mint Chocolate Scoop","img/foods/mint_choc_scoop.jpg"),
]
for name, img in specific_updates:
    c.execute("UPDATE menu_items SET image_url=? WHERE name=?", (img, name))
    print(f'  Updated image for: {name}')

# ── New menu items per restaurant ─────────────────────────────────────────────
new_items = [
    # ── 1. McDonald's ──
    {"restaurant_id": 1, "name": "McAloo Tikki Burger",
     "description": "Spiced potato patty with tangy sauces on a toasted bun.",
     "price": 109.0, "category": "Burgers",
     "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"},
    {"restaurant_id": 1, "name": "6-Pc McNuggets",
     "description": "Crispy chicken nuggets served with your choice of dipping sauce.",
     "price": 199.0, "category": "Chicken",
     "image_url": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80"},
    {"restaurant_id": 1, "name": "McFlurry Oreo",
     "description": "Creamy soft-serve swirled with crushed Oreo cookie pieces.",
     "price": 159.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=800&q=80"},
    {"restaurant_id": 1, "name": "McChicken Sandwich",
     "description": "Crispy chicken fillet with shredded lettuce and creamy mayo.",
     "price": 229.0, "category": "Burgers",
     "image_url": "https://images.unsplash.com/photo-1626082929543-6bbf20ceecf3?w=800&q=80"},
    {"restaurant_id": 1, "name": "Chocolate Shake",
     "description": "Thick and creamy chocolate milkshake blended to perfection.",
     "price": 139.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80"},

    # ── 2. KFC ──
    {"restaurant_id": 2, "name": "Popcorn Chicken",
     "description": "Bite-sized crispy chicken pieces seasoned with signature spices.",
     "price": 179.0, "category": "Chicken",
     "image_url": "https://images.unsplash.com/photo-1562802378-063ec186a863?w=800&q=80"},
    {"restaurant_id": 2, "name": "Cheesy Zinger Tower",
     "description": "Zinger fillet stacked with cheese slice, hash brown & mayo.",
     "price": 289.0, "category": "Burgers",
     "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"},
    {"restaurant_id": 2, "name": "Rice & Gravy Bowl",
     "description": "Steamed rice topped with KFC's signature chicken gravy.",
     "price": 159.0, "category": "Bowls",
     "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80"},
    {"restaurant_id": 2, "name": "Krushers Choco Lava",
     "description": "Indulgent chocolate lava blended Krusher drink.",
     "price": 149.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80"},

    # ── 3. Domino's Pizza ──
    {"restaurant_id": 3, "name": "Cheese Burst Pizza",
     "description": "Crust oozing with molten cheese at every bite.",
     "price": 529.0, "category": "Pizza",
     "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80"},
    {"restaurant_id": 3, "name": "Pasta Italiana White Sauce",
     "description": "Penne pasta tossed in a creamy white garlic sauce with veggies.",
     "price": 219.0, "category": "Pasta",
     "image_url": "https://images.unsplash.com/photo-1551183053-bf91798d678a?w=800&q=80"},
    {"restaurant_id": 3, "name": "Garlic Bread Stripes",
     "description": "Crispy bread strips topped with garlic butter and herbs.",
     "price": 109.0, "category": "Sides",
     "image_url": "https://images.unsplash.com/photo-1573140247632-f8341f736fba?w=800&q=80"},
    {"restaurant_id": 3, "name": "Chicken Dominator",
     "description": "Loaded with all chicken toppings on a classic crust.",
     "price": 649.0, "category": "Pizza",
     "image_url": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80"},

    # ── 4. Subway ──
    {"restaurant_id": 4, "name": "BBQ Chicken Sub",
     "description": "Grilled chicken with smoky BBQ sauce and crunchy veggies.",
     "price": 275.0, "category": "Sandwiches",
     "image_url": "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&q=80"},
    {"restaurant_id": 4, "name": "Veggie Delite Sub",
     "description": "Fresh-loaded veggie submarine with crisp greens and sauces.",
     "price": 185.0, "category": "Sandwiches",
     "image_url": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&q=80"},
    {"restaurant_id": 4, "name": "Meatball Marinara Sub",
     "description": "Juicy meatballs in rich marinara sauce on Italian bread.",
     "price": 295.0, "category": "Sandwiches",
     "image_url": "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=800&q=80"},
    {"restaurant_id": 4, "name": "Cookies (3 Pc)",
     "description": "Soft-baked chocolate chip cookies straight from the oven.",
     "price": 99.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80"},

    # ── 5. Haldiram's ──
    {"restaurant_id": 5, "name": "Samosa (2 Pc)",
     "description": "Crispy golden pastry stuffed with spiced potato filling.",
     "price": 60.0, "category": "Snacks",
     "image_url": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"},
    {"restaurant_id": 5, "name": "Dal Makhani",
     "description": "Slow-cooked black lentils in rich butter and cream sauce.",
     "price": 220.0, "category": "Indian",
     "image_url": "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80"},
    {"restaurant_id": 5, "name": "Gulab Jamun (4 Pc)",
     "description": "Soft milk-solid dumplings soaked in rose-flavored sugar syrup.",
     "price": 90.0, "category": "Sweets",
     "image_url": "https://images.unsplash.com/photo-1620080634145-ab89f7e22eaa?w=800&q=80"},
    {"restaurant_id": 5, "name": "Aloo Tikki Chaat",
     "description": "Fried potato patties served with tangy chutneys and yogurt.",
     "price": 120.0, "category": "Indian",
     "image_url": "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80"},

    # ── 6. Burger King ──
    {"restaurant_id": 6, "name": "Whopper Burger",
     "description": "Flame-grilled beef patty with fresh veggies, mayo on sesame bun.",
     "price": 299.0, "category": "Burgers",
     "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"},
    {"restaurant_id": 6, "name": "Chicken Royale",
     "description": "Crispy chicken fillet dressed with creamy sauce on soft bun.",
     "price": 249.0, "category": "Burgers",
     "image_url": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80"},
    {"restaurant_id": 6, "name": "Onion Rings",
     "description": "Golden-battered crispy onion rings with a zingy dipping sauce.",
     "price": 119.0, "category": "Sides",
     "image_url": "https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80"},
    {"restaurant_id": 6, "name": "Choco Lava Cake",
     "description": "Warm chocolate cake with a gooey molten centre.",
     "price": 89.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=800&q=80"},

    # ── 7. Pizza Hut ──
    {"restaurant_id": 7, "name": "Chicken Tikka Pizza",
     "description": "Tandoori marinated chicken on a classic Italian base.",
     "price": 599.0, "category": "Pizza",
     "image_url": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80"},
    {"restaurant_id": 7, "name": "Garlic Bread",
     "description": "Toasted garlic butter bread with herbs — great as a side.",
     "price": 139.0, "category": "Sides",
     "image_url": "https://images.unsplash.com/photo-1573140247632-f8341f736fba?w=800&q=80"},
    {"restaurant_id": 7, "name": "BBQ Chicken Pizza",
     "description": "Smoky BBQ sauce base topped with grilled chicken and onions.",
     "price": 549.0, "category": "Pizza",
     "image_url": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80"},
    {"restaurant_id": 7, "name": "Stuffed Crust Pizza",
     "description": "Cheese-filled crust loaded with your favourite toppings.",
     "price": 679.0, "category": "Pizza",
     "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80"},

    # ── 8. Taco Bell ──
    {"restaurant_id": 8, "name": "Loaded Nachos",
     "description": "Crispy tortilla chips loaded with salsa, sour cream and jalapeños.",
     "price": 189.0, "category": "Snacks",
     "image_url": "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80"},
    {"restaurant_id": 8, "name": "Chicken Burrito",
     "description": "Grilled chicken, rice, beans, and cheese wrapped in a warm tortilla.",
     "price": 229.0, "category": "Mexican",
     "image_url": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80"},
    {"restaurant_id": 8, "name": "Cheesy Quesadilla",
     "description": "Grilled flour tortilla filled with melted cheese and spiced chicken.",
     "price": 199.0, "category": "Mexican",
     "image_url": "https://images.unsplash.com/photo-1618040996337-56904b7850b8?w=800&q=80"},
    {"restaurant_id": 8, "name": "Mexican Pizza",
     "description": "Two crispy shells topped with seasoned beef, tomatoes, and cheese.",
     "price": 259.0, "category": "Mexican",
     "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"},

    # ── 9. Starbucks ──
    {"restaurant_id": 9, "name": "Cold Brew Coffee",
     "description": "Slow-steeped for 20 hours for an ultra-smooth coffee experience.",
     "price": 295.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"},
    {"restaurant_id": 9, "name": "Vanilla Latte",
     "description": "Espresso shots blended with steamed milk and vanilla syrup.",
     "price": 310.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80"},
    {"restaurant_id": 9, "name": "Mocha Frappuccino",
     "description": "Blended coffee, mocha sauce and milk topped with whipped cream.",
     "price": 355.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"},
    {"restaurant_id": 9, "name": "Chai Tea Latte",
     "description": "Black tea infused with cinnamon, clove, and other spices with milk.",
     "price": 270.0, "category": "Beverages",
     "image_url": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80"},
    {"restaurant_id": 9, "name": "Chocolate Muffin",
     "description": "Moist double-chocolate muffin with chocolate chips throughout.",
     "price": 180.0, "category": "Bakery",
     "image_url": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80"},

    # ── 10. Baskin Robbins ──
    {"restaurant_id": 10, "name": "Strawberry Dreams",
     "description": "Fresh strawberry ice cream made with real fruit pieces.",
     "price": 110.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80"},
    {"restaurant_id": 10, "name": "Cookies & Cream",
     "description": "Creamy vanilla ice cream swirled with crushed chocolate cookies.",
     "price": 125.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=800&q=80"},
    {"restaurant_id": 10, "name": "Butterscotch Bliss",
     "description": "Rich butterscotch ice cream with swirls of caramel praline.",
     "price": 115.0, "category": "Desserts",
     "image_url": "https://images.unsplash.com/photo-1570197781417-0cce3fbc4ee2?w=800&q=80"},
    {"restaurant_id": 10, "name": "Ice Cream Cake",
     "description": "Celebration cake with layers of ice cream and soft sponge.",
     "price": 850.0, "category": "Cakes",
     "image_url": "https://images.unsplash.com/photo-1558745052-490a6ddff8c3?w=800&q=80"},
]

# Insert only items that don't already exist (match by name + restaurant_id)
inserted = 0
for item in new_items:
    existing = c.execute(
        "SELECT id FROM menu_items WHERE name=? AND restaurant_id=?",
        (item['name'], item['restaurant_id'])
    ).fetchone()
    if not existing:
        c.execute(
            "INSERT INTO menu_items (restaurant_id, name, description, price, category, image_url) VALUES (?,?,?,?,?,?)",
            (item['restaurant_id'], item['name'], item['description'],
             item['price'], item['category'], item['image_url'])
        )
        inserted += 1

conn.commit()
conn.close()
print(f'\n✅ Done! Inserted {inserted} new menu items and updated 3 specific food images.')
