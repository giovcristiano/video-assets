"""Round 5 (21 Nov, 23:25): Nvidia 02 revised, SpaceX in the same style, 15 Anthropic thumbnails in different
Magnates styles. Real material only: Gio's logo files, real photos, real headline captures; effects on top.
python3 round5.py [ids]"""
import json, sys, subprocess
from magnates import img, box, full, txt, center_txt, halo, rays, GRUNGE, BOTTOM, P, LG, PP, FX
import magnates as M

P.update({'altman': ('altman_hdr.png', 2248, 2148, 1094, 1), 'sbf': ('sbf_hdr.png', 1596, 2158, 774, 0),
          'trump': ('trump_hdr.png', 1800, 2091, 862, 0), 'hegseth': ('hegseth_hdr.png', 1738, 2109, 883, 0)})
person = M.person
SH = '/anphotos/../shots/'          # headline captures live next to the photos folder
CAPS = '/ancaps/'

def icon3d(x, y, S, ry=-20, rx=10, rz=-5, depth=44, raise_=12, cracks=False, persp=2400, gloss=.42):
    """Gio's Claude icon as a thick glossy tile (layers of the real icon image; star raised; gloss coat)."""
    src, star = LG + 'claude_icon.png', LG + 'claude_star_cream.png'
    R = S * 0.215; L = []
    for i in range(depth, 0, -1):
        b = 0.28 + 0.3 * (1 - i / depth)
        L.append(f'<img src="{src}" style="position:absolute;left:0;top:0;width:{S}px;height:{S}px;transform:translateZ({-i * 1.25:.1f}px);filter:brightness({b:.2f}) saturate(1.15)">')
    L.append(f'<img src="{src}" style="position:absolute;left:0;top:0;width:{S}px;height:{S}px;transform:translateZ(0px)">')
    L.append(f'<div style="position:absolute;left:0;top:0;width:{S}px;height:{S}px;border-radius:{R}px;transform:translateZ(.3px);'
             f'box-shadow:inset 0 {S*.012:.0f}px {S*.02:.0f}px rgba(255,255,255,.38), inset 0 -{S*.02:.0f}px {S*.04:.0f}px rgba(0,0,0,.38), inset {S*.012:.0f}px 0 {S*.02:.0f}px rgba(255,255,255,.12)"></div>')
    sx, sy, sw = S * 0.1353, S * 0.1338, S * 0.729
    for j in range(1, raise_ + 1):
        b = 0.55 + 0.38 * (j / raise_)
        L.append(f'<img src="{star}" style="position:absolute;left:{sx:.1f}px;top:{sy:.1f}px;width:{sw:.1f}px;transform:translateZ({j * 1.0:.1f}px);filter:brightness({b:.2f})">')
    zt = raise_ + 1
    if cracks:
        L.append(f'<img src="{FX}cracks_icon.png" style="position:absolute;left:0;top:0;width:{S}px;height:{S}px;transform:translateZ({zt:.1f}px);opacity:.95">')
    L.append(f'<div style="position:absolute;left:0;top:0;width:{S}px;height:{S}px;border-radius:{R}px;transform:translateZ({zt + .5:.1f}px);'
             f'background:linear-gradient(160deg, rgba(255,255,255,{gloss}) 0%, rgba(255,255,255,.10) 30%, rgba(255,255,255,0) 44%, rgba(0,0,0,0) 72%, rgba(0,0,0,.25) 100%)"></div>')
    inner = ''.join(L)
    return (f'<div style="position:absolute;left:{x}px;top:{y}px;width:{S}px;height:{S}px;perspective:{persp}px">'
            f'<div style="position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX({rx}deg) rotateY({ry}deg) rotateZ({rz}deg)">{inner}</div></div>')

def icon(name, x, y, S, z=6, shadow='0 40px 60px rgba(0,0,0,.65)'):
    pad = 0.35 * S
    return img(f'/work/icons/{name}.png', x=round(x - pad), y=round(y - pad), w=round(S + 2 * pad), z=z, shadow=shadow)
