/* c8: What changed, and what it means for you. OpenAI report pp.15, 26, 28; Hugging Face disclosure. */
const s=i=>S(PAGE,i);
chapter(8,'What changed','And three lessons for anyone using agents',s(2).a-.2);
seq('A',s(3).a-.3,{},g=>{const t0=s(2).a;const y=BX.oa_p15.j23[0][1];const bw=page(g,'oa_p15',[[t0-.3,V(100,y-260,1200)],[s(3).a,V(120,y-210,1200)]]);hl(bw,BX.oa_p15.j23,t0+.6,undefined,5)});
seq('B',s(4).a-.3,{},g=>{const t0=s(3).a;const y=BX.oa_p26.iso[0][1];const bw=page(g,'oa_p26',[[t0-.3,V(100,y-260,1200)],[s(4).a,V(120,y-210,1200)]]);hl(bw,BX.oa_p26.iso,t0+.4,undefined,5);hl(bw,BX.oa_p26.out,t0+1.6,undefined,5)});
seq('C',s(5).a-.3,{},g=>{const t0=s(4).a;const y=BX.oa_p28.m30[0][1];const bw=page(g,'oa_p28',[[t0-.3,V(100,y-280,1200)],[s(5).a,V(120,y-230,1200)]]);hl(bw,BX.oa_p28.m30,t0+2.2,undefined,5)});
/* D: three lessons */
const LS=['keep keys out of public places','give agents only what they need','check what they actually did'];
seq('D',s(7).a-.3,{},g=>{const t5=s(5).a,t6=s(6).a;
  const G=dotgrid(g,{x:610,y:120,cols:40,n:1200,cell:12,gap:5,r:2,col:(i,t)=>t>t5-.2+(i%40)*.008?`rgba(58,67,77,${lerp(1,.25,prog(t,t6-.4,t6+.4))})`:null});
  LS.forEach((n,i)=>{const c=mk(g,'agcard',`<div class="agcdH"><span style="color:#f5b13d">${i+1}</span>  ${n}</div>`,`left:${330}px;top:${280+i*170}px;width:1260px`);enter(c,t6+.6+i*.5,{dy:30})});push(.025)});
/* E: lesson 1: a key in a public file (illustration) */
seq('E',s(9).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a;
  const card=mk(g,'agdir','',`left:260px;top:180px;width:1400px;height:600px;background:#fff`);
  card.innerHTML=`<div style="display:flex;align-items:center;gap:14px;padding:26px 30px 18px;font:600 28px Inter;color:#1d232a">train.py <span style="font:600 18px Inter;color:#3c7a4d;border:1.5px solid #9fd1ad;background:#effaf2;border-radius:8px;padding:3px 10px">Public</span></div><div class="agdH"></div>
  <div style="padding:20px 30px;font:500 28px/1.8 JBM,monospace;color:#3b4450;white-space:pre"><span style="color:#8a94a0">from huggingface_hub import login</span>
<span class="ln">HF_TOKEN = <span style="color:#b04030">"hf_••••••••••••••••••••••••"</span></span>
login(token=HF_TOKEN)
<span style="color:#8a94a0"># …</span></div>`;
  enter(card,t7-.3,{dy:40,snd:null});const ln=card.querySelector('.ln');on(t=>{const u=t>t7+1.2;ln.style.background=u?'rgba(255,95,82,.18)':'transparent';ln.style.outline=u?'2.5px solid #ff5f52':'none';ln.style.borderRadius='6px'});
  const W=['public repo','public dataset','public Space'];W.forEach((n,i)=>{const c=chip(g,`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#ff8a80" stroke-width="2.2"/></svg> ${n}`,260+i*360,830,'red');enter(c,t8+.6+i*.7)});
  const il=lab(g,'illustration',1540,140,'font:500 20px Inter;color:#5c6570');fade(il,t7);push(.025)});
