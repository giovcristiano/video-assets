"""Thumbnails for the Tycoon Media documentaries: 10 per film, 1280 x 720, drawn as HTML and photographed with the pre-installed Chromium.
  python3 make.py            -> out/<ID>.jpg for every thumbnail, out/sheet_<film>.jpg (the ten side by side, numbered)
  python3 make.py S03 N01    -> only those
Rules kept here:
  - a face is always a real photograph supplied by the channel owner, cut out with cutout.py; nothing about the face is generated or altered
  - a logo is always the company's real mark from a file (assets/*.svg), never redrawn
  - every word and number on a thumbnail is in the film's fact file; no claim the film does not make
  - each film's thumbnails use that company's own type and colours (SpaceX: D-DIN, black and white; Nvidia: black and its green; Anthropic: warm black, clay, a serif)"""
import sys, os, html as _h
from PIL import Image
ROOT = os.path.dirname(os.path.abspath(__file__)); A = f'file://{ROOT}/assets'
CSS = f"""
@font-face {{ font-family: DDIN; src: url({A}/fonts/D-DIN-Bold.woff2); font-weight: 700; }}
@font-face {{ font-family: DDIN; src: url({A}/fonts/D-DIN.woff2); font-weight: 400; }}
@font-face {{ font-family: Archivo; src: url({A}/fonts/archivo.woff2); font-weight: 100 900; font-stretch: 62% 125%; }}
@font-face {{ font-family: Fraunces; src: url({A}/fonts/fraunces.woff2); font-weight: 100 900; }}
@font-face {{ font-family: Inter; src: url({A}/fonts/inter.woff2); font-weight: 100 900; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{ width: 1280px; height: 720px; overflow: hidden; background: #000; }}
.f {{ position: absolute; left: 0; top: 0; width: 1280px; height: 720px; overflow: hidden; }}
.l {{ position: absolute; }}
b {{ font-weight: inherit; }}
"""
FONT = {'din': ("DDIN", 700, None), 'archivo': ("Archivo", 900, 78), 'archivow': ("Archivo", 900, 100), 'fraunces': ("Fraunces", 800, None), 'inter': ("Inter", 900, None)}
def bg(src=None, pos='50% 50%', b=.55, sat=1.0, blur=0, zoom=1.0, color='#000', flip=False):
    if not src: return f'<div class="f" style="background:{color}"></div>'
    return f'<div class="f" style="background:{color}"><img src="{A}/{src}" style="width:1280px;height:720px;object-fit:cover;object-position:{pos};filter:brightness({b}) saturate({sat}) blur({blur}px);transform:scale({zoom}) scaleX({-1 if flip else 1})"></div>'
def grad(css): return f'<div class="f" style="background:{css}"></div>'
def glow(x, y, r, c, a=.55): return f'<div class="l" style="left:{x - r}px;top:{y - r}px;width:{2 * r}px;height:{2 * r}px;background:radial-gradient(circle, {c} 0%, transparent 68%);opacity:{a}"></div>'
def cut(name, x=None, right=None, bottom=-12, h=760, flip=False, rim='#ffffff', rimw=3, glowc=None, b=1.04, sat=1.06, con=1.06):
    im = Image.open(f'{ROOT}/assets/{name}.png'); w = round(h * im.width / im.height); pos = f'left:{x}px' if x is not None else f'right:{right}px'
    fx = f'brightness({b}) saturate({sat}) contrast({con})' + (f' drop-shadow(0 0 {rimw}px {rim}) drop-shadow(0 0 1px {rim})' if rim else '') + (f' drop-shadow(0 0 46px {glowc})' if glowc else '') + ' drop-shadow(0 24px 40px rgba(0,0,0,.6))'
    return f'<img class="l" src="{A}/{name}.png" style="{pos};bottom:{bottom}px;height:{h}px;width:{w}px;filter:{fx};transform:scaleX({-1 if flip else 1})">'
