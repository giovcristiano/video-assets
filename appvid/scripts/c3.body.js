const s=i=>S('c3',i),w=(i,x,d)=>W('c3',i,x,d);
const BR=['Just me, on my phone and my laptop.','I can add a habit. I can tick it off for today. I can see my streak for each one.','Clean and calm. Dark. Big buttons I can hit with my thumb.','No accounts. No sign-up. No ads.','Build this as an artifact.'];
const Q=[['Who is it for?',4,5,5],['What does it do?',7,9,11],['What should it look like?',12,14,16],['What should it not do?',17,19,21]];
function brief(g,x,y,wd,h,side,n0,n1){const M=msgCard(g,x,y,wd,h,{side,fs:40});
  Q.forEach(([q,qs,a,b],i)=>{if(i>=n1)return;const past=i<n0,nx=Q[i+1];M.line(BR[i],s(a).a,s(b).b,{note:`<b>${i+1}</b>${q}`,noteAt:s(qs).a-.15,quiet:past,show:past?-1:s(qs).a-.25,noteDim:nx?s(nx[1]).a-.3:undefined})});return M}
chapter(3,'The first message','Four questions, then one last line.',s(1).a-.35,8);
/* the lazy version */
seq('A',s(3).a-.3,{src:'chat and results: illustration'},g=>{push(.02);const C=chat(g,{x:70,y:96,w:600,h:888,ph:'Describe what you want…'}),P=panel(g,{x:694,y:96,w:1156,h:888,title:'Habit tracker'});
  C.say('make me a habit tracker',s(1).a+.45,s(1).a+1.6,s(1).b+.25).think(s(1).b+.4,s(2).a-.05).reply('Here’s a habit tracker.',s(2).a,{dur:.3});
  const W=[['a calendar?',c=>{c.style.background='#e8e5dc';for(let i=0;i<28;i++)mk(c,'','',`position:absolute;left:${30+(i%7)*52}px;top:${64+Math.floor(i/7)*52}px;width:42px;height:42px;border-radius:8px;background:${[3,4,9,10,11,17].includes(i)?'#6f9fe8':'#cfcabd'}`);mk(c,'','','position:absolute;left:30px;top:24px;width:150px;height:18px;border-radius:5px;background:#a9a498')}],
    ['charts and a sign-up?',c=>{[90,150,70,190,120,160].forEach((h,i)=>mk(c,'','',`position:absolute;left:${34+i*58}px;bottom:84px;width:40px;height:${h}px;border-radius:8px 8px 0 0;background:#8b7fd6`));mk(c,'','','position:absolute;left:34px;right:34px;bottom:22px;height:44px;border-radius:12px;background:#8b7fd6;color:#fff;font:600 21px/44px Inter,sans-serif;text-align:center').textContent='Sign up to continue'}],
    ['a premium banner?',c=>{mk(c,'','','position:absolute;left:0;right:0;top:0;height:60px;background:#e9b44c;color:#2a2110;font:700 22px/60px Inter,sans-serif;text-align:center').textContent='★ Go Premium';[0,1,2,3].forEach(i=>{mk(c,'','',`position:absolute;left:30px;right:30px;top:${84+i*56}px;height:42px;border-radius:10px;background:#2c2c30`)})}]];
  const hold=mk(g,'sub','waiting for a first message',`left:694px;width:1156px;top:520px;text-align:center;font-size:30px`);fade(hold,s(1).a-.2,{out:s(2).a-.2});
  W.forEach(([cap,draw],i)=>{const at=s(2).a+.05+i*1.15,c=mk(g,'minia','',`left:${694+368}px;top:${96+252}px;width:420px;height:320px;border-radius:14px;transform:scale(2);transform-origin:50% 50%`);draw(c);const l=mk(g,'kcap',cap,`left:${694+40}px;top:${96+790}px;font-size:30px;z-index:5`);cue('pop',at,i);
    on(t=>{const u=eo(prog(t,at,at+.3))*(i<2?1-prog(t,at+1.1,at+1.3):1);c.style.opacity=u;l.style.opacity=u})})});
