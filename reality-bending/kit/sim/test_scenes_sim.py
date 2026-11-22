# test_scenes.py [ids...] : run every scene at several times, report JS errors + missing word cues
import sys, json, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/sim/sim.html'); await pg.evaluate('initLong(1)')
        res = await pg.evaluate('''(ids) => { const out = []; const c = document.getElementById('c').getContext('2d');
          for (const it of LTL.items) { if (ids.length && !ids.some(p => it.id.startsWith(p))) continue; if (!SC[it.id]) { out.push([it.id, 'NO SCENE']); continue; }
            for (const f of [.05, .3, .6, .95]) { try { resetCtx(c); drawItem(c, it, it.dur * f, 1); } catch (e) { out.push([it.id, f, String(e)]); break; } } }
          return { errs: out, miss: [...MISS] }; }''', sys.argv[1:])
        for e in res['errs']: print('ERR', e)
        print('missing cues:', res['miss'])
        for e in errs: print('PAGEERR', e)
        await b.close()
asyncio.run(main())
