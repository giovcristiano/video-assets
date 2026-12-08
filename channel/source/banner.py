"""Tycoon Media: 15 banners, banner N built to sit with profile picture N.  python3 banner.py [numbers]
2560x1440. TV shows all of it; desktop the strip y 509-932; phone only x 507-2053 of the strip. Everything with class="safe" must land inside the phone area."""
import sys, json
from art import *
from PIL import Image, ImageDraw, ImageFont
W, H, CX = 2560, 1440, 1280; Y0, Y1, X0, X1 = 509, 932, 507, 2053
D = B / 'banner'; (D / 'upload_2560x1440').mkdir(parents=True, exist_ok=True); (D / 'png').mkdir(parents=True, exist_ok=True)
def T(txt, cx, cy, style, cls='safe', id=''):
    return f'<text class="{cls}" {f"id={chr(34)}{id}{chr(34)}" if id else ""} data-cx="{cx}" data-cy="{cy}" style="{style}">{txt}</text>'
def L(txt, x, y, style, cls='safe', anchor='start'):
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="{style}">{txt}</text>'
def grain(a=.07): return GRAIN.format(a=a) + f'<rect width="{W}" height="{H}" filter="url(#grain)"/>'
STAGE = f'<defs><radialGradient id="st" cx="50%" cy="48%" r="62%"><stop offset="0" stop-color="#232327"/><stop offset=".6" stop-color="#121214"/><stop offset="1" stop-color="#09090a"/></radialGradient></defs><rect width="{W}" height="{H}" fill="url(#st)"/>'
# after centring: a marker under chars [a..b] of #id; a cursor after the last char of #id
AFTER = """<script>window.after = () => {
 for (const m of document.querySelectorAll('[data-mark]')) { const t = document.getElementById(m.dataset.mark); const fs = parseFloat(getComputedStyle(t).fontSize); const a = +m.dataset.a, b = +m.dataset.b, y = +t.getAttribute('y');
   const x0 = t.getStartPositionOfChar(a).x - 26, x1 = t.getEndPositionOfChar(b).x + 26; m.setAttribute('x', x0); m.setAttribute('width', x1 - x0); m.setAttribute('y', y - fs * .80); m.setAttribute('height', fs * .98); m.setAttribute('transform', `rotate(-1.2 ${(x0 + x1) / 2} ${y - fs * .3})`); }
 for (const c of document.querySelectorAll('[data-cursor]')) { const t = document.getElementById(c.dataset.cursor); const fs = parseFloat(getComputedStyle(t).fontSize); const n = t.textContent.length, y = +t.getAttribute('y');
   c.setAttribute('x', t.getEndPositionOfChar(n - 1).x + fs * .12); c.setAttribute('y', y - fs * .82); c.setAttribute('height', fs * 1.0); }
 const out = []; for (const e of document.querySelectorAll('.safe')) { const r = e.getBoundingClientRect(); out.push([e.textContent.slice(0, 30), Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]); }
 document.body.dataset.boxes = JSON.stringify(out); };</script>"""
