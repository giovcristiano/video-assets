"""Round 6 (22 Nov, 08:00): the Nvidia 02 layout Gio approved, with the logo as a real 3D render (studio-lit
extrusion of the official vector, logo3d.html), and the same layout for Claude and SpaceX.
python3 round6.py [ids]"""
import json, sys, subprocess
from magnates import img, box, full, txt, center_txt, halo, rays, GRUNGE, BOTTOM, P
import round5   # registers the extra people in P
from magnates import person
L3 = '/work/logo3d/'
J = {}
J['NV3D'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 30% 45%, #1f4a05 0%, #0a1902 45%, #010300 85%)'),
    rays('rays_640_420.png', 'sepia(1) saturate(5) hue-rotate(38deg) brightness(1.2)', .5, 1),
    halo(600, 430, 'rgba(225,255,170,.9)', 'rgba(118,185,0,.5)', 620, 2),
    img(L3 + 'nv3d_crop.png', x=0, y=40, w=1200, z=3, rim=dict(c='rgba(170,255,60,.45)', b=6, c2='rgba(118,185,0,.55)', b2=60),
        shadow='0 40px 60px rgba(0,0,0,.55)'),
    GRUNGE(.12, 4),
    person('jensen2', 1560, 1480, 40, rim=dict(c='rgba(190,255,90,.9)', b=3, c2='rgba(118,185,0,.6)', b2=34)),
    BOTTOM(.7, 7, 25),
    txt('<span style="color:#9cff1a">$5</span> TRILLION', 80, 812, 205, z=12),
])
J['CL3D'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 30% 45%, #5a2414 0%, #2a0f07 45%, #070201 85%)'),
    rays('rays_640_420.png', 'sepia(1) saturate(3) hue-rotate(-25deg) brightness(1.25)', .5, 1),
    halo(600, 430, 'rgba(255,235,220,.9)', 'rgba(217,119,87,.55)', 620, 2),
    img(L3 + 'cl3d_crop.png', x=180, y=40, w=760, z=3, rim=dict(c='rgba(255,200,170,.45)', b=6, c2='rgba(217,119,87,.55)', b2=60),
        shadow='0 40px 60px rgba(0,0,0,.55)'),
    GRUNGE(.12, 4),
    person('dario', 1160, 1440, 40, rim=dict(c='rgba(255,215,190,.9)', b=3, c2='rgba(217,119,87,.6)', b2=34)),
    BOTTOM(.7, 7, 25),
    txt('<span style="color:#ff9a6a">$965</span> BILLION', 80, 812, 205, z=12),
])
J['SX3D'] = dict(vig=.6, vin=48, vy=42, layers=[
    full(0, 'radial-gradient(ellipse at 30% 42%, #3a1606 0%, #120703 45%, #020101 85%)'),
    img('/sxphotos/limb_sunrise.jpg', x=-400, y=420, w=2700, z=0, op=.75, filter='saturate(1.3) contrast(1.1)'),
    rays('rays_640_420.png', 'sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.15)', .5, 1),
    halo(600, 420, 'rgba(255,240,215,.9)', 'rgba(255,140,60,.5)', 620, 2),
    img(L3 + 'sx3d_crop.png', x=20, y=330, w=1200, z=3, rim=dict(c='rgba(255,255,255,.35)', b=5, c2='rgba(255,150,70,.5)', b2=50),
        shadow='0 30px 50px rgba(0,0,0,.6)'),
    GRUNGE(.12, 4),
    person('musk', 1400, 1480, 60, rim=dict(c='rgba(255,200,140,.9)', b=3, c2='rgba(255,120,50,.6)', b2=34)),
    BOTTOM(.7, 7, 25),
    txt('<span style="color:#ffb43a">$1.75</span> TRILLION', 80, 812, 205, z=12),
])
if __name__ == '__main__':
    ids = sys.argv[1].split(',') if len(sys.argv) > 1 else list(J)
    json.dump([dict(id=i, compose=J[i]) for i in ids], open('/home/claude/thumbs3d/jobs_r6.json', 'w'))
    subprocess.run(['node', '/home/claude/thumbs3d/batch.js', '/home/claude/thumbs3d/jobs_r6.json'], check=True, cwd='/home/claude/thumbs3d')
