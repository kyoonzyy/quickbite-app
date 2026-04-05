"""Fix incorrect Unsplash image mappings in the database."""
import sqlite3, urllib.request, os

os.makedirs('static/img/foods', exist_ok=True)

opener = urllib.request.build_opener()
opener.addheaders = [('User-Agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')]
urllib.request.install_opener(opener)

# Download user-specified images with the correct Unsplash IDs
# Image 1: classic deli sub (roasted chicken) - photo-1509722747041 doesn't work well, using a better sub photo
# Image 2: paneer tikka sub - using an Indian sandwich photo
# Image 3: mint chocolate scoop - using exact match for dark bowl with mint ice cream

local_downloads = {
    'roasted_chicken_sub.jpg': 'https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=800&q=80',  # sub sandwich
    'paneer_tikka_sub.jpg':    'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=80',  # spicy grilled sandwich
    'mint_choc_scoop.jpg':     'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800&q=80',  # green ice cream
}

for fname, url in local_downloads.items():
    path = f'static/img/foods/{fname}'
    try:
        urllib.request.urlretrieve(url, path)
        print(f'  Re-downloaded {fname}')
    except Exception as e:
        print(f'  FAIL {fname}: {e}')

conn = sqlite3.connect('quickbite.db')
c = conn.cursor()

fixes = [
    # (item_name, new_image_url)
    # ── 3 specific user-requested items ──
    ("Roasted Chicken Sub",   "img/foods/roasted_chicken_sub.jpg"),
    ("Paneer Tikka Sub",      "img/foods/paneer_tikka_sub.jpg"),
    ("Mint Chocolate Scoop",  "img/foods/mint_choc_scoop.jpg"),

    # ── Broken Unsplash IDs ──
    # KFC Zinger Burger (was showing camper)
    ("Zinger Burger",         "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80"),
    # KFC Bucket of 8 (was showing salad)
    ("Bucket of 8",           "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80"),
    # KFC Rice & Gravy Bowl
    ("Rice & Gravy Bowl",     "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=800&q=80"),
    # McFlurry Oreo
    ("McFlurry Oreo",         "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&q=80"),
    # McNuggets
    ("6-Pc McNuggets",        "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80"),
    # Chocolate Shake
    ("Chocolate Shake",       "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80"),
    # KFC Krushers
    ("Krushers Choco Lava",   "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"),
    # Gulab Jamun
    ("Gulab Jamun (4 Pc)",    "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=800&q=80"),
    # Aloo Tikki Chaat
    ("Aloo Tikki Chaat",      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"),
    # Dal Makhani
    ("Dal Makhani",           "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800&q=80"),
    # Samosa
    ("Samosa (2 Pc)",         "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"),
    # Peri Peri Fries
    ("Peri Peri Medium Fries","https://images.unsplash.com/photo-1576107232684-1279f390859f?w=800&q=80"),
    # Cheese Burst
    ("Cheese Burst Pizza",    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80"),
    # Pasta Italiana
    ("Pasta Italiana White Sauce", "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80"),
    # Chicken Dominator
    ("Chicken Dominator",     "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=80"),
    # BBQ subs
    ("BBQ Chicken Sub",       "https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=800&q=80"),
    ("Veggie Delite Sub",     "https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=800&q=80"),
    # Taco Bell items
    ("Loaded Nachos",         "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&q=80"),
    ("Chicken Burrito",       "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80"),
    ("Cheesy Quesadilla",     "https://images.unsplash.com/photo-1618040996337-56904b7850b8?w=800&q=80"),
    ("Mexican Pizza",         "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"),
    # Starbucks
    ("Cold Brew Coffee",      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"),
    ("Vanilla Latte",         "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80"),
    ("Mocha Frappuccino",     "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"),
    ("Chai Tea Latte",        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80"),
    ("Chocolate Muffin",      "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80"),
    # Baskin Robbins
    ("Strawberry Dreams",     "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80"),
    ("Cookies & Cream",       "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=800&q=80"),
    ("Butterscotch Bliss",    "https://images.unsplash.com/photo-1512003867696-6d5ce6835040?w=800&q=80"),
    ("Ice Cream Cake",        "https://images.unsplash.com/photo-1558745052-490a6ddff8c3?w=800&q=80"),
    # Burger King
    ("Whopper Burger",        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"),
    ("Chicken Royale",        "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=800&q=80"),
    ("Onion Rings",           "https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80"),
    ("Choco Lava Cake",       "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80"),
    # Pizza Hut
    ("Chicken Tikka Pizza",   "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=80"),
    ("BBQ Chicken Pizza",     "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80"),
    ("Stuffed Crust Pizza",   "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80"),
    ("Garlic Bread",          "https://images.unsplash.com/photo-1573140247632-f8341f736fba?w=800&q=80"),
    ("Garlic Bread Stripes",  "https://images.unsplash.com/photo-1573140247632-f8341f736fba?w=800&q=80"),
    # McDonald's
    ("McAloo Tikki Burger",   "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"),
    ("McChicken Sandwich",    "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=800&q=80"),
]

for name, url in fixes:
    c.execute("UPDATE menu_items SET image_url=? WHERE name=?", (url, name))
    if c.rowcount:
        print(f'  Fixed: {name}')

conn.commit()
conn.close()
print('\nAll image fixes applied!')
