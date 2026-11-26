"""Sleep Sci-Fi logos, round 2: one logo per style family. python3 logos2.py 16 17 ..."""
import sys, math
import numpy as np, cv2
from lk import *

SRC = "/home/claude/sleep/real/src/"
REG = {}


def reg(n):
    def w(f):
        REG[n] = f
        return f
    return w


def load_rgb(p):
    im = cv2.imread(p, cv2.IMREAD_COLOR)
    return im[..., ::-1].astype(np.float32) / 255


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# =================================================================== REAL PHOTO
@reg(16)
def real_moon():
    """NASA LRO colour map lit as a thin crescent, with earthshine on the night side."""
    tex = cv2.imread("/home/claude/sleep/dl/tex2/lroc_color_poles_4k.tif", cv2.IMREAD_UNCHANGED)[..., ::-1].astype(np.float32) / 255
    img = canvas("#010205")
    img[:] = ramp(rad_t(C, C, S * 0.75), [(0, "#070a14"), (1, "#000000")])
    R = S * 0.37
    cx, cy = C + 20, C
    nx, ny, nz, m = sphere(cx, cy, R)
    alb = tex_sphere(tex, nx, ny, nz, rotmat(8, -6, 0), m)
    lum = alb.mean(-1, keepdims=True)
    alb = alb / 0.62
    L = norm3((-0.80, 0.30, -0.52))
    ndl = nx * L[0] + ny * L[1] + nz * L[2]
    mu0 = np.maximum(ndl, 0)
    ls = mu0 / (mu0 + nz + 0.02)
    soft = smooth(-0.015, 0.09, ndl)
    shade = (0.62 * ls * 2.0 + 0.38 * mu0) * soft
    lit = alb * shade[..., None] * 1.18 * m[..., None]
    earth = alb * (0.022 + 0.018 * nz[..., None]) * col("#9fb6ff")
    moon = lit + earth
    glow = blur(lit.mean(-1), 26) * 0.32 + blur(lit.mean(-1), 110) * 0.38
    add(img, glow, "#c9d4f0")
    stars(img, 70, 3, 1.0, 3.2, "#dfe6ff", region=(d_circle(cx, cy, R + 60) > 0).astype(np.float32), bright=(0.08, 0.5))
    over(img, m, moon)
    img = tonemap(img * 1.05, 1.25) / tonemap(np.float32(1.05), 1.25)
    return img, 0.012


@reg(17)
def real_saturn():
    """Cassini's 'Day the Earth Smiled' mosaic: Saturn backlit by the Sun."""
    im = load_rgb(SRC + "PIA17172.jpg")
    side = 4350
    cx, cy = 4500, 1885
    pad = side
    big = cv2.copyMakeBorder(im, pad, pad, pad, pad, cv2.BORDER_REFLECT)
    x0, y0 = cx - side // 2 + pad, cy - side // 2 + pad
    crop = big[y0:y0 + side, x0:x0 + side].copy()
    # soften the reflected strips at top and bottom so they read as dark sky
    yy = np.arange(side)[:, None] + (cy - side // 2)
    outside = ((yy < 0) | (yy >= im.shape[0])).astype(np.float32)
    outside = cv2.GaussianBlur(outside, (0, 0), 120)[..., None]
    bl = cv2.GaussianBlur(crop, (0, 0), 60)
    crop = crop * (1 - outside) + bl * outside * 0.6
    img = cv2.resize(crop, (S, S), interpolation=cv2.INTER_AREA)
    img = np.clip((img - 0.012) / 0.95, 0, 1)
    lum = img.mean(-1, keepdims=True)
    img = np.clip(lum + (img - lum) * 1.18, 0, 1)
    img = img ** 1.04
    v = 1 - 0.85 * smooth(0.70, 1.02, rad_t(C, C, S / 2))
    img *= v[..., None]
    return img, 0.006


@reg(18)
def real_earthset():
    """Artemis II: a crescent Earth setting behind the Moon's limb."""
    im = load_rgb(SRC + "art002e021169.jpg")
    cx, cy, side = 3600, 1880, 2300
    crop = im[cy - side // 2:cy + side // 2, cx - side // 2:cx + side // 2]
    img = cv2.resize(crop, (S, S), interpolation=cv2.INTER_AREA)
    img = np.clip((img - 0.015) / 0.9, 0, 1) ** 1.05
    v = 1 - 0.6 * smooth(0.78, 1.05, rad_t(C, C, S / 2))
    img *= v[..., None]
    return img, 0.008


# =================================================================== 3D CLAY
import r3d
from r3d import *


def arc_dist(u, v, cx, cy, r, a0, a1):
    """Distance from 2D points to a circular arc between angles a0..a1 (degrees, math orientation)."""
    du, dv = u - cx, v - cy
    ang = np.degrees(np.arctan2(dv, du)) % 360
    a0 %= 360; a1 %= 360
    inside = (ang >= a0) & (ang <= a1) if a0 <= a1 else (ang >= a0) | (ang <= a1)
    d_arc = np.abs(np.hypot(du, dv) - r)
    e0 = np.hypot(u - (cx + r * math.cos(math.radians(a0))), v - (cy + r * math.sin(math.radians(a0))))
    e1 = np.hypot(u - (cx + r * math.cos(math.radians(a1))), v - (cy + r * math.sin(math.radians(a1))))
    return np.where(inside, d_arc, np.minimum(e0, e1))


def render3d(sdf, shade, W, cam, target, fov, bg):
    ro, rd = camera_rays(W, cam, target, fov)
    t, hit = march(sdf, ro, rd)
    out = np.zeros((W * W, 3), np.float32)
    idx = np.nonzero(hit)[0]
    p = ro[idx] + rd[idx] * t[idx, None]
    n = normal(sdf, p)
    out[idx] = shade(p, n, sdf(p)[1], rd[idx])
    img = out.reshape(W, W, 3)
    a = hit.reshape(W, W).astype(np.float32)
    img = cv2.resize(img, (S, S), interpolation=cv2.INTER_CUBIC)
    a = np.clip(cv2.resize(a, (S, S), interpolation=cv2.INTER_LINEAR), 0, 1)
    a = cv2.GaussianBlur(a, (0, 0), 0.7)
    res = bg.copy()
    over(res, a, np.clip(img, 0, 4))
    return res, a


def light_terms(sdf, p, n, rd, L, wrapk=0.35, shadow_k=9.0):
    ndl = n @ L
    wrap = np.clip((ndl + wrapk) / (1 + wrapk), 0, 1)
    sh = soft_shadow(sdf, p + n * 0.012, L, k=shadow_k)
    ao = ambient_occ(sdf, p, n)
    v = -rd
    h = nrm(L + v)
    ndh = np.clip((n * h).sum(-1), 0, 1)
    fres = (1 - np.clip((n * v).sum(-1), 0, 1)) ** 3
    return wrap, sh, ao, ndh, fres


@reg(19)
def clay_moon():
    moonc = np.array([0, 0, 0], np.float32)
    craters = [(nrm(np.array([0.62, 0.55, 0.56], np.float32)), 0.16), (nrm(np.array([0.78, 0.2, 0.6], np.float32)), 0.1),
               (nrm(np.array([-0.72, -0.35, 0.6], np.float32)), 0.12), (nrm(np.array([0.35, 0.82, 0.45], np.float32)), 0.08)]
    dA = nrm(np.array([-0.30, 0.95, 0.12], np.float32))
    A = dA * 0.86
    B = A + nrm(np.array([0.42, 1, 0.05], np.float32)) * 0.78
    T = B + np.array([0.72, -0.30, 0.08], np.float32)
    Rb = align_y(dA)
    clouds = [((-0.95, -0.98, 0.35), 0.42), ((-0.42, -1.08, 0.55), 0.52), ((0.25, -1.1, 0.6), 0.55),
              ((0.86, -0.98, 0.38), 0.44), ((0.0, -1.32, 0.3), 0.5), ((-1.35, -1.12, 0.15), 0.3), ((1.3, -1.1, 0.12), 0.3)]

    def sdf(p):
        d0 = sd_sphere(p, moonc, 1.0)
        for c, r in craters:
            d0 = smax(d0, -sd_sphere(p, c * (1 + 0.55 * r), r), 0.04)
        d1 = smin(sd_round_cone(p, A, B, 0.50, 0.25), sd_round_cone(p, B, T, 0.25, 0.085), 0.1)
        d2 = sd_torus(p, A + dA * 0.04, 0.50, 0.12, Rb)
        d4 = sd_sphere(p, T + np.array([0.07, -0.09, 0], np.float32), 0.17)
        d3 = None
        for c, r in clouds:
            e = sd_ellipsoid(p, c, (r, r * 0.82, r))
            d3 = e if d3 is None else smin(d3, e, 0.16)
        d3 = smax(d3, -(p[:, 1] + 1.5), 0.1)
        ds = np.stack([d0, d1, d2, d3, d4], 1)
        return ds.min(1), ds.argmin(1)

    L = nrm(np.array([-0.55, 0.72, 0.62], np.float32))
    base = np.array([[0.98, 0.88, 0.62], [0.16, 0.66, 0.66], [0.18, 0.74, 0.72], [0.95, 0.93, 1.0], [1.0, 0.93, 0.74]], np.float32)

    def shade(p, n, mat, rd):
        c = base[mat].copy()
        m0 = mat == 0
        u, v = p[:, 0], p[:, 1]
        eye = np.minimum(arc_dist(u, v, -0.34, 0.14, 0.15, 200, 340), arc_dist(u, v, 0.34, 0.14, 0.15, 200, 340))
        mouth = arc_dist(u, v, 0.0, -0.10, 0.075, 210, 330)
        ink = np.clip(1 - (np.minimum(eye - 0.026, mouth - 0.02)) / 0.008, 0, 1) * m0 * (p[:, 2] > 0)
        blush = (np.exp(-((u + 0.56) ** 2 + (v + 0.06) ** 2) / 0.012) + np.exp(-((u - 0.56) ** 2 + (v + 0.06) ** 2) / 0.012)) * m0 * (p[:, 2] > 0)
        c = c * (1 - 0.55 * blush[:, None]) + np.array([1.0, 0.55, 0.55], np.float32) * 0.55 * blush[:, None]
        c = c * (1 - ink[:, None]) + np.array([0.27, 0.18, 0.30], np.float32) * ink[:, None]
        wrap, sh, ao, ndh, fres = light_terms(sdf, p, n, rd, L)
        key = np.array([1.0, 0.95, 0.88], np.float32) * (wrap * (0.18 + 0.82 * sh))[:, None]
        fill = np.array([0.55, 0.6, 1.0], np.float32) * (np.clip(n @ nrm(np.array([0.9, -0.1, 0.4], np.float32)), 0, 1) * 0.32)[:, None]
        sky = 0.5 + 0.5 * n[:, 1]
        amb = (np.array([0.5, 0.42, 0.75], np.float32) * (1 - sky)[:, None] + np.array([0.62, 0.68, 1.0], np.float32) * sky[:, None]) * (0.42 * ao)[:, None]
        col_ = c * (key + fill + amb)
        col_ += c * np.array([1.0, 0.5, 0.3], np.float32) * (0.12 * (1 - wrap) * (mat == 0))[:, None]
        spec = (ndh ** 28) * 0.16 * sh * (1 - ink)
        col_ += spec[:, None]
        col_ += np.array([0.85, 0.7, 1.0], np.float32) * (fres * 0.38 * ao)[:, None]
        return col_

    bg = ramp(lin_t(90), [(0, "#2a2a7c"), (0.6, "#5b4fb4"), (1, "#9b79d6")])
    glow = np.exp(-((X - C) ** 2 + (Y - C * 0.95) ** 2) / (2 * (S * 0.28) ** 2))
    add(bg, glow, "#8f86ff", 0.25)
    rng = np.random.default_rng(5)
    for _ in range(14):
        x, y = rng.uniform(150, S - 150), rng.uniform(150, S * 0.62)
        if math.hypot(x - C, y - C * 1.02) < S * 0.36 or math.hypot(x - C, y - C) > S * 0.44 or (x < 640 and 380 < y < 860):
            continue
        r = rng.uniform(10, 26)
        over(bg, cov(d_star4(x, y, r)), "#fff6d8", 0.9)
    img, a = render3d(sdf, shade, 1400, (0, 0.28, 7.6), (-0.06, 0.16, 0), 33.5, bg)
    for i, (x, y, sz) in enumerate(((500, 770, 150), (385, 600, 118), (305, 455, 88))):
        zm = text_mask("z", "fredoka-latin-700-normal.ttf", sz * 1.6, x, y)
        over(img, blur(zm, 10), "#1d1650", 0.35)
        over(img, zm, "#fff7e6")
    return img, 0.0


@reg(20)
def clay_saturn():
    Rr = align_y(np.array([0.27, 0.93, 0.26], np.float32))
    Rp = Rr
    moon = np.array([-1.55, 1.05, 0.4], np.float32)

    def sdf(p):
        d0 = sd_sphere(p, (0, 0, 0), 1.0)
        d1 = sd_disc(p, (0, 0, 0), 1.38, 2.08, 0.035, 0.03, Rr)
        d2 = sd_sphere(p, moon, 0.27)
        ds = np.stack([d0, d1, d2], 1)
        return ds.min(1), ds.argmin(1)

    L = nrm(np.array([-0.45, 0.75, 0.55], np.float32))

    def shade(p, n, mat, rd):
        q = p @ Rp
        lat = q[:, 1]
        band = 0.5 + 0.5 * np.sin(lat * 7.5 + 0.35 * np.sin(q[:, 0] * 3.1 + q[:, 2] * 2.3))
        band = np.clip((band - 0.5) * 1.8 + 0.5, 0, 1)
        pc = np.array([1.0, 0.56, 0.42], np.float32) * (1 - band[:, None]) + np.array([1.0, 0.80, 0.62], np.float32) * band[:, None]
        rr = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2)
        gaps = 1 - 0.55 * np.exp(-((rr - 1.78) / 0.025) ** 2) - 0.25 * np.exp(-((rr - 1.52) / 0.04) ** 2)
        rc = np.array([1.0, 0.95, 0.86], np.float32) * gaps[:, None]
        mc = np.array([0.55, 0.9, 0.85], np.float32)
        c = np.where((mat == 0)[:, None], pc, np.where((mat == 1)[:, None], rc, mc))
        wrap, sh, ao, ndh, fres = light_terms(sdf, p, n, rd, L, wrapk=0.25, shadow_k=14)
        key = np.array([1.0, 0.96, 0.9], np.float32) * (wrap * (0.2 + 0.8 * sh))[:, None]
        sky = 0.5 + 0.5 * n[:, 1]
        amb = (np.array([0.25, 0.45, 0.5], np.float32) * (1 - sky)[:, None] + np.array([0.6, 0.85, 0.9], np.float32) * sky[:, None]) * (0.45 * ao)[:, None]
        col_ = c * (key + amb)
        col_ += ((ndh ** 140) * 0.45 * sh)[:, None]
        col_ += np.array([0.7, 1.0, 0.95], np.float32) * (fres * 0.3 * ao)[:, None]
        return col_

    bg = ramp(lin_t(90), [(0, "#0b3c49"), (0.65, "#13606a"), (1, "#2c8c84")])
    glow = np.exp(-((X - C) ** 2 + (Y - C) ** 2) / (2 * (S * 0.3) ** 2))
    add(bg, glow, "#5fe0d0", 0.22)
    rng = np.random.default_rng(9)
    for _ in range(22):
        x, y = rng.uniform(120, S - 120), rng.uniform(120, S - 120)
        if abs(y - C) < S * 0.3 and abs(x - C) < S * 0.45:
            continue
        r = rng.uniform(4, 10)
        add(bg, cov(d_circle(x, y, r)), "#e6fffb", 0.8)
    for x, y, r in ((1480, 470, 30), (560, 1530, 22), (1640, 1420, 18)):
        over(bg, cov(d_star4(x, y, r)), "#fff2d6", 0.95)
    img, a = render3d(sdf, shade, 1400, (0, 0.5, 9.0), (0, 0.05, 0), 31, bg)
    return img, 0.0


# =================================================================== NEON
def circle_inter(c1, r1, c2, r2):
    (x1, y1), (x2, y2) = c1, c2
    d = math.hypot(x2 - x1, y2 - y1)
    a = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    h = math.sqrt(max(r1 * r1 - a * a, 0))
    xm, ym = x1 + a * (x2 - x1) / d, y1 + a * (y2 - y1) / d
    return (xm + h * (y2 - y1) / d, ym - h * (x2 - x1) / d), (xm - h * (y2 - y1) / d, ym + h * (x2 - x1) / d)


def crescent_path(cx, cy, R, ox, oy, R2, n=260):
    """Closed outline of a crescent: outer arc of circle 1 and the inner arc of circle 2."""
    p1, p2 = circle_inter((cx, cy), R, (cx + ox, cy + oy), R2)
    a1 = math.degrees(math.atan2(p1[1] - cy, p1[0] - cx))
    a2 = math.degrees(math.atan2(p2[1] - cy, p2[0] - cx))
    # outer arc: the part of circle 1 outside circle 2
    cand = []
    for s_ in (1, -1):
        e = a2 if s_ == 1 else a2
        span = (a2 - a1) % 360 if s_ == 1 else -((a1 - a2) % 360)
        ts = np.linspace(a1, a1 + span, n)
        mid = math.radians(a1 + span / 2)
        mx, my = cx + R * math.cos(mid), cy + R * math.sin(mid)
        if math.hypot(mx - cx - ox, my - cy - oy) > R2:
            outer = np.stack([cx + R * np.cos(np.radians(ts)), cy + R * np.sin(np.radians(ts))], 1)
            break
    b1 = math.degrees(math.atan2(p2[1] - cy - oy, p2[0] - cx - ox))
    b2 = math.degrees(math.atan2(p1[1] - cy - oy, p1[0] - cx - ox))
    for s_ in (1, -1):
        span = (b2 - b1) % 360 if s_ == 1 else -((b1 - b2) % 360)
        mid = math.radians(b1 + span / 2)
        mx, my = cx + ox + R2 * math.cos(mid), cy + oy + R2 * math.sin(mid)
        if math.hypot(mx - cx, my - cy) < R:
            ts = np.linspace(b1, b1 + span, n)
            inner = np.stack([cx + ox + R2 * np.cos(np.radians(ts)), cy + oy + R2 * np.sin(np.radians(ts))], 1)
            break
    return np.vstack([outer, inner, outer[:1]])


def astroid(cx, cy, r, n=90, ang=0):
    t = np.linspace(0, 2 * math.pi, n)
    x, y = r * np.cos(t) ** 3, r * np.sin(t) ** 3
    a = math.radians(ang)
    return np.stack([cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a)], 1)


