"""Pixel-art YouTube banner that matches logo 28. 2560x1440, 5 px cells."""
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

W, H, CELL = 2560, 1440, 5
gw, gh = W // CELL, H // CELL            # 512 x 288 cells
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.uint8)

# --- sky on a 2-cell grid (10 px blocks, same as the logo's pixels) ---
bw, bh = gw // 2, gh // 2
jj, ii = np.mgrid[0:bh, 0:bw].astype(np.float32) + .5
pal = [hexc(c) for c in ("#140b29", "#1a0f33", "#24154a", "#311b61", "#3d2275")]
t = np.clip(1 - np.hypot((ii - bw / 2) / (bw * .62), (jj - bh * .55) / (bh * .75)), 0, 1)
b = BAYER[jj.astype(int) % 4, ii.astype(int) % 4]
lvl = np.clip(np.floor(t * 4.2 + (b - .5) * .9), 0, 4).astype(int)
sky = np.zeros((bh, bw, 3), np.uint8)
for k in range(5):
    sky[lvl == k] = pal[k]
base_sky = sky.copy()
rng = np.random.default_rng(28)
W1, BL, YL = hexc("#ffffff"), hexc("#bfe6ff"), hexc("#ffe9a8")
for _ in range(170):
    x, y = rng.integers(0, bw), rng.integers(0, bh)
    sky[y, x] = W1 if rng.random() < .5 else BL
def plus(g, x, y, c, big=False):
    for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)) + (((2, 0), (-2, 0), (0, 2), (0, -2)) if big else ()):
        if 0 <= y + dy < g.shape[0] and 0 <= x + dx < g.shape[1]:
            g[y + dy, x + dx] = c
for (x, y, c, bg_) in ((30, 30, YL, True), (220, 24, BL, False), (240, 110, W1, True), (16, 100, BL, False), (180, 120, YL, False), (60, 124, W1, False), (200, 70, BL, False)):
    plus(sky, x, y, c, bg_)
# a pixel crescent moon far right (visible on desktop and TV)
mx, my, mr = 222, 70, 9.5
d1 = np.hypot(ii - mx, jj - my); d2 = np.hypot(ii - (mx + 4.5), jj - (my - 3))
moon = (d1 <= mr) & (d2 > 8.2)
sky[moon] = hexc("#ffe08a"); sky[moon & (d2 <= 9.6)] = hexc("#f0b85a")
# a tiny far planet far left
px_, py_, pr = 32, 76, 6
pm = np.hypot(ii - px_, jj - py_) <= pr
sky[pm] = hexc("#7fd0c8"); sky[pm & ((ii - px_) + (jj - py_) > 3)] = hexc("#4a9c9a")
img = cv2.resize(sky, (gw, gh), interpolation=cv2.INTER_NEAREST)
base_img = cv2.resize(base_sky, (gw, gh), interpolation=cv2.INTER_NEAREST)

# --- mascot: the planet from logo 28, its 40x40 pixel grid, drawn at 2 cells per pixel ---
logo = np.asarray(Image.open("brand/logos2/Sleep Sci-Fi logo 28.png").convert("RGB"))
grid = logo[12::25, 12::25][:40, :40]
drop = [hexc(c) for c in ("#1a0f33", "#24154a", "#311b61", "#ffffff", "#bfe6ff", "#ffe9a8")]
keep = np.ones(grid.shape[:2], bool)
for c in drop:
    keep &= ~np.all(np.abs(grid.astype(int) - c.astype(int)) <= 6, -1)
m2 = cv2.resize(keep.astype(np.uint8), (80, 80), interpolation=cv2.INTER_NEAREST).astype(bool)
g2 = cv2.resize(grid, (80, 80), interpolation=cv2.INTER_NEAREST)
# layout inside the 1546x423 safe area (309 x 85 cells), centred
sx0, sy0 = (gw - 309) // 2, (gh - 85) // 2
fnt16 = ImageFont.truetype("fonts/press-start-2p-latin-400-normal.ttf", 16)
fnt8 = ImageFont.truetype("fonts/press-start-2p-latin-400-normal.ttf", 8)
title, tag = "SLEEP SCI-FI", "SCIENCE TO FALL ASLEEP TO"
tw = int(fnt16.getlength(title)); gw8 = int(fnt8.getlength(tag))
block = 80 + 18 + max(tw, gw8)
bx = sx0 + (309 - block) // 2
mx0, my0 = bx, sy0 + (85 - 80) // 2 + 2
img[my0:my0 + 80, mx0:mx0 + 80][m2] = g2[m2]
# z z out of the planet, like the logo
def zz(g, x, y, n):
    pts = [(k, 0) for k in range(n)] + [(n - 2 - k, k + 1) for k in range(n - 2)] + [(k, n - 1) for k in range(n)]
    for dx, dy in pts:
        g[y + dy * 2:y + dy * 2 + 2, x + dx * 2:x + dx * 2 + 2] = BL
tx = bx + 80 + 18
ty = sy0 + (85 - (16 + 10 + 8)) // 2
y0c, y1c, x0c, x1c = ty - 8, ty + 16 + 10 + 8 + 8, tx - 8, tx + max(tw, gw8) + 10
img[y0c:y1c, x0c:x1c] = base_img[y0c:y1c, x0c:x1c]
zz(img, mx0 + 52, my0 + 14, 5); zz(img, mx0 + 44, my0 + 4, 4)
L = Image.new("L", (gw, gh), 0); dr = ImageDraw.Draw(L)
dr.text((tx, ty), title, font=fnt16, fill=255)
S_ = Image.new("L", (gw, gh), 0); ImageDraw.Draw(S_).text((tx + 2, ty + 2), title, font=fnt16, fill=255)
T8 = Image.new("L", (gw, gh), 0); ImageDraw.Draw(T8).text((tx + (tw - gw8) // 2 if gw8 < tw else tx, ty + 16 + 10), tag, font=fnt8, fill=255)
lm, sm, t8 = [np.asarray(a) > 127 for a in (L, S_, T8)]
img[sm] = hexc("#0e0820")
img[lm] = hexc("#ffe9c4")
img[lm & (np.arange(gh)[:, None] >= ty + 9)] = hexc("#ffc46b")
img[t8] = hexc("#bfe6ff")
out = cv2.resize(img, (W, H), interpolation=cv2.INTER_NEAREST)
Image.fromarray(out).save("brand/Sleep Sci-Fi banner - pixel.png", optimize=True)
# preview: full TV view with desktop and mobile crops marked
pv = out.copy()
cv2.rectangle(pv, ((W - 1546) // 2, (H - 423) // 2), ((W + 1546) // 2, (H + 423) // 2), (255, 80, 80), 4)
cv2.rectangle(pv, (0, (H - 423) // 2), (W - 1, (H + 423) // 2), (80, 255, 80), 4)
Image.fromarray(cv2.resize(pv, (1280, 720), interpolation=cv2.INTER_AREA)).save("/tmp/banner_pv.jpg", quality=90)
Image.fromarray(out[(H - 423) // 2:(H + 423) // 2, (W - 1546) // 2:(W + 1546) // 2]).save("/tmp/banner_mobile.png")
print("ok", tw, gw8, block)
