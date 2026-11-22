const s=i=>S('c9',i),w=(i,x,d)=>W('c9',i,x,d);
chapter(9,'Gemini Live and your privacy','Talking to Gemini, and the settings worth checking',s(2).a-.25);
const RC=['Interview practice','Inbox clean-up','Weekly meal plan'];PRELOAD.push('../assets/own/thumb_cl.jpg');
/* B: Gemini Live on the phone */
seq('B',s(8).a-.25,{},g=>{const t0=s(2).a-.2,k3=s(3).a,k4=s(4).a,k5=s(5).a,k6=s(6).a,k7=s(7).a;
  const P=gphone(g,760,70,940),M=gmobile(P);mk(P.s,'gmgreet','Where should we start?',`top:${300*M.sc}px;font-size:${34*M.sc}px`);enter(P.f,t0,{dy:60});
  const lb=['iPhone','Android'].map((x,i)=>{const e=mk(g,'gmchip',x,`left:${520+i*700}px;top:480px`);fade(e,t0+.4+i*.2,{out:k3});return e});
  on(t=>{const u=Math.sin(Math.PI*prog(t,k3-.2,k3+.8));M.live.style.boxShadow=u>0?`0 0 0 ${8*u}px rgba(168,199,250,.6)`:'none'});cue('tick',k3);
  /* the Live screen */
  const L=mk(P.s,'','','position:absolute;inset:0;background:radial-gradient(ellipse 80% 45% at 50% 100%,rgba(66,133,244,.55),rgba(155,114,203,.25) 45%,#0f0f0f 80%);z-index:4');
  const cap=mk(L,'','','position:absolute;left:34px;right:34px;top:150px;font:400 30px/1.45 GSF;color:#e3e3e3');
  const bar=mk(L,'',[['cam','#e3e3e3'],['screen','#e3e3e3'],['<rect x="7" y="6" width="3.5" height="12" rx="1"/><rect x="13.5" y="6" width="3.5" height="12" rx="1"/>','#e3e3e3'],['<path d="M6 6l12 12M18 6L6 18"/>','#fff']].map(([ic,c],i)=>`<span class="gml${i}" style="width:86px;height:86px;border-radius:50%;background:${i===3?'#d93025':'#2c2e31'};display:flex;align-items:center;justify-content:center">${GS(ic,38,c,2)}</span>`).join(''),'position:absolute;left:0;right:0;bottom:70px;display:flex;justify-content:center;gap:26px');
  const camv=mk(L,'','<svg viewBox="0 0 400 500" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><rect width="400" height="500" fill="#5b6f7d"/><rect y="330" width="400" height="170" fill="#8a7259"/><circle cx="200" cy="300" r="120" fill="none" stroke="#222" stroke-width="22"/><circle cx="200" cy="300" r="18" fill="#bbb"/><path d="M200 300 L120 210 M200 300 L290 230 M200 300 L215 420" stroke="#ccc" stroke-width="5"/></svg>','position:absolute;left:30px;right:30px;top:260px;height:440px;border-radius:30px;overflow:hidden');
  const T1='To keep your answers clear, start with the situation, then what you did, and then the result, and',T2='Sure, a shorter version: situation, action, result.';
  on(t=>{const u=eo(prog(t,k3+.2,k3+.6));L.style.opacity=u;L.style.display=u>0?'block':'none';
    let c='';if(t<k4)c=typed(T1,t,k3+.8,k4+.2);else if(t<k4+.8)c=T1.slice(0,Math.floor(T1.length*.6))+'…';else c=typed(T2,t,k4+.9,k4+2);cap.textContent=c;cap.style.opacity=1-prog(t,k5-.3,k5);
    const cv=eo(prog(t,w(5,'camera')-.1,w(5,'camera')+.3))*(1-prog(t,w(5,'share')-.2,w(5,'share')+.1));camv.style.opacity=cv;
    bar.querySelector('.gml0').style.background=cv>.5?'#a8c7fa':'#2c2e31';bar.querySelector('.gml1').style.background=t>=w(5,'share')&&t<k6?'#a8c7fa':'#2c2e31'});
  const it=mk(g,'gmcard',`${GS('mic',30,'#a8c7fa',1.8)}<span style="font:500 24px GSF">You talk over it, it stops and listens</span>`,'left:1240px;top:300px;padding:20px 26px;display:flex;align-items:center;gap:12px');fade(it,k4,{out:k5});
  const U=['Rehearse an interview','Plan an event','Think out loud'];U.forEach((x,i)=>{const e=mk(g,'gmcard',`<span style="font:500 26px GSF">${x}</span>`,`left:${1240}px;top:${300+i*120}px;padding:24px 30px`);const at=w(6,['Rehearse','plan','think'][i])-.15;cue('pop',at);fade(e,at,{out:k7+1.5})});
  const fr=mk(g,'gmcard',`<span class="gmlock" style="font-size:20px">Free plan</span><span style="font:500 26px GSF">Gemini Live</span>`,'left:260px;top:460px;padding:22px 28px;display:flex;align-items:center;gap:14px');enter(fr,k7-.1)});
