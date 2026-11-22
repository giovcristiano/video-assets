"""Rockstar film thumbnails, in the bright second-set manner (make2.py): one big subject, two or three huge words, a tilted label.
  python3 make_rs.py           -> out_rs/R01.jpg ... R10.jpg and out_rs/sheet_rockstar.jpg
  python3 make_rs.py R03 R07   -> only those
Rules kept: faces are the channel owner's photos with the background removed and nothing else (cutout.py); the R* mark is the official
vector; the game art is Rockstar's own (rockstargames.com); every word and number is in the film's fact file (rockstar/script/facts.md):
£1 (+ about $12.3M of debt) for DMA Design, Sept 1999 · $3.79B day-one retail sales (Take-Two's estimate) · $1B in three days (GTA V) ·
90,421,491 YouTube views in 24 hours (Guinness) · 100-hour weeks (what Dan Houser suggested, then clarified) · room M15 · Adults Only (ESRB, 20 Jul 2005)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
import math, re
# helpers copied from make2.py (importing it would build its own designs, which need assets not in this checkout)
def ssh(r, c='#000', n=24): return ', '.join(f'{r * math.cos(2 * math.pi * i / n):.1f}px {r * math.sin(2 * math.pi * i / n):.1f}px 0 {c}' for i in range(n))
def W(s, x=None, y=None, right=None, bottom=None, size=220, c='#fff', sc='#000', sw=9, wd=72, rot=0, align='left', w=None, lh=.86, ls=-.012, dz=12):
    """huge block words: white or yellow, thick black outline, a hard drop"""
    pos = ';'.join(p for p in (f'left:{x}px' if x is not None else '', f'right:{right}px' if right is not None else '', f'top:{y}px' if y is not None else '', f'bottom:{bottom}px' if bottom is not None else '') if p)
    return (f'<div class="l" style="{pos};font-family:Archivo;font-weight:900;font-stretch:{wd}%;font-size:{size}px;line-height:{lh};letter-spacing:{ls}em;color:{c};text-align:{align};white-space:pre;text-transform:uppercase;'
            + (f'width:{w}px;' if w else '') + f'text-shadow:{ssh(sw, sc)}, 0 {sw + dz}px 0 rgba(0,0,0,.5);transform:rotate({rot}deg);transform-origin:50% 50%">{s}</div>')
def rays(cx=640, cy=330, c='rgba(255,255,255,.17)', n=13, rot=4): d = 180 / n; return grad(f'repeating-conic-gradient(from {rot}deg at {cx}px {cy}px, {c} 0deg {d:.2f}deg, rgba(255,255,255,0) {d:.2f}deg {2 * d:.2f}deg)')
def sky(a, b, ang=180): return grad(f'linear-gradient({ang}deg, {a} 0%, {b} 100%)')
def burst(cx, cy, r, c='rgba(255,255,255,.75)'): return f'<div class="l" style="left:{cx - r}px;top:{cy - r}px;width:{2 * r}px;height:{2 * r}px;background:radial-gradient(circle, {c} 0%, rgba(255,255,255,0) 66%)"></div>'
def _out(ow, oc): return ' '.join(f'drop-shadow({ow * math.cos(k * math.pi / 4):.1f}px {ow * math.sin(k * math.pi / 4):.1f}px 0 {oc})' for k in range(8)) if ow else ''
def F(name, cx=640, h=770, bottom=-14, ow=7, oc='#fff', flip=False, b=1.06, sat=1.2, con=1.1, rot=0, ext='png'):
    """a cut-out (a face, an object) as a sticker: white outline, hard shadow; colour graded as a whole, never retouched"""
    im = Image.open(f'{ROOT}/assets/{name}.{ext}'); w = round(h * im.width / im.height); x = round(cx - w / 2)
    return f'<img class="l" src="{A}/{name}.{ext}" style="left:{x}px;bottom:{bottom}px;height:{h}px;width:{w}px;filter:brightness({b}) saturate({sat}) contrast({con}) {_out(ow, oc)} drop-shadow(0 14px 22px rgba(0,0,0,.55));transform:scaleX({-1 if flip else 1}) rotate({rot}deg)">'
def band(src, top, h, pos='50% 80%', sat=1.5, b=1.1, zoom=1.0, fade=True):
    m = '-webkit-mask-image:linear-gradient(180deg, transparent 0%, #000 34%);mask-image:linear-gradient(180deg, transparent 0%, #000 34%);' if fade else ''
    return f'<div class="l" style="left:0;top:{top}px;width:1280px;height:{h}px;overflow:hidden;{m}"><img src="{A}/{src}" style="width:1280px;height:{h}px;object-fit:cover;object-position:{pos};filter:saturate({sat}) brightness({b});transform:scale({zoom})"></div>'
def lab(s, x=None, y=None, right=None, bottom=None, size=62, c='#fff', bgc='#e3120b', rot=-4, wd=76):
    pos = ';'.join(p for p in (f'left:{x}px' if x is not None else '', f'right:{right}px' if right is not None else '', f'top:{y}px' if y is not None else '', f'bottom:{bottom}px' if bottom is not None else '') if p)
    return (f'<div class="l" style="{pos};background:{bgc};color:{c};font-family:Archivo;font-weight:900;font-stretch:{wd}%;font-size:{size}px;line-height:1;padding:11px 24px 8px;text-transform:uppercase;white-space:pre;'
            f'letter-spacing:.005em;transform:rotate({rot}deg);border:5px solid #000;box-shadow:8px 9px 0 #000">{s}</div>')
def L(name, cx, y, h, c='#fff', ow=6, oc='#000', w=1280):
    """the company's real logo file, big, with a sticker outline"""
    raw = open(f'{ROOT}/assets/{name}.svg').read(); m = re.search(r'<svg[^>]*?viewBox="([^"]+)"[^>]*>(.*)</svg>', raw, re.S); vb, inner = m.group(1), re.sub(r'<title>.*?</title>', '', m.group(2))
    return f'<div class="l" style="left:{cx - w / 2}px;top:{y}px;width:{w}px"><svg class="lg" viewBox="{vb}" xmlns="http://www.w3.org/2000/svg" style="height:{h}px;fill:{c};display:block;margin:0 auto;filter:{_out(ow, oc)} drop-shadow(0 12px 0 rgba(0,0,0,.45))">{inner}</svg></div>'
