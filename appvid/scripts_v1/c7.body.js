const s=i=>S('c7',i),w=(i,x,d)=>W('c7',i,x,d);
const LINK=(t='a link')=>SV(IC.link,40,CL,2)+`<span style="margin-left:14px">${t}</span>`;
chapter(7,'Put it online','A link you can send.',s(1).a-.35,8);
/* stuck inside the chat */
seq('A',s(3).a-.3,{src:'in the panel: the real app'},g=>{push(.03);
  const chat=mk(g,'card','','left:230px;top:210px;width:900px;height:640px;overflow:hidden');mk(chat,'tag','your chat','left:30px;top:22px;color:#9a968c');enter(chat,s(1).a-.2);
  [[0,170,0],[80,120,1],[150,170,0],[240,100,1],[310,170,0]].forEach(([y,wd,me])=>mk(chat,'','',`position:absolute;left:${me?232-wd:30}px;top:${y+80}px;width:${wd}px;height:${me?40:56}px;border-radius:12px;background:${me?'#3a3936':'#262523'};border:1px solid #45443f`));
  const ap=crop(chat,'f_mem4_1.jpg',150,0,1140,720,.52,264,74);ap.el.style.borderColor='#2a2f3a';ap.el.style.backgroundColor='#0e1116';ap.el.style.boxShadow='none';
  const lk=mk(g,'chip',LINK('https://…'),'left:1290px;top:480px;display:flex;align-items:center;font-size:40px;padding:20px 32px;border-color:#6a4a3e'),ar=mk(g,'','','position:absolute;left:1160px;top:490px');ar.innerHTML=SV('<path d="M3 12h17M14 6l6 6-6 6"/>',84,CL,1.8);fade(ar,s(2).a-.1);enter(lk,s(2).a+.15,{f:1})});
/* press Share */
seq('B1',s(4).a-.3,{src:'academy.claude.com  ·  the artifact toolbar in Anthropic’s own walkthrough'},g=>{push(.035);
  const cr=crop(g,'ac_bar.jpg',448,14,490,58,2.6,323,430);enter(cr.el,s(3).a-.2);hlc(cr,[[803,29,83,31]],w(3,'press Share')-.25,undefined,4);
  const pt=cr.pt(844,44),X=323+pt[0],Y=430+pt[1];cursor(g,[[s(3).a+.4,X+320,Y+300],[w(3,'press Share')+.2,X,Y+6],[s(4).a,X+10,Y+16]],[w(3,'press Share')+.25])});
/* who has access */
seq('B2',s(6).a-.3,{src:'support.claude.com  ·  Share artifacts (updated 20 Nov 2026)'},g=>{push(.025);
  const a=crop(g,'cl_share2.jpg',316,142,828,208,1.6,297,170),b=crop(g,'cl_share2.jpg',316,444,828,104,1.6,297,560);enter(a.el,s(4).a-.2);enter(b.el,w(4,'choose')-.35,{f:1});
  hlc(a,BX.cl_share2.who,s(4).a+.15,w(4,'choose')+.2);hlc(b,BX.cl_share2.plans,w(4,'Anyone')-.2);hlc(a,BX.cl_share2.copy,s(5).a-.05)});
/* two notes */
seq('C',s(9).a-.3,{src:'support.claude.com  ·  Share artifacts (updated 20 Nov 2026)'},g=>{push(.025);
  const badge=(n,y,at)=>{const e=mk(g,'','',`position:absolute;left:150px;top:${y}px;width:74px;height:74px;border-radius:50%;background:${CL};color:#fff;font:700 38px/74px 'Inter Display',Inter,sans-serif;text-align:center`);e.textContent=n;enter(e,at,{dy:16});return e};
  const R=rows(g,'cl_share.jpg',290,250,1.72,[[394,92.5]]);badge(1,292,s(6).a-.2);enter(R.el,s(7).a-.15,{f:1});R.col(521,102,s(7).a+.3);R.ring(572,61.5,32,w(7,'paid plan')-.1);
  badge(2,600,s(6).a+.05);const n=crop(g,'cl_share2.jpg',316,356,828,78,1.685,290,570);enter(n.el,s(8).a-.15,{f:1});hlc(n,BX.cl_share2.mobile,w(8,'change sharing')-.45)});
