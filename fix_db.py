"""Fix all broken image URLs directly in the database."""
import sqlite3

conn = sqlite3.connect('quickbite.db')
c = conn.cursor()

# ---------- RESTAURANT images & logos ----------
restaurant_updates = [
    # (id, image_url, logo_url)
    (1,  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=mcdonalds.com&sz=128'),
    (2,  'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=kfc.com&sz=128'),
    (3,  'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=dominos.co.in&sz=128'),
    (4,  'https://images.unsplash.com/photo-1619881589316-56c7f9e6b587?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=subway.com&sz=128'),
    (5,  'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=haldirams.com&sz=128'),
    (6,  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=bk.com&sz=128'),
    (7,  'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=pizzahut.co.in&sz=128'),
    (8,  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=tacobell.com&sz=128'),
    (9,  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=starbucks.in&sz=128'),
    (10, 'https://images.unsplash.com/photo-1570197781417-0cce3fbc4ee2?w=800&q=80',
         'https://www.google.com/s2/favicons?domain=baskinrobbinsindia.com&sz=128'),
]

for rid, img_url, logo_url in restaurant_updates:
    c.execute('UPDATE restaurants SET image_url=?, logo_url=? WHERE id=?', (img_url, logo_url, rid))
    print(f'Updated restaurant {rid}')

# ---------- MENU ITEM images (replace local paths with Unsplash) ----------
menu_updates = [
    # (id, new_image_url)
    (1,  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80'),   # Maharaja Mac
    (3,  'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80'),   # Farmhouse Pizza
    (6,  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80'),   # Crispy Veg Burger
    (8,  'https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800&q=80'),       # Paneer Tikka Sub
]

for mid, img_url in menu_updates:
    c.execute('UPDATE menu_items SET image_url=? WHERE id=?', (img_url, mid))
    print(f'Updated menu item {mid}')

conn.commit()
conn.close()
print('\nAll DB fixes applied successfully!')
