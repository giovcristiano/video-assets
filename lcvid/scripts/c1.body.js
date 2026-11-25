/* c1: why run AI locally */
const s=i=>S(PAGE,i);
chapter(1,s(2).a-.3);
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;const svg=svgLayer(g);
  const lp=mk(g,'',SV(IC.laptop,260,'#c6ced8',1.2),'position:absolute;left:330px;top:330px');enter(lp,t2-.3,{dy:20});
  const dc=mk(g,'mdcard',`${SV('<path d="M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.2 9.5 4.3 4.3 0 0 0 7 18z"/>',140,'#9aa4b2',1.3)}<div class="mdcS">a data centre</div>`,'left:1300px;top:300px;width:320px;text-align:center');enter(dc,W('c1',2,'data',-.3),{dy:20,out:t3-.2});
  wire(svg,{x1:600,y1:440,x2:1290,y2:400,c:80,a:W('c1',2,'travel',-.2),d0:.8,col:'#9aa4b2',w:4,flow:'10 14',out:t3-.2});
  wire(svg,{x1:1290,y1:470,x2:600,y2:500,c:-60,a:W('c1',2,'answer',-.3),d0:.8,col:'#4fd1c5',w:4,flow:'10 14',out:t3-.2});
  const tl=tile(g,'e2',405,335,110,{f:''});enter(tl,t3,{dy:-60});lit(tl,t3+.3);const lc=lab(g,'all on your computer',330,620,'font:600 28px Inter;color:#4fd1c5;width:260px;text-align:center');fade(lc,t3+.3);push(.03)});
seq('B',s(8).a-.3,{},g=>{const t4=s(4).a;
  const C=[[SV(IC.lock,80,'#4fd1c5',1.5),'privacy','prompts and files stay put',s(5).a],[SV('<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><path d="M3 3l18 18"/>',80,'#4fd1c5',1.5),'offline','no signal needed',s(6).a],[`<div class="v" style="font:700 80px JBM,monospace;color:#4fd1c5;height:80px;line-height:80px">$0</div>`,'free to use','after the download',s(7).a]];
  C.forEach(([ic,h,sub,a],i)=>{const c=mk(g,'mdcard',`${ic}<div class="mdcH" style="margin-top:14px">${h}</div><div class="mdcS">${sub}</div>`,`left:${300+i*460}px;top:300px;width:400px;text-align:center;padding:40px 30px`);enter(c,a-.2,{dy:26})});push(.03)});
seq('C',DUR,{},g=>{const t8=s(8).a,t9=s(9).a,t10=s(10).a;
  const card=mk(g,'mdcard','','left:300px;top:220px;width:1320px');card.innerHTML=`<div class="mdcS" style="margin:0 0 14px">total parameters, Meta's own numbers</div>`+[['Muse Glimmer: runs on one graphics card',30,'30B'],['Muse Spark Open: a server-class open model',816,'816B']].map(([n,v,l])=>`<div style="display:flex;align-items:center;gap:20px;margin:16px 0"><span style="width:560px;font:600 28px Inter;color:#eef1f5">${n}</span><span class="b" data-v="${v}" style="height:36px;border-radius:8px;background:#4fd1c5;width:0"></span><span style="font:700 30px JBM,monospace;color:#eef1f5">${l}</span></div>`).join('');
  enter(card,t8-.2,{dy:26});const B=[...card.querySelectorAll('.b')];on(t=>B.forEach((b,i)=>b.style.width=Math.max(6,560*b.dataset.v/816*eio(prog(t,t8+.6+i*.5,t8+1.4+i*.5)))+'px'));
  ['drafting','summarising','simple code'].forEach((w,i)=>{const c=chip(g,`${CK(24,'#7fe0b4')}${w}`,300+i*300,620,'grn');enter(c,W('c1',9,w.split(' ')[0],-.2),{dy:14})});
  const hd=chip(g,`${SV('<path d="M7 18h10a4 4 0 0 0 .7-7.9A6 6 0 0 0 6.2 9.5 4.3 4.3 0 0 0 7 18z"/>',28,'#f6d27a',1.6)}hardest problems: the big cloud models`,300,720,'gold');enter(hd,t10-.1,{dy:14});push(.03)});
finish();