def zig(cx, cy, s):
    h = s / 2
    return np.array([[cx - h, cy - h], [cx + h, cy - h], [cx - h, cy + h], [cx + h, cy + h]], np.float32)


def neon_emit(E, d, color, r, k=1.0):
    m = cov(d - r, 2.0)
    core = np.exp(-(np.clip(d + r, 0, None) / (r * 1.1)) ** 2 * 1.2)
    c = col(color)
    rgb = c[None, None, :] * (1 - 0.7 * core[..., None]) + 0.7 * core[..., None]
    E += m[..., None] * rgb * k * 1.6
    return m


def neon_finish(E, wall, amb=0.05):
    light = blur(E, 150) * 3.0 + blur(E, 40) * 1.0
    img = wall * (amb + light)
    img += blur(E, 5) * 0.8 + blur(E, 18) * 0.7 + blur(E, 55) * 0.55 + blur(E, 160) * 0.35
    img += E
    return tonemap(img, 1.2)


def brick_wall(seed=1):
    bw, bh, mort = 220, 92, 9
    row = np.floor(Y / bh)
    xo = X + (row % 2) * bw / 2
    fx = np.mod(xo, bw); fy = np.mod(Y, bh)
    dm = np.minimum(np.minimum(fx, bw - fx), np.minimum(fy, bh - fy))
    mortar = 1 - smooth(mort * 0.4, mort, dm)
    bid = (np.floor(xo / bw) * 13.7 + row * 7.3) % 1.0
    rng_var = np.sin(bid * 91.0) * 0.5 + 0.5
    n = noise(14, seed, 3)
    alb = 0.11 + 0.05 * rng_var + 0.05 * (n - 0.5)
    alb = alb * (1 - 0.65 * mortar) + 0.02 * mortar
    edge = smooth(0, mort * 2.5, dm)
    alb *= 0.85 + 0.15 * edge
    return np.stack([alb * 1.0, alb * 0.86, alb * 0.95], -1)


@reg(21)
def neon_moon():
    wall = brick_wall(3)
    E = np.zeros((S, S, 3), np.float32)
    path = crescent_path(C - 70, C + 30, 560, 250, -170, 500)
    neon_emit(E, d_polyline(path, 0), "#ff3d9a", 15)
    for x, y, sz in ((1225, 905, 170), (1405, 690, 128), (1540, 525, 92)):
        neon_emit(E, d_polyline(zig(x, y, sz), 0), "#2fe4ff", 12)
    for x, y, r in ((430, 500, 50), (1620, 1150, 36), (1180, 1640, 26)):
        neon_emit(E, d_polyline(astroid(x, y, r), 0), "#ffd23f", 9)
    return neon_finish(E, wall, 0.035), 0.01


@reg(22)
def neon_saturn():
    n = noise(220, 4, 5)
    wall = np.stack([0.05 + 0.04 * n, 0.055 + 0.04 * n, 0.08 + 0.05 * n], -1)
    E = np.zeros((S, S, 3), np.float32)
    cx, cy, R = C, C + 10, 330
    a, b, ang = 760, 210, -17
    t = np.linspace(0, 360, 900)
    ring = arc_pts(cx, cy, a, b, 0, 360, 900, ang)
    lx = np.cos(np.radians(t))
    ly = np.sin(np.radians(t))
    inside = np.hypot(ring[:, 0] - cx, ring[:, 1] - cy) < R + 38
    back = ly < 0
    keep = ~(inside & back)
    planet = arc_pts(cx, cy, R, R, 0, 360, 700)
    front_ring = ring[(ly > 0)]
    dpr = np.min(np.hypot(planet[:, None, 0] - front_ring[None, :, 0], planet[:, None, 1] - front_ring[None, :, 1]), 1)
    pkeep = dpr > 42
    def runs(pts, mask):
        out, cur = [], []
        for p_, m_ in zip(pts, mask):
            if m_:
                cur.append(p_)
            elif len(cur) > 1:
                out.append(np.array(cur)); cur = []
            else:
                cur = []
        if len(cur) > 1:
            out.append(np.array(cur))
        return out
    dmin = np.full((S, S), 1e4, np.float32)
    for seg in runs(planet, pkeep):
        dmin = np.minimum(dmin, d_polyline(seg, 0))
    band = arc_pts(cx, cy, R * 0.78, R * 0.2, 200, 340, 80, -17)
    band = band + np.array([0, -R * 0.42])
    dmin = np.minimum(dmin, d_polyline(band, 0))
    neon_emit(E, dmin, "#29d9ff", 15)
    dr = np.full((S, S), 1e4, np.float32)
    for seg in runs(ring, keep):
        dr = np.minimum(dr, d_polyline(seg, 0))
    neon_emit(E, dr, "#ff2bd6", 15)
    for x, y, r in ((520, 520, 52), (1500, 470, 34), (1430, 1480, 42), (610, 1430, 26)):
        neon_emit(E, d_polyline(astroid(x, y, r), 0), "#ffe14d", 9)
    return neon_finish(E, wall, 0.05), 0.012


# =================================================================== ENGRAVING
def paper(base="#efe5cc", seed=1, vign=0.10):
    img = canvas(base)
    n1 = noise(6, seed, 2)
    n2 = noise(300, seed + 1, 3)
    fib = noise(2.2, seed + 2, 1)
    tone = 1 + 0.035 * (n1 - 0.5) + 0.06 * (n2 - 0.5) + 0.02 * (fib - 0.5)
    img *= tone[..., None]
    img *= (1 - vign * smooth(0.55, 1.05, rad_t(C, C, S * 0.72)))[..., None]
    return img


def grad_mag(q):
    gy, gx = np.gradient(q)
    return np.sqrt(gx * gx + gy * gy) + 1e-6


def hatch(q, spacing, T, aa=1.1):
    """Engraving lines: q is a scalar field, lines every `spacing` units of q,
    line width is T (0..1) of the spacing."""
    g = grad_mag(q)
    ph = q / spacing
    f = np.abs(ph - np.floor(ph + 0.5))
    px = (np.clip(T, 0, 1) / 2 - f) * spacing / g
    return np.clip(0.5 + px / aa, 0, 1)


def edge_line(mask, w=5):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (w, w))
    return np.clip(cv2.morphologyEx(mask, cv2.MORPH_GRADIENT, k), 0, 1)


def moon_face_mask(cx, cy, R, icx, icy, R2):
    dI = np.hypot(X - icx, Y - icy)
    th = np.degrees(np.arctan2(Y - icy, X - icx)) % 360
    def g(c, w):
        return np.exp(-((th - c) / w) ** 2)
    def tri(c, wu, wd, p=1.4):
        t = np.where(th >= c, (th - c) / wd, (c - th) / wu)
        return np.clip(1 - t, 0, 1) ** p
    bump = (0.035 * g(206, 7) + 0.20 * tri(182.5, 11, 4.5, 1.25) + 0.055 * g(172.5, 2.6)
            + 0.05 * g(166.5, 2.4) + 0.085 * g(156, 6.5) - 0.02 * g(169.5, 1.4))
    rin = R2 * (1 - bump)
    body = cov(d_circle(cx, cy, R)) * cov(rin - dI)
    return body, dI - rin, th


@reg(23)
def engraved_moon():
    img = paper("#f0e6cd", 11)
    ink = col("#1d1915")
    cx, cy, R = C - 60, C + 10, 640
    icx, icy, R2 = cx + 330, cy - 120, 560
    body, dh, th = moon_face_mask(cx, cy, R, icx, icy, R2)
    bm = (body > 0.5).astype(np.uint8)
    dist_body = cv2.distanceTransform(1 - bm, cv2.DIST_L2, 5)
    # sky: horizontal engraved lines, darker toward the top, clear halo round the moon
    Tsky = 0.30 + 0.32 * (1 - Y / S) + 0.06 * (noise(90, 3, 2) - 0.5)
    Tsky *= smooth(18, 300, dist_body)
    sky = hatch(Y + 3 * np.sin(X / 160), 13.0, Tsky)
    starcut = np.zeros((S, S), np.float32)
    for x, y, r in ((1420, 560, 58), (1610, 900, 30), (1330, 1420, 40), (520, 360, 34), (1560, 1300, 22),
                    (1180, 330, 26), (720, 1700, 24), (1480, 1650, 30), (380, 1180, 26)):
        starcut = np.maximum(starcut, cov(d_star4(x, y, r * 1.25, 0.6)))
        starcut = np.maximum(starcut, cov(d_circle(x, y, r * 0.55)))
    sky *= 1 - np.clip(blur(starcut, 1.2) * 1.0 + cov(-np.minimum(0, 0) + 0) * 0, 0, 1)
    halo = np.clip(starcut, 0, 1)
    # moon: concentric arcs, darker toward the face side
    dO = np.hypot(X - cx, Y - cy)
    depth = np.clip(dh / (R * 0.42), 0, 1)
    T = 0.58 - 0.48 * smooth(0, 1, depth) + 0.16 * (noise(110, 5, 3) - 0.5)
    T = np.clip(T, 0.05, 0.9)
    m1 = hatch(dO, 12.5, T)
    T2 = np.clip((T - 0.42) * 2.4, 0, 1)
    m2 = hatch((X * math.cos(rad(62)) + Y * math.sin(rad(62))), 15.0, T2 * 0.7)
    moon_ink = np.maximum(m1, m2) * body
    out = edge_line(body, 7)
    # face details
    E = np.array([icx, icy]) + (R2 * 1.0 + 0.0) * np.array([math.cos(rad(194)), math.sin(rad(194))])
    ex, ey = E[0] - 95, E[1] + 6
    eye = arc_pts(ex, ey, 62, 34, 15, 165, 60)
    d_eye = d_polyline(eye, 5.5)
    lashes = np.full((S, S), 1e4, np.float32)
    for a in (40, 70, 100, 130):
        px_, py_ = ex + 62 * math.cos(rad(a)), ey + 34 * math.sin(rad(a))
        lashes = np.minimum(lashes, d_seg(px_, py_, px_ - 10 + (a - 90) * 0.35, py_ + 30, 3.2))
    brow = arc_pts(ex + 5, ey - 52, 80, 30, 200, 320, 50)
    d_brow = d_polyline(brow, 4.5)
    nost = arc_pts(icx + R2 * math.cos(rad(179.5)) - 52, icy + R2 * math.sin(rad(179.5)) + 10, 18, 12, 300, 420, 30)
    d_nost = d_polyline(nost, 4)
    mx_, my_ = icx + R2 * math.cos(rad(169.5)) - 30, icy + R2 * math.sin(rad(169.5))
    d_mouth = d_seg(mx_ - 45, my_ - 4, mx_, my_ + 2, 4)
    cheek = arc_pts(ex - 10, ey + 120, 70, 40, 200, 300, 40)
    d_cheek = d_polyline(cheek, 3)
    face = cov(np.minimum.reduce([d_eye, lashes, d_brow, d_nost, d_mouth, d_cheek]))
    # clear the hatching right round the eye so it reads
    moon_ink *= 1 - 0.85 * cov(d_ellipse(ex, ey + 6, 110, 70) - 0, 40)
    total = np.clip(sky * (1 - body) + moon_ink + out + face, 0, 1)
    over(img, total, ink)
    fr = np.minimum(np.abs(d_circle(C, C, S * 0.478)) - 6, np.abs(d_circle(C, C, S * 0.462)) - 2.2)
    over(img, cov(fr), ink)
    return img, 0.01