def txt(s, x=None, y=None, right=None, bottom=None, size=150, c='#fff', font='archivo', ls=None, lh=.9, align='left', rot=0, up=True, sh='0 6px 0 rgba(0,0,0,.55), 0 14px 46px rgba(0,0,0,.85)', w=None, weight=None, origin='0 0'):
    fam, wt, wd = FONT[font]; pos = ';'.join(p for p in (f'left:{x}px' if x is not None else '', f'right:{right}px' if right is not None else '', f'top:{y}px' if y is not None else '', f'bottom:{bottom}px' if bottom is not None else '') if p)
    ls = ls if ls is not None else (.035 if font == 'din' else -.012 if font in ('archivo', 'archivow', 'inter') else -.02)
    return (f'<div class="l" style="{pos};font-family:{fam};font-weight:{weight or wt};' + (f'font-stretch:{wd}%;' if wd else '') + f'font-size:{size}px;line-height:{lh};letter-spacing:{ls}em;color:{c};text-align:{align};white-space:pre;'
            + (f'width:{w}px;' if w else '') + ('text-transform:uppercase;' if up else '') + f'text-shadow:{sh};transform:rotate({rot}deg);transform-origin:{origin}">{s}</div>')
def logo(name, x=None, y=None, h=80, c='#fff', right=None, bottom=None, w=None, sh=True):
    import re; raw = open(f'{ROOT}/assets/{name}.svg').read(); m = re.search(r'<svg[^>]*?viewBox="([^"]+)"[^>]*>(.*)</svg>', raw, re.S); vb, inner = m.group(1), re.sub(r'<title>.*?</title>', '', m.group(2))
    pos = ';'.join(q for q in (f'left:{x}px' if x is not None else '', f'right:{right}px' if right is not None else '', f'top:{y}px' if y is not None else '', f'bottom:{bottom}px' if bottom is not None else '') if q)
    el = f'<svg class="lg" viewBox="{vb}" xmlns="http://www.w3.org/2000/svg" style="height:{h}px;fill:{c};display:block;margin:0 auto;' + ('filter:drop-shadow(0 10px 26px rgba(0,0,0,.75));' if sh else '') + f'">{inner}</svg>'
    return f'<div class="l" style="{pos};' + (f'width:{w}px;' if w else '') + f'">{el}</div>'
def box(x, y, w, h, css): return f'<div class="l" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;{css}"></div>'
def svg(inner): return f'<svg class="f" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">{inner}</svg>'
def arrow(x1, y1, x2, y2, c='#ff3b30', w=16, head=44):
    import math; a = math.atan2(y2 - y1, x2 - x1); bx, by = x2 - head * math.cos(a), y2 - head * math.sin(a); px, py = -math.sin(a) * head * .55, math.cos(a) * head * .55
    return f'<line x1="{x1}" y1="{y1}" x2="{bx}" y2="{by}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/><polygon points="{x2},{y2} {bx + px},{by + py} {bx - px},{by - py}" fill="{c}"/>'
def xmark(x, y, r=44, c='#ff3b30', w=18): return f'<path d="M{x - r},{y - r} L{x + r},{y + r} M{x + r},{y - r} L{x - r},{y + r}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
def tag(s, x, y, size=44, c='#000', bgc='#fff', font='archivo', rot=0, pad='8px 20px 6px'):
    fam, wt, wd = FONT[font]
    return f'<div class="l" style="left:{x}px;top:{y}px;background:{bgc};color:{c};font-family:{fam};font-weight:{wt};' + (f'font-stretch:{wd}%;' if wd else '') + f'font-size:{size}px;line-height:1.05;padding:{pad};text-transform:uppercase;letter-spacing:.01em;white-space:pre;transform:rotate({rot}deg);box-shadow:0 12px 34px rgba(0,0,0,.6)">{s}</div>'
VIG = grad('radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,.62) 100%)')

