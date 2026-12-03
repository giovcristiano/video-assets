"""Football channel engine (approved "How Good Is Scott McTominay?" look, as used for De Bruyne and Maradona): photo-led,
footage for the key moments, lower-third labels in team colours, DIN text, hard cuts, zoom-only photo motion.
Rebuilt 3 Dec 2026: the sound mix, clip crop, chunk writer, title card and colours are the recovered original code;
the photo/overlay drawing was rebuilt to match frames of the published De Bruyne master.
  python3 -P engine.py chunk I N          -> seg/seg_III.mp4  (frames I/N of the timeline)
  python3 -P engine.py still T out.png    -> one frame at video time T
  python3 -P engine.py sheet out [parts]  -> check sheets, one frame from every shot (check before a full render)
  python3 -P engine.py mix out.wav        -> narration + clip sound + crowd bed
Needs: timeline.json (align.py), photos.json {key: {file, ...}}, footage.json {src: {file, start, xy, cw}}.
Env: RES (default 2560x1440), DIN (font path), INTER (font path pattern), X264T, CRF."""
import bisect, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS = 1920, 1080, 30                      # layout units: every position and size below is written for 1920x1080
RW, RH = map(int, os.environ.get("RES", "2560x1440").split("x")); K = RW / W   # real output size
DIN = os.environ.get("DIN", "/System/Library/Fonts/Supplemental/DIN Condensed Bold.ttf")
INTER = os.environ.get("INTER", "fonts/Inter-%s.otf")
YEL, WHITE, INK, PAGE, GREY = (255, 214, 10), (255, 255, 255), (17, 17, 17), (250, 250, 247), (120, 120, 120)
TEAM = {"NAP": (18, 160, 215), "MUN": (200, 16, 46), "SCO": (0, 48, 120), "GOLD": (168, 128, 36), "ENG": (206, 17, 38), "NAVY": (10, 14, 28),
        "WC": (0, 120, 80), "MCI": (98, 162, 218), "BEL": (200, 16, 46), "WOB": (82, 160, 40), "GNK": (0, 74, 160), "CHE": (3, 70, 148), "SVW": (20, 130, 70),
        "SVK": (11, 78, 162), "BRE": (0, 70, 150), "TRA": (130, 20, 40), "Y": YEL, "W": WHITE}
TL = json.load(open("timeline.json")) if os.path.exists("timeline.json") else None
PHOTOS = json.load(open("photos.json")) if os.path.exists("photos.json") else {}
FOOT = json.load(open("footage.json")) if os.path.exists("footage.json") else {}
SH = TL["shots"] if TL else []
STARTS = [s["s"] for s in SH]


def ease(u): u = max(0.0, min(1.0, u)); return u * u * (3 - 2 * u)
def out3(u): u = max(0.0, min(1.0, u)); return 1 - (1 - u) ** 3
def al(c, a): return (*c[:3], max(1, int(max(0, min(1, a)) * 255)))
_f = {}
def font(p, s):
    k = (p, int(s))
    if k not in _f:
        try: _f[k] = ImageFont.truetype(p, int(s))
        except OSError:
            try: _f[k] = ImageFont.truetype(os.environ.get("FALLBACK_FONT", DIN), int(s))
            except OSError: _f[k] = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", int(s))
    return _f[k]
def din(s): return font(DIN, s * K)
def inter(wt, s):
    p = INTER % wt
    return font(p if os.path.exists(p) else DIN, s * K)
class SD:
    """ImageDraw in layout units: scales positions, widths and lengths by K (fonts from din/inter are already scaled)."""
    def __init__(self, im): self.d = ImageDraw.Draw(im, "RGBA")
    def text(self, xy, s, font=None, fill=None, anchor=None): self.d.text((xy[0] * K, xy[1] * K), s, font=font, fill=fill, anchor=anchor)
    def textlength(self, s, font=None): return self.d.textlength(s, font=font) / K
    def rectangle(self, box, fill=None): self.d.rectangle([v * K for v in box], fill=fill)
    def line(self, pts, fill=None, width=1): self.d.line([v * K for v in pts], fill=fill, width=max(1, round(width * K)))