@reg(24)
def engraved_saturn():
    img = paper("#efe7d2", 21)
    ink = col("#1c2742")
    cx, cy, R = C, C + 20, 330
    nx, ny, nz, pm = sphere(cx, cy, R)
    L = norm3((-0.55, -0.5, 0.67))
    ndl = nx * L[0] + ny * L[1] + nz * L[2]
    pole = norm3((math.sin(rad(-15)), -math.cos(rad(-15)) * 0.94, 0.34))
    lat = nx * pole[0] + ny * pole[1] + nz * pole[2]
    belts = 0.5 + 0.5 * np.cos(lat * 17)
    T = 0.10 + 0.62 * (1 - smooth(-0.15, 0.85, ndl)) + 0.14 * belts * (1 - smooth(0.4, 0.95, np.abs(lat)))
    T = T * (1 - smooth(0.86, 0.975, np.abs(lat)))
    q = lat * R
    planet_ink = hatch(q, 11.0, T) * pm
    T2 = np.clip((T - 0.5) * 2.4, 0, 1)
    planet_ink = np.maximum(planet_ink, hatch(X * 0.8 - Y * 0.6, 14.0, T2 * 0.75) * pm)
    # rings
    a, k, ang = 700, 0.27, -15
    xr, yr = rot(X - cx, Y - cy, ang)
    rr = np.sqrt(xr ** 2 + (yr / k) ** 2) / a
    def band(r0, r1):
        return smooth(r0 - 0.004, r0 + 0.004, rr) * (1 - smooth(r1 - 0.004, r1 + 0.004, rr))
    ringA = band(0.84, 1.0); ringB = band(0.61, 0.815); ringC = band(0.52, 0.61)
    ringmask = np.clip(ringA + ringB + ringC, 0, 1)
    Tr = 0.32 * ringA + 0.16 * ringB + 0.55 * ringC + 0.05 * np.sin(rr * 160) * ringmask
    front = (yr > 0)
    shadow = (yr < 0) * (cov(d_circle(cx + 60, cy + 70, R)) > 0.5) * 0
    ring_ink = hatch(rr * a, 9.0, np.clip(Tr, 0, 1)) * ringmask
    ring_vis_back = ringmask * (1 - pm) * (~front)
    ring_vis_front = ringmask * front
    ring_shadow_on_planet = pm * smooth(-26, -6, yr) * (1 - smooth(10, 34, yr)) * (1 - front)
    planet_ink = np.maximum(planet_ink, hatch(q, 11.0, 0.85 * np.ones_like(q)) * ring_shadow_on_planet * 0)
    planet_vis = pm * (1 - ring_vis_front)
    total = planet_ink * planet_vis + ring_ink * (ring_vis_back + ring_vis_front)
    outline = np.maximum(edge_line((pm > 0.5).astype(np.float32) * (1 - (ring_vis_front > 0.5)), 6),
                         edge_line(((ringmask > 0.5) & ~((pm > 0.5) & ~front)).astype(np.float32), 5))
    # inner sky disc
    inner = cov(d_circle(C, C, S * 0.372))
    obj = np.clip(pm + ringmask, 0, 1)
    dist_obj = cv2.distanceTransform((1 - (obj > 0.5)).astype(np.uint8), cv2.DIST_L2, 5)
    Tsky = (0.22 + 0.2 * (1 - Y / S)) * smooth(10, 160, dist_obj)
    sky = hatch(Y, 12.0, Tsky) * inner
    cut = np.zeros((S, S), np.float32)
    for x, y, r in ((660, 560, 36), (1390, 610, 26), (1270, 1460, 34), (560, 1300, 22), (1460, 1250, 18), (900, 1520, 16), (1180, 420, 18)):
        cut = np.maximum(cut, cov(d_star4(x, y, r * 1.3, 0.6)))
    sky *= 1 - cut
    total = np.clip(total + sky * (1 - obj) + outline, 0, 1)
    rules = np.minimum.reduce([np.abs(d_circle(C, C, S * 0.48)) - 7, np.abs(d_circle(C, C, S * 0.466)) - 2.2,
                               np.abs(d_circle(C, C, S * 0.386)) - 2.2, np.abs(d_circle(C, C, S * 0.372)) - 6])
    txt = arc_text_mask("SLEEP SCI-FI", "cinzel-latin-700-normal.ttf", 118, C, C, S * 0.426, -90, 22)
    txt2 = arc_text_mask("SCIENCE TO FALL ASLEEP TO", "cinzel-latin-600-normal.ttf", 64, C, C, S * 0.426, 90, 7, bottom=True)
    dots = np.full((S, S), 1e4, np.float32)
    for a_ in (180, 0):
        px_, py_ = C + S * 0.426 * math.cos(rad(a_)), C + S * 0.426 * math.sin(rad(a_))
        dots = np.minimum(dots, d_star4(px_, py_, 34, 0.6))
    total = np.clip(total + cov(rules) + txt + txt2 + cov(dots), 0, 1)
    over(img, total, ink)
    return img, 0.01


# =================================================================== PRINT: RISO + POP ART
def halftone(T, cell, ang=45.0, ox=0.0, oy=0.0, aa=1.2):
    """Round dots on a rotated grid; dot area follows tone T (0..1)."""
    u, v = rot(X - C + ox, Y - C + oy, ang)
    fu = u / cell - np.floor(u / cell) - 0.5
    fv = v / cell - np.floor(v / cell) - 0.5
    d = np.hypot(fu, fv) * cell
    r = np.sqrt(np.clip(T, 0, 1) / math.pi) * cell * 1.02
    return np.clip(0.5 + (r - d) / aa, 0, 1)


def riso_layer(m, seed):
    g = noise(3.0, seed, 2)
    big = noise(160, seed + 7, 2)
    return np.clip(m * (0.80 + 0.28 * g + 0.12 * (big - 0.5)), 0, 1)


def shift(a, dx, dy):
    M = np.float32([[1, 0, dx], [0, 1, dy]])
    return cv2.warpAffine(a, M, (S, S), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


@reg(25)
def riso():
    img = paper("#f4efe4", 31, 0.04)
    pink, blue = col("#ff4fae"), col("#2c6fd1")
    pcx, pcy, R = C + 110, C + 150, 430
    nx, ny, nz, pm = sphere(pcx, pcy, R)
    ndl = nx * -0.6 + ny * -0.55 + nz * 0.58
    a, k, ang = 690, 0.30, -18
    xr, yr = rot(X - pcx, Y - pcy, ang)
    rr = np.sqrt(xr ** 2 + (yr / k) ** 2)
    ring = smooth(a * 0.66, a * 0.67, rr) * (1 - smooth(a * 0.99, a, rr))
    gap = smooth(a * 0.80, a * 0.805, rr) * (1 - smooth(a * 0.835, a * 0.84, rr))
    ringf = ring * (1 - gap)
    front = (yr > 0).astype(np.float32)
    ring_vis = ringf * np.maximum(front, 1 - pm)
    planet_vis = pm * (1 - ringf * front)
    mcx, mcy, mR = C - 420, C - 400, 215
    moon = cov(d_crescent(mcx, mcy, mR, 95, -60, 190))
    starm = np.zeros((S, S), np.float32)
    for x, y, r in ((1350, 420, 48), (560, 980, 30), (1560, 760, 26), (980, 300, 22), (420, 1300, 20), (760, 640, 16)):
        starm = np.maximum(starm, cov(d_star4(x, y, r, 0.55)))
    # BLUE: sky halftone (dense at top), planet shading, ring
    Tsky = 0.95 - 0.75 * lin_t(90, 0.0, 1.0)
    sky = halftone(Tsky, 22, 15) * (1 - pm) * (1 - ring_vis) * (1 - moon) * (1 - starm)
    shadeT = np.clip(0.95 - 1.05 * smooth(-0.35, 0.75, ndl), 0, 1)
    pshade = halftone(shadeT, 18, 15) * planet_vis
    blue_m = np.clip(sky + pshade + ring_vis * 0.0 + ring_vis * (front > 0) * 0 + ring_vis, 0, 1)
    # PINK: planet solid, moon halftone glow, ring stripes
    pink_m = np.clip(planet_vis * 1.0 + moon * (0.25 + 0.75 * halftone(0.55 + 0.4 * (1 - rad_t(mcx - 60, mcy + 40, mR * 1.4)), 14, 75)) * 0 + moon * halftone(0.42, 13, 75)
                     + ring_vis * halftone(0.35, 12, 75) + halftone(0.12 * (1 - lin_t(90)), 26, 75) * (1 - pm) * (1 - moon) * (1 - starm), 0, 1)
    blue_m = riso_layer(blue_m, 3)
    pink_m = riso_layer(pink_m, 4)
    blue_m = shift(blue_m, 7, -5)
    mul(img, pink_m, pink)
    mul(img, blue_m, blue)
    return img, 0.02


def outline_under(img, m, w, c="#111111"):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * w + 1, 2 * w + 1))
    over(img, cv2.dilate(m, k), c)


def xf(pts, ang, s, tx, ty):
    pts = np.asarray(pts, np.float32)
    a = math.radians(ang)
    R_ = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]], np.float32)
    return pts @ R_.T * s + np.array([tx, ty], np.float32)


def starburst(cx, cy, r0, r1, n, rot0=0, jit=0.0, seed=0):
    rng = np.random.default_rng(seed)
    pts = []
    for i in range(2 * n):
        a = math.radians(rot0 + i * 180 / n)
        r = (r1 if i % 2 == 0 else r0) * (1 + jit * rng.uniform(-1, 1))
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


@reg(26)
def pop_rocket():
    img = canvas("#58c4f5")
    dots = halftone(0.22 * np.ones((S, S), np.float32), 46, 45)
    over(img, dots, "#2a9be0")
    burst = poly_mask(starburst(C + 30, C - 10, 560, 800, 13, 8, 0.12, 4))
    outline_under(img, burst, 14)
    over(img, burst, "#ffe23d")
    over(img, halftone(0.18 * np.ones((S, S), np.float32), 30, 45) * burst, "#ffb21f")
    ang, sc, tx, ty = 38, 0.92, C + 40, C + 20
    def P(pts):
        return xf(pts, ang, sc, tx, ty)
    right = np.vstack([bez((0, -560), (150, -430), (210, -200), (198, -40), 40), bez((198, -40), (186, 140), (168, 300), (140, 380), 40)])
    left = right[::-1] * np.array([-1, 1])
    body_pts = np.vstack([right, left])
    body = poly_mask(P(body_pts))
    finL = poly_mask(P([(-176, 120), (-330, 330), (-338, 486), (-150, 352)]))
    finR = poly_mask(P([(176, 120), (330, 330), (338, 486), (150, 352)]))
    finC = poly_mask(P([(-26, 230), (26, 230), (30, 500), (-30, 500)]))
    nozzle = poly_mask(P([(-112, 372), (112, 372), (92, 448), (-92, 448)]))
    flameO = poly_mask(P(np.vstack([bez((-86, 440), (-150, 560), (-60, 700), (0, 860), 40), bez((0, 860), (60, 700), (150, 560), (86, 440), 40)])))
    flameI = poly_mask(P(np.vstack([bez((-50, 450), (-90, 540), (-30, 640), (0, 740), 30), bez((0, 740), (30, 640), (90, 540), (50, 450), 30)])))
    allm = np.clip(body + finL + finR + nozzle + flameO, 0, 1)
    outline_under(img, allm, 15)
    over(img, flameO, "#ff6a2a"); over(img, flameI, "#ffe65c")
    over(img, nozzle, "#8b95a8")
    over(img, finL, "#e0262f"); over(img, finR, "#e0262f")
    over(img, body, "#f5f3ee")
    nose = body * poly_mask(P([(-400, -700), (400, -700), (400, -360), (-400, -360)]))
    over(img, nose, "#e0262f")
    stripe = body * poly_mask(P([(-400, 60), (400, 60), (400, 130), (-400, 130)]))
    over(img, stripe, "#e0262f")
    # shadow side halftone on the body (local x > 40)
    u, v = rot(X - tx, Y - ty, -ang)
    sh = smooth(30, 200, u / sc)
    over(img, halftone(0.5 * sh, 20, 45) * body * (1 - stripe) * (1 - nose), "#9aa3b8")
    over(img, halftone(0.55 * sh, 20, 45) * (nose + stripe + finR) * body.clip(0, 1) + halftone(0.5 * np.ones_like(sh), 20, 45) * finR, "#9e1018")
    # outlines on inner seams
    seams = np.minimum(d_polyline(P([(-200, -360), (200, -360)]), 6), d_polyline(P([(-200, 60), (200, 60)]), 6))
    seams = np.minimum(seams, d_polyline(P([(-200, 130), (200, 130)]), 6))
    over(img, cov(seams) * body, "#111111")
    over(img, finC, "#c41e27"); over(img, edge_line(finC, 9), "#111111")
    wx, wy = P([(0, -170)])[0]
    over(img, cov(d_circle(wx, wy, 128)), "#111111")
    over(img, cov(d_circle(wx, wy, 114)), "#c9d2e3")
    over(img, cov(d_circle(wx, wy, 86)), "#111111")
    over(img, cov(d_circle(wx, wy, 76)), "#17265c")
    over(img, cov(d_polyline(arc_pts(wx, wy, 52, 52, 195, 255, 30), 9)), "#e9f4ff")
    for sx, sy, sr in ((wx + 18, wy + 22, 9), (wx + 34, wy - 18, 6), (wx - 16, wy + 40, 5)):
        over(img, cov(d_star4(sx, sy, sr * 2.2, 0.6)), "#fff4c2")
    # glint
    g = d_polyline(P(bez((-150, -300), (-178, -170), (-180, -20), (-165, 120), 30)), 11)
    over(img, cov(g), "#ffffff")
    # ZZZ out of the porthole
    for (x, y, sz) in ((wx - 300, wy - 120, 150), (wx - 470, wy - 300, 120), (wx - 590, wy - 470, 92)):
        zm = text_mask("Z", "bungee-latin-400-normal.ttf", sz * 1.45, x, y)
        k3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))
        over(img, shift(cv2.dilate(zm, k3), 10, 12), "#111111")
        over(img, cv2.dilate(zm, k3), "#111111")
        over(img, zm, "#ffffff")
    return img, 0.0