def warn(x, y, s=130): return f'<svg class="l" style="left:{x}px;top:{y}px" width="{s}" height="{s}" viewBox="0 0 100 100"><path d="M50 8 L95 88 L5 88 Z" fill="#ffd60a" stroke="#000" stroke-width="7" stroke-linejoin="round"/><rect x="45" y="34" width="10" height="30" rx="3" fill="#000"/><circle cx="50" cy="75" r="6" fill="#000"/></svg>'
def jag(x=640, c='#fff', w=16, k=26): return svg(f'<polyline points="{" ".join(f"{x + (k if i % 2 else -k)},{i * 60 - 30}" for i in range(15))}" fill="none" stroke="#000" stroke-width="{w + 10}" stroke-linejoin="miter"/><polyline points="{" ".join(f"{x + (k if i % 2 else -k)},{i * 60 - 30}" for i in range(15))}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="miter"/>')
def half(x, w, css): return box(x, 0, w, 720, css)
def pile(items, y=560):
    """real hardware heaped along the bottom: (name, centre x, height, rotation)"""
    return ''.join(F(n, cx=cx, h=h, bottom=720 - y - h + 40, ow=4, rot=r, sat=1.35, con=1.12) for n, cx, h, r in items)
YE, RE, GR = '#ffe21a', '#e3120b', '#76b900'
VIG = grad('radial-gradient(ellipse 85% 85% at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,0,0,.5) 100%)')

# ------------------------------------------------------------------ SpaceX: deep-space blue against engine fire


RY, PK, PU = '#fcaf17', '#ff3d9a', '#5b2bd6'          # Rockstar yellow, the GTA VI sunset pink and purple
R = {}
R['R01'] = half(0, 640, 'background:linear-gradient(180deg,#3a3a3a,#0d0d0d)') + half(640, 640, f'background:url({A}/r_vi_poster.jpg) 50% 30%/cover;filter:saturate(1.5) brightness(1.05)') + jag(c=RY) \
    + W('£1', x=20, y=40, size=300, w=560, align='center', c='#fff', sw=12) + W('$3.79B', right=10, y=60, size=190, w=620, align='center', c=RY, sw=11) + F('rs_sam', cx=640, h=520, bottom=-30) \
    + lab('1999', x=150, y=400, size=64, bgc='#000', rot=-4) + lab('day one, 2026', right=70, y=330, size=56, bgc=RY, c='#000', rot=4)
