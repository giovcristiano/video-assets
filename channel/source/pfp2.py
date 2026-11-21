"""Tycoon Media: 15 more profile pictures, premium (P16-P30), after Gio: "I dont like any of them give me 15 more and idk like premium looking".
Real materials, done quietly: gold and silver foil with light on it, blind embossing, engraving, wax, spun titanium, a proof coin; one mark, lots of air.
python3 pfp2.py [numbers]  -> pfp2/master_1600/*.png, pfp2/upload_800/*.png, pfp2/sheet.jpg"""
import sys, math
from art import *
from PIL import Image, ImageDraw, ImageFont
import pfp
S = 1600; C = 800
D = B / 'pfp2'; (D / 'master_1600').mkdir(parents=True, exist_ok=True); (D / 'upload_800').mkdir(parents=True, exist_ok=True)
def _f(p): return f"url('file://{NM}/{p}') format('woff2')"
EXTRA = ''.join(f"@font-face{{font-family:{n};src:{_f(p)};{x}}}" for n, p, x in [
    ('Cinzel', '@fontsource/cinzel/files/cinzel-latin-700-normal.woff2', 'font-weight:700'), ('CinzelB', '@fontsource/cinzel/files/cinzel-latin-900-normal.woff2', 'font-weight:900'),
    ('Gilda', '@fontsource/gilda-display/files/gilda-display-latin-400-normal.woff2', ''), ('Prata', '@fontsource/prata/files/prata-latin-400-normal.woff2', ''),
    ('Marcellus', '@fontsource/marcellus/files/marcellus-latin-400-normal.woff2', '')])
def T(txt, cx, cy, style, extra=''):
    return f'<text data-cx="{cx}" data-cy="{cy}" style="{style}" {extra}>{txt}</text>'
def grain(a=.05, w=S, h=S): return GRAIN.format(a=a) + f'<rect width="{w}" height="{h}" filter="url(#grain)"/>'
# materials
GOLD = '''<linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="420" y1="360" x2="1180" y2="1240">
<stop offset="0" stop-color="#7d5d24"/><stop offset=".18" stop-color="#e7cf8b"/><stop offset=".36" stop-color="#b08636"/><stop offset=".55" stop-color="#f4e3a6"/><stop offset=".74" stop-color="#97722f"/><stop offset=".9" stop-color="#dcc07a"/><stop offset="1" stop-color="#8a6a2c"/></linearGradient>'''
SILVER = '''<linearGradient id="silver" gradientUnits="userSpaceOnUse" x1="420" y1="360" x2="1180" y2="1240">
<stop offset="0" stop-color="#7d838a"/><stop offset=".2" stop-color="#eef1f4"/><stop offset=".4" stop-color="#a3a9b0"/><stop offset=".58" stop-color="#f8fafb"/><stop offset=".78" stop-color="#8a9097"/><stop offset="1" stop-color="#d5d9dd"/></linearGradient>'''
BEVEL = '''<filter id="bevel" x="-25%" y="-25%" width="150%" height="150%">
<feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
<feSpecularLighting in="b" surfaceScale="7" specularConstant="1.05" specularExponent="26" lighting-color="#fff8e6" result="sp"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
<feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".6" result="lit"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="14" result="sb"/><feOffset in="sb" dy="16" result="so"/><feFlood flood-color="#000" flood-opacity=".6"/><feComposite in2="so" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter>'''
EMBOSS = '''<filter id="emboss" x="-25%" y="-25%" width="150%" height="150%">
<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/>
<feSpecularLighting in="b" surfaceScale="9" specularConstant="1.25" specularExponent="16" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="34"/></feSpecularLighting>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/>
<feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".42" result="lit"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="10" result="sb"/><feOffset in="sb" dx="10" dy="16" result="so"/><feFlood flood-color="#000" flood-opacity=".85"/><feComposite in2="so" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter>'''
DEBOSS = '''<filter id="deboss" x="-20%" y="-20%" width="140%" height="140%">
<feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
<feOffset in="b" dx="7" dy="10" result="o"/><feComposite in="SourceAlpha" in2="o" operator="arithmetic" k2="1" k3="-1" result="in1"/>
<feFlood flood-color="#000" flood-opacity=".8"/><feComposite in2="in1" operator="in" result="ish"/>
<feOffset in="b" dx="-5" dy="-7" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="arithmetic" k2="1" k3="-1" result="in2"/>
<feFlood flood-color="#fff" flood-opacity=".28"/><feComposite in2="in2" operator="in" result="ihi"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ish"/><feMergeNode in="ihi"/></feMerge></filter>'''
DEFS = f'<defs>{GOLD}{SILVER}{BEVEL}{EMBOSS}{DEBOSS}</defs>'
def stage(c0, c1, cy='40%'):
    return f'<defs><radialGradient id="bg" cx="50%" cy="{cy}" r="75%"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></radialGradient></defs><rect width="{S}" height="{S}" fill="url(#bg)"/>'
