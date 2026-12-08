"""Tycoon Media: 15 premium banners (B16-B30), banner N built to sit with premium profile picture N (P16-P30).  python3 banner2.py [numbers]"""
import sys, json, math
from art import *
from PIL import Image, ImageDraw, ImageFont
import banner as b1, pfp, pfp2
W, H, CX = 2560, 1440, 1280; Y0, Y1, X0, X1 = 509, 932, 507, 2053
D = B / 'banner2'; (D / 'upload_2560x1440').mkdir(parents=True, exist_ok=True); (D / 'png').mkdir(parents=True, exist_ok=True)
T, L = b1.T, b1.L
def grain(a=.05): return GRAIN.format(a=a) + f'<rect width="{W}" height="{H}" filter="url(#grain)"/>'
GOLD = pfp2.GOLD.replace('x1="420" y1="360" x2="1180" y2="1240"', 'x1="700" y1="560" x2="1860" y2="880"')
SILVER = pfp2.SILVER.replace('x1="420" y1="360" x2="1180" y2="1240"', 'x1="700" y1="560" x2="1860" y2="880"')
GOLDD = '<linearGradient id="goldd" gradientUnits="userSpaceOnUse" x1="700" y1="560" x2="1860" y2="880"><stop offset="0" stop-color="#5e4416"/><stop offset=".22" stop-color="#b38c3c"/><stop offset=".42" stop-color="#6a4d1b"/><stop offset=".6" stop-color="#c9a456"/><stop offset=".8" stop-color="#5b4214"/><stop offset="1" stop-color="#a07c34"/></linearGradient>'
BEVEL = pfp2.BEVEL.replace('stdDeviation="7"', 'stdDeviation="3"').replace('surfaceScale="7"', 'surfaceScale="4"').replace('stdDeviation="14"', 'stdDeviation="8"').replace('dy="16"', 'dy="8"')
EMB = '''<filter id="emb" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/><feSpecularLighting in="b" surfaceScale="6" specularConstant="1.9" specularExponent="14" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="36"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="spi"/><feComposite in="SourceGraphic" in2="spi" operator="arithmetic" k2="1" k3=".6" result="lit"/><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sb"/><feOffset in="sb" dx="6" dy="10" result="so"/><feFlood flood-color="#000" flood-opacity=".95"/><feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge></filter>'''
DEB = pfp2.DEBOSS.replace('stdDeviation="6"', 'stdDeviation="2.5"').replace('dx="7" dy="10"', 'dx="3" dy="4"').replace('dx="-5" dy="-7"', 'dx="-2" dy="-3"')
DEFS = f'<defs>{GOLD}{SILVER}{GOLDD}{BEVEL}{EMB}{DEB}</defs>'
def bg(c0, c1): return f'<defs><radialGradient id="bgg" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="{c0}"/><stop offset="1" stop-color="{c1}"/></radialGradient></defs><rect width="{W}" height="{H}" fill="url(#bgg)"/>'
def rules(paint, op=.7, y=(548, 893), w=2): return ''.join(f'<rect y="{yy}" width="{W}" height="{w}" fill="{paint}" opacity="{op}"/>' for yy in y)
def orn(paint, y, half=230): return f'<rect x="{CX - half - 40}" y="{y}" width="{half}" height="2" fill="{paint}"/><rect x="{CX + 40}" y="{y}" width="{half}" height="2" fill="{paint}"/><rect x="{CX - 11}" y="{y - 10}" width="22" height="22" fill="{paint}" transform="rotate(45 {CX} {y + 1})"/>'
CAPS = lambda size, fill, ls=16, extra='': f"font:700 {size}px Cinzel;fill:{fill};letter-spacing:{ls}px{extra}"
BN = {}
BN[16] = ('Gold foil', f'''{DEFS}{bg('#1a1813', '#070706')}{grain(.05)}{rules('url(#gold)', .55)}{orn('url(#gold)', 600)}
<g filter="url(#bevel)">{T('TYCOON MEDIA', CX, 714, CAPS(122, 'url(#gold)', 20))}</g>
{T('The stories behind the companies that run the world.', CX, 826, "font:italic 500 46px CormI;fill:#cbbf9f")}''')
BN[17] = ('Blind emboss', f'''{DEFS}{bg('#232323', '#0b0b0b')}{grain(.05)}
<g filter="url(#emb)">{T('TYCOON MEDIA', CX, 700, CAPS(130, '#2a2a2a', 20))}</g>
{T('Business documentaries', CX, 830, "font:italic 500 44px CormI;fill:#8a8a8a")}''')
BN[18] = ('Monogram', f'''{DEFS}{bg('#18264a', '#060c1a')}{grain(.05)}{rules('url(#gold)', .5)}
<circle cx="760" cy="720" r="150" fill="none" stroke="url(#gold)" stroke-width="3"/>
<g filter="url(#bevel)"><text class="safe" data-cx="796" data-cy="738" style="font:700 150px Cinzel;fill:url(#gold)">M</text><text class="safe" data-cx="722" data-cy="706" style="font:700 178px Cinzel;fill:url(#gold);stroke:#0f1a36;stroke-width:8px;paint-order:stroke">T</text></g>
{L('Tycoon Media', 980, 742, "font:700 118px Cinzel;fill:url(#gold);letter-spacing:6px")}
{L('Business documentaries · Est. 2026', 986, 826, "font:italic 500 44px CormI;fill:#c9bf9f")}''')
hatch = ''.join(f'<line x1="{x}" y1="560" x2="{x - 330}" y2="890" stroke="url(#gold)" stroke-width="2.4"/>' for x in range(600, 2300, 7))
BN[19] = ('Engraved', f'''{DEFS}{bg('#16140f', '#060605')}{grain(.04)}
<defs><clipPath id="wc"><text data-cx="{CX}" data-cy="706" style="font:900 150px CinzelB;letter-spacing:14px">TYCOON MEDIA</text></clipPath></defs>
<g clip-path="url(#wc)">{hatch}</g>{T('TYCOON MEDIA', CX, 706, "font:900 150px CinzelB;letter-spacing:14px;fill:none;stroke:url(#gold);stroke-width:3px")}
{''.join(f'<circle cx="{x}" cy="590" r="2.6" fill="#c9a45a"/><circle cx="{x}" cy="858" r="2.6" fill="#c9a45a"/>' for x in range(0, W, 14))}
{T('The stories behind the companies that run the world.', CX, 810, "font:italic 500 44px CormI;fill:#c3b48f")}''')
BN[20] = ('Wax seal', f'''{DEFS}<defs><filter id="wob" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>
<radialGradient id="wax" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#a42a26"/><stop offset=".6" stop-color="#7a1716"/><stop offset="1" stop-color="#4c0b0b"/></radialGradient>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sb"/><feOffset in="sb" dx="4" dy="7" result="so"/><feFlood flood-color="#3a2a14" flood-opacity=".5"/><feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect width="{W}" height="{H}" fill="#EEE4D2"/>{grain(.08)}{rules('#6b1514', .35, (560, 880), 2)}
<g filter="url(#soft)"><circle cx="760" cy="722" r="158" fill="url(#wax)" filter="url(#wob)"/></g><circle cx="760" cy="720" r="118" fill="#5e1010" filter="url(#deboss)"/>
<g filter="url(#bevel)">{T('T', 760, 722, "font:700 150px Cinzel;fill:#b0352f", cls='safe')}</g>
{L('Tycoon Media', 980, 730, "font:400 128px Prata;fill:#2b1712")}{L('The stories behind the companies that run the world.', 986, 816, "font:italic 500 42px CormI;fill:#5a3b2f")}''')
BN[21] = ('Titanium', f'''{DEFS}<foreignObject x="0" y="0" width="{W}" height="{H}"><div xmlns="http://www.w3.org/1999/xhtml" style="width:{W}px;height:{H}px;
background:repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 1px, rgba(0,0,0,.05) 1px 3px), linear-gradient(100deg, #7f868d 0%, #d9dde1 18%, #9aa1a8 34%, #eef1f4 50%, #8f959c 66%, #cfd3d7 82%, #858b92 100%)"></div></foreignObject>
{T('TYCOON MEDIA', CX, 704, "font:600 120px Arch;fill:#565b61;letter-spacing:12px", cls='safe')}
{T('Business documentaries', CX, 820, "font:500 44px Arch;fill:#4f545a;letter-spacing:2px")}'''.replace("fill:#565b61;letter-spacing:12px\">", "fill:#565b61;letter-spacing:12px\" filter=\"url(#deboss)\">"))
corner = lambda x, y: f'<rect x="{x - 10}" y="{y - 10}" width="20" height="20" fill="url(#gold)" transform="rotate(45 {x} {y})"/>'
BN[22] = ('Emerald club', f'''{DEFS}{bg('#11503f', '#03201a')}{grain(.05)}
<rect x="600" y="556" width="1360" height="330" fill="none" stroke="url(#gold)" stroke-width="3"/><rect x="616" y="572" width="1328" height="298" fill="none" stroke="url(#gold)" stroke-width="1.2" opacity=".8"/>
{corner(600, 556)}{corner(1960, 556)}{corner(600, 886)}{corner(1960, 886)}
<g filter="url(#bevel)">{T('TYCOON MEDIA', CX, 706, CAPS(118, 'url(#gold)', 18))}</g>
{T('Business documentaries · Est. 2026', CX, 812, "font:italic 500 44px CormI;fill:#e4d6b4")}''')
BN[23] = ('Oxblood', f'''{DEFS}{bg('#6e1a1f', '#2a0709')}{grain(.07)}
<rect x="640" y="560" width="1280" height="322" rx="22" fill="none" stroke="#efe3cc" stroke-width="5"/><rect x="658" y="578" width="1244" height="286" rx="14" fill="none" stroke="#efe3cc" stroke-width="1.8"/>
{T('Tycoon Media', CX, 706, "font:400 150px Prata;fill:#F1E6CF")}{T('The stories behind the companies that run the world.', CX, 812, "font:italic 500 42px CormI;fill:#e6d7bb")}''')
BN[24] = ('Porcelain', f'''<defs><radialGradient id="po" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3efe7"/><stop offset="1" stop-color="#e4dfd3"/></radialGradient></defs>
<rect width="{W}" height="{H}" fill="url(#po)"/>{grain(.03)}
{T('Tycoon Media', CX, 690, "font:400 176px Gilda;fill:#121110")}<rect x="{CX - 90}" y="790" width="180" height="2" fill="#121110"/>
{T('Business documentaries', CX, 846, "font:500 38px Arch;fill:#55524c;letter-spacing:3px")}''')
BN[25] = ('Foil on cream', f'''{DEFS}<rect width="{W}" height="{H}" fill="#F2EADA"/>{grain(.09)}{rules('url(#goldd)', .8, (560, 880), 3)}
<g filter="url(#deboss)">{T('TYCOON MEDIA', CX, 708, CAPS(126, 'url(#goldd)', 18))}</g>
{T('The stories behind the companies that run the world.', CX, 814, "font:italic 500 44px CormI;fill:#5b4524")}''')
BN[26] = ('Black couture', f'''<rect width="{W}" height="{H}" fill="#050505"/>
{T('TYCOON MEDIA', CX, 700, "font:400 136px Prata;fill:#F7F5F0;letter-spacing:18px")}{T('Business documentaries', CX, 826, "font:400 36px Arch;fill:#bdbbb6;letter-spacing:6px")}''')
mill = ''.join(f'<rect x="{690 - 3}" y="{720 - 176}" width="6" height="18" fill="{"#f0d996" if i % 2 else "#9c7a33"}" transform="rotate({i * 2} 690 720)"/>' for i in range(180))
BN[27] = ('Proof coin', f'''{DEFS}<defs><radialGradient id="field" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#6b5124"/><stop offset=".7" stop-color="#3a2b12"/><stop offset="1" stop-color="#2a1f0c"/></radialGradient></defs>
{bg('#141414', '#050505')}{grain(.04)}<g filter="url(#bevel)"><circle cx="690" cy="720" r="178" fill="url(#gold)"/></g>{mill}<circle cx="690" cy="720" r="160" fill="url(#gold)"/><circle cx="690" cy="720" r="146" fill="url(#field)"/>
<g filter="url(#bevel)">{T('T', 690, 722, "font:700 190px Cinzel;fill:url(#gold)", cls='safe')}</g>
<g filter="url(#bevel)">{L('TYCOON MEDIA', 930, 742, CAPS(112, 'url(#gold)', 14))}</g>{L('The stories behind the companies that run the world.', 936, 822, "font:italic 500 42px CormI;fill:#cbbf9f")}''')
oc = lambda cx, cy, r: ' '.join(f'{cx + r * math.cos(math.radians(22.5 + 45 * i)):.1f},{cy + r * math.sin(math.radians(22.5 + 45 * i)):.1f}' for i in range(8))
BN[28] = ('Hallmark', f'''{DEFS}{bg('#1a1a1c', '#060607')}{grain(.04)}
<polygon points="{oc(CX, 600, 64)}" fill="none" stroke="url(#gold)" stroke-width="4"/><g filter="url(#bevel)">{T('T', CX, 601, "font:700 74px Cinzel;fill:url(#gold)", cls='safe')}</g>
<g filter="url(#bevel)">{T('TYCOON MEDIA', CX, 738, CAPS(112, 'url(#gold)', 18))}</g>{T('Business documentaries · Est. 2026', CX, 842, "font:italic 500 42px CormI;fill:#cbbf9f")}''')
BN[29] = ('Two-tone', f'''{DEFS}<defs><clipPath id="lh"><rect x="0" y="0" width="{CX}" height="{H}"/></clipPath><clipPath id="rh"><rect x="{CX}" y="0" width="{CX}" height="{H}"/></clipPath></defs>
<rect width="{W}" height="{H}" fill="#0a0a0a"/><rect x="{CX}" width="{CX}" height="{H}" fill="url(#gold)"/>{grain(.04)}
<g clip-path="url(#lh)">{T('TYCOON MEDIA', CX, 708, CAPS(134, 'url(#gold)', 18))}{T('The stories behind the companies that run the world.', CX, 822, "font:italic 500 44px CormI;fill:#d8c48c")}</g>
<g clip-path="url(#rh)">{T('TYCOON MEDIA', CX, 708, CAPS(134, '#0a0a0a', 18), cls='x')}{T('The stories behind the companies that run the world.', CX, 822, "font:italic 500 44px CormI;fill:#0a0a0a", cls='x')}</g>''')
BN[30] = ('Navy silver', f'''{DEFS}{bg('#1a2c52', '#050b19')}{grain(.05)}{rules('url(#silver)', .45)}
<g filter="url(#bevel)">{T('Tycoon Media', CX, 698, "font:400 168px Gilda;fill:url(#silver)")}</g>{T('The stories behind the companies that run the world.', CX, 818, "font:italic 500 44px CormI;fill:#c5ccd6")}''')

