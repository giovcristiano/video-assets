// BLACK-FIGURE VASE: scenes, shot list, camera
(function(){
const H=window.H,G=window.G,PI=Math.PI,TAU=PI*2,tw=H.tw,seg=H.seg,lerp=H.lerp,clamp=H.clamp,E=H.ease;
const GY=G.GY, PY=G.GY-G.LEGH+2; // pelvis y for a standing hero
const BLK=G.BLK,RED=G.RED,WHT=G.WHT,CLAY=G.CLAY,INC=G.INC;
const A=(t,keys,base)=>G.anim(t,keys,base);
const loc=(P,wx,wy)=>[(wx-P.x)/(P.dir*P.s),(wy-P.y)/P.s];

function hero(c,t,P,seed=0){P.lid=Math.max(P.lid,H.blink(t,seed));const b=Math.sin(t*2.3+seed);P.y+=b*2.2;P.tor+=b*.012;return G.fig(c,P,t);}
// leg cycle: sets legs + pelvis height so the lower foot touches ground gy
function cycle(P,ph,a,gy){const s=Math.sin(ph);
  const th=[s*.45*a,-s*.45*a],fl=[Math.max(0,Math.sin(ph+1.3))*.85*a,Math.max(0,Math.sin(ph+PI+1.3))*.85*a];
  P.ik=0;P.lF=[th[0],th[0]-fl[0]];P.lB=[th[1],th[1]-fl[1]];
  const dep=L=>142*Math.cos(L[0])+136*Math.cos(L[1]);P.y=gy-Math.max(dep(P.lF),dep(P.lB))-14-4;
  return s;}
function walk(P,ph,a,gy){const s=cycle(P,ph,a,gy);P.aF=[-s*.45*a+.05,-s*.45*a+.45];P.aB=[s*.45*a+.05,s*.45*a+.45];}

// ---------------- props ----------------
function stele(c,x,y,w,h,l1,l2,o={}){
  c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.fillStyle=BLK;
  c.fillRect(-w/2-26,-34,w+52,34);c.fillRect(-w/2,-h,w,h-30);
  c.beginPath();c.moveTo(-w/2-26,-h+4);c.lineTo(0,-h-w*.26);c.lineTo(w/2+26,-h+4);c.closePath();c.fill();
  c.save();c.translate(0,-h-w*.26-4);c.scale(.8,.8);G.palmette(c,0,0,1);c.restore();
  G.inc(c,3.2);c.strokeRect(-w/2+20,-h+22,w-40,h-82);c.beginPath();c.moveTo(-w/2+10,-h-8);c.lineTo(0,-h-w*.26+26);c.lineTo(w/2-10,-h-8);c.closePath();c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=G.CLAYL;
  c.font=G.font(o.s1||w*.27);c.fillText(l1,0,-h+(o.y1||w*.33));
  c.font=G.font(o.s2||w*.62);c.fillText(l2,0,-h+(o.y2||w*.92));
  if(o.crack){G.inc(c,5,CLAY);c.beginPath();c.moveTo(-w*.1,-h);c.lineTo(w*.05,-h*.8);c.lineTo(-w*.08,-h*.6);c.lineTo(w*.12,-h*.4);c.lineTo(0,-h*.2);c.stroke();}
  c.restore();}
function rays(c,x,y,r0,r1,n,rot,a=1){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);
  for(let i=0;i<n;i++){const a0=i/n*TAU,a1=a0+TAU/n*.5;c.fillStyle=i%2?RED:BLK;c.beginPath();c.moveTo(Math.cos(a0)*r0,Math.sin(a0)*r0);c.lineTo(Math.cos(a0)*r1,Math.sin(a0)*r1);c.lineTo(Math.cos(a1)*r1,Math.sin(a1)*r1);c.lineTo(Math.cos(a1)*r0,Math.sin(a1)*r0);c.fill();}
  c.restore();}
function dumbbell(c,x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.fillStyle=BLK;c.fillRect(-90,-8,180,16);
  for(const sx of[-1,1]){c.fillStyle=BLK;c.beginPath();c.arc(sx*80,0,46,0,TAU);c.fill();
    c.fillStyle=RED;c.beginPath();c.arc(sx*80,0,30,0,TAU);c.fill();c.fillStyle=BLK;c.beginPath();c.arc(sx*80,0,18,0,TAU);c.fill();
    G.inc(c,2.2);c.beginPath();c.arc(sx*80,0,40,-2.2,-.6);c.stroke();}
  c.restore();}
function burger(c,x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.fillStyle=BLK;c.beginPath();c.moveTo(-58,-8);c.quadraticCurveTo(-56,-62,0,-62);c.quadraticCurveTo(56,-62,58,-8);c.closePath();c.fill();
  c.fillStyle=WHT;for(let i=0;i<9;i++){c.beginPath();c.ellipse(-38+i*9.5,-40+Math.sin(i*1.7)*9,3,1.8,.4,0,TAU);c.fill();}
  c.fillStyle=RED;c.fillRect(-60,-4,120,12);
  c.strokeStyle=BLK;c.lineWidth=7;c.beginPath();c.moveTo(-62,14);for(let i=0;i<=12;i++)c.lineTo(-62+i*10.3,i%2?20:10);c.stroke();
  c.fillStyle=BLK;c.beginPath();c.roundRect(-58,22,116,20,9);c.fill();G.inc(c,2);c.beginPath();c.moveTo(-44,32);c.lineTo(44,32);c.stroke();
  c.fillStyle=BLK;c.beginPath();c.moveTo(-58,48);c.lineTo(58,48);c.quadraticCurveTo(54,70,0,70);c.quadraticCurveTo(-54,70,-58,48);c.fill();
  c.restore();}
function tablet(c,x,y,rot,s,t,mode){ // clay-tablet phone, centre x,y
  c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  c.fillStyle=BLK;c.beginPath();c.roundRect(-40,-66,80,132,14);c.fill();
  c.fillStyle='#fff2d8';c.beginPath();c.roundRect(-31,-54,62,104,6);c.fill();
  if(mode==='clock'){c.fillStyle=BLK;c.font=G.font(25);c.textAlign='center';c.textBaseline='middle';c.fillText('2:00',0,-8);c.fillStyle=RED;c.fillRect(-22,18,44,5);}
  else{const o=(t*90)%26;c.save();c.beginPath();c.rect(-31,-54,62,104);c.clip();
    for(let i=-1;i<5;i++){const yy=-50+i*26+(-o);c.fillStyle=i%2?RED:BLK;c.fillRect(-25,yy,22,18);c.fillStyle=BLK;c.fillRect(1,yy+2,22,4);c.fillRect(1,yy+10,16,4);}c.restore();}
  c.restore();}
function kline(c,x,y,w=560){ // couch, y = floor
  c.save();c.translate(x,y);c.fillStyle=BLK;
  for(const sx of[-1,1]){c.beginPath();c.moveTo(sx*w/2-14,0);c.lineTo(sx*w/2-8,-50);c.lineTo(sx*w/2-22,-70);c.lineTo(sx*w/2-6,-120);c.lineTo(sx*w/2+10,-120);c.lineTo(sx*w/2+22,-70);c.lineTo(sx*w/2+8,-50);c.lineTo(sx*w/2+14,0);c.closePath();c.fill();}
  c.fillRect(-w/2-14,-150,w+28,30);
  c.fillStyle=RED;c.beginPath();c.roundRect(-w/2,-186,w,40,16);c.fill();
  c.fillStyle=BLK;for(let i=0;i<9;i++)c.fillRect(-w/2+20+i*(w-40)/8,-184,7,36);
  c.fillStyle=BLK;c.beginPath();c.ellipse(-w/2+50,-212,62,34,-.3,0,TAU);c.fill();c.fillStyle=RED;c.beginPath();c.ellipse(-w/2+50,-212,40,18,-.3,0,TAU);c.fill();
  G.inc(c,2.4);c.beginPath();c.moveTo(-w/2,-136);c.lineTo(w/2,-136);c.stroke();
  c.restore();}
function lamp(c,x,y,t,amt=1){c.save();c.translate(x,y);c.fillStyle=BLK;
  c.fillRect(-5,-330,10,330);c.beginPath();c.moveTo(-40,0);c.lineTo(0,-40);c.lineTo(40,0);c.lineTo(30,0);c.lineTo(0,-26);c.lineTo(-30,0);c.fill();
  c.beginPath();c.ellipse(0,-334,44,12,0,0,TAU);c.fill();c.beginPath();c.ellipse(8,-350,40,18,0,0,TAU);c.fill();c.beginPath();c.moveTo(40,-356);c.lineTo(64,-350);c.lineTo(42,-340);c.fill();
  if(amt>0){const f=1+Math.sin(t*23)*.1+Math.sin(t*37)*.06;c.save();c.translate(62,-356);c.scale(amt,amt*f);
    c.fillStyle=WHT;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-18,-20,2,-58);c.quadraticCurveTo(18,-20,0,0);c.fill();
    c.fillStyle=RED;c.beginPath();c.moveTo(1,-4);c.quadraticCurveTo(-8,-16,2,-34);c.quadraticCurveTo(10,-16,1,-4);c.fill();c.restore();}
  c.restore();}
function column(c,x,y0,y1,w=90){c.save();c.fillStyle=BLK;c.fillRect(x-w/2,y0+40,w,y1-y0-40);
  c.fillRect(x-w*.85,y0,w*1.7,22);c.beginPath();c.moveTo(x-w*.75,y0+22);c.quadraticCurveTo(x-w*.6,y0+46,x-w/2,y0+46);c.lineTo(x+w/2,y0+46);c.quadraticCurveTo(x+w*.6,y0+46,x+w*.75,y0+22);c.fill();
  c.fillRect(x-w*.7,y1-16,w*1.4,16);G.inc(c,2.4);c.beginPath();for(let i=1;i<5;i++){c.moveTo(x-w/2+i*w/5,y0+56);c.lineTo(x-w/2+i*w/5,y1-24);}c.stroke();c.restore();}
