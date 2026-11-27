"""Stills of every footage clip as it sits in the film (one near its start, one near its end), for a check before the full render.
python h1/vstills.py list [filter]  -> rm/out/vst/list.json ;  cd rm && node stills2.mjs out/vst/list.json ;  python h1/vstills.py sheet -> rm/out/vst/sheet_N.jpg"""
import json, os, sys, glob, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = f'{ROOT}/rm/out/vst'; os.makedirs(D, exist_ok=True)
C = json.load(open(f'{ROOT}/h1/clips.json')); T0 = {}; t = 0.
for n in range(1, 10): T0[n] = t; t += round(json.load(open(f'{ROOT}/rm/src/rs_p{n}.json'))['total'] * 30) / 30
if sys.argv[1] == 'list':
    flt = sys.argv[2] if len(sys.argv) > 2 else ''; L = []
    for f in glob.glob(f'{D}/*.jpg'): os.remove(f)
    for i, c in enumerate(C):
        if flt and flt not in c['clip']: continue
        n = int(c['clip'][1]); a = c['film_at'] - T0[n]
        for j, tt in enumerate((a + .6, a + c['seconds'] - .25)): L.append([f'RSP{n}', round(tt * 30), f'{D}/{i:03d}_{j}_{c["clip"]}.jpg'])
    json.dump(L, open(f'{D}/list.json', 'w')); print(len(L), 'stills')
else:
    fs = sorted(glob.glob(f'{D}/*_*.jpg')); fs = [f for f in fs if not os.path.basename(f).startswith('sheet')]
    for k in range(0, len(fs), 40):
        g = fs[k:k + 40]; rows = (len(g) + 7) // 8
        subprocess.run(['ffmpeg', '-v', 'error', '-y'] + sum((['-i', f] for f in g), []) + ['-filter_complex', ''.join(f'[{i}:v]scale=480:270,drawtext=text=\'{os.path.basename(f)[:-4][6:]}\':fontcolor=yellow:fontsize=15:borderw=2:x=4:y=4[v{i}];' for i, f in enumerate(g)) + ''.join(f'[v{i}]' for i in range(len(g))) + f'xstack=inputs={len(g)}:layout=' + '|'.join(f'{(i % 8) * 480}_{(i // 8) * 270}' for i in range(len(g))) + ':fill=black', '-q:v', '5', f'{D}/sheet_{k // 40}.jpg'], check=True)
    print('sheets', (len(fs) + 39) // 40)
