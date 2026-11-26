"""Sleep Sci-Fi pixel test 2: three minutes on the Moon. Six painted stills animated in code
at 640x360, scaled x3 with nearest neighbour, dither dissolves between scenes."""
import math, os, sys
import numpy as np, cv2, subprocess
from PIL import Image, ImageDraw, ImageFont
from pxtest import GW, GH, FPS, BAYER, xx, yy, load, smooth_noise, Twinkle, glow

DUR = 189.0
AUDIO = "/home/claude/sleep/audio/mix4.m4a"
OUT = "/home/claude/sleep/out/sleep-scifi-pixel-the-moon-3min.mp4"
NAMES = ["m_impact", "m_ocean_moon", "m_fullmoon", "m_footprint", "m_eclipse", "m_beach"]
CUTS = [0.0, 40.3, 64.9, 94.4, 129.7, 162.7, DUR]
XF = 1.6
FONT = "/home/claude/sleep/fonts/press-start-2p-latin-400-normal.ttf"


class Glitter:
    """Bright specks on water: twinkle faster and harder than stars."""
    def __init__(self, img, region, seed, thr=0.07):
        u8 = (img * 255).astype(np.uint8)
        bg = cv2.medianBlur(u8, 5).astype(np.float32) / 255
        m = ((img.mean(-1) - bg.mean(-1)) > thr) & region
        self.ys, self.xs = np.nonzero(m)
        rng = np.random.default_rng(seed)
        n = len(self.ys)
        self.ph = rng.uniform(0, 2 * math.pi, n); self.om = rng.uniform(2.0, 5.5, n)
        self.bg = bg[self.ys, self.xs]; self.orig = img[self.ys, self.xs]

    def apply(self, f, t):
        s = 0.25 + 1.05 * (0.5 + 0.5 * np.sin(self.om * t + self.ph))
        f[self.ys, self.xs] = np.clip(self.bg + (self.orig - self.bg) * s[:, None], 0, 1)


class Particles:
    def __init__(self, n, seed, origin, ang, speed, life, colr, size=1, drift=(0, 0), spawn=None):
        rng = np.random.default_rng(seed)
        self.t0 = rng.uniform(0, life[1], n)
        self.a = np.radians(rng.uniform(*ang, n))
        self.v = rng.uniform(*speed, n)
        self.L = rng.uniform(*life, n)
        self.o = np.asarray(origin, np.float32)
        self.spawn = spawn
        if spawn is not None:
            self.sx = rng.uniform(spawn[0], spawn[2], n); self.sy = rng.uniform(spawn[1], spawn[3], n)
        self.c = np.asarray(colr, np.float32); self.size = size; self.drift = drift

    def apply(self, f, t):
        age = (t + self.t0) % self.L
        p = age / self.L
        if self.spawn is None:
            x = self.o[0] + np.cos(self.a) * self.v * age
            y = self.o[1] + np.sin(self.a) * self.v * age
        else:
            x = self.sx + np.cos(self.a) * self.v * age + self.drift[0] * age
            y = self.sy + np.sin(self.a) * self.v * age + self.drift[1] * age
        al = np.sin(np.pi * p) * 0.9
        for xi, yi, a in zip(x.astype(int), y.astype(int), al):
            if 0 <= xi < GW - self.size and 0 <= yi < GH - self.size:
                f[yi:yi + self.size, xi:xi + self.size] = f[yi:yi + self.size, xi:xi + self.size] * (1 - a) + self.c * a