# =================================================================== PIXEL ART
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16


def pix_up(g):
    return cv2.resize(g, (S, S), interpolation=cv2.INTER_NEAREST)


def pal(hexes):
    return [col(h) for h in hexes]


def put(g, pts, c):
    for (i, j) in pts:
        if 0 <= j < g.shape[0] and 0 <= i < g.shape[1]:
            g[j, i] = c


def plus(i, j):
    return [(i, j), (i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)]


@reg(27)
def pixel_moon():
    n = 40
    jj, ii = np.mgrid[0:n, 0:n].astype(np.float32) + 0.5
    sky = pal(["#10112b", "#181a40", "#222657", "#2d3270", "#3b3c86"])
    t = np.clip((jj / n) * 4.0 - 0.2, 0, 3.999)
    b = BAYER[(jj.astype(int)) % 4, (ii.astype(int)) % 4]
    lvl = np.floor(t + (b - 0.5) * 0.9).clip(0, 4).astype(int)
    g = np.zeros((n, n, 3), np.float32)
    for k in range(5):
        g[lvl == k] = sky[k]
    cx, cy, R = 17.0, 18.5, 12.2
    ocx, ocy, R2 = 23.0, 14.8, 10.6
    dO = np.hypot(ii - cx, jj - cy)
    dI = np.hypot(ii - ocx, jj - ocy)
    body = (dO <= R) & (dI > R2)
    depth = dI - R2
    moonP = pal(["#fff6d2", "#ffe08a", "#f0b85a", "#c98a3c"])
    g[body & (depth <= 1.6)] = moonP[2]
    g[body & (depth > 1.6)] = moonP[1]
    g[body & (dO > R - 1.6) & (depth > 2.2)] = moonP[0]
    for (ci, cj, cr) in ((10.5, 22.5, 1.6), (13.5, 28.5, 1.1), (9.5, 15.5, 1.0)):
        cm = body & (np.hypot(ii - ci, jj - cj) <= cr)
        g[cm] = moonP[2]
    # closed sleepy eye on the moon
    put(g, [(9, 18), (10, 19), (11, 19), (12, 18)], col("#9a5a2e"))
    # cloud at the bottom
    cl = np.zeros((n, n), bool)
    for (ci, cj, cr) in ((10, 33, 4.2), (15.5, 31.2, 5.0), (21.5, 32.0, 4.6), (27.0, 33.5, 3.8), (18, 35, 4.5)):
        cl |= np.hypot(ii - ci, jj - cj) <= cr
    cl &= jj < 37.5
    edge = cl & ~(np.roll(cl, 1, 0) & np.roll(cl, -1, 0) & np.roll(cl, 1, 1) & np.roll(cl, -1, 1))
    g[cl] = col("#d9d4ff")
    g[cl & (jj > 33.5)] = col("#a79ff0")
    g[edge] = col("#6e66c4")
    W = col("#ffffff"); Bl = col("#aeb8ff"); Yl = col("#ffe9a8")
    put(g, plus(31, 8), Bl); put(g, [(31, 8)], W)
    put(g, plus(8, 6), Yl); put(g, [(8, 6)], W)
    put(g, plus(33, 22), Bl)
    for p in ((25, 4), (35, 14), (5, 12), (29, 27), (36, 30), (4, 25), (21, 7), (14, 4)):
        put(g, [p], W if (p[0] + p[1]) % 2 else Bl)
    put(g, [(30, 18), (31, 18), (32, 18), (31, 17), (31, 19), (31, 16), (31, 20), (29, 18), (33, 18)], Yl)
    put(g, [(31, 18)], W)
    return pix_up(g), 0.0


@reg(28)
def pixel_planet():
    n = 40
    jj, ii = np.mgrid[0:n, 0:n].astype(np.float32) + 0.5
    g = np.zeros((n, n, 3), np.float32)
    bgP = pal(["#1a0f33", "#24154a", "#311b61"])
    r_ = np.hypot(ii - 20, jj - 20) / 22
    b = BAYER[(jj.astype(int)) % 4, (ii.astype(int)) % 4]
    lvl = np.clip(np.floor((1 - r_) * 3 + (b - 0.5) * 0.8), 0, 2).astype(int)
    for k in range(3):
        g[lvl == k] = bgP[k]
    cx, cy, R = 20.0, 21.0, 9.6
    dx, dy = (ii - cx) / R, (jj - cy) / R
    pm = dx * dx + dy * dy <= 1
    nz = np.sqrt(np.clip(1 - dx * dx - dy * dy, 0, 1))
    ndl = -0.55 * dx - 0.5 * dy + 0.67 * nz
    P = pal(["#ffd28a", "#ff9e4a", "#e8663a", "#a83f35", "#6a2633"])
    tone = np.clip((1 - ndl) * 2.2 + (b - 0.5) * 0.55, 0, 4).astype(int)
    band = ((np.floor((jj - cy) * 0.55 + 0.25 * (ii - cx) * 0.4 + 10) % 2) == 0)
    tone = np.clip(tone + band.astype(int) * (tone < 3), 0, 4)
    for k in range(5):
        g[pm & (tone == k)] = P[k]
    a, bb, ang = 16.5, 4.6, math.radians(-14)
    u = (ii - cx) * math.cos(ang) + (jj - cy) * math.sin(ang)
    v = -(ii - cx) * math.sin(ang) + (jj - cy) * math.cos(ang)
    rr = np.sqrt((u / a) ** 2 + (v / bb) ** 2)
    ring = (rr > 0.70) & (rr <= 1.0)
    front = v > 0
    rP = pal(["#fff0c2", "#e2be72", "#a87d3e"])
    vis = ring & (front | ~pm)
    rt = np.where(rr > 0.86, 0, 1) + (v < -1.5)
    g[vis & (rt == 0)] = rP[0]
    g[vis & (rt == 1)] = rP[1]
    g[vis & (rt >= 2)] = rP[2]
    # sleepy face on the visible upper half of the planet
    ink = col("#3a1426")
    put(g, [(15, 18), (16, 19), (17, 19), (18, 18)], ink)
    put(g, [(22, 18), (23, 19), (24, 19), (25, 18)], ink)
    put(g, [(19, 21), (20, 21)], ink)
    put(g, [(14, 20), (15, 20), (25, 20), (26, 20)], col("#ff6f86"))
    Z = col("#bfe6ff"); W = col("#ffffff")
    def zz(i, j, big):
        if big:
            pts = [(i + k, j) for k in range(5)] + [(i + 3, j + 1), (i + 2, j + 2), (i + 1, j + 3)] + [(i + k, j + 4) for k in range(5)]
        else:
            pts = [(i + k, j) for k in range(4)] + [(i + 2, j + 1), (i + 1, j + 2)] + [(i + k, j + 3) for k in range(4)]
        put(g, pts, Z)
    zz(26, 7, True); zz(22, 3, False)
    for p in ((7, 8), (10, 31), (33, 30), (5, 22), (13, 5), (35, 16), (24, 35), (20, 4)):
        put(g, [p], W if (p[0] * 3 + p[1]) % 2 else Z)
    put(g, plus(8, 13), col("#ffe9a8"))
    put(g, plus(31, 34), col("#bfe6ff"))
    return pix_up(g), 0.0


# =================================================================== RETRO 70s + STICKER
@reg(29)
def retro_planet():
    img = paper("#f3e1bd", 41, 0.06)
    dark = "#3a2219"
    cx, cy, R = C, C + 30, 500
    a_o, b_o, a_i, b_i, ang = 840, 235, 690, 165, -12
    planet = cov(d_circle(cx, cy, R))
    xr, yr = rot(X - cx, Y - cy, ang)
    ring = cov(d_ellipse(cx, cy, a_o, b_o, ang)) * (1 - cov(d_ellipse(cx, cy, a_i, b_i, ang)))
    front = (yr > 0).astype(np.float32)
    ring_front = ring * front
    ring_back = ring * (1 - front) * (1 - planet)
    allm = np.clip(planet + ring, 0, 1)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (29, 29))
    outer = cv2.dilate(allm, k)
    over(img, shift(outer, 30, 30), "#c9643b", 1.0)
    over(img, outer, dark)
    over(img, cv2.erode(ring_back, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))), "#2f8d86")
    # striped planet
    cols = ["#f7c548", "#f39a3b", "#ec6b30", "#d7432f", "#a6293b", "#5f2a51"]
    t = (Y - (cy - R)) / (2 * R)
    idx = np.clip((t * 6).astype(int), 0, 5)
    pl = np.zeros((S, S, 3), np.float32)
    for i, c in enumerate(cols):
        pl[idx == i] = col(c)
    gapm = np.zeros((S, S), np.float32)
    for i in range(1, 6):
        yb = cy - R + 2 * R * i / 6
        th = 6 + 7 * i
        gapm = np.maximum(gapm, cov(np.abs(Y - yb) - th / 2))
    pin = cv2.erode(planet, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    over(img, pin, pl)
    over(img, gapm * pin, "#f3e1bd")
    # ring front with stripes
    rf = cv2.erode(ring_front, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13)))
    sep = cov(d_ellipse(cx, cy, a_o + 4, b_o + 4, ang)) * (1 - cov(d_ellipse(cx, cy, a_i - 4, b_i - 4, ang)))
    over(img, cv2.dilate(ring_front, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))) * planet, dark)
    over(img, rf, "#2f8d86")
    rmid = np.abs(np.sqrt((xr / ((a_o + a_i) / 2)) ** 2 + (yr / ((b_o + b_i) / 2)) ** 2) - 1)
    over(img, cov(rmid * 300 - 7) * rf, "#f3e1bd")
    for x, y, r in ((420, 470, 70), (1580, 520, 50), (1520, 1520, 62), (470, 1450, 40), (1180, 300, 30)):
        st = cov(d_star4(x, y, r, 0.55))
        over(img, cv2.dilate(st, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19))), dark)
        over(img, st, "#f7c548")
    return img, 0.012


def sticker(img, m, border=34, shadow=(0, 20), sh_alpha=0.38, edge="#d9d9e3"):
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * border + 1, 2 * border + 1))
    bm = cv2.dilate(m, k)
    bm = blur(bm, 1.2)
    over(img, shift(blur(bm, 22), *shadow), "#000000", sh_alpha)
    over(img, bm, edge)
    over(img, cv2.erode(bm, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))), "#ffffff")


