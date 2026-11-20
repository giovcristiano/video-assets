"""Thumbnails, second set, in the manner of Magnates Media: a full frame of saturated colour, ONE giant subject in the centre (a face, the logo, a product),
the company's name or two huge words BEHIND the head, a tilted label block, sunburst rays, real fire / real hardware along the bottom. Two or three words at most.
  python3 make2.py            -> out2/<ID>.jpg for all 30, out2/sheet_<film>.jpg
  python3 make2.py S03 N01    -> only those
Kept from make.py: faces are real photographs (background removed, nothing else: no repainting, no glowing eyes); logos are the companies' real files;
every word and number is in the film's fact file. What Magnates does that is NOT done here: repainted faces and invented piles of cash."""
import sys, os, math, re
from PIL import Image
import make as M
from make import bg, grad, glow, box, svg, arrow, xmark, A, ROOT, CSS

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
FIRE = burst(640, 840, 620, 'rgba(255,120,0,.95)') + burst(640, 800, 300, 'rgba(255,230,120,.9)')      # engine glow along the bottom (a real fire photograph would be better: none in the pack is close enough)

# ------------------------------------------------------------------ SpaceX: deep-space blue against engine fire
S = {}
S['S01'] = sky('#0b3fd6', '#03102e') + rays(c='rgba(120,180,255,.2)') + FIRE + L('si-spacexword', 640, 44, 150) + F('musk14', cx=640, h=700, bottom=-70) + lab('3 failures', x=40, y=520, size=74, rot=-5) + lab('$1.75 trillion', right=40, y=536, size=66, bgc=YE, c='#000', rot=4)
S['S02'] = sky('#ff7a00', '#b01700') + rays(c='rgba(255,230,120,.24)') + W('one', x=40, y=146, size=196) + W('left', x=850, y=146, size=196, c=YE) + F('musk18', cx=640, h=700) \
    + svg(xmark(110, 590, 44, c='#fff', w=20) + xmark(230, 590, 44, c='#fff', w=20) + xmark(350, 590, 44, c='#fff', w=20)) + lab('rocket no. 4', right=44, y=560, size=62, bgc='#000', rot=3)
S['S03'] = bg('s_fh_liftoff.jpg', pos='60% 60%', b=1.12, sat=1.7, zoom=1.12) + grad('linear-gradient(180deg, rgba(0,20,80,.45) 0%, rgba(0,0,0,0) 55%)') + W('$1.75T', x=0, y=60, size=360, w=1280, align='center', c=YE, sw=12) + lab('2008: 0 for 3', x=60, y=560, size=72, rot=-4) + L('si-spacexword', 950, 590, 62, ow=5)
S['S04'] = bg('s_moonset.jpg', pos='50% 70%', b=1.15, sat=1.7, zoom=1.1) + sky('rgba(0,10,60,.55)', 'rgba(0,0,0,0)') + W('80%', x=20, y=40, size=400, w=760, align='center', sw=12) + F('musk19', cx=1010, h=740, bottom=-100) + lab('of everything launched to orbit', x=50, y=560, size=50, bgc=YE, c='#000', rot=-3)
S['S05'] = sky('#ffd21a', '#f08a00') + rays(c='rgba(255,255,255,.3)') + W('first', x=20, y=110, size=250, w=520, align='center', c='#fff') + F('musk14w', cx=830, h=560, bottom=150) \
    + W('trillionaire', x=0, y=470, size=178, w=1280, align='center', c='#fff', sw=10) + lab('$1,000,000,000,000', x=60, y=360, size=46, bgc='#000', rot=-3)
S['S06'] = sky('#1a0500', '#000') + f'<img class="l" src="{A}/s_mars_big.jpg" style="left:520px;top:-150px;width:1020px;height:1020px;object-fit:cover;filter:saturate(1.6) contrast(1.1) brightness(1.1)">' + grad('linear-gradient(90deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,0) 55%)') \
    + W('1,000,000', x=40, y=60, size=230, sw=10) + W('on mars', x=44, y=270, size=190, c='#ff6a1a', sw=10) + F('musk14', cx=1010, h=560, bottom=-90) + lab("or he doesn't get paid", x=50, y=560, size=58, bgc=YE, c='#000', rot=-3)
