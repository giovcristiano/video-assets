"""After a part was put together from copied and freshly rendered chunks (h1/reuse.py): prove the join is clean.
  python3 h1/splicecheck.py <part> [--all]
1. Timestamps: every video frame of Part<n>.mp4 exactly one frame after the last, none missing, none doubled.
2. Content: two frames inside every COPIED chunk (--all: every chunk) are decoded from the part and compared with a fresh still of the same frame
   number from today's build. Same picture = about 35 dB or more (the video is compressed, the still is a JPEG); a different picture is under 25.
Exit code 1 if anything is off."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(H); NAME = os.path.basename(ROOT); PRE = {'spacex': 'sx', 'nvidia': 'nv'}[NAME]; OUT = {'spacex': 'sxf', 'nvidia': 'nvg'}[NAME]
n = int(sys.argv[1]); part = f'{ROOT}/rm/out/{OUT}/Part{n}.mp4'; N = round(json.load(open(f'{ROOT}/rm/src/{PRE}_p{n}.json'))['total'] * 30); ok = True
r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'packet=pts_time', '-of', 'csv=p=0', part], capture_output=True, text=True)
pts = sorted(float(x.strip(',')) for x in r.stdout.split() if x.strip(',')); d = np.diff(pts); bad = int(np.sum(np.abs(d - 1 / 30) > .0006))
print(f'part {n}: {len(pts)} frames (timeline {N}), first at {pts[0]:.4f} s, steps that are not one frame: {bad}'); ok &= bad == 0 and abs(len(pts) - N) <= 2
pf = f'{ROOT}/rm/out/{OUT}/reuse.json'; plan = (json.load(open(pf)) if os.path.exists(pf) else {}).get(str(n), {}); chunks = range((N + 599) // 600) if '--all' in sys.argv else plan.get('reused', [])
frames = []
for i in chunks:
    cnt = min(600, N - 600 * i)
    for f in (600 * i + min(15, cnt - 1), 600 * i + min(450, cnt - 2)): frames.append((i, f))
if frames:
    ts = [f'{f / 30:.4f}' for _, f in frames]
    for t in ts:
        if os.path.exists(f'{ROOT}/rm/out/st_{t}.jpeg'): os.remove(f'{ROOT}/rm/out/st_{t}.jpeg')
    subprocess.run(['node', 'stills.mjs', f'{PRE.upper()}P{n}'] + ts, cwd=f'{ROOT}/rm', env=dict(os.environ, SCALE='0.5'), capture_output=True, text=True, timeout=1500)
    low = []
    for (i, f), t in zip(frames, ts):
        st = f'{ROOT}/rm/out/st_{t}.jpeg'; tmp = f'{ROOT}/rm/out/_sc.png'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{(f - .5) / 30 + pts[0]:.5f}', '-i', part, '-frames:v', '1', '-vf', 'scale=960:540', tmp])
        if not (os.path.exists(st) and os.path.exists(tmp)): low.append((i, f, 'no picture')); continue
        a = np.asarray(Image.open(st).convert('L').resize((960, 540)), dtype=np.float32); b = np.asarray(Image.open(tmp).convert('L'), dtype=np.float32); mse = float(np.mean((a - b) ** 2)); ps = 99.0 if mse < 1e-6 else 10 * np.log10(255 * 255 / mse)
        if ps < 30: low.append((i, f, round(ps, 1)))
        os.remove(st); os.remove(tmp)
    print(f'   {len(frames)} frames in {len(set(i for i, _ in frames))} chunks compared with fresh stills; under 30 dB: {low if low else "none"}'); ok &= not low
print('SPLICE OK' if ok else 'SPLICE CHECK FAILED'); sys.exit(0 if ok else 1)
