"""Register a capture taken in the user's own Chrome (pages that refuse a headless browser, e.g. sec.gov).
  python3 h1/chromecap.py <name> <saved png> <x0> <y0> <scale> '<json boxes in CSS px at capture time>' <url> [note]
Copies the image to rm/public/a/shots/<name>.png and writes the highlight boxes (image pixels) to h1/caps.json."""
import json, os, sys, shutil, datetime
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
name, png, x0, y0, sc, boxes, url = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), json.loads(sys.argv[6]), sys.argv[7]; note = sys.argv[8] if len(sys.argv) > 8 else ''
dst = f'{ROOT}/rm/public/a/shots/{name}.png'; shutil.copy(png, dst); w, h = Image.open(dst).size
caps = json.load(open(f'{ROOT}/h1/caps.json')) if os.path.exists(f'{ROOT}/h1/caps.json') else {}; log = json.load(open(f'{ROOT}/h1/caps_log.json')) if os.path.exists(f'{ROOT}/h1/caps_log.json') else {}
caps[name] = dict(hl={k: [[round((b[0] - x0) * sc), round((b[1] - y0) * sc), round(b[2] * sc), round(b[3] * sc)] for b in bs] for k, bs in boxes.items() if bs and not k.startswith('_')}, w=w, h=h)
log[name] = dict(url=url, captured=datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%d %H:%M UTC'), note=note, via="user's Chrome")
json.dump(caps, open(f'{ROOT}/h1/caps.json', 'w'), indent=1); json.dump(log, open(f'{ROOT}/h1/caps_log.json', 'w'), indent=1); print(name, w, h, caps[name]['hl'])
