const s=i=>S('c6',i),w=(i,x,d)=>W('c6',i,x,d);
const rkeys=(g,x,y,rf)=>keys(g,['⌘','R'],x,y,rf,{at:rf-1.2}).forEach(k=>k.style.zIndex=12);
chapter(6,'Make it remember','One message, then a real test.',s(1).a-.35,8);
/* the forgetting bug */
seq('A',s(5).a-.3,{src:'the real app after message 3, running live'},g=>{push(.02);const L=frame(liveApp(g,{x:300,y:150,w:1320,h:730,vw:930,v:3})),cl=s(3).a+.1,bk=w(4,'come back')-.1;
  L.add('Walk 20 minutes',s(1).a+.9,s(1).a+1.7,s(1).a+1.9).add('Read 10 pages',s(2).a-.5,s(2).a+.3,s(2).a+.45).tick(0,s(2).a+.95).reload(bk-.05);
  on(t=>{const k=eio(prog(t,cl,cl+.45))*(1-eio(prog(t,bk,bk+.45)));L.wrap.style.opacity=1-k;L.wrap.style.transform=`scale(${1-.25*k}) translateY(${-60*k}px)`});cue('whoosh',cl);cue('whoosh',bk);
  const tc=mk(g,'kcap',SV(IC.x,28,'#e0796c',2.6)+'tab closed','left:850px;top:480px;font-size:32px');on(t=>{tc.style.opacity=prog(t,cl+.3,cl+.5)*(1-prog(t,bk-.1,bk+.1))});
  L.hl('.empty',w(4,'gone')-.2,undefined,{pad:10})});
/* watch it happen */
seq('B',s(9).a-.3,{src:'the real app after message 3, running live'},g=>{const rf=s(7).a+.15,L=frame(liveApp(g,{x:200,y:190,w:1520,h:760,vw:930,v:3}));L.seed(W3T).hl('.habit .name',s(6).a-.1,w(6,'two ticked')-.25,{all:1,pad:10}).hl('.habit.done .tick',w(6,'two ticked')-.15,rf-.1,{all:1,pad:9}).reload(rf);rkeys(g,1500,84,rf)});
/* nobody told it */
seq('C',s(11).a-.3,{src:'the three messages sent so far'},g=>{push(.02);const C=chat(g,{x:110,y:96,w:860,h:888,ph:'Reply…'});
  [BRIEF,MSG2,'I ticked Walk at eight a.m. Today’s dot should fill in. Yesterday’s dot filled in. I’m in Melbourne.'].forEach((m,i)=>{C.sent(m,s(9).a-.2+i*.3,{fs:21})});
  const sc=mk(g,'chip',SV(IC.search,42,CL)+'<span style="margin-left:16px">search all three for “save”</span>','left:1080px;top:320px;display:flex;align-items:center;font-size:32px;padding:16px 26px');enter(sc,s(10).a-.15,{dy:16});
  const z=mk(g,'bn','0<span style="font-size:.2em;font-weight:500;color:#9a968c;letter-spacing:0">   mentions</span>','left:1084px;top:440px;font-size:260px');enter(z,w(10,'remember')-.55,{dy:24})});
/* message four */
seq('D',s(13).a-.3,{src:'chat: illustration  ·  right: the real app, running live'},g=>{const W=workspace(g,{cw:760,fs:30,v:3,vw:930,y:120,h:864,ph:'Reply…'}),L=W.L,sd=s(12).b+.2;L.seed(W3T);
  W.C.sent('I ticked Walk at eight a.m.… I’m in Melbourne.',-9,{fs:20}).reply('Fixed. Days now follow your own clock.',-9,{dur:.01,quiet:1});
  ['my habits','my ticks'].forEach((n,i)=>{const e=mk(g,'chip',n,`left:${84+i*230}px;top:42px;font-size:32px;padding:13px 26px;border-color:#6a4a3e;z-index:9;background:#2a2826`);enter(e,w(11,'exactly')-.3+i*.22,{f:i,dy:18,out:sd-.1})});
  W.C.say('Save my habits and my ticks, so they’re still here when I come back.',s(12).a,s(12).b,sd).think(sd+.15,sd+.75).reply('Saved. They’ll be here when you come back.',sd+.8,{dur:.4});L.ver(sd+.8,4,W3T)});
