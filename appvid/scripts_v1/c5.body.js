const s=i=>S('c5',i),w=(i,x,d)=>W('c5',i,x,d);
const CLOCK=SV(IC.clock,30,'#e9b44c',2)+'8:00 am   ·   Friday 20 Nov   ·   Melbourne';
chapter(5,'When it breaks','How to report a bug so it gets fixed.',s(1).a-.35,8);
/* it will break */
seq('A',s(4).a-.3,{},g=>{push(.03);
  const D=[['a blank screen',c=>{const k=mk(c,'','','position:absolute;left:40px;top:44px;width:4px;height:40px;background:#8a929c');on(t=>{k.style.opacity=blink(t,false)})}],
    ['a button that does nothing',c=>{const b=mk(c,'','',`position:absolute;left:130px;top:98px;width:180px;height:64px;border-radius:14px;background:${GRN};color:#06281f;font:700 26px/64px Inter,sans-serif;text-align:center`);b.textContent='Add';const r=mk(c,'','','position:absolute;left:185px;top:95px;width:70px;height:70px;border-radius:50%;border:4px solid #f5f1e8');on(t=>{const u=(t*1.25)%1;r.style.opacity=1-u;r.style.transform=`scale(${.3+u})`})}],
    ['a number that is wrong',c=>{mk(c,'','',`position:absolute;left:0;right:0;top:70px;text-align:center;font:700 96px 'Inter Display',Inter,sans-serif;color:#f4f4f4;white-space:pre`).innerHTML='2 + 2 = <span style="color:#e06c5f">5</span>'}]];
  D.forEach(([cap,draw],i)=>{const x=200+i*520,at=s(1).a-.2+i*.55,c=mk(g,'minia','',`left:${x}px;top:340px;width:440px;height:260px;border-radius:22px`);draw(c);enter(c,at,{f:i});const l=mk(g,'sub',cap,`left:${x}px;width:440px;top:626px;text-align:center`);fade(l,at+.2);
    on(t=>{const k=Math.sin(Math.PI*prog(t,s(3).a-.1+i*.12,s(3).a+.6+i*.12));c.style.borderColor=k>.05?`rgb(${lerp(44,217,k)},${lerp(51,119,k)},${lerp(62,87,k)})`:'#2c333e'})});cue('tick',s(3).a)});
/* a real one */
seq('B',s(6).a-.3,{src:'the real app after message 2  ·  device clock set to 8:00 am, Melbourne'},g=>{const t0=s(4).a-.3,ck=w(5,'Tick a habit')+.6,zm=w(5,'yesterday')-.9;
  const A=appv(g,[['bug_0',0],['bug_1',ck]],[[t0,V(140,0,1160)],[zm,V(146,0,1150)],[zm+1,V(440,0,1000)]],{dy:150});
  const kc=mk(g,'kcap',CLOCK,'left:150px;top:80px');enter(kc,s(4).a+.1,{dy:-14});
  const a=A.mid(FM.bug_0.ticks[0],ck);cursor(g,[[t0+.6,1380,940],[ck,a[0],a[1]],[ck+.6,a[0],a[1]],[zm+.9,a[0]+420,a[1]+330]],[ck]);A.hl(FM.bug_1.dots[5],zm+1.15,undefined,7);
  const y=A.xy(829,104.8,zm+2),t2=A.xy(858,104.8,zm+2),ly=mk(g,'tag','yesterday',`left:${y[0]-150}px;top:${y[1]+44}px;font-size:26px;text-transform:none;letter-spacing:0`),lt=mk(g,'tag','today',`left:${t2[0]+20}px;top:${t2[1]+44}px;font-size:26px;text-transform:none;letter-spacing:0;color:#9a968c`);fade(ly,zm+1.3);fade(lt,zm+1.5)});