/* your own phone first */
seq('D',s(10).a-.3,{src:'the real app at laptop and phone size'},g=>{push(.03);PRELOAD.push('../real/f_mem4_1.jpg');
  const lap=mk(g,'dev','','left:170px;top:300px;width:760px;height:428px;background-image:url(../real/f_mem4_1.jpg)');enter(lap,s(9).a-.2);const ph=phone(g,'f_ph4.jpg',1290,110,860);enter(ph,s(9).a+.1,{f:1});const dk=mk(ph,'','','position:absolute;inset:0;background:#0b0d11');
  const lk=mk(g,'chip',LINK('https://…'),'left:0;top:470px;display:flex;align-items:center;font-size:36px;padding:17px 28px;border-color:#6a4a3e'),t1=w(9,'your own phone')-.5,op=w(9,'open it')-.15;cue('whoosh',t1);cue('pop',op);
  on(t=>{const v=eio(prog(t,t1,t1+.9));lk.style.opacity=prog(t,s(9).a+.2,s(9).a+.45)*(1-prog(t,op,op+.25));lk.style.left=lerp(420,1010,v)+'px';dk.style.opacity=1-eo(prog(t,op,op+.45))})});
/* who can open it */
seq('E1',s(12).a-.3,{src:'support.claude.com  ·  Share artifacts (updated 20 Nov 2026)'},g=>{push(.025);
  const a=crop(g,'cl_share3.jpg',316,142,828,180,1.6,297,150),b=crop(g,'cl_share4.jpg',316,322,828,154,1.6,297,520);enter(a.el,s(10).a-.2);hlc(a,BX.cl_share3.most,w(10,'for most apps')-.3);
  enter(b.el,s(11).a-.25,{f:1});hlc(b,BX.cl_share4.read,w(11,'change what')-.5);hlc(b,BX.cl_share4.nosign,w(11,'without signing in')-.25)});
seq('E2',s(14).a-.3,{},g=>{push(.03);
  const card=(x,n,ic,sub,tag,col,at,f)=>{const c=mk(g,'card',`<div style="position:absolute;left:0;right:0;top:54px;text-align:center">${SV(ic,110,CL)}</div><div class="t" style="left:0;right:0;top:206px;text-align:center;font-weight:650;font-size:38px;color:#f4f4f4">${n}</div><div class="sub" style="left:0;right:0;top:268px;text-align:center;font-size:26px">${sub}</div><div style="position:absolute;left:0;right:0;top:332px;text-align:center;font:650 30px Inter,sans-serif;color:${col}">${tag}</div>`,`left:${x}px;top:330px;width:400px;height:420px`);enter(c,at,{f});return c};
  card(230,'Habit tracker',IC.tick,'saves your data','for you',CL,s(12).a-.15,0);card(890,'Bill splitter',IC.split,'saves nothing','for anyone',GRN,w(13,'bill splitter')-.3,1);card(1320,'Quiz',IC.cards,'saves nothing','for anyone',GRN,w(13,'quiz')-.3,2)});
