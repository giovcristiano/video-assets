"""Unexplained Atlas renderer: real photos with slow push-ins, dissolves, cold grade, vignette, grain,
gold number labels, spaced-caps captions, framed prints on black.
  python render.py sheet out.jpg          contact sheet (3 frames per shot)
  python render.py frame <t> out.jpg
  python render.py render                  parallel chunks -> seg/*.mp4 -> video.mp4
"""
import json, math, os, sys, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 2560, 1440, 30
K = W / 1920.0                     # layout drawn in 1080p units, scaled
XF = 0.9                            # dissolve length (s)
TL = json.load(open("timeline.json"))
DUR = TL["dur"]
FONT = "fonts/Montserrat-Medium.ttf"
GOLD = (201, 162, 92)

# ------------------------------------------------------------------ shot plan
# p: photo or list of photos (phrase split evenly); mode: full|print; z: (zoom0, zoom1);
# fx, fy: focus (0..1) the push moves toward; pan: (dx, dy) drift in frame fractions
from script import SH
OVR = {
 'h01': dict(cap='THE AEGEAN SEA'), 'h03': dict(cap='NATIONAL ARCHAEOLOGICAL MUSEUM, ATHENS'), 'h09': dict(title='THE ANTIKYTHERA MECHANISM'),
 'a01': dict(label=('01', 'THE WRECK')), 'b01': dict(label=('02', 'A GEAR IN THE ROCK')), 'c01': dict(label=('03', 'A COMPUTER FROM ANCIENT GREECE')),
 'd01': dict(label=('04', 'SEEING INSIDE')), 'e01': dict(label=('05', 'A COSMOS IN A BOX')), 'f01': dict(label=('06', 'WHO MADE IT?')),
 'g01': dict(label=('07', 'THE MISSING PLANETS')), 'k01': dict(label=('08', 'A THOUSAND YEARS OF SILENCE')),
 'a02': dict(cap='ANTIKYTHERA, BETWEEN CRETE AND THE GREEK MAINLAND'), 'a03': dict(date='1900'), 'a05': dict(cap='A DIVING HELMET OF THE KIND USED BY SPONGE DIVERS'),
 'a08': dict(cap='THE ANTIKYTHERA YOUTH, ABOUT 340 BC'), 'a09': dict(cap='FINDS FROM THE ANTIKYTHERA WRECK'), 'a11': dict(cap='THE PHILOSOPHER, FROM THE WRECK'),
 'a12': dict(cap='THE ANTIKYTHERA YOUTH'), 'a13': dict(date='1901'), 'a14': dict(date='AROUND 70–60 BC'), 'a15': dict(cap='NATIONAL ARCHAEOLOGICAL MUSEUM, ATHENS'),
 'b04': dict(date='17 MAY 1902', cap='FRAGMENT A'), 'c02': dict(date='1951'), 'c03': dict(date='1959'), 'c04': dict(date='1971', mode='print', cap='SCANS AND RECONSTRUCTIONS FROM LATER STUDIES'),
 'c07': dict(date='1974'), 'c09': dict(cap='A MODERN RECONSTRUCTION'), 'd03': dict(date='2005'), 'd07': dict(cap='THE FRAGMENTS, NATIONAL ARCHAEOLOGICAL MUSEUM'),
 'd10': dict(date='2006'), 'e02': dict(cap='A MODERN RECONSTRUCTION'), 'e14': dict(cap='THE STADIUM AT OLYMPIA'), 'f01b': dict(),
 'f03': dict(cap='ASTRONOMICAL INSTRUMENTS, IN A LATER ENGRAVING', mode='print'), 'f04': dict(cap='RHODES, GREECE'), 'f05': dict(date='2008', cap='ARCHIMEDES, AS IMAGINED BY LUCA GIORDANO, 1652'),
 'f06': dict(cap='SYRACUSE, SICILY'), 'f07': dict(date='212 BC', cap='SYRACUSE, SICILY'), 'f09': dict(date='205 BC – 100 BC'), 'f11': dict(cap='RHODES, GREECE'),
 'g04': dict(date='2016'), 'g06': dict(date='2021'), 'g09': dict(date='2025'), 'k02': dict(cap='ASTRONOMICAL CLOCK, PRAGUE, 1410'),
 'k07': dict(date='2016 · 2022'),
}
POOL = {
 'mech': ['m_frag0', 'm_fragA', 'm_frag1', 'm_fragA2'], 'mech2': ['m_case1', 'm_fragA2', 'm_case2', 'm_case3'],
 'mech3': ['m_fragA', 'm_case2', 'm_frag1', 'm_frag0'], 'mech_gear': ['g_ct5', 'm_fragA', 'g_ct6', 'm_fragA2'],
 'recon': ['r_gold1', 'r_dark0', 'r_gold2', 'r_clear'], 'recon2': ['r_wood1', 'r_clear', 'r_wood2', 'r_gold2'], 'recon3': ['g_ct5', 'r_gold1', 'g_ct6', 'r_dark0'],
 'frags': ['m_frag0'], 'nam2': ['m_case1', 'nam2'], 'island': ['island', 'island3'], 'island2': ['island2', 'cliff'], 'kythera': ['island2'],
 'divers': ['oldmap'], 'divers2': ['cliff'], 'sea': ['sea', 'sea3'], 'sea2': ['sea2', 'sea3'], 'statues': ['statues', 'herc'], 'statues2': ['ephebe2', 'bronzehead'],
 'amph': ['herc'], 'moon': ['moon', 'moon3', 'moon2'], 'eclipse': ['eclipse', 'eclipse2', 'eclipse3'], 'leclipse': ['leclipse'], 'sky': ['sky', 'sky3', 'sky2', 'sky4'],
 'planets': ['planets'], 'rhodes2': ['rhodes2', 'rhodes3'], 'syracuse': ['syracuse', 'syracuse2'], 'clock': ['clock', 'clock2', 'clock3'], 'dondi': ['clock3'], 'sundial': ['clock2'], 'cicero': ['syracuse2', 'rhodes3'], 'tower': ['clock3'],
 'nam': ['nam', 'namroof'], 'xray': ['xray'],
}
_cnt = {}
def pool(k):
    if k not in POOL: return k
    i = _cnt.get(k, 0); _cnt[k] = i + 1
    return POOL[k][i % len(POOL[k])]
