const s=i=>S('c5',i),w=(i,x,d)=>W('c5',i,x,d);
chapter(5,'Files, photos and the web','Give Claude more to work with',s(1).a-.25,9);
const PDFI=`<svg width="64" height="80" viewBox="0 0 64 80"><path d="M6 2h36l20 20v52a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="#fff" stroke="#cfccc2" stroke-width="2"/><path d="M42 2v20h20" fill="#f0eee6" stroke="#cfccc2" stroke-width="2"/><rect x="10" y="48" width="34" height="16" rx="3" fill="#d4513b"/><text x="27" y="60" font-family="Inter" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">PDF</text></svg>`;
/* A: drop a long PDF in */
seq('A',s(5).a-.25,{light:1},g=>{push(.015);const t0=s(1).a-.25,k1=w(2,'plus')-.3,k2=w(2,'drag')-.2,drop=s(2).b+.1,q=s(4).a+.3,send=s(4).b+.2;
  const A=capp(g,{recents:['Job offer','Birthday dinner','Heater email'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  const pl=A.at('plus',k1);kmenu(A,[['clip','Add files or photos'],['cam','Take a screenshot'],['proj','Add to project']],k1+.25,k2-.1,{sel:[[0,k1+.6]]});
  const f=mk(g,'',PDFI+'<div style="font:600 19px Inter;color:#f1efe8;margin-top:8px;text-align:center">Inspection report.pdf</div>','position:absolute;width:240px;display:flex;flex-direction:column;align-items:center;z-index:9');
  const dz=mk(A.main,'kdrop','Drop files here to add them to the chat','z-index:6');on(t=>{dz.style.opacity=(t>=k2+.6&&t<drop+.2)?eo(prog(t,k2+.6,k2+.8))*(1-prog(t,drop,drop+.2)):0});
  on(t=>{const u=eio(prog(t,k2,drop));f.style.left=lerp(1700,1050,u)+'px';f.style.top=lerp(1000,480,u)+'px';f.style.opacity=prog(t,k2-.1,k2+.1)*(1-prog(t,drop,drop+.15));f.style.transform=`rotate(${lerp(8,-3,u)}deg) scale(${lerp(1,.9,u)})`});
  cursor(g,[[t0+.2,1000,700],[k1-.1,pl[0],pl[1]],[k2-.2,1500,960],[k2,1712,1010],[drop,1062,490],[drop+.6,1100,560]],[k1]);cue('pop',drop);
  A.say('What are the five things I actually need to know, and is there anything I should worry about?',q,send-.15,send,{files:[A.file('Inspection report','PDF','40 pages')],filesAt:drop});
  A.reply('# The five things that matter\n1. The roof needs repairs within two years (page 12).\n2. Hot water system is near the end of its life.\n3. Two windows don’t lock properly.\n4. Minor damp in the laundry, no structural damage.\n5. Wiring was updated in 2019, which is good news.\n**Worth worrying about:** the roof. Get a quote before you make an offer.',send+.5,{dur:2.4})});
/* B: photos */
seq('B',s(7).a-.25,{},g=>{push(.025);const t0=s(5).a-.2,K=[w(6,'letter'),w(6,'whiteboard'),w(6,'menu'),w(6,'error')];
  const ph=(x,y,r,html,bg)=>{const e=mk(g,'','',`position:absolute;left:${x}px;top:${y}px;width:400px;height:300px;background:#fff;padding:14px 14px 46px;box-shadow:0 30px 70px rgba(0,0,0,.6);transform:rotate(${r}deg)`);const i=mk(e,'',html,`width:100%;height:100%;background:${bg};overflow:hidden;position:relative`);return e};
  const P=[ph(170,190,-5,'<div style="padding:22px 26px;font:400 15px/1.5 Inter;color:#333"><b style="font:700 20px Inter">FINAL NOTICE</b><br>Account 4471-02<br><br>Your payment of <b>$212.40</b> is overdue. If we do not receive payment within 14 days, a late fee may apply and your account may be referred for collection.</div>','#f7f5ef'),
    ph(610,150,3,'<svg width="372" height="240" viewBox="0 0 372 240"><rect x="20" y="30" width="90" height="50" rx="8" fill="none" stroke="#2d6fd1" stroke-width="3"/><rect x="150" y="30" width="90" height="50" rx="8" fill="none" stroke="#2d6fd1" stroke-width="3"/><rect x="270" y="120" width="80" height="50" rx="8" fill="none" stroke="#d1372d" stroke-width="3"/><path d="M110 55h40M240 55c30 0 60 20 70 65" fill="none" stroke="#222" stroke-width="3"/><path d="M30 200c40-20 80 10 120-5s60-30 110 0" fill="none" stroke="#2f9a4f" stroke-width="3"/><text x="34" y="62" font-family="Inter" font-size="15" fill="#2d6fd1">Q3 plan</text><text x="160" y="62" font-family="Inter" font-size="15" fill="#2d6fd1">launch?</text><text x="282" y="150" font-family="Inter" font-size="15" fill="#d1372d">budget!!</text></svg>','#fbfbf8'),
    ph(1060,200,-2,'<div style="padding:20px 26px;font:400 italic 17px/1.7 Newsreader,serif;color:#3a2a1c;text-align:center"><b style="font:600 24px Newsreader;font-style:normal">Carte du jour</b><br>Velouté de potimarron<br>Magret de canard, sauce aux cerises<br>Gratin dauphinois<br>Île flottante</div>','#f3ead6'),
    ph(1450,170,5,'<div style="margin:40px 26px;background:#fff;border:1px solid #bbb;box-shadow:0 6px 18px rgba(0,0,0,.2);font:400 15px/1.5 Inter;color:#222"><div style="background:#e9e9e9;padding:6px 10px;font-weight:600">Error</div><div style="padding:14px">The file could not be saved because the disk is full or write-protected. (Code 0x80070070)</div><div style="text-align:right;padding:0 12px 12px"><span style="border:1px solid #888;padding:3px 18px">OK</span></div></div>','#3a6ea5')];
  P.forEach((e,i)=>enter(e,K[i]-.25,{dy:60,pre:''}));
  const q=mk(g,'kuser','',`position:absolute;left:760px;top:640px;font-size:30px;padding:20px 30px;box-shadow:0 30px 80px rgba(0,0,0,.5)`);q.textContent='What does this mean?';enter(q,w(6,'ask what')-.2,{dy:20})});
/* C: a spreadsheet */
seq('C',s(9).a-.25,{light:1},g=>{push(.015);const t0=s(7).a-.2,send=s(7).b+.2;
  const A=capp(g,{recents:['Inspection report','Job offer','Birthday dinner'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  A.say('Where is my money going? Anything unusual?',t0+.2,send-.15,send,{files:[A.file('Spending 2026','XLSX','12 months')],filesAt:t0+.1});
  const R=A.reply('Your three biggest costs are **rent**, **groceries** and **eating out**. One thing stands out: a **$340 charge on 12 March** from a subscription you don’t use anywhere else.',s(8).a,{dur:1.3});
  const ch=A.item('kcard','',s(8).a+1.4,.3);ch.style.cssText+=';position:relative;height:250px;padding:22px 28px;margin-top:8px';const D=[['Rent',1],['Groceries',.42],['Eating out',.31],['Transport',.18],['Subscriptions',.12]];
  D.forEach(([n,v],i)=>{const r=mk(ch,'',`<span style="width:170px;font:500 19px Inter;color:#3d3c38">${n}</span><span class="bb" style="height:22px;border-radius:6px;background:${i===4?CL:'#3d3c38'}"></span>`,'display:flex;align-items:center;gap:14px;height:42px');const bb=r.querySelector('.bb');on(t=>{bb.style.width=(560*v*eio(prog(t,w(8,'chart')-.1+i*.08,w(8,'chart')+.5+i*.08)))+'px'})})});
/* D: say what you want from the file */
seq('D',s(14).a-.25,{light:1},g=>{push(.015);const t0=s(9).a-.2,k1=s(11).a,k2=s(12).a,send=s(13).a+.6;
  const A=capp(g,{recents:['Spending 2026','Inspection report','Job offer'],title:'Lease'});
  A.say('Summarise this.',s(10).a,s(10).a+.5,k1-.1,{files:[A.file('Lease agreement','PDF','18 pages')],filesAt:s(10).a-.2});
  A.reply('This is a 12-month residential lease starting 1 December, at $620 a week, with a four-week bond and standard terms for repairs, pets and ending the lease early.',k1+.2,{dur:1});
  A.say('I’m signing this lease on Friday. What should I push back on?',k2-.1,s(13).a+.4,send);
  A.reply('# Push back on these three\n1. **Clause 14:** you pay for all repairs under $500. That’s usually the landlord’s job.\n2. **Clause 9:** a $400 fee if you leave early, on top of the usual costs.\n3. **Clause 21:** inspections with 24 hours’ notice. Ask for the standard seven days.',send+.4,{dur:2})});
/* E: the web */
seq('E',s(20).a-.25,{light:1},g=>{push(.015);const t0=s(14).a-.2,k1=s(15).a,send=k1+1.6,K=[16,17,18,19].map(i=>s(i).a);
  const A=capp(g,{recents:['Lease','Spending 2026','Inspection report'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  A.say('Is it going to rain in Melbourne this weekend?',k1-.1,send-.15,send);A.think(send+.2,s(19).b+.3,'Searching the web',{steps:[['Searching the web',0],['Reading 9 pages',send+1.6],['Reading 14 pages',K[2]]]});
  const L=[["Today’s news",'globe'],['Prices','research'],['Opening hours','sched'],['The latest version of something','refresh']];
  L.forEach(([x,ic],i)=>{const c=mk(g,'kchip',SV(KI[ic]||IC[ic],24,CL,2)+x,`left:${[560,900,560,900][i]}px;top:${[420,420,520,520][i]}px;height:62px;font-size:24px;z-index:7;box-shadow:0 16px 40px rgba(0,0,0,.18)`);enter(c,K[i]-.1,{dy:16,out:s(19).b+.3})})});
seq('E2',s(22).a-.25,{light:1},g=>{push(.015);const t0=s(20).a-.2,k2=s(21).a;const bw=pg(g,'cl_web.jpg',1400);const B=BX.cl_web;
  const P=mk(g,'','','position:absolute;inset:0');on(t=>{P.style.opacity=1});cam(bw,[[t0-.2,V(260,180,900)],[k2-.1,V(260,200,900)]]);hl(bw,B.none,w(20,'no switch')-.3,k2-.2);
  const A=capp(g,{recents:['Weekend weather','Lease','Spending 2026'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);on(t=>{const u=eo(prog(t,k2-.1,k2+.3));A.win.style.opacity=u;A.win.style.transform=`translateY(${(1-u)*30}px)`});
  const pl=A.at('plus',k2);kmenu(A,[['clip','Add files or photos'],['cam','Take a screenshot'],'-',['globe','Web search',0,'<span class="ktog wsx"><i></i></span>'],['research','Research']],k2+.6,undefined,{sel:[[3,k2+1.1]]});
  cursor(g,[[k2+.1,1100,700],[k2+.5,pl[0],pl[1]],[k2+1.1,pl[0]+250,pl[1]-170]],[k2+.5,k2+1.2]);
  on(t=>{const tg=A.win.querySelector('.wsx');if(!tg)return;const on_=t>=k2+1.25;tg.style.background=on_?CL:'#d6d3c9';tg.firstChild.style.left=(on_?21:3)+'px'})});
/* F: sources */
seq('F',s(25).a-.25,{light:1},g=>{push(.015);const t0=s(22).a-.2,k2=s(23).a;
  const A=capp(g,{recents:['Weekend weather','Lease','Spending 2026'],title:'Weekend weather'});A.sent('Is it going to rain in Melbourne this weekend?',-1);
  const R=A.reply('Saturday looks dry and mild, around 24 degrees. [src:bom.gov.au|#2f5f8f] Showers are likely from Sunday afternoon, so plan anything outdoors for Saturday. [src:weatherzone.com.au|#c99a2e]',t0+.1,{dur:1.3});
  const sp=mk(A.win,'kcard','<div style="font:600 22px Inter;margin-bottom:14px">Sources</div>'+[['bom.gov.au','Melbourne forecast'],['weatherzone.com.au','Melbourne 7-day forecast']].map(([d,x])=>`<div style="padding:12px 0;border-top:1.5px solid #eceade"><div style="font:500 16px Inter;color:#8b887f">${d}</div><div style="font:500 21px Inter;color:#1f1e1c">${x}</div></div>`).join(''),'right:40px;top:300px;width:430px;padding:22px 26px;z-index:6;box-shadow:0 24px 60px rgba(0,0,0,.16)');
  enter(sp,k2+.3,{dy:20});cursor(g,[[t0+.6,1300,800],[k2-.1,720,290],[k2+.8,1500,520]],[k2]);on(t=>{R.querySelectorAll('.ksrc').forEach((e,i)=>{const k=Math.sin(Math.PI*prog(t,k2+i*.12,k2+.5+i*.12));e.style.boxShadow=`0 0 0 ${4*k}px rgba(217,119,87,.4)`})})});
/* G: research */
seq('G',s(29).a-.25,{light:1},g=>{push(.015);const t0=s(25).a-.2,send=s(26).b+.2,k3=s(27).a,k4=s(28).a;
  const A=capp(g,{recents:['Weekend weather','Lease','Spending 2026'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  A.say('Compare the five best-reviewed robot vacuums under $300, check current prices, and tell me which one fits a small flat with a dog.',s(26).a-.1,send-.2,send);
  A.think(send+.2,k4+.4,'Researching',{count:[0,46],steps:[['Researching',0],['Reading reviews',send+1],['Checking current prices',k3+.8],['Comparing',k4-.3]]});
  const clk=mk(A.win,'kchip',SV(KI.sched,24,CL,2)+'<b>0 min</b>','right:40px;top:90px;z-index:6;height:54px');enter(clk,send+.4,{dy:12});count(clk.querySelector('b'),send+.4,k4+.3,0,6,v=>Math.round(v)+' min');
  A.reply('# My pick: the Mira S2\n- Best rated for pet hair in three reviews, and quiet enough for a flat\n- $279 at two stores today\n- Small bin, so empty it daily with a dog',k4+.5,{dur:1.2})});
/* H: what not to upload */
seq('H',DUR,{light:1},g=>{push(.015);const t0=s(29).a-.2,k1=s(30).a,K=[32,33,34].map(i=>s(i).a);
  const A=capp(g,{recents:['Robot vacuums','Weekend weather','Lease'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);
  const box=A.at('box',k1);const F=[['passwords.txt','TXT'],['Bank card','PHOTO'],['My friend’s medical letter','PDF']];
  F.forEach(([n,k],i)=>{const e=mk(g,'','',`position:absolute;z-index:8`);e.innerHTML=A.file(n,k);const x0=[1300,1450,1600][i],y0=[230,430,630][i],at=K[i]-.2;
    const xx=mk(e,'',XX(40,'#fff'),`position:absolute;right:-14px;top:-14px;width:52px;height:52px;border-radius:50%;background:#d4513b;display:flex;align-items:center;justify-content:center`);
    on(t=>{const u=eio(prog(t,at,at+.5)),back=eio(prog(t,at+.75,at+1.1));e.style.opacity=prog(t,at-.1,at+.1);e.style.left=lerp(x0,box[0]-110+i*30,u*(1-back*.55))+'px';e.style.top=lerp(y0,box[1]-160,u*(1-back*.55))+'px';e.style.transform=`rotate(${(i-1)*4}deg) scale(${lerp(1,.94,back)})`;xx.style.opacity=prog(t,at+.55,at+.65);xx.style.transform=`scale(${lerp(1.6,1,eo(prog(t,at+.55,at+.8)))})`});cue('tick',at+.6)});
  const lk=mk(A.win,'kcard',SV(IC.lock,26,CL,2)+'<span>Anything you upload is sent to Claude to read</span>','left:50%;top:120px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:16px 24px;font:500 22px Inter;color:#1f1e1c;z-index:6;white-space:nowrap');enter(lk,k1,{dy:14})});
finish();
