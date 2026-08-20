import urllib.request
import re

files = {
    "kalki": "Kalki_2898_AD_poster.jpg",
    "stree-2": "Stree_2_poster.jpeg",
    "fighter": "Fighter_2024_film_poster.jpg",
    "animal": "Animal_(2023_film)_poster.jpg",
    "bhool-bhulaiyaa-3": "Bhool_Bhulaiyaa_3_poster.jpg",
    "dunki": "Dunki_poster.jpg",
    "jawan": "Jawan_film_poster.jpg"
}

for key, filename in files.items():
    url = f"https://en.wikipedia.org/wiki/File:{urllib.parse.quote(filename)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        match = re.search(r'href="(//upload\.wikimedia\.org/wikipedia/en/[^"]+)"', html)
        if match:
            print(f"{key}: https:{match.group(1)}")
        else:
            print(f"{key}: not found")
    except Exception as e:
        print(f"{key}: error {e}")