/* who it's for, what it does */
seq('B1',s(12).a-.3,{},g=>{push(.025);brief(g,760,230,1040,430,'l',0,2);
  [1,2,3,4].forEach((n,i)=>{const e=mk(g,'','',`position:absolute;left:${1050+i*130}px;top:370px;width:84px;height:84px;border-radius:50%;border:3px solid ${CL};color:${CL};font:700 40px/78px 'Inter Display',Inter,sans-serif;text-align:center`);e.textContent='?';enter(e,w(3,'four questions')-.45+i*.13,{dy:16,f:i,out:s(4).a-.45})});
  const c1=mk(g,'chip',SV(IC.phone,38,CL)+'<span style="margin-left:14px">so it has to fit a small screen</span>','right:1206px;top:338px;display:flex;align-items:center;font-size:31px;padding:14px 24px');enter(c1,s(6).a+.1,{dy:14,out:s(7).a-.45});
  [0,1,2].forEach(i=>{const d=mk(g,'','',`position:absolute;left:${586+i*46}px;top:424px;width:30px;height:30px;border-radius:50%;border:3px solid ${CL}`),at=s(9+i).a+.1;cue('tick',at);on(t=>{const u=eo(prog(t,s(8).a,s(8).a+.3)),k=eo(prog(t,at,at+.25));d.style.opacity=u;d.style.background=k>.5?CL:'transparent';d.style.transform=`scale(${1+.3*Math.sin(Math.PI*prog(t,at,at+.35))})`})})});
/* how it looks, what it leaves out, and the last line */
seq('B2',s(23).a-.3,{src:'academy.claude.com  ·  Build custom artifacts with Claude'},g=>{push(.025);const M=brief(g,120,130,1040,650,'r',2,4);
  M.line(BR[4],w(22,'Build')-.15,s(22).b,{col:CL,note:'<b>+</b>one last line',noteAt:s(22).a-.15,show:s(22).a-.25});
  ['kerning','hex codes','grids'].forEach((n,i)=>{const e=mk(g,'chip',n,`left:${1264+i*186}px;top:462px;font-size:29px;padding:11px 20px;color:#aaa69c;background:#1f1f20;border-color:#333334`),st=mk(e,'','','position:absolute;left:10px;top:50%;height:3px;width:0;background:#e06c5f;border-radius:2px'),at=s(13).a+i*.14;enter(e,at,{dy:12,out:s(14).a+.9,snd:i?null:'pop'});on(t=>{st.style.width=(prog(t,at+.5,at+.75)*86)+'%'})});
  const sk=mk(g,'chip','the one people skip',`left:1264px;top:596px;font-size:29px;padding:11px 20px;color:${CL};border-color:#6a4a3e`);enter(sk,w(18,'skip')-.25,{dy:12,out:s(22).a-.6});
  const cr=crop(g,'ac_ask.jpg',160,378,790,66,1.5,120,838);enter(cr.el,w(22,'Build')+.1,{dy:16,f:1});hlc(cr,BX.ac_ask.build,w(22,'Build')+.6)});
