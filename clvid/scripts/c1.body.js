const s=i=>S('c1',i),w=(i,x,d)=>W('c1',i,x,d);
chapter(1,'Getting set up','Where Claude lives, and which plan you need',s(1).a-.25,9);
/* A: Anthropic, three places */
seq('A',s(5).a-.25,{},g=>{push(.02);const t0=s(1).a-.2,ka=w(1,'three places')-.2,kb=s(2).a,kc=s(3).a,kd=s(4).a;PRELOAD.push('../assets/logos/anthropic_white.png');
  const lg=mk(g,'','',`position:absolute;left:660px;top:470px;width:600px;height:68px;background:url(../assets/logos/anthropic_white.png) center/contain no-repeat`);
  on(t=>{const u=eo(prog(t,t0,t0+.5)),k=eio(prog(t,ka,ka+.7));lg.style.opacity=u;lg.style.transform=`translateY(${lerp(0,-372,k)}px) scale(${lerp(1,.55,k)})`});
  /* browser */
  const B=kbrowser(g,90,250,860,620,'claude.ai');const A1=kmini(B.b,0,0,1720,1110,.5,{recents:['Tokyo trip','Lease questions','Office move plan'],ph:'How can I help you today?'});kgreet(A1,'Good evening, Gio',0);
  /* desktop app */
  const D=mk(g,'kbr','','left:990px;top:290px;width:560px;height:520px');mk(D,'kbrt','<span class="kdots"><i style="background:#ee6a5f"></i><i style="background:#f5be4f"></i><i style="background:#62c554"></i></span><span style="font:600 19px Inter;color:#6b6860">Claude</span>').style.height='48px';
  const A2=kmini(D,0,49,1120,940,.5,{side:false,ph:'How can I help you today?'});kgreet(A2,'Morning, Gio',0);
  /* phone */
  const P=kphone(g,1600,250,620);const M=kmobile(P,{title:'New chat'});mk(P.s,'','<i style="width:54px;height:54px;background:url(../real/claude_spark.png) center/contain no-repeat;display:block;margin:0 auto 14px"></i>How can I help?','position:absolute;left:0;right:0;top:230px;text-align:center;font:400 30px Newsreader,serif;color:#1f1e1c');
  enter(B.r,kb-.15,{dy:40});enter(D,kc-.15,{dy:40});enter(P.f,kd-.15,{dy:40});
  [[B.r,kb,'Web browser'],[D,kc,'Mac and Windows'],[P.f,kd,'iPhone and Android']].forEach(([el,at,l])=>{const r=el.getBoundingClientRect?0:0;const c=mk(g,'',l,`position:absolute;top:${(el===P.f?250+620:el===D?290+520:250+620)+28}px;left:${el===P.f?1600-80:el===D?990:90}px;width:${el===P.f?420:el===D?560:860}px;text-align:center;font:500 25px Inter,sans-serif;color:#b9b4a8`);fade(c,at+.35)})});
