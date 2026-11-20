# test_thumbs.py : draws every thumbnail once and prints any JavaScript error
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/build/mw/thumb.html'); names = await pg.evaluate('initThumb()'); print(len(names), 'thumbnails; load errors:', errs)
        for n in names:
            r = await pg.evaluate('(n) => { try { thumb(n, true); return "ok"; } catch (e) { return String(e.stack).slice(0, 260); } }', n)
            if r != 'ok': print(n, 'ERR', r)
        await b.close()
asyncio.run(main())
