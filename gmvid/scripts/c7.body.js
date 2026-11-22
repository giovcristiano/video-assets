const s=i=>S('c7',i),w=(i,x,d)=>W('c7',i,x,d);
chapter(7,'Make Gemini yours','Apps, memory, instructions, switching and skills',s(3).a-.25);
const RC=['Weekly meal plan','Inbox catch-up','Lighthouse painting'];
const LG=n=>`<img src="../assets/logos/${n}.svg" style="width:100%;height:100%;object-fit:contain;display:block">`;['gmail','gcal','gdrive','g_docs','g_sheets','g_slides','g_keep'].forEach(n=>PRELOAD.push(`../assets/logos/${n}.svg`));
const NUM=(n,at,lab)=>{const e=mk(document.getElementById(CUR.id+'g'),'',`<span style="font:500 26px GSF;color:#c2e7ff;background:#004a77;border-radius:22px;padding:6px 18px">${n}</span><span style="font:500 28px GSF;margin-left:16px">${lab}</span>`,'position:absolute;left:1450px;top:4px;display:flex;align-items:center;z-index:9');fade(e,at);return e};
/* B: Connected Apps */
seq('B',s(10).a-.25,{},g=>{const t0=s(3).a-.2,k5=s(5).a,k6=s(6).a,k7=s(7).a,k8=s(8).a,k9=s(9).a;NUM('1',t0,'Connected Apps');
  /* logos */
  const L=[['gmail','Gmail'],['gcal','Calendar'],['gdrive','Drive'],['g_docs','Docs']];const T=[['video','YouTube'],['globe','Maps'],['music','Spotify']];
  L.forEach(([n,l],i)=>{const at=w(5,l)-.15,e=mk(g,'gmcard',`<div style="width:90px;height:90px">${LG(n)}</div><div style="font:500 22px GSF;margin-top:14px">${l}</div>`,`left:${200+i*230}px;top:170px;width:200px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center`);cue('pop',at);
    on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k7-.3,k7));e.style.opacity=u;e.style.display=u>0?'flex':'none';e.style.transform=`translateY(${(1-u)*20}px)`})});
  T.forEach(([ic,l],i)=>{const at=w(5,l)-.15,e=mk(g,'gmcard',`${GS(ic,60,'#a8c7fa',1.5)}<div style="font:500 22px GSF;margin-top:14px">${l}</div>`,`left:${200+(i+4)*230}px;top:170px;width:200px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center`);cue('pop',at);
    on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k7-.3,k7));e.style.opacity=u;e.style.display=u>0?'flex':'none';e.style.transform=`translateY(${(1-u)*20}px)`})});
  const F=mk(g,'gmcard',`<div style="font:400 22px GSF;color:#a8abb0">Google, 13 Oct 2026</div><div style="font:500 34px GSF;margin:10px 0 20px">More than 40 apps</div><div style="display:flex;gap:12px">${['Instacart','OpenTable','Adobe','Shopify'].map(x=>`<span class="gmpbtn">${x}</span>`).join('')}</div>`,'left:200px;top:440px;padding:30px 36px');
  on(t=>{const u=eo(prog(t,k6-.1,k6+.3))*(1-prog(t,k7-.3,k7));F.style.opacity=u;F.style.display=u>0?'block':'none'});cue('pop',k6-.1);
  /* @ an app */
  const A=gapp(g,{recents:RC});ggreet(A,'Where should we start?',k7,w(8,'week')+.2);on(t=>{const u=eo(prog(t,k7-.2,k7+.2))*(1-prog(t,k9-.2,k9));A.win.style.opacity=u;A.win.style.display=u>0?'block':'none'});
  A.typeIn('@',w(7,'at sign')-.1,w(7,'at sign'),w(7,'pick')+.3);
  gmenu(A,[['#','Apps'],['','<img src="../assets/logos/gmail.svg" style="width:28px;height:28px;vertical-align:middle;margin-right:14px">Gmail'],['','<img src="../assets/logos/gcal.svg" style="width:28px;height:28px;vertical-align:middle;margin-right:14px">Google Calendar'],['','<img src="../assets/logos/gdrive.svg" style="width:28px;height:28px;vertical-align:middle;margin-right:14px">Google Drive'],['video','YouTube'],['globe','Google Maps']],w(7,'at sign')+.1,w(7,'pick')+.5,{w:420,left:4,sel:[[1,w(7,'pick')]]});
  A.say('@Gmail summarise my unread emails from this week',k8-.1,w(8,'week'),w(8,'week')+.25);
  A.reply('# 6 unread this week\n- **Dentist:** your appointment moved to Thursday at 3 pm\n- **Landlord:** the plumber comes Monday morning\n- **Bank:** your new card has been posted\n- 3 newsletters',w(8,'week')+.7,{dur:1.1,fs:24});
  /* Customize > Connectors */
  const B=gapp(g,{recents:RC,title:''});on(t=>{const u=eo(prog(t,k9-.2,k9+.2));B.win.style.opacity=u;B.win.style.display=u>0?'block':'none'});gside(B,'custom',w(9,'Customize')-.1,s(9).b+1);
  const P=gpage(B,w(9,'Customize')+.2);mk(P,'','<h2>Customize</h2>','position:absolute;left:80px;top:90px');
  const tabs=mk(P,'',['Discover','Connectors','Skills'].map(x=>`<span class="gmtab" style="padding:12px 24px;border-radius:24px;font:500 21px GSF">${x}</span>`).join(''),'position:absolute;left:80px;top:170px;display:flex;gap:10px');
  on(t=>{const k=t>=w(9,'Connectors')?1:0;[...tabs.children].forEach((e,i)=>{e.style.background=i===k?'#004a77':'none';e.style.color=i===k?'#c2e7ff':'#c4c7c5'})});cue('tick',w(9,'Connectors'));
  [['gmail','Gmail','Connected'],['gcal','Google Calendar','Connected'],['gdrive','Google Drive','Connected'],['g_keep','Google Keep','Add']].forEach(([n,l,st],i)=>{const e=mk(P,'gmcard',`<div style="width:44px;height:44px">${LG(n)}</div><span style="font:500 23px GSF">${l}</span><span style="margin-left:auto" class="gmpbtn${st==='Add'?' blue':''}">${st}</span>`,`left:80px;top:${250+i*104}px;width:1100px;height:88px;display:flex;align-items:center;gap:18px;padding:0 24px`);fade(e,w(9,'Connectors')+.1+i*.08)})});
