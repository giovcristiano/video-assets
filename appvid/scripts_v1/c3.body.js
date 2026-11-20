const s=i=>S('c3',i),w=(i,x,d)=>W('c3',i,x,d);
const BR=['Just me, on my phone and my laptop.','I can add a habit. I can tick it off for today. I can see my streak for each one.','Clean and calm. Dark. Big buttons I can hit with my thumb.','No accounts. No sign-up. No ads.','Build this as an artifact.'];
const Q=[['Who is it for?',4,5,5],['What does it do?',7,9,11],['What should it look like?',12,14,16],['What should it not do?',17,19,21]];
function brief(g,x,y,wd,h,side,n0,n1){const M=msgCard(g,x,y,wd,h,{side,fs:40});
  Q.forEach(([q,qs,a,b],i)=>{if(i>=n1)return;const past=i<n0,nx=Q[i+1];M.line(BR[i],s(a).a,s(b).b,{note:`<b>${i+1}</b>${q}`,noteAt:s(qs).a-.15,quiet:past,show:past?-1:s(qs).a-.25,noteDim:nx?s(nx[1]).a-.3:undefined})});return M}
chapter(3,'The first message','Four questions, then one last line.',s(1).a-.35,8);
/* the lazy version */
seq('A',s(3).a-.3,{},g=>{push(.03);
  const pb=pbox(g,330,170,1260,'Describe what you want',48).type('make me a habit tracker',s(1).a+.5,s(1).a+1.75);enter(pb.el,s(1).a-.25,{dy:18});
  const W=[['a calendar?',c=>{c.style.background='#e8e5dc';for(let i=0;i<28;i++)mk(c,'','',`position:absolute;left:${30+(i%7)*52}px;top:${64+Math.floor(i/7)*52}px;width:42px;height:42px;border-radius:8px;background:${[3,4,9,10,11,17].includes(i)?'#6f9fe8':'#cfcabd'}`);mk(c,'','','position:absolute;left:30px;top:24px;width:150px;height:18px;border-radius:5px;background:#a9a498')}],
    ['charts and a sign-up?',c=>{[90,150,70,190,120,160].forEach((h,i)=>mk(c,'','',`position:absolute;left:${34+i*58}px;bottom:84px;width:40px;height:${h}px;border-radius:8px 8px 0 0;background:#8b7fd6`));mk(c,'','','position:absolute;left:34px;right:34px;bottom:22px;height:44px;border-radius:12px;background:#8b7fd6;color:#fff;font:600 21px/44px Inter,sans-serif;text-align:center').textContent='Sign up to continue'}],
    ['a premium banner?',c=>{mk(c,'','','position:absolute;left:0;right:0;top:0;height:60px;background:#e9b44c;color:#2a2110;font:700 22px/60px Inter,sans-serif;text-align:center').textContent='★ Go Premium';[0,1,2,3].forEach(i=>{mk(c,'','',`position:absolute;left:30px;right:30px;top:${84+i*56}px;height:42px;border-radius:10px;background:#2c2c30`)})}]];
  W.forEach(([cap,draw],i)=>{const x=250+i*500,at=s(2).a+.05+i*.95,c=mk(g,'minia','',`left:${x}px;top:470px;width:420px;height:320px;border-radius:22px`);draw(c);enter(c,at,{f:i});const l=mk(g,'sub',cap,`left:${x}px;width:420px;top:812px;text-align:center`);fade(l,at+.25)})});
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
/* send it: the app opens beside the chat */
seq('F',s(28).a-.3,{src:'right: the real app, as first built'},g=>{push(.03);
  const chat=mk(g,'card','','left:110px;top:150px;width:640px;height:780px;overflow:hidden'),b=mk(chat,'bub',BR.join('\n'),'right:24px;top:28px;width:530px;font-size:23px;line-height:1.42;padding:18px 22px');
  const a0=s(26).a-.2;enter(chat,a0-.05,{snd:null});cue('pop',a0+.15);on(t=>{const u=eo(prog(t,a0+.1,a0+.55));b.style.opacity=u;b.style.transform=`translateY(${(1-u)*260}px)`});
  const dots=mk(chat,'abub','<span></span><span></span><span></span>','left:26px;top:560px;display:flex;gap:9px;padding:20px 24px');[...dots.children].forEach((d,i)=>{d.style.cssText='width:13px;height:13px;border-radius:50%;background:#b9b6ad';on(t=>{d.style.opacity=.3+.7*Math.max(0,Math.sin(t*7-i*.9))})});
  const t1=w(27,'the app opens')-.25;fade(dots,s(26).a+.5,{out:t1});const ac=mk(chat,'abub',SV(IC.box,30,CL)+'<span style="margin-left:12px">Habit tracker</span><span style="margin-left:12px;color:#8d8a80;font-size:22px">artifact</span>','left:26px;top:560px;display:flex;align-items:center');enter(ac,t1+.1,{dy:10,snd:null});
  const cr=crop(g,'f_v1_0.jpg',300,0,840,650,1.2,800,150);cr.el.style.borderColor='#2a2f3a';cr.el.style.backgroundColor='#0e1116';cue('whoosh',t1-.1);on(t=>{const u=eo(prog(t,t1,t1+.6));cr.el.style.opacity=u;cr.el.style.transform=`translateX(${(1-u)*240}px)`})});