ALIAS = {}
PRINT = {'oldmap', 'xray', 'hipparchus', 'archimedes', 'g_ct5', 'g_ct6', 'ephebe'}
MOVES = [dict(z=(1.03, 1.15)), dict(z=(1.15, 1.03)), dict(z=(1.12, 1.12), pan=(.045, 0)), dict(z=(1.04, 1.16), fy=.42), dict(z=(1.12, 1.12), pan=(-.045, 0)), dict(z=(1.16, 1.04), fx=.45)]
PLAN = {}
_use = {}
DETAIL = [(.32, .38), (.68, .6), (.45, .72), (.62, .3), (.25, .62), (.75, .4)]
for i, (sid, keys, text) in enumerate(SH):
    k = keys[0]
    if k.startswith('GFX:'):
        g = k[4:].split('|'); d = dict(p='sky4', gfx=g[0], top=g[1], bot=g[2] if len(g) > 2 else '')
    else:
        k = pool(k)
        d = dict(p=k, fx=.5, fy=.5); d.update(MOVES[i % len(MOVES)])
        if k in PRINT: d.update(mode='print', z=(1.0, 1.06))
        else:
            n = _use.get(k, 0); _use[k] = n + 1
            if n:  # repeated photo: a different detail crop each time
                fx, fy = DETAIL[(n - 1) % len(DETAIL)]
                d.update(fx=fx, fy=fy, z=(1.32, 1.48) if n % 2 else (1.5, 1.34), pan=(0, 0))
    d.update(OVR.get(sid, {}))
    PLAN[sid] = d