/* C: Personal Intelligence */
seq('C',s(16).a-.25,{},g=>{const t0=s(10).a-.2,k12=s(12).a,k13=s(13).a,k14=s(14).a,k15=s(15).a;NUM('2',t0,'Personal Intelligence');
  const C0=[960,520],N=[['gmail','Gmail',-330,-190],['gcal','Calendar',330,-190],['gdrive','Drive',-420,90],['g_docs','Docs',420,90],['history','Past chats',0,280]];
  const core=mk(g,'gmcard',`${GSP(70)}<div style="font:500 24px GSF;margin-top:10px">Gemini</div>`,`left:${C0[0]-110}px;top:${C0[1]-100}px;width:220px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:40px`);fade(core,t0+.2);
  const sv=mk(g,'','<svg width="1920" height="1080" style="position:absolute;left:0;top:0"></svg>','position:absolute;inset:0');const S_=sv.firstChild;
  N.forEach(([n,l,dx,dy],i)=>{const x=C0[0]+dx,y=C0[1]+dy,e=mk(g,'gmcard',(n==='history'?GS('history',50,'#a8c7fa',1.6):`<div style="width:56px;height:56px">${LG(n)}</div>`)+`<span style="font:500 21px GSF;margin-top:8px">${l}</span>`,`left:${x-90}px;top:${y-70}px;width:180px;height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center`);
    const ln=document.createElementNS('http://www.w3.org/2000/svg','line');ln.setAttribute('x1',C0[0]);ln.setAttribute('y1',C0[1]);ln.setAttribute('x2',x);ln.setAttribute('y2',y);ln.setAttribute('stroke','#8ab4f8');ln.setAttribute('stroke-width','3');ln.setAttribute('stroke-dasharray','8 10');S_.appendChild(ln);
    const at=k12+i*.15;cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.35))*(1-prog(t,k13-.3,k13));e.style.opacity=u;ln.style.opacity=u*.8;ln.setAttribute('stroke-dashoffset',-t*30);core.style.opacity=1-prog(t,k13-.3,k13)})});
  const A=gapp(g,{recents:RC});on(t=>{const u=eo(prog(t,k13-.2,k13+.2));A.win.style.opacity=u;A.win.style.display=u>0?'block':'none'});ggreet(A,'Where should we start?',k13,k13+1.5);
  A.say('What did I search for last month?',k13,k13+.9,k13+1.1);A.reply('# Last month you searched most for\n- Flights to Tokyo in March\n- Family electric cars\n- Sourdough starter tips',k13+1.6,{dur:.9,fs:24});
  /* you choose the apps; off for one chat */
  const ch=mk(g,'gmcard','<div style="font:500 22px GSF;margin-bottom:10px">Connected Apps</div>','left:1290px;top:430px;width:520px;padding:22px 26px;z-index:6;background:#1e1f20;box-shadow:0 30px 70px rgba(0,0,0,.6)');
  [['gmail','Gmail',1,0],['gcal','Calendar',1,0],['gdrive','Drive',1,0],['g_docs','Docs',1,1]].forEach(([n,l,on_,flip],i)=>{const r=mk(ch,'',`<div style="width:34px;height:34px">${LG(n)}</div><span style="font:400 21px GSF">${l}</span><span class="gmtog" style="margin-left:auto"><i></i></span>`,'display:flex;align-items:center;gap:14px;height:56px');
    const tg=r.querySelector('.gmtog'),kk=tg.firstChild,ft=w(14,'choose')+.4;on(t=>{const v=flip&&t>ft?1-eo(prog(t,ft,ft+.25)):1;tg.style.background=v>.5?'#a8c7fa':'#3c4043';tg.style.borderColor=v>.5?'#a8c7fa':'#8e918f';kk.style.background=v>.5?'#062e6f':'#8e918f';kk.style.left=(5+20*v)+'px'})});
  on(t=>{const u=eo(prog(t,k14-.1,k14+.3))*(1-prog(t,k15-.2,k15));ch.style.opacity=u;ch.style.display=u>0?'block':'none'});cue('pop',k14-.1);
  const M=gmenu(A,[['#','Tools'],['brain','Personal Intelligence','','<span class="gmpit"></span>'],['research','Deep Research'],['canvas','Canvas']],w(15,'Tools')-.2,undefined,{w:470,left:60,sel:[[1,w(15,'Tools')+.2]]});
  const pit=M.el.querySelector('.gmpit'),ff=w(15,'Tools')+.5;cue('tick',ff);on(t=>{const v=1-eo(prog(t,ff,ff+.25));pit.innerHTML=`<span class="gmtog" style="display:block;background:${v>.5?'#a8c7fa':'#3c4043'};border-color:${v>.5?'#a8c7fa':'#8e918f'}"><i style="left:${5+20*v}px;background:${v>.5?'#062e6f':'#8e918f'}"></i></span>`})});
