/* s1: cold open */
const s=i=>S(PAGE,i);
seq('A',s(2).a-.3,{},g=>{const t0=s(0).a,t1=s(1).a;
  const th=mk(g,'mdthumb','',`left:170px;top:300px;width:640px;height:360px;background-image:url('../assets/own/thumb_cc.jpg')`);PRELOAD.push('../assets/own/thumb_cc.jpg');enter(th,t0,{dy:30});
  const lb=lab(g,'the beginner course',170,690,'font:600 26px Inter;color:#a8a396');fade(lb,t0+.3);
  const T=TW(g,'ui_c1',[[t0,1.0],[t0+1.0,2.15],[t0+2.2,24.2],[t1+3,24.4]],{x:900,y:300,w:860,rows:4,fs:24,r0:0,title:'~/my-first-app'});enter(T.el,t0+.4,{dy:30});
  const ar=mk(g,'',SV('<path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5"/>',70,'#e8835f',2),'position:absolute;left:815px;top:445px');fade(ar,t1-.1);
  const nx=lab(g,'everything after the basics',900,690,'font:600 26px Inter;color:#f2a283');fade(nx,t1+.1);push(.03)});
seq('B',s(3).a-.3,{},g=>{const t2=s(2).a;
  const box=mk(g,'acch','','top:170px');const L=mk(box,'acchL'),hi=mk(L,'acchH');
  const R=CHAP9.map((c,i)=>mk(L,'acchR',`<span class="c">${c[0]}</span><span class="d">${c[1]}</span>`));mk(box,'acchS','8 chapters · checked against the docs');enter(box,t2-.2,{dy:30});
  const at=[t2+.05,W('s1',2,'skills',-.2),W('s1',2,'subagents',-.2),W('s1',2,'hooks',-.2),W('s1',2,'permissions',-.2),W('s1',2,'real tools',-.2),W('s1',2,'context window',-.2),W('s1',2,'no one',-.2)];
  at.forEach((a,i)=>cue('tick',a,i));
  on(t=>{let k=0;at.forEach((a,i)=>{if(t>=a)k=i});const u=eio(prog(t,at[k],at[k]+.25));const p=k>0?lerp(k-1,k,u):0;hi.style.top=(p*52)+'px';
    R.forEach((r,i)=>{r.style.color=i===k?'#f2a283':(t>=at[i]?'#d9d4c6':'#6b675e')})});push(.025)});
seq('C',DUR,{},g=>{const t=s(3).a;
  const cal=mk(g,'mdcard',`<div style="font:600 30px JBM,monospace;color:#e8835f;letter-spacing:.04em">NOV 2026</div><div style="font:700 190px/1 'Inter Display',Inter;color:#efece4;margin-top:6px">25</div><div class="mdcS">checked on the day</div>`,'left:300px;top:290px;width:460px;text-align:center;padding:40px 30px');enter(cal,t-.2,{dy:34});
  ['code.claude.com/docs/en/skills','code.claude.com/docs/en/sub-agents','code.claude.com/docs/en/hooks-guide','code.claude.com/docs/en/permissions','code.claude.com/docs/en/headless'].forEach((d,i)=>{const c=chip(g,`<span class="ck" style="width:30px;display:inline-block"></span>${d}`,880,280+i*92);c.style.fontSize='25px';c.style.height='66px';const ck=c.querySelector('.ck');const a=t+.4+i*.4;enter(c,a,{dy:18,snd:'tick'});on(tt=>{ck.innerHTML=tt>a+.25?CK(26,'#8fc27d'):''})});push(.035)});
finish();
