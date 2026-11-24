"""earnd thumbnails, profile picture and banners, built from the same stills, chef and parchment box as the videos.
  python3 thumbs.py            -> upload_kit/site/img/*.jpg (1920x1080 + *_s.jpg previews), profile and banners
Two thumbnails per video:
  chef  = the still + the chef + one short line in his box + the timer        (first pick: it is the channel's face)
  timer = the still alone with the big timer over the dark third              (test against it)
"""
import os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import simple as S
from simple import W, H, NEAR, INK, ACC, text_sprite, blit, v3, v7

OUT = 'upload_kit/site/img'
AMBER = (255, 214, 130); WHITE = (255, 255, 255)


def still(name, bright=1.0):
    im = S.load(name).resize((W, H), NEAR).convert('RGB')
    return (ImageEnhance.Brightness(im).enhance(bright) if bright != 1.0 else im).convert('RGBA')


def shade(fr, box, a=120, blur=60):
    """Soft dark patch so text reads on a busy picture."""
    lay = Image.new('L', fr.size, 0); ImageDraw.Draw(lay).rectangle(box, fill=a); lay = lay.filter(ImageFilter.GaussianBlur(blur))
    fr.alpha_composite(Image.merge('RGBA', [Image.new('L', fr.size, 8)] * 2 + [Image.new('L', fr.size, 16), lay]))


def bust(scale=1.0):
    b = S.BUST; return b if scale == 1.0 else b.resize((int(b.width * scale), int(b.height * scale)), NEAR)


def box(fr, lines, xy, size=104, tab='CHEF'):
    sp = [text_sprite(l, 'vt', size, INK) for l in lines]; lh = int(size * 1.16); bw = max(s.width for s in sp) + 150; bh = 96 + lh * len(lines)
    lay = Image.new('RGBA', (bw, bh + 70), (0, 0, 0, 0)); tb = text_sprite(tab, 'vt', 60, ACC, tracking=5); tp = v3.panel(tb.width + 64, 92); tp.alpha_composite(tb, (32, 12)); lay.alpha_composite(tp, (32, 0)); lay.alpha_composite(v3.panel(bw, bh), (0, 70))
    for i, s in enumerate(sp): lay.alpha_composite(s, (72, 70 + 40 + i * lh))
    blit(fr, lay, xy, 1.0); return bw, bh + 70


def timer(fr, digits, label, right=W - 64, top=56, size=230):
    blit(fr, v7.tsprite(label, 78, AMBER, 'shadow'), (right - 6, top), 1.0, 'rt'); blit(fr, v7.tsprite(digits, size, WHITE, 'shadow'), (right, top + 62), 1.0, 'rt')


