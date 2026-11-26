"""NomicsTube house library: the approved look as reusable builders, so a new film is one module of scenes.

A film module does:
    import house as Hs
    from house import *
    Hs.setup('/home/claude/eco/<film>/vo/marks.json', accent='#E51636', accent_text='#FF5A6B', on_accent='#F4EFE6', photo_prefix='c_')
    add(C('a01', -0.2), PH('name', ...), 0.35) ...        # start time, scene function, crossfade-in seconds (0 = cut)
    if __name__ == '__main__': Hs.cli('<tag>')

Everything is drawn with skia at 1920x1080. Times are film seconds. Marks: {line id: {cue, len, sent[], send[]}} plus END.cue.
"""
import sys, os, json, math
import skia
sys.path.insert(0, '/home/claude/eco/engine')
from core import *

CREAM = '#F4EFE6'
INK = '#1B1713'
PAPER = '#F3EEE4'
F3, F4, F5, F6, F7 = 'figtree-300', 'figtree-400', 'figtree-500', 'figtree-600', 'figtree-700'

ACC = '#FFBC0D'        # film accent: fills, markers, rules
ACC_T = '#FFBC0D'      # accent used for small text on the dark stage (lighter when the accent itself is too dark to read)
ON_ACC = INK           # text colour on top of a marker
MK = {}
DUR = 0.0
SC = []
PFX = ''


def setup(marks_path, accent, accent_text=None, on_accent=INK, photo_prefix=''):
    global ACC, ACC_T, ON_ACC, MK, DUR, PFX
    ACC, ACC_T, ON_ACC, PFX = accent, accent_text or accent, on_accent, photo_prefix
    MK = json.load(open(marks_path))
    DUR = MK['END']['cue']
    del SC[:]


# ---------- marks ----------
def C(k, d=0.0):
    return MK[k]['cue'] + d


def S_(k, i, d=0.0):
    return MK[k]['sent'][i] + d


def SE_(k, i, d=0.0):
    return MK[k]['send'][i] + d


def E_(k, d=0.0):
    return MK[k]['cue'] + MK[k]['len'] + d


# ---------- photographs ----------
_img = {}
CUBIC = skia.SamplingOptions(skia.CubicResampler.Mitchell())


def img(name):
    if name not in _img:
        for cand in (f'{name}.png', f'{name}.jpg', f'{PFX}{name}.png', f'{PFX}{name}.jpg'):
            p = f'{ROOT}/photos/{cand}'
            if os.path.exists(p):
                break
        _img[name] = skia.Image.open(p)
    return _img[name]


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


GRADE = None


def photo(c, name, x, y, w, h, zoom=1.0, fx=0.5, fy=0.5, cf=None, a=1.0):
    """cover-fit a photo into a rect, zoomed about the focal point (fx, fy)"""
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


# ---------- stage ----------
def stage(c, t):
    c.drawRect(skia.Rect.MakeWH(W, H), lin(0, 0, 0, H, [(0, '#15120F'), (1, '#0D0B09')]))
    c.drawRect(skia.Rect.MakeWH(W, H), rad(W / 2, 330, 1100, [(0, '#3A2F22', 0.55), (0.6, '#241D16', 0.18), (1, '#000000', 0.0)]))
    vignette(c, 0.55, inner=0.45)


def finish(c, t, g=0.07):
    grain(c, t, g)


def photo_scene(c, t, t0, t1, name, z0=1.0, z1=1.06, f0=(0.5, 0.5), f1=None, place=None, cf=None, shade=0.62):
    u = clamp((t - t0) / (t1 - t0 + 0.6))
    f1 = f1 or f0
    z = lerp(z0, z1, u)
    fx, fy = lerp(f0[0], f1[0], u), lerp(f0[1], f1[1], u)
    photo(c, name, 0, 0, W, H, z, fx, fy, cf or grade(1.06, 0.92, (1.02, 1.0, 0.97), -0.012))
    vignette(c, 0.5, inner=0.5)
    c.drawRect(skia.Rect.MakeXYWH(0, H - 330, W, 330), lin(0, H - 330, 0, H, [(0, '#000000', 0.0), (1, '#000000', shade)]))
    if place:
        a = eo(pr(t, t0 + 0.35, 0.6))
        text(c, place, 84, H - 74, F5, 30, CREAM, 'l', 0.95 * a)


