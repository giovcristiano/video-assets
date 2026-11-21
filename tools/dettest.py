#!/usr/bin/env python3
"""dettest.py <outdir> page:t:pre1,pre2,... -> does a frame look the same when filming jumps straight to it as when it plays up to it? Saves crops of any difference."""
import sys, io
sys.path.insert(0,'/home/claude/appvid/scripts'); import pgopen
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
OUT=sys.argv[1]
def shot(pg): return Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB')
with sync_playwright() as p:
    for spec in sys.argv[2:]:
        page,t,pre=spec.split(':'); t=float(t); path=[float(x) for x in pre.split(',')]
        b,pg=pgopen.open_page(p,page); pg.evaluate("window.ready"); pg.evaluate(f"window.setTime({t})"); pg.wait_for_timeout(300); pg.evaluate(f"window.setTime({t})"); A=shot(pg); b.close()
        b,pg=pgopen.open_page(p,page); pg.evaluate("window.ready")
        for u in path+[t]: pg.evaluate(f"window.setTime({u})")
        pg.wait_for_timeout(300); pg.evaluate(f"window.setTime({t})"); B=shot(pg); b.close()
        d=ImageChops.difference(A,B).point(lambda v:255 if v>24 else 0); bb=d.getbbox()
        if bb is None: print(spec,'identical (within 24/255)'); continue
        x0,y0,x1,y1=bb; x0=max(0,x0-40); y0=max(0,y0-40); x1=min(1920,x1+40); y1=min(1080,y1+40)
        a=A.crop((x0,y0,x1,y1)); bcr=B.crop((x0,y0,x1,y1)); im=Image.new('RGB',(a.size[0]*2+10,a.size[1]),(255,0,255)); im.paste(a,(0,0)); im.paste(bcr,(a.size[0]+10,0))
        fn=f"{OUT}/det_{page}_{t}.png"; im.save(fn); print(spec,'DIFF',bb,fn)
