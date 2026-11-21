"""Tycoon Media: 15 profile pictures.  python3 pfp.py [numbers]  -> pfp/master_1600/*.png, pfp/upload_800/*.png, pfp/sheet.jpg"""
import sys, math
from art import *
from PIL import Image, ImageDraw, ImageFont
S = 1600; C = 800
D = B / 'pfp'; (D / 'master_1600').mkdir(parents=True, exist_ok=True); (D / 'upload_800').mkdir(parents=True, exist_ok=True)
def T(txt, cx, cy, style, st=''):
    return f'<text data-cx="{cx}" data-cy="{cy}" {"data-st=" + chr(34) + st + chr(34) if st else ""} style="{style}">{txt}</text>'
def grain(a=.07): return GRAIN.format(a=a) + f'<rect width="{S}" height="{S}" filter="url(#grain)"/>'
P = {}
# 1 Highlighter: the films' marker sweeping a black T on paper
P[1] = ('Highlighter', f'''<rect width="{S}" height="{S}" fill="#FBFAF5"/>{grain()}
<g transform="rotate(-4 800 800)"><path d="M190 640 C175 632 205 600 250 600 L1380 586 C1430 586 1448 608 1442 640 L1450 1004 C1452 1030 1428 1046 1386 1048 L232 1060 C190 1062 170 1040 176 1006 Z" fill="{YEL}" opacity=".94"/></g>
{T('T', C, 800, f"font:800 1120px Arch;fill:{INK}")}''')
# 2 Masthead: a newspaper serif T between double rules
P[2] = ('Masthead', f'''<rect width="{S}" height="{S}" fill="#EEE6D4"/>{grain(.09)}
<rect y="300" width="{S}" height="16" fill="#1a1713"/><rect y="330" width="{S}" height="5" fill="#1a1713"/>
<rect y="1265" width="{S}" height="5" fill="#1a1713"/><rect y="1284" width="{S}" height="16" fill="#1a1713"/>
{T('T', C, 800, "font:800 1080px News;font-variation-settings:'opsz' 72;fill:#16130f")}''')
# 3 Cursor: the chapter cards' typed question, reduced to a T and its cursor
P[3] = ('Cursor', f'''<defs>{LIGHT}</defs><rect width="{S}" height="{S}" fill="url(#lt)"/>
{T('T', 690, 800, f"font:800 1000px Arch;fill:{OFF}")}<rect x="1105" y="436" width="118" height="728" rx="8" fill="{YEL}"/>''')
# 4 T-account: the accountant's T on ledger paper
rules = ''.join(f'<rect y="{y}" width="{S}" height="3" fill="#adc8af"/>' for y in range(60, S, 84))
P[4] = ('T-account', f'''<rect width="{S}" height="{S}" fill="#F2F5EA"/>{rules}<rect x="250" width="4" height="{S}" fill="#e3a4a0"/><rect x="262" width="4" height="{S}" fill="#e3a4a0"/>{grain(.06)}
<rect x="280" y="452" width="1040" height="116" fill="#1b1d1a"/><rect x="742" y="452" width="116" height="846" fill="#1b1d1a"/>
<text x="420" y="760" style="font:500 150px Plex;fill:#1b1d1a;opacity:.8">Dr</text><text x="960" y="760" style="font:500 150px Plex;fill:#1b1d1a;opacity:.8">Cr</text>''')
# 5 Certificate: share-certificate engraving (guilloche) round a Bodoni T
P[5] = ('Certificate', f'''<rect width="{S}" height="{S}" fill="#F1EBDA"/>{grain(.07)}
{rosette(C, C, 590, 92, 36, 14, 2.4, '#1f4d3c', .9)}{rosette(C, C, 405, 54, 24, 10, 2.0, '#1f4d3c', .85)}
<circle cx="{C}" cy="{C}" r="318" fill="#F1EBDA"/><circle cx="{C}" cy="{C}" r="318" fill="none" stroke="#1f4d3c" stroke-width="7"/><circle cx="{C}" cy="{C}" r="296" fill="none" stroke="#1f4d3c" stroke-width="2.5"/>
<circle cx="{C}" cy="{C}" r="712" fill="none" stroke="#1f4d3c" stroke-width="9"/><circle cx="{C}" cy="{C}" r="736" fill="none" stroke="#1f4d3c" stroke-width="3"/>
{T('T', C, 806, "font:800 560px Bodoni;font-variation-settings:'opsz' 28;fill:#1d4a39")}''')
# 6 Deco: a stepped 1920s T over a sunburst
rays = ''.join(f'<line x1="800" y1="1230" x2="{800 + 1500 * math.cos(math.radians(a)):.0f}" y2="{1230 - 1500 * math.sin(math.radians(a)):.0f}" stroke="#C9A35B" stroke-width="{7 if i % 2 == 0 else 3}" opacity="{.55 if i % 2 == 0 else .35}"/>' for i, a in enumerate(range(12, 169, 6)))
P[6] = ('Deco', f'''<rect width="{S}" height="{S}" fill="#0E0D0B"/>{rays}
<rect x="560" y="330" width="480" height="64" fill="#C9A35B"/><rect x="455" y="402" width="690" height="72" fill="#C9A35B"/><rect x="360" y="482" width="880" height="86" fill="#C9A35B"/>
<rect x="712" y="568" width="176" height="700" fill="#C9A35B"/><rect x="762" y="610" width="12" height="620" fill="#0E0D0B"/><rect x="826" y="610" width="12" height="620" fill="#0E0D0B"/>
<rect x="640" y="1268" width="320" height="44" fill="#C9A35B"/><rect x="590" y="1320" width="420" height="34" fill="#C9A35B"/>
<circle cx="{C}" cy="{C}" r="730" fill="none" stroke="#C9A35B" stroke-width="8"/><circle cx="{C}" cy="{C}" r="752" fill="none" stroke="#C9A35B" stroke-width="3"/>''')
# 7 Signal: one giant black T on signal orange
P[7] = ('Signal', f'''<rect width="{S}" height="{S}" fill="#FF5A1F"/>{T('T', C, 835, "font:400 1460px Anton;fill:#111")}''')
# 8 Old money: cream serif on bank green
P[8] = ('Old money', f'''<rect width="{S}" height="{S}" fill="#0F3B2D"/>{grain(.05)}
<circle cx="{C}" cy="{C}" r="690" fill="none" stroke="#EFE4CD" stroke-width="6" opacity=".9"/><circle cx="{C}" cy="{C}" r="716" fill="none" stroke="#EFE4CD" stroke-width="2" opacity=".6"/>
{T('T', C, 800, "font:800 1000px Play;fill:#F0E5CF")}''')
# 9 Manhattan: New York at night from the ISS (NASA, public domain)
P[9] = ('Manhattan', f'''<defs><radialGradient id="vg" cx="50%" cy="50%" r="55%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
<filter id="ts"><feDropShadow dx="0" dy="18" stdDeviation="36" flood-color="#000" flood-opacity=".75"/></filter></defs>
<image href="file://{PH}/nyc_night.jpg" x="-600" y="-25" width="2400" height="1600" preserveAspectRatio="xMidYMid slice" style="filter:brightness(1.25) saturate(1.1)"/>
<rect width="{S}" height="{S}" fill="#000" opacity=".28"/><rect width="{S}" height="{S}" fill="url(#vg)"/>
{T('T', C, 800, f"font:800 1000px Arch;fill:#fff;filter:url(#ts)")}''')
# 10 Card: a paper card on the films' stage
P[10] = ('Paper card', f'''<defs>{LIGHT}<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="34" stdDeviation="44" flood-color="#000" flood-opacity=".7"/></filter></defs>
<rect width="{S}" height="{S}" fill="url(#lt)"/><rect x="430" y="320" width="740" height="960" rx="54" fill="#FBFAF6" filter="url(#sh)"/>
{T('T', C, 800, f"font:800 660px Arch;fill:{INK}")}''')
# 11 Monogram: TM set like the films' numbers, the last letter in the accent
P[11] = ('Monogram', f'''<defs>{LIGHT}</defs><rect width="{S}" height="{S}" fill="url(#lt)"/>
<text data-cx="{C}" data-cy="{C}" style="font:900 740px Arch;letter-spacing:-26px"><tspan fill="{OFF}">T</tspan><tspan fill="{YEL}">M</tspan></text>''')
# 12 Timeline: four points on one line, the last one still open
P[12] = ('Timeline', f'''<defs>{LIGHT}</defs><rect width="{S}" height="{S}" fill="url(#lt)"/>
<rect x="300" y="779" width="700" height="42" fill="{OFF}"/><line x1="1000" y1="800" x2="1170" y2="800" stroke="{OFF}" stroke-width="42" stroke-dasharray="46 34"/>
<circle cx="330" cy="800" r="96" fill="{OFF}"/><circle cx="645" cy="800" r="96" fill="{OFF}"/><circle cx="960" cy="800" r="96" fill="{OFF}"/>
<circle cx="1275" cy="800" r="84" fill="#141416" stroke="{YEL}" stroke-width="34"/>''')
# 13 Title card: a cinematic serif italic T
P[13] = ('Title card', f'''<defs><radialGradient id="lt2" cx="50%" cy="34%" r="70%"><stop offset="0" stop-color="#2b2723"/><stop offset="1" stop-color="#0b0a09"/></radialGradient></defs>
<rect width="{S}" height="{S}" fill="url(#lt2)"/>{T('T', 780, 760, "font:italic 700 1180px Corm;fill:#F2ECE0")}<rect x="560" y="1232" width="480" height="7" fill="#F2ECE0" opacity=".75"/>''')
# 14 Story arc: the rise, the near-death, the comeback, in one line
P[14] = ('Story arc', f'''<defs>{LIGHT}</defs><rect width="{S}" height="{S}" fill="url(#lt)"/>
<rect x="250" y="1210" width="1100" height="10" fill="{OFF}" opacity=".22"/>
<path d="M300 1040 C410 930 470 760 590 760 C700 760 720 1080 860 1080 C1010 1080 1080 720 1225 520" fill="none" stroke="{OFF}" stroke-width="74" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="1235" cy="505" r="104" fill="{YEL}"/>''')
# 15 Horizon: the night side of the Earth from the ISS (NASA, public domain)
P[15] = ('Horizon', f'''<defs><filter id="ts2"><feDropShadow dx="0" dy="14" stdDeviation="30" flood-color="#000" flood-opacity=".7"/></filter></defs>
<image href="file://{PH}/night_bosporus.jpg" x="-610" y="-262" width="2820" height="1880" preserveAspectRatio="xMidYMid slice" style="filter:brightness(1.15) saturate(1.15)"/>
{T('T', C, 610, f"font:800 820px Arch;fill:#fff;filter:url(#ts2)")}''')