/* B: same Claude everywhere */
seq('B',s(6).a-.25,{light:1},g=>{push(.02);const t0=s(5).a-.2,ka=w(5,'laptop')-.2,kb=w(5,'phone')-.3;
  const A=capp(g,{x:80,y:110,w:1300,h:860,recents:['Tokyo trip','Lease questions'],title:'Tokyo trip',sw:270});A.sent('Plan five days in Tokyo for two in April. We love food and walking.',-1);
  A.reply('# Day 1: Shibuya and Harajuku\n- Breakfast at a standing coffee bar, then walk Cat Street\n- Lunch: tonkatsu near Omotesando\n# Day 2: Asakusa to Ueno\n- Morning walk along the Sumida River',-1,{dur:.1,quiet:1});
  const P=kphone(g,1480,150,780);const M=kmobile(P,{title:'Tokyo trip'});M.user('Plan five days in Tokyo for two in April. We love food and walking.',kb+.15);M.ai('<b style="font:600 20px Inter">Day 1: Shibuya and Harajuku</b><br>Breakfast at a standing coffee bar, then walk Cat Street. Lunch: tonkatsu near Omotesando.',kb+.35);
  enter(P.f,kb-.2,{dy:60});const arc=mk(g,'','',`position:absolute;left:1330px;top:470px;width:180px;height:60px`);arc.innerHTML=`<svg width="180" height="60" viewBox="0 0 180 60"><path d="M6 46 C 60 0, 120 0, 172 40" fill="none" stroke="${CL}" stroke-width="4" stroke-linecap="round" stroke-dasharray="220" stroke-dashoffset="220"/><path d="M160 26l13 15-19 5" fill="none" stroke="${CL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const pth=arc.querySelector('path'),hd=arc.querySelectorAll('path')[1];on(t=>{const u=eo(prog(t,kb-.1,kb+.4));pth.style.strokeDashoffset=220*(1-u);hd.style.opacity=prog(u,.8,1)})});
/* C: sign up */
seq('C',s(7).a-.25,{light:1},g=>{push(.02);const t0=s(6).a-.2,k1=w(6,'Google')-.1,k2=w(6,'free plan')-.4;
  const card=mk(g,'kapp','','left:560px;top:120px;width:800px;height:840px;display:flex;flex-direction:column;align-items:center;padding-top:96px');
  mk(card,'kslogo','','height:52px;width:240px;margin:0 0 40px;background-position:center');mk(card,'','Sign up or log in','font:400 52px Newsreader,serif;color:#1f1e1c;margin-bottom:54px');
  const gb=mk(card,'kchip',`<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#6b6860" stroke-width="2"/><path d="M12 12h8" stroke="#6b6860" stroke-width="2"/></svg>Continue with Google`,'position:relative;width:560px;height:72px;justify-content:center;font-size:24px;border-radius:14px');
  mk(card,'','or','font:500 20px Inter;color:#97948b;margin:26px 0');const em=mk(card,'','','width:560px;height:72px;border-radius:14px;border:1.5px solid #dcd9cf;background:#fff;font:400 24px/72px Inter;padding:0 22px;color:#1f1e1c;text-align:left');ktype(em,'gio@example.com',t0+.5,t0+1.5,{hold:k1-.3});
  mk(card,'','Continue with email','width:560px;height:72px;border-radius:14px;background:#1f1e1c;color:#fff;font:600 24px/72px Inter;text-align:center;margin-top:16px');
  cursor(g,[[t0+.2,1500,900],[k1-.5,960,442],[k1+.4,960,442]],[k1-.1]);on(t=>{gb.style.background=t>=k1-.1&&t<k1+.3?'#f0eee6':'#fff'});
  /* in, on the free plan */
  const A=capp(g,{recents:[],ph:'How can I help you today?'});kgreet(A,'Welcome, Gio',0);on(t=>{const u=eo(prog(t,k1+.4,k1+.9));A.win.style.opacity=u;A.win.style.transform=`scale(${lerp(.96,1,u)})`;card.style.opacity=1-u});
  const pl=A.win.querySelector('.ksu');on(t=>{const k=Math.sin(Math.PI*prog(t,k2,k2+.9));pl.style.boxShadow=`0 0 0 ${8*k}px rgba(217,119,87,.35)`;pl.style.borderRadius='14px';pl.style.background=k>0?`rgba(217,119,87,${.12*k})`:'none'});cue('tick',k2)});
/* D: the real pricing page */
seq('D',s(14).a-.25,{light:1},g=>{const t0=s(7).a-.2,ka=s(10).a,kb=s(11).a,kc=s(12).a,kd=s(13).a;const bw=pg(g,'pr_top.jpg',1500);const B=BX.pr_top;
  cam(bw,[[t0,V(0,60,1440)],[s(9).b,V(0,40,1440)],[ka-.1,V(40,180,700)],[kd+1.5,V(40,380,700)]]);
  hl(bw,B.priceF,ka,kb-.2);hl(bw,B.chat,kb,kc-.1);hl(bw,B.web,kc,kd);hl(bw,B.mem,w(12,'remember'),kd);hl(bw,B.design,kd,s(13).b+.4);hl(bw,B.art,kd+.2,s(13).b+.4)});
