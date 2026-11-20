const s=i=>S('c2',i),w=(i,x,d)=>W('c2',i,x,d);
chapter(2,'Pick a one-screen idea','Small enough to finish this week.',s(1).a-.35,8);
/* the idea is too big */
seq('A',s(4).a-.3,{},g=>{push(.025);
  const ph=mk(g,'','','position:absolute;left:300px;top:270px;width:270px;height:540px;border-radius:38px;border:4px solid #5d5b55'),pl=mk(g,'sub','one screen','left:285px;width:300px;top:832px;text-align:center');enter(ph,s(1).a-.25,{dy:20});fade(pl,s(1).a);
  const big=mk(g,'','',`position:absolute;border:3px dashed ${CL};border-radius:26px;background:rgba(217,119,87,.06)`),tg=mk(big,'tag','the idea','left:22px;top:16px'),lab=mk(big,'t','','left:36px;top:26px;font-size:42px;font-weight:650;color:#f4f4f4;transform-origin:0 0');
  const tb=w(1,'too big')-.55,a0=s(1).a+.2;cue('whoosh',tb-.1);cue('type',s(2).a-.1,s(2).a+.8);
  on(t=>{const p=eo(prog(t,a0,tb))*.999,u=eio(prog(t,tb,tb+1.1)),x=lerp(lerp(372,318,p),130,u),y=lerp(lerp(440,290,p),120,u),W=lerp(lerp(126,234,p),1660,u),H=lerp(lerp(200,500,p),830,u);
    big.style.left=x+'px';big.style.top=y+'px';big.style.width=W+'px';big.style.height=H+'px';big.style.opacity=prog(t,a0,a0+.3);tg.style.opacity=1-prog(t,s(2).a-.4,s(2).a-.1);lab.textContent=typed('“An app like Uber”',t,s(2).a-.1,s(2).a+.8);const m=1-eio(prog(t,s(3).a-.55,s(3).a-.05));lab.style.transform=`translate(${m*560}px,${m*300}px) scale(${1+m*1.1})`});
  [['maps',IC.pin,['GPS','routes','traffic'],'maps'],['payments',IC.card,['cards','refunds','receipts'],'payments'],['accounts',IC.user,['passwords','email','profiles'],'accounts'],['two kinds of user',IC.users,['riders','drivers'],'two different']].forEach(([n,ic,sub,key],i)=>{
    const x=690+(i%2)*520,y=300+Math.floor(i/2)*270,at=w(3,key)-.25,c=mk(g,'chip',SV(ic,40,CL)+`<span style="margin-left:16px">${n}</span>`,`left:${x}px;top:${y}px;display:flex;align-items:center;font-size:38px;padding:18px 30px`);enter(c,at,{f:i,dy:22});
    const row=mk(g,'','',`position:absolute;left:${x}px;top:${y+108}px;display:flex;gap:12px`);sub.forEach((q,j)=>{const e=mk(row,'chip',q,`position:relative;font-size:26px;padding:9px 18px;color:#aaa69c;background:#1f1f20;border-color:#333334`);enter(e,at+.3+j*.1,{dy:12,snd:null})})})});
/* the sticky-note test */
seq('B',s(9).a-.3,{},g=>{push(.03);
  const note=mk(g,'','','position:absolute;left:290px;top:210px;width:620px;height:620px;background:#ecdfa3;border-radius:6px 6px 44px 6px;box-shadow:0 40px 90px rgba(0,0,0,.55)');enter(note,s(4).a-.2,{pre:'rotate(-3deg) '});
  const P=[['M170 70h280a26 26 0 0 1 26 26v428a26 26 0 0 1-26 26H170a26 26 0 0 1-26-26V96a26 26 0 0 1 26-26z',0,.5],['M184 128h120',.5,.62]];
  [0,1,2].forEach(i=>{const y=206+i*96,a=.62+i*.12;P.push([`M214 ${y}m-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0`,a,a+.05],[`M256 ${y}h${120-i*18}`,a+.05,a+.09],[`M416 ${y-14}v28`,a+.09,a+.12])});P.push(['M188 478h170',.98,1.04],['M392 462h56v32h-56z',1.04,1.1]);
  note.innerHTML='<svg viewBox="0 0 620 620" width="620" height="620">'+P.map(p=>`<path d="${p[0]}" pathLength="1" fill="none" stroke="#3b3524" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')+'</svg>';
  const paths=[...note.querySelectorAll('path')],d0=s(5).a-.1,d1=s(5).b+.35;[0,.3,.55,.72,.9].forEach(k=>cue('tick',lerp(d0,d1,k)));on(t=>{const u=prog(t,d0,d1)*1.1;paths.forEach((e,i)=>{e.style.strokeDashoffset=1-prog(u,P[i][1],P[i][2])})});
  ['one screen','one job','no login'].forEach((n,i)=>{const at=s(6+i).a-.12,r=mk(g,'','',`position:absolute;left:1050px;top:${318+i*140}px;display:flex;align-items:center;gap:26px;font:650 54px 'Inter Display',Inter,sans-serif;color:#f4f4f4;white-space:pre`);
    r.innerHTML=`<span style="width:66px;height:66px;border-radius:50%;background:${CL};display:flex;align-items:center;justify-content:center">${SV(IC.check,38,'#fff',3)}</span>${n}`;enter(r,at,{f:i,dy:22})})});
