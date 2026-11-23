"""Styles 6-8: documentary treatments built on real free-licence photos (Unsplash)."""
from core import *

_img = {}
Lf = lambda x: x


def img(name):
    if name not in _img:
        _img[name] = skia.Image.open(f'{ROOT}/photos/{name}.png')
    return _img[name]


CUBIC = skia.SamplingOptions(skia.CubicResampler.Mitchell())


def grade(contrast=1.0, sat=1.0, tint=(1, 1, 1), lift=0.0):
    s = sat
    lr, lg, lb = 0.2126, 0.7152, 0.0722
    m = [lr * (1 - s) + s, lg * (1 - s), lb * (1 - s), 0, 0,
         lr * (1 - s), lg * (1 - s) + s, lb * (1 - s), 0, 0,
         lr * (1 - s), lg * (1 - s), lb * (1 - s) + s, 0, 0,
         0, 0, 0, 1, 0]
    c = contrast
    off = (1 - c) / 2 + lift
    for r in range(3):
        for k in range(3):
            m[r * 5 + k] *= c * tint[r]
        m[r * 5 + 4] = off * tint[r]
    return skia.ColorFilters.Matrix(m)


def photo(c, name, x, y, w, h, zoom=1.0, fx=0.5, fy=0.5, cf=None, a=1.0):
    """cover-fit photo into rect, zoomed about focal point (fx, fy)."""
    im = img(name)
    iw, ih = im.width(), im.height()
    sc = max(w / iw, h / ih) * zoom
    sw, sh_ = w / sc, h / sc
    sx = clamp(fx * iw - sw / 2, 0, iw - sw)
    sy = clamp(fy * ih - sh_ / 2, 0, ih - sh_)
    p = skia.Paint(AntiAlias=True)
    p.setAlphaf(a)
    if cf is not None:
        p.setColorFilter(cf)
    c.drawImageRect(im, skia.Rect.MakeXYWH(sx, sy, sw, sh_), skia.Rect.MakeXYWH(x, y, w, h), CUBIC, p)


def kf(t, keys):
    if t <= keys[0][0]:
        return keys[0][1]
    for i in range(1, len(keys)):
        if t <= keys[i][0]:
            t0, v0 = keys[i - 1][0], keys[i - 1][1]
            t1, v1, e = keys[i]
            return lerp(v0, v1, e((t - t0) / (t1 - t0)))
    return keys[-1][1]


T = {k: M(k) for k in ('a2', 'b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4')}

# =====================================================================================
# Style 6 - CASE FILE: prints on a dark desk, typed labels, red string, a camera that roams
# =====================================================================================
RED6, PAPER6, INK6 = '#d7263d', '#efe9dc', '#1b1b1f'
F_TYPE, F_TYPE_R, F_STAMP = 'space-mono-700', 'space-mono-400', 'bebas-neue-400'
G6 = grade(1.08, 0.9, (1.03, 1.0, 0.95))
PRINTS = {  # name: (photo, cx, cy, width, rot, t_in)
    'A': ('h1_full', 0, 0, 940, -2.0, 0.45),
    'B': ('burger_lo', 560, 360, 520, 5.0, 5.3),
    'C': ('cash_tl', 1560, -150, 780, 3.0, T['b1'] - 0.35),
    'D': ('kitchen_lo', 1420, 830, 820, -3.0, T['c1'] + 0.25),
    'E': ('contract', 2520, 500, 600, 4.0, T['d1'] - 0.15),
    'F': ('city', 2560, 1190, 600, -4.0, T['d2'] - 0.15),
    'G': ('tower_bl', 3560, 760, 780, 2.0, T['e1'] - 0.1),
    'H': ('sign_zoom', 3640, 900, 900, -3.0, T['e4'] - 0.06),
}