/* D: Settings > Personal Intelligence: memory, instructions, memory summary */
seq('D',s(25).a-.25,{},g=>{const t0=s(16).a-.2,k18=s(18).a,k19=s(19).a,k20=s(20).a,k21=s(21).a,k22=s(22).a,k23=s(23).a,k24=s(24).a;NUM('3',t0,'Memory and instructions');
  const A=gapp(g,{recents:RC,title:''});gside(A,'settings',k18-.1,k18+.6);
  const P=gpage(A,k18+.3,k23-.1);mk(P,'',`<h2>Personal Intelligence</h2>`,'position:absolute;left:80px;top:90px');
  const r1=gtoggle(P,80,190,1100,'Memory','Gemini can learn from your past chats',1);on(t=>{r1.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k19-.1,k19+1))}px rgba(138,180,248,.7)`});
  const r2=mk(P,'gmcard',`<div style="font:500 23px GSF">Instructions for Gemini</div><div style="font:400 18px GSF;color:#a8abb0;margin-top:6px">Applied to every chat</div><span class="gmpbtn" style="position:absolute;right:26px;top:24px">${GS('plus',20,'#e3e3e3',2.2)}Add</span><div class="gmins" style="margin-top:16px;font:400 22px GSF;color:#e3e3e3;min-height:30px"></div>`,'left:80px;top:330px;width:1100px;padding:22px 26px');
  on(t=>{r2.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k20-.1,k20+1))}px rgba(138,180,248,.7)`});gtype(r2.querySelector('.gmins'),'“Start every answer with a short summary.”',k21,k21+1.3);
  const r3=mk(P,'gmcard',`<div style="font:500 23px GSF">Memory summary</div><div style="font:400 18px GSF;color:#a8abb0;margin-top:6px">What Gemini understands about you</div>`,'left:80px;top:520px;width:1100px;padding:22px 26px');
  const ev=mk(P,'gmchip',`${GS('person',22,'#c2e7ff',1.8)}Anyone can add instructions`,'left:80px;top:650px;background:#004a77;color:#c2e7ff;border-color:#004a77');fade(ev,k22);
  /* memory summary page */
  const M=gpage(A,k23-.1);mk(M,'','<h2>Memory summary</h2>','position:absolute;left:80px;top:90px');
  const facts=['Lives in Sydney','Vegetarian','Training for a half marathon','Prefers short answers with bullet points'];
  const box=mk(M,'gmcard','','left:80px;top:190px;width:900px;padding:26px 30px');facts.forEach((f,i)=>{const e=mk(box,'',`<span>${f}</span>`,'font:400 24px/1.4 GSF;margin:10px 0;position:relative');if(i===0)e.className='gmf0';fade(e,k23+.2+i*.12)});
  const f0=box.querySelector('.gmf0 span');on(t=>{const c=t>=w(24,'tell')+1.4;f0.textContent=c?'Lives in Melbourne (moved from Sydney)':'Lives in Sydney';f0.style.color=c?'#a8c7fa':'#e3e3e3'});
  const ask=mk(M,'gmcard',`<span style="color:#9aa0a6">Update your memory summary</span>`,'left:80px;top:520px;width:900px;padding:20px 26px;background:#1e1f20');const at=mk(ask,'','','font:400 22px GSF;margin-top:8px');on(t=>{at.textContent=typed('I moved to Melbourne last month',t,k24,w(24,'tell')+1.1)});cue('type',k24,w(24,'tell')+1.1);cue('tick',w(24,'tell')+1.4)});
