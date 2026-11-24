"""Coordinate finder for placing effects: saves the still at 3x with a labelled 40 px grid in native (640x360) coordinates.
  python3 grid.py burger        -> kitwork/grid_burger.png      (then look at it and read off window rects, steam origins, lamp centres)
  python3 grid.py burger fx     -> the same with the scene's current effects drawn at t=3s, to check placement"""
import sys, os
from PIL import Image, ImageDraw
import simple as S

key = sys.argv[1]; fx = len(sys.argv) > 2; K = 3
im = S.load(key)
if fx and key in S.SCENES:
    c = S.SCENES[key]
    for g in c['glows'](): g.put(im, 3.0)
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for f in c['fx'](): f.draw(d, 3.0)
    im.alpha_composite(lay)
im = im.resize((640 * K, 360 * K), Image.NEAREST); d = ImageDraw.Draw(im, 'RGBA'); import common; font = common.font('vt', 22)
for x in range(0, 640, 40):
    d.line([x * K, 0, x * K, 360 * K], fill=(255, 255, 255, 110 if x % 80 == 0 else 50)); d.text((x * K + 3, 2), str(x), fill=(255, 255, 0, 255), font=font)
for y in range(0, 360, 40):
    d.line([0, y * K, 640 * K, y * K], fill=(255, 255, 255, 110 if y % 80 == 0 else 50)); d.text((3, y * K + 2), str(y), fill=(255, 255, 0, 255), font=font)
os.makedirs('kitwork', exist_ok=True); out = f'kitwork/grid_{key}{"_fx" if fx else ""}.png'; im.convert('RGB').save(out); print(out)
