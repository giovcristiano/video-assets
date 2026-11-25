"""WeWork film thumbnails, in the bright second-set manner (make2.py / make_rs.py / make_fx.py): two or three huge words, a tilted label.
  python3 make_ww.py           -> out_ww/W01.jpg ... and out_ww/sheet_wework.jpg
Rules kept: no faces (none supplied for this film); no WeWork logo (no official open file, so the name is set in type); the photo is one of the film's
place photos (credited in the description); every word and number is in wework/script/facts.md:
valued at $47 billion in January 2019, less than $8 billion in the October rescue (W2, W7) · filed 14 August, offering postponed 30 September: 47 days (W1, W6) ·
$47.2 billion of future lease payments (W1) · "elevate the world's consciousness", net loss $1.9 billion in 2018 (W1) · twenty votes per share (W1) ·
exit package reported to be worth up to $1.7 billion (W11)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
MU, DK, RD = '#f2b632', '#0e0d0b', '#e3120b'
R = {}
R['W01'] = sky('#1c1608', '#000') + rays(cx=640, cy=330, c='rgba(242,182,50,.10)') + burst(640, 290, 520, 'rgba(242,182,50,.30)') \
    + W('$47B', x=0, y=20, size=330, w=1280, align='center', c='#fff', sw=14) + W('to under $8B', x=0, y=390, size=140, w=1280, align='center', c=MU, sw=11) + lab('WeWork', x=70, y=600, size=70, bgc=RD, rot=-3) + lab('in 9 months', right=70, y=610, size=58, bgc='#000', rot=2)
R['W02'] = sky('#14110a', '#000') + burst(400, 330, 500, 'rgba(227,18,11,.26)') \
    + W('47', x=50, y=70, size=360, c='#fff', sw=14) + W('days', x=60, y=450, size=190, c=MU, sw=11) + lab("WeWork's IPO", right=70, y=90, size=70, bgc=RD, rot=4) + lab('filed. then called off', right=60, y=560, size=58, bgc='#000', rot=-2)
R['W03'] = sky('#1a0b0c', '#000') + burst(640, 300, 540, 'rgba(227,18,11,.30)') \
    + W('$47.2B', x=0, y=40, size=290, w=1280, align='center', c='#fff', sw=14) + W('owed to landlords', x=0, y=390, size=120, w=1280, align='center', c=MU, sw=11) + lab('WeWork', x=80, y=600, size=70, bgc=RD, rot=-3)
R['W04'] = bg('ww_ny.jpg', pos='50% 40%', b=.6, sat=1.1, zoom=1.08) + grad('linear-gradient(90deg, rgba(10,9,6,.92) 0%, rgba(10,9,6,.5) 80%)') \
    + W('"elevate the\nworld\'s\nconsciousness"', x=50, y=80, size=112, c='#fff', sw=10) + lab('lost $1.9B that year', x=60, y=570, size=66, bgc=RD, rot=-3) + lab('WeWork', right=70, y=70, size=66, bgc='#000', rot=4)
R['W05'] = sky('#1c1608', '#000') + rays(cx=900, cy=300, c='rgba(242,182,50,.10)') + burst(900, 320, 460, 'rgba(242,182,50,.3)') \
    + W('1 share', x=50, y=70, size=150, c='#fff', sw=11) + W('20 votes', x=50, y=270, size=230, c=MU, sw=13) + lab("the founder's", x=60, y=570, size=70, bgc=RD, rot=-3) + lab('WeWork', right=80, y=80, size=66, bgc='#000', rot=4)
R['W06'] = sky('#07160f', '#000') + burst(640, 320, 540, 'rgba(33,197,139,.26)') \
    + W('$1.7B', x=0, y=50, size=310, w=1280, align='center', c='#fff', sw=14) + W('to walk away', x=0, y=400, size=140, w=1280, align='center', c='#22c58b', sw=11) + lab('reported: up to', x=70, y=610, size=54, bgc='#000', rot=-3) + lab("WeWork's founder", right=70, y=610, size=60, bgc=RD, rot=2)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_ww', exist_ok=True); os.makedirs(f'{ROOT}/out_ww', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_ww/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_ww/{i}.png')
            Image.open(f'{ROOT}/out_ww/{i}.png').convert('RGB').save(f'{ROOT}/out_ww/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_ww/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_ww/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_ww/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_ww/sheet_wework.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