def circ(im, d, bg):
    big = im.resize((d * 4, d * 4), Image.LANCZOS); m = Image.new('L', (d * 4, d * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    out = Image.new('RGB', (d * 4, d * 4), bg); out.paste(big, (0, 0), m); return out.resize((d, d), Image.LANCZOS)
def sheet(nums, path):
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30) if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else ImageFont.load_default()
    cw, chh = 560, 620; cols = 5; rows = (len(nums) + cols - 1) // cols; sh = Image.new('RGB', (cw * cols, chh * rows), '#1b1b1d')
    for i, n in enumerate(nums):
        im = Image.open(D / 'master_1600' / f'{n:02d}.png').convert('RGB'); x0, y0 = (i % cols) * cw, (i // cols) * chh
        dark = Image.new('RGB', (cw, 400), '#0F0F0F'); dark.paste(circ(im, 330, '#0F0F0F'), (24, 35))
        for d, yy in ((98, 40), (48, 170), (24, 252)): dark.paste(circ(im, d, '#0F0F0F'), (395 + (98 - d) // 2, yy))
        light = Image.new('RGB', (cw, 150), '#FFFFFF')
        for d, xx in ((98, 40), (48, 200), (24, 300)): light.paste(circ(im, d, '#FFFFFF'), (xx, (150 - d) // 2))
        sh.paste(dark, (x0, y0)); sh.paste(light, (x0, y0 + 400)); ImageDraw.Draw(sh).text((x0 + 24, y0 + 568), f'P{n}  {P[n][0]}', fill='#FFFFFF', font=font)
    sh.save(path, quality=90)
if __name__ == '__main__':
    nums = [int(x) for x in sys.argv[1:]] or list(P)
    render([(page(S, S, P[n][1]), D / 'master_1600' / f'{n:02d}.png') for n in nums], S, S)
    for n in nums:
        im = Image.open(D / 'master_1600' / f'{n:02d}.png').convert('RGB'); name = P[n][0].replace(' ', '-').replace('/', '-')
        im.resize((800, 800), Image.LANCZOS).save(D / 'upload_800' / f'TycoonMedia_PFP_{n:02d}_{name}.png', optimize=True)
    sheet(sorted(P) if not sys.argv[1:] else nums, D / ('sheet.jpg' if not sys.argv[1:] else 'sheet_part.jpg')); print('done', nums)
