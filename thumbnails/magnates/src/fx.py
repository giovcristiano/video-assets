"""Effect layers for the Magnates-style thumbnails (all generated as overlays; no logo or face is drawn):
grunge.png  - worn, painted texture to lay over a logo or background (multiply / overlay)
rays_<cx>_<cy>.png - soft light rays fanning out from a point (screen)
"""
import numpy as np, cv2, os, sys
from PIL import Image
OUT = '/home/claude/thumbs3d/work/fx/'; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
W, H = 3840, 2160

def fbm(h, w, octaves=6, base=4):
    out = np.zeros((h, w), np.float32); amp = 1.0; tot = 0
    for o in range(octaves):
        s = base * 2 ** o; small = rng.random((max(2, int(h * s / w)), s)).astype(np.float32)
        out += cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC) * amp; tot += amp; amp *= 0.55
    out /= tot; return (out - out.min()) / (out.max() - out.min() + 1e-6)

def grunge():
    n = fbm(H, W, 7, 6)
    t = 0.72 + 0.28 * n                                   # mottled paint
    sp = rng.random((H, W)).astype(np.float32); t[sp > 0.9993] *= 0.55     # specks
    sc = np.ones((H, W), np.float32)                      # fine scratches
    for _ in range(900):
        x, y = rng.integers(0, W), rng.integers(0, H); L = rng.integers(20, 160); a = rng.uniform(0, np.pi)
        cv2.line(sc, (int(x), int(y)), (int(x + np.cos(a) * L), int(y + np.sin(a) * L)), float(rng.uniform(0.6, 0.85)), 1, cv2.LINE_AA)
    t *= cv2.GaussianBlur(sc, (0, 0), 0.6)
    img = (np.clip(t, 0, 1) * 255).astype(np.uint8)
    Image.fromarray(img).save(OUT + 'grunge.png'); print('grunge.png')

def rays(cx, cy, n=46, seed=3):
    r = np.random.default_rng(seed); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    ang = np.arctan2(yy - cy * 2, xx - cx * 2); dist = np.hypot(xx - cx * 2, yy - cy * 2)
    v = np.zeros((H, W), np.float32)
    for k in range(n):
        a0 = r.uniform(-np.pi, np.pi); wdt = r.uniform(0.008, 0.045); s = r.uniform(0.25, 1.0)
        d = np.abs(np.angle(np.exp(1j * (ang - a0))))
        v += s * np.clip(1 - d / wdt, 0, 1) ** 1.5
    v *= np.clip(1 - dist / (W * 0.62), 0, 1) ** 1.4
    v = cv2.GaussianBlur(v, (0, 0), 6); v = np.clip(v / v.max(), 0, 1)
    Image.fromarray((v * 255).astype(np.uint8)).save(OUT + f'rays_{cx}_{cy}.png'); print(f'rays_{cx}_{cy}.png')

if __name__ == '__main__':
    if sys.argv[1] == 'grunge': grunge()
    else: rays(int(sys.argv[2]), int(sys.argv[3]))
