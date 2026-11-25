import skia, math, subprocess, sys, random, json, os, heapq, re
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__))
W, H, FPS = 1920, 1080, 30
# Google Maps theme: one accent (Google blue) on a light sheet. Traffic colours are data, used only where traffic is the subject.
BG = 0xFFF8F9FA; GRID = 0xFFE8EAED; INK = 0xFF202124; PAPER = 0xFFFFFFFF
ACC = 0xFF1A73E8; ACC_SOFT = 0xFFD2E3FC; MUTE = 0xFFDADCE0; MUTE2 = 0xFF9AA0A6; SHADOW = 0x24000000
GREEN = 0xFF34A853; AMBER = 0xFFFBBC04; RED = 0xFFEA4335; LAND = 0xFFE8EAED; DOTBLUE = 0xFF4285F4

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def pr(t, s, d): return clamp((t - s) / d) if d > 0 else (1.0 if t >= s else 0.0)
def lerp(a, b, k): return a + (b - a) * k
def out_cubic(k): return 1 - (1 - k) ** 3
def in_cubic(k): return k ** 3
def io_cubic(k): return 4 * k ** 3 if k < .5 else 1 - (-2 * k + 2) ** 3 / 2
def out_back(k, s=1.70158): k -= 1; return 1 + (s + 1) * k ** 3 + s * k ** 2
def out_quint(k): return 1 - (1 - k) ** 5
def spring(k, freq=2.4, damp=6.0):
    if k <= 0: return 0.0
    if k >= 1: return 1.0
    return 1 - math.exp(-damp * k) * math.cos(freq * math.pi * k)
def pop(t, s, d=.45):
    k = pr(t, s, d); return out_back(k) if k > 0 else 0.0
def P(color, aa=True, alpha=None):
    p = skia.Paint(AntiAlias=aa, Color=color)
    if alpha is not None: p.setAlphaf(clamp(alpha))
    return p
def stroke(color, w, alpha=None, cap=skia.Paint.kRound_Cap):
    p = P(color, alpha=alpha); p.setStyle(skia.Paint.kStroke_Style); p.setStrokeWidth(w); p.setStrokeCap(cap); p.setStrokeJoin(skia.Paint.kRound_Join); return p

_tf = {}
FONTS = {'d': 'google-sans-flex-latin-%d-normal.ttf', 'm': 'roboto-mono-latin-%d-normal.ttf'}
def face(fam='d', wt=700):
    if (fam, wt) not in _tf: _tf[(fam, wt)] = skia.Typeface.MakeFromFile(os.path.join(HERE, 'fonts', FONTS[fam] % wt))
    return _tf[(fam, wt)]
def font(size, fam='d', wt=700):
    f = skia.Font(face(fam, wt), size); f.setSubpixel(True); return f
def tw(s, size, fam='d', wt=700): return font(size, fam, wt).measureText(s)
def text(c, s, x, y, size, color=INK, fam='d', wt=700, align='c', alpha=None):
    f = font(size, fam, wt); w = f.measureText(s)
    ox = x - w / 2 if align == 'c' else (x - w if align == 'r' else x)
    c.drawString(s, ox, y + size * 0.35, f, P(color, alpha=alpha)); return w
def rrect(c, x, y, w, h, r, color, alpha=None): c.drawRoundRect(skia.Rect.MakeXYWH(x, y, w, h), r, r, P(color, alpha=alpha))
def card(c, x, y, w, h, r, color, sh=14): rrect(c, x + sh, y + sh, w, h, r, SHADOW); rrect(c, x, y, w, h, r, color)
def circ(c, x, y, r, color, alpha=None): c.drawCircle(x, y, r, P(color, alpha=alpha))
def ring(c, x, y, r, color, w, alpha=None): c.drawCircle(x, y, r, stroke(color, w, alpha))
def pill(c, s, cx, cy, size=40, bg=INK, fg=PAPER, k=1.0, sh=True, wt=700, rot=0.0):
    if k <= 0.01: return 0
    c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(k, k)
    w = tw(s, size, 'd', wt) + size * 1.3; h = size * 1.9
    if sh: rrect(c, -w / 2 + 8, -h / 2 + 8, w, h, h / 2, SHADOW)
    rrect(c, -w / 2, -h / 2, w, h, h / 2, bg); text(c, s, 0, 0, size, fg, 'd', wt); c.restore(); return w