@reg(30)
def sticker_ufo():
    img = ramp(lin_t(90), [(0, "#1e2163"), (1, "#3a2f86")])
    stars(img, 160, 12, 1.5, 5.0, "#ffffff", bright=(0.2, 0.9))
    ux, uy = C, C - 250
    beam = poly_mask([(ux - 150, uy + 60), (ux + 150, uy + 60), (ux + 420, uy + 830), (ux - 420, uy + 830)])
    beam = np.maximum(beam, cov(d_ellipse(ux, uy + 830, 420, 80)))
    saucer = cov(d_ellipse(ux, uy, 500, 128))
    dome = cov(d_ellipse(ux, uy - 70, 230, 210)) * (Y < uy - 20)
    sx, sy = C, C + 330
    puffs = [(-150, -30, 105), (-60, -95, 115), (60, -100, 115), (150, -35, 105), (100, 50, 110), (-95, 55, 110), (0, 0, 130)]
    wool = np.zeros((S, S), np.float32)
    for dx, dy, r in puffs:
        wool = np.maximum(wool, cov(d_circle(sx + dx, sy + dy, r)))
    head = cov(d_ellipse(sx + 250, sy - 10, 105, 88, -18))
    ears = np.maximum(cov(d_ellipse(sx + 215, sy - 95, 58, 26, -55)), cov(d_ellipse(sx + 320, sy - 85, 58, 26, 25)))
    legs = np.zeros((S, S), np.float32)
    for dx in (-110, -40, 40, 110):
        legs = np.maximum(legs, cov(d_box(sx + dx, sy + 150, 22, 70, 0, 20)))
    sheep = np.clip(wool + head + ears + legs, 0, 1)
    allm = np.clip(beam + saucer + dome + sheep, 0, 1)
    sticker(img, allm)
    # beam
    bt = np.clip((Y - (uy + 60)) / 770, 0, 1)
    over(img, beam, ramp(bt, [(0, "#fff4b8"), (1, "#ffe07a")]))
    over(img, beam * (1 - smooth(0, 1, np.abs(X - ux) / (150 + 270 * bt))) * 0.5, "#fffbe3")
    # sheep
    over(img, legs, "#3c3846")
    over(img, wool, "#fffdf8")
    over(img, wool * smooth(sy - 40, sy + 120, Y) * 0.5, "#e9e1d3")
    curls = np.full((S, S), 1e4, np.float32)
    for dx, dy in ((-130, -40), (-40, -110), (70, -100), (150, -20), (-60, 40), (60, 30)):
        curls = np.minimum(curls, d_polyline(arc_pts(sx + dx, sy + dy, 30, 30, 200, 340, 20), 4.5))
    over(img, cov(curls) * wool, "#ddd3c1")
    over(img, ears, "#4a4552")
    over(img, head, "#3c3846")
    for ex in (sx + 215, sx + 290):
        over(img, cov(d_polyline(arc_pts(ex, sy - 22, 22, 14, 20, 160, 20), 5.5)), "#ffffff")
    over(img, cov(d_ellipse(sx + 230, sy + 30, 20, 13)), "#ff9fb4", 0.8)
    for (zx, zy, zs) in ((sx + 150, sy - 205, 70), (sx + 215, sy - 290, 54)):
        zm = text_mask("z", "fredoka-latin-700-normal.ttf", zs * 1.6, zx, zy)
        over(img, zm, "#3b3a8e")
    # saucer
    st = np.clip((Y - (uy - 128)) / 256, 0, 1)
    over(img, dome, "#a9ecff", 0.95)
    ax_, ay_ = ux, uy - 85
    over(img, cov(d_ellipse(ax_, ay_ - 10, 95, 85)) * dome, "#8fe08a")
    over(img, cov(d_seg(ax_ - 30, ay_ - 90, ax_ - 60, ay_ - 165, 7)) * dome, "#6cc06a")
    over(img, cov(d_seg(ax_ + 30, ay_ - 90, ax_ + 60, ay_ - 165, 7)) * dome, "#6cc06a")
    over(img, cov(d_circle(ax_ - 60, ay_ - 168, 18)) * dome, "#ffd34d")
    over(img, cov(d_circle(ax_ + 60, ay_ - 168, 18)) * dome, "#ffd34d")
    for ex in (ax_ - 36, ax_ + 36):
        over(img, cov(d_polyline(arc_pts(ex, ay_ - 18, 22, 14, 20, 160, 20), 6)), "#1e3a24")
    over(img, cov(d_polyline(arc_pts(ux - 120, uy - 140, 120, 110, 200, 250, 30), 12)) * dome, "#ffffff", 0.85)
    over(img, saucer, ramp(st, [(0, "#eef1f7"), (0.5, "#b9c1d3"), (1, "#7d879d")]))
    over(img, cov(d_ellipse(ux, uy + 60, 300, 52)) * saucer, "#646d84")
    rimc = np.abs(np.sqrt(((X - ux) / 500) ** 2 + ((Y - uy) / 128) ** 2))
    for i in range(9):
        a = math.radians(200 + i * (140 / 8) - 180)
        lx_, ly_ = ux + 430 * math.cos(math.radians(180 + 20 + i * 17.5)), uy + 40 + 0 * i
        lx_ = ux - 400 + i * 100
        ly_ = uy + 28 + 0.00025 * (lx_ - ux) ** 2 * 0.0
        over(img, cov(d_circle(lx_, uy + 30 - 0.00006 * (lx_ - ux) ** 2 * -1, 24)), "#ff6fae" if i % 2 else "#ffe14d")
    over(img, cov(d_polyline(arc_pts(ux, uy - 10, 470, 70, 200, 340, 60), 10)) * saucer, "#ffffff", 0.7)
    return img, 0.0


# =================================================================== EMBROIDERY + ENAMEL
def emboss(m, sig=6, k=0.9, lx=-0.7, ly=-0.7):
    h = blur(m, sig)
    gy, gx = np.gradient(h)
    return np.clip(1 + k * sig * (gx * lx + gy * ly) * 2.0, 0.45, 1.6)


def satin(dirx, diry, w=7.0, seed=0, L=46.0):
    """Thread texture for satin stitching running along (dirx, diry)."""
    para = X * dirx + Y * diry
    perp = -X * diry + Y * dirx
    row = np.floor(perp / w)
    ph = np.sin(row * 12.9898 + seed) * 43758.5453
    ph = ph - np.floor(ph)
    ridge = 0.5 + 0.5 * np.cos((perp / w - row - 0.5) * 2 * math.pi)
    along = (para / L + ph)
    gapv = np.abs(along - np.round(along))
    breaks = smooth(0.0, 0.06, gapv)
    return (0.62 + 0.38 * ridge ** 0.7) * (0.75 + 0.25 * breaks)


def satin_field(angle_field, w=7.0, seed=0):
    c, s_ = np.cos(angle_field), np.sin(angle_field)
    return satin(c, s_, w, seed)


@reg(31)
def patch():
    img = canvas("#141a33")
    tw = 0.5 + 0.5 * np.sin((X + Y) / 9.0)
    img *= (0.82 + 0.18 * tw * (0.7 + 0.3 * noise(4, 2)))[..., None]
    R0 = S * 0.47
    base = cov(d_circle(C, C, R0))
    over(img, shift(blur(base, 18), 0, 16), "#000000", 0.55)
    base_tex = satin(math.cos(rad(-35)), math.sin(rad(-35)), 6.0, 1)
    over(img, base, col("#1c2a5c") * base_tex[..., None] * 1.0)
    # merrowed edge
    rr = np.hypot(X - C, Y - C)
    th = np.arctan2(Y - C, X - C)
    edge = cov(d_circle(C, C, R0)) * (1 - cov(d_circle(C, C, R0 - 64)))
    twist = 0.5 + 0.5 * np.cos(th * 360 + (rr - R0) * 0.09)
    etex = 0.55 + 0.45 * twist ** 0.6
    sh = emboss(edge, 10, 1.2)
    over(img, edge, col("#e2b24f") * (etex * sh)[..., None])
    # inner thin ring
    ring2 = cov(np.abs(rr - (R0 - 210)) - 9)
    over(img, ring2, col("#e2b24f") * satin_field(th + math.pi / 2, 5.0, 3)[..., None])
    # text band
    t1 = arc_text_mask("SLEEP SCI-FI", "bebas-neue-latin-400-normal.ttf", 170, C, C, R0 - 138, -90, 18)
    t2 = arc_text_mask("GOODNIGHT, UNIVERSE", "bebas-neue-latin-400-normal.ttf", 118, C, C, R0 - 136, 90, 10, bottom=True)
    tm = np.clip(t1 + t2, 0, 1)
    over(img, shift(blur(tm, 3), 4, 6), "#000000", 0.55)
    over(img, tm, col("#f6ecd2") * (satin_field(th, 4.0, 5) * emboss(tm, 3, 1.4))[..., None])
    for a_ in (180, 0):
        px_, py_ = C + (R0 - 138) * math.cos(rad(a_)), C + (R0 - 138) * math.sin(rad(a_))
        st = cov(d_star4(px_, py_, 44, 0.55))
        over(img, st, col("#e2b24f") * emboss(st, 3, 1.2)[..., None])
    # centre art: crescent moon + small Saturn + stars, satin stitched
    mcx, mcy, mR = C - 70, C + 20, 330
    moon = cov(d_crescent(mcx, mcy, mR, 150, -95, 290))
    ang_m = np.arctan2(Y - mcy, X - mcx)
    over(img, shift(blur(moon, 5), 6, 9), "#000000", 0.6)
    over(img, moon, col("#f3cf62") * (satin_field(ang_m, 6.5, 7) * emboss(moon, 7, 1.1))[..., None])
    sx_, sy_, sR = C + 230, C - 150, 105
    planet = cov(d_circle(sx_, sy_, sR))
    xr, yr = rot(X - sx_, Y - sy_, -20)
    ringp = cov(d_ellipse(sx_, sy_, 205, 52, -20)) * (1 - cov(d_ellipse(sx_, sy_, 160, 32, -20)))
    ring_front = ringp * (yr > 0)
    ring_back = ringp * (yr <= 0) * (1 - planet)
    for m_, c_, a_ in ((ring_back, "#ef7d6b", 0.0), (planet, "#7fd0c8", 1.2), (ring_front, "#ef7d6b", 0.0)):
        over(img, shift(blur(m_, 4), 5, 7), "#000000", 0.5)
        tex = satin(math.cos(rad(70 + a_ * 20)), math.sin(rad(70 + a_ * 20)), 6.0, 11)
        over(img, m_, col(c_) * (tex * emboss(m_, 5, 1.1))[..., None])
    for x, y, r in ((C + 250, C + 220, 46), (C - 300, C - 300, 30), (C + 40, C - 330, 24), (C + 330, C + 60, 22)):
        st = cov(d_star4(x, y, r, 0.55))
        over(img, st, col("#fff3d1") * emboss(st, 3, 1.2)[..., None])
    return img, 0.01


@reg(32)
def enamel_pin():
    img = paper("#d9d3e6", 51, 0.12)
    img *= (0.97 + 0.03 * (0.5 + 0.5 * np.sin(X / 3.0) * np.sin(Y / 3.0)))[..., None]
    cx, cy = C, C - 10
    helmet = cov(d_circle(cx, cy - 40, 560))
    neck = cov(d_box(cx, cy + 500, 330, 95, 0, 60))
    earL = cov(d_circle(cx - 545, cy - 20, 95)); earR = cov(d_circle(cx + 545, cy - 20, 95))
    shape = np.clip(helmet + neck + earL + earR, 0, 1)
    over(img, shift(blur(shape, 26), 18, 34), "#2a2140", 0.45)
    over(img, shift(blur(shape, 6), 4, 8), "#2a2140", 0.35)
    # gold metal everywhere first
    gold = ramp(lin_t(60), [(0, "#fff1b8"), (0.35, "#e2b143"), (0.65, "#b9832a"), (1, "#f4d07a")])
    over(img, shape, gold * emboss(shape, 10, 1.4)[..., None])
    lw = 18
    def fill(m, c, gloss=True):
        e = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * lw + 1, 2 * lw + 1)))
        e = blur(e, 1.0)
        base = col(c) if isinstance(c, str) else c
        over(img, e, base)
        if gloss:
            inner = blur(e, 14)
            sh = emboss(e, 12, -0.5)
            mul(img, e * np.clip(1 - sh, 0, 1) * 0.0, "#000000")
        return e
    ew = fill(helmet, "#f7f5f2")
    fill(earL, "#e8524f"); fill(earR, "#e8524f")
    fill(neck, "#e8524f")
    visor = cov(d_box(cx, cy - 20, 360, 250, 0, 210))
    vis = ramp(lin_t(100), [(0, "#28206a"), (0.6, "#3d2e8c"), (1, "#6a3fa6")])
    ev = cv2.erode(visor, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * lw + 1, 2 * lw + 1)))
    over(img, visor * (1 - ev), gold * emboss(visor, 6, 1.4)[..., None])
    over(img, ev, vis)
    # stars and moon inside the visor (small enamel islands with gold rims)
    vm = cov(d_crescent(cx + 150, cy - 110, 95, 45, -30, 80))
    over(img, cv2.dilate(vm, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))) * ev, gold)
    over(img, vm * ev, "#ffe38a")
    for x, y, r in ((cx - 190, cy - 120, 40), (cx - 70, cy + 90, 26), (cx + 210, cy + 110, 30), (cx - 250, cy + 60, 18)):
        st = cov(d_star4(x, y, r, 0.55)) * ev
        over(img, cv2.dilate(st, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))), gold)
        over(img, st, "#ffffff")
    # glossy enamel highlights
    hl = cov(d_polyline(arc_pts(cx, cy - 20, 300, 190, 200, 245, 40), 16)) * ev
    over(img, blur(hl, 2), "#ffffff", 0.55)
    hl2 = cov(d_polyline(arc_pts(cx, cy - 40, 470, 470, 205, 240, 40), 22)) * ew
    over(img, blur(hl2, 3), "#ffffff", 0.9)
    # little 'z z' engraved into the neck ring
    zt = text_mask("Z Z Z", "bungee-latin-400-normal.ttf", 120, cx, cy + 500, 6)
    over(img, cv2.dilate(zt, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))), gold)
    over(img, zt, "#fff6df")
    # overall clearcoat sheen
    sheen = smooth(0.0, 1.0, 1 - lin_t(45, 0.05, 0.55)) * 0.08
    add(img, sheen * shape, "#ffffff")
    return img, 0.01


# =================================================================== GOLD FOIL + CONSTELLATION
def foil(m, seed=3, ang=35):
    t = lin_t(ang)
    n = noise(140, seed, 3)
    tt = np.clip(t * 0.8 + (n - 0.5) * 0.7 + 0.1, 0, 1)
    g = ramp(tt, [(0, "#8d6524"), (0.25, "#d9ad4f"), (0.45, "#fbe7a6"), (0.6, "#d0a144"), (0.8, "#f0d48a"), (1, "#9b7029")])
    sp = noise(2.5, seed + 1) * 0.15 + 0.92
    return g * sp[..., None]


