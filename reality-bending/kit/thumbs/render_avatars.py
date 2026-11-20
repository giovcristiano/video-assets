# render_avatars.py [names...] : renders the channel profile pictures (specs av_01..av_15 in build/mw/avatar.js)
#   avatars/<name>.png        2160x2160 master (the centre square of the 3840x2160 render)
#   avatars/check_dark.jpg    every picture cropped to a circle at 300, 98, 48 and 24 px on YouTube's dark page colour
#   avatars/check_light.jpg   the same on white
# YouTube shows the picture as a circle, mostly at 24-98 px. Judge the designs on the check sheets, not on the big file.
import sys, os, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
OUT = '/home/claude/thumbs/avatars'; os.makedirs(OUT, exist_ok=True)
def circle(im, d):
    S = 4; big = im.resize((d * S, d * S), Image.LANCZOS); m = Image.new('L', (d * S, d * S), 0); ImageDraw.Draw(m).ellipse((0, 0, d * S - 1, d * S - 1), fill=255)
    big.putalpha(m); return big.resize((d, d), Image.LANCZOS)
def sheet(ims, bg, fg, path):
    cols = 5; rows = (len(ims) + cols - 1) // cols; cw, ch = 400, 470; sh = Image.new('RGB', (cols * cw, rows * ch), bg); dr = ImageDraw.Draw(sh)
    for k, (n, im) in enumerate(ims.items()):
        x, y = (k % cols) * cw, (k // cols) * ch; c = circle(im, 300); sh.paste(c, (x + 50, y + 20), c)
        xx = x + 60
        for d in (98, 48, 24): c = circle(im, d); sh.paste(c, (xx, y + 340 + (98 - d) // 2), c); xx += d + 30
        dr.text((x + 300, y + 380), n.replace('av_', '#'), fill=fg)
    sh.save(path, quality=92)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/mw/thumb.html'); names = await pg.evaluate('initThumb()')
        names = [n for n in names if n.startswith('av_') and (not sys.argv[1:] or n in sys.argv[1:])]
        for n in names:
            d = await pg.evaluate(f'thumb("{n}", false)'); im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')
            assert im.size == (3840, 2160); im.crop((840, 0, 3000, 2160)).save(f'{OUT}/{n}.png')
        await b.close()
    if errs: print('PAGE ERRORS', errs[:3])
    allp = sorted(f[:-4] for f in os.listdir(OUT) if f.startswith('av_') and f.endswith('.png')); ims = {n: Image.open(f'{OUT}/{n}.png').convert('RGB') for n in allp}
    sheet(ims, (15, 15, 15), (255, 220, 120), f'{OUT}/check_dark.jpg'); sheet(ims, (255, 255, 255), (60, 60, 60), f'{OUT}/check_light.jpg'); print('rendered', names)
asyncio.run(main())