/* C: Google's page: not in the web app */
seq('C',s(9).a-.25,{light:1},g=>{const b=BX.gm_live,bw=pg(g,'gm_live.jpg',b._h);cam(bw,[[s(8).a-.2,V(180,420,860)],[s(9).a,V(200,460,800)]]);hl(bw,b.web,s(8).a)});
/* D: privacy: History */
const FIVE=['History','Auto-delete','History off','Training','Google’s own advice'];
function five(g,k){const e=mk(g,'',FIVE.map((x,i)=>`<span style="display:flex;align-items:center;gap:10px;padding:8px 18px;border-radius:22px;font:500 20px GSF;${i===k?'background:#004a77;color:#c2e7ff':'color:#7d8085'}"><b style="font-weight:600">${i+1}</b>${x}</span>`).join(''),'position:absolute;left:0;right:0;top:8px;display:flex;justify-content:center;gap:10px;z-index:9');return e}
seq('D',s(16).a-.25,{},g=>{const t0=s(9).a-.2,k10=s(10).a,k12=s(12).a,k13=s(13).a,k14=s(14).a,k15=s(15).a;
  const sh=mk(g,'',GS('shield',150,'#a8c7fa',1.2),'position:absolute;left:885px;top:330px');on(t=>{const u=eo(prog(t,t0,t0+.4))*(1-prog(t,k12-.3,k12));sh.style.opacity=u;sh.style.transform=`scale(${lerp(.7,1,u)})`});
  FIVE.forEach((x,i)=>{const e=mk(g,'gmchip',`<b style="font-weight:600">${i+1}</b>${x}`,`left:${300+i*270}px;top:600px`);const at=k10+.1+i*.12;cue('pop',at,i);on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k12-.3,k12));e.style.opacity=u})});
  const tp=five(g,0);fade(tp,k12);
  const A=gapp(g,{recents:RC,title:''});on(t=>{const u=eo(prog(t,k12-.1,k12+.3));A.win.style.opacity=u;A.win.style.display=u>0?'block':'none'});gside(A,'settings',k14-.2,k14+.6);
  const P=gpage(A,k12+.1);mk(P,'','<h2>Gemini history</h2>','position:absolute;left:80px;top:90px');
  const r=gtoggle(P,80,190,1100,'History','On by default if you’re 18 or over. Chats are kept in your Google Account.',1);on(t=>{r.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k13-.1,k13+1.5))}px rgba(138,180,248,.7)`});
  const del=mk(P,'gmpbtn',`${GS('trash',22,'#e3e3e3',1.8)}Delete`,'position:absolute;left:80px;top:340px');
  const items=['Last hour','Last day','Custom range','All time'],KW=['hour','last day','custom','everything'];
  const dm=mk(P,'gmpop',items.map((x,i)=>`<div class="gmr gmd${i}"><span>${x}</span><span class="gmhl"></span></div>`).join(''),'left:80px;top:400px;width:320px');
  on(t=>{const u=eo(prog(t,k15-.2,k15+.1));dm.style.opacity=u;dm.style.display=u>0?'block':'none';del.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k15-.4,k15+.4))}px rgba(138,180,248,.7)`;
    let c=-1;KW.forEach((k,i)=>{if(t>=w(15,k)-.2)c=i});items.forEach((x,i)=>{dm.querySelector('.gmd'+i+' .gmhl').style.opacity=i===c?1:0})});cue('pop',k15-.2)});