S['S07'] = bg('s_booster_lz.jpg', pos='60% 45%', b=.95, sat=1.7, zoom=1.12) + grad('linear-gradient(90deg, rgba(0,10,50,.8) 0%, rgba(0,0,0,.1) 62%)') + W('530', x=40, y=40, size=400, sw=12, c=YE) + W('landings', x=48, y=390, size=170, sw=10) + lab('they used to throw these away', x=50, y=600, size=46, rot=-2)
S['S08'] = half(0, 640, 'background:linear-gradient(180deg,#ff2a1a,#7a0500)') + half(640, 640, 'background:linear-gradient(180deg,#19c544,#04561a)') + rays(c='rgba(255,255,255,.12)') + jag() + W('2008', x=20, y=40, size=170, w=560, align='center') + W('0 for 3', x=20, y=230, size=140, w=420, align='center', c=YE) \
    + W('2026', right=20, y=40, size=170, w=560, align='center') + W('$1.75T', right=10, y=230, size=140, w=420, align='center', c=YE) + F('musk14', cx=640, h=640, bottom=-95)
S['S09'] = bg('s_night_bosporus.jpg', pos='50% 85%', b=1.5, sat=1.8, zoom=1.2) + sky('rgba(0,20,90,.6)', 'rgba(0,0,0,0)') + W("it's not", x=40, y=50, size=190) + W('the rockets', x=40, y=240, size=150, c=YE) + F('musk18', cx=1050, h=560) + lab('starlink: $11.4B a year', x=50, y=560, size=60, rot=-3)
S['S10'] = sky('#000', '#0a1a4a') + burst(640, 300, 520, 'rgba(90,150,255,.55)') + FIRE + L('si-spacex', 640, 30, 330, c='#fff', ow=0) + F('musk19', cx=640, h=720, bottom=-100) + lab('$1.75T', x=60, y=500, size=110, bgc=YE, c='#000', rot=-6) + lab('from 3 failures', right=50, y=560, size=60, rot=4)

# ------------------------------------------------------------------ Nvidia: its green, with real boards heaped along the bottom
N = {}
CARDS = pile([('o_gf256', 150, 250, -14), ('o_riva', 420, 230, 9), ('o_gf256', 880, 240, 12), ('o_riva', 1140, 250, -10)])
N['N01'] = sky('#8fe000', '#2c7a00') + rays(c='rgba(255,255,255,.2)') + W('30', x=10, y=60, size=320, w=400, align='center') + W('days', x=868, y=124, size=172, c=YE) + CARDS + F('jensen1', cx=640, h=820, bottom=-170) + lab('from dead', x=70, y=560, size=84, rot=-5)
N['N02'] = sky('#ffe11a', '#ff9d00') + rays(c='rgba(255,255,255,.3)') + F('o_dennys', cx=380, h=440, bottom=250, ow=8, rot=-6) + F('jensen2', cx=900, h=740) + lab('$5,000,000,000,000 later', x=40, y=590, size=58, bgc='#000', rot=-2)
N['N03'] = sky('#0c1f00', '#000') + burst(640, 330, 560, 'rgba(140,230,0,.7)') + rays(c='rgba(160,255,0,.14)') + F('o_die', cx=640, h=430, bottom=90, ow=8, rot=-4, sat=1.5) + W('$5T', x=0, y=6, size=300, w=1280, align='center', c='#fff', sw=12) + lab('the first company ever', x=330, y=616, size=62, bgc=GR, c='#000', rot=-2)
N['N04'] = half(0, 640, 'background:linear-gradient(180deg,#ffd21a,#f07a00)') + half(640, 640, 'background:linear-gradient(180deg,#8fe000,#1f6a00)') + rays(c='rgba(255,255,255,.14)') + jag() + F('o_dennys', cx=250, h=260, bottom=250, ow=6, rot=-8) + W('1992', x=20, y=30, size=170, w=560, align='center') \
    + W('2025', right=20, y=30, size=170, w=560, align='center') + W('$5T', right=30, y=220, size=280, w=440, align='center', c=YE) + F('jensen2', cx=640, h=560) + lab('a booth', x=60, y=590, size=70, bgc='#000', rot=-4)
