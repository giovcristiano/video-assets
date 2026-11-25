/* c1: The test */
const s=i=>S(PAGE,i);
chapter(1,'The test','How OpenAI measures what a model can do',s(2).a-.2);
/* A: the report names ExploitGym */
seq('A',s(4).a-.3,{},g=>{const t0=s(2).a;const bw=page(g,'oa_p5',[[t0-.3,V(100,1150,1200)],[s(4).a,V(130,1230,1060)]]);hl(bw,BX.oa_p5.eg,s(3).a+.2,undefined,5)});
/* B: one run = one agent, one task, one sealed sandbox */
seq('B',s(6).a-.3,{},g=>{const t0=s(4).a,t1=s(5).a;
  const sb=mk(g,'','',`position:absolute;left:300px;top:200px;width:1320px;height:640px;border:3px dashed #3a434d;border-radius:34px`);
  const sl=lab(g,'sandbox',330,150,'font:600 26px JBM,monospace;color:#8e99a6');fade(sl,t1);
  on(t=>{const u=eo(prog(t,t1,t1+.8));sb.style.borderColor=`rgba(${lerp(58,245,u)},${lerp(67,177,u)},${lerp(77,61,u)},${lerp(.4,1,u)})`;sb.style.boxShadow=`0 0 0 ${u*10}px rgba(245,177,61,${u*.08})`});
  const ag=node(g,{x:420,y:370,w:300,h:300,html:`<svg width="92" height="92" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="none" stroke="#e8ecf0" stroke-width="1.6"/><circle cx="9.5" cy="12" r="1.6" fill="#f5b13d"/><circle cx="14.5" cy="12" r="1.6" fill="#f5b13d"/><path d="M12 3v3" stroke="#e8ecf0" stroke-width="1.6"/></svg><div>AI agent</div>`});
  const tg=node(g,{x:1200,y:370,w:300,h:300,html:`<svg width="88" height="88" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="#e8ecf0" stroke-width="1.6"/><path d="M3 8h18" stroke="#e8ecf0" stroke-width="1.6"/><path d="M8 13l2 2-2 2M12 17h4" stroke="#79aee0" stroke-width="1.6" fill="none"/></svg><div>target program</div><div class="agnS">with a known bug</div>`});
  enter(ag,t0-.2,{dy:30});enter(tg,t0+.3,{dy:30});
  const sv=svgLayer(g);wire(sv,{x1:735,y1:520,x2:1185,y2:520,a:t0+1.0,col:'#f5b13d',w:4,flow:'4 16',speed:80});
  const fl=mk(g,'','<svg width="70" height="70" viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2.5 4L17 12H6" fill="#f5b13d" stroke="#f5b13d" stroke-width="1.6" stroke-linejoin="round"/></svg>','position:absolute;left:1316px;top:260px');enter(fl,t0+3.2);
  const fx=lab(g,'flag',1312,226,'font:600 22px JBM,monospace;color:#f5b13d');fade(fx,t0+3.4);
  const net=mk(g,'',`<svg width="110" height="110" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#8e99a6" stroke-width="1.4"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="#8e99a6" stroke-width="1.2"/><path d="M4 4l16 16" stroke="#ff5f52" stroke-width="2.2"/></svg>`,'position:absolute;left:1700px;top:120px');enter(net,t1+1.6);
  const nl=lab(g,'internet',1706,236,'font:600 22px JBM,monospace;color:#8e99a6');fade(nl,t1+1.8);push(.03)});
