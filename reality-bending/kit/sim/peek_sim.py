# peek_mw.py out.jpg id@lt [id@lt ...] : full-res-ish frames of given scenes at local times (2 per row, 960x540)
import sys, json, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
L = json.load(open('/home/claude/sim/layout_sim.json')); IT = {i['id']: i for i in L['items']}
async def main():
    out = sys.argv[1]; req = [a.split('@') for a in sys.argv[2:]]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/sim/sim.html'); await pg.evaluate('initLong(1)'); tiles = []
        for sid, lt in req:
            it = IT[sid]; lt = float(lt) if not lt.endswith('%') else it['dur'] * float(lt[:-1]) / 100
            d = await pg.evaluate(f'frameLong({int(round((it["t0"] + lt) * 30))}, .9)')
            tiles.append((f'{sid}@{lt:.1f}', Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).resize((960, 540))))
        await b.close()
    if errs: print('ERR', errs[:3])
    cols = 2; rows = (len(tiles) + 1) // 2; sh = Image.new('RGB', (cols * 960, rows * 560)); dr = ImageDraw.Draw(sh)
    for k, (s, im) in enumerate(tiles): x, y = (k % 2) * 960, (k // 2) * 560; sh.paste(im, (x, y)); dr.text((x + 8, y + 542), s, fill=(255, 220, 120))
    sh.save(out, quality=90); print('wrote', out)
asyncio.run(main())
