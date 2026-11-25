"""Palantir film thumbnails, in the bright second-set manner (make2.py / make_rs.py): one big subject, two or three huge words, a tilted label.
  python3 make_pl.py           -> out_pl/P01.jpg ... and out_pl/sheet_palantir.jpg
Rules kept: no faces (the channel supplies portraits; none yet for this film, so none are used); the Palantir mark is the official vector
(Simple Icons); photos are the film's Commons photos (credited in the description); every word and number is in palantir/script/facts.md:
sued the Army in 2016 and won (Court of Federal Claims) · the Army's agreement worth up to $10 billion (31 Jul 2025; a ceiling, so the thumbnails say 'up to') · $2 million from In-Q-Tel,
the CIA's venture arm · "We have chosen sides" (S-1, 2020) · +340% in 2024 (Axios) · ICE, ImmigrationOS, $29.9 million (Apr 2025)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
BL, NV = '#4c90f0', '#0a1020'
R = {}
R['P01'] = bg('pl_court.jpg', pos='50% 40%', b=.75, sat=1.2, zoom=1.06) + grad('linear-gradient(90deg, rgba(5,10,25,.88) 0%, rgba(5,10,25,.35) 70%)') \
    + W('sued\nthe army', x=40, y=70, size=165, c='#fff', sw=11) + W('won.', x=40, y=420, size=190, c=BL, sw=11) + lab('2016', right=60, y=60, size=72, bgc=BL, rot=4) + L('si-palantir', 1080, 470, 190, c='#fff', ow=6, w=300)
R['P02'] = sky('#0d1b3a', NV) + rays(cx=640, cy=330, c='rgba(76,144,240,.10)') + burst(640, 320, 520, 'rgba(76,144,240,.35)') \
    + W('$10B', x=110, y=60, size=340, w=1280, align='center', c='#fff', sw=13) + lab('up to', x=110, y=150, size=72, bgc='#000', rot=-6) + lab('from the army it sued', x=300, y=420, size=78, bgc=BL, rot=-3) + L('si-palantir', 640, 560, 120, c='#fff', ow=5, w=300)
R['P03'] = sky('#081226', '#000') + burst(980, 360, 470, 'rgba(76,144,240,.4)') + L('si-palantir', 980, 150, 430, c='#fff', ow=8, w=600) \
    + W('built\nfor\nspies', x=50, y=70, size=160, c='#fff', sw=11) + lab('cia-backed', x=60, y=560, size=70, bgc='#e3120b', rot=-4)
R['P04'] = bg('pl_denver.jpg', pos='50% 50%', b=.6, sat=1.1, zoom=1.08) + grad('linear-gradient(180deg, rgba(5,10,25,.75) 0%, rgba(5,10,25,.2) 50%, rgba(5,10,25,.8) 100%)') \
    + W('"we have\nchosen sides"', x=0, y=60, size=150, w=1280, align='center', c='#fff', sw=10) + lab('alex karp, 2020', x=450, y=470, size=64, bgc=BL, rot=-3)
R['P05'] = bg('pl_nyse.jpg', pos='50% 40%', b=.75, sat=1.3, zoom=1.1) + grad('linear-gradient(180deg, rgba(5,10,25,.5) 0%, rgba(5,10,25,0) 45%, rgba(5,10,25,.75) 100%)') \
    + W('+340%', x=0, y=40, size=330, w=1280, align='center', c='#3fd26b', sw=13) + lab('in one year', x=470, y=460, size=84, bgc='#000', rot=-4) + L('si-palantir', 1140, 590, 90, c='#fff', ow=5, w=200)
R['P06'] = half(0, 640, 'background:linear-gradient(180deg,#14213d,#05070d)') + half(640, 640, f'background:url({A}/pl_court.jpg) 50% 45%/cover;filter:saturate(1.2) brightness(.8)') + jag(c=BL) \
    + W('cia', x=20, y=60, size=260, w=600, align='center', c='#fff', sw=12) + W('army', right=10, y=60, size=220, w=620, align='center', c=BL, sw=11) + L('si-palantir', 640, 430, 200, c='#fff', ow=8, w=400) \
    + lab('$2M', x=170, y=380, size=70, bgc='#e3120b', rot=-4) + lab('up to $10B', right=110, y=330, size=64, bgc=BL, rot=4)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_pl', exist_ok=True); os.makedirs(f'{ROOT}/out_pl', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_pl/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}<script>document.querySelectorAll("svg.lg").forEach(s => {{ const b = s.getBBox(); s.setAttribute("viewBox", b.x + " " + b.y + " " + b.width + " " + b.height); }});</script></body>')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_pl/{i}.png')
            Image.open(f'{ROOT}/out_pl/{i}.png').convert('RGB').save(f'{ROOT}/out_pl/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_pl/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_pl/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_pl/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_pl/sheet_palantir.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