def PH(name, t0, t1, z0=1.02, z1=1.08, f0=(0.5, 0.5), f1=None, place=None, shade=0.55, cf=None):
    """a photograph with a slow move; place = the label bottom left (only what the file title supports)"""
    def fn(c, t):
        photo_scene(c, t, t0, t1, name, z0, z1, f0, f1, place, cf, shade)
    fn.__name__ = 'PH:' + name
    return fn


# ---------- type ----------
def num_draw(c, s, cx, base, size, a=1.0, sc=1.0, unit_acc=True, color=None):
    """a figure centred on cx; digits in fixed slots; a trailing unit (M, B, %, K, cents, times) in the accent"""
    f = font(F7, size)
    dw = max(f.measureText(d) for d in '0123456789')
    ws = [dw if ch.isdigit() else f.measureText(ch) for ch in s]
    tot = sum(ws)
    c.save()
    c.translate(cx, base - size * 0.36)
    c.scale(sc, sc)
    c.translate(-cx, -(base - size * 0.36))
    x = cx - tot / 2
    for ch, w in zip(s, ws):
        acc = unit_acc and ch in 'MB%K¢×'
        gw = f.measureText(ch)
        c.drawString(ch, x + (w - gw) / 2, base, f, P(ACC_T if acc else (color or CREAM), a))
        x += w
    c.restore()
    return tot


def num_w(s, size):
    f = font(F7, size)
    dw = max(f.measureText(d) for d in '0123456789')
    return sum(dw if ch.isdigit() else f.measureText(ch) for ch in s)


def small_line(c, s, y, a=1.0, size=40):
    text(c, s, W / 2, y, F4, size, CREAM, 'c', 0.68 * a)


def settle(t, t_land):
    u = pr(t, t_land, 0.5)
    return 1 + 0.018 * math.sin(math.pi * u) if 0 < u < 1 else 1.0


def marker(c, x, y, w, h, u):
    if u <= 0:
        return
    c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w * u, h), 7, 7, P(ACC, 0.96))


def cap(c, t, t_in, t_out, pre, key, post='', y=1036):
    """one caption line at the foot of the frame, key words in the accent"""
    a = eo(pr(t, t_in, 0.45)) * (1 - eo(pr(t, t_out - 0.3, 0.3)))
    if a <= 0:
        return
    w = tw(pre, F4, 40) + tw(key, F6, 40) + tw(post, F4, 40)
    x = W / 2 - w / 2
    yy = y + 8 * (1 - eo(pr(t, t_in, 0.45)))
    x += text(c, pre, x, yy, F4, 40, CREAM, 'l', 0.82 * a)
    x += text(c, key, x, yy, F6, 40, ACC_T, 'l', a)
    text(c, post, x, yy, F4, 40, CREAM, 'l', 0.82 * a)


def note(c, t, s, t_in, y=1040):
    """the small grey note under a drawing or figure: 'our arithmetic', 'our assumption'"""
    a = eo(pr(t, t_in, 0.5))
    if a > 0:
        text(c, s, W / 2, y, F4, 26, CREAM, 'c', 0.5 * a)


# ---------- scene builders ----------
def date_scene(s, t_in, sub=None, t_sub=None, size=330):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_in, 0.45))
        num_draw(c, s, W / 2, 610 + 12 * (1 - a), size, a, 1.0, unit_acc=False)
        if sub:
            la = eo(pr(t, t_sub, 0.6))
            small_line(c, sub, 730 + 10 * (1 - la), la)
    fn.__name__ = 'date:' + s
    return fn