def grid(c, ox=0, oy=0, step=64, color=GRID, x0=0, y0=0, x1=W, y1=H):
    p = P(color, aa=False); p.setStrokeWidth(2)
    x = x0 - ((x0 - ox) % step)
    while x < x1: c.drawLine(x, y0, x, y1, p); x += step
    y = y0 - ((y0 - oy) % step)
    while y < y1: c.drawLine(x0, y, x1, y, p); y += step
def backdrop(c, t, blobs=((300, 220, 230, 0), (1650, 880, 260, 1))):
    """grid on a slow drifting layer with two soft shapes, so no frame is ever static"""
    dx, dy = math.sin(t * .13) * 26, math.cos(t * .11) * 18
    grid(c, dx, dy)
    for x, y, r, k in blobs: circ(c, x - dx * 1.6, y - dy * 1.6, r, ACC_SOFT if k else MUTE, .5)
SAMP = skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear)
def img(c, im, x, y, w=None, h=None, alpha=None):
    w = w or im.width(); h = h or im.height() * w / im.width()
    c.drawImageRect(im, skia.Rect.MakeXYWH(x, y, w, h), SAMP, P(0xFFFFFFFF, alpha=alpha))
def line(c, pts, width, color, k=1.0, alpha=None):
    if k <= 0 or len(pts) < 2: return pts[0]
    seg = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]
    tot = sum(seg) * clamp(k); path = skia.Path(); path.moveTo(*pts[0]); head = pts[0]
    for i, L in enumerate(seg):
        if tot <= 0: break
        f = min(1, tot / L) if L else 1
        head = (lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); path.lineTo(*head); tot -= L
    c.drawPath(path, stroke(color, width, alpha)); return head
def along(pts, k):
    seg = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]; tot = sum(seg) * clamp(k)
    for i, L in enumerate(seg):
        if tot <= L or i == len(seg) - 1:
            f = tot / L if L else 0; return (lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f))
        tot -= L
def plen(p): return sum(math.dist(p[i], p[i + 1]) for i in range(len(p) - 1))
def marker(c, pts, k, width=10, color=ACC, seed=1, head=False):
    """hand-drawn looking curve"""
    if k <= 0: return
    path = skia.Path(); path.moveTo(*pts[0])
    for i in range(1, len(pts) - 1): path.quadTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
    path.lineTo(*pts[-1]); pm = skia.PathMeasure(path, False); L = pm.getLength(); seg = skia.Path(); pm.getSegment(0, L * clamp(k), seg, True)
    p = stroke(color, width); p.setPathEffect(skia.DiscretePathEffect.Make(18, 1.5, seed)); c.drawPath(seg, p)
    if head and k > .97:
        pos, tan = pm.getPosTan(L); a = math.atan2(tan.y(), tan.x()); hp = skia.Path()
        for d in (2.6, -2.6): hp.moveTo(pos.x(), pos.y()); hp.lineTo(pos.x() + 40 * math.cos(a + d), pos.y() + 40 * math.sin(a + d))
        c.drawPath(hp, stroke(color, width))
def mring(c, cx, cy, rx, ry, k, color=ACC, seed=9, width=9):
    pts = [(cx + rx * (1 + .05 * math.sin(i * 1.3)) * math.cos(-2 + i / 24 * 6.5), cy + ry * (1 + .05 * math.sin(i * 1.3)) * math.sin(-2 + i / 24 * 6.5)) for i in range(26)]
    marker(c, pts, k, width, color, seed)

# ---------------- narration cues ---------------------------------------------------------
WORDS = json.load(open(os.path.join(HERE, 'audio/words.json')))
CARD = 3.2          # chapter-card time before the narration starts
def _n(s): return re.sub(r'[^a-z0-9]', '', s.lower())
class Cues:
    def __init__(s, key, lead=CARD):
        s.w = WORDS[key]; s.lead = lead; s.toks = [_n(a) for a, _, _ in s.w]; s.end = s.w[-1][2] + lead
    def at(s, phrase, nth=0, off=0.0):
        q = [_n(x) for x in phrase.split()]; q = [x for x in q if x]; hits = []
        for i in range(len(s.toks) - len(q) + 1):
            if all(s.toks[i + j] == q[j] or (len(q[j]) >= 3 and s.toks[i + j].startswith(q[j])) for j in range(len(q))): hits.append(i)
        if len(hits) <= nth: raise KeyError(f'cue not found: {phrase!r} #{nth}')
        return s.w[hits[nth]][1] + s.lead + off

