# grid.py : for every px/NAME.png (1280x720) make px/NAME_360.png (box resize) and grid/NAME.jpg (2x view with a labelled 40 px grid in 640x360 units)
import os, sys, glob
from PIL import Image, ImageDraw
D = sys.argv[1]; os.makedirs(D + '/grid', exist_ok=True)
for p in sorted(glob.glob(D + '/px/*.png')):
    n = os.path.basename(p)[:-4]
    if n.endswith('_360'): continue
    s = Image.open(p).convert('RGB')
    if s.size != (640, 360): s = s.resize((640, 360), Image.BOX)
    s.save(f'{D}/px/{n}_360.png')
    g = s.resize((1280, 720), Image.NEAREST); d = ImageDraw.Draw(g)
    for x in range(0, 640, 40):
        d.line([(x * 2, 0), (x * 2, 719)], fill=(255, 60, 60) if x % 160 == 0 else (200, 60, 60), width=1); d.text((x * 2 + 2, 2), str(x), fill=(255, 255, 0))
    for y in range(0, 360, 40):
        d.line([(0, y * 2), (1279, y * 2)], fill=(255, 60, 60) if y % 160 == 0 else (200, 60, 60), width=1); d.text((2, y * 2 + 2), str(y), fill=(255, 255, 0))
    g.save(f'{D}/grid/{n}.jpg', quality=82)
print('ok')
