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
PLAN = {
 'h01': dict(p='cap_caves', z=(1.04, 1.16), fx=.5, fy=.45, cap='CAPPADOCIA, TURKEY'),
 'h02': dict(p='der_tunnel1', z=(1.02, 1.22), fx=.55, fy=.42),
 'h03': dict(p='der_deep', z=(1.18, 1.04), fx=.5, fy=.5),
 'h04': dict(p='nm_wall1', z=(1.04, 1.14), pan=(-.03, 0), cap='POHNPEI, MICRONESIA'),
 'h05': dict(p='nm_wall2', z=(1.12, 1.03), fx=.6, fy=.5),
 'h06': dict(p='cp_terraces', z=(1.0, 1.1), fx=.5, fy=.55, cap='SIERRA NEVADA DE SANTA MARTA, COLOMBIA'),
 'h07': dict(p=['mj_ruins', 'mj_seal'], z=(1.03, 1.12), cap=['SINDH, PAKISTAN', None], mode=['full', 'print']),
 'h08': dict(p='der_tunnel2', z=(1.03, 1.15), fx=.5, fy=.45),
 'h09': dict(p='der_door', z=(1.15, 1.03), fx=.4, fy=.55),
 'h10': dict(p='cap_wide', z=(1.02, 1.12), fx=.5, fy=.4, fadeboom=True),
 'a01': dict(p='cap_valley', z=(1.02, 1.16), fx=.45, fy=.5, label=('01', 'DERINKUYU, TURKEY'), merge=2),
 'a03': dict(p='cap_town', z=(1.14, 1.04), fx=.5, fy=.5),
 'a04': dict(p='der_town', mode='print', z=(1.0, 1.06), date='1963'),
 'a05': dict(p='der_tunnel1', z=(1.10, 1.10), pan=(.04, 0)),
 'a06': dict(p='der_stairs', z=(1.02, 1.2), fx=.68, fy=.4),
 'a07': dict(p='der_deep', z=(1.03, 1.14), fx=.45, fy=.55),
 'a08': dict(p='der_shaft2', z=(1.0, 1.22), fx=.5, fy=.45),
 'a09': dict(p='der_room', z=(1.04, 1.14), pan=(-.02, 0)),
 'a10': dict(p='der_shaft', z=(1.02, 1.16), fx=.5, fy=.45),
 'a11': dict(p='der_door', z=(1.03, 1.15), fx=.62, fy=.5),
 'a12': dict(p='der_tunnel2', z=(1.16, 1.04), fx=.5, fy=.5),
 'a13': dict(p='kay_tunnel', z=(1.03, 1.14), fx=.5, fy=.5, cap='KAYMAKLI UNDERGROUND CITY'),
 'a14': dict(p='der_chapel', z=(1.03, 1.13), fx=.5, fy=.5),
 'a15': dict(p='der_deep', z=(1.2, 1.08), fx=.55, fy=.45),
 'a16': dict(p='phry_frame', mode='print', z=(1.0, 1.07), cap='PHRYGIAN ROCK MONUMENT, KÜÇÜK YAZILIKAYA'),
 'a17': dict(p='der_tunnel1', z=(1.18, 1.04), fx=.5, fy=.45),
 'b01': dict(p='nm_canal', z=(1.02, 1.14), fx=.5, fy=.5, label=('02', 'NAN MADOL, MICRONESIA')),
 'b02': dict(p='nm_aerial', z=(1.03, 1.15), fx=.5, fy=.5, cap='POHNPEI'),
 'b03': dict(p='nm_aerial2', z=(1.12, 1.03), fx=.5, fy=.5),
 'b04': dict(p='nm_wall1', z=(1.12, 1.12), pan=(.035, 0)),
 'b05': dict(p='nm_nandauwas', z=(1.02, 1.14), fx=.5, fy=.4),
 'b06': dict(p='nm_wall2', z=(1.04, 1.15), fx=.4, fy=.45, date='AROUND 1180'),
 'b07': dict(p='nm_basalt', z=(1.03, 1.14), fx=.3, fy=.5),
 'b08': dict(p='nm_corner', mode='print', z=(1.0, 1.06)),
 'b09': dict(p='nm_sea', mode='print', z=(1.0, 1.06)),
 'b10': dict(p='nm_jungle', z=(1.04, 1.16), fx=.5, fy=.4),
 'b11': dict(p='nm_ruin', z=(1.14, 1.03), fx=.5, fy=.5),
 'b12': dict(p='nm_mangrove', z=(1.02, 1.12), fx=.5, fy=.5, fadeout=True),
}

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
            d["v0"] = s["v0"]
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
    elif kind == "date":
        ft = font(30 * K, 500)
        for dd, col in ((ds, (0, 0, 0, 170)), (d, (236, 236, 232, 255))):
            dd.rectangle([70 * K, 948 * K, 110 * K, 950.5 * K], fill=col if dd is ds else GOLD + (255,))
            spaced(dd, (70 * K, 962 * K), a, ft, col, 6 * K)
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
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_AREA if sc < 1 else cv2.INTER_LINEAR,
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
            st = s["v0"] - 0.15
            a = ease((t - st) / 0.6) * (1 - ease((t - (st + 4.6)) / 0.7)) * a_shot
            if a > 0: f = f * (1 - 0.38 * a * SHADE)
            a = ease((t - st) / 0.6) * (1 - ease((t - (st + 4.6)) / 0.7)) * a_shot
            if a > 0: f = over(f, txt("label", *s["label"]), a)
        for key in ("cap", "date"):
            if s.get(key):
                st = s["t0"] + 0.5
                a = ease((t - st) / 0.7) * (1 - ease((t - (s["t1"] - 1.0)) / 0.6)) * a_shot
                if a > 0: f = over(f, txt(key, s[key]), a)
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
                          "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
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
