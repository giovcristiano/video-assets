/* c8: who's best right now */
const s=i=>S(PAGE,i);
chapter(8,s(2).a-.3);
/* A: the leaderboard, 25 Nov 2026 */
seq('A',s(6).a-.3,{},g=>{const t2=s(2).a;
  const h=lab(g,'Artificial Analysis Intelligence Index, highest settings, 25 Nov 2026',330,150,'font:500 23px Inter;color:#9aa4b2');fade(h,t2-.2);
  const it=[['Claude Fable 5.2',65,'ant',W('c8',2,'Fable',-.2)],['GPT-6.2 Astra',62,'oai',W('c8',3,'Astra',-.2)],['Gemini 4 Neon',62,'goo',W('c8',3,'Neon',-.2)],['Gemini 4 Carbon',60,'goo',W('c8',4,'Carbon',-.2)],
    ['Claude Opus 5.5',59,'ant',W('c8',4,'Opus',-.2)],['GPT-6.2 Sol',57,'oai',W('c8',4,'Sol',-.2)],['Muse Wonder Full',50,'met',W('c8',5,'Muse',-.2)],['Kimi K3.1 Pro',47,'opn',W('c8',5,'Kimi',-.2)]];
  hbars(g,{x:330,y:210,w:860,max:65,gap:88,labW:380,items:it.map(([n,v,l,a])=>({n,v,lab:l,at:a}))});
  const lg=[['ant',0],['oai',1],['goo',2]];push(.025)});
/* B: these are each model's highest settings */
seq('B',s(8).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a;const B=BX.aa_home;
  const bw=page(g,'aa_home',[[t6-.3,V(0,40,1440)],[t7+1.5,V(0,30,1400)]]);hl(bw,B.high,W('c8',7,'highest',-.2))});
/* C: a three-way race that keeps changing */
seq('C',s(13).a-.3,{},g=>{const t8=s(8).a,t9=s(9).a,t10=s(10).a,t11=s(11).a,t12=s(12).a;
  ['ant','oai','goo'].forEach((l,i)=>{const e=logo(g,l,760+i*150,170,64);enter(e,t8+.2+i*.3,{dy:16,snd:i?null:'pop'})});
  tline(g,{x:300,y:560,w:1320,ev:[{x:.08,dt:'27 Oct',lb:'Claude Opus 5.5<br>first, 58',at:t10-.1,up:1},{x:.42,dt:'28 Oct',lb:'Gemini 4 Carbon<br>first, 59',at:t11-.1},{x:.92,dt:'25 Nov',lb:'Claude Fable 5.2<br>first, 65',at:t12-.1,up:1}]});
  const c=crop(g,'aa_carbon.jpg',280,80,880,160,.9,380,800);c.el.style.borderRadius='12px';c.el.style.position='absolute';fade(c.el,t11+.4);const dh=c.hl(...BX.aa_carbon.date[0]);on(t=>showHL(dh,t,t11+.9,1e9));
  const src=lab(g,'Artificial Analysis, 28 Oct 2026',380,960,'font:500 20px Inter;color:#5f6976');fade(src,t11+.4);
  push(.02)});
/* D: check again */
seq('D',DUR,{},g=>{const t13=s(13).a,t14=s(14).a;
  const r=mk(g,'',SV(IC.refresh,150,'#f2c14e',1.4),'position:absolute;left:885px;top:300px');enter(r,t13-.2,{dy:20});on(t=>{r.firstChild.style.transform=`rotate(${Math.max(0,t-t14)*220}deg)`});
  const c=chip(g,'artificialanalysis.ai',780,520,'');c.style.fontSize='30px';c.style.height='70px';enter(c,t14-.2,{dy:14});
  const d=lab(g,'checked 25 Nov 2026',780,620,'font:600 24px JBM,monospace;color:#9aa4b2;width:360px;text-align:center');fade(d,t14);push(.03)});
finish();
