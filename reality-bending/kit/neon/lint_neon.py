# lint_neon.py PAGE : renders each shot once (mid-shot), logs which named devices it used, flags repetition
import sys, asyncio, json, collections
from playwright.async_api import async_playwright
async def main():
    page = sys.argv[1]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/build/neon/' + page); end = await pg.evaluate('initNeon(.25, "neon")')
        sh = await pg.evaluate('SH.map(s => [s.t0, s.id || ""])'); sh.append([end, 'END'])
        for i in range(len(sh) - 1):
            t = sh[i][0] + .5 * (sh[i + 1][0] - sh[i][0])
            try: await pg.evaluate(f'frameNeon({int(t * 30)}, 0)')
            except Exception as e: errs.append(f'shot {i}: {e}'[:200])
        rep = await pg.evaluate('devReport()'); await b.close()
    S = [set(rep.get(str(i), [])) for i in range(len(sh) - 1)]
    cnt = collections.Counter(d for s in S for d in s)
    print('shots', len(S), 'errors', len(errs)); [print(' ERR', e) for e in errs[:5]]
    print('most used devices:', ', '.join(f'{d}×{n}' for d, n in cnt.most_common(18)))
    hero = lambda s: s - {'rig', 'note', 'grid3', 'pedestal', 'chairS', 'seated', 'use'}
    rep2 = [(i, sorted(hero(S[i]) & hero(S[i + 1]))) for i in range(len(S) - 1) if hero(S[i]) and hero(S[i]) == hero(S[i + 1])]
    print('consecutive shots with identical device sets:', len(rep2)); [print('  ', sh[i][1], '->', sh[i + 1][1], d) for i, d in rep2[:30]]
    empty = [sh[i][1] for i in range(len(S)) if not S[i]]; print('shots using only primitives:', len(empty))
asyncio.run(main())