/* E: bring your memory from another AI */
seq('E',s(31).a-.25,{},g=>{const t0=s(25).a-.2,k27=s(27).a,k28=s(28).a,k29=s(29).a,k30=s(30).a;NUM('4',t0,'Switching from another AI');
  const b=BX.gm_import,bw=pg(g,'gm_import.jpg',b._h);cam(bw,[[t0,V(170,640,860)],[k28,V(170,660,860)],[k30,V(170,1080,860)]]);hl(bw,b.mem,w(27,'Import')-.2,k28);hl(bw,b.gpt,w(30,'ChatGPT')-.2);hl(bw,b.cl,w(30,'Claude')-.2);
  on(t=>{const v=1-eo(prog(t,k28-.2,k28+.1))+eo(prog(t,k30-.2,k30+.1));bw.root.style.opacity=clamp(v,0,1)});
  /* the steps */
  const st=[['copy','Copy Gemini’s prompt',k28],['chat','Paste it into your old AI',w(28,'paste')],['copy','Copy its answer',w(29,'answer')-.2],['brain','Paste it back: Add memory',w(29,'back')]];
  st.forEach(([ic,l,at],i)=>{const e=mk(g,'gmcard',`<span style="width:46px;height:46px;border-radius:50%;background:#004a77;color:#c2e7ff;font:600 22px/46px GSF;text-align:center;flex:none">${i+1}</span>${GS(ic,30,'#a8c7fa',1.8)}<span style="font:500 26px GSF">${l}</span>`,`left:${380}px;top:${210+i*150}px;width:1160px;height:120px;display:flex;align-items:center;gap:22px;padding:0 30px`);
    cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k30-.3,k30));e.style.opacity=u;e.style.display=u>0?'flex':'none';e.style.transform=`translateX(${(1-u)*30}px)`})});
  const z=mk(g,'gmcard',`${GS('folder',40,'#a8c7fa',1.6)}<div><div style="font:500 26px GSF">chat-history.zip</div><div style="font:400 20px GSF;color:#a8abb0;margin-top:4px">Your full chat history · up to 5 GB</div></div>`,'left:1180px;top:820px;padding:24px 30px;display:flex;align-items:center;gap:18px;z-index:6;background:#1e1f20;box-shadow:0 30px 70px rgba(0,0,0,.6)');
  on(t=>{const u=eo(prog(t,w(30,'zip')-.3,w(30,'zip')));z.style.opacity=u;z.style.transform=`translateY(${(1-u)*30}px)`});cue('pop',w(30,'zip')-.3)});