/* a bug report in three parts */
seq('C',s(15).a-.3,{src:'left: the real app, right after the tick'},g=>{push(.025);
  const c=crop(g,'f_bug_1.jpg',584,40,500,96,1.6,100,340);c.el.style.borderColor='#2a2f3a';c.el.style.backgroundColor='#0e1116';enter(c.el,s(6).a-.2);hlc(c,[FM.bug_1.dots[5]],s(13).a,undefined,5);
  const ey=mk(g,'chip','<span style="position:relative;display:inline-flex">'+SV(IC.eye,40,'#cfcbc0')+'<span style="position:absolute;left:-3px;right:-3px;top:18px;height:3px;background:#e06c5f;transform:rotate(-38deg);border-radius:2px"></span></span><span style="margin-left:16px">the AI reads your words, not your screen</span>','left:100px;top:540px;display:flex;align-items:center;font-size:30px;padding:15px 24px');enter(ey,s(6).a+.25,{dy:16,f:1});
  const M=msgCard(g,960,170,860,640,{fs:38});enter(M.el,s(7).a-.2,{snd:null});
  [1,2,3].forEach((n,i)=>{const e=mk(g,'','',`position:absolute;left:${1240+i*130}px;top:400px;width:84px;height:84px;border-radius:50%;border:3px solid ${CL};color:${CL};font:700 40px/78px 'Inter Display',Inter,sans-serif;text-align:center`);e.textContent=n;enter(e,w(7,'three parts')-.45+i*.13,{dy:16,f:i,out:s(8).a-.4})});
  M.line('I ticked Walk at eight a.m.',s(9).a,s(9).b,{tag:'what I did',show:s(8).a-.15});M.line('Today’s dot fills in.',s(11).a,s(11).b,{tag:'what I expected',show:s(10).a-.15});M.line('Yesterday’s dot filled in. I’m in Melbourne.',s(13).a,s(14).b,{tag:'what happened instead',show:s(12).a-.15});[8,10,12].forEach(i=>cue('pop',s(i).a-.15))});
/* the clue */
seq('D',s(17).a-.3,{},g=>{push(.03);
  const b=mk(g,'bub','…I’m in Melbourne.','left:760px;top:130px;font-size:38px');enter(b,s(15).a-.15);on(t=>{const k=eo(prog(t,s(15).a+.5,s(15).a+.9));b.style.borderColor=k>.5?CL:'#4b4a46';b.style.boxShadow=`0 0 0 ${7*k}px rgba(217,119,87,.2)`});
  const card=(x,who,place,time,date,col,at,f)=>{const c=mk(g,'clockc','',`left:${x}px;top:320px;width:620px;height:400px`);mk(c,'tag',who,'left:44px;top:36px;color:#9a968c');mk(c,'t',place,'left:44px;top:74px;font-size:38px;font-weight:600;color:#f4f4f4');mk(c,'bn',time,'left:42px;top:150px;font-size:118px');mk(c,'t',date,`left:46px;top:300px;font-size:44px;font-weight:650;color:${col}`);enter(c,at,{f});return c};
  card(250,'your clock','Melbourne','8:00<span style="font-size:.4em;font-weight:600;color:#9a968c;letter-spacing:0"> am</span>','Friday 20 Nov','#f4f4f4',s(15).a+.7,0);card(1050,'the app’s clock','UTC','9:00<span style="font-size:.4em;font-weight:600;color:#9a968c;letter-spacing:0"> pm</span>','Thursday 19 Nov','#e9b44c',w(16,'a clock')-.3,1);
  const mid=mk(g,'t','11 hours behind','left:870px;width:180px;top:486px;text-align:center;font-size:27px;color:#9a968c;white-space:normal;line-height:1.25');fade(mid,w(16,'other side')-.2);
  const dw=mk(g,'','','position:absolute;left:1096px;top:790px;display:flex;gap:14px;align-items:center');for(let i=0;i<7;i++){const d=mk(dw,'','',`width:56px;height:18px;border-radius:9px;background:${i==5?GRN:'#2c333e'};border:2px solid ${i==6?'#6b7480':'transparent'}`);if(i==5)on(t=>{d.style.background=prog(t,w(16,'other side')+.5,w(16,'other side')+.7)>.5?GRN:'#2c333e'})}
  const dl=mk(g,'sub','so the tick lands on Thursday','left:1096px;top:824px;font-size:27px');[dw,dl].forEach(e=>fade(e,w(16,'other side')+.2));cue('tick',w(16,'other side')+.6)});
