import sys,pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path('/Users/giovanni/TheRewrite-lab/proj/styles/20-pinscreen')
res=sys.argv[1] if len(sys.argv)>1 else '1440'
with sync_playwright() as p:
  b=p.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
  pg=b.new_page(viewport=dict(width=2560,height=1440))
  pg.on('console',lambda m:print('C',m.text))
  pg.on('pageerror',lambda e:print('E',e))
  pg.goto((d/'index.html').as_uri()+'?render=1'+('&res=720' if res=='720' else ''))
  pg.wait_for_function('!!window.__draw',timeout=60000)
  print(pg.evaluate('''()=>{const out=[];const c=document.getElementById('stage');const x=c.getContext('2d');
   for(const t of %s){const a=performance.now();window.__draw(t);x.getImageData(0,0,1,1);out.push(t+':'+(performance.now()-a).toFixed(0));}
   const T=PS.begin(0);let a=performance.now();for(let i=0;i<5;i++)PS.heights(0,PS.HA);out.push('heights '+((performance.now()-a)/5).toFixed(1));
   a=performance.now();for(let i=0;i<5;i++){SHOTS[0].paint(PS.begin(0),1.0)};out.push('paint '+((performance.now()-a)/5).toFixed(1));
   a=performance.now();for(let i=0;i<3;i++){PS.render(x,PS.HA,{z:1.05,cx:960,cy:540},1.0)};x.getImageData(0,0,1,1);out.push('render '+((performance.now()-a)/3).toFixed(1));
   return out.join(' | ')}'''.replace('%s',sys.argv[2] if len(sys.argv)>2 else '[1,2,2.5]')))
  b.close()
