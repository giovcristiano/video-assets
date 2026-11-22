# usage: stills.py out.jpg [ids...|all|range a b] — renders one still per scene (at the busiest point) into a contact sheet
import sys, json, base64, io, asyncio
from playwright.async_api import async_playwright
from PIL import Image
L = json.load(open('/home/claude/sim/layout_sim.json')); items = L['items']
async def main():
    out = sys.argv[1]; sel = sys.argv[2:]
    if sel and sel[0] == 'range': its = items[int(sel[1]):int(sel[2])]
    elif sel and sel[0] != 'all': its = [i for i in items if i['id'] in sel or any(i['id'].startswith(s + '_') for s in sel)]
    else: its = items
    times = []
    for it in its:
        fr = [float(x) for x in __import__('os').environ.get('ST_FR', '.45,.85').split(',')] if it['dur'] > 7 else [.7]
        for f in fr: times.append((it['id'], it['t0'] + max(.75, it['dur'] * f)))
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/sim/sim.html'); await pg.evaluate('initLong(1)')
        tiles = []
        for sid, t in times:
            d = await pg.evaluate(f'frameLong({int(round(t*30))}, .85)')
            im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).resize((640, 360)); tiles.append((sid, t, im))
        miss = await pg.evaluate('[...MISS]'); print('MISSED CUES:', miss)
        await b.close()
    if errs: print('PAGE ERRORS:', errs[:5])
    cols = 3; rows = (len(tiles) + cols - 1) // cols; sheet = Image.new('RGB', (cols * 640, rows * 380), 'black')
    from PIL import ImageDraw; dr = ImageDraw.Draw(sheet)
    for k, (sid, t, im) in enumerate(tiles):
        x, y = (k % cols) * 640, (k // cols) * 380; sheet.paste(im, (x, y)); dr.text((x + 6, y + 362), f'{sid} @{t:.1f}s', fill=(255, 220, 120))
    sheet.save(out, quality=88); print('wrote', out, len(tiles), 'tiles')
asyncio.run(main())