/* add to home screen */
seq('F',s(16).a-.3,{},g=>{push(.025);const ph=mk(g,'phone','','left:520px;top:86px;width:420px;height:908px;background-image:url(../real/f_ph4.jpg)');PRELOAD.push('../real/f_ph4.jpg');enter(ph,s(14).a-.2);mk(g,'tag','illustration of a phone’s browser menu','left:120px;top:150px;color:#77736a;width:330px;white-space:normal;line-height:1.5');
  const sh=mk(ph,'','','position:absolute;left:0;right:0;bottom:0;height:330px;background:#23262d;border-radius:26px 26px 0 0;border-top:1px solid #3a3f49'),t1=w(15,'find Add')-.55,t2=w(15,'its own icon')-.6;
  ['Copy link','Add to Home Screen','Find on page'].forEach((n,i)=>{const r=mk(sh,'','',`position:absolute;left:22px;right:22px;top:${34+i*88}px;height:72px;border-radius:16px;background:${i==1?'rgba(217,119,87,.2)':'#2c3038'};border:2px solid ${i==1?CL:'transparent'};color:#f1efe8;font:600 26px/68px Inter,sans-serif;padding-left:24px`);r.textContent=n});cue('whoosh',t1);
  const hs=mk(ph,'','','position:absolute;inset:0;background:linear-gradient(160deg,#27364a,#141b26)');const cols=['#5b7fb0','#6aa58a','#b9895a','#8b7fd6','#c46f7d','#5fa3b5','#a3a85c','#7d8796','#b57fc0','#6c8fd0','#c79a4f'];
  cols.forEach((c,i)=>mk(hs,'','',`position:absolute;left:${34+(i%4)*92}px;top:${90+Math.floor(i/4)*120}px;width:72px;height:72px;border-radius:19px;background:${c};opacity:.85`));
  const ic=mk(hs,'','',`position:absolute;left:${34+3*92}px;top:${90+2*120}px;width:72px;height:72px;border-radius:19px;background:${CL};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 0 rgba(217,119,87,.4)`);ic.innerHTML=SV(IC.check,44,'#fff',3);const il=mk(hs,'','',`position:absolute;left:${34+3*92-14}px;top:${90+2*120+78}px;width:100px;text-align:center;font:600 17px Inter,sans-serif;color:#fff`);il.textContent='Tally';cue('pop',t2+.5);
  on(t=>{const u=eo(prog(t,t1,t1+.45))*(1-prog(t,t2-.3,t2));sh.style.transform=`translateY(${(1-u)*340}px)`;hs.style.opacity=eo(prog(t,t2,t2+.4));const k=eback(prog(t,t2+.45,t2+.85));ic.style.transform=`scale(${k})`;il.style.opacity=prog(t,t2+.7,t2+.9);ic.style.boxShadow=`0 0 0 ${14*Math.sin(Math.PI*prog(t,t2+.8,t2+1.8))}px rgba(217,119,87,.35)`});
  [['open the link in the browser','Open the link'],['its menu  →  Add to Home Screen','find Add'],['its own icon, next to the real ones','its own icon']].forEach(([n,key],i)=>{const r=mk(g,'','',`position:absolute;left:1040px;top:${330+i*140}px;display:flex;align-items:center;gap:22px;font:600 36px Inter,sans-serif;color:#f1efe8;white-space:pre`);r.innerHTML=`<span style="width:58px;height:58px;border-radius:50%;background:${CL};color:#fff;font-weight:700;font-size:29px;display:flex;align-items:center;justify-content:center;flex:none">${i+1}</span>${n}`;enter(r,w(15,key)-.3,{f:i,dy:20})})});
