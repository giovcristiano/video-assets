// LIFE IS AN RPG — shots
(function(){
const R7=window.R7, OL=R7.OL, TAU=Math.PI*2, kf=R7.kf, GY=R7.GY, pose=R7.pose;
const F1=R7.F1, F2=R7.F2;
const cam=(ctx,cx,cy,z,sh=[0,0])=>{ctx.translate(960+sh[0],540+sh[1]);ctx.scale(z,z);ctx.translate(-cx,-cy);};
const shk=(t,list)=>{let x=0,y=0;for(const [t0,d,a] of list){const s=H.shake(t,t0,d,a);x+=s[0];y+=s[1];}return [x,y];};
const P=(o)=>pose(o);
const hero=(ctx,p)=>R7.heroAt(ctx,p);
function glowAt(ctx,x,y,r,c,a){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c.replace('A',a));g.addColorStop(1,c.replace('A',0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
R7.glowAt=glowAt;
function sparkles(ctx,t,x,y,n,r,seed,c='#fff6a0'){ for(let i=0;i<n;i++){ const ph=(t*0.9+H.hash(i+seed))%1; const a=H.hash(i*3+seed)*TAU; const rr=r*(0.3+0.7*H.hash(i*5+seed)); const px=x+Math.cos(a)*rr, py=y+Math.sin(a)*rr*0.6-ph*120; ctx.globalAlpha=Math.sin(ph*Math.PI); const sz=10+8*H.hash(i+seed*2); ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(px,py-sz*1.6); ctx.quadraticCurveTo(px,py,px+sz,py); ctx.quadraticCurveTo(px,py,px,py+sz*1.6); ctx.quadraticCurveTo(px,py,px-sz,py); ctx.quadraticCurveTo(px,py,px,py-sz*1.6); ctx.fill(); } ctx.globalAlpha=1; }
function speedLines(ctx,t,k,dir=1){ if(k<=0)return; ctx.save(); ctx.globalAlpha=0.5*k; ctx.strokeStyle='#fff'; ctx.lineCap='round'; for(let i=0;i<26;i++){ const y=H.hash(i)*1080; const L=200+H.hash(i+4)*400; const x=((H.hash(i+8)*2400 - t*3200*dir)%2400+2400)%2400-200; ctx.lineWidth=3+H.hash(i+2)*6; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+L,y); ctx.stroke(); } ctx.restore(); }
function dust(ctx,t,t0,x,y,s=1){ const k=(t-t0)/0.5; if(k<0||k>1) return; for(let i=0;i<8;i++){ const a=Math.PI+(i/7)*Math.PI; const r=30+k*120*s; ctx.globalAlpha=(1-k)*0.8; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*0.35-k*20,(18+H.hash(i)*14)*(1-k*0.5)*s,0,TAU); ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='rgba(27,20,49,.4)'; ctx.stroke(); } ctx.globalAlpha=1; }
function impact(ctx,t,t0,x,y,s=1,c='#ffd23f'){ const k=(t-t0)/0.28; if(k<0||k>1) return; ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.globalAlpha=1-k; ctx.fillStyle='#fff'; ctx.beginPath(); for(let i=0;i<16;i++){ const a=i/16*TAU, r=i%2?40+k*60:90+k*140; ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);} ctx.closePath(); ctx.fill(); ctx.lineWidth=8; ctx.strokeStyle=c; ctx.stroke();
  ctx.strokeStyle='#fff'; ctx.lineWidth=10*(1-k); ctx.beginPath(); ctx.arc(0,0,60+k*200,0,TAU); ctx.stroke(); ctx.restore(); }
R7.fx={sparkles,speedLines,dust,impact};
function confetti(ctx,t,t0,x,y){ const k=t-t0; if(k<0||k>1.6) return; for(let i=0;i<60;i++){ const a=-Math.PI/2+(H.hash(i)-0.5)*2.6; const v=700+H.hash(i+1)*900; const px=x+Math.cos(a)*v*k, py=y+Math.sin(a)*v*k+900*k*k; ctx.save(); ctx.translate(px,py); ctx.rotate(k*10*H.hash(i+3)+i); ctx.globalAlpha=H.clamp(1.6-k); ctx.fillStyle=['#ff3b5c','#ffd23f','#22c6b6','#7a5cff','#fff'][i%5]; ctx.fillRect(-9,-5,18,10); ctx.restore(); } ctx.globalAlpha=1; }
function darken(ctx,a,c='10,8,40'){ ctx.fillStyle=`rgba(${c},${a})`; ctx.fillRect(-400,-300,2720,1700); }

// ============ S0+S1: oath + new year jump (bedroom, midnight) ============
const oath=R7.ik(P({lean:-0.22,aB:[-0.15,0.35],lF:[0.12,-0.05],lB:[-0.1,-0.03],brow:0.6,mouth:'smile',py:-4,px:2,blush:0.6}),'F',100,-150);
const S1k=[
  [0,oath],[2.9,oath],
  [3.3,P({lean:0.06,aF:[0.85,2.3],aB:[-0.3,0.6],lF:[0.18,-0.1],lB:[-0.16,-0.05],brow:1,mouth:'grit',blush:0.6}),'back'],
  [4.35,P({lean:0.08,aF:[0.95,2.2],aB:[-0.3,0.6],lF:[0.18,-0.1],lB:[-0.16,-0.05],brow:1,mouth:'grit',blush:0.6})],
  [4.72,P({lean:0.28,sq:0.84,lF:[0.8,-1.55],lB:[0.5,-1.25],aF:[-0.6,1.2],aB:[-0.9,1.0],brow:1,mouth:'grit',eye:0.75,blush:0.6})],
  [4.95,P({lean:-0.12,sq:1.14,lF:[0.45,-1.1],lB:[-0.45,-0.5],aF:[2.05,0.45],aB:[2.3,0.35],mouth:'yell',happy:1,brow:0.3,blush:1,tail:1}),'out'],
  [5.38,P({lean:-0.05,sq:1.0,lF:[0.5,-1.0],lB:[-0.3,-0.7],aF:[2.05,0.45],aB:[2.2,0.4],mouth:'yell',happy:1,brow:0.3,blush:1,tail:0.6})],
  [5.47,P({lean:0.2,sq:0.8,lF:[0.65,-1.4],lB:[0.35,-1.05],aF:[1.6,0.6],aB:[1.2,0.8],mouth:'grin',happy:1,blush:1}),'out'],
  [5.75,P({lean:-0.06,sq:1,lF:[0.16,-0.06],lB:[-0.16,-0.05],aF:[2.0,0.5],aB:[-0.4,0.6],mouth:'grin',happy:0,brow:0.6,blush:0.8}),'back'],
];
function S01(ctx,t){
  const z=kf(t,[[0,1.06],[2.9,1.15],[4.5,1.12],[5.0,1.05,'out'],[5.87,1.08]]);
  const cy=kf(t,[[0,560],[4.6,560],[5.05,500,'out'],[5.6,545]]);
  const sh=shk(t,[[5.45,0.4,16],[1.78,0.25,5]]);
  ctx.save(); cam(ctx,kf(t,[[0,990],[5.87,960]]),cy,z,sh);
  R7.bedroom(ctx,t,{mode:'midnight',clockTxt:'0:00',calW:330,calH:370});
  // calendar glow on oath
  const cg=H.tw(t,1.6,1.9,'out')*(1-H.tw(t,2.6,3.2));
  if(cg>0){ glowAt(ctx,1270,355,330,'rgba(255,214,70,A)',0.55*cg); }
  // A-button prompt above calendar
  const pa=(1-H.tw(t,1.75,2.0))*H.pop(t,0,0.01);
  if(pa>0){ ctx.save(); ctx.globalAlpha=pa; const pr=t>1.65&&t<1.85?0.85:1+0.05*Math.sin(t*8); ctx.translate(1270,110); ctx.scale(pr,pr);
    R7.rr(ctx,-220,-38,440,76,38); ctx.fillStyle='rgba(20,14,48,.9)'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='#fff'; ctx.stroke();
    ctx.beginPath(); ctx.arc(-175,0,26,0,TAU); ctx.fillStyle='#3fe06f'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke(); R7.txt(ctx,'A',-175,2,{font:`32px ${F2}`,sw:0,drop:false});
    R7.txt(ctx,'MAKE A PROMISE',22,2,{font:`36px ${F2}`,sw:0,drop:false}); ctx.restore(); }
  let p=kf(t,S1k); p.x=760; R7.plant(p,GY);
  if(t>=4.95&&t<5.47){ const f=H.seg(t,4.9,5.45); p.y-=290*4*f*(1-f); }
  p.tailW=t>4.7&&t<5.6?1:0.2; R7.idle(p,t);
  if(t<3.0){ p.aF=[p.aF[0]+Math.sin(t*20)*0.015,p.aF[1]]; }
  // oath hand sparkles
  if(t<3.1){ const hp=R7.handPos(p,'F'); glowAt(ctx,hp[0],hp[1],120,'rgba(255,220,90,A)',0.6); }
  hero(ctx,p);
  if(t<3.1){ const hp=R7.handPos(p,'F'); sparkles(ctx,t,hp[0],hp[1]-20,10,90,3); }
  R7.fx.dust(ctx,t,5.45,760,GY,1.2);
  ctx.restore();
  confetti(ctx,t,4.95,960,900);
  // MAX popups at bars
  if(t>5.3) ['MAX!','MAX!','MAX!'].forEach((s,i)=>R7.popup(ctx,t,5.32+i*0.06,690,72+i*56,s,{px:40,rise:20,d:1.1,fill:'#fff'}));
  R7.cap(ctx,t,'NEW GAME+',1.72,2.98,{size:130,hi:[1]});
  R7.cap(ctx,t,'NEW YEAR, NEW ME',3.33,5.78,{hi:[3]});
}

// ============ S2: gym, quest 1 ============
function S2(ctx,t){
  const lt=t-5.87;
  const z=kf(t,[[5.87,1.16],[7.15,1.12],[7.25,1.2,'out'],[8.37,1.22]]);
  ctx.save(); cam(ctx,900,560,z,shk(t,[[7.2,0.25,8]]));
  R7.gym(ctx,t);
  const c=(lt/0.95)%1, up=0.5-0.5*Math.cos(c*TAU);
  const p=P({lean:-0.04-0.05*up,aF:[0.1+0.1*up,0.25+2.35*up],aB:[-0.05,0.15],lF:[0.2,-0.05],lB:[-0.2,-0.05],brow:0.8,mouth:up>0.6?'grit':'flat',sweat:0.8,eye:up>0.7?0.7:1,holdF:{k:'disc'},holdB:{k:'disc'},blush:0.7});
  p.x=720; R7.plant(p,GY); R7.idle(p,t); hero(ctx,p);
  // rep sparkle at top of curl
  const ci=Math.floor(lt/0.95); const top=ci*0.95+0.475+5.87; R7.popup(ctx,t,top,860,500,'+1',{px:54,d:0.6,fill:'#fff',rise:70});
  ctx.restore();
  R7.questBanner(ctx,t,0,6.95,7.95);
}
// ============ S3: kitchen, burger punch ============
function S3(ctx,t){
  const z=1.12; const sh=shk(t,[[8.87,0.35,22]]);
  ctx.save(); cam(ctx,940,560,z,sh);
  R7.kitchen(ctx,t);
  const stance=P({s:1.1,lean:0.1,lF:[0.45,-0.7],lB:[-0.35,-0.35],aF:[1.25,1.9],aB:[0.95,2.0],brow:1,mouth:'grit',blush:0.5});
  const wind=P({s:1.1,lean:-0.05,lF:[0.4,-0.75],lB:[-0.4,-0.3],aF:[-0.4,2.2],aB:[1.2,1.9],brow:1,mouth:'grit',eye:0.8});
  const punch=P({s:1.1,lean:0.35,lF:[0.75,-0.7],lB:[-0.55,-0.1],aF:[1.62,0.02],aB:[0.2,1.9],brow:1,mouth:'yell'});
  const rec=P({s:1.1,lean:0.12,lF:[0.5,-0.7],lB:[-0.35,-0.35],aF:[1.4,1.5],aB:[0.9,2.0],brow:0.8,mouth:'grin',happy:1,blush:0.8});
  let p=kf(t,[[8.37,stance],[8.66,stance],[8.79,wind,'out'],[8.86,punch,'in'],[8.98,punch],[9.35,rec,'back']]);
  p.x=600+H.tw(t,8.79,8.86)*30; R7.plant(p,GY); R7.idle(p,t); hero(ctx,p);
  // burger
  let bx,by,rot=0,sx=1,sy=1,ko=false;
  if(t<8.86){ const k=H.seg(t,8.37,8.8); bx=H.lerp(1650,900,k); const hop=Math.abs(Math.sin(k*Math.PI*3)); by=GY-55-hop*140; sy=1+(hop<0.15?-0.2:0.08); sx=1/sy; }
  else if(t<8.95){ bx=900; by=GY-110; sx=0.8; sy=1.15; }
  else { const k=H.seg(t,8.95,9.6); bx=H.lerp(900,2300,H.ease.out(k)); by=GY-110-Math.sin(k*Math.PI*0.9)*520; rot=k*9; ko=true; }
  const hs=t>=8.86&&t<8.95;
  ctx.save(); if(hs){ ctx.translate((H.hash(Math.floor(t*60))-0.5)*14,0); }
  R7.burger(ctx,bx,by,1.05,t,{rot,sx,sy,ko});
  if(hs){ ctx.globalAlpha=0.8; ctx.globalCompositeOperation='source-over'; }
  ctx.restore();
  R7.fx.impact(ctx,t,8.86,870,GY-190,1.3);
  if(t>8.95&&t<9.6){ for(let i=0;i<5;i++){ const k=H.seg(t-i*0.03,8.95,9.6); ctx.globalAlpha=0.25-i*0.04; R7.burger(ctx,H.lerp(900,2300,H.ease.out(k)),GY-110-Math.sin(k*Math.PI*0.9)*520,1.05,t,{rot:k*9,ko:true}); } ctx.globalAlpha=1; }
  R7.popup(ctx,t,8.88,1000,520,'CRIT!',{px:96,d:0.75,rot:0.12,grad:['#fff7b0','#ff8a1f'],rise:130});
  ctx.restore();
  R7.questBanner(ctx,t,1,8.42,9.32);
}
// ============ S4: bed, phone, 2:00 ============
function S4(ctx,t){
  const z=kf(t,[[9.67,1.38],[11.5,1.5],[11.66,1.42,'out'],[13.06,1.46]]);
  const cx=kf(t,[[9.67,700],[11.5,690],[11.66,780,'out'],[13.06,790]]);
  ctx.save(); cam(ctx,cx,kf(t,[[9.67,540],[13.06,520]]),z,shk(t,[[11.6,0.3,8],[12.15,0.25,6]]));
  R7.bedroom(ctx,t,{mode:'night',blanket:false,cal:false,clockTxt:'2:00',clockGlow:t>11.6?0.6+0.4*Math.sin(t*14):0});
  darken(ctx,0.42);
  const sc=P({lean:-0.28,lF:[1.55,-0.1],lB:[1.5,-0.12],aB:[0.3,0.9],eye:0.5,bags:1,brow:-0.3,mouth:'flat',py:3,px:3,blush:0,s:1.05});
  const shock=P({lean:-0.18,lF:[1.55,-0.1],lB:[1.5,-0.12],aB:[0.6,1.2],eye:1.15,bags:1,brow:-0.6,mouth:'o',px:7,py:0,sweat:1,blush:0,s:1.05});
  const wind=P({lean:-0.4,lF:[1.55,-0.1],lB:[1.5,-0.12],aB:[0.6,1.2],aF:[2.9,1.0],eye:0.9,bags:1,brow:1,mouth:'grit',px:4,s:1.05});
  const thr=P({lean:0.12,lF:[1.55,-0.1],lB:[1.5,-0.12],aB:[0.2,0.8],aF:[1.35,0.1],eye:1,bags:1,brow:1,mouth:'yell',px:6,s:1.05});
  const done=P({lean:-0.15,lF:[1.55,-0.1],lB:[1.5,-0.12],aB:[0.3,0.8],aF:[0.6,1.8],happy:1,bags:0.6,brow:0.4,mouth:'smile',blush:0.6,s:1.05});
  R7.ik(sc,'F',92,-142); R7.ik(shock,'F',95,-120);
  let p=kf(t,[[9.67,sc],[11.55,sc],[11.68,shock,'out'],[11.95,shock],[12.08,wind,'out'],[12.17,thr,'in'],[12.4,thr],[12.8,done,'inOut']]);
  p.x=560; p.y=668;
  const hold=t<12.15; if(hold){ p.holdF={k:'phone',clock:true,r:-0.12+Math.sin(t*3)*0.03}; }
  R7.idle(p,t);
  // thumb-scroll jitter
  if(t<11.55){ p.aF=[p.aF[0]+Math.sin(t*18)*0.02,p.aF[1]]; }
  hero(ctx,p);
  // front blanket over legs
  ctx.beginPath(); ctx.moveTo(470,700); ctx.quadraticCurveTo(560,640,700,650); ctx.quadraticCurveTo(820,600,915,646); ctx.lineTo(920,760); ctx.quadraticCurveTo(650,780,450,752); ctx.closePath(); ctx.lineWidth=6; ctx.strokeStyle='#251a45'; ctx.stroke(); ctx.fillStyle='#c2406a'; ctx.fill(); ctx.fillStyle='rgba(255,255,255,.14)'; for(let i=0;i<4;i++) ctx.fillRect(500+i*100,680,40,70);
  // phone glow on face
  if(hold){ const hp=R7.handPos(p,'F'); glowAt(ctx,hp[0]-10,hp[1]-20,300,'rgba(120,200,255,A)',0.42); }
  // thrown phone
  if(t>=12.15&&t<12.9){ const k=H.seg(t,12.15,12.75); const x0=700,y0=470; for(let i=0;i<4;i++){ const kk=H.clamp(k-i*0.04); ctx.globalAlpha=i?0.25:1; R7.item(ctx,{k:'phone',clock:true,r:kk*12},[H.lerp(x0,1500,H.ease.out(kk)),y0-Math.sin(kk*Math.PI)*260+kk*80],0,R7.PAL); } ctx.globalAlpha=1; }
  // clock emphasis ring
  if(t>11.6&&t<12.9){ const k=(t-11.6)%0.5/0.5; ctx.save(); ctx.globalAlpha=1-k; ctx.lineWidth=8; ctx.strokeStyle='#ff4d6a'; R7.rr(ctx,965-k*40,610-k*30,140+k*80,80+k*60,14+k*20); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  R7.popup(ctx,t,12.18,1240,420,'YEET!',{px:90,d:0.8,rot:0.15,fill:'#8af5ff',rise:90});
  R7.questBanner(ctx,t,2,11.62,12.68,880);
}
// ============ S5: week 1 run ============
const CR=2716;
function S5(ctx,t){
  const lt=t-13.06, scroll=lt*900;
  ctx.save(); cam(ctx,960,540,1.0);
  R7.outdoor(ctx,t,{scroll});
  // coins
  for(let i=0;i<10;i++){ const wx=1300+i*230, sx=wx-scroll; const col=sx<760; const ct=13.06+(wx-760)/900; if(col&&t>ct+0.25) continue;
    let y=GY-230-Math.sin(t*5+i)*10, a=1, s=1; if(col){ const k=(t-ct)/0.25; y-=k*80; a=1-k; s=1+k; }
    ctx.save(); ctx.globalAlpha=a; ctx.translate(col?760:sx,y); ctx.scale(Math.abs(Math.cos(t*4+i))*s+0.1,s); ctx.beginPath(); ctx.arc(0,0,26,0,TAU); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#fff7b0'; ctx.fillRect(-4,-14,8,28); ctx.restore(); }
  // crate
  const cxs=CR-scroll; R7.box(ctx,cxs-50,GY-100,100,100,10,'#c98a4a',7,OL); ctx.strokeStyle=OL; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(cxs-50,GY-100); ctx.lineTo(cxs+50,GY); ctx.moveTo(cxs+50,GY-100); ctx.lineTo(cxs-50,GY); ctx.stroke();
  let p=P({brow:0.6,mouth:'grin',blush:0.7,s:1.05}); R7.run(p,lt*15); p.x=700; R7.plant(p,GY); p.y-=Math.abs(Math.cos(lt*15))*16;
  const jf=H.seg(t,14.98,15.5); if(jf>0&&jf<1){ p.y-=230*4*jf*(1-jf); p.lF=[0.9,-1.6]; p.lB=[-0.2,-1.4]; p.aF=[2.1,0.4]; p.aB=[-0.6,0.8]; p.mouth='yell'; p.sq=1+0.1*Math.cos(jf*Math.PI); }
  p.tailW=1; p.tail=0.8; R7.idle(p,t);
  hero(ctx,p);
  ctx.restore();
  R7.fx.speedLines(ctx,t,0.35);
  // week tracker
  const wv=H.tw(t,13.2,13.5,'out');
  if(wv>0){ ctx.save(); ctx.globalAlpha=wv; const days=['M','T','W','T','F','S','S']; const x0=1035-3*96;
    days.forEach((d,i)=>{ const x=x0+i*96, y=90; const tk=13.74+i*0.24; const on=t>=tk; const pk=on?H.ease.back(H.clamp((t-tk)/0.25)):0;
      R7.rr(ctx,x-40,y-40,80,80,18); ctx.fillStyle=on?'#3fe06f':'rgba(20,14,48,.85)'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke();
      R7.txt(ctx,d,x,y-58+80,{font:`26px ${F2}`,sw:5,dd:2,fill:'#fff'});
      if(on){ ctx.save(); ctx.translate(x,y-4); ctx.scale(pk,pk); ctx.strokeStyle='#fff'; ctx.lineWidth=10; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-18,0); ctx.lineTo(-5,13); ctx.lineTo(20,-14); ctx.stroke(); ctx.restore(); }
    }); ctx.restore();
    R7.XPT.slice(0,7).forEach((tk,i)=>R7.popup(ctx,t,tk,x0+i*96,190,'+50 XP',{px:38,d:0.8,rise:60})); }
  R7.stage(ctx,t,13.06,13.95,'STAGE 1-1','WEEK 1',{y:460});
}
// ============ S6a: alarm, up early ============
function S6a(ctx,t){
  ctx.save(); cam(ctx,kf(t,[[15.84,800],[16.9,900]]),540,kf(t,[[15.84,1.2],[17.35,1.1]]),shk(t,[[16.78,0.3,14]]));
  R7.bedroom(ctx,t,{mode:'dawn',blanket:false,cal:false,clock:'alarm',ring:t<16.4?1:0});
  const sleep=P({lean:-0.3,lF:[1.55,-0.1],lB:[1.5,-0.12],aF:[0.4,0.6],aB:[0.3,0.8],eye:0,brow:0,mouth:'o',blush:0.4,s:1.05});
  const pop=P({lean:0.1,lF:[1.0,-1.8],lB:[0.8,-1.6],aF:[2.6,0.3],aB:[2.2,0.5],eye:1.1,happy:0,brow:0.5,mouth:'yell',blush:0.8,s:1.05,tail:1});
  const land=P({lean:0.2,sq:0.8,lF:[0.7,-1.4],lB:[0.35,-1.05],aF:[1.6,0.6],aB:[1.0,0.8],mouth:'grin',happy:1,blush:0.8,s:1.05});
  const hpose=P({lean:-0.05,lF:[0.25,-0.05],lB:[-0.25,-0.05],aF:[2.0,0.5],aB:[-0.6,1.6],mouth:'grin',brow:0.7,blush:0.8,s:1.05});
  let p=kf(t,[[15.84,sleep],[16.26,sleep],[16.4,pop,'out'],[16.74,pop],[16.8,land,'out'],[17.1,hpose,'back']]);
  const f=H.seg(t,16.28,16.78), fe=H.ease.inOut(f);
  const startY=668; const endP=R7.plant(Object.assign({},hpose),GY);
  if(t<16.28){ p.x=560; p.y=startY; }
  else if(t<16.78){ p.x=H.lerp(560,1290,fe); p.y=H.lerp(startY,endP.y,f)-300*4*f*(1-f); p.rot=-H.ease.inOut(f)*TAU*-1; }
  else { p.x=1290; R7.plant(p,GY); }
  R7.idle(p,t);
  if(t<16.28){ p.eye=0; }
  hero(ctx,p);
  // blanket front, flies off at 16.28
  const bk=H.seg(t,16.28,16.75);
  ctx.save(); ctx.globalAlpha=1-bk; ctx.translate(bk*260,-bk*380+bk*bk*200); ctx.rotate(bk*0.5);
  ctx.beginPath(); ctx.moveTo(470,700); ctx.quadraticCurveTo(560,640,700,650); ctx.quadraticCurveTo(820,600,915,646); ctx.lineTo(920,760); ctx.quadraticCurveTo(650,780,450,752); ctx.closePath(); ctx.lineWidth=6; ctx.strokeStyle='#251a45'; ctx.stroke(); ctx.fillStyle='#ff7a9a'; ctx.fill(); ctx.restore();
  // zzz
  if(t<16.25){ for(let i=0;i<3;i++){ const k=((t*0.9+i/3)%1); ctx.globalAlpha=Math.sin(k*Math.PI); R7.txt(ctx,'z',560+60+k*80,440-k*120,{font:`${40+i*10}px ${F1}`,sw:8,dd:3}); } ctx.globalAlpha=1; }
  R7.fx.dust(ctx,t,16.78,1290,GY,1.2);
  ctx.restore();
  R7.popup(ctx,t,16.47,1260,330,'+50 XP',{px:70,d:1.0});
  R7.cap(ctx,t,'UP EARLY',16.28,17.3,{hi:[1]});
}
// ============ S6b: salad ============
function S6b(ctx,t){
  ctx.save(); cam(ctx,880,540,kf(t,[[17.35,1.22],[18.74,1.3]]));
  R7.kitchen(ctx,t);
  const bowl=[905,690];
  let p=P({s:1.1,lean:0.04,lF:[0.15,-0.05],lB:[-0.15,-0.05],aB:[-0.2,0.5],brow:0.3,mouth:'smile',blush:0.8}); p.x=760; R7.plant(p,GY);
  const ml=R7.mouthLocal(p); const mouthW=R7.toW(p,ml[0]+34,ml[1]+8);
  const k=kf(t,[[17.35,0],[17.5,0],[17.76,1,'inOut'],[18.05,1],[18.3,0,'inOut'],[18.45,0],[18.7,1,'inOut']]);
  const tgt=[H.lerp(bowl[0],mouthW[0],k),H.lerp(bowl[1]-30,mouthW[1],k)];
  R7.ikW(p,'F',tgt[0],tgt[1],-1);
  p.holdF={k:'fork',r:H.lerp(0.4,-1.35,k)};
  if(t>17.78){ p.mouth=(t<18.3||t>18.68)?'chew':'smile'; p.happy=t<18.35?1:0; }
  if(t>17.62&&t<17.8) p.mouth='open';
  R7.idle(p,t); hero(ctx,p);
  R7.item(ctx,{k:'salad'},bowl,0,R7.PAL);
  ctx.restore();
  R7.popup(ctx,t,17.79,1110,330,'+50 XP',{px:70,d:1.0});
  R7.popup(ctx,t,17.95,800,300,'+HP',{px:64,d:0.9,fill:'#3fe06f'});
  R7.cap(ctx,t,'EATING CLEAN',17.38,18.72,{hi:[1]});
}
// ============ S6c: level up ============
function S6c(ctx,t){
  const lu=19.06;
  ctx.save(); cam(ctx,960,kf(t,[[18.74,560],[19.1,450,'out']]),kf(t,[[18.74,1.2],[19.06,1.02,'out'],[20.38,1.08]]),shk(t,[[lu,0.4,18]]));
  R7.outdoor(ctx,t,{scroll:3000,sky:['#ff9a6b','#ffc78a','#fff0c0']});
  // light pillar
  const pk=H.clamp((t-lu)/0.15)*(1-H.clamp((t-lu-1.0)/0.6));
  if(t>lu){ ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createLinearGradient(820,0,1100,0); g.addColorStop(0,'rgba(255,230,120,0)'); g.addColorStop(0.5,`rgba(255,245,180,${0.75*pk+0.15})`); g.addColorStop(1,'rgba(255,230,120,0)'); ctx.fillStyle=g; ctx.fillRect(800,-300,320,1200); ctx.restore();
    // rings
    for(let i=0;i<3;i++){ const k=((t-lu)*1.2+i/3)%1; ctx.globalAlpha=(1-k)*0.9; ctx.strokeStyle='#fff6a0'; ctx.lineWidth=8; ctx.beginPath(); ctx.ellipse(960,GY,100+k*300,20+k*60,0,0,TAU); ctx.stroke(); } ctx.globalAlpha=1; }
  // rays
  if(t>lu){ ctx.save(); ctx.translate(960,560); ctx.rotate(t*0.4); ctx.globalAlpha=0.25*H.clamp((t-lu)/0.3); ctx.fillStyle='#fffbe0'; for(let i=0;i<12;i++){ ctx.rotate(TAU/12); ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(1400,-110); ctx.lineTo(1400,110); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  const run=P({brow:0.6,mouth:'grin',blush:0.7,s:1.1});
  const crouch=P({s:1.1,lean:0.25,sq:0.85,lF:[0.75,-1.5],lB:[0.45,-1.2],aF:[-0.5,1.2],aB:[-0.8,1.0],brow:1,mouth:'grit',blush:0.7});
  const pw=P({s:1.1,lean:-0.12,lF:[0.32,-0.06],lB:[-0.3,-0.06],aF:[2.05,0.4],aB:[-0.5,1.7],brow:0.8,mouth:'yell',eye:1.1,blush:1,tail:1,tailW:1,stars:1});
  const pw2=P({s:1.1,lean:-0.08,lF:[0.32,-0.06],lB:[-0.3,-0.06],aF:[2.0,0.5],aB:[-0.5,1.7],brow:0.7,mouth:'grin',blush:1,tail:0.6,tailW:1});
  let p;
  if(t<18.92){ p=P(run); R7.run(p,(t-18.74)*15); p.x=H.lerp(700,960,H.seg(t,18.74,18.92)); R7.plant(p,GY); }
  else { p=kf(t,[[18.92,crouch],[19.0,crouch],[19.12,pw,'out'],[19.6,pw],[20.0,pw2]]); p.x=960; R7.plant(p,GY); const f=H.seg(t,19.02,19.42); if(f>0&&f<1) p.y-=120*4*f*(1-f); }
  R7.idle(p,t);
  if(t>lu){ glowAt(ctx,960,620,380,'rgba(255,220,90,A)',0.5); }
  hero(ctx,p);
  if(t>lu){ sparkles(ctx,t,960,600,16,300,11); }
  ctx.restore();
  // LEVEL UP text
  if(t>lu){ const k=H.pop(t,lu,0.45); const a=1-H.tw(t,20.15,20.38); ctx.save(); ctx.globalAlpha=a; ctx.translate(960,330); ctx.scale(k,k); ctx.rotate(-0.04);
    R7.txt(ctx,'LEVEL UP!',0,0,{font:`190px ${F1}`,sw:26,dd:14,grad:['#fffbe0','#ffd23f','#ff9a1f'],dropC:'#ff3b5c'});
    R7.txt(ctx,'LV 1  ▸  LV 2',0,118,{font:`56px ${F2}`,sw:10,dd:5,fill:'#fff'}); ctx.restore(); }
  confetti(ctx,t,lu,960,700);
}
// ============ S7: week 2 falls apart ============
function S7(ctx,t){
  const z=kf(t,[[20.38,1.0],[24.4,1.08],[25.4,1.12,'inOut'],[26.2,1.0,'inOut']]);
  const cx=kf(t,[[20.38,960],[24.4,1000],[25.4,760,'inOut'],[26.2,960,'inOut']]);
  const cy=kf(t,[[20.38,540],[24.4,560],[25.4,560],[26.2,540]]);
  ctx.save(); cam(ctx,cx,cy,z,shk(t,[[22.41,0.4,16],[25.37,0.5,26]]));
  R7.living(ctx,t,{sad:1,pizzaBox:t>23.5});
  // couch gravity vortex
  const gv=H.tw(t,24.4,24.6)*(1-H.tw(t,25.4,25.9));
  if(gv>0){ ctx.save(); ctx.translate(430,620); for(let i=0;i<6;i++){ ctx.rotate(t*2.5+i); ctx.globalAlpha=gv*(0.5-i*0.06); ctx.strokeStyle=i%2?'#ff3b9c':'#9b5cff'; ctx.lineWidth=14-i; ctx.beginPath(); ctx.arc(0,0,120+i*70+Math.sin(t*6+i)*14,0,4.2); ctx.stroke(); } ctx.restore(); ctx.globalAlpha=1; glowAt(ctx,430,620,500,'rgba(155,92,255,A)',0.5*gv); }
  R7.couch(ctx,430,GY,1,{c:'#7b5cc8',cS:'#5a3fa0'});
  // pull streaks
  if(t>24.5&&t<25.35){ ctx.save(); ctx.globalAlpha=0.6; ctx.strokeStyle='#d8b8ff'; ctx.lineCap='round'; for(let i=0;i<14;i++){ const y=420+H.hash(i)*400; const x=((H.hash(i+3)*1400 + (t-24.5)*-2600)%1400+1400)%1400+500; ctx.lineWidth=4+H.hash(i+1)*6; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+180,y); ctx.stroke(); } ctx.restore(); }
  // hero
  const sad={brow:-0.8,eye:0.62,mouth:'flat',blush:0,bags:0.6};
  const walkX=kf(t,[[20.38,900],[22.41,1080,'lin']]);
  let p;
  const hit=P(Object.assign({},sad,{lean:-0.3,sq:0.9,lF:[0.4,-0.9],lB:[-0.2,-0.6],aF:[1.0,1.6],aB:[0.8,1.4],eye:1.1,mouth:'o',brow:-1,sweat:1}));
  const slump=P(Object.assign({},sad,{lean:0.32,head:0.22,lF:[0.1,-0.25],lB:[-0.12,-0.2],aF:[0.15,0.1],aB:[0.05,0.1],eye:0.45,mouth:'wobble'}));
  if(t<22.41){ p=P(Object.assign({},sad,{lean:0.12,head:0.12})); R7.walk(p,(t-20.38)*5.2,0.8); p.x=walkX; p.holdF={k:'bag',r:0}; R7.plant(p,GY); }
  else if(t<23.4){ p=kf(t,[[22.41,hit],[22.55,hit],[23.0,slump,'inOut']]); p.x=1080; R7.plant(p,GY); p.flash=1-H.clamp((t-22.41)/0.18); }
  else if(t<24.45){
    const catchP=P(Object.assign({},sad,{lean:0.1,head:-0.1,lF:[0.1,-0.25],lB:[-0.12,-0.2],aB:[0.05,0.1],eye:1.0,brow:0.2,mouth:'o',py:-6}));
    catchP.x=1080; R7.plant(catchP,GY);
    const piz=pizzaPos(t); const ml=R7.mouthLocal(catchP); const mw=R7.toW(catchP,ml[0]+40,ml[1]+10);
    const e=H.tw(t,23.85,24.05); const tgt=t<23.78?[H.lerp(1180,piz[0],H.tw(t,23.4,23.78)),H.lerp(700,piz[1],H.tw(t,23.4,23.78))]:[H.lerp(piz[0],mw[0],e),H.lerp(piz[1],mw[1],e)];
    p=kf(t,[[23.4,slump],[23.6,catchP,'out']]); p.x=1080; R7.plant(p,GY); R7.ikW(p,'F',tgt[0],tgt[1],-1);
    if(t>=23.78) p.holdF={k:'pizza',r:-0.6-e*0.9};
    if(t>24.02){ p.mouth='chew'; p.happy=1; p.brow=-0.3; p.blush=1; }
  } else if(t<25.37){
    const k=H.ease.in(H.seg(t,24.55,25.3));
    const pull=P(Object.assign({},sad,{lean:-0.5,lF:[0.9,-0.3],lB:[0.6,-0.2],aF:[1.7,0.2],aB:[1.5,0.4],eye:1.15,mouth:'yell',brow:-1,sweat:1,tail:1,tailW:1}));
    p=kf(t,[[24.45,slump],[24.6,pull,'out']]); p.x=H.lerp(1080,450,k); R7.plant(p,GY);
    const up=H.seg(t,25.12,25.37); if(up>0){ p.y=H.lerp(p.y,688,up)-Math.sin(up*Math.PI)*120; p.rot=-0.3*Math.sin(up*Math.PI); p.lF=[H.lerp(0.9,1.5,up),-1.3*up]; p.lB=[H.lerp(0.6,1.4,up),-1.2*up]; }
    if(t<24.9) p.x+=Math.sin(t*60)*4;
  } else {
    const flop=P(Object.assign({},sad,{lean:-0.2,sq:0.82,lF:[1.5,-1.3],lB:[1.4,-1.25],aF:[1.2,1.4],aB:[0.9,0.8],eye:0.2,mouth:'o'}));
    const couchP=P(Object.assign({},sad,{lean:-0.16,lF:[1.45,-1.38],lB:[1.35,-1.28],aB:[0.7,0.9],eye:0.5,bags:1,brow:-0.6,mouth:'flat',py:3,px:3}));
    R7.ik(couchP,'F',88,-120);
    p=kf(t,[[25.37,flop],[25.5,flop],[25.75,couchP,'back']]); p.x=450; p.y=700;
    if(t>25.6) p.holdF={k:'phone',r:-0.1};
  }
  R7.idle(p,t);
  hero(ctx,p);
  if(p.holdF&&p.holdF.k==='phone'){ const hp=R7.handPos(p,'F'); glowAt(ctx,hp[0],hp[1]-20,260,'rgba(120,200,255,A)',0.4); }
  // dropped bag
  if(t>=22.41){ const k=H.clamp((t-22.41)/0.3); const b=H.ease.bounce(k); ctx.save(); ctx.translate(1180,H.lerp(700,GY-48,b)); ctx.rotate(0.15*k); R7.item(ctx,{k:'bag'},[0,-48],0,R7.PAL); ctx.restore(); }
  // pizza falling in a beam
  if(t>=23.3&&t<23.8){ const pz=pizzaPos(t); ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createLinearGradient(pz[0]-90,0,pz[0]+90,0); g.addColorStop(0,'rgba(255,220,120,0)'); g.addColorStop(0.5,'rgba(255,220,120,.35)'); g.addColorStop(1,'rgba(255,220,120,0)'); ctx.fillStyle=g; ctx.fillRect(pz[0]-90,-300,180,pz[1]+300); ctx.restore(); R7.item(ctx,{k:'pizza',r:Math.sin(t*6)*0.3-0.6},pz,0,R7.PAL); }
  // bolt for debuff
  if(t>22.3&&t<22.6){ ctx.save(); ctx.globalAlpha=1-H.clamp((t-22.41)/0.2); ctx.strokeStyle='#e8d0ff'; ctx.lineWidth=18; ctx.lineJoin='round'; ctx.shadowColor='#9b5cff'; ctx.shadowBlur=40; ctx.beginPath(); ctx.moveTo(1120,-200); ctx.lineTo(1060,150); ctx.lineTo(1140,250); ctx.lineTo(1080,560); ctx.stroke(); ctx.restore(); }
  R7.fx.dust(ctx,t,25.37,450,700,1.4);
  ctx.restore();
  // desat wash
  ctx.fillStyle='rgba(60,40,110,.18)'; ctx.fillRect(0,0,1920,1080);
  R7.stage(ctx,t,20.38,21.95,'STAGE 1-2','WEEK 2',{y:470,glitch:1,c:'#b48cff',grad:['#ffffff','#c9b8ff'],drop:'#5a3fa0'});
  R7.popup(ctx,t,23.8,1300,430,'+1 PIZZA',{px:60,d:0.9,fill:'#ffc94a'});
  R7.debuffHit(ctx,t,22.41,'MOTIVATION -80%','#9b5cff');
  R7.debuffHit(ctx,t,24.45,'COUCH GRAVITY','#ff3b9c');
  if(t>25.45){ const k=H.pop(t,25.45,0.4); ctx.save(); ctx.translate(1260,560); ctx.scale(k,k); ctx.rotate(-0.05); R7.txt(ctx,'QUEST FAILED',0,0,{font:`150px ${F1}`,sw:22,dd:12,grad:['#ffb0bd','#ff3b5c'],dropC:'#5a0a20'}); ctx.restore(); }
}
function pizzaPos(t){ const k=H.ease.out(H.seg(t,23.3,23.78)); return [H.lerp(1215,1185,k),H.lerp(-100,560,k)]; }
R7.S={S01,S2,S3,S4,S5,S6a,S6b,S6c,S7};
})();