@reg(33)
def gold_celestial():
    img = canvas("#0e1222")
    img *= (0.9 + 0.1 * noise(5, 61, 2))[..., None]
    img = img * (1 - 0.35 * smooth(0.5, 1.0, rad_t(C, C, S * 0.7)))[..., None]
    lw = 6.5
    d = np.full((S, S), 1e4, np.float32)
    d = np.minimum(d, np.abs(d_circle(C, C, 430)) - lw)
    d = np.minimum(d, np.abs(d_circle(C, C, 455)) - lw * 0.45)
    for i in range(32):
        a = rad(i * 360 / 32 - 90)
        r0, r1 = 490, (640 if i % 2 == 0 else 565)
        if i % 4 == 0:
            r1 = 720
        d = np.minimum(d, d_seg(C + r0 * math.cos(a), C + r0 * math.sin(a), C + r1 * math.cos(a), C + r1 * math.sin(a), lw * (0.8 if i % 2 else 1.0)))
        if i % 4 == 0:
            d = np.minimum(d, d_circle(C + 755 * math.cos(a), C + 755 * math.sin(a), 15))
    # dotted orbit ring
    for i in range(120):
        a = rad(i * 3)
        d = np.minimum(d, d_circle(C + 820 * math.cos(a), C + 820 * math.sin(a), 4.5 if i % 5 else 8))
    # crescent moon with sleeping face (fine line work + solid foil crescent)
    mcx, mcy, mR = C - 40, C + 10, 330
    cres = d_crescent(mcx, mcy, mR, 150, -80, 300)
    solid = cov(cres)
    eye = arc_pts(mcx - 120 + 0, mcy - 20, 46, 26, 20, 160, 40)
    d_face = d_polyline(eye, 5.5)
    stars_d = np.full((S, S), 1e4, np.float32)
    for x, y, r in ((C + 230, C - 150, 70), (C + 150, C + 190, 38), (C + 300, C + 70, 24), (C - 560, C - 540, 34), (C + 600, C + 520, 30), (C - 600, C + 470, 22), (C + 560, C - 560, 26)):
        stars_d = np.minimum(stars_d, d_star4(x, y, r, 0.5))
    m = np.clip(cov(d) + solid + cov(stars_d), 0, 1)
    fm = foil(m, 7)
    over(img, blur(m, 14), "#e8b85a", 0.18)
    over(img, m, fm)
    # engrave a few lines into the solid crescent so it reads as foil stamping
    inner = cov(np.abs(d_circle(mcx, mcy, mR - 40)) - 2.5) * solid * cov(-d_circle(mcx + 150, mcy - 80, 300 + 40) + 0)
    over(img, inner, "#6b4a17", 0.8)
    over(img, cov(d_face) * solid, "#4b3311", 0.95)
    lashes = np.full((S, S), 1e4, np.float32)
    for a in (50, 90, 130):
        px_, py_ = mcx - 120 + 46 * math.cos(rad(a)), mcy - 20 + 26 * math.sin(rad(a))
        lashes = np.minimum(lashes, d_seg(px_, py_, px_ + (a - 90) * 0.4, py_ + 24, 3.5))
    over(img, cov(lashes) * solid, "#4b3311", 0.95)
    return img, 0.012


@reg(34)
def constellation_s():
    img = ramp(rad_t(C, C, S * 0.75), [(0, "#121a3c"), (0.6, "#0a0f26"), (1, "#05070f")])
    neb = noise(260, 71, 4)
    neb2 = noise(140, 72, 3)
    add(img, smooth(0.5, 0.85, neb) * 0.5, "#3b2a7a", 0.35)
    add(img, smooth(0.55, 0.9, neb2) * 0.5, "#1f5c8a", 0.3)
    stars(img, 650, 73, 0.9, 2.6, "#cfd9ff", bright=(0.1, 0.6))
    # S path through star points
    pts = np.array([(1330, 560), (1150, 430), (900, 420), (690, 560), (700, 800), (930, 960), (1150, 1060),
                    (1330, 1240), (1290, 1480), (1060, 1600), (800, 1560), (650, 1430)], np.float32)
    d = np.full((S, S), 1e4, np.float32)
    for a_, b_ in zip(pts[:-1], pts[1:]):
        d = np.minimum(d, d_seg(a_[0], a_[1], b_[0], b_[1], 3.2))
    lines = cov(d)
    gaps = np.zeros((S, S), np.float32)
    sizes = [34, 18, 24, 16, 26, 14, 30, 20, 26, 16, 22, 32]
    for (x, y), r in zip(pts, sizes):
        gaps = np.maximum(gaps, cov(d_circle(x, y, r + 22)))
    add(img, lines * (1 - gaps), "#9fc4ff", 0.75)
    for (x, y), r in zip(pts, sizes):
        core = cov(d_circle(x, y, r * 0.42))
        g = np.exp(-((X - x) ** 2 + (Y - y) ** 2) / (2 * (r * 1.1) ** 2))
        add(img, g, "#7fb0ff", 0.9)
        add(img, np.exp(-((X - x) ** 2 + (Y - y) ** 2) / (2 * (r * 3.2) ** 2)), "#4a78d8", 0.35)
        if r >= 26:
            sp = np.exp(-np.abs(X - x) / (r * 2.6)) * np.exp(-((Y - y) / 2.2) ** 2) + np.exp(-np.abs(Y - y) / (r * 2.6)) * np.exp(-((X - x) / 2.2) ** 2)
            add(img, sp, "#d6e6ff", 0.9)
        add(img, core, "#ffffff", 1.2)
    # small crescent as the top terminal's companion
    mc = cov(d_crescent(1500, 420, 70, 30, -22, 60))
    add(img, blur(mc, 10), "#ffe3a3", 0.5)
    over(img, mc, "#ffe7b0")
    return tonemap(img, 1.4) / tonemap(np.float32(1), 1.4) * 0.95, 0.012


# =================================================================== WATERCOLOUR
PIG = {
    "indigo": (1.55, 1.15, 0.32), "purple": (0.85, 1.55, 0.45), "ochre": (0.12, 0.42, 1.25),
    "sienna": (0.22, 0.85, 1.35), "teal": (1.45, 0.32, 0.48), "rose": (0.12, 1.05, 0.55), "payne": (1.1, 1.0, 0.8),
}


def wc_paper(seed=1):
    h = 0.6 * noise(10, seed, 2) + 0.4 * noise(3.2, seed + 1, 1)
    gy, gx = np.gradient(blur(h, 1.3))
    shade = np.clip(1 + (gx * -0.7 + gy * -0.7) * 22, 0.9, 1.07)
    img = canvas("#fbf8f1") * shade[..., None]
    return img, h


def wc_mask(d, seed, amp=34, fine=9):
    n1 = noise(70, seed, 2) - 0.5
    n2 = noise(14, seed + 1, 1) - 0.5
    return cov(d + n1 * amp + n2 * fine, 2.5)


def wc_wash(img, m, D, pig, h, edge=0.55, gran=0.55, seed=0):
    k = np.array(PIG[pig], np.float32)
    rim = np.clip(m - blur(m, 9), 0, 1)
    dd = (D * m + edge * rim * D.mean() if np.ndim(D) else D * m + edge * rim * D)
    dd = dd * (1 + gran * (0.5 - h) * 2)
    img *= np.exp(-np.maximum(dd, 0)[..., None] * k[None, None, :])
    return img


def spatter(img, n, seed, rmin, rmax, c="#fffdf6", region=None, alpha=0.95):
    rng = np.random.default_rng(seed)
    acc = np.zeros((S, S), np.float32)
    for _ in range(n):
        x, y = rng.uniform(0, S), rng.uniform(0, S)
        if region is not None and region[int(y), int(x)] < 0.5:
            continue
        r = rmin + (rmax - rmin) * rng.random() ** 2.5
        cv2.ellipse(acc, (int(x * 16), int(y * 16)), (int(r * 16 * rng.uniform(0.8, 1.2)), int(r * 16 * rng.uniform(0.8, 1.2))),
                    rng.uniform(0, 180), 0, 360, 1.0, -1, cv2.LINE_AA, shift=4)
    over(img, np.clip(acc, 0, 1), c, alpha)


@reg(35)
def watercolour_moon():
    img, h = wc_paper(81)
    sky_d = d_circle(C, C, S * 0.43)
    mcx, mcy, mR = C + 120, C - 110, 300
    moon_d = d_circle(mcx, mcy, mR)
    sky = wc_mask(sky_d, 82, 40, 10) * (1 - wc_mask(moon_d, 83, 14, 5))
    t = lin_t(80)
    n = noise(230, 84, 3)
    D_ind = (0.55 + 0.75 * (1 - t) + 0.6 * (n - 0.5)) * 1.0
    wc_wash(img, sky, D_ind, "indigo", h, 0.7, 0.6)
    bloom = smooth(0.45, 0.8, noise(260, 85, 3)) * smooth(0.35, 0.9, t)
    wc_wash(img, sky * bloom, 0.65 * np.ones((S, S), np.float32), "purple", h, 0.4, 0.4)
    teal = smooth(0.55, 0.85, noise(300, 86, 2)) * (1 - t)
    wc_wash(img, sky * teal, 0.45 * np.ones((S, S), np.float32), "teal", h, 0.3, 0.4)
    # deep pools of pigment where the wash dried (back-runs)
    pools = smooth(0.62, 0.8, noise(120, 87, 3)) * sky
    wc_wash(img, pools, 0.5 * np.ones((S, S), np.float32), "indigo", h, 0.9, 0.7)
    # moon: pale ochre glaze, shadow side, a few soft craters
    moon = wc_mask(moon_d + 6, 88, 10, 4)
    nx, ny, nz, _ = sphere(mcx, mcy, mR)
    ndl = nx * 0.6 + ny * 0.3 + nz * 0.74
    Dm = 0.12 + 0.35 * (1 - smooth(-0.1, 0.9, ndl))
    wc_wash(img, moon, Dm, "ochre", h, 0.4, 0.5)
    for (x, y, r) in ((mcx - 90, mcy - 60, 70), (mcx + 60, mcy + 90, 55), (mcx - 120, mcy + 130, 40), (mcx + 130, mcy - 120, 34)):
        cm = wc_mask(d_circle(x, y, r), int(x), 16, 4) * moon
        wc_wash(img, cm, 0.10 * np.ones((S, S), np.float32), "sienna", h, 1.4, 0.6)
    spatter(img, 230, 91, 1.5, 8.5, region=sky * (1 - wc_mask(moon_d - 30, 83, 14, 5)))
    for x, y, r in ((C - 380, C - 300, 46), (C + 460, C + 160, 32), (C - 160, C + 480, 26)):
        over(img, cov(d_star4(x, y, r, 0.55) + (noise(6, int(x)) - 0.5) * 4), "#fffdf6", 0.95)
    return img, 0.006


@reg(36)
def watercolour_saturn():
    img, h = wc_paper(101)
    halo = wc_mask(d_circle(C, C + 10, S * 0.40), 102, 70, 12)
    wc_wash(img, halo, 0.22 + 0.25 * (noise(250, 103, 3) - 0.5), "indigo", h, 0.6, 0.6)
    cx, cy, R = C, C + 20, 400
    a, b, ang = 720, 200, -16
    xr, yr = rot(X - cx, Y - cy, ang)
    planet = wc_mask(d_circle(cx, cy, R), 104, 12, 4)
    ringd = np.abs(d_ellipse(cx, cy, a, b, ang)) - 58
    ringm = wc_mask(ringd, 105, 14, 6)
    dry = smooth(0.32, 0.5, h + 0.25 * (noise(30, 106) - 0.5))
    ringm = ringm * (0.55 + 0.45 * dry)
    ring_back = ringm * (yr < 0) * (1 - planet)
    ring_front = ringm * (yr >= 0)
    wc_wash(img, ring_back, 0.6 * np.ones((S, S), np.float32), "sienna", h, 0.6, 0.6)
    nx, ny, nz, _ = sphere(cx, cy, R)
    lat = (-nx * math.sin(rad(ang)) + ny * math.cos(rad(ang)))
    bands = 0.5 + 0.5 * np.sin(lat * 8.5 + 1.2 * (noise(160, 107) - 0.5))
    wc_wash(img, planet, 0.35 + 0.15 * (noise(120, 108, 2) - 0.5), "ochre", h, 0.5, 0.5)
    bandm = planet * smooth(0.55, 0.75, bands)
    wc_wash(img, bandm, 0.42 * np.ones((S, S), np.float32), "sienna", h, 0.5, 0.6)
    ndl = nx * -0.55 + ny * -0.5 + nz * 0.67
    shadow = planet * (1 - smooth(-0.25, 0.55, ndl))
    wc_wash(img, shadow, 0.42 * np.ones((S, S), np.float32), "indigo", h, 0.3, 0.5)
    wc_wash(img, planet * (1 - smooth(-0.6, 0.0, ndl)), 0.35 * np.ones((S, S), np.float32), "purple", h, 0.2, 0.4)
    wc_wash(img, planet * smooth(0.3, 0.9, ndl) * smooth(0.5, 0.7, noise(90, 112)), 0.25 * np.ones((S, S), np.float32), "rose", h, 0.4, 0.4)
    wc_wash(img, ring_front, 0.62 * np.ones((S, S), np.float32), "sienna", h, 0.6, 0.6)
    gap = wc_mask(np.abs(d_ellipse(cx, cy, a + 6, b + 2, ang)) - 7, 109, 6, 2) * np.clip(ring_front + ring_back, 0, 1)
    over(img, gap, "#fbf8f1", 0.8)
    spatter(img, 120, 110, 1.5, 7.0, c="#3b4f8a", region=halo, alpha=0.55)
    spatter(img, 70, 111, 1.5, 6.0, c="#fffdf6", region=halo * (1 - planet) * (1 - ringm), alpha=0.95)
    return img, 0.006


# =================================================================== PAPER CUT
def paper_layer(img, m, c, seed, sh=(10, 16), sh_blur=14, sh_a=0.45, tex=0.05):
    over(img, shift(blur(m, sh_blur), *sh), "#0a0820", sh_a)
    n = noise(5, seed, 2)
    base = col(c)[None, None, :] * (1 + tex * (n - 0.5))[..., None]
    over(img, m, base)
    gy, gx = np.gradient(blur(m, 2.0))
    hl = np.clip(-(gx * 0.7 + gy * 0.7) * 6, 0, 1) * m
    add(img, hl, "#ffffff", 0.25)


def cloud_band(base_y, bumps, seed):
    rng = np.random.default_rng(seed)
    m = cov(Y - base_y - 400)
    m = cov((base_y + 0) - Y + 0) * 0
    acc = (Y > base_y).astype(np.float32)
    acc = cov(base_y - Y)
    for (x, r) in bumps:
        acc = np.maximum(acc, cov(d_circle(x, base_y + r * 0.25, r)))
    return acc


