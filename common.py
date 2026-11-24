import math, os, subprocess
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS, DUR = 1920, 1080, 30, 43.0
# shared timeline
T1, T2, T3, TLIKE, TOUT, TSTART = 1.0, 4.0, 7.0, 10.0, 12.6, 13.6
SESSION = 50 * 60

FONT_DIR = '/usr/share/fonts/opentype/inter/'
FONTS = {
    'bold': FONT_DIR + 'InterDisplay-Bold.otf',
    'semi': FONT_DIR + 'Inter-SemiBold.otf',
    'med': FONT_DIR + 'InterDisplay-Medium.otf',
    'reg': FONT_DIR + 'Inter-Regular.otf',
    'thin': FONT_DIR + 'Inter-Thin.otf',
    'light': FONT_DIR + 'Inter-Light.otf',
    'mono': '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',
    'monob': '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',
}
for k, p in list(FONTS.items()):
    if not os.path.exists(p):
        FONTS[k] = FONTS['bold'] if os.path.exists(FONTS['bold']) else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'


@lru_cache(None)
def font(kind, size):
    return ImageFont.truetype(FONTS[kind], size)


def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out(x):
    x = clamp(x); return 1 - (1 - x) ** 3


def ease_io(x):
    x = clamp(x); return x * x * (3 - 2 * x)


def fade(t, start, dur=0.6):
    return ease_out((t - start) / dur)


