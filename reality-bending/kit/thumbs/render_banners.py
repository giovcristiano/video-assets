# render_banners.py [names...] : renders the channel banners (specs bn_01..bn_10 in build/mw/banner.js) at YouTube's 2560x1440
#   banners/<name>.png and <name>_art.png   with and without the words
#   banners/check_crops.jpg                 every banner as desktop shows it (2560x423) and as a phone shows it (1546x423)
#   banners/check_tv.jpg                    every banner whole, with the desktop strip and the safe area outlined
# It also measures where the words landed and prints FAIL if any of them leave the safe area (the centre 1546x423).
import sys, os, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageChops
OUT = '/home/claude/thumbs/banners'; os.makedirs(OUT, exist_ok=True)
SAFE = (507, 508, 2053, 932); STRIP = (0, 508, 2560, 932)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/mw/thumb.html'); names = await pg.evaluate('initThumb()')
        names = [n for n in names if n.startswith('bn_') and (not sys.argv[1:] or n in sys.argv[1:])]
        for n in names:
            pair = []
            for txt in (True, False):
                d = await pg.evaluate(f'thumb("{n}", {"true" if txt else "false"})'); im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')
                im = im.resize((2560, 1440), Image.LANCZOS); im.save(f'{OUT}/{n}{"" if txt else "_art"}.png'); pair.append(im)
            bb = ImageChops.difference(pair[0], pair[1]).convert('L').point(lambda v: 255 if v > 70 else 0).getbbox()
            ok = bb and bb[0] >= SAFE[0] and bb[1] >= SAFE[1] and bb[2] <= SAFE[2] and bb[3] <= SAFE[3]
            print(n, 'words at', bb, 'OK' if ok else 'FAIL: outside the safe area', '| margins L/T/R/B', (bb[0] - SAFE[0], bb[1] - SAFE[1], SAFE[2] - bb[2], SAFE[3] - bb[3]) if bb else '')
        await b.close()
    if errs: print('PAGE ERRORS', errs[:3])
    allp = sorted(f[:-4] for f in os.listdir(OUT) if f.startswith('bn_') and f.endswith('.png') and not f.endswith('_art.png')); ims = {n: Image.open(f'{OUT}/{n}.png').convert('RGB') for n in allp}
    rh = 236; sh = Image.new('RGB', (1280 + 20 + 774 + 20, len(ims) * rh + 10), (15, 15, 15)); dr = ImageDraw.Draw(sh)
    for k, (n, im) in enumerate(ims.items()):
        y = 10 + k * rh; sh.paste(im.crop(STRIP).resize((1280, 212), Image.LANCZOS), (10, y)); sh.paste(im.crop(SAFE).resize((774, 212), Image.LANCZOS), (1300, y)); dr.text((14, y + 214), n.replace('bn_', '#') + '   left: desktop   right: phone', fill=(255, 220, 120))
    sh.save(f'{OUT}/check_crops.jpg', quality=92)
    tv = Image.new('RGB', (2 * 960 + 30, ((len(ims) + 1) // 2) * 560 + 10), (15, 15, 15)); dr = ImageDraw.Draw(tv)
    for k, (n, im) in enumerate(ims.items()):
        x, y = 10 + (k % 2) * 970, 10 + (k // 2) * 560; t = im.resize((960, 540), Image.LANCZOS); d2 = ImageDraw.Draw(t); s = 960 / 2560
        d2.rectangle([c * s for c in STRIP], outline=(90, 90, 90)); d2.rectangle([c * s for c in SAFE], outline=(255, 80, 80)); tv.paste(t, (x, y)); dr.text((x + 4, y + 542), n.replace('bn_', '#') + '   whole image (TV); grey = desktop strip, red = safe area', fill=(255, 220, 120))
    tv.save(f'{OUT}/check_tv.jpg', quality=90); print('rendered', names)
asyncio.run(main())