def ring(r, w, paint, op=1): return f'<circle cx="{C}" cy="{C}" r="{r}" fill="none" stroke="{paint}" stroke-width="{w}" opacity="{op}"/>'
P = {}
P[16] = ('Gold foil', f'''{DEFS}{stage('#1b1913', '#080807')}{grain(.05)}
{ring(702, 3.2, 'url(#gold)')}{ring(722, 1.2, 'url(#gold)', .8)}
{T('T', C, 800, "font:700 940px Cinzel;fill:url(#gold)", 'filter="url(#bevel)"')}''')
P[17] = ('Blind emboss', f'''{DEFS}{stage('#262626', '#0d0d0d', '30%')}{grain(.05)}
<defs><filter id="emb2" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b"/><feSpecularLighting in="b" surfaceScale="10" specularConstant="1.9" specularExponent="14" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="36"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".55" result="lit"/><feGaussianBlur in="SourceAlpha" stdDeviation="12" result="sb"/><feOffset in="sb" dx="12" dy="20" result="so"/><feFlood flood-color="#000" flood-opacity=".95"/><feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter></defs>{T('T', C, 800, "font:700 1000px Cinzel;fill:#2a2a2a", 'filter="url(#emb2)"')}''')
P[18] = ('Monogram', f'''{DEFS}{stage('#18264a', '#070d1c')}{grain(.05)}
{ring(702, 3, 'url(#gold)')}
<g filter="url(#bevel)"><text data-cx="958" data-cy="840" style="font:700 640px Cinzel;fill:url(#gold)">M</text>
<text data-cx="640" data-cy="760" style="font:700 760px Cinzel;fill:url(#gold);stroke:#0d1530;stroke-width:26px;paint-order:stroke">T</text></g>''')
hatch = ''.join(f'<line x1="{x}" y1="0" x2="{x - 1600}" y2="1600" stroke="url(#gold)" stroke-width="3.4"/>' for x in range(0, 3300, 11))
P[19] = ('Engraved', f'''{DEFS}{stage('#16140f', '#070706')}{grain(.04)}
<defs><clipPath id="tc"><text data-cx="{C}" data-cy="{C}" style="font:900 1020px CinzelB">T</text></clipPath></defs>
<g clip-path="url(#tc)">{hatch}</g>{T('T', C, 800, "font:900 1020px CinzelB;fill:none;stroke:url(#gold);stroke-width:7px")}
{ring(700, 2.5, 'url(#gold)')}{''.join(f'<circle cx="{C + 722 * math.cos(math.radians(a)):.1f}" cy="{C + 722 * math.sin(math.radians(a)):.1f}" r="3.4" fill="#c9a45a"/>' for a in range(0, 360, 4))}''')
P[20] = ('Wax seal', f'''{DEFS}<defs><filter id="wob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="80"/></filter>
<radialGradient id="wax" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#a42a26"/><stop offset=".6" stop-color="#7a1716"/><stop offset="1" stop-color="#4c0b0b"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="#EEE4D2"/>{grain(.08)}
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="14" result="sb"/><feOffset in="sb" dx="10" dy="18" result="so"/><feFlood flood-color="#3a2a14" flood-opacity=".55"/><feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<g filter="url(#soft)"><circle cx="{C}" cy="{C + 10}" r="640" fill="url(#wax)" filter="url(#wob)"/></g>
<circle cx="{C}" cy="{C}" r="480" fill="#5e1010" filter="url(#deboss)"/><circle cx="{C}" cy="{C}" r="452" fill="none" stroke="#a83a33" stroke-width="5" opacity=".7"/>
<g filter="url(#bevel)">{T('T', C, 805, "font:700 600px Cinzel;fill:#b0352f")}</g>''')
P[21] = ('Titanium', f'''{DEFS}<foreignObject x="0" y="0" width="{S}" height="{S}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:{S}px;height:{S}px;border-radius:50%;
background:repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,.035) 0 2px, rgba(0,0,0,.035) 2px 4px),
conic-gradient(from 20deg, #8f959c, #e4e8ec, #9aa1a8, #c9ced3, #7f868d, #eef1f4, #949aa1, #d3d7db, #8f959c)"></div></foreignObject>
<circle cx="{C}" cy="{C}" r="800" fill="none" stroke="#5c6167" stroke-width="40" opacity=".55"/>
{T('T', C, 800, "font:600 920px Arch;font-stretch:112%;fill:#4b5056", 'data-st="semi-expanded" filter="url(#deboss)"')}''')
dia = ''.join(f'<rect x="{C - 13}" y="{C - 702 - 13}" width="26" height="26" fill="url(#gold)" transform="rotate({a} {C} {C}) rotate(45 {C} {C - 702})"/>' for a in (0, 90, 180, 270))
P[22] = ('Emerald club', f'''{DEFS}{stage('#11503f', '#04211a')}{grain(.05)}
{ring(702, 4, 'url(#gold)')}{dia}
{T('T', C, 800, "font:700 900px Cinzel;fill:url(#gold)", 'filter="url(#bevel)"')}''')
P[23] = ('Oxblood', f'''{DEFS}{stage('#6e1a1f', '#2c0709')}{grain(.07)}
<rect x="455" y="300" width="690" height="1000" rx="36" fill="none" stroke="#efe3cc" stroke-width="7"/><rect x="480" y="325" width="640" height="950" rx="24" fill="none" stroke="#efe3cc" stroke-width="2.5"/>
{T('T', C, 800, "font:400 860px Prata;fill:#F1E6CF")}''')
P[24] = ('Porcelain', f'''<defs><radialGradient id="po" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3efe7"/><stop offset="1" stop-color="#e2dccf"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="url(#po)"/>{grain(.035)}{T('T', C, 800, "font:400 1040px Gilda;fill:#121110")}''')
P[25] = ('Foil on cream', f'''{DEFS}<rect width="{S}" height="{S}" fill="#F2EADA"/>{grain(.09)}
<g filter="url(#deboss)"><circle cx="{C}" cy="{C}" r="640" fill="none" stroke="#e6dcc6" stroke-width="14"/></g>
<defs><linearGradient id="goldd" gradientUnits="userSpaceOnUse" x1="420" y1="360" x2="1180" y2="1240"><stop offset="0" stop-color="#5e4416"/><stop offset=".22" stop-color="#b38c3c"/><stop offset=".42" stop-color="#6a4d1b"/><stop offset=".6" stop-color="#c9a456"/><stop offset=".8" stop-color="#5b4214"/><stop offset="1" stop-color="#a07c34"/></linearGradient></defs>{ring(640, 6, 'url(#goldd)')}<g filter="url(#deboss)">{T('T', C, 800, "font:700 900px Cinzel;fill:url(#goldd)")}</g>''')
P[26] = ('Black couture', f'''<rect width="{S}" height="{S}" fill="#050505"/>{T('T', C, 790, "font:400 1180px Prata;fill:#F7F5F0")}''')
mill = ''.join(f'<rect x="{C - 7}" y="{C - 700}" width="14" height="46" fill="{"#f0d996" if i % 2 else "#9c7a33"}" transform="rotate({i * 1.5} {C} {C})"/>' for i in range(240))
P[27] = ('Proof coin', f'''{DEFS}<defs><radialGradient id="field" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#6b5124"/><stop offset=".7" stop-color="#3a2b12"/><stop offset="1" stop-color="#2a1f0c"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="#070707"/><g filter="url(#bevel)"><circle cx="{C}" cy="{C}" r="700" fill="url(#gold)"/></g>{mill}
<circle cx="{C}" cy="{C}" r="636" fill="url(#gold)"/><circle cx="{C}" cy="{C}" r="590" fill="url(#field)"/>
<g filter="url(#bevel)">{ring(612, 16, 'url(#gold)')}{T('T', C, 800, "font:700 760px Cinzel;fill:url(#gold)")}</g>''')
oct_ = lambda r: ' '.join(f'{C + r * math.cos(math.radians(22.5 + 45 * i)):.1f},{C + r * math.sin(math.radians(22.5 + 45 * i)):.1f}' for i in range(8))
P[28] = ('Hallmark', f'''{DEFS}{stage('#1a1a1c', '#060607')}{grain(.04)}
<polygon points="{oct_(660)}" fill="none" stroke="url(#gold)" stroke-width="9"/><polygon points="{oct_(622)}" fill="none" stroke="url(#gold)" stroke-width="2.5"/>
{''.join(f'<circle cx="{C + 660 * math.cos(math.radians(22.5 + 45 * i)):.1f}" cy="{C + 660 * math.sin(math.radians(22.5 + 45 * i)):.1f}" r="13" fill="#d9bd76"/>' for i in range(8))}
{T('T', C, 800, "font:700 820px Cinzel;fill:url(#gold)", 'filter="url(#bevel)"')}''')
P[29] = ('Two-tone', f'''{DEFS}<defs><clipPath id="rh"><rect x="{C}" y="0" width="{C}" height="{S}"/></clipPath><clipPath id="lh"><rect x="0" y="0" width="{C}" height="{S}"/></clipPath></defs>
<rect width="{S}" height="{S}" fill="#0a0a0a"/><rect x="{C}" width="{C}" height="{S}" fill="url(#gold)"/>{grain(.04)}
<g clip-path="url(#lh)">{T('T', C, 800, "font:700 1000px Cinzel;fill:url(#gold)")}</g><g clip-path="url(#rh)">{T('T', C, 800, "font:700 1000px Cinzel;fill:#0a0a0a")}</g>''')
P[30] = ('Navy silver', f'''{DEFS}{stage('#1a2c52', '#060d1d')}{grain(.05)}
{ring(700, 3, 'url(#silver)')}{ring(720, 1.2, 'url(#silver)', .8)}
{T('T', C, 800, "font:400 1000px Gilda;fill:url(#silver)", 'filter="url(#bevel)"')}''')

def build(nums):
    jobs = []
    for n in nums:
        html = page(S, S, P[n][1]).replace('<style>', '<style>' + EXTRA, 1); jobs.append((html, D / 'master_1600' / f'{n:02d}.png'))
    render(jobs, S, S)
    for n in nums:
        im = Image.open(D / 'master_1600' / f'{n:02d}.png').convert('RGB'); name = P[n][0].replace(' ', '-')
        im.resize((800, 800), Image.LANCZOS).save(D / 'upload_800' / f'TycoonMedia_PFP_{n:02d}_{name}.png', optimize=True)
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
