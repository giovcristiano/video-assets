"""Real moving footage: cut the publishers' own trailers (Niantic, The Pokémon Company, Google) into clips for the film.   python3 h1/clips.py
Sources: the official YouTube uploads listed below (downloaded on Rachel's Mac with yt-dlp, list in pogo_yt/list.tsv).
Each source is scanned at 4 frames a second: title slates, fades and dark stretches are left out; what remains is cut into clips of about 3.5 to 9 s,
scaled to 1920 x 1080 (1440p sources scaled down, nothing scaled up; the one 720p upload is not used), muted.
-> rm/public/a/vid/<key>.mp4 (constant 30 fps h264), h1/clips.json (every clip with its source, start and length: the clip source list)."""
import os, json, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DL = os.environ.get('POGO_YT', '/mnt/user-data/uploads/Desktop/pogo_yt'); OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
YT = 'https://www.youtube.com/watch?v='
def y(i, what, pool, by, a=2.5, b=None, **k):
    return dict(f=f'{DL}/{i}.mp4', what=what, url=YT + i, pool=pool, credit=by, r=[(a, b)], **k)
N, TPC, G = 'Niantic', 'The Pokémon Company', 'Google'
SRC = {
 'ft':   y('O3xWIFX2jIo', 'Field Trip day video, 2013', 'field', N),
 'ig':   y('92rYjlxqypM', "Ingress, It's time to Move, 2012", 'ingress', N),
 'igs':  y('rsxXB5Np6sY', 'The Ingress Story, 2018', 'ingress', N),
 'gm':   y('4YMD6xELI_k', 'Google Maps: Pokémon Challenge, 2014', 'maps', G),
 'rv':   y('2sj2iQyBTQs', 'Discover Pokémon in the Real World, reveal trailer, 2015', 'reveal', TPC),
 'go':   y('SWtDeeXtMZM', 'Get Up and Go!, launch trailer, 2016', 'launch', N),
 'g2a':  y('M9ctBliiq1A', 'More Pokémon are here!, 2016', 'gen2', N),
 'g2b':  y('R04u9E5INTI', 'The World of Pokémon GO has Expanded!, 2017', 'gen2', N),
 'rd':   y('D7nbsoa9PNk', 'Armored Mewtwo Raid Battles, 2019', 'raids', TPC, a=1.0),
 'cd':   y('cCJOymKeOqA', 'Community Day: Mudkip Everywhere!, 2019', 'cday', TPC, a=1.0),
 'tr':   y('DHFj3oSsrVU', 'Trading Pokémon, 2018', 'trade', N),
 'bud':  y('C461fBV-J7c', 'Buddy Adventures, 2019', 'later', N),
 'gbl':  y('1rGtqqbR_pE', 'Dev Insights: GO Battle League, 2020', 'later', N),
 'rr':   y('nnjkEV-eOGk', 'Remote Raid Passes and more, 2020', 'remote', TPC),
 'rt':   y('2qWwPe-ucRg', 'Chart New Paths with Routes, 2023', 'beyond', N),
 'pp':   y('R3xYmHZ9kzA', 'Party Play, 2023', 'beyond', N),
 'gmax': y('iKi0p89Zkvw', 'GO Bigger with Gigantamax, 2024', 'later', N),
 'f25':  y('JPkTPlZ0GhY', 'Pokémon GO Fest 2025: Global!', 'ten', N, a=1.0),
 'f26':  y('MK6sT8umxfo', 'Incoming: Pokémon GO Fest 2026!', 'ten', N),
 'f26m': y('z4GuGHT8JWc', 'GO Fest 2026 Mega Finale Global Challenge', 'ten', N, a=1.0),
 'a10':  y('YQgTty9wuXk', '10th Anniversary: Thank You, Trainers, 2026', 'ten', N),
 'a10s': y('9zcvBZ9j9Ug', '10th Anniversary short, 2026', 'ten', TPC, a=1.0),
 'a10k': y('q3c78UJtHrs', "Kick off 10 years, What's Your Favorite?, 2026", 'ten', N),
}
def dur(f): return float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
for s in SRC.values():
    if os.path.exists(s['f']) and s['r'][0][1] is None: s['r'] = [(s['r'][0][0], dur(s['f']) - 4.0)]
FPS = 4
REMOVE = set(['a1008', 'a1009', 'a10s02', 'a10s03', 'f2500', 'ft00', 'ft01', 'ft03', 'g2a01', 'g2a02', 'g2a03', 'gbl00', 'gbl02', 'gbl03', 'gbl06', 'gbl09', 'gbl12', 'gbl14', 'gbl15', 'gbl17', 'gbl18', 'gbl21', 'gm03', 'gm04', 'gm10', 'gm12', 'gm14', 'gm15', 'gm16', 'gmax03', 'rr00', 'rr01', 'rr02', 'rr04', 'tr00', 'tr01', 'tr02', 'tr03', 'tr04', 'tr05', 'tr06', 'tr07', 'tr08', 'tr11'])   # vetted out: text slates, end cards, and clips that name someone on screen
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
                    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(st), '-t', str(du), '-i', s['f'], '-an', '-vf', 'scale=1920:1080:flags=lanczos,fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'fast', '-g', '15', '-movflags', '+faststart', out + '.tmp.mp4'], check=True); os.replace(out + '.tmp.mp4', out)
                d = float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip() or 0)
                C[key] = dict(source=k, what=s['what'], url=s['url'], start=st, dur=round(d, 2), credit=s['credit']); POOLS.setdefault(s['pool'], []).append(key); n += 1
    print(k, n, 'clips', round(sum(c['dur'] for c in C.values() if c['source'] == k), 1), 's')
for b in REMOVE:
    C.pop(b, None); [p.remove(b) for p in POOLS.values() if b in p]
json.dump(dict(clips=C, pools=POOLS, removed=sorted(REMOVE)), open(f'{ROOT}/h1/clips.json', 'w'), indent=1)
print('total', len(C), 'clips', round(sum(c['dur'] for c in C.values()), 1), 's', round(sum(os.path.getsize(f'{OUT}/{k}.mp4') for k in C) / 1e6), 'MB')
