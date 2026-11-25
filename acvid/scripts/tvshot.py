import sys,json
sys.path.insert(0,'/home/claude/acvid/scripts'); import pgopen
from PIL import Image
c=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]
from playwright.sync_api import sync_playwright
pgopen.ensure()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={'width':1100,'height':700})
    pg.goto(f"http://127.0.0.1:{pgopen.PORT}/scripts/tv.html?c={c}"); pg.evaluate("window.ready")
    ims=[]
    for t in ts:
        pg.evaluate(f"seek({t})"); pg.wait_for_timeout(150); f=f'/tmp/tv_{c}_{t}.png'; pg.screenshot(path=f); ims.append(Image.open(f))
    b.close()
W=1100;H=700;cols=2;sh=Image.new('RGB',(W*cols,H*((len(ims)+1)//2)))
for i,im in enumerate(ims): sh.paste(im,((i%cols)*W,(i//cols)*H))
sh=sh.resize((sh.width*2//3,sh.height*2//3)); sh.save(f'/tmp/tv_{c}.jpg',quality=80); print('ok')
