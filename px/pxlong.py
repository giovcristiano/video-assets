"""Sleep Sci-Fi long-video engine.

Every scene is rendered once as a seamless 24-second loop (every effect speed is rounded to a
whole number of cycles per 24 s, every particle lifetime divides 24). ffmpeg repeats the loops;
Python renders only the head (fade in + title card), the tails (the remainder of a scene plus the
dither dissolve into the next one) and the fade-out. Frames are drawn on the 640x360 pixel grid,
stepped at 15 fps, and scaled x4 with nearest neighbour to 2560x1440 at 30 fps.
"""
import math, os, sys, json, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

GW, GH = 640, 360
STEP = 15            # animation steps per second (pixel feel); video is 30 fps
P = 24.0             # loop period in seconds
NSTEP = int(P * STEP)
AI = "/home/claude/sleep/px/ai"
FONT = "/home/claude/sleep/fonts/press-start-2p-latin-400-normal.ttf"
yy, xx = np.mgrid[0:GH, 0:GW].astype(np.float32)
B8 = np.array([[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38],
               [60, 28, 52, 20, 62, 30, 54, 22], [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
               [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]], np.float32)
BAYER = (np.tile(B8, (GH // 8 + 1, GW // 8 + 1))[:GH, :GW] + 0.5) / 64
TAU = 2 * math.pi


def qw(w):
    """Round an angular speed (rad/s) to a whole number of cycles per loop."""
    return TAU * max(1, round(w * P / TAU)) / P


def qwa(w):
    return TAU * np.maximum(1, np.round(np.asarray(w) * P / TAU)) / P


def load(n):
    im = cv2.imread(f"{AI}/{n}.png")[..., ::-1]
    return cv2.resize(im, (GW, GH), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def smooth_noise(seed, cells=(64, 36)):
    g = np.random.default_rng(seed).random((cells[1], cells[0])).astype(np.float32)
    return cv2.resize(g, (GW, GH), interpolation=cv2.INTER_CUBIC) - 0.5


def glow(f, cx, cy, rx, ry, colr, k):
    x0, x1 = int(max(0, cx - 3.2 * rx)), int(min(GW, cx + 3.2 * rx + 1))
    y0, y1 = int(max(0, cy - 3.2 * ry)), int(min(GH, cy + 3.2 * ry + 1))
    if x1 <= x0 or y1 <= y0:
        return
    g = np.exp(-(((xx[y0:y1, x0:x1] - cx) / rx) ** 2 + ((yy[y0:y1, x0:x1] - cy) / ry) ** 2) / 2)
    f[y0:y1, x0:x1] += g[..., None] * np.asarray(colr, np.float32) * k


# ---------------------------------------------------------------- effects (all periodic in P)
class Twinkle:
    """Finds the stars (small bright specks on a dark background); each one breathes at its own pace."""
    def __init__(self, img, seed, region=None, amp=0.75):
        u8 = (img * 255).astype(np.uint8)
        bg = cv2.medianBlur(u8, 5).astype(np.float32) / 255
        lum, bl = img.mean(-1), bg.mean(-1)
        m = ((lum - bl) > 0.07) & (bl < 0.35)
        if region is not None:
            m &= region
        n, lab = cv2.connectedComponents(m.astype(np.uint8), connectivity=8)
        rng = np.random.default_rng(seed)
        self.ys, self.xs = np.nonzero(m)
        comp = lab[self.ys, self.xs]
        ph = rng.uniform(0, TAU, n); om = qwa(rng.uniform(1.0, 3.4, n)); am = rng.uniform(0.15, 1.0, n) ** 0.7
        self.ph, self.om, self.am = ph[comp], om[comp], am[comp] * amp
        self.bg = bg[self.ys, self.xs]; self.orig = img[self.ys, self.xs]

    def apply(self, f, t):
        s = 1 - self.am * (0.5 - 0.5 * np.sin(self.om * t + self.ph))
        f[self.ys, self.xs] = self.bg + (self.orig - self.bg) * s[:, None]


class Glitter:
    """Bright specks on water, ice or rings: faster and stronger than stars."""
    def __init__(self, img, region, seed, thr=0.07, lo=0.25, hi=1.3, w=(2.0, 5.5), maxext=None):
        u8 = (img * 255).astype(np.uint8)
        bg = cv2.medianBlur(u8, 5).astype(np.float32) / 255
        m = ((img.mean(-1) - bg.mean(-1)) > thr) & region
        if maxext:                       # keep compact specks only, so thin painted lines don't sparkle
            n, lab, st, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8), 8)
            big = np.nonzero((st[:, cv2.CC_STAT_WIDTH] > maxext) | (st[:, cv2.CC_STAT_HEIGHT] > maxext))[0]
            m &= ~np.isin(lab, big[big > 0])
        self.ys, self.xs = np.nonzero(m)
        rng = np.random.default_rng(seed)
        n = len(self.ys)
        self.ph = rng.uniform(0, TAU, n); self.om = qwa(rng.uniform(*w, n))
        self.bg = bg[self.ys, self.xs]; self.orig = img[self.ys, self.xs]; self.lo, self.hi = lo, hi

    def apply(self, f, t):
        s = self.lo + (self.hi - self.lo) * (0.5 + 0.5 * np.sin(self.om * t + self.ph))
        f[self.ys, self.xs] = np.clip(self.bg + (self.orig - self.bg) * s[:, None], 0, 1)


class Flicker:
    """Gentle brightness flicker on chosen pixels (city lights, lava, glints)."""
    def __init__(self, mask, seed, amp=0.35, w=(0.8, 2.6)):
        self.ys, self.xs = np.nonzero(mask)
        rng = np.random.default_rng(seed)
        n = len(self.ys)
        self.ph = rng.uniform(0, TAU, n); self.om = qwa(rng.uniform(*w, n)); self.amp = amp

    def apply(self, f, t):
        s = 1 + self.amp * np.sin(self.om * t + self.ph)
        f[self.ys, self.xs] *= s[:, None]


class Boil:
    """Two rotating noise fields brighten and dim a masked area (the Sun's surface, cloud bands, lava)."""
    def __init__(self, mask, seed, strength=0.3, cells=(64, 36), cells2=(160, 90), w1=0.7, w2=1.6, div=None):
        self.m = mask.astype(np.float32); self.div = div
        self.A, self.B = smooth_noise(seed, cells), smooth_noise(seed + 1, cells)
        self.A2, self.B2 = smooth_noise(seed + 2, cells2), smooth_noise(seed + 3, cells2)
        self.k = strength; self.w1, self.w2 = qw(w1), qw(w2)

    def apply(self, f, t):
        v = self.A * math.cos(self.w1 * t) + self.B * math.sin(self.w1 * t) \
            + 0.6 * (self.A2 * math.cos(self.w2 * t + 1) + self.B2 * math.sin(self.w2 * t + 1))
        f *= (1 + self.m * v * self.k)[..., None]


class Wave:
    """Slow travelling ripples across a mask (aurora curtains and their reflections)."""
    def __init__(self, mask, strength=0.35, kx=TAU / 90, w=0.6, seed=0):
        self.m = mask.astype(np.float32); self.k = strength; self.kx = kx; self.w = qw(w)
        self.phy = (np.sin(yy / 23.0) * 1.7 + smooth_noise(seed, (20, 12)) * 3).astype(np.float32)

    def apply(self, f, t):
        v = np.sin(self.kx * xx - self.w * t + self.phy) * 0.7 + 0.3 * np.sin(0.5 * self.kx * xx + self.w * t * 0.5 + 1.3)
        f *= (1 + self.m * v * self.k)[..., None]


class Ripple:
    """Soft bands of light travelling outwards from a point across a mask (pulsar beams, jets, a laser)."""
    def __init__(self, mask, cx, cy, strength=0.15, wl=40.0, w=1.0):
        self.m = mask.astype(np.float32); self.k = strength
        self.r = np.hypot(xx - cx, yy - cy).astype(np.float32); self.kr = TAU / wl; self.w = qw(w)

    def apply(self, f, t):
        f *= (1 + self.m * self.k * np.sin(self.kr * self.r - self.w * t))[..., None]


class Swirl:
    """A brightness pattern turning slowly round a centre (light circling a black hole's photon ring)."""
    def __init__(self, mask, cx, cy, strength=0.10, arms=3, w=0.35):
        self.m = mask.astype(np.float32); self.k = strength; self.arms = int(arms); self.w = qw(w)
        self.th = np.arctan2(yy - cy, xx - cx).astype(np.float32)

    def apply(self, f, t):
        f *= (1 + self.m * self.k * np.sin(self.arms * self.th - self.w * t))[..., None]


def cone(cx, cy, ang_deg, w0=3.0, spread=0.08, both=True, smin=6.0):
    """Mask of a beam leaving (cx, cy) at an angle (image degrees, y down), widening with distance."""
    u = (math.cos(math.radians(ang_deg)), math.sin(math.radians(ang_deg)))
    s = (xx - cx) * u[0] + (yy - cy) * u[1]
    d = np.abs(-(xx - cx) * u[1] + (yy - cy) * u[0])
    a = np.abs(s) if both else s
    return (a > smin) & (d < w0 + spread * a)


class Particles:
    """Soft particles that rise, drift or spray; lifetimes divide 24 so the loop closes."""
    LIVES = (3.0, 4.0, 6.0, 8.0, 12.0)

    def __init__(self, n, seed, spawn, ang, speed, life, colr, size=1, drift=(0, 0), alpha=0.9, grow=0.0):
        rng = np.random.default_rng(seed)
        lives = [L for L in self.LIVES if life[0] <= L <= life[1]] or [life[0]]
        self.L = rng.choice(lives, n)
        self.t0 = rng.uniform(0, 24, n)
        self.a = np.radians(rng.uniform(*ang, n))
        self.v = rng.uniform(*speed, n)
        sp = np.asarray(spawn, np.float32)
        if sp.ndim == 1 and len(sp) == 4:     # rectangle
            self.sx = rng.uniform(sp[0], sp[2], n); self.sy = rng.uniform(sp[1], sp[3], n)
        else:                                  # list of points
            pts = sp.reshape(-1, 2); idx = rng.integers(0, len(pts), n)
            self.sx = pts[idx, 0] + rng.normal(0, 1.5, n); self.sy = pts[idx, 1] + rng.normal(0, 1.0, n)
        self.c = np.asarray(colr, np.float32); self.size = size; self.drift = drift; self.alpha = alpha; self.grow = grow

    def apply(self, f, t):
        age = (t + self.t0) % self.L
        p = age / self.L
        x = self.sx + np.cos(self.a) * self.v * age + self.drift[0] * age
        y = self.sy + np.sin(self.a) * self.v * age + self.drift[1] * age
        al = np.sin(np.pi * p) * self.alpha
        sz = (self.size + self.grow * p).astype(int) if self.grow else np.full(len(x), self.size)
        for xi, yi, a, s in zip(x.astype(int), y.astype(int), al, sz):
            if 0 <= xi < GW - s and 0 <= yi < GH - s:
                f[yi:yi + s, xi:xi + s] = f[yi:yi + s, xi:xi + s] * (1 - a) + self.c * a


class Pulse:
    """A soft breathing glow."""
    def __init__(self, cx, cy, rx, ry, colr, base, amp, w, ph=0.0, div=None):
        self.a = (cx, cy, rx, ry, colr); self.base, self.amp, self.w, self.ph, self.div = base, amp, qw(w), ph, div

    def apply(self, f, t):
        glow(f, *self.a, self.base + self.amp * math.sin(self.w * t + self.ph))


class Puffs:
    def __init__(self, x, y, n=6, h=46, period=8.0, size=6, a=0.22, seed=0):
        self.x, self.y, self.n, self.h, self.sp, self.size, self.a = x, y, n, h, 1 / period, size, a
        self.offs = np.random.default_rng(seed).random(n)

    def apply(self, f, t):
        layer = np.zeros((GH, GW), np.float32)
        for k in range(self.n):
            p = (t * self.sp + self.offs[k]) % 1.0
            cx = self.x + math.sin(p * TAU + k) * 4
            cy = self.y - p * self.h
            r = self.size * (0.5 + p)
            cv2.ellipse(layer, (int(cx * 4), int(cy * 4)), (int(r * 4), int(r * 0.8 * 4)), 0, 0, 360, self.a * math.sin(math.pi * p), -1, cv2.LINE_AA, shift=2)
        layer = cv2.GaussianBlur(layer, (0, 0), 1.2)
        f += layer[..., None] * np.array([0.92, 0.92, 0.98], np.float32)


class Sparks:
    """A few bright points that flare softly in turn (sunlight glinting on Saturn's rings)."""
    def __init__(self, img, seed, n=3, period=4.8):
        lum = img.mean(-1)
        u8 = (img * 255).astype(np.uint8)
        bl = cv2.medianBlur(u8, 5).mean(-1) / 255
        cand = np.argwhere((lum > np.percentile(lum, 99.6)) & (bl > 0.4))
        rng = np.random.default_rng(seed)
        self.sp = [(tuple(cand[i]), 0.6 + j * 1.6) for j, i in enumerate(rng.choice(len(cand), n, replace=False))] if len(cand) >= n else []
        self.period = period

    def apply(self, f, t):
        for (y, x), t0 in self.sp:
            p = (t - t0) % self.period
            if p < 1.0:
                a = math.sin(math.pi * p) * 0.9
                for dx, dy, w in ((0, 0, 1), (1, 0, .6), (-1, 0, .6), (0, 1, .6), (0, -1, .6), (2, 0, .3), (-2, 0, .3), (0, 2, .3), (0, -2, .3)):
                    if 0 <= y + dy < GH and 0 <= x + dx < GW:
                        f[y + dy, x + dx] = np.clip(f[y + dy, x + dx] + a * w, 0, 1)


class Corona:
    def __init__(self, img, cx, cy, R):
        lum = img.mean(-1)
        rr = np.hypot(xx - cx, yy - cy)
        self.m = np.clip((lum - 0.12) / 0.4, 0, 1) * (rr > R + 1) * (rr < R * 3.2)
        self.th = np.arctan2(yy - cy, xx - cx); self.rr = rr
        self.w1, self.w2 = qw(0.35), qw(0.22)

    def apply(self, f, t):
        w = 0.5 + 0.5 * np.sin(self.th * 9 + t * self.w1) * np.sin(self.th * 5 - t * self.w2 + self.rr * 0.05)
        f *= (1 + self.m * (w - 0.5) * 0.5)[..., None]


# ---------------------------------------------------------------- helpers to find things in a still
def disc(img, thr=0.10, region=None):
    """Largest bright connected blob: centre and equivalent radius, and its mask."""
    m = (img.mean(-1) > thr)
    if region is not None:
        m &= region
    n, lab, st, cen = cv2.connectedComponentsWithStats(m.astype(np.uint8), 8)
    if n < 2:
        return None
    k = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    mask = lab == k
    mask = cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)).astype(bool)
    return float(cen[k][0]), float(cen[k][1]), float(np.sqrt(st[k, cv2.CC_STAT_AREA] / math.pi)), mask


def brightest(img, region=None, pct=99.9):
    lum = img.mean(-1)
    if region is not None:
        lum = np.where(region, lum, 0)
    ys, xs = np.nonzero(lum >= np.percentile(lum[lum > 0], pct))
    return float(np.median(xs)), float(np.median(ys))


def recolour_neptune(img):
    """Neptune's true colour (Irwin et al. 2024) is a pale greenish blue, close to Uranus."""
    hsv = cv2.cvtColor((img * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    m = (h > 95) & (h < 130) & (s > 60) & (v > 30)
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.0)
    h2 = h - 12 * m                      # towards cyan
    s2 = s * (1 - 0.42 * m)              # paler
    v2 = np.minimum(255, v * (1 + 0.18 * m))
    out = cv2.cvtColor(np.stack([h2, s2, v2], -1).clip(0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB)
    return out.astype(np.float32) / 255


# ---------------------------------------------------------------- scenes
# steps between updates (15 steps a second): every divisor of 360 keeps the loop exact
DIV = {"Pulse": 15, "Boil": 5, "Wave": 3, "Corona": 3, "Flicker": 3, "Glitter": 2}
FXCFG = {}
for _p in filter(None, os.environ.get("FXCFG", "").split(",")):
    FXCFG.update(json.load(open(_p)))      # per-video scene settings (see fx.json in each video folder)

DIM = {"titan": 0.86, "venus_surface": 0.88, "sun_surface": 0.9, "parker": 0.9, "mars_sunset": 0.92, "sun": 0.95,
       "mercury_surface": 0.92, "venus_space": 0.94, "rings": 0.95,
       "bh_giant_star": 0.70, "eu_betelgeuse": 0.80, "eu_early_universe": 0.74, "eu_recombination": 0.80, "eu_hubble_telescope": 0.86, "eu_pale_dot": 0.86, "eu_alpha_cen": 0.86, "eu_proxima_planet": 0.92, "bh_binary": 0.88, "bh_gaia": 0.90, "bh_horizon": 0.92, "bh_globular": 0.94, "bh_elliptical": 0.94}


class Scene:
    def __init__(self, name):
        self.n = name
        img = load(name)
        if name == "neptune":
            img = recolour_neptune(img)
        img *= DIM.get(name, FXCFG.get(name, {}).get("dim", 1.0))
        self.img = img
        lum = img.mean(-1)
        r, g, b = img[..., 0], img[..., 1], img[..., 2]
        seed = sum(map(ord, name))
        fx = []
        sky = None
        warm_hot = np.clip((lum - 0.30) / 0.25, 0, 1)

        def halo(thr=0.10, k=0.025, region=None, w=0.5):
            d = disc(img, thr, region)
            if d:
                cx, cy, R, m = d
                col = img[m].mean(0) if m.any() else np.array([0.6, 0.7, 0.9])
                col = col / max(col.max(), 1e-3)
                fx.append(Pulse(cx, cy, R * 1.15, R * 1.15, col, k, k, w))
            return d

        if name == "cabin":
            sky = np.hypot(xx - 112, yy - 104) < 112
            fx += [Pulse(400, 104, 26, 22, (1.0, 0.7, 0.35), 0.13, 0.03, 2.3, div=3), Pulse(400, 104, 26, 22, (1.0, 0.7, 0.35), 0.0, 0.016, 5.1, 1.3, div=3),
                   Pulse(430, 200, 140, 70, (1.0, 0.65, 0.3), 0.028, 0.007, 2.3, div=5), Puffs(378, 140, period=8.0, seed=3),
                   Pulse(315, 77, 4, 4, (1.0, 0.55, 0.15), 0.175, 0.175, 1.3, div=3), Pulse(315, 105, 4, 4, (1.0, 0.55, 0.15), 0.175, 0.175, 1.3, 1.7, div=3)]
        elif name == "sun":
            fx += [Boil(warm_hot, 1, 0.28, div=5), Pulse(470, 180, 260, 220, (1.0, 0.55, 0.2), 0.025, 0.025, 0.9)]
        elif name == "sun_surface":
            fx += [Boil(warm_hot, 5, 0.32, div=5), Pulse(*brightest(img), 120, 90, (1.0, 0.6, 0.25), 0.03, 0.02, 0.7)]
        elif name == "parker":
            fx += [Boil(warm_hot, 9, 0.28, div=5), Pulse(560, 220, 200, 200, (1.0, 0.55, 0.2), 0.02, 0.02, 0.8)]
        elif name == "nebula":
            sat = img.max(-1) - img.min(-1)
            neb = np.clip((sat - 0.12) / 0.25, 0, 1) * (lum > 0.12)
            cx, cy = brightest(img, region=(xx > 320))
            fx += [Boil(neb, 13, 0.16, w1=0.4, w2=0.9), Pulse(cx, cy, 10, 10, (0.9, 0.95, 1.0), 0.18, 0.08, 0.8), Pulse(cx, cy, 60, 60, (0.6, 0.8, 1.0), 0.03, 0.015, 0.5)]
        elif name == "mercury_surface":
            sunm = (lum > 0.55) & (yy < 130) & (xx > 360)
            fx += [Boil(sunm, 21, 0.18), Pulse(500, 85, 120, 60, (1.0, 0.8, 0.45), 0.03, 0.02, 0.6)]
            sky = yy < 120
        elif name == "venus_surface":
            fx += [Boil((yy < 150).astype(np.float32) * 0.6, 23, 0.05, w1=0.3, w2=0.6), Pulse(465, 45, 40, 30, (1.0, 0.7, 0.35), 0.05, 0.03, 0.5)]
            sky = yy < 0
        elif name == "aurora":
            green = (g > r + 0.06) & (g > b - 0.02) & (lum > 0.22)
            violet = (b > g) & (r > g) & (lum > 0.22)
            sky_aur = (green | violet) & (yy < 175)
            lake = (green | violet | (lum > 0.25)) & (yy > 225) & (xx > 180)
            fx += [Wave(cv2.GaussianBlur(sky_aur.astype(np.float32), (0, 0), 1.5), 0.32, w=0.55, seed=31),
                   Wave(cv2.GaussianBlur(lake.astype(np.float32), (0, 0), 1.5), 0.20, kx=TAU / 70, w=0.55, seed=32)]
            sky = yy < 180
        elif name == "earth_night":
            city = (r > 0.55) & (g > 0.40) & (b < 0.40) & (r > b + 0.2)
            fx += [Flicker(city, 41, 0.30, (0.6, 2.2)), Pulse(58, 50, 14, 14, (0.85, 0.9, 1.0), 0.05, 0.03, 0.5)]
            sky = None
        elif name == "earth":
            fx += [Pulse(350, 86, 34, 24, (1.0, 0.72, 0.38), 0.10, 0.06, 1.1)]
        elif name == "mars_sunset":
            fx += [Pulse(530, 152, 70, 40, (0.55, 0.72, 1.0), 0.05, 0.03, 0.45), Pulse(530, 155, 12, 10, (1.0, 1.0, 0.95), 0.08, 0.04, 0.8)]
            sky = yy < 0
        elif name == "olympus":
            fx += [Pulse(1000 / 2, 60, 260, 26, (1.0, 0.55, 0.6), 0.02, 0.015, 0.4)]
            sky = (yy < 120) & (xx < 380)
        elif name == "asteroids":
            sx, sy = brightest(img, region=(yy < 120) & (xx > 500))
            fx += [Pulse(sx, sy, 16, 16, (1.0, 0.85, 0.55), 0.10, 0.05, 0.7),
                   Particles(40, 51, (300, 0, 640, 360), (170, 190), (0.6, 1.4), (12, 12), (0.55, 0.5, 0.45), 1, alpha=0.6)]
        elif name == "ceres":
            halo(0.10, 0.02)
            fx += [Pulse(455, 157, 3, 3, (1, 1, 1), 0.25, 0.15, 0.9), Pulse(468, 170, 3, 3, (1, 1, 1), 0.25, 0.15, 0.9, 2.0)]
        elif name in ("jupiter", "redspot"):
            d = disc(img, 0.15)
            if d:
                fx.append(Boil(cv2.GaussianBlur(d[3].astype(np.float32), (0, 0), 3) * 0.8, seed, 0.07, cells=(40, 22), cells2=(90, 50), w1=0.35, w2=0.8))
            halo(0.15, 0.02)
        elif name == "io":
            hot = (r > 0.45) & (r > g + 0.18) & (g > b)
            fx += [Flicker(cv2.dilate(hot.astype(np.uint8), np.ones((2, 2))).astype(bool), 61, 0.25, (0.5, 1.6)),
                   Particles(70, 62, [(557, 98), (560, 96)], (-115, -65), (5, 11), (6, 8), (0.85, 0.82, 0.75), 1, alpha=0.55)]
        elif name == "europa":
            fx += [Glitter(img, (yy > 225), 71, 0.06, 0.6, 1.25, (1.2, 3.0))]
            jm = (xx > 330) & (yy < 225) & (lum > 0.2)
            fx += [Boil(cv2.GaussianBlur(jm.astype(np.float32), (0, 0), 3) * 0.8, 72, 0.06, cells=(40, 22), cells2=(90, 50), w1=0.35, w2=0.8)]
            sky = yy < 215
        elif name == "rings":
            fx += [Glitter(img, (yy > 170), 81, 0.08, 0.55, 1.35, (1.5, 4.0))]
            sky = (yy < 165) & (xx < 330)
        elif name == "saturn":
            fx += [Sparks(img, 7)]
        elif name == "titan":
            fx += [Glitter(img, (yy > 160) & (yy < 280) & (xx > 330) & (xx < 480), 91, 0.04, 0.5, 1.3, (1.5, 3.5)),
                   Pulse(415, 40, 30, 24, (1.0, 0.75, 0.4), 0.05, 0.03, 0.5)]
            sky = yy < 0
        elif name == "enceladus":
            src = [(440, 245), (470, 262), (490, 272), (515, 270), (545, 255)]
            fx += [Particles(90, 101, src, (95, 150), (6, 13), (6, 8), (0.85, 0.92, 1.0), 1, alpha=0.6),
                   Particles(40, 102, src, (60, 100), (5, 10), (6, 8), (0.85, 0.92, 1.0), 1, alpha=0.5)]
            halo(0.25, 0.02)
        elif name in ("uranus", "mercury_globe", "venus_space", "mars_globe", "pluto", "m_fullmoon"):
            d = halo(0.10, 0.025)
            if name in ("uranus", "venus_space") and d:
                fx.append(Boil(cv2.GaussianBlur(d[3].astype(np.float32), (0, 0), 3) * 0.8, seed, 0.05, cells=(40, 22), cells2=(90, 50), w1=0.3, w2=0.7))
        elif name == "neptune":
            halo(0.08, 0.03)
        elif name == "miranda":
            halo(0.15, 0.03, region=(yy < 150) & (xx < 380))
            sky = yy < 140
        elif name == "triton":
            fx += [Particles(60, 111, [(500, 232)], (-100, -80), (3, 7), (8, 12), (0.42, 0.42, 0.46), 1, drift=(0.6, 0), alpha=0.5)]
            halo(0.06, 0.025, region=(yy < 220) & (xx < 480) & (xx > 300))
            sky = yy < 210
        elif name == "charon_view":
            halo(0.2, 0.03, region=(yy < 190) & (xx > 380))
            sky = yy < 170
        elif name in ("voyager", "oort"):
            sx, sy = brightest(img, region=(yy < 200))
            fx += [Pulse(sx, sy, 10, 10, (1.0, 0.95, 0.85), 0.10, 0.05, 0.6)]
            if name == "oort":
                fx += [Particles(30, 121, (200, 0, 640, 360), (160, 200), (0.4, 1.0), (12, 12), (0.6, 0.65, 0.75), 1, alpha=0.5)]
        elif name == "m_impact":
            self.hot = np.clip(((r - b) - 0.25) / 0.3, 0, 1) * np.clip((lum - 0.2) / 0.3, 0, 1)
            fx.append(Boil(self.hot, 11, 0.55, cells=(90, 50), w1=0.8, w2=0.8))
            ys, xs = np.nonzero(lum > np.percentile(lum, 99.7))
            fl = (float(np.median(xs)), float(np.median(ys)))
            fx += [Particles(70, 5, [fl], (140, 250), (5, 16), (4, 8), (1.0, 0.6, 0.2)),
                   Particles(30, 6, [fl], (150, 240), (8, 20), (3, 6), (1.0, 0.85, 0.5)),
                   Pulse(fl[0], fl[1], 40, 34, (1.0, 0.8, 0.5), 0.10, 0.05, 1.7)]
            sky = lum < 0.25
        elif name == "m_ocean_moon":
            fx += [Glitter(img, (yy > 205) & (xx > 330), 21, 0.06), Pulse(520, 190, 10, 6, (1.0, 0.4, 0.15), 0.25, 0.15, 1.4),
                   Pulse(470, 70, 120, 110, (0.8, 0.85, 1.0), 0.035, 0.035, 0.5)]
            sky = yy < 200
        elif name == "m_footprint":
            bl = (b - r > 0.15) & (yy < 120)
            ys_, xs_ = np.nonzero(bl)
            ex, ey, er = float(xs_.mean()), float(ys_.mean()), float(np.sqrt(len(ys_) / math.pi))
            fx += [Pulse(ex, ey, er * 1.4, er * 1.4, (0.5, 0.7, 1.0), 0.05, 0.05, 0.6),
                   Particles(26, 31, (40, 150, 600, 340), (170, 190), (0.6, 1.6), (6, 12), (0.85, 0.85, 0.85), 1, (0, -0.3))]
            sky = yy < 120
        elif name == "m_eclipse":
            sub = lum[40:200, 360:560]
            ys, xs = np.nonzero(sub < 0.09)
            cx, cy = float(xs.mean() + 360), float(ys.mean() + 40)
            fx += [Corona(img, cx, cy, float(np.sqrt(len(ys) / math.pi))), Glitter(img, (yy > 270), 41, 0.06)]
            sky = yy < 230
        elif name == "m_beach":
            fx += [Glitter(img, (yy > 175) & (xx > 400), 51, 0.06), Pulse(452, 40, 26, 22, (0.85, 0.9, 1.0), 0.06, 0.06, 0.7)]
            sky = yy < 170
        # ---------------- Edge of the Universe (Nov 2026)
        elif name == "edge_hill":
            tree = (xx > 122) & (xx < 238) & (yy > 165)
            sky = ((yy < 228) | ((xx > 262) & (yy < 246))) & ~tree
            sat = img.max(-1) - img.min(-1)
            mw = cv2.GaussianBlur((np.clip((lum - 0.16) / 0.25, 0, 1) * (xx > 260) * (yy < 245)).astype(np.float32), (0, 0), 2.0)
            fx += [Boil(mw, 301, 0.10, w1=0.3, w2=0.7),
                   Pulse(249, 79, 16, 7, (0.85, 0.8, 1.0), 0.05, 0.035, 0.5),
                   Pulse(580, 233, 10, 10, (1.0, 0.95, 0.8), 0.06, 0.03, 0.6),
                   Glitter(img, (yy > 292) & (yy < 336) & (xx > 440), 302, 0.06)]
        elif name.startswith("eu_"):
            # Edge of the Universe stills (26 Nov 2026). Canvas coordinates (640x360).
            sat = img.max(-1) - img.min(-1)
            blur = lambda m, s=2.0: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
            neb = blur(np.clip((sat - 0.12) / 0.25, 0, 1) * np.clip((lum - 0.10) / 0.25, 0, 1))
            warm = blur(np.clip(((r - b) - 0.10) / 0.25, 0, 1) * np.clip((lum - 0.18) / 0.25, 0, 1))
            lamp = lambda x, y, k=0.13: [Pulse(x, y, 5, 6, (1.0, 0.65, 0.25), k, 0.04, 2.3, div=3),
                                         Pulse(x, y, 5, 6, (1.0, 0.65, 0.25), 0.0, 0.025, 5.1, 1.3, div=3),
                                         Pulse(x, y + 20, 90, 50, (1.0, 0.65, 0.3), 0.025, 0.007, 2.3, div=5)]
            space_neb = {"eu_orion_nebula": 0.14, "eu_spiral_top": 0.10, "eu_orion_arm": 0.10, "eu_andromeda": 0.08,
                         "eu_triangulum": 0.10, "eu_galaxy_rotation": 0.09, "eu_bullet": 0.12, "eu_cosmic_web": 0.12,
                         "eu_first_galaxies": 0.12, "eu_first_stars": 0.12, "eu_laniakea": 0.10, "eu_virgo": 0.08,
                         "eu_infinite": 0.07, "eu_lookback": 0.07, "eu_deep_field": 0.06, "eu_void": 0.08, "eu_cmb": 0.10,
                         "eu_pleiades": 0.10, "eu_heliopause": 0.10, "eu_pale_dot": 0.06, "eu_star_colours": 0.06,
                         "eu_stretched_light": 0.10, "eu_planck": 0.06}
            if name in space_neb:
                fx += [Boil(neb, sum(map(ord, name)) + 7, space_neb[name], w1=0.3, w2=0.7)]
            if name == "eu_romer":
                sky = (xx > 540) & (xx < 603) & (yy < 140); fx += lamp(596, 253)
            elif name == "eu_lighthouse":
                sky = (yy < 175) & ~((xx > 530) & (xx < 600)); fx += [Pulse(571, 69, 8, 8, (1.0, 0.85, 0.5), 0.12, 0.05, 1.3, div=3),
                                                                       Pulse(480, 78, 110, 14, (1.0, 0.9, 0.6), 0.03, 0.02, 0.8, div=3),
                                                                       Glitter(img, (yy > 200) & (xx < 420), 701, 0.06)]
            elif name == "eu_plates":
                sky = (xx < 70) & (yy < 190); fx += lamp(433, 60, 0.10) + [Pulse(353, 193, 40, 25, (1.0, 0.95, 0.8), 0.02, 0.01, 0.6, div=5)]
            elif name == "eu_bread":
                sky = (xx > 240) & (xx < 390) & (yy < 160); fx += lamp(433, 40, 0.10) + [Pulse(560, 133, 50, 45, (1.0, 0.55, 0.2), 0.05, 0.02, 1.1, div=3), Puffs(575, 105, period=8.0, seed=7)]
            elif name == "eu_old_television":
                sky = (xx > 437) & (xx < 610) & (yy < 118) & (lum < 0.3)
                tv = np.zeros((GH, GW), np.float32); tv[127:220, 473:567] = 1
                tv *= (lum > 0.25)
                fx += [Flicker(tv.astype(bool), 711, 0.35, (2.0, 5.0)), Pulse(520, 175, 70, 60, (0.75, 0.8, 0.95), 0.03, 0.012, 1.7, div=3)] + lamp(363, 120, 0.06)
            elif name == "eu_hooker":
                sky = ((xx > 300) & (xx < 345) & (yy < 120)) | ((xx > 460) & (xx < 545) & (yy < 70))
                fx += [Pulse(187, 293, 30, 22, (1.0, 0.25, 0.2), 0.05, 0.02, 0.6, div=5)]
            elif name == "eu_galileo":
                sky = (yy < 200) & (xx < 520); fx += lamp(567, 233, 0.10) + [Glitter(img, (yy > 200) & (yy < 245) & (xx > 150) & (xx < 330), 712, 0.06)]
            elif name == "eu_mountwilson":
                sky = (yy < 130) & ~((xx > 440) & (yy > 55)); fx += [Glitter(img, (yy > 225) & (yy < 290) & (xx < 270), 713, 0.08), Pulse(505, 110, 10, 8, (1.0, 0.85, 0.55), 0.06, 0.03, 0.7, div=5)]
            elif name == "eu_horn_antenna":
                sky = (yy < 160) & ~((xx > 285) & (xx < 560) & (yy < 215)); fx += [Pulse(580, 240, 8, 6, (1.0, 0.7, 0.35), 0.10, 0.04, 0.9, div=3)]
            elif name == "eu_dust_lanes":
                sky = yy < 255; mw = blur(np.clip((lum - 0.16) / 0.25, 0, 1) * (yy < 255)); fx += [Boil(mw, 714, 0.10, w1=0.3, w2=0.7)]
            elif name == "eu_magellanic":
                sky = (yy < 200) & ~((xx < 85) & (yy > 115)); fx += [Pulse(480, 80, 26, 22, (0.85, 0.9, 1.0), 0.05, 0.03, 0.5), Pulse(567, 133, 14, 12, (0.85, 0.9, 1.0), 0.05, 0.03, 0.5, 1.7),
                                       Glitter(img, (yy > 232) & (yy < 300) & (xx > 70), 715, 0.06)]
            elif name in ("eu_merger_sky", "eu_milkomeda"):
                sky = (yy < 160) | ((xx > 115) & (xx < 540) & (yy < 200))
                gal = blur(np.clip((lum - 0.18) / 0.3, 0, 1) * sky); fx += [Boil(gal, 716, 0.10, w1=0.3, w2=0.7), Glitter(img, (yy > 240) & (yy < 288) & (xx > 150) & (xx < 560), 717, 0.06)]
            elif name == "eu_horizon_shells":
                sky = yy < 100; mist = blur(np.clip((lum - 0.25) / 0.2, 0, 1) * (yy > 120) * (yy < 300), 3)
                fx += [Pulse(480, 53, 14, 14, (0.9, 0.95, 1.0), 0.05, 0.03, 0.5), Wave(mist, 0.09, kx=TAU / 160, w=0.4, seed=718)]
            elif name == "eu_proxima_planet":
                sky = (yy < 170) & ~(np.hypot(xx - 487, yy - 80) < 80)
                fx += [Pulse(487, 80, 90, 90, (1.0, 0.35, 0.2), 0.03, 0.02, 0.5), Boil(blur(np.hypot(xx - 487, yy - 80) < 76) * 0.6, 719, 0.10, w1=0.3, w2=0.6),
                       ]
            elif name == "eu_betelgeuse":
                fx += [Boil(warm, 721, 0.22, w1=0.35, w2=0.8)]
            elif name in ("eu_early_universe", "eu_recombination"):
                fx += [Boil(warm, 722, 0.14, w1=0.3, w2=0.6)]
            elif name == "eu_alpha_cen":
                fx += [Boil(warm, 723, 0.18, w1=0.4, w2=0.9), Pulse(73, 57, 6, 6, (1.0, 0.4, 0.3), 0.06, 0.04, 0.6)]
            elif name == "eu_sirius":
                sky = np.hypot(xx - 453, yy - 147) > 88
                fx += [Pulse(453, 147, 70, 70, (0.75, 0.85, 1.0), 0.04, 0.03, 0.6), Pulse(453, 147, 25, 25, (0.9, 0.95, 1.0), 0.05, 0.04, 1.1, 0.7)]
            elif name == "eu_starfield":
                fx += [Pulse(533, 120, 14, 14, (1.0, 0.85, 0.5), 0.05, 0.04, 0.6)]
            elif name == "eu_earth_moon":
                sky = (np.hypot(xx - 425, yy - 165) > 112) & (np.hypot(xx - 572, yy - 113) > 26)
                fx += [Pulse(400, 220, 80, 80, (0.5, 0.7, 1.0), 0.04, 0.03, 0.5)]
            elif name == "eu_hubble_telescope":
                sky = (yy < 330 - 0.48 * xx) & ~((xx > 380) & (xx < 610) & (yy < 260))
                fx += [Pulse(500, 280, 200, 90, (0.5, 0.7, 1.0), 0.03, 0.02, 0.5)]
            elif name == "eu_jwst":
                sky = ~((xx > 230) & (yy > 45))
                fx += [Pulse(467, 107, 50, 50, (1.0, 0.8, 0.4), 0.03, 0.025, 0.6), Pulse(505, 75, 6, 6, (1.0, 0.95, 0.8), 0.10, 0.08, 1.3, div=3)]
            elif name == "eu_redshift":
                fx += [Pulse(467, 153, 30, 30, (0.9, 0.95, 1.0), 0.04, 0.03, 0.8)]
        # ---------------- Black Holes (2 h video, 25 Nov 2026)
        else:
            sat = img.max(-1) - img.min(-1)
            warm = np.clip(((r - b) - 0.10) / 0.25, 0, 1) * np.clip((lum - 0.18) / 0.25, 0, 1)
            blur = lambda m, s=2.0: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
            if name == "bh_disk":
                fx += [Boil(blur(warm), 201, 0.16, w1=0.35, w2=0.8), Pulse(480, 165, 120, 80, (1.0, 0.62, 0.28), 0.02, 0.015, 0.5)]
            elif name == "bh_study":
                cx, cy = brightest(img, region=(xx > 520) & (yy > 150) & (yy < 300))
                fx += [Pulse(cx, cy, 4, 6, (1.0, 0.6, 0.2), 0.15, 0.04, 2.3, div=3), Pulse(cx, cy, 4, 6, (1.0, 0.6, 0.2), 0.0, 0.025, 5.1, 1.3, div=3),
                       Pulse(cx - 10, cy + 95, 140, 60, (1.0, 0.65, 0.3), 0.028, 0.007, 2.3, div=5)]
                sky = (xx > 398) & (xx < 578) & (yy < 172) & (lum < 0.35)
            elif name == "bh_giant_star":
                d = disc(img, 0.40, region=(xx > 300))
                if d:
                    fx += [Boil(blur(d[3], 3) * 0.9, 203, 0.20, w1=0.4, w2=0.9)]
                neb = np.clip((sat - 0.15) / 0.25, 0, 1) * (lum > 0.10) * (1 - (d[3].astype(np.float32) if d else 0))
                fx += [Boil(neb, 204, 0.12, w1=0.3, w2=0.7)]
                halo(0.40, 0.02, region=(xx > 300))
            elif name in ("bh_supernova", "bh_early"):
                neb = np.clip((sat - 0.12) / 0.25, 0, 1) * (lum > 0.10)
                cx, cy = brightest(img, region=(xx > 280))
                fx += [Boil(neb, 205, 0.15, w1=0.35, w2=0.8), Pulse(cx, cy, 8, 8, (1.0, 0.95, 0.85), 0.16, 0.08, 0.9), Pulse(cx, cy, 50, 50, (1.0, 0.8, 0.6), 0.03, 0.015, 0.5)]
            elif name == "bh_neutron":
                cx, cy = brightest(img, region=(xx > 330) & (yy > 80) & (yy < 260))
                beam = blur(cone(cx, cy, -57, 4, 0.10, smin=14) & (lum > 0.25), 1.5)
                fx += [Pulse(cx, cy, 9, 9, (0.8, 0.9, 1.0), 0.16, 0.10, 1.2), Pulse(cx, cy, 40, 40, (0.6, 0.75, 1.0), 0.03, 0.02, 1.2), Ripple(beam, cx, cy, 0.16, 45, 1.0)]
            elif name == "bh_binary":
                star = (b > 0.55) & (lum > 0.45) & (xx > 420)
                fx += [Boil(blur(star, 3), 207, 0.15, w1=0.4, w2=0.9), Boil(blur(warm), 208, 0.18, w1=0.5, w2=1.1)]
            elif name == "bh_gaia":
                fx += [Boil(blur(warm * (xx > 330), 3), 209, 0.20, w1=0.35, w2=0.8)]
            elif name == "bh_lens":
                fx += [Glitter(img, (np.hypot(xx - 485, yy - 158) < 190) & (np.hypot(xx - 485, yy - 158) > 55), 210, 0.06, 0.55, 1.3, (1.0, 2.6))]
            elif name == "bh_globular":
                cx, cy = brightest(img, region=(xx > 250))
                fx += [Glitter(img, np.hypot(xx - cx, yy - cy) < 170, 211, 0.05, 0.7, 1.25, (1.0, 2.5)), Pulse(cx, cy, 80, 80, (1.0, 0.85, 0.55), 0.03, 0.02, 0.5)]
            elif name == "bh_milkyway":
                cx, cy = brightest(img, region=(yy < 220) & (xx > 300))
                fx += [Glitter(img, (yy > 252) & (yy < 298) & (xx > 380), 212, 0.05, 0.6, 1.2, (1.2, 3.0)), Pulse(cx, cy, 60, 50, (0.9, 0.85, 0.75), 0.025, 0.015, 0.4)]
                sky = (yy < 225) & ~((xx > 68) & (xx < 226) & (yy > 128))
            elif name == "bh_observatory":
                beam = np.zeros((GH, GW), np.uint8); cv2.line(beam, (468, 162), (437, 46), 1, 3)
                laser = beam.astype(bool) & (r > b + 0.12) & (lum > 0.30)
                win = (r > 0.6) & (g > 0.45) & (b < 0.45) & (yy >= 205)
                cloud = (yy > 200) & (yy < 322) & (xx < 340 - (yy - 240) * 0.6) & (lum > 0.25)
                fx += [Ripple(blur(laser, 0.8), 468, 162, 0.22, 30, 1.2), Pulse(472, 175, 16, 22, (1.0, 0.7, 0.35), 0.03, 0.012, 0.6),
                       Flicker(win, 214, 0.08, (0.5, 1.5)), Boil(blur(cloud), 215, 0.05, w1=0.25, w2=0.5)]
                sky = (yy < 200) & ~cv2.dilate(beam, np.ones((5, 5), np.uint8)).astype(bool) & ~((xx > 388) & (yy > 132))
            elif name == "bh_s2":
                fx += [Glitter(img, np.hypot(xx - 485, yy - 148) < 200, 216, 0.06, 0.6, 1.3, (1.0, 2.6), maxext=7), Boil(blur(warm), 217, 0.08, w1=0.3, w2=0.7)]
            elif name == "bh_core":
                fx += [Glitter(img, (xx > 230), 218, 0.06, 0.65, 1.25, (1.0, 2.4)), Boil(blur(warm), 219, 0.07, w1=0.3, w2=0.6),
                       Pulse(465, 155, 30, 30, (1.0, 0.5, 0.3), 0.03, 0.02, 0.5)]
            elif name == "bh_ring":
                fx += [Boil(blur(warm), 220, 0.18, w1=0.35, w2=0.8), Pulse(448, 140, 110, 110, (1.0, 0.6, 0.25), 0.02, 0.012, 0.5)]
            elif name in ("bh_elliptical", "bh_quasar"):
                cx, cy = brightest(img, region=(xx > 300) & (yy > 60) & (yy < 300))
                jet = cone(cx, cy, -42.8, 3, 0.035, both=False, smin=16) if name == "bh_elliptical" else cone(cx, cy, 56, 3, 0.08, smin=16)
                jet = blur(jet & (lum > 0.25), 1.2)
                fx += [Pulse(cx, cy, 10, 10, (1.0, 0.97, 0.9), 0.12, 0.06, 0.8), Pulse(cx, cy, 70, 50, (1.0, 0.85, 0.6), 0.025, 0.012, 0.5), Ripple(jet, cx, cy, 0.16, 40, 1.0)]
            elif name == "bh_dish":
                dishes = ((xx > 476) & (xx < 628) & (yy > 104)) | ((xx > 292) & (yy > 180))
                mw = (sat > 0.05) & (lum > 0.25) & (yy < 200) & ~dishes
                fx += [Boil(blur(mw), 222, 0.06, w1=0.25, w2=0.6)]
                sky = (yy < 206) & ~dishes
            elif name == "bh_snowdish":
                green = (g > r + 0.08) & (g > b - 0.02) & (lum > 0.18) & (yy < 230)
                win = (r > 0.6) & (g > 0.45) & (b < 0.45)
                struct = ((xx > 380) & (xx < 584) & (yy > 60) & (yy < 182)) | ((xx > 422) & (yy > 148))
                fx += [Wave(blur(green, 1.5), 0.30, w=0.55, seed=223), Flicker(win & struct, 224, 0.08, (0.5, 1.5)),
                       Pulse(600, 187, 2.5, 2.5, (1.0, 0.35, 0.2), 0.10, 0.09, 1.0472)]
                sky = (yy < 240) & ~green & ~struct
            elif name == "bh_ligo":
                win = (r > 0.6) & (g > 0.45) & (b < 0.5) & (yy > 170)
                cx, cy = brightest(img, region=(yy > 130) & (yy < 190) & (xx > 400))
                fx += [Flicker(win, 225, 0.08, (0.5, 1.5)), Pulse(cx, cy, 140, 20, (1.0, 0.6, 0.35), 0.03, 0.02, 0.35)]
                sky = yy < 160
            elif name == "bh_merger":
                fx += [Boil(blur(lum > 0.30), 226, 0.12, w1=0.4, w2=0.9), Glitter(img, (xx > 250), 227, 0.08, 0.6, 1.3, (1.0, 2.4))]
            elif name == "bh_horizon":
                ring = (lum > 0.55) & (np.hypot(xx - 470, yy - 165) > 120) & (np.hypot(xx - 470, yy - 165) < 175)
                fx += [Swirl(blur(ring, 1.0), 470, 165, 0.10, 3, 0.35), Glitter(img, (xx > 280) & ~ring, 229, 0.06, 0.6, 1.3, (1.0, 2.4), maxext=7)]
            elif name == "bh_stream":
                fx += [Boil(blur(warm), 230, 0.18, w1=0.45, w2=1.0), Pulse(290, 85, 40, 40, (1.0, 0.6, 0.25), 0.04, 0.02, 0.6)]
            elif name == "bh_hawking":
                fx += [Pulse(460, 165, 70, 70, (0.75, 0.5, 1.0), 0.03, 0.02, 0.3), Pulse(460, 165, 40, 40, (0.8, 0.6, 1.0), 0.02, 0.012, 0.5, 1.0)]
            elif name == "bh_farfuture":
                fx += [Boil(blur((lum > 0.10) & (xx > 200)), 231, 0.08, w1=0.25, w2=0.6)]
        cfg = FXCFG.get(name)
        if cfg:
            # Config-driven effects (added 27 Nov 2026). Canvas coordinates 640x360. Keys:
            # sky: "all" or [[x0,y0,x1,y1],...] where stars may twinkle; nosky: rects removed from it;
            # neb / warm: Boil strength on saturated (nebula) or warm-bright areas; glow: [[x,y,rx,ry,r,g,b,base,amp,w]];
            # lamp: [[x,y]]; glitter: [[x0,y0,x1,y1]]; flicker: [[x0,y0,x1,y1,amp]]; wave: [[x0,y0,x1,y1,strength]];
            # snow / bubbles: number of drifting specks (marine snow falls, bubbles rise); dim: brightness factor.
            sat_ = img.max(-1) - img.min(-1)
            bl_ = lambda m, s=2.0: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
            def rects_(rs):
                m = np.zeros((GH, GW), bool)
                for x0, y0, x1, y1 in rs:
                    m[int(y0):int(y1), int(x0):int(x1)] = True
                return m
            sd = sum(map(ord, name))
            if "sky" in cfg:
                sky = None if cfg["sky"] == "all" else rects_(cfg["sky"])
            if cfg.get("nosky"):
                sky = (np.ones((GH, GW), bool) if sky is None else sky) & ~rects_(cfg["nosky"])
            if cfg.get("neb"):
                fx.append(Boil(bl_(np.clip((sat_ - 0.12) / 0.25, 0, 1) * np.clip((lum - 0.10) / 0.25, 0, 1)), sd + 1, cfg["neb"], w1=0.3, w2=0.7))
            if cfg.get("warm"):
                fx.append(Boil(bl_(np.clip(((r - b) - 0.10) / 0.25, 0, 1) * np.clip((lum - 0.18) / 0.25, 0, 1)), sd + 2, cfg["warm"], w1=0.35, w2=0.8))
            for g in cfg.get("glow", []):
                fx.append(Pulse(g[0], g[1], g[2], g[3], tuple(g[4:7]), g[7], g[8], g[9]))
            for x, y in cfg.get("lamp", []):
                fx += [Pulse(x, y, 5, 6, (1.0, 0.65, 0.25), 0.12, 0.04, 2.3, div=3), Pulse(x, y, 5, 6, (1.0, 0.65, 0.25), 0.0, 0.025, 5.1, 1.3, div=3),
                       Pulse(x, y + 20, 90, 50, (1.0, 0.65, 0.3), 0.025, 0.007, 2.3, div=5)]
            for i, rr in enumerate(cfg.get("glitter", [])):
                fx.append(Glitter(img, rects_([rr]), sd + 10 + i, 0.06))
            for i, rr in enumerate(cfg.get("flicker", [])):
                fx.append(Flicker(rects_([rr[:4]]) & (lum > 0.2), sd + 20 + i, rr[4] if len(rr) > 4 else 0.3, (2.0, 5.0)))
            for i, rr in enumerate(cfg.get("wave", [])):
                fx.append(Wave(bl_(rects_([rr[:4]]) * (lum > 0.10), 3), rr[4], kx=TAU / 120, w=0.45, seed=sd + 30 + i))
            if cfg.get("snow"):
                fx.append(Particles(int(cfg["snow"]), sd + 40, (0, -10, GW, GH), (80, 100), (1.0, 2.6), (8, 12), (0.72, 0.82, 0.88), 1, (0, 0), 0.45))
            if cfg.get("bubbles"):
                fx.append(Particles(int(cfg["bubbles"]), sd + 41, (0, 60, GW, GH + 10), (262, 278), (2.0, 4.0), (6, 12), (0.8, 0.9, 1.0), 1, (0, 0), 0.5))
        self.fx = fx
        self.tw = Twinkle(img, seed, sky)

    def frame(self, t):
        """t is scene-local time; the result is periodic in P."""
        k = math.floor(t * STEP + 1e-6) % NSTEP
        f = self.img.copy()
        self.tw.apply(f, (k // 2) * 2 / STEP)   # stars twinkle at 7.5 steps a second
        for e in self.fx:
            d = getattr(e, "div", None) or DIV.get(type(e).__name__, 1)
            e.apply(f, (k // d) * d / STEP)      # big, slow effects update less often (smaller files)
        return np.clip(f, 0, 1)


# ---------------------------------------------------------------- title card
def title_layer(title):
    hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    lay = np.zeros((GH, GW, 3), np.float32); a = np.zeros((GH, GW), np.float32)
    f16 = ImageFont.truetype(FONT, 16); f8 = ImageFont.truetype(FONT, 8)
    lines = title.split("\n")
    tw = max(int(f16.getlength(s)) for s in lines)
    x0, x1 = 320 - tw // 2 - 28, 320 + tw // 2 + 28
    y0, y1 = 104, 222 + 22 * (len(lines) - 1)
    a[y0:y1, x0:x1] = 0.92; lay[y0:y1, x0:x1] = hexc("#1a0f33")
    for (xa, ya, xb, yb) in ((x0, y0, x1, y0 + 2), (x0, y1 - 2, x1, y1), (x0, y0, x0 + 2, y1), (x1 - 2, y0, x1, y1)):
        lay[ya:yb, xa:xb] = hexc("#bfe6ff"); a[ya:yb, xa:xb] = 1
    for (cx, cy) in ((x0, y0), (x1 - 2, y0), (x0, y1 - 2), (x1 - 2, y1 - 2)):
        a[cy:cy + 2, cx:cx + 2] = 0
    logo = np.asarray(Image.open("/home/claude/sleep/brand/logos2/Sleep Sci-Fi logo 28.png").convert("RGB"))
    grid = logo[12::25, 12::25][:40, :40]
    keep = np.ones(grid.shape[:2], bool)
    for c in ("#1a0f33", "#24154a", "#311b61", "#ffffff", "#bfe6ff", "#ffe9a8"):
        cc = (hexc(c) * 255).astype(int)
        keep &= ~np.all(np.abs(grid.astype(int) - cc) <= 6, -1)
    mx, my = 300, y0 + 2
    sub = lay[my:my + 40, mx:mx + 40]; sa = a[my:my + 40, mx:mx + 40]
    sub[keep] = grid[keep] / 255.0; sa[keep] = 1

    def txt(s, fnt, y, c, sh=None):
        w = int(fnt.getlength(s)); x = 320 - w // 2
        for (dx, dy, cc) in (((2, 2, sh),) if sh else ()) + ((0, 0, c),):
            im = Image.new("L", (GW, GH), 0); ImageDraw.Draw(im).text((x + dx, y + dy), s, font=fnt, fill=255)
            m = np.asarray(im) > 127
            lay[m] = hexc(cc); a[m] = 1
    txt("SLEEP SCI-FI", f8, y0 + 50, "#bfe6ff")
    for i, s in enumerate(lines):
        txt(s, f16, y0 + 70 + 22 * i, "#ffe9c4", "#0e0820")
    txt("SCIENCE TO FALL ASLEEP TO", f8, y1 - 22, "#8f7fc4")
    return lay, a


# ---------------------------------------------------------------- subscribe animation (CTA only)
_hex = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
CURSOR = ["X.........", "XX........", "XWX.......", "XWWX......", "XWWWX.....", "XWWWWX....", "XWWWWWX...",
          "XWWWWWWX..", "XWWWWXXXX.", "XWXWWX....", "XX.XWWX...", "X...XWX...", "....XX...."]
BELL = ["....XX....", "...XWWX...", "..XWWWWX..", "..XWWWWX..", ".XWWWWWWX.", ".XWWWWWWX.", "XWWWWWWWWX",
        "XXXXXXXXXX", "....XX...."]


def _sprite(lay, a, rows, x, y, col, edge="#0e0820"):
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch == "." or not (0 <= y + j < GH and 0 <= x + i < GW):
                continue
            lay[y + j, x + i] = _hex(edge) if ch == "X" else col
            a[y + j, x + i] = 1


def _text(lay, a, s, fnt, x, y, col, centre=False):
    w = int(fnt.getlength(s))
    if centre:
        x -= w // 2
    im = Image.new("L", (GW, GH), 0); ImageDraw.Draw(im).text((x, y), s, font=fnt, fill=255)
    m = np.asarray(im) > 127
    lay[m] = _hex(col); a[m] = 1


class CTA:
    """A small pixel panel in the channel's dialog style (the title card's colours): the sleepy planet mascot,
    "SLEEP SCI-FI" and a soft red SUBSCRIBE button. A pixel cursor drifts in and presses it, the button
    turns to SUBSCRIBED with a little bell that rocks, and "z" letters float up from the mascot.
    Dithers in and out. Placed bottom centre, over the quiet part of the cabin. u runs from 0 to W seconds."""
    def __init__(self, W):
        self.W = W
        self.f8 = ImageFont.truetype(FONT, 8)
        logo = np.asarray(Image.open("/home/claude/sleep/brand/logos2/Sleep Sci-Fi logo 28.png").convert("RGB"))
        grid = logo[12::25, 12::25][:40, :40]
        keep = np.ones(grid.shape[:2], bool)
        for c in ("#1a0f33", "#24154a", "#311b61", "#ffffff", "#bfe6ff", "#ffe9a8"):
            keep &= ~np.all(np.abs(grid.astype(int) - (_hex(c) * 255).astype(int)) <= 6, -1)
        self.mascot, self.mkeep = grid / 255.0, keep
        self.x0, self.y0, self.w, self.h = 222, 292, 196, 52
        self.bx, self.by, self.bw, self.bh = self.x0 + 52, self.y0 + 25, 112, 18

    def layer(self, u):
        lay = np.zeros((GH, GW, 3), np.float32); a = np.zeros((GH, GW), np.float32)
        x0, y0, x1, y1 = self.x0, self.y0, self.x0 + self.w, self.y0 + self.h
        a[y0:y1, x0:x1] = 0.92; lay[y0:y1, x0:x1] = _hex("#1a0f33")
        for (xa, ya, xb, yb) in ((x0, y0, x1, y0 + 2), (x0, y1 - 2, x1, y1), (x0, y0, x0 + 2, y1), (x1 - 2, y0, x1, y1)):
            lay[ya:yb, xa:xb] = _hex("#bfe6ff"); a[ya:yb, xa:xb] = 1
        for (cx, cy) in ((x0, y0), (x1 - 2, y0), (x0, y1 - 2), (x1 - 2, y1 - 2)):
            a[cy:cy + 2, cx:cx + 2] = 0
        mx, my = x0 + 6, y0 + 6
        bob = 1 if (u % 3.0) > 1.5 else 0                       # the planet breathes up and down one pixel
        sub = lay[my - bob:my - bob + 40, mx:mx + 40]; sa = a[my - bob:my - bob + 40, mx:mx + 40]
        sub[self.mkeep] = self.mascot[self.mkeep]; sa[self.mkeep] = 1
        for k in range(2):                                        # "z" letters float up from the mascot
            ph = ((u + k * 1.2) % 2.4) / 2.4
            if ph < 0.85:
                _text(lay, a, "z", self.f8, mx + 28 + k * 6, my + 10 - int(ph * 11), "#bfe6ff" if k else "#8f7fc4")
        _text(lay, a, "SLEEP SCI-FI", self.f8, self.bx, y0 + 10, "#bfe6ff")
        T_MOVE, T_PRESS = 1.7, 3.0
        done = u >= T_PRESS
        down = 1 if T_PRESS <= u < T_PRESS + 0.2 else 0
        bx, by, bw, bh = self.bx, self.by + down, self.bw, self.bh
        fill, txt = ("#3a2d5c", "#bfe6ff") if done else ("#b8404f", "#ffe9c4")
        lay[by:by + bh, bx:bx + bw] = _hex(fill); a[by:by + bh, bx:bx + bw] = 1
        lay[by + bh - 2:by + bh, bx:bx + bw] = _hex("#0e0820")    # pixel button shadow
        a[by, bx] = a[by, bx + bw - 1] = a[by + bh - 1, bx] = a[by + bh - 1, bx + bw - 1] = 0
        _text(lay, a, "SUBSCRIBED" if done else "SUBSCRIBE", self.f8, bx + bw // 2, by + 4, txt, centre=True)
        if done:                                                  # the bell appears and rocks gently, then rests
            rock = 0 if u > T_PRESS + 1.6 else (1 if int((u - T_PRESS) * 5) % 2 else -1)
            _sprite(lay, a, BELL, bx + bw + 6 + rock, by + 4, _hex("#ffe9a8"))
        if T_MOVE - 0.3 <= u < T_PRESS + 0.9:                    # the cursor drifts in, presses, then fades
            q = min(1.0, max(0.0, (u - T_MOVE) / (T_PRESS - 0.1 - T_MOVE)))
            q = q * q * (3 - 2 * q)
            sx, sy, ex, ey = x1 + 40, y1 + 14, bx + bw // 2 + 14, self.by + 9
            cl, ca = np.zeros_like(lay), np.zeros_like(a)
            _sprite(cl, ca, CURSOR, int(sx + (ex - sx) * q), int(sy + (ey - sy) * q) + down, _hex("#ffffff"))
            vis = min(1.0, (u - (T_MOVE - 0.3)) / 0.3, (T_PRESS + 0.9 - u) / 0.4)
            m = (ca > 0) & (BAYER < vis)
            lay[m] = cl[m]; a[m] = 1
        return lay, a

    def apply(self, f, u):
        if not (0 <= u < self.W):
            return f
        q = min(1.0, u / 0.6, (self.W - u) / 0.7)              # dither in and out like the title card
        lay, a = self.layer(u)
        m = (BAYER < q) & (a > 0)
        return np.where(m[..., None], f * (1 - a[..., None]) + lay * a[..., None], f)


# ---------------------------------------------------------------- encoding
def encoder(out, nsteps):
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{GW}x{GH}", "-r", str(STEP), "-i", "-",
           "-vf", "scale=2560:1440:flags=neighbor,fps=30,format=yuv420p", "-frames:v", str(nsteps * 2),
           "-c:v", "libx264", "-preset", os.environ.get("X264_PRESET", "veryfast"), "-crf", os.environ.get("X264_CRF", "26"),
           "-tune", "animation", "-x264-params", "keyint=720:min-keyint=60:bframes=3", "-threads", os.environ.get("X264_THREADS", "1"),
           "-an", "-video_track_timescale", "15360", out]
    return subprocess.Popen(cmd, stdin=subprocess.PIPE)


def to8(f):
    return (np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8)


def render_loop(name, out):
    sc = Scene(name)
    tmp = out[:-4] + ".part.mp4"
    p = encoder(tmp, NSTEP)
    for i in range(NSTEP):
        p.stdin.write(to8(sc.frame(i / STEP)).tobytes())
    p.stdin.close()
    if p.wait() == 0:
        os.replace(tmp, out)
    return out


def check_loop(name, ts=(0.0, 3.4, 11.7, 19.9)):
    """Raw periodicity test: every effect drawn at t and at t + P must match.
    (Scene.frame wraps t into one period, so comparing frame(0) with frame(P) would always pass.)"""
    sc = Scene(name)
    worst = 0.0
    for t in ts:
        a, b = sc.img.copy(), sc.img.copy()
        sc.tw.apply(a, t); sc.tw.apply(b, t + P)
        for e in sc.fx:
            e.apply(a, t); e.apply(b, t + P)
        worst = max(worst, float(np.abs(a - b).max()))
    return worst


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "check":
        for n in sys.argv[2:]:
            print(n, "loop diff", check_loop(n))
    elif cmd == "loop":
        od = os.environ.get("LOOPDIR", "/home/claude/sleep/solar/loops")
        os.makedirs(od, exist_ok=True)
        for n in sys.argv[2:]:
            print(render_loop(n, f"{od}/{n}.mp4"), flush=True)
    elif cmd == "sheet":
        names = sys.argv[2:]
        fr = []
        for n in names:
            sc = Scene(n)
            fr.append(to8(sc.frame(5.0)))
        rows = [np.hstack(fr[i:i + 3] + [np.zeros_like(fr[0])] * (3 - len(fr[i:i + 3]))) for i in range(0, len(fr), 3)]
        cv2.imwrite("/tmp/fx_sheet.png", np.vstack(rows)[..., ::-1])