def print6(c, key, t):
    name, cx, cy, w, rot, t_in = PRINTS[key]
    u = pr(t, t_in, 0.32)
    if u <= 0:
        return
    h = w * 789 / 1527
    b = 22
    e = eo(u)
    c.save()
    c.translate(cx, cy)
    c.rotate(rot + (1 - e) * 7)
    c.scale(lerp(1.3, 1.0, e), lerp(1.3, 1.0, e))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 - b + 10, -h / 2 - b + 18, w + 2 * b, h + 2 * b), blur(P('#000000', 0.55 * e), 22))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b), P(PAPER6, e))
    photo(c, name, -w / 2, -h / 2, w, h, cf=G6, a=e)
    c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), lin(-w / 2, -h / 2, w / 2, h / 2, [(0, '#ffffff', 0.12), (0.5, '#ffffff', 0.0), (1, '#000000', 0.12)]))
    # pin
    c.drawCircle(4, -h / 2 - 2 + 6, 13, blur(P('#000000', 0.5), 5))
    c.drawCircle(0, -h / 2 - 4, 13, P(RED6))
    c.drawCircle(-4, -h / 2 - 8, 4, P('#ffffff', 0.7))
    c.restore()


def pin_pt(key):
    name, cx, cy, w, rot, t_in = PRINTS[key]
    h = w * 789 / 1527
    a = math.radians(rot)
    return cx + math.sin(a) * (h / 2 + 4), cy - math.cos(a) * (h / 2 + 4)


def strip6(c, x, y, s, t, t_in, size=64, rot=-2.0, fnt=F_TYPE, typed=True, pad=30, color=INK6):
    u = pr(t, t_in, 0.25)
    if u <= 0:
        return
    full = tw(s, fnt, size, 2)
    w, h = full + pad * 2 + 10, size * 1.0 + pad * 1.5
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    c.scale(lerp(1.2, 1, eo(u)), lerp(1.2, 1, eo(u)))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 + 6, -h / 2 + 10, w, h), blur(P('#000000', 0.5 * u), 12))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), P(PAPER6, u))
    n = len(s) if not typed else min(len(s), int((t - t_in - 0.15) * 30))
    if n > 0:
        text_mid(c, s[:n], -full / 2, 2, fnt, size, color, align='l', track=2)
    c.restore()


def stamp6(c, x, y, s, t, t_in, size=120, rot=-8.0):
    u = pr(t, t_in, 0.18)
    if u <= 0:
        return
    w = tw(s, F_STAMP, size, 6) + 70
    h = size * 0.78 + 56
    c.save()
    c.translate(x, y)
    c.rotate(rot)
    sc = lerp(2.4, 1.0, eo(u))
    c.scale(sc, sc)
    c.drawRect(skia.Rect.MakeXYWH(-w / 2, -h / 2, w, h), P(RED6, 0.92 * u, stroke=9, join='miter'))
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28), P(RED6, 0.7 * u, stroke=3, join='miter'))
    text_mid(c, s, 0, 2, F_STAMP, size, RED6, a=0.92 * u, track=6)
    c.restore()


def string6(c, a, b, t, t0, d=0.55):
    u = eio(pr(t, t0, d))
    if u <= 0:
        return
    p0, p1 = pin_pt(a), pin_pt(b)
    path = skia.Path()
    path.moveTo(*p0)
    mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 60
    path.quadTo(mx, my, p1[0], p1[1])
    sub = trim(path, 0, u)
    c.save(); c.translate(5, 9); c.drawPath(sub, blur(P('#000000', 0.5, stroke=6), 4)); c.restore()
    c.drawPath(sub, P(RED6, stroke=6))


def circle6(c, x, y, rx, ry, t, t0, d=0.5):
    u = eio(pr(t, t0, d))
    if u <= 0:
        return
    path = skia.Path()
    path.addArc(skia.Rect.MakeXYWH(x - rx, y - ry, 2 * rx, 2 * ry), -100, 345)
    c.save(); c.translate(x, y); c.rotate(-6); c.translate(-x, -y)
    c.drawPath(trim(path, 0, u), P(RED6, 0.95, stroke=11))
    c.restore()


_desk = None


