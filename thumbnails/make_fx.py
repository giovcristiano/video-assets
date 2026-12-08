"""FTX film thumbnails, in the bright second-set manner (make2.py / make_rs.py / make_oa.py): two or three huge words, a tilted label.
  python3 make_fx.py           -> out_fx/X01.jpg ... and out_fx/sheet_ftx.jpg
Rules kept: no faces (none supplied for this film); no FTX logo (no official open file, so the name is set in type); photos are the film's
place photos (credited in the description); every word and number is in ftx/script/facts.md:
valued at $32 billion (F6, F8), bankrupt nine days after the first report (F3, F6) · "FTX is fine. Assets are fine.", later deleted (F4) · over $8 billion of
customers' money (F1) · 25 years (F1) · roughly $6 billion withdrawn in 72 hours, withdrawals paused (F4) · an estimated 118% back, in dollars at November 2022 values (F17)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
CY, NV, RD = '#19b8d1', '#060b12', '#e3120b'
R = {}
R['X01'] = sky('#0b1622', '#000') + rays(cx=640, cy=330, c='rgba(25,184,209,.10)') + burst(640, 300, 520, 'rgba(25,184,209,.32)') \
    + W('$32B', x=0, y=30, size=330, w=1280, align='center', c='#fff', sw=14) + W('gone in 9 days', x=0, y=400, size=130, w=1280, align='center', c=CY, sw=11) + lab('FTX', x=70, y=600, size=70, bgc=RD, rot=-3)
R['X02'] = sky('#0a1420', NV) + burst(640, 330, 560, 'rgba(227,18,11,.22)') \
    + W('"FTX is fine."', x=0, y=110, size=170, w=1280, align='center', c='#fff', sw=12) + lab('deleted', x=470, y=330, size=110, bgc=RD, rot=-5) + lab('4 days later: bankrupt', x=330, y=540, size=62, bgc='#000', rot=2)
R['X03'] = sky('#12090c', '#000') + burst(380, 340, 480, 'rgba(227,18,11,.35)') \
    + W('$8B', x=40, y=50, size=380, c='#fff', sw=14) + W('missing', x=50, y=440, size=170, c=CY, sw=11) + lab("customers' money", right=70, y=90, size=60, bgc=RD, rot=4) + lab('FTX', right=120, y=560, size=80, bgc='#000', rot=-3)
R['X04'] = bg('fx_ny.jpg', pos='50% 40%', b=.7, sat=1.15, zoom=1.08) + grad('linear-gradient(90deg, rgba(4,8,14,.9) 0%, rgba(4,8,14,.35) 75%)') \
    + W('25', x=50, y=60, size=360, c='#fff', sw=14) + W('years', x=60, y=430, size=190, c=CY, sw=11) + lab("FTX's founder", right=70, y=70, size=64, bgc=RD, rot=4)
R['X05'] = sky('#0b1622', '#000') + rays(cx=900, cy=300, c='rgba(25,184,209,.10)') + burst(900, 300, 460, 'rgba(25,184,209,.3)') \
    + W('$6B', right=50, y=40, size=340, w=800, align='right', c='#fff', sw=14) + W('out in\n72 hours', x=50, y=120, size=120, c=CY, sw=11) + lab('withdrawals paused', x=330, y=560, size=72, bgc=RD, rot=-3)
R['X06'] = sky('#07160f', '#000') + burst(640, 320, 540, 'rgba(33,197,139,.28)') \
    + W('paid back?', x=0, y=50, size=190, w=1280, align='center', c='#fff', sw=12) + W('118%', x=0, y=270, size=260, w=1280, align='center', c='#22c58b', sw=13) + lab('in dollars. not in bitcoin', x=290, y=590, size=58, bgc='#000', rot=-2)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_fx', exist_ok=True); os.makedirs(f'{ROOT}/out_fx', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_fx/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_fx/{i}.png')
            Image.open(f'{ROOT}/out_fx/{i}.png').convert('RGB').save(f'{ROOT}/out_fx/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_fx/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_fx/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_fx/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_fx/sheet_ftx.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
