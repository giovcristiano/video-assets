"""Clean thumbnails (Gio, 25 Nov 2026: "1-3 thumbnails, no text, just the visuals from the video itself without the timer").
Each is a real frame of the video's scene (picture + its glows, flames, rain and steam at that moment), with no timer, no box, no words.
  1-scene  the whole frame, 640x360 native x3 -> 1920x1080
  2-close  a 2x close-up on the food (a 320x180 window x6, so the pixels stay square and sharp)
  3-chef   the whole frame with the chef where he stands in the video (bottom-left), without his box
            (left out for the cart: the chef is already painted into that scene)
  python3 cleanthumbs.py  -> upload_kit/thumbnails/NN-name-K-kind.jpg (under 2 MB each, YouTube's limit) + contact.jpg,
                             and the same pictures as upload_kit/site/img/<key>_close|scene|withchef.jpg (+ _s.jpg previews) for the kit page.
The kit page outlines the close-up as the first pick; the others go into Test & compare."""
import os
from PIL import Image, ImageDraw
import hourly as Hh, simple as S, courses as C
from simple import W, H, NW, NH, NEAR, blit

OUT = 'upload_kit/thumbnails'; SITE = 'upload_kit/site/img'; KIT = {'1-scene': 'scene', '2-close': 'close', '3-chef': 'withchef'}
# number, key in the video, close-up centre in native pixels (on the food), picture for scene / close / chef (the dinner shows a different course in each)
VIDEOS = [(1, 'burger', (430, 182)), (2, 'cart', (470, 165)), (3, 'cocoa', (420, 200)), (4, 'ramen', (452, 200)), (5, 'pizza', (450, 196)),
          (6, 'dinner', (420, 252)), (7, 'pie', (420, 205)), (8, 'harbour', (462, 232)), (9, 'train', (470, 245)), (10, 'campfire', (455, 238)),
          (11, 'library', (468, 262)), (12, 'cider', (450, 240)), (13, 'xmas', (468, 242)), (14, 'rooftop', (452, 238)), (15, 'pancakes', (420, 228)),
          (16, 'teahouse', (468, 228))]
DINNER = {'1-scene': 'c2', '2-close': 'c3', '3-chef': 'c1'}
T = 7.3   # a moment where flames, rain and steam are all mid-motion


def scene(key, t=T):
    if key in ('c1', 'c2', 'c3'):
        c = [x for x in C.COURSES if x['img'] == key][0]; base = S.load(key); fx, gl = C.scene_fx(c['steam'])
    else:
        c = S.SCENES[key]; base = S.load(key); fx, gl = c['fx'](), c['glows']()
    im = base.copy().convert('RGBA')
    for g in gl: g.put(im, t)
    lay = Image.new('RGBA', (NW, NH), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for f in fx: f.draw(d, t)
    im.alpha_composite(lay); return im


def save(im, path, key=None, kind=None):
    if key: save(im, f'{SITE}/{key}_{KIT[kind]}.jpg'); im.convert('RGB').resize((640, 360), Image.LANCZOS).save(f'{SITE}/{key}_{KIT[kind]}_s.jpg', quality=84)
    im = im.convert('RGB'); q = 94
    while True:
        im.save(path, quality=q, subsampling=0)
        if os.path.getsize(path) < 1_950_000 or q < 70: break
        q -= 4
    return path


def main():
    os.makedirs(OUT, exist_ok=True); os.makedirs(SITE, exist_ok=True); made = []
    for num, key, (cx, cy) in VIDEOS:
        name = Hh.S.SCENES[key]['title'] if key in S.SCENES else '6-three-course-dinner'
        pic = lambda kind: DINNER[kind] if key == 'dinner' else key
        full = scene(pic('1-scene')).resize((W, H), NEAR); made.append(save(full, f'{OUT}/{name}-1-scene.jpg', key, '1-scene'))
        x0 = min(NW - 320, max(0, cx - 160)); y0 = min(NH - 180, max(0, cy - 90))
        close = scene(pic('2-close')).crop((x0, y0, x0 + 320, y0 + 180)).resize((W, H), NEAR); made.append(save(close, f'{OUT}/{name}-2-close.jpg', key, '2-close'))
        if key != 'cart':
            fr = scene(pic('3-chef')).resize((W, H), NEAR).convert('RGBA'); blit(fr, S.BUST, (56, H - S.BUST.height), 1.0); made.append(save(fr, f'{OUT}/{name}-3-chef.jpg', key, '3-chef'))
    cols = 6; tw, th = 480, 270; rows = (len(made) + cols - 1) // cols; sheet = Image.new('RGB', (cols * tw, rows * th), 'black')
    for i, p in enumerate(made): sheet.paste(Image.open(p).resize((tw, th), Image.LANCZOS), ((i % cols) * tw, (i // cols) * th))
    sheet.save(f'{OUT}/contact.jpg', quality=88); print(len(made), 'thumbnails')


if __name__ == '__main__':
    main()
