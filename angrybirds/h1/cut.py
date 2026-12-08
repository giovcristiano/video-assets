"""Cut the film's clips from the fetched sources (box only).  python h1/cut.py
Reads h1/clipneeds.json (written by h1/build.py: name, source key, start second, seconds needed) and src/<key>.mp4;
writes rm/public/a/vid/<name>.mp4: constant 30 fps h264, yuv420p, a keyframe every 15 frames, no sound, never enlarged (sources under 1080p keep their size and are framed on screen).
Also writes h1/srcinfo.json (width, height, duration of every source) for the builder."""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC = f'{ROOT}/src'; OUT = f'{ROOT}/rm/public/a/vid'; os.makedirs(OUT, exist_ok=True)
def probe(k):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', f'{SRC}/{k}.mp4'], capture_output=True, text=True).stdout
    j = json.loads(o); s = j['streams'][0]; return dict(w=s['width'], h=s['height'], dur=round(float(j['format']['duration']), 2))
info = {}
for f in sorted(os.listdir(SRC)):
    if f.endswith('.mp4'):
        try: info[f[:-4]] = probe(f[:-4])
        except Exception: print('  not readable yet:', f)
json.dump(info, open(f'{ROOT}/h1/srcinfo.json', 'w'), indent=1)
needs = json.load(open(f'{ROOT}/h1/clipneeds.json')) if os.path.exists(f'{ROOT}/h1/clipneeds.json') else []
def cut(n):
    out = f"{OUT}/{n['name']}.mp4"; tag = f"{n['src']}|{n['start']}|{n['dur']}"
    if os.path.exists(out) and os.path.exists(out + '.tag') and open(out + '.tag').read() == tag: return 'kept'
    i = info[n['src']]; h = min(1080, i['h']); h -= h % 2; w = round(i['w'] * h / i['h']); w -= w % 2
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(n['start']), '-i', f"{SRC}/{n['src']}.mp4", '-t', str(n['dur']), '-an', '-vf', f'fps=30,scale={w}:{h}:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-threads', '4', '-preset', 'fast', '-crf', '16', '-g', '15', '-keyint_min', '15', '-sc_threshold', '0', '-movflags', '+faststart', out], capture_output=True, text=True)
    if r.returncode: return 'FAILED ' + r.stderr[-200:]
    open(out + '.tag', 'w').write(tag); return 'cut'
with ThreadPoolExecutor(4) as ex: res = list(ex.map(cut, needs))
for n, r in zip(needs, res):
    if r != 'kept': print(n['name'], r)
keep = {n['name'] + '.mp4' for n in needs} | {n['name'] + '.mp4.tag' for n in needs}
for f in os.listdir(OUT):
    if f not in keep: os.remove(f'{OUT}/{f}')
print('clips', len(needs), 'seconds', round(sum(n['dur'] for n in needs), 1), 'sources', len(info))
