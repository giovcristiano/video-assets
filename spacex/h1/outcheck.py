"""Frames pulled from the rendered part files, late in scenes that carry real material.  python3 h1/outcheck.py <n> [<n> ...]  ->  rm/out/chk/out_p<n>.jpg"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, f'{R}/h1')
os.environ.setdefault('H1_VOICE', 'vincent')
import real
for n in map(int, sys.argv[1:]):
    TL = json.load(open(f'{R}/rm/src/sx_p{n}.json')); want = [k[1] for k in real.R if k[0] == n]
    sc = [s for s in TL['scenes'] if s['name'] in want]
    if len(sc) > 9: sc = [sc[round(i * (len(sc) - 1) / 8)] for i in range(9)]
    im = Image.new('RGB', (1920, 1080), 'black'); d = ImageDraw.Draw(im)
    for i, s in enumerate(sc):
        t = round(s['start'] + s['dur'] - .8, 2); f = f'{R}/rm/out/chk/_o.jpg'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'{R}/rm/out/sxf/Part{n}.mp4', '-frames:v', '1', '-vf', 'scale=640:360', '-q:v', '3', f], check=True)
        x, y = (i % 3) * 640, (i // 3) * 360; im.paste(Image.open(f), (x, y)); lab = f"{n}:{s['name']} @{t}"
        d.rectangle([x, y, x + 7 * len(lab) + 10, y + 16], fill=(0, 0, 0)); d.text((x + 4, y + 2), lab, fill=(255, 255, 0))
    im.save(f'{R}/rm/out/chk/out_p{n}.jpg', quality=88); print(f'{R}/rm/out/chk/out_p{n}.jpg', len(sc))
