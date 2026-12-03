"""Five thumbnail designs for "How Good Was Prime Marek Hamšík?" (1280x720) -> thumbs/*.jpg and thumbs/_sheet.jpg.
Designs and crops as in the original build (28 Nov 2026). thumb_crops.json can override a crop: {"ham:4": [cx, cy, zoom]}."""
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import engine as E

TW, TH = 1280, 720
Y, WH = (255, 214, 10), (255, 255, 255)
def ph(k): return E.photo(k)
def crop(k, c, size): return E.crop(ph(k), c[0], c[1], c[2], size, guard=False)
def din(s): return ImageFont.truetype(E.DIN, int(s * 4 / 3)) if os.path.exists(E.DIN) else E.font(E.DIN, s * 4 / 3)
def text(d, xy, s, size, fill, anchor="ls", stroke=6):
    f = din(size); d.text((xy[0] + 6, xy[1] + 8), s, font=f, fill=(0, 0, 0, 170), anchor=anchor)
    d.text(xy, s, font=f, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
def dark(im, k=.6, side="b"):
    a = np.asarray(im, np.float32); h, w = a.shape[:2]
    g = (np.linspace(0, 1, h, dtype=np.float32)[:, None] ** 1.8) if side == "b" else (np.linspace(1, 0, w, dtype=np.float32)[None, :] ** 1.5)
    return Image.fromarray((a * (1 - k * g)[..., None]).astype(np.uint8))
C = json.load(open("thumb_crops.json")) if os.path.exists("thumb_crops.json") else {}
def cc(k, d): return tuple(C.get(k, d))

def t1():   # mohawk face, HOW GOOD WAS HE?
    fr = dark(crop("ham:4", cc("ham:4", (.42, .4, 1.15)), (TW, TH)), .65, "l"); d = ImageDraw.Draw(fr, "RGBA")
    text(d, (40, 300), "HOW GOOD", 170, WH); text(d, (40, 500), "WAS HE?", 190, Y); return fr
def t2():   # 116 > 115: passed Maradona
    fr = dark(crop("ham:6", cc("ham:6", (.6, .4, 1.2)), (TW, TH)), .7, "l"); d = ImageDraw.Draw(fr, "RGBA")
    text(d, (40, 330), "116", 260, Y); text(d, (40, 520), "PASSED MARADONA", 120, WH); return fr
def t3():   # trophy celebration, one club
    fr = dark(crop("ham:1", cc("ham:1", (.5, .45, 1.1)), (TW, TH)), .6); d = ImageDraw.Draw(fr, "RGBA")
    text(d, (TW / 2, 560), "520 GAMES.", 150, WH, "ms"); text(d, (TW / 2, 690), "ONE CLUB.", 150, Y, "ms"); return fr
def t4():   # said no to Juventus
    fr = dark(crop("ham:5", cc("ham:5", (.55, .4, 1.25)), (TW, TH)), .65, "l"); d = ImageDraw.Draw(fr, "RGBA")
    text(d, (40, 330), "HE SAID NO", 170, WH); text(d, (40, 520), "TO JUVENTUS", 150, Y); return fr
def t5():   # prime Hamsik
    fr = dark(crop("ham:4", cc("ham:4t5", (.38, .38, 1.35)), (TW, TH)), .6, "l"); d = ImageDraw.Draw(fr, "RGBA")
    text(d, (40, 330), "PRIME", 220, WH); text(d, (40, 560), "HAMŠÍK", 240, Y); return fr

os.makedirs("thumbs", exist_ok=True)
names = ["1 mohawk + HOW GOOD WAS HE", "2 116 passed Maradona", "3 520 games one club", "4 said no to Juventus", "5 prime Hamsik"]
ims = []
for f, n in zip((t1, t2, t3, t4, t5), names):
    im = f().convert("RGB"); im.save(f"thumbs/{n}.jpg", quality=92); ims.append(im)
s = Image.new("RGB", (TW, TH * 5 // 2 + TH // 2), (20, 20, 20))
for i, im in enumerate(ims): s.paste(im.resize((TW // 2, TH // 2)), ((i % 2) * TW // 2, (i // 2) * TH // 2))
s.save("thumbs/_sheet.jpg", quality=85); print("thumbs", len(ims))