def build_shots():
    sh = TL["shots"]; out = []; i = 0
    while i < len(sh):
        s = sh[i]; pl = PLAN[s["sid"]]
        n = pl.get("merge", 1)
        t0, t1 = s["s0"], sh[i + n - 1]["s1"]
        ps = pl["p"] if isinstance(pl["p"], list) else [pl["p"]]
        for j, p in enumerate(ps):
            a = t0 + (t1 - t0) * j / len(ps); b = t0 + (t1 - t0) * (j + 1) / len(ps)
            d = dict(pl); d["p"] = p; d["sid"] = s["sid"]
            for key in ("cap", "mode"):
                if isinstance(pl.get(key), list): d[key] = pl[key][j]
            if j > 0: d.pop("label", None); d.pop("date", None)
            d["t0"], d["t1"] = a, b
            d["v0"] = s["v0"]; d["v1"] = s["v1"]; d["off"] = s.get("off", 0)
            out.append(d)
        i += n
    out[0]["t0"] = 0.0
    out[-1]["t1"] = DUR
    return out

SHOTS = build_shots()

# ------------------------------------------------------------------ assets
_img = {}
def photo(key):
    if key not in _img:
        im = cv2.imread(f"photos/{key}.jpg", cv2.IMREAD_COLOR)[:, :, ::-1]
        _img[key] = np.ascontiguousarray(im)
    return _img[key]

def font(size, wght=500):
    f = ImageFont.truetype(FONT, int(size))
    return f

def spaced(draw, xy, text, f, fill, track):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + track
    return x

