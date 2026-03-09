import json

with open('vgec_buildings.json', 'r') as f:
    data = json.load(f)

buildings = {}
for el in data.get('elements', []):
    tags = el.get('tags', {})
    name = tags.get('name')
    if name:
        center = el.get('center')
        if center:
            buildings[name] = {"lat": center["lat"], "lng": center["lon"]}
        elif "lat" in el and "lon" in el:
            buildings[name] = {"lat": el["lat"], "lng": el["lon"]}

print(json.dumps(buildings, indent=2))
