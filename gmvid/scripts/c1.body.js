const s=i=>S('c1',i),w=(i,x,d)=>W('c1',i,x,d);
chapter(1,'Where to get it','Web, phone, desktop and Chrome',s(2).a-.25);
/* B: the web app in a browser, then Google's page on where it works */
seq('B',s(4).a-.25,{},g=>{const t0=s(2).a-.2,k3=s(3).a-.15;push(.02);
  const B=gbrowser(g,150,90,1620,900,'gemini.google.com');const A=gmini(B.b,0,0,1620,838,1,{recents:[],sideItems:[['new','edit','New chat'],['img','img','Images']],mode:false,title:''});
  A.top.querySelector('.gmav').outerHTML='<span style="margin-left:auto;height:44px;line-height:44px;padding:0 22px;border-radius:22px;background:#1f3b9b;color:#fff;font:500 19px GSF">Sign in</span>';
  ggreet(A,"Hi, I'm Gemini. Where should we start?",t0);ktUrl(B,t0+.3);
  on(t=>{const u=eo(prog(t,t0,t0+.5))*(1-eo(prog(t,k3-.2,k3+.2)));B.r.style.opacity=u;B.r.style.transform=`translateY(${(1-u)*40}px)`});
  const bw=pg(g,'gm_web.jpg',BX.gm_web._h);cam(bw,[[k3,V(170,100,900)],[s(3).b,V(190,120,760)]]);hl(bw,BX.gm_web.lang,w(3,'two hundred')-.2);
  on(t=>{const u=eo(prog(t,k3-.1,k3+.3));bw.root.style.opacity=u})});
function ktUrl(B,at){const u=B.r.querySelector('.gmurl span');on(t=>{u.style.opacity=eo(prog(t,at,at+.3))})}
/* C: signed out vs signed in */
seq('C',s(8).a-.25,{},g=>{const t0=s(4).a-.2,k5=s(5).a,k6=s(6).a,k7=s(7).a;push(.02);
  const A=gapp(g,{x:100,y:90,w:1100,h:900,side:false,mode:false,title:''});A.top.querySelector('.gmav').outerHTML='<span class="gmsignin" style="margin-left:auto;height:44px;line-height:44px;padding:0 22px;border-radius:22px;background:#1f3b9b;color:#fff;font:500 19px GSF">Sign in</span>';
  ggreet(A,'Where should we start?',t0,s(4).a+1.4);A.say('What is the capital of Portugal?',t0+.4,t0+1.3,t0+1.45);A.reply('Lisbon.',t0+1.8,{dur:.3,acts:false});
  const L=[['upload','Upload files'],['img','Make images'],['history','Save your chats']];
  L.forEach(([ic,l],i)=>{const at=w(5,['upload','images','past'][i])-.2,e=mk(g,'gmcard',`${GS(ic,34,'#7d8085',1.8)}<span style="font:500 27px GSF;color:#a8abb0">${l}</span><span style="margin-left:auto">${GS('lock',30,'#e5534b',2)}</span>`,`left:1270px;top:${250+i*150}px;width:540px;height:120px;display:flex;align-items:center;gap:22px;padding:0 30px`);
    cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.35)),z=eo(prog(t,k6+.6,k6+1));e.style.opacity=u;e.style.transform=`translateX(${(1-u)*40}px)`;e.querySelector('span:last-child').innerHTML=z>.5?GS('check',30,'#81c995',2.4):GS('lock',30,'#e5534b',2);
      e.querySelector('span').style.color=z>.5?'#e3e3e3':'#a8abb0'})});
  const si=A.top.querySelector('.gmsignin');cursor(g,[[k6-.6,900,700],[k6+.1,1110,123],[k6+.8,1110,123]],[k6+.15]);
  on(t=>{si.style.transform=`scale(${1-.1*Math.sin(Math.PI*prog(t,k6+.1,k6+.35))})`});
  const gm=mk(g,'gmcard',`<img src="../assets/logos/gmail.svg" style="width:64px;height:64px"><span style="font:500 26px GSF">A Gmail account is a Google account</span>`,'left:1270px;top:720px;width:540px;padding:26px 30px;display:flex;align-items:center;gap:22px');PRELOAD.push('../assets/logos/gmail.svg');enter(gm,k7-.1)});