def desk():
    global _desk
    if _desk is None:
        rng = np.random.default_rng(21)
        n = rng.normal(0, 1, (512, 64))
        n = np.repeat(n, 8, axis=1)                       # long horizontal streaks
        from scipy.ndimage import gaussian_filter
        n = gaussian_filter(n, (1.2, 14))
        n = (n - n.min()) / (n.max() - n.min())
        base = np.array([34, 30, 28])[None, None, :] + (n[..., None] * np.array([22, 17, 13])[None, None, :])
        arr = np.dstack([base.astype(np.uint8), np.full((512, 512), 255, np.uint8)])
        _desk = skia.Image.fromarray(np.ascontiguousarray(arr), colorType=skia.kRGBA_8888_ColorType)
    return _desk


def draw6(c, t):
    b1, c1, c2, d1, d2, e1, e2, e3, e4 = [T[k] for k in ('b1', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4')]
    z = kf(t, [(0, 1.16, Lf), (b1 - 0.5, 1.26, Lf), (b1 + 0.35, 1.5, eio), (c1, 1.56, Lf), (c1 + 0.9, 1.42, eio), (d1 - 0.6, 1.46, Lf),
               (d1 + 0.3, 0.98, eio), (e1 - 0.3, 1.0, Lf), (e1 + 0.7, 0.74, eio), (e3 - 0.1, 0.76, Lf), (e3 + 1.3, 1.22, eio), (DUR, 1.3, Lf)])
    cx = kf(t, [(0, 150, Lf), (b1 - 0.5, 190, Lf), (b1 + 0.35, 1560, eio), (c1, 1575, Lf), (c1 + 0.9, 1420, eio), (d1 - 0.6, 1440, Lf),
                (d1 + 0.3, 2010, eio), (e1 - 0.3, 2030, Lf), (e1 + 0.7, 2560, eio), (e3 - 0.1, 2580, Lf), (e3 + 1.3, 3590, eio), (DUR, 3600, Lf)])
    cy = kf(t, [(0, -40, Lf), (b1 - 0.5, -20, Lf), (b1 + 0.35, -170, eio), (c1, -170, Lf), (c1 + 0.9, 800, eio), (d1 - 0.6, 810, Lf),
                (d1 + 0.3, 830, eio), (e1 - 0.3, 830, Lf), (e1 + 0.7, 780, eio), (e3 - 0.1, 780, Lf), (e3 + 1.3, 850, eio), (DUR, 850, Lf)])
    c.save()
    c.translate(960, 540); c.scale(z, z); c.rotate(math.sin(t * 0.25) * 0.6); c.translate(-cx, -cy)
    p = skia.Paint()
    p.setShader(desk().makeShader(skia.TileMode.kMirror, skia.TileMode.kMirror, skia.SamplingOptions(skia.FilterMode.kLinear), skia.Matrix.Scale(3, 3)))
    c.drawRect(skia.Rect.MakeXYWH(cx - 2200, cy - 1400, 4400, 2800), p)
    # warm lamp pool that follows the action
    c.drawCircle(cx + 100, cy - 60, 1500, rad(cx + 100, cy - 60, 1500, [(0, '#ffcf8a', 0.20), (0.5, '#ffcf8a', 0.05), (1, '#000000', 0.0)]))
    print6(c, 'A', t)
    strip6(c, -110, -372, money(4_000_000 * eo(pr(t, 3.0, 2.4))), t, 2.8, size=104, rot=-3, typed=False)
    stamp6(c, 500, -330, 'EVERY YEAR', t, T['a2'] + 0.1, 92, 7)
    print6(c, 'B', t)
    print6(c, 'C', t)
    if t >= b1 + 1.0:
        stamp6(c, 1830, 60, 'RICH?' if t >= T['b2'] else 'RICH', t, b1 + 1.0, 150, -7)
        circle6(c, 1830, 60, 300, 150, t, T['b2'] + 0.05, 0.45)
    print6(c, 'D', t)
    strip6(c, 1180, 1126, 'DAY ONE', t, c2 + 0.2, 60, 3)
    string6(c, 'D', 'E', t, d1 + 0.05)
    string6(c, 'D', 'F', t, d2 + 0.05)
    string6(c, 'D', 'G', t, e1 + 0.15, 0.7)
    print6(c, 'E', t)
    strip6(c, 2560, 740, 'ROYALTY 5%', t, d1 + 0.45, 60, -3)
    print6(c, 'F', t)
    strip6(c, 2600, 1436, 'ADS 4%', t, d2 + 0.55, 60, 3)
    print6(c, 'G', t)
    if t < e4:
        strip6(c, 3520, 420, 'RENT', t, e1 + 0.5, 82, -3)
        strip6(c, 3600, 1066, 'LANDLORD: ' + ('?' * (1 + int(max(0, t - e3) * 3) % 3) if t > e3 else '?'), t, e2 + 0.2, 60, 2, typed=(t < e3))
    print6(c, 'H', t)
    if t >= e4:
        circle6(c, 3640, 912, 250, 190, t, e4 + 0.3, 0.5)
        strip6(c, 3640, 1196, "LANDLORD: McDONALD'S", t, e4 + 0.5, 56, 2)
    c.restore()
    grain(c, t, a=0.13, seed=8, fps=24)
    vignette(c, 0.72, '#000000', 0.35)
    if t < 0.4:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 1 - t / 0.4))