function sun(c,x,y,r,t){c.save();c.translate(x,y);rays(c,0,0,r*1.1,r*1.55,28,t*.15);c.fillStyle=RED;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
  c.strokeStyle=BLK;c.lineWidth=10;c.stroke();G.inc(c,3,'#b3402c');for(let i=1;i<4;i++){c.beginPath();c.arc(0,0,r*i/4,0,TAU);c.stroke();}c.restore();}
function rooster(c,x,y,t,crow){c.save();c.translate(x,y);c.fillStyle=BLK;
  c.beginPath();c.ellipse(0,-50,48,34,-.2,0,TAU);c.fill();
  c.beginPath();c.moveTo(-36,-60);c.quadraticCurveTo(-90,-140,-70,-60);c.quadraticCurveTo(-60,-40,-36,-40);c.fill();
  c.save();c.translate(34,-76);c.rotate(-crow*.5);c.beginPath();c.ellipse(4,-24,16,22,.2,0,TAU);c.fill();
  c.fillStyle=RED;c.beginPath();c.moveTo(-4,-44);c.lineTo(4,-58);c.lineTo(10,-46);c.lineTo(18,-56);c.lineTo(20,-38);c.fill();c.beginPath();c.ellipse(18,-6,5,9,0,0,TAU);c.fill();
  c.fillStyle=BLK;c.beginPath();c.moveTo(18,-30);c.lineTo(36,-26-crow*6);c.lineTo(20,-22);c.fill();c.beginPath();c.moveTo(18,-20);c.lineTo(34,-14+crow*8);c.lineTo(18,-16);c.fill();
  c.fillStyle=INC;c.beginPath();c.arc(8,-28,3.5,0,TAU);c.fill();c.restore();
  c.strokeStyle=BLK;c.lineWidth=5;c.beginPath();c.moveTo(-6,-20);c.lineTo(-10,0);c.moveTo(8,-20);c.lineTo(10,0);c.stroke();
  G.inc(c,2);c.beginPath();c.moveTo(-30,-54);c.quadraticCurveTo(0,-30,30,-50);c.moveTo(-24,-66);c.quadraticCurveTo(0,-46,24,-62);c.stroke();
  if(crow>.1){c.strokeStyle=BLK;c.lineWidth=5;c.globalAlpha=crow;for(let i=1;i<4;i++){c.beginPath();c.arc(76,-110,i*18,-.7,.5);c.stroke();}}
  c.restore();}
function bowl(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=BLK;
  c.beginPath();c.ellipse(-34,-34,30,28,-.6,0,TAU);c.fill();c.beginPath();c.arc(-12,-40,22,0,TAU);c.fill();c.beginPath();c.ellipse(20,-36,30,22,.5,0,TAU);c.fill();
  c.fillStyle=RED;c.beginPath();c.arc(-10,-52,10,0,TAU);c.arc(24,-46,9,0,TAU);c.fill();
  G.inc(c,2);c.beginPath();c.moveTo(-50,-30);c.lineTo(-20,-46);c.moveTo(10,-40);c.lineTo(40,-30);c.stroke();
  c.fillStyle=BLK;c.beginPath();c.moveTo(-80,-20);c.lineTo(80,-20);c.quadraticCurveTo(70,30,0,32);c.quadraticCurveTo(-70,30,-80,-20);c.fill();
  c.fillRect(-10,30,20,16);c.fillRect(-34,44,68,8);
  c.strokeStyle=BLK;c.lineWidth=8;c.beginPath();c.arc(-92,-6,16,-1.4,1.6);c.moveTo(92+16*Math.cos(1.6),-6);c.arc(92,-6,16,PI-1.6+PI,PI+1.4,true);c.stroke();
  G.inc(c,2.2);c.beginPath();c.moveTo(-66,-8);c.quadraticCurveTo(0,6,66,-8);c.stroke();c.restore();}
function leaf(c,x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.fillStyle=BLK;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(30,-26,64,-4);c.quadraticCurveTo(30,22,0,0);c.fill();G.inc(c,2);c.beginPath();c.moveTo(4,0);c.lineTo(58,-4);c.moveTo(20,-1);c.lineTo(30,-12);c.moveTo(36,-2);c.lineTo(46,-12);c.stroke();c.restore();}
function torch(c,x,y,rot,t,s=1,big=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.fillStyle=BLK;c.fillRect(-7,-20,14,120);c.fillRect(-14,-30,28,14);
  const f=1+Math.sin(t*19)*.08+Math.sin(t*31)*.05+big;c.save();c.translate(0,-30);c.scale(f,f);
  c.fillStyle=RED;c.beginPath();c.moveTo(-26,0);c.quadraticCurveTo(-34,-50,0,-110);c.quadraticCurveTo(10,-70,30,-60);c.quadraticCurveTo(34,-20,26,0);c.fill();
  c.fillStyle=WHT;c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-18,-36,2,-70);c.quadraticCurveTo(10,-40,18,-34);c.quadraticCurveTo(20,-14,14,0);c.fill();c.restore();c.restore();}
function pillow(c,x,y,rot,s=1){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.fillStyle=RED;c.beginPath();c.moveTo(-50,-26);c.quadraticCurveTo(0,-36,50,-26);c.quadraticCurveTo(60,0,50,26);c.quadraticCurveTo(0,36,-50,26);c.quadraticCurveTo(-60,0,-50,-26);c.fill();
  c.fillStyle=BLK;for(let i=0;i<4;i++)c.fillRect(-36+i*22,-24,6,48);c.restore();}
function rope(c,a,b,sag,lw=6,col=BLK){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,b[0],b[1]);c.stroke();}
function web(c,x,y,r,a){c.save();c.globalAlpha*=a;c.strokeStyle=BLK;c.lineWidth=2;c.translate(x,y);c.beginPath();for(let i=0;i<7;i++){const an=-PI+i/6*PI;c.moveTo(0,0);c.lineTo(Math.cos(an)*r,Math.sin(an)*r);}
  for(let k=1;k<4;k++){for(let i=0;i<7;i++){const an=-PI+i/6*PI,rr=r*k/4;i?c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr):c.moveTo(Math.cos(an)*rr,Math.sin(an)*rr);}}c.stroke();c.restore();}
function fillers(c,t,list){for(const [x,y,r,k] of list){k?G.rosette(c,x,y,r,t,x):G.dotRos(c,x,y,r,t,x*.01);}}
function shk(c,t,t0,d=.4,a=12){const s=H.shake(t,t0,d,a);c.translate(s[0],s[1]);}
function stars(c,t,n,seed){const r=H.rng(seed);c.fillStyle=WHT;for(let i=0;i<n;i++){const x=r()*2300-180,y=110+r()*560,tw_=.5+.5*Math.sin(t*3+i);c.globalAlpha=.35+.5*tw_;c.beginPath();c.arc(x,y,1.5+r()*2.5,0,TAU);c.fill();}c.globalAlpha=1;}
function burst(c,x,y,t,t0,R,col1=WHT,col2=RED){const k=t-t0;if(k<0||k>1.3)return;const g=E.out(clamp(k/.55)),fade=1-seg(k,.6,1.3);
  c.save();c.translate(x,y);c.globalAlpha=fade;for(let i=0;i<18;i++){const a=i/18*TAU+t0;const r1=R*g,r0=R*g*.55;
    c.strokeStyle=i%2?col2:col1;c.lineWidth=5;c.beginPath();c.moveTo(Math.cos(a)*r0,Math.sin(a)*r0+k*k*30);c.lineTo(Math.cos(a)*r1,Math.sin(a)*r1+k*k*40);c.stroke();
    c.fillStyle=col1;c.beginPath();c.arc(Math.cos(a)*r1*1.08,Math.sin(a)*r1*1.08+k*k*60,6,0,TAU);c.fill();}
  c.restore();}
function zz(c,x,y,t,t0){if(t<t0)return;for(let i=0;i<3;i++){const k=((t-t0)*.8+i/3)%1;c.save();c.globalAlpha=Math.sin(k*PI);c.fillStyle=WHT;c.font=G.font(34+k*30);c.textAlign='center';c.fillText('Z',x+k*60+Math.sin(k*6)*10,y-k*140);c.restore();}}

// ================= SCENES =================
const S={};
// 0 OATH
const K0=[[0,{x:560,y:PY,ik:GY,fF:42,fB:-38,aF:[1.5,2.1],hF:'oath',wF:-.3,aB:[.35,2.3],hB:'flat',brow:.5,smile:.5,head:-.04}],
  [.45,{aF:[2.85,3.15],tor:-.05,head:-.1},'out'],[.8,{aF:[2.68,2.98]},'inOut'],
  [1.62,{head:-.12,eyeW:.2}],[1.8,{head:.04,tor:.04,smile:.7},'out'],[2.05,{head:-.06,tor:-.03}],
  [2.17,{brow:.5}],[2.4,{brow:-.7,smile:-.4,px:1,py:.2,sweat:1,head:.03},'out'],[3.2,{px:.8}]];
S.oath=(c,t,cu)=>{
  c.save();const pz=lerp(1,1.1,tw(t,2.1,2.9));const px=lerp(880,1060,tw(t,2.1,2.9));G.pcam(c,px,575,pz*1.12);
  fillers(c,t,[[250,210,22,0],[180,560,16,1],[930,190,18,0],[1900,260,20,0],[1880,640,16,1]]);
  const ra=E.back(seg(t,1.72,2.1));if(ra>0)rays(c,1260,450,190,190+420*ra,30,t*.25,.9);
  stele(c,1640,GY+6,250,330,'JAN','1',{rot:.42,crack:1});stele(c,1800,GY+8,230,300,'JAN','1',{rot:-.3,crack:1});
  G.ground(c);
  stele(c,1260,GY,420,560,'JAN','1',{s1:118,s2:280,y1:150,y2:370});
  const P=A(t,K0);hero(c,t,P,1);
  c.restore();
};
// 1 DIFFERENT (red-figure night)
const K1=[[3.0,{x:1260,y:PY,ik:GY,fF:40,fB:-40,redfig:1,aF:[.4,.9],aB:[-.3,.6],hF:'fist',head:-.25,py:-.9,px:.3,smile:.6,brow:.2}],
  [3.4,{head:-.3,eyeW:.4}],[4.25,{y:PY+40,sq:.94,aF:[.3,1.2],aB:[-.4,.4],tor:.12,head:-.05,py:0},'inOut'],
  [4.76,{y:PY-80,sq:1.06,aF:[2.95,3.1],aB:[-.5,-.2],tor:-.08,head:-.2,py:-.6,mo:.5,eyeW:1,brow:.7},'out'],
  [5.05,{y:PY,sq:1,mo:.3},'in'],[5.25,{y:PY+10,sq:.97},'out'],[5.5,{y:PY,sq:1,mo:0,smile:.9},'inOut']];
