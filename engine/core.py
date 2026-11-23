"""Shared drawing core for the five style tests."""
import skia, math, json, os, subprocess, sys, random
import numpy as np

ROOT = '/home/claude/eco'
W, H = 1920, 1080
FPS = 30
MARKS = json.load(open(f'{ROOT}/vo/marks.json'))
DUR = MARKS['END'][0]


def M(k, end=False):
    return MARKS[k][1 if end else 0]


# ---------- easing ----------
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def pr(t, s, d):
    return clamp((t - s) / d) if d > 0 else (1.0 if t >= s else 0.0)


def lerp(a, b, x):
    return a + (b - a) * x


def eo(x):
    return 1 - (1 - x) ** 3


def eo5(x):
    return 1 - (1 - x) ** 5


def ei(x):
    return x ** 3


def eio(x):
    return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2


def back(x, s=1.70158):
    x = x - 1
    return x * x * ((s + 1) * x + s) + 1


def elastic(x):
    if x <= 0: return 0.0
    if x >= 1: return 1.0
    return 2 ** (-10 * x) * math.sin((x * 10 - 0.75) * (2 * math.pi) / 3) + 1


def spring(x, damp=6.0, freq=3.0):
    if x <= 0: return 0.0
    return 1 - math.exp(-damp * x) * math.cos(freq * 2 * math.pi * x)


def pop(t, s, d=0.45):
    """0 -> 1 with overshoot, starting at s."""
    return back(pr(t, s, d)) if t >= s else 0.0


# ---------- colour ----------
def rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def col(h, a=1.0):
    r, g, b = rgb(h) if isinstance(h, str) else h
    return skia.Color4f(r, g, b, a)


def icol(h, a=1.0):
    r, g, b = rgb(h) if isinstance(h, str) else h
    return skia.Color(int(r * 255), int(g * 255), int(b * 255), int(clamp(a) * 255))


def mix(h1, h2, x):
    a, b = (rgb(h1) if isinstance(h1, str) else h1), (rgb(h2) if isinstance(h2, str) else h2)
    return tuple(lerp(a[i], b[i], x) for i in range(3))


def sh(h, f):
    """brightness multiply (f<1 darker, f>1 lighter toward white)."""
    c = rgb(h) if isinstance(h, str) else h
    if f <= 1:
        return tuple(v * f for v in c)
    return tuple(v + (1 - v) * (f - 1) for v in c)


def P(color='#000000', a=1.0, stroke=None, cap='round', join='round', aa=True, blend=None):
    p = skia.Paint(AntiAlias=aa)
    p.setColor4f(col(color, clamp(a)))
    if stroke is not None:
        p.setStyle(skia.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
        p.setStrokeCap({'round': skia.Paint.kRound_Cap, 'butt': skia.Paint.kButt_Cap, 'square': skia.Paint.kSquare_Cap}[cap])
        p.setStrokeJoin({'round': skia.Paint.kRound_Join, 'miter': skia.Paint.kMiter_Join, 'bevel': skia.Paint.kBevel_Join}[join])
    if blend is not None:
        p.setBlendMode(blend)
    return p


def _norm(stops):
    s0 = stops[0]
    explicit = isinstance(s0, tuple) and len(s0) >= 2 and isinstance(s0[1], (str, tuple))
    if not explicit:
        return [(i / (len(stops) - 1), s) for i, s in enumerate(stops)]
    return stops


def lin(x0, y0, x1, y1, stops, a=1.0):
    """linear gradient paint. stops: [(pos, hex)] or [hex,...]"""
    stops = _norm(stops)
    p = skia.Paint(AntiAlias=True)
    p.setShader(skia.GradientShader.MakeLinear(
        [skia.Point(x0, y0), skia.Point(x1, y1)], [icol(s[1], (s[2] if len(s) > 2 else 1.0) * a) for s in stops], [s[0] for s in stops]))
    return p


def rad(cx, cy, r, stops, a=1.0):
    stops = _norm(stops)
    p = skia.Paint(AntiAlias=True)
    p.setShader(skia.GradientShader.MakeRadial(
        skia.Point(cx, cy), r, [icol(s[1], (s[2] if len(s) > 2 else 1.0) * a) for s in stops], [s[0] for s in stops]))
    return p


def blur(p, sigma):
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, sigma))
    return p