# =====================================================================================
# Style 7 - CINEMATIC: full-frame photographs, slow moves, letterbox, film finish, serif type
# =====================================================================================
F7, F7I, F7C = 'playfair-display-700', 'playfair-display-700i', 'space-grotesk-500'
WARM7 = '#f4ead6'
SHOTS7 = [  # (start, photo, zoom0, zoom1, (fx0, fy0), (fx1, fy1), grade)
    (0.0, 'h1_full', 1.0, 1.14, (0.5, 0.5), (0.62, 0.45), grade(1.12, 0.95, (1.0, 0.98, 1.04), -0.02)),
    (5.25, 'burger_br', 1.12, 1.0, (0.4, 0.4), (0.55, 0.5), grade(1.1, 1.05, (1.04, 1.0, 0.94))),
    (T['b1'] - 0.3, 'cash_tl', 1.0, 1.18, (0.3, 0.5), (0.6, 0.55), grade(1.15, 0.5, (1.0, 1.02, 0.96), -0.26)),
    (T['c2'] - 0.25, 'kitchen_lo', 1.0, 1.16, (0.45, 0.5), (0.55, 0.5), grade(1.1, 0.95, (1.03, 1.0, 0.95), -0.03)),
    (T['d1'] - 0.2, 'contract', 1.16, 1.0, (0.35, 0.45), (0.3, 0.4), grade(1.1, 0.7, (0.98, 1.0, 1.05), -0.04)),
    (T['d2'] - 0.2, 'city', 1.0, 1.14, (0.7, 0.4), (0.75, 0.35), grade(1.15, 0.9, (1.0, 1.0, 1.04), 0.0)),
    (T['e1'] - 0.2, 'tower_bl', 1.0, 1.12, (0.5, 0.8), (0.5, 0.3), grade(1.1, 0.75, (0.97, 1.0, 1.05), -0.05)),
    (T['e3'] - 0.2, 'tower2', 1.0, 1.2, (0.5, 0.6), (0.5, 0.5), grade(1.2, 0.3, (0.95, 1.0, 1.08), -0.1)),
    (T['e4'] - 0.04, 'sign_zoom', 1.62, 1.5, (0.53, 0.9), (0.53, 0.9), grade(1.15, 1.1, (1.02, 1.0, 0.98), -0.02)),
]


def shot7(c, i, t):
    st, name, z0, z1, f0, f1, g = SHOTS7[i]
    en = SHOTS7[i + 1][0] if i + 1 < len(SHOTS7) else DUR
    u = clamp((t - st) / (en - st + 0.6))
    photo(c, name, 0, 0, W, H, lerp(z0, z1, u), lerp(f0[0], f1[0], u), lerp(f0[1], f1[1], u), cf=g)


