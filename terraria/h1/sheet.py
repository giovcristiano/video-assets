"""Stills for a contact sheet: one frame per scene (70% through), or every N seconds.  python h1/sheet.py spec <parts...> -> rm/out/sheet_spec.json ;  python h1/sheet.py join <tag>"""
import json, os, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if sys.argv[1] == 'spec':
    sp = []
    for n in sys.argv[2:]:
        tl = json.load(open(f'{R}/rm/src/rs_p{n}.json'))
        for i, s in enumerate(tl['scenes']):
            for q in ((.55, .93) if s['dur'] > 7 else (.8,)): sp.append(dict(comp=f'RSP{n}', t=round(s['start'] + s['dur'] * q, 2), out=f'out/sh/p{n}_{i:02d}_{int(q * 100)}_{s["name"]}.jpeg'))
    os.makedirs(f'{R}/rm/out/sh', exist_ok=True); json.dump(sp, open(f'{R}/rm/out/sheet_spec.json', 'w')); print(len(sp))
else:
    fs = sorted(f for f in os.listdir(f'{R}/rm/out/sh') if f.startswith(sys.argv[2])); W, H, C = 480, 270, 5
    for k in range(0, len(fs), 25):
        pg = fs[k:k + 25]; im = Image.new('RGB', (W * C, H * ((len(pg) + C - 1) // C))); d = ImageDraw.Draw(im)
        for j, f in enumerate(pg):
            x, y = (j % C) * W, (j // C) * H; im.paste(Image.open(f'{R}/rm/out/sh/{f}').resize((W, H)), (x, y)); d.rectangle([x, y, x + 200, y + 14], fill=(0, 0, 0)); d.text((x + 3, y + 1), f[:-5], fill=(255, 220, 60))
        im.save(f'{R}/rm/out/sheet_{sys.argv[2]}_{k // 25}.jpg', quality=82); print(f'sheet_{sys.argv[2]}_{k // 25}.jpg')
