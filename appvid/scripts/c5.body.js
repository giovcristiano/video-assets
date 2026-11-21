const s=i=>S('c5',i),w=(i,x,d)=>W('c5',i,x,d);
chapter(5,'When it breaks','How to report a bug so it gets fixed.',s(1).a-.35,8);
/* it will break */
seq('A',s(4).a-.3,{src:'the real app, broken on purpose three ways'},g=>{push(.02);const L=frame(liveApp(g,{x:300,y:150,w:1320,h:690,vw:930,v:2}));L.seed(W3T);
  L.css(s(1).a-.05,'.wrap{visibility:hidden}','b').uncss(s(2).a-.25,'b').fn(s(2).a-.25,d=>{d.getElementById('add').onsubmit=e=>e.preventDefault()}).type('#new','Meditate',s(2).a-.15,s(2).a+.45,1e9).click('form button',s(2).a+.7).click('form button',s(2).a+1.0,{mv:.2}).click('form button',s(2).a+1.3,{mv:.2})
   .fn(s(3).a,d=>{d.querySelector('.streak b').textContent='-3'}).hl('.streak',s(3).a,undefined,{pad:8});cue('tick',s(1).a);
  [['a blank screen',s(1).a],['a button that does nothing',s(2).a],['a number that is wrong',s(3).a]].forEach(([n,at],i)=>{const e=mk(g,'kcap',`<b style="color:${CL};margin-right:4px">${i+1}</b>${n}`,`left:${300+i*452}px;top:880px;font-size:29px`);on(t=>{const u=eo(prog(t,at,at+.3));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*12}px)`});cue('pop',at,i)})});
/* a real one */
seq('B',s(6).a-.3,{src:'the real app after message 2, running live  ·  device clock set to 8:00 am, Melbourne'},g=>{const ck=w(5,'Tick a habit')+.6,zm=w(5,'yesterday')-.5;
  const L=frame(liveApp(g,{x:200,y:190,w:1520,h:760,vw:930,v:2,clock:T8AM}));L.seed(W3).tick(0,ck).hl('.habit:first-child .dots i:nth-child(6)',zm,undefined,{pad:8});clockChip(g,200,96,s(4).a+.1);
  const ly=mk(g,'tag','yesterday',`font-size:28px;text-transform:none;letter-spacing:0;margin:26px 0 0 -150px`),lt=mk(g,'tag','today',`font-size:28px;text-transform:none;letter-spacing:0;color:#9a968c;margin:26px 0 0 14px`);L.mark('.habit:first-child .dots i:nth-child(6)',ly,.5,1).mark('.habit:first-child .dots i:nth-child(7)',lt,.5,1);fade(ly,zm+.15);fade(lt,zm+.35)});
/* a bug report in three parts */
seq('C',s(15).a-.3,{src:'left: the real app, right after the tick'},g=>{push(.02);
  const L=frame(liveApp(g,{x:90,y:320,w:840,h:196,vw:930,s:1.72,v:2,clock:T8AM,ox:414,oy:36}));L.seed(W3).tick(0,-.5,{nocur:1,quiet:1}).hl('.habit:first-child .dots i:nth-child(6)',s(13).a,undefined,{pad:7});enter(L.wrap,s(6).a-.2);
  const ey=mk(g,'chip','<span style="position:relative;display:inline-flex">'+SV(IC.eye,40,'#cfcbc0')+'<span style="position:absolute;left:-3px;right:-3px;top:18px;height:3px;background:#e06c5f;transform:rotate(-38deg);border-radius:2px"></span></span><span style="margin-left:16px">the AI reads your words, not your screen</span>','left:90px;top:566px;display:flex;align-items:center;font-size:30px;padding:15px 24px');enter(ey,s(6).a+.25,{dy:16,f:1});
  const M=msgCard(g,960,170,860,640,{fs:38});enter(M.el,s(7).a-.2,{snd:null});
  [1,2,3].forEach((n,i)=>{const e=mk(g,'','',`position:absolute;left:${1240+i*130}px;top:400px;width:84px;height:84px;border-radius:50%;border:3px solid ${CL};color:${CL};font:700 40px/78px 'Inter Display',Inter,sans-serif;text-align:center`);e.textContent=n;enter(e,w(7,'three parts')-.45+i*.13,{dy:16,f:i,out:s(8).a-.4})});
  M.line('I ticked Walk at eight a.m.',s(9).a,s(9).b,{tag:'what I did',show:s(8).a-.15});M.line('Today’s dot fills in.',s(11).a,s(11).b,{tag:'what I expected',show:s(10).a-.15});M.line('Yesterday’s dot filled in. I’m in Melbourne.',s(13).a,s(14).b,{tag:'what happened instead',show:s(12).a-.15});[8,10,12].forEach(i=>cue('pop',s(i).a-.15))});
/* the clue */
seq('D',s(17).a-.3,{},g=>{push(.03);
  const b=mk(g,'bub','…I’m in Melbourne.','left:760px;top:130px;font-size:38px');enter(b,s(15).a-.15);on(t=>{const k=eo(prog(t,s(15).a+.5,s(15).a+.9));b.style.borderColor=k>.5?CL:'#4b4a46';b.style.boxShadow=`0 0 0 ${7*k}px rgba(217,119,87,.2)`});
  const card=(x,who,place,time,date,col,at,f)=>{const c=mk(g,'clockc','',`left:${x}px;top:320px;width:620px;height:400px`);mk(c,'tag',who,'left:44px;top:36px;color:#9a968c');mk(c,'t',place,'left:44px;top:74px;font-size:38px;font-weight:600;color:#1f1e1c');mk(c,'bn',time,'left:42px;top:150px;font-size:118px');mk(c,'t',date,`left:46px;top:300px;font-size:44px;font-weight:650;color:${col}`);enter(c,at,{f});return c};
  card(250,'your clock','Melbourne','8:00<span style="font-size:.4em;font-weight:600;color:#9a968c;letter-spacing:0"> am</span>','Friday 20 Nov','#1f1e1c',s(15).a+.7,0);card(1050,'the app’s clock','UTC','9:00<span style="font-size:.4em;font-weight:600;color:#9a968c;letter-spacing:0"> pm</span>','Thursday 19 Nov','#b06a00',w(16,'a clock')-.3,1);
  const mid=mk(g,'t','11 hours behind','left:870px;width:180px;top:486px;text-align:center;font-size:27px;color:#9a968c;white-space:normal;line-height:1.25');fade(mid,w(16,'other side')-.2);
  const dw=mk(g,'','','position:absolute;left:1111px;top:786px;display:flex;gap:44px;align-items:center');for(let i=0;i<7;i++){const d=mk(dw,'','',`flex:none;width:26px;height:26px;border-radius:50%;background:${i==5?GRN:'#2f5246'};outline:2.5px solid ${i==6?'#8fa89d':'transparent'};outline-offset:5px`);if(i==5)on(t=>{d.style.background=prog(t,w(16,'other side')+.5,w(16,'other side')+.7)>.5?GRN:'#2f5246'})}
  const dl=mk(g,'sub','so the tick lands on Thursday','left:1096px;top:824px;font-size:27px');[dw,dl].forEach(e=>fade(e,w(16,'other side')+.2));cue('tick',w(16,'other side')+.6)});
/* one message later */
seq('E',s(20).a-.3,{src:'chat: illustration  ·  right: the real app after message 3, same clock (8:00 am, Melbourne)'},g=>{const W=workspace(g,{v:2,clock:T8AM,y:150,h:820,ph:'Reply…'}),L=W.L,fx=s(17).a+.35,ck=s(18).a+1.05;clockChip(g,W.px,62,s(17).a-.1);
  W.C.sent('I ticked Walk at eight a.m. Today’s dot should fill in. Yesterday’s dot filled in. I’m in Melbourne.',-9,{fs:22}).think(s(17).a-.3,fx-.05).reply('Fixed. Days now follow your own clock.',fx,{dur:.4});
  L.seed(W3).tick(0,-.5,{nocur:1,quiet:1}).ver(fx,3,W3).tick(0,ck).hl('.habit:first-child .dots i:nth-child(7)',s(19).a+.3,undefined,{pad:8});
  const lt=mk(g,'tag','today',`font-size:28px;text-transform:none;letter-spacing:0;margin:24px 0 0 -30px`);L.mark('.habit:first-child .dots i:nth-child(7)',lt,.5,1);fade(lt,s(19).a+.45)});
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
seq('G',s(26).a-.3,{src:'left: the real app’s code'},g=>{push(.02);const LN=CODE.split('\n').slice(0,17),card=mk(g,'card','','left:100px;top:150px;width:980px;height:780px;overflow:hidden');enter(card,s(23).a-.2);
  const fx=w(23,'fixes one')+.25,br=w(23,'breaks another')+.2,fn=w(23,'fence')-.25,lk=s(25).a+.2;cue('tick',fx);cue('tick',br);cue('pop',fn);cue('tick',lk);
  LN.forEach((l,i)=>{const e=mk(card,'code','',`left:40px;right:8px;top:${30+i*42}px;font-size:23px;line-height:42px;height:42px`);e.textContent=l||' ';const date=i<5;on(t=>{const g1=date&&t>=fx,r1=!date&&i>=6&&i<=9&&t>=br&&t<lk;e.style.color=g1?'#6ee7b7':(r1?'#f0a79b':'#cfcbc0');e.style.opacity=(!date&&t>=lk)?.38:1;e.style.background=r1?'rgba(224,108,95,.12)':'transparent'})});
  const fc=mk(card,'','',`position:absolute;left:22px;top:22px;width:880px;height:226px;border-radius:16px;border:3.5px dashed ${CL}`),ft=mk(card,'tag','the date logic','left:716px;top:34px');on(t=>{const u=eo(prog(t,fn,fn+.5));fc.style.opacity=u;fc.style.transform=`scale(${lerp(1.08,1,u)})`;ft.style.opacity=u});
  const lock=mk(card,'kcap',SV(IC.lock,30,'#cfcbc0',2)+'everything else: hands off','left:300px;top:470px;font-size:28px');enter(lock,lk,{dy:12});
  const M=msgCard(g,1130,290,700,420,{fs:40});enter(M.el,s(23).b-.4,{snd:null});M.line('Only change the date logic.',s(24).a,s(24).b,{show:0});M.line('Leave everything else exactly as it is.',s(25).a,s(25).b)});
/* explain first */
seq('H',DUR,{src:'chat: illustration'},g=>{push(.02);const C=chat(g,{x:90,y:96,w:760,h:888,fs:29,ph:'Reply…'}),a0=w(26,'three attempts')-.6;
  [0,1,2].forEach(i=>{C.sent(['Fix it.','Fix it again.','Still broken. Fix it.'][i],a0+i*.42);C.bad('still broken',a0+i*.42+.22)});
  C.say('Explain what’s going wrong, in plain words, before you change anything.',s(27).a+.35,s(27).b,DUR+9);
  const pic=(x,who,hi,col,at)=>{const c=mk(g,'card','',`left:${x}px;top:330px;width:470px;height:330px`);mk(c,'tag',who,'left:32px;top:30px;color:#9a968c');['M','T','W','T','F','S','S'].forEach((d,i)=>{const on_=i==hi,e=mk(c,'','',`position:absolute;left:${32+i*59}px;top:112px;width:50px;height:86px;border-radius:14px;background:${on_?col:'#242425'};border:1.5px solid ${on_?col:'#3b3b3c'};color:${on_?'#fff':'#aaa69c'};font:600 26px/86px Inter,sans-serif;text-align:center`);e.textContent=d});mk(c,'sub','“today”',`left:${32+hi*59-44}px;width:138px;top:216px;text-align:center;font-size:27px;color:${col}`);enter(c,at,{f:x>1300?1:0})};
  pic(900,'what you pictured',4,CL,w(28,'you and the AI')-.4);pic(1400,'what the AI pictured',3,'#b98a2c',w(28,'you and the AI')+.1);const ne=mk(g,'t','≠','left:1345px;width:80px;top:440px;text-align:center;font-size:60px;color:#cfcbc0');fade(ne,w(28,'two different')-.2)});
finishLive();