/* D: phones; Android: Hey Google / power button */
seq('D',s(12).a-.25,{},g=>{const t0=s(8).a-.2,k9=s(9).a,k11=s(11).a;push(.02);
  const P1=gphone(g,420,110,860),P2=gphone(g,1090,110,860);[P1,P2].forEach((P,i)=>{const M=gmobile(P);mk(P.s,'gmgreet','Where should we start?',`top:${300*M.sc}px;font-size:${34*M.sc}px`);enter(P.f,t0+i*.2,{dy:60})});
  const lab1=mk(g,'gmchip',SV('<path d="M16.5 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8zM14.3 5.9c.6-.8 1.1-1.8 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z" fill="#e3e3e3" stroke="none"/>',24)+'iPhone','left:560px;top:1000px'),lab2=mk(g,'gmchip',SV('<path d="M6 9.5h12V18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zM6 8.5a6 6 0 0 1 12 0zM8.5 5l-1.5-2M15.5 5l1.5-2M3.5 10v5M20.5 10v5" />',26,'#81c995',1.8)+'Android','left:1225px;top:1000px');[lab1,lab2].forEach((l,i)=>fade(l,t0+.4+i*.2));
  /* Android goes further */
  const ov=mk(P2.s,'','',`position:absolute;left:14px;right:14px;bottom:40px;height:200px;border-radius:30px;background:#1e1f20;box-shadow:0 -10px 50px rgba(66,133,244,.35);display:flex;align-items:center;gap:14px;padding:0 24px;font:400 22px GSF;color:#9aa0a6`);ov.innerHTML=GSP(34)+'<span>Ask Gemini</span>';
  const glow=mk(P2.s,'','','position:absolute;left:0;right:0;bottom:0;height:360px;background:linear-gradient(0deg,rgba(66,133,244,.35),rgba(155,114,203,.15) 50%,rgba(0,0,0,0));pointer-events:none');
  const hey=mk(g,'gmcard',`${GS('mic',30,'#a8c7fa',2)}<span style="font:500 28px GSF">"Hey Google"</span>`,'left:1560px;top:300px;padding:20px 28px;display:flex;align-items:center;gap:14px');
  const pw=mk(g,'','',`position:absolute;left:${1090+P2.w+6}px;top:330px;width:12px;height:110px;border-radius:6px;background:#3c4043`);
  const hold=mk(g,'gmcard',`<span style="font:500 24px GSF">Hold power button</span>`,'left:1560px;top:430px;padding:18px 26px');
  cue('whoosh',k9);const kh=w(11,'Hey')-.2,kp=w(11,'power')-.3;cue('pop',kh);cue('tick',kp);
  on(t=>{const a=eo(prog(t,k9,k9+.4));P1.f.style.opacity=lerp(1,.35,a);const oh=eo(prog(t,kh+.3,kh+.7));ov.style.transform=`translateY(${(1-oh)*240}px)`;glow.style.opacity=oh;
    hey.style.opacity=eo(prog(t,kh,kh+.3));hold.style.opacity=eo(prog(t,kp,kp+.3));const pr=prog(t,kp,kp+.3)*(1-prog(t,kp+1.2,kp+1.4));pw.style.background=pr>0?`rgba(138,180,248,${.4+.6*pr})`:'#3c4043';pw.style.transform=`translateX(${-4*pr}px)`;})});