S.diff=(c,t,cu)=>{
  c.fillStyle='#120b08';c.fillRect(-400,0,2800,1080);
  c.save();const pz=lerp(1.0,1.07,tw(t,3,5.9));G.pcam(c,960,560,pz);shk(c,t,4.76,.4,10);
  stars(c,t,70,3);
  for(const [tt,x,y,R] of [[3.3,1560,300,190],[3.75,650,240,170],[4.25,1750,560,150],[4.8,1250,330,360],[5.2,420,470,160],[5.5,1620,240,140]])burst(c,x,y,t,tt,R);
  c.fillStyle=G.CLAYD;c.fillRect(-300,GY,2600,8);
  const P=A(t,K1);P.wreath=clamp(seg(t,4.76,5.1));hero(c,t,P,2);
  G.cap(c,'THIS YEAR',560,330,100,t,3.36,{col:G.CLAYL,shc:RED});
  G.cap(c,'DIFFERENT.',560,470,128,t,4.76,{col:WHT,shc:RED,st:.025});
  c.restore();
};
// 2 GYM
const K2=[[5.6,{x:760,y:PY+70,ik:GY,fF:60,fB:-60,tor:.85,tF:[150,215],tB:[140,220],hF:'fist',hB:'fist',head:.2,brow:.6,smile:0}],
  [6.2,{y:PY+70,tor:.8}],[6.62,{y:PY+10,tor:.05,tF:[90,-120],tB:[82,-116],head:0,mo:.2},'inOut'],
  [6.82,{y:PY+40,sq:.95,tF:[90,-100],tB:[82,-96]},'inOut'],
  [7.05,{y:PY-6,sq:1.03,tF:[104,-318],tB:[96,-314],mo:.35,brow:.8,sweat:1,head:-.12,py:-.8},'out'],
  [7.25,{y:PY,sq:1}]];
S.gym=(c,t,cu)=>{
  c.save();G.pcam(c,1000,575,lerp(1.1,1.18,tw(t,5.9,8.3)));shk(c,t,7.05,.3,8);
  column(c,200,150,GY);column(c,1780,150,GY);
  fillers(c,t,[[420,230,20,0],[1560,210,18,1]]);
  G.ground(c);
  const P=A(t,K2);
  let rep=0;for(let i=0;i<5;i++){const tt=7.19+i*.16;rep+=Math.sin(PI*clamp((t-tt)/.15));}
  if(t>7.15){P.tF=[104+rep*30,-318+rep*120];P.tB=[96+rep*30,-314+rep*120];P.y+=rep*10;}
  const held=t>6.05;
  if(!held)dumbbell(c,960,GY-46,0,1);
  P.holdF=held?(cc,ang)=>{cc.save();cc.translate(0,14);cc.rotate(ang);dumbbell(cc,0,0,0,1);cc.restore();}:null;
  hero(c,t,P,3);
  G.cap(c,'5 DAYS',1420,330,170,t,7.19,{st:.05});
  G.cap(c,'A WEEK',1420,480,96,t,7.66);
  for(let i=0;i<5;i++){const tt=7.19+i*.16;const k=E.back(seg(t,tt,tt+.18));if(k<=0)continue;c.save();
    if(i<4){c.translate(1290+i*62,640);c.scale(1,k);c.fillStyle=BLK;c.fillRect(-7,-60,14,120);}
    else{c.translate(1380,640);c.rotate(-1.1);c.scale(k,1);c.fillStyle=RED;c.fillRect(-150,-8,300,16);}c.restore();}
  c.restore();
};
// 3 JUNK FOOD
const K3h=[[8.1,{x:640,y:PY,ik:GY,fF:40,fB:-40,aF:[.2,.6],aB:[-.1,.4],smile:.3,brow:.2}],
  [8.53,{aF:[1.5,1.55],hF:'flat',wF:-1.45,tor:-.08,head:-.18,lid:.6,smile:.2,brow:.6},'back'],
  [8.8,{aF:[1.62,1.6],tor:.05,head:-.2},'out'],[9.1,{tor:-.02}]];
const K3s=[[8.1,{kind:'satyr',x:1420,y:PY+10,dir:-1,ik:GY,fF:50,fB:-50,tor:.3,aF:[1.05,1.75],hF:'flat',wF:-1.5,aB:[-.4,.4],hB:'open',smile:1,brow:-.3,px:0}],
  [8.6,{tor:.38,x:1380}],[8.82,{tor:-.15,x:1460,eyeW:1,mo:.7,smile:0,brow:-.9,aF:[2.2,2.6],aB:[.6,1.4]},'out'],[9.4,{mo:.5}]];
S.junk=(c,t,cu)=>{
  c.save();G.pcam(c,1020,575,lerp(1.16,1.1,tw(t,8.3,9.7)));shk(c,t,8.8,.3,9);
  fillers(c,t,[[300,230,18,0],[1700,250,20,1],[960,640,16,0]]);
  G.ground(c);
  const S1=A(t,K3s);S1.tail=1;
  const J=G.fig(c,S1,t);
  const Ph=A(t,K3h);hero(c,t,Ph,4);
  let bx=J.wF[0]+6,by=J.wF[1]-58,br=0;
  if(t>8.8){const k=seg(t,8.8,9.5);bx=lerp(bx,bx+520,k);by=by-560*k+700*k*k;br=k*7;}
  burger(c,bx,by,br,1.05);
  if(t>8.8&&t<9.2){c.save();c.globalAlpha=1-seg(t,8.9,9.2);rays(c,1060,430,40,140,16,0);c.restore();}
  G.cap(c,'NO',640,265,130,t,8.53,{col:RED,shc:BLK});
  G.cap(c,'JUNK FOOD',1160,265,110,t,8.8);
  c.restore();
};
// 4 NIGHT SCROLLING
const K4=[[9.5,{x:900,y:GY-196,tor:-.32,lF:[1.5,1.55],lB:[1.45,1.6],tF:[150,-190],aB:[-.35,1.3],hB:'fist',head:.08,eyeW:.8,tired:1,smile:-.1,brow:-.2,px:.6,py:0}],
  [11.45,{eyeW:1.2,brow:-.5}],[12.05,{tF:[110,-250],tor:-.26},'inOut'],
  [12.25,{tF:[-80,-330],tor:-.45,head:-.2,eyeW:0,mo:.4,brow:.6},'out'],
  [12.6,{tor:-1.05,head:-.1,lid:1,mo:0,tF:[-60,-120],aB:[-.4,1.2],smile:.5,tired:0},'inOut']];
S.night=(c,t,cu)=>{
  c.save();
  const zi=tw(t,11.45,11.75,'out')*(1-tw(t,12.1,12.35,'inOut'));
  const P=A(t,K4);P.y+=Math.sin(t*1.8)*1.5;P.wF=Math.sin(t*16)*.12*seg(t,10.1,10.3)*(t<11.4?1:0);
  G.pcam(c,lerp(980,1130,zi),lerp(540,330,zi),lerp(1,2.25,zi));
  fillers(c,t,[[300,220,18,0],[1720,200,20,1]]);
  G.ground(c);
  lamp(c,1560,GY,t,1-seg(t,12.5,12.7));
  kline(c,1000,GY,600);
  P.lid=Math.max(P.lid,H.blink(t,5));
  const J=G.fig(c,P,t);
  c.fillStyle='rgba(18,8,22,.58)';c.fillRect(-2000,-1000,6000,3000);
  c.globalCompositeOperation='lighter';
  const lg=c.createRadialGradient(1622,GY-390,10,1622,GY-390,520);lg.addColorStop(0,'rgba(255,150,60,.42)');lg.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=lg;c.fillRect(1000,0,1300,1080);
  let tx=J.wF[0]+8,ty=J.wF[1]-46,tr=-.15;
  if(t>12.2){const k=seg(t,12.2,12.8);tx=lerp(tx,-200,k);ty=ty-300*k+500*k*k;tr=-.15-k*9;}
  if(t<12.3){const sg=c.createRadialGradient(tx,ty,10,tx,ty,280);sg.addColorStop(0,'rgba(220,230,255,.32)');sg.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=sg;c.fillRect(tx-300,ty-300,600,600);}
  c.globalCompositeOperation='source-over';
  lamp(c,1560,GY,t,1-seg(t,12.5,12.7));
  tablet(c,tx,ty,tr,1.05,t,t>11.5&&t<12.3?'clock':'scroll');
  zz(c,700,560,t,12.75);
  c.restore();
  G.cap(c,'2:00',1420,250,170,t,11.6,{col:WHT,shc:RED,out:12.15});
};
// 5 WEEK 1
S.week1=(c,t,cu)=>{
  const hx=lerp(170,1560,tw(t,13.15,15.0,'lin'));
  c.save();G.pcam(c,lerp(900,1010,tw(t,13.1,15.6)),540,1);
  G.ground(c);
  const bx=i=>330+i*196;
  c.textAlign='center';c.textBaseline='middle';
  for(let i=0;i<7;i++){const x=bx(i);c.fillStyle=BLK;c.fillRect(x-84,232,168,168);c.fillStyle=CLAY;c.fillRect(x-74,242,148,148);
    c.fillStyle=BLK;c.font=G.font(58);c.fillText(String(i+1),x,300);
    const k=E.back(seg(hx,x-30,x+40));if(k>0){c.save();c.translate(x,316);c.scale(k,k);c.strokeStyle=RED;c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(-46,0);c.lineTo(-14,36);c.lineTo(52,-50);c.stroke();c.restore();}}
  c.fillStyle=BLK;c.fillRect(220,206,1400,14);
  G.cap(c,'WEEK 1',960,145,104,t,14.08);
  const P=Object.assign({},G.DEF,{x:hx,smile:.7,brow:.3});
  walk(P,(hx-170)/52,1,GY);
  let near=0;for(let i=0;i<7;i++)near=Math.max(near,1-Math.abs(hx+60-bx(i))/110);near=clamp(near);
  if(t>15.05){const f=tw(t,15.05,15.3,'back');P.aF=[lerp(P.aF[0],3.0,f),lerp(P.aF[1],3.1,f)];P.mo=.4*f;P.eyeW=f;}
  else{P.aF=[lerp(P.aF[0],2.75,E.inOut(near)),lerp(P.aF[1],2.95,E.inOut(near))];P.hF=near>.4?'flat':'fist';P.wF=near>.4?-.2:0;}
  hero(c,t,P,6);
  c.restore();
};
// 6a UP EARLY
const K6a=[[15.6,{x:820,y:PY+12,ik:GY,fF:40,fB:-40,aF:[.1,.3],aB:[-.1,.3],lid:.75,head:.2,tor:.08,smile:0,tired:1}],
  [16.25,{aF:[2.6,2.9],aB:[2.4,2.8],hF:'fist',lid:.2,mo:.6,head:-.2,tor:-.12,y:PY-6},'inOut'],
  [16.9,{aF:[2.9,3.05],aB:[2.7,2.9],mo:0,lid:0,eyeW:.6,smile:.9,tired:0,head:-.1,y:PY},'out']];
