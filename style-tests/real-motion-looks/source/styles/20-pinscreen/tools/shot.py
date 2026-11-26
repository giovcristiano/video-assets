import sys,io,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
d=pathlib.Path('/Users/giovanni/TheRewrite-lab/proj/styles/20-pinscreen')
q=sys.argv[1]; t=sys.argv[2]
with sync_playwright() as p:
  b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
  pg=b.new_page(viewport=dict(width=1280,height=720)); pg.on('pageerror',lambda e:print('E',e))
  pg.goto((d/'index.html').as_uri()+'?render=1&res=720&'+q)
  pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
  pg.evaluate(f'window.__draw({t})'); Image.open(io.BytesIO(pg.screenshot(clip=dict(x=0,y=0,width=1280,height=720)))).convert('RGB').save(d/'tools'/'shot.jpg'); b.close()