/* E: usage limits */
seq('E',s(17).a-.25,{light:1},g=>{push(.02);const t0=s(14).a-.2,k1=s(15).a,k2=w(15,'weekly'),k3=s(16).a,hit=s(16).b-1.2;
  const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan'],title:'Settings'});const P=kpage(A,t0-.5);
  P.innerHTML=`<div style="position:absolute;left:120px;top:90px;right:120px"><h2>Usage</h2><div style="font:400 22px Inter;color:#6b6860;margin-top:12px">Free plan</div>
   <div style="margin-top:60px;display:flex;justify-content:space-between;font:600 25px Inter;color:#1f1e1c"><span>Current session</span><span class="r1" style="font-weight:500;color:#6b6860"></span></div><div class="kmeter" style="margin-top:18px;height:18px"><i class="m1"></i></div><div class="c1" style="font:400 20px Inter;color:#8b887f;margin-top:12px"></div>
   <div style="margin-top:60px;display:flex;justify-content:space-between;font:600 25px Inter;color:#1f1e1c"><span>Weekly limit</span><span class="r2" style="font-weight:500;color:#6b6860"></span></div><div class="kmeter" style="margin-top:18px;height:18px"><i class="m2"></i></div><div style="font:400 20px Inter;color:#8b887f;margin-top:12px">Resets Monday, 9:00 am</div></div>`;
  const m1=P.querySelector('.m1'),m2=P.querySelector('.m2'),r1=P.querySelector('.r1'),r2=P.querySelector('.r2'),c1=P.querySelector('.c1');
  on(t=>{const a=eio(prog(t,k1,k1+1.6))*.42+eio(prog(t,k3,hit))*.58,b=eio(prog(t,k2,k2+1.4))*.35+eio(prog(t,k3,hit))*.18;m1.style.width=(100*a)+'%';m2.style.width=(100*b)+'%';r1.textContent=Math.round(100*a)+'% used';r2.textContent=Math.round(100*b)+'% used';
    m1.style.background=a>.98?CL:'#3d3c38';const mins=Math.round(lerp(287,61,prog(t,k1,hit)));c1.textContent=`Resets in ${Math.floor(mins/60)} hr ${mins%60} min`});
  const ban=mk(A.main,'kcard',SV(KI.sched,28,CL,2)+'<span>You’ve hit your limit for now. It resets at 3:00 pm.</span>','left:50%;bottom:44px;transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:18px 26px;font:500 23px Inter;color:#1f1e1c;z-index:6;white-space:nowrap;box-shadow:0 20px 50px rgba(0,0,0,.12)');enter(ban,hit+.1,{dy:20})});
/* F: Pro */
seq('F',s(20).a-.25,{light:1},g=>{const t0=s(17).a-.2,k1=s(18).a;const bw=pg(g,'pr_top.jpg',1500);const B=BX.pr_top;
  cam(bw,[[t0-.3,V(380,180,720)],[k1-.2,V(380,200,720)],[k1+.6,V(380,420,720)],[s(19).b,V(380,440,720)]]);
  hl(bw,B.pro17,w(17,'twenty')-.3,k1-.1);hl(bw,[[611,349.2,32,15],[431,374,96,15]],w(17,'twenty')-.1,k1-.1,3);hl(bw,B.pro17,w(17,'seventeen')-.2,k1-.1,8);
  hl(bw,B.more,w(18,'more usage')-.1);hl(bw,B.models,w(18,'more models')-.1);hl(bw,B.hand,w(18,'hand Claude'))});
/* G: Max and Ultra */
seq('G',s(23).a-.25,{light:1},g=>{const t0=s(20).a-.2,k1=s(21).a;const bw=pg(g,'pr_top.jpg',1500);const B=BX.pr_top;
  cam(bw,[[t0-.3,V(700,180,740)],[k1-.3,V(700,200,740)],[k1+.4,V(700,200,740)],[s(22).a,V(560,120,880)],[s(22).b,V(560,100,880)]]);
  hl(bw,B.max100,w(20,'hundred')-.3,s(22).b);hl(bw,B.x5,w(20,'five times')-.1,s(22).b);hl(bw,[[1101,292.6,70,30]],w(21,'two hundred')-.2,s(22).b);hl(bw,B.x10,w(21,'ten times')-.1,s(22).b)});