R['R02'] = bg('r_vi_poster.jpg', pos='50% 35%', b=1.05, sat=1.6, zoom=1.08) + grad('linear-gradient(180deg, rgba(40,0,60,.55) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,.55) 100%)') \
    + W('$3.79B', x=0, y=40, size=330, w=1280, align='center', c=RY, sw=13) + lab('in one day', x=440, y=470, size=92, bgc='#000', rot=-4) + L('si-rockstar', 1150, 600, 90, c=RY, ow=5, w=200)
R['R03'] = bg('r_vi_trailer1.jpg', pos='50% 40%', b=.8, sat=1.5, zoom=1.12) + grad('linear-gradient(90deg, rgba(0,0,0,.8) 0%, rgba(0,0,0,.15) 65%)') \
    + W('leaked', x=40, y=60, size=250, c=RE, sw=12) + lab('hacked from a hotel room', x=50, y=360, size=66, rot=-3) + lab('room M15', x=60, y=500, size=64, bgc=RY, c='#000', rot=2)
R['R04'] = band('r_gta1_street.jpg', 0, 720, pos='50% 50%', sat=1.4, b=.9, fade=False) + grad('linear-gradient(90deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,.25) 70%)') \
    + W('outrage', x=30, y=60, size=200, c='#fff', sw=11) + lab('was the marketing', x=40, y=300, size=70, bgc=RE, rot=-3) + F('rs_clifford', cx=1010, h=640, bottom=-40)
R['R05'] = bg('r_sa_shot3.jpg', pos='50% 50%', b=.95, sat=1.6, zoom=1.15) + grad('linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,.6) 100%)') \
    + W('hidden', x=0, y=30, size=220, w=1280, align='center', c='#fff', sw=11) + W('on the disc', x=0, y=250, size=150, w=1280, align='center', c=RY, sw=10) + lab('adults only', x=470, y=520, size=78, bgc=RE, rot=-4)
R['R06'] = sky('#2a0d4a', '#0a0414') + burst(900, 360, 520, f'rgba(255,61,154,.55)') + rays(cx=900, cy=360, c='rgba(255,255,255,.08)') \
    + W('100', x=30, y=40, size=330, c=RY, sw=13) + W('hours', x=40, y=330, size=170, sw=10) + lab('a week?', x=50, y=540, size=80, bgc='#000', rot=-4) + F('rs_dan_now', cx=930, h=660, bottom=-60)
R['R07'] = bg('r_v_city1.jpg', pos='50% 50%', b=1.05, sat=1.6, zoom=1.1) + grad('linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,.6) 100%)') \
    + W('$1B', x=0, y=40, size=380, w=1280, align='center', c='#3fd26b', sw=13) + lab('in 3 days', x=470, y=480, size=96, bgc='#000', rot=-4)
R['R08'] = bg('r_vi_leonida.jpg', pos='50% 40%', b=1.0, sat=1.6, zoom=1.08) + grad(f'linear-gradient(180deg, rgba(91,43,214,.45) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,.6) 100%)') \
    + W('90M', x=0, y=30, size=360, w=1280, align='center', c='#fff', sw=13) + lab('views in 24 hours', x=330, y=470, size=78, bgc=PK, rot=-3)
R['R09'] = half(0, 640, f'background:url({A}/r_gta1_chase.jpg) 50% 50%/cover;filter:saturate(1.4)') + half(640, 640, f'background:url({A}/r_vi_launch.jpg) 50% 40%/cover;filter:saturate(1.5)') + jag(c=RY) \
    + W('1997', x=20, y=30, size=180, w=600, align='center') + W('2026', right=20, y=30, size=180, w=600, align='center', c=RY) + L('si-rockstar', 640, 470, 190, c=RY, ow=8, w=400)
R['R10'] = sky(RY, '#e08a00') + rays(c='rgba(255,255,255,.28)') + W('two', x=0, y=20, size=170, w=1280, align='center', c='#000', sc='#fff', sw=8) + W('brothers', x=0, y=170, size=150, w=1280, align='center', c='#fff', sw=10) \
    + F('rs_sam', cx=420, h=430, bottom=-10) + F('rs_dan_now', cx=880, h=470, bottom=-40) + lab('from London', x=455, y=575, size=72, bgc='#000', rot=-3)
ALL = R

def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_rs', exist_ok=True); os.makedirs(f'{ROOT}/out_rs', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_rs/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_rs/{i}.png')
            Image.open(f'{ROOT}/out_rs/{i}.png').convert('RGB').save(f'{ROOT}/out_rs/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_rs/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_rs/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 5 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_rs/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_rs/sheet_rockstar.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
