"""Logo kit: a 2000 px float canvas, signed-distance shapes, gradients, glows,
noise, text (straight and on an arc), sphere helpers, save at 1000 px."""
import math, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

S = 2000
OUT = 1000
C = S / 2
FONTS = "/home/claude/sleep/fonts/"
OUTDIR = "/home/claude/sleep/brand/logos2/"
os.makedirs(OUTDIR, exist_ok=True)

Y, X = np.mgrid[0:S, 0:S].astype(np.float32)
X += 0.5
Y += 0.5


def col(c):
    if isinstance(c, str):
        h = c.lstrip("#")
        return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)
    return np.asarray(c, np.float32)


def canvas(c="#000000"):
    img = np.empty((S, S, 3), np.float32)
    img[:] = col(c)
    return img


def rad(d):
    return d * math.pi / 180


def cov(d, w=1.6):
    return np.clip(0.5 - d / w, 0, 1).astype(np.float32)


def rot(x, y, ang_deg):
    a = rad(ang_deg)
    c, s = math.cos(a), math.sin(a)
    return x * c + y * s, -x * s + y * c


# ---------------------------------------------------------------- SDFs
def d_circle(cx, cy, r):
    return np.hypot(X - cx, Y - cy) - r


def d_ring(cx, cy, r, th):
    return np.abs(np.hypot(X - cx, Y - cy) - r) - th / 2


def d_ellipse(cx, cy, a, b, ang=0.0):
    x, y = rot(X - cx, Y - cy, ang)
    k = np.sqrt((x / a) ** 2 + (y / b) ** 2) + 1e-6
    g = np.sqrt((x / a ** 2) ** 2 + (y / b ** 2) ** 2) + 1e-9
    return (k - 1) * k / g


def d_box(cx, cy, hw, hh, ang=0.0, r=0.0):
    x, y = rot(X - cx, Y - cy, ang)
    qx = np.abs(x) - hw + r
    qy = np.abs(y) - hh + r
    return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r


def d_seg(ax, ay, bx, by, r):
    px, py = X - ax, Y - ay
    ux, uy = bx - ax, by - ay
    h = np.clip((px * ux + py * uy) / (ux * ux + uy * uy + 1e-9), 0, 1)
    return np.hypot(px - ux * h, py - uy * h) - r


def d_polyline(pts, r, pad=None):
    """Distance to a polyline (capsule chain), computed in its bounding box only."""
    pts = np.asarray(pts, np.float32)
    pad = (r + 8) if pad is None else pad
    x0 = int(max(0, pts[:, 0].min() - pad)); x1 = int(min(S, pts[:, 0].max() + pad + 1))
    y0 = int(max(0, pts[:, 1].min() - pad)); y1 = int(min(S, pts[:, 1].max() + pad + 1))
    out = np.full((S, S), 1e4, np.float32)
    if x1 <= x0 or y1 <= y0:
        return out
    xs, ys = X[y0:y1, x0:x1], Y[y0:y1, x0:x1]
    best = np.full(xs.shape, 1e9, np.float32)
    for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
        px, py = xs - ax, ys - ay
        ux, uy = bx - ax, by - ay
        h = np.clip((px * ux + py * uy) / (ux * ux + uy * uy + 1e-9), 0, 1)
        best = np.minimum(best, (px - ux * h) ** 2 + (py - uy * h) ** 2)
    out[y0:y1, x0:x1] = np.sqrt(best) - r
    return out


def d_star4(cx, cy, r, p=0.55, ang=0.0):
    x, y = rot(X - cx, Y - cy, ang)
    f = (np.abs(x) / r) ** p + (np.abs(y) / r) ** p
    return (f - 1) * r * 0.35


def d_crescent(cx, cy, r, ox, oy, r2):
    return np.maximum(d_circle(cx, cy, r), -d_circle(cx + ox, cy + oy, r2))


def poly_mask(pts):
    m = np.zeros((S, S), np.uint8)
    cv2.fillPoly(m, [np.round(np.asarray(pts) * 16).astype(np.int32)], 255, cv2.LINE_AA, shift=4)
    return m.astype(np.float32) / 255


