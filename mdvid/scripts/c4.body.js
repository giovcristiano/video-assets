/* c4: Gemini, from Google */
const s=i=>S(PAGE,i);
chapter(4,s(2).a-.3);
/* A: four Gemini 4 models on a timeline */
seq('A',s(4).a+.2,{},g=>{const t2=s(2).a,t3=s(3).a;
  const lg=logo(g,'goo',300,170,64);fade(lg,t2-.3);const gm=lab(g,'Gemini 4',384,180,'font:700 44px Inter;color:#eef1f5');fade(gm,t2-.2);
  const X=300,Wd=1320,day=d=>X+Wd*(d/61);/* 1 Oct .. 30 Nov */
  const bar=mk(g,'mdtl','',`left:${X}px;top:760px;width:${Wd}px`);fade(bar,t2-.2);
  [['Oct',0],['Nov',31]].forEach(([m,d])=>{const e=lab(g,m,day(d),790,'font:600 22px JBM,monospace;color:#5f6976');fade(e,t2)});
  const svg=svgLayer(g);
  [['ar',12,'13 Oct'],['c',27,'28 Oct'],['h',42,'12 Nov'],['ne',48,'18 Nov']].forEach(([k,d,dt],i)=>{const tx=380+i*360;const e=tile(g,k,tx,330,180,{f:dt});const a=i===0?t3-.1:t2+.15*i;enter(e,a,{dy:-40});
    const dot=mk(g,'','',`position:absolute;left:${day(d)-8}px;top:752px;width:16px;height:16px;border-radius:50%;background:#6ea8ff`);fade(dot,a);wire(svg,{x1:tx+90,y1:540,x2:day(d),y2:748,a:a+.2,d0:.4,col:'#2c3a52',w:2});
    if(i===0)lit(e,t3,t3+1.6);else on(t=>{e.style.filter=t<t3+.2?'brightness(.45)':''})});
  push(.03)});
/* B: Google's own description of each */
seq('B',s(7).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a,t6=s(6).a;const B=BX.g_app;
  const bw=page(g,'g_app',[[t4-.5,V(40,180,1000)],[t6+1,V(40,200,960)]]);
  hl(bw,B.carbon,W('c4',4,'strongest',-.3));hl(bw,B.hyd,W('c4',5,'fast',-.2));hl(bw,B.neon,W('c4',6,'frontier',-.2));
  [['Carbon','28 Oct',t4],['Hydrogen','12 Nov',t5],['Neon','18 Nov',t6]].forEach(([n,d,a],i)=>{const c=chip(g,`<b style="color:#6ea8ff;font-weight:600">${n}</b>${d}`,1560,560+i*70,'');c.style.background='#121720';enter(c,a+.2,{dy:14,snd:null})})});
/* C: which one you get depends on your plan */
seq('C',s(11).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a,t9=s(9).a,t10=s(10).a;
  const cols=[['No paid plan',['h'],t8],['Google AI Pro',['h','ne'],t9],['Google AI Ultra',['h','ne','c'],t10]];
  cols.forEach(([n,ks,a],ci)=>{const x=330+ci*440;const hd=mk(g,'mdcard',`<div class="mdcH" style="font-size:30px">${n}</div>`,`left:${x}px;top:200px;width:380px;text-align:center;padding:22px`);enter(hd,t7+ci*.25,{dy:20,snd:ci?null:'pop'});
    ks.forEach((k,i)=>{const e=tile(g,k,x+105,330+i*200,170,{f:''});const at=i===ks.length-1?a-.1:a-.1;enter(e,i===ks.length-1?a-.1:t7+.5,{dy:24,snd:i===ks.length-1?'pop':null});if(i===ks.length-1)lit(e,a,a+1.3)})});
  const src=lab(g,'support.google.com/gemini, 25 Nov 2026',330,1000,'font:500 20px Inter;color:#5f6976');fade(src,t7+.5);push(.025)});
/* D: API prices, from Google's pricing page */
seq('D1',s(12).a-.25,{},g=>{const t=s(11).a;const B=BX.g_hyd;const bw=page(g,'g_hyd',[[t-.3,V(240,300,820)],[s(12).a,V(260,320,780)]]);
  hl(bw,B.in,W('c4',11,'dollar fifty',-.2));hl(bw,B.out,W('c4',11,'seven',-.2));
  const n=chip(g,'<b style="color:#6ea8ff;font-weight:600">Hydrogen</b>',1440,180,'');n.style.background='#121720';enter(n,t-.1,{dy:12,snd:null})});
seq('D2',s(13).a-.25,{},g=>{const t=s(12).a;const B=BX.g_neon;const bw=page(g,'g_neon',[[t-.25,V(240,300,820)],[s(13).a,V(260,320,780)]]);
  hl(bw,B.in,t+.2);hl(bw,B.out,t+.6);const n=chip(g,'<b style="color:#6ea8ff;font-weight:600">Neon</b>',1440,180,'');n.style.background='#121720';enter(n,t-.1,{dy:12,snd:null})});
seq('D3',s(15).a-.3,{},g=>{const t13=s(13).a,t14=s(14).a;const B=BX.g_carbon;const bw=page(g,'g_carbon',[[t13-.25,V(240,300,820)],[t14,V(380,380,560)],[s(15).a,V(380,380,560)]]);
  hl(bw,B.intro,W('c4',13,'two and ten',-.2));hl(bw,B.oin,W('c4',13,'two and ten',.2));hl(bw,B.after,W('c4',14,'four',-.2));hl(bw,B.oafter,W('c4',14,'twenty',-.2));
  const n=chip(g,'<b style="color:#6ea8ff;font-weight:600">Carbon</b>',1440,180,'');n.style.background='#121720';enter(n,t13-.1,{dy:12,snd:null});
  const x2=chip(g,'× 2 from 1 Dec',1400,260,'gold');x2.style.fontSize='30px';x2.style.height='70px';enter(x2,W('c4',14,'doubles',-.1),{dy:16})});
/* E: the twist: Neon at its top effort scores above Carbon */
seq('E',DUR,{},g=>{const t15=s(15).a,t16=s(16).a;
  hbars(g,{x:330,y:400,w:760,max:65,gap:120,labW:340,items:[{n:'Gemini 4 Neon',v:62,lab:'goo',at:W('c4',16,'Neon',-.2),tag:'xhigh'},{n:'Gemini 4 Carbon',v:60,lab:'goo',at:W('c4',16,'Carbon',-.2),tag:'high'}]});
  const h=lab(g,'Artificial Analysis Intelligence Index, 25 Nov 2026',330,320,'font:500 22px Inter;color:#9aa4b2');fade(h,t15);
  ['ne','c'].forEach((k,i)=>{const e=tile(g,k,1500,330+i*200,150,{f:''});enter(e,t15+i*.15,{dy:20,snd:null})});push(.03)});
finish();