# ---------------- images -----------------------------------------------------------------
_im = {}
def photo(name, maxw=1700):
    if name not in _im:
        for d in ('ph/hi', 'ph'):
            f = os.path.join(HERE, d, name + '.jpg')
            try:
                im = Image.open(f).convert('RGB'); break
            except Exception: im = None
        if im is None: raise FileNotFoundError(name)
        if im.width > maxw: im = im.resize((maxw, int(im.height * maxw / im.width)), Image.LANCZOS)
        _im[name] = skia.Image.fromarray(np.ascontiguousarray(np.dstack([np.array(im), np.full((im.height, im.width), 255, np.uint8)])), skia.kRGBA_8888_ColorType)
    return _im[name]
def png(path):
    if path not in _im: _im[path] = skia.Image.open(os.path.join(HERE, path))
    return _im[path]
def cover(c, im, x, y, w, h, fx=.5, fy=.5, zoom=1.0):
    sc = max(w / im.width(), h / im.height()) * zoom; iw, ih = im.width() * sc, im.height() * sc
    c.save(); c.clipRect(skia.Rect.MakeXYWH(x, y, w, h)); img(c, im, x - (iw - w) * fx, y - (ih - h) * fy, iw, ih); c.restore()
def photo_card(c, name, cx, cy, w, h, k=1.0, rot=0.0, t=0.0, fx=.5, fy=.5, tape=True, back=None, enter='up', border=16):
    """real photo on a paper card: flat shadow, slow push-in inside the frame, optional tape and accent block"""
    if k <= 0: return
    e = spring(k); dx = dy = 0
    if enter == 'up': dy = (1 - e) * 900
    elif enter == 'down': dy = -(1 - e) * 900
    elif enter == 'left': dx = -(1 - e) * 1500
    elif enter == 'right': dx = (1 - e) * 1500
    c.save(); c.translate(cx + dx, cy + dy); c.rotate(rot + (1 - e) * (10 if rot >= 0 else -10) + math.sin(t * .6 + cx) * .35)
    if back is not None: rrect(c, -w / 2 - 44, -h / 2 + 50, w, h, 30, back)
    rrect(c, -w / 2 - border + 18, -h / 2 - border + 18, w + 2 * border, h + 2 * border, 10, SHADOW)
    rrect(c, -w / 2 - border, -h / 2 - border, w + 2 * border, h + 2 * border, 10, PAPER)
    cover(c, photo(name), -w / 2, -h / 2, w, h, fx, fy, 1.0 + .06 * clamp(t / 8))
    if tape: c.save(); c.translate(0, -h / 2 - border); c.rotate(-3); rrect(c, -78, -20, 156, 40, 4, ACC_SOFT, .94); c.restore()
    c.restore()
class Cut:
    def __init__(s, n): s.im = png(f'ph/{n}_cut.png'); s.edge = png(f'ph/{n}_edge.png'); s.sh = png(f'ph/{n}_sh.png')
    def draw(s, c, cx, cy, h, rot=0.0, lift=1.0):
        k = h / s.im.height(); w = s.im.width() * k; pad = 40 * k; off = 16 + 12 * lift
        c.save(); c.translate(cx, cy); c.rotate(rot)
        img(c, s.sh, -w / 2 - pad + off, -h / 2 - pad + off, s.edge.width() * k); img(c, s.edge, -w / 2 - pad, -h / 2 - pad, s.edge.width() * k); img(c, s.im, -w / 2, -h / 2, w); c.restore()

