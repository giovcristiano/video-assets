"""copy the fetched pictures into rm/public/a/photos as jpg at their own size (never enlarged; larger than 1920 wide is brought down to 1920), and write h1/pmeta.json {key: [w, h, source]}"""
import os, json, sys
from PIL import Image, ImageFile
ImageFile.LOAD_TRUNCATED_IMAGES = True
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f'{R}/rm/public/a/photos'; os.makedirs(OUT, exist_ok=True)
M = json.load(open(f'{R}/h1/pmeta.json')) if os.path.exists(f'{R}/h1/pmeta.json') else {}
def put(src, key, origin):
    try: im = Image.open(src)
    except Exception: return
    if im.mode in ('RGBA', 'LA', 'P'): im = im.convert('RGBA'); bg = Image.new('RGB', im.size, (0, 0, 0)); bg.paste(im, mask=im.split()[-1]); im = bg
    im = im.convert('RGB')
    if im.width > 1920: im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
    im.save(f'{OUT}/{key}.jpg', quality=92); M[key] = [im.width, im.height, origin]
T = f'{R}/dl/teasers/teasers'
if os.path.isdir(T):
    for f in sorted(os.listdir(T)):
        if f.endswith('.html'): continue
        put(f'{T}/{f}', 't_' + os.path.splitext(f)[0].replace(' ', '_'), 'scottgames.com via the Internet Archive')
C = f'{R}/dl/cm'
if os.path.isdir(C):
    cr = json.load(open(f'{C}/credits.json'))
    for k, v in cr.items():
        for ext in ('.jpg', '.png', '.JPG', '.jpeg'):
            if os.path.exists(f'{C}/{k}{ext}'): put(f'{C}/{k}{ext}', k, f"Wikimedia Commons: {v['file']} by {v['artist']} ({v['license']})")
S = f'{R}/dl/steam/steam'
if os.path.isdir(S):
    for app in sorted(os.listdir(S)):
        d = f'{S}/{app}'
        if not os.path.isdir(d): continue
        for f in sorted(os.listdir(d)):
            if f.lower().endswith(('.jpg', '.png')): put(f'{d}/{f}', f's{app}_' + os.path.splitext(f)[0], f'Steam store page, app {app}')
json.dump(M, open(f'{R}/h1/pmeta.json', 'w'), indent=0)
print(len(M), 'pictures')
