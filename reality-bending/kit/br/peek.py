# peek.py out.jpg crop(x,y,w,h) t1 t2 ... : renders frames at times, crops a region, tiles them
import sys, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
async def main():
    out = sys.argv[1]; x, y, w, h = map(int, sys.argv[2].split(',')); ts = [float(v) for v in sys.argv[3:]]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); await pg.goto('file:///home/claude/build/web/long.html'); await pg.evaluate('initLong()')
        tiles = []
        for t in ts:
            d = await pg.evaluate(f'frameLong({int(round(t*30))}, .95)'); im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])))
            sc = im.width / 1920; tiles.append(im.crop((int(x*sc), int(y*sc), int((x+w)*sc), int((y+h)*sc))).resize((w, h)))
        await b.close()
    cols = min(6, len(tiles)); rows = (len(tiles) + cols - 1) // cols; sh = Image.new('RGB', (cols * w, rows * (h + 16)), 'black'); dr = ImageDraw.Draw(sh)
    for k, (im, t) in enumerate(zip(tiles, ts)): sh.paste(im, ((k % cols) * w, (k // cols) * (h + 16))); dr.text(((k % cols) * w + 4, (k // cols) * (h + 16) + h + 2), f'{t:.2f}s', fill=(255, 220, 120))
    sh.save(out, quality=90); print('ok', len(tiles))
asyncio.run(main())