@lru_cache(None)
def text_sprite(text, kind, size, color, tracking=0):
    f = font(kind, size)
    if tracking:
        widths = [f.getlength(c) + tracking for c in text]
        w = int(sum(widths)) + 4
    else:
        w = int(f.getlength(text)) + 4
    asc, desc = f.getmetrics()
    im = Image.new('RGBA', (w, asc + desc + 4), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if tracking:
        x = 0
        for c, cw in zip(text, widths):
            d.text((x, 0), c, font=f, fill=color); x += cw
    else:
        d.text((0, 0), text, font=f, fill=color)
    return im


def with_alpha(sprite, a):
    if a >= 0.999:
        return sprite
    s = sprite.copy()
    s.putalpha(s.getchannel('A').point(lambda v: int(v * a)))
    return s


def blit(frame, sprite, xy, a=1.0, anchor='lt'):
    if a <= 0.003:
        return
    x, y = xy
    w, h = sprite.size
    if anchor[0] == 'm': x -= w // 2
    elif anchor[0] == 'r': x -= w
    if anchor[1] == 'm': y -= h // 2
    elif anchor[1] == 'b': y -= h
    frame.alpha_composite(with_alpha(sprite, a), (int(x), int(y)))


def fmt(sec):
    sec = max(0, int(math.ceil(sec)))
    return f'{sec // 60:02d}:{sec % 60:02d}'


def remaining(t):
    return SESSION - max(0.0, t - TSTART)


def radial(size, color, radius, falloff=2.0):
    w, h = size
    im = Image.new('L', (w, h), 0)
    px = im.load()
    cx, cy = w / 2, h / 2
    for y in range(h):
        for x in range(w):
            d = math.hypot(x - cx, y - cy) / radius
            px[x, y] = int(255 * clamp(1 - d) ** falloff)
    layer = Image.new('RGBA', (w, h), color)
    layer.putalpha(im)
    return layer


def ss(draw_fn, size, scale=3):
    """Supersampled drawing: draw_fn(draw, s) at scale, return downsampled RGBA."""
    w, h = size
    big = Image.new('RGBA', (w * scale, h * scale), (0, 0, 0, 0))
    draw_fn(ImageDraw.Draw(big), scale, big)
    return big.resize((w, h), Image.LANCZOS)


def encode(frame_fn, audio, out, dur=DUR):
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
           '-r', str(FPS), '-i', '-', '-i', audio, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
           '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    n = int(dur * FPS)
    for i in range(n):
        fr = frame_fn(i / FPS)
        p.stdin.write(fr.convert('RGB').tobytes())
    p.stdin.close(); p.wait()


# ---------------- reward illustrations (all unbranded) ----------------

def draw_can(w, h, body=(28, 28, 32), stripe=(235, 235, 240), accent=(200, 40, 50), drops=True):
    def fn(d, s, im):
        W2, H2 = w * s, h * s
        top = int(H2 * 0.06); bot = int(H2 * 0.97)
        rx = int(W2 * 0.08)
        # body with cylinder shading
        for x in range(rx, W2 - rx):
            u = (x - rx) / (W2 - 2 * rx)
            shade = 0.55 + 0.75 * math.sin(math.pi * u) ** 0.8 - 0.25 * u
            hl = math.exp(-((u - 0.28) / 0.05) ** 2) * 0.9
            c = tuple(int(clamp(ch * shade / 255 + hl * 0.6) * 255) for ch in body)
            d.line([(x, top + int(H2 * 0.05)), (x, bot - int(H2 * 0.03))], fill=c)
        # bottom ellipse
        d.ellipse([rx, bot - int(H2 * 0.06), W2 - rx, bot], fill=tuple(int(c * 0.7) for c in body))
        # label stripe (simple swoosh-free band)
        band_y = int(H2 * 0.48)
        for x in range(rx, W2 - rx):
            u = (x - rx) / (W2 - 2 * rx)
            shade = 0.7 + 0.35 * math.sin(math.pi * u)
            c = tuple(int(clamp(ch * shade / 255) * 255) for ch in stripe)
            off = int(math.sin(u * math.pi * 2) * H2 * 0.02)
            d.line([(x, band_y + off), (x, band_y + off + int(H2 * 0.07))], fill=c)
            c2 = tuple(int(clamp(ch * shade / 255) * 255) for ch in accent)
            d.line([(x, band_y + off + int(H2 * 0.085)), (x, band_y + off + int(H2 * 0.1))], fill=c2)
        # top rim + lid
        d.ellipse([rx, top, W2 - rx, top + int(H2 * 0.1)], fill=(175, 178, 185))
        d.ellipse([rx + int(W2 * 0.05), top + int(H2 * 0.012), W2 - rx - int(W2 * 0.05), top + int(H2 * 0.088)], fill=(205, 208, 214))
        d.rounded_rectangle([int(W2 * 0.42), top + int(H2 * 0.03), int(W2 * 0.62), top + int(H2 * 0.06)], radius=int(W2 * 0.03), fill=(150, 152, 160))
        if drops:
            import random
            r = random.Random(3)
            for _ in range(38):
                x = r.randint(rx + int(W2 * .05), W2 - rx - int(W2 * .05)); y = r.randint(int(H2 * .18), int(H2 * .9))
                rr = r.randint(int(W2 * .008), int(W2 * .02))
                d.ellipse([x - rr, y - rr, x + rr, y + int(rr * 1.4)], fill=(255, 255, 255, 70))
                d.ellipse([x - rr // 3, y - rr // 2, x + rr // 4, y], fill=(255, 255, 255, 170))
    return ss(fn, (w, h))


def draw_burger_meal(w, h):
    def fn(d, s, im):
        W2, H2 = w * s, h * s
        # fries carton (right, behind)
        cx0, cx1 = int(W2 * .58), int(W2 * .92)
        for i in range(11):
            x = cx0 + int((cx1 - cx0) * (0.08 + i * 0.08)); ang = (i - 5) * 0.03
            top = int(H2 * (.12 + (i % 3) * .04))
            d.rounded_rectangle([x, top, x + int(W2 * .035), int(H2 * .55)], radius=int(W2 * .008), fill=(240, 196, 80))
            d.rounded_rectangle([x + int(W2 * .006), top, x + int(W2 * .014), int(H2 * .5)], radius=4, fill=(255, 224, 130))
        d.polygon([(cx0, int(H2 * .38)), (cx1, int(H2 * .38)), (cx1 - int(W2 * .03), int(H2 * .92)), (cx0 + int(W2 * .03), int(H2 * .92))], fill=(214, 58, 48))
        d.polygon([(cx0, int(H2 * .38)), (cx1, int(H2 * .38)), (cx1 - int(W2 * .005), int(H2 * .45)), (cx0 + int(W2 * .005), int(H2 * .45))], fill=(188, 42, 36))
        d.ellipse([int((cx0 + cx1) / 2 - W2 * .06), int(H2 * .55), int((cx0 + cx1) / 2 + W2 * .06), int(H2 * .72)], fill=(250, 210, 90))
        # burger (left, front)
        bx0, bx1 = int(W2 * .06), int(W2 * .64)
        cx = (bx0 + bx1) // 2; bw = bx1 - bx0
        d.rounded_rectangle([bx0 + int(bw * .02), int(H2 * .76), bx1 - int(bw * .02), int(H2 * .93)], radius=int(H2 * .07), fill=(214, 150, 78))
        d.rounded_rectangle([bx0, int(H2 * .62), bx1, int(H2 * .78)], radius=int(H2 * .08), fill=(94, 52, 34))
        # cheese
        d.polygon([(bx0, int(H2 * .6)), (bx1, int(H2 * .6)), (bx1 - int(bw * .05), int(H2 * .67)), (cx + int(bw * .15), int(H2 * .64)), (cx, int(H2 * .72)), (cx - int(bw * .12), int(H2 * .64)), (bx0 + int(bw * .04), int(H2 * .68))], fill=(250, 190, 50))
        # lettuce
        pts = []
        for i in range(25):
            u = i / 24; x = bx0 - int(bw * .02) + int((bw * 1.04) * u)
            pts.append((x, int(H2 * .56) + int(math.sin(u * 30) * H2 * .018)))
        pts += [(bx1, int(H2 * .6)), (bx0, int(H2 * .6))]
        d.polygon(pts, fill=(110, 180, 70))
        # tomato
        d.rounded_rectangle([bx0 + int(bw * .05), int(H2 * .53), bx1 - int(bw * .05), int(H2 * .58)], radius=int(H2 * .02), fill=(226, 72, 60))
        # top bun
        d.chord([bx0, int(H2 * .14), bx1, int(H2 * 1.0)], 180, 360, fill=(222, 156, 80))
        d.chord([bx0 + int(bw * .06), int(H2 * .19), bx1 - int(bw * .25), int(H2 * .75)], 200, 290, fill=(238, 184, 112))
        import random
        r = random.Random(5)
        for _ in range(16):
            x = r.randint(bx0 + int(bw * .15), bx1 - int(bw * .15)); y = r.randint(int(H2 * .27), int(H2 * .44))
            d.ellipse([x, y, x + int(W2 * .012), y + int(W2 * .006)], fill=(250, 236, 200))
    return ss(fn, (w, h))


def draw_controller(w, h, body=(250, 250, 255), detail=(60, 60, 80), only_mask=False):
    def fn(d, s, im):
        W2, H2 = w * s, h * s
        c = (255, 255, 255) if only_mask else body
        d.ellipse([0, int(H2 * .35), int(W2 * .38), H2], fill=c)
        d.ellipse([int(W2 * .62), int(H2 * .35), W2, H2], fill=c)
        d.rounded_rectangle([int(W2 * .06), int(H2 * .05), int(W2 * .94), int(H2 * .72)], radius=int(H2 * .3), fill=c)
        if only_mask:
            return
        dc = detail
        cx, cy, a, b = int(W2 * .24), int(H2 * .38), int(W2 * .028), int(W2 * .085)
        d.rounded_rectangle([cx - b, cy - a, cx + b, cy + a], radius=a // 2, fill=dc)
        d.rounded_rectangle([cx - a, cy - b, cx + a, cy + b], radius=a // 2, fill=dc)
        for (dx, dy, col) in [(0, -1, (90, 200, 140)), (1, 0, (240, 90, 90)), (0, 1, (90, 150, 240)), (-1, 0, (240, 200, 80))]:
            x = int(W2 * .76 + dx * W2 * .055); y = int(H2 * .38 + dy * W2 * .055); r = int(W2 * .03)
            d.ellipse([x - r, y - r, x + r, y + r], fill=col)
        for x in (int(W2 * .38), int(W2 * .62)):
            r = int(W2 * .055); y = int(H2 * .62)
            d.ellipse([x - r, y - r, x + r, y + r], fill=dc)
            d.ellipse([x - int(r * .6), y - int(r * .6), x + int(r * .6), y + int(r * .6)], fill=(90, 90, 110))
    return ss(fn, (w, h))
