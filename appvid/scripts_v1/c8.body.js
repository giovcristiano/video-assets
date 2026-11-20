const s=i=>S('c8',i),w=(i,x,d)=>W('c8',i,x,d);
chapter(8,'What to build next','The loop, and where it ends.',s(1).a-.35,8);
/* the whole loop */
seq('A',s(6).a-.3,{},g=>{push(.03);const cx=960,cy=560,r=270,N=[['describe',IC.pen,-90],['test',IC.search,30],['complain',IC.megaphone,150]];
  const sv=mk(g,'','','position:absolute;left:0;top:0');sv.innerHTML=`<svg class="ov" viewBox="0 0 1920 1080"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#3b3a36" stroke-width="5"/><circle id="arc8" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${CL}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="0 1" transform="rotate(-90 ${cx} ${cy})"/></svg>`;fade(sv,s(1).a-.25);
  const arc=sv.querySelector('#arc8'),dot=mk(g,'','',`position:absolute;width:30px;height:30px;border-radius:50%;background:${CL};box-shadow:0 0 0 8px rgba(217,119,87,.3)`);
  N.forEach(([n,ic,ang],i)=>{const a=ang*Math.PI/180,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),at=s(2+i).a-.12,e=mk(g,'','',`position:absolute;left:${x-75}px;top:${y-75}px;width:150px;height:150px;border-radius:50%;background:#222223;border:3px solid #47453f;display:flex;align-items:center;justify-content:center`);e.innerHTML=SV(ic,74,'#cfcbc0');
    const l=mk(g,'t',n,`left:${x+(i==0?-200:(i==1?96:-496))}px;width:400px;top:${y+(i==0?-150:-28)}px;text-align:${i==0?'center':(i==1?'left':'right')};font-size:46px;font-weight:650;color:#f4f4f4`);fade(e,s(1).a-.2+i*.12);cue('pop',at,i);
    on(t=>{const k=eo(prog(t,at,at+.3));e.style.borderColor=k>.5?CL:'#47453f';e.style.transform=`scale(${1+.14*Math.sin(Math.PI*prog(t,at,at+.45))})`;e.firstChild.style.stroke=k>.5?CL:'#cfcbc0';l.style.opacity=k})});
  const ctr=mk(g,'bn','','left:760px;width:400px;top:500px;text-align:center;font-size:110px'),r0=s(5).a-.15,E=s(6).a-.3;cue('whoosh',r0);[1,2,3].forEach(i=>cue('tick',lerp(r0,E-.25,i/3.99)));
  on(t=>{const f=prog(t,s(2).a,s(4).a+.5)*.667;arc.setAttribute('stroke-dasharray',`${Math.min(1,f+(t>=r0?.34*prog(t,r0,r0+.5):0))} 1`);const a=(-90+360*(t<r0?f:.667+1.333*eio(prog(t,r0,E))))*Math.PI/180;dot.style.left=(cx+r*Math.cos(a)-15)+'px';dot.style.top=(cy+r*Math.sin(a)-15)+'px';dot.style.opacity=prog(t,s(2).a-.1,s(2).a+.2);
    ctr.textContent='v'+Math.min(4,1+Math.floor(prog(t,r0,E-.25)*3.99));ctr.style.opacity=prog(t,r0,r0+.25)})});