# ---------------- real source pages ------------------------------------------------------
META = json.load(open(os.path.join(HERE, 'shots/meta.json')))
def source_card(c, key, cx, cy, w, k=1.0, hk=1.0, rot=0.0, maxh=None, t=0.0, label=None):
    """the real page, cropped around the sentence; an accent highlight sweeps across the exact words"""
    if k <= 0: return
    m = META[key]; im = png(f'shots/{key}.png'); sw, sh = m['size']; sc = w / sw; h = sh * sc
    ys = [r[1] for r in m['rects']] + [r[1] + r[3] for r in m['rects']]; mid = (min(ys) + max(ys)) / 2 * sc
    vh = min(h, maxh) if maxh else h; oy = clamp(mid - vh / 2, 0, h - vh)
    e = spring(k); c.save(); c.translate(cx, cy + (1 - e) * 800); c.rotate(rot + (1 - e) * 6)
    rrect(c, -w / 2 + 16, -vh / 2 + 16, w, vh + 46, 22, SHADOW); rrect(c, -w / 2, -vh / 2, w, vh + 46, 22, PAPER)
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-w / 2 + 8, -vh / 2 + 8, w - 16, vh - 8), 14, 14), True)
    img(c, im, -w / 2, -vh / 2 - oy, w, h)
    n = len(m['rects']); hp = P(0xFFFFE08A); hp.setBlendMode(skia.BlendMode.kMultiply)
    for i, r in enumerate(m['rects']):
        kk = clamp(hk * n - i)
        if kk > 0: c.drawRoundRect(skia.Rect.MakeXYWH(-w / 2 + r[0] * sc - 4, -vh / 2 - oy + r[1] * sc - 2, (r[2] * sc + 8) * out_cubic(kk), r[3] * sc + 4), 6, 6, hp)
    c.restore()
    host = label or re.sub(r'^https?://(www\.)?', '', m['url']).split('/')[0]
    circ(c, -w / 2 + 30, vh / 2 + 22, 7, ACC); text(c, host, -w / 2 + 48, vh / 2 + 22, 22, 0xFF5F6368, 'd', 500, 'l'); c.restore()
def top_card(c, key, cx, cy, w, h, k=1.0, rot=0.0, fy=0.0, t=0.0):
    """top of the real page (title, date, author)"""
    if k <= 0: return
    im = png(f'shots/{key}_top.png'); e = spring(k)
    c.save(); c.translate(cx, cy + (1 - e) * 900); c.rotate(rot + (1 - e) * 6)
    rrect(c, -w / 2 + 16, -h / 2 + 16, w, h, 22, SHADOW); rrect(c, -w / 2, -h / 2, w, h, 22, PAPER)
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16), 14, 14), True)
    iw = w; ih = im.height() * iw / im.width(); img(c, im, -w / 2, -h / 2 - (ih - h) * fy - min(40, t * 5), iw, ih); c.restore(); c.restore()

def number(c, num, unit, x, y, size, k=1.0, align='c', color=INK):
    """compact figure, unit in the accent colour, same font"""
    if k <= 0: return
    w1 = tw(num, size, 'd', 800); w2 = tw(unit, size, 'd', 800) if unit else 0; tot = w1 + w2
    ox = x - tot / 2 if align == 'c' else x
    c.save(); c.translate(ox + tot / 2, y); c.scale(out_back(clamp(k)), out_back(clamp(k))); c.translate(-tot / 2, 0)
    text(c, num, 0, 0, size, color, 'd', 800, 'l')
    if unit: text(c, unit, w1, 0, size, ACC, 'd', 800, 'l')
    c.restore()
def count(a, b, k): return a + (b - a) * out_cubic(clamp(k))
def caption(c, s, k=1.0, x=None, y=H - 64):
    """tiny grey source / attribution line"""
    if k <= 0: return
    w = tw(s, 21, 'd', 500); x = W - 70 - w if x is None else x
    rrect(c, x - 18, y - 22, w + 36, 44, 22, PAPER, .92 * k); text(c, s, x, y, 21, 0xFF5F6368, 'd', 500, 'l', alpha=k)
def pin(c, x, y, k, col=RED, s=1.0, hole=PAPER):
    if k <= 0: return
    e = out_back(clamp(k)) * s; dy = -(1 - out_cubic(clamp(k))) * 300
    c.save(); c.translate(x, y + dy); c.scale(e, e); c.drawOval(skia.Rect.MakeXYWH(-24, -7, 48, 16), P(SHADOW))
    path = skia.Path(); path.moveTo(0, 0); path.cubicTo(-52, -50, -46, -112, 0, -112); path.cubicTo(46, -112, 52, -50, 0, 0); c.drawPath(path, P(col)); circ(c, 0, -68, 17, hole); c.restore()
