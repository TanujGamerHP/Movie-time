import urllib.request
import urllib.parse
import json
import os
import re

movies = [
    ("pushpa-2", "Pushpa 2: The Rule"),
    ("kalki", "Kalki 2898 AD"),
    ("shaitaan", "Shaitaan (2024 film)"),
    ("stree-2", "Stree 2"),
    ("fighter", "Fighter (2024 film)"),
    ("animal", "Animal (2023 Indian film)"),
    ("bb3", "Bhool Bhulaiyaa 3"),
    ("dunki", "Dunki (film)"),
    ("jawan", "Jawan (film)")
]

headers = {'User-Agent': 'Mozilla/5.0'}
output_dir = r"c:\Users\tanuj\OneDrive\Desktop\websites\movie-time\src\assets"

for key, title in movies:
    print(f"Processing {title}...")
    try:
        url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(title)}&prop=images&format=json"
        req = urllib.request.Request(url, headers=headers)
        res = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
        
        pages = res['query']['pages']
        page = list(pages.values())[0]
        images = page.get('images', [])
        
        poster_file = None
        for img in images:
            if 'poster' in img['title'].lower() or 'film' in img['title'].lower() or title.split()[0].lower() in img['title'].lower():
                poster_file = img['title']
                break
        
        if not poster_file and images:
            poster_file = images[0]['title']
            
        if poster_file:
            print(f"  Found file: {poster_file}")
            # get image info
            img_url = f"https://en.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(poster_file)}&prop=imageinfo&iiprop=url&format=json"
            img_req = urllib.request.Request(img_url, headers=headers)
            img_res = json.loads(urllib.request.urlopen(img_req).read().decode('utf-8'))
            
            img_pages = img_res['query']['pages']
            img_page = list(img_pages.values())[0]
            if 'imageinfo' in img_page:
                actual_url = img_page['imageinfo'][0]['url']
                print(f"  Downloading from {actual_url}")
                
                ext = actual_url.split('.')[-1]
                if ext.lower() not in ['jpg', 'jpeg', 'png', 'webp']:
                    ext = 'jpg'
                filepath = os.path.join(output_dir, f"{key}.{ext}")
                
                req2 = urllib.request.Request(actual_url, headers=headers)
                with urllib.request.urlopen(req2) as response, open(filepath, 'wb') as out_file:
                    out_file.write(response.read())
                print(f"  Saved to {filepath}")
            else:
                print("  No image info found.")
        else:
            print("  No suitable image found.")
            
    except Exception as e:
        print(f"  Error: {e}")
