"""Tycoon Media: 10 dark-and-gold banners (B31-B40), banner N built to sit with profile picture N (P31-P40).  python3 banner3.py [numbers]"""
import sys, json, math
from art import *
from PIL import Image, ImageDraw, ImageFont
import banner as b1, banner2 as b2, pfp, pfp2, pfp3
W, H, CX = 2560, 1440, 1280; Y0, Y1, X0, X1 = 509, 932, 507, 2053
D = B / 'banner3'; (D / 'upload_2560x1440').mkdir(parents=True, exist_ok=True); (D / 'png').mkdir(parents=True, exist_ok=True)
T, L, CAPS = b1.T, b1.L, b2.CAPS
def grain(a=.05): return GRAIN.format(a=a) + f'<rect width="{W}" height="{H}" filter="url(#grain)"/>'
GOLDFX = pfp3.GOLDFX.replace('stdDeviation="6" result="b"', 'stdDeviation="2.6" result="b"').replace('surfaceScale="6"', 'surfaceScale="3.5"').replace('stdDeviation="16" result="sb"', 'stdDeviation="8" result="sb"').replace('dy="18"', 'dy="9"').replace('baseFrequency="0.0018 0.42"', 'baseFrequency="0.0012 0.6"')
HAMMER = pfp3.HAMMER.replace('baseFrequency="0.03"', 'baseFrequency="0.06"').replace('surfaceScale="4"', 'surfaceScale="2.6"').replace('stdDeviation="5" result="b2"', 'stdDeviation="2.4" result="b2"').replace('surfaceScale="5"', 'surfaceScale="3"').replace('stdDeviation="14" result="sb"', 'stdDeviation="7" result="sb"').replace('dy="14"', 'dy="7"')
DEFS = f'<defs>{pfp3.gold_grad("gold", 700, 560, 1860, 880)}{pfp3.gold_grad("goldw", 0, 0, 2560, 1440)}{b2.BEVEL}{b2.DEB}{GOLDFX}{HAMMER}</defs>'
def stage(c0='#1c1a15', c1='#050504'): return f'<defs><radialGradient id="bg" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></radialGradient></defs><rect width="{W}" height="{H}" fill="url(#bg)"/>'
def hair(y, op=.6, w=2, paint='url(#goldw)'): return f'<rect y="{y}" width="{W}" height="{w}" fill="{paint}" opacity="{op}"/>'
WM = lambda y=712, size=126, ls=20, fx='goldfx', fill='url(#gold)': f'<g filter="url(#{fx})">{T("TYCOON MEDIA", CX, y, CAPS(size, fill, ls))}</g>'
TAG = lambda txt, y=826, fill='#cbbf9f', size=46: T(txt, CX, y, f"font:italic 500 {size}px CormI;fill:{fill}")
def laurel(cx, cy, r, sc):
    o = []
    for side in (-1, 1):
        for k in range(13):
            a = math.radians(102 + k * 11.5) if side < 0 else math.radians(78 - k * 11.5)
            x, y = cx + r * math.cos(a), cy + r * math.sin(a); tang = math.degrees(a) + (90 if side < 0 else -90); s = (1.0 - k * .035) * sc
            for off, dev in ((22 * sc, 34), (-22 * sc, -34)):
                o.append(f'<path d="M0,0 C26,-26 92,-30 128,0 C92,30 26,26 0,0 Z" fill="url(#goldw)" transform="translate({x + off * math.cos(a):.1f},{y + off * math.sin(a):.1f}) rotate({tang + dev * (1 if side < 0 else -1) + (180 if side < 0 else 0):.1f}) scale({s:.2f})"/>')
            if k % 3 == 1: o.append(f'<circle cx="{x + 46 * sc * math.cos(a):.1f}" cy="{y + 46 * sc * math.sin(a):.1f}" r="{13 * sc:.1f}" fill="url(#goldw)"/>')
        a0, a1 = (102, 240) if side < 0 else (78, -60)
        o.append(f'<path d="M {cx + r * math.cos(math.radians(a0)):.1f} {cy + r * math.sin(math.radians(a0)):.1f} A {r} {r} 0 0 {1 if side < 0 else 0} {cx + r * math.cos(math.radians(a1)):.1f} {cy + r * math.sin(math.radians(a1)):.1f}" fill="none" stroke="url(#goldw)" stroke-width="{10 * sc:.1f}"/>')
    return f'<g filter="url(#bevel)">{"".join(o)}</g>'