/* E: desktop apps and their shortcuts */
seq('E',s(15).a-.25,{},g=>{const t0=s(12).a-.2,km=s(13).a,kw=s(14).a;push(.02);
  const key=(lab,x,y,wd)=>mk(g,'gmkey',lab,`position:absolute;left:${x}px;top:${y}px;min-width:${wd||120}px;height:110px;padding:0 30px;border-radius:20px;background:#26282b;border:2px solid #3c4043;box-shadow:0 10px 0 #151617,0 24px 40px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font:500 36px GSF;color:#e8eaed`);
  const mac=gbrowser(g,120,120,800,480,'gemini.google/mac'),win=gbrowser(g,1000,120,800,480,'gemini.google/desktop');
  [[mac,km,'Gemini for Mac','.dmg'],[win,kw,'Gemini for Windows','GeminiSetup.exe']].forEach(([B,at,ttl,f])=>{mk(B.b,'',`${GSP(90)}<div style="font:400 40px GSF;margin-top:22px">${ttl}</div><div style="margin-top:28px;display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 28px;border-radius:28px;background:#a8c7fa;color:#062e6f;font:500 22px GSF">${GS('dl',22,'#062e6f',2.2)}Download</div><div style="font:400 18px GSC;color:#9aa0a6;margin-top:18px">${f}</div>`,'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#e8eaed');
    on(t=>{const u=eo(prog(t,at-.3,at+.2));B.r.style.opacity=lerp(.25,1,u);B.r.style.transform=`translateY(${(1-u)*30}px)`});cue('pop',at-.2)});
  const k1=w(13,'Option')-.3,k2=w(14,'Alt')-.3;
  const O=key('⌥ Option',190,700,260),SP1=key('Space',520,700,330),AL=key('Alt',1110,700,180),SP2=key('Space',1360,700,330);
  const pl1=mk(g,'gmbig','+','left:478px;top:722px;color:#7d8085'),pl2=mk(g,'gmbig','+','left:1316px;top:722px;color:#7d8085');
  [[O,k1],[SP1,k1+.25],[pl1,k1],[AL,k2],[SP2,k2+.25],[pl2,k2]].forEach(([e,at])=>{cue('tick',at);on(t=>{const u=eo(prog(t,at,at+.3)),p=prog(t,at+.6,at+.7)*(1-prog(t,at+1.1,at+1.25));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*20+p*8}px)`;if(e.classList.contains('gmkey'))e.style.boxShadow=`0 ${10-8*p}px 0 #151617,0 24px 40px rgba(0,0,0,.5)${p>0?`,0 0 0 ${4*p}px rgba(138,180,248,.6)`:''}`})})});
/* F: @gemini in Chrome */
seq('F',s(16).a-.25,{},g=>{const t0=s(15).a-.2,ka=w(15,'at-gemini')-.2,kt=w(15,'Tab')-.2;push(.02);
  const B=gbrowser(g,260,330,1400,330,'');on(t=>{B.r.style.transformOrigin='960px 0';B.r.style.transform=`scale(${lerp(1.25,1.32,prog(t,s(15).a-.2,s(16).a))})`});const bar=B.r.querySelector('.gmurl span');bar.textContent='';
  const typedEl=mk(bar,'','','display:inline');gtype(typedEl,'@gemini',ka,ka+.6);
  const chip=mk(B.r.querySelector('.gmurl'),'',`${GSP(22)}<span>Chat with Gemini</span>`,'display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border-radius:15px;background:#004a77;color:#c2e7ff;font:500 17px GSF;margin-left:4px');
  const q=mk(B.r.querySelector('.gmurl'),'','','font:400 19px GSF;color:#e8eaed');gtype(q,'best time to visit Kyoto',kt+.5,kt+1.6);
  const tab=mk(g,'gmkey','Tab','position:absolute;left:870px;top:760px;min-width:180px;height:110px;border-radius:20px;background:#26282b;border:2px solid #3c4043;box-shadow:0 10px 0 #151617;display:flex;align-items:center;justify-content:center;font:500 36px GSF;color:#e8eaed');
  const sug=mk(B.b,'',`${GS('search',22,'#9aa0a6',2)}<span>@gemini</span><span style="color:#9aa0a6">  –  Chat with Gemini</span>`,'position:absolute;left:150px;top:6px;width:840px;height:56px;border-radius:0 0 18px 18px;background:#35363a;display:flex;align-items:center;gap:14px;padding:0 22px;font:400 19px GSF;color:#e8eaed');
  fade(B.r,t0);cue('tick',kt);
  on(t=>{const c=eo(prog(t,kt,kt+.25));chip.style.display=c>0?'inline-flex':'none';chip.style.opacity=c;typedEl.style.display=c>0?'none':'inline';sug.style.opacity=eo(prog(t,ka+.4,ka+.7))*(1-c);
    const p=prog(t,kt-.1,kt)*(1-prog(t,kt+.25,kt+.4));tab.style.opacity=eo(prog(t,kt-.6,kt-.3))*(1-prog(t,kt+.8,kt+1.1));tab.style.transform=`translateY(${p*8}px)`})});
/* G: some features depend on where you are and your age */
seq('G',DUR,{},g=>{const t0=s(16).a-.2,k17=s(17).a;push(.03);
  const A=gapp(g,{x:420,y:120,w:1080,h:820,side:false,mode:false,title:''});ggreet(A,'Where should we start?',t0);
  const m=gmenu(A,[['#','Tools'],['research','Deep Research','',`<span class="gmlock">18+</span>`],['task','Tasks','',`<span class="gmlock">Some countries</span>`],['brain','Memory summary','',`<span class="gmlock">Not in UK or EEA</span>`],['canvas','Canvas','','']],t0+.4,undefined,{w:560,left:20,sel:[[1,w(17,'eighteen')-.1],[2,w(17,'countries')-.1]]});
  cue('chime',k17)});
finish();
