import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright
D = os.path.dirname(os.path.abspath(__file__)); s = open(D + '/scenes.js').read(); S = json.loads(s[s.index('['):s.rindex(']') + 1])
T = sorted({round(e['t'] + .6, 2) for sc in S for e in sc['events']} | {round(sc['end'] - .3, 2) for sc in S} | {round(x, 1) for x in range(0, 195, 3)})
async def main():
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '9077', '--bind', '127.0.0.1'], cwd=D, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path=os.environ['CHROME']); pg = await b.new_page(viewport={'width': 1280, 'height': 720})
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.goto('http://127.0.0.1:9077/v1full.html?sc=1'); await pg.wait_for_function('window.ready===true', timeout=900000)
            bad = []
            for t in T:
                try: await pg.evaluate(f'frame({int(t * 30)},.5)')
                except Exception as e: bad.append((t, str(e)[:160]))
            print('checked', len(T), 'bad', len(bad), 'pageerrors', len(errs)); [print(x) for x in bad[:10]]
    finally: srv.terminate()
asyncio.run(main())
