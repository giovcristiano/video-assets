"""Real moving game footage: cut ConcernedApe's own videos into clips for the film.   python h1/clips.py     (on the render box)
Sources: the launch trailer from the Steam store (h1/fetch_official.py trailer) and the videos of h1/yt_list.txt (h1/yt_mac.sh), all 1920 x 1080.
Each source is scanned at 4 frames a second: title slates, fades, black-barred stretches and the parts of the anniversary video where the developer is on
camera are left out; what remains is cut at the videos' own scene changes into clips of about 3.5 to 9 s, shown 1:1 (never scaled), muted.
-> rm/public/a/vid/<key>.mp4 (constant 30 fps h264), h1/clips.json (every clip with its source, start and length: the clip source list)."""
import os, json, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = '/dev/shm/tg/stardew/dl'; OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
YT = 'https://www.youtube.com/watch?v='
SRC = {
 'tr': dict(f=f'{DL}/trailer/m0.mp4', what='Stardew Valley launch trailer, 2016', url='https://store.steampowered.com/app/413150/Stardew_Valley/', r=[(8, 172)]),
 'ycon': dict(f=f'{DL}/yt/y_7IDfb0kU4ws.mp4', what='Stardew Valley console release trailer, 2016', url=YT + '7IDfb0kU4ws', r=[(5, 168)]),
 'y11': dict(f=f'{DL}/yt/y_xf9e3c-nMRA.mp4', what='Stardew Valley 1.1 launch trailer, 2016', url=YT + 'xf9e3c-nMRA', r=[(8, 52)]),
 'ymp': dict(f=f'{DL}/yt/y_-vlBE3vSfNU.mp4', what='Stardew Valley multiplayer update trailer, 2018', url=YT + '-vlBE3vSfNU', r=[(6, 66)]),
 'y14': dict(f=f'{DL}/yt/y_4IYbC5o-a-A.mp4', what='Stardew Valley gameplay footage, fall 2014', url=YT + '4IYbC5o-a-A', r=[(0, 104)]),
 'a12': dict(f=f'{DL}/yt/y_geiTg6Z7w3A.mp4', what='10-year anniversary video: the 2012 build', url=YT + 'geiTg6Z7w3A', r=[(52, 286)]),
 'a13': dict(f=f'{DL}/yt/y_geiTg6Z7w3A.mp4', what='10-year anniversary video: the 2013 build', url=YT + 'geiTg6Z7w3A', r=[(296, 430)], edge=-1),
 'a14': dict(f=f'{DL}/yt/y_geiTg6Z7w3A.mp4', what='10-year anniversary video: the 2014 build', url=YT + 'geiTg6Z7w3A', r=[(597, 682)]),
 'a15': dict(f=f'{DL}/yt/y_geiTg6Z7w3A.mp4', what='10-year anniversary video: the August 2015 build', url=YT + 'geiTg6Z7w3A', r=[(687, 820)]),
 'alate': dict(f=f'{DL}/yt/y_geiTg6Z7w3A.mp4', what='10-year anniversary video: the updates', url=YT + 'geiTg6Z7w3A', r=[(1002, 1088), (1101, 1174)]),
 'yhc': dict(f=f'{DL}/yt/y_kJy7LF789lo.mp4', what='Haunted Chocolatier early gameplay, 2021', url=YT + 'kJy7LF789lo', r=[(4, 140)], lo=34, dk=.62),
 'ybg': dict(f=f'{DL}/yt/y_31Sz4vMWYes.mp4', what='Stardew Valley: The Board Game trailer, 2021', url=YT + '31Sz4vMWYes', r=[(4, 48)]),
}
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
                C[key] = dict(source=k, what=s['what'], url=s['url'], start=st, dur=round(d, 2), credit='ConcernedApe'); POOLS.setdefault(k, []).append(key); n += 1
    print(k, n, 'clips', round(sum(C[x]['dur'] for x in POOLS.get(k, [])), 1), 's')
json.dump(dict(clips=C, pools=POOLS), open(f'{ROOT}/h1/clips.json', 'w'), indent=1)
print('total', len(C), 'clips', round(sum(c['dur'] for c in C.values()), 1), 's', round(sum(os.path.getsize(f'{OUT}/{k}.mp4') for k in C) / 1e6), 'MB')