def title7(c, big, small, t, t_in, t_out, x=160, y=700, size=190, italic=False):
    a = pr(t, t_in, 0.5) * (1 - pr(t, t_out - 0.3, 0.3))
    if a <= 0:
        return
    e = eo(pr(t, t_in, 0.7))
    f = F7I if italic else F7
    text(c, big, x + 4, y + 5, f, size, '#000000', align='l', a=0.45 * a)
    text(c, big, x, y + (1 - e) * 18, f, size, WARM7, align='l', a=a)
    if small:
        c.drawRect(skia.Rect.MakeXYWH(x + 6, y + 42, 110 * e, 4), P('#e8b04a', a))
        text(c, small, x + 6, y + 96, F7C, 30, WARM7, align='l', a=a * 0.9, track=9)


def draw7(c, t):
    b1, b2, c1, c2, d1, d2, e1, e2, e3, e4 = [T[k] for k in ('b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4')]
    i = max(k for k, s in enumerate(SHOTS7) if t >= s[0])
    shot7(c, i, t)
    st = SHOTS7[i][0]
    # cross-dissolve from the previous shot (hard cut for the reveal)
    xf = 0.0 if i in (0, len(SHOTS7) - 1) else 1 - pr(t, st, 0.45)
    if xf > 0:
        c.saveLayerAlpha(None, int(255 * xf))
        shot7(c, i - 1, t)
        c.restore()
    # "Well." — the picture drops to near-black
    dip = min(pr(t, c1 - 0.25, 0.25), 1 - pr(t, c2 - 0.3, 0.4))
    if dip > 0:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 0.93 * dip))
    # readability gradient + finish
    c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 0, 1100, 0, [(0, '#000000', 0.72), (1, '#000000', 0.0)]))
    c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 500, 0, H, [(0, '#000000', 0.0), (1, '#000000', 0.5)]))
    # type
    if t < b1 - 0.3:
        a = pr(t, 2.9, 0.5) * (1 - pr(t, b1 - 0.6, 0.3))
        if a > 0:
            s = money(4_000_000 * eo(pr(t, 3.0, 2.4)))
            text(c, s, 164, 705, F7, 190, '#000000', align='l', a=0.45 * a)
            text(c, s, 160, 700, F7, 190, WARM7, align='l', a=a)
            ya = pr(t, T['a2'], 0.5) * a
            c.drawRect(skia.Rect.MakeXYWH(166, 742, 110 * eo(ya), 4), P('#e8b04a', ya))
            text(c, 'EVERY SINGLE YEAR', 166, 796, F7C, 30, WARM7, align='l', a=ya * 0.9, track=9)
    title7(c, 'Rich?' if t >= b2 else 'Rich.', None, t, b1 + 1.1, c1 - 0.2, size=210, italic=True)
    if dip > 0.5:
        text(c, 'Well.', 960, 580, F7I, 150, WARM7, a=pr(t, c1, 0.15) * (1 - pr(t, c2 - 0.35, 0.25)))
    title7(c, 'Day one.', 'A SLICE OF EVERY SALE LEAVES', t, c2 + 0.5, d1 - 0.2, size=150, italic=True)
    title7(c, '5%', 'ROYALTIES', t, d1 + 0.4, d2 - 0.2, size=260)
    title7(c, '4%', 'ADVERTISING', t, d2 + 0.5, e1 - 0.2, size=260)
    title7(c, 'Rent.', 'PAID TO YOUR LANDLORD' if t >= e2 else None, t, e1 + 0.3, e3 - 0.2, size=210, italic=True)
    if e3 <= t < e4:
        for k in range(3):
            c.drawCircle(900 + k * 60, 820, 9, P(WARM7, pr(t, e3 + 0.25 + k * 0.28, 0.2)))
    if t >= e4:
        a = pr(t, e4 + 0.5, 0.6)
        text(c, 'YOUR LANDLORD', 960, 880, F7C, 34, WARM7, a=a, track=14)
        c.drawRect(skia.Rect.MakeXYWH(960 - 70 * eo(a), 836, 140 * eo(a), 4), P('#e8b04a', a))
        fl = 1 - pr(t, e4, 0.5)
        if fl > 0:
            c.drawRect(skia.Rect.MakeWH(W, H), P('#fff3d6', 0.5 * fl))
    # anamorphic streak + light leak
    lk = 0.5 + 0.5 * math.sin(t * 0.7)
    c.drawRect(skia.Rect.MakeWH(W, H), rad(1750, 180, 900, [(0, '#ff8a3c', 0.16 * lk), (1, '#ff8a3c', 0.0)]))
    grain(c, t, a=0.16, seed=7, fps=24, strength=1.2)
    vignette(c, 0.6, '#000000', 0.42)
    bar = 138
    c.drawRect(skia.Rect.MakeXYWH(0, 0, W, bar), P('#000000'))
    c.drawRect(skia.Rect.MakeXYWH(0, H - bar, W, bar), P('#000000'))
    if t < 0.6:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 1 - t / 0.6))


