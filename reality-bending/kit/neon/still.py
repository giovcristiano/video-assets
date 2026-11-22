# still.py PAGE OUT t1 [t2 ...] : full-size frames (1920x1080) at the given seconds, tiled 2-up if several; prints errors + MISSN
import sys, base64, io, asyncio, os
from playwright.async_api import async_playwright
from PIL import Image
async def main():
    page, out, ts = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3:]]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/neon/' + page); await pg.evaluate('initNeon(1, "neon")'); ims = []
        if errs: print("LOADERR", errs[:3])
        for t in ts:
            dat = await pg.evaluate(f'frameNeon({int(round(t*30))}, .9)'); ims.append(Image.open(io.BytesIO(base64.b64decode(dat.split(',')[1]))))
        miss = await pg.evaluate('[...MISSN]'); await b.close()
    print('MISSN', miss); [print('ERR', e[:400]) for e in errs[:6]]
    if len(ims) == 1: ims[0].save(out, quality=88)
    else:
        cols = 2; rows = (len(ims) + 1) // 2; im = Image.new('RGB', (cols * 960, rows * 540))
        for k, x in enumerate(ims): im.paste(x.resize((960, 540)), ((k % 2) * 960, (k // 2) * 540))
        im.save(out, quality=88)
    print('wrote', out)
asyncio.run(main())