@reg(37)
def papercut_night():
    img = ramp(lin_t(90), [(0, "#141a4a"), (1, "#2a2f78")])
    img *= (1 + 0.04 * (noise(5, 120, 2) - 0.5))[..., None]
    for x, y, r in ((520, 420, 10), (760, 300, 7), (1560, 330, 8), (1700, 640, 6), (420, 760, 6), (1080, 200, 6), (880, 560, 6), (1640, 860, 5), (330, 980, 5), (640, 640, 4)):
        st = cov(d_star4(x, y, r * 3.2, 0.55))
        over(img, st, "#ffe9b0")
    mcx, mcy, mR = C + 150, C - 330, 270
    moon = cov(d_crescent(mcx, mcy, mR, 120, -80, 240))
    over(img, blur(moon, 60), "#ffe9b0", 0.25)
    paper_layer(img, moon, "#ffe7a8", 121, (8, 12), 12, 0.5)
    layers = [
        (C + 70, [(160, 170), (420, 230), (700, 200), (980, 250), (1260, 210), (1540, 240), (1820, 190)], "#3d4ba3", 130),
        (C + 250, [(80, 200), (330, 160), (590, 230), (860, 190), (1130, 240), (1400, 200), (1680, 230), (1940, 180)], "#5a6bc4", 131),
        (C + 430, [(200, 210), (480, 250), (770, 210), (1050, 260), (1350, 220), (1640, 250), (1900, 200)], "#8a93db", 132),
        (C + 610, [(60, 220), (340, 260), (640, 230), (940, 270), (1240, 240), (1540, 270), (1840, 230)], "#c3c3ef", 133),
    ]
    for i, (by, bumps, c, sd) in enumerate(layers):
        m = cloud_band(by, bumps, sd)
        paper_layer(img, m, c, sd, (0, -14 - 4 * i), 18 + 4 * i, 0.55)
    return img, 0.01


@reg(38)
def papercut_planet():
    img = ramp(lin_t(90), [(0, "#f2b8a2"), (1, "#e7849a")])
    img *= (1 + 0.05 * (noise(5, 140, 2) - 0.5))[..., None]
    cx, cy = C, C + 30
    cols = ["#5b2a6e", "#7b3a85", "#a24f8f", "#cf6d8c", "#f09a8a", "#ffc79a"]
    for x, y, r in ((420, 460, 30), (1580, 520, 24), (1500, 1500, 34), (500, 1420, 22), (1200, 330, 18)):
        paper_layer(img, cov(d_star4(x, y, r * 1.9, 0.55)), "#fff3df", x, (4, 6), 6, 0.35)
    a, b, ang = 820, 220, -14
    xr, yr = rot(X - cx, Y - cy, ang)
    ringo = cov(d_ellipse(cx, cy, a, b, ang)) * (1 - cov(d_ellipse(cx, cy, a - 120, b - 50, ang)))
    paper_layer(img, ringo * (yr < 0), "#ffe2b8", 141, (0, 14), 16, 0.45)
    paper_layer(img, cov(d_ellipse(cx, cy, a - 40, b - 16, ang)) * (1 - cov(d_ellipse(cx, cy, a - 80, b - 34, ang))) * (yr < 0), "#f4b384", 142, (0, 8), 8, 0.35)
    R = 470
    for i, c in enumerate(cols):
        r = R - i * 62
        ox, oy = -i * 26, -i * 30
        m = cov(d_circle(cx + ox, cy + oy, r))
        paper_layer(img, m, c, 150 + i, (10, 16), 18, 0.45)
    front = cov(d_ellipse(cx, cy, a, b, ang)) * (1 - cov(d_ellipse(cx, cy, a - 120, b - 50, ang))) * (yr >= 0)
    paper_layer(img, front, "#ffe2b8", 143, (0, 18), 18, 0.5)
    paper_layer(img, cov(d_ellipse(cx, cy, a - 40, b - 16, ang)) * (1 - cov(d_ellipse(cx, cy, a - 80, b - 34, ang))) * (yr >= 0), "#f4b384", 144, (0, 8), 8, 0.35)
    return img, 0.01