/* three verbs */
seq('C',s(12).a-.3,{src:'left: the real app'},g=>{push(.03);
  const c=crop(g,'f_v1c.jpg',340,20,760,500,1.08,110,270);c.el.style.borderColor='#2a2f3a';c.el.style.backgroundColor='#0e1116';enter(c.el,s(9).a-.2);
  [0,1,2].forEach(i=>{const sl=mk(g,'','',`position:absolute;left:1060px;top:${300+i*150}px;width:${[190,170,236][i]}px;height:108px;border-radius:22px;border:2.5px dashed #47453f`);fade(sl,s(9).a+.5+i*.14)});
  const V3=[['add','Add',[380,432.4,680,54.4]],['tick','tick',[399,155.4,52,52]],['count','count',[990,146,60,66]]];
  V3.forEach(([n,key,r],i)=>{const at=w(10,key)-.2,e=mk(g,'chip',n,`left:1060px;top:${300+i*150}px;font:700 62px 'Inter Display',Inter,sans-serif;padding:16px 40px;border-radius:22px`);enter(e,at,{f:i});hlc(c,[r],at+.05,at+1.2+(i==2?1:0),5);
    on(t=>{const k=prog(t,at,at+.3)*(1-prog(t,at+.9,at+1.3));e.style.borderColor=k>.3?CL:'#3b3b3c'})});
  ['share','pay','log in','chat','search','rate','notify'].forEach((n,i)=>{const e=mk(g,'chip',n,`left:${1390+(i%2)*200}px;top:${300+Math.floor(i/2)*112+(i%2)*40}px;font-size:32px;color:#aaa69c;background:#1f1f20;border-color:#333334`);enter(e,s(11).a-.05+i*.13,{dy:14,f:i})});
  for(let i=0;i<10;i++){const e=mk(g,'','',`position:absolute;left:${1060+i*76}px;top:800px;width:50px;height:88px;border-radius:10px;border:3px solid ${i<1?CL:'#5d5b55'}`);const at=w(11,'ten apps')-.4+i*.07;if(i%3==0)cue('tick',at);on(t=>{const u=eo(prog(t,at,at+.25));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*14}px)`})}});
/* good first apps */
seq('D',s(18).a-.3,{},g=>{push(.03);
  [['Habit tracker',IC.tick,'add · tick · count'],['Bill splitter',IC.split,'enter · split · total'],['Workout timer',IC.timer,'set · start · rest'],['Packing list',IC.list,'add · pack · reset'],['Flashcard quiz',IC.cards,'flip · answer · score']].forEach(([n,ic,v],i)=>{const x=104+i*348,at=s(13+i).a-.15;
    const sl=mk(g,'','',`position:absolute;left:${x}px;top:330px;width:320px;height:400px;border-radius:26px;border:2.5px dashed #47453f`);fade(sl,s(12).a-.25+i*.1,{out:at});
    const c=mk(g,'card',`<div style="position:absolute;left:0;right:0;top:54px;text-align:center">${SV(ic,104,CL)}</div><div class="t" style="left:0;right:0;top:206px;text-align:center;font-weight:650;font-size:37px;color:#f4f4f4">${n}</div><div class="sub" style="left:0;right:0;top:272px;text-align:center;font-size:25px">${v}</div><div style="position:absolute;left:110px;right:110px;top:336px;height:6px;border-radius:3px;background:#34342f"></div>`,`left:${x}px;top:330px;width:320px;height:400px`);enter(c,at,{f:i})})});
