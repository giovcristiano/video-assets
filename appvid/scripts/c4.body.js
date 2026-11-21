const s=i=>S('c4',i),w=(i,x,d)=>W('c4',i,x,d);
chapter(4,'Make it better','A few numbered changes at a time.',s(1).a-.35,8);
/* a draft to react to */
seq('A',s(3).a-.3,{src:'the real app after message 1, running live'},g=>{push(.02);
  const L=liveApp(g,{x:120,y:240,w:900,h:620,vw:780,v:1});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';L.seed(SEED3);enter(L.wrap,s(1).a-.25,{snd:null});const tg=mk(g,'tag','draft 1','left:124px;top:192px;font-size:26px');fade(tg,s(1).a);
  [['.habit:first-child .name',.5,1.9],['h1',.2,.5],['.habit:last-child .streak',.5,.5]].forEach(([sel,fx,fy],i)=>{const e=pinDot(g,i+1);L.mark(sel,e,fx,fy);const at=s(2).a+.15+i*.28;cue('pop',at,i);on(t=>{const u=eo(prog(t,at,at+.3));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*-26}px)`})});
  ['draft 2','draft 3','final'].forEach((n,i)=>{const x=1120+i*250,at=w(1,'never')-.3+i*.22,f=mk(g,'','',`position:absolute;left:${x}px;top:440px;width:210px;height:150px;border-radius:18px;border:2.5px dashed #56544e`),l=mk(g,'sub',n,`left:${x}px;width:210px;top:606px;text-align:center`),ar=mk(g,'','',`position:absolute;left:${x-40}px;top:498px`);ar.innerHTML=SV('<path d="M4 12h15M13 6l6 6-6 6"/>',32,'#77736a',2);[f,l,ar].forEach(e=>fade(e,at));if(!i)cue('pop',at)})});
/* a few numbered changes */
seq('B',s(11).a-.3,{src:'chat: illustration  ·  right: the real app after message 1'},g=>{push(.015);const W=workspace(g,{cw:780,fs:29,v:1,vw:780,ph:'Reply…'}),L=W.L;L.seed(SEED3);
  W.C.sent(BRIEF,-9,{fs:19}).reply('Here’s your habit tracker.',-9,{dur:.01,chip:'Habit tracker',quiet:1});W.C.say(MSG2,s(5).a,s(7).b,s(10).b+.45);
  [['.habit:first-child .name',.5,1.9],['h1',.2,.5],['.habit:last-child .streak',.5,.5]].forEach(([sel,fx,fy],i)=>{const e=pinDot(g,i+1,52);L.mark(sel,e,fx,fy);const at=s(5+i).a+.35,a0=w(4,'a few')-.3+i*.16;cue('pop',at,i);cue('tick',a0);
    on(t=>{const u=eo(prog(t,a0,a0+.3)),f=prog(t,at,at+.2),k=Math.max(Math.sin(Math.PI*prog(t,at,at+.4)),Math.sin(Math.PI*prog(t,s(8).a-.05+i*.1,s(8).a+.5+i*.1)),Math.sin(Math.PI*prog(t,s(9).a-.05+i*.1,s(9).a+.5+i*.1)));e.style.opacity=u;e.style.background=f>.5?CL:'#1a1917';e.style.color=f>.5?'#fff':CL;e.style.boxShadow=`0 0 0 3px ${CL}`;e.style.transform=`translateY(${(1-u)*-26}px) scale(${1+.4*k})`})});cue('tick',s(8).a);cue('tick',s(9).a);
  const ch=mk(g,'kcap',SV(IC.eye,34,CL)+'check each one when it comes back',`left:${W.px+60}px;top:${W.y+W.h-110}px;font-size:29px;z-index:12`);enter(ch,s(10).a,{dy:16})});
/* what came back */
seq('C',s(15).a-.3,{src:'chat: illustration  ·  right: the real app after message 2, running live'},g=>{const W=workspace(g,{v:1,ph:'Reply…'}),L=W.L,up=s(11).a+.3;L.seed(SEED3).ver(up,2,SEED3);
  W.C.sent(MSG2,-9,{fs:21}).think(s(11).a-.25,up-.05).reply('Added all three.',up,{dur:.3});
  L.hl('.habit:first-child .dots',s(12).a-.1,s(12).b+.45,{pad:9}).hl('.ring',s(13).a-.05,w(13,'fills')+1.1,{pad:10}).tick(1,w(13,'fills')-.1).hl('.del',w(14,'delete button')-.25,w(14,'straight away')-.15,{nth:2,pad:9}).del(2,w(14,'straight away')-.1)});
/* "make it better" */
seq('D',s(17).a-.3,{src:'chat: illustration  ·  right: the real app, restyled live to show the idea'},g=>{const W=workspace(g,{v:2,ph:'Reply…'}),L=W.L,sd=s(15).b+.25,a0=s(16).a+.25,a1=w(16,'at once')+.25;L.seed(SEED3.slice(0,2).concat([['Stretch',1]]));
  W.C.say('make it better',s(15).a+.45,s(15).a+1.35,sd).think(sd+.2,a0-.05).reply('I’ve made a number of improvements.',a1+.2,{dur:.4});
  const CH=['.wrap{gap:18px!important}','h1{font-size:46px!important}','.habit{border-radius:4px!important}','.tick{border-radius:9px!important}','body{background:#0d1a22!important}','.name{font-weight:400!important}','.streak b{color:#fbbf24!important}','.dots i{height:14px!important}','.ring{transform:scale(.8)}','form button{background:#60a5fa!important}','.habit{padding:8px 12px!important}','.date{text-transform:uppercase;letter-spacing:.1em}','.dots i.on{background:#f472b6!important}','.list{gap:5px!important}','h1{color:#fbbf24!important}','.msg{font-style:italic}','.habit.done{background:#1d1630!important}','.name{font-size:15px!important}','input{border-radius:2px!important}','.side{order:2}'];
  L.css(a0-.1,'*{transition:all .25s}');CH.forEach((c,i)=>{const at=lerp(a0,a1,i/19);L.css(at,c);if(i%3==0)cue('tick',at)});
  const n=mk(g,'kcap','',`left:${W.px+W.pw-330}px;top:${W.y-78}px;font-size:30px`);on(t=>{const k=Math.round(20*prog(t,a0,a1));n.innerHTML=`<b style="color:${CL};font-size:38px;min-width:46px;text-align:right">${k}</b>things changed`;n.style.opacity=prog(t,a0-.2,a0)});
  const q=mk(g,'kcap','which one did you like?',`left:${W.px+60}px;top:${W.y+W.h-110}px;font-size:30px;z-index:12`);enter(q,w(16,'which one')-.2,{dy:14})});
/* the feeling, then the detail */
seq('E',s(20).a-.3,{src:'right: the real app, restyled live to show what this message asks for'},g=>{push(.015);const M=msgCard(g,90,250,800,460,{fs:38});
  M.line('It feels cramped.',s(18).a,s(18).b,{tag:'1 · the feeling',show:w(17,'the feeling')-.35});M.line('Give each habit more room, and make the streak number the biggest thing on the row.',s(19).a,s(19).b,{tag:'2 · the detail',show:w(17,'the detail')-.35});cue('pop',w(17,'the feeling')-.35);cue('pop',w(17,'the detail')-.35);
  const L=liveApp(g,{x:950,y:170,w:880,h:740,vw:930,v:2});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';L.seed([['Walk 20 minutes',1],['Read 10 pages',1],['Stretch',0]]);enter(L.wrap,s(17).a-.1,{f:1});
  const g0=w(19,'more room')-.2,g1=w(19,'biggest')-.2;L.css(g0-.3,'.habit,.list,.streak b,.wrap{transition:all .6s}').css(g0,'.habit{padding:26px 20px!important}.list{gap:22px!important}.wrap{gap:26px!important}').css(g1,'.streak b{font-size:46px!important;color:#f7d354}');cue('pop',g0);cue('pop',g1)});
/* point at it */
seq('F1',s(21).a-.3,{src:'the real app  ·  the comment box is an illustration'},g=>{push(.02);const L=liveApp(g,{x:230,y:170,w:1100,h:740,vw:930,v:2});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';L.seed([['Walk 20 minutes',1],['Read 10 pages',1],['Stretch',0]]);enter(L.wrap,s(20).a-.2);
  const at=w(20,'point at it')-.5,pn=mk(g,'','','position:absolute;margin:-70px 0 0 -36px');pn.innerHTML=SV(IC.pin,72,CL,1.8);L.mark('.habit:nth-child(2) .streak b',pn,.5,.5);cue('pop',at+.3);on(t=>{pn.style.opacity=prog(t,at,at+.1);pn.style.transform=`translateY(${(1-eo(prog(t,at,at+.35)))*-160}px)`});
  const b=mk(g,'pop','<div class="pi" style="white-space:normal;min-height:44px"></div><div class="pi" style="font-size:19px;color:#a39f95;padding-top:4px"><span style="width:20px;height:20px;border-radius:5px;background:'+CL+';display:inline-flex;align-items:center;justify-content:center">'+SV(IC.check,14,'#fff',3.4)+'</span>Send to Claude</div>','width:340px');L.mark('.habit:nth-child(2) .streak b',b,1,.5,{dx:46,dy:-50});cue('type',at+.5,at+1.4);
  on(t=>{b.style.opacity=prog(t,at+.4,at+.55);b.firstChild.textContent=typed('make this number bigger',t,at+.5,at+1.4)||' '})});
seq('F2',s(22).a-.3,{src:'academy.claude.com  ·  Build custom artifacts with Claude',light:1},g=>{const bw=pg(g,'ac_change.jpg',900,'#f9f9f7');cam(bw,[[s(21).a-.3,V(138,152,812)],[s(22).a-.3,V(134,150,820)]]);hl(bw,BX.ac_change.comment,w(21,'press Comment')-.25)});
/* undo */
seq('G',s(25).a-.3,{src:'chat: illustration  ·  right: the real app, restyled live to show the idea'},g=>{const W=workspace(g,{v:2,ph:'Reply…',y:70,h:840}),L=W.L,tb=w(22,'worse')-.5,un=s(23).b+.4;L.seed([['Walk 20 minutes',1],['Read 10 pages',1],['Stretch',0]]);
  W.C.sent('Make it more fun.',tb-.9).reply('Done.',tb,{dur:.1});L.css(tb-.2,'*{transition:all .35s}').css(tb,WORSE,'w').uncss(un,'w');
  W.C.say('Undo the last change.',s(23).a,s(23).b-.1,s(23).b+.15).reply('Undone.',un,{dur:.1});
  const po=mk(g,'t','Sorry to bother you, but could you maybe possibly…',`left:90px;top:${W.y+W.h+18}px;font-size:27px;color:#8d8a80`),st=mk(po,'','','position:absolute;left:-6px;top:19px;height:3px;width:0;background:#e06c5f;border-radius:2px');fade(po,s(24).a-.1);cue('tick',s(24).a+.45);on(t=>{st.style.width=(prog(t,s(24).a+.45,s(24).a+.9)*102)+'%'})});
/* make a copy first */
seq('H',DUR,{src:'top: academy.claude.com  ·  the app is the real one, the menu an illustration'},g=>{push(.015);const sp=w(26,'Duplicate')-.1,wr=w(27,'worse')-.4,ok=w(27,'still there')-.4,mn=w(25,'make a copy')-.4;
  const mkP=(x,title)=>{const P=panel(g,{x,y:300,w:800,h:640,title}),L=liveApp(g,{x:x+1.5,y:353,w:797,h:575.5,vw:930,v:2,r:'0 0 22px 22px'});L.wrap.style.boxShadow='none';L.seed([['Walk 20 minutes',1],['Read 10 pages',1]]);return {P,L}};
  const A=mkP(560,'Habit tracker'),B=mkP(560,'Habit tracker (copy)');[A,B].forEach(o=>{o.P.el.style.top='290px';});[B.P.el,B.L.wrap].forEach(e=>e.style.zIndex=0);
  on(t=>{const k=eio(prog(t,sp+.1,sp+.8));[A.P.el,A.L.wrap].forEach(e=>e.style.transform=`translateX(${-k*420}px)`);[B.P.el,B.L.wrap].forEach(e=>{e.style.transform=`translateX(${k*420}px)`;e.style.opacity=prog(t,sp+.05,sp+.2)});const q=eo(prog(t,ok,ok+.5));B.P.el.style.borderColor=q>.5?GRN:'#38352f';B.P.el.style.boxShadow=`0 0 0 ${9*q}px rgba(247,211,84,.28),0 40px 110px rgba(0,0,0,.55)`});cue('whoosh',sp+.1);cue('tick',ok);
  A.L.css(wr-.2,'*{transition:all .35s}').css(wr,WORSE);btnPulse(A.P.title,mn);titlePop(g,575,368,mn+.2,sp,sp+.25);
  const la=mk(g,'sub','the big change','left:140px;width:800px;top:236px;text-align:center'),lb=mk(g,'sub','your copy, untouched','left:980px;width:800px;top:236px;text-align:center');fade(la,sp+.8);fade(lb,sp+.8);
  const cr=crop(g,'ac_change.jpg',160,484,790,62,1.5,367,96);enter(cr.el,s(26).a-.2,{dy:-20,f:1});hlc(cr,BX.ac_change.dup,w(26,'Duplicate')-.2)});
finishLive();