# =================================================================== CINEMATIC SPACE
def polar_noise(rho, phi, seed, nr=160, nphi=2600, oct_=3, gr0=6, gp0=90):
    """Streaky noise in (radius, orbit angle) space, sampled by remap."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((nr, nphi), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(oct_):
        gr, gp = max(3, int(gr0 * 2 ** o)), max(8, int(gp0 * 2 ** o))
        g = rng.random((gr, gp)).astype(np.float32)
        g = np.concatenate([g, g[:, :1]], 1)
        acc += cv2.resize(g, (nphi, nr), interpolation=cv2.INTER_CUBIC) * amp
        tot += amp; amp *= 0.55
    acc /= tot
    mx = ((phi / (2 * np.pi)) % 1.0 * (nphi - 1)).astype(np.float32)
    my = (np.clip(rho, 0, 1) * (nr - 1)).astype(np.float32)
    return cv2.remap(acc, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def lens_remap(img, cx, cy, rE):
    r = np.hypot(X - cx, Y - cy) + 1e-3
    rs = np.maximum(r - rE * rE / r, 0)
    sx = (cx + (X - cx) * rs / r).astype(np.float32)
    sy = (cy + (Y - cy) * rs / r).astype(np.float32)
    return cv2.remap(img, sx, sy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


@reg(39)
def black_hole():
    bg = np.zeros((S, S, 3), np.float32)
    neb = noise(300, 160, 4)
    add(bg, smooth(0.5, 0.9, neb) * 0.06, "#4a3a8a")
    stars(bg, 900, 161, 0.8, 2.8, "#d8e2ff", bright=(0.08, 0.7))
    rs = 270
    img = lens_remap(bg, C, C, rs * 1.35)
    tilt = -9
    x, y = rot(X - C, Y - C, tilt)
    r = np.hypot(x, y)
    # thin disc, nearly edge on
    a_out, a_in = 960, rs * 1.55
    inc = 0.11
    rho_e = np.sqrt(x ** 2 + (y / inc) ** 2)
    phi = np.arctan2(y / inc, x)
    disc_m = smooth(a_in * 0.98, a_in * 1.08, rho_e) * (1 - smooth(a_out * 0.7, a_out, rho_e))
    rn = np.clip((rho_e - a_in) / (a_out - a_in), 0, 1)
    tex = polar_noise(rn, phi, 162, gr0=30, gp0=10)
    heat = ramp(rn, [(0, "#fff8ea"), (0.18, "#ffe0a0"), (0.45, "#ff9a3c"), (0.75, "#d24a12"), (1, "#5a1404")])
    dop = np.clip(1 + 0.6 * (-x / (np.abs(x) + 300)), 0.45, 1.7)
    bright = (1.0 - 0.75 * rn) * (0.6 + 0.6 * tex) * dop
    disc = heat * (disc_m * bright * 2.2)[..., None]
    front = (y > 0) | (r > rs * 1.02)
    # lensed far side: arcs above and below the shadow
    th = np.arctan2(y, x)
    up = np.clip(-np.sin(th), 0, 1)
    lo = np.clip(np.sin(th), 0, 1)
    width_up = rs * (0.16 + 0.62 * up ** 1.2)
    rr_up = (r - rs * 1.03) / (width_up + 1e-3)
    arc_up = np.exp(-np.clip(rr_up, 0, None) * 1.7) * (r > rs * 1.0) * smooth(-0.12, 0.2, -np.sin(th) + 0.1)
    tex_up = polar_noise(np.clip(rr_up * 0.6, 0, 1), th, 163, gr0=26, gp0=8)
    arc_up *= (0.7 + 0.5 * tex_up) * np.clip(1 + 0.5 * (-np.cos(th)), 0.45, 1.5)
    width_lo = rs * (0.05 + 0.16 * lo)
    arc_lo = np.exp(-np.clip((r - rs * 1.03) / width_lo, 0, None) * 2.4) * (r > rs) * smooth(-0.1, 0.35, np.sin(th)) * 0.55
    arc_lo *= np.clip(1 + 0.55 * (-np.cos(th)), 0.4, 1.6)
    arcs = (arc_up + arc_lo)
    arc_col = ramp(np.clip((r - rs) / (rs * 0.7), 0, 1), [(0, "#fff6e4"), (0.3, "#ffd089"), (0.7, "#ff8a30"), (1, "#a8300a")])
    ring = np.exp(-((r - rs * 1.015) / 3.5) ** 2) * 1.4
    E = disc * front[..., None] + arc_col * (arcs * 2.0)[..., None] + col("#fff3dc") * ring[..., None]
    shadow = cov(r - rs, 2.0)
    img = img * (1 - shadow)[..., None]
    # the near side of the disc passes in front of the shadow
    E = E * np.where(shadow[..., None] > 0.5, (y > 0)[..., None].astype(np.float32), 1.0)
    glow = blur(E, 6) * 0.6 + blur(E, 24) * 0.5 + blur(E, 80) * 0.45 + blur(E, 220) * 0.3
    img = img + E + glow
    img = tonemap(img, 1.1)
    return img, 0.012


def spiral_galaxy(gx, gy, seed):
    r = np.sqrt(gx * gx + gy * gy) + 1e-4
    th = np.arctan2(gy, gx)
    arms = 0.5 + 0.5 * np.cos(2 * (th - 2.4 * np.log(r)))
    arms = arms ** 2.5
    dust = 0.5 + 0.5 * np.cos(2 * (th - 2.4 * np.log(r)) - 0.9)
    core = np.exp(-r / 0.05) * 1.3 + np.exp(-r / 0.13) * 0.55
    disk = np.exp(-r / 0.32) * (0.25 + 1.3 * arms) * (1 - 0.55 * dust ** 6)
    return core, disk, arms, r


@reg(40)
def wormhole():
    bg = ramp(rad_t(C, C, S * 0.8), [(0, "#0b0a22"), (1, "#020208")])
    n1 = noise(320, 170, 5); n2 = noise(200, 171, 4)
    add(bg, smooth(0.5, 0.9, n1) * 0.6, "#5b2a8c", 0.35)
    add(bg, smooth(0.55, 0.92, n2) * 0.6, "#1d6f9a", 0.3)
    add(bg, smooth(0.65, 0.95, n1 * n2 * 1.6), "#ff6fa8", 0.18)
    stars(bg, 1100, 172, 0.8, 3.0, "#e6ecff", bright=(0.1, 0.9))
    R = 470
    img = lens_remap(bg, C, C, R * 0.72)
    r = np.hypot(X - C, Y - C)
    inside = cov(r - R, 2.0)
    q = np.clip(r / R, 0, 0.999)
    f = np.tan(q * math.pi / 2 * 0.86) / math.tan(math.pi / 2 * 0.86) * 1.15
    a = rad(-25)
    dx, dy = (X - C) / (r + 1e-3), (Y - C) / (r + 1e-3)
    gx, gy = dx * f, dy * f
    gxr, gyr = gx * math.cos(a) - gy * math.sin(a), (gx * math.sin(a) + gy * math.cos(a)) / 0.62
    core, disk, arms, gr = spiral_galaxy(gxr, gyr, 173)
    hii = smooth(0.7, 0.9, noise(22, 174, 2)) * arms * np.exp(-gr / 0.4)
    gal = col("#ffe8c2")[None, None] * core[..., None] + col("#a9c8ff")[None, None] * disk[..., None] + col("#ff5c9e")[None, None] * (hii * 1.4)[..., None]
    gstars = np.zeros((S, S, 3), np.float32)
    stars(gstars, 500, 175, 0.8, 2.4, "#ffffff", bright=(0.1, 0.6))
    inner_bg = ramp(np.clip(f, 0, 1), [(0, "#120a2a"), (1, "#060410")])
    inner = inner_bg + gal * 0.85 + gstars * 0.6
    img = img * (1 - inside[..., None]) + inner * inside[..., None]
    ring = np.exp(-((r - R) / 5.0) ** 2) * 1.3 + np.exp(-((r - R) / 26.0) ** 2) * 0.35
    add(img, ring, "#cfe0ff")
    rim = smooth(0.82, 1.0, q) * inside
    add(img, rim * 0.35, "#7aa8ff")
    hl = cov(d_polyline(arc_pts(C, C, R * 0.86, R * 0.86, 200, 250, 40), 10)) * inside
    add(img, blur(hl, 6), "#ffffff", 0.35)
    glow = blur(np.clip(img - 0.65, 0, None), 30) * 0.8
    img = tonemap(img + glow, 1.25) / tonemap(np.float32(1), 1.25)
    return img, 0.012


# =================================================================== TYPE MARKS
def crescent_by_tips(cx, cy, Ro, a1, a2, a_open, thick):
    """Crescent on circle (cx,cy,Ro) whose tips sit at angles a1,a2 (deg) and whose
    opening faces a_open; thick = width on the far side."""
    t1 = np.array([cx + Ro * math.cos(rad(a1)), cy + Ro * math.sin(rad(a1))])
    u = np.array([math.cos(rad(a_open)), math.sin(rad(a_open))])
    best = None
    for k in np.linspace(0, Ro * 2, 4000):
        ic = np.array([cx, cy]) + u * k
        Ri = np.linalg.norm(ic - t1)
        th = Ro - Ri + k
        if best is None or abs(th - thick) < abs(best[2] - thick):
            best = (ic, Ri, th)
    ic, Ri, _ = best
    return np.maximum(d_circle(cx, cy, Ro), -d_circle(ic[0], ic[1], Ri))


@reg(41)
def moon_s():
    img = ramp(rad_t(C, C - 80, S * 0.8), [(0, "#4a1846"), (0.55, "#2b0d2f"), (1, "#14051a")])
    img *= (1 + 0.03 * (noise(4, 180, 2) - 0.5))[..., None]
    Ro = 285
    top = crescent_by_tips(C, C - Ro, Ro, -32, 90, 29, Ro * 0.52)
    bot = crescent_by_tips(C, C + Ro, Ro, 148, 270, 209, Ro * 0.52)
    d = np.minimum(top, bot)
    m = cov(d)
    over(img, blur(m, 60), "#ffb85c", 0.22)
    over(img, shift(blur(m, 12), 10, 16), "#000000", 0.45)
    g = ramp(lin_t(70), [(0, "#fff0b8"), (0.3, "#f6c75a"), (0.55, "#e09a35"), (0.8, "#f3c062"), (1, "#b8742a")])
    over(img, m, g * emboss(m, 8, 1.0)[..., None])
    inner = cov(np.abs(d + 16) - 2.2) * m
    over(img, inner, "#fff4cf", 0.55)
    for x, y, r in ((C + 300, C - 520, 46), (C - 330, C + 500, 34), (C + 360, C - 330, 20), (C - 380, C + 300, 16)):
        st = cov(d_star4(x, y, r, 0.5))
        over(img, blur(st, 8), "#ffcf7a", 0.5)
        over(img, st, "#fff1c4")
    return img, 0.01


@reg(42)
def wordmark():
    img = ramp(lin_t(120), [(0, "#2a3bd8"), (1, "#1a2296")])
    img *= (1 + 0.035 * (noise(4, 190, 2) - 0.5))[..., None]
    fname = "unbounded-latin-800-normal.ttf"
    size = 330
    f = font(fname, size)
    lines = [("sleep", C - 80), ("scı-fı", C + 360)]
    tm = np.zeros((S, S), np.float32)
    dots = []
    for txt, base in lines:
        w = f.getlength(txt)
        x0 = C - w / 2
        im = Image.new("L", (S, S), 0)
        ImageDraw.Draw(im).text((x0, base), txt, font=f, fill=255, anchor="ls")
        tm = np.maximum(tm, np.asarray(im, np.float32) / 255)
        for i, ch in enumerate(txt):
            if ch == "ı":
                xa = x0 + f.getlength(txt[:i])
                xb = xa + f.getlength(ch)
                dots.append(((xa + xb) / 2, base))
    xh = -f.getbbox("x", anchor="ls")[1]
    over(img, shift(blur(tm, 6), 0, 14), "#0b0f4a", 0.45)
    over(img, tm, "#fff4e2")
    (x1, b1), (x2, b2) = dots
    my = b1 - xh - 100
    mm = cov(d_crescent(x1 - 8, my, 84, 40, -28, 72))
    over(img, shift(blur(mm, 5), 0, 10), "#0b0f4a", 0.4)
    over(img, mm, "#ffd25a")
    pR = 50
    pm = cov(d_circle(x2, my + 6, pR))
    xr, yr = rot(X - x2, Y - (my + 6), -18)
    ring = cov(np.abs(d_ellipse(x2, my + 6, 104, 27, -18)) - 9)
    over(img, shift(blur(np.clip(pm + ring, 0, 1), 5), 0, 10), "#0b0f4a", 0.4)
    over(img, ring * (yr < 0) * (1 - pm), "#ff8f6b")
    over(img, pm, "#7fe3d2")
    over(img, ring * (yr >= 0), "#ff8f6b")
    for x, y, r in ((C - 600, C - 470, 36), (C + 610, C - 420, 26), (C + 560, C + 640, 30), (C - 520, C + 610, 20)):
        over(img, cov(d_star4(x, y, r, 0.5)), "#fff4e2", 0.9)
    return img, 0.008


# =================================================================== GLASS + CHROME
@reg(43)
def glass_moon():
    bg = canvas("#160936")
    for x, y, r, c, k in ((1500, 520, 520, "#ff3fa0", 1.0), (420, 1520, 560, "#ff9636", 0.95), (1560, 1500, 460, "#2fc6ff", 0.9),
                          (760, 640, 480, "#6a4dff", 0.9), (1050, 1150, 380, "#ff5f7e", 0.6)):
        add(bg, blur(cov(d_circle(x, y, r)), 170), c, k)
    bg = np.clip(bg, 0, 1.2)
    img = bg.copy()
    orb = cov(d_circle(C + 300, C + 330, 210))
    add(img, blur(orb, 40), "#ffb347", 0.6)
    over(img, orb, ramp(lin_t(60), [(0, "#ffe49a"), (1, "#ff7a3c")]))
    cx, cy, R = C - 90, C - 40, 540
    d = d_crescent(cx, cy, R, 250, -170, 470)
    m = cov(d)
    over(img, shift(blur(m, 40), 26, 40), "#0b0420", 0.45)
    frost = blur(img, 46)
    frost = frost * 0.86 + 0.14
    frost += (noise(2.5, 191) - 0.5)[..., None] * 0.03
    over(img, m, frost)
    gy, gx = np.gradient(blur(m, 3.0))
    rim_l = np.clip(-(gx * 0.7 + gy * 0.7) * 9, 0, 1)
    rim_d = np.clip((gx * 0.7 + gy * 0.7) * 9, 0, 1)
    add(img, rim_l, "#ffffff", 0.9)
    over(img, rim_d, "#2a0f55", 0.25)
    edge_in = cov(np.abs(d + 10) - 1.6) * m
    add(img, edge_in * smooth(0.3, 0.9, 1 - lin_t(45)), "#ffffff", 0.35)
    sheen = cov(d_polyline(arc_pts(cx, cy, R - 70, R - 70, 150, 215, 60), 12)) * m
    add(img, blur(sheen, 4), "#ffffff", 0.45)
    for x, y, r in ((C + 380, C - 470, 120), (C + 560, C - 170, 50)):
        sd = d_star4(x, y, r, 0.55)
        sm = cov(sd)
        over(img, shift(blur(sm, 16), 10, 16), "#0b0420", 0.35)
        over(img, sm, blur(img, 30) * 0.85 + 0.15)
        gy2, gx2 = np.gradient(blur(sm, 2.0))
        add(img, np.clip(-(gx2 * 0.7 + gy2 * 0.7) * 9, 0, 1), "#ffffff", 0.9)
    return img, 0.008


def hsv_rainbow(t):
    t = (t % 1.0) * 6
    r = np.clip(np.abs(t - 3) - 1, 0, 1)
    g = np.clip(2 - np.abs(t - 2), 0, 1)
    b = np.clip(2 - np.abs(t - 4), 0, 1)
    return np.stack([r, g, b], -1)


def chrome_env(rx, ry, rz):
    up = -ry
    sky = ramp(np.clip(up, 0, 1), [(0, "#c8d6ff"), (0.25, "#ffffff"), (0.6, "#9fb8ff"), (1, "#5a6fd6")])
    ground = ramp(np.clip(-up, 0, 1), [(0, "#1a1430"), (0.15, "#3a2a5c"), (0.5, "#b9a2e8"), (1, "#f2e8ff")])
    hz = smooth(-0.02, 0.02, up)
    env = ground * (1 - hz[..., None]) + sky * hz[..., None]
    win = np.exp(-(((rx + 0.45) / 0.18) ** 2 + ((up - 0.45) / 0.14) ** 2))
    return env + win[..., None] * 1.2


@reg(44)
def chrome_planet():
    img = ramp(lin_t(110), [(0, "#f6d9ff"), (0.6, "#ffd6ea"), (1, "#ffe9d6")])
    img *= (1 + 0.03 * (noise(4, 200, 2) - 0.5))[..., None]
    cx, cy, R = C, C + 20, 400
    a, b, ang = 820, 210, -15
    xr, yr = rot(X - cx, Y - cy, ang)
    ringm = cov(d_ellipse(cx, cy, a, b, ang)) * (1 - cov(d_ellipse(cx, cy, a - 150, b - 52, ang)))
    pm = cov(d_circle(cx, cy, R))
    shadow_all = np.clip(pm + ringm, 0, 1)
    over(img, shift(blur(shadow_all, 40), 0, 60), "#6b3a8f", 0.25)
    th = np.arctan2(yr / b, xr / a)
    rr = np.sqrt((xr / a) ** 2 + (yr / b) ** 2)
    holo = hsv_rainbow(th / (2 * math.pi) * 2 + rr * 1.5) * 0.55 + 0.5
    holo = holo * (0.85 + 0.3 * smooth(0.82, 0.95, rr))[..., None]
    spec = np.exp(-((th + 2.0) / 0.25) ** 2) * 0.6
    ring_col = np.clip(holo + spec[..., None], 0, 1.3)
    over(img, ringm * (yr < 0) * (1 - pm), ring_col)
    nx, ny, nz, _ = sphere(cx, cy, R)
    vz = 1.0
    rx = 2 * nz * nx
    ry = 2 * nz * ny
    rz = 2 * nz * nz - 1
    env = chrome_env(rx, ry, rz)
    fres = (1 - nz) ** 2
    irid = hsv_rainbow(nz * 1.3 + 0.55) * fres[..., None] * 0.45
    pc = env * 0.92 + irid
    over(img, pm, np.clip(pc, 0, 1.4))
    over(img, cov(np.abs(d_circle(cx, cy, R)) - 2.5), "#ffffff", 0.5)
    over(img, ringm * (yr >= 0), ring_col)
    over(img, cov(np.abs(d_ellipse(cx, cy, a, b, ang)) - 2.5) * (yr >= 0), "#ffffff", 0.7)
    for x, y, r in ((C - 560, C - 470, 90), (C + 540, C - 520, 46), (C + 520, C + 560, 70), (C - 470, C + 560, 34), (C + 80, C - 640, 26)):
        sd = d_star4(x, y, r, 0.45)
        sm = cov(sd)
        t = np.clip((Y - (y - r)) / (2 * r), 0, 1)
        sc = ramp(t, [(0, "#ffffff"), (0.45, "#b9c3ff"), (0.55, "#3c3270"), (1, "#e6d8ff")])
        over(img, shift(blur(sm, 10), 0, 14), "#6b3a8f", 0.2)
        over(img, sm, sc)
    return np.clip(img, 0, 1), 0.006


# =================================================================== BLUEPRINT
def dashed(pts, r, dash=28, gap=18):
    pts = np.asarray(pts, np.float32)
    seg = np.hypot(*(pts[1:] - pts[:-1]).T)
    s_ = np.concatenate([[0], np.cumsum(seg)])
    d = np.full((S, S), 1e4, np.float32)
    start = 0.0
    while start < s_[-1]:
        e = min(start + dash, s_[-1])
        sel = (s_ >= start) & (s_ <= e)
        sub = pts[sel]
        if len(sub) >= 2:
            d = np.minimum(d, d_polyline(sub, r))
        start += dash + gap
    return d


@reg(45)
def blueprint():
    img = ramp(rad_t(C, C, S * 0.75), [(0, "#2361ad"), (1, "#163f7c")])
    img *= (1 + 0.05 * (noise(6, 210, 2) - 0.5) + 0.04 * (noise(200, 211, 2) - 0.5))[..., None]
    ink = col("#eaf2ff")
    gx = np.abs(((X + 0.5) % 50) - 25); gy = np.abs(((Y + 0.5) % 50) - 25)
    fine = cov(np.minimum(25 - gx, 25 - gy) - 0.7)
    GX = np.abs(((X + 0.5) % 250) - 125); GY = np.abs(((Y + 0.5) % 250) - 125)
    major = cov(np.minimum(125 - GX, 125 - GY) - 1.3)
    over(img, fine, ink, 0.10)
    over(img, major, ink, 0.20)
    cx, cy, R = C - 60, C + 20, 430
    ox, oy, R2 = 190, -130, 400
    lw = 4.5
    d = np.abs(d_circle(cx, cy, R)) - lw
    body = cov(d_crescent(cx, cy, R, ox, oy, R2))
    h = hatch(X * 0.7071 + Y * 0.7071, 26.0, 0.16 * np.ones((S, S), np.float32))
    over(img, h * body, ink, 0.85)
    dash_c = dashed(arc_pts(cx + ox, cy + oy, R2, R2, 0, 360, 900), 2.6)
    tot = np.minimum(d, dash_c)
    inner_edge = np.abs(d_circle(cx + ox, cy + oy, R2)) - lw
    tot = np.minimum(tot, np.where(body > 0.02, 1e4, 1e4))
    edge = cov(np.abs(d_crescent(cx, cy, R, ox, oy, R2)) - lw)
    for (px_, py_) in ((cx, cy), (cx + ox, cy + oy)):
        tot = np.minimum(tot, d_seg(px_ - 40, py_, px_ + 40, py_, 2.2))
        tot = np.minimum(tot, d_seg(px_, py_ - 40, px_, py_ + 40, 2.2))
    # radius dimension
    a_ = rad(140)
    ex, ey = cx + R * math.cos(a_), cy + R * math.sin(a_)
    tot = np.minimum(tot, d_seg(cx, cy, ex, ey, 2.4))
    for t_ in (0,):
        ah = [(ex, ey), (ex + 34 * math.cos(a_ + rad(180 - 16)) , ey + 34 * math.sin(a_ + rad(180 - 16))), (ex + 34 * math.cos(a_ + rad(180 + 16)), ey + 34 * math.sin(a_ + rad(180 + 16)))]
    arrow = poly_mask(ah)
    # orbit
    orbit = dashed(arc_pts(C, C + 10, 820, 250, 0, 360, 1400, -12), 2.4, 40, 22)
    tot = np.minimum(tot, orbit)
    sat = cov(d_circle(C + 700, C - 180, 22)) + cov(np.abs(d_circle(C + 700, C - 180, 40)) - 2)
    labels = np.zeros((S, S), np.float32)
    for txt, x, y, sz in (("R 430", cx - 250, cy - 120, 52), ("FIG. 01", C - 560, C - 640, 44), ("LUNAR CRESCENT", C - 470, C - 585, 30),
                          ("SLEEP SCI-FI", C, C + 760, 58), ("SCALE 1:1 000 000", C, C + 822, 26)):
        labels = np.maximum(labels, text_mask(txt, "space-mono-latin-700-normal.ttf" if sz > 40 else "space-mono-latin-400-normal.ttf", sz, x, y, 4 if sz < 40 else 6))
    box = cov(np.abs(d_box(C, C + 785, 330, 80)) - 2.2)
    for x, y, r in ((C + 480, C - 520, 26), (C - 620, C + 330, 20), (C + 600, C + 440, 18), (C - 200, C - 620, 14)):
        tot = np.minimum(tot, d_seg(x - r, y, x + r, y, 2.2))
        tot = np.minimum(tot, d_seg(x, y - r, x, y + r, 2.2))
    allm = np.clip(cov(tot) + edge + arrow + sat + labels + box, 0, 1)
    over(img, blur(allm, 3), ink, 0.25)
    over(img, allm, ink)
    return img, 0.01


if __name__ == "__main__":
    for a in sys.argv[1:]:
        n = int(a)
        img, g = REG[n]()
        print(save(img, n, grain=g))