/* four things for later */
seq('E',s(21).a-.3,{},g=>{push(.03);
  const ph=mk(g,'','','position:absolute;left:230px;top:250px;width:300px;height:590px;border-radius:40px;border:4px solid #5d5b55'),m=mini(ph,24,60,244,{n:3,on:[0]}),pl=mk(g,'sub','first app','left:230px;width:300px;top:862px;text-align:center');enter(ph,s(18).a-.2,{dy:20});fade(pl,s(18).a+.1);
  const tray=mk(g,'','','position:absolute;left:1150px;top:230px;width:600px;height:640px;border-radius:30px;border:3px dashed #56544e;background:rgba(255,255,255,.015)'),tl=mk(tray,'tag','later','left:34px;top:24px;color:#aaa69c'),t2=mk(tray,'tag','version two',`left:34px;top:24px`);fade(tray,s(18).a);
  [['logins',IC.lock,'logins'],['payments',IC.card,'payments'],['notifications',IC.bell,'notifications'],['two people at once',IC.users,'two people']].forEach(([n,ic,key],i)=>{const at=w(18,key)-.25,e=mk(g,'chip',SV(ic,38,'#cfcbc0')+`<span style="margin-left:16px">${n}</span>`,`left:0;top:0;display:flex;align-items:center;font-size:36px;padding:17px 28px`),dot=mk(e,'','',`position:absolute;right:-9px;top:-9px;width:22px;height:22px;border-radius:50%;background:${GRN};border:3px solid #1a1917`);
    cue('pop',at,i);cue('whoosh',at+.5);on(t=>{const u=eo(prog(t,at,at+.3)),v=eio(prog(t,at+.55,at+1.15));e.style.opacity=u;e.style.left=lerp(640,1196,v)+'px';e.style.top=lerp(300+i*120,312+i*132,v)+'px';e.style.transform=`scale(${lerp(.9,1,u)})`;dot.style.opacity=eo(prog(t,s(19).a+i*.1,s(19).a+.25+i*.1))})});cue('tick',s(19).a);
  on(t=>{const k=eo(prog(t,s(20).a,s(20).a+.5));tl.style.opacity=1-k;t2.style.opacity=k;ph.style.borderColor=`rgb(${lerp(93,217,k)},${lerp(91,119,k)},${lerp(85,87,k)})`;ph.style.boxShadow=`0 0 0 ${10*k}px rgba(217,119,87,.14)`})});
/* something you'd use this week */
seq('F',s(24).a-.3,{},g=>{push(.03);const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],used=[0,1,2,4,5];
  D.forEach((d,i)=>{const x=232+i*210,c=mk(g,'card','',`left:${x}px;top:290px;width:192px;height:290px;border-radius:22px`);mk(c,'sub',d,'left:0;right:0;top:24px;text-align:center;font-size:30px');enter(c,s(21).a-.2+i*.07,{dy:18,snd:i?null:'pop'});
    const k=used.indexOf(i);if(k>=0){const at=w(22,'use this week')-.35+k*.16,dot=mk(c,'','',`position:absolute;left:48px;top:98px;width:96px;height:96px;border-radius:50%;background:${CL};display:flex;align-items:center;justify-content:center`);dot.innerHTML=SV(IC.check,52,'#fff',3);cue('tick',at);
      const tt=w(23,'test properly')-.2+k*.14,ok=mk(c,'','',`position:absolute;left:0;right:0;top:222px;text-align:center;font:600 26px Inter,sans-serif;color:${GRN}`);ok.textContent='tested';
      on(t=>{const u=eo(prog(t,at,at+.3));dot.style.opacity=u;dot.style.transform=`translateY(${(1-u)*-40}px) scale(${lerp(.6,1,u)})`;ok.style.opacity=eo(prog(t,tt,tt+.3))})}});
  const you=mk(g,'chip',SV(IC.search,40,CL)+'<span style="margin-left:16px">the tester: you</span>','left:232px;top:660px;display:flex;align-items:center;font-size:38px;padding:19px 30px');enter(you,s(23).a-.1,{dy:18})});
/* we're building the habit tracker */
seq('G',DUR,{src:'the real app'},g=>{push(.03);
  const c=mk(g,'card',`<div style="position:absolute;left:0;right:0;top:64px;text-align:center">${SV(IC.tick,130,CL)}</div><div class="t" style="left:0;right:0;top:246px;text-align:center;font-weight:650;font-size:44px;color:#f4f4f4">Habit tracker</div><div class="sub" style="left:0;right:0;top:322px;text-align:center;font-size:29px">add · tick · count</div>`,'left:170px;top:320px;width:420px;height:440px');enter(c,s(24).a-.2);
  const r=crop(g,'f_dev_lap.jpg',150,0,1140,641,.92,740,245);r.el.style.borderColor='#2a2f3a';r.el.style.backgroundColor='#0e1116';enter(r.el,s(24).a+.15,{f:1})});
finish();