def shoot(nums):
    from playwright.sync_api import sync_playwright
    res = {}
    with sync_playwright() as p:
        br = p.chromium.launch(); pg = br.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        for n in nums:
            html = page(W, H, BN[n][1]).replace('<style>', '<style>' + pfp2.EXTRA, 1).replace('</body>', b1.AFTER + '</body>')
            html = html.replace("document.body.dataset.ready = '1'; }", "if (window.after) window.after(); document.body.dataset.ready = '1'; }")
            f = D / 'png' / f'{n:02d}.html'; f.write_text(html); pg.goto('file://' + str(f)); pg.wait_for_function("document.body.dataset.ready === '1'", timeout=60000); pg.wait_for_timeout(200)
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
        sh.paste(pfp.circ(Image.open(B / 'pfp2' / 'master_1600' / f'{n:02d}.png').convert('RGB'), 84, '#0F0F0F'), (100, y + 228))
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
        im = Image.open(D / 'png' / f'{n:02d}.png').convert('RGB'); out = D / 'upload_2560x1440' / f'TycoonMedia_Banner_{n:02d}_{BN[n][0].replace(" ", "-")}.jpg'
        im.save(out, quality=93, optimize=True, progressive=True); assert out.stat().st_size < 6 * 1024 * 1024, out
    sheets(sorted(BN)); print('done', nums, 'fails', len(bad))