# ---------- fonts / text ----------
_tf, _fonts = {}, {}


def font(name, size):
    key = (name, round(size, 2))
    if key not in _fonts:
        if name not in _tf:
            path = f'{ROOT}/fonts/{name}.ttf'
            if not os.path.exists(path):
                path = f'/usr/share/fonts/truetype/google-fonts/{name}.ttf'
            _tf[name] = skia.Typeface.MakeFromFile(path)
            assert _tf[name] is not None, name
        f = skia.Font(_tf[name], size)
        f.setSubpixel(True)
        f.setEdging(skia.Font.Edging.kAntiAlias)
        f.setLinearMetrics(True)
        _fonts[key] = f
    return _fonts[key]


def tw(s, fname, size, track=0.0):
    f = font(fname, size)
    return f.measureText(s) + track * max(0, len(s) - 1)


def text(c, s, x, y, fname, size, color='#ffffff', align='c', a=1.0, track=0.0, paint=None):
    """Draw text. y is the baseline. align l/c/r."""
    f = font(fname, size)
    p = paint or P(color, a)
    w = tw(s, fname, size, track)
    x0 = x - w / 2 if align == 'c' else x - w if align == 'r' else x
    if track == 0:
        c.drawString(s, x0, y, f, p)
    else:
        for ch in s:
            c.drawString(ch, x0, y, f, p)
            x0 += f.measureText(ch) + track
    return w


def cap_h(fname, size):
    """approx cap height, to centre text vertically."""
    f = font(fname, size)
    b = skia.Rect()
    f.measureText('H', bounds=b)
    return b.height()


def text_mid(c, s, x, cy, fname, size, color='#ffffff', align='c', a=1.0, track=0.0, paint=None):
    """Draw text vertically centred on cy (by cap height)."""
    return text(c, s, x, cy + cap_h(fname, size) / 2, fname, size, color, align, a, track, paint)


def money(v):
    return '$' + f'{int(round(v)):,}'


# ---------- shapes ----------
def rrect(c, x, y, w, h, r, paint):
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, paint)


def poly(c, pts, paint, close=True):
    path = skia.Path()
    path.moveTo(*pts[0])
    for p in pts[1:]:
        path.lineTo(*p)
    if close:
        path.close()
    c.drawPath(path, paint)
    return path


def mkpath(pts, close=False):
    path = skia.Path()
    path.moveTo(*pts[0])
    for p in pts[1:]:
        path.lineTo(*p)
    if close:
        path.close()
    return path


def trim(path, a, b):
    """return the sub-path between fractions a..b of total length (first contour chain)."""
    out = skia.Path()
    pm = skia.PathMeasure(path, False)
    lens = []
    while True:
        lens.append(pm.getLength())
        if not pm.nextContour():
            break
    total = sum(lens)
    if total <= 0 or b <= a:
        return out
    s, e = a * total, b * total
    pm = skia.PathMeasure(path, False)
    acc = 0.0
    for L in lens:
        lo, hi = max(s - acc, 0), min(e - acc, L)
        if hi > lo:
            pm.getSegment(lo, hi, out, True)
        acc += L
        if not pm.nextContour():
            break
    return out


def path_pt(path, u):
    pm = skia.PathMeasure(path, False)
    L = pm.getLength()
    pos, tan = pm.getPosTan(clamp(u) * L)
    return pos.x(), pos.y(), tan.x(), tan.y()


def qbez(p0, p1, p2, u):
    a = 1 - u
    return (a * a * p0[0] + 2 * a * u * p1[0] + u * u * p2[0], a * a * p0[1] + 2 * a * u * p1[1] + u * u * p2[1])


