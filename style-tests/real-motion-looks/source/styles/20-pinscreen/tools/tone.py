import sys,io,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
d=pathlib.Path('/Users/giovanni/TheRewrite-lab/proj/styles/20-pinscreen')
with sync_playwright() as p:
  b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
  pg=b.new_page(viewport=dict(width=1280,height=720))
  pg.on('pageerror',lambda e:print('E',e))
  pg.goto((d/'index.html').as_uri()+'?render=1&res=720&tone=1')
  pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
  ims=[]
  for a in sys.argv[1:]:
    pg.evaluate(f'window.__draw({a})'); ims.append(Image.open(io.BytesIO(pg.screenshot(clip=dict(x=0,y=0,width=1280,height=720)))).convert('RGB').resize((640,360)))
  ims=[im.resize((480,270)) for im in ims]
  sh=Image.new('RGB',(1920,270*((len(ims)+3)//4)))
  for i,im in enumerate(ims): sh.paste(im,((i%4)*480,(i//4)*270))
  sh.save(d/'tools'/'tone.jpg'); b.close()
