# negk.py PAGE : list sub-shot cues that resolve before their shot starts (word occurs earlier in the paragraph)
import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/neon/' + sys.argv[1]); await pg.evaluate('initNeon(1, "neon")')
        print('NEGK', await pg.evaluate('[...NEGK]')); print('MISSN', await pg.evaluate('[...MISSN]')); [print('ERR', e[:300]) for e in errs[:5]]
        await b.close()
asyncio.run(main())
