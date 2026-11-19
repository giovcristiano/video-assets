# render_thumbs.py [names...] : renders each thumbnail at 3840x2160 with and without text, plus a phone-size check sheet
import sys, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
OUT = '/home/claude/thumbs'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/mw/thumb.html'); names = await pg.evaluate('initThumb()')
        names = [n for n in names if not sys.argv[1:] or n in sys.argv[1:]]; ims = {}
        for n in names:
            for txt in (True, False):
                d = await pg.evaluate(f'thumb("{n}", {"true" if txt else "false"})'); im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')
                im.save(f'{OUT}/{n}{"" if txt else "_art"}.png')
                if txt: ims[n] = im
        await b.close()
    if errs: print('PAGE ERRORS', errs[:3])
    cols = 2; rows = (len(ims) + 1) // 2; sh = Image.new('RGB', (cols * 960, rows * 700), (24, 24, 24)); dr = ImageDraw.Draw(sh)
    for k, (n, im) in enumerate(ims.items()):
        x, y = (k % 2) * 960, (k // 2) * 700; sh.paste(im.resize((960, 540), Image.LANCZOS), (x, y)); sh.paste(im.resize((246, 138), Image.LANCZOS), (x + 20, y + 552)); sh.paste(im.resize((168, 94), Image.LANCZOS), (x + 290, y + 552)); dr.text((x + 480, y + 590), n + '   (small copies = phone sizes)', fill=(255, 220, 120))
    sh.save(f'{OUT}/check.jpg', quality=90); print('rendered', list(ims))
asyncio.run(main())
