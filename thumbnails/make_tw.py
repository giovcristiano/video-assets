"""Twitter to X film thumbnails, in the bright second-set manner: two or three huge words, a tilted label.
  python3 make_tw.py           -> out_tw/T01.jpg ... and out_tw/sheet_twitter.jpg
Rules kept: no faces; no Twitter bird and no X logo (names set in type); photos are the film's own (credited in the description); every word and number is in
twitter/script/facts.md: $44 billion paid, valued at $33 billion in the xAI deal by Musk's own figures (T1, T12) · $54.20 a share, "my best and final offer" (T1, T2) ·
about 3,700 of roughly 7,500 employees cut a week after closing (T8) · the check mark for $8 a month (T7) · "Go f*** yourself" at DealBook, said to advertisers (T11) ·
the SEC said the delay saved him about $150 million; the penalty was $1.5 million (T15)."""
import sys, os
from PIL import Image
from make import bg, grad, box, svg, A, ROOT, CSS
from make_rs import W, lab, L, sky, rays, burst, half, jag, VIG
BL, YL, RD = '#1d9bf0', '#ffd400', '#e3120b'
R = {}
R['T01'] = sky('#06131f', '#000') + rays(cx=640, cy=320, c='rgba(29,155,240,.10)') + burst(640, 290, 520, 'rgba(29,155,240,.30)') \
    + W('$44B', x=0, y=20, size=330, w=1280, align='center', c='#fff', sw=14) + W('sold on at $33B', x=0, y=390, size=140, w=1280, align='center', c=YL, sw=11) + lab('Twitter', x=70, y=600, size=70, bgc=BL, rot=-3) + lab('to his own AI company, 2025', right=70, y=612, size=50, bgc='#000', rot=2)
R['T02'] = bg('tw_hq_bare.jpg', pos='50% 40%', b=.5, sat=1.05, zoom=1.06) + grad('linear-gradient(90deg, rgba(7,9,12,.93) 0%, rgba(7,9,12,.4) 90%)') \
    + W('Twitter', x=50, y=60, size=210, c='#8b98a5', sw=11) + W('is gone', x=50, y=270, size=250, c='#fff', sw=13) + lab('the $44 billion deletion', x=60, y=590, size=60, bgc=RD, rot=-3) \
    + svg('<line x1="50" y1="178" x2="640" y2="163" stroke="#e3120b" stroke-width="22" stroke-linecap="round"/>')
R['T03'] = sky('#1a0b0c', '#000') + burst(640, 300, 540, 'rgba(227,18,11,.30)') \
    + W('3,700', x=0, y=30, size=330, w=1280, align='center', c='#fff', sw=14) + W('cut in one week', x=0, y=400, size=140, w=1280, align='center', c=YL, sw=11) + lab('Twitter', x=80, y=605, size=66, bgc=BL, rot=-3) + lab('about half the staff', right=80, y=610, size=54, bgc='#000', rot=2)
R['T04'] = sky('#06131f', '#000') + rays(cx=900, cy=300, c='rgba(29,155,240,.10)') + burst(900, 320, 460, 'rgba(29,155,240,.32)') \
    + W('"Best\nand final"', x=50, y=50, size=170, c='#fff', sw=12) + W('$54.20', x=50, y=390, size=200, c=YL, sw=13) + lab('then he tried to leave', right=60, y=610, size=56, bgc=RD, rot=-3) + lab('Twitter', right=80, y=70, size=66, bgc=BL, rot=4)
R['T05'] = sky('#07160f', '#000') + burst(640, 320, 540, 'rgba(33,197,139,.24)') \
    + W('$150M', x=0, y=30, size=290, w=1280, align='center', c='#fff', sw=14) + W('fine: $1.5M', x=0, y=360, size=170, w=1280, align='center', c='#22c58b', sw=12) + lab('what the SEC said he saved', x=70, y=610, size=50, bgc='#000', rot=-2) + lab('Twitter', right=80, y=605, size=66, bgc=BL, rot=3)
R['T06'] = bg('tw_sign.jpg', pos='50% 45%', b=.5, sat=1.1, zoom=1.06) + grad('linear-gradient(180deg, rgba(7,9,12,.3) 0%, rgba(7,9,12,.9) 100%)') \
    + W('"Don\'t\nadvertise"', x=50, y=60, size=190, c='#fff', sw=12) + lab('he told his own advertisers', x=60, y=590, size=58, bgc=RD, rot=-3) + lab('Twitter / X', right=70, y=80, size=62, bgc='#000', c=BL, rot=4)
ALL = R
def render(ids):
    from playwright.sync_api import sync_playwright
    os.makedirs(f'{ROOT}/html_tw', exist_ok=True); os.makedirs(f'{ROOT}/out_tw', exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720}, device_scale_factor=1)
        for i in ids:
            f = f'{ROOT}/html_tw/{i}.html'; open(f, 'w').write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{ALL[i]}')
            pg.goto('file://' + f); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=f'{ROOT}/out_tw/{i}.png')
            Image.open(f'{ROOT}/out_tw/{i}.png').convert('RGB').save(f'{ROOT}/out_tw/{i}.jpg', quality=92); os.remove(f'{ROOT}/out_tw/{i}.png'); print('thumb', i)
        b.close()
def sheet():
    from PIL import ImageDraw
    ids = sorted(k for k in ALL if os.path.exists(f'{ROOT}/out_tw/{k}.jpg'))
    Wd, H, P = 640, 360, 14; sh = Image.new('RGB', (2 * Wd + 3 * P, 3 * (H + P) + P), (24, 24, 24)); d = ImageDraw.Draw(sh)
    for n, i in enumerate(ids):
        im = Image.open(f'{ROOT}/out_tw/{i}.jpg').resize((Wd, H), Image.LANCZOS); x, y = P + (n % 2) * (Wd + P), P + (n // 2) * (H + P); sh.paste(im, (x, y)); d.rectangle([x, y, x + 74, y + 38], fill=(0, 0, 0)); d.text((x + 10, y + 10), i, fill=(255, 255, 255))
    sh.save(f'{ROOT}/out_tw/sheet_twitter.jpg', quality=90); print('sheet', len(ids))
if __name__ == '__main__':
    ids = sys.argv[1:] or sorted(ALL); render(ids); sheet()
