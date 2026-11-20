const s=i=>S('c6',i),w=(i,x,d)=>W('c6',i,x,d);
const refresh=(g,A,rf)=>{const k=mk(g,'kcap',SV(IC.refresh,30,'#f2f2f2',2.2)+'refresh','left:1560px;top:80px');enter(k,rf-1.3,{dy:-14});cue('tick',rf);const fl=mk(g,'','','position:absolute;inset:0;background:#0e1116;opacity:0');
  on(t=>{const p=Math.sin(Math.PI*prog(t,rf-.05,rf+.4));k.style.borderColor=p>.1?CL:'#4b4a46';k.style.boxShadow=`0 0 0 ${10*p}px rgba(217,119,87,.3)`;fl.style.opacity=prog(t,rf+.08,rf+.16)*(1-prog(t,rf+.32,rf+.55))})};
chapter(6,'Make it remember','One message, then a real test.',s(1).a-.35,8);
/* the forgetting bug */
seq('A',s(5).a-.3,{},g=>{push(.03);const cap=['you add your habits','you close the tab','you come back'];
  [0,1,2].forEach(i=>{const x=200+i*520,at=s(2+i).a-.2,sl=mk(g,'','',`position:absolute;left:${x}px;top:330px;width:440px;height:320px;border-radius:22px;border:2.5px dashed #47453f`),nb=mk(g,'','',`position:absolute;left:${x+16}px;top:270px;width:46px;height:46px;border-radius:50%;background:#2c2b28;color:#cfcbc0;font:700 24px/46px Inter,sans-serif;text-align:center`);nb.textContent=i+1;fade(sl,s(1).a-.25+i*.14,{out:at});fade(nb,s(1).a-.2+i*.14);
    const m=mini(g,x,330,440,{n:3,on:[0,1],h:320});enter(m.el,at,{f:i});const l=mk(g,'sub',cap[i],`left:${x}px;width:440px;top:674px;text-align:center`);fade(l,at+.15);
    if(i==1){const xx=mk(m.el,'','','position:absolute;left:170px;top:110px;width:100px;height:100px;border-radius:50%;background:rgba(20,20,20,.9);display:flex;align-items:center;justify-content:center');xx.innerHTML=SV(IC.x,60,'#e6e2d8',2.4);m.R.forEach(r=>r.r.style.opacity=.35)}
    if(i==2){const gn=w(4,'gone')-.35,e=mk(m.el,'sub','No habits yet.','left:32px;top:120px;font-size:27px');cue('tick',gn);on(t=>{const k=prog(t,gn,gn+.4);m.R.forEach((r,j)=>{r.r.style.opacity=1-prog(t,gn+j*.08,gn+.3+j*.08)});e.style.opacity=prog(t,gn+.4,gn+.7)})}})});
/* watch it happen */
seq('B',s(9).a-.3,{src:'the real app after message 3'},g=>{const t0=s(5).a-.3,rf=s(7).a+.15;
  const A=appv(g,[['mem3_0',0],['mem3_1',rf+.2]],[[t0,V(140,0,1160)],[s(9).a-.3,V(150,0,1140)]],{dy:150});A.hl([584,44,656,286],s(6).a-.1,w(6,'two ticked')-.25,6);A.hl([FM.mem3_0.ticks[0],FM.mem3_0.ticks[1]],w(6,'two ticked')-.15,rf-.1,7);refresh(g,A,rf)});
/* nobody told it */
seq('C',s(11).a-.3,{},g=>{push(.03);
  ['Just me, on my phone and my laptop. I can add a habit. I can tick it off…','One: show the last seven days as dots… Two: put a line at the top… Three: let me delete a habit.','I ticked Walk at eight a.m.… Yesterday’s dot filled in. I’m in Melbourne.'].forEach((m,i)=>{const b=mk(g,'bub',`<span style="color:${CL};font-weight:700">${i+1}</span>   ${m}`,`left:150px;top:${250+i*180}px;width:760px;font-size:29px`);enter(b,s(9).a-.2+i*.28,{f:i,dy:20})});
  const sc=mk(g,'chip',SV(IC.search,42,CL)+'<span style="margin-left:16px">search the three messages for “save”</span>','left:1060px;top:300px;display:flex;align-items:center;font-size:30px;padding:16px 26px');enter(sc,s(10).a-.15,{dy:16});
  const z=mk(g,'bn','0<span style="font-size:.2em;font-weight:500;color:#9a968c;letter-spacing:0">   mentions</span>','left:1064px;top:420px;font-size:260px');enter(z,w(10,'remember')-.55,{dy:24})});
/* message four */
seq('D',s(13).a-.3,{},g=>{push(.03);mk(g,'tag','what to keep','left:364px;top:262px');
  ['my habits','my ticks'].forEach((n,i)=>{const e=mk(g,'chip',n,`left:${360+i*290}px;top:302px;font-size:40px;padding:17px 32px;border-color:#6a4a3e`);enter(e,w(11,'exactly')-.3+i*.22,{f:i,dy:18})});
  const M=msgCard(g,360,430,1200,290,{fs:44});enter(M.el,s(11).a-.2,{snd:null});M.line('Save my habits and my ticks, so they’re still here when I come back.',s(12).a,s(12).b,{show:0})});
/* test it properly */
seq('E',s(18).a-.3,{src:'the real app after message 4'},g=>{const t0=s(13).a-.3,rf=s(16).a+.15;
  const A=appv(g,[['mem4_0',0],['mem4_1',rf+.2]],[[t0,V(140,0,1160)],[s(18).a-.3,V(150,0,1140)]],{dy:150});A.hl([584,44,656,286],s(14).a-.1,s(15).a-.2,6);A.hl([FM.mem4_0.ticks[0],FM.mem4_0.ticks[1]],s(15).a-.1,rf-.1,7);refresh(g,A,rf);A.hl(FM.mem4_1.ring,s(17).a-.05,undefined,10);A.hl([584,44,656,286],s(17).a+.05,undefined,6)});
