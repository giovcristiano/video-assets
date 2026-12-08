"""Magnates-style thumbnails from real material: the logo files Gio sent, real portraits (HDR treatment, features
untouched), real photos, effects on top.   python3 magnates.py [ids]  -> out/<id>.png (3840x2160)"""
import json, sys, subprocess
LG = '/work/logos/'; PP = '/work/people/'; FX = '/work/fx/'

def img(src, **k): d = dict(kind='img', src=src); d.update(k); return d
def box(z=4, **css): return dict(kind='box', css=css, z=z)
def full(z, background, **extra):
    css = dict(left='0', top='0', width='1920px', height='1080px', background=background); css.update(extra); return box(z=z, **css)
def txt(html, x, y, size, **k): d = dict(kind='text', html=html, x=x, y=y, size=size); d.update(k); return d
def center_txt(html, y, size, **k): return txt(f'<div style="width:1920px;text-align:center">{html}</div>', 0, y, size, **k)

# portrait placement: (file, natural w, h, head-centre x, head top) measured on the cut-outs
P = {'jensen2': ('jensen2_hdr.png', 2362, 2910, 1138, 5), 'jensen1': ('jensen1_hdr.png', 2418, 3339, 1263, 13),
     'musk': ('musk14w_hdr.png', 1905, 2543, 1211, 9), 'dario': ('dario1_hdr.png', 2182, 2907, 1231, 3)}
def person(key, h, cx=960, top=40, z=6, rim=None, flt='', shadow=None):
    f, w0, h0, hx, ht = P[key]; s = h / h0
    d = img(PP + f, x=round(cx - hx * s), y=round(top - ht * s), h=h, z=z, filter=flt or 'contrast(1.04)')
    if rim: d['rim'] = rim
    if shadow: d['shadow'] = shadow
    return d

def halo(cx, cy, inner, mid, r=520, z=5, op=1.0):
    return box(z=z, left=f'{cx - r}px', top=f'{cy - r}px', width=f'{2 * r}px', height=f'{2 * r}px', mixBlendMode='screen', opacity=op,
               background=f'radial-gradient(circle, {inner} 0%, {mid} 22%, rgba(0,0,0,0) 62%)')
def rays(name, tint, op=.4, z=4):
    return img(FX + name, x=0, y=0, w=1920, z=z, blend='screen', op=op, filter=tint)
GRUNGE = lambda op=.38, z=3: img(FX + 'grunge.png', x=0, y=0, w=1920, z=z, blend='multiply', op=op)
BOTTOM = lambda op=.85, z=7, h=38: full(z, f'linear-gradient(to top, rgba(0,0,0,{op}) 0%, rgba(0,0,0,0) {h}%)')

J = {}
# ======================= NVIDIA =======================
J['NV1'] = dict(vig=.62, vin=48, vy=38, layers=[
    full(0, 'radial-gradient(ellipse at 50% 36%, #193f04 0%, #0a1d02 40%, #020500 80%)'),
    img(LG + 'nv_eye.png', x=190, y=-70, w=1540, z=1, filter='brightness(1.0) saturate(1.1)'),
    GRUNGE(.42),
    full(3, 'radial-gradient(ellipse at 50% 34%, rgba(0,0,0,0) 18%, rgba(0,0,0,.72) 70%)'),
    rays('rays_960_330.png', 'sepia(1) saturate(5) hue-rotate(38deg) brightness(1.2)', .45),
    halo(960, 300, 'rgba(235,255,190,.95)', 'rgba(150,235,40,.55)', 560),
    person('jensen2', 1780, 960, 44, rim=dict(c='rgba(190,255,90,.95)', b=3, c2='rgba(118,185,0,.75)', b2=36)),
    BOTTOM(.9, 7, 30),
])
J['NV2'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 33% 42%, #1c4304 0%, #081602 45%, #010300 85%)'),
    rays('rays_640_420.png', 'sepia(1) saturate(5) hue-rotate(38deg) brightness(1.2)', .42, 1),
    halo(640, 420, 'rgba(225,255,170,.85)', 'rgba(118,185,0,.5)', 520, 2),
    img(LG + 'nv_lockup_dark.png', x=250, y=110, w=780, z=3, rim=dict(c='rgba(170,255,60,.75)', b=6, c2='rgba(118,185,0,.6)', b2=50)),
    GRUNGE(.2, 4),
    person('jensen1', 1660, 1480, 30, rim=dict(c='rgba(190,255,90,.9)', b=3, c2='rgba(118,185,0,.6)', b2=34)),
    txt('<span style="color:#9cff1a">$5</span> TRILLION', 110, 800, 210, z=12),
])
J['NV3'] = dict(vig=.7, vin=45, vy=38, layers=[
    full(0, 'radial-gradient(ellipse at 50% 36%, #4a0805 0%, #1d0302 45%, #050000 85%)'),
    full(1, 'radial-gradient(ellipse at 50% 34%, rgba(150,0,0,.35) 0%, rgba(110,0,0,.55) 60%)', mixBlendMode='multiply'),
    img(LG + 'nv_eye.png', x=190, y=-70, w=1540, z=2, filter='brightness(1.0) saturate(1.1)', rim=dict(c='rgba(255,60,30,.35)', b=8, c2='rgba(255,0,0,.3)', b2=60)),
    GRUNGE(.42),
    rays('rays_960_330.png', 'sepia(1) saturate(6) hue-rotate(-40deg)', .35),
    halo(960, 300, 'rgba(255,215,200,.9)', 'rgba(255,40,20,.5)', 540),
    person('jensen2', 1780, 960, 44, rim=dict(c='rgba(255,110,80,.9)', b=3, c2='rgba(255,30,10,.6)', b2=36)),
    BOTTOM(.9, 7, 34),
    center_txt('HE\'S <span style="color:#ff3b2f">OUT.</span>', 830, 190, z=12),
])