def html(h, z=6, **k): d = dict(kind='html', html=h, z=z); d.update(k); return d
def shadow_ellipse(cx, cy, w, h, op=.75, z=4):
    return box(z=z, left=f'{cx - w / 2}px', top=f'{cy - h / 2}px', width=f'{w}px', height=f'{h}px', background=f'radial-gradient(ellipse, rgba(0,0,0,{op}) 0%, rgba(0,0,0,0) 70%)')
def gold_text(html_, x, y, size, z=12, **k):
    return txt(f'<span style="background:linear-gradient(180deg,#fff7c8 0%,#ffd75e 38%,#c9901c 52%,#ffe08a 78%,#b7791a 100%);-webkit-background-clip:text;background-clip:text;color:transparent">{html_}</span>',
               x, y, size, z=z, shadow='none', filter='drop-shadow(0 8px 0 rgba(0,0,0,.6)) drop-shadow(0 16px 30px rgba(0,0,0,.8))', **k)
def stamp(word, x, y, size, rot=-6, bg='#d7261e', z=12):
    return txt(f'<span style="background:{bg};padding:8px 28px 0;border:7px solid #fff">{word}</span>', x, y, size, z=z, rot=rot, shadow='0 14px 30px rgba(0,0,0,.7)')
def cap(name, x, y, w, rot=0, z=3, op=1, flt='', shadow='0 20px 50px rgba(0,0,0,.7)'):
    return img(CAPS + name, x=x, y=y, w=w, z=z, rot=rot, op=op, filter=flt, shadow=shadow)

J = {}
# ---------------------------------------------------------------- Nvidia 02, revised: bigger logo, no wordmark, Jensen looking into the lens
J['NV2b'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 30% 45%, #1f4a05 0%, #0a1902 45%, #010300 85%)'),
    rays('rays_640_420.png', 'sepia(1) saturate(5) hue-rotate(38deg) brightness(1.2)', .5, 1),
    halo(600, 430, 'rgba(225,255,170,.9)', 'rgba(118,185,0,.5)', 600, 2),
    img(LG + 'nv_eye.png', x=40, y=95, w=1120, z=3, rim=dict(c='rgba(170,255,60,.75)', b=8, c2='rgba(118,185,0,.65)', b2=70)),
    GRUNGE(.18, 4),
    person('jensen2', 1560, 1480, 40, rim=dict(c='rgba(190,255,90,.9)', b=3, c2='rgba(118,185,0,.6)', b2=34)),
    BOTTOM(.7, 7, 25),
    txt('<span style="color:#9cff1a">$5</span> TRILLION', 80, 812, 205, z=12),
])
# ---------------------------------------------------------------- SpaceX in the same style (Musk photo = placeholder until Gio sends a newer HD one)
J['SX4'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 30% 42%, #3a1606 0%, #120703 45%, #020101 85%)'),
    img('/sxphotos/limb_sunrise.jpg', x=-400, y=420, w=2700, z=0, op=.75, filter='saturate(1.3) contrast(1.1)'),
    rays('rays_640_420.png', 'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)', .5, 1),
    halo(600, 420, 'rgba(255,240,215,.9)', 'rgba(255,140,60,.5)', 600, 2),
    img(LG + 'sx_word_white.png', x=40, y=330, w=1150, z=3, rim=dict(c='rgba(255,255,255,.7)', b=5, c2='rgba(255,150,70,.65)', b2=50)),
    GRUNGE(.18, 4),
    person('musk', 1400, 1480, 60, rim=dict(c='rgba(255,200,140,.9)', b=3, c2='rgba(255,120,50,.6)', b2=34)),
    BOTTOM(.7, 7, 25),
    txt('<span style="color:#ffb43a">$1.75</span> TRILLION', 80, 812, 205, z=12),
])

