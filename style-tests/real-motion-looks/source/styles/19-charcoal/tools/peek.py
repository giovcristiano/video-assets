#!/usr/bin/env python3
"""Contact sheet of a motion clip: stick figure every STEP seconds, labelled with the clip time.
  python3 peek.py CLIP [step=0.5] [view=side|front]   -> mocap/peek_CLIP.jpg
Side view auto-turns the body to profile (facing right) using the hip line at each frame."""
import sys, json, math, os
from PIL import Image, ImageDraw
HERE = '/Users/giovanni/TheRewrite-lab/proj/shared/mocap'; OUTD = '/Users/giovanni/TheRewrite-lab/proj/styles/19-charcoal/tools/peek'
B = [('root','lhipjoint'),('lhipjoint','lfemur'),('lfemur','ltibia'),('ltibia','lfoot'),('root','rhipjoint'),('rhipjoint','rfemur'),('rfemur','rtibia'),('rtibia','rfoot'),('root','lowerback'),('lowerback','upperback'),('upperback','thorax'),('thorax','lowerneck'),('lowerneck','upperneck'),('upperneck','head'),('thorax','lclavicle'),('lclavicle','lhumerus'),('lhumerus','lradius'),('lradius','lhand'),('thorax','rclavicle'),('rclavicle','rhumerus'),('rhumerus','rradius'),('rradius','rhand')]
c = sys.argv[1]; step = float(sys.argv[2]) if len(sys.argv) > 2 else 0.5; view = sys.argv[3] if len(sys.argv) > 3 else 'side'
s = open(os.path.join(HERE, 'clips', c + '.js')).read(); D = json.loads(s[s.index(']=') + 2:].rstrip().rstrip(';'))
J = D['joints']; n = D['n']; fps = D['fps']
ts = [i * step for i in range(int((n - 1) / fps / step) + 1)]
cols = 10; cw, ch = 170, 230; rows = (len(ts) + cols - 1) // cols
im = Image.new('RGB', (cols * cw, rows * ch), 'white'); d = ImageDraw.Draw(im)
for k, t in enumerate(ts):
    F = D['frames'][min(n - 1, round(t * fps))]; p = {j: F[i*3:i*3+3] for i, j in enumerate(J)}
    a, b = p['lhipjoint'], p['rhipjoint']; yaw = math.atan2(-(b[0]-a[0]), b[2]-a[2])
    ang = (-yaw) if view == 'side' else (-yaw + math.pi/2)
    cy, sy = math.cos(ang), math.sin(ang); r = p['root']
    def P(q):
        x, z = q[0]-r[0], q[2]-r[2]; return ((x*cy - z*sy)*0.6 + (k % cols)*cw + cw/2, (k//cols)*ch + 205 - q[1]*0.6)
    for u, v in B:
        d.line([P(p[u]), P(p[v])], fill=(200, 30, 30) if (u[0] == 'l' and u != 'lowerback' and u != 'lowerneck') else (20, 20, 20), width=3)
    d.text(((k % cols)*cw + 4, (k//cols)*ch + 4), f'{t:.1f}s', fill=(0, 0, 200))
os.makedirs(OUTD, exist_ok=True); out = os.path.join(OUTD, f'peek_{c}.jpg'); im.save(out, quality=85); print('wrote', out, '(red = left side)')
