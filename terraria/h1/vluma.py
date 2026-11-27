import subprocess, numpy as np, json, glob, os, sys
R = '/workspace/tg/terraria'; out = {}
for f in sorted(glob.glob(f'{R}/rm/public/a/vid/*.mp4')):
    k = os.path.basename(f)[:-4]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'fps=2,scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(float)
    m = a.mean((1, 2)); sat = None
    out[k] = [round(float(x), 1) for x in m]
json.dump(out, open(f'{R}/h1/vluma.json', 'w'))
for k, m in out.items(): print(k, ' '.join('%d' % m[i] for i in range(0, len(m), 2)))
