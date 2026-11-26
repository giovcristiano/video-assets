"""gas station film: find stretches where the stage is empty: draws a small frame every 0.5 s"""
import sys, numpy as np, skia
sys.path.insert(0, '/home/claude/eco/engine')
import gas as sev
from house import draw, DUR
import house
s = skia.Surface(480, 270); c = s.getCanvas()
a0, a1 = float(sys.argv[1]), float(sys.argv[2])
t = a0; run = None; out = []
while t < min(a1, sev.DUR):
    c.save(); c.scale(0.25, 0.25); draw(c, t); c.restore()
    im = s.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)[:, :, :3].astype(np.int16)
    lum = im.max(axis=2)
    busy = (lum > 110).mean()
    if busy < 0.0006:
        run = run if run is not None else t
    else:
        if run is not None and t - run >= 1.5: out.append((run, t))
        run = None
    t += 0.5
if run is not None and t - run >= 1.5: out.append((run, t))
for a, b in out: print('EMPTY %.1f - %.1f (%.1f s)' % (a, b, b - a), flush=True)
print('done', a0, a1)