def draw(im): return SD(im)
def sh_text(d, xy, s, f, fill, anchor="ls", o=1.0):
    d.text((xy[0] + 5, xy[1] + 6), s, font=f, fill=(0, 0, 0, int(150 * o)), anchor=anchor); d.text(xy, s, font=f, fill=al(fill, o), anchor=anchor)


# ------------------------------------------------------------------ pictures
_img = {}
def photo(key):
    if key not in _img and key not in PHOTOS:
        im = Image.new("RGB", (1920, 1080), (40, 40, 40)); ImageDraw.Draw(im).text((60, 60), "MISSING " + key, fill=(255, 80, 80), font=font(DIN, 90)); _img[key] = im
    if key not in _img:
        im = Image.open(PHOTOS[key]["file"]); im.draft("RGB", (RW * 2, RH * 2)); im = im.convert("RGB")
        if im.width > RW * 2: im = im.resize((RW * 2, round(im.height * RW * 2 / im.width)), Image.Resampling.LANCZOS)
        _img[key] = im
    return _img[key]
def gray(im): return im.convert("L").convert("RGB")
def crop(im, cx, cy, zoom, size=(RW, RH), guard=True):
    """Scale-to-cover crop centred on (cx, cy) (fractions of the photo), zoom >= 1 goes closer."""
    w, h = size; iw, ih = im.size; s = max(w / iw, h / ih) * zoom; bw, bh = w / s, h / s
    x0, y0 = cx * iw - bw / 2, cy * ih - bh / 2
    if guard: x0 = min(max(0, x0), iw - bw); y0 = min(max(0, y0), ih - bh)
    if guard or x0 < 0 or y0 < 0: bw, bh = min(bw, iw), min(bh, ih); x0 = min(max(0, x0), iw - bw); y0 = min(max(0, y0), ih - bh)
    return im.resize((int(w), int(h)), Image.Resampling.BILINEAR, box=(x0, y0, x0 + bw, y0 + bh))