def bez(p0, p1, p2, p3, n=60):
    t = np.linspace(0, 1, n)[:, None]
    p0, p1, p2, p3 = map(lambda p: np.asarray(p, np.float32), (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3


def arc_pts(cx, cy, rx, ry, a0, a1, n=120, ang=0.0):
    t = np.radians(np.linspace(a0, a1, n))
    x, y = rx * np.cos(t), ry * np.sin(t)
    a = rad(ang)
    return np.stack([cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a)], 1)


# ---------------------------------------------------------------- paint
def over(img, a, c, op=1.0):
    a = (np.clip(a, 0, 1) * op)[..., None]
    c = col(c) if not (isinstance(c, np.ndarray) and c.ndim == 3) else c
    img *= 1 - a
    img += a * c
    return img


def add(img, a, c, k=1.0):
    c = col(c) if not (isinstance(c, np.ndarray) and c.ndim == 3) else c
    img += a[..., None] * c * k
    return img


def mul(img, a, c):
    c = col(c) if not (isinstance(c, np.ndarray) and c.ndim == 3) else c
    img *= 1 - a[..., None] * (1 - c)
    return img


def screen(img, a, c):
    c = col(c) if not (isinstance(c, np.ndarray) and c.ndim == 3) else c
    img[:] = 1 - (1 - img) * (1 - a[..., None] * c)
    return img


def ramp(t, stops):
    t = np.clip(t, 0, 1)
    out = np.zeros(t.shape + (3,), np.float32)
    ps = [s[0] for s in stops]
    cs = [col(s[1]) for s in stops]
    for i in range(3):
        out[..., i] = np.interp(t, ps, [c[i] for c in cs])
    return out


def lin_t(ang=90.0, t0=0.0, t1=1.0):
    a = rad(ang)
    t = ((X - C) * math.cos(a) + (Y - C) * math.sin(a)) / S + 0.5
    return np.clip((t - t0) / (t1 - t0 + 1e-9), 0, 1)


def rad_t(cx, cy, r):
    return np.clip(np.hypot(X - cx, Y - cy) / r, 0, 1)


def blur(a, sig):
    if sig < 0.5:
        return a
    if sig > 10:
        k = max(2, int(sig / 5))
        n = S // k
        small = cv2.resize(a, (n, n), interpolation=cv2.INTER_AREA)
        small = cv2.GaussianBlur(small, (0, 0), sig / k)
        return cv2.resize(small, (S, S), interpolation=cv2.INTER_LINEAR)
    return cv2.GaussianBlur(a, (0, 0), sig)


def noise(scale, seed=0, octaves=1, pers=0.5):
    rng = np.random.default_rng(seed)
    out = np.zeros((S, S), np.float32)
    amp, tot, sc = 1.0, 0.0, float(scale)
    for _ in range(octaves):
        n = max(3, int(S / sc) + 3)
        g = rng.random((n, n)).astype(np.float32)
        out += cv2.resize(g, (S, S), interpolation=cv2.INTER_CUBIC) * amp
        tot += amp
        amp *= pers
        sc /= 2
    return out / tot


def white_noise(seed=0, ch=1):
    rng = np.random.default_rng(seed)
    return rng.random((S, S) if ch == 1 else (S, S, ch)).astype(np.float32)


def stars(img, n, seed, rmin=1.2, rmax=4.5, c="#ffffff", region=None, bright=(0.35, 1.0), glow=0.0):
    rng = np.random.default_rng(seed)
    acc = np.zeros((S, S), np.float32)
    for _ in range(n):
        x, y = rng.uniform(0, S), rng.uniform(0, S)
        if region is not None and region[int(min(S - 1, y)), int(min(S - 1, x))] < 0.5:
            continue
        r = rmin + (rmax - rmin) * rng.random() ** 3
        b = rng.uniform(*bright)
        cv2.circle(acc, (int(x * 16), int(y * 16)), int(r * 16), float(b), -1, cv2.LINE_AA, shift=4)
    if glow:
        acc = acc + blur(acc, glow) * 2.5
    add(img, np.clip(acc, 0, 2), c)
    return img


# ---------------------------------------------------------------- text
def font(name, size):
    return ImageFont.truetype(FONTS + name, int(size))


def text_mask(txt, fname, size, cx, cy, tracking=0.0, anchor="mm"):
    f = font(fname, size)
    im = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(im)
    if not tracking:
        d.text((cx, cy), txt, font=f, fill=255, anchor=anchor)
    else:
        widths = [f.getlength(ch) for ch in txt]
        total = sum(widths) + tracking * (len(txt) - 1)
        x = cx - total / 2
        for ch, w in zip(txt, widths):
            d.text((x, cy), ch, font=f, fill=255, anchor="l" + anchor[1])
            x += w + tracking
    return np.asarray(im, np.float32) / 255


def arc_text_mask(txt, fname, size, cx, cy, r, center_deg=-90.0, tracking=0.0, bottom=False):
    """Text set on a circle. Top text reads clockwise with letters pointing out;
    bottom text reads left to right with letters pointing in. r is the radius of
    the text's vertical middle."""
    f = font(fname, size)
    widths = [f.getlength(ch) for ch in txt]
    total = sum(widths) + tracking * (len(txt) - 1)
    span = total / r
    out = np.zeros((S, S), np.float32)
    pos = -total / 2
    for ch, w in zip(txt, widths):
        mid = pos + w / 2
        pos += w + tracking
        if ch == " ":
            continue
        g = int(size * 2)
        im = Image.new("L", (g, g), 0)
        ImageDraw.Draw(im).text((g / 2, g / 2), ch, font=f, fill=255, anchor="mm")
        gm = np.asarray(im, np.float32) / 255
        if bottom:
            th = rad(center_deg) - mid / r
            right = (math.sin(th), -math.cos(th))
            down = (math.cos(th), math.sin(th))
        else:
            th = rad(center_deg) + mid / r
            right = (-math.sin(th), math.cos(th))
            down = (-math.cos(th), -math.sin(th))
        px, py = cx + r * math.cos(th), cy + r * math.sin(th)
        ax = ay = g / 2
        M = np.array([[right[0], down[0], px - ax * right[0] - ay * down[0]],
                      [right[1], down[1], py - ax * right[1] - ay * down[1]]], np.float32)
        out = np.maximum(out, cv2.warpAffine(gm, M, (S, S), flags=cv2.INTER_LINEAR))
    return out


# ---------------------------------------------------------------- spheres
def sphere(cx, cy, r):
    dx = (X - cx) / r
    dy = (Y - cy) / r
    rr = dx * dx + dy * dy
    nz = np.sqrt(np.clip(1 - rr, 0, 1))
    return dx, dy, nz, cov(d_circle(cx, cy, r))


def norm3(v):
    v = np.asarray(v, np.float32)
    return v / np.linalg.norm(v)


def tex_sphere(tex, nx, ny, nz, rotm, mask):
    """Sample an equirectangular texture for view-space normals."""
    h, w = tex.shape[:2]
    ys, xs = np.nonzero(mask > 0)
    out = np.zeros((S, S, tex.shape[2] if tex.ndim == 3 else 1), np.float32)
    if len(ys) == 0:
        return out
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    n = np.stack([nx[y0:y1, x0:x1], ny[y0:y1, x0:x1], nz[y0:y1, x0:x1]], -1) @ rotm.T
    lon = np.arctan2(n[..., 0], n[..., 2])
    lat = np.arcsin(np.clip(-n[..., 1], -1, 1))
    mx = ((lon / (2 * np.pi) + 0.5) * w).astype(np.float32)
    my = ((0.5 - lat / np.pi) * h).astype(np.float32)
    smp = cv2.remap(tex, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)
    if smp.ndim == 2:
        smp = smp[..., None]
    out[y0:y1, x0:x1] = smp
    return out


def rotmat(yaw=0.0, pitch=0.0, roll=0.0):
    a, b, c = rad(yaw), rad(pitch), rad(roll)
    Ry = np.array([[math.cos(a), 0, math.sin(a)], [0, 1, 0], [-math.sin(a), 0, math.cos(a)]], np.float32)
    Rx = np.array([[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]], np.float32)
    Rz = np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]], np.float32)
    return Ry @ Rx @ Rz


# ---------------------------------------------------------------- output
def tonemap(img, k=1.0):
    return 1 - np.exp(-np.maximum(img, 0) * k)


def save(img, n, grain=0.0, seed=7):
    out = cv2.resize(np.clip(img, 0, 1).astype(np.float32), (OUT, OUT), interpolation=cv2.INTER_AREA)
    rng = np.random.default_rng(seed)
    if grain:
        out = out + rng.standard_normal((OUT, OUT, 1)).astype(np.float32) * grain
    out = out * 255 + rng.uniform(-0.5, 0.5, (OUT, OUT, 1))
    out = np.clip(out + 0.5, 0, 255).astype(np.uint8)
    p = os.path.join(OUTDIR, f"Sleep Sci-Fi logo {n:02d}.png")
    cv2.imwrite(p, out[..., ::-1])
    return p
