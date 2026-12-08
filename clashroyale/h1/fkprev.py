"""Preview fan-kit assets as a labelled contact sheet.   python h1/fkprev.py <out.jpg> '<regex>' [exclude] [max]"""
import json, re, sys, os, subprocess, concurrent.futures as cf
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = json.load(open(f'{ROOT}/h1/fankit_raw.json')); TMP = os.environ.get('FK_PREV', '/dev/shm/tg/royale/prev'); os.makedirs(TMP, exist_ok=True)
out, p = sys.argv[1], sys.argv[2]; ex = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None; mx = int(sys.argv[4]) if len(sys.argv) > 4 else 48
seen = set(); r = []
for x in A:
    if x['ext'] in ('png', 'jpg') and re.search(p, x['title'], re.I) and not (ex and re.search(ex, x['title'], re.I)) and x['title'] not in seen: seen.add(x['title']); r.append(x)
r = r[:mx]
def get(x):
    f = f"{TMP}/{x['id']}.{x['ext']}"
    if not os.path.exists(f): subprocess.run(['curl', '-s', '-m', '60', '-A', 'Mozilla/5.0', '-o', f, x['generic_url'].replace('{width}', '320')])
    return f
with cf.ThreadPoolExecutor(12) as e: fs = list(e.map(get, r))
cols = 8; W = 240; rows = (len(r) + cols - 1) // cols; S = Image.new('RGB', (cols * W, rows * (W + 22)), (60, 90, 60)); d = ImageDraw.Draw(S)
for k, (x, f) in enumerate(zip(r, fs)):
    try: im = Image.open(f).convert('RGBA'); im.thumbnail((W - 6, W - 6)); S.paste(im, ((k % cols) * W + 3, (k // cols) * (W + 22) + 3), im)
    except Exception as e: pass
    d.text(((k % cols) * W + 3, (k // cols) * (W + 22) + W), f"{x['title'][:30]} {x['width']}x{x['height']}"[:42], fill=(255, 255, 0))
S.save(out, quality=82); print(out, len(r))