/* F: skills */
seq('F',s(36).a-.25,{},g=>{const t0=s(31).a-.2,k33=s(33).a,k34=s(34).a,k35=s(35).a;NUM('5',t0,'Skills');
  const A=gapp(g,{recents:RC,title:''});gside(A,'custom',t0+.2,k33+1);
  const P=gpage(A,t0+.3,k34+.2);mk(P,'','<h2>Customize</h2>','position:absolute;left:80px;top:90px');mk(P,'',['Discover','Connectors','Skills'].map((x,i)=>`<span style="padding:12px 24px;border-radius:24px;font:500 21px GSF;${i===2?'background:#004a77;color:#c2e7ff':'color:#c4c7c5'}">${x}</span>`).join(''),'position:absolute;left:80px;top:170px;display:flex;gap:10px');
  const sk=mk(P,'gmcard',`<div style="display:flex;align-items:center;gap:14px;font:500 26px GSF">${GS('custom',30,'#a8c7fa',1.8)}weekly-meal-plan</div><div style="font:400 21px/1.6 GSF;color:#c4c7c5;margin-top:14px">Plan 5 vegetarian dinners for two.<br>Use what's in season. Keep each under 30 minutes.<br>End with one shopping list, grouped by aisle.</div>`,'left:80px;top:250px;width:820px;padding:28px 30px');fade(sk,k33);
  ['Write once','Reuse in any chat or task'].forEach((x,i)=>{const e=mk(P,'gmchip',x,`left:${960}px;top:${270+i*70}px`);fade(e,k33+.5+i*.4)});
  /* call it with a slash */
  A.typeIn('/',w(34,'slash')-.1,w(34,'slash'),k35-.2);gmenu(A,[['#','Skills'],['custom','weekly-meal-plan'],['custom','polite-reply'],['custom','study-buddy']],w(34,'slash')+.1,k35-.3,{w:420,left:4,sel:[[1,w(34,'name')]]});
  const auto=mk(g,'gmcard',`${GSP(30)}<span style="font:500 23px GSF">Uses a skill on its own when it fits</span>`,'left:1180px;top:140px;padding:20px 26px;display:flex;align-items:center;gap:12px;z-index:6');
  on(t=>{const u=eo(prog(t,k34,k34+.3))*(1-prog(t,k35-.3,k35));auto.style.opacity=u;auto.style.display=u>0?'flex':'none'});
  const b=BX.gm_gems,bw=pg(g,'gm_gems.jpg',b._h);cam(bw,[[k35,V(170,100,880)],[DUR,V(180,120,840)]]);hl(bw,b.nov,k35+.2);hl(bw,b.auto,w(35,'automatically')-.4);
  on(t=>{const v=eo(prog(t,k35-.2,k35+.2));bw.root.style.opacity=v;bw.root.style.display=v>0?'block':'none';A.win.style.opacity=1-v})});
/* G: where each one works */
seq('G',DUR,{},g=>{const t0=s(36).a-.2;
  const R=[['Personal Intelligence','18+','Not in UK, EEA, Switzerland, Nigeria'],['Memory summary','18+','Not in UK, EEA, Switzerland, Nigeria'],['Import memory and chats','18+','Not in UK, EEA, Switzerland'],['Skills','18+',''],['Instructions for Gemini','','All users']];
  R.forEach(([l,a,b],i)=>{const e=mk(g,'gmcard',`<span style="font:500 26px GSF;width:420px">${l}</span>${a?`<span class="gmlock" style="font-size:17px">${a}</span>`:''}<span style="font:400 21px GSF;color:#a8abb0;margin-left:auto">${b}</span>`,`left:260px;top:${200+i*130}px;width:1400px;height:104px;display:flex;align-items:center;gap:18px;padding:0 30px`);enter(e,t0+.2+i*.15,{dy:20})});
  const n=mk(g,'',`${GS('link',24,'#9aa0a6',2)}Links to each help page are in the description`,'position:absolute;left:0;right:0;top:890px;display:flex;justify-content:center;align-items:center;gap:12px;font:400 24px GSF;color:#9aa0a6');fade(n,s(37).a)});
finish();