/* what came back */
seq('G',s(34).a-.3,{src:'the real app after message 1'},g=>{const t0=s(28).a-.3,ta=s(29).a+.55,tb=s(29).b+.12,tk=s(32).a+.18;
  const A=appv(g,[['v1_0',0],['v1_1',ta],['v1_2',tb],['v1_3',tk]],[[t0,V(280,0,880)],[s(33).a-.1,V(276,0,888)],[s(33).a+.8,V(170,0,1100)]],{dy:90});
  A.hl(FM.v1_0.form,s(29).a-.12,ta+.25,5);A.hl(FM.v1_2.ticks[0],s(30).a-.05,s(30).b+.25,7);A.hl([966,144,88,76],s(31).a-.05,s(31).b+.3,4);cue('type',ta-.35,ta);
  const i0=A.mid(FM.v1_0.input),ad=A.mid(FM.v1_0.add),tc=A.mid(FM.v1_2.ticks[0],tk);cursor(g,[[t0+.5,1500,930],[ta-.45,i0[0]-200,i0[1]+6],[tb-.45,i0[0]-200,i0[1]+6],[tb,ad[0],ad[1]],[tb+.5,ad[0],ad[1]],[tk,tc[0],tc[1]],[tk+.9,tc[0]+70,tc[1]+60]],[ta-.4,tb,tk])});
/* now use it */
seq('H',s(42).a-.3,{src:'the real app after message 1'},g=>{const t0=s(34).a-.3,a1=s(36).a-.1,a2=s(36).b-.1,k1=s(37).a+.12,k2=s(38).a+.18,b1=s(39).a+.55,b2=s(39).b-.15,e1=w(40,'press')+.3,pn=w(41,'narrow')-.45;
  const A=appv(g,[['v1_3',0],['v1_4',a1],['v1_5',a2],['v1_6',k1],['v1_5',k2],['v1_8',b1],['v1_9',b2]],[[t0,V(170,0,1100)],[pn,V(164,0,1112)]],{dy:90});cue('type',a1-.3,a1);cue('type',b1-.5,b1);
  const P=(r,t)=>A.mid(r,t),i1=P(FM.v1_3.input,a1),d1=P(FM.v1_3.add,a2),t2=P(FM.v1_5.ticks[1],k1),i2=P(FM.v1_5.input,b1),d2=P(FM.v1_5.add,b2),d3=P(FM.v1_9.add,e1);
  cursor(g,[[t0+.2,tcx(A),tcy(A)],[a1-.5,i1[0]-180,i1[1]+6],[a2-.3,i1[0]-180,i1[1]+6],[a2,d1[0],d1[1]],[k1-.5,d1[0],d1[1]],[k1,t2[0],t2[1]],[k2+.3,t2[0],t2[1]],[b1-.5,i2[0]-180,i2[1]+6],[b2-.3,i2[0]-180,i2[1]+6],[b2,d2[0],d2[1]],[e1-.6,d2[0],d2[1]],[e1,d3[0],d3[1]],[pn,d3[0]+40,d3[1]+50]],[a1-.45,a2,k1,k2,b1-.45,b2,e1,e1+.45]);
  const nb=mk(g,'kcap',SV(IC.check,28,GRN,2.6)+'empty box: nothing breaks',`left:${d3[0]-520}px;top:${d3[1]+58}px`);enter(nb,e1+.75,{dy:12,out:pn-.1});
  const ph=phone(g,'f_v1_ph.jpg',752,84,912);cue('whoosh',pn-.1);on(t=>{const u=eo(prog(t,pn,pn+.6));ph.style.opacity=u;ph.style.transform=`scale(${lerp(1.5,1,u)})`;[...A.B,A.ov].forEach(b=>{b.root.style.filter=`brightness(${lerp(1,.22,u)}) blur(${4*u}px)`})})});
function tcx(A){return A.mid(FM.v1_3.ticks[0])[0]+70}function tcy(A){return A.mid(FM.v1_3.ticks[0])[1]+60}
/* two lists */
seq('I',DUR,{src:'left: the real app after message 1'},g=>{push(.03);
  const c=crop(g,'f_v1_9.jpg',350,20,740,490,1.02,110,280);c.el.style.borderColor='#2a2f3a';c.el.style.backgroundColor='#0e1116';enter(c.el,s(42).a-.2);hlc(c,[FM.v1_9.rows[2]],w(45,'ridiculous')-.3,undefined,2);
  const mkL=(x,title,at)=>{const k=mk(g,'card','',`left:${x}px;top:230px;width:400px;height:600px`);mk(k,'who',title,'left:38px;top:34px;font-size:40px');enter(k,at,{f:x>1200?1:0});return k};
  const Wr=mkL(940,'What’s wrong',w(43,'wrong')-.3),Ms=mkL(1380,'What’s missing',w(43,'missing')-.3);
  [0,1].forEach(i=>mk(Wr,'','',`position:absolute;left:38px;right:38px;top:${128+i*96}px;height:72px;border-radius:16px;border:2.5px dashed #47453f`));
  const ok=mk(Wr,'','',`position:absolute;left:38px;right:38px;top:340px;display:flex;align-items:center;gap:14px;font:500 30px Inter,sans-serif;color:#9a968c`);ok.innerHTML=SV(IC.check,34,GRN,2.6)+'nothing yet';fade(ok,s(44).a+.2);cue('tick',s(44).a+.2);
  [['history','no history'],['a total for today','no total'],['a delete button','no way to remove']].forEach(([n,key],i)=>{const r=mk(Ms,'','',`position:absolute;left:38px;right:38px;top:${128+i*96}px;height:72px;border-radius:16px;background:#242425;border:1.5px solid #3b3b3c;display:flex;align-items:center;font:600 30px Inter,sans-serif;color:#f2f2f2;white-space:pre`);
    r.innerHTML=`<span style="width:40px;height:40px;border-radius:50%;background:${CL};color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;margin:0 16px 0 16px">${i+1}</span>${n}`;enter(r,w(45,key)-.25,{f:i,dy:18})})});
finish();