S.early=(c,t,cu)=>{
  c.save();G.pcam(c,980,575,lerp(1.18,1.12,tw(t,15.8,17.3)));
  const sy=lerp(GY+260,520,tw(t,15.85,16.9,'out'));
  c.save();c.beginPath();c.rect(-400,0,2800,GY);c.clip();sun(c,1360,sy,210,t);c.restore();
  column(c,300,640,GY,70);rooster(c,300,640,t,clamp(Math.sin(PI*seg(t,16.0,16.8))*1.4));
  G.ground(c);
  const P=A(t,K6a);hero(c,t,P,7);
  G.cap(c,'UP EARLY',640,320,120,t,16.28);
  c.restore();
};
// 6b EATING CLEAN
S.clean=(c,t,cu)=>{
  c.save();G.pcam(c,980,520,1.18);
  G.ground(c);
  const ch=Math.max(0,Math.sin(t*14))*seg(t,17.5,17.6);
  const P=Object.assign({},G.DEF,{x:860,y:PY,ik:GY,fF:40,fB:-40,tB:[96,-110],hB:'fist',tF:[86,-262],hF:'fist',wF:-.6,smile:.6,brow:.3,mo:ch*.3,head:.05});
  P.lid=t>17.6?.5:0;
  P.holdB=(cc,ang)=>{cc.save();cc.translate(0,14);cc.rotate(ang);bowl(cc,40,-6,.8);cc.restore();};
  P.holdF=(cc,ang)=>{cc.save();cc.translate(0,14);cc.rotate(ang);leaf(cc,0,-6,-.4-ch*.2,1.2);cc.restore();};
  hero(c,t,P,8);
  G.cap(c,'EATING',1440,330,110,t,17.36);G.cap(c,'CLEAN',1440,470,140,t,17.8,{col:RED,shc:BLK});
  c.restore();
};
// 6c UNSTOPPABLE
S.unstop=(c,t,cu)=>{
  c.save();G.pcam(c,lerp(820,1080,tw(t,18.3,19.4)),570,1.1);shk(c,t,19.06,.4,12);
  for(const x of[100,700,1300,1900])column(c,x,200,GY,60);
  G.ground(c);
  const hx=lerp(150,1180,tw(t,18.25,19.06,'lin'))+lerp(0,140,tw(t,19.06,19.5,'out'));
  const rb=t<19.06?0:E.out(seg(t,19.06,19.5));
  c.fillStyle=BLK;c.fillRect(1236,520,12,GY-520);
  c.strokeStyle=RED;c.lineWidth=10;c.beginPath();c.moveTo(1240,560);
  if(rb===0)c.quadraticCurveTo(1300,600,1420,560);else c.quadraticCurveTo(1250+rb*40,640+rb*80,1260+rb*60,720+rb*100);c.stroke();
  const P=Object.assign({},G.DEF,{x:hx,smile:.8,brow:.7});
  if(t<19.06){const ph=(hx-150)/48;const s=cycle(P,ph,1.55,GY);P.tor=.32;P.aF=[-s*1.1+.4,-s*1.1+1.6];P.aB=[s*1.1+.4,s*1.1+1.6];P.hF=P.hB='flat';
    c.strokeStyle=BLK;c.lineWidth=4;for(let i=0;i<4;i++){const y=420+i*70;c.beginPath();c.moveTo(hx-120-i*20,y);c.lineTo(hx-260-i*40,y);c.stroke();}}
  else{const f=tw(t,19.06,19.5,'back');Object.assign(P,{ik:GY,fF:lerp(80,50,f),fB:-50,y:PY-10*(1-f)});P.aF=[lerp(1.2,3.0,f),lerp(2.0,3.1,f)];P.aB=[-.6,-.1];P.tor=-.06;P.head=-.12;P.wreath=f;P.mo=.4*(1-seg(t,19.5,20));P.eyeW=1-seg(t,19.6,20.2);}
  hero(c,t,P,9);
  G.cap(c,'UNSTOPPABLE',740,265,100,t,19.06,{st:.02});
  c.restore();
};
// 7 FALLS APART
const K7=[[20.2,{x:620,y:PY,ik:GY,fF:40,fB:-40,dir:-1,tor:.12,head:.35,aF:[0,.1],aB:[0,.1],smile:-.3,brow:-.5,py:.8,px:.3,tired:1}],
  [20.9,{tor:.2,head:.4,sq:.97,y:PY+8}],[21.05,{dir:1,head:.1,tor:.1}],
  [21.75,{x:930,y:GY-210,ik:0,lF:[1.4,.3],lB:[1.3,.25],tor:-.2,head:.12,sq:1},'inOut'],
  [21.9,{sq:.9,y:GY-200},'in'],[22.1,{sq:1,y:GY-196,lF:[1.45,.1],lB:[1.38,.05]},'out'],
  [22.55,{tor:-.28,tF:[150,-170],aB:[-.3,1.2],px:.6,py:.2,head:.12,brow:-.2,smile:-.1}],
  [23.45,{tB:[60,-120],hB:'flat'}],[23.75,{tB:[80,-210]},'inOut'],[24.6,{sq:.94,tor:-.4,head:.2}],[25.4,{sq:.9,y:GY-186,head:.3,brow:-.8,smile:-.5}]];
function pizza(c,x,y){c.save();c.translate(x,y);c.rotate(-.25);c.fillStyle=BLK;c.beginPath();c.ellipse(0,0,62,20,0,0,TAU);c.fill();c.fillStyle=RED;c.beginPath();c.ellipse(0,-3,52,14,0,0,TAU);c.fill();
  c.fillStyle=BLK;for(let i=0;i<6;i++){c.beginPath();c.arc(-36+i*14,-4+(i%2)*6,4,0,TAU);c.fill();}c.fillStyle=WHT;c.beginPath();c.arc(-14,-8,3,0,TAU);c.arc(20,-2,3,0,TAU);c.fill();c.restore();}