class Scene:
    def __init__(self, name):
        self.n = name
        self.img = load(name)
        lum = self.img.mean(-1)
        self.fx = []
        sky = None
        if name == "m_impact":
            r, g, b = self.img[..., 0], self.img[..., 1], self.img[..., 2]
            self.hot = np.clip(((r - b) - 0.25) / 0.3, 0, 1) * np.clip((lum - 0.2) / 0.3, 0, 1)
            self.A, self.B = smooth_noise(11, (90, 50)), smooth_noise(12, (90, 50))
            ys, xs = np.nonzero(lum > np.percentile(lum, 99.7))
            self.flash = (float(np.median(xs)), float(np.median(ys)))
            self.fx.append(Particles(70, 5, self.flash, (140, 250), (5, 16), (4, 9), (1.0, 0.6, 0.2)))
            self.fx.append(Particles(30, 6, self.flash, (150, 240), (8, 20), (3, 6), (1.0, 0.85, 0.5)))
            sky = lum < 0.25
        elif name == "m_ocean_moon":
            self.fx.append(Glitter(self.img, (yy > 205) & (xx > 330) & (xx < 640), 21, 0.06))
            sky = yy < 200
        elif name == "m_fullmoon":
            sky = None
        elif name == "m_footprint":
            sky = yy < 120
            bl = (self.img[..., 2] - self.img[..., 0] > 0.15) & (yy < 120)
            ys_, xs_ = np.nonzero(bl)
            self.earth = (float(xs_.mean()), float(ys_.mean()), float(np.sqrt(len(ys_) / math.pi)))
            self.fx.append(Particles(26, 31, (0, 0), (170, 190), (0.6, 1.6), (6, 12), (0.85, 0.85, 0.85), 1, (0, -0.3), (40, 150, 600, 340)))
        elif name == "m_eclipse":
            sub = lum[40:200, 360:560]
            ys, xs = np.nonzero(sub < 0.09)
            self.cx, self.cy = float(xs.mean() + 360), float(ys.mean() + 40)
            rr = np.hypot(xx - self.cx, yy - self.cy)
            self.R = float(np.sqrt(len(ys) / math.pi))
            self.corona = np.clip((lum - 0.12) / 0.4, 0, 1) * (rr > self.R + 1) * (rr < self.R * 3.2)
            self.th = np.arctan2(yy - self.cy, xx - self.cx)
            self.rr = rr
            self.fx.append(Glitter(self.img, (yy > 270), 41, 0.06))
            sky = yy < 230
        elif name == "m_beach":
            self.fx.append(Glitter(self.img, (yy > 175) & (xx > 400) & (xx < 640), 51, 0.06))
            sky = yy < 170
        self.tw = Twinkle(self.img, abs(hash(name)) % 997, sky)

    def frame(self, t):
        t = math.floor(t * 15) / 15
        f = self.img.copy()
        self.tw.apply(f, t)
        if self.n == "m_impact":
            v = self.A * math.cos(0.8 * t) + self.B * math.sin(0.8 * t)
            f *= (1 + self.hot * v * 0.55)[..., None]
            glow(f, self.flash[0], self.flash[1], 40, 34, (1.0, 0.8, 0.5), 0.10 + 0.05 * math.sin(1.7 * t))
        elif self.n == "m_ocean_moon":
            glow(f, 520, 190, 10, 6, (1.0, 0.4, 0.15), 0.25 + 0.15 * math.sin(1.4 * t))
            glow(f, 470, 70, 120, 110, (0.8, 0.85, 1.0), 0.035 * (1 + math.sin(0.5 * t)))
        elif self.n == "m_fullmoon":
            glow(f, 470, 170, 170, 170, (0.75, 0.82, 1.0), 0.03 * (1 + math.sin(0.45 * t)))
        elif self.n == "m_footprint":
            ex_, ey_, er_ = self.earth
            glow(f, ex_, ey_, er_ * 1.4, er_ * 1.4, (0.5, 0.7, 1.0), 0.05 * (1 + math.sin(0.6 * t)))
        elif self.n == "m_eclipse":
            w = 0.5 + 0.5 * np.sin(self.th * 9 + t * 0.35) * np.sin(self.th * 5 - t * 0.22 + self.rr * 0.05)
            f *= (1 + self.corona * (w - 0.5) * 0.5)[..., None]
        elif self.n == "m_beach":
            glow(f, 452, 40, 26, 22, (0.85, 0.9, 1.0), 0.06 * (1 + math.sin(0.7 * t)))
        for e in self.fx:
            e.apply(f, t)
        return np.clip(f, 0, 1)


def title_layer():
    hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    lay = np.zeros((GH, GW, 3), np.float32); a = np.zeros((GH, GW), np.float32)
    f16 = ImageFont.truetype(FONT, 16); f8 = ImageFont.truetype(FONT, 8)
    title = "THE MOON IS LEAVING"
    tw = int(f16.getlength(title))
    x0, x1 = 320 - tw // 2 - 28, 320 + tw // 2 + 28
    y0, y1 = 112, 236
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
    txt(title, f16, y0 + 70, "#ffe9c4", "#0e0820")
    txt("SCIENCE TO FALL ASLEEP TO", f8, y0 + 100, "#8f7fc4")
    return lay, a


def compose(scenes, tl, ta, t):
    k = max(j for j in range(len(NAMES)) if CUTS[j] <= t)
    f = scenes[k].frame(t - CUTS[k])
    if k + 1 < len(NAMES) and t > CUTS[k + 1] - XF / 2:
        q = (t - (CUTS[k + 1] - XF / 2)) / XF
        f = np.where((BAYER < q)[..., None], scenes[k + 1].frame(t - CUTS[k + 1]), f)
    if k > 0 and t < CUTS[k] + XF / 2:
        q = (t - (CUTS[k] - XF / 2)) / XF
        f = np.where((BAYER < q)[..., None], f, scenes[k - 1].frame(t - CUTS[k - 1]))
    T_IN, T_OUT = 0.9, 4.5
    if T_IN <= t <= T_OUT:
        q = min(1, (t - T_IN) / 0.5, (T_OUT - t) / 0.5)
        m = (BAYER < q) & (ta > 0)
        f = np.where(m[..., None], f * (1 - ta[..., None]) + tl * ta[..., None], f)
    q = min(1.0, t / 1.2, (DUR - t) / 3.0)
    if q < 1:
        f = np.where((BAYER < q)[..., None], f, 0)
    return f


def main():
    scenes = [Scene(n) for n in NAMES]
    tl, ta = title_layer()
    if len(sys.argv) > 1 and sys.argv[1] == "still":
        ts = [2.5, 30, 50, 80, 110, 145, 175, 40.3]
        fr = [compose(scenes, tl, ta, t) for t in ts]
        sheet = np.vstack([np.hstack(fr[:4]), np.hstack(fr[4:])])
        cv2.imwrite("/tmp/moon_still.png", (np.clip(sheet, 0, 1)[..., ::-1] * 255).astype(np.uint8))
        return
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    tmp = OUT.replace(".mp4", ".part.mp4")
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{GW}x{GH}", "-r", str(FPS), "-i", "-",
           "-i", AUDIO, "-map", "0:v", "-map", "1:a", "-vf", "scale=1920:1080:flags=neighbor,format=yuv420p",
           "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-tune", "animation", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", tmp]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(int(DUR * FPS)):
        f = compose(scenes, tl, ta, i / FPS)
        p.stdin.write((np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes())
    p.stdin.close()
    if p.wait() == 0:
        os.replace(tmp, OUT)
        print(OUT)


if __name__ == "__main__":
    main()
