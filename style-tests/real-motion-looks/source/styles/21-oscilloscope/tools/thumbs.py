import sys, pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image
d=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=2560,height=1440)); ims=[]
    for tp in sys.argv[1:]:
        pg.goto((d/'index.html').as_uri()+'?thumb=1&tp='+tp); pg.wait_for_function('!!window.__thumb',timeout=60000); pg.wait_for_timeout(300)
        ims.append(Image.open(io.BytesIO(pg.screenshot())).resize((640,360)))
    out=Image.new('RGB',(640*len(ims),360))
    for i,im in enumerate(ims): out.paste(im,(640*i,0))
    out.save(d/'qa'/'thumbs_try.jpg'); b.close()