/* the friend test */
seq('G',s(20).a-.3,{src:'on the phone: the real app'},g=>{push(.025);const ph=phone(g,'f_ph4.jpg',750,84,912);enter(ph,s(16).a-.2);
  const you=mk(g,'chip',SV(IC.user,40,'#cfcbc0')+'<span style="margin-left:14px">you</span><span style="margin-left:22px;padding:4px 16px;border-radius:14px;background:#33332f;color:#8d8a80;position:relative">…<span style="position:absolute;left:4px;right:4px;top:50%;height:3px;background:#e06c5f;border-radius:2px"></span></span>','left:250px;top:470px;display:flex;align-items:center;font-size:36px;padding:17px 28px');enter(you,w(17,'say nothing')-.4,{dy:16});
  const X=750,Y=84,Z=912/844,P=[[s(17).a+.3,X+300,Y+880],[s(17).b,X+200,Y+640],[w(18,'hesitate')-.4,X+95*Z,Y+432*Z],[s(18).b+.4,X+95*Z,Y+432*Z],[s(19).a+.5,X+330*Z,Y+150*Z],[s(19).b,X+330*Z,Y+150*Z]],fg=mk(g,'','','position:absolute;width:58px;height:58px;border-radius:50%;background:rgba(245,241,232,.5);border:3px solid #f5f1e8;z-index:40');
  on(t=>{let x=P[0][1],y=P[0][2];for(let i=0;i<P.length-1;i++)if(t>=P[i][0]){const u=eio(prog(t,P[i][0],P[i+1][0]));x=lerp(P[i][1],P[i+1][1],u);y=lerp(P[i][2],P[i+1][2],u)}fg.style.left=(x-29)+'px';fg.style.top=(y-29)+'px';fg.style.opacity=prog(t,P[0][0],P[0][0]+.2)});
  [[2,'make “add” easier to spot'],[4,'explain the number']].forEach(([k,txt],i)=>{const q=mk(g,'','',`position:absolute;left:${P[k][1]-34}px;top:${P[k][2]-34}px;width:68px;height:68px;border-radius:50%;border:4px solid #e9b44c;color:#e9b44c;font:700 34px/60px Inter,sans-serif;text-align:center;background:rgba(20,20,20,.75);z-index:41`),at=P[k][0]+.25;q.textContent='?';enter(q,at,{dy:0,f:i});
    const r=mk(g,'','',`position:absolute;left:1270px;top:${440+i*110}px;height:84px;padding:0 28px 0 18px;border-radius:18px;background:#242425;border:1.5px solid #3b3b3c;display:flex;align-items:center;font:600 31px Inter,sans-serif;color:#f2f2f2;white-space:pre`);r.innerHTML=`<span style="width:44px;height:44px;border-radius:50%;background:${CL};color:#fff;font-weight:700;font-size:23px;display:flex;align-items:center;justify-content:center;margin-right:16px">${i+1}</span>${txt}`;enter(r,s(19).a+.1+i*.45,{f:i,dy:18})});
  const tl=mk(g,'tag','your next list  (example)','left:1274px;top:392px');fade(tl,s(19).a-.1)});
/* one warning */
seq('H',DUR,{src:'bottom: support.claude.com  ·  Share artifacts (updated 20 Nov 2026)'},g=>{push(.025);
  const lk=mk(g,'chip',LINK('Anyone with the link'),'left:716px;top:150px;display:flex;align-items:center;font-size:40px;padding:20px 32px;border-color:#6a4a3e');enter(lk,s(20).a-.15);
  for(let i=0;i<15;i++){const e=mk(g,'','',`position:absolute;left:${372+(i%5)*250+((Math.floor(i/5))%2)*60}px;top:${300+Math.floor(i/5)*104}px`);e.innerHTML=SV(IC.user,76,i%4==0?'#cfcbc0':'#77736a',1.5);const at=w(21,'means anyone')-.35+i*.06;if(i%5==0)cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.3));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*16}px)`})}
  const pv=mk(g,'chip',SV(IC.lock,40,'#e9b44c',2)+'<span style="margin-left:14px">private things</span>','left:140px;top:150px;display:flex;align-items:center;font-size:36px;padding:19px 28px;border-color:#6b5a2e'),p0=w(21,'private')-.3;enter(pv,p0,{dy:16});
  on(t=>{const k=eio(prog(t,p0+.7,p0+1.3));pv.style.left=lerp(430,140,k)+'px'});
  const cr=crop(g,'cl_share5.jpg',316,170,828,124,1.6,297,690);enter(cr.el,s(22).a-.2,{dy:18,f:1});hlc(cr,BX.cl_share5.stop,w(22,'Only you')-.3)});
finish();