def bluedot(c, x, y, k=1.0, t=0.0, halo=0.0, s=1.0):
    if k <= 0: return
    e = out_back(clamp(k)) * s
    if halo > 0: circ(c, x, y, halo, DOTBLUE, .18); ring(c, x, y, halo, DOTBLUE, 3, .5)
    pu = (t * .7) % 1; ring(c, x, y, (26 + 46 * pu) * e, DOTBLUE, 5 * (1 - pu) + 1, (1 - pu) * .6)
    circ(c, x + 4, y + 5, 24 * e, SHADOW); circ(c, x, y, 24 * e, PAPER); circ(c, x, y, 17 * e, DOTBLUE)
def search_bar(c, x, y, w, s, k=1.0, typed=1.0, t=0.0, h=92):
    """Google-Maps-style rounded search field with typed text and a caret"""
    if k <= 0: return
    e = out_back(clamp(k)); c.save(); c.translate(x, y); c.scale(e, e)
    rrect(c, -w / 2 + 10, -h / 2 + 12, w, h, h / 2, SHADOW); rrect(c, -w / 2, -h / 2, w, h, h / 2, PAPER)
    ring(c, -w / 2 + 56, -3, 15, MUTE2, 6); c.drawLine(-w / 2 + 67, 9, -w / 2 + 79, 21, stroke(MUTE2, 6))
    n = int(len(s) * clamp(typed)); shown = s[:n]; tx = -w / 2 + 104
    wd = text(c, shown, tx, 0, h * .42, INK, 'd', 500, 'l')
    if typed < 1 or int(t * 2.2) % 2 == 0: rrect(c, tx + wd + 5, -h * .24, 4, h * .48, 2, ACC)
    c.restore()
def chapter_card(c, t, n, question, total=6):
    """every chapter opens as a search typed into the Maps search bar, with its own question"""
    backdrop(c, t)
    k = pr(t, .05, .4); pin(c, W / 2, 330, pr(t, .15, .5), ACC, 1.5)
    text(c, str(n), W / 2, 330 - 104, 46, ACC, 'd', 800, alpha=pr(t, .5, .2))
    search_bar(c, W / 2, 560, min(1500, tw(question, 62, 'd', 500) + 260), question, k, pr(t, .45, 1.5), t, 148)
    for i in range(total):
        kk = pop(t, .9 + i * .06, .3)
        if kk > 0: rrect(c, W / 2 - (total * 54 - 18) / 2 + i * 54 - 0, 720 - 9 * kk, 36, 18 * kk, 9, ACC if i < n else MUTE)
def circle_wipe(c, k, x=W / 2, y=H / 2, col=ACC):
    if k > 0: circ(c, x, y, 2300 * in_cubic(clamp(k)), col)
def circle_open(c, k, x=W / 2, y=H / 2, col=ACC):
    if k < 1:
        p = skia.Path(); p.addRect(skia.Rect.MakeXYWH(-10, -10, W + 20, H + 20)); p.addCircle(x, y, 2300 * out_cubic(clamp(k)) + .1); p.setFillType(skia.PathFillType.kEvenOdd); c.drawPath(p, P(col))