def cbez(p0, p1, p2, p3, u):
    a = 1 - u
    return (a ** 3 * p0[0] + 3 * a * a * u * p1[0] + 3 * a * u * u * p2[0] + u ** 3 * p3[0],
            a ** 3 * p0[1] + 3 * a * a * u * p1[1] + 3 * a * u * u * p2[1] + u ** 3 * p3[1])


# ---------- grain ----------
_grain = {}


def grain_img(seed=1, size=512, strength=1.0, mono=True):
    key = (seed, size, strength)
    if key not in _grain:
        rng = np.random.default_rng(seed)
        n = rng.normal(128, 38 * strength, (size, size)).clip(0, 255).astype(np.uint8)
        arr = np.dstack([n, n, n, np.full_like(n, 255)])
        _grain[key] = skia.Image.fromarray(np.ascontiguousarray(arr), colorType=skia.kRGBA_8888_ColorType)
    return _grain[key]


def grain(c, t, a=0.12, seed=1, blend=skia.BlendMode.kOverlay, fps=12, size=512, strength=1.0):
    img = grain_img(seed, size, strength)
    k = int(t * fps)
    rng = random.Random(k * 7919 + seed)
    ox, oy = rng.randint(0, size), rng.randint(0, size)
    p = skia.Paint()
    p.setShader(img.makeShader(skia.TileMode.kRepeat, skia.TileMode.kRepeat, skia.SamplingOptions(skia.FilterMode.kLinear),
                               skia.Matrix.Translate(ox, oy)))
    p.setAlphaf(a)
    p.setBlendMode(blend)
    c.drawRect(skia.Rect.MakeWH(W, H), p)


def vignette(c, a=0.35, color='#000000', inner=0.55):
    p = rad(W / 2, H / 2, 1250, [(0, color, 0.0), (inner, color, 0.0), (1, color, a)])
    c.drawRect(skia.Rect.MakeWH(W, H), p)


# ---------- render ----------
def frame(draw, t, scale=1.0):
    w, h = int(W * scale), int(H * scale)
    surf = skia.Surface(w, h)
    c = surf.getCanvas()
    c.scale(scale, scale)
    draw(c, t)
    return surf


def stills(draw, times, out_prefix, scale=0.5, sheet=None, cols=3):
    paths = []
    for t in times:
        s = frame(draw, t, scale)
        p = f'{out_prefix}_{t:05.2f}.png'
        s.makeImageSnapshot().save(p, skia.kPNG)
        paths.append(p)
    if sheet:
        from PIL import Image
        ims = [Image.open(p) for p in paths]
        w, h = ims[0].size
        rows = (len(ims) + cols - 1) // cols
        S = Image.new('RGB', (w * cols, h * rows), (20, 20, 20))
        for i, im in enumerate(ims):
            S.paste(im.convert('RGB'), ((i % cols) * w, (i // cols) * h))
        S.save(sheet, quality=88)
    return paths


def render(draw, out, t0=0.0, t1=None, scale=1.0, fps=FPS, crf=17):
    t1 = DUR if t1 is None else t1
    w, h = int(W * scale), int(H * scale)
    w -= w % 2; h -= h % 2
    tmp = out.replace('.mp4', '.part.mp4')
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{w}x{h}', '-r', str(fps),
                           '-i', '-', '-c:v', 'libx264', '-crf', str(crf), '-preset', 'veryfast', '-pix_fmt', 'yuv420p',
                           '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
    surf = skia.Surface(w, h)
    c = surf.getCanvas()
    n0, n1 = int(round(t0 * fps)), int(round(t1 * fps))
    for i in range(n0, n1):
        c.save()
        c.scale(scale, scale)
        draw(c, i / fps)
        c.restore()
        ff.stdin.write(surf.toarray(colorType=skia.kBGRA_8888_ColorType).tobytes())
    ff.stdin.close()
    rc = ff.wait()
    if rc == 0:
        os.replace(tmp, out)
    return rc