function apartBody(c,t){
  fillers(c,t,[[200,230,18,0],[1500,180,20,1]]);
  G.ground(c);
  web(c,452,GY-90,70,seg(t,20.4,21));
  dumbbell(c,452,GY-46,0,1);
  kline(c,1000,GY,600);
  const P=A(t,K7);P.wF=Math.sin(t*14)*.1*(t>22.6?1:0);
  P.lid=Math.max(P.lid,H.blink(t,10));
  const sx=lerp(1700,1420,tw(t,23.1,23.45,'out'))+lerp(0,900,tw(t,24.0,24.7,'in'));
  const Sa=Object.assign({},G.DEF,{kind:'satyr',tail:1,x:sx,y:PY,ik:GY,fF:40,fB:-40,dir:-1,tor:.25,aF:[1.45,1.5],hF:'flat',wF:-1.5,smile:1,brow:-.2});
  if(t>23.0&&t<24.75)G.fig(c,Sa,t);
  const J=G.fig(c,P,t);
  if(t>22.55)tablet(c,J.wF[0]+8,J.wF[1]-46,-.15,1.05,t,'scroll');
  if(t>23.0&&t<23.55){const k=seg(t,23.45,23.55);pizza(c,lerp(sx-200,J.wB[0],k),lerp(PY-130,J.wB[1]-10,k));}
  else if(t>=23.55)pizza(c,J.wB[0]+4,J.wB[1]-14);
  G.cap(c,'WEEK 2',960,200,110,t,22.41);
}
const CRK=[[1240,94],[1210,220],[1262,330],[1190,470],[1240,600],[1168,730],[1220,860],[1180,990]];
S.apart=(c,t,cu)=>{
  c.save();G.pcam(c,lerp(900,980,tw(t,20.4,26)),540,lerp(1,1.06,tw(t,20.4,26)));shk(c,t,24.98,.5,10);
  const br=tw(t,24.98,25.6,'out');
  if(br<=0)apartBody(c,t);
  else{const left=cc=>{cc.beginPath();cc.moveTo(-400,0);for(const p of CRK)cc.lineTo(p[0],p[1]);cc.lineTo(1180,1100);cc.lineTo(-400,1100);cc.closePath();};
    const right=cc=>{cc.beginPath();cc.moveTo(2400,0);cc.lineTo(1240,0);for(const p of CRK)cc.lineTo(p[0],p[1]);cc.lineTo(1180,1100);cc.lineTo(2400,1100);cc.closePath();};
    c.save();left(c);c.clip();c.translate(-6*br,4*br);c.rotate(-.006*br);apartBody(c,t);c.restore();
    c.save();right(c);c.clip();c.translate(10*br,26*br);c.rotate(.014*br);c.fillStyle=CLAY;c.fillRect(-400,0,2800,1100);apartBody(c,t);c.restore();}
  const cp=tw(t,24.45,24.98,'in');
  if(cp>0){c.strokeStyle='#0e0805';c.lineWidth=7+br*8;c.lineJoin='miter';c.beginPath();const n=(CRK.length-1)*cp;c.moveTo(CRK[0][0],CRK[0][1]);
    for(let i=1;i<=Math.ceil(n);i++){const f=Math.min(1,n-(i-1));c.lineTo(lerp(CRK[i-1][0],CRK[i][0],f)+(br*4),lerp(CRK[i-1][1],CRK[i][1],f)+br*12*(i/CRK.length));}c.stroke();}
  if(t>24.98){G.cap(c,'FALLS',720,470,128,t,24.98,{rot:-.08});c.save();c.translate(14*br,40*br);c.rotate(.04*br);G.cap(c,'APART',1500,470,128,t,25.37,{rot:.1});c.restore();}
  c.restore();
};
// 8 NOT ALONE (wide frieze)
S.alone=(c,t,cu)=>{
  G.ground(c,GY,-3000,5000);
  for(let i=-5;i<=5;i++){const x=960+i*520;c.save();c.translate(x,0);
    c.save();c.translate(0,GY);c.scale(.62,.62);c.translate(0,-GY);kline(c,0,GY,560);
    const P=Object.assign({},G.DEF,{x:-80,y:GY-196,tor:-.3+Math.sin(t*1.5+i)*.03,lF:[1.5,1.55],lB:[1.45,1.6],tF:[150,-190],aB:[-.35,1.3],head:.1,tired:1,smile:-.2,brow:-.3,px:.6});
    P.lid=Math.max(.3,H.blink(t,i+20));P.wF=Math.sin(t*14+i)*.1;const J=G.fig(c,P,t);tablet(c,J.wF[0]+8,J.wF[1]-46,-.15,1.05,t+i,'scroll');
    c.restore();c.restore();}
  G.cap(c,'NOT ALONE',cu,250,230,t,26.89,{st:.03});
};
// 9a STRAVA
const K9=[[27.7,{x:440,y:PY,ik:GY,fF:40,fB:-40,aF:[.2,.5],aB:[-.1,.4],smile:.4,head:-.1,py:-.4,px:.6}],
  [29.17,{aF:[2.2,2.5],hF:'point',tor:-.05,head:-.15,brow:.3},'back'],
  [31.57,{eyeW:1.2,mo:.5,brow:-.6,tor:-.12,head:-.25,aF:[1.0,1.2],hF:'open',y:PY-10},'out'],[32.2,{mo:.2}]];
function fmt(n){return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}
S.strava=(c,t,cu)=>{
  c.save();G.pcam(c,lerp(960,1020,tw(t,27.9,32.4)),540,lerp(1,1.06,tw(t,27.9,32.4)));shk(c,t,31.57,.35,9);
  G.ground(c);
  fillers(c,t,[[230,220,18,1],[1790,200,18,0]]);
  const x0=700,x1=1540,y0=190,y1=GY-20;
  c.fillStyle=BLK;c.beginPath();c.roundRect(x0,y0,x1-x0,y1-y0,40);c.fill();
  c.fillStyle='#f0dcbc';c.beginPath();c.roundRect(x0+30,y0+30,x1-x0-60,y1-y0-60,16);c.fill();
  G.inc(c,3);c.beginPath();c.roundRect(x0+12,y0+12,x1-x0-24,y1-y0-24,30);c.stroke();
  const hk=E.out(seg(t,28.5,28.85));
  c.fillStyle=RED;c.fillRect(x0+30,y0+30,(x1-x0-60)*hk,120);
  G.cap(c,'STRAVA',(x0+x1)/2,y0+92,84,t,29.17,{col:WHT,shc:BLK});
  const n=31000000*(t<30.46?.0004*E.inOut(seg(t,29.6,30.46)):.0004+.9996*E.out(seg(t,30.46,31.57)));
  if(t>29.6){c.save();c.font=G.font(96);c.textAlign='center';c.textBaseline='middle';const s=fmt(n)+(t>31.57?'+':'');
    const sc=1+.15*Math.sin(PI*seg(t,31.57,31.8));c.translate((x0+x1)/2,y0+330);c.scale(sc,sc);c.fillStyle=RED;c.fillText(s,5,5);c.fillStyle=BLK;c.fillText(s,0,0);c.restore();}
  G.cap(c,'WORKOUTS',(x0+x1)/2,y0+450,74,t,31.57);
  c.save();c.beginPath();c.rect(x0+30,y0+500,x1-x0-60,y1-y0-530);c.clip();
  c.fillStyle=BLK;c.fillRect(x0+30,y1-62,x1-x0-60,5);
  for(let i=0;i<7;i++){const xx=x0+((i*130+t*160)%(x1-x0+100))-20;const P=Object.assign({},G.DEF,{x:xx,s:.2,smile:.5});const sn=cycle(P,t*9+i*2,1.5,y1-62);P.tor=.3;P.aF=[-sn+.4,-sn+1.6];P.aB=[sn+.4,sn+1.6];G.fig(c,P,t);}
  c.restore();
  const P=A(t,K9);hero(c,t,P,11);
  c.restore();
};
// 9b CHART
const CX0=230,CX1=1720,CY=760,DROPD=12;
function act(d){return d<DROPD?.86+.05*Math.sin(d*1.9):.34+.04*Math.sin(d*1.3);}
const dayX=d=>lerp(CX0,CX1,(d-1)/30);
const lineY=d=>{const dd=clamp(d,1,31);const i=Math.floor(dd),f=dd-i;let v;if(i>=DROPD-1&&i<DROPD){v=lerp(act(i),act(i+1),E.inOut(clamp((f-.75)/.25)));}else v=lerp(act(i),act(Math.min(31,i+1)),f);return CY-v*420;};
S.chart=(c,t,cu)=>{
  c.save();G.pcam(c,960,540,1);shk(c,t,34.85,.5,14);
  const dr=lerp(1,31,tw(t,32.55,35.6,'lin'));
  c.fillStyle=BLK;c.beginPath();c.moveTo(dayX(1),CY);for(let d=1;d<=dr;d+=.1)c.lineTo(dayX(d),lineY(d));c.lineTo(dayX(dr),lineY(dr));c.lineTo(dayX(dr),CY);c.closePath();c.fill();
  G.inc(c,2.2);c.beginPath();for(let d=1;d<=Math.floor(dr);d++){c.moveTo(dayX(d),CY-8);c.lineTo(dayX(d),lineY(d)+14);}c.stroke();
  c.fillStyle=BLK;c.fillRect(CX0-20,CY,CX1-CX0+40,8);
  c.textAlign='center';c.textBaseline='middle';c.font=G.font(34,700);
  for(let d=1;d<=31;d++){c.fillRect(dayX(d)-2,CY+8,4,d%5===1?24:12);if(d===1||d===8||d===15||d===22||d===29){c.fillText(String(d),dayX(d),CY+56);}}
  G.cap(c,'JANUARY',960,CY+120,64,t,32.5,{sh:false});
  const dropT=34.85,dropDay=DROPD-.15;
  const rd=Math.min(dr,dropDay);
  let rx=dayX(rd),ry=lineY(rd)-4,rot=0;
  const P=Object.assign({},G.DEF,{s:.42,smile:.6,brow:.5});
  if(t<dropT){const sn=cycle(P,t*11,1.5,0);P.tor=.3;P.aF=[-sn+.4,-sn+1.6];P.aB=[sn+.4,sn+1.6];P.x=rx;P.y=ry+P.y*.42;hero(c,t,P,12);}
  else{const k=seg(t,dropT,dropT+.55);rx=dayX(dropDay)+60*k;ry=lerp(lineY(dropDay),CY-30,E.in(k));rot=k>=1?PI*.5:k*3.2;
    Object.assign(P,{aF:[2.6,2.9],aB:[2.2,2.4],lF:[.8,.2],lB:[-.6,-1],eyeW:1,mo:.6,brow:-.8,smile:0,hF:'open',hB:'open'});
    c.save();c.translate(rx,ry);c.rotate(rot);P.x=0;P.y=-60;G.fig(c,P,t);c.restore();}
  const ck=tw(t,35.05,35.5,'out');if(ck>0){c.strokeStyle=RED;c.lineWidth=12;c.lineCap='round';c.beginPath();c.ellipse(dayX(DROPD)-10,lineY(DROPD-.5)+40,110,260,.1,-PI/2,-PI/2+TAU*ck);c.stroke();}
  G.cap(c,'ONE DAY',960,190,120,t,32.8);
  c.restore();
};
// 10 QUITTER'S DAY: tragic chorus around the laid-out resolution
S.quit=(c,t,cu)=>{
  c.save();const sl=E.out(seg(t,37.14,37.5));G.pcam(c,960,560,lerp(1.12,1,sl)-(t<37.14?tw(t,36.3,37.1)*.08:0));shk(c,t,37.14,.55,18);
  fillers(c,t,[[160,300,18,1],[1760,300,18,1]]);
  G.ground(c);
  kline(c,960,GY,620);
  const P=Object.assign({},G.DEF,{x:1060,y:GY-222,tor:-PI/2+.06,head:-.1,lF:[PI/2,PI/2+.04],lB:[PI/2+.02,PI/2+.06],aF:[1.4,1.5],aB:[1.5,1.6],lid:1,smile:-.6,brow:-.4,dir:-1});
  G.fig(c,P,t);
  tablet(c,1000,GY-262,PI/2,1,t,'scroll');
  const ms=[[220,1,'nike'],[440,1,'hero'],[1480,-1,'hero'],[1700,-1,'nike']];
  ms.forEach(([x,d,k],i)=>{const sw=Math.sin(t*3.4+i*1.3);const lift=t>37.14?E.out(seg(t,37.14+i*.05,37.4+i*.05)):0;
    const M=Object.assign({},G.DEF,{kind:k,robe:1,x,y:PY+4,ik:GY,fF:26,fB:-24,dir:d,tor:.06+sw*.05,head:-.1+sw*.06,tF:[40,-300+sw*6],tB:[16,-290-sw*6],hF:'open',hB:'open',mo:.35+lift*.4,smile:-.7,brow:-.9,lid:.25});
    if(lift>0){M.tF=[lerp(40,6,lift),lerp(-300,-372,lift)];M.tB=[lerp(16,-24,lift),lerp(-290,-362,lift)];M.head=-.12*lift;M.lid=0;}
    G.fig(c,M,t);});
  c.restore();
  G.cap(c,"QUITTER'S",960,330,124,t,37.14,{st:.03,col:BLK,shc:RED});G.cap(c,'DAY',960,500,190,t,37.5,{col:RED,shc:BLK});
};
// 11 MID-JANUARY (continuous rotation, wide panel)
const YEARS=['2019','2020','2021','2022','2023','2024'];
function calTab(c,x,y,yr,ck){c.save();c.translate(x,y);c.fillStyle=BLK;c.fillRect(-190,-170,380,340);c.fillStyle=CLAY;c.fillRect(-176,-90,352,246);
  c.fillStyle=G.CLAYL;c.font=G.font(64);c.textAlign='center';c.textBaseline='middle';c.fillText(yr,0,-128);
  c.fillStyle=BLK;c.font=G.font(22,700);for(let d=1;d<=31;d++){const col=(d-1)%7,row=Math.floor((d-1)/7);c.fillText(String(d),-150+col*50,-62+row*46);}
  if(ck>0){c.strokeStyle=RED;c.lineWidth=9;c.lineCap='round';c.beginPath();c.ellipse(-150+1.5*50+50,-62+2*46,110,30,-.04,PI,PI+TAU*ck);c.stroke();}
  c.restore();}