# ------------------------------------------------------------------ SpaceX: D-DIN, black and white, one hot accent (engine orange)
OR, RD = '#ff6a1a', '#ff3b30'; S = {}
S['S01'] = bg('s_fh_liftoff.jpg', pos='50% 30%', b=.62, zoom=1.08) + grad('linear-gradient(90deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.55) 46%, rgba(0,0,0,0) 78%)') + cut('musk14', right=-110, h=740, glowc='rgba(255,106,26,.55)') \
    + txt('3 failures.', x=56, y=96, size=128, font='din') + txt(f'<b style="color:{OR}">$1.75T</b>', x=50, y=230, size=290, font='din', ls=-.01) + logo('si-spacexword', x=60, y=590, h=58)
S['S02'] = bg(color='#000') + glow(980, 380, 520, 'rgba(255,255,255,.18)') + cut('musk18', x=-20, h=760, rim='#fff', glowc='rgba(255,255,255,.25)') \
    + svg(xmark(680, 170, 50) + xmark(840, 170, 50) + xmark(1000, 170, 50) + '<circle cx="1160" cy="170" r="52" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="20 16"/>') \
    + txt('One rocket', x=612, y=300, size=112, font='din') + txt(f'<b style="color:{OR}">left.</b>', x=606, y=410, size=250, font='din')
S['S03'] = bg('s_fh_liftoff.jpg', pos='50% 35%', b=1.0, zoom=1.05, flip=True) + grad('linear-gradient(90deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.62) 52%, rgba(0,0,0,0) 100%)') \
    + txt('$1.75T', x=50, y=190, size=330, font='din', ls=-.01) + tag('2008: 0 for 3', 60, 80, size=58, c='#fff', bgc=RD, font='din') + logo('si-spacexword', x=62, y=580, h=70)
S['S04'] = bg('s_limb_sunset.jpg', pos='50% 70%', b=.9, zoom=1.1) + grad('linear-gradient(180deg, rgba(0,0,0,.75) 0%, rgba(0,0,0,.1) 55%, rgba(0,0,0,.6) 100%)') + cut('musk19', right=-70, h=640, glowc='rgba(120,180,255,.45)') \
    + txt('80%', x=44, y=50, size=380, font='din', ls=-.02) + txt('of everything\nlaunched to orbit', x=62, y=470, size=74, font='din', lh=1.02)
S['S05'] = bg(color='#050505') + glow(360, 320, 560, 'rgba(255,200,80,.22)') + cut('musk14w', right=-20, h=780, glowc='rgba(255,200,80,.4)') \
    + txt('The first', x=56, y=110, size=120, font='din') + txt('<b style="color:#ffd24a">trillionaire</b>', x=56, y=232, size=128, font='din') + txt('$1,000,000,000,000', x=60, y=440, size=66, font='din', c='#d9dbde', ls=.06) + logo('si-spacex', x=60, y=560, h=110)
S['S06'] = bg('s_mars_hubble.jpg', pos='50% 50%', b=1.0, zoom=1.0, color='#000') + grad('linear-gradient(90deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.35) 55%, rgba(0,0,0,0) 100%)') \
    + txt('1,000,000', x=50, y=110, size=210, font='din', ls=-.01) + txt(f'<b style="color:{OR}">people on Mars</b>', x=56, y=320, size=104, font='din') + tag("or he doesn't get paid", 60, 470, size=52, c='#000', bgc='#fff', font='din')
S['S07'] = bg('s_booster_lz.jpg', pos='62% 30%', b=1.25, zoom=1.25, sat=1.15) + grad('linear-gradient(90deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.45) 48%, rgba(0,0,0,0) 80%)') \
    + txt('530', x=50, y=70, size=380, font='din', ls=-.02) + txt('landings', x=60, y=410, size=130, font='din') + tag('They used to throw these away', 62, 566, size=44, c='#fff', bgc=RD, font='din')