/* E: auto-delete */
seq('E',s(20).a-.25,{},g=>{const t0=s(16).a-.2,k18=s(18).a,k19=s(19).a;five(g,1);
  const A=gapp(g,{recents:RC,title:''});const P=gpage(A,-1);mk(P,'','<h2>Gemini history</h2>','position:absolute;left:80px;top:90px');
  const O=['3 months','18 months','36 months','Don’t auto-delete history'],KW=['three','eighteen','thirty-six','off'];
  const D=mk(P,'gmcard','<div style="font:500 26px GSF;margin-bottom:16px">Auto-delete history older than</div>'+O.map((x,i)=>`<div class="gmo${i}" style="display:flex;align-items:center;gap:16px;height:62px;font:400 24px GSF"><span class="gmrad" style="width:28px;height:28px;border-radius:50%;border:3px solid #8e918f;display:flex;align-items:center;justify-content:center"><i style="width:14px;height:14px;border-radius:50%;background:#a8c7fa;display:block"></i></span>${x}${i===1?'<span class="gmlock" style="margin-left:14px">Default</span>':''}</div>`).join(''),'left:80px;top:190px;width:760px;padding:28px 32px');
  const sel=t=>t<k19?1:(t<w(19,'thirty-six')?0:(t<w(19,'off')-.1?2:3));
  on(t=>{const c=sel(t);O.forEach((x,i)=>{const r=D.querySelector('.gmo'+i+' .gmrad');r.style.borderColor=i===c?'#a8c7fa':'#8e918f';r.firstChild.style.opacity=i===c?1:0});D.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k18-.1,k18+1.4))}px rgba(138,180,248,.7)`});
  const b=BX.gm_hist,cr=crop(g,'gm_hist.jpg',180,1050,860,320,1.05,780,650);cr.el.style.zIndex=8;hlc(cr,b.auto,k18+.2);hlc(cr,b.opts,k19+.1);fade(cr.el,k18-.1)});
/* F: around two months even with History off */
seq('F',s(22).a-.25,{light:1},g=>{const t0=s(20).a-.2,b=BX.gm_hist,bw=pg(g,'gm_hist.jpg',b._h);five(g,2);cam(bw,[[t0,V(190,180,820)],[s(22).a,V(200,200,780)]]);hl(bw,b.two,w(21,'two months')-.3)});
/* G: training setting */
seq('G',s(28).a-.25,{},g=>{const t0=s(22).a-.2,k24=s(24).a,k25=s(25).a,k26=s(26).a,k27=s(27).a;five(g,3);
  const A=gapp(g,{recents:RC,title:''});gside(A,'settings',k26-.2,k26+.6);const P=gpage(A,-1);mk(P,'','<h2>Gemini history</h2>','position:absolute;left:80px;top:90px');
  const BOX=(on_)=>`<span style="display:inline-flex;width:32px;height:32px;border-radius:7px;align-items:center;justify-content:center;flex:none;${on_?'background:#a8c7fa':'border:2.5px solid #8e918f'}">${on_?GS('check',22,'#062e6f',3):''}</span>`;
  const c=mk(P,'gmcard',`<div style="font:500 24px GSF;margin-bottom:18px">History settings</div><div class="gmt1" style="display:flex;align-items:center;gap:16px;height:70px;padding:0 14px;border-radius:14px"></div><div class="gmt2" style="display:flex;align-items:center;gap:16px;height:70px;padding:0 14px;border-radius:14px"></div>`,'left:80px;top:190px;width:1100px;padding:28px 30px');
  const r1=c.querySelector('.gmt1'),r2=c.querySelector('.gmt2'),un=w(27,'Untick')-.1;cue('tick',un);
  on(t=>{r1.innerHTML=BOX(t<un+.2)+'<span style="font:400 24px GSF">Chat content including text & attachments</span>'+(t>=k25-.1?'<span class="gmlock" style="margin-left:auto">On by default for adults</span>':'');
    r2.innerHTML=BOX(false)+'<span style="font:400 24px GSF">Audio and Gemini Live videos & screenshares</span><span style="margin-left:auto;font:400 18px GSF;color:#9aa0a6">Off by default</span>';
    r1.style.background=Math.sin(Math.PI*prog(t,k24-.1,k24+2.4))>0?`rgba(66,133,244,${.18*Math.sin(Math.PI*prog(t,k24-.1,k24+2.4))})`:'none';r2.style.opacity=eo(prog(t,k26,k26+.4))})});
/* H: Google's own advice */
seq('H',s(31).a-.25,{light:1},g=>{const t0=s(28).a-.2,b=BX.gm_share,bw=pg(g,'gm_share.jpg',b._h);five(g,4);cam(bw,[[t0,V(190,250,780)],[s(30).b,V(200,270,740)]]);hl(bw,b.conf,s(30).a-.1)});
/* I: the short version */
seq('I',s(36).a-.25,{},g=>{const t0=s(31).a-.2;
  const R=[['bolt','Start free, on Auto',s(32).a],['research','Deep Research for real research',s(33).a],['plug','Connect apps, set instructions, bring your memory',s(34).a],['task','Try one small task',s(35).a]];
  R.forEach(([ic,l,at],i)=>{const e=mk(g,'gmcard',`${GS(ic,40,'#a8c7fa',1.7)}<span style="font:500 30px GSF">${l}</span>`,`left:360px;top:${210+i*170}px;width:1200px;height:140px;display:flex;align-items:center;gap:26px;padding:0 40px`);cue('pop',at,i);
    on(t=>{const u=eo(prog(t,at-.1,at+.25));e.style.opacity=lerp(.0,1,u);e.style.transform=`translateX(${(1-u)*40}px)`;const hot=t>=at-.1&&t<(R[i+1]?R[i+1][2]-.1:s(36).a);e.style.borderColor=hot?'#8ab4f8':'#2c2d30'})});
  const sp=mk(g,'',GSP(90),'position:absolute;left:915px;top:60px');fade(sp,t0)});
/* J: end screen: the Claude guide */
seq('J',DUR,{},g=>{const t0=s(36).a-.2,k37=s(37).a;
  const th=mk(g,'','',`position:absolute;left:560px;top:200px;width:800px;height:450px;border-radius:22px;background:url(../assets/own/thumb_cl.jpg) center/cover;box-shadow:0 40px 100px rgba(0,0,0,.7)`);
  on(t=>{const u=eo(prog(t,t0+.2,t0+.7));th.style.opacity=u;th.style.transform=`translateY(${(1-u)*40}px) scale(${lerp(.94,1,u)+.04*Math.sin(Math.PI*prog(t,k37-.1,k37+.8))})`;th.style.boxShadow=`0 40px 100px rgba(0,0,0,.7),0 0 0 ${6*Math.sin(Math.PI*prog(t,k37-.1,k37+.8))}px rgba(138,180,248,.7)`});cue('whoosh',t0+.2);
  const lab=mk(g,'','How to Use Claude: The Complete Beginner’s Guide','position:absolute;left:0;right:0;top:690px;text-align:center;font:500 34px GSF;color:#e8eaed');fade(lab,t0+.5)});
finish();
