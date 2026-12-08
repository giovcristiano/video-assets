import sys, numpy as np, subprocess
f = sys.argv[1]; W, H = 1920, 120
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'fps=10,crop=1920:120:0:340,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
out = []
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    a = np.frombuffer(b, np.uint8).reshape(H, W).astype(int)
    wh = a[:-4] > 235; dk = (a[4:] < 70) | (a[:-4] * 0 + np.vstack([a[:4] * 0 + 999, a[:-8]]) < 70)
    out.append(int((wh & dk).sum()))
np.save(sys.argv[2], np.array(out)); o = np.array(out); print(len(o), np.percentile(o, [10, 30, 50, 70, 90, 99]))
