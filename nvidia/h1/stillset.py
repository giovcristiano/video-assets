"""Stills of named scenes, late in each scene, as 2x2 sheets.  python3 h1/stillset.py <tag> <n>:<scene,scene,...> ...   ->  rm/out/ss_<tag>_<k>.jpg"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); tag = sys.argv[1]; tiles = []
for arg in sys.argv[2:]:
    n, names = arg.split(':'); TL = json.load(open(f'{R}/rm/src/nv_p{n}.json')); want = names.split(','); ts = []
    for s in TL['scenes']:
        if s['name'] in want or names == '*': ts.append((s['name'], round(s['start'] + s['dur'] - float(os.environ.get('BACK', .7)), 2)))
    subprocess.run(['node', 'stills.mjs', f'NVP{n}'] + [str(t) for _, t in ts], cwd=f'{R}/rm', env={**os.environ, 'SCALE': '0.5'}, check=True, stdout=subprocess.DEVNULL)
    for nm, t in ts:
        f = f'{R}/rm/out/st_{t}.jpeg'; g = f'{R}/rm/out/ss_{tag}_{n}_{nm}.jpg'; os.replace(f, g); tiles.append((f'{n}:{nm}', g))
for k in range(0, len(tiles), 4):
    im = Image.new('RGB', (1920, 1080), 'black'); d = ImageDraw.Draw(im)
    for i, (lab, f) in enumerate(tiles[k:k + 4]):
        x, y = (i % 2) * 960, (i // 2) * 540; im.paste(Image.open(f).resize((960, 540)), (x, y)); d.rectangle([x, y, x + 9 * len(lab) + 12, y + 20], fill=(0, 0, 0)); d.text((x + 6, y + 4), lab, fill=(255, 255, 0))
    im.save(f'{R}/rm/out/ss_{tag}_{k // 4:02d}.jpg', quality=88); print(f'{R}/rm/out/ss_{tag}_{k // 4:02d}.jpg')