/* not sure what to write? */
seq('E',s(26).a-.3,{src:'academy.claude.com  ·  Build custom artifacts with Claude',light:1},g=>{const bw=pg(g,'ac_ask.jpg',900,'#f9f9f7');cam(bw,[[s(23).a-.3,V(146,96,818)],[s(26).a-.3,V(150,98,810)]]);hl(bw,BX.ac_ask.interview,w(24,'Interview me')-.35);hl(bw,BX.ac_ask.ifnot,s(25).a-.15)});
/* send it, see what came back, then use it: one take */
seq('F',s(42).a-.3,{src:'chat: illustration  ·  right: the real app after message 1, running live'},g=>{const W=workspace(g,{v:1,ph:'Reply…'}),t0=s(26).a-.3,sd=s(26).a+.15,op=w(27,'the app opens')-.3,L=W.L,pn=w(41,'narrow')-.5;
  W.C.say(BR.join(' '),-5,-4,sd,{fs:20}).think(sd+.3,op-.1).reply('Here’s your habit tracker.',op,{dur:.35,chip:'Habit tracker'});
  [W.P.el,L.wrap].forEach(el=>on(t=>{const u=eo(prog(t,op,op+.6));el.style.opacity=u;el.style.transform=`translateX(${(1-u)*240}px)`}));cue('whoosh',op);
  /* what came back */
  L.hl('form',s(29).a-.1,s(29).a+.9,{pad:8}).add('Walk 20 minutes',s(29).a+.3,s(29).b+.05,s(29).b+.25).hl('.tick',s(30).a-.05,s(30).b+.3,{pad:8}).hl('.streak',s(31).a-.05,s(31).b+.3,{pad:8}).tick(0,s(32).a+.25);
  /* use it */
  const yt=mk(g,'kcap',SV(IC.search,28,CL,2.2)+'now test it yourself',`left:${W.px+W.pw-420}px;top:${W.y-78}px;font-size:28px`);enter(yt,s(35).a-.1,{dy:-12,out:pn-.2});
  L.add('Read 10 pages',s(36).a-.8,s(36).a+.25,s(36).b).tick(1,s(37).a+.2).tick(1,s(38).a+.25).add('Become a morning person, somehow',s(39).a+.05,s(39).b-.35,s(39).b-.1).click('form button',w(40,'press')+.3);
  const nb=mk(g,'kcap',SV(IC.check,28,GRN,2.6)+'empty box: nothing breaks',`left:${W.px+W.pw-560}px;top:${W.y+W.h-130}px;font-size:28px;z-index:12`);enter(nb,w(40,'press')+.7,{dy:12,out:pn-.1});
  /* as narrow as a phone */
  L.o.center=1;L.width(pn,pn+1.0,930,390);cue('whoosh',pn);on(t=>{const x=parseFloat(L.wrap.style.left),wd=parseFloat(L.wrap.style.width);if(t>=pn){W.P.el.style.left=(x-1.5)+'px';W.P.el.style.width=(wd+3)+'px'}});
  const pl=mk(g,'kcap',SV(IC.phone,30,CL,2)+'phone width',`left:${W.px+W.pw/2+260}px;top:${W.y+400}px;font-size:28px`);enter(pl,pn+1.0,{dy:12})});
/* two lists */
seq('I',DUR,{src:'left: the real app after message 1, running live'},g=>{push(.02);
  const L=liveApp(g,{x:100,y:250,w:800,h:580,vw:780,v:1});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';L.seed([['Walk 20 minutes',1],['Read 10 pages',0],['Become a morning person, somehow',0]]).hl('.habit:last-child',w(45,'ridiculous')-.3,undefined,{pad:5});enter(L.wrap,s(42).a-.2);
  const mkL=(x,title,at)=>{const k=mk(g,'card','',`left:${x}px;top:230px;width:400px;height:600px`);mk(k,'who',title,'left:38px;top:34px;font-size:40px');enter(k,at,{f:x>1200?1:0});return k};
  const Wr=mkL(960,'What’s wrong',w(43,'wrong')-.3),Ms=mkL(1400,'What’s missing',w(43,'missing')-.3);
  [0,1].forEach(i=>mk(Wr,'','',`position:absolute;left:38px;right:38px;top:${128+i*96}px;height:72px;border-radius:16px;border:2.5px dashed #47453f`));
  const ok=mk(Wr,'','',`position:absolute;left:38px;right:38px;top:340px;display:flex;align-items:center;gap:14px;font:500 30px Inter,sans-serif;color:#9a968c`);ok.innerHTML=SV(IC.check,34,GRN,2.6)+'nothing yet';fade(ok,s(44).a+.2);cue('tick',s(44).a+.2);
  [['history','no history'],['a total for today','no total'],['a delete button','no way to remove']].forEach(([n,key],i)=>{const r=mk(Ms,'','',`position:absolute;left:38px;right:38px;top:${128+i*96}px;height:72px;border-radius:16px;background:#242425;border:1.5px solid #3b3b3c;display:flex;align-items:center;font:600 30px Inter,sans-serif;color:#f2f2f2;white-space:pre`);
    r.innerHTML=`<span style="width:40px;height:40px;border-radius:50%;background:${CL};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;margin:0 16px 0 16px">${i+1}</span>${n}`;enter(r,w(45,key)-.25,{f:i,dy:18})})});
finishLive();