/* test it properly */
seq('E',s(18).a-.3,{src:'the real app after message 4, running live'},g=>{const rf=s(16).a+.15,L=frame(liveApp(g,{x:200,y:190,w:1520,h:760,vw:930,v:4}));L.seed(W3T).hl('.habit .name',s(14).a-.1,s(15).a-.2,{all:1,pad:10}).hl('.habit.done .tick',s(15).a-.1,rf-.1,{all:1,pad:9}).reload(rf).hl('.list',s(17).a,undefined,{pad:10}).hl('.ring',s(17).a+.1,undefined,{pad:10});rkeys(g,1500,84,rf)});
/* one: the paid plan */
seq('F',s(21).a-.3,{src:'rows from two help-centre tables  ·  support.claude.com, 20 Nov 2026'},g=>{push(.025);planCards(g,{create:true,y1:200,y2:580,a:s(18).a-.15,b:w(19,'and so does')-.35,store:w(19,'saving')+.25,share:w(19,'the link')+.1,createAt:s(20).a+.15})});
/* two: where the data lives */
seq('G',s(23).a-.3,{src:'bottom: academy.claude.com  ·  Build custom artifacts with Claude'},g=>{push(.025);
  const box=mk(g,'','',`position:absolute;left:200px;top:200px;width:900px;height:520px;border-radius:32px;border:3px dashed ${CL};background:rgba(217,119,87,.045)`);mk(box,'tag','inside Claude','left:34px;top:24px');enter(box,s(21).a-.2,{snd:null});
  const m={el:crop(g,'f_mem4_1.jpg',150,0,1140,720,.3,270,300).el};m.el.style.borderColor='#fbfaf8';m.el.style.backgroundColor='#0f231d';enter(m.el,s(21).a,{f:0});mk(g,'sub','your app','left:270px;width:340px;top:626px;text-align:center');
  const db=mk(g,'','','position:absolute;left:770px;top:330px');db.innerHTML=`<svg viewBox="0 0 120 150" width="210" height="262" fill="none" stroke="${CL}" stroke-width="3"><ellipse cx="60" cy="24" rx="48" ry="16"/><path d="M12 24v102c0 9 21 16 48 16s48-7 48-16V24"/><path d="M12 58c0 9 21 16 48 16s48-7 48-16M12 92c0 9 21 16 48 16s48-7 48-16"/></svg>`;enter(db,w(21,'saved data')-.3,{f:1});const dl=mk(g,'sub','saved data','left:770px;width:210px;top:626px;text-align:center');fade(dl,w(21,'saved data'));
  const ln=mk(g,'','',`position:absolute;left:620px;top:452px;width:150px;height:4px;border-radius:2px;background:${CL}`);fade(ln,w(21,'saved data')+.2);
  const ex=w(22,'as a file')-.6,f=mk(g,'card',`<div style="position:absolute;left:0;right:0;top:40px;text-align:center">${SV(IC.file,110,'#e6e2d8',1.3)}</div><div class="t" style="left:0;right:0;top:170px;text-align:center;font-size:30px;font-weight:600">tally.html</div>`,'left:1380px;top:290px;width:300px;height:250px');cue('whoosh',ex);
  on(t=>{const u=eo(prog(t,ex,ex+.7));f.style.opacity=prog(t,ex,ex+.2);f.style.transform=`translateX(${(1-u)*-760}px) scale(${lerp(.5,1,u)})`});const xl=mk(f,'sub','exported file','left:0;right:0;top:-48px;text-align:center');
  const off=mk(g,'chip',SV(IC.x,34,'#e06c5f',2.6)+'<span style="margin-left:12px">saving: off</span>','left:1418px;top:570px;display:flex;align-items:center;font-size:30px;border-color:#6a3a34');enter(off,w(22,'stops working')-.3,{dy:14});
  const cr=crop(g,'ac_out.jpg',160,370,790,64,1.5,367,830);enter(cr.el,s(22).a+.3,{dy:18,f:1});hlc(cr,BX.ac_out.html,w(22,'stops working')-.1)});
/* three: a way out */
seq('H',DUR,{src:'chat: illustration  ·  right: the real app with a download button added to show the idea'},g=>{const W=workspace(g,{v:4,cw:680,fs:28,ph:'Reply…'}),L=W.L,sd=s(24).b+.15,bt=sd+.75,ck=s(25).a+.4;L.seed(W3T);
  W.C.say('Add a button that downloads my data as a file.',s(24).a,s(24).b,sd).think(sd+.15,bt-.05).reply('Added a “Download my data” button.',bt,{dur:.3});
  L.fn(bt,d=>{const b=d.createElement('button');b.id='dl';b.type='button';b.textContent='Download my data';b.style.cssText='margin-top:16px;width:100%;background:none;border:2px solid #f7d354;color:#f7d354;border-radius:28px;font:inherit;font-weight:700;padding:14px;cursor:pointer';d.getElementById('add').after(b)}).hl('#dl',bt+.1,ck,{pad:8}).click('#dl',ck);
  const f=mk(g,'chip',SV(IC.file,44,'#e6e2d8',1.5)+'<span style="margin-left:14px">tally-backup.json</span><span style="margin-left:18px;color:#8d8a80;font-size:24px">saved to your computer</span>',`left:${W.px+60}px;top:${W.y+W.h-130}px;display:flex;align-items:center;font-size:32px;padding:17px 26px;z-index:14`);enter(f,ck+.25,{dy:-30})});
finishLive();
