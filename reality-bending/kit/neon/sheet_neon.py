# sheet_neon.py T0 T1 [frac] : contact sheets (4x4 at 480x270) of every shot starting in [T0, T1), frame at t0 + frac*D; prints MISSN + page errors
import sys, base64, io, asyncio, json, os
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
async def main():
    T0, T1 = float(sys.argv[1]), float(sys.argv[2]); frac = float(sys.argv[3]) if len(sys.argv) > 3 else .65
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/neon/' + os.environ.get('PAGE', 'sim_neon.html')); end = await pg.evaluate('initNeon(1, "neon")')
        sh = await pg.evaluate('SH.map(s => s.t0)'); sh.append(end); tiles = []
        for i in range(len(sh) - 1):
            a, d = sh[i], sh[i + 1] - sh[i]
            if not (T0 <= a < T1): continue
            t = a + frac * d
            try:
                dat = await pg.evaluate(f'frameNeon({int(round(t*30))}, .85)')
                tiles.append((i, a, d, Image.open(io.BytesIO(base64.b64decode(dat.split(',')[1]))).resize((480, 270))))
            except Exception as e: errs.append(f'shot {i} @{a:.1f}: {e}'[:300])
        miss = await pg.evaluate('[...MISSN]'); await b.close()
    print('shots', len(sh) - 1, 'in range', len(tiles), 'MISSN', miss); [print('ERR', e[:300]) for e in errs[:8]]
    durs = [sh[i+1]-sh[i] for i in range(len(sh)-1)]; print('mean shot %.2fs, max %.2fs at %.1f' % (sum(durs)/len(durs), max(durs), sh[durs.index(max(durs))]))
    for s in range(0, len(tiles), 16):
        im = Image.new('RGB', (4 * 480, 4 * 290)); dr = ImageDraw.Draw(im)
        for k, (i, a, d, tl) in enumerate(tiles[s:s+16]): x, y = (k % 4) * 480, (k // 4) * 290; im.paste(tl, (x, y)); dr.text((x + 4, y + 273), f'#{i} {a:.1f}s ({d:.1f}s)', fill=(255, 220, 120))
        fn = f'/home/claude/neon/sheets/{os.environ.get("TAG", "v4")}_{int(T0)}_{s//16}.jpg'; im.save(fn, quality=82); print('wrote', fn)
asyncio.run(main())