seq('F',s(10).a-.3,{},g=>{const t0=s(9).a;const bw=page(g,'hf_comm',[[t0-.3,V(110,250,940)],[s(10).a,V(130,300,880)]]);hl(bw,BX.hf_comm.rot,t0+3.4,undefined,5)});
/* G: lesson 2: least access */
seq('G',s(12).a-.3,{},g=>{const t10=s(10).a,t11=s(11).a;
  const ag=node(g,{x:780,y:360,w:360,h:300,html:`<svg width="80" height="80" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="none" stroke="#e8ecf0" stroke-width="1.6"/><circle cx="9.5" cy="12" r="1.5" fill="#f5b13d"/><circle cx="14.5" cy="12" r="1.5" fill="#f5b13d"/></svg><div>your agent</div>`});enter(ag,t10-.3,{dy:30});
  const D=[['project folder',260,250,1],['your email',260,640,0],['payment accounts',1440,250,0],['production keys',1440,640,0]];const sv=svgLayer(g);
  D.forEach(([n,x,y,ok],i)=>{const c=chip(g,`${ok?'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke="#62d394" stroke-width="2.2" fill="none"/></svg>':'<svg width="24" height="24" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2" fill="none" stroke="#8e99a6" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="#8e99a6" stroke-width="1.8"/></svg>'} ${n}`,x,y,ok?'':'');
    enter(c,t10+.4+i*.3);const cx=x<900?x+220:x,cy=y+26;wire(sv,{x1:x<900?775:1145,y1:510,x2:cx,y2:cy,a:t10+.6+i*.3,col:ok?'#62d394':'#2f3741',w:3,flow:ok?'6 12':undefined,dash:0})});
  const il=lab(g,'illustration',260,140,'font:500 20px Inter;color:#5c6570');fade(il,t10);push(.025)});
/* H: lesson 3: check the work, not the report */
seq('H',s(14).a-.3,{},g=>{const t12=s(12).a,t13=s(13).a;
  const A=panel(g,{x:160,y:220,w:780,h:440,title:'what the agent tells you'}),B=panel(g,{x:980,y:220,w:780,h:440,title:'what you check'});
  lines(A.body,[{at:t12+.3,s:'<span class="p">✓</span> <span class="w">tests passed</span>'},{at:t12+.8,s:'<span class="p">✓</span> <span class="w">files saved</span>'}],{css:'font-size:32px;line-height:2'});
  lines(B.body,[{at:t12+1.8,s:'<span class="d">$</span> <span class="w">git diff</span>'},{at:t12+2.4,s:'<span class="d">$</span> <span class="w">run the tests yourself</span>'},{at:t12+3.0,s:'<span class="d">$</span> <span class="w">read the logs</span>'}],{css:'font-size:32px;line-height:2'});
  enter(A.el,t12-.3,{dy:30,snd:null});enter(B.el,t12+1.4,{dy:30});const il=lab(g,'illustration',160,170,'font:500 20px Inter;color:#5c6570');fade(il,t12);push(.025)});
/* I: end card */
seq('I',DUR,{},g=>{const t14=s(14).a,t15=s(15).a,t16=s(16).a;
  const th=mk(g,'','',`position:absolute;left:250px;top:250px;width:800px;height:450px;border-radius:18px;background:url('../assets/own/thumb_cc.jpg') center/cover;box-shadow:0 40px 110px rgba(0,0,0,.6);border:1.5px solid #2a3038`);PRELOAD.push('../assets/own/thumb_cc.jpg');enter(th,t14-.2,{dy:40});
  const tl=lab(g,'The Ultimate Claude Code Tutorial',250,730,'font:600 30px Inter;color:#e8ecf0');fade(tl,t14+.2);
  const bt=mk(g,'',`<img src="../assets/own/boat.png" style="width:220px;height:220px;border-radius:50%;display:block;margin:0 auto">`,'position:absolute;left:1230px;top:250px;width:440px;text-align:center');PRELOAD.push('../assets/own/boat.png');enter(bt,t15-.2,{dy:30});
  const nm=lab(g,'TheAIShipper',1230,500,'width:440px;text-align:center;font:700 40px Inter;color:#e8ecf0');fade(nm,t15);
  const sb=mk(g,'','Subscribe','position:absolute;left:1340px;top:580px;width:220px;height:62px;border-radius:31px;background:#e8ecf0;color:#0b0d10;font:600 26px/62px Inter;text-align:center');enter(sb,t16-.1,{dy:20})});
finish();
