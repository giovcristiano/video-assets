# empty_check.py : find moments where a scene draws (almost) nothing
import json, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        await pg.goto('file:///home/claude/build/sim/sim.html'); await pg.evaluate('initLong(1)'); await pg.evaluate('label = () => {}; gold = () => {}; serif = () => {};')
        res = await pg.evaluate('''() => { const cv = document.createElement('canvas'); cv.width = 480; cv.height = 270; const c = cv.getContext('2d'); const out = [];
          for (const it of LTL.items) { if (it.kind !== 'scene') continue; const bad = [];
            const ts = []; for (let x = .3; x < Math.min(it.dur - .3, 6); x += .5) ts.push(x);
            for (const lt of ts) { c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,480,270); c.setTransform(.25,0,0,.25,0,0); c.globalCompositeOperation = 'lighter'; WORDS = it.words || []; CUR_ID = it.id;
              try { SC[it.id](c, lt, it.dur, it); } catch (e) { bad.push('ERR ' + e); break; }
              const d = c.getImageData(0,0,480,270).data; let s = 0; for (let i = 3; i < d.length; i += 4) s += d[i]; if (s < 6000) bad.push(lt.toFixed(1)); }
            if (bad.length) out.push([it.id, it.dur.toFixed(1), bad.join(',')]); }
          return out; }''')
        for r in res: print(r)
        await b.close()
asyncio.run(main())