S['S08'] = bg(color='#000') + box(0, 0, 640, 720, 'background:linear-gradient(180deg,#3a0906,#120302)') + box(640, 0, 640, 720, 'background:linear-gradient(180deg,#141516,#000)') + cut('musk14', x=392, h=560, glowc='rgba(255,255,255,.3)') \
    + txt('2008', x=44, y=60, size=120, font='din', c='#ffb3ad') + txt('0 for 3', x=44, y=190, size=124, font='din', c=RD) + txt('2026', right=44, y=60, size=120, font='din', c='#cfd2d6', align='right') + txt('$1.75T', right=40, y=190, size=124, font='din', align='right') \
    + svg(arrow(60, 420, 330, 420, c=RD, w=14, head=40) + arrow(950, 420, 1220, 420, c='#fff', w=14, head=40))
S['S09'] = bg('s_night_bosporus.jpg', pos='50% 80%', b=1.25, zoom=1.15) + grad('linear-gradient(180deg, rgba(0,0,0,.72) 0%, rgba(0,0,0,.2) 60%, rgba(0,0,0,.5) 100%)') \
    + txt("It's not", x=56, y=70, size=150, font='din') + txt(f'<b style="color:{OR}">the rockets.</b>', x=56, y=220, size=176, font='din') + tag('Starlink: $11.4B a year', 60, 450, size=58, c='#000', bgc='#fff', font='din') + logo('si-spacexword', right=56, bottom=50, h=56)
S['S10'] = bg('s_fh_liftoff.jpg', pos='50% 25%', b=.38, zoom=1.2, blur=3) + VIG + cut('musk18', right=20, h=740, glowc='rgba(255,255,255,.35)') + logo('si-spacexword', x=60, y=270, h=78) + txt('$1.75T', x=56, y=410, size=190, font='din') + box(60, 396, 560, 6, 'background:#fff')

# ------------------------------------------------------------------ Nvidia: black and its green, a heavy grotesque
G = '#76b900'; N = {}
N['N01'] = bg(color='#030403') + glow(900, 330, 560, 'rgba(118,185,0,.42)') + cut('jensen1', right=-150, h=820, bottom=-90, glowc='rgba(118,185,0,.6)') \
    + txt('30 days', x=52, y=96, size=190) + txt(f'<b style="color:{G}">from dead.</b>', x=52, y=280, size=136) + tag('The first $5 trillion company', 58, 490, size=50, c='#000', bgc=G) + logo('si-nvidia', x=60, y=600, h=84, c=G)
N['N02'] = bg('n_dennys.jpg', pos='0% 60%', b=1.1, zoom=1.0) + cut('jensen2', x=-70, h=700, glowc='rgba(118,185,0,.5)') \
    + grad('linear-gradient(0deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.6) 26%, rgba(0,0,0,0) 46%)') + txt('It started', x=600, y=470, size=92) + txt("at a Denny's.", x=600, y=566, size=92, c=G) + tag('$5,000,000,000,000 later', 604, 400, size=40, c='#000', bgc='#fff')
N['N03'] = bg('n_gtx580_die.jpg', pos='50% 50%', b=.75, zoom=1.5) + grad('linear-gradient(90deg, rgba(0,0,0,.93) 0%, rgba(0,0,0,.6) 55%, rgba(0,0,0,.15) 100%)') \
    + txt(f'<b style="color:{G}">$5T</b>', x=44, y=110, size=440, ls=-.03) + logo('si-nvidia', right=70, y=60, h=150, c='#fff') + txt('the first company ever', x=56, y=560, size=70)