def text_layer(kind, a, b=None):
    """RGBA overlay (H,W,4) float32 0..1, premultiplied-free."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sh)
    if kind == "label":
        fn = font(118 * K, 500); ft = font(40 * K, 500)
        x0, yb = 150 * K, 905 * K
        num_box = d.textbbox((0, 0), a, font=fn)
        ny = yb - num_box[3]
        for dd, col in ((ds, (0, 0, 0, 150)), (d, GOLD + (255,))):
            dd.text((x0, ny), a, font=fn, fill=col)
        xb = x0 + num_box[2] + 22 * K
        for dd, col in ((ds, (0, 0, 0, 150)), (d, GOLD + (255,))):
            dd.rectangle([xb, yb - 92 * K, xb + 3 * K, yb - 6 * K], fill=col)
        tb = d.textbbox((0, 0), b, font=ft)
        ty = yb - 50 * K - (tb[3] + tb[1]) / 2
        for dd, col in ((ds, (0, 0, 0, 160)), (d, (236, 236, 232, 255))):
            spaced(dd, (xb + 32 * K, ty), b, ft, col, 9 * K)
    elif kind == "cap":
        ft = font(21 * K, 500)
        for dd, col in ((ds, (0, 0, 0, 170)), (d, (232, 232, 228, 235))):
            spaced(dd, (70 * K, 975 * K), a, ft, col, 5 * K)
    elif kind in ("date", "date_hi"):
        ft = font(30 * K, 500); dy = -64 * K if kind == "date_hi" else 0
        for dd, col in ((ds, (0, 0, 0, 170)), (d, (236, 236, 232, 255))):
            dd.rectangle([70 * K, 948 * K + dy, 110 * K, 950.5 * K + dy], fill=col if dd is ds else GOLD + (255,))
            spaced(dd, (70 * K, 962 * K + dy), a, ft, col, 6 * K)
    elif kind == "title":
        ft = font(64 * K, 500); tr = 16 * K
        tw = sum(d.textlength(ch, font=ft) + tr for ch in a) - tr
        x0 = (W - tw) / 2; y0 = H * 0.5 - 40 * K
        for dd, col in ((ds, (0, 0, 0, 170)), (d, (240, 240, 236, 255))):
            spaced(dd, (x0, y0), a, ft, col, tr)
        for dd, col in ((ds, (0, 0, 0, 150)), (d, GOLD + (255,))):
            dd.rectangle([W / 2 - 60 * K, y0 - 34 * K, W / 2 + 60 * K, y0 - 31 * K], fill=col)
            dd.rectangle([W / 2 - 60 * K, y0 + 104 * K, W / 2 + 60 * K, y0 + 107 * K], fill=col)
    sh = sh.filter(ImageFilter.GaussianBlur(6 * K))
    out = Image.alpha_composite(sh, im)
    return np.asarray(out).astype(np.float32) / 255.0

_txt = {}
def txt(kind, a, b=None):
    k = (kind, a, b)
    if k not in _txt: _txt[k] = text_layer(kind, a, b)
    return _txt[k]

# vignette + grain
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
_r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / math.sqrt(2)
VIG = (1.0 - 0.72 * np.clip(_r, 0, 1) ** 1.8)[..., None].astype(np.float32)
SHADE = np.clip(1 - np.sqrt(((xx - 0.22 * W) / (0.42 * W)) ** 2 + ((yy - 0.81 * H) / (0.22 * H)) ** 2), 0, 1)[..., None] ** 0.8
del xx, yy, _r
_rng = np.random.default_rng(7)
GRAIN = []
for _ in range(0):
    g = _rng.normal(0, 1, (H // 2, W // 2)).astype(np.float32)
    g = cv2.resize(cv2.GaussianBlur(g, (0, 0), 0.6), (W, H), interpolation=cv2.INTER_LINEAR)
    GRAIN.append(g[..., None] * 0.045)

def ease(x):
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)

# ------------------------------------------------------------------ drawing
def full(img, s, u):
    """Ken Burns: u in 0..1 over the shot (including dissolve tails)."""
    ih, iw = img.shape[:2]
    cover = max(W / iw, H / ih)
    z0, z1 = s.get("z", (1.03, 1.13))
    z = z0 + (z1 - z0) * u
    sc = cover * z
    fx, fy = s.get("fx", .5), s.get("fy", .5)
    px, py = s.get("pan", (0, 0))
    # centre of view in image coords: start at middle, move toward focus as zoom grows
    k = (z - 1) / max(z, 1e-6)
    cx = iw / 2 + (fx - .5) * iw * k + (u - .5) * px * W / sc
    cy = ih / 2 + (fy - .5) * ih * k + (u - .5) * py * H / sc
    vw, vh = W / sc, H / sc
    cx = min(max(cx, vw / 2), iw - vw / 2); cy = min(max(cy, vh / 2), ih - vh / 2)
    M = np.float32([[sc, 0, W / 2 - cx * sc], [0, sc, H / 2 - cy * sc]])
    fl = cv2.INTER_AREA if sc < 1 else (cv2.INTER_CUBIC if s.get("interp") == "cubic" else cv2.INTER_LINEAR)
    return cv2.warpAffine(img, M, (W, H), flags=fl,
                          borderMode=cv2.BORDER_REFLECT)

_print_cache = {}
def print_card(key):
    if key in _print_cache: return _print_cache[key]
    img = photo(key)
    ih, iw = img.shape[:2]
    maxw, maxh = 0.70 * W, 0.72 * H
    sc = min(maxw / iw, maxh / ih)
    pw, ph = int(iw * sc), int(ih * sc)
    ph_img = cv2.resize(img, (pw, ph), interpolation=cv2.INTER_AREA).astype(np.float32)
    # aged print look: lower contrast, warm paper tint
    lum = ph_img.mean(axis=2, keepdims=True)
    ph_img = 0.55 * ph_img + 0.45 * lum
    ph_img = 18 + ph_img * 0.88
    bw = int(16 * K)
    card = np.zeros((ph + 2 * bw, pw + 2 * bw, 3), np.float32)
    card[:] = (226, 221, 205)
    rng = np.random.default_rng(len(key))
    card += rng.normal(0, 4, card.shape[:2])[..., None]
    card[bw:bw + ph, bw:bw + pw] = ph_img
    # ragged edge alpha
    a = np.ones(card.shape[:2], np.float32)
    e = (rng.random(card.shape[:2]) < 0.35).astype(np.float32)
    a[:2] *= 0; a[-2:] *= 0; a[:, :2] *= 0; a[:, -2:] *= 0
    a[2:4] *= 1 - e[2:4]; a[-4:-2] *= 1 - e[-4:-2]; a[:, 2:4] *= 1 - e[:, 2:4]; a[:, -4:-2] *= 1 - e[:, -4:-2]
    bg = cv2.GaussianBlur(cv2.resize(img, (W // 8, H // 8), interpolation=cv2.INTER_AREA).astype(np.float32), (0, 0), 6)
    bg = cv2.resize(bg, (W, H)) * 0.22
    _print_cache[key] = (card, a, bg)
    return _print_cache[key]

def printed(s, u):
    card, a, bg = print_card(s["p"])
    z0, z1 = s.get("z", (1.0, 1.06))
    z = z0 + (z1 - z0) * u
    ch, cw = card.shape[:2]
    sc = z
    M = np.float32([[sc, 0, W / 2 - cw * sc / 2], [0, sc, 0.46 * H - ch * sc / 2]])
    c = cv2.warpAffine(card, M, (W, H), flags=cv2.INTER_LINEAR)
    al = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LINEAR)[..., None]
    # soft drop shadow
    sh = cv2.GaussianBlur(al[..., 0], (0, 0), 14 * K)[..., None]
    base = bg * (1 - 0.7 * sh)
    return base * (1 - al) + c * al

# ---- graphics: number cards over a blurred dark sky
_G = {}
def gbg():
    if "bg" not in _G:
        img = photo("sky4").astype(np.float32)
        _G["bg"] = cv2.GaussianBlur(cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA), (0, 0), 9) * 0.35
        _G["fl"] = font(96 * K); _G["fs"] = font(30 * K)
    return _G["bg"]
def comp(layer_img):
    lay = np.asarray(layer_img).astype(np.float32) / 255.0
    al = lay[..., 3:4]
    return gbg() * (1 - al) + lay[..., :3] * 255.0 * al
def ctext(d, x, y, txt_, f, col, track=0):
    tw = sum(d.textlength(c, font=f) + track for c in txt_) - track
    spaced(d, (x - tw / 2, y), txt_, f, col, track)
WHITE = (240, 240, 236)
def g_card(s, t):
    gbg(); im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    a = ease((t - s["v0"] + 0.2) / 0.8); b = ease((t - s["v0"] - 1.2) / 0.8)
    ctext(d, W / 2, 0.38 * H, s["top"], _G["fl"], WHITE + (int(250 * a),), 6 * K)
    d.rectangle([W / 2 - 60 * K, 0.53 * H, W / 2 + 60 * K, 0.53 * H + 3 * K], fill=GOLD + (int(230 * a),))
    ctext(d, W / 2, 0.57 * H, s["bot"], _G["fs"], GOLD + (int(240 * b),), 6 * K)
    return comp(im)
GFX = {"card": g_card}

def grade(f):
    f = f / 255.0
    lum = (f * np.float32([0.299, 0.587, 0.114])).sum(axis=2, keepdims=True)
    f = lum + (f - lum) * 0.66                     # desaturate
    f = f * 0.86                                    # pull exposure down
    f = 0.035 + f * 0.93                            # lift blacks
    f = f + (f - 0.5) * 0.08                        # gentle contrast
    sh = np.clip(1 - lum * 1.6, 0, 1)               # cool the shadows, warm highlights a touch
    f = f + sh * np.float32([-0.018, 0.0, 0.028]) + (1 - sh) * np.float32([0.008, 0.004, -0.008])
    return f

def shot_frame(s, t):
    span = (s["t1"] - s["t0"]) + XF
    u = (t - (s["t0"] - XF / 2)) / span
    u = min(max(u, 0), 1)
    if s.get("gfx"):
        return GFX[s["gfx"]](s, t)
    if s.get("mode") == "print":
        return printed(s, u).astype(np.float32)
    return full(photo(s["p"]), s, u).astype(np.float32)

def frame(t, fi=0):
    # active shots: those whose [t0-XF/2, t1+XF/2] contains t
    act = [s for s in SHOTS if s["t0"] - XF / 2 <= t < s["t1"] + XF / 2]
    if not act: act = [SHOTS[-1]]
    img = None
    for s in act:
        a = 1.0
        if s is not SHOTS[0]:
            a = ease((t - (s["t0"] - XF / 2)) / XF)
        f = shot_frame(s, t)
        img = f if img is None else img * (1 - a) + f * a
    f = grade(img)
    # overlays
    for s in act:
        a_shot = 1.0
        if s is not SHOTS[0]: a_shot = ease((t - (s["t0"] - XF / 2)) / XF)
        if s is not SHOTS[-1]: a_shot *= 1 - ease((t - (s["t1"] - XF / 2)) / XF)
        if "label" in s:
            st = min(s["v0"] - 0.15, s["t0"] + 1.0); en = max(st + 4.6, s["v0"] + 2.6)
            a = ease((t - st) / 0.6) * (1 - ease((t - en) / 0.7)) * a_shot
            if a > 0: f = f * (1 - 0.38 * a * SHADE)
            a = ease((t - st) / 0.6) * (1 - ease((t - en) / 0.7)) * a_shot
            if a > 0: f = over(f, txt("label", *s["label"]), a)
        for key in ("cap", "date"):
            if s.get(key):
                st = s["t0"] + 0.5
                a = ease((t - st) / 0.7) * (1 - ease((t - (s["t1"] - 1.0)) / 0.6)) * a_shot
                kk = "date_hi" if (key == "date" and s.get("cap")) else key
                if a > 0: f = over(f, txt(kk, s[key]), a)
        if s.get("title"):
            st = s["v0"] - 0.2
            a = ease((t - st) / 0.9) * (1 - ease((t - (s["t1"] - 0.9)) / 0.7)) * a_shot
            if a > 0:
                f = f * (1 - 0.35 * a)
                f = over(f, txt("title", s["title"]), a)
    f = f * VIG                      # no grain: Gio found it glitchy (26 Nov 2026)
    # fade in from black at start, out at end
    fin = ease(t / 1.0); fout = 1 - ease((t - (DUR - 2.2)) / 2.0)
    f = f * min(fin, fout)
    return (np.clip(f, 0, 1) * 255).astype(np.uint8)

def over(f, layer, a):
    al = layer[..., 3:4] * a
    return f * (1 - al) + layer[..., :3] * al

# ------------------------------------------------------------------ commands
def save(arr, fn):
    Image.fromarray(arr).save(fn, quality=88)

def render_chunk(i, n):
    nf = int(round(DUR * FPS))
    a, b = nf * i // n, nf * (i + 1) // n
    os.makedirs("seg", exist_ok=True)
    out = f"seg/seg_{i:03d}.mp4"
    if os.path.exists(out): return
    tmp = out + ".tmp.mp4"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-maxrate", "14M", "-bufsize", "28M",
                          "-pix_fmt", "yuv420p", "-threads", "2", tmp], stdin=subprocess.PIPE)
    for fi in range(a, b):
        p.stdin.write(frame(fi / FPS, fi).tobytes())
    p.stdin.close(); p.wait()
    os.rename(tmp, out)

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "frame":
        save(frame(float(sys.argv[2])), sys.argv[3])
    elif cmd == "sheet":
        tiles = []
        for s in SHOTS:
            for u in (0.15, 0.5, 0.85):
                t = s["t0"] + (s["t1"] - s["t0"]) * u
                tiles.append(cv2.resize(frame(t), (480, 270), interpolation=cv2.INTER_AREA))
        rows = [np.hstack(tiles[i:i + 6]) for i in range(0, len(tiles), 6)]
        if rows[-1].shape != rows[0].shape:
            rows[-1] = np.hstack([rows[-1], np.zeros((270, rows[0].shape[1] - rows[-1].shape[1], 3), np.uint8)])
        save(np.vstack(rows), sys.argv[2])
    elif cmd == "chunk":
        render_chunk(int(sys.argv[2]), int(sys.argv[3]))
    elif cmd == "shots":
        for s in SHOTS: print(s["sid"], s["p"], s.get("mode", "full"), round(s["t0"], 2), round(s["t1"], 2))
