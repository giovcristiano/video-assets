// 06-midcentury: shots
(function(){
const H=window.H, M=window.MC, P=M.P;
const {F,ht,jtext,KF,man,pose,cam,bg,brush,atom,rays,starP,blobP,rrect,roughPoly,roundRectP,sparkle,boomer,kidney,dotsGrid,streak,upright,w2l,toScene,lerpC,ellPts}=M;
const WT={};const W=(i,w)=>WT[i+w]??(WT[i+w]=H.wordAt(i,w));
const SC=[];const shot=(a,b,f)=>SC.push({a,b,f});
const SFX=[];const sfx=(t,n)=>SFX.push([+t.toFixed(3),n]);
const pk=(t,t0,d=0.35)=>Math.sin(H.seg(t,t0,t0+d)*Math.PI); // 0->1->0 bump

// ---------- props ----------
function phoneProp(sc=1,tilt=0.25){return (ctx)=>{upright(ctx);ctx.rotate(tilt);ctx.scale(sc,sc);
  const b=roundRectP(-20,-58,40,72,8);F(ctx,b,P.char,0);ctx.fillStyle=P.tealL;ctx.beginPath();ctx.roundRect(-15,-52,30,58,4);ctx.fill();
  ctx.fillStyle=P.white;ctx.fillRect(-11,-46,22,5);ctx.fillRect(-11,-36,16,4);ctx.fillRect(-11,-28,20,4);};}
function pointerProp(L=270){return (ctx)=>{ctx.strokeStyle=P.char;ctx.lineCap='round';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,L);ctx.stroke();
  ctx.fillStyle=P.mustard;ctx.beginPath();ctx.arc(0,L,8,0,6.283);ctx.fill();ctx.strokeStyle=P.char;ctx.lineWidth=2.5;ctx.stroke();};}
function flagProp(t){return (ctx)=>{upright(ctx);const s=Math.hypot(ctx.getTransform().a,ctx.getTransform().b);
  ctx.strokeStyle=P.char;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,-150);ctx.stroke();
  const f=new Path2D();f.moveTo(2,-150);for(let i=0;i<=10;i++){const x=2+i*9,y=-150+Math.sin(t*9-i*0.7)*7*(i/10);f.lineTo(x,y);}for(let i=10;i>=0;i--){const x=2+i*9,y=-92+Math.sin(t*9-i*0.7)*7*(i/10);f.lineTo(x,y);}f.closePath();F(ctx,f,P.white,3);};}
function forkProp(leaf=1){return (ctx)=>{upright(ctx);ctx.rotate(-0.6);ctx.strokeStyle=P.char2;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,-70);ctx.stroke();
  ctx.lineWidth=3.5;ctx.beginPath();for(const x of [-7,0,7]){ctx.moveTo(x,-70);ctx.lineTo(x,-92);}ctx.moveTo(-7,-70);ctx.lineTo(7,-70);ctx.stroke();
  if(leaf>0){ctx.save();ctx.translate(0,-92);ctx.scale(leaf,leaf);F(ctx,new Path2D('M0 0 Q20 -26 4 -46 Q-18 -26 0 0Z'),P.teal,2.4);ctx.restore();}};}
function grip(ctx,o,which,col=P.skin){const [x,y]=toScene(o[which],0,12);}

// ---------- reusable scenery ----------
function ground(ctx,y,col,seed=1){F(ctx,roughPoly([[-2000,y],[4000,y],[4000,y+2000],[-2000,y+2000]],seed,4,40),col,0);}
function calTear(ctx,x,y,s,rot,num,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  F(ctx,rrect(-230,-290,460,580,3,3),P.white,4,c=>{ht(c,0.12);c.fillRect(120,-300,140,600);c.globalAlpha=1;});
  F(ctx,rrect(-230,-290,460,130,5,2),o.head||P.coral,0);
  jtext(ctx,o.month||'JANUARY',0,-226,62,{fill:P.white,sp:0.12,j:0.03,seed:2});
  for(const rx of [-120,120]){ctx.fillStyle=P.char;ctx.beginPath();ctx.roundRect(rx-12,-316,24,52,10);ctx.fill();}
  jtext(ctx,num,0,40,o.ns||330,{fam:'Shrikhand',fill:P.char,plate:P.coral,po:0.035,j:0});
  ctx.restore();}
function couch(ctx,x,y,s,col=P.coral){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.strokeStyle=P.mustD;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-230,60);ctx.lineTo(-250,120);ctx.moveTo(230,60);ctx.lineTo(250,120);ctx.stroke();
  F(ctx,rrect(-290,-150,580,170,4,2),M.lerpC(col,'#000000',0.12),1,c=>{ht(c,0.25);c.fillRect(-300,-160,600,60);c.globalAlpha=1;});
  F(ctx,rrect(-300,-20,600,90,6,2),col,1);F(ctx,rrect(-330,-90,70,160,7,2),col,1);F(ctx,rrect(260,-90,70,160,8,2),col,1);
  ctx.restore();}