/* one message later */
seq('E',s(20).a-.3,{src:'the real app after message 3  ·  same clock: 8:00 am, Melbourne'},g=>{const t0=s(17).a-.3,ck=s(18).a+1.05;
  const A=appv(g,[['fix_0',0],['fix_1',ck]],[[t0,V(440,0,1000)],[s(20).a-.3,V(446,0,988)]],{dy:150});const kc=mk(g,'kcap',CLOCK,'left:150px;top:80px');enter(kc,t0+.25,{dy:-14});
  const a=A.mid(FM.fix_0.ticks[0],ck);cursor(g,[[t0+.5,1380,900],[ck,a[0],a[1]],[ck+.7,a[0],a[1]],[ck+1.5,a[0]+380,a[1]+330]],[ck]);A.hl(FM.fix_1.dots[6],s(19).a+.35,undefined,7);
  const y=A.xy(858,104.8,s(19).a+.5),lt=mk(g,'tag','today',`left:${y[0]-34}px;top:${y[1]+44}px;font-size:26px;text-transform:none;letter-spacing:0`);fade(lt,s(19).a+.5)});
/* error messages */
seq('F',s(23).a-.3,{src:'bottom: support.claude.com  ·  What are artifacts and how do I use them?'},g=>{push(.025);
  const E=["Uncaught TypeError: Cannot read properties of undefined","    at streak (tally.js:41:23)","    at render (tally.js:58:17)","    at HTMLButtonElement.onclick (tally.js:83:5)"];
  const ec=mk(g,'errc','<div class="eh">Something went wrong</div>','left:110px;top:250px;width:1010px;height:270px');mk(g,'tag','illustration','left:114px;top:208px;color:#77736a');enter(ec,s(20).a-.2);
  const c0=w(20,'copy all')-.25,ps=w(20,'paste it')-.2,bl=w(22,'boring')-.2;cue('tick',c0);cue('pop',ps);cue('tick',bl);
  E.forEach((l,i)=>{const sel=mk(ec,'','',`position:absolute;left:18px;top:${66+i*46}px;height:44px;background:rgba(111,159,232,.32);border-radius:5px;width:0`),e=mk(ec,'el','',`top:${64+i*46}px`);e.textContent=l;
    on(t=>{sel.style.width=(prog(t,c0+i*.16,c0+.3+i*.16)*(1-prog(t,ps+.6,ps+.9))*(l.length*14.6+16))+'px';if(i==1){const k=eo(prog(t,bl,bl+.35));e.style.color=k>.5?'#fff':'#e8c9c2';e.style.textShadow=k>.5?'0 0 0 #fff':'none'}})});
  const ring=mk(ec,'hl','','left:18px;top:108px;width:470px;height:46px');on(t=>showHL(ring,t,bl,1e9));
  const pb=mk(g,'bub','',`left:1180px;top:250px;width:560px;font:500 17.5px/1.75 JBM,monospace;white-space:pre;overflow:hidden`);pb.textContent=E.join('\n');on(t=>{const u=eo(prog(t,ps,ps+.4));pb.style.opacity=u;pb.style.transform=`translateY(${(1-u)*30}px)`});
  const no=mk(g,'bub','“it shows some kind of error”','left:1180px;top:470px;font-size:30px;color:#9a968c'),st=mk(no,'','','position:absolute;left:14px;top:50%;height:3px;width:0;background:#e06c5f;border-radius:2px');enter(no,s(21).a-.1,{dy:14});cue('tick',s(21).a+.5);on(t=>{st.style.width=(prog(t,s(21).a+.5,s(21).a+.85)*94)+'%'});
  const cr=crop(g,'cl_fix.jpg',316,212,826,84,1.6,110,660);enter(cr.el,ps+.9,{dy:18,f:1});hlc(cr,BX.cl_fix.btn,ps+1.5)});