# ---------------------------------------------------------------- ANTHROPIC x15
SP = lambda n, op=1, z=8: img(FX + n, x=0, y=0, w=1920, z=z, op=op, blend='screen')
# 01 the icon, like the YouTube one, no flames
J['A01'] = dict(vig=.55, vin=50, layers=[
    full(0, 'radial-gradient(ellipse at 50% 55%, #3a1408 0%, #160704 45%, #030101 85%)'),
    img(FX + 'smoke_warm.png', x=0, y=280, w=1920, z=1, op=.55),
    halo(960, 520, 'rgba(255,190,140,.55)', 'rgba(230,110,60,.35)', 760, 2),
    rays('rays_960_470.png', 'sepia(1) saturate(3) hue-rotate(-20deg)', .25, 2),
    shadow_ellipse(960, 960, 900, 140, .8, 3),
    icon('i_hero', 550, 130, 820, z=5),
    SP('sparks_orange.png', 1, 8),
])
# 02 cracked icon, red, BLACKLISTED
J['A02'] = dict(vig=.65, vin=45, layers=[
    full(0, 'radial-gradient(ellipse at 35% 50%, #4a0a06 0%, #1c0303 45%, #040000 85%)'),
    img(FX + 'smoke_warm.png', x=0, y=300, w=1920, z=1, op=.5, filter='hue-rotate(-20deg) saturate(1.5)'),
    halo(640, 520, 'rgba(255,120,100,.5)', 'rgba(220,30,20,.35)', 640, 2),
    shadow_ellipse(640, 960, 780, 120, .85, 3),
    icon('i_crack', 270, 170, 740, z=5),
    SP('sparks_red.png', .9, 8),
    txt('BLACK-', 1080, 300, 230, z=12), txt('<span style="color:#ff3b2f">LISTED.</span>', 1080, 520, 230, z=12),
])
# 03 gold, $965 BILLION
J['A03'] = dict(vig=.6, vin=45, layers=[
    full(0, 'radial-gradient(ellipse at 50% 34%, #3b2a10 0%, #140d04 45%, #030201 85%)'),
    halo(960, 330, 'rgba(255,230,160,.7)', 'rgba(220,160,40,.35)', 620, 1),
    rays('rays_960_330.png', 'sepia(1) saturate(3) hue-rotate(5deg) brightness(1.2)', .45, 1),
    box(z=3, left='610px', top='-10px', width='700px', height='700px', background='linear-gradient(160deg,#fff4c2 0%,#ffd45a 30%,#b8801a 55%,#ffe596 75%,#8f5c0c 100%)',
        WebkitMaskImage=f'url({LG}claude_star_cream.png)', maskImage=f'url({LG}claude_star_cream.png)', WebkitMaskSize='100% 100%', maskSize='100% 100%',
        filter='drop-shadow(0 0 30px rgba(255,200,80,.55)) drop-shadow(0 20px 30px rgba(0,0,0,.6))'),
    SP('sparks_gold.png', .9, 6),
    gold_text('$965 BILLION', 0, 730, 230, align='center'),
])
J['A03']['layers'][-1]['html'] = '<div style="width:1920px;text-align:center">' + J['A03']['layers'][-1]['html'] + '</div>'
# 04 Dario, sunburst halo (the J.P. Morgan composition)
J['A04'] = dict(vig=.6, vin=50, vy=38, layers=[
    full(0, 'radial-gradient(ellipse at 50% 34%, #ec8c63 0%, #c75f3b 32%, #5e2412 72%, #210a04 100%)'),
    img(LG + 'claude_star_cream.png', x=260, y=-420, w=1400, z=1, op=.96, rim=dict(c='rgba(255,240,225,.5)', b=10, c2='rgba(255,200,160,.35)', b2=60)),
    GRUNGE(.34),
    full(3, 'radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0) 26%, rgba(40,10,0,.55) 78%)'),
    rays('rays_960_330.png', 'sepia(1) saturate(3) hue-rotate(-25deg) brightness(1.3)', .4),
    halo(960, 300, 'rgba(255,250,240,.95)', 'rgba(255,190,150,.55)', 520),
    person('dario', 1040, 960, 70, rim=dict(c='rgba(255,236,220,.9)', b=3, c2='rgba(255,170,120,.55)', b2=30)),
    BOTTOM(.75, 7, 26),
])
# 05 Pentagon, Dario, BLACKLISTED stamp
J['A05'] = dict(vig=.7, vin=42, vy=40, layers=[
    img('/anphotos/P10_1.jpg', x=-200, y=-160, w=2320, z=0, filter='brightness(.75) contrast(1.3) saturate(.6) sepia(.4) hue-rotate(-30deg)'),
    full(1, 'linear-gradient(90deg, rgba(120,0,0,.1) 0%, rgba(90,0,0,.45) 50%, rgba(20,0,0,.85) 100%)'),
    GRUNGE(.3, 2),
    person('dario', 1120, 1360, 40, rim=dict(c='rgba(255,90,70,.85)', b=3, c2='rgba(255,40,20,.5)', b2=36)),
    icon('i_small_r', 100, 80, 420, z=8),
    stamp('BLACKLISTED', 90, 640, 170),
])
# 06 Nasdaq, $81 BILLION IN ONE NIGHT
J['A06'] = dict(vig=.6, vin=45, vy=45, layers=[
    img('/anphotos/P12_2.jpg', x=-100, y=-1100, w=2120, z=0, filter='brightness(.55) contrast(1.25) saturate(1.2) blur(2px)'),
    full(1, 'radial-gradient(ellipse at 50% 40%, rgba(215,118,85,.35) 0%, rgba(0,0,0,.65) 70%)'),
    GRUNGE(.25, 2),
    halo(960, 360, 'rgba(255,230,210,.85)', 'rgba(215,118,85,.55)', 560),
    rays('rays_960_360.png', 'sepia(1) saturate(3) hue-rotate(-20deg)', .35),
    icon('i_mid', 680, 60, 560, z=6),
    SP('sparks_gold.png', .6, 7),
    gold_text('$81 BILLION', 0, 640, 210), center_txt('IN ONE NIGHT', 860, 120, z=12),
])
J['A06']['layers'][-2]['html'] = '<div style="width:1920px;text-align:center">' + J['A06']['layers'][-2]['html'] + '</div>'
# 07 the walkout: OpenAI vs Anthropic, split
J['A07'] = dict(vig=.55, vin=50, layers=[
    full(0, 'linear-gradient(90deg, #06121f 0%, #0b2236 49.8%, #3a170b 50.2%, #6e2e17 100%)'),
    halo(480, 360, 'rgba(160,210,255,.55)', 'rgba(40,110,200,.3)', 520, 1), halo(1440, 360, 'rgba(255,200,160,.6)', 'rgba(215,118,85,.35)', 520, 1),
    img('/assets/openai.svg', x=330, y=60, w=300, z=2, op=.9, filter='invert(1) drop-shadow(0 0 30px rgba(140,200,255,.8))'),
    icon('i_side', 1280, 30, 320, z=3),
    person('altman', 900, 480, 330, rim=dict(c='rgba(150,200,255,.85)', b=3, c2='rgba(60,130,255,.5)', b2=30)),
    person('dario', 860, 1440, 330, rim=dict(c='rgba(255,210,170,.85)', b=3, c2='rgba(255,120,60,.5)', b2=30)),
    dict(kind='svg', z=9, markup='<polyline points="960,0 930,160 990,300 925,470 985,640 935,820 975,1080" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round" filter="url(#g)"/><defs><filter id="g"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'),
    BOTTOM(.8, 10, 30),
    center_txt('THEY <span style="color:#ff9a62">QUIT.</span>', 820, 210, z=12),
])
# 08 Trump: BANNED FROM WASHINGTON
J['A08'] = dict(vig=.65, vin=45, layers=[
    full(0, 'linear-gradient(90deg, #0a1636 0%, #1b0a14 55%, #4a0805 100%)'),
    img('/anphotos/P11_3.jpg', x=-100, y=-300, w=2120, z=0, op=.28, filter='grayscale(.6) contrast(1.2) blur(1.5px)'),
    GRUNGE(.3, 1),
    halo(560, 380, 'rgba(160,190,255,.45)', 'rgba(40,70,200,.25)', 560, 2),
    person('trump', 1040, 560, 70, rim=dict(c='rgba(170,200,255,.8)', b=3, c2='rgba(60,100,255,.45)', b2=34)),
    icon('i_trump', 1170, 100, 540, z=7),
    SP('sparks_red.png', .7, 8),
    txt('BANNED', 1080, 690, 200, z=12, color='#ff3b2f'), txt('FROM WASHINGTON', 1086, 880, 92, z=12),
])
# 09 #1 on the App Store
J['A09'] = dict(vig=.45, vin=55, layers=[
    full(0, 'radial-gradient(ellipse at 40% 45%, #2a3d63 0%, #0f1830 50%, #04070f 90%)'),
    rays('rays_640_420.png', 'sepia(1) saturate(2) hue-rotate(180deg) brightness(1.3)', .4, 1),
    halo(640, 420, 'rgba(230,240,255,.8)', 'rgba(110,150,255,.4)', 600, 2),
    icon('i_tilt', 300, 110, 640, z=5),
    txt('<span style="background:linear-gradient(180deg,#fff7c8,#ffd45a 45%,#c9901c 60%,#ffe08a);-webkit-background-clip:text;background-clip:text;color:transparent">#1</span>',
        820, 40, 330, z=9, shadow='none', filter='drop-shadow(0 10px 0 rgba(0,0,0,.6)) drop-shadow(0 0 40px rgba(255,210,90,.6))', rot=8),
    cap('cnbc_appstore.png', 1060, 520, 800, rot=3, z=8),
    txt('BLACKLISTED.', 80, 760, 150, z=12), txt('THEN <span style="color:#ffd24a">#1.</span>', 80, 905, 150, z=12),
])
# 10 SBF: HIS $500M BET
J['A10'] = dict(vig=.6, vin=45, layers=[
    full(0, 'radial-gradient(ellipse at 30% 45%, #1d3a2c 0%, #0a1712 50%, #020504 90%)'),
    GRUNGE(.25, 1),
    halo(560, 380, 'rgba(170,255,210,.45)', 'rgba(40,160,110,.3)', 560, 2),
    person('sbf', 1100, 560, 40, rim=dict(c='rgba(160,255,200,.8)', b=3, c2='rgba(40,180,120,.45)', b2=34)),
    icon('i_sbf', 1230, 80, 500, z=7),
    SP('sparks_gold.png', .5, 8),
    txt('HIS <span style="color:#3cff9a">$500M</span>', 1020, 650, 170, z=12), txt('BET', 1020, 820, 170, z=12),
])
# 11 12x in one year: the revenue rocket
chart = ('<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(60,255,140,.45)"/><stop offset="1" stop-color="rgba(60,255,140,0)"/></linearGradient>'
         '<filter id="gl"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
         + ''.join(f'<line x1="{x}" y1="0" x2="{x}" y2="1080" stroke="rgba(120,255,170,.07)" stroke-width="2"/>' for x in range(0, 1920, 120))
         + ''.join(f'<line x1="0" y1="{y}" x2="1920" y2="{y}" stroke="rgba(120,255,170,.07)" stroke-width="2"/>' for y in range(0, 1080, 120))
         + '<polygon points="60,1000 340,975 600,950 860,900 1080,820 1260,660 1400,470 1520,250 1520,1080 60,1080" fill="url(#f)"/>'
         + '<polyline points="60,1000 340,975 600,950 860,900 1080,820 1260,660 1400,470 1520,250" fill="none" stroke="#45ff96" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" filter="url(#gl)"/>'
         + '<polygon points="1520,200 1470,290 1575,275" fill="#45ff96" filter="url(#gl)"/>')