BN = {}
# 1 Highlighter: a sheet of paper across the strip, the marker over "Tycoon"
BN[1] = ('Highlighter', f'''{STAGE}<defs><filter id="sh" x="-5%" y="-40%" width="110%" height="180%"><feDropShadow dx="0" dy="26" stdDeviation="30" flood-color="#000" flood-opacity=".7"/></filter>
<filter id="rough"><feTurbulence baseFrequency="0.012 0.2" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter></defs>
<rect x="-40" y="545" width="{W + 80}" height="352" fill="#FBFAF6" filter="url(#sh)"/>{GRAIN.format(a=.06)}<rect y="545" width="{W}" height="352" filter="url(#grain)"/>
<rect data-mark="wm" data-a="0" data-b="5" rx="10" fill="{YEL}" opacity=".95" filter="url(#rough)"/>
{T('Tycoon Media', CX, 690, f"font:800 168px Arch;fill:{INK}", id='wm')}
{T('The real stories behind the companies that run the world.', CX, 818, "font:500 44px Arch;fill:#5d5d5d")}''')
# 2 Masthead: a financial paper's front page
BN[2] = ('Masthead', f'''<rect width="{W}" height="{H}" fill="#EEE6D4"/>{grain(.09)}
<rect y="548" width="{W}" height="14" fill="#1a1713"/><rect y="571" width="{W}" height="4" fill="#1a1713"/>
{T('Tycoon Media', CX, 690, "font:700 196px News;font-variation-settings:'opsz' 72;fill:#16130f;letter-spacing:-2px")}
<rect y="800" width="{W}" height="4" fill="#1a1713"/><rect y="888" width="{W}" height="4" fill="#1a1713"/>
{L('Business documentaries', 600, 860, "font:italic 400 42px NewsI;fill:#2a251e")}{T('Researched from the record', CX, 845, "font:italic 400 42px NewsI;fill:#2a251e")}{L('Est. 2026', 1960, 860, "font:italic 400 42px NewsI;fill:#2a251e", anchor='end')}''')
# 3 Cursor: the chapter cards' typed question
BN[3] = ('Cursor', f'''{STAGE}
{L('Tycoon Media', 600, 604, f"font:800 76px Arch;fill:{OFF}")}
<rect x="600" y="645" width="1360" height="160" rx="34" fill="#18181b" stroke="#303034" stroke-width="3"/>
<text class="safe" id="q" x="664" y="748" style="font:500 66px Arch;fill:{OFF}">How did they really build it?</text><rect data-cursor="q" width="30" rx="3" fill="{YEL}"/>
{L('Business documentaries. One company per film.', 600, 872, "font:500 40px Arch;fill:#8b8b91")}''')
# 4 T-account: what they built against what it cost
rules = ''.join(f'<rect y="{y}" width="{W}" height="3" fill="#adc8af"/>' for y in range(28, H, 56))
BN[4] = ('T-account', f'''<rect width="{W}" height="{H}" fill="#F2F5EA"/>{rules}<rect x="330" width="4" height="{H}" fill="#e3a4a0"/><rect x="342" width="4" height="{H}" fill="#e3a4a0"/>{grain(.06)}
{T('Tycoon Media', CX, 604, "font:700 116px News;font-variation-settings:'opsz' 72;fill:#1b1d1a")}
<rect x="640" y="668" width="1280" height="20" fill="#1b1d1a"/><rect x="1270" y="688" width="20" height="236" fill="#1b1d1a"/>
{T('How they built it', 955, 752, "font:500 48px Plex;fill:#1b1d1a")}{T('What it cost', 1605, 752, "font:500 48px Plex;fill:#1b1d1a")}
{L('the bet, the breakthrough', 1236, 852, "font:500 32px Plex;fill:#1b1d1a;opacity:.62", anchor='end')}{L('the money, the fights', 1324, 852, "font:500 32px Plex;fill:#1b1d1a;opacity:.62")}''')
# 5 Certificate: a share certificate's engraving
BN[5] = ('Certificate', f'''<rect width="{W}" height="{H}" fill="#F1EBDA"/>{grain(.07)}
{waveband(0, W, 566, 16, 64, 8, 2.2, '#1f4d3c', .85)}{waveband(0, W, 878, 16, 64, 8, 2.2, '#1f4d3c', .85)}
<rect y="536" width="{W}" height="4" fill="#1f4d3c"/><rect y="906" width="{W}" height="4" fill="#1f4d3c"/>
{rosette(300, 722, 112, 22, 30, 10, 1.8, '#1f4d3c', .9)}{rosette(300, 722, 62, 12, 18, 8, 1.6, '#1f4d3c', .9)}<circle cx="300" cy="722" r="148" fill="none" stroke="#1f4d3c" stroke-width="5"/>
{rosette(2260, 722, 112, 22, 30, 10, 1.8, '#1f4d3c', .9)}{rosette(2260, 722, 62, 12, 18, 8, 1.6, '#1f4d3c', .9)}<circle cx="2260" cy="722" r="148" fill="none" stroke="#1f4d3c" stroke-width="5"/>
{T('Tycoon Media', CX, 700, "font:700 172px Bodoni;font-variation-settings:'opsz' 18;fill:#1d4a39")}
{T('Business documentaries · Est. 2026', CX, 805, "font:italic 400 46px NewsI;fill:#2b4c40")}''')
# 6 Deco: the age of the first tycoons
rays = ''.join(f'<line x1="1280" y1="1180" x2="{1280 + 2600 * math.cos(math.radians(a)):.0f}" y2="{1180 - 2600 * math.sin(math.radians(a)):.0f}" stroke="#C9A35B" stroke-width="{6 if i % 2 == 0 else 2.5}" opacity="{.5 if i % 2 == 0 else .3}"/>' for i, a in enumerate(range(4, 177, 4)))
BN[6] = ('Deco', f'''<rect width="{W}" height="{H}" fill="#0E0D0B"/>{rays}
<path d="M640 560 H1920 V600 H1950 V842 H1920 V882 H640 V842 H610 V600 H640 Z" fill="#0E0D0B" stroke="#C9A35B" stroke-width="5"/>
<path d="M660 578 H1900 V618 H1930 V824 H1900 V864 H660 V824 H630 V618 H660 Z" fill="none" stroke="#C9A35B" stroke-width="2"/>
{T('TYCOON MEDIA', CX, 702, "font:400 132px Lime;fill:#D9B970;letter-spacing:10px")}
{T('The stories of the companies that run the world', CX, 800, "font:400 46px Poiret;fill:#D9C391;letter-spacing:1px")}''')
# 7 Signal: loud, like the thumbnails
BN[7] = ('Signal', f'''<rect width="{W}" height="{H}" fill="#FF5A1F"/>
{T('TYCOON MEDIA', CX, 688, "font:400 262px Anton;fill:#111;letter-spacing:4px")}
{T("The real stories behind the world's biggest companies.", CX, 852, "font:700 46px Arch;fill:#111")}''')
# 8 Old money: cream serif on bank green
BN[8] = ('Old money', f'''<rect width="{W}" height="{H}" fill="#0F3B2D"/>{grain(.05)}
<rect y="556" width="{W}" height="2" fill="#EFE4CD" opacity=".5"/><rect y="886" width="{W}" height="2" fill="#EFE4CD" opacity=".5"/>
{T('Tycoon Media', CX, 688, "font:800 184px Play;fill:#F0E5CF")}
{T('The companies that run the world, and the people who built them.', CX, 818, "font:italic 400 48px NewsI;fill:#E6DAC0")}''')
# 9 Manhattan: New York at night from the ISS
BN[9] = ('Manhattan', f'''<defs><radialGradient id="dk" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></radialGradient>
<filter id="ts"><feDropShadow dx="0" dy="10" stdDeviation="22" flood-color="#000" flood-opacity=".85"/></filter></defs>
<image href="file://{PH}/nyc_night.jpg" x="0" y="-70" width="{W}" height="1707" preserveAspectRatio="xMidYMid slice" style="filter:brightness(1.2) saturate(1.1)"/>
<rect width="{W}" height="{H}" fill="url(#dk)"/>
{T('Tycoon Media', CX, 680, "font:800 176px Arch;fill:#fff;filter:url(#ts)")}
{T('The stories behind the companies that run the world.', CX, 806, "font:500 50px Arch;fill:#f0f0f0;filter:url(#ts)")}
{L('Photo: NASA', 2040, 918, "font:500 20px Arch;fill:#fff;opacity:.55", anchor='end')}''')
# 10 Paper card: one card on the films' stage
BN[10] = ('Paper card', f'''{STAGE}<defs><filter id="sh" x="-20%" y="-40%" width="140%" height="190%"><feDropShadow dx="0" dy="28" stdDeviation="34" flood-color="#000" flood-opacity=".75"/></filter></defs>
<rect x="640" y="562" width="1280" height="318" rx="26" fill="#FBFAF6" filter="url(#sh)"/>
{T('Tycoon Media', CX, 690, f"font:800 132px Arch;fill:{INK}")}
{T('Business documentaries, one company at a time.', CX, 800, "font:500 42px Arch;fill:#6a6a6a")}''')
# 11 Monogram: stacked name, the last word in the accent, like the films' numbers
BN[11] = ('Monogram', f'''{STAGE}
{L('Tycoon', 600, 700, f"font:900 150px Arch;fill:{OFF};letter-spacing:-3px")}{L('Media', 600, 846, f"font:900 150px Arch;fill:{YEL};letter-spacing:-3px")}
<rect x="1318" y="592" width="5" height="268" fill="#3d3d42"/>
{L('Business documentaries.', 1366, 668, f"font:700 46px Arch;fill:{OFF}")}{L('The real story behind', 1366, 738, "font:500 44px Arch;fill:#a3a3a9")}{L('the companies that run the world.', 1366, 802, "font:500 44px Arch;fill:#a3a3a9")}''')
# 12 Timeline: the first three films on one line, the next one still open
pts = [(640, '1993', 'Nvidia'), (984, '2002', 'SpaceX'), (1709, '2021', 'Anthropic')]
tl = ''.join(f'<circle cx="{x}" cy="800" r="17" fill="{OFF}"/>{T(y, x, 754, f"font:700 44px Arch;fill:{OFF}")}{T(n, x, 856, "font:500 38px Arch;fill:#a3a3a9")}' for x, y, n in pts)
BN[12] = ('Timeline', f'''{STAGE}<rect y="798" width="1760" height="4" fill="#5a5a60"/><line x1="1760" y1="800" x2="{W}" y2="800" stroke="#5a5a60" stroke-width="4" stroke-dasharray="14 12"/>
{L('Tycoon Media', 600, 616, f"font:800 92px Arch;fill:{OFF}")}{L('Every company starts somewhere.', 1290, 610, "font:500 42px Arch;fill:#a3a3a9")}
{tl}<circle cx="1960" cy="800" r="17" fill="#121214" stroke="{YEL}" stroke-width="7"/>{T('Next?', 1960, 754, f"font:700 44px Arch;fill:{YEL}")}{T('your call', 1960, 856, "font:500 38px Arch;fill:#a3a3a9")}''')
# 13 Title card: the name as a film title
BN[13] = ('Title card', f'''<defs><radialGradient id="wt" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#2a2622"/><stop offset="1" stop-color="#0a0908"/></radialGradient></defs>
<rect width="{W}" height="{H}" fill="url(#wt)"/><rect width="{W}" height="500" fill="#050505"/><rect y="940" width="{W}" height="500" fill="#050505"/>
{T('Business documentaries', CX, 585, "font:italic 500 46px CormI;fill:#cfc6b8")}
{T('Tycoon Media', CX, 712, "font:600 212px CormR;fill:#F2ECE0;letter-spacing:2px")}
{T('Which company should be next?', CX, 842, "font:italic 500 46px CormI;fill:#cfc6b8")}''')
# 14 Story arc: the rise, the near-death, the comeback
BN[14] = ('Story arc', f'''{STAGE}<rect y="922" width="{W}" height="3" fill="{OFF}" opacity=".18"/>
<path d="M-30 905 C200 860 330 760 470 760 C640 760 760 905 905 905 C1080 905 1250 830 1480 815 C1700 800 1850 700 1992 578" fill="none" stroke="{OFF}" stroke-width="12" stroke-linecap="round"/>
<circle cx="1996" cy="574" r="26" fill="{YEL}"/>
{L('Tycoon Media', 600, 640, f"font:800 112px Arch;fill:{OFF}")}{L('The rise. The near miss. The comeback.', 604, 704, "font:500 44px Arch;fill:#a3a3a9")}''')
# 15 Horizon: the night side of the Earth from the ISS
BN[15] = ('Horizon', f'''<defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></linearGradient>
<filter id="ts"><feDropShadow dx="0" dy="8" stdDeviation="18" flood-color="#000" flood-opacity=".8"/></filter></defs>
<rect width="{W}" height="{H}" fill="#000"/><image href="file://{PH}/night_bosporus.jpg" x="0" y="-471" width="{W}" height="1707" preserveAspectRatio="xMidYMid slice" style="filter:brightness(1.12) saturate(1.1)"/>
<rect y="1150" width="{W}" height="90" fill="url(#fade)"/>
{T('Tycoon Media', CX, 642, "font:800 172px Arch;fill:#fff;filter:url(#ts)")}
{T('Business documentaries. One company at a time.', CX, 762, "font:500 48px Arch;fill:#ececec;filter:url(#ts)")}
{L('Photo: NASA', 2040, 920, "font:500 20px Arch;fill:#fff;opacity:.5", anchor='end')}''')