S.midjan=(c,t,cu)=>{
  G.ground(c,GY,-3000,5000);
  for(let i=0;i<6;i++){const x=-140+i*470;fillers(c,t,[[x+235,700,16,i%2]]);const ck=E.out(clamp((cu-(x-260))/240));calTab(c,x,420,YEARS[i],ck);}
  const P=Object.assign({},G.DEF,{x:cu-40,s:.62,smile:-.2,brow:-.4,head:.15,py:.5,tired:1});
  walk(P,t*7,.9,GY);P.tor=.1;hero(c,t,P,14);
  G.cap(c,'MID-JANUARY',cu,170,118,t,39.9,{st:.03});
  G.cap(c,'YEAR AFTER YEAR',cu,690,70,t,41.15,{sh:false});
};
// 12 WHY?
const K12=[[42.6,{x:820,y:PY,ik:GY,fF:40,fB:-40,aF:[.2,.5],aB:[-.1,.3],brow:-.3,smile:0}],
  [43.0,{tF:[30,-330],hF:'fist',head:.12,brow:-.9,py:-1,px:-.2,smile:-.4,tor:.04},'back'],
  [43.9,{head:-.08,brow:-1,lid:.3,px:.6,py:-.5,smile:-.6},'inOut']];
function owl(c,x,y,t,tilt){c.save();c.translate(x,y);c.fillStyle=BLK;c.beginPath();c.ellipse(0,-62,40,58,0,0,TAU);c.fill();
  c.save();c.translate(0,-120);c.rotate(Math.sin(t*2)*.1+tilt*.4);c.beginPath();c.ellipse(0,0,40,32,0,0,TAU);c.fill();c.beginPath();c.moveTo(-34,-20);c.lineTo(-30,-46);c.lineTo(-16,-26);c.moveTo(34,-20);c.lineTo(30,-46);c.lineTo(16,-26);c.fill();
  const bl=H.blink(t,30);c.fillStyle=G.INC;for(const s of[-1,1]){c.beginPath();c.ellipse(s*16,-2,12,12*(1-bl)+.1,0,0,TAU);c.fill();}c.fillStyle=BLK;for(const s of[-1,1]){c.beginPath();c.arc(s*16+tilt*4,-2+tilt*-3,5,0,TAU);c.fill();}
  c.fillStyle=RED;c.beginPath();c.moveTo(-5,8);c.lineTo(5,8);c.lineTo(0,18);c.fill();c.restore();
  G.inc(c,2);c.beginPath();for(let i=0;i<4;i++){c.moveTo(-20,-80+i*16);c.quadraticCurveTo(0,-72+i*16,20,-80+i*16);}c.stroke();c.restore();}
S.why=(c,t,cu)=>{
  c.save();G.pcam(c,lerp(930,990,tw(t,42.8,44.9)),470,lerp(1.3,1.42,tw(t,42.8,44.9)));
  column(c,380,300,GY,80);
  owl(c,380,300,t,seg(t,43.2,43.6));
  G.ground(c);
  const P=A(t,K12);if(t>43.0)P.tF=[30+Math.sin(t*18)*8,-330+Math.cos(t*18)*6];hero(c,t,P,15);
  const q=E.back(seg(t,42.99,43.35));if(q>0){c.save();c.translate(1240,330);c.rotate(Math.sin(t*4)*.12);c.scale(q,q);c.font=G.font(330);c.textAlign='center';c.textBaseline='middle';c.fillStyle=BLK;c.fillText('?',10,10);c.fillStyle=RED;c.fillText('?',0,0);c.restore();}
  const q2=E.back(seg(t,43.9,44.2));if(q2>0){c.save();c.translate(1420,250);c.rotate(.3+Math.sin(t*5)*.15);c.scale(q2,q2);c.font=G.font(170);c.textAlign='center';c.fillStyle=BLK;c.fillText('?',0,0);c.restore();}
  c.restore();
  G.cap(c,'WHY?',1390,760,150,t,42.99);
};
// 13 SISYPHUS
const SA=[150,GY],SB=[1420,420],BR=105;
const slopeY=x=>x<=SA[0]?GY:x>=SB[0]?SB[1]:lerp(SA[1],SB[1],(x-SA[0])/(SB[0]-SA[0]));
function sisP(t){
  if(t<45.4)return 0;
  if(t<46.7)return .86*E.out(seg(t,45.4,46.7));
  if(t<46.99)return .86+.03*Math.sin((t-46.7)*30);
  if(t<47.45)return .86*(1-E.in(seg(t,46.99,47.45)));
  if(t<48.0)return 0;
  if(t<48.85)return .86*E.out(seg(t,48.0,48.85));
  if(t<49.15)return .86;
  return .86*(1-E.in(seg(t,49.15,49.55)));}
S.sisy=(c,t,cu)=>{
  c.save();G.pcam(c,900,520,1);shk(c,t,47.45,.4,10);shk(c,t,49.55,.4,10);
  c.fillStyle=BLK;c.beginPath();c.moveTo(-400,GY);c.lineTo(SA[0],GY);c.lineTo(SB[0],SB[1]);c.lineTo(2400,SB[1]);c.lineTo(2400,1100);c.lineTo(-400,1100);c.fill();
  G.inc(c,2.4);c.beginPath();for(let i=0;i<12;i++){const x=SA[0]+i*110;c.moveTo(x+30,slopeY(x+30)+30);c.lineTo(x+80,slopeY(x+80)+70);}c.stroke();
  c.fillStyle=BLK;c.fillRect(1530,SB[1]-250,70,250);c.beginPath();c.arc(1565,SB[1]-280,40,0,TAU);c.fill();
  c.fillStyle=G.CLAYL;c.font=G.font(30);c.textAlign='center';c.save();c.translate(1565,SB[1]-125);c.rotate(-PI/2);c.fillText('WEEK 2',0,10);c.restore();
  const p=sisP(t);const L=Math.hypot(SB[0]-SA[0],SB[1]-SA[1]),ux=(SB[0]-SA[0])/L,uy=(SB[1]-SA[1])/L,nx=uy,ny=-ux;
  const bc=[SA[0]+(300+(L-500)*p)*ux+nx*BR,SA[1]+(300+(L-500)*p)*uy+ny*BR];
  const falling=(t>46.99&&t<47.9)||(t>49.15);
  const P=Object.assign({},G.DEF,{brow:.8,smile:-.2,mo:.25,sweat:p>.7?1:0});
  if(!falling){const hxp=bc[0]-BR-150;const ph=(300+(L-500)*p)/40;P.x=hxp;P.tor=.78;
    const fx=[hxp+70+Math.sin(ph)*50,hxp-90-Math.sin(ph)*50];P.ik=[slopeY(fx[0]),slopeY(fx[1])];P.fF=fx[0]-hxp;P.fB=fx[1]-hxp;P.y=Math.min(P.ik[0],P.ik[1])-232;
    P.tF=loc(P,bc[0]-BR+10,bc[1]-20);P.tB=loc(P,bc[0]-BR+16,bc[1]+10);P.hF=P.hB='flat';P.wF=P.wB=-1.2;
    if(t>46.7&&t<46.99){P.x+=Math.sin(t*40)*3;P.eyeW=1;P.brow=-.6;}
    hero(c,t,P,16);}
  else{const t0=t>49?49.15:46.99;const k=seg(t,t0+.08,t0+.5);const bx0=bc[0]-60;
    P.x=lerp(bx0-300,SA[0]+40,E.in(k));P.y=slopeY(P.x)-130;
    Object.assign(P,{aF:[2.6,2.9],aB:[2.3,2.5],lF:[.9,.3],lB:[-.4,-.9],eyeW:1,mo:.6,brow:-.9,hF:'open',hB:'open'});
    c.save();c.translate(P.x,P.y);c.rotate(-k*TAU*1.1);P.x=0;P.y=0;G.fig(c,P,t);c.restore();}
  c.save();c.translate(bc[0],bc[1]);c.rotate((300+(L-500)*p)/BR);c.fillStyle=BLK;c.beginPath();c.arc(0,0,BR,0,TAU);c.fill();
  G.inc(c,3);c.beginPath();c.arc(0,0,BR-14,.3,2.4);c.moveTo(-40,-60);c.lineTo(10,-20);c.lineTo(40,-50);c.stroke();
  c.fillStyle=RED;c.font=G.font(60);c.textAlign='center';c.textBaseline='middle';c.fillText('JAN',0,4);c.restore();
  c.restore();
  G.cap(c,'START STRONG',1290,800,96,t,45.49,{out:46.95,col:G.CLAYL,shc:RED});
  G.cap(c,'QUIT',1330,790,190,t,46.99,{col:WHT,shc:RED,out:47.58});
  G.cap(c,'PREDICTABLE',1300,800,104,t,47.86,{st:.025,col:G.CLAYL,shc:RED});
};
// 14 LAZY
const K14=[[49.5,{x:720,y:PY+6,ik:GY,fF:40,fB:-40,tor:.14,head:.35,aF:[0,.1],aB:[0,.1],brow:-.6,smile:-.4,py:.8,tired:1}],
  [50.6,{head:.1,eyeW:1,py:0,px:1,brow:-.9,tor:0},'out'],[50.78,{aF:[2.9,3.6],hF:'flat',tor:-.15,head:-.05,brow:.6,eyeW:0,tired:0,smile:0},'out'],
  [50.95,{aF:[1.3,1.45],tor:.2,head:.05,y:PY+20,brow:.9,mo:.4},'in'],[51.4,{mo:0,smile:.4,tor:.1,y:PY+12}]];
