import sys,pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path('/Users/giovanni/TheRewrite-lab/proj/styles/20-pinscreen')
with sync_playwright() as p:
  b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
  pg=b.new_page(); pg.on('pageerror',lambda e:print('E',e))
  pg.goto((d/'index.html').as_uri()+'?render=1&res=720')
  pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
  print(pg.evaluate(sys.argv[1])); b.close()
