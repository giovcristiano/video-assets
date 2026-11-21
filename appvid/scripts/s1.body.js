const s=i=>S('s1',i),w=(i,x,d)=>W('s1',i,x,d);
/* this is an app */
seq('S1',s(3).a-.3,{src:'the real app, running live'},g=>{push(.02);
  const L=liveApp(g,{x:110,y:100,w:1280,h:880,vw:1040,v:4,data:DEMO});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';
  L.tick(0,w(2,'tick')+.3).tick(4,w(2,'counts')+.4).hl('.habit:first-child .streak',w(2,'counts')+.1,s(2).b+.3,{pad:8});
  const P=liveApp(g,{x:1470,y:128,w:380,h:824,vw:390,v:4,data:DEMO,r:'42px'});P.wrap.style.boxShadow='0 0 0 9px #fbfaf8,0 0 0 10.5px #d9d6cc,0 50px 120px rgba(0,0,0,.7)';
  const pa=w(1,'phone')-.4;cue('whoosh',pa);on(t=>{const u=eo(prog(t,pa,pa+.6));P.wrap.style.transform=`translateX(${(1-u)*520}px)`;P.wrap.style.opacity=u;const k=eio(prog(t,pa,pa+.6));L.wrap.style.transform=`translateX(${(1-k)*210}px)`})});
/* four messages, no hand-written code */
seq('S2',s(5).a-.3,{src:'the real app and its real code  ·  the four messages appear in full later'},g=>{push(.02);const W=workspace(g,{app:{data:DEMO},ph:'Reply…'});
  const cv=mk(g,'','',`position:absolute;left:${W.px+1.5}px;top:${W.y+63}px;width:${W.pw-3}px;height:${W.h-64.5}px;background:#12100e;border-radius:0 0 22px 22px;overflow:hidden`),cd=mk(cv,'code','','left:44px;top:26px;right:20px;font-size:23px;line-height:1.62');cd.textContent=CODE+'\n'+CODE;
  const zc=mk(g,'kcap','<b style="font-size:34px;color:'+CL+';margin-right:4px">0</b>lines typed by a person',`left:${W.px+W.pw-470}px;top:${W.y+W.h-120}px;font-size:28px;z-index:6`);enter(zc,s(3).a+.5,{dy:14,out:s(4).a-.15});
  const m0=w(4,'four messages')-.5;on(t=>{cd.style.transform=`translateY(${-460*prog(t,s(3).a-.3,s(4).a+.4)}px)`;const k=eo(prog(t,s(4).a-.2,s(4).a+.3));cv.style.opacity=1-k});
  ['Just me, on my phone and my laptop. I can add a habit. I can tick it off…','One: show the last seven days as dots. Two: … Three: let me delete a habit.','I ticked Walk at eight a.m. Yesterday’s dot filled in. I’m in Melbourne.','Save my habits and my ticks, so they’re still here when I come back.'].forEach((m,i)=>{W.C.sent(m,m0+i*.42,{fs:21});W.C.reply(['Built it.','Added all three.','Fixed.','Saved.'][i],m0+i*.42+.2,{dur:.1,quiet:1})});
  [1,2,3,4].forEach((n,i)=>{const e=mk(g,'','',`position:absolute;left:${W.px+60+i*84}px;top:${W.y-74}px;width:60px;height:60px;border-radius:50%;background:${CL};color:#fff;font:700 30px/60px 'Inter Display',Inter,sans-serif;text-align:center`);e.textContent=n;enter(e,m0+i*.42,{dy:14,snd:null})});
  const ml=mk(g,'sub','messages','left:'+(W.px+410)+'px;top:'+(W.y-62)+'px;font-size:30px;color:#cfcbc0');fade(ml,m0+1.4);W.L.tick(0,s(4).b+.2)});
