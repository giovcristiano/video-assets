"""Red Bull film thumbnails, in the bright second-set manner (make_rs.py / make_ww.py): two or three huge words, a tilted label.
  python3 make_rb.py           -> out_rb/B01.jpg ... and out_rb/sheet_redbull.jpg
Rules kept: no faces; no Red Bull logo (the name is set in type); photos are the film's own (credited in the description); every word and number is in
redbull/script/facts.md: about $2 a can at launch, "Taste is of no importance whatsoever" (R2) · 128,100 feet, more than 8 million concurrent streams (R5, R6) ·
the Jaguar team, reported as a nominal $1 (R9) · nearly 14 billion cans in 2025 (R1) · $13 million settlement, 2014 (R7) · $500,000 each, 49% each, 1984 (R2)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
YL, BL, RD = '#ffc906', '#0b1a4a', '#db0a40'
R = {}
R['B01'] = bg('rb_cans.jpg', pos='50% 50%', b=.5, sat=1.15, zoom=1.06) + grad('linear-gradient(90deg, rgba(6,10,23,.94) 0%, rgba(6,10,23,.45) 85%)') \
    + W('"Taste is\nof no\nimportance"', x=50, y=70, size=128, c='#fff', sw=10) + lab("said Red Bull's founder", x=60, y=580, size=60, bgc=RD, rot=-3) + lab('$2 a can', right=70, y=80, size=76, bgc='#000', c=YL, rot=4)
R['B02'] = sky('#0a1c5a', '#02040c') + rays(cx=640, cy=300, c='rgba(255,201,6,.09)') + burst(640, 280, 520, 'rgba(255,201,6,.26)') \
    + W('128,100 ft', x=0, y=40, size=250, w=1280, align='center', c='#fff', sw=14) + W('paid for by a soft drink', x=0, y=350, size=104, w=1280, align='center', c=YL, sw=10) + lab('Red Bull', x=80, y=590, size=74, bgc=RD, rot=-3) + lab('8 million live streams', right=70, y=600, size=56, bgc='#000', rot=2)
R['B03'] = bg('rb_rb19.jpg', pos='50% 60%', b=.55, sat=1.15, zoom=1.05) + grad('linear-gradient(180deg, rgba(6,10,23,.25) 0%, rgba(6,10,23,.88) 100%)') \
    + W('$1', x=60, y=40, size=380, c=YL, sw=15) + W('for an F1 team', x=60, y=450, size=140, c='#fff', sw=11) + lab('reported price', right=70, y=80, size=58, bgc='#000', rot=4) + lab('Red Bull', right=80, y=600, size=70, bgc=RD, rot=-3)
R['B04'] = sky('#0a1c5a', '#02040c') + burst(640, 320, 560, 'rgba(219,10,64,.28)') \
    + W('14 billion', x=0, y=50, size=250, w=1280, align='center', c='#fff', sw=14) + W('cans a year', x=0, y=350, size=170, w=1280, align='center', c=YL, sw=12) + lab('Red Bull', x=80, y=600, size=74, bgc=RD, rot=-3) + lab('nearly. in 2025', right=80, y=610, size=54, bgc='#000', rot=2)
R['B05'] = sky('#1a0710', '#02040c') + rays(cx=640, cy=320, c='rgba(255,255,255,.05)') + burst(640, 300, 520, 'rgba(219,10,64,.3)') \
    + W('$13M', x=0, y=30, size=330, w=1280, align='center', c='#fff', sw=14) + W('"gives you wings"', x=0, y=400, size=130, w=1280, align='center', c=YL, sw=11) + lab('the lawsuit', x=80, y=605, size=66, bgc=RD, rot=-3) + lab('Red Bull', right=80, y=605, size=66, bgc='#000', rot=3)
R['B06'] = bg('rb_stratos1.jpg', pos='50% 40%', b=.5, sat=1.1, zoom=1.06) + grad('linear-gradient(90deg, rgba(6,10,23,.92) 0%, rgba(6,10,23,.35) 90%)') \
    + W('A drink\npaid for\nthis', x=50, y=60, size=170, c='#fff', sw=12) + lab('Red Bull', x=60, y=600, size=74, bgc=RD, rot=-3) + lab('the capsule, 2012', right=60, y=610, size=54, bgc='#000', c=YL, rot=2)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_rb', exist_ok=True); os.makedirs(f'{ROOT}/out_rb', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_rb/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_rb/{i}.png')
            Image.open(f'{ROOT}/out_rb/{i}.png').convert('RGB').save(f'{ROOT}/out_rb/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_rb/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_rb/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_rb/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_rb/sheet_redbull.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
