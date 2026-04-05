with open('seed.py', 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if 'wikipedia' in line and 'logo_url' in line:
        if 'McDonald' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=mcdonalds.com&sz=128"\n')
        elif 'KFC' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=kfc.com&sz=128"\n')
        elif 'Domino' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=dominos.co.in&sz=128"\n')
        elif 'Subway' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=subway.com&sz=128"\n')
        elif 'Haldiram' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=haldirams.com&sz=128"\n')
        elif 'Burger_King' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=bk.com&sz=128"\n')
        elif 'Pizza_Hut' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=pizzahut.co.in&sz=128"\n')
        elif 'Taco_Bell' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=tacobell.com&sz=128"\n')
        elif 'Starbucks' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=starbucks.in&sz=128"\n')
        elif 'Baskin-Robbins' in line:
            new_lines.append('                    "logo_url": "https://www.google.com/s2/favicons?domain=baskinrobbinsindia.com&sz=128"\n')
        else:
            new_lines.append(line)
    elif '1550547660-d9450f859349' in line:
        new_lines.append(line.replace('1550547660-d9450f859349', '1568901346375-23c9450c58cd'))
    elif '1513185361366-41e78078e907' in line:
        new_lines.append(line.replace('1513185361366-41e78078e907', '1626082927389-6cd097cdc6ec'))
    elif '1627447228892-263aae65d8a9' in line:
        new_lines.append(line.replace('1627447228892-263aae65d8a9', '1619881589316-56c7f9e6b587'))
    elif '1589301773825-9fa2a06bbac2' in line:
        new_lines.append(line.replace('1589301773825-9fa2a06bbac2', '1626132647523-66f5bf380027'))
    elif '1563805042-7684c8a9e9cb' in line:
        new_lines.append(line.replace('1563805042-7684c8a9e9cb', '1570197781417-0cce3fbc4ee2'))
    else:
        new_lines.append(line)

with open('seed.py', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
print('Done modifying seed.py')
