"""More generated overlays: sparks (glowing embers, no flames), crack lines for a flat icon face, smoke."""
import numpy as np, cv2, os, sys
from PIL import Image
OUT = '/home/claude/thumbs3d/work/fx/'; os.makedirs(OUT, exist_ok=True)
W, H = 3840, 2160

def sparks(name, n=420, seed=5, color=(255, 150, 60), color2=(255, 225, 150), cx=0.5, cy=0.5, spread=0.55, up=0.7):
    r = np.random.default_rng(seed); acc = np.zeros((H, W, 3), np.float32)
    for _ in range(n):
        x = r.normal(cx, spread * 0.6) * W; y = r.normal(cy, spread * 0.45) * H
        if not (0 <= x < W and 0 <= y < H): continue
        t = r.random(); c = np.array(color) * (1 - t) + np.array(color2) * t
        L = r.uniform(4, 60) * (1 if r.random() < up else 0.2); a = np.deg2rad(r.uniform(-120, -60))  # streaks rise
        x2, y2 = x + np.cos(a) * L, y + np.sin(a) * L
        th = max(1, int(r.choice([1, 1, 2, 2, 3, 4]) * (1.5 if r.random() < 0.1 else 1)))
        cv2.line(acc, (int(x), int(y)), (int(x2), int(y2)), c.tolist(), th, cv2.LINE_AA)
    glow = cv2.GaussianBlur(acc, (0, 0), 9) * 2.2 + cv2.GaussianBlur(acc, (0, 0), 2.5) * 1.2 + acc
    a = np.clip(glow.max(axis=2) / 255.0, 0, 1)
    rgb = np.clip(glow / np.maximum(a[..., None], 1e-4), 0, 255)
    Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)).save(OUT + name); print(name)

def cracks(name, size=2048, seed=3, ix=0.62, iy=0.38, n=6, width=10):
    """Black fissures with a faint light lip, on a transparent square (to lay on a flat icon face)."""
    r = np.random.default_rng(seed); dark = np.zeros((size, size), np.float32); lip = np.zeros((size, size), np.float32)
    def walk(x, y, ang, steps, w, depth):
        pts = [(x, y)]
        for i in range(steps):
            ang += r.uniform(-0.32, 0.32); st = r.uniform(40, 85); x += np.cos(ang) * st; y += np.sin(ang) * st; pts.append((x, y))
            if depth < 1 and r.random() < 0.12: walk(x, y, ang + r.choice([-1, 1]) * r.uniform(0.5, 1.0), max(3, steps // 2), w * 0.6, depth + 1)
        p = np.array(pts, np.int32).reshape(-1, 1, 2)
        cv2.polylines(lip, [p + np.array([3, 4])], False, 1.0, max(1, int(w * 1.4)), cv2.LINE_AA)
        cv2.polylines(dark, [p], False, 1.0, max(1, int(w)), cv2.LINE_AA)
    for k in range(n): walk(ix * size, iy * size, k / n * 2 * np.pi + r.uniform(-0.3, 0.3), int(r.uniform(9, 16)), width * r.uniform(0.8, 1.3), 0)
    cv2.circle(dark, (int(ix * size), int(iy * size)), int(width * 2.2), 1.0, -1, cv2.LINE_AA)
    lip = np.clip(lip - dark, 0, 1) * 0.55
    rgba = np.zeros((size, size, 4), np.float32)
    rgba[..., :3] = (1 - dark[..., None]) * 255 * (lip[..., None] > 0) + 0
    rgba[..., :3] = np.where(dark[..., None] > 0.05, np.array([22, 8, 4]), np.array([255, 235, 220]))
    rgba[..., 3] = np.clip(dark + lip, 0, 1) * 255
    Image.fromarray(rgba.astype(np.uint8)).save(OUT + name); print(name)

def smoke(name, seed=9, tint=(70, 40, 30)):
    r = np.random.default_rng(seed); acc = np.zeros((H, W), np.float32); amp = 1.0
    for o in range(6):
        s = 3 * 2 ** o; small = r.random((max(2, int(H * s / W)), s)).astype(np.float32)
        acc += cv2.resize(small, (W, H), interpolation=cv2.INTER_CUBIC) * amp; amp *= 0.55
    acc = (acc - acc.min()) / (acc.max() - acc.min()); acc = np.clip((acc - 0.45) * 2.2, 0, 1) ** 1.5
    rgba = np.dstack([np.full((H, W), c, np.float32) for c in tint] + [acc * 255]); Image.fromarray(rgba.astype(np.uint8)).save(OUT + name); print(name)

if __name__ == '__main__':
    sparks('sparks_orange.png', 520, 5, (255, 120, 40), (255, 220, 140), 0.5, 0.62, 0.6)
    sparks('sparks_gold.png', 380, 8, (255, 190, 60), (255, 245, 190), 0.5, 0.5, 0.65)
    sparks('sparks_red.png', 420, 11, (255, 50, 30), (255, 170, 120), 0.5, 0.6, 0.6)
    cracks('cracks_icon.png', 2048, 4, 0.6, 0.36, 6, 24)
    smoke('smoke_warm.png', 9, (90, 50, 35))