N['N04'] = bg(color='#000') + box(0, 0, 640, 720, f'background:url({A}/n_dennys.jpg) center/cover;filter:brightness(.8)') + box(640, 0, 640, 720, 'background:radial-gradient(circle at 50% 45%, #1d2b05 0%, #030403 70%)') + box(634, 0, 12, 720, f'background:{G}') \
    + tag('1992', 40, 40, size=84, c='#fff', bgc='#000') + tag('2025', 1030, 40, size=84, c='#000', bgc=G) + txt('a booth', x=40, y=560, size=96) + txt(f'<b style="color:{G}">$5T</b>', right=50, y=220, size=300, align='right') + logo('si-nvidia', right=60, bottom=50, h=96, c='#fff')
N['N05'] = bg('n_dreamcast.jpg', pos='50% 50%', b=.5, zoom=1.2) + grad('linear-gradient(90deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,.5) 60%, rgba(0,0,0,.25) 100%)') \
    + txt("Sega's $5M", x=52, y=230, size=170) + txt(f'<b style="color:{G}">lifeline.</b>', x=56, y=410, size=170) + logo('si-nvidia', right=70, bottom=60, h=120, c=G)
N['N06'] = bg('n_dennys.jpg', pos='30% 50%', b=.85, zoom=1.25) + grad('linear-gradient(270deg, rgba(0,0,0,.3) 0%, rgba(0,0,0,.55) 30%, rgba(0,0,0,.94) 62%)') + cut('jensen1', right=-150, h=800, bottom=-80, glowc='rgba(255,220,60,.4)') \
    + txt('He washed', x=50, y=110, size=140) + txt('dishes here.', x=50, y=250, size=140, c='#ffd400') + tag('Then built a $5 trillion company', 56, 450, size=44, c='#000', bgc=G)
N['N07'] = bg('n_capitol.jpg', pos='50% 40%', b=.6, zoom=1.1) + grad('linear-gradient(90deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,.3) 40%, rgba(0,0,0,.9) 75%)') + cut('jensen2', x=-60, h=720, glowc='rgba(118,185,0,.55)') \
    + txt('Washington', right=44, y=90, size=120, align='right') + txt('vs', right=44, y=216, size=100, align='right', c='#ff3b30') + txt('Nvidia', right=44, y=320, size=170, align='right', c=G) + logo('si-nvidia', right=56, bottom=50, h=90, c='#fff')
N['N08'] = bg('n_riva128.jpg', pos='55% 45%', b=.95, zoom=1.35) + grad('linear-gradient(90deg, rgba(0,0,0,.94) 0%, rgba(0,0,0,.72) 46%, rgba(0,0,0,0) 78%)') \
    + txt('One month', x=50, y=90, size=150) + txt(f'<b style="color:{G}">of cash left.</b>', x=50, y=240, size=132) + tag('This chip saved them', 56, 430, size=58, c='#000', bgc='#fff') + logo('si-nvidia', x=60, y=590, h=84, c=G)
N['N09'] = bg(color='#030403') + glow(900, 250, 600, 'rgba(118,185,0,.3)') + svg(f'<polyline points="60,640 300,610 520,560 700,470 860,330 1010,170 1200,60" fill="none" stroke="{G}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>' + arrow(1010, 170, 1230, 40, c=G, w=18, head=60)) \
    + cut('jensen1', x=-110, h=640, bottom=-70, glowc='rgba(118,185,0,.5)') + txt('$1T', x=470, y=420, size=150, c='#cfd2d6') + txt(f'<b style="color:{G}">$5T</b>', x=730, y=150, size=250) + tag('in 29 months', 760, 420, size=64, c='#000', bgc='#fff')
N['N10'] = bg('n_riva_card.jpg', pos='50% 50%', b=.4, zoom=1.2, blur=2) + VIG + cut('jensen2', right=-40, h=760, glowc='rgba(118,185,0,.55)') \
    + txt('70 startups.', x=52, y=110, size=138) + txt(f'<b style="color:{G}">2 survived.</b>', x=52, y=262, size=150) + logo('si-nvidia', x=60, y=500, h=150, c='#fff')

