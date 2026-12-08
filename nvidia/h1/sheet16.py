"""Compact contact sheets, 16 scenes each (a late frame per scene):  python3 h1/sheet16.py <n> ...  -> rm/out/s16_<n>_<k>.jpg"""
import sys, json, os, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for n in sys.argv[1:]:
    TL = json.load(open(f'{R}/rm/src/nv_p{n}.json')); sc = [s for s in TL['scenes'] if s['name'] != 'black' and not s['name'].startswith('part')]
    pick = [(s['name'], round(s['start'] + max(.3, min(s['dur'] - .25, s['dur'] * .9)), 2)) for s in sc]
    subprocess.run(['node', 'stills.mjs', f'NVP{n}'] + [str(t) for _, t in pick], cwd=f'{R}/rm', env={**os.environ, 'SCALE': '0.34'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    for k in range(0, len(pick), 16):
        grp = pick[k:k + 16]; S = Image.new('RGB', (1920, 270 * -(-len(grp) // 4)), (40, 40, 40)); d = ImageDraw.Draw(S)
        for i, (nm, t) in enumerate(grp):
            im = Image.open(f'{R}/rm/out/st_{t}.jpeg').resize((480, 270)); x, y = (i % 4) * 480, (i // 4) * 270; S.paste(im, (x, y)); d.text((x + 6, y + 4), nm, fill=(255, 255, 0))
        f = f'{R}/rm/out/s16_{n}_{k // 16}.jpg'; S.save(f, quality=84); print(f)
