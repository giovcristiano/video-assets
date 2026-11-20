#!/usr/bin/env python3
"""pillchunks.py <root> <page...> : which 20 s chunks of each page overlap a scene that had a source bar. Prints 'page k t0 t1' lines."""
import sys,importlib.util,os
from playwright.sync_api import sync_playwright
root=sys.argv[1]
with sync_playwright() as p:
    for page in sys.argv[2:]:
        if os.path.exists(f'{root}/scripts/pgopen.py'):
            sys.path.insert(0,root+'/scripts'); import pgopen; b,pg=pgopen.open_page(p,page)
        else:
            b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); pg=b.new_page(viewport={'width':1920,'height':1080}); pg.goto(f'file://{root}/scripts/{page}.html')
        pg.evaluate('window.ready'); dur=pg.evaluate('DUR'); S=pg.evaluate('SCN.map(s=>[s.id,s.a,s.b,!!s.o.src])'); b.close()
        F=round(dur*30); n=(F+599)//600; need=[]
        for k in range(n):
            a,bb=k*20,min(dur,k*20+20)
            if any(src and sa<bb and sb>a for _,sa,sb,src in S): need.append(k)
        for k in need: print(page,k,k*20,min(F,k*600+600)/30)
        print(f'# {page}: {n} chunks, {len(need)} had a bar, {n-len(need)} untouched', file=sys.stderr)