def save(fr, name):
    os.makedirs(OUT, exist_ok=True); im = fr.convert('RGB'); q = 93
    while True:
        im.save(f'{OUT}/{name}.jpg', quality=q, subsampling=0)
        if os.path.getsize(f'{OUT}/{name}.jpg') < 1_950_000 or q < 70: break
        q -= 4
    im.resize((640, 360), Image.LANCZOS).save(f'{OUT}/{name}_s.jpg', quality=84); print(name, os.path.getsize(f'{OUT}/{name}.jpg') // 1024, 'KB q', q)


def thumb_chef(key, img, lines, digits='60:00', label='READY IN'):
    fr = still(img); shade(fr, (0, 0, 1250, 520), 90); shade(fr, (1300, 0, W, 380), 110)
    b = bust(1.25); blit(fr, b, (40, H - b.height + 30), 1.0); box(fr, lines, (52, 40)); timer(fr, digits, label); save(fr, f'{key}_chef')


def thumb_timer(key, img, top, digits, bottom, cx=420):
    fr = still(img); shade(fr, (0, 120, 900, 960), 150, 90)
    blit(fr, v7.tsprite(top, 96, AMBER, 'shadow'), (cx, 330), 1.0, 'mm'); blit(fr, v7.tsprite(digits, 380 if len(digits) <= 5 else 300, WHITE, 'shadow'), (cx, 540), 1.0, 'mm'); blit(fr, v7.tsprite(bottom, 96, AMBER, 'shadow'), (cx, 760), 1.0, 'mm')
    save(fr, f'{key}_timer')


def thumb_courses(key='dinner'):
    """Three plates side by side: each third is a crop of its still around the plate."""
    fr = Image.new('RGBA', (W, H), (16, 12, 20, 255)); crops = [('c1', 'STARTER'), ('c2', 'MAIN'), ('c3', 'DESSERT')]; pw = W // 3
    for i, (img, lab) in enumerate(crops):
        base = S.load(img); cw = 240; x0 = (300, 300, 338)[i]; crop = base.crop((x0, 0, x0 + cw, 360)).resize((cw * 3, 1080), NEAR).crop(((cw * 3 - pw) // 2, 0, (cw * 3 - pw) // 2 + pw, H))
        fr.alpha_composite(crop.convert('RGBA'), (i * pw, 0))
    d = ImageDraw.Draw(fr)
    for i in (1, 2): d.rectangle([i * pw - 5, 0, i * pw + 4, H], fill=(20, 14, 12, 255))
    shade(fr, (0, 760, W, H), 170, 50); shade(fr, (0, 0, W, 250), 150, 50)
    for i, (img, lab) in enumerate(crops): blit(fr, v7.tsprite(lab, 110, AMBER, 'shadow'), (i * pw + pw // 2, 930), 1.0, 'mm')
    blit(fr, v7.tsprite('3 HOURS. 3 COURSES.', 170, WHITE, 'shadow'), (W // 2, 130), 1.0, 'mm'); save(fr, f'{key}_courses')


def profile():
    """800x800: the chef on a warm lamp-lit round, readable at 32 px."""
    n = 800; im = Image.new('RGBA', (n, n), (22, 26, 52, 255)); d = ImageDraw.Draw(im)
    for r, c in ((400, (30, 34, 66)), (330, (52, 46, 74)), (262, (120, 72, 54)), (200, (214, 136, 62)), (140, (255, 196, 104))):  # chunky concentric glow, pixel-art style
        d.ellipse([400 - r, 360 - r, 400 + r, 360 + r], fill=c + (255,))
    im = im.resize((100, 100), Image.BOX).resize((n, n), NEAR)
    b = S.BUST; k = 1.18; b = b.resize((int(b.width * k), int(b.height * k)), NEAR); im.alpha_composite(b, ((n - b.width) // 2, n - b.height + 6))
    os.makedirs(OUT, exist_ok=True); im.convert('RGB').save(f'{OUT}/profile_picture_800.png'); im.convert('RGB').resize((240, 240), Image.LANCZOS).save(f'{OUT}/profile_s.jpg', quality=88); print('profile ok')


def banner(name, img, tagline, dark=.62):
    """2560x1440. Everything that matters sits in the centre 1546x423 strip, the only part every device shows."""
    BW, BH = 2560, 1440; base = S.load(img).resize((2560, 1440), NEAR).convert('RGB'); base = ImageEnhance.Brightness(base).enhance(dark).convert('RGBA')
    lay = Image.new('L', (BW, BH), 0); ImageDraw.Draw(lay).rectangle([420, 470, 2140, 970], fill=190); lay = lay.filter(ImageFilter.GaussianBlur(70)); base.alpha_composite(Image.merge('RGBA', [Image.new('L', (BW, BH), 10)] * 2 + [Image.new('L', (BW, BH), 20), lay]))
    b = S.BUST; k = 400 / b.height; b = b.resize((int(b.width * k), 400), NEAR); word = v7.tsprite('earnd', 300, WHITE, 'shadow'); tag = v7.tsprite(tagline, 84, AMBER, 'shadow')
    tw = b.width + 50 + max(word.width, tag.width); x = (BW - tw) // 2; cy = BH // 2
    fr = v3.panel(b.width + 36, 436); cut = b.crop((0, 0, b.width, 400)); fr.alpha_composite(Image.new('RGBA', (b.width, 400), (44, 52, 96, 255)), (18, 18)); fr.alpha_composite(cut, (18, 18)); base.alpha_composite(fr, (x - 18, cy - 218)); base.alpha_composite(word, (x + b.width + 50, cy - 215)); base.alpha_composite(tag, (x + b.width + 56, cy + 78))
    assert tw <= 1546, tw
    os.makedirs(OUT, exist_ok=True); im = base.convert('RGB'); im.save(f'{OUT}/banner_{name}.jpg', quality=90); im.resize((1280, 720), Image.LANCZOS).save(f'{OUT}/banner_s_{name}.jpg', quality=84); print('banner', name, os.path.getsize(f'{OUT}/banner_{name}.jpg') // 1024, 'KB')


THUMBS = [
    ('burger', 'burger', ['Finish your work.', 'This burger is yours.'], ('WORK FOR', '60:00', 'THEN EAT')),
    ('cart', 'cart', ['Get it done.', "I'll fire up the grill."], ('WORK FOR', '60:00', 'THEN EAT')),
    ('cocoa', 'cocoa', ['Do your work.', 'The cocoa will wait.'], ('WORK FOR', '60:00', 'THEN REST')),
    ('ramen', 'ramen', ['Long day? Sit.', 'Finish. Then eat.'], ('WORK FOR', '60:00', 'THEN EAT')),
    ('pizza', 'pizza', ["It's nearly done.", 'Are you?'], ('WORK FOR', '60:00', 'THEN EAT')),
    ('pie', 'pie', ["The pie's still hot.", 'Do your work.'], ('WORK FOR', '60:00', 'THEN EAT')),
    ('harbour', 'harbour', ['Pull up a stool.', 'Finish your work.'], ('WORK FOR', '60:00', 'THEN EAT')),
]
LONG = [   # key, chef lines, digits, label over the digits, timer-thumb top and bottom words
    ('train', ['All aboard, friend.', 'Three hours tonight.'], '3:00:00', 'ARRIVING IN', 'WORK FOR', 'TEA EVERY HOUR'),
    ('campfire', ['Five hours, friend.', "S'mores at the end."], '5:00:00', 'READY IN', 'WORK FOR', 'WITH BREAKS'),
    ('library', ['Seven hours, friend.', "Tea's on me."], '7:00:00', 'READY IN', 'WORK FOR', 'WITH BREAKS'),
]

if __name__ == '__main__':
    for key, img, lines, (a, dg, c) in THUMBS: thumb_chef(key, img, lines); thumb_timer(key, img, a, dg, c)
    thumb_chef('dinner', 'c2', ['Three hours.', 'Three courses.'], '3:00:00', 'DINNER IN'); thumb_courses(); thumb_timer('dinner', 'c1', 'WORK FOR', '3:00:00', 'EAT 3 TIMES', cx=470)
    for key, lines, dg, lab, top, bot in LONG: thumb_chef(key, key, lines, dg, lab); thumb_timer(key, key, top, dg, bot, cx=470)
    profile(); banner('01_diner', 'burger', 'Finish your work. Then eat.'); banner('02_cart', 'cart', 'Finish your work. Then eat.'); banner('03_cabin', 'cocoa', 'Finish your work. Then rest.')
