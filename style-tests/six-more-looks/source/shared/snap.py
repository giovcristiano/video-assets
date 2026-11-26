#!/usr/bin/env python3
"""Quick visual QA for a style page (runs locally with system Chrome).

  python3 snap.py STYLE_DIR sheet [step=2.0]        -> STYLE_DIR/qa/sheet.jpg  (a frame every `step` s, labelled)
  python3 snap.py STYLE_DIR at 3.2 10 27.5          -> STYLE_DIR/qa/t_3.20.jpg ... (full 1920x1080)
  python3 snap.py STYLE_DIR strip T0 T1 [n=8]       -> STYLE_DIR/qa/strip_T0_T1.jpg  (n frames across [T0,T1] to judge motion)
  python3 snap.py STYLE_DIR thumb                   -> STYLE_DIR/qa/thumb.jpg (1280x720) and thumb_small.jpg (as seen on a phone feed)
Also prints any page errors and the slowest frame time.
"""
import sys, os, io, time, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw

RES = int(os.environ.get('RES', '1440')); RW = RES * 16 // 9
d = pathlib.Path(sys.argv[1]).resolve(); mode = sys.argv[2]; args = sys.argv[3:]
qa = d / 'qa'; qa.mkdir(exist_ok=True)
DUR = 65.4

def grab(page, t):
    page.evaluate(f'window.__draw({t})')
    return Image.open(io.BytesIO(page.screenshot(type='png', clip=dict(x=0, y=0, width=RW, height=RES)))).convert('RGB')

with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport=dict(width=RW, height=RES))
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append('console.' + m.type + ': ' + m.text) if m.type in ('error', 'warning') else None)
    pg.goto((d / 'index.html').as_uri() + ('?thumb=1' if mode == 'thumb' else '?render=1') + ('&res=720' if RES == 720 else ''))
    pg.wait_for_function('!!window.__draw', polling=200, timeout=60000)
    if mode != 'thumb':
        pg.evaluate('window.__ready')
    slow = 0
    def timed(t):
        global slow
        s = time.time(); im = grab(pg, t); slow = max(slow, time.time() - s); return im
    if mode == 'sheet':
        step = float(args[0]) if args else 2.0
        ts = [round(i * step, 2) for i in range(int(DUR / step) + 1)]
        cols = 6; w, h = 480, 270
        rows = (len(ts) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * w, rows * (h + 22)), 'black')
        dr = ImageDraw.Draw(sheet)
        for k, t in enumerate(ts):
            im = timed(t).resize((w, h), Image.LANCZOS)
            x, y = (k % cols) * w, (k // cols) * (h + 22)
            sheet.paste(im, (x, y)); dr.text((x + 6, y + h + 4), f'{t:.1f}s', fill='white')
        sheet.save(qa / 'sheet.jpg', quality=88); print('wrote', qa / 'sheet.jpg')
    elif mode == 'at':
        for a in args:
            t = float(a); timed(t).resize((1920, 1080), Image.LANCZOS).save(qa / f't_{t:.2f}.jpg', quality=90); print('wrote', qa / f't_{t:.2f}.jpg')
    elif mode == 'strip':
        t0, t1 = float(args[0]), float(args[1]); n = int(args[2]) if len(args) > 2 else 8
        w, h = 640, 360; cols = 4; rows = (n + cols - 1) // cols
        sheet = Image.new('RGB', (cols * w, rows * (h + 22)), 'black'); dr = ImageDraw.Draw(sheet)
        for k in range(n):
            t = t0 + (t1 - t0) * k / max(1, n - 1)
            im = timed(t).resize((w, h), Image.LANCZOS); x, y = (k % cols) * w, (k // cols) * (h + 22)
            sheet.paste(im, (x, y)); dr.text((x + 6, y + h + 4), f'{t:.2f}s', fill='white')
        out = qa / f'strip_{t0:g}_{t1:g}.jpg'; sheet.save(out, quality=88); print('wrote', out)
    elif mode == 'thumb':
        pg.evaluate('window.__thumb()')
        im = Image.open(io.BytesIO(pg.screenshot(type='png', clip=dict(x=0, y=0, width=RW, height=RES)))).convert('RGB')
        im.resize((1280, 720), Image.LANCZOS).save(qa / 'thumb.jpg', quality=92)
        im.resize((320, 180), Image.LANCZOS).save(qa / 'thumb_small.jpg', quality=92)
        print('wrote', qa / 'thumb.jpg', qa / 'thumb_small.jpg')
    print(f'slowest frame {slow*1000:.0f} ms')
    for e in errs[:20]: print('PAGE:', e)
    b.close()