def shoot(nums):
    from playwright.sync_api import sync_playwright
    res = {}
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        for n in nums:
            html = page(W, H, BN[n][1]).replace('go();', 'go().then(() => window.after && window.after());').replace('</body>', AFTER + '</body>')
            html = html.replace("document.body.dataset.ready = '1'; }", "if (window.after) window.after(); document.body.dataset.ready = '1'; }")
            f = D / 'png' / f'{n:02d}.html'; f.write_text(html); pg.goto('file://' + str(f)); pg.wait_for_function("document.body.dataset.ready === '1'", timeout=60000); pg.wait_for_timeout(200)
            pg.screenshot(path=str(D / 'png' / f'{n:02d}.png')); res[n] = json.loads(pg.evaluate('document.body.dataset.boxes || "[]"'))
        b.close()
    bad = []
    for n, boxes in res.items():
        for t, l, tp, r, bt in boxes:
            if l < X0 or r > X1 or tp < Y0 or bt > Y1: bad.append((n, t, l, tp, r, bt))
    for x in bad: print('FAIL outside the phone area:', x)
    return bad
def circ(im, d, bg):
    big = im.resize((d * 4, d * 4), Image.LANCZOS); m = Image.new('L', (d * 4, d * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    out = Image.new('RGB', (d * 4, d * 4), bg); out.paste(big, (0, 0), m); return out.resize((d, d), Image.LANCZOS)
def sheets(nums):
    fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22)
    rw, rh = 2200, 330; sh = Image.new('RGB', (rw, rh * len(nums) + 20), '#0F0F0F')
    for i, n in enumerate(nums):
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB'); y = 20 + i * rh
        desk = im.crop((0, Y0, W, Y1)).resize((1300, 215), Image.LANCZOS); phone = im.crop((X0, Y0, X1, Y1)).resize((620, 170), Image.LANCZOS)
        sh.paste(desk, (60, y)); sh.paste(phone, (1500, y))
        pf = sorted((B / 'pfp' / 'master_1600').glob(f'{n:02d}.png'))
        if pf: sh.paste(circ(Image.open(pf[0]).convert('RGB'), 84, '#0F0F0F'), (100, y + 228))
        d = ImageDraw.Draw(sh); d.text((200, y + 236), f'B{n}  {BN[n][0]}', fill='#fff', font=fnt); d.text((200, y + 274), f'with P{n} · computer view (left), phone view (right)', fill='#9a9a9a', font=small)
    sh.save(D / 'sheet_desktop_phone.jpg', quality=88)
    tv = Image.new('RGB', (5 * 520, 3 * 330), '#0F0F0F')
    for i, n in enumerate(nums):
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB').resize((480, 270), Image.LANCZOS); x, y = (i % 5) * 520 + 20, (i // 5) * 330 + 20
        tv.paste(im, (x, y)); ImageDraw.Draw(tv).text((x, y + 276), f'B{n}  {BN[n][0]} (TV: the whole image)', fill='#ddd', font=small)
    tv.save(D / 'sheet_tv.jpg', quality=88)
if __name__ == '__main__':
    nums = [int(x) for x in sys.argv[1:]] or list(BN)
    bad = shoot(nums)
    for n in nums:
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB'); name = BN[n][0].replace(' ', '-')
        out = D / 'upload_2560x1440' / f'TycoonMedia_Banner_{n:02d}_{name}.jpg'; im.save(out, quality=93, optimize=True, progressive=True)
        assert out.stat().st_size < 6 * 1024 * 1024, out
    sheets(sorted(BN) if not sys.argv[1:] else nums); print('done', nums, 'fails', len(bad))
