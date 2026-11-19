"""Contact sheet of chosen scenes, 9 per sheet at 640x360:  python3 h1/sheetsel.py out_prefix 3:lets,charge 6:runs ...  -> rm/out/<prefix>_<k>.jpg"""
import sys, json, os, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); pre = sys.argv[1]; tiles = []
for a in sys.argv[2:]:
    n, names = a.split(':'); names = names.split(','); TL = json.load(open(f'{R}/rm/src/nv_p{n}.json'))
    pick = [(s['name'], round(s['start'] + max(.3, min(s['dur'] - .25, s['dur'] * .92)), 2)) for s in TL['scenes'] if s['name'] in names]
    subprocess.run(['node', 'stills.mjs', f'NVP{n}'] + [str(t) for _, t in pick], cwd=f'{R}/rm', env={**os.environ, 'SCALE': '0.5'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    for nm, t in pick: tiles.append((f'{n}:{nm}', Image.open(f'{R}/rm/out/st_{t}.jpeg').resize((640, 360)).copy()))
for k in range(0, len(tiles), 9):
    grp = tiles[k:k + 9]; S = Image.new('RGB', (1920, 360 * -(-len(grp) // 3)), (40, 40, 40)); d = ImageDraw.Draw(S)
    for i, (nm, im) in enumerate(grp): x, y = (i % 3) * 640, (i // 3) * 360; S.paste(im, (x, y)); d.text((x + 6, y + 4), nm, fill=(255, 255, 0))
    f = f'{R}/rm/out/{pre}_{k // 9}.jpg'; S.save(f, quality=86); print(f)
