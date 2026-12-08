"""cut every trailer (rm/public/a/vid) into usable stretches: 2 frames a second are measured, a stretch is kept where the picture is neither black nor a flat title card"""
import subprocess, json, numpy as np, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = f'{R}/rm/public/a/vid'; out = {}
for f in sorted(os.listdir(V)):
    if not f.endswith('.mp4'): continue
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{V}/{f}', '-vf', 'fps=2,scale=96:54,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, 54, 96).astype(float)
    ok = [(x.mean() > 11 and x.std() > 11 and (x > 32).mean() > .07) for x in fr]
    segs = []; i = 0
    while i < len(ok):
        if ok[i]:
            j = i
            while j < len(ok) and ok[j]: j += 1
            a, b = i / 2 + .3, j / 2 - .3
            while b - a >= 2.4: L = min(4.5, b - a); segs.append([f[:-4], round(a, 2), round(L, 2)]); a += L
            i = j
        else: i += 1
    out[f[:-4]] = segs; print(f, len(fr) / 2, len(segs), round(sum(s[2] for s in segs), 1))
json.dump(out, open(f'{R}/h1/vclips.json', 'w'), indent=0)
