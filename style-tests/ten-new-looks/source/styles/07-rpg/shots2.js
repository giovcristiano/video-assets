// LIFE IS AN RPG — shots part 2
(function(){
const R7=window.R7, OL=R7.OL, TAU=Math.PI*2, kf=R7.kf, GY=R7.GY, pose=R7.pose;
const F1=R7.F1, F2=R7.F2; const P=o=>pose(o); const hero=(c,p)=>R7.heroAt(c,p);
const cam=(ctx,cx,cy,z,sh=[0,0])=>{ctx.translate(960+sh[0],540+sh[1]);ctx.scale(z,z);ctx.translate(-cx,-cy);};
const shk=(t,list)=>{let x=0,y=0;for(const [t0,d,a] of list){const s=H.shake(t,t0,d,a);x+=s[0];y+=s[1];}return [x,y];};
const glowAt=(...a)=>R7.glowAt(...a);

// couch-sitter used in S7 end & S8 grid
function couchSitter(ctx,t,pal,seed,phone=true){
  const p=P({brow:-0.6,eye:0.5,bags:1,mouth:'flat',py:3,px:3,blush:0,lean:-0.16,lF:[1.45,-1.38],lB:[1.35,-1.28],aB:[0.7,0.9],pal});
  R7.ik(p,'F',88,-120+Math.sin(t*2+seed)*3); p.x=450; p.y=700; p.holdF={k:'phone',r:-0.1};
  R7.idle(p,t+seed,seed); hero(ctx,p);
  const hp=R7.handPos(p,'F'); glowAt(ctx,hp[0],hp[1]-20,260,'rgba(120,200,255,A)',0.4);
}
// ============ S8: split-screen, not alone ============
function S8(ctx,t){
  ctx.fillStyle='#0d0a1f'; ctx.fillRect(0,0,1920,1080);
  const cw=600,ch=337.5,gap=24; const z=kf(t,[[26.41,1920/cw],[26.5,1920/cw],[27.15,1,'inOut'],[27.94,0.97]]);
  ctx.save(); ctx.translate(960,540); ctx.scale(z,z); ctx.translate(-960,-540);
  const hues=[330,40,200,280,0,120,20,260,170];
  for(let r=0;r<3;r++) for(let c=0;c<3;c++){
    const i=r*3+c; const x=960+(c-1)*(cw+gap)-cw/2, y=540+(r-1)*(ch+gap)-ch/2;
    ctx.save(); ctx.beginPath(); ctx.rect(x,y,cw,ch); ctx.clip(); ctx.translate(x,y); ctx.scale(cw/1920,ch/1080);
    R7.living(ctx,t+i*0.7,{sad:1});
    R7.couch(ctx,430,GY,1,{c:i===4?'#7b5cc8':`hsl(${hues[i]},45%,55%)`,cS:i===4?'#5a3fa0':`hsl(${hues[i]},45%,40%)`});
    couchSitter(ctx,t,i===4?R7.PAL:R7.palAlt(hues[i],['#2b2250','#6a3a1e','#e8c15a','#1b1431','#b0402a'][i%5]),i*1.7);
    ctx.fillStyle='rgba(60,40,110,.18)'; ctx.fillRect(-400,-300,2720,1700);
    ctx.restore();
    ctx.lineWidth=6; ctx.strokeStyle=i===4?'#ffd23f':'#3a2f6a'; ctx.strokeRect(x,y,cw,ch);
    // player tag
    const tg=H.tw(t,26.9+i*0.03,27.1+i*0.03,'out');
    if(tg>0){ ctx.save(); ctx.globalAlpha=tg; R7.rr(ctx,x+14,y+14,i===4?120:84,46,12); ctx.fillStyle=i===4?'#ffd23f':'rgba(20,14,48,.85)'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke();
      R7.txt(ctx,i===4?'YOU':'P'+(i<4?i+2:i+1),x+14+(i===4?60:42),y+38,{font:`28px ${F2}`,sw:0,drop:false,fill:i===4?OL:'#fff'}); ctx.restore(); }
  }
  ctx.restore();
  R7.cap(ctx,t,"YOU'RE NOT ALONE",26.95,27.9,{hi:[2],size:112,y:540});
}
// ============ S9: Strava data ============
const DAYS=[];{ for(let d=1;d<=31;d++){ let v=0.84+0.07*Math.sin(d*1.7)+0.04*Math.sin(d*3.1); if(d>12) v=0.6+0.05*Math.sin(d*1.9)-0.004*(d-12); if(d===12) v=0.1; DAYS.push(v);} }
function S9(ctx,t){
  const sh=shk(t,[[34.79,0.5,20]]);
  ctx.save(); cam(ctx,kf(t,[[27.94,940],[35.9,980]]),540,kf(t,[[27.94,1.0],[34.7,1.04],[34.85,1.08,'out'],[36.33,1.06]]),sh);
  R7.holo(ctx,t,{});
  // panel
  const op=H.tw(t,27.98,28.4,'out');
  const X0=640,Y0=150,W=1200,HH=660;
  if(op>0){ ctx.save(); ctx.translate(X0+W/2,Y0+HH/2); ctx.scale(1,op); ctx.translate(-(X0+W/2),-(Y0+HH/2));
    R7.rr(ctx,X0,Y0,W,HH,30); ctx.fillStyle='rgba(18,16,52,.92)'; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle='#5fe0ff'; ctx.stroke();
    ctx.save(); R7.rr(ctx,X0,Y0,W,HH,30); ctx.clip(); ctx.fillStyle='rgba(95,224,255,.05)'; for(let y=Y0;y<Y0+HH;y+=8) ctx.fillRect(X0,y,W,3);
    ctx.fillStyle='rgba(95,224,255,.12)'; ctx.fillRect(X0,Y0,W,90); ctx.restore();
    // header
    const hk=H.pop(t,29.15,0.35);
    if(hk>0){ ctx.save(); ctx.translate(X0+60,Y0+46); ctx.scale(hk,hk); R7.rr(ctx,0,-30,60,60,14); ctx.fillStyle='#fc5200'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke();
      ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(30,-18); ctx.lineTo(46,14); ctx.lineTo(14,14); ctx.closePath(); ctx.fill();
      R7.txt(ctx,'STRAVA',84,2,{font:`64px ${F1}`,align:'left',sw:10,dd:4,fill:'#fff'}); ctx.restore(); }
    R7.txt(ctx,'FITNESS APP DATA',X0+W-40,Y0+46,{font:`26px ${F2}`,align:'right',sw:0,drop:false,fill:'rgba(140,230,255,.7)'});
    // counter
    const ck=H.ease.out(H.seg(t,30.16,31.5)); const mv=H.tw(t,32.2,32.6);
    if(t>30.1){ const n=Math.round(31000000*ck); let s=n.toLocaleString('en-US'); if(ck>=1) s+='+';
      const cy=H.lerp(Y0+300,Y0+150,mv), sc=H.lerp(1,0.55,mv); ctx.save(); ctx.translate(X0+W/2,cy); ctx.scale(sc*H.pop(t,30.16,0.3),sc*H.pop(t,30.16,0.3));
      R7.txt(ctx,s,0,0,{font:`170px ${F1}`,sw:20,dd:10,grad:['#ffffff','#9ff0ff'],dropC:'#3a8cff'});
      const wk=H.pop(t,31.55,0.35); if(wk>0){ ctx.scale(wk,wk); R7.txt(ctx,'WORKOUTS',0,130,{font:`90px ${F1}`,sw:14,dd:6,grad:['#fff7b0','#ffc21f']}); }
      ctx.restore(); }
    // graph
    const ga=H.tw(t,32.4,32.7);
    if(ga>0){ const gx0=X0+90,gx1=X0+W-70,gy0=Y0+330,gy1=Y0+HH-90; ctx.save(); ctx.globalAlpha=ga;
      ctx.strokeStyle='rgba(140,230,255,.25)'; ctx.lineWidth=2; for(let i=0;i<=4;i++){ const y=H.lerp(gy0,gy1,i/4); ctx.beginPath(); ctx.moveTo(gx0,y); ctx.lineTo(gx1,y); ctx.stroke(); }
      ctx.strokeStyle='#8af5ff'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(gx0,gy1); ctx.lineTo(gx1,gy1); ctx.stroke();
      R7.txt(ctx,'JAN 1',gx0,gy1+40,{font:`30px ${F2}`,sw:0,drop:false,fill:'#8af5ff'}); R7.txt(ctx,'JAN 31',gx1,gy1+40,{font:`30px ${F2}`,sw:0,drop:false,fill:'#8af5ff'});
      R7.txt(ctx,'ACTIVITY',gx0-10,gy0-30,{font:`28px ${F2}`,align:'left',sw:0,drop:false,fill:'#8af5ff'});
      // progress in days
      const prog=kf(t,[[32.45,1],[34.6,11.2,'inOut'],[34.79,11.2],[34.92,12.6,'out'],[35.8,31,'inOut']]);
      const X=d=>H.lerp(gx0,gx1,(d-1)/30), Y=v=>H.lerp(gy1,gy0,v);
      ctx.beginPath(); ctx.moveTo(X(1),Y(DAYS[0]));
      const last=Math.floor(prog); for(let d=2;d<=last;d++) ctx.lineTo(X(d),Y(DAYS[d-1]));
      if(prog<31&&last>=1){ const f=prog-last; ctx.lineTo(H.lerp(X(last),X(last+1),f),H.lerp(Y(DAYS[last-1]),Y(DAYS[last]),f)); }
      ctx.save(); ctx.lineTo(X(Math.min(prog,31)),gy1); ctx.lineTo(X(1),gy1); ctx.closePath(); const fg=ctx.createLinearGradient(0,gy0,0,gy1); fg.addColorStop(0,'rgba(95,224,255,.35)'); fg.addColorStop(1,'rgba(95,224,255,0)'); ctx.fillStyle=fg; ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(X(1),Y(DAYS[0])); for(let d=2;d<=last;d++) ctx.lineTo(X(d),Y(DAYS[d-1])); if(prog<31&&last>=1){ const f=prog-last; ctx.lineTo(H.lerp(X(last),X(last+1),f),H.lerp(Y(DAYS[last-1]),Y(DAYS[last]),f)); }
      ctx.lineJoin='round'; ctx.lineCap='round'; ctx.strokeStyle=OL; ctx.lineWidth=16; ctx.stroke(); ctx.strokeStyle='#5fe0ff'; ctx.lineWidth=9; ctx.stroke();
      // head dot
      if(prog<31){ const d=Math.max(1,prog); const li=Math.floor(d), f=d-li; const hx=H.lerp(X(li),X(Math.min(31,li+1)),f), hy=H.lerp(Y(DAYS[li-1]),Y(DAYS[Math.min(30,li)]),f); ctx.beginPath(); ctx.arc(hx,hy,12,0,TAU); ctx.fillStyle='#fff'; ctx.fill(); }
      // drop marker
      if(t>=34.85){ const k=H.pop(t,34.85,0.4); const mx=X(12), my=Y(DAYS[11]);
        ctx.save(); ctx.globalAlpha=0.35+0.25*Math.sin(t*10); ctx.fillStyle='#ff3b5c'; ctx.fillRect(mx-24,gy0-10,48,gy1-gy0+10); ctx.restore();
        ctx.save(); ctx.translate(mx,my-10); ctx.scale(k,k); skull(ctx,0,-70,40); ctx.restore();
        ctx.save(); ctx.globalAlpha=k; ctx.beginPath(); ctx.arc(mx,my,18,0,TAU); ctx.fillStyle='#ff3b5c'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.restore(); }
      ctx.restore(); }
    ctx.restore(); }
  // hero
  const idle=P({lean:0.02,aF:[0.2,0.3],aB:[-0.15,0.3],brow:0.2,mouth:'smile',py:-3,px:3,blush:0.4});
  const point=R7.ik(P({lean:0.04,aB:[-0.15,0.3],brow:0.5,mouth:'smile',py:-4,px:4,blush:0.4}),'F',112,-130);
  const wow=R7.ik(P({lean:-0.05,aB:[-0.15,0.3],eye:1.2,brow:-0.3,mouth:'o',py:-5,px:4,blush:0.6}),'F',110,-120);
  const think=R7.ik(P({lean:0.0,aB:[0.4,1.8],brow:0.2,mouth:'flat',py:-2,px:4,blush:0.3}),'F',74,-104);
  const shock=P({lean:-0.32,sq:0.92,lF:[0.4,-0.6],lB:[-0.4,-0.3],aF:[1.9,0.8],aB:[1.6,0.9],eye:1.25,brow:-1,mouth:'yell',sweat:1,px:5});
  let p=kf(t,[[27.94,idle],[29.05,idle],[29.25,point,'back'],[30.9,point],[31.15,wow,'out'],[32.3,wow],[32.6,think],[34.75,think],[34.86,shock,'out'],[35.6,shock],[36.2,think]]);
  p.x=kf(t,[[27.94,330],[34.78,330],[34.9,270,'out'],[36.3,280]]); R7.plant(p,GY);
  if(t>34.78&&t<35.3){ p.flash=1-H.clamp((t-34.79)/0.2); }
  R7.idle(p,t); hero(ctx,p);
  ctx.restore();
}
function skull(ctx,x,y,r){ ctx.save(); ctx.translate(x,y); ctx.beginPath(); ctx.arc(0,0,r,Math.PI*0.85,Math.PI*2.15); ctx.lineTo(r*0.55,r*1.05); ctx.lineTo(-r*0.55,r*1.05); ctx.closePath(); ctx.fillStyle='#fff'; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle=OL; ctx.stroke();
  ctx.fillStyle=OL; ctx.beginPath(); ctx.ellipse(-r*0.38,r*0.05,r*0.24,r*0.28,0,0,TAU); ctx.ellipse(r*0.38,r*0.05,r*0.24,r*0.28,0,0,TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(0,r*0.35); ctx.lineTo(-r*0.1,r*0.55); ctx.lineTo(r*0.1,r*0.55); ctx.closePath(); ctx.fill(); ctx.restore(); }
R7.skull=skull;

// ============ S10: boss intro ============
function hazard(ctx,t,y,h,dir){ ctx.save(); ctx.beginPath(); ctx.rect(0,y,1920,h); ctx.clip(); ctx.fillStyle='#ffd23f'; ctx.fillRect(0,y,1920,h); ctx.fillStyle=OL; const off=(t*300*dir)%120; for(let x=-240;x<2100;x+=120){ ctx.beginPath(); ctx.moveTo(x+off,y); ctx.lineTo(x+off+60,y); ctx.lineTo(x+off+60-h,y+h); ctx.lineTo(x+off-h,y+h); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function bossBar(ctx,t,cx,y,w,fill,name,o={}){
  R7.txt(ctx,name,cx-w/2,y-46,{font:`${o.px||56}px ${F1}`,align:'left',sw:10,dd:5,fill:'#fff'});
  R7.rr(ctx,cx-w/2,y-16,w,32,10); ctx.fillStyle='#1a0610'; ctx.fill();
  ctx.save(); R7.rr(ctx,cx-w/2,y-16,w,32,10); ctx.clip(); const g=ctx.createLinearGradient(0,y-16,0,y+16); g.addColorStop(0,'#ff6b7a'); g.addColorStop(1,'#b0102a'); ctx.fillStyle=g; ctx.fillRect(cx-w/2,y-16,w*fill,32); ctx.fillStyle='rgba(255,255,255,.3)'; ctx.fillRect(cx-w/2,y-12,w*fill,7); ctx.restore();
  R7.rr(ctx,cx-w/2,y-16,w,32,10); ctx.lineWidth=5; ctx.strokeStyle='#e8c070'; ctx.stroke();
  for(const sx of [-1,1]){ ctx.save(); ctx.translate(cx+sx*(w/2+6),y); ctx.rotate(Math.PI/4); ctx.fillStyle='#e8c070'; ctx.fillRect(-12,-12,24,24); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.strokeRect(-12,-12,24,24); ctx.restore(); }
}
R7.bossBar=bossBar;
function S10(ctx,t){
  const rise=H.ease.out(H.seg(t,36.4,37.05));
  const sh=shk(t,[[36.4,0.7,14],[37.14,0.45,30]]);
  ctx.save(); cam(ctx,kf(t,[[36.33,1000],[37.1,1040],[38.39,1060]]),kf(t,[[36.33,560],[38.39,520]]),kf(t,[[36.33,0.98],[37.1,1.0],[37.2,1.07,'out'],[38.39,1.1]]),sh);
  R7.arena(ctx,t);
  R7.boss(ctx,1340,GY-110+(1-rise)*760,1.0,t,{rage:t>37.14?1:0});
  // rubble
  for(let i=0;i<12;i++){ const k=H.seg(t,36.4+i*0.02,37.2); if(k<=0||k>=1) continue; const x=900+H.hash(i)*900; ctx.fillStyle='#4a2050'; ctx.beginPath(); ctx.arc(x+(H.hash(i+2)-0.5)*300*k,GY-Math.sin(k*Math.PI)*(200+H.hash(i+5)*300),10+H.hash(i+3)*14,0,TAU); ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke(); }
  const st=P({s:0.95,lean:0.12,lF:[0.5,-0.8],lB:[-0.4,-0.3],aF:[1.3,1.9],aB:[1.0,2.0],brow:1,mouth:'grit',sweat:1,px:4,py:-4,blush:0});
  st.x=380; R7.plant(st,GY); R7.idle(st,t); st.x+=Math.sin(t*30)*1.5; hero(ctx,st);
  ctx.restore();
  // red flash + vignette
  const fl=Math.max(0,1-(t-36.33)/0.25)*0.6+(t>37.14?Math.max(0,1-(t-37.14)/0.3)*0.7:0);
  if(fl>0){ ctx.fillStyle=`rgba(255,40,80,${fl})`; ctx.fillRect(0,0,1920,1080); }
  // letterbox + warning
  const lb=H.tw(t,36.33,36.6,'out');
  ctx.fillStyle='#000'; ctx.fillRect(0,0,1920,110*lb); ctx.fillRect(0,1080-110*lb,1920,110*lb);
  const wa=H.tw(t,36.35,36.5)*(1-H.tw(t,37.0,37.15));
  if(wa>0){ ctx.save(); ctx.globalAlpha=wa; hazard(ctx,t,20,70,1); hazard(ctx,t,990,70,-1);
    const bl=Math.sin(t*20)>-0.3?1:0.4; ctx.globalAlpha=wa*bl; R7.txt(ctx,'⚠ WARNING ⚠',960,300,{font:`150px ${F1}`,sw:20,dd:10,grad:['#ffe27a','#ff3b5c']}); ctx.restore(); }
  // name card
  if(t>=37.14){ const k=t-37.14; const sc=k<0.12?H.lerp(1.8,1,H.ease.out(k/0.12)):1;
    ctx.save(); ctx.translate(960,770); ctx.scale(sc,sc);
    ctx.fillStyle='rgba(10,2,10,.7)'; ctx.fillRect(-1100,-150,2200,300);
    R7.txt(ctx,'— BOSS —',0,-120,{font:`50px ${F2}`,sw:10,dd:4,fill:'#ff3b5c'});
    R7.txt(ctx,"QUITTER'S DAY",0,0,{font:`200px ${F1}`,sw:26,dd:14,grad:['#ffffff','#ffd0d6','#ff3b5c'],dropC:'#5a0a20'});
    ctx.restore();
    bossBar(ctx,t,960,935,1300,H.ease.out(H.seg(t,37.35,38.1)),'',{});
  }
}
// ============ S11: mid-January, year after year ============
const YEARS=[[2019,1],[2020,2],[2021,4],[2022,5],[2023,6],[2024,0]];
function S11(ctx,t){
  ctx.save(); cam(ctx,kf(t,[[38.39,980],[42.84,1000]]),540,kf(t,[[38.39,1.02],[39.9,1.04],[40.0,1.09,'out'],[42.84,1.07]]),shk(t,[[39.95,0.3,8]]));
  R7.holo(ctx,t,{c0:'#26163f',grid:'rgba(255,120,160,.28)',part:'#ff9fc0'});
  const flips=[41.15,41.47,41.85,42.15,42.45]; let yi=0; for(const f of flips) if(t>=f) yi++;
  const lastF=yi?flips[yi-1]:38.39; const fk=yi?H.seg(t,lastF,lastF+0.14):1;
  const X0=700,Y0=150,W=1120,HH=690;
  ctx.save(); ctx.translate(0,(1-H.ease.out(H.seg(t,38.39,38.7)))*900);
  // stacked pages behind
  for(let i=2;i>=1;i--){ R7.box(ctx,X0+i*14,Y0+i*14,W,HH,26,i===1?'#e6e0f8':'#cfc8ea',6,OL); }
  // flipping page off
  if(yi&&fk<1){ ctx.save(); ctx.translate(X0+W/2,Y0); ctx.rotate(-fk*0.5); ctx.translate(-W/2+fk*-200,-fk*500); ctx.globalAlpha=1-fk; drawCal(ctx,0,0,W,HH,YEARS[yi-1],t,1,1); ctx.restore(); }
  ctx.save(); ctx.translate(X0,Y0);
  const circ=yi===0?H.seg(t,39.93,40.4):H.seg(t,lastF+0.05,lastF+0.22);
  drawCal(ctx,0,0,W,HH,YEARS[yi],t,circ,yi===0?H.pop(t,40.4,0.35):H.pop(t,lastF+0.2,0.25));
  ctx.restore();
  ctx.restore();
  // hero
  const look=P({lean:0.02,aF:[0.2,0.3],aB:[-0.15,0.3],brow:-0.2,mouth:'flat',py:-3,px:4,blush:0.2});
  const lean=R7.ik(P({lean:0.08,aB:[-0.15,0.3],brow:0.3,mouth:'o',py:-4,px:5,eye:1.1}),'F',110,-128);
  const palm=P({lean:0.18,head:0.18,aB:[-0.1,0.3],eye:0,brow:-0.8,mouth:'frown',blush:0});
  const ml=R7.mouthLocal(palm); R7.ik(palm,'F',ml[0]+18,ml[1]-46);
  let p=kf(t,[[38.39,look],[39.85,look],[40.0,lean,'back'],[41.05,lean],[41.35,palm,'out']]);
  p.x=330; R7.plant(p,GY); R7.idle(p,t); if(t>41.35) { p.eye=0; p.head+=Math.sin(t*9)*0.05; }
  hero(ctx,p);
  ctx.restore();
  R7.cap(ctx,t,'MID-JANUARY',39.95,42.8,{size:118});
}
function drawCal(ctx,x,y,W,HH,yr,t,circ,sk){
  R7.box(ctx,x,y,W,HH,26,'#fffaf2',7,OL);
  ctx.save(); R7.rr(ctx,x,y,W,HH,26); ctx.clip(); ctx.fillStyle='#ff3b5c'; ctx.fillRect(x,y,W,120); ctx.restore();
  R7.txt(ctx,'JANUARY',x+40,y+62,{font:`72px ${F1}`,align:'left',sw:0,drop:false,fill:'#fff'});
  R7.txt(ctx,String(yr[0]),x+W-40,y+62,{font:`72px ${F1}`,align:'right',sw:0,drop:false,fill:'#ffe27a'});
  const cw=W/7, top=y+150, rh=(HH-170)/6;
  ['M','T','W','T','F','S','S'].forEach((d,i)=>R7.txt(ctx,d,x+cw*(i+0.5),top+10,{font:`30px ${F2}`,sw:0,drop:false,fill:'#a89cc8'}));
  for(let d=1;d<=31;d++){ const idx=d-1+yr[1]; const c=idx%7, r=Math.floor(idx/7); R7.txt(ctx,String(d),x+cw*(c+0.5),top+rh*(r+1)+6,{font:`44px ${F1}`,sw:0,drop:false,fill:'#3a2f6a'}); }
  // circle the middle (days 14–17)
  const pos=d=>{ const idx=d-1+yr[1]; return [x+cw*((idx%7)+0.5), top+rh*(Math.floor(idx/7)+1)+6]; };
  const a=pos(15); const cx=a[0], cy=a[1];
  if(circ>0){ ctx.save(); ctx.strokeStyle='#ff1f4a'; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath();
    const N=40, end=circ*1.12; for(let i=0;i<=N*end;i++){ const an=-2.2+i/N*TAU*1.05; const rx=110+Math.sin(an*3)*4, ry=62; const px=cx+Math.cos(an)*rx, py=cy+Math.sin(an)*ry; i?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke(); ctx.restore(); }
  if(sk>0){ ctx.save(); ctx.translate(cx+110,cy-70); ctx.scale(sk,sk); ctx.rotate(0.15); R7.skull(ctx,0,0,30); ctx.restore(); }
}
// ============ S12: why? ============
function S12(ctx,t){
  ctx.save(); cam(ctx,kf(t,[[42.84,920],[44.91,900]]),kf(t,[[42.84,520],[44.91,500]]),kf(t,[[42.84,1.12],[44.91,1.2]]));
  R7.living(ctx,t,{sad:0,tvOn:false});
  const th=P({s:1.15,lean:0.0,head:-0.1,aB:[-0.2,0.4],brow:-0.5,mouth:'cat',px:-2,py:-6,blush:0.3});
  const ml=R7.mouthLocal(th); R7.ik(th,'F',ml[0]+26,ml[1]+30);
  const th2=Object.assign({},th,{head:0.14,px:6,py:-5,mouth:'flat',brow:-0.8}); R7.ik(th2,'F',ml[0]+26,ml[1]+30);
  let p=kf(t,[[42.84,th],[43.5,th],[43.75,th2,'back'],[44.4,th2],[44.7,th]]);
  p.x=880; R7.plant(p,GY); R7.idle(p,t); hero(ctx,p);
  // quest marker ?
  const hl=R7.headLocal(p); const hw=R7.toW(p,hl[0],hl[1]-170);
  const k=H.pop(t,42.99,0.45);
  if(k>0){ ctx.save(); ctx.translate(hw[0],hw[1]+Math.sin(t*5)*12); ctx.scale(k*Math.cos(t*3)*0.25+k*0.85,k);
    R7.txt(ctx,'?',0,0,{font:`220px ${F1}`,sw:24,dd:12,grad:['#fff7b0','#ffc21f'],dropC:'#c47a00'}); ctx.restore(); }
  [[43.42,-170,40,0.5],[43.67,190,10,0.45]].forEach(([t0,dx,dy,s])=>{ const kk=H.pop(t,t0,0.35); if(kk>0){ ctx.save(); ctx.translate(hw[0]+dx,hw[1]+dy+Math.sin(t*6+dx)*8); ctx.rotate(dx>0?0.25:-0.25); ctx.scale(kk*s,kk*s); R7.txt(ctx,'?',0,0,{font:`220px ${F1}`,sw:24,dd:12,grad:['#fff','#c9b8ff'],dropC:'#5a3fa0'}); ctx.restore(); }});
  ctx.restore();
  R7.cap(ctx,t,'WHY?',42.99,44.85,{size:130});
}
// ============ S13: start strong, quit on schedule ============
const PIT=[2440,2820];
function hxAt(t){ if(t<45.49) return 300; if(t<46.99) return 300+2100*H.ease.inOut(H.seg(t,45.49,46.99))*0.15+2100*0.85*H.seg(t,45.49,46.99); return 2400+H.ease.out(H.seg(t,46.99,47.18))*170; }
function S13(ctx,t){
  const respawn=t>=47.86;
  const hx=respawn?300:hxAt(t);
  const scroll=respawn?0:H.clamp(hx-800,0,1640);
  ctx.save(); cam(ctx,960,540,1,shk(t,[[47.7,0.3,10]]));
  R7.outdoor(ctx,t,{scroll,pit:PIT});
  // START flag
  const fx=300-scroll-120; ctx.fillStyle='#e8e4ff'; ctx.fillRect(fx-6,GY-330,12,330); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.strokeRect(fx-6,GY-330,12,330);
  ctx.save(); ctx.translate(fx+6,GY-320); ctx.beginPath(); ctx.moveTo(0,0); for(let i=0;i<=10;i++) ctx.lineTo(i*22,Math.sin(t*8+i*0.8)*8); ctx.lineTo(220,110); for(let i=10;i>=0;i--) ctx.lineTo(i*22,110+Math.sin(t*8+i*0.8)*8); ctx.closePath(); ctx.fillStyle='#3fe06f'; ctx.fill(); ctx.stroke(); R7.txt(ctx,'START',110,58,{font:`52px ${F1}`,sw:8,dd:3}); ctx.restore();
  // QUIT sign
  const qx=PIT[0]-scroll-70; ctx.fillStyle='#8a5a3a'; ctx.fillRect(qx-8,GY-240,16,240); ctx.strokeStyle=OL; ctx.lineWidth=5; ctx.strokeRect(qx-8,GY-240,16,240);
  ctx.save(); ctx.translate(qx,GY-250); ctx.rotate(0.06); R7.box(ctx,-110,-60,220,110,16,'#ff3b5c',7,OL); R7.txt(ctx,'QUIT',0,-4,{font:`64px ${F1}`,sw:8,dd:3}); ctx.restore();
  // hero
  let p;
  if(respawn){ p=P({brow:-0.4,mouth:'flat',eye:0.8,blush:0}); p.x=300; R7.plant(p,GY); R7.idle(p,t); if(t<48.9&&Math.floor(t*14)%2===0) p=null; }
  else if(t<45.49){ p=P({lean:0.25,sq:0.92,lF:[0.6,-1.2],lB:[-0.35,-0.6],aF:[-0.7,1.4],aB:[0.6,1.4],brow:1,mouth:'grit',blush:0.6}); p.x=300; R7.plant(p,GY); R7.idle(p,t); }
  else if(t<46.99){ p=P({brow:0.9,mouth:'grin',blush:0.8,tail:1,tailW:1}); R7.run(p,(t-45.49)*19,1.1); p.x=hx-scroll; R7.plant(p,GY); p.y-=Math.abs(Math.cos((t-45.49)*19))*14;
    const jf=H.seg(t,46.0,46.5); if(jf>0&&jf<1){ p.y-=240*4*jf*(1-jf); p.lF=[0.9,-1.5]; p.lB=[-0.3,-1.2]; p.aF=[2.1,0.4]; p.aB=[2.2,0.3]; p.mouth='yell'; p.sq=1+0.12*Math.cos(jf*Math.PI); } R7.idle(p,t); }
  else { p=P({lean:-0.05,lF:[0.5,-0.8],lB:[-0.3,-0.5],aF:[2.7,0.2],aB:[2.4,0.4],eye:1.25,mouth:'o',brow:-1,sweat:1,px:-4,blush:0}); p.x=hx-scroll; R7.plant(p,GY);
    const fall=H.ease.in(H.seg(t,47.42,47.78)); p.y+=fall*900; p.aF=[2.7+Math.sin(t*40)*0.3,0.2]; p.aB=[2.4-Math.sin(t*40)*0.3,0.4]; R7.idle(p,t); p.eye=1.25; }
  if(p) hero(ctx,p);
  if(!respawn&&t>46.99&&t<47.45){ const k=H.pop(t,47.05,0.3); ctx.save(); ctx.translate(p.x+120,p.y-330); ctx.scale(k,k); R7.txt(ctx,'!',0,0,{font:`150px ${F1}`,sw:18,dd:8,grad:['#fff','#ffd23f']}); ctx.restore(); }
  if(respawn&&t<49.2){ R7.popup(ctx,t,48.0,300,520,'RESPAWN',{px:46,d:1.1,fill:'#8af5ff',rise:40}); }
  ctx.restore();
  if(!respawn) R7.fx.speedLines(ctx,t,H.tw(t,45.49,45.7)*(1-H.tw(t,46.9,47.0))*0.8);
  R7.cap(ctx,t,'START STRONG',45.5,46.95,{hi:[1]});
  // departure board
  if(t>=47.8){ const k=H.ease.bounce(H.seg(t,47.86,48.35)); ctx.save(); ctx.translate(1140,H.lerp(-400,430,k)); ctx.rotate(Math.sin(H.seg(t,47.86,48.8)*TAU*2)*0.02*(1-H.seg(t,47.86,49)));
    ctx.strokeStyle=OL; ctx.lineWidth=8; ctx.beginPath(); ctx.moveTo(-400,-260); ctx.lineTo(-400,-700); ctx.moveTo(400,-260); ctx.lineTo(400,-700); ctx.stroke();
    R7.box(ctx,-640,-260,1280,520,28,'#14102a',10,OL); R7.box(ctx,-640,-260,1280,110,28,'#ffd23f',10,OL);
    R7.txt(ctx,'SCHEDULE',0,-204,{font:`72px ${F1}`,sw:0,drop:false,fill:OL});
    const rows=[['START','JAN 1','#3fe06f',48.0],['QUIT','MID-JAN','#ff3b5c',48.45]];
    rows.forEach(([a,b,c,t0],i)=>{ const y=-50+i*170; const fl=H.seg(t,t0,t0+0.5);
      const scr=s=>fl>=1?s:s.split('').map((ch,j)=>ch===' '?' ':(H.hash(j*7+Math.floor(t*30))*36|0).toString(36).toUpperCase()).join('').slice(0,s.length);
      ctx.fillStyle='rgba(255,255,255,.05)'; R7.rr(ctx,-600,y-60,1200,130,16); ctx.fill();
      R7.txt(ctx,fl>0?scr(a):'',-560,y+4,{font:`96px ${F1}`,align:'left',sw:0,drop:false,fill:c});
      R7.txt(ctx,fl>0?scr(b):'',40,y+4,{font:`80px ${F2}`,align:'left',sw:0,drop:false,fill:'#ffe9a8'});
      const ok=H.pop(t,t0+0.6,0.35); if(ok>0){ ctx.save(); ctx.translate(470,y+4); ctx.scale(ok,ok); ctx.rotate(-0.12); R7.rr(ctx,-120,-36,240,72,14); ctx.lineWidth=7; ctx.strokeStyle='#3fe06f'; ctx.stroke(); R7.txt(ctx,'ON TIME',0,2,{font:`44px ${F2}`,sw:0,drop:false,fill:'#3fe06f'}); ctx.restore(); }
    });
    ctx.restore(); }
}
// ============ S14: not lazy ============
function S14(ctx,t){
  ctx.save(); cam(ctx,960,540,kf(t,[[49.73,1.05],[50.85,1.12],[50.95,1.06,'out'],[51.53,1.08]]),shk(t,[[50.89,0.4,24]]));
  R7.holo(ctx,t,{c0:'#1d1a4a'});
  const ready=P({s:1.3,lean:0.05,lF:[0.3,-0.3],lB:[-0.3,-0.2],aF:[0.3,0.5],aB:[-0.2,0.4],brow:0.6,mouth:'flat',px:4,blush:0.3});
  const block=P({s:1.3,lean:-0.06,lF:[0.45,-0.6],lB:[-0.35,-0.3],aF:[1.3,1.7],aB:[0.8,1.6],brow:1,mouth:'grit',px:5,blush:0.3});
  const smug=P({s:1.3,lean:-0.04,lF:[0.25,-0.1],lB:[-0.25,-0.1],aF:[2.0,0.5],aB:[-0.3,0.6],brow:0.7,mouth:'grin',happy:1,blush:0.7});
  let p=kf(t,[[49.73,ready],[50.6,ready],[50.82,block,'out'],[51.15,block],[51.35,smug,'back']]);
  p.x=700; R7.plant(p,GY); R7.idle(p,t); hero(ctx,p);
  // shield
  const sk=H.pop(t,50.78,0.25)*(1-H.tw(t,51.2,51.45));
  if(sk>0){ ctx.save(); ctx.translate(790,560); ctx.scale(sk,sk); ctx.globalAlpha=0.85; ctx.lineWidth=10; ctx.strokeStyle='#8af5ff'; ctx.fillStyle='rgba(95,224,255,.14)';
    ctx.beginPath(); for(let i=0;i<6;i++){ const a=i/6*TAU+Math.PI/6; ctx.lineTo(Math.cos(a)*300,Math.sin(a)*330); } ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth=3; for(let i=0;i<6;i++){ const a=i/6*TAU+Math.PI/6; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(Math.cos(a)*300,Math.sin(a)*330); ctx.stroke(); } ctx.restore(); }
  // LAZY tag
  const tx=H.lerp(2200,1300,H.ease.out(H.seg(t,49.75,50.85))), ty=470+Math.sin(t*4)*20;
  if(t<51.2){ ctx.save(); ctx.translate(tx,ty); ctx.rotate(Math.sin(t*3)*0.06); const wob=t>50.89?(1+0.1*Math.sin((t-50.89)*60)*(1-H.seg(t,50.89,51.1))):1; ctx.scale(wob,wob);
    glowAt(ctx,0,0,320,'rgba(155,92,255,A)',0.6);
    R7.box(ctx,-260,-100,520,200,40,'#3a1a6a',10,OL); R7.box(ctx,-240,-80,140,160,28,'#9b5cff',6,OL); R7.skull(ctx,-170,-10,40);
    R7.txt(ctx,'LAZY',70,8,{font:`140px ${F1}`,sw:16,dd:8,grad:['#ffffff','#e0c8ff'],dropC:'#5a3fa0'});
    // red X
    const xk=H.seg(t,50.92,51.08); if(xk>0){ ctx.strokeStyle='#ff1f4a'; ctx.lineCap='round'; ctx.lineWidth=36; ctx.beginPath(); ctx.moveTo(-280,-120); ctx.lineTo(H.lerp(-280,280,Math.min(1,xk*2)),H.lerp(-120,120,Math.min(1,xk*2))); if(xk>0.5){ ctx.moveTo(280,-120); ctx.lineTo(H.lerp(280,-280,(xk-0.5)*2),H.lerp(-120,120,(xk-0.5)*2)); } ctx.stroke(); }
    ctx.restore(); }
  else { // shards
    const k=H.seg(t,51.2,51.53); for(let i=0;i<14;i++){ const a=H.hash(i)*TAU; const v=400+H.hash(i+1)*700; ctx.save(); ctx.translate(1300+Math.cos(a)*v*k,470+Math.sin(a)*v*k+500*k*k); ctx.rotate(k*8*H.hash(i+2)); ctx.globalAlpha=1-k; ctx.fillStyle=i%2?'#9b5cff':'#3a1a6a'; ctx.beginPath(); ctx.moveTo(-30,-20); ctx.lineTo(34,-10); ctx.lineTo(0,30); ctx.closePath(); ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke(); ctx.restore(); } }
  R7.fx.impact(ctx,t,50.89,1050,480,1.4,'#8af5ff');
  ctx.restore();
  R7.popup(ctx,t,51.05,700,240,'IMMUNE',{px:90,d:0.5,fill:'#8af5ff',rise:40});
  R7.cap(ctx,t,'NOT LAZY',50.0,50.85,{size:96});
}
// ============ S15–17: two forces, control, start ============
function brain(ctx,x,y,s,t,a){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.globalAlpha=a;
  glowAt(ctx,0,0,300,'rgba(255,120,200,A)',0.5);
  ctx.lineWidth=10; ctx.strokeStyle=OL; ctx.lineJoin='round';
  const lobe=(sx)=>{ ctx.beginPath(); ctx.moveTo(0,-110); ctx.bezierCurveTo(sx*60,-150,sx*150,-120,sx*160,-60); ctx.bezierCurveTo(sx*210,-20,sx*190,70,sx*140,90); ctx.bezierCurveTo(sx*110,130,sx*40,120,0,100); ctx.closePath(); };
  lobe(-1); ctx.fillStyle='#b58cff'; ctx.fill(); ctx.stroke(); lobe(1); ctx.fillStyle='#ffc94a'; ctx.fill(); ctx.stroke();
  ctx.lineWidth=6; ctx.strokeStyle='rgba(27,20,49,.5)'; ctx.lineCap='round';
  for(const sx of [-1,1]){ ctx.beginPath(); ctx.moveTo(sx*30,-80); ctx.quadraticCurveTo(sx*90,-60,sx*60,-20); ctx.moveTo(sx*120,-40); ctx.quadraticCurveTo(sx*90,10,sx*140,40); ctx.moveTo(sx*40,20); ctx.quadraticCurveTo(sx*80,60,sx*40,90); ctx.stroke(); }
  // circuit ring
  ctx.strokeStyle='rgba(140,240,255,.7)'; ctx.lineWidth=4; ctx.setLineDash([18,12]); ctx.lineDashOffset=-t*60; ctx.beginPath(); ctx.arc(0,-5,250,0,TAU); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
function rope(ctx,a,b,t,sag,col){ ctx.save(); ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,b[0],b[1]); ctx.strokeStyle=OL; ctx.lineWidth=18; ctx.stroke(); ctx.strokeStyle=col; ctx.lineWidth=9; ctx.stroke(); ctx.setLineDash([10,14]); ctx.lineDashOffset=-t*40; ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=3; ctx.stroke(); ctx.restore(); }
function plate(ctx,x,y,txt,c,k){ if(k<=0) return; ctx.save(); ctx.translate(x,y); ctx.scale(k,k); ctx.font=`86px ${F1}`; const w=ctx.measureText(txt).width+80; R7.rr(ctx,-w/2,-56,w,112,30); ctx.fillStyle='rgba(16,12,40,.92)'; ctx.fill(); ctx.lineWidth=7; ctx.strokeStyle=c; ctx.stroke(); R7.txt(ctx,txt,0,4,{font:`86px ${F1}`,sw:12,dd:5,fill:c}); ctx.restore(); }
function S15(ctx,t){
  // camera
  const z=kf(t,[[51.53,1.0],[53.45,1.55,'inOut'],[53.62,1.6],[54.3,0.95,'out'],[57.84,0.98],[60.2,1.0],[62.35,1.0],[64.4,1.42,'inOut'],[65.4,1.46]]);
  const cx=kf(t,[[51.53,960],[53.45,990],[54.3,960,'out'],[62.35,960],[64.4,1300,'inOut'],[65.4,1310]]);
  const cy=kf(t,[[51.53,540],[53.45,420],[54.3,520,'out'],[62.35,520],[64.4,470,'inOut']]);
  const sh=shk(t,[[53.62,0.35,14],[55.2,0.3,10],[57.0,0.35,16],[58.56,0.3,10]]);
  ctx.save(); cam(ctx,cx,cy,z,sh);
  R7.holo(ctx,t,{c0:'#2c1860',c1:'#0e0826',grid:'rgba(200,150,255,.3)',part:'#ffd9a0'});
  // NPC positions
  const sOut=H.ease.out(H.seg(t,54.04,54.6)), qOut=H.ease.out(H.seg(t,55.83,56.4));
  const party=H.ease.inOut(H.seg(t,60.0,60.7));
  const finale=H.ease.inOut(H.seg(t,62.35,63.6));
  const headW=[1010,330];
  let sx=H.lerp(H.lerp(1000,1520,sOut),1320,party), sy=H.lerp(H.lerp(250,560,sOut),380,party), ss=H.lerp(0.25,1.1,sOut)*H.lerp(1,0.85,party);
  sx=H.lerp(sx,1470,finale); sy=H.lerp(sy,470,finale); ss=H.lerp(ss,1.35,finale);
  let qx=H.lerp(H.lerp(920,380,qOut),620,party), qy=H.lerp(H.lerp(250,600,qOut),400,party), qs=H.lerp(0.25,1.0,qOut)*H.lerp(1,0.8,party);
  qx=H.lerp(qx,300,finale); qy=H.lerp(qy,420,finale);
  const tugS=t>=55.2&&t<57.0?Math.sin(H.seg(t,55.2,57.0)*Math.PI):0, tugQ=t>=57.0&&t<57.84?Math.sin(H.seg(t,57.0,57.84)*Math.PI):0;
  sx+=tugS*30; qx-=tugQ*40;
  // hero pose
  const base=P({s:1.22,lean:0.02,aF:[0.2,0.3],aB:[-0.15,0.3],brow:0.2,mouth:'smile',py:-4,blush:0.4});
  const wonder=P({s:1.22,lean:-0.06,aF:[0.4,0.6],aB:[0.2,0.6],brow:-0.2,mouth:'o',py:-7,eye:1.15,blush:0.4});
  const pulledS=P({s:1.22,lean:0.35,lF:[0.7,-0.5],lB:[-0.5,-0.2],aB:[-0.6,0.3],brow:-0.6,mouth:'yell',sweat:1,eye:1.1,tail:0.2});
  const pulledQ=P({s:1.22,lean:-0.4,lF:[0.6,-0.2],lB:[-0.2,-0.6],aB:[-1.4,0.1],brow:-1,mouth:'yell',sweat:1,eye:1.2,tail:1,tailW:1});
  const hold=P({s:1.22,lean:0.04,lF:[0.25,-0.1],lB:[-0.25,-0.1],brow:0.6,mouth:'grin',blush:0.7});
  const cheer=P({s:1.22,lean:-0.06,lF:[0.3,-0.2],lB:[-0.3,-0.2],brow:0.6,mouth:'yell',happy:1,blush:1});
  const point=P({s:1.22,lean:0.06,lF:[0.25,-0.1],lB:[-0.25,-0.1],aB:[-0.3,0.6],brow:0.8,mouth:'grin',blush:0.8,px:4,py:-3});
  let p=kf(t,[[51.53,base],[52.4,base],[52.7,wonder,'out'],[55.1,wonder],[55.3,pulledS,'out'],[56.9,pulledS],[57.05,pulledQ,'out'],[57.75,pulledQ],[58.4,hold,'back'],[60.7,hold],[60.9,cheer,'out'],[61.6,hold],[62.5,point,'inOut']]);
  p.x=960+tugS*60-tugQ*80; R7.plant(p,GY);
  const jf=H.seg(t,60.85,61.3); if(jf>0&&jf<1) p.y-=110*4*jf*(1-jf);
  R7.idle(p,t);
  // arms by phase
  const ctrlDrop=H.seg(t,58.06,58.56);
  if(t>=55.25&&t<57.84){ R7.ikW(p,'F',sx-60,sy+40); }
  if(t>=57.0&&t<57.84){ R7.ikW(p,'B',qx+80,qy+50,1); }
  if(t>=58.5&&t<62.4){ R7.ik(p,'F',82,-58); R7.ik(p,'B',62,-62); p.holdF={k:'controller',r:Math.sin(t*12)*0.04}; }
  if(t>=62.4){ R7.ikW(p,'F',sx-120,sy-20); }
  // ropes behind hero
  const rS=H.tw(t,55.15,55.3)*(1-H.tw(t,57.84,58.0)), rQ=H.tw(t,56.95,57.05)*(1-H.tw(t,57.84,58.0));
  // brain + orbs
  const bA=H.pop(t,53.62,0.4)*(1-H.tw(t,55.6,56.3));
  const hl=R7.headLocal(p); const hwp=R7.toW(p,hl[0],hl[1]);
  if(bA>0) brain(ctx,hwp[0],hwp[1]-300,0.9,t,Math.min(1,bA));
  // orbs (before they become NPCs)
  if(t>=52.49&&t<54.1){ const k=H.pop(t,52.49,0.3)*(1+0.4*H.pop(t,52.73,0.3)-0.4*(t>52.73?1:0)); const r=170; for(const [i,c] of [[0,'rgba(255,200,60,A)'],[1,'rgba(160,90,255,A)']]){ const a=t*3+i*Math.PI; let ox=hwp[0]+Math.cos(a)*r, oy=hwp[1]+Math.sin(a)*r*0.4; if(t>53.62){ const m=H.ease.out(H.seg(t,53.62,53.9)); ox=H.lerp(ox,hwp[0]+(i?-80:80),m); oy=H.lerp(oy,hwp[1]-300,m); } glowAt(ctx,ox,oy,90*k,c,0.9); ctx.beginPath(); ctx.arc(ox,oy,26*k,0,TAU); ctx.fillStyle=i?'#d9c0ff':'#fff2a0'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke(); } }
  // NPCs
  if(t>=55.83){ R7.quitNPC(ctx,qx,qy,qs,t,{arm:tugQ}); }
  if(t>=54.04){ R7.startNPC(ctx,sx,sy,ss*(1+0.08*Math.sin(Math.max(0,t-62.35)*8)*finale),t,{arm:tugS+party*0.5}); }
  if(rS>0){ const hp=R7.handPos(p,'F'); ctx.globalAlpha=rS; rope(ctx,[sx-100*ss,sy+20*ss],hp,t,tugS?10:60,'#ffc01f'); ctx.globalAlpha=1; }
  if(rQ>0){ const hp=R7.handPos(p,'B'); ctx.globalAlpha=rQ; rope(ctx,[qx+120*qs,qy+50*qs],hp,t,tugQ?10:60,'#9b5cff'); ctx.globalAlpha=1; }
  // controller beams
  if(t>=58.56&&t<62.6){ const hp=R7.handPos(p,'F'); const bk=H.tw(t,58.56,58.8)*(1-H.tw(t,62.35,62.6)); ctx.save(); ctx.globalAlpha=bk; ctx.globalCompositeOperation='lighter'; ctx.lineCap='round';
    for(const [x,y,c] of [[sx,sy,'#ffd23f'],[qx,qy,'#b58cff']]){ ctx.strokeStyle=c; ctx.lineWidth=10+Math.sin(t*20)*3; ctx.beginPath(); ctx.moveTo(hp[0],hp[1]); ctx.quadraticCurveTo((hp[0]+x)/2,Math.min(hp[1],y)-120,x,y); ctx.stroke(); } ctx.restore(); }
  // falling controller
  if(t>=58.06&&t<58.5){ const y=H.lerp(-200,R7.handPos(p,'F')[1],H.ease.in(ctrlDrop)); R7.item(ctx,{k:'controller',r:(1-ctrlDrop)*3},[1050,y],0,R7.PAL); glowAt(ctx,1050,y,160,'rgba(255,220,90,A)',0.6); }
  hero(ctx,p);
  if(t>=58.56&&t<59.2) R7.fx.impact(ctx,t,58.56,R7.handPos(p,'F')[0],R7.handPos(p,'F')[1],0.8);
  if(t>60.85&&t<62.3) R7.fx.sparkles(ctx,t,960,560,14,300,21);
  // nameplates
  plate(ctx,sx,sy-ss*230,'START','#ffd23f',H.pop(t,55.18,0.35)*(1-H.tw(t,59.8,60.1))*(1-finale));
  plate(ctx,qx,qy-qs*210,'QUIT','#c9a8ff',H.pop(t,56.97,0.35)*(1-H.tw(t,59.8,60.1)));
  ctx.restore();
  // tug meter
  const tm=H.tw(t,55.0,55.3)*(1-H.tw(t,57.84,58.2));
  if(tm>0){ ctx.save(); ctx.globalAlpha=tm; const bal=kf(t,[[55.0,0],[55.3,0],[56.5,0.65,'out'],[57.0,0.6],[57.3,-0.7,'out'],[57.84,-0.6]]); const x0=900,x1=1560,y=90;
    R7.rr(ctx,x0,y-22,x1-x0,44,22); ctx.fillStyle='#0d0a1f'; ctx.fill(); ctx.save(); R7.rr(ctx,x0,y-22,x1-x0,44,22); ctx.clip(); const md=(x0+x1)/2+bal*(x1-x0)/2; ctx.fillStyle='#9b5cff'; ctx.fillRect(x0,y-22,md-x0,44); ctx.fillStyle="#ffc01f"; ctx.fillRect(md,y-22,x1-md,44); ctx.restore(); R7.rr(ctx,x0,y-22,x1-x0,44,22); ctx.lineWidth=6; ctx.strokeStyle=OL; ctx.stroke();
    const mid=(x0+x1)/2+bal*(x1-x0)/2; ctx.beginPath(); ctx.arc(mid,y,30,0,TAU); ctx.fillStyle='#fff'; ctx.fill(); ctx.lineWidth=6; ctx.stroke();
    R7.txt(ctx,'QUIT',x0-20,y,{font:`40px ${F2}`,align:'right',sw:8,dd:3,fill:'#c9a8ff'}); R7.txt(ctx,'START',x1+20,y,{font:`40px ${F2}`,align:'left',sw:8,dd:3,fill:'#ffd23f'}); ctx.restore(); }
  R7.cap(ctx,t,'TWO FORCES',52.73,54.0,{hi:[0]});
  R7.cap(ctx,t,'USE BOTH',59.16,61.0,{hi:[1],size:120});
  R7.toast(ctx,t,60.85,62.2,'ABILITY UNLOCKED','Use Both Forces',{c:'#8af5ff',y:150});
  // final card
  if(t>=63.3){ const k=H.pop(t,63.3,0.45); ctx.save(); ctx.translate(1260,880); ctx.scale(k,k); ctx.rotate(-0.04);
    R7.txt(ctx,'NEXT LEVEL',0,-130,{font:`58px ${F2}`,sw:10,dd:5,fill:'#fff'});
    R7.txt(ctx,'START',0,10,{font:`230px ${F1}`,sw:28,dd:14,grad:['#fffbe0','#ffd23f','#ff7a1a'],dropC:'#b0300a'}); ctx.restore();
    if(t>64.5&&Math.floor(t*3)%2===0){ R7.txt(ctx,'▶ PRESS START',1250,110,{font:`48px ${F2}`,sw:10,dd:4,fill:'#fff'}); } }
}
Object.assign(R7.S,{S8,S9,S10,S11,S12,S13,S14,S15});
})();
