"""Contact sheets of a part, one frame per scene taken late in the scene:  python3 h1/sheet.py <n> [first scene] [last scene]  -> rm/out/sheet_<n>_<k>.jpg"""
import sys, json, os, subprocess
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; TL = json.load(open(f'{R}/rm/src/sx_p{n}.json')); sc = TL['scenes']
a = next((i for i, s in enumerate(sc) if s['name'] == sys.argv[2]), 0) if len(sys.argv) > 2 else 0; b = next((i for i, s in enumerate(sc) if s['name'] == sys.argv[3]), len(sc) - 1) if len(sys.argv) > 3 else len(sc) - 1
pick = [(s['name'], round(s['start'] + max(.3, min(s['dur'] - .25, s['dur'] * .88)), 2)) for s in sc[a:b + 1] if s['name'] != 'black' and not (s['name'].startswith('part') and len(sys.argv) < 5)]
subprocess.run(['node', 'stills.mjs', f'SXP{n}'] + [str(t) for _, t in pick], cwd=f'{R}/rm', env={**os.environ, 'SCALE': '0.5'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
out = []
for k in range(0, len(pick), 9):
    grp = pick[k:k + 9]; S = Image.new('RGB', (1920, 360 * -(-len(grp) // 3)), (40, 40, 40)); d = ImageDraw.Draw(S)
    for i, (nm, t) in enumerate(grp):
        im = Image.open(f'{R}/rm/out/st_{t}.jpeg').resize((640, 360)); x, y = (i % 3) * 640, (i // 3) * 360; S.paste(im, (x, y)); d.text((x + 8, y + 6), f'{nm} {t}', fill=(255, 255, 0))
    f = f'{R}/rm/out/sheet_{n}_{k // 9}.jpg'; S.save(f, quality=86); out.append(f)
print('\n'.join(out))