S.lazy=(c,t,cu)=>{
  c.save();G.pcam(c,990,575,1.14);shk(c,t,50.6,.3,10);shk(c,t,50.95,.5,16);
  G.ground(c);
  fillers(c,t,[[250,240,18,0],[1750,230,18,1]]);
  const dy=lerp(-900,0,E.in(seg(t,50.35,50.6)));
  const sp=E.out(seg(t,50.95,51.45));
  if(t>50.3){for(const s of[-1,1]){c.save();c.beginPath();if(s<0)c.rect(800,0,450,1100);else c.rect(1250,0,800,1100);c.clip();
      c.translate(s*sp*90,sp*sp*120);c.translate(1250,GY);c.rotate(s*sp*.35);c.translate(-1250,-GY);
      stele(c,1250,GY+dy,430,430,'','',{});c.fillStyle=G.CLAYL;c.font=G.font(150);c.textAlign='center';c.textBaseline='middle';c.fillText('LAZY',1250,GY-200+dy);c.restore();}
    if(sp>0){c.strokeStyle=RED;c.lineWidth=18;c.beginPath();c.moveTo(1250+sp*90-200,GY-420);c.lineTo(1250-200+sp*90+400*Math.min(1,sp*2),GY-420+420*Math.min(1,sp*2));c.stroke();}}
  const P=A(t,K14);hero(c,t,P,17);
  c.restore();
  G.cap(c,'NOT',1250,250,150,t,49.97,{col:RED,shc:BLK});
};
// 15 TWO FORCES
function nike(c,t,x,y,dir,s,o={}){const fl=Math.sin(t*9);const P=Object.assign({},G.DEF,{kind:'nike',robe:1,wings:1.1,wingA:fl*.35,x,y:y+Math.sin(t*3)*10,dir,s,lF:[-.5,-.8],lB:[-.2,-.5],
  aF:o.aF||[1.3,1.5],aB:o.aB||[2.6,2.9],hF:'fist',hB:'fist',smile:.7,brow:.3,head:-.05,tor:.15,mo:o.mo||0});
  P.holdB=(cc,ang)=>{cc.save();cc.translate(0,14);cc.rotate(ang);torch(cc,0,0,0,t,1,o.flare||0);cc.restore();};
  P.lid=H.blink(t,40);return G.fig(c,P,t);}
function hypnos(c,t,x,y,dir,s,o={}){const fl=Math.sin(t*6+1);const P=Object.assign({},G.DEF,{kind:'hypnos',robe:1,wings:1,wingA:fl*.3,x,y:y+Math.sin(t*2.4+1)*12,dir,s,lF:[-.5,-.8],lB:[-.2,-.5],
  aF:o.aF||[1.3,1.5],aB:o.aB||[1.0,1.8],hF:'fist',hB:'fist',smile:.2,brow:-.3,lid:o.lid!=null?o.lid:.55,head:.15,tor:.1,mo:o.mo||0});
  P.holdB=(cc,ang)=>{cc.save();cc.translate(0,10);cc.rotate(ang);pillow(cc,0,-10,.2,.9);cc.restore();};
  return G.fig(c,P,t);}
S.forces=(c,t,cu)=>{
  const pb=tw(t,52.45,53.3,'inOut');
  c.save();G.pcam(c,lerp(990,960,pb),lerp(330,520,pb),lerp(2.1,1,pb));
  fillers(c,t,[[200,700,16,0],[1720,720,16,1]]);
  G.ground(c);
  const tg=t<54.2?0:t<55.6?E.inOut(seg(t,54.2,54.6))*(1-E.inOut(seg(t,55.6,55.9))):-E.inOut(seg(t,55.85,56.3))*(1-E.inOut(seg(t,57.4,57.7)))+(t>57.4?Math.sin((t-57.4)*9)*.5*E.out(seg(t,57.4,57.6)):0);
  const P=Object.assign({},G.DEF,{x:960+tg*70,y:PY+Math.abs(tg)*12,ik:GY,fF:44+tg*30,fB:-40+tg*10,tor:tg*.4,head:-tg*.15,brow:.2,smile:.2,px:tg>0?1:-1});
  if(t<53.5){P.px=0;P.py=-1;P.brow=-.6;P.smile=0;}
  P.aF=[1.4+tg*.2,1.5+tg*.2];P.aB=[-1.3+tg*.3,-1.5+tg*.3];P.hF=P.hB='fist';
  if(tg<0){P.eyeW=.8;P.brow=-.8;P.mo=.3;}if(tg>0){P.smile=.8;P.brow=.6;}
  if(t<53.6){P.aF=[.2,.5];P.aB=[-.1,.3];}
  const J=hero(c,t,P,18);
  // brain = labyrinth incised on the skull
  const lb=tw(t,51.8,52.4)*(1-tw(t,53.2,53.6));
  if(lb>0){c.save();c.translate(J.nt[0],J.nt[1]);c.rotate(P.tor*.6+P.head);c.scale(1.22,1.22);c.globalAlpha=lb;c.fillStyle=BLK;c.beginPath();c.ellipse(-8,-58,44,36,0,0,TAU);c.fill();G.inc(c,3);c.beginPath();
    const r=[[-46,-40],[-46,-86],[30,-86],[30,-32],[-36,-32],[-36,-76],[20,-76],[20,-42],[-26,-42],[-26,-66],[10,-66],[10,-52],[-14,-52]];const n=Math.floor(r.length*Math.min(1,lb*1.3));c.moveTo(r[0][0],r[0][1]);for(let i=0;i<n;i++)c.lineTo(r[i][0],r[i][1]);c.stroke();
    c.fillStyle=RED;c.globalAlpha=lb*(.5+.5*Math.sin(t*10));c.beginPath();c.arc(0,-58,7,0,TAU);c.fill();c.restore();}
  if(t>52.49&&t<53.3){const k=seg(t,52.49,53.3);for(const s of[-1,1]){c.fillStyle=s>0?WHT:BLK;c.beginPath();c.arc(lerp(J.head[0],960+s*560,E.out(k)),J.head[1]-200*Math.sin(k*PI),14,0,TAU);c.fill();}}
  const ga=E.back(seg(t,53.0,53.4));
  if(ga>0){
    const nx=1540+tg*30,ny=360,hx=380+tg*30,hy=380;
    const NJ=nike(c,t,nx,ny,-1,.72*ga,{aF:[1.2,1.25],flare:t>55.18?.4*Math.exp(-(t-55.18)*3):0});
    const HJ=hypnos(c,t,hx,hy,1,.72*ga,{aF:[1.2,1.25],mo:t>56.97&&t<57.6?.6:0,lid:t>56.97&&t<57.6?.9:.55});
    if(t>53.6){rope(c,J.wF,NJ.wF,tg>0?4:60);rope(c,J.wB,HJ.wF,tg<0?4:60);}
  }
  G.cap(c,'START',1540,700,104,t,55.18,{col:RED,shc:BLK});
  G.cap(c,'QUIT',380,720,104,t,56.97,{col:BLK,shc:RED});
  c.restore();
  G.cap(c,'TWO FORCES',960,170,120,t,52.73,{st:.03});
};
// 16 CHARIOT of the soul (wide, races round the vase)
S.chariot=(c,t,cu)=>{
  G.ground(c,GY,-4000,6000);
  for(let i=-8;i<10;i++){const x=i*430+80;if(Math.abs(x-cu)>1700)continue;if(i%3===0)column(c,x,560,GY,46);else fillers(c,t,[[x,300+(i%2)*120,16,i%2]]);}
  const grip=tw(t,58.5,58.75,'back');
  const cx=cu-260,wr=118;
  const tens=grip;
  const nx=cu+330,hx=cu+600;
  const ny=lerp(330+Math.sin(t*4)*70,470,tens),hy=lerp(560+Math.sin(t*3.3+2)*90,500,tens);
  const NJ=nike(c,t,nx,ny,1,.55,{aF:[-.6,-.9]});
  const HJ=hypnos(c,t,hx,hy,1,.55,{aF:[-.6,-.9],lid:lerp(.6,.1,tens)});
  c.save();c.translate(cx,GY-wr);
  c.fillStyle=BLK;c.fillRect(-20,-30,280,16);c.beginPath();c.moveTo(-10,-30);c.lineTo(110,-30);c.lineTo(100,-200);c.quadraticCurveTo(40,-230,-20,-190);c.closePath();c.fill();
  G.inc(c,2.6);c.beginPath();c.moveTo(0,-60);c.quadraticCurveTo(50,-90,96,-60);c.moveTo(-6,-120);c.quadraticCurveTo(50,-150,100,-120);c.stroke();
  c.restore();
  const P=Object.assign({},G.DEF,{x:cx+20,y:GY-wr-200-140,tor:lerp(-.05,.3,grip),head:lerp(.1,-.08,grip),lF:[.1,0],lB:[-.1,0],brow:lerp(-.5,.8,grip),smile:lerp(-.2,.7,grip),eyeW:t>60.85?.6:0,wreath:grip});
  P.aF=[lerp(.9,1.2,grip),lerp(1.6,1.0,grip)];P.aB=[lerp(.5,1.0,grip),lerp(1.2,.9,grip)];
  const J=hero(c,t,P,19);
  c.save();c.translate(cx,GY-wr);c.fillStyle=BLK;c.beginPath();c.moveTo(60,-20);c.lineTo(130,-20);c.lineTo(128,-180);c.quadraticCurveTo(100,-200,72,-170);c.closePath();c.fill();
  c.strokeStyle=BLK;c.lineWidth=12;c.beginPath();c.moveTo(120,-40);c.quadraticCurveTo(300,-60,420,-150);c.stroke();c.restore();
  c.save();c.translate(cx+60,GY-wr);c.rotate(cu/wr);c.strokeStyle=BLK;c.lineWidth=16;c.beginPath();c.arc(0,0,wr-8,0,TAU);c.stroke();
  c.lineWidth=10;c.beginPath();for(let i=0;i<4;i++){const a=i*PI/2;c.moveTo(0,0);c.lineTo(Math.cos(a)*wr,Math.sin(a)*wr);}c.stroke();c.fillStyle=BLK;c.beginPath();c.arc(0,0,20,0,TAU);c.fill();c.fillStyle=RED;c.beginPath();c.arc(0,0,9,0,TAU);c.fill();c.restore();
  if(grip>0){c.strokeStyle=BLK;c.lineWidth=5;for(let i=0;i<5;i++){const y=GY-60-i*60;const L=200*grip;c.beginPath();c.moveTo(cx-140-i*30,y);c.lineTo(cx-140-i*30-L,y);c.stroke();}}
  rope(c,J.wF,NJ.wF,lerp(80,6,tens),6);rope(c,J.wB,HJ.wF,lerp(110,8,tens),6);
  G.cap(c,'UNDERSTAND BOTH',cu,175,104,t,58.56,{st:.02,out:60.4});
  G.cap(c,'ADVANTAGE',cu,200,220,t,60.85,{st:.03,col:RED,shc:BLK});
};
// 17 START (end)
S.start=(c,t,cu)=>{
  c.save();G.pcam(c,1000,520,lerp(1,1.14,tw(t,62.3,65.4)));
  const fl=t>64.25?E.out(seg(t,64.25,64.6)):0;
  rays(c,1150,430,140,1300,36,t*.12,.95);
  G.ground(c);
  nike(c,t,1200,660,-1,1.05,{aF:[1.7,2.0],aB:[2.3,2.55],mo:t>64.25?.3:0,flare:.3+fl*.6});
  const P=Object.assign({},G.DEF,{x:440,y:PY,ik:GY,fF:40,fB:-40,head:-.3,py:-1,px:.5,eyeW:.8,smile:.6,brow:.4,aF:[.3,.7],aB:[-.1,.4],s:.85});
  P.y=GY-(G.LEGH-2)*.85;if(t>62.9){const k=tw(t,62.9,63.3,'back');P.aF=[lerp(.3,2.7,k),lerp(.7,3.0,k)];P.hF='fist';}
  hero(c,t,P,20);
  c.restore();
  G.cap(c,'START',560,240,230,t,62.63,{st:.05});
};