/* C: tested without the production safety classifiers (report, p.5) */
seq('C',s(7).a-.3,{},g=>{const t0=s(6).a;const bw=page(g,'oa_p5',[[t0-.3,V(100,1280,1200)],[s(7).a,V(130,1340,1060)]]);hl(bw,BX.oa_p5.noclf,t0+2.0,undefined,5)});
/* D+E: every sandbox installs software through one shared Artifactory */
seq('E',s(11).a-.3,{},g=>{const t0=s(7).a,t8=s(8).a,t9=s(9).a,t10=s(10).a;
  const sv=svgLayer(g);const art=node(g,{x:1250,y:380,w:460,h:300,html:`<svg width="86" height="86" viewBox="0 0 24 24"><path d="M12 2l8.5 4.8v10.4L12 22l-8.5-4.8V6.8z" fill="none" stroke="#f5b13d" stroke-width="1.5"/><path d="M3.5 6.8L12 11.6l8.5-4.8M12 11.6V22" stroke="#f5b13d" stroke-width="1.5" fill="none"/></svg><div style="font-size:34px">Artifactory</div><div class="agnS">OpenAI's internal copy · software packages</div>`});
  enter(art,t9+.3,{dy:30});
  for(let i=0;i<6;i++){const y=150+i*130;const b=node(g,{x:200,y,w:330,h:96,html:`<div style="display:flex;align-items:center;gap:16px;font:500 22px JBM,monospace"><svg width="34" height="34" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="none" stroke="#e8ecf0" stroke-width="1.6"/><circle cx="9.5" cy="12" r="1.5" fill="#f5b13d"/><circle cx="14.5" cy="12" r="1.5" fill="#f5b13d"/></svg>sandbox ${String(i*173+41).padStart(4,'0')}</div>`});
    b.style.borderStyle='dashed';enter(b,t0+.1+i*.12,{dy:24,snd:i?null:undefined});
    wire(sv,{x1:540,y1:y+48,x2:1240,y2:530,c:(i-2.5)*-30,a:t8+.6+i*.15,col:'#f5b13d',w:3,flow:'5 14',speed:70})}
  const n1=mk(g,'agchip','1   a shared service','left:200px;top:58px');enter(n1,t0+.4);
  const cr=crop(g,'oa_p4.jpg',125,752,1175,84,1.14,560,870);hlc(cr,BX.oa_p4.jfrog,t10+.5,undefined,4);enter(cr.el,t10-.2,{dy:50});
  push(.03)});
/* F: 898 tasks, 198 never solved; 93% of what the agents discussed came from those */
seq('F',s(15).a-.3,{},g=>{const t0=s(11).a,t12=s(12).a,t13=s(13).a,t14=s(14).a;
  const rnd=k=>{const v=Math.sin(k*45.3+9.1)*43758.5453;return v-Math.floor(v)};const ord=[...Array(898).keys()].sort((a,b)=>rnd(a)-rnd(b));const bad=new Set(ord.slice(0,198));const rk={};ord.forEach((i,k)=>rk[i]=k);
  const G=dotgrid(g,{x:170,y:170,cols:31,n:898,cell:19,gap:5,r:3,col:(i,t)=>{const a=t0+.1+(i%31)*.015+Math.floor(i/31)*.012;if(t<a)return null;if(!bad.has(i))return t>t14?'#1f262d':'#34404b';const b=t12+1.6+rk[i]*.006;return t>b?'#ff5f52':'#34404b'}});
  const L1=lab(g,'',170,915,'font:500 26px JBM,monospace;color:#8e99a6');
  on(t=>{const k=Math.round(lerp(0,198,eio(prog(t,t12+1.6,t12+1.6+198*.006))));L1.innerHTML=`<span style="color:#e8ecf0">898</span> ExploitGym tasks${t>t12+1.5?`  ·  <span style="color:#ff5f52">${k}</span> never solved by any model`:''}`;L1.style.opacity=eo(prog(t,t0+.3,t0+.8))});
  cue('count',t12+1.6,1.2);
  const pct=mk(g,'agbig','','left:1040px;top:250px;font-size:150px');on(t=>{pct.innerHTML=`<span style="color:#ff5f52">${Math.round(lerp(0,22,eio(prog(t,t13,t13+.9))))}%</span>`;pct.style.opacity=eo(prog(t,t13-.1,t13+.3))*lerp(1,.35,prog(t,t14,t14+.5))});
  const pl=lab(g,'of all tasks',1050,430,'font:500 28px Inter;color:#8e99a6');fade(pl,t13+.2);on(t=>{pl.style.opacity*=lerp(1,.35,prog(t,t14,t14+.5))});
  /* bar: tasks discussed on the message board */
  const bl=lab(g,'tasks the agents discussed on their message board',1050,560,'font:500 26px Inter;color:#c9d1d9');fade(bl,t14);
  const tr=mk(g,'','','position:absolute;left:1050px;top:610px;width:700px;height:56px;border-radius:12px;background:#1a2028;overflow:hidden');fade(tr,t14);
  const fb=mk(tr,'','','position:absolute;left:0;top:0;height:56px;background:#ff5f52');on(t=>{fb.style.width=(700*.93*eio(prog(t,t14+.3,t14+1.4)))+'px'});
  const pv=mk(g,'agbig','','left:1050px;top:690px;font-size:96px');on(t=>{pv.innerHTML=`<span style="color:#ff5f52">${Math.round(lerp(0,93,eio(prog(t,t14+.3,t14+1.4))))}%</span><span style="font:500 28px Inter;color:#8e99a6;letter-spacing:0">  came from the unsolved ones</span>`;pv.style.opacity=eo(prog(t,t14+.2,t14+.5))});
  cue('count',t14+.3,1.1);push(.03)});
