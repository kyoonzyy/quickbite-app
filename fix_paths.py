import glob

files = glob.glob('templates/*.html')
for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    content = content.replace('href="style.css"', 'href="/static/style.css"')
    content = content.replace('src="script.js"', 'src="/static/script.js"')
    content = content.replace('src="img/', 'src="/static/img/')
    
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)

print("Paths fixed successfully.")