/* H: start free, give it a week */
seq('H',s(26).a-.25,{},g=>{push(.025);const t0=s(23).a-.2,k1=s(24).a,k2=s(25).a,DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],U=[.35,.62,1,.48,1,1,.7];
  const chip=mk(g,'kchip','<span class="kav" style="width:34px;height:34px;line-height:34px;font-size:16px">G</span>Free plan','left:810px;top:170px;height:64px;font-size:26px;padding:0 26px 0 14px');enter(chip,t0+.1,{dy:20});
  const X0=430,BW=110,GAP=48,BASE=850,HM=420;mk(g,'','','position:absolute;left:'+(X0-30)+'px;top:'+(BASE-HM-2)+'px;width:'+(7*BW+6*GAP+60)+'px;border-top:2.5px dashed #6b5a4f');
  const lim=mk(g,'','limit','position:absolute;left:'+(X0+7*BW+6*GAP+44)+'px;top:'+(BASE-HM-18)+'px;font:500 24px Inter;color:#8f8b80');fade(lim,k1);
  DAYS.forEach((d,i)=>{const x=X0+i*(BW+GAP),at=k1+.1+i*.22,bar=mk(g,'','',`position:absolute;left:${x}px;width:${BW}px;bottom:${1080-BASE}px;height:0;border-radius:14px 14px 4px 4px;background:#3a3833`),lb=mk(g,'',d,`position:absolute;left:${x}px;width:${BW}px;top:${BASE+22}px;text-align:center;font:600 24px Inter;color:#b9b4a8`);
    const full=U[i]>=1,hitAt=k2+.25+[2,4,5].indexOf(i)*.35;if(full)cue('tick',hitAt);
    on(t=>{const u=eo(prog(t,at,at+.5)),hgt=HM*Math.min(U[i],full?.86:U[i])*u+(full?HM*.14*eo(prog(t,hitAt,hitAt+.3)):0);bar.style.height=hgt+'px';lb.style.opacity=prog(t,t0+.2,t0+.6);bar.style.background=full&&t>=hitAt?CL:'#4a4741'})});
  const up=mk(g,'','Upgrade',`position:absolute;left:870px;top:960px;height:64px;padding:0 34px;border-radius:16px;background:#fbfaf8;color:#1f1e1c;font:600 26px/64px Inter`);enter(up,w(25,'upgrade')-.2,{dy:20})});
/* I: the app, not Claude Code */
seq('I',DUR,{light:1},g=>{push(.02);const t0=s(26).a-.2,k1=s(27).a,k2=s(28).a,k2b=w(28,'full course')-.3,k3=s(29).a;PRELOAD.push('../assets/own/thumb_cc.jpg');
  const A=capp(g,{x:110,y:150,w:1000,h:760,side:false,ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);
  const T=mk(g,'','','position:absolute;left:1180px;top:200px;width:640px;height:420px;border-radius:18px;background:#141413;border:1.5px solid #3a3833;box-shadow:0 40px 100px rgba(0,0,0,.6);padding:26px 30px;font:400 22px/1.6 JBM,monospace;color:#d9d5ca;white-space:pre');
  T.innerHTML=`<span style="color:${CL}">✻</span> Claude Code\n<span style="color:#8f8b80">~/projects/habit-app</span>\n\n<span style="color:#8f8b80">&gt;</span> add a dark mode toggle\n\n<span style="color:#8cc084">●</span> Edit  src/app.css\n<span style="color:#8cc084">●</span> Edit  src/settings.js`;
  const th=mk(g,'','',`position:absolute;left:1180px;top:650px;width:640px;height:360px;border-radius:16px;background:url(../assets/own/thumb_cc.jpg) center/cover;box-shadow:0 30px 80px rgba(0,0,0,.6)`);
  const la=mk(g,'','The Claude app',`position:absolute;left:110px;width:1000px;top:930px;text-align:center;font:600 26px Inter;color:#d9d5ca`);
  on(t=>{const a=eo(prog(t,t0,t0+.4));A.win.style.opacity=a;la.style.opacity=a*eo(prog(t,k1,k1+.4));const u=eo(prog(t,k2-.1,k2+.4))*(1-eio(prog(t,k3,k3+.6)));T.style.opacity=u;T.style.transform=`translateX(${(1-u)*120}px)`;
    const v=eo(prog(t,k2b,k2b+.4))*(1-eio(prog(t,k3,k3+.6)));th.style.opacity=v;th.style.transform=`translateY(${(1-v)*40}px)`;const c=eio(prog(t,k3,k3+.8));A.win.style.transform=`translateX(${c*350}px)`;la.style.transform=`translateX(${c*350}px)`});cue('pop',k2b);cue('whoosh',k3)});
finish();