/* the next ten minutes, in fast forward */
seq('S3',s(7).a-.3,{src:'a fast-forward of what the next 10 minutes cover  ·  the app is the real one'},g=>{push(.015);const k1=w(6,'pick an idea'),k2=w(6,'first message'),k3=w(6,'fix what'),k4=w(6,'remember'),k5=w(6,'put it online'),k6=w(6,'send to anyone'),t0=s(5).a-.2;
  const W=workspace(g,{y:150,h:834,v:1,ph:'Describe what you want…'});W.L.seed([['Walk 20 minutes',1],['Read 10 pages',0]]);
  const hold=mk(g,'sub','nothing built yet',`left:${W.px}px;width:${W.pw}px;top:${W.y+400}px;text-align:center;font-size:30px`);on(t=>{const u=eo(prog(t,k2+.85,k2+1.2));W.L.wrap.style.opacity=u;hold.style.opacity=(1-u)*prog(t,t0,t0+.4)});
  /* the steps, as a strip along the top */
  const ST=['an idea','the first message','fixes','memory','a link'],K=[k1,k2,k3,k4,k5],bar=mk(g,'','','position:absolute;left:70px;top:58px;width:1780px;height:60px');
  ST.forEach((n,i)=>{const e=mk(bar,'','',`position:absolute;left:${i*300}px;top:0;height:60px;display:flex;align-items:center;gap:14px;font:600 27px Inter,sans-serif;color:#f1efe8;white-space:pre`);e.innerHTML=`<span style="width:44px;height:44px;border-radius:50%;border:2.5px solid #4b4a46;display:flex;align-items:center;justify-content:center;font-size:21px">${i+1}</span>${n}`;const b=e.firstChild;cue('pop',K[i]-.15,i);
    on(t=>{const v=eo(prog(t,t0+i*.09,t0+.4+i*.09)),k=eo(prog(t,K[i]-.15,K[i]+.2));e.style.opacity=v*(.34+.66*k);b.style.background=k>.5?CL:'transparent';b.style.borderColor=k>.5?CL:'#4b4a46';b.style.transform=`scale(${1+.22*Math.sin(Math.PI*prog(t,K[i]-.15,K[i]+.3))})`})});
  const tm=mk(bar,'','',`position:absolute;right:0;top:0;height:60px;display:flex;align-items:center;font:600 27px Inter,sans-serif;color:#9a968c;white-space:pre`);tm.innerHTML=`<b style="color:${CL};font-size:38px;margin-right:10px">10</b>minutes`;enter(tm,w(5,'ten')-.3,{dy:-12});
  /* 1 an idea */
  const n=sticky(g,214,196,300,-4,TRACKER,k1-.1,k1+1.0);stickIn(n,k1-.3,{dy:-30,out:k3-.3});
  /* 2 the first message -> the app */
  W.C.say('Just me, on my phone and my laptop. I can add a habit. I can tick it off for today…',k2-.35,k2+.45,k2+.6).reply('Here it is.',k2+.95,{dur:.1,chip:'Habit tracker'});
  /* 3 fixes */
  W.C.sent('Three changes: dots, a total, delete.',k3-.1).reply('Done.',k3+.25,{dur:.1,quiet:1});W.L.ver(k3+.3,2,[['Walk 20 minutes',1],['Read 10 pages',0]]).tick(1,k3+1.05);
  /* 4 memory */
  W.C.sent('Save my habits and my ticks.',k4-.1).reply('Saved.',k4+.2,{dur:.1,quiet:1});W.L.ver(k4+.25,4,[['Walk 20 minutes',1],['Read 10 pages',1]]).reload(k4+1.0);keys(g,['⌘','R'],W.px+W.pw/2-90,W.y+W.h-190,k4+.95,{at:k4+.4,out:k5-.2}).forEach(k=>k.style.zIndex=12);
  /* 5 a link */
  btnPulse(W.P.btn('share'),k5-.05);const sp=sharePop(g,W.px+W.pw-392,W.y+74,k5+.2,k5+.75);const lk=mk(g,'chip',SV(IC.link,34,CL,2)+'<span style="margin-left:12px">link copied</span>',`left:${W.px+W.pw-392}px;top:${W.y+268}px;display:flex;align-items:center;font-size:28px;padding:14px 22px;border-color:#6a4a3e;z-index:26`);enter(lk,k6-.35,{dy:-12})});
