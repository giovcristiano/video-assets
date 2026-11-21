"""Tycoon Media: 10 more profile pictures, dark and gold luxury (P31-P40), after Gio: "give me 10 more like actually GOOD looking, luxury/rich/premium looking and dark/gold".
python3 pfp3.py [numbers] -> pfp3/master_1600/*.png, pfp3/upload_800/*.png, pfp3/sheet.jpg"""
import sys, math
from art import *
from PIL import Image, ImageDraw, ImageFont
import pfp, pfp2
S = 1600; C = 800
D = B / 'pfp3'; (D / 'master_1600').mkdir(parents=True, exist_ok=True); (D / 'upload_800').mkdir(parents=True, exist_ok=True)
T = pfp2.T
def grain(a=.05, w=S, h=S): return GRAIN.format(a=a) + f'<rect width="{w}" height="{h}" filter="url(#grain)"/>'
def gold_grad(id, x1, y1, x2, y2, stops=None):
    stops = stops or [(0, '#6e4f1c'), (.16, '#e9d08a'), (.33, '#a9802f'), (.5, '#f7e7ae'), (.68, '#94702b'), (.84, '#e1c47d'), (1, '#7a5a22')]
    return f'<linearGradient id="{id}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">' + ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops) + '</linearGradient>'
# brushed foil + light + shadow, in one filter
GOLDFX = '''<filter id="goldfx" x="-25%" y="-25%" width="150%" height="150%">
<feTurbulence type="fractalNoise" baseFrequency="0.0018 0.42" numOctaves="2" seed="3" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  .9 0 0 0 -.38" result="nw"/>
<feComposite in="nw" in2="SourceAlpha" operator="in" result="streak"/><feBlend in="SourceGraphic" in2="streak" mode="screen" result="g"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
<feSpecularLighting in="b" surfaceScale="6" specularConstant="1.0" specularExponent="30" lighting-color="#fff6df" result="sp"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="g" in2="spi" operator="arithmetic" k2="1" k3=".55" result="lit"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="16" result="sb"/><feOffset in="sb" dy="18" result="so"/><feFlood flood-color="#000" flood-opacity=".7"/><feComposite in2="so" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter>'''
HAMMER = '''<filter id="hammer" x="-25%" y="-25%" width="150%" height="150%">
<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="n"/><feComposite in="n" in2="SourceAlpha" operator="in" result="nb"/>
<feSpecularLighting in="nb" surfaceScale="4" specularConstant="1.15" specularExponent="20" lighting-color="#fff2d2" result="sp"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".6" result="lit"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b2"/><feSpecularLighting in="b2" surfaceScale="5" specularConstant=".7" specularExponent="26" lighting-color="#fff" result="sp2"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting>
<feComposite in="sp2" in2="SourceAlpha" operator="in" result="spi2"/><feComposite in="lit" in2="spi2" operator="arithmetic" k2="1" k3=".35" result="lit2"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="14" result="sb"/><feOffset in="sb" dy="14" result="so"/><feFlood flood-color="#000" flood-opacity=".75"/><feComposite in2="so" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="lit2"/></feMerge></filter>'''
DEFS = f'<defs>{gold_grad("gold", 430, 380, 1170, 1220)}{gold_grad("goldw", 0, 0, 1600, 1600)}{pfp2.BEVEL}{pfp2.DEBOSS}{GOLDFX}{HAMMER}</defs>'
def stage(c0='#1c1a15', c1='#060605', cy='42%'):
    return f'<defs><radialGradient id="bg" cx="50%" cy="{cy}" r="72%"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></radialGradient></defs><rect width="{S}" height="{S}" fill="url(#bg)"/>'