// ================= SHOTS / CAMERA =================
const PANELS=[
  {id:'oath',fn:S.oath},{id:'diff',fn:S.diff},{id:'gym',fn:S.gym},{id:'junk',fn:S.junk},{id:'night',fn:S.night},
  {id:'week1',fn:S.week1},{id:'early',fn:S.early},{id:'clean',fn:S.clean},{id:'unstop',fn:S.unstop},{id:'apart',fn:S.apart},
  {id:'alone',fn:S.alone,w:4600},{id:'strava',fn:S.strava},{id:'chart',fn:S.chart},{id:'quit',fn:S.quit},{id:'midjan',fn:S.midjan,w:4200},
  {id:'why',fn:S.why},{id:'sisy',fn:S.sisy},{id:'lazy',fn:S.lazy},{id:'forces',fn:S.forces},{id:'chariot',fn:S.chariot,w:7600},{id:'start',fn:S.start}];
let u=0;for(const P of PANELS){P.w=P.w||G.PW;P.u0=u;P.u1=u+P.w;P.uc=u+P.w/2;u=P.u1+G.DIV;}
const PI_={};PANELS.forEach((P,i)=>PI_[P.id]=i);
// [start, panel, offset0, offset1, driftEnd, ease]
const SHOTS=[[0,'oath',-420,0,1.1,'out'],[3.06,'diff'],[5.87,'gym'],[8.37,'junk'],[9.67,'night'],[13.06,'week1'],
  [15.84,'early'],[17.30,'clean'],[18.24,'unstop'],[20.38,'apart'],[26.41,'alone',-500,350,27.94,'lin'],[27.94,'strava'],[32.45,'chart'],
  [36.33,'quit'],[38.39,'midjan',-1240,1220,42.84,'lin'],[42.84,'why'],[44.91,'sisy'],[49.73,'lazy'],[51.53,'forces'],
  [57.84,'chariot',-2600,2700,62.35,'chariot'],[62.35,'start']];
E.chariot=x=>x<.16?x*.4:(.064+(x-.16)*(1-.064)/(.84));
const TR0=.24,TR1=.34;
function spos(i,t){const s=SHOTS[i],P=PANELS[PI_[s[1]]];const o0=s[2]||0,o1=s[3]!=null?s[3]:o0;const te=s[4]||s[0]+1;
  return P.uc+lerp(o0,o1,E[s[5]||'inOut'](seg(t,s[0],te)));}
function ucAt(t){let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k][0]-TR0)i=k;
  const ts=SHOTS[i][0];
  if(i>0&&t<ts+TR1){const a=spos(i-1,ts-TR0),b=spos(i,ts+TR1);const f=seg(t,ts-TR0,ts+TR1);
    const e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;const ov=f>.75?Math.sin(PI*clamp((f-.75)/.25))*.035:0;
    return lerp(a,b,e+ov);}
  return spos(i,t);}
const ZK=[[0,.8],[1.2,1,'out'],[26.2,1],[27.0,.36,'inOut'],[27.7,.36],[28.4,1,'inOut'],[60.2,1],[61.05,.44,'inOut'],[61.95,.44],[62.75,1,'inOut']];
function zAt(t){if(t<=ZK[0][0])return ZK[0][1];for(let i=1;i<ZK.length;i++)if(t<ZK[i][0]){const f=E[ZK[i][2]||'inOut'](seg(t,ZK[i-1][0],ZK[i][0]));return lerp(ZK[i-1][1],ZK[i][1],f);}return ZK[ZK.length-1][1];}

window.STYLE={name:'Black-Figure Vase',fonts:['900 80px Cinzel','700 40px Cinzel'],
  draw(ctx,t,H){
    const uc=ucAt(t),z=zAt(t);
    const v=Math.abs(ucAt(t+1/60)-ucAt(t-1/60))*30;
    G.present(ctx,t,uc,{z,cx:960,cy:540+(1-z)*40,blur:v>2500?Math.min(34,v/30*.3):0},PANELS);
  },
  thumb(ctx,H){window.THUMB(ctx,H);},
  sfx:[[0.05,'whoosh'],[0.42,'swish'],[1.75,'chime'],[2.2,'tick'],
    [2.86,'whoosh'],[3.36,'pop'],[3.78,'pop'],[4.76,'impact'],
    [5.66,'whoosh'],[6.4,'thud'],[7.05,'thud'],[7.19,'tick'],[7.35,'tick'],[7.51,'tick'],[7.67,'tick'],[7.83,'ding'],
    [8.16,'whoosh'],[8.53,'swish'],[8.8,'boing'],
    [9.46,'whoosh'],[10.25,'click'],[10.8,'click'],[11.55,'shutter'],[12.22,'swish'],[12.6,'thud'],
    [12.85,'whoosh'],[13.32,'tick'],[13.58,'tick'],[13.84,'tick'],[14.1,'tick'],[14.36,'tick'],[14.62,'tick'],[14.88,'tick'],[15.1,'ding'],
    [15.62,'whoosh'],[16.28,'chime'],[17.08,'whoosh'],[17.55,'pop'],[18.02,'whoosh'],[19.06,'impact'],
    [20.15,'whoosh'],[20.9,'slidedown'],[21.9,'thud'],[22.41,'paper'],[23.45,'pop'],[24.45,'scratch'],[24.98,'impact'],
    [26.2,'whoosh'],[26.89,'swish'],
    [27.72,'whoosh'],[28.5,'click'],[29.17,'pop'],[30.46,'typekey'],[31.57,'cash'],
    [32.23,'whoosh'],[32.8,'paper'],[34.85,'slidedown'],[35.1,'scratch'],
    [36.1,'whoosh'],[37.14,'impact'],[37.5,'thud'],
    [38.16,'whoosh'],[39.9,'paper'],[41.15,'chime'],
    [42.62,'whoosh'],[42.99,'boing'],[43.91,'pop'],
    [44.69,'whoosh'],[45.49,'swish'],[46.99,'slidedown'],[47.45,'thud'],[47.86,'ding'],[49.15,'slidedown'],
    [49.5,'whoosh'],[49.97,'pop'],[50.6,'thud'],[50.95,'impact'],
    [51.3,'whoosh'],[51.9,'riser'],[52.5,'chime'],[54.25,'swish'],[55.18,'ding'],[55.9,'swish'],[56.97,'buzz'],
    [57.62,'whoosh'],[58.56,'impact'],[60.3,'riser'],[60.85,'impact'],
    [62.12,'whoosh'],[62.63,'impact'],[63.0,'swish'],[64.25,'chime']],
  fps:30};
window.GVS={S,PANELS,SHOTS,ucAt,zAt,hero,stele,tablet,kline,rays,nike,hypnos,rope,fillers};
})();
