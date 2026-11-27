"""Find blurred moments (whip transitions, motion blur) inside the cut clips: edge energy of every frame against the clip's own median.   python h1/blurscan.py [clips]"""
import os, sys, json, subprocess, numpy as np
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = f'{R}/rm/public/a/vid'
used = {p[2] for p in json.load(open(f'{R}/h1/clips.json'))['places']}
ks = sys.argv[1:] or sorted(k[:-4] for k in os.listdir(V) if k[:-4] in used or k.startswith('c_ch'))
for k in ks:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{V}/{k}.mp4', '-vf', 'scale=320:180,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    f = np.frombuffer(raw, np.uint8).reshape(-1, 180, 320).astype(np.float32)
    e = np.abs(np.diff(f, axis=2)).mean(axis=(1, 2)) + np.abs(np.diff(f, axis=1)).mean(axis=(1, 2)); m = np.median(e)
    bad = np.where(e < .45 * m)[0]
    if len(bad): print(k, 'frames', len(f), 'blurred at s:', sorted(set(round(b / 30, 1) for b in bad)))
