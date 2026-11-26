import pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
    pg=b.new_page(viewport=dict(width=2560,height=1440))
    pg.goto((d/'index.html').as_uri()+'?render=1'); pg.wait_for_function('!!window.__draw',timeout=60000); pg.evaluate('window.__ready')
    r=pg.evaluate('''()=>{const ctx=document.getElementById('stage').getContext('2d');
      const run=()=>{const s=performance.now();for(let t=0;t<65;t+=1){window.__draw(t);ctx.getImageData(0,0,1,1);}return (performance.now()-s)/65;};
      const o={full:run()};
      const f=CanvasRenderingContext2D.prototype; const fd=Object.getOwnPropertyDescriptor(f,'filter');
      Object.defineProperty(f,'filter',{set(v){},get(){return 'none'},configurable:true}); o.nofilter=run(); Object.defineProperty(f,'filter',fd);
      const st=f.stroke; f.stroke=function(){}; o.nostroke=run(); f.stroke=st;
      return o;}''')
    print(r); b.close()
