"""Viewport captures of a company's own pages, pictures included (first-party pages only):  python3 h1/sitecap.py <name> <url> [scroll px] [wait ms]
Saves rm/public/a/shots/<name>.png (1600x900 at 1.5x) and logs it in h1/caps.json / caps_log.json with no highlight boxes. A page that blocks, walls or stays blank is reported and not saved."""
import sys, os, json, datetime
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); name, url = sys.argv[1], sys.argv[2]; scroll = int(sys.argv[3]) if len(sys.argv) > 3 else 0; wait = int(sys.argv[4]) if len(sys.argv) > 4 else 7000
tmp = f'/tmp/sitecap_{name}.png'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': int(os.environ.get('VW', 1600)), 'height': int(os.environ.get('VH', 900))}, device_scale_factor=float(os.environ.get('DSF', 1.5)))
    try:
        r = pg.goto(url, wait_until='domcontentloaded', timeout=45000); st = r.status if r else 0
        if st >= 400: print('SKIP', name, 'HTTP', st); sys.exit(0)
        pg.wait_for_timeout(wait)
        if scroll: pg.mouse.wheel(0, scroll); pg.wait_for_timeout(2500)
        title = pg.title(); pg.screenshot(path=tmp)
    except Exception as e: print('FAIL', name, str(e)[:120]); sys.exit(0)
    finally: b.close()
im = Image.open(tmp).convert('RGB'); a = np.array(im.convert('L')); print(name, im.size, 'mean', round(float(a.mean()), 1), 'std', round(float(a.std()), 1), '|', title[:80])
if a.std() < 6: print('  blank-looking, not saved'); sys.exit(0)
im.save(f'{ROOT}/rm/public/a/shots/{name}.png'); C = json.load(open(f'{ROOT}/h1/caps.json')); L = json.load(open(f'{ROOT}/h1/caps_log.json'))
C[name] = dict(hl={}, w=im.width, h=im.height); L[name] = dict(url=url, title=title, captured=datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%d %H:%M UTC'), note=os.environ.get('NOTE', 'first-party page, viewport capture with pictures'), via='headless Chromium')
open(f'{ROOT}/h1/caps.json', 'w').write(json.dumps(C, indent=1)); open(f'{ROOT}/h1/caps_log.json', 'w').write(json.dumps(L, indent=1))
