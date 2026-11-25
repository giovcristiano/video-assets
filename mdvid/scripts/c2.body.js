/* c2: Claude, from Anthropic */
const s=i=>S(PAGE,i);
chapter(2,s(2).a-.3);
/* A: four models, one million tokens each */
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;
  const lg=logo(g,'ant',520,62,46);fade(lg,t2-.3);const an=img(g,LG('anthropic_white.png'),'left:584px;top:74px;height:24px');fade(an,t2-.2);
  ['hk','sn','op','fb'].forEach((k,i)=>{const e=tile(g,k,520+i*230,140,190,{f:'1M context'});enter(e,t2-.1+i*.18,{dy:26,snd:i?null:'pop'})});
  const box=mk(g,'mdcard','','left:300px;top:470px;width:1320px;height:330px');enter(box,W('c2',2,'million',-.6),{dy:26});
  const bar=mk(box,'','','position:absolute;left:40px;top:60px;width:1240px;height:26px;border-radius:13px;background:#19202b;overflow:hidden'),fill=mk(bar,'','','position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#7a4d3b,#e08a66)');
  const c1=mk(box,'','','position:absolute;left:40px;top:120px;font:700 76px JBM,monospace;color:#eef1f5'),l1=lab(box,'tokens',40,215,'position:absolute;font:600 26px Inter;color:#9aa4b2');
  const c2=mk(box,'','','position:absolute;left:720px;top:120px;font:700 76px JBM,monospace;color:#e08a66'),l2=lab(box,'words, roughly',720,215,'position:absolute;font:600 26px Inter;color:#9aa4b2');
  const a=W('c2',2,'million',-.3);count(c1,a,a+1.6,0,1e6,v=>N(v));on(t=>{fill.style.width=(100*eio(prog(t,a,a+1.6)))+'%'});
  const b=W('c2',3,'seven',-.3);count(c2,b,b+1.6,0,750000,v=>'≈'+N(v));on(t=>{c2.style.opacity=l2.style.opacity=eo(prog(t,b-.2,b+.2))});
  const tk=lab(box,'1 token ≈ ¾ of a word',40,270,'position:absolute;font:500 22px JBM,monospace;color:#5f6976');fade(tk,t3);
  push(.03)});
/* B: Haiku, then Anthropic's own models page */
seq('B',s(6).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a;
  const h=tile(g,'hk',330,230,330,{f:''});enter(h,t4-.25,{dy:30});
  ['simple jobs','huge volume'].forEach((w,i)=>{const c=chip(g,w,330+i*190,680);enter(c,W('c2',4,w.split(' ')[0])-.1,{dy:16})});
  const pc=mk(g,'mdcard','',`left:820px;top:260px;width:820px`);pc.innerHTML=`<div class="mdcS" style="margin:0">API price, per million tokens</div><div style="display:flex;gap:70px;margin-top:20px"><div><div class="mdcS">in, from</div><div class="v1" style="font:700 96px JBM,monospace;color:#eef1f5"></div></div><div><div class="mdcS">out, from</div><div class="v2" style="font:700 96px JBM,monospace;color:#e08a66"></div></div></div>`;
  enter(pc,t5-.2,{dy:26});const ai=W('c2',5,'ten cents',-.2),ao=W('c2',5,'fifty',-.2);count(pc.querySelector('.v1'),ai,ai+.8,0,.10,v=>'$'+v.toFixed(2));count(pc.querySelector('.v2'),ao,ao+.8,0,.5,v=>'$'+v.toFixed(2));const v1=pc.querySelector('.v1'),v2=pc.querySelector('.v2');on(t=>{v1.style.opacity=eo(prog(t,ai-.1,ai+.2));v2.style.opacity=eo(prog(t,ao-.1,ao+.2))});
  push(.03)});
seq('B2',s(9).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a,t8=s(8).a;const B=BX.ant_tbl;
  const bw=page(g,'ant_tbl',[[t6-.3,V(880,250,560)],[t7-.4,V(880,250,560)],[t7+.4,V(470,90,920)],[t8-.4,V(470,90,920)],[t8+.3,V(470,250,600)]]);
  hl(bw,B.sonnet,t6+1.6,t7-.3);hl(bw,B.sp,W('c2',6,'two dollars',-.1),t7-.3);
  hl(bw,B.rec,W('c2',7,'recommends',-.2),t8-.3);hl(bw,B.op,W('c2',7,'four',-.1),t8-.3);
  hl(bw,B.fable,W('c2',8,'top of',-.2));hl(bw,B.fp,W('c2',8,'eight',-.1))});
/* C: Mythos: the same model as Fable, fewer limits, vetted organisations only */
seq('C',s(11).a-.3,{},g=>{const t9=s(9).a,t10=s(10).a;
  const f=tile(g,'fb',470,260,280,{f:''}),m=tile(g,'my',1170,260,280,{f:''});enter(f,t9-.3,{dy:26});enter(m,t9,{dy:26});
  const svg=svgLayer(g);wire(svg,{x1:750,y1:400,x2:1170,y2:400,a:W('c2',10,'same',-.2),d0:.5,col:'#e08a66',w:4});
  const sm=lab(g,'same model',880,350,'font:600 24px JBM,monospace;color:#e08a66');fade(sm,W('c2',10,'same'));
  const sh=chip(g,`${SV('<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/>',28,'#7fe0b4',1.8)}extra cyber + bio safeguards`,410,620,'grn');enter(sh,W('c2',10,'fewer',-.3),{dy:16});
  const lk=chip(g,`${SV(IC.lock,26,'#f6d27a',1.8)}vetted organisations only`,1120,620,'gold');enter(lk,W('c2',10,'vetted',-.2),{dy:16});
  push(.03)});
/* D: in the app it is a menu; per-token prices matter when you build */
seq('D',DUR,{},g=>{const t11=s(11).a,t12=s(12).a;
  const M=menu(g,[['fb','Fable 5.2'],['op','Opus 5.5'],['sn','Sonnet 5.5'],['hk','Haiku 5.5']].map(([k,n])=>`<span style="width:14px;height:14px;border-radius:4px;background:#e08a66"></span>${n}`),240,300);M[1].classList.add('on');enter(M[4],t11-.25,{dy:30});
  const il=ILL(g,240,260);fade(il,t11);
  const T=mk(g,'mdcard','','left:960px;top:270px;width:720px');T.innerHTML=`<div class="mdcS" style="margin:0 0 18px">API, per million tokens, in / out</div>`+[['Fable 5.2','$8 / $40'],['Opus 5.5','$4 / $20'],['Sonnet 5.5','$2 / $10'],['Haiku 5.5','from $0.10 / $0.50']].map(([n,p])=>`<div style="display:flex;justify-content:space-between;font:600 32px Inter;color:#eef1f5;padding:14px 0;border-top:1px solid #222a35"><span>${n}</span><span style="font:600 30px JBM,monospace;color:#e08a66">${p}</span></div>`).join('');
  enter(T,t12-.2,{dy:30});push(.03)});
finish();