def ring(r, w, paint='url(#goldw)', op=1, f=''): return f'<circle cx="{C}" cy="{C}" r="{r}" fill="none" stroke="{paint}" stroke-width="{w}" opacity="{op}" {f}/>'
NOISE_JS = """
function hash(x, y) { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vn(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
function fbm(x, y, o) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f); f *= 2.03; a *= .5; } return s; }
function marble(id, W, H, sc, seed) { const cv = document.getElementById(id), cx = cv.getContext('2d'), im = cx.createImageData(W, H), d = im.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const px = x * sc + seed, py = y * sc - seed;
    const qx = px + 2.3 * fbm(px * .9 + 3.1, py * .9 - 1.7, 5), qy = py + 2.3 * fbm(px * .9 - 5.2, py * .9 + 2.3, 5);
    const t = (qx * 1.1 + qy * .5) * 3.0 + 3.2 * fbm(qx * 1.7, qy * 1.7, 4); const v1 = Math.abs(Math.sin(t)); const vein = Math.pow(Math.max(0, 1 - v1 / .075), 2.0);
    const t2 = (-qx * .6 + qy * 1.2) * 7.0 + 4 * fbm(qx * 3.1 + 9, qy * 3.1 - 4, 4); const v2 = Math.abs(Math.sin(t2)); const fine = Math.pow(Math.max(0, 1 - v2 / .04), 2.4) * (fbm(px * 2 + 7, py * 2 + 1, 3) > .5 ? 1 : .12);
    const cloud = fbm(px * 1.5 + 11, py * 1.5 + 5, 5); const base = 5 + 24 * Math.pow(cloud, 2.3);
    const g = Math.min(1, vein * .95 + fine * .6) * (.5 + .5 * fbm(px * 5, py * 5, 3)); const i = (y * W + x) * 4;
    d[i] = base + g * (222 - base); d[i + 1] = base + g * (178 - base); d[i + 2] = base + g * (96 - base); d[i + 3] = 255; }
  cx.putImageData(im, 0, 0); }
"""
P = {}; PRE = {}
P[31] = ('Gold foil II', f'''{DEFS}{stage()}{grain(.06)}
{ring(712, 5, f='filter="url(#bevel)"')}{ring(680, 1.6, op=.8)}
{''.join(f'<circle cx="{C + 696 * math.cos(math.radians(a)):.1f}" cy="{C + 696 * math.sin(math.radians(a)):.1f}" r="9" fill="url(#goldw)" filter="url(#bevel)"/>' for a in (0, 90, 180, 270))}
{T('T', C, 800, "font:700 980px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
ext = ''.join(f'<text data-cx="{C - 30 + i * 1.25:.1f}" data-cy="{C - 40 + i * 1.8:.1f}" style="font:900 960px CinzelB;fill:rgb({int(70 + 96 * (1 - i / 34))},{int(48 + 70 * (1 - i / 34))},{int(14 + 30 * (1 - i / 34))})">T</text>' for i in range(34, 0, -1))
P[32] = ('3D gold', f'''{DEFS}<defs><radialGradient id="spot" cx="50%" cy="46%" r="55%"><stop offset="0" stop-color="#2a2418"/><stop offset=".6" stop-color="#0d0c0a"/><stop offset="1" stop-color="#050505"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="url(#spot)"/>{grain(.04)}
<defs><filter id="fs"><feGaussianBlur stdDeviation="22"/></filter></defs><ellipse cx="{C + 20}" cy="1225" rx="420" ry="46" fill="#000" opacity=".85" filter="url(#fs)"/>{ext}
{T('T', C - 30, C - 40, "font:900 960px CinzelB;fill:url(#gold)", 'filter="url(#bevel)"')}''')
def leaves(side):
    o = []
    for k in range(13):
        a = math.radians(102 + k * 11.5) if side < 0 else math.radians(78 - k * 11.5)
        r = 575; x, y = C + r * math.cos(a), C + r * math.sin(a); tang = math.degrees(a) + (90 if side < 0 else -90)
        s = 1.0 - k * .035
        for off, dev in ((22, 34), (-22, -34)):
            lx, ly = x + off * math.cos(a), y + off * math.sin(a)
            o.append(f'<path d="M0,0 C26,-26 92,-30 128,0 C92,30 26,26 0,0 Z" fill="url(#goldw)" transform="translate({lx:.1f},{ly:.1f}) rotate({tang + dev * (1 if side < 0 else -1) + (180 if side < 0 else 0):.1f}) scale({s:.2f})"/>')
        if k % 3 == 1: o.append(f'<circle cx="{x + 46 * math.cos(a):.1f}" cy="{y + 46 * math.sin(a):.1f}" r="13" fill="url(#goldw)"/>')
    return ''.join(o)
P[33] = ('Laurel', f'''{DEFS}{stage('#1b1913', '#050504')}{grain(.05)}
<g filter="url(#bevel)"><path d="M {C - 120} {C + 575 * math.sin(math.radians(102)):.0f} A 575 575 0 0 1 {C + 575 * math.cos(math.radians(240)):.0f} {C + 575 * math.sin(math.radians(240)):.0f}" fill="none" stroke="url(#goldw)" stroke-width="10"/>
<path d="M {C + 120} {C + 575 * math.sin(math.radians(78)):.0f} A 575 575 0 0 0 {C + 575 * math.cos(math.radians(-60)):.0f} {C + 575 * math.sin(math.radians(-60)):.0f}" fill="none" stroke="url(#goldw)" stroke-width="10"/>
{leaves(-1)}{leaves(1)}</g>
{T('T', C, 790, "font:700 700px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
idx = ''.join(f'<rect x="{C - 17}" y="{C - 640}" width="34" height="{110 if a % 90 else 130}" rx="4" fill="url(#goldw)" transform="rotate({a} {C} {C})"/>' + (f'<rect x="{C - 17 - 46}" y="{C - 640}" width="34" height="130" rx="4" fill="url(#goldw)" transform="rotate(0 {C} {C})"/><rect x="{C - 17 + 46}" y="{C - 640}" width="34" height="130" rx="4" fill="url(#goldw)"/>' if a == 0 else '') for a in range(0, 360, 30) if a != 0) \
      + f'<rect x="{C - 17 - 26}" y="{C - 640}" width="34" height="130" rx="4" fill="url(#goldw)"/><rect x="{C - 17 + 26}" y="{C - 640}" width="34" height="130" rx="4" fill="url(#goldw)"/>'
ticks = ''.join(f'<rect x="{C - 2.5}" y="{C - 700}" width="5" height="{26 if a % 30 else 0}" fill="#c9a659" opacity=".85" transform="rotate({a} {C} {C})"/>' for a in range(0, 360, 6))
P[34] = ('Watch dial', f'''{DEFS}<foreignObject x="0" y="0" width="{S}" height="{S}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:{S}px;height:{S}px;
background:radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 0 52%, rgba(0,0,0,.5) 100%), conic-gradient(from 300deg, rgba(255,255,255,.11), rgba(255,255,255,0) 55deg, rgba(255,255,255,.08) 180deg, rgba(255,255,255,0) 235deg, rgba(255,255,255,.11) 360deg),
repeating-conic-gradient(#0c0c0d 0deg .3deg, #161617 .3deg .6deg)"></div></foreignObject>
{ticks}<g filter="url(#bevel)">{idx}</g>
{T('T', C, 800, "font:700 700px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
P[35] = ('Pinstripe', f'''{DEFS}<defs><filter id="chalk" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.012" numOctaves="2" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .62  0 0 0 0 .52  0 0 0 0 .32  0 0 0 2.4 -.45"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
<rect width="{S}" height="{S}" fill="#0d0d0f"/>{GRAIN.format(a=.09)}<rect width="{S}" height="{S}" filter="url(#grain)"/>
<g filter="url(#chalk)" opacity=".9">{''.join(f'<rect x="{x}" y="0" width="5" height="{S}" fill="#fff"/>' for x in range(22, S, 74))}</g>
<radialGradient id="vg" cx="50%" cy="50%" r="60%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient><rect width="{S}" height="{S}" fill="url(#vg)"/>
{T('T', C, 800, "font:700 980px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
P[36] = ('Monogram canvas', f'''{DEFS}<defs><pattern id="mono" width="150" height="150" patternUnits="userSpaceOnUse"><text x="75" y="100" text-anchor="middle" style="font:900 66px CinzelB;fill:#3b2f17">T</text>
<rect x="-6" y="-6" width="12" height="12" fill="#2c2412" transform="rotate(45 0 0)"/><rect x="144" y="144" width="12" height="12" fill="#2c2412" transform="rotate(45 150 150)"/><rect x="144" y="-6" width="12" height="12" fill="#2c2412" transform="rotate(45 150 0)"/><rect x="-6" y="144" width="12" height="12" fill="#2c2412" transform="rotate(45 0 150)"/></pattern>
<radialGradient id="md" cx="50%" cy="42%" r="60%"><stop offset="0" stop-color="#16140f"/><stop offset="1" stop-color="#070706"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="#0c0b09"/><rect width="{S}" height="{S}" fill="url(#mono)"/>
<circle cx="{C}" cy="{C}" r="500" fill="url(#md)"/>{ring(500, 8, f='filter="url(#bevel)"')}{ring(470, 2)}
{T('T', C, 800, "font:700 640px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
P[37] = ('Black marble', f'''{DEFS}<foreignObject x="0" y="0" width="{S}" height="{S}"><canvas xmlns="http://www.w3.org/1999/xhtml" id="mb" width="800" height="800" style="width:{S}px;height:{S}px"></canvas></foreignObject>
<radialGradient id="vg2" cx="50%" cy="50%" r="62%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><rect width="{S}" height="{S}" fill="url(#vg2)"/>
<circle cx="{C}" cy="{C}" r="470" fill="#000" opacity=".35"/>
{T('T', C, 800, "font:700 900px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
PRE[37] = NOISE_JS + "marble('mb', 800, 800, 1 / 210, 4.2);"
fan = ''.join(f'<line x1="{C}" y1="560" x2="{C + 900 * math.cos(math.radians(a)):.0f}" y2="{560 - 900 * math.sin(math.radians(a)):.0f}" stroke="url(#goldw)" stroke-width="{4 if i % 2 == 0 else 2}" opacity="{.9 if i % 2 == 0 else .55}"/>' for i, a in enumerate(range(14, 167, 8)))
P[38] = ('Gatsby', f'''{DEFS}{stage('#16140f', '#050504')}{grain(.05)}
<defs><clipPath id="arch"><path d="M430 1330 V640 L520 560 V500 L620 420 V360 L800 250 L980 360 V420 L1080 500 V560 L1170 640 V1330 Z"/></clipPath></defs>
<g clip-path="url(#arch)">{fan}</g>
<path d="M430 1330 V640 L520 560 V500 L620 420 V360 L800 250 L980 360 V420 L1080 500 V560 L1170 640 V1330" fill="none" stroke="url(#goldw)" stroke-width="7"/>
<path d="M466 1330 V655 L556 575 V515 L656 435 V378 L800 290 L944 378 V435 L1044 515 V575 L1134 655 V1330" fill="none" stroke="url(#goldw)" stroke-width="2.5"/>
{T('T', C, 870, "font:700 760px Cinzel;fill:url(#gold)", 'filter="url(#goldfx)"')}''')
P[39] = ('Gold leaf', f'''{DEFS}<defs><filter id="velvet" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0035" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 .075 0  0 0 0 .07 0  0 0 0 .075 0  0 0 0 0 1"/></filter></defs>
<rect width="{S}" height="{S}" fill="#000"/><rect width="{S}" height="{S}" filter="url(#velvet)"/>{GRAIN.format(a=.05)}<rect width="{S}" height="{S}" filter="url(#grain)"/>
{ring(700, 14, f='filter="url(#hammer)"')}
{T('T', C, 800, "font:700 960px Cinzel;fill:url(#gold)", 'filter="url(#hammer)"')}''')
P[40] = ('Black lacquer', f'''{DEFS}<defs><linearGradient id="lac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1c1e"/><stop offset=".5" stop-color="#070707"/><stop offset="1" stop-color="#0f0f10"/></linearGradient>
<linearGradient id="refl" x1="0" y1="0" x2="1" y2="1"><stop offset=".18" stop-color="#fff" stop-opacity="0"/><stop offset=".27" stop-color="#fff" stop-opacity=".09"/><stop offset=".33" stop-color="#fff" stop-opacity=".03"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="inlay"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#000" flood-opacity=".85"/><feComposite in2="d" operator="in" result="groove"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feSpecularLighting in="b" surfaceScale="2" specularConstant=".9" specularExponent="40" lighting-color="#fff6df" result="sp"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".5" result="lit"/><feMerge><feMergeNode in="groove"/><feMergeNode in="lit"/></feMerge></filter></defs>
<rect width="{S}" height="{S}" fill="url(#lac)"/><rect width="{S}" height="{S}" fill="url(#refl)"/>
<line x1="180" y1="0" x2="0" y2="430" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>
{ring(690, 12, f='filter="url(#inlay)"')}
{T('T', C, 800, "font:700 960px Cinzel;fill:url(#gold)", 'filter="url(#inlay)"')}''')

def build(nums):
    jobs = []
    for n in nums:
        html = page(S, S, P[n][1]).replace('<style>', '<style>' + pfp2.EXTRA, 1)
        if n in PRE: html = html.replace('<script>\nasync function go', f'<script>{PRE[n]}</script><script>\nasync function go', 1)
        jobs.append((html, D / 'master_1600' / f'{n:02d}.png'))
    render(jobs, S, S)
    for n in nums:
        im = Image.open(D / 'master_1600' / f'{n:02d}.png').convert('RGB')
        im.resize((800, 800), Image.LANCZOS).save(D / 'upload_800' / f'TycoonMedia_PFP_{n:02d}_{P[n][0].replace(" ", "-")}.png', optimize=True)
def sheet(nums, path):
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30)
    cw, chh = 560, 620; cols = 5; rows = (len(nums) + cols - 1) // cols; sh = Image.new('RGB', (cw * cols, chh * rows), '#1b1b1d')
    for i, n in enumerate(nums):
        im = Image.open(D / 'master_1600' / f'{n:02d}.png').convert('RGB'); x0, y0 = (i % cols) * cw, (i // cols) * chh
        dark = Image.new('RGB', (cw, 400), '#0F0F0F'); dark.paste(pfp.circ(im, 330, '#0F0F0F'), (24, 35))
        for d, yy in ((98, 40), (48, 170), (24, 252)): dark.paste(pfp.circ(im, d, '#0F0F0F'), (395 + (98 - d) // 2, yy))
        light = Image.new('RGB', (cw, 150), '#FFFFFF')
        for d, xx in ((98, 40), (48, 200), (24, 300)): light.paste(pfp.circ(im, d, '#FFFFFF'), (xx, (150 - d) // 2))
        sh.paste(dark, (x0, y0)); sh.paste(light, (x0, y0 + 400)); ImageDraw.Draw(sh).text((x0 + 24, y0 + 568), f'P{n}  {P[n][0]}', fill='#FFFFFF', font=font)
    sh.save(path, quality=90)
if __name__ == '__main__':
    nums = [int(x) for x in sys.argv[1:]] or list(P)
    build(nums); sheet(sorted(P), D / 'sheet.jpg'); print('done', nums)