BN = {}
BN[31] = ('Gold foil II', f'''{DEFS}{stage()}{grain(.06)}{hair(556)}{hair(886)}
{''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="url(#goldw)"/>' for x in (CX - 260, CX + 260) for y in (606,))}<rect x="{CX - 220}" y="605" width="440" height="2" fill="url(#goldw)" opacity=".8"/>
{WM(724, 130)}{TAG('The stories behind the companies that run the world.', 834)}''')
ext = ''.join(f'<text data-cx="{CX - 14 + i * .9:.1f}" data-cy="{660 + i * 1.25:.1f}" style="font:900 150px CinzelB;letter-spacing:18px;fill:rgb({int(70 + 96 * (1 - i / 16))},{int(48 + 70 * (1 - i / 16))},{int(14 + 30 * (1 - i / 16))})">TYCOON MEDIA</text>' for i in range(16, 0, -1))
BN[32] = ('3D gold', f'''{DEFS}<defs><radialGradient id="spot" cx="50%" cy="46%" r="55%"><stop offset="0" stop-color="#2a2418"/><stop offset=".6" stop-color="#0d0c0a"/><stop offset="1" stop-color="#050505"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="rm"><rect x="0" y="745" width="{W}" height="180" fill="url(#fade)"/></mask></defs>
<rect width="{W}" height="{H}" fill="url(#spot)"/>{grain(.04)}<rect y="748" width="{W}" height="1.5" fill="#c9a659" opacity=".35"/>
<g mask="url(#rm)"><g transform="translate(0 1496) scale(1 -1)">{T('TYCOON MEDIA', CX - 14, 660, CAPS(150, 'url(#gold)', 18).replace('Cinzel', 'CinzelB').replace('700', '900'), cls='x')}</g></g>
{ext}<g filter="url(#bevel)">{T('TYCOON MEDIA', CX - 14, 660, CAPS(150, 'url(#gold)', 18).replace('Cinzel', 'CinzelB').replace('700', '900'))}</g>
{TAG('Business documentaries', 872, '#bfb391', 42)}''')
BN[33] = ('Laurel', f'''{DEFS}{stage('#1b1913', '#050504')}{grain(.05)}{hair(556, .45)}{hair(886, .45)}
{laurel(760, 724, 168, .3)}<g filter="url(#goldfx)">{T('T', 760, 720, "font:700 200px Cinzel;fill:url(#gold)")}</g>
{L('TYCOON MEDIA', 996, 742, CAPS(98, 'url(#gold)', 10)).replace('<text', '<text filter="url(#goldfx)"')}{L('Business documentaries · Est. MMXXVI', 1002, 822, "font:italic 500 42px CormI;fill:#cbbf9f")}''')
bat = lambda x, h: f'<rect x="{x - 9}" y="{720 - h / 2}" width="18" height="{h}" rx="3" fill="url(#goldw)"/>'
BN[34] = ('Watch dial', f'''{DEFS}<foreignObject x="0" y="0" width="{W}" height="{H}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:{W}px;height:{H}px;
background:radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 0 40%, rgba(0,0,0,.55) 100%), conic-gradient(from 300deg at 50% 50%, rgba(255,255,255,.11), rgba(255,255,255,0) 55deg, rgba(255,255,255,.08) 180deg, rgba(255,255,255,0) 235deg, rgba(255,255,255,.11) 360deg),
repeating-conic-gradient(from 0deg at 50% 50%, #0c0c0d 0deg .25deg, #161617 .25deg .5deg)"></div></foreignObject>
<g filter="url(#bevel)">{''.join(bat(x, 120 if i % 3 == 0 else 70) for i, x in enumerate(range(140, 470, 55)))}{''.join(bat(x, 120 if i % 3 == 0 else 70) for i, x in enumerate(range(2420, 2090, -55)))}</g>
{''.join(f'<rect x="{x}" y="584" width="3" height="{18 if x % 60 else 30}" fill="#c9a659" opacity=".8"/><rect x="{x}" y="{856 - (0 if x % 60 else 12)}" width="3" height="{18 if x % 60 else 30}" fill="#c9a659" opacity=".8"/>' for x in range(560, 2001, 12))}
{WM(714, 124)}{TAG('The stories behind the companies that run the world.', 800, '#c7bc9d', 42)}''')
BN[35] = ('Pinstripe', f'''{DEFS}<defs><filter id="chalk" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.012" numOctaves="2" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .62  0 0 0 0 .52  0 0 0 0 .32  0 0 0 2.4 -.45"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<radialGradient id="vg" cx="50%" cy="50%" r="60%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient></defs>
<rect width="{W}" height="{H}" fill="#0d0d0f"/>{grain(.09)}<g filter="url(#chalk)" opacity=".9">{''.join(f'<rect x="{x}" y="0" width="4" height="{H}" fill="#fff"/>' for x in range(20, W, 62))}</g><rect width="{W}" height="{H}" fill="url(#vg)"/>
<rect x="0" y="600" width="{W}" height="240" fill="#0b0b0c" opacity=".55"/>{WM(704, 128)}{TAG('Business documentaries', 802, '#cbbf9f', 44)}''')
BN[36] = ('Monogram canvas', f'''{DEFS}<defs><pattern id="mono" width="150" height="150" patternUnits="userSpaceOnUse"><text x="75" y="100" text-anchor="middle" style="font:900 66px CinzelB;fill:#3b2f17">T</text>
<rect x="-6" y="-6" width="12" height="12" fill="#2c2412" transform="rotate(45 0 0)"/><rect x="144" y="144" width="12" height="12" fill="#2c2412" transform="rotate(45 150 150)"/><rect x="144" y="-6" width="12" height="12" fill="#2c2412" transform="rotate(45 150 0)"/><rect x="-6" y="144" width="12" height="12" fill="#2c2412" transform="rotate(45 0 150)"/></pattern></defs>
<rect width="{W}" height="{H}" fill="#0c0b09"/><rect width="{W}" height="{H}" fill="url(#mono)"/>
<rect x="610" y="568" width="1340" height="306" rx="20" fill="#080706"/><rect x="610" y="568" width="1340" height="306" rx="20" fill="none" stroke="url(#goldw)" stroke-width="5" filter="url(#bevel)"/><rect x="628" y="586" width="1304" height="270" rx="12" fill="none" stroke="url(#goldw)" stroke-width="1.6" opacity=".8"/>
{WM(704, 120, 18)}{TAG('The stories behind the companies that run the world.', 804, '#cbbf9f', 42)}''')
BN[37] = ('Black marble', f'''{DEFS}<foreignObject x="0" y="0" width="{W}" height="{H}"><canvas xmlns="http://www.w3.org/1999/xhtml" id="mb" width="1280" height="720" style="width:{W}px;height:{H}px"></canvas></foreignObject>
<defs><radialGradient id="vg2" cx="50%" cy="50%" r="62%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".25" stop-color="#000" stop-opacity=".55"/><stop offset=".75" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#vg2)"/><rect y="560" width="{W}" height="330" fill="url(#band)"/>
{WM(706, 130)}{TAG('The stories behind the companies that run the world.', 816, '#d9cba6', 44)}''')
fan = lambda ox, flip: ''.join(f'<line x1="{ox}" y1="932" x2="{ox + 380 * math.cos(math.radians(a)) * flip:.0f}" y2="{932 - 380 * math.sin(math.radians(a)):.0f}" stroke="url(#goldw)" stroke-width="{3 if i % 2 == 0 else 1.5}" opacity="{.85 if i % 2 == 0 else .5}"/>' for i, a in enumerate(range(10, 91, 8)))
BN[38] = ('Gatsby', f'''{DEFS}{stage('#16140f', '#050504')}{grain(.05)}{fan(0, 1)}{fan(W, -1)}
<path d="M620 560 H1940 V600 H1980 V842 H1940 V882 H620 V842 H580 V600 H620 Z" fill="#0a0907" stroke="url(#goldw)" stroke-width="5"/><path d="M640 578 H1920 V618 H1960 V824 H1920 V864 H640 V824 H600 V618 H640 Z" fill="none" stroke="url(#goldw)" stroke-width="1.8"/>
{''.join(f'<line x1="{CX}" y1="560" x2="{CX + 150 * math.cos(math.radians(a)):.0f}" y2="{560 - 150 * math.sin(math.radians(a)):.0f}" stroke="url(#goldw)" stroke-width="2" opacity=".8"/>' for a in range(20, 161, 10))}
{WM(706, 122, 18)}{TAG('The stories behind the companies that run the world.', 808, '#cbbf9f', 42)}''')
BN[39] = ('Gold leaf', f'''{DEFS}<defs><filter id="velvet" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0025" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 .075 0  0 0 0 .07 0  0 0 0 .075 0  0 0 0 0 1"/></filter></defs>
<rect width="{W}" height="{H}" fill="#000"/><rect width="{W}" height="{H}" filter="url(#velvet)"/>{grain(.05)}
<g filter="url(#hammer)"><rect y="560" width="{W}" height="6" fill="url(#goldw)"/><rect y="878" width="{W}" height="6" fill="url(#goldw)"/></g>
{WM(712, 132, 20, 'hammer')}{TAG('Business documentaries · Est. MMXXVI', 820, '#cbbf9f', 44)}''')
BN[40] = ('Black lacquer', f'''{DEFS}<defs><linearGradient id="lac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1c1e"/><stop offset=".5" stop-color="#070707"/><stop offset="1" stop-color="#0f0f10"/></linearGradient>
<linearGradient id="refl" x1="0" y1="0" x2="1" y2=".35"><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".36" stop-color="#fff" stop-opacity=".025"/><stop offset=".44" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="inlay"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="#000" flood-opacity=".85"/><feComposite in2="d" operator="in" result="groove"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b"/><feSpecularLighting in="b" surfaceScale="1.6" specularConstant=".9" specularExponent="40" lighting-color="#fff6df" result="sp"><feDistantLight azimuth="235" elevation="50"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".5" result="lit"/><feMerge><feMergeNode in="groove"/><feMergeNode in="lit"/></feMerge></filter></defs>
<rect width="{W}" height="{H}" fill="url(#lac)"/><rect width="{W}" height="{H}" fill="url(#refl)"/>
<rect y="566" width="{W}" height="4" fill="url(#goldw)" filter="url(#inlay)"/><rect y="872" width="{W}" height="4" fill="url(#goldw)" filter="url(#inlay)"/>
<g filter="url(#inlay)">{T('TYCOON MEDIA', CX, 712, CAPS(130, 'url(#gold)', 20))}</g>{TAG('The stories behind the companies that run the world.', 814, '#cbbf9f', 42)}''')
PRE = {37: pfp3.NOISE_JS + "marble('mb', 1280, 720, 1 / 230, 9.7);"}

