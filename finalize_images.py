"""
Copy all generated AI images to static/img/foods/ and update DB.
For remaining items, use carefully verified Pexels image URLs.
"""
import sqlite3, shutil, os

os.makedirs('static/img/foods', exist_ok=True)

brain_dir = r'C:\Users\MYSTIQUE\.gemini\antigravity\brain\dc51cb46-064f-4cf6-942e-66989ac7e723'

# AI-generated images: (brain_filename, static_filename)
generated = [
    ('kfc_zinger_1775012571868.png',   'kfc_zinger.jpg'),
    ('kfc_bucket_1775012588334.png',   'kfc_bucket.jpg'),
    ('kfc_popcorn_1775012603990.png',  'kfc_popcorn.jpg'),
    ('indian_chole_1775012624272.png', 'indian_chole.jpg'),
    ('indian_kachori_1775012643785.png','indian_kachori.jpg'),
    ('indian_samosa_1775012657539.png', 'indian_samosa.jpg'),
    ('indian_dal_1775012675906.png',   'indian_dal.jpg'),
    ('indian_gulab_1775012694238.png', 'indian_gulab.jpg'),
    ('indian_tikki_1775012710970.png', 'indian_tikki.jpg'),
    ('mexican_taco_1775012753114.png', 'mexican_taco.jpg'),
    ('mexican_nachos_1775012771216.png','mexican_nachos.jpg'),
    ('mexican_burrito_1775012790956.png','mexican_burrito.jpg'),
    ('mexican_quesadilla_1775012811237.png','mexican_quesadilla.jpg'),
    ('mexican_pizza_1775012830143.png','mexican_pizza.jpg'),
]

for brain_file, static_file in generated:
    src = os.path.join(brain_dir, brain_file)
    dst = f'static/img/foods/{static_file}'
    if os.path.exists(src):
        shutil.copy2(src, dst)
        print(f'  Copied: {static_file}')
    else:
        print(f'  MISSING: {brain_file}')

# Now update the database
conn = sqlite3.connect('quickbite.db')
c = conn.cursor()

updates = [
    # ── KFC ──
    ("Zinger Burger",          "img/foods/kfc_zinger.jpg"),
    ("Bucket of 8",            "img/foods/kfc_bucket.jpg"),
    ("Popcorn Chicken",        "img/foods/kfc_popcorn.jpg"),
    # ── Haldiram's ──
    ("Chole Bhature",          "img/foods/indian_chole.jpg"),
    ("Raj Kachori",            "img/foods/indian_kachori.jpg"),
    ("Samosa (2 Pc)",          "img/foods/indian_samosa.jpg"),
    ("Dal Makhani",            "img/foods/indian_dal.jpg"),
    ("Gulab Jamun (4 Pc)",     "img/foods/indian_gulab.jpg"),
    ("Aloo Tikki Chaat",       "img/foods/indian_tikki.jpg"),
    # ── Taco Bell ──
    ("Crunchy Taco Supreme",   "img/foods/mexican_taco.jpg"),
    ("Loaded Nachos",          "img/foods/mexican_nachos.jpg"),
    ("Chicken Burrito",        "img/foods/mexican_burrito.jpg"),
    ("Cheesy Quesadilla",      "img/foods/mexican_quesadilla.jpg"),
    ("Mexican Pizza",          "img/foods/mexican_pizza.jpg"),

    # ── For items where image generation quota ran out, use specific Pexels stable URLs ──
    # Cold Brew Coffee (Pexels: cold brew in glass)
    ("Cold Brew Coffee",       "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Vanilla Latte (Pexels: latte art)
    ("Vanilla Latte",          "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Mocha Frappuccino (Pexels: frappuccino)
    ("Mocha Frappuccino",      "https://images.pexels.com/photos/2067628/pexels-photo-2067628.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Chai Tea Latte (Pexels: chai latte)
    ("Chai Tea Latte",         "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Caramel Macchiato (Pexels: macchiato)
    ("Caramel Macchiato",      "https://images.pexels.com/photos/1793035/pexels-photo-1793035.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Chocolate Muffin (Pexels: muffin)
    ("Chocolate Muffin",       "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Strawberry Dreams (Pexels: strawberry ice cream)
    ("Strawberry Dreams",      "https://images.pexels.com/photos/1739355/pexels-photo-1739355.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Cookies & Cream (already AI-generated, keep local)
    # Butterscotch Bliss (Pexels: butterscotch ice cream)
    ("Butterscotch Bliss",     "https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Ice Cream Cake (Pexels: ice cream cake)
    ("Ice Cream Cake",         "https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Onion Rings (Pexels: onion rings)
    ("Onion Rings",            "https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Garlic Bread (Pexels: garlic bread)
    ("Garlic Bread",           "https://images.pexels.com/photos/1410236/pexels-photo-1410236.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Garlic Bread Stripes",   "https://images.pexels.com/photos/1410236/pexels-photo-1410236.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Pasta Italiana White Sauce (Pexels: creamy pasta)
    ("Pasta Italiana White Sauce", "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Choco Lava Cake (Pexels: chocolate lava cake)
    ("Choco Lava Cake",        "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Whopper Burger (Pexels: whopper burger)
    ("Whopper Burger",         "https://images.pexels.com/photos/1199960/pexels-photo-1199960.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Chicken Royale (Pexels: chicken burger)
    ("Chicken Royale",         "https://images.pexels.com/photos/2725744/pexels-photo-2725744.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # McChicken Sandwich (Pexels: chicken sandwich)
    ("McChicken Sandwich",     "https://images.pexels.com/photos/2725744/pexels-photo-2725744.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # McAloo Tikki (Pexels: veggie burger)
    ("McAloo Tikki Burger",    "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # 6-Pc McNuggets (Pexels: chicken nuggets)
    ("6-Pc McNuggets",         "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # McFlurry Oreo (Pexels: ice cream cup)
    ("McFlurry Oreo",          "https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Chocolate Shake (Pexels: chocolate milkshake)
    ("Chocolate Shake",        "https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # KFC Cheesy Zinger Tower
    ("Cheesy Zinger Tower",    "https://images.pexels.com/photos/2725744/pexels-photo-2725744.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # KFC Rice & Gravy Bowl
    ("Rice & Gravy Bowl",      "https://images.pexels.com/photos/1007023/pexels-photo-1007023.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # KFC Krushers
    ("Krushers Choco Lava",    "https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Subway items
    ("BBQ Chicken Sub",        "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Veggie Delite Sub",      "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Meatball Marinara Sub",  "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Cookies (3 Pc)",         "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Domino's / Pizza Hut
    ("Cheese Burst Pizza",     "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Peppy Paneer",           "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Chicken Tikka Pizza",    "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("BBQ Chicken Pizza",      "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Stuffed Crust Pizza",    "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Veggie Supreme",         "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    ("Chicken Dominator",      "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Crispy Veg Double Patty (Burger King)
    ("Crispy Veg Double Patty","https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Peri Peri Medium Fries
    ("Peri Peri Medium Fries", "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Maharaja Mac
    ("Maharaja Mac",           "https://images.pexels.com/photos/1199960/pexels-photo-1199960.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Farmhouse Pizza
    ("Farmhouse Pizza",        "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800"),
    # Roasted Chicken Sub - keep local - already fixed
    # Paneer Tikka Sub - keep local - already fixed
]

updated = 0
for name, url in updates:
    c.execute("UPDATE menu_items SET image_url=? WHERE name=?", (url, name))
    if c.rowcount:
        updated += 1
        print(f'  Updated: {name}')

conn.commit()
conn.close()
print(f'\nTotal updated: {updated} items')