def numscene(t_in, phases, lines, size=300, foot=None):
    """a counting figure. phases: (t0, t1, v0, v1, fmt); lines: (t, text) replacing each other under the figure;
    foot: (t, text) small grey note"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_in, 0.3))
        cur = phases[0]
        for p in phases:
            if t >= p[0]:
                cur = p
        t0, t1, v0, v1, fmt = cur
        u = eo(pr(t, t0, t1 - t0))
        num_draw(c, fmt(lerp(v0, v1, u)), W / 2, 600, size, a, settle(t, t1))
        for i, (tl, txt) in enumerate(lines):
            la = eo(pr(t, tl, 0.55))
            if i + 1 < len(lines):
                la *= 1 - eo(pr(t, lines[i + 1][0] - 0.1, 0.4))
            if la > 0:
                small_line(c, txt, 722 + 10 * (1 - eo(pr(t, tl, 0.55))), la)
        if foot:
            note(c, t, foot[1], foot[0])
    fn.__name__ = 'num'
    return fn


def pair_scene(t0, left, right, size=190, dash=True, line=None, foot=None, gap=None):
    """two figures side by side. left/right: (t_in, t_count_end, value, fmt, label or None)"""
    def fn(c, t):
        stage(c, t)
        s1, s2 = left[3](left[2]), right[3](right[2])
        w1, w2 = num_w(s1, size), num_w(s2, size)
        gp = gap or (190 if dash else 260)
        x0 = W / 2 - (w1 + gp + w2) / 2
        for (ti, te, v, fmt, lab), cx in ((left, x0 + w1 / 2), (right, x0 + w1 + gp + w2 / 2)):
            a = eo(pr(t, ti, 0.3))
            if a <= 0:
                continue
            u = eo(pr(t, ti, te - ti))
            num_draw(c, fmt(v * u), cx, 590, size, a, settle(t, te))
            if lab:
                text(c, lab, cx, 590 - size * 0.82 - 22, F5, 34, CREAM, 'c', 0.75 * a)
        a2 = eo(pr(t, right[0], 0.3))
        if dash and a2 > 0:
            c.drawLine(x0 + w1 + 55, 590 - size * 0.34, x0 + w1 + gp - 55, 590 - size * 0.34, P(CREAM, 0.55 * a2, stroke=8))
        if line:
            la = eo(pr(t, line[0], 0.6))
            small_line(c, line[1], 712 + 10 * (1 - la), la)
        if foot:
            note(c, t, foot[1], foot[0])
    fn.__name__ = 'pair'
    return fn


def quote_scene(lines, key_line, key, who, role, t_q, t_mark, t_attr, size=86, role2=None):
    def fn(c, t):
        stage(c, t)
        n = len(lines)
        y0 = 500 - (n - 1) * 57
        a = eo(pr(t, t_q, 0.6))
        dy = 14 * (1 - a)
        ys = [y0 + i * 114 + dy for i in range(n)]
        for s, y in zip(lines, ys):
            text(c, s, W / 2, y, F6, size, CREAM, 'c', a)
        ln = lines[key_line]
        x0 = W / 2 - tw(ln, F6, size) / 2 + tw(ln[:ln.index(key)], F6, size)
        wk = tw(key, F6, size)
        u = eio(pr(t, t_mark, 0.8))
        if u > 0:
            mx, my, mh = x0 - 12, ys[key_line] - size * 0.80, size * 1.02
            marker(c, mx, my, wk + 24, mh, u)
            c.save()
            c.clipRect(skia.Rect.MakeXYWH(mx, my, (wk + 24) * u, mh))
            text(c, ln, W / 2, ys[key_line], F6, size, ON_ACC, 'c', 1.0)
            c.restore()
        b = eo(pr(t, t_attr, 0.6))
        ya = ys[-1] + 140
        text(c, who, W / 2, ya, F5, 38, CREAM, 'c', 0.92 * b)
        text(c, role, W / 2, ya + 48, F4, 29, CREAM, 'c', 0.6 * b)
        if role2:
            text(c, role2, W / 2, ya + 90, F4, 26, CREAM, 'c', 0.45 * b)
    fn.__name__ = 'quote'
    return fn


def name_scene(name, sub, t_name, t_sub, size=150):
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t_name, 0.5))
        text(c, name, W / 2, 590 + 12 * (1 - a), F7, size, CREAM, 'c', a)
        b = eo(pr(t, t_sub, 0.6))
        small_line(c, sub, 700 + 10 * (1 - b), b)
    fn.__name__ = 'name:' + name
    return fn


def words_scene(rows, size=120, y0=None, gap=None, sub=None):
    """short statements stacked, each arriving on its word. rows: (text, t_in, accent?)"""
    gap = gap or size * 1.25
    def fn(c, t):
        stage(c, t)
        n = len(rows)
        yy = (y0 if y0 is not None else 560 - (n - 1) * gap / 2)
        for i, r in enumerate(rows):
            s, ti = r[0], r[1]
            acc = len(r) > 2 and r[2]
            a = eo(pr(t, ti, 0.45))
            if a > 0:
                text(c, s, W / 2, yy + i * gap + 12 * (1 - a), F7, size, ACC_T if acc else CREAM, 'c', a)
        if sub:
            b = eo(pr(t, sub[0], 0.6))
            small_line(c, sub[1], yy + (n - 1) * gap + 110 + 10 * (1 - b), b)
    fn.__name__ = 'words'
    return fn


def ledger_scene(title, rows, t0, total=None, mark=None, cw=1240, vsize=46, foot=None):
    """the paper card, rows arriving as they are spoken. rows: (label, value, t_in); total: (label, value, t_in);
    mark: (row index or 'total', t_mark); foot: (t, text) note under the card"""
    def fn(c, t):
        stage(c, t)
        a = eo(pr(t, t0, 0.45))
        n = len(rows) + (1 if total else 0)
        ch = 190 + n * 96 + (30 if total else 0)
        x, y = W / 2 - cw / 2, H / 2 - ch / 2 + 24 * (1 - a) - (18 if foot else 0)
        c.saveLayerAlpha(None, int(255 * a))
        sp = P('#000000', 0.55)
        sp.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 34))
        rrect(c, x + 6, y + 26, cw - 12, ch, 26, sp)
        rrect(c, x, y, cw, ch, 26, P(PAPER))
        text(c, title, x + 72, y + 92, F5, 28, '#7A7166', 'l')
        ry = y + 196
        ty = ry + len(rows) * 96 + 26
        hot_i = mark[0] if mark else None
        u = eio(pr(t, mark[1], 0.8)) if mark else 0.0
        if mark:
            my = (ty if hot_i == 'total' else ry + hot_i * 96) - 50
            marker(c, x + 56, my, cw - 112, 70, u)

        def row(k, v, yy, hot, ra):
            col_ = mix(INK, ON_ACC, u) if hot else INK
            text(c, k, x + 72, yy, F6 if hot else F5, vsize, col_, 'l', ra)
            text(c, v, x + cw - 72, yy, F7 if hot else F5, vsize, col_, 'r', ra)
        for i, (k, v, ti) in enumerate(rows):
            ra = eo(pr(t, ti, 0.45))
            row(k, v, ry + i * 96 + 8 * (1 - ra), hot_i == i, ra)
        if total:
            ra = eo(pr(t, total[2], 0.45))
            c.drawLine(x + 72, ty - 76, x + cw - 72, ty - 76, P('#1B1713', 0.25 * ra, stroke=2))
            row(total[0], total[1], ty, hot_i == 'total', ra)
        c.restore()
        if foot:
            note(c, t, foot[1], foot[0], y + ch + 62)
    fn.__name__ = 'ledger:' + title[:24]
    return fn


def photo_cap(name, t0, t1, z0, z1, f0, f1, place, caps, shade=0.7):
    """a photograph with accent-key captions; the place line steps aside while a caption is up"""
    def fn(c, t):
        photo_scene(c, t, t0, t1, name, z0, z1, f0, f1, None, None, shade)
        busy = 0.0
        for (a, b, pre, key, post) in caps:
            busy = max(busy, eo(pr(t, a - 0.3, 0.3)) * (1 - eo(pr(t, b - 0.1, 0.3))))
            cap(c, t, a, b, pre, key, post)
        if place:
            pa = eo(pr(t, t0 + 0.35, 0.6)) * (1 - busy)
            text(c, place, 84, H - 74, F5, 30, CREAM, 'l', 0.95 * pa)
    fn.__name__ = 'PHC:' + name
    return fn


def product(name, t0, t1, aspect, label=None, zoom=(0.86, 0.92)):
    """a studio photograph on white"""
    def fn(c, t):
        u = clamp((t - t0) / (t1 - t0 + 0.6))
        c.drawRect(skia.Rect.MakeWH(W, H), P('#FFFFFF'))
        hh = H * lerp(zoom[0], zoom[1], u)
        ww = hh * aspect
        photo(c, name, W / 2 - ww / 2, H / 2 - hh / 2 - 6, ww, hh, 1.0, 0.5, 0.5, grade(1.03, 0.95, (1.0, 1.0, 0.98), -0.03))
        c.drawRect(skia.Rect.MakeWH(W, H), P('#1a130a', 0.10))
        vignette(c, 0.5, inner=0.42)
        if label:
            a = eo(pr(t, t0 + 0.35, 0.6))
            text(c, label, 84, H - 74, F5, 30, INK, 'l', 0.8 * a)
    fn.__name__ = 'product:' + name
    return fn


def title_scene(name, lines, t0, t1, z0=1.03, z1=1.08, f0=(0.5, 0.6), f1=None, shade=0.6, size=100):
    """the film title over a photograph, word by word, with the accent rule"""
    def fn(c, t):
        photo_scene(c, t, t0, t1, name, z0, z1, f0, f1, None, grade(1.04, 0.95, (1.0, 1.0, 1.0), 0.0), shade)
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 0.30))
        c.drawRect(skia.Rect.MakeXYWH(0, 520, W, H - 520), lin(0, 520, 0, H, [(0, '#000000', 0.0), (0.45, '#000000', 0.72), (1, '#000000', 0.86)]))
        i = 0
        for ln, ws in enumerate(lines):
            full = ' '.join(ws)
            x = W / 2 - tw(full, F7, size) / 2
            for w in ws:
                a = eo(pr(t, t0 + 0.25 + 0.11 * i, 0.5))
                y = 782 + ln * 124 + 12 * (1 - a)
                text(c, w, x, y, F7, size, CREAM, 'l', a)
                x += tw(w + ' ', F7, size)
                i += 1
        u = eio(pr(t, t0 + 1.4, 0.8))
        if u > 0:
            c.drawLine(W / 2 - 80 * u, 972, W / 2 + 80 * u, 972, P(ACC, 1.0, stroke=7, cap='butt'))
    fn.__name__ = 'title'
    return fn


def final_scene(name, title, t0, t_title, z0=1.0, z1=1.1, f0=(0.5, 0.6), f1=None, shade=0.7):
    def fn(c, t):
        photo_scene(c, t, t0, DUR, name, z0, z1, f0, f1, None, None, shade)
        a = eo(pr(t, t_title, 0.9))
        if a > 0:
            text(c, title, W / 2, 968 + 10 * (1 - a), F6, 54, CREAM, 'c', a)
            u = eio(pr(t, t_title + 0.7, 0.8))
            if u > 0:
                c.drawLine(W / 2 - 70 * u, 1006, W / 2 + 70 * u, 1006, P(ACC, 1.0, stroke=6, cap='butt'))
    fn.__name__ = 'final'
    return fn


# ---------- drawings shared by films about restaurants ----------
def bld(c, cx, base, s, a, wall=None, roof=None, fill=0.0, sign=True):
    """a small restaurant in line: no logo, no letters"""
    if a <= 0:
        return
    wall = wall or CREAM
    roof = roof or ACC
    c.save()
    c.translate(cx, base)
    c.scale(s, s)
    lw = max(4, 3.2 / s)
    cr = P(wall, 0.9 * a, stroke=lw)
    go = P(roof, a, stroke=lw * 1.1)
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P('#17130F', a))
    if fill > 0:
        c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), P(ACC, 0.30 * fill * a))
    c.drawRect(skia.Rect.MakeLTRB(-130, -62, 130, 0), cr)
    r1 = mkpath([(-144, -62), (-118, -100), (118, -100), (144, -62)], True)
    c.drawPath(r1, P('#241A14', a)); c.drawPath(r1, go)
    r2 = mkpath([(-84, -100), (-70, -122), (70, -122), (84, -100)], True)
    c.drawPath(r2, P('#241A14', a)); c.drawPath(r2, go)
    for k in range(4):
        x = -112 + k * 44
        c.drawRect(skia.Rect.MakeLTRB(x, -46, x + 32, -14), P(wall, 0.55 * a, stroke=lw * 0.75))
    c.drawRect(skia.Rect.MakeLTRB(74, -48, 106, 0), P(wall, 0.8 * a, stroke=lw * 0.75))
    if sign:
        c.drawLine(-168, 0, -168, -150, cr)
        c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, P('#241A14', a))
        c.drawRoundRect(skia.Rect.MakeLTRB(-190, -196, -146, -150), 8, 8, go)
    c.restore()


def GP(x, y, ox=960, oy=742, s=1.0):
    """plan (x, y in -1..1) to screen, for the plot of land"""
    return (ox + s * (560 * x - 230 * y), oy - s * 118 * y)


def lot(c, a, gold=0.0, bgold=0.0, bdim=1.0, draw=1.0, ox=960, oy=742, s=1.0, kit=0.0):
    """the plot of land with the restaurant on it. gold: land in the accent; bgold: building in the accent;
    kit: a small block beside the building (the kitchen equipment) in the accent"""
    pts = [GP(-1, -1, ox, oy, s), GP(1, -1, ox, oy, s), GP(1, 1, ox, oy, s), GP(-1, 1, ox, oy, s)]
    path = mkpath(pts, True)
    if gold > 0:
        c.drawPath(path, P(ACC, 0.16 * gold * a))
    col_ = mix(CREAM, ACC, gold)
    c.drawPath(trim(path, 0, draw), P(col_, (0.75 + 0.25 * gold) * a, stroke=5 * max(s, 0.6)))
    for i in range(7):
        x = -0.82 + i * 0.27
        p0, p1 = GP(x, -1, ox, oy, s), GP(x, -0.55, ox, oy, s)
        c.drawLine(p0[0], p0[1], p1[0], p1[1], P(col_, 0.35 * a * draw, stroke=3 * max(s, 0.6)))
    cx, cy = GP(0.05, 0.25, ox, oy, s)
    bld(c, cx, cy, 2.5 * s, a * bdim, wall=mix(CREAM, ACC, bgold), roof=mix(CREAM, ACC, bgold), fill=bgold)
    if kit > 0:
        kx, ky = GP(0.72, 0.2, ox, oy, s)
        w = 46 * s
        c.drawRoundRect(skia.Rect.MakeXYWH(kx - w, ky - 2.1 * w, 2 * w, 2.1 * w), 6, 6, P(ACC, 0.30 * kit * a))
        c.drawRoundRect(skia.Rect.MakeXYWH(kx - w, ky - 2.1 * w, 2 * w, 2.1 * w), 6, 6, P(ACC, kit * a, stroke=4 * max(s, 0.6)))
        for j in range(2):
            c.drawLine(kx - w * 0.6, ky - (0.7 + j * 0.7) * w, kx + w * 0.6, ky - (0.7 + j * 0.7) * w, P(ACC, 0.8 * kit * a, stroke=3))


# ---------- scene list ----------
def add(t, fn, xf=0.3):
    SC.append((t, fn, xf))


def draw(c, t):
    idx = 0
    for i, (s, fn, xf) in enumerate(SC):
        if t >= s:
            idx = i
    s, fn, xf = SC[idx]
    if xf > 0 and t < s + xf and idx > 0:
        SC[idx - 1][1](c, t)
        c.saveLayerAlpha(None, int(255 * eio((t - s) / xf)))
        fn(c, t)
        c.restore()
    else:
        fn(c, t)
    if t < 0.7:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', 1 - eo(pr(t, 0, 0.7))))
    if t > DUR - 1.7:
        c.drawRect(skia.Rect.MakeWH(W, H), P('#000000', eio(pr(t, DUR - 1.7, 1.5))))
    finish(c, t)


def cli(tag):
    SC.sort(key=lambda s: s[0])
    cmd = sys.argv[1]
    fr = f'{ROOT}/{tag}/' + os.environ.get('FRAMES', 'frames')
    os.makedirs(fr, exist_ok=True)
    if cmd == 'stills':
        ts = [float(x) for x in sys.argv[2].split(',')]
        stills(draw, ts, f'{fr}/s', 0.5, f'{fr}/sheet_{sys.argv[3]}.jpg', cols=int(sys.argv[4]) if len(sys.argv) > 4 else 4)
    elif cmd == 'mid':
        # one still per scene (two for long ones), in sheets of 20
        a, b = (float(sys.argv[2]), float(sys.argv[3])) if len(sys.argv) > 3 else (0.0, DUR)
        ts = []
        for i, (s, fn, xf) in enumerate(SC):
            e = SC[i + 1][0] if i + 1 < len(SC) else DUR
            if e < a or s > b:
                continue
            ts.append(round(s + (e - s) * 0.62, 2))
            if e - s > 7:
                ts.append(round(e - 0.5, 2))
        for n in range(0, len(ts), 20):
            stills(draw, ts[n:n + 20], f'{fr}/m', 0.5, f'{fr}/mid_{int(a):04d}_{n // 20:02d}.jpg', cols=4)
            print(f'{fr}/mid_{int(a):04d}_{n // 20:02d}.jpg', ts[n:n + 20], flush=True)
    elif cmd == 'render':
        a, b = float(sys.argv[2]), float(sys.argv[3])
        sys.exit(render(draw, sys.argv[4], a, b, 1.0))
    elif cmd == 'list':
        for i, (s, fn, xf) in enumerate(SC):
            e = SC[i + 1][0] if i + 1 < len(SC) else DUR
            print('%7.2f %5.2f %s' % (s, e - s, getattr(fn, '__name__', '?')))