def shoot(nums):
    from playwright.sync_api import sync_playwright
    res = {}
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        for n in nums:
            html = page(W, H, BN[n][1]).replace('<style>', '<style>' + pfp2.EXTRA, 1).replace('</body>', b1.AFTER + '</body>')
            if n in PRE: html = html.replace('<script>\nasync function go', f'<script>{PRE[n]}</script><script>\nasync function go', 1)
            html = html.replace("document.body.dataset.ready = '1'; }", "if (window.after) window.after(); document.body.dataset.ready = '1'; }")
            f = D / 'png' / f'{n:02d}.html'; f.write_text(html); pg.goto('file://' + str(f)); pg.wait_for_function("document.body.dataset.ready === '1'", timeout=90000); pg.wait_for_timeout(200)
            pg.screenshot(path=str(D / 'png' / f'{n:02d}.png')); res[n] = json.loads(pg.evaluate('document.body.dataset.boxes || "[]"'))
        br.close()
    bad = [(n, t, l, tp, r, bt) for n, boxes in res.items() for t, l, tp, r, bt in boxes if l < X0 or r > X1 or tp < Y0 or bt > Y1]
    for x in bad: print('FAIL outside the phone area:', x)
    return bad
def sheets(nums):
    fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22)
    rw, rh = 2200, 330; sh = Image.new('RGB', (rw, rh * len(nums) + 20), '#0F0F0F')
    for i, n in enumerate(nums):
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB'); y = 20 + i * rh
        sh.paste(im.crop((0, Y0, W, Y1)).resize((1300, 215), Image.LANCZOS), (60, y)); sh.paste(im.crop((X0, Y0, X1, Y1)).resize((620, 170), Image.LANCZOS), (1500, y))
        sh.paste(pfp.circ(Image.open(B / 'pfp3' / 'master_1600' / f'{n:02d}.png').convert('RGB'), 84, '#0F0F0F'), (100, y + 228))
        d = ImageDraw.Draw(sh); d.text((200, y + 236), f'B{n}  {BN[n][0]}', fill='#fff', font=fnt); d.text((200, y + 274), f'with P{n} · computer view (left), phone view (right)', fill='#9a9a9a', font=small)
    sh.save(D / 'sheet_desktop_phone.jpg', quality=88)
    tv = Image.new('RGB', (5 * 520, 2 * 330), '#0F0F0F')
    for i, n in enumerate(nums):
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB').resize((480, 270), Image.LANCZOS); x, y = (i % 5) * 520 + 20, (i // 5) * 330 + 20
        tv.paste(im, (x, y)); ImageDraw.Draw(tv).text((x, y + 276), f'B{n}  {BN[n][0]} (TV: the whole image)', fill='#ddd', font=small)
    tv.save(D / 'sheet_tv.jpg', quality=88)
if __name__ == '__main__':
    nums = [int(x) for x in sys.argv[1:]] or list(BN)
    bad = shoot(nums)
    for n in nums:
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB'); out = D / 'upload_2560x1440' / f'TycoonMedia_Banner_{n:02d}_{BN[n][0].replace(" ", "-")}.jpg'
        im.save(out, quality=93, optimize=True, progressive=True); assert out.stat().st_size < 6 * 1024 * 1024, out
    sheets(sorted(BN)); print('done', nums, 'fails', len(bad))