function glow(ctx,x,y,r,a=0.5){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(170,230,215,${a})`);g.addColorStop(1,'rgba(170,230,215,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();}
function caption(ctx,str,x,y,size,t,t0,o={}){return jtext(ctx,str,x,y,size,Object.assign({t,t0,plate:P.coral,fill:P.char},o));}
function titleBanner(ctx,t,a,b,top,main,x,y,o={}){const k=H.pop(t,a,0.4)*(1-H.tw(t,b,b+0.3,'backIn'));if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(-0.05);ctx.scale(k,k);
  F(ctx,rrect(-280,-90,560,180,9,3),o.bgc||P.char,0);F(ctx,rrect(-262,-74,524,148,10,2),'rgba(0,0,0,0)',2.5);
  jtext(ctx,top,0,-38,40,{fill:P.mustard,sp:0.3,j:0.02,wt:'700'});jtext(ctx,main,0,20,82,{fam:'Shrikhand',fill:P.cream,plate:P.coral,po:0.04,j:0.05,seed:4});ctx.restore();}
function barbell(ctx,a,b,ext=140){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;const A=[a[0]-ux*ext,a[1]-uy*ext],B=[b[0]+ux*ext,b[1]+uy*ext];
  ctx.strokeStyle=P.char;ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();const ang=Math.atan2(uy,ux);
  for(const [P0,sg] of [[A,1],[B,-1]]){for(let i=0;i<2;i++){ctx.save();ctx.translate(P0[0]+ux*sg*(20+i*30),P0[1]+uy*sg*(20+i*30));ctx.rotate(ang);F(ctx,roundRectP(-13,-62+i*12,26,124-i*24,8),i?P.coralD:P.coral,3);ctx.restore();}}}
function handDot(ctx,pt,r=15){const c=new Path2D();c.arc(pt[0],pt[1],r,0,6.283);F(ctx,c,P.skin,2.6);}
function burger(ctx,x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  F(ctx,new Path2D('M-150 40 Q-150 85 -110 90 L110 90 Q150 85 150 40Z'),P.mustard);
  F(ctx,rrect(-160,0,320,46,11,2),P.char,0);
  F(ctx,new Path2D('M-170 -6 L-140 14 L-110 -4 L-80 16 L-50 -4 L-20 16 L10 -4 L40 16 L70 -4 L100 16 L130 -4 L170 -6 L170 -18 L-170 -18Z'),P.teal,2.5);
  F(ctx,rrect(-150,-34,300,22,12,2),P.coral,2.5);
  F(ctx,new Path2D('M-150 -30 Q-150 -150 0 -150 Q150 -150 150 -30Z'),P.mustard,1,c=>{ht(c,0.2);c.fillRect(60,-160,100,140);c.globalAlpha=1;});
  ctx.fillStyle=P.white;for(let i=0;i<9;i++){ctx.save();ctx.translate(-90+i*22+(i%2)*6,-110+(i%3)*22);ctx.rotate(i);ctx.beginPath();ctx.ellipse(0,0,7,3.5,0,0,6.283);ctx.fill();ctx.restore();}
  ctx.restore();}
function clockBell(ctx,x,y,s,t,ring){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(ring*Math.sin(t*60)*0.12);
  for(const sx of [-1,1]){F(ctx,new Path2D(`M${sx*30} -78 A40 40 0 0 1 ${sx*80} -36 Z`.replace('A40 40 0 0 1',sx>0?'A40 40 0 0 1':'A40 40 0 0 0')),P.char,0);}
  ctx.strokeStyle=P.char;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-50,70);ctx.lineTo(-64,96);ctx.moveTo(50,70);ctx.lineTo(64,96);ctx.stroke();
  const b=new Path2D();b.arc(0,0,86,0,6.283);F(ctx,b,P.coral);const f=new Path2D();f.arc(0,0,66,0,6.283);F(ctx,f,P.white,2.5);
  ctx.strokeStyle=P.char;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-44);ctx.moveTo(0,0);ctx.lineTo(30,10);ctx.stroke();
  ctx.restore();
  if(ring>0){ctx.save();ctx.strokeStyle=P.char;ctx.lineWidth=5;ctx.lineCap='round';for(let i=0;i<3;i++){const a=-2.4+i*0.35,k=(t*4+i*0.3)%1;ctx.globalAlpha=1-k;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*(120+k*40)*s,y+Math.sin(a)*(120+k*40)*s);ctx.lineTo(x+Math.cos(a)*(150+k*40)*s,y+Math.sin(a)*(150+k*40)*s);ctx.stroke();
    const a2=-0.74-i*0.35;ctx.beginPath();ctx.moveTo(x+Math.cos(a2)*(120+k*40)*s,y+Math.sin(a2)*(120+k*40)*s);ctx.lineTo(x+Math.cos(a2)*(150+k*40)*s,y+Math.sin(a2)*(150+k*40)*s);ctx.stroke();}ctx.restore();}}
function speedLines(ctx,x,y,w,h,t,col=P.char,n=10,dir=-1){ctx.save();ctx.strokeStyle=col;ctx.lineCap='round';for(let i=0;i<n;i++){const yy=y+H.hash(i*3.1)*h;const ph=(t*3+H.hash(i))%1;const xx=x+dir*ph*w;const L=80+H.hash(i+7)*160;ctx.globalAlpha=Math.sin(ph*Math.PI);ctx.lineWidth=4+H.hash(i+2)*4;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-dir*L,yy);ctx.stroke();}ctx.restore();}

// =====================================================================
// 0  PROMISE  (0 - 3.0)
const k0=KF([[0,{x:780,y:890,s:1.05,nx:150,ny:-190,nB:-1,handN:1,fx:-30,fy:-140,fB:1,handF:0,lean:-0.03,head:-0.04,lx:1,ly:-0.45,brow:0.45,smile:0.35,lid:0.22}],
  [0.1,{nx:100,ny:-378},0.3],[1.5,{sq:0.06,ny:-345,head:0.02},0.2,'out'],
  [1.74,{sq:-0.05,ny:-395,nx:95,head:-0.12,brow:0.7,smile:0.62,hat:0.3,lid:0.08},0.24],[2.0,{hat:0},0.35,'bounce'],[2.05,{sq:0},0.3],
  [2.2,{lx:-0.7,ly:0.15,brow:-0.45,smile:0.1,head:0.07,lid:0.3,ny:-360},0.22]]);
shot(0,3.0,(ctx,t)=>{
  const z=1.03+0.07*H.tw(t,0,3,'inOut')+0.03*pk(t,1.74,0.4);
  ctx.save();cam(ctx,1020,540,z);bg(ctx,P.cream);
  F(ctx,blobP(1400,470,440,3,0.012),P.mustard,0);
  ctx.save();ctx.globalAlpha=0.22;rays(ctx,1400,470,1300,16,t*0.12,P.white);ctx.restore();
  dotsGrid(ctx,120,330,260,300,28,4,'rgba(46,123,119,0.5)');
  boomer(ctx,300,820,1.4,-0.2,P.coral,0);
  ground(ctx,850,P.teal,7);streak(ctx,-200,850,2400,300,0.35,2);
  const sw=Math.sin(t*2.2)*0.012;calTear(ctx,1410,450,1,0.04+sw,'1');
  // tally marks of previous promises
  const tt=W(0,'before');for(let i=0;i<6;i++){const tm=tt+i*0.07;const x=1300+i*30,y=650;if(i<5)brush(ctx,[[x,y],[x+6,y+80]],12,P.char,H.tw(t,tm,tm+0.08,'out'),i*5);else brush(ctx,[[1280,y+60],[1450,y+20]],12,P.coral,H.tw(t,tm,tm+0.12,'out'),40);}
  const p=pose(k0,t);man(ctx,p,t,1);
  ctx.restore();
  titleBanner(ctx,t,-1,2.75,'PART ONE','The Promise',330,140);
});
sfx(0.12,'whoosh');sfx(1.74,'pop');sfx(W(0,'before'),'scratch');

// 1  FIREWORKS  (3.0 - 5.75)
const k1=KF([[3.0,{x:760,y:930,s:1.08,lx:0.6,ly:-1,head:-0.14,smile:0.45,brow:0.2,nx:84,ny:-10,fx:-70,fy:-10,lid:0.1}],
  [3.36,{fx:-130,fy:-150,handF:1,smile:0.6,open:0.25},0.25],
  [4.4,{sq:0.09,nx:60,ny:-70,nB:1,head:0.05,ly:0,lx:-0.2,brow:0.7,smile:0.2,open:0,lid:0.2},0.2,'out'],
  [4.76,{sq:-0.06,nx:90,ny:-395,brow:0.8,smile:0.35,open:0.45,head:-0.1,teeth:1,hat:0.25},0.2],[5.05,{sq:0,hat:0},0.3,'bounce'],
  [5.2,{ny:-370,open:0.2},0.3]]);
function firework(ctx,t,t0,x,y,R,col,n=14){const k=H.seg(t,t0,t0+1.4);if(k<=0||k>=1)return;const e=H.ease.out(Math.min(1,k*1.6));ctx.save();ctx.globalAlpha=1-Math.pow(k,2);
  ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineCap='round';for(let i=0;i<n;i++){const a=i/n*6.283+t0;const r1=R*e,r0=R*Math.max(0,e-0.35);const c=Math.cos(a),s=Math.sin(a);
    ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x+c*r0,y+s*r0+k*k*40);ctx.lineTo(x+c*r1,y+s*r1+k*k*60);ctx.stroke();ctx.beginPath();ctx.arc(x+c*r1,y+s*r1+k*k*60,8,0,6.283);ctx.fill();}
  sparkle(ctx,x,y,R*0.25*(1-k),P.white);ctx.restore();}
shot(3.0,5.75,(ctx,t)=>{
  const z=H.lerp(1.22,1.0,H.tw(t,3.0,4.5,'inOut'))+0.04*pk(t,4.76,0.5);const sh=H.shake(t,4.76,0.45,16);
  ctx.save();cam(ctx,H.lerp(830,960,H.tw(t,3,4.5)),H.lerp(470,540,H.tw(t,3,4.5)),z,0,sh);bg(ctx,P.night);
  for(let i=0;i<40;i++){const x=H.hash(i)*2200-140,y=H.hash(i+50)*600-40;sparkle(ctx,x,y,6+H.hash(i+9)*8*(0.6+0.4*Math.sin(t*4+i)),P.cream,i);}
  F(ctx,blobP(1620,200,90,4,0.01),P.cream,0);F(ctx,blobP(1660,180,80,4,0.01),P.night,0);
  firework(ctx,t,3.06,1300,260,230,P.mustard);firework(ctx,t,3.5,520,200,170,P.coral,12);firework(ctx,t,4.0,1650,430,190,P.tealL,12);
  firework(ctx,t,4.76,1250,330,330,P.mustard,18);firework(ctx,t,4.85,1560,240,220,P.coral,14);firework(ctx,t,4.95,400,330,200,P.cream,12);
  // skyline
  const sk=[[0,640,180],[170,560,140],[300,700,200],[480,600,120],[590,520,160],[740,660,220],[950,580,140],[1080,500,170],[1240,640,200],[1430,560,150],[1570,680,190],[1750,540,200]];
  for(const [x,y,w] of sk){F(ctx,rrect(x-40,y,w,800,x,2),P.nightL,0);ctx.fillStyle=P.mustard;for(let yy=y+30;yy<900;yy+=60)for(let xx=x-20;xx<x+w-60;xx+=46){if(H.hash(xx*3+yy)>0.55)ctx.fillRect(xx,yy,18,26);}}
  ground(ctx,900,P.tealD,3);
  const p=pose(k1,t);man(ctx,p,t,2);
  ctx.restore();
  caption(ctx,'THIS YEAR,',1380,250,96,t,W(1,'this'),{fill:P.cream,plate:P.coral,seed:3});
  caption(ctx,'DIFFERENT!',1340,420,170,t,W(1,'different'),{fam:'Shrikhand',fill:P.mustard,plate:P.coral,seed:5,st:0.025,rot:-0.05});
});
sfx(3.06,'whoosh');sfx(3.1,'pop');sfx(4.76,'impact');

// 2  GYM  (5.75 - 8.3)
const k2=KF([[5.75,{x:700,y:900,s:1.05,nx:66,ny:-26,fx:-52,fy:-26,nB:1,fB:-1,lx:0.3,ly:0.8,smile:0.4,brow:0.3,lid:0.25}],
  [6.05,{drop:48,nH:0.75,nK:-1.25,fH:0.55,fK:-1.05,lean:0.18,ny:-10,fy:-10,sq:0.05,lid:0.45,brow:0.65,smile:-0.15},0.3,'out'],
  [6.62,{drop:0,nH:0.06,nK:0,fH:-0.06,fK:0,lean:-0.04,nx:58,ny:-388,fx:-44,fy:-388,sq:-0.04,lid:0.92,smile:-0.4,open:0.25,teeth:1,brow:0.85,ly:-0.5,trem:4},0.2],
  [7.19,{lid:0.1,smile:0.75,open:0.35,teeth:0,brow:0.2,lx:-0.5,ly:0,trem:0,sq:-0.02},0.2],
  [7.42,{ny:-398,fy:-398},0.15],[7.66,{ny:-380,fy:-380},0.15],[7.75,{ny:-400,fy:-400,head:-0.06},0.2]]);
shot(5.75,8.3,(ctx,t)=>{
  const sh=H.shake(t,6.62,0.35,14);ctx.save();cam(ctx,960,540,1.0+0.05*H.tw(t,5.75,8.3),0,sh);bg(ctx,P.mustard);
  F(ctx,roughPoly([[90,-50],[560,-50],[480,1200],[10,1200]],2,4),P.teal,0);streak(ctx,0,0,600,1080,0.4,4);
  F(ctx,blobP(1520,300,190,8,0.01),P.coral,0);dotsGrid(ctx,1180,560,600,260,34,5,'rgba(42,37,34,0.35)');
  ground(ctx,880,P.char,9);
  const p=pose(k2,t);const o=man(ctx,p,t,3);
  const a=toScene(o.F,0,12),b=toScene(o.N,0,12);barbell(ctx,a,b,150);handDot(ctx,a,14);handDot(ctx,b,15);
  ctx.restore();
  // badge
  const bk=H.pop(t,5.85,0.4);if(bk>0){ctx.save();ctx.translate(250,170);ctx.rotate(-0.12);ctx.scale(bk,bk);F(ctx,starP(0,0,120,104,24,t*0.2),P.coral,0);jtext(ctx,'No.',0,-38,40,{fill:P.cream,wt:'700',j:0});jtext(ctx,'1',0,22,110,{fam:'Shrikhand',fill:P.cream,plate:P.char,j:0});ctx.restore();}
  caption(ctx,'5',1440,330,300,t,W(2,'five'),{fam:'Shrikhand',fill:P.cream,plate:P.char,po:0.03});
  caption(ctx,'DAYS',1460,560,130,t,W(2,'days'),{fill:P.char,plate:P.coral,seed:2});
  caption(ctx,'A WEEK',1460,700,110,t,W(2,'week')-0.12,{fill:P.char,plate:P.coral,seed:7});
});
sfx(5.8,'swish');sfx(6.62,'impact');sfx(W(2,'five'),'pop');sfx(W(2,'week'),'pop');

// 3  BURGER (8.3 - 9.6)
const k3=KF([[8.3,{x:640,y:920,s:1.05,lean:-0.12,head:-0.18,nx:240,ny:-210,nB:-1,handN:1,fx:-90,fy:-40,lx:1,ly:0.1,smile:-0.55,brow:-0.3,lid:0.45,mw:0.8}],
  [8.8,{lean:-0.2,head:-0.26,nx:260,ny:-230,smile:-0.75,open:0.2,lid:0.6},0.15],
  [9.07,{lean:0.05,nx:250,ny:-150,head:0,smile:0.4,open:0,lid:0.2,brow:0.3},0.2]]);
shot(8.3,9.6,(ctx,t)=>{
  ctx.save();cam(ctx,960,540,1.04-0.04*H.tw(t,8.3,9.6),0,H.shake(t,W(3,'junk'),0.3,10));bg(ctx,P.cream);
  F(ctx,roughPoly([[-100,1000],[2100,200],[2100,1300],[-100,1300]],4,5),P.coral,0);streak(ctx,0,300,1920,800,0.35,9);
  dotsGrid(ctx,1250,120,520,200,30,4.5,'rgba(46,123,119,0.55)');
  const fl=H.seg(t,W(3,'food'),W(3,'food')+0.5);const bx=H.lerp(2200,1320,H.tw(t,8.3,8.55,'back'))+fl*fl*1400,by=560+Math.sin(t*6)*8-fl*700+fl*fl*200;
  burger(ctx,bx,by,1.05*(1-fl*0.4),fl*4+Math.sin(t*5)*0.04);
  const xk=H.tw(t,W(3,'junk'),W(3,'junk')+0.12,'out'),xk2=H.tw(t,W(3,'junk')+0.12,W(3,'junk')+0.24,'out');
  if(fl<0.2){ctx.save();ctx.globalAlpha=1-fl*5;brush(ctx,[[bx-200,by-200],[bx+200,by+170]],46,P.char,xk,3,14);brush(ctx,[[bx+200,by-200],[bx-200,by+170]],46,P.char,xk2,8,14);ctx.restore();}
  const p=pose(k3,t);man(ctx,p,t,4);
  ctx.restore();
  caption(ctx,'NO',560,150,120,t,W(3,'no'),{fill:P.char,plate:P.mustard});
  caption(ctx,'JUNK FOOD',1000,150,120,t,W(3,'junk'),{fill:P.coral,plate:P.char,seed:4});
});
sfx(8.32,'whoosh');sfx(W(3,'junk'),'swish');sfx(W(3,'food'),'boing');

// 4  BED + PHONE (9.6 - 13.0)
const k4=KF([[9.6,{x:760,y:930,s:1.0,nH:1.52,nK:0,fH:1.5,fK:0,lean:-0.32,shadow:0,nx:150,ny:-160,nB:-1,fx:-30,fy:-120,fB:1,lid:0.5,bags:0.9,lx:1,ly:0.9,smile:-0.1,brow:-0.15,head:0.3,blush:0.15,propN:'phone'}],
  [12.06,{nx:-30,ny:-330,nB:1,lean:-0.12,lid:0.2,brow:0.6,smile:-0.3,lx:1,ly:-0.6,head:-0.1},0.12,'out'],
  [12.2,{nx:190,ny:-320,propN:null,handN:1,smile:0.25,brow:0.2},0.12,'out'],
  [12.45,{lean:-1.05,nx:150,ny:-140,handN:0,lid:1,smile:0.3,head:0.2,bags:0.4,fx:-60,fy:-60},0.35,'bounce']]);
function bedRoom(ctx,t){bg(ctx,P.night);
  F(ctx,rrect(1120,180,420,380,5,3),P.nightL,0);F(ctx,blobP(1330,330,80,2,0.01),P.cream,0);F(ctx,blobP(1362,312,72,2,0.01),P.nightL,0);
  ctx.strokeStyle=P.night;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(1330,180);ctx.lineTo(1330,560);ctx.moveTo(1120,370);ctx.lineTo(1540,370);ctx.stroke();
  for(let i=0;i<6;i++)sparkle(ctx,1150+H.hash(i)*360,200+H.hash(i+4)*340,8+4*Math.sin(t*3+i),P.cream,i);
  // lamp
  ctx.strokeStyle=P.char;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(1780,440);ctx.lineTo(1760,800);ctx.stroke();F(ctx,new Path2D('M1720 440 L1840 440 L1810 340 L1750 340Z'),P.mustD,0);
  F(ctx,rrect(300,520,90,330,1,2),P.mustD,0); // headboard
}
shot(9.6,13.0,(ctx,t)=>{
  const ins=t>=11.55&&t<12.06;
  if(ins){ // insert: the phone, 2:00
    const k=H.seg(t,11.55,12.06);ctx.save();cam(ctx,960,540,1.0+0.06*k,-0.04);bg(ctx,P.night);glow(ctx,960,540,800,0.35);
    ctx.save();ctx.translate(960,560);ctx.rotate(0.06);F(ctx,roundRectP(-300,-520,600,1060,70),P.char,0);
    F(ctx,roundRectP(-262,-470,524,960,30),P.tealL,0,c=>{ht(c,0.12,true);c.fillRect(-300,-500,600,1000);c.globalAlpha=1;
      for(let i=0;i<6;i++){const y=140+i*140-((t*700)%140);c.fillStyle=P.white;c.globalAlpha=0.8;c.beginPath();c.roundRect(-220,y,440,110,14);c.fill();c.globalAlpha=1;c.fillStyle=P.coral;c.fillRect(-200,y+18,70,70);c.fillStyle=P.char2;c.fillRect(-110,y+26,250,14);c.fillRect(-110,y+56,170,14);}});
    ctx.fillStyle=P.char;ctx.fillRect(-60,-500,120,14);
    jtext(ctx,'2:00',0,-200,250,{fill:P.char,plate:P.coral,po:0.03,j:0,t,t0:11.6,st:0.03,pd:0.25});
    jtext(ctx,'AM',0,-40,72,{fill:P.char,sp:0.2,j:0});ctx.restore();ctx.restore();return;}
  const z=t<11.55?H.lerp(1.3,1.5,H.tw(t,9.6,11.55,'inOut')):H.lerp(1.4,1.2,H.tw(t,12.06,12.6,'out'));
  ctx.save();cam(ctx,t<11.55?H.lerp(900,860,H.tw(t,9.6,11.55)):900,t<11.55?H.lerp(560,520,H.tw(t,9.6,11.55)):560,z);bedRoom(ctx,t);
  F(ctx,new Path2D('M380 640 Q380 600 440 600 L700 610 Q760 615 740 700 L380 720Z'),P.cream,1); // pillow
  const p=pose(k4,t,(p,tq)=>{const o={};if(p.propN==='phone'){o.propN=phoneProp(1,-0.5);o.ny=p.ny+Math.sin(tq*12)*4;o.glow=1;}else o.propN=null;return o;});
  const o=man(ctx,p,t,5);
  // mattress + blanket over legs
  F(ctx,rrect(330,820,1000,70,3,2),P.white,1);
  F(ctx,new Path2D('M690 860 Q700 640 820 650 Q1000 640 1120 660 Q1230 670 1240 720 L1260 860Z'),P.coral,1,c=>{c.strokeStyle=P.coralD;c.lineWidth=8;for(let i=0;i<6;i++){c.beginPath();c.moveTo(720+i*95,650);c.lineTo(700+i*95,880);c.stroke();}ht(c,0.25);c.fillRect(600,800,800,100);c.globalAlpha=1;});
  if(p.glow){const [hx,hy]=toScene(o.N,0,0);glow(ctx,hx-10,hy-30,320,0.55);}
  // thrown phone
  const tk=H.seg(t,12.2,12.85);if(tk>0&&tk<1){ctx.save();ctx.translate(H.lerp(900,2150,tk),360-900*tk+1100*tk*tk);ctx.rotate(tk*14);F(ctx,roundRectP(-22,-40,44,80,8),P.char,0);ctx.fillStyle=P.tealL;ctx.fillRect(-16,-32,32,62);ctx.restore();}
  if(t>12.5){for(let i=0;i<3;i++){const k=((t-12.5)*0.9+i*0.33)%1;jtext(ctx,'z',560+k*120+i*10,420-k*160,40+k*40,{fam:'Shrikhand',fill:P.cream,j:0});}}
  ctx.restore();
  if(t<11.55){const lk=H.pop(t,W(4,'scrolling'),0.4);if(lk>0){ctx.save();ctx.globalAlpha=lk;ctx.strokeStyle=P.cream;ctx.lineWidth=3;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(560,300);ctx.lineTo(830,410);ctx.stroke();ctx.setLineDash([]);
    jtext(ctx,'FIG. 3',330,190,44,{fill:P.mustard,wt:'700',sp:0.15,j:0});jtext(ctx,'POCKET TELEPHONE',330,252,56,{fill:P.cream,wt:'800',sp:0.06,j:0.02,t,t0:W(4,'scrolling'),st:0.02});ctx.restore();}}
  if(t>=12.06)caption(ctx,'2:00 AM',1480,880,110,t,12.06,{fill:P.cream,plate:P.coral,rot:-0.04,j:0.04});
});
sfx(W(4,'scrolling'),'click');sfx(11.55,'tick');sfx(12.2,'whoosh');sfx(12.5,'thud');

// 5  WEEK ONE (13.0 - 15.75)
const k5=KF([[13.0,{x:260,y:960,s:0.95,walk:1,wf:1.9,lx:0.8,ly:-0.2,smile:0.65,lid:0.25,brow:0.2,head:-0.06}],
  [13.0,{x:1220},1.6,'lin'],[14.58,{walk:0,nx:110,ny:-330,nB:-1,handN:3,lx:-0.6,ly:0,smile:0.85,open:0.3,teeth:1,wink:0,brow:0.35},0.25],
  [15.09,{wink:1,ny:-350,head:-0.08},0.15]]);
shot(13.0,15.75,(ctx,t)=>{
  const p=pose(k5,t);const cx=H.clamp(p.x+200,900,1100);
  ctx.save();cam(ctx,cx,540,1.0);bg(ctx,P.cream);
  F(ctx,rrect(-200,90,2400,420,3,4),P.mustard,0);streak(ctx,-200,90,2400,420,0.4,5);
  jtext(ctx,'WEEK ONE',960,175,110,{fam:'Shrikhand',fill:P.char,plate:P.cream,po:0.04,t,t0:13.06,st:0.04});
  const days='MTWTFSS';const cw=170;
  for(let i=0;i<7;i++){const x=960+(i-3)*(cw+20);const k=H.pop(t,13.06+i*0.05,0.3);ctx.save();ctx.translate(x,370);ctx.scale(k,k);ctx.rotate((H.hash(i)-0.5)*0.06);
    F(ctx,rrect(-cw/2,-90,cw,180,i,2),P.white,3);jtext(ctx,days[i],-cw/2+28,-58,34,{fill:P.char2,wt:'700',j:0});
    const tk=13.35+i*0.25;const c=H.tw(t,tk,tk+0.12,'out');if(c>0){brush(ctx,[[-40,6],[-10,40],[52,-46]],22,P.coral,c,i*3,9);}
    ctx.restore();}
  ground(ctx,960,P.teal,2);
  man(ctx,p,t,6);
  if(t>15.09){const k=H.pop(t,15.09,0.35);const [hx,hy]=[p.x+150,p.y-640];sparkle(ctx,hx,hy,70*k*(1-0.2*Math.sin(t*10)),P.mustard,t);}
  ctx.restore();
  caption(ctx,'IT WORKS!',1500,860,96,t,W(5,'works')-0.05,{fill:P.cream,plate:P.char,rot:-0.06});
});
for(let i=0;i<7;i++)sfx(13.35+i*0.25,'tick');sfx(15.09,'ding');

// 6  THREE HITS (15.75 - 20.3) and the turn (20.3 - 22.85)
const k6a=KF([[15.75,{x:960,y:1400,s:1.05,nx:150,ny:-420,fx:-130,fy:-420,nB:-1,fB:1,handN:1,handF:1,lid:0.9,smile:0.7,open:0.3,brow:0.3,shadow:0}],
  [15.84,{y:930,shadow:1},0.3,'back'],[16.45,{lid:0.05,open:0.5,lx:-0.6,brow:0.5,sq:-0.04},0.15],[16.7,{sq:0},0.2]]);
const k6b=KF([[17.2,{x:900,y:930,s:1.08,fx:30,fy:-118,fB:1,handF:0,nx:70,ny:-115,nB:1,propN:'fork',lx:0.8,ly:0.7,smile:0.4,lid:0.25}],
  [17.4,{nx:62,ny:-238,ly:-0.1,open:0.55,lid:0.1},0.18],[17.62,{open:0,smile:0.6,lid:0.6},0.1,'out'],[17.75,{open:0.15},0.08,'out'],[17.83,{open:0},0.08,'out'],[17.91,{open:0.15},0.08,'out'],
  [17.95,{nx:70,ny:-118,lid:0.25,ly:0.7,lx:0.8},0.18],[18.2,{nx:62,ny:-238,ly:-0.1,open:0.55,lid:0.1},0.15],[18.38,{open:0,smile:0.8,lid:0.7,lx:-0.6,ly:0},0.1,'out']]);
const k6c=KF([[18.6,{x:880,y:930,s:1.08,walk:1.2,wf:3.2,lean:0.18,nx:120,ny:-160,fx:-120,fy:-170,nB:-1,fB:1,lx:1,smile:0.6,lid:0.2,brow:0.6}],
  [19.0,{walk:0,lean:-0.04,sq:-0.06,head:-0.16,nx:62,ny:-42,nB:1,fx:-58,fy:-42,fB:-1,lx:-0.4,ly:-0.1,smile:0.75,brow:0.45,lid:0.22},0.25],
  [20.64,{lx:-1,ly:0.2,smile:0,brow:-0.3,lid:0.05,head:-0.05,sq:-0.02},0.14],[21.1,{sweat:1,smile:-0.25},0.2],
  [22.41,{nx:84,ny:-4,nB:1,fx:-70,fy:-6,lean:0.14,sq:0.07,head:0.28,smile:-0.5,brow:-0.6,lid:0.4,ly:0.6,lx:0.3,hatDown:0.3},0.4,'out']]);
shot(15.75,17.2,(ctx,t)=>{
  ctx.save();cam(ctx,960,540,1.0+0.04*H.tw(t,15.75,17.2));bg(ctx,P.coral);
  const sun=H.lerp(1100,640,H.tw(t,15.75,16.6,'out'));ctx.save();ctx.globalAlpha=0.35;rays(ctx,960,sun,1600,18,t*0.25,P.mustard);ctx.restore();
  F(ctx,blobP(960,sun,300,1,0.01),P.mustard,0);ground(ctx,800,P.teal,4);streak(ctx,-100,800,2200,300,0.4,6);
  clockBell(ctx,380,700,1.05,t,t<16.9?1:0);
  const p=pose(k6a,t);man(ctx,p,t,7);ctx.restore();
  caption(ctx,'UP EARLY!',1450,200,110,t,W(6,'early')-0.1,{fill:P.cream,plate:P.char});
});
shot(17.2,18.6,(ctx,t)=>{
  ctx.save();cam(ctx,960,500,1.08);bg(ctx,P.teal);
  F(ctx,kidney(1480,300,1.6,0.2),P.tealD,0);boomer(ctx,380,260,1.6,0.3,P.mustard,0);boomer(ctx,1600,820,1.2,-0.4,P.cream,0);dotsGrid(ctx,200,600,300,300,30,4,'rgba(243,233,210,0.5)');
  ground(ctx,930,P.tealD,5);
  const p=pose(k6b,t,(p)=>({propN:forkProp(p.ny<-200&&p.open<0.2?0:1)}));const o=man(ctx,p,t,8);
  const b=toScene(o.F,0,10);ctx.save();ctx.translate(b[0]+10,b[1]-6);F(ctx,new Path2D('M-30 -22 Q-60 -60 -20 -50 Q-10 -80 20 -56 Q50 -76 56 -40 Q80 -40 66 -22Z'),P.tealL,2.5);
  F(ctx,new Path2D('M-80 -24 L80 -24 Q76 40 0 44 Q-76 40 -80 -24Z'),P.mustard,1,c=>{c.fillStyle=P.coral;c.fillRect(-90,-12,180,10);});ctx.restore();handDot(ctx,b,14);
  ctx.restore();
  caption(ctx,'EATING CLEAN',1380,180,100,t,W(6,'eating'),{fill:P.cream,plate:P.char});
});
function heroBG(ctx,t){const dr=H.tw(t,20.4,22.0,'inOut');const rot=Math.min(t,20.5)*0.35;
  bg(ctx,lerpC(P.mustard,'#9FA48F',dr));ctx.save();ctx.globalAlpha=0.5*(1-dr*0.6);rays(ctx,960,560,1700,22,rot,lerpC(P.coral,'#7D8C84',dr));ctx.restore();
  F(ctx,blobP(960,560,260,5,0.01),lerpC(P.cream,'#C9C3AE',dr),0);ground(ctx,920,lerpC(P.char,P.char2,dr),6);}
shot(18.6,22.85,(ctx,t)=>{
  const z=t<20.3?1.0+0.05*H.tw(t,18.9,19.4,'back'):H.lerp(1.05,1.2,H.tw(t,20.6,22.8,'inOut'));
  ctx.save();cam(ctx,960,H.lerp(540,500,H.tw(t,20.6,22.8)),z,H.lerp(0.03,0,H.tw(t,20.4,21))*(t>19?1:0),H.shake(t,19.0,0.3,10));heroBG(ctx,t);
  if(t<19.1)speedLines(ctx,1900,200,2400,600,t,P.cream,12,-1);
  const p=pose(k6c,t);man(ctx,p,t,9);
  // week two page drops
  const dk=H.tw(t,W(7,'second'),W(7,'second')+0.5,'bounce');if(dk>0){calTear(ctx,1450,H.lerp(-400,380,dk),0.62,0.08,'2',{month:'WEEK',head:P.teal,ns:300});}
  ctx.restore();
  caption(ctx,'UNSTOPPABLE!',960,190,150,t,W(6,'unstoppable'),{fam:'Shrikhand',fill:P.cream,plate:P.coral,st:0.04,fall:W(7,'then'),seed:6});
});
sfx(15.84,'ding');sfx(16.0,'boing');sfx(17.2,'swish');sfx(17.62,'click');sfx(18.6,'swish');sfx(19.0,'impact');sfx(W(7,'then'),'scratch');sfx(W(7,'second')+0.12,'thud');

// 7  COUCH: it all quietly falls apart (22.85 - 26.3)
const k7=KF([[22.85,{x:1000,y:950,s:1.0,lean:0.1,sq:0.04,head:0.2,smile:-0.4,brow:-0.5,lid:0.4,lx:0.5,ly:0.5,shadow:0,hatDown:0.2}],
  [22.9,{drop:110,nH:1.42,nK:-1.42,fH:1.38,fK:-1.36,lean:-0.05,sq:0.14},0.18,'in'],[23.08,{sq:0},0.3,'back'],
  [23.4,{nx:150,ny:-160,nB:-1,propN:'phone',head:0.3,lx:1,ly:0.9,lid:0.5,smile:-0.15,bags:0.6},0.25],
  [24.2,{drop:150,lean:-0.38,nH:1.25,nK:-1.0,fH:1.2,fK:-0.95,head:0.15,x:960},1.4,'inOut'],
  [W(7,'falls'),{hatDown:1,smile:-0.35},0.3,'bounce']]);
const PLAN=[['dumb'],['burger'],['phone']];
shot(22.85,26.3,(ctx,t)=>{
  ctx.save();cam(ctx,960,540,H.lerp(1.0,1.08,H.tw(t,22.85,26.3)));bg(ctx,P.tealD);
  F(ctx,rrect(-300,-200,800,1300,2,3),'#24605E',0);dotsGrid(ctx,1450,120,400,300,30,4,'rgba(243,233,210,0.25)');
  ground(ctx,950,P.char,8);
  // the plan, falling apart
  ctx.save();const tilt=H.tw(t,W(7,'apart'),W(7,'apart')+0.5,'bounce')*0.25;ctx.translate(420,140);ctx.rotate(tilt);ctx.translate(-420,-140);
  F(ctx,rrect(260,130,330,420,3,2),P.cream,4);jtext(ctx,'THE PLAN',425,180,48,{fill:P.char,j:0.03});
  ctx.fillStyle=P.char;ctx.beginPath();ctx.arc(420,140,8,0,6.283);ctx.fill();
  const drops=[W(7,'falls'),W(7,'falls')+0.22,W(7,'apart')];
  for(let i=0;i<3;i++){const d=H.seg(t,drops[i],drops[i]+0.5);const y=250+i*100+d*d*700,r=d*2*(i%2?1:-1);ctx.save();ctx.translate(425,y);ctx.rotate(r);
    F(ctx,rrect(-130,-38,260,76,i+4,2),[P.mustard,P.coral,P.tealL][i],2.5);jtext(ctx,['GYM ×5','NO JUNK','NO PHONE'][i],0,0,36,{fill:P.char,j:0});ctx.restore();}
  ctx.restore();
  // dumbbell w/ cobweb
  ctx.save();ctx.translate(1420,920);F(ctx,roundRectP(-90,-8,180,16,6),P.char,0);for(const x of [-90,70])F(ctx,roundRectP(x,-40,20,80,6),P.coral,3);
  ctx.strokeStyle='rgba(243,233,210,0.7)';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<5;i++){ctx.moveTo(70,-40);ctx.lineTo(70+Math.cos(-1.6+i*0.3)*60,-40+Math.sin(-1.6+i*0.3)*60);}for(const r of [20,40]){ctx.moveTo(70+r*Math.cos(-1.6),-40+r*Math.sin(-1.6));for(let i=1;i<5;i++)ctx.lineTo(70+Math.cos(-1.6+i*0.3)*r,-40+Math.sin(-1.6+i*0.3)*r);}ctx.stroke();ctx.restore();
  couch(ctx,960,860,1.0);
  // pizza box
  ctx.save();ctx.translate(760,842);ctx.rotate(-0.04);F(ctx,new Path2D('M-110 -110 L110 -110 L120 -10 L-120 -10Z'),P.white,3,c=>{c.fillStyle=P.mustard;c.beginPath();c.moveTo(0,-60);c.arc(0,-60,80,0.2,2*Math.PI-0.9);c.closePath();c.fill();c.fillStyle=P.coral;for(const [x,y] of [[-30,-80],[20,-40],[-40,-30],[30,-90]]){c.beginPath();c.arc(x,y,10,0,6.283);c.fill();}});
  F(ctx,new Path2D('M-120 -10 L120 -10 L124 18 L-124 18Z'),P.mustD,3);jtext(ctx,'PIZZA',0,4,26,{fill:P.cream,j:0,sp:0.2});ctx.restore();
  const p=pose(k7,t,(p,tq)=>p.propN==='phone'?{propN:phoneProp(1,-0.4),ny:p.ny+Math.sin(tq*10)*3,glow:1}:{propN:null});const o=man(ctx,p,t,10);
  if(p.glow){const [hx,hy]=toScene(o.N,0,0);glow(ctx,hx-20,hy-30,300,0.5);}
  ctx.restore();
});
sfx(23.0,'thud');sfx(24.3,'slidedown');sfx(W(7,'falls'),'paper');sfx(W(7,'apart'),'thud');

// 8  NOT ALONE (26.3 - 27.85)
shot(26.3,27.85,(ctx,t)=>{
  const k=H.tw(t,26.32,27.3,'inOut');const z=Math.exp(H.lerp(Math.log(5.2),0,k));const tx=H.lerp(960,960,k),ty=H.lerp(640,600,k);
  ctx.save();cam(ctx,tx,ty,z);bg(ctx,P.night);
  for(let i=0;i<30;i++)sparkle(ctx,H.hash(i)*1920,H.hash(i+30)*260,5+H.hash(i+3)*6,P.cream,i);
  F(ctx,rrect(140,300,1640,900,3,3),P.mustard,0);streak(ctx,140,300,1640,780,0.4,7);
  const cols=5,rows=3,ww=280,wh=190;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=960+(c-2)*(ww+40),y=400+r*(wh+60)+wh/2;const id=r*cols+c;
    F(ctx,rrect(x-ww/2-10,y-wh/2-10,ww+20,wh+20,id,1),P.char,0);
    ctx.save();ctx.beginPath();ctx.rect(x-ww/2,y-wh/2,ww,wh);ctx.clip();ctx.fillStyle=[P.tealD,P.nightL,'#24605E'][id%3];ctx.fillRect(x-ww/2,y-wh/2,ww,wh);
    couch(ctx,x,y+wh/2-40,0.3,[P.coral,P.teal,P.mustD][(id+1)%3]);
    const tq=M.Q(t);const pp=Object.assign({},M.BASE,{x:x+(id%2?10:-10),y:y+wh/2+5,s:0.3,face:id%4===1?-1:1,drop:110,nH:1.3,nK:-1.1,fH:1.25,fK:-1.05,lean:-0.3,nx:150,ny:-160+Math.sin(tq*10+id)*4,nB:-1,head:0.3,ly:0.9,
      propN:phoneProp(1,-0.4),lid:0.5,smile:-0.3,brow:-0.4,lx:1,ly:0.3,shadow:0,sw:[P.teal,P.coral,P.mustard,P.tealL][id%4],hatOn:id%3!==1});
    const o=man(ctx,pp,t+id*0.7,id+20);const [hx,hy]=toScene(o.N,0,0);glow(ctx,hx-6,hy-10,90,0.5);ctx.restore();}
  ctx.restore();
  caption(ctx,'NOT ALONE.',960,150,130,t,W(8,'not'),{fam:'Shrikhand',fill:P.cream,plate:P.coral});
});
sfx(26.35,'whoosh');sfx(W(8,'not'),'pop');

// 9  STRAVA (27.85 - 36.2)
const k9=KF([[27.85,{x:520,y:960,s:1.02,fx:-40,fy:-24,fB:-1,handN:0,nx:150,ny:-290,nB:-1,lx:1,ly:-0.3,smile:0.4,brow:0.4,lid:0.2,propN:'ptr'}],
  [W(9,'strava')-0.1,{nx:190,ny:-330,lean:0.06},0.15,'out'],[W(9,'strava')+0.15,{nx:170,ny:-300,lean:0},0.2],
  [W(9,'thirty'),{lean:-0.14,lid:0,open:0.55,smile:0,mw:0.7,brow:0,browH:1.2,hat:0.5,lx:1,ly:0},0.2],[W(9,'thirty')+0.35,{hat:0},0.35,'bounce'],
  [W(9,'workouts'),{lean:0,browH:0.3,open:0.3,smile:0.5,mw:1,lx:-0.6,brow:0.3},0.2]]);
function fmt(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}
shot(27.85,32.3,(ctx,t)=>{
  ctx.save();cam(ctx,1000,540,H.lerp(1.04,1.0,H.tw(t,27.85,29))+0.03*pk(t,W(9,'thirty'),0.5));bg(ctx,P.cream);
  F(ctx,rrect(820,60,1100,960,5,4),P.teal,0);streak(ctx,820,60,1100,960,0.4,2);dotsGrid(ctx,60,120,320,260,32,5,'rgba(226,101,75,0.45)');
  ground(ctx,960,P.mustard,3);
  // giant pocket telephone
  ctx.save();ctx.translate(1340,530);ctx.rotate(0.03);F(ctx,roundRectP(-340,-470,680,940,80),P.char,0);
  F(ctx,roundRectP(-305,-410,610,830,30),P.white,0,c=>{ht(c,0.08);c.fillRect(100,-420,300,900);c.globalAlpha=1;});
  ctx.fillStyle=P.char2;ctx.beginPath();ctx.roundRect(-70,-446,140,14,7);ctx.fill();
  const sk=H.pop(t,W(9,'strava'),0.35);F(ctx,new Path2D('M-305 -380 Q-305 -410 -275 -410 L275 -410 Q305 -410 305 -380 L305 -270 L-305 -270Z'),P.coral,0);
  if(sk>0)jtext(ctx,'STRAVA',0,-340,92,{fill:P.white,sc:sk,sp:0.08,j:0.02,plate:P.coralD});
  const ck=H.tw(t,W(9,'thirty'),W(9,'workouts'),'out');if(t>=W(9,'thirty')-0.1){const v=fmt(31000000*ck)+(ck>=1?'+':'');ctx.save();const ws=1+0.15*pk(t,W(9,'workouts')-0.05,0.3);ctx.scale(ws,ws);
    ctx.font='900 98px "Jost"';const wd=ctx.measureText('31,000,000+').width;const sz=Math.min(98,98*560/wd);jtext(ctx,v,0,-90,sz,{fill:P.char,plate:P.mustard,po:0.04,j:0});ctx.restore();}
  if(t>=W(9,'workouts'))jtext(ctx,'WORKOUTS',0,60,104,{fam:'Shrikhand',fill:P.coral,plate:P.char,po:0.035,t,t0:W(9,'workouts'),st:0.03});
  // little runner bars
  for(let i=0;i<3;i++){const y=200+i*70;ctx.fillStyle=[P.tealL,P.mustard,P.salmon][i];ctx.beginPath();ctx.roundRect(-250,y,500*H.tw(t,28.3+i*0.2,29+i*0.2,'out'),44,10);ctx.fill();}
  ctx.restore();
  const p=pose(k9,t,()=>({propN:pointerProp(280)}));const o=man(ctx,p,t,11);
  const tp=toScene(o.N,0,280);const tk=H.seg(t,W(9,'strava'),W(9,'strava')+0.5);if(tk>0&&tk<1){ctx.strokeStyle=P.coral;ctx.lineWidth=5;ctx.globalAlpha=1-tk;ctx.beginPath();ctx.arc(tp[0],tp[1],20+tk*70,0,6.283);ctx.stroke();ctx.globalAlpha=1;}
  ctx.restore();
});
// chart
const DROP=16;const val=d=>d<DROP?0.8+0.07*Math.sin(d*1.3)+0.04*Math.sin(d*3.1):d===DROP?0.16:0.5+0.05*Math.sin(d*1.7);
const CH={x0:780,x1:1760,y0:830,h:560};const cpt=d=>[CH.x0+(d-1)/30*(CH.x1-CH.x0),CH.y0-val(d)*CH.h];
const tD=W(9,'drops');
function chartHead(t){ // revealed position in days (float)
  if(t<32.6)return 1;if(t<tD-0.05)return H.lerp(1,DROP-1,H.tw(t,32.6,tD-0.05,'inOut'));if(t<tD+0.12)return H.lerp(DROP-1,DROP,H.seg(t,tD-0.05,tD+0.12));return H.lerp(DROP,31,H.tw(t,tD+0.4,35.95,'inOut'));}
const k9b=KF([[32.3,{x:560,y:980,s:0.92,fx:-40,fy:-24,fB:-1,nx:150,ny:-290,nB:-1,lx:1,ly:-0.3,smile:0.4,brow:0.3,lid:0.2}],
  [33.0,{x:900,walk:0.8,wf:1.6},1.3,'inOut'],[34.2,{walk:0},0.2],
  [tD,{lean:-0.16,lid:0,open:0.6,smile:-0.1,mw:0.7,browH:1.2,brow:-0.2,hat:0.55,sq:-0.04},0.15],[tD+0.3,{hat:0,sq:0},0.4,'bounce'],
  [W(9,'hardest'),{lx:-0.8,ly:0.1,open:0.3,brow:-0.6,browH:0.6,sweat:1,lean:-0.08},0.2]]);
shot(32.3,36.2,(ctx,t)=>{
  const sh=H.shake(t,tD+0.1,0.45,16);ctx.save();cam(ctx,1060,540,H.lerp(0.98,1.04,H.tw(t,32.3,36.2)),0,sh);bg(ctx,P.teal);
  F(ctx,kidney(300,240,1.5,0.3),P.tealD,0);dotsGrid(ctx,80,600,300,300,30,4,'rgba(243,233,210,0.3)');
  F(ctx,rrect(680,110,1180,800,6,3),P.cream,5);ctx.strokeStyle=P.char;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(CH.x0-20,CH.y0);ctx.lineTo(CH.x1+30,CH.y0);ctx.moveTo(CH.x0-20,CH.y0);ctx.lineTo(CH.x0-20,CH.y0-CH.h-30);ctx.stroke();
  jtext(ctx,'JANUARY',1270,175,74,{fam:'Shrikhand',fill:P.char,plate:P.mustard,j:0.04});
  for(const d of [1,15,31]){const [x]=cpt(d);jtext(ctx,''+d,x,CH.y0+36,36,{fill:P.char2,wt:'700',j:0});}
  const hd=chartHead(t);const pts=[];for(let d=1;d<=Math.floor(hd);d++)pts.push(cpt(d));
  if(hd%1>0&&hd<31){const a=cpt(Math.floor(hd)),b=cpt(Math.floor(hd)+1),f=hd%1;pts.push([H.lerp(a[0],b[0],f),H.lerp(a[1],b[1],f)]);}
  // area halftone
  if(pts.length>1){const ar=new Path2D();ar.moveTo(pts[0][0],CH.y0);for(const q of pts)ar.lineTo(q[0],q[1]);ar.lineTo(pts[pts.length-1][0],CH.y0);ar.closePath();ctx.save();ctx.fillStyle='rgba(228,169,58,0.35)';ctx.fill(ar);ht(ctx,0.25);ctx.fill(ar);ctx.restore();
    brush(ctx,pts,14,P.char,1,3,7);}
  for(let d=1;d<=Math.floor(hd);d++){const q=cpt(d);ctx.fillStyle=d===DROP?P.coral:P.char;ctx.beginPath();ctx.arc(q[0],q[1],d===DROP?14:6,0,6.283);ctx.fill();}
  if(t>tD){const q=cpt(DROP);const k=H.pop(t,tD,0.3);ctx.save();ctx.translate(q[0],q[1]-170);ctx.scale(k,k);F(ctx,new Path2D('M-34 -70 L34 -70 L34 10 L64 10 L0 90 L-64 10 L-34 10Z'),P.coral,4);ctx.restore();
    ctx.save();ctx.globalAlpha=1-H.seg(t,tD,tD+0.6);atom(ctx,q[0],q[1],60+90*H.seg(t,tD,tD+0.6),12,0,P.coral,1,5);ctx.restore();}
  // pointer follows the line head
  const head=pts.length?pts[pts.length-1]:cpt(1);
  const p=pose(k9b,t,(p)=>{const L=w2l(p,head[0],head[1]);const S=[70,-192];const dx=L[0]-S[0],dy=L[1]-S[1];const d=Math.hypot(dx,dy);const r=Math.max(60,Math.min(185,d-262));return {nx:S[0]+dx/d*r,ny:S[1]+dy/d*r,propN:pointerProp(262)};});
  man(ctx,p,t,12);
  ctx.restore();
});
sfx(27.9,'swish');sfx(W(9,'strava'),'click');sfx(W(9,'thirty'),'riser');sfx(W(9,'workouts'),'cash');sfx(32.3,'whoosh');sfx(tD,'slidedown');sfx(tD+0.12,'impact');

// 10  QUITTER'S DAY (36.2 - 38.3)
const tQ=W(10,'quitter');
const k10=KF([[36.2,{x:620,y:965,s:0.95,lx:-0.3,ly:-1,head:-0.15,smile:-0.2,brow:-0.5,lid:0,open:0.15,mw:0.6,shadow:1}],
  [tQ,{browH:1.5,open:0.5,lx:0.2,ly:-0.8,hat:0.5,brow:-0.2},0.15],[tQ+0.2,{rot:1.5,nx:150,ny:-380,nB:-1,fx:60,fy:-380,fB:1,hat:0,hatR:0.2,shadow:0,lid:1,open:0,smile:-0.4},0.55,'bounce'],
  [tQ+0.75,{propN:'flag',handN:0},0.1]]);
shot(36.2,38.3,(ctx,t)=>{
  const on=t>=tQ;const sh=H.shake(t,tQ,0.5,24);const sh2=H.shake(t,tQ+0.55,0.3,10);
  ctx.save();cam(ctx,960,540,on?1+0.25*(1-H.tw(t,tQ,tQ+0.3,'out'))+0.04*H.tw(t,tQ,38.3):H.lerp(1.15,1.25,H.seg(t,36.2,tQ)),on?-0.03:0,[sh[0]+sh2[0],sh[1]+sh2[1]]);
  if(!on){bg(ctx,P.char);ctx.save();ctx.globalAlpha=0.25;rays(ctx,960,-200,1600,14,0,P.cream);ctx.restore();ground(ctx,1000,P.char2,3);
    jtext(ctx,'THEY CALLED IT...',960,300,80,{fill:P.cream,wt:'700',sp:0.1,j:0.03,t,t0:W(10,'they'),st:0.03});}
  else{bg(ctx,P.coral);ctx.save();ctx.globalAlpha=0.5;rays(ctx,960,420,1800,24,t*0.15,P.mustard);ctx.restore();
    F(ctx,starP(960,420,560,470,28,t*0.1),P.cream,0);F(ctx,starP(960,420,470,430,28,-t*0.1),P.mustard,0);ground(ctx,960,P.teal,5);streak(ctx,-200,960,2400,200,0.4,3);}
  const p=pose(k10,t,(p,tq)=>({propN:p.propN==='flag'?flagProp(tq):null}));man(ctx,p,t,13);
  ctx.restore();
  if(on){const k=H.ease.out(H.seg(t,tQ,tQ+0.25));const sc=H.lerp(2.6,1,k);ctx.save();ctx.translate(960,420);ctx.rotate(-0.06);ctx.scale(sc,sc);ctx.globalAlpha=H.clamp(k*3);
    jtext(ctx,"QUITTER'S",0,-90,210,{fam:'Shrikhand',fill:P.cream,plate:P.char,po:0.03,j:0.05,seed:2});
    jtext(ctx,'DAY',0,130,260,{fam:'Shrikhand',fill:P.coral,plate:P.char,stroke:P.cream,sw:16,po:0.03,j:0.05,seed:8});ctx.restore();}
});
sfx(36.33,'riser');sfx(tQ,'impact');sfx(tQ+0.6,'thud');sfx(tQ+0.85,'boing');

// 11  MID-JANUARY across years (38.3 - 42.7)
const YEARS=[[2019,2],[2020,3],[2021,5],[2022,6],[2023,0],[2024,1]];const FL=[W(11,'year'),W(11,'after'),W(11,'year')+0.7,W(11,'year')+1.0,W(11,'year')+1.25];
const k11=KF([[38.3,{x:300,y:980,s:0.92,lx:1,ly:-0.3,smile:0.3,brow:0.2,nx:84,ny:-4,fx:-70,fy:-6}],
  [W(11,'middle')-0.1,{nx:220,ny:-260,nB:-1,handN:1,lean:0.05,smile:0.45,brow:0.4},0.25],
  [W(11,'year'),{nx:34,ny:-108,nB:1,handN:0,fx:-30,fy:-112,fB:-1,lean:-0.03,lx:-0.5,ly:0.1,smile:-0.25,brow:-0.35,lid:0.45,head:0.05},0.25],
  [W(11,'year')+0.5,{head:-0.05},0.15],[W(11,'year')+0.75,{head:0.06},0.15],[W(11,'year')+1.0,{head:-0.04},0.15]]);
function calPage(ctx,yi,circ,t){const [yr,st]=YEARS[yi];F(ctx,rrect(-480,-380,960,760,yi,2),P.white,4);F(ctx,rrect(-480,-380,960,140,yi+3,2),P.coral,0);
  jtext(ctx,'JANUARY '+yr,0,-310,78,{fill:P.white,sp:0.06,j:0.02,seed:yi});
  const cw=128,chh=96;jtext(ctx,'S M T W T F S',0,-205,30,{fill:P.char2,wt:'700',sp:1.4,j:0});
  let c15=null;for(let d=1;d<=31;d++){const idx=d-1+st;const col=idx%7,row=Math.floor(idx/7);const x=-448+col*cw+cw/2,y=-150+row*chh+chh/2;
    jtext(ctx,''+d,x,y,40,{fill:d>=14&&d<=17?P.char:P.char2,wt:'700',j:0});if(d===15)c15=[x,y];}
  if(circ>0)brush(ctx,ellPts(c15[0],c15[1],120,58,-2.4,1.1,40,-0.1),20,P.coral,circ,yi*7+2,10);
  return c15;}
shot(38.3,42.7,(ctx,t)=>{
  ctx.save();cam(ctx,1000,520,H.lerp(1.0,1.05,H.tw(t,38.3,42.7)));bg(ctx,P.mustard);
  F(ctx,blobP(1640,820,300,2,0.01),P.coral,0);dotsGrid(ctx,60,80,300,300,30,4,'rgba(42,37,34,0.3)');ground(ctx,980,P.teal,6);
  let yi=0;for(let i=0;i<FL.length;i++)if(t>=FL[i]+0.18)yi=i+1;yi=Math.min(yi,5);
  const mid=W(11,'middle');const circ0=H.tw(t,mid,mid+0.4,'out');
  ctx.save();ctx.translate(1150,500);ctx.rotate(0.02);
  if(yi<5)calPage(ctx,yi+1,1,t);
  const fk=yi<FL.length?H.seg(t,FL[yi],FL[yi]+0.18):0;ctx.save();ctx.translate(0,-380);ctx.scale(1,1-fk*1.0);ctx.translate(0,380);if(fk<1)calPage(ctx,yi,yi===0?circ0:1,t);ctx.restore();
  for(const rx of [-300,300]){ctx.fillStyle=P.char;ctx.beginPath();ctx.roundRect(rx-12,-410,24,56,10);ctx.fill();}
  ctx.restore();
  const p=pose(k11,t);man(ctx,p,t,14);
  ctx.restore();
  caption(ctx,'MID-JANUARY',1150,1010,100,t,mid,{fill:P.char,plate:P.cream,seed:3,st:0.03});
});
sfx(38.35,'swish');sfx(W(11,'middle'),'scratch');for(const f of FL)sfx(f,'paper');

// 12  WHY? (42.7 - 44.8)
const k12=KF([[42.7,{x:820,y:960,s:1.15,nx:40,ny:-338,nB:-1,handN:0,fx:-150,fy:-160,fB:1,handF:1,hatR:0.25,hat:0.12,lx:-0.4,ly:-0.9,brow:-0.6,smile:-0.25,open:0.18,mw:0.55,lid:0.1,head:-0.06}],
  [W(12,'happening'),{lx:-0.8,ly:0.1,head:0.1,brow:-0.3,browH:0.8,smile:-0.1,open:0.25},0.2]]);
shot(42.7,44.8,(ctx,t)=>{
  ctx.save();cam(ctx,960,540,1.0+0.06*H.tw(t,42.7,44.8),Math.sin(t*2)*0.01);bg(ctx,P.teal);
  boomer(ctx,1500,850,1.8,0.3,P.tealD,0);boomer(ctx,250,240,1.3,-0.5,P.mustard,0);F(ctx,blobP(1540,330,260,3,0.01),P.tealD,0);dotsGrid(ctx,100,620,260,300,30,4,'rgba(243,233,210,0.35)');
  ground(ctx,960,P.tealD,2);
  const p=pose(k12,t,(p,tq)=>({nx:p.nx+Math.sin(tq*30)*8,hatR:p.hatR+Math.sin(tq*30)*0.03}));man(ctx,p,t,15);
  ctx.restore();
  caption(ctx,'WHY?',1420,380,260,t,W(12,'why'),{fam:'Shrikhand',fill:P.mustard,plate:P.char,po:0.03,rot:0.06+Math.sin(t*3)*0.03});
  const k=H.pop(t,W(12,'happening'),0.35);if(k>0){jtext(ctx,'?',1720,650,200*k,{fam:'Shrikhand',fill:P.coral,plate:P.char,rot:-0.2,j:0});jtext(ctx,'?',1180,700,130*k,{fam:'Shrikhand',fill:P.cream,plate:P.char,rot:0.3,j:0});}
});
sfx(W(12,'why'),'boing');sfx(W(12,'happening'),'pop');

// 13  START STRONG, QUIT ON SCHEDULE (44.8 - 49.6)
const tS=W(13,'strong'),tQt=W(13,'quit'),tP=W(13,'predictable');
const k13=KF([[44.8,{x:960,y:980,s:1.0,nx:84,ny:-4,fx:-70,fy:-6,lx:-0.5,smile:0.4,brow:0.3}],
  [W(13,'start')-0.1,{nx:172,ny:-292,nB:-1,fx:-168,fy:-292,fB:1,sq:-0.05,head:-0.1,smile:0.7,brow:0.6,lid:0.2,teeth:1,open:0.2},0.25],
  [tS,{nx:176,ny:-310,fy:-310,sq:-0.08},0.15],[tS+0.2,{ny:-292,fy:-292,sq:-0.05},0.15],
  [tQt-0.05,{nx:96,ny:20,nB:1,fx:-80,fy:20,fB:-1,sq:0.2,lean:0.3,head:0.4,smile:-0.6,brow:-0.6,lid:0.5,teeth:0,open:0,hatDown:0.9,ly:0.8},0.35,'out'],
  [tP,{sq:0.12,lean:0.18,head:-0.25,hatDown:0.45,ly:-1,lx:0.2,lid:0.3,brow:-0.3},0.3],[48.7,{head:-0.15,smile:-0.4},0.3]]);
shot(44.8,49.6,(ctx,t)=>{
  const q=H.tw(t,tQt-0.05,tQt+0.4,'inOut');
  ctx.save();cam(ctx,960,H.lerp(560,500,H.tw(t,tP,tP+0.5)),H.lerp(1.08,1.0,H.tw(t,tP,tP+0.5)),0,H.shake(t,tP+0.3,0.3,12));bg(ctx,lerpC(P.mustard,P.tealD,q));
  ctx.save();ctx.globalAlpha=0.4*(1-q);rays(ctx,960,620,1600,20,t*0.3,P.cream);ctx.restore();
  F(ctx,blobP(960,620,H.lerp(340,140,q),4,0.01),lerpC(P.cream,P.teal,q),0);ground(ctx,980,P.char,1);
  const p=pose(k13,t);man(ctx,p,t,16);
  if(t>tS&&t<tQt){sparkle(ctx,1180,300,50*pk(t,tS,0.5),P.white,t);sparkle(ctx,740,320,40*pk(t,tS+0.1,0.5),P.white,t);}
  // schedule board
  const bk=H.tw(t,tP,tP+0.45,'bounce');if(bk>0){ctx.save();ctx.translate(960,H.lerp(-400,250,bk));
    ctx.strokeStyle=P.char;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-300,-200);ctx.lineTo(-300,-600);ctx.moveTo(300,-200);ctx.lineTo(300,-600);ctx.stroke();
    F(ctx,rrect(-620,-190,1240,380,4,3),P.char,0);F(ctx,rrect(-600,-170,1200,340,5,2),'rgba(0,0,0,0)',3);
    jtext(ctx,'SCHEDULE',0,-130,40,{fill:P.mustard,wt:'700',sp:0.4,j:0});
    const rows=[['JAN 1','START',P.mustard],['MID-JAN','QUIT',P.coral]];
    rows.forEach((r,i)=>{const y=-40+i*120,t0=tP+0.25+i*0.25;ctx.fillStyle=P.char2;ctx.fillRect(-560,y-50,1120,100);
      const n1=Math.floor(H.seg(t,t0,t0+0.2)*r[0].length+0.001),n2=Math.floor(H.seg(t,t0+0.1,t0+0.3)*r[1].length+0.001);
      jtext(ctx,r[0].slice(0,n1),-530,y,84,{fill:P.cream,align:'left',j:0,wt:'800'});jtext(ctx,r[1].slice(0,n2),530,y,84,{fill:r[2],align:'right',j:0});});
    ctx.restore();}
  ctx.restore();
});
sfx(W(13,'start'),'swish');sfx(tS,'boing');sfx(tQt,'slidedown');sfx(tP+0.3,'thud');sfx(tP+0.4,'typekey');sfx(tP+0.75,'typekey');

// 14  NOT LAZY (49.6 - 51.45)
const tL=W(14,'lazy');
const k14=KF([[49.6,{x:900,y:960,s:1.1,nx:150,ny:-200,nB:-1,handN:1,fx:-130,fy:-200,fB:1,handF:1,lx:-0.5,smile:0.1,brow:-0.3,lid:0.2,head:0.05}],
  [W(14,'not'),{nx:130,ny:-330,handN:2,fx:-70,fy:-6,handF:0,fB:-1,brow:0.3,smile:-0.1,head:-0.04},0.2],
  [tL-0.1,{ly:-1,lx:0,browH:1,open:0.3,mw:0.6},0.12],
  [tL,{sq:0.16,lid:1,open:0,smile:-0.4,nx:90,ny:-180,handN:0,browH:0,brow:0.4},0.08,'out'],
  [tL+0.2,{sq:0,lid:0.15,brow:0.9,smile:-0.6,lx:-0.8,ly:0,nx:60,ny:-30,fx:-40,fy:-30},0.25]]);
shot(49.6,51.45,(ctx,t)=>{
  ctx.save();cam(ctx,960,540,1.0,0,H.shake(t,tL,0.4,22));bg(ctx,P.cream);
  F(ctx,rrect(1140,-50,900,1200,3,4),P.teal,0);streak(ctx,1140,0,800,1080,0.4,6);F(ctx,blobP(420,300,200,1,0.01),P.mustard,0);ground(ctx,960,P.char,4);
  const p=pose(k14,t,(p,tq)=>t>W(14,'not')&&t<tL-0.1?{nx:p.nx+Math.sin(tq*22)*16,head:p.head+Math.sin(tq*22)*0.06}:{});man(ctx,p,t,17);
  // stamp descends
  const dn=H.tw(t,tL-0.35,tL,'in'),up=H.tw(t,tL+0.08,tL+0.35,'inOut');const sy=H.lerp(-500,420,dn)-up*900;
  if(t>tL){ctx.save();ctx.translate(960,470);ctx.rotate(-0.14);ctx.globalAlpha=0.92;ctx.strokeStyle=P.coral;ctx.lineWidth=16;ctx.strokeRect(-380,-140,760,280);
    jtext(ctx,'LAZY',0,0,230,{fill:P.coral,j:0.02,sp:0.05});ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=0.6;ctx.drawImage(M.TX.speck,-400,-160,800,320);ctx.restore();
    const x1=H.tw(t,51.08,51.2,'out'),x2=H.tw(t,51.22,51.34,'out');brush(ctx,[[560,300],[1360,640]],60,P.char,x1,4,14);brush(ctx,[[1360,300],[560,640]],60,P.char,x2,9,14);}
  if(sy>-480&&up<1){ctx.save();ctx.translate(960,sy);ctx.rotate(-0.14);F(ctx,rrect(-400,-60,800,120,2,2),P.coral,4);F(ctx,rrect(-40,-300,80,240,3,2),P.char2,0);F(ctx,blobP(0,-330,80,2,0.01),P.mustard,4);ctx.restore();}
  ctx.restore();
});
sfx(W(14,'not'),'click');sfx(tL,'impact');sfx(51.08,'swish');sfx(51.22,'swish');

// 15  TWO FORCES (51.45 - 57.7)
const tB=W(15,'brain'),tTwo=W(15,'two');
const k15a=KF([[51.45,{x:960,y:1220,s:1.2,lx:-0.3,ly:-1,head:-0.1,smile:0.1,brow:-0.2,lid:0.05,fx:-70,fy:-6,nx:84,ny:-4}],
  [tTwo,{hat:0.15,hatR:0.15,browH:0.8},0.15],[tTwo+0.3,{hat:0.05,hatR:-0.05},0.2],[tB-0.25,{hat:0.25,hatR:0.1},0.2],
  [tB,{hat:1.9,hatR:0.6,brain:1,open:0.5,mw:0.6,smile:0.2,browH:1.4,lid:0},0.3],[tB+0.4,{lx:-0.6,ly:0,open:0.2,smile:0.4},0.2]]);
const tSt=W(15,'start'),tQu=W(15,'quit');
const k15b=KF([[54.04,{x:960,y:960,s:0.95,lx:-0.6,smile:0.2,brow:0.1,nx:84,ny:-4,fx:-70,fy:-6}],
  [W(15,'makes')-0.1,{nx:265,ny:-175,nB:-1,lx:1,ly:0,brow:0.3},0.2],
  [tSt,{x:1080,lean:0.32,nH:0.35,fH:-0.3,smile:0.5,open:0.3,brow:0.5,lid:0},0.3],
  [W(15,'makes',)+1.8,{fx:-265,fy:-175,fB:1,lx:-1},0.2],
  [tQu,{x:960,lean:-0.05,nH:0.4,fH:-0.4,smile:-0.4,open:0.25,brow:-0.6,lid:0.1,lx:1,trem:3,sq:-0.04},0.3],[tQu+0.3,{lx:-1},0.12],[tQu+0.5,{lx:1},0.12]]);
function force(ctx,x,y,r,t,col,lab,k,face){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  if(col===P.mustard){F(ctx,starP(0,0,r,r*0.78,16,t*0.6),col,4);}else{F(ctx,roughPoly([[-r*0.8,-r*0.75],[r*0.8,-r*0.75],[r*0.95,r*0.8],[-r*0.95,r*0.8]],3,6),col,4);}
  // simple face for the force
  ctx.fillStyle=P.char;for(const ex of [-30,30]){ctx.beginPath();ctx.ellipse(ex*face,-18,9,13,0,0,6.283);ctx.fill();}
  ctx.strokeStyle=P.char;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();if(col===P.mustard){ctx.arc(0,14,26,0.3,2.84);}else{ctx.arc(0,44,24,-2.6,-0.5);}ctx.stroke();
  ctx.lineWidth=7;ctx.beginPath();if(col===P.mustard){ctx.moveTo(-46,-50);ctx.lineTo(-16,-40);ctx.moveTo(46,-50);ctx.lineTo(16,-40);}else{ctx.moveTo(-46,-40);ctx.lineTo(-16,-50);ctx.moveTo(46,-40);ctx.lineTo(16,-50);}ctx.stroke();
  ctx.restore();jtext(ctx,lab,x,y+r+80,120,{fill:col===P.mustard?P.char:P.teal,plate:col===P.mustard?P.mustard:P.char,po:0.05,sc:k,j:0.05});}
shot(51.45,57.7,(ctx,t)=>{
  if(t<54.04){ctx.save();cam(ctx,1000,H.lerp(600,520,H.tw(t,tB-0.3,tB+0.3)),H.lerp(1.9,1.6,H.tw(t,tB-0.3,tB+0.3)),0,H.shake(t,tB,0.4,14));bg(ctx,P.coral);
    for(let i=7;i>0;i--){const c=new Path2D();c.arc(1000,560,i*90+((t*40)%90),0,6.283);ctx.fillStyle=i%2?P.coral:'#E8775F';ctx.fill(c);}
    if(t>tB){const k=H.pop(t,tB+0.1,0.4);atom(ctx,985,505,170*k,16,t*0.5,P.mustard,1,5);}
    const p=pose(k15a,t);man(ctx,p,t,18);
    ctx.restore();
    caption(ctx,'TWO FORCES',960,120,120,t,tTwo,{fill:P.cream,plate:P.char,seed:2});
    if(t>tB+0.1){const k=H.pop(t,tB+0.1,0.4);ctx.save();ctx.globalAlpha=k;ctx.strokeStyle=P.cream;ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(1380,330);ctx.lineTo(1200,380);ctx.stroke();ctx.setLineDash([]);
      jtext(ctx,'FIG. 7',1560,270,42,{fill:P.char,wt:'700',sp:0.2,j:0});jtext(ctx,'THE BRAIN',1560,330,60,{fill:P.cream,wt:'800',sp:0.08,j:0.02});ctx.restore();}
    return;}
  ctx.save();cam(ctx,960,500,1.0+0.04*H.tw(t,54,57.7),0,H.shake(t,tQu,0.35,14));bg(ctx,P.cream);
  F(ctx,rrect(-300,-100,1260,1300,2,3),'#E9D9B8',0);F(ctx,blobP(1600,300,200,7,0.01),'#F1D8A0',0);ground(ctx,960,P.teal,8);
  const sk=H.pop(t,W(15,'makes')-0.1,0.4),qk=H.pop(t,tQu-0.55,0.4);
  const sx=1640+(t>tQu?Math.sin(t*30)*4:0),qx=300+(t>tQu?Math.sin(t*30+1)*4:0);
  const p=pose(k15b,t);const o=man(ctx,p,t,19);
  const hn=toScene(o.N,0,12),hf=toScene(o.F,0,12);
  if(sk>0){const e=[sx-190,560];const sag=t>tSt?10:60;brush(ctx,[hn,[(hn[0]+e[0])/2,(hn[1]+e[1])/2+sag],e],12,P.char2,H.clamp(sk),3,6);}
  if(qk>0){const e=[qx+170,560];const sag=t>tQu?8:60;brush(ctx,[hf,[(hf[0]+e[0])/2,(hf[1]+e[1])/2+sag],e],12,P.char2,H.clamp(qk),4,6);}
  force(ctx,sx,500,180,t,P.mustard,'START',sk,-1);force(ctx,qx,500,170,t,P.tealD,'QUIT',qk,1);
  handDot(ctx,hn,15);handDot(ctx,hf,14);
  ctx.restore();
});
sfx(tTwo,'tick');sfx(tB,'pop');sfx(tB+0.1,'chime');sfx(54.04,'swish');sfx(W(15,'makes')-0.1,'pop');sfx(tSt,'whoosh');sfx(tQu-0.55,'pop');sfx(tQu,'thud');

// 16-17  CONTROLS + PUSH IN (57.7 - 65.4)
const tU=W(16,'understand'),tUse=W(16,'use'),tAdv=W(16,'advantage');
const LV={q:[780,690],s:[1140,690],L:230};
function lever(t){const s=H.lerp(-0.25,0.5,H.tw(t,tUse,tUse+0.35,'back'));const q=H.lerp(0.25,-0.5,H.tw(t,tUse,tUse+0.35,'back'));return {s,q};}
function knob(base,a){return [base[0]+Math.sin(a)*LV.L,base[1]-Math.cos(a)*LV.L];}
const k16=KF([[57.7,{x:960,y:1010,s:1.0,lx:0.2,ly:0.7,smile:0.3,brow:0.2,nx:84,ny:-4,fx:-70,fy:-6,grab:0,shadow:0}],
  [W(16,'once'),{lx:-0.5,ly:0.2,brow:0.4,smile:0.5},0.2],[tU,{grab:1,ly:0.6,lx:0.6},0.3,'out'],
  [tUse,{lean:0.06,brow:0.7,smile:0.6,open:0.2,teeth:1},0.25],
  [tAdv,{lx:-1,ly:0,wink:1,smile:0.9,open:0.3,head:-0.08,lean:0},0.2],[61.6,{wink:0},0.15],
  [62.35,{lx:1,ly:0.2,head:0,smile:0.6,open:0,teeth:0,brow:0.5},0.2],[W(17,'force'),{lx:-0.8,ly:0,brow:0.6,smile:0.75},0.2]]);
function console_(ctx,t){
  const lv=lever(t);
  for(const [b,a,col] of [[LV.q,lv.q,P.tealD],[LV.s,lv.s,P.mustard]]){const k=knob(b,a);ctx.strokeStyle=P.char;ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(k[0],k[1]);ctx.stroke();
    const c=new Path2D();c.arc(k[0],k[1],36,0,6.283);F(ctx,c,col,4);}
  F(ctx,new Path2D('M380 700 L1540 700 L1640 1100 L280 1100Z'),P.teal,4,c=>{ht(c,0.2);c.fillRect(280,700,300,400);c.globalAlpha=1;});
  F(ctx,rrect(420,690,1080,40,1,2),P.tealD,0);
  // dials
  const on=H.tw(t,tUse,tUse+0.6,'elastic');
  for(let i=0;i<3;i++){const x=560+i*150,y=820;const d=new Path2D();d.arc(x,y,52,0,6.283);F(ctx,d,P.cream,3.5);const a=-2.4+on*(1.8+i*0.5)+Math.sin(t*3+i)*0.05;
    ctx.strokeStyle=P.coral;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*40,y+Math.sin(a)*40);ctx.stroke();}
  F(ctx,rrect(1210,770,250,110,4,2),P.char,0);ctx.strokeStyle=P.mustard;ctx.lineWidth=4;ctx.beginPath();for(let x=0;x<=220;x+=5){const y=825+Math.sin(x*0.08+t*8)*(10+on*25);x?ctx.lineTo(1225+x,y):ctx.moveTo(1225+x,y);}ctx.stroke();
  for(let i=0;i<5;i++){const lit=on>0.5&&Math.floor(t*6+i)%2===0;const c=new Path2D();c.arc(1240+i*48,920,14,0,6.283);F(ctx,c,lit?P.mustard:P.coralD,2.5);}
  jtext(ctx,'QUIT',LV.q[0]-20,960,76,{fill:P.cream,plate:P.char,j:0});jtext(ctx,'START',LV.s[0]+10,960,76,{fill:P.mustard,plate:P.char,j:0});
}
shot(57.7,65.4,(ctx,t)=>{
  const tI=64.0;
  if(t>=tI+0.22){ // end card
    ctx.save();cam(ctx,960,540,1.0+0.03*H.tw(t,tI,65.4));bg(ctx,P.mustard);ctx.save();ctx.globalAlpha=0.5;rays(ctx,700,540,1800,24,t*0.2,P.coral);ctx.restore();
    F(ctx,starP(700,520,430,370,30,t*0.15),P.cream,0);ground(ctx,950,P.teal,2);
    const p=Object.assign({},M.BASE,{x:1480,y:950,s:0.95,walk:1.3,wf:2.8,lean:0.2,nx:120,ny:-160,fx:-120,fy:-170,nB:-1,fB:1,lx:1,smile:0.7,lid:0.15,brow:0.6,open:0.3,teeth:1});
    speedLines(ctx,1400,560,240,340,t,P.char,8,-1);man(ctx,p,M.Q(t),21);ctx.restore();
    jtext(ctx,'PART TWO',700,300,64,{fill:P.char,sp:0.35,j:0,t,t0:tI+0.25,st:0.03});
    jtext(ctx,'START',700,560,300,{fam:'Shrikhand',fill:P.coral,plate:P.char,stroke:P.cream,sw:18,po:0.03,t,t0:tI+0.3,st:0.05,seed:3});
    return;}
  const lv=lever(t);const ks=knob(LV.s,lv.s),kq=knob(LV.q,lv.q);
  const push=H.tw(t,62.4,tI+0.2,'in');const z=H.lerp(1.0,3.4,push)+0.03*pk(t,tAdv,0.4);
  ctx.save();cam(ctx,H.lerp(960,ks[0],push),H.lerp(540,ks[1],push),z,0,H.shake(t,tUse+0.1,0.3,8));bg(ctx,P.cream);
  F(ctx,rrect(160,80,560,520,2,3),P.mustard,0);F(ctx,rrect(1220,120,560,460,3,3),P.coral,0);streak(ctx,160,80,1620,520,0.4,8);
  dotsGrid(ctx,1260,160,480,380,32,5,'rgba(243,233,210,0.5)');atom(ctx,440,340,180,12,t*0.2,P.cream,1,5);
  const p=pose(k16,t,(p)=>{const g=p.grab;const a=w2l(p,ks[0],ks[1]+10),b=w2l(p,kq[0],kq[1]+10);return {nx:H.lerp(p.nx,a[0],g),ny:H.lerp(p.ny,a[1],g),fx:H.lerp(p.fx,b[0],g),fy:H.lerp(p.fy,b[1],g),nB:-1,fB:1};});
  const o=man(ctx,p,t,20);
  console_(ctx,t);
  if(p.grab>0.9){handDot(ctx,toScene(o.N,0,12),15);handDot(ctx,toScene(o.F,0,12),14);}
  if(t>tAdv){const k=H.pop(t,tAdv,0.3);sparkle(ctx,1330,240,80*k*(1-0.15*Math.sin(t*12)),P.white,t);}
  // START glows during push
  if(t>62.4){const g=H.seg(t,62.4,tI);ctx.save();ctx.globalAlpha=g*0.8;rays(ctx,ks[0],ks[1],200+g*200,16,t*0.8,P.mustard);ctx.restore();const c=new Path2D();c.arc(ks[0],ks[1],36,0,6.283);F(ctx,c,P.mustard,4);}
  // iris burst to end card
  if(t>tI){const r=H.ease.in(H.seg(t,tI,tI+0.22))*700;F(ctx,starP(ks[0],ks[1],r,r*0.8,20,t),P.mustard,0);}
  ctx.restore();
});
sfx(57.75,'swish');sfx(tU+0.25,'click');sfx(tUse,'slidedown');sfx(tUse+0.3,'chime');sfx(tAdv,'ding');sfx(62.5,'riser');sfx(64.0,'whoosh');sfx(64.25,'impact');

// ---------- transitions ----------
const WIPES=[[3.03,[P.mustard,P.coral,P.night]],[5.8,[P.coral,P.cream,P.mustard]],[13.03,[P.teal,P.mustard,P.cream]],[17.2,[P.cream,P.teal],{skew:0,lines:1,dur:0.3}],[18.6,[P.coral,P.mustard],{skew:0,lines:1,dur:0.3}],
  [27.9,[P.mustard,P.coral,P.cream]],[32.3,[P.cream,P.teal],{skew:0,lines:1,dur:0.3}],[38.33,[P.teal,P.coral,P.mustard]],[44.82,[P.coral,P.mustard,P.teal]],[57.72,[P.mustard,P.teal,P.cream]]];

window.STYLE={name:'1950s Mid-Century Educational Film',
  fonts:['900 100px "Jost"','800 100px "Jost"','700 100px "Jost"','100px "Shrikhand"'],
  setup:async()=>{M.textures();},
  draw(ctx,t,H){
    let s=SC[0];for(const c of SC)if(t>=c.a)s=c;
    ctx.save();ctx.translate(H.noise(t*2.5,7)*1.6,H.noise(t*2.5,9)*1.6); // gate weave
    s.f(ctx,t);ctx.restore();
    for(const [T,c,o] of WIPES)M.wipe(ctx,t,T,c,o);
    M.post(ctx,t);
  },
  thumb(ctx,H){window.THUMB(ctx,H);},
  sfx:SFX.sort((a,b)=>a[0]-b[0]),
  fps:30};
window.__SC={SC,flagProp,calTear,ground,glow,phoneProp};
})();
