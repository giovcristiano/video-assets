/* thumbnail sources: one 1-second slot per picture; tsrc_shots.py photographs #shot<i> at t=i+.5 */
const NS={nodrift:1,nocut:1};let _i=0;const slot=(build)=>{const a=_i;_i++;seq('T'+a,_i,NS,g=>{const r=build(g,a);r.id='shot'+a})};
/* 0 greeting */
slot(g=>{const A=gapp(g,{x:160,y:90,w:1600,h:900,recents:['Weekend in Lisbon','Fix my CV','Dinner ideas']});ggreet(A,'Where should we start?',-5);return A.win});
/* 1 model menu */
slot(g=>{const A=gapp(g,{x:300,y:120,w:1320,h:840,side:false,mode:false});ggreet(A,'Where should we start?',-5);
  gmenu(A,[['#','Model'],['bolt','Auto','Picks the model for you'],'-',['bolt','Hydrogen','Fast, everyday help'],['brain','Neon','Deeper analysis',GS('check',22,'#a8c7fa',2.4)],['star','Carbon','Advanced coding, hardest problems']],-5,undefined,{right:60,w:520,sel:[[4,-5]]});return A.win});
/* 2 plans */
slot(g=>{const c=mk(g,'gmcard','',`left:160px;top:180px;width:1600px;height:600px;background:#141516`);
  [['Free','$0','Auto'],['AI Plus','$4.99','Hydrogen'],['AI Pro','$19.99','Neon'],['AI Ultra','$99.99','Carbon']].forEach(([n,p,m],i)=>{mk(c,'gmcard',`<div style="font:500 34px GSF;color:#c4c7c5">${n}</div><div style="font:500 84px GSF;margin-top:30px">${p}</div><div style="font:400 26px GSF;color:#a8abb0;margin-top:6px">a month</div><div style="font:500 30px GSF;margin-top:46px;color:#a8c7fa">${m}</div>`,`left:${30+i*392}px;top:30px;width:370px;height:540px;padding:40px 34px;${i===0?'border-color:#8ab4f8':''}`)});return c});
/* 3 task panel */
slot(g=>{const A=gapp(g,{x:160,y:90,w:1600,h:900,recents:['Inbox clean-up','Tokyo flight watch'],title:'Inbox clean-up',mode:'Task'});A.sent('Go through my inbox, summarise the newsletters, and unsubscribe me from the ones I never open');
  A.reply('# Plan\n1. Find newsletters from the last 3 months\n2. Summarise each one in a line\n3. Check which ones you never open\n4. Unsubscribe from those',-5,{dur:.1,quiet:1,fs:24,acts:false});
  const P=A.panel({at:-5,title:'Work',w:600,btns:[]});['Find newsletters','Summarise each one','Check what you never open','Unsubscribe','Send you the summary'].forEach((x,i)=>{mk(P.body,'',`<span style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;${i<2?'background:#81c995':i===2?'border:3px solid #8ab4f8':'border:2px solid #5f6368'}">${i<2?GS('check',20,'#0f2e17',3):''}</span><span style="font:400 23px GSF;color:${i>2?'#9aa0a6':'#e3e3e3'}">${x}</span>`,`position:absolute;left:28px;right:28px;top:${30+i*86}px;display:flex;align-items:center;gap:16px`)});return A.win});
/* 4 deep research plan */
slot(g=>{const A=gapp(g,{x:160,y:90,w:1600,h:900,recents:['Family EV comparison'],title:'Family EV comparison'});A.sent('Compare the best family electric cars under $40,000');
  A.item('gmai',`<span class="gmavs"></span><div class="gmcard" style="position:relative;padding:26px 30px"><div style="font:500 28px GSF;margin-bottom:14px">Research plan</div>${['Find family EVs under $40,000','Compare range, boot space and safety','Check charging times and running costs','Pick the best for a family of four'].map((x,i)=>`<div style="font:400 24px/1.5 GSF;color:#c4c7c5;margin:8px 0">${i+1}. ${x}</div>`).join('')}<div style="display:flex;gap:12px;margin-top:20px"><span class="gmpbtn">Edit plan</span><span class="gmpbtn blue">Start research</span></div></div>`,-5,.1);return A.win});
/* 5 phone with Live */
slot(g=>{const P=gphone(g,700,40,1000);const L=mk(P.s,'','','position:absolute;inset:0;background:radial-gradient(ellipse 80% 45% at 50% 100%,rgba(66,133,244,.6),rgba(155,114,203,.3) 45%,#0f0f0f 80%)');
  mk(L,'',`${GSP(40)}<span style="font:500 34px GSF">Live</span>`,'position:absolute;left:0;right:0;top:90px;display:flex;justify-content:center;align-items:center;gap:12px');
  mk(L,'',['cam','screen','<rect x="7" y="6" width="3.5" height="12" rx="1"/><rect x="13.5" y="6" width="3.5" height="12" rx="1"/>','<path d="M6 6l12 12M18 6L6 18"/>'].map((ic,i)=>`<span style="width:90px;height:90px;border-radius:50%;background:${i===3?'#d93025':'#2c2e31'};display:flex;align-items:center;justify-content:center">${GS(ic,40,'#fff',2)}</span>`).join(''),'position:absolute;left:0;right:0;bottom:80px;display:flex;justify-content:center;gap:26px');return P.f});
/* 6 import steps */
slot(g=>{const c=mk(g,'gmcard','',`left:260px;top:160px;width:1400px;padding:40px 44px;background:#141516`);mk(c,'',`${GS('brain',40,'#a8c7fa',1.6)}<span>Import memory to Gemini</span>`,'display:flex;align-items:center;gap:16px;font:500 40px GSF;margin-bottom:26px');
  ['Copy Gemini’s prompt','Paste it into your old AI','Paste its answer back','Add memory'].forEach((x,i)=>mk(c,'',`<span style="width:56px;height:56px;border-radius:50%;background:#004a77;color:#c2e7ff;font:600 26px/56px GSF;text-align:center">${i+1}</span><span style="font:500 32px GSF">${x}</span>`,'display:flex;align-items:center;gap:22px;margin:18px 0'));return c});
finish();