/* fence it in */
seq('G',s(26).a-.3,{},g=>{push(.03);const B=[['layout',0,0],['add and delete',1,0],['streak count',0,1],['date logic',1,1]].map(([n,cx,cy],i)=>{const e=mk(g,'card','',`left:${170+cx*400}px;top:${250+cy*250}px;width:360px;height:210px;border-radius:22px`);mk(e,'t',n,'left:0;right:0;top:128px;text-align:center;font-size:32px;font-weight:600');
    const ic=mk(e,'','','position:absolute;left:150px;top:44px;width:60px;height:60px');enter(e,s(23).a-.2+i*.1,{dy:18,snd:i?null:'pop'});return {e,ic}});
  const fx=w(23,'fixes one')+.25,br=w(23,'breaks another')+.2,fn=w(23,'fence')-.25,lk=s(25).a+.2;cue('tick',fx);cue('tick',br);cue('pop',fn);
  on(t=>{B[3].ic.innerHTML=t>=fx?SV(IC.check,60,GRN,2.6):'';B[2].ic.innerHTML=t>=br&&t<lk?SV(IC.x,60,'#e06c5f',2.6):(t>=lk?SV(IC.lock,56,'#9a968c',1.8):'');[0,1].forEach(i=>{B[i].ic.innerHTML=t>=lk+.1*(i+1)?SV(IC.lock,56,'#9a968c',1.8):''});B[2].e.style.borderColor=t>=br&&t<lk?'#e06c5f':'#353536'});
  const fc=mk(g,'','',`position:absolute;left:552px;top:482px;width:396px;height:246px;border-radius:30px;border:4px dashed ${CL}`);on(t=>{const u=eo(prog(t,fn,fn+.5));fc.style.opacity=u;fc.style.transform=`scale(${lerp(1.25,1,u)})`});cue('tick',lk);
  const M=msgCard(g,1060,290,740,400,{fs:40});enter(M.el,s(23).b-.4,{snd:null});M.line('Only change the date logic.',s(24).a,s(24).b,{show:0});M.line('Leave everything else exactly as it is.',s(25).a,s(25).b)});
/* explain first */
seq('H',DUR,{},g=>{push(.025);
  [0,1,2].forEach(i=>{const at=w(26,'three attempts')-.5+i*.32,b=mk(g,'bub','fix it',`left:150px;top:${240+i*112}px;font-size:32px`),x=mk(g,'','',`position:absolute;left:300px;top:${252+i*112}px`);x.innerHTML=SV(IC.x,52,'#e06c5f',2.6);enter(b,at,{f:i,dy:16});const st=w(26,'stop')-.1;on(t=>{x.style.opacity=prog(t,at+.25,at+.4)*lerp(1,.35,prog(t,st,st+.4));b.style.opacity=b.style.opacity*lerp(1,.35,prog(t,st,st+.4))})});
  const M=msgCard(g,560,220,1210,280,{fs:42});enter(M.el,w(26,'stop')-.3,{f:1});M.line('Explain what’s going wrong, in plain words, before you change anything.',s(27).a+.35,s(27).b,{show:0});
  const pic=(x,who,hi,col,at)=>{const c=mk(g,'card','',`left:${x}px;top:590px;width:540px;height:300px`);mk(c,'tag',who,'left:36px;top:30px;color:#9a968c');['M','T','W','T','F','S','S'].forEach((d,i)=>{const on_=i==hi,e=mk(c,'','',`position:absolute;left:${36+i*68}px;top:112px;width:58px;height:86px;border-radius:14px;background:${on_?col:'#242425'};border:1.5px solid ${on_?col:'#3b3b3c'};color:${on_?'#fff':'#aaa69c'};font:600 26px/86px Inter,sans-serif;text-align:center`);e.textContent=d});mk(c,'sub','“today”',`left:${36+hi*68-40}px;width:138px;top:214px;text-align:center;font-size:27px;color:${col}`);enter(c,at,{f:x>1000?1:0})};
  pic(560,'what you pictured',4,CL,w(28,'you and the AI')-.4);pic(1230,'what the AI pictured',3,'#b98a2c',w(28,'you and the AI')+.1);const ne=mk(g,'t','≠','left:1100px;width:130px;top:690px;text-align:center;font-size:74px;color:#cfcbc0');fade(ne,w(28,'two different')-.2)});
finish();