# =====================================================================================
# Style 8 - BOLD SPLIT: colour blocks, photo panels, big grotesk type, one bar that gets eaten
# =====================================================================================
YEL8, RED8, BLK8, OFF8, BLU8 = '#ffc83d', '#e63b2e', '#141414', '#f3efe6', '#2f5bea'
F8, F8B = 'archivo-black-400', 'space-grotesk-700'
G8 = grade(1.12, 1.0, (1, 1, 1))
G8M = grade(1.25, 0.0, (1, 1, 1))


def panel8(c, name, x, y, w, h, t, t_in, side='l', zoom=1.0, fx=0.5, fy=0.5, mono=None, t_out=None):
    u = eo5(pr(t, t_in, 0.55))
    if u <= 0:
        return
    o = eo5(pr(t, t_out, 0.45)) if t_out else 0
    dx = {'l': -1, 'r': 1, 'u': 0, 'd': 0}[side] * (1 - u + o) * (w + 200)
    dy = {'l': 0, 'r': 0, 'u': -1, 'd': 1}[side] * (1 - u + o) * (h + 200)
    c.save()
    c.translate(dx, dy)
    c.clipRect(skia.Rect.MakeXYWH(x, y, w, h))
    drift = 1 + 0.06 * pr(t, t_in, 7)
    photo(c, name, x, y, w, h, zoom * drift, fx, fy, cf=G8M if mono else G8)
    if mono:
        c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), P(mono, 1, blend=skia.BlendMode.kMultiply))
    c.restore()


def big8(c, s, x, y, size, color, t, t_in, align='l', fnt=F8, track=0.0):
    u = pr(t, t_in, 0.4)
    if u <= 0:
        return
    e = eo5(u)
    f = font(fnt, size)
    c.save()
    c.clipRect(skia.Rect.MakeXYWH(-50, y - size * 0.86, W + 100, size * 1.08))
    text(c, s, x, y + (1 - e) * size, fnt, size, color, align=align, track=track)
    c.restore()


def bar8(c, t):
    """the $4M bar along the bottom; pieces get cut away."""
    c2, d1, d2, e1 = T['c2'], T['d1'], T['d2'], T['e1']
    u = eo5(pr(t, c2 + 0.3, 0.7))
    if u <= 0:
        return
    x0, y0, w, h = 110, 850, 1700, 120
    segs = [(0.05, RED8, 'ROYALTY 5%', d1 + 0.3), (0.04, BLU8, 'ADS 4%', d2 + 0.4), (0.13, OFF8, 'RENT', e1 + 0.3)]
    c.drawRect(skia.Rect.MakeXYWH(x0, y0, w * u, h), P(YEL8))
    if u >= 1:
        text_mid(c, 'EVERY SALE', x0 + 34, y0 + h / 2, F8, 50, BLK8, align='l')
    xr = x0 + w
    for i, (frac, colr, lab, ts) in enumerate(segs):
        sw = w * frac * (2.0 if i < 2 else 1.6)          # widths exaggerated for legibility; labels carry the numbers
        xr -= sw
        k = pr(t, ts, 0.5)
        if k <= 0:
            continue
        lift = eo5(k) * 150
        c.drawRect(skia.Rect.MakeXYWH(xr, y0, sw + 1, h), P(BLK8))
        c.drawRect(skia.Rect.MakeXYWH(xr, y0 - lift, sw - 6, h), P(colr))