J['A11'] = dict(vig=.55, vin=50, layers=[
    full(0, 'radial-gradient(ellipse at 70% 30%, #0f2b1c 0%, #06120c 50%, #010302 90%)'),
    dict(kind='svg', z=2, markup=chart),
    halo(1500, 230, 'rgba(200,255,220,.6)', 'rgba(60,255,140,.25)', 420, 3),
    icon('i_chart', 1320, 30, 360, z=6),
    txt('<span style="color:#45ff96">12×</span>', 80, 90, 330, z=12), txt('IN ONE YEAR', 90, 400, 140, z=12),
])
# 12 scared of AI: dark, red symbol
J['A12'] = dict(vig=.75, vin=40, layers=[
    full(0, '#050101'),
    box(z=1, left='560px', top='-120px', width='800px', height='800px', background='radial-gradient(circle, #ff3a1a 0%, #b0100a 45%, #4a0503 75%)',
        WebkitMaskImage=f'url({LG}claude_star_cream.png)', maskImage=f'url({LG}claude_star_cream.png)', WebkitMaskSize='100% 100%', maskSize='100% 100%',
        filter='drop-shadow(0 0 40px rgba(255,40,20,.7)) drop-shadow(0 0 120px rgba(255,0,0,.5))'),
    img(FX + 'smoke_warm.png', x=0, y=200, w=1920, z=2, op=.45, filter='hue-rotate(-25deg) saturate(1.6) brightness(.8)'),
    person('dario', 980, 960, 260, flt='contrast(1.15) brightness(.85) saturate(.9)', rim=dict(c='rgba(255,60,40,.9)', b=3, c2='rgba(255,0,0,.55)', b2=40)),
    full(7, 'linear-gradient(90deg, rgba(0,0,0,.65) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,.65) 100%)'),
    BOTTOM(.95, 8, 40),
    center_txt('SCARED OF <span style="color:#ff2a1a">AI.</span>', 850, 190, z=12),
])
# 13 the headlines
J['A13'] = dict(vig=.6, vin=45, layers=[
    full(0, '#0b0605'),
    cap('ap_ipo_head.png', -60, 40, 1060, rot=-4, z=1, flt='brightness(.85)'),
    cap('reuters_appeals.png', 900, 60, 1060, rot=3, z=1, flt='brightness(.85)'),
    cap('cnbc_appstore.png', -80, 700, 980, rot=3, z=1, flt='brightness(.85)'),
    cap('ap_965.png', 1000, 760, 980, rot=-3, z=1, flt='brightness(.85)'),
    cap('axios_ultimatum.png', 520, 330, 900, rot=-1, z=1, flt='brightness(.8)'),
    full(2, 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,.25) 0%, rgba(0,0,0,.7) 70%)'),
    halo(960, 540, 'rgba(255,190,150,.6)', 'rgba(215,118,85,.35)', 520, 3),
    icon('i_mid', 680, 250, 560, z=6),
])
# 14 clean brand: ivory, Anthropic mark
J['A14'] = dict(vig=.25, vin=60, grain=.03, layers=[
    full(0, 'radial-gradient(ellipse at 50% 45%, #fbf8f1 0%, #efeadf 60%, #d8d0c0 100%)'),
    img('/assets/anthropic.svg', x=180, y=150, w=760, z=2, filter='drop-shadow(0 30px 40px rgba(0,0,0,.28))'),
    icon('i_brand', 1160, 150, 540, z=4, shadow='0 40px 60px rgba(60,30,10,.35)'),
    center_txt('<span style="color:#141413">THEY QUIT</span> <span style="color:#d97757">OPENAI.</span>', 815, 170, z=12, shadow='0 6px 0 rgba(0,0,0,.08)'),
])
# 15 Washington standoff
J['A15'] = dict(vig=.65, vin=45, layers=[
    img('/anphotos/P11_3.jpg', x=-120, y=-420, w=2160, z=0, filter='brightness(.45) contrast(1.35) saturate(.7) hue-rotate(200deg)'),
    full(1, 'linear-gradient(180deg, rgba(4,8,30,.75) 0%, rgba(4,8,30,.2) 45%, rgba(0,0,0,.65) 100%)'),
    full(1, 'linear-gradient(90deg, rgba(255,0,0,.28) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,60,255,.28) 100%)', mixBlendMode='screen'),
    GRUNGE(.25, 2),
    halo(960, 300, 'rgba(255,220,200,.75)', 'rgba(215,118,85,.4)', 520, 3),
    rays('rays_960_330.png', 'sepia(1) saturate(3) hue-rotate(-20deg)', .4, 3),
    icon('i_wh', 720, 50, 480, z=6),
    center_txt('THE <span style="color:#ff9a62">STANDOFF</span>', 800, 210, z=12),
])

if __name__ == '__main__':
    ids = sys.argv[1].split(',') if len(sys.argv) > 1 else list(J)
    jobs = [dict(id=i, compose=J[i]) for i in ids]
    json.dump(jobs, open('/home/claude/thumbs3d/jobs_r5.json', 'w'))
    subprocess.run(['node', '/home/claude/thumbs3d/batch.js', '/home/claude/thumbs3d/jobs_r5.json'], check=True, cwd='/home/claude/thumbs3d')
