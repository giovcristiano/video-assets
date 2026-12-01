/* s1: cold open */
const s=i=>S(PAGE,i);
const COLS=[['hk','sn','op','fb','my'],['lu','te','so','as'],['h','ne','ar','c'],['gk','gi','gv'],['sp','wo','wf','spo','gl'],['dp','df','ki'],['qw','gm','ik'],['nb','ve','om']];
const HEAD=['ant','oai','goo','sxs','met','opn','','med'];
/* A: the wall of models; the ones named light up; then "whatever the app picks" */
seq('A',s(2).a-.3,{},g=>{
  const T=128,PX=144,PY=157,X0=391,Y0=200,E={};
  COLS.forEach((col,ci)=>col.forEach((k,ri)=>{const e=tile(g,k,X0+ci*PX,Y0+ri*PY,T);E[k]=e;enter(e,.25+ci*.16+ri*.07,{dy:26,snd:ri===0?'pop':null})}));
  HEAD.forEach((h,ci)=>{if(!h)return;let e;if(h==='opn')e=lab(g,'open weights',X0+ci*PX,Y0-48,'font:600 20px Inter;color:#4fd1c5');else if(h==='med')e=lab(g,'images, video',X0+ci*PX,Y0-48,'font:600 20px Inter;color:#f2c14e');else e=logo(g,h,X0+ci*PX+(h==='met'?0:2),Y0-56,h==='met'?40:34);fade(e,.3+ci*.16)});
  const t0=s(0).a;[['fb','Fable'],['as','Astra'],['so','Sol'],['h','Hydrogen'],['c','Carbon'],['wo','Wonder'],['ki','Kimi']].forEach(([k,w])=>{const a=W('s1',0,w,-.05);lit(E[k],a,a+2.2);cue('tick',a)});
  const t1=s(1).a;const wall=Object.values(E);on(t=>{const d=eo(prog(t,t1-.2,t1+.3));wall.forEach(e=>e.style.filter=`brightness(${lerp(1,.38,d)})`)});
  const M=menu(g,[`<span style="width:30px">${CK(28,'#eef1f5')}</span>Auto<span class="mdmS">picks a model for you</span>`,'<span style="width:30px"></span>Fast','<span style="width:30px"></span>Thinking'],680,370);M[0].classList.add('on');
  enter(M[3],t1-.1,{dy:30});const il=ILL(g,680,330);fade(il,t1);push(.04)});
/* B: same question, different bill */
seq('B',s(3).a-.3,{},g=>{const t=s(2).a;
  const L=tile(g,'so',430,250,190,{f:''}),R=tile(g,'op',1300,250,190,{f:''});enter(L,t-.2,{dy:30});enter(R,t+.1,{dy:30});
  const nL=lab(g,'GPT-6.2 Sol',430,480,'font:600 30px Inter;color:#eef1f5;width:190px;text-align:center'),nR=lab(g,'Claude Opus 5.5',1265,480,'font:600 30px Inter;color:#eef1f5;width:260px;text-align:center');fade(nL,t+.1);fade(nR,t+.3);
  const mk2=(x,lb,col)=>{const c=mk(g,'mdcard','',`left:${x}px;top:560px;width:420px`);c.innerHTML=`<div class="mdcS" style="margin:0">${lb}</div><div class="mdcH" style="font:700 72px JBM,monospace;color:${col};margin-top:6px"></div>`;return c};
  const aW=W('s1',2,'answer'),bW=W('s1',2,'bill');
  const sL=mk2(315,'score',  '#41d39a'),sR=mk2(1185,'score','#e08a66');enter(sL,aW-.2,{dy:24});enter(sR,aW-.1,{dy:24});count(sL.lastChild,aW,aW+.8,0,57,v=>Math.round(v));count(sR.lastChild,aW+.1,aW+.9,0,59,v=>Math.round(v));
  const cL=mk2(315,'cost per task','#41d39a'),cR=mk2(1185,'cost per task','#e08a66');cL.style.top='770px';cR.style.top='770px';enter(cL,bW-.2,{dy:24});enter(cR,bW-.1,{dy:24});
  count(cL.lastChild,bW,bW+1,0,1.01,v=>'$'+v.toFixed(2));count(cR.lastChild,bW+.1,bW+1.3,0,10.04,v=>'$'+v.toFixed(2));
  const src=lab(g,'Artificial Analysis, 25 Nov 2026',760,1000,'font:500 20px Inter;color:#5f6976;width:400px;text-align:center');fade(src,bW);push(.03)});
/* C: what the video covers: families, who is best, which to use */
seq('C',s(4).a-.3,{},g=>{const t=s(3).a,a1=W('s1',3,'family'),a2=W('s1',3,'best'),a3=W('s1',3,'should use');
  const P1=panel(g,{x:150,y:260,w:500,h:520,title:'families'}),P2=panel(g,{x:710,y:260,w:500,h:520,title:'who is best'}),P3=panel(g,{x:1270,y:260,w:500,h:520,title:'which to use'});
  enter(P1.el,a1-.6,{dy:30});enter(P2.el,a2-.4,{dy:30});enter(P3.el,a3-.4,{dy:30});
  ['fb','as','c','gk','wo','ki'].forEach((k,i)=>{const e=tile(P1.body,k,22+(i%3)*148,10+Math.floor(i/3)*176,130);e.style.boxShadow='none';enter(e,a1-.3+i*.08,{dy:18,snd:null})});
  [[65,'ant'],[62,'oai'],[62,'goo'],[60,'goo'],[59,'ant'],[57,'oai']].forEach(([v,l],i)=>{const b=mk(P2.body,'','',`position:absolute;left:22px;top:${22+i*62}px;height:34px;border-radius:7px;background:${LAB[l].c}`);on(t=>{b.style.width=(380*v/65*eio(prog(t,a2-.1+i*.08,a2+.6+i*.08)))+'px'})});
  ['Hard work','Building an app','Privacy'].forEach((w,i)=>{const r=mk(P3.body,'',`<span style="display:inline-block;width:40px;vertical-align:-6px">${CK(30,'#f2c14e')}</span>${w}`,`position:absolute;left:26px;top:${30+i*96}px;font:600 30px Inter;color:#eef1f5;white-space:nowrap`);enter(r,a3+.1+i*.25,{dy:16,snd:i?null:'pop'})});
  push(.03)});
/* D: checked on 25 Nov 2026, against each company's own pages */
seq('D',DUR,{},g=>{const t=s(4).a;
  const cal=mk(g,'mdcard',`<div style="font:600 30px JBM,monospace;color:#f2c14e;letter-spacing:.04em">NOV 2026</div><div style="font:700 190px/1 'Inter Display',Inter;color:#eef1f5;margin-top:6px">25</div><div class="mdcS">every price and score checked</div>`,'left:240px;top:300px;width:470px;text-align:center;padding:40px 30px');enter(cal,t-.2,{dy:34});
  const D=['platform.claude.com','developers.openai.com','ai.google.dev','docs.x.ai','about.fb.com','artificialanalysis.ai'];
  D.forEach((d,i)=>{const c=chip(g,`<span class="ck" style="width:30px;display:inline-block"></span>${d}`,840,250+i*92);c.style.fontSize='27px';c.style.height='66px';const ck=c.querySelector('.ck');const a=t+.5+i*.45;enter(c,a,{dy:18,snd:'tick'});on(tt=>{ck.innerHTML=tt>a+.25?CK(26,'#7fe0b4'):''})});
  push(.035)});
finish();