# ======================= SPACEX =======================
J['SX1'] = dict(vig=.55, vin=50, vy=42, layers=[
    full(0, '#000'),
    img('/sxphotos/limb_sunrise.jpg', x=-260, y=-180, w=2440, z=1, filter='saturate(1.3) contrast(1.15) brightness(1.1)'),
    GRUNGE(.18),
    rays('rays_960_360.png', 'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)', .4),
    halo(960, 330, 'rgba(255,240,215,.92)', 'rgba(255,150,70,.5)', 540),
    img(LG + 'sx_word_white.png', x=160, y=48, w=1600, z=5, rim=dict(c='rgba(255,255,255,.6)', b=4, c2='rgba(120,180,255,.55)', b2=30)),
    person('musk', 1560, 960, 180, rim=dict(c='rgba(255,200,140,.9)', b=3, c2='rgba(255,120,50,.6)', b2=34)),
    img('/sxphotos/f1_launch.jpg', x=-200, y=520, w=2400, z=7, filter='brightness(1.15) contrast(1.1) sepia(.5) saturate(1.6) hue-rotate(-15deg)',
        mask='linear-gradient(to top, #000 55%, rgba(0,0,0,0) 80%)', op=.92),
    BOTTOM(.6, 8, 20),
])
J['SX2'] = dict(vig=.6, vin=45, vy=45, layers=[
    img('/sxphotos/f1_launch.jpg', x=-1140, y=-560, w=4200, z=0, filter='brightness(.8) contrast(1.45) saturate(1.7)'),
    full(1, 'linear-gradient(to bottom, rgba(0,10,25,.75) 0%, rgba(0,10,25,.15) 45%, rgba(40,10,0,.1) 70%, rgba(0,0,0,.7) 100%)'),
    full(1, 'radial-gradient(circle at 50% 42%, rgba(255,150,50,.55) 0%, rgba(255,90,20,.18) 18%, rgba(0,0,0,0) 40%)', mixBlendMode='screen'),
    rays('rays_960_470.png', 'sepia(1) saturate(4) hue-rotate(-15deg)', .3, 2),
    GRUNGE(.25, 2),
    img(LG + 'sx_word_white.png', x=260, y=60, w=1400, z=5, rim=dict(c='rgba(255,255,255,.55)', b=4, c2='rgba(255,160,80,.5)', b2=30)),
    center_txt('ONE <span style="color:#ffb41f">LAST</span> ROCKET', 800, 190, z=12),
])
J['SX3'] = dict(vig=.6, vin=45, vy=40, layers=[
    full(0, 'radial-gradient(ellipse at 60% 45%, #2a0f05 0%, #0b0402 55%, #000 90%)'),
    img('/sxphotos/mars.jpg', x=620, y=-60, w=1500, z=1, filter='saturate(1.45) contrast(1.2) brightness(1.08)',
        mask='radial-gradient(circle at 44% 40%, #000 34%, rgba(0,0,0,0) 46%)'),
    GRUNGE(.22, 2),
    rays('rays_960_470.png', 'sepia(1) saturate(4) hue-rotate(-15deg)', .3),
    person('musk', 1500, 560, 120, rim=dict(c='rgba(255,180,110,.9)', b=3, c2='rgba(255,90,30,.55)', b2=34)),
    txt('1,000,000', 1040, 640, 190, z=12, color='#ffffff'),
    txt('<span style="color:#ff7a2a">ON MARS</span>', 1100, 830, 150, z=12),
    img(LG + 'sx_word_white.png', x=1090, y=96, w=720, z=12),
])

