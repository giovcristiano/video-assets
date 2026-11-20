"""Contact sheets pulled from the finished master (no rendering): python3 h1/msheet.py <n> [...]  -> rm/out/chk/ms_<n>_<k>.jpg  (12 scenes per sheet, frame late in each scene)"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = f'{R}/SpaceX_full_1080p.mp4'
off = {}; o = 0
for n in range(1, 12): off[n] = o; o += json.load(open(f'{R}/rm/src/sx_p{n}.json'))['total']
for n in map(int, sys.argv[1:]):
    sc = [s for s in json.load(open(f'{R}/rm/src/sx_p{n}.json'))['scenes'] if s['name'] != 'black' and not s['name'].startswith('part')]
    for k in range(0, len(sc), 12):
        grp = sc[k:k + 12]; S = Image.new('RGB', (1920, 270 * -(-len(grp) // 4)), (30, 30, 30)); d = ImageDraw.Draw(S)
        for i, s in enumerate(grp):
            t = off[n] + s['start'] + max(.3, min(s['dur'] - .3, s['dur'] * .88)); f = f'{R}/rm/out/chk/_ms.jpg'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', M, '-frames:v', '1', '-vf', 'scale=480:270', '-q:v', '3', f], check=True)
            x, y = (i % 4) * 480, (i // 4) * 270; S.paste(Image.open(f), (x, y)); lab = f"{s['name']} {s['dur']:.0f}s" + (' BG' if (s.get('props') or {}).get('bg') else '')
            d.rectangle([x, y, x + 7 * len(lab) + 8, y + 15], fill=(0, 0, 0)); d.text((x + 4, y + 2), lab, fill=(255, 255, 0))
        out = f'{R}/rm/out/chk/ms_{n}_{k // 12}.jpg'; S.save(out, quality=85); print(out)
