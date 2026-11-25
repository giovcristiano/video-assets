/* s1: cold open */
const s=i=>S(PAGE,i);
seq('A',s(2).a-.3,{},g=>{const t0=s(0).a,t1=s(1).a;
  const lp=mk(g,'',SV(IC.laptop,420,'#c6ced8',1.1),'position:absolute;left:750px;top:170px');enter(lp,t0,{dy:30});
  const tl=tile(g,'gl',875,215,170,{f:''});enter(tl,t0+.6,{dy:-120});lit(tl,t0+1,t0+2.5);
  [['no subscription','subscription'],['no internet needed','internet'],['stays on your machine','leaves']].forEach(([w,k],i)=>{const c=chip(g,w,430+i*390,700,'');c.style.fontSize='28px';c.style.height='68px';enter(c,W('s1',1,k,-.2),{dy:16})});
  push(.035)});
seq('B',s(3).a-.3,{},g=>{const t2=s(2).a;
  const L=mk(g,'mdcard','','left:330px;top:260px;width:380px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px');img(L,LG('lmstudio.png'),'position:static;height:110px;border-radius:24px');mk(L,'mdcH','LM Studio');enter(L,W('s1',2,'two free',-.2),{dy:24});
  const O=mk(g,'mdcard','','left:770px;top:260px;width:380px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px');const pl=mk(O,'mdlp','','position:static;height:110px;padding:0 26px');img(pl,LG('ollama.png'),'position:static;height:80px');mk(O,'mdcH','Ollama');enter(O,W('s1',2,'two free',.1),{dy:24});
  const R=ramBar(g,{x:1210,y:300,w:400,cap:16,blocks:[{n:'model',gb:8,col:'#4fd1c5',at:W('s1',2,'fit',-.2)}]});enter(R.box,W('s1',2,'which',-.3),{dy:24});
  const ct=chip(g,`${SV('<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',30,'#f6d27a',1.8)}the catch`,1210,500,'gold');enter(ct,W('s1',2,'catch',-.2),{dy:14});push(.03)});
seq('C',DUR,{},g=>{const t=s(3).a;
  const cal=mk(g,'mdcard',`<div style="font:600 30px JBM,monospace;color:#4fd1c5;letter-spacing:.04em">NOV 2026</div><div style="font:700 190px/1 'Inter Display',Inter;color:#eef1f5;margin-top:6px">25</div><div class="mdcS">checked on the day</div>`,'left:300px;top:290px;width:460px;text-align:center;padding:40px 30px');enter(cal,t-.2,{dy:34});
  ['ollama.com','docs.ollama.com','lmstudio.ai','blog.google','unsloth.ai'].forEach((d,i)=>{const c=chip(g,`<span class="ck" style="width:30px;display:inline-block"></span>${d}`,880,280+i*92);c.style.fontSize='27px';c.style.height='66px';const ck=c.querySelector('.ck');const a=t+.4+i*.4;enter(c,a,{dy:18,snd:'tick'});on(tt=>{ck.innerHTML=tt>a+.25?CK(26,'#7fe0b4'):''})});push(.035)});
finish();
