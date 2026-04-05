import sqlite3
conn = sqlite3.connect('quickbite.db')
c = conn.cursor()
c.execute("UPDATE menu_items SET image_url='img/foods/mint_choc_scoop.jpg' WHERE name='Mint Chocolate Scoop'")
c.execute("UPDATE menu_items SET image_url='img/foods/paneer_tikka_sub.jpg' WHERE name='Paneer Tikka Sub'")
c.execute("UPDATE menu_items SET image_url='img/foods/cookies_cream.jpg' WHERE name='Cookies & Cream'")
conn.commit()
print('Updated 3 AI-generated local images in DB')
conn.close()