_bg = {}
def blur_bg(im, k=.45, key=None):
    """Blurred, darkened full-frame copy of a photo (background for framed prints)."""
    ck = (key, k)
    if key is None or ck not in _bg:
        b = crop(im, .5, .5, 1.15, (RW // 8, RH // 8)).filter(ImageFilter.GaussianBlur(6 * K / 1.333)).resize((RW, RH), Image.Resampling.BICUBIC)
        b = Image.fromarray((np.asarray(b, np.float32) * k).astype(np.uint8))
        if key is None: return b
        _bg[ck] = b
    return _bg[ck]

def photo_mode(sh, im):
    if sh.get("mode"): return sh["mode"]
    return "frame" if im.width / im.height < 1.25 else "full"

def k_photo(j, sh, t):
    im = photo(sh["key"]); dur = max(.1, sh["e"] - sh["s"]); u = t / dur
    if sh.get("g"): im = gray(im)
    if photo_mode(sh, im) == "frame":
        fr = blur_bg(im, .45, sh["key"] + ("/g" if sh.get("g") else "")).copy()
        z = 1.0 + .018 * t
        ph = 920 * z; pw = ph * im.width / im.height
        if pw > 1700: pw = 1700 * z; ph = pw * im.height / im.width
        b = 10 * z; x0, y0 = W / 2 - pw / 2, H / 2 - ph / 2
        pr = im.resize((int(pw * K), int(ph * K)), Image.Resampling.BILINEAR)
        d = ImageDraw.Draw(fr); d.rectangle([(x0 - b) * K, (y0 - b) * K, (x0 + pw + b) * K, (y0 + ph + b) * K], fill=(240, 240, 238))
        fr.paste(pr, (int(round(x0 * K)), int(round(y0 * K))))
        return fr
    cx, cy, cz = sh.get("c") or (.5, .5, 1.0)
    z = cz * (sh.get("z") or 1.0) * (1.0 + min(.25, .03 * t))
    return crop(im, cx, cy, z)


class Clip:
    """Sequential frame reader for one clip shot (ffmpeg pipe), already cropped and scaled to the output size."""
    def __init__(self, sh, t):
        f = FOOT[sh["src"]]; self.sh = sh; sp = sh.get("speed", 1.0)
        start = sh["t0"] - f.get("start", 0) + t * sp; xy = sh.get("xy") or f.get("xy"); cw = sh.get("cw") or f.get("cw")
        vf = []
        if xy: ch = int(cw * 9 / 16) // 2 * 2; vf.append(f"crop={int(cw)}:{ch}:{int(xy[0])}:{int(xy[1])}")
        if sp != 1.0: vf.append(f"setpts=PTS/{sp}")
        vf += [f"fps={FPS}", f"scale={RW}:{RH}:force_original_aspect_ratio=increase", f"crop={RW}:{RH}", "setsar=1"]
        self.p = subprocess.Popen(["ffmpeg", "-v", "error", "-ss", f"{max(0, start):.3f}", "-i", f["file"], "-an", "-vf", ",".join(vf),
                                   "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.last = None; self.n = 0; self.t = t
    def next(self):
        b = self.p.stdout.read(RW * RH * 3)
        if len(b) == RW * RH * 3: self.last = Image.frombuffer("RGB", (RW, RH), b, "raw", "RGB", 0, 1)
        elif self.last is None: self.last = Image.new("RGB", (RW, RH))
        self.n += 1; return self.last
    def close(self):
        try: self.p.stdout.close(); self.p.kill(); self.p.wait()
        except Exception: pass


# ------------------------------------------------------------------ overlays
def ov_lt(fr, o, v):
    """Lower third: date in a team-coloured box, caption on a white bar."""
    t0 = o["t"]; t1 = min(o["e"], t0 + 5.5); k = out3((v - t0) / .3) * (1 - ease((v - (t1 - .3)) / .3))
    if k <= 0: return fr
    a, b, c = o["args"]; col = TEAM.get(c, c) if isinstance(c, str) else tuple(c)
    d = draw(fr); f1, f2 = din(96), din(60)
    w1 = d.textlength(a, f1) + 70; w2 = d.textlength(b, f2) + 70
    x = 90 - (1 - k) * 40
    d.rectangle([x, 922, x + w2 * k, 986], fill=al(PAGE, .97 * k))
    d.rectangle([x + 10, 836, x + 10 + w1 * k, 921], fill=al(col, k))
    if k > .6:
        o2 = (k - .6) / .4
        d.text((x + 45, 909), a, f1, al(WHITE if sum(col) < 600 else INK, o2), "ls")
        d.text((x + 35, 976), b, f2, al(INK, o2), "ls")
    return fr

def _fit(d, s, size, maxw):
    f = din(size)
    while d.textlength(s, f) > maxw and size > 40: size -= 4; f = din(size)
    return f, size

def _shade(fr, k):
    if k <= 0: return fr
    a = np.asarray(fr, np.float32); g = np.linspace(0, 1, a.shape[0], dtype=np.float32) ** 2.2
    return Image.fromarray((a * (1 - .5 * k * g)[:, None, None]).astype(np.uint8))

def ov_big(fr, o, v):
    """Big statement text, bottom left, one line per item, each line appears on its word."""
    items = o["items"]; size = o["kw"].get("size", 150); n = len(items)
    if v < items[0][-1]: return fr
    fr = _shade(fr, out3((v - items[0][-1]) / .3)); d = draw(fr)
    fs = [_fit(d, it[1], size, W - 190) for it in items]; step = min(f[1] for f in fs) * .95
    for i, it in enumerate(items):
        k = out3((v - it[-1]) / .25)
        if k <= 0: continue
        col = TEAM.get(it[2], it[2]) if len(it) > 3 and isinstance(it[2], str) else (it[2] if len(it) > 3 else WHITE)
        y = 960 - (n - 1 - i) * step
        sh_text(d, (95, y + (1 - k) * 25), it[1], fs[i][0], col, "ls", k)
    return fr

def ov_stamp(fr, o, v):
    items = o["items"]
    if v < items[0][-1]: return fr
    fr = _shade(fr, out3((v - items[0][-1]) / .3)); d = draw(fr); n = len(items)
    for i, it in enumerate(items):
        k = out3((v - it[-1]) / .2)
        if k <= 0: continue
        f, s = _fit(d, it[1], 150, W - 190)
        sh_text(d, (W - 60, 960 - (n - 1 - i) * s * .95), it[1], f, WHITE, "rs", k)
    return fr

def ov_title(fr, o, v):
    k = out3((v - o["t"] + .5) / .5)
    if k <= 0: return fr
    fr = Image.fromarray((np.asarray(fr, np.float32) * (1 - .55 * k)).astype(np.uint8)); d = draw(fr)
    k1 = out3((v - o["t"]) / .2); k2 = out3((v - o["t2"]) / .2); l1, l2 = o["kw"].get("text", ("JUST HOW GOOD IS", "SCOTT McTOMINAY?"))
    f1, _ = _fit(d, l1, 150, W - 120); f2, s2 = _fit(d, l2, 300, (W - 120) / 1.12)
    if k1 > 0: sh_text(d, (W / 2, 500 + (1 - k1) * 30), l1, f1, WHITE, "ms", k1)
    if k2 > 0: sh_text(d, (W / 2, 780), l2, din(int(s2 * (1.12 - .12 * k2))), YEL, "ms", k2)
    return fr

OV = {"lt": ov_lt, "big": ov_big, "stamp": ov_stamp, "title": ov_title}


# ------------------------------------------------------------------ frames
class Renderer:
    def __init__(self): self.clip = None; self.cj = None
    def shot_at(self, t): return max(0, bisect.bisect_right(STARTS, t + 1e-6) - 1)
    def frame(self, k):
        v = k / FPS; j = self.shot_at(v); sh = SH[j]; t = v - sh["s"]
        if sh["kind"] == "photo": fr = k_photo(j, sh, t)
        elif sh["kind"] == "clip":
            n = int(round(t * FPS))
            if self.cj != j or self.clip is None or self.clip.n != n:
                if self.clip: self.clip.close()
                self.clip = Clip(sh, n / FPS); self.clip.n = n; self.cj = j
            fr = self.clip.next().copy()
        else: fr = Image.new("RGB", (RW, RH))
        for o in sh.get("ov", []):
            if v >= o["t"] - .5: fr = OV[o["kind"]](fr, o, v)
        return np.asarray(fr.convert("RGB"), np.uint8)

def still(t):
    r = Renderer(); return Image.fromarray(r.frame(int(round(t * FPS))))

def chunk(i, n):
    N = int(TL["total"] * FPS); a, b = N * i // n, N * (i + 1) // n; os.makedirs("seg", exist_ok=True); out = f"seg/seg_{i:03d}.mp4"
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{RW}x{RH}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-preset", os.environ.get("PRESET", "medium"), "-crf", os.environ.get("CRF", "18"), "-threads", os.environ.get("X264T", "3"),
                          "-pix_fmt", "yuv420p", out + ".part.mp4"], stdin=subprocess.PIPE)
    r = Renderer()
    for k in range(a, b): p.stdin.write(r.frame(k).tobytes())
    p.stdin.close(); p.wait(); os.replace(out + ".part.mp4", out); print(i, b - a, "frames", flush=True)

def _thumb(j):
    sh = SH[j]; t = sh["s"] + min(1.5, (sh["e"] - sh["s"]) * .6)
    for o in sh.get("ov", []): t = max(t, min(sh["e"] - .05, o.get("t2", o["t"]) + .6))
    r = Renderer(); return Image.fromarray(r.frame(int(t * FPS))).resize((320, 180)).tobytes()

def sheet(prefix, parts=1, cols=10):
    from multiprocessing import Pool
    sel = [int(x) for x in os.environ.get("LINES", "").split(",") if x]
    idx = [j for j, sh in enumerate(SH) if not sel or sh["line"] in sel]
    with Pool(int(os.environ.get("PROCS", os.cpu_count() or 4))) as p: th = p.map(_thumb, idx)
    step = (len(idx) + parts - 1) // parts
    for h in range(parts):
        part = list(range(h * step, min(len(idx), (h + 1) * step)))
        rows = (len(part) + cols - 1) // cols; s = Image.new("RGB", (cols * 324, rows * 204), (25, 25, 25)); d = ImageDraw.Draw(s)
        for q, m in enumerate(part):
            j = idx[m]; sh = SH[j]; im = Image.frombytes("RGB", (320, 180), th[m]); x, y = (q % cols) * 324, (q // cols) * 204; s.paste(im, (x, y))
            lab = sh.get("key") or sh.get("src"); d.text((x + 4, y + 182), f"{j} L{sh['line']} {lab} {sh.get('t0', '')} {sh['s']:.1f}s", font=inter("Medium", 16 / K), fill=(255, 255, 0))
        s.save(f"{prefix}_{h}.jpg" if parts > 1 else prefix, quality=82)
    print(len(idx), "shots")


# ------------------------------------------------------------------ sound
SR = 48000
def load(path, t0=0.0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{max(0, t0):.3f}", "-i", path] + (["-t", f"{dur:.3f}"] if dur else []) + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).reshape(-1, 2).copy()

def lowpass(a, cut):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(4, cut, "low", fs=SR, output="sos"), a, axis=0).astype(np.float32)
def highpass(a, cut):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, cut, "high", fs=SR, output="sos"), a, axis=0).astype(np.float32)

def mix(out):
    T = TL["total"]; N = int(T * SR) + SR; mixd = np.zeros((N, 2), np.float32)
    def add(a, at, gain):
        i = int(at * SR); a = a[: max(0, N - i)]
        if isinstance(gain, np.ndarray): n = min(len(a), len(gain)); a = a[:n] * gain[:n]
        else: a = a * gain
        mixd[i:i + len(a)] += a
    vo = load("vo/p1.wav")
    for t0, t1, off in TL["voice"]:
        seg = vo[int(t0 * SR): int(min(t1, len(vo) / SR) * SR)]
        if len(seg): add(seg, t0 + off, 1.0)
    holds = TL["holds"]
    def env(start, dur, base, tail, hg=1.0):
        n = int((dur + tail) * SR); tt = start + np.arange(n) / SR; g = np.full(n, base, np.float32)
        for h0, h1, _ in holds:
            up = np.clip((tt - (h0 - .25)) / .3, 0, 1) * np.clip(((h1 + .6) - tt) / .6, 0, 1); g = np.maximum(g, .95 * hg * up)
        g *= np.clip(np.arange(n) / (.08 * SR), 0, 1) * np.clip((n - np.arange(n)) / (max(tail, .1) * SR), 0, 1)
        return g[:, None]
    for sh in SH:
        if sh["kind"] != "clip": continue
        au = sh.get("au", 0); inside = any(h0 < sh["e"] and h1 > sh["s"] for h0, h1, _ in holds)
        if au <= 0 and not inside: continue
        f = FOOT[sh.get("asrc") or sh["src"]]; dur = sh["e"] - sh["s"]; tail = sh.get("tail", 0) or .12
        a = load(f["file"], sh["t0"] - f.get("start", 0), dur + tail); add(a, sh["s"], env(sh["s"], dur, au, tail, sh.get("hg", 1.0))[:len(a)])
    # crowd bed: muffled stadium sound, a different source per chapter, crossfaded
    beds = TL["beds"] + [(T, None)]
    for (b0, src), (b1, _) in zip(beds, beds[1:]):
        if not src: continue
        f = FOOT[src]; pos = f.get("bed", [30.0])[0]; need = b1 - b0 + 2; parts = []
        while sum(len(p) for p in parts) < need * SR:
            a = load(f["file"], pos - f.get("start", 0), need + 1)
            if len(a) < SR * 5: pos = f.get("bed", [30.0])[0]; a = load(f["file"], pos - f.get("start", 0), need + 1)
            parts.append(a); pos += len(a) / SR
        a = np.concatenate(parts)[: int(need * SR)]; a = lowpass(highpass(a, 140), 650)
        n = len(a); g = np.minimum(1, np.minimum(np.arange(n) / SR, (n - np.arange(n)) / SR))[:, None] * .16
        add(a, max(0, b0 - 1), g)
    mixd *= np.minimum(1, np.minimum(np.arange(N) / (.5 * SR), (N - np.arange(N)) / (2 * SR)))[:, None]
    import scipy.io.wavfile as wf
    wf.write(out, SR, np.clip(mixd[: int(T * SR)], -1, 1))
    print("mixed", round(T, 1), "s", flush=True)


if __name__ == "__main__":
    c = sys.argv[1]
    if c == "chunk": chunk(int(sys.argv[2]), int(sys.argv[3]))
    elif c == "still": still(float(sys.argv[2])).save(sys.argv[3])
    elif c == "sheet": sheet(sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 1)
    elif c == "mix": mix(sys.argv[2])
