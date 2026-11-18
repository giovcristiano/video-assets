import sys, os
from PIL import Image, ImageDraw
v, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 12
W = 1920 // cols
fr = [(i, f'{v}/f/{i:05d}.jpg') for i in range(int(t0*2)+1, int(t1*2)+1)]
im0 = Image.open(fr[0][1]); H = int(W * im0.size[1] / im0.size[0])
rows = (len(fr) + cols - 1) // cols
g = Image.new('RGB', (cols*W, rows*H)); d = ImageDraw.Draw(g)
for k, (i, p) in enumerate(fr):
    if not os.path.exists(p): continue
    x, y = (k % cols)*W, (k//cols)*H; g.paste(Image.open(p).resize((W, H)), (x, y))
    t = (i-1)/2; d.rectangle((x, y, x+34, y+10), fill=(0,0,0)); d.text((x+2, y-1), f'{int(t//60)}:{t%60:04.1f}', fill=(0,255,0))
g.save(f'spec/{v}_seq_{int(t0)}_{int(t1)}.jpg', quality=80); print(g.size)
