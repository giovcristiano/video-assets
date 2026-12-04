"""Real moving game footage: cut Mojang's own trailers (the official Minecraft YouTube channel) into clips for the film.   python3 h1/clips.py   (DL=<folder of <key>.mp4>)
The trailers' ids are in script/research/yt_meta.tsv. Each source is scanned at 4 frames a second: title slates, fades and dark stretches are left out, and the first
seconds and the end card of every trailer are skipped; what remains is cut into clips of about 3.5 to 9 s, muted, 30 fps.
-> rm/public/a/vid/<key>.mp4, h1/clips.json (every clip with its source, start and length: the clip source list)."""
import os, json, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = os.environ.get('DL', '/root/minecraft/yt'); OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
META = {r[0]: r for r in (l.rstrip('\n').split('\t') for l in open(f'{ROOT}/script/research/yt_meta.tsv')) if len(r) > 7 and r[1]}
SKIP = {'anniv10', 'anniv15'}          # community videos: real people on camera
def dur(f): return float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
SRC = {}
for k, r in META.items():
    f = f'{DL}/{k}.mp4'
    if k in SKIP or not os.path.exists(f): continue
    d = dur(f); SRC[k] = dict(f=f, what=r[2], url=r[7], r=[(3.5, max(4.0, d - 7.0))])
FPS = 4
def scan(f, a, b):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(b - a), '-i', f, '-vf', f'fps={FPS},scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(float)
C = {}; POOLS = {}
for k, s in SRC.items():
    if not os.path.exists(s['f']): print('MISSING', k, s['f']); continue
    n = 0
    for a, b in s['r']:
        fr = scan(s['f'], a, b)
        if len(fr) < 8: continue
        mean = fr.mean((1, 2)); std = fr.std((1, 2)); edge = np.minimum(fr[:, :, :2].mean((1, 2)), fr[:, :, -2:].mean((1, 2))); dark = (fr < 22).mean((1, 2))
        ok = (mean > s.get('lo', 50)) & (mean < 232) & (std > 18) & (edge > s.get('edge', 14)) & (dark < s.get('dk', .4))
        cut = np.zeros(len(fr), bool)             # a clip may hold one of the trailer's own cuts; only slates, fades and dark stretches end it
        runs = []; i0 = None
        for i in range(len(fr) + 1):
            good = i < len(fr) and ok[i] and not (cut[i] and i0 is not None and i > i0)
            if i < len(fr) and ok[i] and cut[i] and i0 is not None: runs.append((i0, i)); i0 = i; continue
            if good and i0 is None: i0 = i
            if not good and i0 is not None: runs.append((i0, i)); i0 = None
        for i0, i1 in runs:
            t0 = a + i0 / FPS + .25; t1 = a + i1 / FPS - .25; L = t1 - t0
            if L < 3.0: continue
            parts = max(1, round(L / 6.5)); pl = L / parts
            for j in range(parts):
                key = f'{k}{n:02d}'; st = round(t0 + j * pl, 2); du = round(min(pl, 9.5), 2); out = f'{OUT}/{key}.mp4'
                if not os.path.exists(out):
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(st), '-t', str(du), '-i', s['f'], '-an', '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-g', '15', '-movflags', '+faststart', out + '.tmp.mp4'], check=True); os.replace(out + '.tmp.mp4', out)
                d = float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip() or 0)
                C[key] = dict(source=k, what=s['what'], url=s['url'], start=st, dur=round(d, 2), credit='Mojang Studios'); POOLS.setdefault(k, []).append(key); n += 1
    print(k, n, 'clips', round(sum(C[x]['dur'] for x in POOLS.get(k, [])), 1), 's')
json.dump(dict(clips=C, pools=POOLS), open(f'{ROOT}/h1/clips.json', 'w'), indent=1)
print('total', len(C), 'clips', round(sum(c['dur'] for c in C.values()), 1), 's', round(sum(os.path.getsize(f'{OUT}/{k}.mp4') for k in C) / 1e6), 'MB')
