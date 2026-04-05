import sqlite3
conn = sqlite3.connect('quickbite.db')
c = conn.cursor()
# Rice bowl - use a proper rice bowl photo
c.execute("UPDATE menu_items SET image_url='https://images.pexels.com/photos/1410236/pexels-photo-1410236.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name='Rice & Gravy Bowl'")
# Cheesy Zinger Tower - crispy chicken burger
c.execute("UPDATE menu_items SET image_url='https://images.pexels.com/photos/5474661/pexels-photo-5474661.jpeg?auto=compress&cs=tinysrgb&w=800' WHERE name='Cheesy Zinger Tower'")
conn.commit()
print(f'Fixed Rice & Gravy Bowl: {c.rowcount}')
conn.close()
print('Done')