N['N05'] = sky('#1463ff', '#061a66') + rays(c='rgba(255,255,255,.16)') + F('o_dreamcast', cx=640, h=470, bottom=40, ow=8, rot=-5, sat=1.1) + W("sega's $5M", x=0, y=30, size=210, w=1280, align='center') + lab('lifeline', x=470, y=250, size=110, bgc='#ff6a00', rot=-5) + L('si-nvidia', 1130, 540, 130, c=GR, ow=5, w=260)
N['N06'] = bg('n_dennys.jpg', pos='20% 50%', b=1.15, sat=1.5, zoom=1.2) + grad('linear-gradient(270deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,.2) 60%, rgba(0,0,0,0) 100%)') + F('jensen1', cx=930, h=900, bottom=-200) + W('dishwasher', x=30, y=470, size=150, c=YE) + lab('then: a $5 trillion company', x=40, y=630, size=46, bgc=GR, c='#000', rot=-2)
N['N07'] = half(0, 640, f'background:url({A}/n_capitol.jpg) 50% 40%/cover;filter:saturate(1.7) brightness(.95)') + half(640, 640, 'background:linear-gradient(180deg,#8fe000,#1f6a00)') + jag() + W('washington', x=0, y=40, size=98, w=640, align='center') + W('nvidia', right=0, y=30, size=150, w=640, align='center', c='#fff') \
    + F('jensen2', cx=940, h=560) + f'<div class="l" style="left:560px;top:270px;width:160px;height:160px;border-radius:50%;background:{RE};border:8px solid #000;box-shadow:8px 9px 0 #000;font-family:Archivo;font-weight:900;font-size:88px;line-height:150px;text-align:center;color:#fff">VS</div>'
N['N08'] = bg('n_riva128.jpg', pos='50% 45%', b=1.05, sat=1.6, zoom=1.25) + grad('linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,.6) 100%)') + W('one month', x=0, y=24, size=200, w=1280, align='center') + W('of cash left', x=0, y=520, size=170, w=1280, align='center', c=YE) + lab('this chip saved them', right=40, y=400, size=52, rot=5)
N['N09'] = sky('#8fe000', '#2c7a00') + rays(cx=1100, cy=120, c='rgba(255,255,255,.2)') + svg('<polyline points="40,650 300,620 520,560 720,460 900,310 1060,170 1230,60" fill="none" stroke="#000" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><polyline points="40,650 300,620 520,560 720,460 900,310 1060,170 1230,60" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>') \
    + F('jensen1', cx=300, h=860, bottom=-200) + W('$1T', x=560, y=470, size=130) + W('$5T', right=120, y=190, size=300, c=YE, sw=12) + lab('in 29 months', right=60, y=560, size=70, bgc='#000', rot=-3)
N['N10'] = sky('#141414', '#000') + burst(640, 300, 560, 'rgba(118,185,0,.75)') + rays(c='rgba(160,255,0,.12)') + W('70', x=20, y=60, size=380, w=440, align='center') + W('2', right=40, y=60, size=380, w=400, align='center', c=YE) + pile([('o_riva', 130, 210, -16), ('o_gf256', 360, 220, 8), ('o_riva', 250, 200, 20), ('o_gf256', 930, 230, -9), ('o_riva', 1150, 230, 14)]) \
    + F('jensen2', cx=640, h=740) + lab('startups', x=90, y=410, size=64, rot=-5) + lab('survived', right=90, y=410, size=64, bgc=GR, c='#000', rot=5)

# ------------------------------------------------------------------ Anthropic: clay orange and cream
AN = {}; CL, CR = '#e06a3a', '#f4efe2'
AN['A01'] = sky('#ff8a4a', '#b8431a') + rays(c='rgba(255,240,210,.22)') + W('they', x=14, y=120, size=200, w=400, align='center', c=CR) + W('quit', right=20, y=120, size=200, w=400, align='center', c=YE) + F('dario', cx=640, h=700) + lab('openai', x=60, y=470, size=80, bgc='#000', rot=-5) + lab('then raised $81 billion', right=30, y=590, size=50, bgc=CR, c='#000', rot=3)
AN['A02'] = half(0, 640, 'background:linear-gradient(180deg,#19b88f,#06463a)') + half(640, 640, 'background:linear-gradient(180deg,#ff8a4a,#a83c16)') + rays(c='rgba(255,255,255,.12)') + jag() + L('openai', 300, 30, 150, w=300) + L('claude', 980, 30, 150, c=CR, w=300) + F('altman', cx=310, h=560) + F('dario', cx=980, h=600) \
    + W('the walkout', x=0, y=560, size=150, w=1280, align='center', c=YE, sw=10)