# ---------------- real street map (OpenStreetMap, downtown San Francisco) -----------------
class StreetMap:
    def __init__(s):
        D = json.load(open(os.path.join(HERE, 'streets.json'))); s.L0, s.L1, s.B0, s.B1 = D['bbox']; s.MW, s.MH = 3000, 1660; s.ways = D['ways']
        s.G = {}; s.POS = {}; s.E = {}; WID = {'motorway': 26, 'trunk': 26, 'primary': 24, 'secondary': 20, 'tertiary': 16}
        s.SPD = {'motorway': 26, 'trunk': 20, 'primary': 14, 'secondary': 12, 'tertiary': 10}
        for w in s.ways:
            pts = [s.proj(p) for p in w['pts']]; w['xy'] = pts; hw = w['hw'].replace('_link', ''); w['wd'] = WID.get(hw, 11); w['spd'] = s.SPD.get(hw, 7)
            for i, nid in enumerate(w['ids']): s.POS[nid] = pts[i]
            for i in range(len(pts) - 1):
                a, b = w['ids'][i], w['ids'][i + 1]; d = math.dist(pts[i], pts[i + 1])
                s.G.setdefault(a, []).append((b, d, w['spd'])); s.G.setdefault(b, []).append((a, d, w['spd']))
        s.NODES = list(s.G); s.JUNC = [n for n in s.NODES if len(s.G[n]) >= 3]
        s.MX = (s.L1 - s.L0) * 111320 * math.cos(math.radians((s.B0 + s.B1) / 2)) / s.MW
        s.img = s.render(LAND, PAPER); s._thin = None
    def proj(s, p): return ((p[0] - s.L0) / (s.L1 - s.L0) * s.MW, (s.B1 - p[1]) / (s.B1 - s.B0) * s.MH)
    def render(s, land, road, scale=1.5, wmul=1.0, only_big=False):
        ms = skia.Surface(int(s.MW * scale), int(s.MH * scale)); mc = ms.getCanvas(); mc.scale(scale, scale); mc.clear(land)
        for big in (False, True):
            for w in s.ways:
                if (w['wd'] > 11) != big or (only_big and not big): continue
                line(mc, w['xy'], w['wd'] * wmul, road)
        return ms.makeImageSnapshot()
    def nearest(s, x, y, junc=False): return min(s.JUNC if junc else s.NODES, key=lambda n: (s.POS[n][0] - x) ** 2 + (s.POS[n][1] - y) ** 2)
    def search(s, a, b=None, timecost=False, astar=False):
        """Dijkstra (or A*) on the real graph. Returns dist, prev, visit order."""
        dist = {a: 0}; prev = {}; order = []; done = set(); bp = s.POS[b] if b else None
        hfun = (lambda n: math.dist(s.POS[n], bp) / (26 if timecost else 1)) if (astar and b) else (lambda n: 0)
        pq = [(hfun(a), a)]
        while pq:
            f, u = heapq.heappop(pq)
            if u in done: continue
            done.add(u); order.append(u)
            if u == b: break
            for v, d, sp in s.G[u]:
                nd = dist[u] + (d / sp if timecost else d)
                if nd < dist.get(v, 1e18): dist[v] = nd; prev[v] = u; heapq.heappush(pq, (nd + hfun(v), v))
        return dist, prev, order
    def path(s, prev, a, b):
        if b not in prev and a != b: return None
        p = [b]
        while p[-1] != a: p.append(prev[p[-1]])
        return [s.POS[n] for n in p[::-1]]
    def route(s, a, b, timecost=False):
        d, prev, _ = s.search(a, b, timecost); return s.path(prev, a, b)
    def view(s, c, cx, cy, z, x=0, y=0, w=W, h=H, image=None, r=0, alpha=None):
        """draw the map into a window; (cx, cy) is the world point at its centre"""
        c.save()
        if r: c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), r, r), True)
        else: c.clipRect(skia.Rect.MakeXYWH(x, y, w, h))
        c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), P(BG)); c.translate(x + w / 2, y + h / 2); c.scale(z, z); c.translate(-cx, -cy)
        img(c, image or s.img, 0, 0, s.MW, s.MH, alpha)
    def end(s, c): c.restore()

def render(frame, dur, out, stills=None):
    surf = skia.Surface(W, H); c = surf.getCanvas()
    def draw(t): c.save(); c.clear(BG); frame(c, t); c.restore()
    if stills:
        for t in stills: draw(t); surf.makeImageSnapshot().save(f'{out}_{t:06.2f}.png', skia.kPNG)
        return
    a, b = 0, int(dur * FPS)
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for i in range(a, b): draw(i / FPS); ff.stdin.write(surf.makeImageSnapshot().tobytes())
    ff.stdin.close(); ff.wait()
def main(frame, dur, name):
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    if len(sys.argv) > 1 and sys.argv[1] == '--stills': render(frame, dur, os.path.join(HERE, 'out', name), [float(x) for x in sys.argv[2].split(',')])
    else: render(frame, dur, os.path.join(HERE, 'out', name + '.mp4'))
def sheet(name, n=3):
    import glob
    fs = sorted(glob.glob(os.path.join(HERE, 'out', name + '_*.png'))); sh = Image.new('RGB', (1920, 360 * ((len(fs) + n - 1) // n)))
    for i, f in enumerate(fs): sh.paste(Image.open(f).convert('RGB').resize((640, 360)), ((i % n) * 640, (i // n) * 360)); os.remove(f)
    sh.save(os.path.join(HERE, 'chk.jpg'), quality=86)
