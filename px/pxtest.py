"""Sleep Sci-Fi, pixel test: one minute of narration over six painted pixel stills,
animated in code at the native 640x360 grid and scaled x3 with nearest neighbour."""
import math, subprocess, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

GW, GH, FPS = 640, 360, 30
DUR = 66.0
AUDIO = "/home/claude/sleep/audio/mix3.m4a"
OUT = "/home/claude/sleep/out/sleep-scifi-pixel-test.mp4"
NAMES = ["sun", "earth", "jupiter", "saturn", "neptune", "cabin"]
CUTS = [0.0, 8.0, 20.0, 30.4, 36.0, 45.4, DUR]
XF = 1.2
yy, xx = np.mgrid[0:GH, 0:GW].astype(np.float32)
B8 = np.array([[0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38],
               [60, 28, 52, 20, 62, 30, 54, 22], [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25],
               [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21]], np.float32)
BAYER = (np.tile(B8, (GH // 8 + 1, GW // 8 + 1))[:GH, :GW] + 0.5) / 64


def load(n):
    im = cv2.imread(f"/home/claude/sleep/px/ai/{n}.png")[..., ::-1]
    return cv2.resize(im, (GW, GH), interpolation=cv2.INTER_AREA).astype(np.float32) / 255


def smooth_noise(seed, cells=(64, 36)):
    g = np.random.default_rng(seed).random((cells[1], cells[0])).astype(np.float32)
    return cv2.resize(g, (GW, GH), interpolation=cv2.INTER_CUBIC) - 0.5


class Twinkle:
    def __init__(self, img, seed, region=None):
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
        ph = rng.uniform(0, 2 * math.pi, n); om = rng.uniform(1.0, 3.4, n); am = rng.uniform(0.15, 1.0, n) ** 0.7
        self.ph, self.om, self.am = ph[comp], om[comp], am[comp]
        self.bg = bg[self.ys, self.xs]
        self.orig = img[self.ys, self.xs]

    def apply(self, f, t):
        s = 1 - self.am * 0.75 * (0.5 - 0.5 * np.sin(self.om * t + self.ph))
        f[self.ys, self.xs] = self.bg + (self.orig - self.bg) * s[:, None]


def glow(f, cx, cy, rx, ry, colr, k):
    g = np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) / 2)
    f += g[..., None] * np.asarray(colr, np.float32) * k


def puffs(f, x, y, t, n=6, h=46, speed=0.14, size=6, a=0.22, seed=0):
    rng = np.random.default_rng(seed)
    offs = rng.random(n)
    layer = np.zeros((GH, GW), np.float32)
    for k in range(n):
        p = (t * speed + offs[k]) % 1.0
        cx = x + math.sin(p * 5.5 + k) * 4
        cy = y - p * h
        r = size * (0.5 + p)
        cv2.ellipse(layer, (int(cx * 4), int(cy * 4)), (int(r * 4), int(r * 0.8 * 4)), 0, 0, 360, a * math.sin(math.pi * p), -1, cv2.LINE_AA, shift=2)
    layer = cv2.GaussianBlur(layer, (0, 0), 1.2)
    f += layer[..., None] * np.array([0.92, 0.92, 0.98], np.float32)


class Scene:
    def __init__(self, name):
        self.name = name
        self.img = load(name)
        reg = None
        if name == "cabin":
            reg = (np.hypot(xx - 112, yy - 104) < 112)
        self.tw = Twinkle(self.img, hash(name) % 1000, reg)
        lum = self.img.mean(-1)
        if name == "sun":
            self.A, self.B = smooth_noise(1), smooth_noise(2)
            self.A2, self.B2 = smooth_noise(3, (160, 90)), smooth_noise(4, (160, 90))
            self.mask = np.clip((lum - 0.30) / 0.25, 0, 1)
        if name == "saturn":
            u8 = (self.img * 255).astype(np.uint8)
            bl = cv2.medianBlur(u8, 5).mean(-1) / 255
            cand = np.argwhere((lum > np.percentile(lum, 99.6)) & (bl > 0.4))
            rng = np.random.default_rng(7)
            self.sparks = [(tuple(cand[i]), 0.6 + j * 1.6) for j, i in enumerate(rng.choice(len(cand), 3, replace=False))]

    def frame(self, t):
        t = math.floor(t * 15) / 15
        f = self.img.copy()
        self.tw.apply(f, t)
        if self.name == "sun":
            v = self.A * math.cos(0.7 * t) + self.B * math.sin(0.7 * t) + 0.6 * (self.A2 * math.cos(1.6 * t + 1) + self.B2 * math.sin(1.6 * t + 1))
            f *= (1 + self.mask * v * 0.28)[..., None]
            glow(f, 470, 180, 260, 220, (1.0, 0.55, 0.2), 0.025 * (1 + math.sin(0.9 * t)))
        elif self.name == "earth":
            glow(f, 350, 86, 34, 24, (1.0, 0.72, 0.38), 0.10 + 0.06 * math.sin(1.1 * t))
        elif self.name == "saturn":
            for (y, x), t0 in self.sparks:
                p = (t - t0) % 4.8
                if p < 1.0:
                    a = math.sin(math.pi * p) * 0.9
                    for dx, dy, w in ((0, 0, 1), (1, 0, .6), (-1, 0, .6), (0, 1, .6), (0, -1, .6), (2, 0, .3), (-2, 0, .3), (0, 2, .3), (0, -2, .3)):
                        yy_, xx_ = y + dy, x + dx
                        if 0 <= yy_ < GH and 0 <= xx_ < GW:
                            f[yy_, xx_] = np.clip(f[yy_, xx_] + a * w, 0, 1)
        elif self.name == "neptune":
            t0, dur = 2.6, 0.9
            if t0 <= t <= t0 + dur + 0.5:
                p = (t - t0) / dur
                x0, y0, x1, y1 = 70, 40, 230, 110
                for k in range(26):
                    q = p - k * 0.012
                    if 0 <= q <= 1:
                        x, y = int(x0 + (x1 - x0) * q), int(y0 + (y1 - y0) * q)
                        a = (1 - k / 26) * (1 - max(0, p - 1) / 0.5)
                        f[y, x] = np.clip(f[y, x] + a * np.array([0.9, 0.95, 1.0]), 0, 1)
        elif self.name == "cabin":
            fl = 0.7 + 0.2 * math.sin(2.3 * t) + 0.1 * math.sin(5.1 * t + 1.3)
            glow(f, 400, 104, 26, 22, (1.0, 0.7, 0.35), 0.16 * fl)
            glow(f, 430, 200, 140, 70, (1.0, 0.65, 0.3), 0.035 * fl)
            puffs(f, 378, 140, t, seed=3)
            for (x, y), ph in (((315, 77), 0.0), ((315, 105), 1.7)):
                glow(f, x, y, 4, 4, (1.0, 0.55, 0.15), 0.35 * (0.5 + 0.5 * math.sin(1.3 * t + ph)))
        return np.clip(f, 0, 1)


def title_layer():
    """A pixel dialog panel with the mascot from logo 28, the name and the tagline."""
    hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    lay = np.zeros((GH, GW, 3), np.float32); a = np.zeros((GH, GW), np.float32)
    x0, y0, x1, y1 = 182, 100, 458, 240
    a[y0:y1, x0:x1] = 0.92; lay[y0:y1, x0:x1] = hexc("#1a0f33")
    for (xa, ya, xb, yb, c) in ((x0, y0, x1, y0 + 2, "#bfe6ff"), (x0, y1 - 2, x1, y1, "#bfe6ff"), (x0, y0, x0 + 2, y1, "#bfe6ff"), (x1 - 2, y0, x1, y1, "#bfe6ff"),
                                (x0 + 4, y0 + 4, x1 - 4, y0 + 5, "#3d2275"), (x0 + 4, y1 - 5, x1 - 4, y1 - 4, "#3d2275")):
        lay[ya:yb, xa:xb] = hexc(c); a[ya:yb, xa:xb] = 1
    for (cx, cy) in ((x0, y0), (x1 - 2, y0), (x0, y1 - 2), (x1 - 2, y1 - 2)):
        a[cy:cy + 2, cx:cx + 2] = 0
    logo = np.asarray(Image.open("/home/claude/sleep/brand/logos2/Sleep Sci-Fi logo 28.png").convert("RGB"))
    grid = logo[12::25, 12::25][:40, :40]
    keep = np.ones(grid.shape[:2], bool)
    for c in ("#1a0f33", "#24154a", "#311b61", "#ffffff", "#bfe6ff", "#ffe9a8"):
        cc = (hexc(c) * 255).astype(int)
        keep &= ~np.all(np.abs(grid.astype(int) - cc) <= 6, -1)
    grid = cv2.resize(grid, (80, 80), interpolation=cv2.INTER_NEAREST)
    keep = cv2.resize(keep.astype(np.uint8), (80, 80), interpolation=cv2.INTER_NEAREST).astype(bool)
    mx, my = 280, y0 - 4
    sub = lay[my:my + 80, mx:mx + 80]; sa = a[my:my + 80, mx:mx + 80]
    sub[keep] = grid[keep] / 255.0; sa[keep] = 1
    my = y0 + 34
    f16 = ImageFont.truetype("/home/claude/sleep/fonts/press-start-2p-latin-400-normal.ttf", 16)
    f8 = ImageFont.truetype("/home/claude/sleep/fonts/press-start-2p-latin-400-normal.ttf", 8)
    def txt(s, fnt, y, c, sh=None):
        w = int(fnt.getlength(s)); x = (x0 + x1) // 2 - w // 2
        for (dx, dy, cc) in (((2, 2, sh),) if sh else ()) + ((0, 0, c),):
            im = Image.new("L", (GW, GH), 0); ImageDraw.Draw(im).text((x + dx, y + dy), s, font=fnt, fill=255)
            m = np.asarray(im) > 127
            lay[m] = hexc(cc); a[m] = 1
    txt("SLEEP SCI-FI", f16, my + 50, "#ffe9c4", "#0e0820")
    txt("SCIENCE TO FALL ASLEEP TO", f8, my + 78, "#bfe6ff")
    for k, (zx, zy) in enumerate(((mx + 36, my + 2), (mx + 44, my - 4))):
        pass
    return lay, a


def main():
    scenes = [Scene(n) for n in NAMES]
    tl, ta = title_layer()
    T_IN, T_OUT = 45.9, 52.2
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    tmp = OUT.replace(".mp4", ".part.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{GW}x{GH}", "-r", str(FPS), "-i", "-",
           "-i", AUDIO, "-map", "0:v", "-map", "1:a", "-vf", "scale=1920:1080:flags=neighbor,format=yuv420p",
           "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-tune", "animation", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", tmp]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    N = int(DUR * FPS)
    for i in range(N):
        t = i / FPS
        k = max(j for j in range(len(NAMES)) if CUTS[j] <= t)
        f = scenes[k].frame(t - CUTS[k])
        # dither dissolve into the next scene around each cut
        if k + 1 < len(NAMES) and t > CUTS[k + 1] - XF / 2:
            q = (t - (CUTS[k + 1] - XF / 2)) / XF
            g = scenes[k + 1].frame(t - CUTS[k + 1])
            f = np.where((BAYER < q)[..., None], g, f)
        if k > 0 and t < CUTS[k] + XF / 2:
            q = (t - (CUTS[k] - XF / 2)) / XF
            g = scenes[k - 1].frame(t - CUTS[k - 1])
            f = np.where((BAYER < q)[..., None], f, g)
        # title card
        if T_IN <= t <= T_OUT:
            q = min(1, (t - T_IN) / 0.5, (T_OUT - t) / 0.5)
            m = (BAYER < q) & (ta > 0)
            f = np.where(m[..., None], f * (1 - ta[..., None]) + tl * ta[..., None], f)
        # fade from and to black, dithered
        q = min(1.0, t / 1.0, (DUR - t) / 2.0)
        if q < 1:
            f = np.where((BAYER < q)[..., None], f, 0)
        p.stdin.write((np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes())
    p.stdin.close()
    if p.wait() == 0:
        os.replace(tmp, OUT)
        print(OUT)


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == "still":
        scenes = {n: Scene(n) for n in NAMES}
        tl, ta = title_layer()
        outs = []
        for n, t in (("sun", 3.0), ("earth", 2.0), ("saturn", 1.1), ("neptune", 3.1), ("cabin", 1.0)):
            outs.append(scenes[n].frame(t))
        c = scenes["cabin"].frame(2.0)
        c = c * (1 - ta[..., None]) + tl * ta[..., None]
        outs.append(c)
        sheet = np.vstack([np.hstack(outs[:3]), np.hstack(outs[3:])])
        cv2.imwrite("/tmp/px_still.png", (np.clip(sheet, 0, 1)[..., ::-1] * 255).astype(np.uint8))
    else:
        main()
