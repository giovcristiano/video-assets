"""OpenAI film thumbnails, in the bright second-set manner (make2.py / make_rs.py / make_pl.py): one big subject, two or three huge words, a tilted label.
  python3 make_oa.py           -> out_oa/O01.jpg ... and out_oa/sheet_openai.jpg
Rules kept: no faces (none supplied for this film, so none are used); the OpenAI mark is the official vector (Simple Icons, CC0); photos are
the film's place photos (credited in the description); every word and number is in openai/script/facts.md:
fired 17 Nov 2023, back within five days (S11, S14) · nearly all of its 770 employees signed (S14) · 100 million users in two months (UBS estimate, S9)
· Stargate, $500 billion over four years (S20) · Musk's case dismissed as filed too late (S26, S27; no courthouse photo, the trial was not at any building we have) · $1.25 trillion valuation as reported by Bloomberg (S34)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
GR, NV = '#10a37f', '#06110d'
R = {}
R['O01'] = sky('#0d1f19', '#000') + burst(1010, 330, 470, 'rgba(16,163,127,.35)') + L('si-openai', 1010, 330, 330, c='#fff', ow=8, w=520) \
    + W('fired.', x=50, y=60, size=230, c='#fff', sw=12) + W('back in\n5 days', x=50, y=330, size=150, c=GR, sw=11) + lab('nov 2023', x=70, y=640, size=58, bgc='#e3120b', rot=-3)
R['O02'] = bg('oa_sf.jpg', pos='50% 50%', b=.6, sat=1.2, zoom=1.08) + grad('linear-gradient(180deg, rgba(4,12,9,.65) 0%, rgba(4,12,9,.15) 50%, rgba(4,12,9,.85) 100%)') \
    + W('$1.25T', x=0, y=70, size=320, w=1280, align='center', c='#fff', sw=13) + lab('a non-profit?', x=420, y=430, size=86, bgc=GR, rot=-4) + lab('reported valuation', right=70, y=40, size=46, bgc='#000', rot=3) \
    + L('si-openai', 120, 600, 110, c='#fff', ow=5, w=200)
R['O03'] = sky('#0b1a15', NV) + rays(cx=640, cy=330, c='rgba(16,163,127,.10)') + burst(640, 320, 520, 'rgba(16,163,127,.35)') \
    + W('770', x=0, y=40, size=380, w=1280, align='center', c='#fff', sw=14) + lab('staff vs. the board', x=300, y=470, size=82, bgc=GR, rot=-3) + L('si-openai', 1150, 620, 90, c='#fff', ow=5, w=200)
R['O04'] = sky('#081410', '#000') + burst(330, 360, 420, 'rgba(16,163,127,.4)') + L('si-openai', 330, 360, 300, c='#fff', ow=8, w=440) \
    + W('100M', right=40, y=70, size=250, w=760, align='right', c='#fff', sw=12) + W('users', right=40, y=320, size=150, w=760, align='right', c=GR, sw=11) + lab('in 2 months', right=90, y=560, size=72, bgc='#000', rot=-4)
R['O05'] = bg('oa_wh.jpg', pos='50% 45%', b=.65, sat=1.15, zoom=1.08) + grad('linear-gradient(90deg, rgba(4,12,9,.88) 0%, rgba(4,12,9,.3) 70%)') \
    + W('$500B', x=40, y=80, size=250, c='#fff', sw=12) + W('stargate', x=40, y=340, size=150, c=GR, sw=11) + lab('jan 2025', right=60, y=60, size=66, bgc='#000', rot=4)
R['O06'] = half(0, 640, 'background:linear-gradient(180deg,#1a1a1a,#050505)') + half(640, 640, 'background:linear-gradient(180deg,#0f2a22,#040807)') + jag(c=GR) \
    + W('musk', x=20, y=70, size=230, w=600, align='center', c='#fff', sw=12) + W('openai', right=10, y=70, size=170, w=620, align='center', c=GR, sw=11) + L('si-openai', 640, 420, 190, c='#fff', ow=8, w=380) \
    + lab('too late', x=150, y=420, size=74, bgc='#e3120b', rot=-4) + lab('case dismissed', right=90, y=560, size=58, bgc='#000', rot=3)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_oa', exist_ok=True); os.makedirs(f'{ROOT}/out_oa', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_oa/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_oa/{i}.png')
            Image.open(f'{ROOT}/out_oa/{i}.png').convert('RGB').save(f'{ROOT}/out_oa/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_oa/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_oa/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_oa/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_oa/sheet_openai.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