# ------------------------------------------------------------------ Anthropic: warm black, clay, cream; a serif for the voice
CL, CR, INK = '#d97757', '#f0eee6', '#141413'; AN = {}
AN['A01'] = bg(color=INK) + glow(930, 340, 560, 'rgba(217,119,87,.45)') + cut('dario', right=-40, h=780, glowc='rgba(217,119,87,.5)') \
    + txt('They quit', x=56, y=96, size=140, font='fraunces', up=False, c=CR) + txt('OpenAI.', x=56, y=240, size=180, font='fraunces', up=False, c=CL) + tag('Then raised $81 billion', 60, 480, size=52, c=INK, bgc=CR, font='inter') + logo('anthropic', x=62, y=600, h=44, c=CR)
AN['A02'] = bg(color=INK) + box(0, 0, 640, 720, 'background:linear-gradient(180deg,#1d1d1c,#0c0c0b)') + box(640, 0, 640, 720, 'background:linear-gradient(180deg,#3b1f15,#170c08)') + cut('altman', x=-40, h=640, glowc='rgba(255,255,255,.25)') + cut('dario', right=-40, h=700, glowc='rgba(217,119,87,.5)') \
    + box(634, 0, 12, 720, f'background:{CL}') + grad('linear-gradient(0deg, rgba(12,12,11,.95) 0%, rgba(12,12,11,.7) 30%, rgba(12,12,11,0) 52%)') + txt('The walkout', x=0, y=500, size=170, font='fraunces', up=False, c='#fff', align='center', w=1280) + logo('openai', x=50, y=40, h=84, c='#fff') + logo('claude', right=50, y=40, h=84, c=CL)
AN['A03'] = bg(color='#0e0e0d') + glow(330, 330, 520, 'rgba(217,119,87,.3)') + cut('sbf', x=-60, h=760, glowc='rgba(217,119,87,.35)') \
    + txt("SBF's", right=50, y=90, size=150, font='fraunces', up=False, c=CR, align='right') + txt('$500M bet', right=50, y=250, size=150, font='fraunces', up=False, c=CL, align='right') + tag('FTX sold it for $1.3B', 690, 470, size=46, c=INK, bgc=CR, font='inter') + logo('anthropic', right=56, bottom=56, h=46, c=CR)
AN['A04'] = bg('a_P10_1.jpg', pos='50% 50%', b=.5, zoom=1.15) + grad('linear-gradient(180deg, rgba(20,20,19,.8) 0%, rgba(20,20,19,.25) 50%, rgba(20,20,19,.85) 100%)') + cut('hegseth', x=-90, h=560, glowc='rgba(255,255,255,.25)') + cut('dario', right=-110, h=580, glowc='rgba(217,119,87,.5)') \
    + txt('They told the Pentagon', x=0, y=30, size=84, font='fraunces', up=False, c=CR, align='center', w=1280) + txt('no.', x=0, y=150, size=330, font='fraunces', up=False, c=CL, align='center', w=1280)
AN['A05'] = bg('a_P12_1.jpg', pos='50% 45%', b=.55, zoom=1.2) + grad('linear-gradient(90deg, rgba(20,20,19,.94) 0%, rgba(20,20,19,.6) 55%, rgba(20,20,19,.2) 100%)') \
    + txt('$81B', x=44, y=100, size=380, font='fraunces', up=False, c=CL, ls=-.03) + txt('in one night', x=60, y=500, size=110, font='fraunces', up=False, c=CR) + logo('anthropic', right=60, y=60, h=50, c=CR)
AN['A06'] = bg('a_P11_3.jpg', pos='50% 55%', b=.45, zoom=1.15) + grad('linear-gradient(90deg, rgba(20,20,19,.3) 0%, rgba(20,20,19,.55) 45%, rgba(20,20,19,.94) 78%)') + cut('trump', x=-70, h=730, glowc='rgba(255,255,255,.2)') \
    + txt('Blacklisted.', right=44, y=110, size=128, font='fraunces', up=False, c=CR, align='right') + txt('Then #1.', right=44, y=270, size=170, font='fraunces', up=False, c=CL, align='right') + logo('claude', right=56, bottom=56, h=110, c=CL)