/* not code: knowing what you want */
seq('S4',s(10).a-.35,{},g=>{push(.035);
  const code=mk(g,'card','','left:150px;top:230px;width:740px;height:600px;overflow:hidden'),cd=mk(code,'code','','left:36px;top:30px;right:10px');cd.textContent=CODE;enter(code,s(7).a-.15);
  const box=mk(g,'cbox','<span class="plus">+</span><span class="ph">What do you want to build?</span><span class="ccar"></span><span class="send">'+ARROW+'</span>');
  box.style.cssText+=';left:950px;top:455px;width:850px;margin:0;transform-origin:0 50%;font-size:44px';const car=box.querySelector('.ccar');cue('pop',s(8).a-.1);cue('tick',s(9).a+.2);
  on(t=>{const k=eo(prog(t,s(7).b-.3,s(8).a+.2)),bi=eo(prog(t,s(8).a-.15,s(8).a+.3)),h=eo(prog(t,s(9).a+.1,s(9).a+.6));code.style.opacity=code.style.opacity*(1-.72*k);code.style.filter=`blur(${2.5*k}px)`;
    box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*18}px)`;box.style.boxShadow=`0 0 0 ${6*h}px rgba(217,119,87,${.3*h})`;box.style.borderColor=h>.4?CL:'#4b4a46';car.style.opacity=blink(t,t>s(8).a)})});
chapter(1,'What you need','A browser, an account and an idea.',s(11).a-.35,8);
/* two things */
seq('S5',s(13).a-.3,{src:'chat: illustration  ·  right: the real app'},g=>{push(.02);const W=workspace(g,{y:130,h:820,x:110,app:{data:DEMO}});W.C.sent('Just me, on my phone and my laptop. I can add a habit…',-9,{fs:21}).reply('Here it is.',-9,{dur:.01,chip:'Habit tracker',quiet:1});
  const a1=w(12,'web browser')-.35,a2=w(12,'an account')-.3,a3=w(12,'show you')-.25;
  const fr=(x,y,wd,h,at,n,lab,side)=>{const f=mk(g,'','',`position:absolute;left:${x}px;top:${y}px;width:${wd}px;height:${h}px;border-radius:30px;border:3.5px dashed ${CL};z-index:8`),b=mk(g,'kcap',`<b style="width:42px;height:42px;border-radius:50%;background:${CL};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:24px;margin-right:2px">${n}</b>${lab}`,`${side}px;top:${y-34}px;font-size:28px;z-index:9`);
    cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.4));f.style.opacity=u;f.style.transform=`scale(${lerp(1.04,1,u)})`;b.style.opacity=u;b.style.transform=`translateY(${(1-u)*12}px)`});return f};
  const f1=fr(84,104,1752,872,a1,1,'a web browser','left:1460'),f2=fr(98,118,624,844,a2,2,'an AI account','left:150'),f3=fr(722,118,1100,844,a3,'','…that shows you what it builds','left:780');
  on(t=>{f1.style.opacity=f1.style.opacity*(1-.75*prog(t,a2-.1,a2+.2))})});
/* code only vs a live app beside the chat */
seq('S6',s(16).a-.3,{src:'this app’s real code  ·  right: the real app, running live'},g=>{push(.02);const W=workspace(g,{y:110,h:860,app:{data:DEMO},ph:'Reply…'}),pin=s(15).a-.25;
  W.C.sent('Build me a habit tracker.',-9);const e=W.C.item('cai','',s(13).a-.1,.2);e.style.cssText+=';font:500 20px/1.6 JBM,monospace;color:#3d3c38;white-space:pre;max-width:100%;overflow:hidden;background:#f3f1ea;border:1.5px solid #e3e0d6;border-radius:14px;padding:16px 20px';cue('type',s(14).a-.2,s(14).b);
  on(t=>{e.textContent=CODE.slice(0,Math.round(CODE.length*.72*prog(t,s(13).a,s(14).b+.3)))||' '});
  const stuck=mk(g,'kcap',SV(IC.x,28,'#e0796c',2.6)+'a wall of text  ·  nothing to click',`left:1280px;top:500px;font-size:30px`);enter(stuck,w(14,'stuck')-.3,{dy:14,out:pin-.25});
  [W.P.el,W.L.wrap].forEach(el=>on(t=>{const u=eo(prog(t,pin,pin+.6));el.style.opacity=u;el.style.transform=`translateX(${(1-u)*240}px)`}));cue('whoosh',pin);on(t=>{const u=eio(prog(t,pin-.15,pin+.5));W.C.el.style.left=lerp(470,70,u)+'px';W.win.style.left=lerp(330,50,u)+'px';W.win.style.width=lerp(880,1820,u)+'px'});
  W.L.tick(0,w(15,'click')+.2).tick(4,s(15).b+.25)});
/* this video uses Claude */
seq('S7',s(18).a-.3,{src:'support.claude.com  ·  Claude help centre',light:1},g=>{const bw=pg(g,'cl_art.jpg',1700,'#faf9f5');cam(bw,[[s(16).a-.3,V(276,70,900)],[s(18).a-.3,V(282,76,888)]]);hl(bw,BX.cl_art.free,w(16,'free plan')-.25);hl(bw,BX.cl_art.def,s(17).a+.5)});
/* the two steps that need a paid plan */
seq('S8',DUR,{src:'rows from two help-centre tables  ·  support.claude.com, 20 Nov 2026'},g=>{push(.03);planCards(g,{y1:300,y2:560,a:s(18).a-.15,b:w(18,'sharing')-.35,store:w(18,'saving')-.05,share:w(18,'sharing')+.1})});
finishLive();
