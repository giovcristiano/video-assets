const s=i=>S('c2',i),w=(i,x,d)=>W('c2',i,x,d);
chapter(2,'Your first chat','What every button does',s(2).a-.25);
const RECENT=['Weekend in Lisbon','Fix my CV','Dinner ideas'];
const LIS='Plan a cheap weekend in Lisbon for two';
const LISR='# Day 1\n- Walk Alfama in the morning, then the free viewpoint at Senhora do Monte\n- Lunch at a tasca: a set menu is usually the cheapest meal\n# Day 2\n- Tram 28 early, before the queues\n- Sunset at the river in Belém';
/* B: one box, then around it (zoomed in) */
seq('B',s(16).a-.25,{},g=>{const t0=s(2).a-.2,k3=s(3).a,zb=s(4).a,k5=s(5).a,k7=s(7).a,k9=s(9).a,k10=s(10).a,k11=s(11).a,k12=s(12).a,k15=s(15).a;
  const A=gapp(g,{recents:RECENT});ggreet(A,'Where should we start?',t0,k3+.9);
  on(t=>{const k=Math.sin(Math.PI*prog(t,w(2,'big box')-.2,w(2,'Gemini')+.6));A.cp.style.boxShadow=`0 8px 30px rgba(0,0,0,.35),0 0 0 ${6*k}px rgba(138,180,248,${.45*k})`});
  A.say(LIS,k3-.1,k3+.9,k3+1.05);A.think(k3+1.2,k3+1.8);A.reply(LISR,k3+1.8,{dur:1.4,fs:24});
  on(t=>{const z=eio(prog(t,zb,zb+1))*(1-eio(prog(t,s(16).a-1.2,s(16).a-.3)));A.win.style.transformOrigin='58% 92%';A.win.style.transform=`scale(${lerp(1,1.5,z)})`});
  const ring=(k,a,b)=>{const e=A.btn(k);on(t=>{const u=Math.sin(Math.PI*prog(t,a,b));e.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(138,180,248,${.8*u})`:'none';e.style.background=u>0?`rgba(138,180,248,${.12*u})`:''})};
  ring('plus',k5-.2,k5+1);gmenu(A,[['upload','Upload files'],['drive','Add from Drive'],['code','Import code','A folder, or a GitHub repository'],['doc','Notebooks']],k5+.3,k7-.3,{w:440,left:4,sel:[[0,w(6,'computer')],[1,w(6,'Drive')],[2,w(6,'code')]]});
  const md=A.modeEl;on(t=>{const u=Math.sin(Math.PI*prog(t,k7-.2,k10+.6));md.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(138,180,248,${.7*u})`:'none'});A.setMode('Task',k9);A.setMode('Chat',k10+.3);
  ring('model',k11-.2,s(14).b);gmenu(A,[['#','Model'],['bolt','Auto','Picks the model for you',GS('check',22,'#a8c7fa',2.4)],'-',['bolt','Hydrogen','',`<span class="gmlock">Plus</span>`],['brain','Neon','',`<span class="gmlock">Pro</span>`],['star','Carbon','',`<span class="gmlock">Ultra</span>`]],k12-.1,s(14).b,{right:4,w:430,sel:[[1,k12+.2]]});
  ring('send',k15-.1,k15+1.4)});
/* D: sources, and the warning */
seq('D',s(21).a-.25,{},g=>{const t0=s(16).a-.2,k17=s(17).a,k18=s(18).a,k20=s(20).a;
  const A=gapp(g,{recents:RECENT,title:'Lisbon tram'});A.sent('Is Tram 28 still running in Lisbon this year?');
  const R=A.reply('Yes. Tram 28 still runs between Martim Moniz and Campo Ourique, and it gets busy from mid-morning. Going early is the easiest way to get a seat.',t0+.2,{dur:1.1,src:['#4285f4','#e8710a','#1e8e3e']});
  const sb=()=>R.acts.querySelector('[data-k="src"]');on(t=>{const u=Math.sin(Math.PI*prog(t,k17-.1,k18+.6)),b=sb();if(b)b.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(138,180,248,${.7*u})`:'none'});
  const P=A.panel({at:k18+.2,title:'Sources',w:560,btns:[]});
  [['carris.pt','Tram 28E timetable','#4285f4'],['visitlisboa.com','Getting around Lisbon','#e8710a'],['example-travelblog.com','Riding Tram 28 without the queue','#1e8e3e']].forEach(([d,tt,c],i)=>{const e=mk(P.body,'',`<div style="display:flex;align-items:center;gap:10px;font:400 17px GSF;color:#a8abb0"><i style="width:20px;height:20px;border-radius:50%;background:${c};display:block"></i>${d}</div><div style="font:500 22px/1.35 GSF;color:#a8c7fa;margin-top:8px">${tt}</div>`,`position:absolute;left:26px;right:26px;top:${28+i*130}px;padding:20px 22px;border-radius:18px;background:#232426`);fade(e,k18+.5+i*.15)});
  const ft=mk(A.main,'',"Gemini is AI and can make mistakes.",'position:absolute;left:0;right:0;bottom:4px;text-align:center;font:400 18px GSF;color:#9aa0a6;z-index:3');
  on(t=>{const u=Math.sin(Math.PI*prog(t,k20-.1,k20+2.2));ft.style.color=u>0?`rgb(${lerp(154,232,u)},${lerp(160,234,u)},${lerp(166,237,u)})`:'#9aa0a6';ft.style.transform=`scale(${1+.25*u})`;ft.style.textShadow=u>0?`0 0 18px rgba(138,180,248,${u})`:'none'});cue('tick',k20)});
/* E: edit, regenerate, versions */
seq('E',s(24).a-.25,{},g=>{const t0=s(21).a-.2,k21=s(21).a,k22=s(22).a,k23=s(23).a;
  const A=gapp(g,{recents:RECENT,title:'Weekend in Lisbon'});const u=A.sent(LIS);A.reply(LISR,-1,{dur:.1,fs:24,quiet:1});
  const pen=mk(u,'',GS('edit',22,'#e3e3e3',1.9),'position:absolute;left:-58px;top:50%;margin-top:-22px;width:44px;height:44px;border-radius:50%;background:#282a2c;display:flex;align-items:center;justify-content:center');u.style.position='relative';u.style.overflow='visible';
  on(t=>{const v=eo(prog(t,k21-.1,k21+.3))*(1-prog(t,k22+.2,k22+.4));pen.style.opacity=v;pen.style.boxShadow=v>0?`0 0 0 ${4*v}px rgba(138,180,248,.6)`:'none'});cue('tick',k21);
  const ed=mk(A.th,'gmcard','',`position:absolute;right:6px;top:10px;width:640px;padding:20px 24px;font:400 24px/1.45 GSF;z-index:4;background:#282a2c`);const et=mk(ed,'','');
  const upd=mk(ed,'',`<span style="height:42px;line-height:42px;padding:0 20px;border-radius:21px;color:#a8c7fa;font:500 18px GSF">Cancel</span><span class="gmupd" style="height:42px;line-height:42px;padding:0 22px;border-radius:21px;background:#a8c7fa;color:#062e6f;font:500 18px GSF">Update</span>`,'display:flex;justify-content:flex-end;gap:10px;margin-top:14px');
  const NEW='Plan a cheap weekend in Lisbon for two, with no museums';
  on(t=>{const v=eo(prog(t,k22-.2,k22+.1))*(1-prog(t,k22+2.2,k22+2.4));ed.style.opacity=v;ed.style.display=v>0?'block':'none';et.textContent=LIS+typed(', with no museums',t,k22+.3,k22+1.2)});cue('type',k22+.3,k22+1.2);cue('tick',k22+1.9);
  const R2=A.reply('# Day 1\n- Alfama on foot, then the free viewpoint at Senhora do Monte\n# Day 2\n- LX Factory, the river walk to Belém, and pastéis from the original bakery',k22+2.4,{dur:1,fs:24});
  on(t=>{u.textContent=t>=k22+2.3?NEW:LIS;u.appendChild(pen)});
  /* regenerate + arrows */
  const ar=mk(A.win,'gmchip',`${GS('<path d="M14.5 6l-6 6 6 6"/>',22)}<span class="gmv">1 / 2</span>${GS('<path d="M9.5 6l6 6-6 6"/>',22)}`,'right:60px;bottom:260px;z-index:5');
  on(t=>{const v=eo(prog(t,k23,k23+.3));ar.style.opacity=v;ar.querySelector('.gmv').textContent=t>=w(23,'flip')?'2 / 2':'1 / 2'});cue('pop',k23);
  on(t=>{const r=R2.acts;if(!r)return;const b=r.querySelector('[data-k="regen"]');const v=Math.sin(Math.PI*prog(t,k23-.1,k23+1.2));b.style.filter=v>0?`drop-shadow(0 0 ${8*v}px #8ab4f8)`:'none';b.style.transform=`rotate(${360*eo(prog(t,k23+.1,k23+.9))}deg)`;b.style.display='inline-block'})});
/* F: sharing makes a public link */
seq('F',s(29).a-.25,{},g=>{const t0=s(24).a-.2,k24=s(24).a,k25=s(25).a,k26=s(26).a,k28=s(28).a;
  const A=gapp(g,{recents:RECENT,title:'Weekend in Lisbon'});A.sent(LIS);const R=A.reply(LISR,-1,{dur:.1,fs:24,quiet:1});
  on(t=>{const b=R.acts&&R.acts.querySelector('[data-k="share"]');if(b){const v=Math.sin(Math.PI*prog(t,k24-.1,k24+.8));b.style.filter=v>0?`drop-shadow(0 0 ${8*v}px #8ab4f8)`:'none'}});
  gmenu(A,[['share','Share conversation'],['doc','Export to Docs'],['pdf','Export to PDF']],w(24,'Share')+.1,k25,{pos:[620,560],w:400,sel:[[0,w(24,'Share conversation')]]});
  const dl=mk(A.win,'gmcard',`<div style="font:500 28px GSF">Public link created</div><div style="display:flex;align-items:center;gap:12px;margin-top:20px;height:56px;padding:0 20px;border-radius:14px;background:#282a2c;font:400 21px GSC;color:#a8c7fa">${GS('link',22,'#a8c7fa',2)}g.co/gemini/share/7f3k2q9xw1</div><div style="font:400 19px/1.45 GSF;color:#a8abb0;margin-top:18px">Anyone with the link can see this chat.</div>`,'left:620px;top:300px;width:640px;padding:30px 32px;z-index:6;background:#1e1f20;box-shadow:0 30px 80px rgba(0,0,0,.6)');
  on(t=>{const v=eo(prog(t,k25-.1,k25+.25))*(1-prog(t,k26+.1,k26+.4));dl.style.opacity=v;dl.style.display=v>0?'block':'none';dl.style.transform=`scale(${lerp(.95,1,v)})`});cue('pop',k25);
  const bw=pg(g,'gm_share.jpg',BX.gm_share._h);cam(bw,[[k26,V(170,140,860)],[k28,V(190,160,780)]]);hl(bw,BX.gm_share.any,w(27,'Anyone')-.1);
  on(t=>{const v=eo(prog(t,k26,k26+.35))*(1-prog(t,k28-.2,k28+.1));bw.root.style.opacity=v;bw.root.style.display=v>0?'block':'none';A.win.style.opacity=1-v});
  /* Settings > Your public links */
  const P=gpage(A,k28-.1);mk(P,'',`<h2>Your public links</h2>`,'position:absolute;left:90px;top:110px');
  ['Weekend in Lisbon','Fix my CV','Dinner ideas'].forEach((n,i)=>{const r=mk(P,'gmcard',`${GS('link',24,'#a8c7fa',2)}<span style="font:500 23px GSF">${n}</span><span style="font:400 18px GSC;color:#9aa0a6;margin-left:20px">g.co/gemini/share/…</span><span style="margin-left:auto">${GS('trash',26,'#e3e3e3',1.8)}</span>`,`left:90px;top:${220+i*104}px;width:1200px;height:86px;display:flex;align-items:center;gap:16px;padding:0 26px`)});
  const del=P.querySelectorAll('.gmcard')[0];on(t=>{const v=prog(t,w(28,'delete')+.2,w(28,'delete')+.5);del.style.opacity=1-v;del.style.transform=`translateX(${v*-40}px)`});cue('tick',w(28,'delete')+.2)});
/* G: the sidebar and Temporary chat */
seq('G',s(34).a-.25,{},g=>{const t0=s(29).a-.2,k30=s(30).a,k31=s(31).a,k32=s(32).a,k33=s(33).a;
  const A=gapp(g,{recents:RECENT});ggreet(A,'Where should we start?',t0);
  on(t=>{const v=Math.sin(Math.PI*prog(t,t0+.1,k30+.4));A.side.style.boxShadow=v>0?`inset 0 0 0 ${4*v}px rgba(138,180,248,${.7*v})`:'none'});
  gside(A,'new',w(30,'New chat')-.1,w(30,'past')-.1);A.rec.forEach((r,i)=>gside(A,i,w(30,'past')+i*.1,w(30,'Images')-.1));gside(A,'img',w(30,'Images')-.1,k31-.1);
  const tb=mk(A.items.new.el,'',GS('temp',24,'#e3e3e3',1.8),'margin-left:auto;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center');
  on(t=>{const v=Math.sin(Math.PI*prog(t,k31,k32+1.2));tb.style.background=v>0?`rgba(138,180,248,${.25*v})`:'none';tb.style.boxShadow=v>0?`0 0 0 ${4*v}px rgba(138,180,248,${.7*v})`:'none'});cue('tick',k32);
  const tag=mk(A.main,'',`${GS('temp',24,'#c2e7ff',1.8)}<span>Temporary chat</span>`,'position:absolute;left:50%;top:22px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;height:44px;padding:0 20px;border-radius:22px;background:#004a77;color:#c2e7ff;font:500 19px GSF;z-index:3');fade(tag,k32+.5);
  const notes=[['history','Not in your recent chats'],['brain','Not used to personalise Gemini later']];notes.forEach(([ic,l],i)=>{const e=mk(g,'gmcard',`${GS(ic,30,'#a8c7fa',1.8)}<span style="font:500 24px GSF">${l}</span>`,`left:${560+i*560}px;top:${860}px;padding:20px 26px;display:flex;align-items:center;gap:14px;z-index:6`);enter(e,i?w(33,'personalise')-.3:w(33,'recent')-.3)})});
/* H: real files */
seq('H',DUR,{},g=>{const t0=s(34).a-.2,k36=s(36).a,k37=s(37).a;
  const A=gapp(g,{recents:RECENT,title:''});ggreet(A,'Where should we start?',t0,k37+1.3);
  const F=[['DOC','Google Doc'],['SHEET','Google Sheet'],['PDF','PDF'],['DOC','Word (.docx)'],['XLSX','Excel (.xlsx)']];
  F.forEach(([k,l],i)=>{const e=mk(g,'',A.file(l,k),`position:absolute;left:${300+i*270}px;top:${190}px;z-index:6`);const at=w(36,['Google Doc','Sheet','PDF','Word','Excel'][i])-.15;cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k37+.5,k37+.8));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*24}px)`})});
  A.say('Make a spreadsheet to track my monthly spending.',k37,k37+1,k37+1.3);A.think(k37+1.45,k37+2.2,'Creating your spreadsheet');
  const R=A.reply('Here’s your spending tracker, with a row per month and columns for rent, food, transport, bills and fun, plus totals.',k37+2.2,{dur:.9});
  const fc=mk(R,'',A.file('Monthly spending tracker','SHEET','Google Sheets')+`<span class="gmpbtn" style="margin-left:14px">${GS('dl',20,'#e3e3e3',2)}Download</span>`,'display:flex;align-items:center;margin:4px 0 10px');fade(fc,k37+3)});
finish();
