"""earnd channel art: 10 profile pictures (800x800 PNG) and 10 banners (2560x1440 JPG), built from the chef and the scene paintings.
  python3 branding.py     -> upload_kit/site/img/profile_XX_<name>.png (+ profile_s_XX_<name>.jpg), banner_XX_<name>.jpg (+ banner_s_...)
Profile rules: YouTube shows it as a circle down to 32 px, so the chef fills the frame, sits on the bottom edge, and the background is
darkened with a warm glow behind his head. Pixels stay square: backgrounds are a 200x200 crop of the native 640x360 painting x4, the chef x7.
Banner rules: everything that matters sits in the centre 1546x423 strip (thumbs.banner)."""
import os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import simple as S
import thumbs as T

OUT = T.OUT; NEAR = Image.NEAREST
SPRITE = S.BUST.resize((S.BUST.width // 6, S.BUST.height // 6), NEAR)   # the chef at native pixel size (103 x 90)

PROFILES = [   # name, scene or None, 200x200 native crop, glow colour
    ('01_lamp', None, None, (255, 196, 104)),
    ('02_diner', 'burger', (335, 0, 535, 200), (255, 190, 110)),
    ('03_cabin', 'cocoa', (440, 60, 640, 260), (255, 160, 80)),
    ('04_ramen', 'ramen', (380, 0, 580, 200), (255, 120, 80)),
    ('05_oven', 'pizza', (400, 60, 600, 260), (255, 150, 60)),
    ('06_pie', 'pie', (380, 0, 580, 200), (255, 200, 120)),
    ('07_harbour', 'harbour', (0, 0, 200, 200), (255, 196, 120)),
    ('08_train', 'train', (20, 0, 220, 200), (255, 200, 130)),
    ('09_campfire', 'campfire', (100, 0, 300, 200), (255, 160, 80)),
    ('10_library', 'library', (440, 40, 640, 240), (200, 255, 170)),
]

CENTRE = {'05_pizza': 450}   # no chef, text dead centre, painting shifted left this many px so the oven fire is inside the strip every device shows (Gio, 24 Nov 2026)
BANNERS = [   # name, scene, tagline (keep under ~30 characters so it fits the safe strip)
    ('r1_diner', 'burger', 'Sit down. Rest a while.'), ('r2_cabin', 'cocoa', "Rest now. Dinner's on me."),   # rest vibe, 3 Dec 2026 (cabin is the pick)
    ('r3_library', 'library', 'Slow down. Stay a while.'), ('r4_campfire', 'campfire', "Rest. The food's on me."),
    ('01_diner', 'burger', 'Finish your work. Then eat.'),
    ('02_dinner', 'c2', 'Three hours. Three courses.'),   # not the cart: that painting already has the chef in it
    ('03_cabin', 'cocoa', 'Finish your work. Then rest.'),
    ('04_ramen', 'ramen', 'Long day? Work. Then eat.'),
    ('05_pizza', 'pizza', 'Finish your work,\nthen enjoy your meal.'),   # Gio's line; two rows so it stays big
    ('06_pie', 'pie', 'Work while the pie cools.'),
    ('07_harbour', 'harbour', 'One hour. Then supper.'),
    ('08_train', 'train', 'Study timers, 1 to 7 hours.'),
    ('09_campfire', 'campfire', 'Work by the fire.'),
    ('10_library', 'library', "Finish your work. It's yours."),
]


def lamp_bg():
    im = Image.new('RGBA', (100, 100), (22, 26, 52, 255)); d = ImageDraw.Draw(im)
    for r, c in ((50, (30, 34, 66)), (41, (52, 46, 74)), (33, (120, 72, 54)), (25, (214, 136, 62)), (17, (255, 196, 104))): d.ellipse([50 - r, 45 - r, 50 + r, 45 + r], fill=c + (255,))
    return im.resize((800, 800), NEAR)


def profile(name, scene, box, glow):
    if scene is None: im = lamp_bg()
    else:
        bg = S.load(scene).crop(box).convert('RGB'); bg = ImageEnhance.Brightness(bg).enhance(.62).convert('RGBA')
        g = Image.new('L', (200, 200), 0); ImageDraw.Draw(g).ellipse([40, 30, 160, 150], fill=120); g = g.filter(ImageFilter.GaussianBlur(26))
        bg.alpha_composite(Image.merge('RGBA', [Image.new('L', (200, 200), c) for c in glow] + [g])); im = bg.resize((800, 800), NEAR)
        v = Image.new('L', (800, 800), 0); ImageDraw.Draw(v).ellipse([-120, -120, 920, 920], fill=0); edge = Image.new('L', (800, 800), 110); edge.paste(0, (0, 0), Image.new('L', (800, 800), 0))
        ring = Image.new('L', (800, 800), 140); ImageDraw.Draw(ring).ellipse([40, 40, 760, 760], fill=0); ring = ring.filter(ImageFilter.GaussianBlur(60))
        im.alpha_composite(Image.merge('RGBA', [Image.new('L', (800, 800), 8)] * 3 + [ring]))
    ch = SPRITE.resize((SPRITE.width * 7, SPRITE.height * 7), NEAR); im.alpha_composite(ch, ((800 - ch.width) // 2, 800 - ch.height + 7))
    os.makedirs(OUT, exist_ok=True); rgb = im.convert('RGB'); rgb.save(f'{OUT}/profile_{name}.png'); rgb.resize((240, 240), Image.LANCZOS).save(f'{OUT}/profile_s_{name}.jpg', quality=88)
    if name == '01_lamp': rgb.save(f'{OUT}/profile_picture_800.png'); rgb.resize((240, 240), Image.LANCZOS).save(f'{OUT}/profile_s.jpg', quality=88)


if __name__ == '__main__':
    for p in PROFILES: profile(*p)
    for name, scene, tag in BANNERS:
        if name in CENTRE: T.banner_centre(name, scene, tag.split('\n'), shift=CENTRE[name])
        else: T.banner(name, scene, tag)
    sh = Image.new('RGB', (5 * 244, 2 * 244), (0, 0, 0))
    for i, p in enumerate(PROFILES):
        im = Image.open(f'{OUT}/profile_s_{p[0]}.jpg'); m = Image.new('L', (240, 240), 0); ImageDraw.Draw(m).ellipse([0, 0, 239, 239], fill=255); sh.paste(im, ((i % 5) * 244, (i // 5) * 244), m)
    sh.save('kitwork/profiles.jpg', quality=88)
    sh = Image.new('RGB', (2 * 644, 5 * 364), (0, 0, 0))
    for i, b in enumerate(BANNERS): sh.paste(Image.open(f'{OUT}/banner_s_{b[0]}.jpg').resize((640, 360)), ((i % 2) * 644, (i // 2) * 364))
    sh.save('kitwork/banners.jpg', quality=85)