def draw8(c, t):
    b1, b2, c1, c2, d1, d2, e1, e2, e3, e4 = [T[k] for k in ('b1', 'b2', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4')]
    if t < b1 - 0.3:
        c.drawRect(skia.Rect.MakeWH(W, H), P(YEL8))
        panel8(c, 'arches_full', 0, 0, 900, H, t, 0.25, 'l', 1.0, 0.3, 0.5)
        panel8(c, 'h1_full', 960, 60, 900, 430, t, 0.6, 'r', 1.0, 0.6, 0.5)
        big8(c, 'ONE RESTAURANT', 962, 590, 62, BLK8, t, 1.3, fnt=F8B, track=3)
        if t > 2.85:
            s = money(4_000_000 * eo(pr(t, 3.0, 2.4)))
            fs = 148
            c.save(); c.clipRect(skia.Rect.MakeXYWH(900, 620, 1020, 170))
            text(c, s, 958, 760 + (1 - eo5(pr(t, 2.85, 0.4))) * 170, F8, fs, BLK8, align='l')
            c.restore()
        ya = eo5(pr(t, T['a2'], 0.4))
        if ya > 0:
            wd = tw('EVERY YEAR', F8, 60) + 70
            c.drawRect(skia.Rect.MakeXYWH(960, 820, wd * ya, 104), P(BLK8))
            c.save(); c.clipRect(skia.Rect.MakeXYWH(960, 820, wd * ya, 104))
            text_mid(c, 'EVERY YEAR', 995, 872, F8, 60, YEL8, align='l')
            c.restore()
        panel8(c, 'burger_lo', 1380, 560, 480, 400, t, 5.3, 'd', 1.15, 0.72, 0.5) if False else None
        s = eo5(pr(t, 5.3, 0.45))
        if s > 0:
            c.save(); c.translate(380, 800 + (1 - s) * 500); c.rotate(-5)
            c.drawRect(skia.Rect.MakeXYWH(-282, -172, 584, 364), P(BLK8))
            c.drawRect(skia.Rect.MakeXYWH(-300, -190, 584, 364), P(OFF8))
            photo(c, 'burger_lo', -284, -174, 552, 332, 1.25, 0.7, 0.5, cf=G8)
            c.restore()
    elif t < c1 - 0.05:
        c.drawRect(skia.Rect.MakeWH(W, H), P(BLK8))
        panel8(c, 'cash_tl', 0, 0, W, H, t, b1 - 0.3, 'r', 1.0, 0.4, 0.5, mono=YEL8 if t < b2 else '#d9d3c6')
        word = 'RICH?' if t >= b2 else 'RICH'
        u = eo5(pr(t, b1 + 1.0, 0.35))
        if u > 0:
            wd = tw(word, F8, 330) + 120
            c.save(); c.translate(960, 560); c.rotate(-4 + (3 * math.sin(t * 30) * (1 - pr(t, b2, 0.4)) if t >= b2 else 0)); c.scale(lerp(1.6, 1, u), lerp(1.6, 1, u))
            c.drawRect(skia.Rect.MakeXYWH(-wd / 2, -200, wd, 400), P(BLK8 if t < b2 else RED8, u))
            text_mid(c, word, 0, 6, F8, 330, YEL8 if t < b2 else OFF8, a=u)
            c.restore()
    elif t < e3 - 0.15:
        c.drawRect(skia.Rect.MakeWH(W, H), P(BLK8))
        big8(c, 'WELL.', 110, 330, 250, OFF8, t, c1, track=2) if t < c2 - 0.1 else None
        panel8(c, 'kitchen_lo', 110, 90, 820, 620, t, c2 - 0.1, 'l', 1.0, 0.45, 0.5, t_out=e1 - 0.2)
        if t < d1 - 0.2:
            big8(c, 'DAY', 1000, 330, 230, YEL8, t, c2 + 0.25)
            big8(c, 'ONE', 1000, 560, 230, YEL8, t, c2 + 0.4)
        panel8(c, 'contract', 1000, 90, 810, 300, t, d1 - 0.15, 'r', 1.05, 0.35, 0.45, mono='#ff8d82', t_out=e1 - 0.2)
        panel8(c, 'city', 1000, 410, 810, 300, t, d2 - 0.15, 'r', 1.0, 0.7, 0.4, mono='#8fa8ff', t_out=e1 - 0.2)
        if e1 - 0.2 > t >= d1 + 0.35:
            big8(c, '5%', 1040, 340, 200, OFF8, t, d1 + 0.35)
        if e1 - 0.2 > t >= d2 + 0.45:
            big8(c, '4%', 1040, 660, 200, OFF8, t, d2 + 0.45)
        panel8(c, 'tower_bl', 930, 60, 880, 660, t, e1 - 0.05, 'u', 1.0, 0.5, 0.5)
        big8(c, 'RENT', 110, 330, 250, OFF8, t, e1 + 0.3)
        if t >= e2:
            big8(c, 'PAID TO YOUR', 116, 470, 74, YEL8, t, e2 + 0.1, fnt=F8B, track=2)
            big8(c, 'LANDLORD', 110, 610, 124, YEL8, t, e2 + 0.3)
        bar8(c, t)
    elif t < e4 - 0.04:
        c.drawRect(skia.Rect.MakeWH(W, H), P(BLK8))
        photo(c, 'tower2', 0, 0, W, H, 1.0 + 0.25 * pr(t, e3 - 0.15, 1.9), 0.5, 0.55, cf=grade(1.3, 0.0, (1, 1, 1), -0.12))
        big8(c, 'WHO HAPPENS', 960, 500, 150, OFF8, t, e3, align='c')
        big8(c, 'TO BE' + '.' * (1 + int(max(0, t - e3 - 0.5) * 4) % 3), 960, 680, 150, YEL8, t, e3 + 0.35, align='c')
    else:
        c.drawRect(skia.Rect.MakeWH(W, H), P(RED8))
        u = eo5(pr(t, e4 - 0.04, 0.45))
        c.save(); c.clipRect(skia.Rect.MakeXYWH(960 - 820 * u, 70, 1640 * u, 610))
        photo(c, 'sign_zoom', 140, 70, 1640, 610, 1.3 - 0.1 * pr(t, e4, 2.5), 0.53, 0.5, cf=G8)
        c.restore()
        word = "McDONALD'S"
        fs = 230
        ww = tw(word, F8, fs)
        if ww > 1640:
            fs *= 1640 / ww
        big8(c, word, 960, 930, fs, YEL8, t, e4 + 0.12, align='c')
        fl = 1 - pr(t, e4, 0.35)
        if fl > 0:
            c.drawRect(skia.Rect.MakeWH(W, H), P('#ffffff', 0.6 * fl))
    grain(c, t, a=0.08, seed=9, fps=24)
    if t < 0.3:
        c.drawRect(skia.Rect.MakeWH(W, H), P(YEL8, 1 - t / 0.3))


DRAWS = {6: draw6, 7: draw7, 8: draw8}

if __name__ == '__main__':
    import sys
    if sys.argv[1] == 'stills':
        ts = [float(x) for x in sys.argv[3].split(',')]
        ims = []
        for k in [int(x) for x in sys.argv[2].split(',')]:
            stills(DRAWS[k], ts, f'{ROOT}/frames/s{k}', scale=0.33, sheet=f'{ROOT}/frames/s{k}_sheet.jpg', cols=len(ts) // 2)
    else:
        k = int(sys.argv[2])
        render(DRAWS[k], f'{ROOT}/seg/s{k}.mp4', scale=1.33334)