/* one: the paid plan */
seq('F',s(21).a-.3,{src:'rows from two help-centre tables  ·  support.claude.com, 20 Nov 2026'},g=>{push(.025);planCards(g,{create:true,y1:200,y2:580,a:s(18).a-.15,b:w(19,'and so does')-.35,store:w(19,'saving')+.25,share:w(19,'the link')+.1,createAt:s(20).a+.15})});
/* two: where the data lives */
seq('G',s(23).a-.3,{src:'bottom: academy.claude.com  ·  Build custom artifacts with Claude'},g=>{push(.025);
  const box=mk(g,'','',`position:absolute;left:200px;top:200px;width:900px;height:520px;border-radius:32px;border:3px dashed ${CL};background:rgba(217,119,87,.045)`);mk(box,'tag','inside Claude','left:34px;top:24px');enter(box,s(21).a-.2,{snd:null});
  const m=mini(g,270,300,340,{n:3,on:[0,1]});enter(m.el,s(21).a,{f:0});mk(g,'sub','your app','left:270px;width:340px;top:626px;text-align:center');
  const db=mk(g,'','','position:absolute;left:770px;top:330px');db.innerHTML=`<svg viewBox="0 0 120 150" width="210" height="262" fill="none" stroke="${CL}" stroke-width="3"><ellipse cx="60" cy="24" rx="48" ry="16"/><path d="M12 24v102c0 9 21 16 48 16s48-7 48-16V24"/><path d="M12 58c0 9 21 16 48 16s48-7 48-16M12 92c0 9 21 16 48 16s48-7 48-16"/></svg>`;enter(db,w(21,'saved data')-.3,{f:1});const dl=mk(g,'sub','saved data','left:770px;width:210px;top:626px;text-align:center');fade(dl,w(21,'saved data'));
  const ln=mk(g,'','',`position:absolute;left:620px;top:452px;width:150px;height:4px;border-radius:2px;background:${CL}`);fade(ln,w(21,'saved data')+.2);
  const ex=w(22,'as a file')-.6,f=mk(g,'card',`<div style="position:absolute;left:0;right:0;top:40px;text-align:center">${SV(IC.file,110,'#e6e2d8',1.3)}</div><div class="t" style="left:0;right:0;top:170px;text-align:center;font-size:30px;font-weight:600">tally.html</div>`,'left:1380px;top:290px;width:300px;height:250px');cue('whoosh',ex);
  on(t=>{const u=eo(prog(t,ex,ex+.7));f.style.opacity=prog(t,ex,ex+.2);f.style.transform=`translateX(${(1-u)*-760}px) scale(${lerp(.5,1,u)})`});const xl=mk(f,'sub','exported file','left:0;right:0;top:-48px;text-align:center');
  const off=mk(g,'chip',SV(IC.x,34,'#e06c5f',2.6)+'<span style="margin-left:12px">saving: off</span>','left:1418px;top:570px;display:flex;align-items:center;font-size:30px;border-color:#6a3a34');enter(off,w(22,'stops working')-.3,{dy:14});
  const cr=crop(g,'ac_out.jpg',160,370,790,64,1.5,367,830);enter(cr.el,s(22).a+.3,{dy:18,f:1});hlc(cr,BX.ac_out.html,w(22,'stops working')-.1)});
/* three: a way out */
seq('H',DUR,{},g=>{push(.025);const m=mini(g,330,470,440,{n:3,on:[0,1],h:430});enter(m.el,s(23).a-.2);mk(g,'tag','illustration','left:334px;top:428px;color:#77736a');
  const tray=mk(g,'','','position:absolute;left:1090px;top:470px;width:560px;height:430px;border-radius:28px;border:3px dashed #56544e');mk(tray,'tag','your computer','left:30px;top:22px;color:#aaa69c');fade(tray,s(23).a+.6);
  const M=msgCard(g,330,150,1320,230,{fs:44});enter(M.el,s(23).b-.9,{f:1});M.line('Add a button that downloads my data as a file.',s(24).a,s(24).b,{show:0});
  const bt=s(24).b+.25,ck=s(25).a+.35,b=mk(m.el,'','',`position:absolute;left:32px;right:32px;bottom:26px;height:62px;border-radius:14px;border:2.5px solid ${CL};color:${CL};font:600 25px/58px Inter,sans-serif;text-align:center`);b.textContent='Download my data';cue('pop',bt);
  const f=mk(g,'chip',SV(IC.file,44,'#e6e2d8',1.5)+'<span style="margin-left:14px">tally-backup.json</span>','left:0;top:0;display:flex;align-items:center;font-size:34px;padding:18px 28px');cue('whoosh',ck+.1);
  on(t=>{const u=eo(prog(t,bt,bt+.35));b.style.opacity=u;b.style.transform=`scale(${lerp(.8,1,u)})`;const p=Math.sin(Math.PI*prog(t,ck,ck+.3));b.style.background=p>.1?'rgba(217,119,87,.25)':'transparent';const v=eio(prog(t,ck+.1,ck+.9));f.style.opacity=prog(t,ck+.1,ck+.25);f.style.left=lerp(560,1200,v)+'px';f.style.top=lerp(830,640,v)+'px'});
  const bx=330+32+188,by=470+430-26-31;cursor(g,[[bt+.2,bx+260,by+150],[ck,bx,by],[ck+.9,bx+30,by+40]],[ck])});
finish();