AN['A07'] = bg(color=INK) + glow(1010, 360, 480, 'rgba(217,119,87,.5)') + logo('claude', right=120, y=150, h=420, c=CL) \
    + txt('12×', x=50, y=70, size=380, font='fraunces', up=False, c=CR, ls=-.03) + txt('in one year', x=60, y=440, size=120, font='fraunces', up=False, c=CL) + tag('$1.4B → $17B a quarter', 62, 596, size=44, c=INK, bgc=CR, font='inter')
AN['A08'] = bg(color=INK) + glow(900, 300, 560, 'rgba(217,119,87,.4)') + cut('dario2', right=-150, h=520, glowc='rgba(217,119,87,.45)') \
    + txt('7', x=50, y=10, size=470, font='fraunces', up=False, c=CL) + txt('walked out', x=330, y=150, size=104, font='fraunces', up=False, c=CR) + txt('of OpenAI.', x=330, y=270, size=104, font='fraunces', up=False, c=CR) + svg(''.join(f'<circle cx="{84 + i * 62}" cy="560" r="22" fill="{CL}"/>' for i in range(7))) + logo('anthropic', x=62, y=630, h=40, c=CR)
AN['A09'] = bg('a_P18_4.jpg', pos='50% 60%', b=.6, zoom=1.15) + grad('linear-gradient(180deg, rgba(20,20,19,.86) 0%, rgba(20,20,19,.3) 55%, rgba(20,20,19,.8) 100%)') \
    + txt('2021', x=60, y=70, size=110, font='fraunces', up=False, c=CR) + txt('7 people', x=60, y=200, size=110, font='fraunces', up=False, c='#fff') + txt('2026', right=60, y=70, size=110, font='fraunces', up=False, c=CR, align='right') + txt('$965B', right=56, y=180, size=170, font='fraunces', up=False, c=CL, align='right') \
    + svg(arrow(540, 268, 640, 268, c=CR, w=12, head=36)) + logo('anthropic', x=0, bottom=60, h=56, c=CR, w=1280)
AN['A10'] = bg(color='#0c0c0b') + glow(420, 340, 600, 'rgba(217,119,87,.5)') + cut('dario', x=-30, h=800, bottom=-60, glowc='rgba(217,119,87,.55)') \
    + logo('claude', right=140, y=110, h=200, c=CL) + txt('$965B', right=56, y=360, size=200, font='fraunces', up=False, c=CR, align='right') + logo('anthropic', right=60, bottom=70, h=46, c=CR)

ALL = {**AN, **N, **S}
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html', exist_ok=True); os.makedirs(f'{ROOT}/out', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out/{i}.png')
            Image.open(f'{ROOT}/out/{i}.png').convert('RGB').save(f'{ROOT}/out/{i}.jpg', quality=92); os.remove(f'{ROOT}/out/{i}.png'); print('thumb', i)
        b.close()
def sheets():
    from PIL import ImageDraw, ImageFont
    for key, name in (('A', 'anthropic'), ('N', 'nvidia'), ('S', 'spacex')):
        ids = sorted(k for k in ALL if k[0] == key and os.path.exists(f'{ROOT}/out/{k}.jpg'))
        if not ids: continue
        W, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * W + 3 * P, 5 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
        for n, i in enumerate(ids):
            im = Image.open(f'{ROOT}/out/{i}.jpg').resize((W, H), Image.LANCZOS); x, y = P + (n % 2) * (W + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(255, 220, 0)); d.text((x + 8, y + 8), i, fill=(0, 0, 0), font=ImageFont.load_default(size=22))
        sh.save(f'{ROOT}/out/sheet_{name}.jpg', quality=90); print('sheet', name, len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheets()
