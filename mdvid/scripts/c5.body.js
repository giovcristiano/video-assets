/* c5: Grok and Meta */
const s=i=>S(PAGE,i);
chapter(5,s(2).a-.3);
/* A: xAI -> SpaceXAI -> SpaceXSI */
seq('A',s(3).a-.3,{},g=>{const t2=s(2).a;
  const lg=img(g,LG('spacex_x_white.svg'),'left:860px;top:180px;height:80px');fade(lg,t2-.3);
  const N3=[['xAI','until July 2026','#5f6976'],['SpaceXAI','July 2026','#9aa4b2'],['SpaceXSI','since October 2026','#eef1f5']];
  const svg=svgLayer(g);
  N3.forEach(([n,d,c],i)=>{const x=300+i*480;const e=mk(g,'mdcard',`<div style="font:700 64px 'Inter Display',Inter;color:${c}">${n}</div><div class="mdcS">${d}</div>`,`left:${x}px;top:400px;width:400px;text-align:center`);const a=t2+.2+i*.7;enter(e,a,{dy:24,snd:i?'tick':'pop'});
    if(i)wire(svg,{x1:x-70,y1:480,x2:x-10,y2:480,a:a-.2,d0:.3,col:'#5f6976',w:3})});
  const si=lab(g,'SI: Super Intelligence',1260,640,'font:600 26px JBM,monospace;color:#c3cad4;width:400px;text-align:center');fade(si,W('c5',2,'Super',-.2));
  const gk=lab(g,'makes Grok',860,760,'font:600 30px Inter;color:#9aa4b2;width:200px;text-align:center');fade(gk,W('c5',2,'makes',-.1));
  push(.03)});
/* B: Grok 4.7 on SpaceXSI's own docs */
seq('B',s(5).a-.3,{},g=>{const t3=s(3).a,t4=s(4).a;const B=BX.x_grok;
  const bw=page(g,'x_grok',[[t3-.3,V(300,150,900)],[t4,V(300,150,900)],[t4+2,V(330,170,820)]]);
  hl(bw,B.flag,W('c5',3,'code',-.3));hl(bw,B.in,W('c5',4,'two dollars',-.2));hl(bw,B.out,W('c5',4,'six',-.2));hl(bw,B.ctx,W('c5',4,'five hundred',-.2))});
/* C: Meta's Muse family */
seq('C',s(6).a-.3,{},g=>{const t5=s(5).a;
  const lg=logo(g,'met',300,200,70);fade(lg,t5-.3);const m=lab(g,'Muse',560,206,'font:700 52px Inter;color:#eef1f5');fade(m,W('c5',5,'Muse',-.2));
  ['sp','wo','wf','spo','gl'].forEach((k,i)=>{const e=tile(g,k,300+i*270,380,220);enter(e,t5+.4+i*.14,{dy:26,snd:i?null:'pop'})});
  const rb=lab(g,'rebuilt from the ground up',300,700,'font:600 26px JBM,monospace;color:#b18cff');fade(rb,W('c5',5,'ground',-.2));push(.03)});
seq('C2',s(7).a-.3,{},g=>{const t6=s(6).a;const B=BX.meta_spark;
  const bw=page(g,'meta_spark',[[t6-.3,V(60,380,980)],[s(7).a,V(60,420,900)]]);hl(bw,B.sf,W('c5',6,'small',-.2));hl(bw,B.pw,W('c5',6,'runs',-.2))});
/* D: Muse Wonder and Wonder Full */
seq('D',s(8).a-.4,{},g=>{const t7=s(7).a;
  const w=tile(g,'wo',380,270,300,{f:''});enter(w,t7-.2,{dy:28});
  const c=mk(g,'mdcard','','left:820px;top:280px;width:760px');c.innerHTML=`<div class="mdcS" style="margin:0">12 October 2026</div><div class="mdcH" style="margin-top:10px">Meta's first frontier model</div><div style="display:flex;gap:16px;margin-top:26px;font:600 30px JBM,monospace;color:#b18cff">$4 in / $20 out<span style="font:500 22px Inter;color:#9aa4b2;align-self:center">per million tokens, Meta Model API</span></div>`;
  enter(c,W('c5',7,'frontier',-.3),{dy:24});push(.03)});
seq('D2',s(9).a-.3,{},g=>{const t8=s(8).a;const B=BX.meta_wonder;
  const bw=page(g,'meta_wonder',[[t8-.4,V(80,150,1100)],[s(9).a,V(100,180,1000)]]);hl(bw,B.code,W('c5',8,'subscribers',-.4));
  const wf=tile(g,'wf',1640,560,190);enter(wf,t8,{dy:24,snd:null})});
/* E: open weights again: Muse Spark Open and Muse Glimmer */
seq('E',DUR,{},g=>{const t9=s(9).a;const B=BX.spark_open;
  const bw=page(g,'spark_open',[[t9-.3,V(120,120,1200)],[DUR,V(140,140,1120)]]);hl(bw,B.title,W('c5',9,'Spark Open',-.2));
  const c=mk(g,'mdcard','','left:1080px;top:600px;width:640px');c.innerHTML=`<div class="mdcS" style="margin:0 0 12px">total parameters</div>`+[['Muse Spark Open',816,'816B'],['Muse Glimmer',30,'about 30B']].map(([n,v,l])=>`<div style="display:flex;align-items:center;gap:16px;margin:12px 0"><span style="width:230px;font:600 26px Inter;color:#eef1f5">${n}</span><span class="pb" data-v="${v}" style="height:30px;border-radius:7px;background:#b18cff;width:0"></span><span style="font:700 26px JBM,monospace;color:#eef1f5">${l}</span></div>`).join('');
  enter(c,W('c5',9,'Spark Open',.9),{dy:20});const pb=[...c.querySelectorAll('.pb')];const a=W('c5',9,'Spark Open',1.1);on(t=>pb.forEach(b=>b.style.width=Math.max(4,250*b.dataset.v/816*eio(prog(t,a,a+.6)))+'px'))});
finish();
