import re

# Read the input file
try:
    with open(r'c:\Users\fesst\OneDrive\Рабочий стол\ресурспаки\vehicles.html', 'r', encoding='utf-8') as f:
        content = f.read()
except FileNotFoundError:
    print("Error: vehicles.html not found")
    exit(1)

# Find all table rows
trs = re.findall(r'<tr>(.*?)</tr>', content, re.DOTALL)
# Skip first row (header)
if trs:
    trs = trs[1:]
else:
    print("Error: No rows found")
    exit(1)

grid_html = '<div class="vehicles-grid-container">\n'

for tr in trs:
    # Extract Image
    img_match = re.search(r'src="([^"]+)"', tr)
    img_url = img_match.group(1) if img_match else ''
    
    # Extract Real Name (Col 2 or Col 1 in broken rows)
    # The broken rows have simple structure: <td><div class="vehicle-name">Name</div></td>
    # The normal rows have this in 2nd td.
    # regex should capture the FIRST occurrence of class="vehicle-name"
    real_match = re.search(r'class="vehicle-name">([^<]+)</div>', tr)
    real_name = real_match.group(1).strip() if real_match else 'Unknown'
    
    # Extract Game Name
    game_match = re.search(r'class="vehicle-game-name">([^<]+)</div>', tr)
    game_name = game_match.group(1).strip() if game_match else 'Unknown'
    
    # Extract ID
    id_match = re.search(r'class="vehicle-id">([^<]+)</span>', tr)
    veh_id = id_match.group(1).strip() if id_match else ''
    
    # Extract Shop
    shop_match = re.search(r'class="vehicle-shop">([^<]+)</span>', tr)
    shop_name = shop_match.group(1).strip() if shop_match else ''
    
    # Handle image placeholder
    if not img_url:
        image_html = '<div class="vehicle-card-image-container" style="background: #14151a; display: flex; align-items: center; justify-content: center;"><span style="color: #333; font-size: 2rem;">🚗</span></div>'
    else:
        # Check if URL is fully qualified or relative (it seems to be full google content URL)
        image_html = f'<div class="vehicle-card-image-container"><img src="{img_url}" class="vehicle-card-image" alt="{real_name}"></div>'

    card = f'''    <div class="vehicle-card">
        {image_html}
        <div class="vehicle-card-content">
            <h3 class="vehicle-card-title">{game_name}</h3>
            <div class="vehicle-card-id">ID: {veh_id}</div>
            <div class="vehicle-tags">
                <span class="vehicle-tag model">{real_name}</span>
                <span class="vehicle-tag shop">{shop_name}</span>
            </div>
            <div class="vehicle-card-footer">
                <span class="vehicle-price-info">Цена не указана в CSV</span>
            </div>
        </div>
    </div>\n'''
    grid_html += card

grid_html += '</div>'

# Write output
with open(r'c:\Users\fesst\OneDrive\Рабочий стол\ресурспаки\grid_output.txt', 'w', encoding='utf-8') as f:
    f.write(grid_html)

print(f"Generated grid with {len(trs)} items.")