# ======================= ANTHROPIC =======================
J['AN1'] = dict(vig=.6, vin=50, vy=38, layers=[
    full(0, 'radial-gradient(ellipse at 47% 34%, #ec8c63 0%, #c75f3b 32%, #5e2412 72%, #210a04 100%)'),
    img(LG + 'claude_star_cream.png', x=200, y=-420, w=1460, z=1, op=.96, rim=dict(c='rgba(255,240,225,.5)', b=10, c2='rgba(255,200,160,.35)', b2=60)),
    GRUNGE(.34),
    full(3, 'radial-gradient(ellipse at 47% 30%, rgba(0,0,0,0) 26%, rgba(40,10,0,.55) 78%)'),
    rays('rays_960_330.png', 'sepia(1) saturate(3) hue-rotate(-25deg) brightness(1.3)', .4),
    halo(900, 300, 'rgba(255,250,240,.95)', 'rgba(255,190,150,.55)', 520),
    person('dario', 1040, 900, 70, rim=dict(c='rgba(255,236,220,.9)', b=3, c2='rgba(255,170,120,.55)', b2=30)),
    BOTTOM(.75, 7, 26),
])
J['AN2'] = dict(vig=.7, vin=42, vy=40, layers=[
    img('/anphotos/P10_1.jpg', x=-200, y=-160, w=2320, z=0, filter='brightness(.75) contrast(1.3) saturate(.6) sepia(.4) hue-rotate(-30deg)'),
    full(1, 'linear-gradient(90deg, rgba(120,0,0,.1) 0%, rgba(90,0,0,.45) 50%, rgba(20,0,0,.85) 100%)'),
    GRUNGE(.3, 2),
    person('dario', 1120, 1360, 40, rim=dict(c='rgba(255,90,70,.85)', b=3, c2='rgba(255,40,20,.5)', b2=36)),
    img(LG + 'claude_icon.png', x=120, y=110, w=360, z=8, rim=dict(c='rgba(255,200,170,.6)', b=6, c2='rgba(255,120,80,.5)', b2=40), rot=-8),
    txt('<span style="background:#d7261e;padding:6px 26px 0;border:6px solid #fff">BLACKLISTED</span>', 90, 640, 170, z=12, rot=-6,
        shadow='0 14px 30px rgba(0,0,0,.7)'),
])
J['AN3'] = dict(vig=.6, vin=45, vy=45, layers=[
    img('/anphotos/P12_2.jpg', x=-100, y=-1100, w=2120, z=0, filter='brightness(.55) contrast(1.25) saturate(1.2) blur(2px)'),
    full(1, 'radial-gradient(ellipse at 50% 42%, rgba(215,118,85,.35) 0%, rgba(0,0,0,.65) 70%)'),
    GRUNGE(.25, 2),
    halo(960, 380, 'rgba(255,230,210,.85)', 'rgba(215,118,85,.55)', 560),
    rays('rays_960_360.png', 'sepia(1) saturate(3) hue-rotate(-20deg)', .35),
    img(LG + 'claude_icon.png', x=700, y=110, w=520, z=6, rim=dict(c='rgba(255,220,200,.8)', b=8, c2='rgba(255,140,90,.6)', b2=70)),
    center_txt('<span style="color:#ffcf3f">$81 BILLION</span>', 650, 200, z=12),
    center_txt('IN ONE NIGHT', 850, 120, z=12),
])

if __name__ == '__main__':
    ids = sys.argv[1].split(',') if len(sys.argv) > 1 else list(J)
    jobs = [dict(id=i, compose=J[i]) for i in ids]
    json.dump(jobs, open('/home/claude/thumbs3d/jobs_mag.json', 'w'))
    subprocess.run(['node', '/home/claude/thumbs3d/batch.js', '/home/claude/thumbs3d/jobs_mag.json'], check=True, cwd='/home/claude/thumbs3d')