AN['A03'] = sky('#1463ff', '#061a66') + rays(c='rgba(255,255,255,.16)') + W('$500M', right=20, y=60, size=250, w=700, align='center', c=YE, sw=11) + W('bet', right=20, y=290, size=250, w=700, align='center') + F('sbf', cx=330, h=760) + lab('ftx sold it for $1.3B', right=50, y=570, size=56, rot=3)
AN['A04'] = bg('a_P10_1.jpg', pos='50% 50%', b=1.0, sat=1.6, zoom=1.15) + grad('linear-gradient(180deg, rgba(120,0,0,.55) 0%, rgba(0,0,0,.1) 60%, rgba(0,0,0,.5) 100%)') + W('no.', x=0, y=20, size=470, w=1280, align='center', c='#fff', sw=14) + F('hegseth', cx=250, h=560) + F('dario', cx=1040, h=580) + lab('they told the pentagon', x=396, y=610, size=50, bgc=RE, rot=-2)
AN['A05'] = sky('#141413', '#3a1a0c') + burst(640, 330, 620, 'rgba(255,138,74,.85)') + rays(c='rgba(255,220,180,.14)') + W('$81B', x=0, y=70, size=440, w=1280, align='center', c=YE, sw=14) + lab('in one night', x=420, y=540, size=90, bgc=CL, c='#fff', rot=-3) + L('claude', 150, 500, 170, c=CR, ow=6, w=240) + L('anthropic', 1130, 520, 130, c=CR, ow=6, w=240)
AN['A06'] = bg('a_P11_3.jpg', pos='50% 60%', b=1.05, sat=1.55, zoom=1.12) + grad('linear-gradient(90deg, rgba(0,0,0,0) 30%, rgba(0,0,0,.6) 100%)') + F('trump', cx=330, h=740) + W('blacklisted', right=10, y=80, size=104, w=620, align='center') + W('then #1', right=10, y=220, size=170, w=620, align='center', c=YE, sw=11) + L('claude', 960, 460, 210, c=CL, ow=7, oc='#fff', w=300)
AN['A07'] = sky('#ff8a4a', '#b8431a') + rays(c='rgba(255,240,210,.22)') + burst(880, 330, 380, 'rgba(255,255,255,.5)') + L('claude', 900, 100, 480, c=CR, ow=8, w=600) + W('12×', x=20, y=60, size=400, sw=13, c='#fff') + W('in one year', x=40, y=430, size=120, c=YE) + lab('$1.4B → $17B a quarter', x=40, y=600, size=52, bgc='#000', rot=-2)
AN['A08'] = sky('#141413', '#3a1a0c') + burst(880, 330, 520, 'rgba(255,138,74,.7)') + W('7', x=30, y=10, size=560, c=YE, sw=14) + W('walked out', x=330, y=120, size=130) + F('dario2', cx=930, h=520) + L('openai', 420, 300, 110, w=200) + lab('of openai', x=530, y=320, size=74, bgc=RE, rot=-3)
AN['A09'] = half(0, 640, 'background:linear-gradient(180deg,#3a3a38,#0c0c0b)') + half(640, 640, 'background:linear-gradient(180deg,#ff8a4a,#a83c16)') + rays(c='rgba(255,255,255,.1)') + jag() + W('2021', x=20, y=40, size=170, w=600, align='center') + W('7 people', x=20, y=250, size=150, w=600, align='center', c=CR) \
    + W('2026', right=20, y=40, size=170, w=600, align='center') + W('$965B', right=20, y=240, size=200, w=600, align='center', c=YE, sw=11) + L('anthropic', 640, 600, 60, c='#fff', ow=5)
AN['A10'] = sky('#ff8a4a', '#b8431a') + rays(c='rgba(255,240,210,.22)') + L('anthropic', 230, 120, 230, c=CR, ow=7, w=360) + F('dario', cx=640, h=660) + lab('$965B', x=50, y=480, size=120, bgc=YE, c='#000', rot=-6) + L('claude', 1080, 430, 220, c=CR, ow=7, w=300)

ALL = {**AN, **N, **S}
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html2', exist_ok=True); os.makedirs(f'{ROOT}/out2', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html2/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out2/{i}.png')
            Image.open(f'{ROOT}/out2/{i}.png').convert('RGB').save(f'{ROOT}/out2/{i}.jpg', quality=92); os.remove(f'{ROOT}/out2/{i}.png'); print('thumb', i)
        b.close()
def sheets():
    from PIL import ImageDraw, ImageFont
    for key, name in (('A', 'anthropic'), ('N', 'nvidia'), ('S', 'spacex')):
        ids = sorted(k for k in ALL if k[0] == key and os.path.exists(f'{ROOT}/out2/{k}.jpg'))
        if not ids: continue
        Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 5 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
        for n, i in enumerate(ids):
            im = Image.open(f'{ROOT}/out2/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(255, 220, 0)); d.text((x + 8, y + 8), i, fill=(0, 0, 0), font=ImageFont.load_default(size=22))
        sh.save(f'{ROOT}/out2/sheet_{name}.jpg', quality=90); print('sheet', name, len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheets()