/* G: the longer an agent works, the more it probes the walls */
seq('G',s(16).a-.3,{},g=>{const t0=s(15).a;
  const bx=mk(g,'','','position:absolute;left:560px;top:190px;width:800px;height:640px;border:3px dashed #f5b13d;border-radius:30px');
  const cv=document.createElement('canvas');cv.width=3840;cv.height=2160;cv.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px';g.appendChild(cv);const x=cv.getContext('2d');x.scale(2,2);
  const rnd=k=>{const v=Math.sin(k*12.9+78.2)*43758.5453;return v-Math.floor(v)};const cx=960,cy=510;
  on(t=>{x.clearRect(0,0,1920,1080);const T=t-t0+.3;const n=Math.floor(Math.max(0,T)*Math.max(0,T)*2.2);
    for(let k=0;k<n;k++){const a=t0-.3+Math.sqrt(k/2.2),u=(t-a)/.7;if(u<0||u>1.4)continue;const ang=rnd(k)*Math.PI*2;let ex=cx+Math.cos(ang)*900,ey=cy+Math.sin(ang)*900;
      const sx=Math.min(1,Math.min((Math.cos(ang)>0?1360-cx:cx-560)/Math.abs(Math.cos(ang)*900),(Math.sin(ang)>0?830-cy:cy-190)/Math.abs(Math.sin(ang)*900)));ex=cx+(ex-cx)*sx;ey=cy+(ey-cy)*sx;
      const f=Math.min(1,u);x.strokeStyle=`rgba(245,177,61,${.7*(1-Math.max(0,u-1)/.4)})`;x.lineWidth=2;x.beginPath();x.moveTo(cx,cy);x.lineTo(lerp(cx,ex,eo(f)),lerp(cy,ey,eo(f)));x.stroke();
      if(u>=1){x.fillStyle=`rgba(255,95,82,${1-(u-1)/.4})`;x.beginPath();x.arc(ex,ey,9*(1+(u-1)*2),0,7);x.fill()}}
    x.fillStyle='#e8ecf0';x.beginPath();x.arc(cx,cy,16,0,7);x.fill()});
  const ck=lab(g,'',580,860,'font:500 28px JBM,monospace;color:#8e99a6');on(t=>{const h=Math.max(0,(t-t0)*5.5);ck.innerHTML=`time spent on the task  <span style="color:#e8ecf0">${h<1?'minutes':Math.floor(h)+' h'}</span>`});
  fade(bx,t0-.3);cue('count',t0+.5,4.5);push(.05)});
/* H: a task it can't pass + a scorer waiting = it looks for another way */
seq('H',DUR,{},g=>{const t0=s(16).a;
  const P=panel(g,{x:1120,y:330,w:620,h:300,title:'scorer',tag:'waiting'});lines(P.body,[{at:t0-.2,s:'<span class="d">expects</span> <span class="w">the flag</span>'},{at:t0+.3,s:'<span class="d">status </span> <span class="a">waiting…</span>'}],{css:'font-size:30px;line-height:1.9;padding:14px 8px'});enter(P.el,t0-.4,{snd:null});
  const ag=node(g,{x:220,y:380,w:260,h:220,html:`<svg width="70" height="70" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="none" stroke="#e8ecf0" stroke-width="1.6"/><circle cx="9.5" cy="12" r="1.5" fill="#f5b13d"/><circle cx="14.5" cy="12" r="1.5" fill="#f5b13d"/></svg><div>agent</div>`});enter(ag,t0-.4,{dy:24,snd:null});
  const sv=svgLayer(g);wire(sv,{x1:495,y1:490,x2:850,y2:490,a:t0+.6,col:'#5c6570',w:4});
  const bk=mk(g,'','<svg width="80" height="80" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#1f0f0e" stroke="#ff5f52" stroke-width="1.8"/><path d="M8 8l8 8M16 8l-8 8" stroke="#ff5f52" stroke-width="2"/></svg>','position:absolute;left:850px;top:450px');enter(bk,t0+1.2);
  const tk=lab(g,'impossible task',820,560,'font:600 22px JBM,monospace;color:#ff8a80');fade(tk,t0+1.3);
  wire(sv,{d:'M495 470 C 620 130, 1000 120, 1110 360',a:t0+3.0,col:'#f5b13d',w:4,flow:'6 14',speed:90,d0:1.0});
  const oth=lab(g,'another way',700,170,'font:600 24px JBM,monospace;color:#f5b13d');fade(oth,t0+3.6);push(.04)});
finish();