/* the edges */
seq('B',s(9).a-.3,{src:'bottom: academy.claude.com  ·  Build custom artifacts with Claude'},g=>{push(.025);
  const box=mk(g,'','','position:absolute;left:190px;top:190px;width:760px;height:540px;border-radius:32px;border:3px solid #56544e;background:rgba(255,255,255,.02)');mk(box,'tag','a chat window','left:34px;top:24px;color:#aaa69c');enter(box,s(6).a-.2,{snd:null});const m=mini(g,360,290,420,{n:3,on:[0,1]});enter(m.el,s(6).a,{f:0});
  on(t=>{const k=Math.sin(Math.PI*prog(t,w(6,'edges')-.2,w(6,'edges')+.8));box.style.borderColor=k>.05?`rgb(${lerp(86,217,k)},${lerp(84,119,k)},${lerp(78,87,k)})`:'#56544e'});cue('tick',w(6,'edges')-.1);
  [['real accounts',IC.user,'real accounts'],['payments',IC.card,'payments'],['your own website',IC.globe,'own website']].forEach(([n,ic,key],i)=>{const y=250+i*150,at=w(7,key)-.3,e=mk(g,'chip',SV(ic,42,CL)+`<span style="margin-left:16px">${n}</span>`,`left:1130px;top:${y}px;display:flex;align-items:center;font-size:40px;padding:19px 32px`),ln=mk(g,'','',`position:absolute;left:962px;top:${y+40}px;width:150px;border-top:3px dashed #56544e`);enter(e,at,{f:i,dy:20});fade(ln,at+.1)});
  const cr=crop(g,'ac_out.jpg',160,428,790,44,1.8,249,810);enter(cr.el,s(8).a-.3,{dy:18,f:1});hlc(cr,BX.ac_out.cc,w(8,'Claude Code')-.2)});
/* but start small */
seq('C',s(11).a-.3,{src:'on the phone: the real app'},g=>{push(.03);const ph=phone(g,'f_ph4.jpg',380,130,820);enter(ph,s(9).a-.2);
  [['one screen','one screen'],['one job','one job'],['used this week','something']].forEach(([n,key],i)=>{const at=w(10,key)-.2,r=mk(g,'','',`position:absolute;left:960px;top:${330+i*140}px;display:flex;align-items:center;gap:26px;font:650 54px 'Inter Display',Inter,sans-serif;color:#f4f4f4;white-space:pre`);
    r.innerHTML=`<span style="width:66px;height:66px;border-radius:50%;background:${CL};display:flex;align-items:center;justify-content:center">${SV(IC.check,38,'#fff',3)}</span>${n}`;enter(r,at,{f:i,dy:22})})});
/* the second one */
seq('D',DUR,{},g=>{push(.03);const b=(y,lab,frac,a,col)=>{mk(g,'t',lab,`left:170px;width:330px;top:${y+10}px;text-align:right;font-size:38px;font-weight:600`);const tr=mk(g,'','',`position:absolute;left:540px;top:${y}px;width:1160px;height:70px;border-radius:16px;background:rgba(255,255,255,.04)`),f=mk(tr,'','',`position:absolute;left:0;top:0;bottom:0;border-radius:16px;background:${col};width:0`);cue('count',a,.8);on(t=>{f.style.width=(100*frac*eio(prog(t,a,a+.9)))+'%';tr.style.opacity=prog(t,a-.3,a)})};
  b(190,'first app',1,s(11).a-.1,'#5d5d60');b(300,'second app',.5,w(12,'half as long')-.5,CL);
  const code=mk(g,'card','','left:170px;top:480px;width:640px;height:420px;overflow:hidden'),cd=mk(code,'code','','left:34px;top:26px;right:10px;font-size:20px');cd.textContent=CODE;enter(code,w(12,'because')-.3,{f:1});
  const pb=pbox(g,900,600,850,'What do you want to build?',44),car=pb.el.querySelector('.ccar');enter(pb.el,w(12,'never the code')-.2,{dy:18,f:2});const gl=s(13).a+.25;cue('chime',gl);
  on(t=>{const k=eo(prog(t,w(12,'never the code'),w(12,'never the code')+.7)),h=eo(prog(t,gl,gl+.6));code.style.opacity=code.style.opacity*(1-.7*k);code.style.filter=`blur(${2.5*k}px)`;pb.el.style.boxShadow=`0 0 0 ${7*h}px rgba(217,119,87,${.3*h})`;pb.el.style.borderColor=h>.4?CL:'#4b4a46'})});
finish();
