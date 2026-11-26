// LINOCUT PRINT: scenes
(function(){
const H=window.H, LN=window.LN, {INK,RED}=LN, PI=Math.PI, TAU=PI*2;
const E=LN.EX, ex=n=>E[n];
const tw=H.tw, seg=H.seg, lerp=H.lerp, clamp=H.clamp;
let CAM={x:960,y:540,z:1,rot:0}; let POST=[];
const cam=(L,x,y,z,rot=0)=>{CAM={x,y,z,rot};LN.cam(L,x,y,z,rot);};
const w2s=(x,y)=>[(x-CAM.x)*CAM.z+960,(y-CAM.y)*CAM.z+540];
const wtext=(L,str,x,y,mode,o={})=>{const[sx,sy]=w2s(x,y);return LN.text(L,str,sx,sy,mode,{...o,sc:(o.sc==null?1:o.sc)*CAM.z});};
const shk=(t,t0,d=.4,a=14)=>H.shake(t,t0,d,a);
// generic pop scale with overshoot
const pop=(t,t0,d=.3)=>H.pop(t,t0,d);
const rr=(seed)=>H.rng(seed);

// ---------- props ----------
const P_=LN.PROPS;
P_.dumbbell=(L,t)=>{const k=L.k;LN.IK(k);k.lineWidth=9;k.lineCap='butt';k.beginPath();k.moveTo(-46,4);k.lineTo(46,4);k.stroke();
  for(const sx of[-1,1]){k.beginPath();k.roundRect(sx*38-11,-26,22,60,5);k.fill();k.beginPath();k.roundRect(sx*54-7,-18,14,44,4);k.fill();}
  LN.CV(k);k.lineWidth=2.4;k.beginPath();for(const sx of[-1,1]){k.moveTo(sx*38-4,-20);k.lineTo(sx*38-4,26);}k.stroke();LN.IK(k);};
P_.burger=(L,t)=>{const k=L.k,r=L.r;LN.B(L,c=>{c.save();c.rotate(LN.curA);c.translate(0,-6);c.scale(1.25,1.25)});
  const x0=8;
  LN.CV(k);k.beginPath();k.ellipse(x0+30,0,46,40,0,0,TAU);k.fill();LN.IK(k);
  // top bun
  k.beginPath();k.moveTo(x0-10,-8);k.quadraticCurveTo(x0-8,-42,x0+30,-42);k.quadraticCurveTo(x0+68,-42,x0+70,-8);k.closePath();k.fill();
  LN.CV(k);k.beginPath();for(let i=0;i<7;i++){const a=i*.9;k.ellipse(x0+8+i*9,-30+Math.sin(a*2)*5,2.4,1.4,.3,0,TAU);}k.fill();
  k.lineWidth=2.4;k.beginPath();k.moveTo(x0+46,-36);k.quadraticCurveTo(x0+62,-30,x0+64,-14);k.stroke();LN.IK(k);
  // tomato (red) + lettuce zigzag
  LN.spot(L,c=>{c.rect(x0-8,-6,78,9);});
  k.lineWidth=4;k.beginPath();k.moveTo(x0-10,6);for(let i=0;i<=10;i++)k.lineTo(x0-10+i*8,i%2?11:4);k.stroke();
  k.beginPath();k.roundRect(x0-6,12,74,13,6);k.fill();
  k.beginPath();k.moveTo(x0-8,29);k.lineTo(x0+68,29);k.quadraticCurveTo(x0+66,42,x0+30,42);k.quadraticCurveTo(x0-6,42,x0-8,29);k.fill();
  LN.B(L,c=>c.restore());};
P_.phone=(L,t,o,P)=>{const k=L.k;LN.B(L,c=>{c.save();c.translate(-2,6);c.rotate(o.phoneRot||0)});
  LN.CV(k);k.beginPath();k.roundRect(-22,-36,44,72,8);k.fill();LN.IK(k);k.beginPath();k.roundRect(-18,-32,36,64,7);k.fill();
  LN.CV(k);k.beginPath();k.roundRect(-14,-27,28,52,3);k.fill();LN.IK(k);
  k.lineWidth=2.5;k.beginPath();for(let i=0;i<4;i++){const y=-20+i*11+((t*30)%11);if(y<22){k.moveTo(-9,y);k.lineTo(9,y);}}k.stroke();
  LN.B(L,c=>c.restore());};
P_.fork=(L,t)=>{const k=L.k;LN.B(L,c=>{c.save();c.rotate(LN.curA+PI*.85)});LN.IK(k);k.lineWidth=5;k.lineCap='round';k.beginPath();k.moveTo(0,-4);k.lineTo(0,-62);k.stroke();
  k.lineWidth=3;k.beginPath();for(const x of[-6,0,6]){k.moveTo(x,-60);k.lineTo(x,-78);}k.stroke();
  // leaf on fork
  LN.spot(L,c=>{c.ellipse(0,-80,9,6,0,0,TAU)});LN.B(L,c=>c.restore());};
P_.bowl=(L,t)=>{const k=L.k;LN.B(L,c=>{c.save();c.rotate(LN.curA);c.translate(18,-14)});
  LN.CV(k);k.beginPath();k.ellipse(0,0,74,46,0,0,TAU);k.fill();LN.IK(k);
  // greens heap (carved leaves on ink) + tomatoes
  k.beginPath();k.ellipse(0,-6,58,26,0,PI,TAU);k.fill();
  LN.CV(k);k.beginPath();for(let i=0;i<7;i++){const x=-44+i*14,y=-12-Math.sin(i*1.3)*8;LN.lens(k,x,y,x+12,y-10,4);}k.fill();LN.IK(k);
  LN.spot(L,c=>{c.arc(-20,-18,9,0,TAU);c.moveTo(30,-16);c.arc(22,-16,8,0,TAU);c.moveTo(10,-30);c.arc(4,-28,7,0,TAU);});
  k.beginPath();k.moveTo(-64,-4);k.lineTo(64,-4);k.quadraticCurveTo(60,40,0,42);k.quadraticCurveTo(-60,40,-64,-4);k.fill();
  LN.CV(k);k.lineWidth=2.4;k.beginPath();k.moveTo(-56,6);k.quadraticCurveTo(0,16,56,6);k.moveTo(-48,18);k.quadraticCurveTo(0,28,48,18);k.stroke();LN.IK(k);
  LN.B(L,c=>c.restore());};

// ---------- scenery helpers ----------
function nightSky(L,ox,oy){LN.IK(L.k);LN.sky(L.k,LN.SKYN,ox,oy);}
function daySky(L,ox,oy){LN.IK(L.k);LN.sky(L.k,LN.SKYD,ox,oy);}
function ground(L,ox,y,h=500,rev=false){const k=L.k;LN.IK(k);k.drawImage(LN.GRND.c,ox,y,LN.GRND.W,h);}
function sun(L,x,y,R,t,rays=true){
  const r=L.r;LN.spot(L,c=>{c.arc(x,y,R,0,TAU);});
  r.save();r.globalCompositeOperation='destination-out';r.beginPath();
  for(let i=1;i<6;i++){const rad=R*(.32+i*.13);r.moveTo(x+rad,y);r.arc(x,y,rad,0,TAU);}
  r.lineWidth=R*.028;r.stroke();
  r.beginPath();const rg=rr(77);for(let i=0;i<40;i++){const a=rg()*TAU,a2=a+.2+rg()*.4,rad=R*(.38+rg()*.55);LN.lens(r,x+Math.cos(a)*rad,y+Math.sin(a)*rad,x+Math.cos(a2)*rad,y+Math.sin(a2)*rad,R*.012);}r.fill();
  r.restore();
  if(rays){const n=36;LN.RD(r);r.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU+t*.05;const r0=R*1.1,r1=R*(1.35+(i%3)*.12+Math.sin(t*2+i)*.03);LN.gouge(r,x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,R*.05);}r.fill();
    LN.CV(L.k);L.k.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU+t*.05;const r0=R*1.1,r1=R*(1.35+(i%3)*.12+Math.sin(t*2+i)*.03);LN.gouge(L.k,x+Math.cos(a)*r0,y+Math.sin(a)*r0,x+Math.cos(a)*r1,y+Math.sin(a)*r1,R*.05);}L.k.fill();LN.IK(L.k);}
}
function snow(L,t,n,seed,x0,y0,w,h,mode='carve',sz=1){const k=L.k;const g=rr(seed);mode==='carve'?LN.CV(k):LN.IK(k);k.beginPath();
  for(let i=0;i<n;i++){const sp=.6+g()*.8,px=g(),py=g(),s=(1.5+g()*3)*sz;const x=x0+((px*w+t*40*sp+Math.sin(t*1.3+i)*14)%w+w)%w,y=y0+((py*h+t*90*sp)%h);k.moveTo(x+s,y);k.arc(x,y,s,0,TAU);}
  k.fill();LN.IK(k);}
function rays(L,cx,cy,n,r0,r1,th,t,seed,mode='carve',a0=0,a1=TAU){const k=L.k;const g=rr(seed);mode==='carve'?LN.CV(k):LN.IK(k);k.beginPath();
  for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+g()*.6)/n+Math.sin(t*.6+i)*.01;const q0=r0*(.9+g()*.3),q1=r1*(.7+g()*.5);LN.lens(k,cx+Math.cos(a)*q0,cy+Math.sin(a)*q0,cx+Math.cos(a)*q1,cy+Math.sin(a)*q1,th*(.5+g()));}
  k.fill();LN.IK(k);}
function firework(L,t,t0,x,y,R,red,seed){const p=seg(t,t0,t0+1.5);if(p<=0||p>=1)return;const k=L.k,g=rr(seed);const e=H.ease.out(p);
  const path=c=>{for(let i=0;i<28;i++){const a=i/28*TAU+g()*.1;const r1=R*e*(.8+g()*.3),r0=r1*(.25+p*.5);const dr=p*p*R*.35;
    LN.gouge(c,x+Math.cos(a)*r1,y+Math.sin(a)*r1+dr,x+Math.cos(a)*r0,y+Math.sin(a)*r0+dr*.5,(1-p)*11+1.5);}
    if(p<.12){c.moveTo(x+R*.15,y);c.arc(x,y,R*.15*(1-p/.12),0,TAU);}};
  if(red)LN.spot(L,path);else LN.carve(L,path);}
function calendarPage(L,x,y,w,h,head,num,t,o={}){ // world coords, top-left
  const k=L.k;
  LN.carve(L,c=>{c.rect(x-14,y-14,w+28,h+28)});
  LN.IK(k);k.lineWidth=8;k.strokeRect(x,y,w,h);
  k.fillRect(x,y,w,h*.2);
  // rings
  k.lineWidth=7;k.lineCap='round';k.beginPath();for(let i=0;i<6;i++){const rx=x+w*(.14+i*.144);k.moveTo(rx,y+14);k.lineTo(rx,y-22);}k.stroke();
  wtext(L,head,x+w/2,y+h*.105,'cut',{size:o.hs||w*.15});
  if(num)wtext(L,num,x+w/2,y+h*.6,'red',{size:o.ns||h*.6,clean:false});
  // page curl shading
  k.beginPath();for(let i=0;i<6;i++){const yy=y+h-8-i*9;LN.gouge(k,x+w-6,yy,x+w-60-i*14,yy+2,4-i*.4);}k.fill();
}

// ---------- shots ----------
const SH=[];const shot=(a,b,draw,tin)=>SH.push({a,b,draw,tin});

// ===== S0/S1 night hill + oath + fireworks
const tr0=LN.track([
  [0,{x:620,y:850,s:1.5,aF1:1.35,aF2:1.0,aB1:.55,aB2:2.1,hd:-.02,...ex('determined'),lx:1}],
  [.95,{aF1:2.5,aF2:.35,hd:-.13,lean:-.04,br:-.8},'back'],
  [1.75,{aF1:2.62,aF2:.25,hy:-5,ms:.25},'inOut'],
  [2.6,{aF1:2.58,hy:-2},'inOut'],
  [3.06,{aF1:2.5,hy:0}],
  // S1: anticipation crouch, then fist pump on "different"
  [3.5,{aF1:.7,aF2:2.25,aB1:.35,aB2:2.3,lean:.12,hd:.05,lF1:.35,lF2:-.7,lB1:-.18,lB2:-.4,...ex('grin'),ms:.5,mo:.1}],
  [4.55,{aF1:.55,aF2:2.4,lean:.18,lF1:.42,lF2:-.85,hd:.08}],
  [4.85,{aF1:2.55,aF2:.2,aB1:.6,aB2:2.0,lean:-.08,hd:-.15,lF1:.08,lF2:-.05,lB1:-.08,lB2:-.03,hy:-10,ms:1,mo:.55,br:-.6},'back'],
  [5.5,{aF1:2.5,hy:0,mo:.35}],
  [6,{}],
]);
function nightScene(L,t,camv){
  const[cx,cy,cz]=camv;cam(L,cx,cy,cz);const k=L.k;
  nightSky(L,-420+cx*.15,-160+cy*.1);
  // calendar glow rays
  rays(L,1400,420,46,300,1100,7,t,3);
  calendarPage(L,1170,170,460,560,'JANUARY','1',t,{ns:360});
  snow(L,t,90,5,-200,-150,2400,1000,'carve');
  // ground (snow): carve, then hatch
  LN.carve(L,c=>{c.moveTo(-600,840);c.quadraticCurveTo(700,800,2600,830);c.lineTo(2600,1800);c.lineTo(-600,1800);c.closePath();});
  ground(L,-400,840,620);
  const P=LN.at(tr0,t);
  LN.fig(L,P,{t,shadow:[2.0,-.2],lit:1});
  for(const f of[[3.25,1120,230,240,1,1],[3.75,430,170,200,0,2],[4.78,880,260,380,1,3],[4.95,1350,150,230,0,4],[5.35,560,250,190,1,5]])firework(L,t,f[0],f[1],f[2],f[3],f[4],f[5]);
  return P;
}
shot(0,3.06,(L,t)=>{
  const e=tw(t,0,3.06,'inOut');nightScene(L,t,[lerp(980,880,e),lerp(560,520,e),lerp(1.0,1.12,e)]);
});
shot(3.06,5.87,(L,t)=>{
  const e=tw(t,3.06,5.87,'out');const[sx,sy]=shk(t,4.78,.5,16);
  nightScene(L,t,[lerp(430,420,e)+sx,lerp(400,385,e)+sy,lerp(1.7,1.85,e)]);
  LN.text(L,'THIS YEAR',470,200,'cut',{size:124,rev:tw(t,3.1,3.55,'out')});
  LN.text(L,'DIFFERENT.',490,360,'cutred',{size:140,sc:pop(t,4.76,.35),rot:-.04});
});

// ===== S2 gym: 5 DAYS A WEEK
const tr2=LN.track([
  [5.87,{x:540,y:1000,s:1.75,aF1:.15,aF2:.5,aB1:-.15,aB2:.35,...ex('determined'),pF:'dumbbell',lx:1}],
  [6.25,{aF2:2.45,lean:-.05},'out'],
  [6.6,{aF2:.55,lean:0},'inOut'],
  [6.95,{aF2:2.45,lean:-.05},'out'],
  [7.1,{aF1:.4,aF2:2.2,lF1:.22,lF2:-.42,hy:6}],
  [7.4,{aF1:2.3,aF2:.35,lean:-.06,lF1:.1,lF2:-.05,hy:-4,...ex('grin')},'back'],
  [8.4,{aF1:2.28,hy:0}],
]);
shot(5.87,8.37,(L,t)=>{
  const e=tw(t,5.87,8.37,'inOut');cam(L,lerp(960,990,e),lerp(540,530,e),lerp(1,1.05,e));const k=L.k;
  daySky(L,-300,-380);
  // floor
  LN.IK(k);k.fillRect(-200,1000,2400,8);
  k.beginPath();for(let i=-14;i<16;i++){LN.lens(k,960+i*60,1010,960+i*190,1300,2.4);}k.fill();
  const P=LN.at(tr2,t);
  LN.fig(L,P,{t,shadow:[-1.3,-.2],lit:-1});
  // week boxes
  for(let i=0;i<7;i++){const x=1040+i*118,y=180;k.lineWidth=6;LN.IK(k);k.strokeRect(x,y,98,98);
    if(i<5){const tt=7.19+i*.12;const s=pop(t,tt,.22);if(s>0){LN.B(L,c=>{c.save();c.translate(x+49,y+49);c.scale(s,s);c.rotate(-.06+i*.03)});
      LN.spot(L,c=>{c.rect(-40,-40,80,80)});LN.CV(L.r);L.r.lineWidth=9;L.r.lineCap='round';L.r.beginPath();L.r.moveTo(-22,2);L.r.lineTo(-6,20);L.r.lineTo(24,-18);L.r.stroke();
      LN.B(L,c=>c.restore());}}}
  wtext(L,'5 DAYS',1450,500,'ink',{size:220,rev:tw(t,7.15,7.45,'out')});
  wtext(L,'A WEEK',1450,700,'ink',{size:140,rev:tw(t,7.6,7.85,'out')});
});

// ===== S3 junk food
const tr3=LN.track([
  [8.3,{x:640,y:1060,s:1.75,aF1:1.05,aF2:1.55,aB1:-.1,aB2:.4,...ex('tempted'),pF:'burger',lx:1.5,hd:.06}],
  [8.75,{aF1:1.15,aF2:1.35,lean:.06,hd:.1}],
  [9.0,{aF1:1.6,aF2:.12,lean:-.14,hd:-.18,...ex('disgust'),aB1:.9,aB2:1.9},'back'],
  [9.7,{aF1:1.55}],
]);
shot(8.37,9.67,(L,t)=>{
  const[sx,sy]=shk(t,9.07,.35,14);cam(L,960+sx,540+sy,1);const k=L.k;
  rays(L,1150,420,60,160,1400,9,t,9,'ink');
  LN.carve(L,c=>c.arc(1150,420,190,0,TAU));
  const P=LN.at(tr3,t);const o=LN.fig(L,P,{t,lit:1});
  // red X slashes over the burger
  const b=o.hF;const p1=tw(t,9.05,9.15,'out'),p2=tw(t,9.12,9.24,'out');
  const X=(c,ax,ay,bx,by,p)=>{if(p>0)LN.gouge(c,ax,ay,ax+(bx-ax)*p,ay+(by-ay)*p,26);};
  if(p1>0)LN.spot(L,c=>{X(c,b[0]-30,b[1]-130,b[0]+250,b[1]+120,p1);X(c,b[0]+250,b[1]-130,b[0]-30,b[1]+120,p2);},false);
  wtext(L,'NO MORE',1480,770,'ink',{size:110,rev:tw(t,8.4,8.6,'out')});
  wtext(L,'JUNK FOOD',1450,920,'ink',{size:150,rev:tw(t,8.8,9.05,'out')});
});

// ===== S4 bed, 2:00, phone flung
const tr4=LN.track([
  [9.6,{x:640,y:690,s:1.15,f:1,lF1:1.52,lF2:-.04,lB1:1.5,lB2:-.02,lean:-.42,hd:.25,aF1:1.0,aF2:1.75,aB1:.5,aB2:1.4,...ex('zombie'),lx:1.5,ly:1,pF:'phone',idle:.4}],
  [11.5,{hd:.27}],
  [11.75,{...ex('shock'),lx:1.5,ly:1,hd:.05,lean:-.3},'back'],
  [12.0,{aF1:.4,aF2:1.9,lean:-.25},'inOut'],
  [12.25,{aF1:2.6,aF2:.2,pF:null,lean:-.2},'back'],
  [12.7,{aF1:2.2,aF2:.6,lean:-.45,hd:.1,...ex('calm'),lid:.95}],
  [13.1,{aF1:1.6,aF2:1.0}],
]);
shot(9.67,13.06,(L,t)=>{
  const e=tw(t,9.67,13.06,'inOut');const[sx,sy]=shk(t,12.25,.3,8);
  cam(L,lerp(680,660,e)+sx,lerp(470,460,e)+sy,lerp(1.75,1.9,e));const k=L.k;
  LN.IK(k);k.fillRect(-400,-400,2800,1900);
  LN.CV(k);k.globalAlpha=.5;k.drawImage(LN.GRND.c,-300,-200,2800,700);k.globalAlpha=1;LN.IK(k);
  const P=LN.at(tr4,t);
  const pos=LN.pos(P,{t});
  let ph=pos.hF,phRot=0,held=t<12.25;
  if(!held){const u=t-12.25;const r0=LN.pos(LN.at(tr4,12.249),{t:12.249}).hF;ph=[r0[0]+u*1400,r0[1]-u*700+u*u*1400];phRot=u*14;}
  const hd=pos.head;const ang=Math.atan2(hd[1]-ph[1],hd[0]-ph[0]);
  const glow=held?1:clamp(1-(t-12.25)*3);
  if(glow>0)rays(L,ph[0],ph[1],34,25,420*glow,10,t,4,'carve',ang-.7,ang+.7);
  // bed + headboard + pillow
  LN.carve(L,c=>{c.roundRect(380,690,900,40,10);c.ellipse(500,600,60,95,-.3,0,TAU)});
  LN.carveStroke(L,c=>{c.moveTo(400,690);c.lineTo(400,380)},14);LN.inkStroke(L,c=>{c.moveTo(400,700);c.lineTo(400,380)},16);
  LN.IK(k);k.beginPath();for(let i=0;i<9;i++){LN.lens(k,400+i*100,712,470+i*100,716,3);}k.fill();
  LN.fig(L,P,{t,lit:1,seed:2});
  const bl=c=>{c.moveTo(600,690);c.quadraticCurveTo(620,600,720,610);c.quadraticCurveTo(900,600,1060,640);c.quadraticCurveTo(1130,660,1120,690);c.closePath();};
  LN.carveStroke(L,bl,14);LN.ink(L,bl);
  LN.CV(k);k.beginPath();for(let i=0;i<9;i++){LN.gouge(k,660+i*50,625,630+i*50,684,6);}k.fill();LN.IK(k);
  if(!held){LN.B(L,c=>{c.save();c.translate(ph[0],ph[1]);c.rotate(phRot)});P_.phone(L,t,{},P);LN.B(L,c=>c.restore());}
  // wall clock
  LN.carveStroke(L,c=>c.rect(820,250,280,140),8);
  LN.carve(L,c=>c.rect(838,268,244,104));
  const tm=t<11.6?'1:59':'2:00';
  wtext(L,tm,960,323,'red',{size:96,clean:true,sc:t<11.6?1:lerp(1.3,1,tw(t,11.6,11.8,'out'))});
});

// ===== S5 week 1 calendar
const tr5=LN.track([
  [13.0,{x:220,y:1050,s:1.3,wk:1,...ex('happy'),lx:1}],
  [14.85,{x:880,wk:1}],
  [15.15,{wk:0,aF1:2.9,aF2:.2,hy:-4,...ex('grin')},'back'],
  [15.9,{aF1:2.85}],
]);
function janGrid(L,x0,y0,cw,ch,start,t,marks){
  const k=L.k;LN.IK(k);k.lineWidth=5;
  for(let r=0;r<=5;r++){k.beginPath();k.moveTo(x0,y0+r*ch);k.lineTo(x0+7*cw,y0+r*ch);k.stroke();}
  for(let c=0;c<=7;c++){k.beginPath();k.moveTo(x0+c*cw,y0);k.lineTo(x0+c*cw,y0+5*ch);k.stroke();}
  k.font='400 '+(ch*.3|0)+'px "Alfa Slab One"';k.textAlign='left';k.textBaseline='top';
  for(let d=1;d<=31;d++){const i=d-1+start,c=i%7,r=(i/7)|0;if(r>4)continue;k.fillText(String(d),x0+c*cw+10,y0+r*ch+8);}
}
shot(13.06,15.84,(L,t)=>{
  const e=tw(t,13.06,15.84,'inOut');cam(L,lerp(940,1000,e),lerp(560,540,e),lerp(1.02,1.08,e));const k=L.k;
  LN.IK(k);k.fillRect(110,40,1700,140);wtext(L,'JANUARY',960,112,'cut',{size:96});
  janGrid(L,110,180,243,160,0,t);
  // week-1 crosses
  for(let i=0;i<7;i++){const tt=13.32+i*.25;const p=tw(t,tt,tt+.14,'out'),p2=tw(t,tt+.07,tt+.2,'out');if(p<=0)continue;const x=110+i*243+121,y=260;
    LN.spot(L,c=>{LN.gouge(c,x-80,y-55,x-80+160*p,y-55+110*p,20);if(p2>0)LN.gouge(c,x+80,y-55,x+80-160*p2,y-55+110*p2,20);},false);}
  const P=LN.at(tr5,t);P.ph=(P.x-220)/LN.stride(1.3,0)*TAU;
  // floor strip
  LN.carve(L,c=>c.rect(-200,960,2400,300));ground(L,-300,1000,260);LN.IK(k);k.fillRect(-200,1036,2400,6);
  LN.fig(L,P,{t,shadow:[-1.2,-.08],lit:-1});
  if(t>13.7)LN.carve(L,c=>c.rect(1150,700,620,200));wtext(L,'WEEK 1',1460,800,'ink',{size:180,rev:tw(t,13.7,14.1,'out')});
});

// ===== S6a up early (sunrise)
const tr6a=LN.track([
  [15.7,{x:760,y:880,s:1.1,aF1:.6,aF2:2.4,aB1:-.4,aB2:2.2,lean:.12,hd:.25,...ex('yawn'),lid:.9}],
  [16.3,{aF1:2.6,aF2:.6,aB1:-2.5,aB2:-.5,lean:-.1,hd:-.2,hy:-2,...ex('yawn')},'inOut'],
  [16.55,{aF1:2.75,aF2:.15,aB1:-2.75,aB2:-.1,hy:-14,...ex('grin'),lean:-.06,hd:-.08},'back'],
  [17.2,{hy:0}],
]);
shot(15.84,17.15,(L,t)=>{
  const e=tw(t,15.84,17.15,'out');cam(L,960,lerp(560,530,e),lerp(1,1.06,e));const k=L.k;
  daySky(L,-400,-420);
  sun(L,1120,lerp(860,680,e),300,t);
  // dark hill
  const hill=c=>{c.moveTo(-300,900);c.quadraticCurveTo(700,820,1300,870);c.quadraticCurveTo(1800,900,2300,880);c.lineTo(2300,1400);c.lineTo(-300,1400);c.closePath();};
  LN.ink(L,hill);
  LN.CV(k);k.drawImage(LN.G2,-300,920,1200,500);k.drawImage(LN.G2,900,930,1400,500);LN.IK(k);
  const P=LN.at(tr6a,t);LN.fig(L,P,{t,lit:1,seed:1});
  // alarm clock ringing
  const jx=Math.sin(t*90)*3*(t<16.6?1:0);LN.B(L,c=>{c.save();c.translate(1000+jx,860);c.rotate(Math.sin(t*70)*.06)});
  LN.carve(L,c=>{c.arc(0,-30,44,0,TAU)});LN.ink(L,c=>{c.arc(0,-30,36,0,TAU);c.moveTo(-20,-62);c.arc(-26,-66,14,0,TAU);c.moveTo(34,-66);c.arc(26,-66,14,0,TAU)});
  LN.carve(L,c=>{c.arc(0,-30,27,0,TAU)});LN.inkStroke(L,c=>{c.moveTo(0,-30);c.lineTo(0,-48);c.moveTo(0,-30);c.lineTo(12,-26)},5);
  if(t<16.6){LN.inkStroke(L,c=>{for(const s of[-1,1]){c.moveTo(s*52,-70);c.lineTo(s*70,-84);c.moveTo(s*56,-40);c.lineTo(s*78,-40);}},5);}
  LN.B(L,c=>c.restore());
  LN.text(L,'UP EARLY',520,200,'ink',{size:150,rev:tw(t,16.2,16.5,'out')});
});

// ===== S6b eating clean
const tr6b=LN.track([
  [17.1,{x:820,y:1190,s:2.0,aB1:.9,aB2:1.3,aF1:.6,aF2:2.2,pB:'bowl',pF:'fork',...ex('happy'),lx:1.5}],
  [17.4,{aF1:.75,aF2:2.55,hd:.05,mo:.4},'inOut'],
  [17.6,{aF1:.6,aF2:2.2,...ex('chew')},'inOut'],
  [17.85,{aF1:.75,aF2:2.55,mo:.4},'inOut'],
  [18.05,{aF1:.6,aF2:2.2,...ex('chew')},'inOut'],
  [18.45,{...ex('happy')}],
]);
shot(17.15,18.4,(L,t)=>{
  const e=tw(t,17.15,18.4,'inOut');cam(L,lerp(940,980,e),540,lerp(1,1.04,e));const k=L.k;
  daySky(L,-500,-300);
  rays(L,820,400,48,240,1100,8,t,12,'ink');
  const P=LN.at(tr6b,t);
  P.mo=P.mo+(P.lid>.2?Math.max(0,Math.sin(t*22))*.25:0);
  LN.fig(L,P,{t,lit:1,seed:3});
  LN.text(L,'EATING',1460,330,'ink',{size:150,rev:tw(t,17.3,17.55,'out')});
  LN.text(L,'CLEAN',1460,500,'cutred',{size:170,rev:tw(t,17.75,18.0,'out')});
});

// ===== S6c unstoppable run  +  S7a slows into week 2
function runX(t){ // continuous track for 18.4 -> 22.6
  const v0=720;if(t<20.38)return v0*(t-18.4);const T=2.3,D=v0*T/3;return v0*(20.38-18.4)+D*H.ease.out(seg(t,20.38,20.38+T));}
const tr6c=LN.track([
  [18.4,{y:860,s:1.1,wk:1,run:1,...ex('grin'),wind:.5,lx:1}],
  [18.95,{hy:0,...ex('determined'),ms:.6}],
  [19.12,{hy:-70,...ex('grin'),mo:.6},'out'],
  [19.5,{hy:0},'in'],
  [20.38,{hy:0,run:1,...ex('happy')}],
  [21.2,{run:.45,...ex('tired'),wind:.2}],
  [22.0,{run:0,wk:.9,...ex('sad')}],
  [22.65,{wk:0,lean:.32,hd:.45,aF1:-.05,aF2:.1,aB1:.05,aB2:.1,...ex('sad'),lid:.5,lx:1,ly:2,lF1:.12,lF2:-.15,lB1:-.1,lB2:-.12}],
  [23.3,{lean:.36,hd:.5}],
]);
function runWorld(L,t,stage){
  const x=runX(t);const k=L.k;
  const ex_=x+700;cam(L,ex_+260,540,1);
  // sky
  const dusk=clamp((t-20.4)/2);
  daySky(L,ex_-1500-x*.05,-420);
  const sy=lerp(560,1150,tw(t,20.4,22.4,'in'));
  sun(L,ex_+500-x*.04,sy,330,t);
  if(dusk>0){ // sky clouding over: heavy ink strokes descend
    LN.IK(k);k.save();k.globalAlpha=1;k.beginPath();const g=rr(31);for(let i=0;i<160*dusk;i++){const yy=-20+g()*620*dusk,xx=ex_-1200+g()*2400,l=100+g()*500;LN.lens(k,xx,yy,xx+l,yy+(g()-.5)*6,2+g()*6);}k.fill();k.restore();}
  // ground: black with speed gouges
  LN.ink(L,c=>c.rect(ex_-1400,860,2900,700));
  LN.CV(k);k.beginPath();const g=rr(8);for(let i=0;i<70;i++){const gx=Math.floor((ex_-1400)/2900)*2900+g()*5800,gy=880+g()*240,l=60+g()*260;LN.gouge(k,gx,gy,gx-l,gy+2,3+g()*4);}k.fill();LN.IK(k);
  if(dusk>0)snow(L,t,Math.floor(140*dusk),12,ex_-1200,-100,2600,1100,'ink',1);
  const P=LN.at(tr6c,t);P.x=ex_;P.ph=x/LN.stride(1.1,P.run)*TAU*(P.run>.5?1:1);
  LN.fig(L,P,{t,lit:1,seed:4});
  if(dusk>0)snow(L,t,Math.floor(60*dusk),13,ex_-1200,-100,2600,1100,'carve',1.3);
}
shot(18.4,20.38,(L,t)=>{
  const[sx,sy]=shk(t,19.06,.45,18);
  runWorld(L,t);
  LN.text(L,'UNSTOPPABLE',960+sx,190+sy,'ink',{size:170,sc:pop(t,19.06,.3)});
});
shot(20.38,23.25,(L,t)=>{
  runWorld(L,t);
  LN.text(L,'WEEK 2',960,200,'ink',{size:190,rev:tw(t,22.35,22.75,'out')});
});

// ===== S7b couch collapse
const tr7b=LN.track([
  [23.2,{x:900,y:960,s:1.25,f:-1,lF1:1.45,lF2:-1.42,lB1:1.35,lB2:-1.3,lean:-.22,hd:.22,aF1:.8,aF2:1.5,aB1:-.6,aB2:.6,pF:'phone',...ex('zombie'),lx:1.5,ly:-.5,idle:.5}],
  [24.9,{lean:-.26}],
  [25.7,{lean:-.55,hy:22,lF1:1.2,lF2:-.9,lB1:1.1,lB2:-.8,hd:.42,aB1:-.2,...ex('zombie'),lid:.7,ms:-.3},'inOut'],
  [26.5,{lean:-.58}],
]);
shot(23.25,26.41,(L,t)=>{
  const e=tw(t,23.25,26.41,'inOut');cam(L,lerp(960,930,e),lerp(540,560,e),lerp(1,1.12,e));const k=L.k;
  // dim room: hatched wall
  LN.IK(k);k.drawImage(LN.SKYD.c,-300,1000,2800,-1150);k.drawImage(LN.GRND.c,-300,-100,2800,1000);
  // window with snow (cold light)
  LN.carve(L,c=>c.rect(1320,140,380,420));LN.IK(k);k.lineWidth=14;k.strokeRect(1320,140,380,420);k.beginPath();k.moveTo(1510,140);k.lineTo(1510,560);k.moveTo(1320,350);k.lineTo(1700,350);k.stroke();
  snow(L,t,26,21,1330,150,360,400,'ink',.8);
  // floor
  LN.carve(L,c=>c.rect(-300,960,2600,400));ground(L,-300,970,300);
  // couch
  const couch=c=>{c.roundRect(560,700,700,250,40);c.roundRect(500,640,120,320,40);c.roundRect(1200,640,120,320,40);};
  LN.carveStroke(L,couch,14);LN.ink(L,couch);
  LN.CV(k);k.lineWidth=3;k.beginPath();k.moveTo(910,720);k.lineTo(910,860);k.moveTo(600,860);k.lineTo(1220,860);k.stroke();
  k.beginPath();for(let i=0;i<8;i++)LN.gouge(k,620+i*80,880,660+i*80,940,5);k.fill();LN.IK(k);
  const P=LN.at(tr7b,t);
  LN.fig(L,P,{t,lit:1,seed:5});
  const pos=LN.pos(P,{t});rays(L,pos.hF[0],pos.hF[1],14,20,150,5,t,8,'carve',-PI*.95,-PI*.45);
  // pizza box
  LN.carveStroke(L,c=>{c.rect(260,930,260,40)},10);LN.ink(L,c=>{c.rect(260,930,260,40)});LN.carve(L,c=>c.rect(276,934,228,22));
  LN.spot(L,c=>{c.moveTo(300,948);c.lineTo(380,936);c.lineTo(370,954);c.closePath();c.moveTo(400,950);c.lineTo(480,938);c.lineTo(470,954);c.closePath();});
  LN.ink(L,c=>{c.moveTo(262,930);c.lineTo(300,830);c.lineTo(540,830);c.lineTo(518,930);c.closePath()});LN.carve(L,c=>{c.moveTo(286,920);c.lineTo(312,846);c.lineTo(522,846);c.lineTo(504,920);c.closePath()});
  // abandoned dumbbell
  LN.B(L,c=>{c.save();c.translate(1440,945);c.rotate(.04)});P_.dumbbell(L,t);LN.B(L,c=>c.restore());
  // FALLS APART: letters crumble
  const word='FALLS APART',sz=150;const wd=LN.measure(word,sz);let xx=960-wd/2;
  if(t>=24.95){for(let i=0;i<word.length;i++){const ch=word[i];const cw=LN.measure(ch,sz)+0;if(ch!==' '){const d=Math.max(0,t-(25.45+i*.05+H.hash(i)*.1));
      const fy=d*d*1400,fr=d*(H.hash(i+3)-.5)*5;LN.text(L,ch,xx+cw/2+d*(H.hash(i+9)-.5)*80,230+fy,'ink',{size:sz,rot:fr,clean:true,rev:tw(t,24.95+i*.02,25.15+i*.02,'out')});}xx+=cw;}}
});

// ===== S8 building of lonely windows
shot(26.41,27.94,(L,t)=>{
  const e=tw(t,26.41,27.5,'out');const k=L.k;
  const wx=960,wy=520;cam(L,lerp(wx,960,e),lerp(wy,560,e),lerp(3.4,.92,e));
  nightSky(L,-500,-300);
  // building
  LN.IK(k);k.fillRect(150,150,1620,1100);
  LN.CV(k);k.lineWidth=2;k.beginPath();for(let y=170;y<1100;y+=28){for(let x=170+(y/28%2)*30;x<1760;x+=120){k.moveTo(x,y);k.lineTo(x+70,y);}}k.stroke();LN.IK(k);
  for(let r=0;r<4;r++)for(let c=0;c<6;c++){const x=230+c*250,y=210+r*230;const cx=x+95,cy=y+75;const me=(r===1&&c===2);
    LN.carve(L,q=>q.rect(x,y,190,150));
    LN.IK(k);k.fillRect(x,y+118,190,32);
    const P={...LN.BASE,x:cx+(me?0:(H.hash(r*7+c)-.5)*40),y:y+146,s:.32,f:H.hash(r*3+c*5)>.5?1:-1,lF1:1.45,lF2:-1.42,lB1:1.35,lB2:-1.3,lean:-.25-H.hash(c+r)*.15,hd:.25,aF1:.8,aF2:1.5,aB1:-.4,aB2:.5,pF:'phone',...ex('zombie'),idle:.6};
    if(!(x+95<CAM.x-1100/CAM.z||x+95>CAM.x+1100/CAM.z))LN.fig(L,P,{t,seed:r*6+c});
    LN.IK(k);k.lineWidth=10;k.strokeRect(x,y,190,150);k.beginPath();k.moveTo(x+95,y);k.lineTo(x+95,y+118);k.stroke();}
  LN.carve(L,c=>c.rect(-500,1100,2900,500));ground(L,-400,1110,400);
  LN.text(L,'NOT ALONE.',960,120,'cutred',{size:120,rev:tw(t,26.85,27.15,'out')});
});

// ===== S9a Strava phone monolith + counter
const tr9a=LN.track([
  [27.9,{x:1050,y:1060,s:1.3,f:-1,aF1:.35,aF2:.5,aB1:-.1,aB2:.3,...ex('worried'),hd:-.28,lx:1,ly:-2}],
  [29.3,{aF1:.3,aF2:.6,hd:-.32}],
  [30.25,{aF1:.35,aF2:.5}],
  [30.55,{...ex('shock'),hd:-.36,aF1:1.3,aF2:.9,aB1:-.6,aB2:.6,lean:-.14,hy:-6,lx:1,ly:-2},'back'],
  [31.6,{aF1:1.2,aF2:1.0,lean:-.16,hy:0}],
  [32,{}],
]);
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
shot(27.94,31.9,(L,t)=>{
  const e=tw(t,27.94,31.9,'inOut');const[sx,sy]=shk(t,31.12,.35,10);cam(L,lerp(940,990,e)+sx,lerp(560,540,e)+sy,lerp(1.0,1.06,e));const k=L.k;
  daySky(L,-400,-420);
  LN.carve(L,c=>c.rect(-300,980,2600,500));ground(L,-300,1000,300);LN.IK(k);k.fillRect(-300,1000,2600,6);
  // phone monolith
  const ph=c=>c.roundRect(250,70,560,1200,70);
  LN.carveStroke(L,ph,16);LN.ink(L,ph);
  LN.CV(k);k.beginPath();k.roundRect(292,180,476,1000,18);k.fill();k.beginPath();k.roundRect(470,112,120,16,8);k.fill();
  // side highlight gouges on the phone body
  k.beginPath();for(let i=0;i<22;i++){const y=120+i*48;LN.gouge(k,258,y,282,y+20,4);}k.fill();LN.IK(k);
  // app header
  LN.spot(L,c=>c.rect(292,180,476,130),false);
  LN.text(L,'STRAVA',...w2s(530,248),'cutr',{size:78*CAM.z,clean:true});
  // activity bars on screen, growing
  const g=rr(17);LN.IK(k);for(let i=0;i<14;i++){const hgt=(120+g()*360)*tw(t,28.3+i*.05,29.3+i*.05,'out');k.fillRect(318+i*31,1120-hgt,20,hgt);}
  k.fillRect(310,1124,440,6);
  const P=LN.at(tr9a,t);LN.fig(L,P,{t,shadow:[1.2,-.18],lit:-1,seed:6});
  // counter
  if(t>=30.16){const v=31e6*H.ease.out(seg(t,30.16,31.1));const str=fmt(v)+(t>=31.1?'+':'');
    LN.text(L,str,1395,250,'ink',{size:132,clean:t<31.1,sc:t>=31.1?pop(t,31.1,.3)*.0+lerp(1.15,1,tw(t,31.1,31.3,'out')):1});}
  LN.text(L,'WORKOUTS',1395,410,'cutred',{size:112,rev:tw(t,31.5,31.8,'out')});
});

// ===== S9b activity ridge across January
const XD=d=>200+(d-1)*150, XDROP=XD(15);
function ridgeY(x){if(x<XDROP)return 520-(x<600?(600-x)*.05:0)+H.noise(x*.004,3)*38+H.noise(x*.021,4)*12;
  if(x<XDROP+70)return lerp(ridgeY(XDROP-1),880,(x-XDROP)/70);return 880+H.noise(x*.006,5)*16+H.noise(x*.03,6)*6;}
function charX9(t){return t<34.79?lerp(260,XDROP-36,seg(t,31.9,34.79)):XDROP-36+(t>35.37?(t-35.37)*150:0);}
const tr9b=LN.track([
  [31.9,{s:.95,wk:1,run:.75,...ex('determined'),ms:.3,wind:.4}],
  [34.6,{wk:1,run:.75}],
  [34.85,{wk:0,run:0,lean:-.25,aF1:2.6,aF2:.3,aB1:-2.4,aB2:-.3,...ex('shock'),hd:.3,lx:2,ly:3,lF1:.15,lF2:-.1,lB1:-.25,lB2:-.05},'out'],
  [35.37,{lean:.25,aF1:3.2,aB1:-3.4,hd:.2}],
  [35.8,{lean:-.2,aF1:2.8,aF2:.4,aB1:-2.6,aB2:-.4,lF1:1.4,lF2:-.2,lB1:1.2,lB2:-.3,...ex('shock'),rot:-.3}],
  [36.0,{lean:-.15,rot:0,aF1:.6,aF2:.3,aB1:-.6,aB2:.3,lF1:1.5,lF2:-.25,lB1:1.35,lB2:-.35,...ex('confused'),lid:.3},'out'],
]);
function ridgeDraw(L,x0,x1,t){const k=L.k;
  const top=c=>{c.moveTo(x0,1700);for(let x=x0;x<=x1;x+=12)c.lineTo(x,ridgeY(x));c.lineTo(x1,1700);c.closePath();};
  LN.carveStroke(L,c=>{c.moveTo(x0,ridgeY(x0));for(let x=x0;x<=x1;x+=12)c.lineTo(x,ridgeY(x));},14);
  LN.ink(L,top);
  // strata carved
  LN.CV(k);k.beginPath();const g=rr(41);for(let i=0;i<260;i++){const x=x0+g()*(x1-x0),y=ridgeY(x)+30+g()*620,l=30+g()*220;LN.lens(k,x,y,x+l,y+(g()-.5)*6,1.5+g()*3.5);}k.fill();
  k.lineWidth=3;k.beginPath();k.moveTo(x0,ridgeY(x0)+16);for(let x=x0;x<=x1;x+=12)k.lineTo(x,ridgeY(x)+16);k.stroke();LN.IK(k);
}
shot(31.9,36.33,(L,t)=>{
  const k=L.k;const P=LN.at(tr9b,t);const x=charX9(t);
  let fy=ridgeY(x);if(t>35.37){const u=tw(t,35.37,35.8,'in');fy=lerp(ridgeY(XDROP-36),880+(1-u)*0,u);}
  const camx=lerp(x+380,x+200,tw(t,34.4,35.0)),camy=lerp(fy,860,tw(t,35.2,35.9))+60;const[sx,sy]=shk(t,35.8,.45,18);
  cam(L,camx+sx,camy-40+sy,.78);
  daySky(L,camx-1600,camy-1100);
  ridgeDraw(L,camx-1400,camx+1400,t);
  // January day ticks carved into the data mass
  for(let d=1;d<=31;d+=2){const X=XD(d);if(Math.abs(X-camx)>1400)continue;const yy=Math.max(ridgeY(X),ridgeY(X-1))+70;LN.carveStroke(L,c=>{c.moveTo(X,yy-30);c.lineTo(X,yy-14);},4);
    wtext(L,String(d),X,yy+16,'cut',{size:44,clean:true});}
  wtext(L,'JANUARY',camx-560,ridgeY(camx-560)+190,'cut',{size:80});
  // red ring marks the drop
  const pr=tw(t,32.85,33.4,'out');if(pr>0){LN.RD(L.r);L.r.beginPath();(c=>{const cx=XDROP+40,cy=700;for(let i=0;i<=40*pr;i++){const a=-1.6+i/40*TAU*1.05;const rx=cx+Math.cos(a)*150,ry=cy+Math.sin(a)*240;if(i===0)c.moveTo(rx,ry);else c.lineTo(rx,ry);}})(L.r);
    L.r.lineWidth=16;L.r.lineCap='round';L.r.stroke();}
  P.x=x;P.y=fy;P.ph=(x-260)/LN.stride(.95,.75)*TAU;if(t>34.79&&t<35.37){P.aF1+=Math.sin(t*26)*.6;P.aB1+=Math.sin(t*26+1)*.6;P.lean+=Math.sin(t*9)*.12;}
  LN.fig(L,P,{t,lit:1,seed:7});
  LN.text(L,'ONE DAY',960,140,'ink',{size:130,rev:tw(t,32.8,33.15,'out')});
});

// ===== S10 QUITTER'S DAY (roller printed)
const tr10=LN.track([
  [36.3,{x:470,y:900,s:1.15,f:1,lean:-.15,aF1:.6,aF2:.3,aB1:-.6,aB2:.3,lF1:1.5,lF2:-.25,lB1:1.35,lB2:-.35,...ex('confused'),lid:.3,hd:.15,lx:1}],
  [37.1,{hd:-.25,ly:-2,lx:2,...ex('worried')}],
  [37.75,{...ex('shock'),hd:-.3,lean:-.25,aB1:-1.2},'back'],
  [38.4,{}],
]);
shot(36.33,38.39,(L,t)=>{
  const[sx,sy]=shk(t,37.68,.5,20);const e=tw(t,36.33,38.39,'out');cam(L,lerp(940,980,e)+sx,540+sy,lerp(1.0,1.05,e));const k=L.k;
  daySky(L,-500,-420);
  // cliff wall
  LN.ink(L,c=>{c.moveTo(-400,120);c.lineTo(250,120);c.lineTo(285,500);c.lineTo(300,1500);c.lineTo(-400,1500);c.closePath();});
  LN.CV(k);k.beginPath();const g=rr(5);for(let i=0;i<60;i++){const y=140+g()*800,x=-300+g()*560;LN.lens(k,x,y,x+60+g()*150,y+(g()-.5)*6,1.5+g()*3);}k.fill();LN.IK(k);
  LN.carve(L,c=>c.rect(300,895,2000,400));ground(L,300,900,300);LN.IK(k);k.fillRect(280,895,1800,6);
  const P=LN.at(tr10,t);LN.fig(L,P,{t,lit:1,shadow:[-1.4,-.12],seed:8});
  // dizzy stars
  const hp=LN.pos(P,{t}).head;LN.carve(L,c=>{});
  LN.ink(L,c=>{for(let i=0;i<3;i++){const a=t*4+i*2.1,x=hp[0]+Math.cos(a)*70,y=hp[1]-60+Math.sin(a)*16;for(let j=0;j<5;j++){const b=j/5*TAU-PI/2;c.lineTo(x+Math.cos(b)*12,y+Math.sin(b)*12);const b2=b+PI/5;c.lineTo(x+Math.cos(b2)*5,y+Math.sin(b2)*5);}c.closePath();}});
  const r1=tw(t,37.1,37.5,'inOut'),r2=tw(t,37.62,37.9,'inOut');
  const w1=LN.measure("QUITTER'S",210),w2=LN.measure('DAY',360);
  LN.text(L,"QUITTER'S",1180,290,'ink',{size:210,rev:r1});
  LN.text(L,'DAY',1180,600,'cutred',{size:360,rev:r2});
  if(r1>0&&r1<1)POST.push(ctx=>LN.roller(ctx,1180-w1/2-30+(w1+60)*r1,160,420));
  if(r2>0&&r2<1)POST.push(ctx=>LN.roller(ctx,1180-w2/2-30+(w2+60)*r2,410,800));
});

// ===== S11 calendars year after year
const YRS=[[2019,1],[2020,2],[2021,4],[2022,5],[2023,6],[2024,0]];
const camX11=t=>lerp(760,2900,tw(t,38.39,42.84,'inOut')*.25+seg(t,38.39,42.84)*.75);
const tr11=LN.track([[38.3,{s:1.25,wk:1,run:.2,...ex('worried'),hd:-.15,lx:1,ly:-1}],[42.9,{}]]);
function yearPage(L,x,y,yr,off,t,pr){
  const w=340,h=420,k=L.k;LN.IK(k);k.fillRect(x+w/2-10,y+h,20,900);
  LN.carve(L,c=>c.rect(x-12,y-12,w+24,h+24));LN.IK(k);k.lineWidth=7;k.strokeRect(x,y,w,h);k.fillRect(x,y,w,88);
  wtext(L,String(yr),x+w/2,y+46,'cut',{size:72});
  const cw=w/7,ch=(h-98)/5;k.font='400 22px "Alfa Slab One"';k.textAlign='center';k.textBaseline='middle';
  for(let d=1;d<=31;d++){const i=d-1+off,c=i%7,r=(i/7)|0;if(r>4)continue;k.fillText(String(d),x+c*cw+cw/2,y+98+r*ch+ch/2);}
  const row=((14+off)/7)|0;const cy=y+98+row*ch+ch/2;
  if(pr>0){L.r.save();LN.RD(L.r);L.r.lineWidth=9;L.r.lineCap='round';L.r.beginPath();for(let i=0;i<=60*pr;i++){const a=-2.6+i/60*TAU*1.08;const px=x+w/2+Math.cos(a)*(w*.56)+Math.sin(i*.3)*2,py=cy+Math.sin(a)*(ch*.95);i?L.r.lineTo(px,py):L.r.moveTo(px,py);}L.r.stroke();L.r.restore();}
}
shot(38.39,42.84,(L,t)=>{
  const cx=camX11(t);cam(L,cx,540,1);const k=L.k;
  daySky(L,cx-1400,-420);
  LN.carve(L,c=>c.rect(cx-1300,830,2600,600));ground(L,cx-1400,840,400);LN.IK(k);k.fillRect(cx-1300,830,2600,6);
  YRS.forEach(([yr,off],i)=>{const x=900+i*420;const sxp=(x+170-cx)+960;const pr=clamp((1250-sxp)/260);yearPage(L,x,250,yr,off,t,pr);});
  const P=LN.at(tr11,t);P.x=cx-330;P.y=900;P.ph=(P.x)/LN.stride(1.25,.2)*TAU;
  LN.fig(L,P,{t,lit:-1,shadow:[-1.2,-.12],seed:9});
  LN.text(L,'MID-JANUARY',960,120,'ink',{size:140,rev:tw(t,39.85,40.3,'out')});
});

// ===== S12 why? confused
const tr12=LN.track([
  [42.8,{x:680,y:1320,s:2.2,...ex('neutral'),lx:1}],
  [43.05,{aF1:2.75,aF2:2.05,hd:.22,lean:-.04,...ex('confused'),lx:1.5,ly:-2},'back'],
  [43.9,{hd:.28}],
  [44.2,{hd:-.18,...ex('worried')}],
  [44.95,{}],
]);
shot(42.84,44.91,(L,t)=>{
  const e=tw(t,42.84,44.91,'inOut');cam(L,960,lerp(540,520,e),lerp(1,1.06,e));const k=L.k;
  daySky(L,-500,-300);
  rays(L,1380,470,40,280,1300,7,t,22,'ink');
  const P=LN.at(tr12,t);if(t>43.05&&t<44.1)P.aF2+=Math.sin(t*34)*.13;
  LN.fig(L,P,{t,lit:1,seed:10});
  const s1=pop(t,42.99,.4),s2=pop(t,43.91,.35);
  LN.text(L,'?',1400,470,'cutred',{size:560,sc:s1,rot:Math.sin(t*3)*.08});
  LN.text(L,'?',1720,260,'ink',{size:260,sc:s2,rot:.2+Math.sin(t*4)*.1});
});

// ===== S13 start strong, quit on schedule
const QA=145;
const handA=t=>t<45.49?0:t<46.99?QA*tw(t,45.49,46.99,'inOut'):t<48.3?QA:QA+360*tw(t,48.3,49.05,'inOut');
const tr13=LN.track([
  [44.9,{x:430,y:960,s:1.4,lean:.85,hd:-.55,lF1:.95,lF2:-1.9,lB1:-.35,lB2:-1.25,aF1:-.15,aF2:.1,aB1:.3,aB2:.1,...ex('determined'),lx:2,idle:.3}],
  [45.4,{lean:.95,hy:-4}],
  [45.65,{wk:1,run:1,lean:.3,hd:-.1,lF1:.1,lF2:-.1,lB1:-.1,lB2:-.1,aF1:0,aB1:0,...ex('grin'),idle:1},'out'],
  [46.95,{wk:1,run:1,rot:0}],
  [47.25,{wk:0,run:0,rot:PI/2,lean:.1,aF1:2.6,aF2:.2,aB1:2.4,aB2:.3,lF1:0,lF2:0,lB1:-.1,lB2:0,...ex('shock'),lid:.4},'in'],
  [47.5,{...ex('tired'),lid:.8,aF1:2.9,aB1:2.8}],
  [48.2,{rot:PI/2}],
  [48.55,{rot:0,lean:.2,aF1:.2,aF2:.4,aB1:-.2,aB2:.4,lF1:.1,lF2:-.1,lB1:-.1,lB2:-.1,...ex('determined')},'inOut'],
  [48.75,{wk:1,run:1,...ex('grin')}],
  [48.98,{wk:1,run:1,rot:0}],
  [49.25,{wk:0,run:0,rot:PI/2,aF1:2.6,aF2:.2,aB1:2.4,aB2:.3,lF1:0,lF2:0,lB1:-.1,lB2:0,...ex('tired'),lid:.85},'in'],
  [49.8,{}],
]);
shot(44.91,49.73,(L,t)=>{
  const[sx,sy]=shk(t,47.25,.4,16);const[sx2,sy2]=shk(t,49.25,.4,16);cam(L,960+sx+sx2,540+sy+sy2,1);const k=L.k;
  daySky(L,-500,-500);
  // clock
  const cx=1300,cy=470,R=380;LN.carve(L,c=>c.arc(cx,cy,R+30,0,TAU));
  LN.spot(L,c=>{c.moveTo(cx,cy);c.arc(cx,cy,R-30,(QA-12-90)*PI/180,(QA+12-90)*PI/180);c.closePath();},false);
  LN.IK(k);k.lineWidth=40;k.beginPath();k.arc(cx,cy,R,0,TAU);k.stroke();
  LN.CV(k);k.lineWidth=3;k.beginPath();k.arc(cx,cy,R+8,0,TAU);k.stroke();LN.IK(k);
  for(let i=0;i<60;i++){const a=i/60*TAU,l=i%5?18:44,w=i%5?4:11;k.lineWidth=w;k.beginPath();k.moveTo(cx+Math.sin(a)*(R-30),cy-Math.cos(a)*(R-30));k.lineTo(cx+Math.sin(a)*(R-30-l),cy-Math.cos(a)*(R-30-l));k.stroke();}
  const ha=handA(t)*PI/180;LN.ink(L,c=>{LN.gouge(c,cx-Math.sin(ha)*40,cy+Math.cos(ha)*40,cx+Math.sin(ha)*(R-70),cy-Math.cos(ha)*(R-70),30);c.moveTo(cx+22,cy);c.arc(cx,cy,22,0,TAU);});
  LN.ink(L,c=>{LN.gouge(c,cx,cy,cx+Math.sin(-.9)*200,cy-Math.cos(-.9)*200,34)});
  if(Math.abs(t-47.86)<.5||Math.abs(t-49.05)<.5){const p=Math.abs(t-47.86)<.5?seg(t,47.86,48.36):seg(t,49.05,49.55);const a=(QA-90)*PI/180;
    LN.spot(L,c=>{for(let i=0;i<7;i++){const b=a+(i-3)*.12;LN.gouge(c,cx+Math.cos(b)*(R+50),cy+Math.sin(b)*(R+50),cx+Math.cos(b)*(R+80+p*120),cy+Math.sin(b)*(R+80+p*120),14*(1-p)+2);}});}
  // ground: dark track with scrolling gouges
  LN.ink(L,c=>c.rect(-300,960,2600,400));
  const run=(t>45.6&&t<47.0)||(t>48.7&&t<49.0);const off=(t*1100)%300;
  LN.CV(k);k.beginPath();for(let i=0;i<12;i++){for(let j=0;j<3;j++){const x=-300+i*300-off+j*90,y=990+j*55;LN.gouge(k,x,y,x+(run?160:60),y+2,5);}}k.fill();LN.IK(k);
  const P=LN.at(tr13,t);P.ph=t*2.9*TAU;if(P.rot>.01)P.y=960+Math.sin(P.rot)*28;
  LN.fig(L,P,{t,lit:1,seed:11});
  if(t<46.99)LN.text(L,'START STRONG',600,180,'ink',{size:120,rev:tw(t,45.9,46.3,'out')});
  else LN.text(L,'QUIT',520,200,'cutred',{size:220,sc:pop(t,46.99,.3),rot:-.05});
  if(t>=48.5)LN.text(L,'ON SCHEDULE.',600,390,'ink',{size:100,rev:tw(t,48.5,48.85,'out')});
});

// ===== S14 LAZY stamp
const tr14=LN.track([
  [49.7,{x:760,y:980,s:1.35,lean:.18,hd:.3,aF1:-.05,aF2:.15,aB1:.05,aB2:.15,...ex('sad'),lx:1,ly:2}],
  [50.85,{lean:.2,hd:.32}],
  [50.97,{hy:16,lean:.3,hd:.45,...ex('shock'),lid:.5},'out'],
  [51.25,{hy:0,lean:-.05,hd:-.1,aF1:2.2,aF2:2.25,...ex('angry'),lx:2},'back'],
  [51.6,{}],
]);
shot(49.73,51.53,(L,t)=>{
  const[sx,sy]=shk(t,50.89,.4,22);cam(L,960+sx,540+sy,1);const k=L.k;
  daySky(L,-500,-420);
  LN.carve(L,c=>c.rect(-300,980,2600,400));ground(L,-300,985,300);LN.IK(k);k.fillRect(-300,980,2600,6);
  const P=LN.at(tr14,t);if(t>51.15){P.hd+=Math.sin(t*22)*.12*clamp((51.6-t)*3);P.aF2+=Math.sin(t*26)*.25;}
  LN.fig(L,P,{t,lit:1,shadow:[-1.6,-.14],seed:12});
  // stamp
  if(t>=50.89)LN.text(L,'LAZY',1000,560,'cutred',{size:330,rot:-.12,sc:lerp(1.12,1,tw(t,50.89,51.0,'out')),clean:false});
  const sy0=t<50.89?lerp(-500,330,tw(t,50.55,50.89,'in')):lerp(330,-600,tw(t,51.0,51.35,'in'));
  if(t>50.5&&t<51.4){LN.B(L,c=>{c.save();c.translate(1000,sy0);c.rotate(-.12)});LN.carveStroke(L,c=>{c.rect(-380,-120,760,130);c.rect(-90,-420,180,300)},16);
    LN.ink(L,c=>{c.rect(-380,-120,760,130);c.rect(-90,-420,180,300);c.ellipse(0,-430,130,60,0,0,TAU)});LN.spot(L,c=>c.rect(-370,10,740,26));LN.B(L,c=>c.restore());}
  const ps=tw(t,51.12,51.3,'out');if(ps>0)LN.ink(L,c=>LN.gouge(c,700,700,700+640*ps,700-150*ps,40));
});

// ===== S15a brain reveal
const tr15=LN.track([
  [51.5,{x:720,y:1560,s:2.7,...ex('calm'),lx:1.5,ly:-1.5,hd:-.08,idle:.6}],
  [53.55,{...ex('calm'),hd:-.1}],
  [54.0,{brn:1,...ex('shock'),hd:-.04},'back'],
  [54.1,{}],
]);
shot(51.53,54.04,(L,t)=>{
  const e=tw(t,51.53,54.04,'inOut');cam(L,lerp(940,900,e),lerp(540,520,e),lerp(1,1.08,e));const k=L.k;
  daySky(L,-500,-400);
  const P=LN.at(tr15,t);const hp=LN.pos(P,{t}).head;
  rays(L,hp[0],hp[1]-40,50,260,1400,7*(.6+tw(t,53.6,54,'out')),t,33,'ink');
  LN.carve(L,c=>c.arc(hp[0],hp[1]-40,250,0,TAU));
  LN.fig(L,P,{t,lit:1,seed:13});
  LN.text(L,'TWO',1490,330,'cutred',{size:230,rev:tw(t,52.45,52.75,'out')});
  LN.text(L,'FORCES',1490,540,'ink',{size:160,rev:tw(t,52.7,53.0,'out')});
});

// ===== S15b-S17 tug of war: START vs QUIT
const tr15b=LN.track([
  [54.0,{x:960,y:900,s:1.4,f:1,aF1:1.4,aF2:.15,aB1:-1.4,aB2:-.15,lF1:.3,lF2:-.1,lB1:-.3,lB2:-.1,...ex('worried'),idle:.6}],
  [55.1,{}],
  [55.4,{x:860,lean:-.35,hd:-.2,aB1:-1.6,aF1:1.2,lF1:.45,lF2:-.25,lB1:-.15,...ex('shock')},'back'],
  [56.9,{x:870,lean:-.3}],
  [57.2,{x:1060,lean:.38,hd:.22,aF1:1.65,aB1:-1.2,lF1:.15,lB1:-.45,lB2:-.25,...ex('angry'),mo:.3,br:.4},'back'],
  [57.84,{x:1050,lean:.3}],
  // S16: plant & take control
  [58.4,{x:960,lean:-.04,hd:-.05,lF1:.38,lF2:-.15,lB1:-.38,lB2:-.12,aF1:.85,aF2:1.35,aB1:-.75,aB2:1.75,...ex('determined')},'inOut'],
  [59.1,{aF1:.75,aF2:1.55,aB1:-.6,aB2:1.9,hy:-3}],
  [60.8,{...ex('calm')}],
  [61.1,{hy:-10,lean:-.08,...ex('grin')},'back'],
  [62.3,{hy:0,...ex('calm')}],
  // S17: turn to START and walk to it
  [62.75,{f:-1,aB1:.2,aB2:.4,...ex('determined'),lx:1}],
  [63.0,{x:940,wk:1,run:0}],
  [64.6,{x:780,wk:1}],
  [65.0,{x:760,wk:0,aF1:1.2,aF2:.4,...ex('calm'),ms:.5}],
]);
function orbs(L,t,startX,quitX,startR){
  const k=L.k;
  sun(L,startX,460,startR,t);
  // QUIT: dark sun with carved rings, ink rays
  rays(L,quitX,460,34,205,330,7,t,51,'ink');
  LN.carveStroke(L,c=>c.arc(quitX,460,196,0,TAU),14);LN.ink(L,c=>c.arc(quitX,460,190,0,TAU));
  LN.CV(k);k.lineWidth=3.5;k.beginPath();for(let i=1;i<7;i++){const r=i*26+Math.sin(t*2+i)*2;k.moveTo(quitX+r,460);k.arc(quitX,460,r,0,TAU*.85);}k.stroke();LN.IK(k);
}
function rope(L,ax,ay,bx,by,sag){const k=L.k;const mx=(ax+bx)/2,my=(ay+by)/2+sag;
  LN.carveStroke(L,c=>{c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,bx,by)},20);LN.inkStroke(L,c=>{c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,bx,by)},10);
  LN.CV(k);k.lineWidth=2.4;k.beginPath();for(let i=1;i<24;i++){const u=i/24,x=(1-u)*(1-u)*ax+2*u*(1-u)*mx+u*u*bx,y=(1-u)*(1-u)*ay+2*u*(1-u)*my+u*u*by;k.moveTo(x-3,y-4);k.lineTo(x+3,y+4);}k.stroke();LN.IK(k);}
function tugScene(L,t){
  const k=L.k;
  const pull=tw(t,57.9,58.6,'inOut');
  const sX=lerp(330,450,pull),qX=lerp(1590,1480,pull)+tw(t,62.4,63.4,'in')*900;
  const sR=190+tw(t,62.5,65,'inOut')*70;
  daySky(L,-500,-420);
  LN.carve(L,c=>c.rect(-600,900,3200,500));ground(L,-600,905,400);LN.IK(k);k.fillRect(-600,900,3200,6);
  orbs(L,t,sX,qX,sR);
  const P=LN.at(tr15b,t);const pos=LN.pos(P,{t});
  const fl=P.f<0;
  // ropes
  const qa=[qX-195,470],sa=[sX+sR+5,470];
  const tens=t<57.84?1:1;
  const qHand=fl?pos.hB:pos.hF,sHand=fl?pos.hF:pos.hB;
  LN.fig(L,P,{t,lit:1,shadow:[-1.0,-.12],seed:14});
  if(t<62.4)rope(L,qHand[0],qHand[1],qa[0],qa[1],t>58.4?6:30+Math.sin(t*3)*8);
  else {const u=tw(t,62.4,63.2,'out');rope(L,lerp(qHand[0],qa[0]-300,u),lerp(qHand[1],880,u),qa[0],qa[1],60);}
  rope(L,sHand[0],sHand[1],sa[0],sa[1],t>58.4?6:30+Math.sin(t*3+1)*8);
  {const q=w2s(sX,lerp(780,175,tw(t,62.5,63.3,'inOut')));LN.text(L,'START',q[0],clamp(q[1],40+60*CAM.z,1000-55*CAM.z),'cutred',{size:110*CAM.z,rev:tw(t,55.1,55.4,'out')});}
  if(t<62.8)LN.text(L,'QUIT',...w2s(qX,780),'ink',{size:110*CAM.z,rev:tw(t,56.9,57.2,'out')});
}
shot(54.04,57.84,(L,t)=>{const[sx,sy]=shk(t,55.3,.35,10);const[sx2,sy2]=shk(t,57.1,.35,12);cam(L,960+sx+sx2,540+sy+sy2,1);tugScene(L,t);});
shot(57.84,62.35,(L,t)=>{const e=tw(t,57.84,62.35,'inOut');cam(L,960,lerp(540,520,e),lerp(1,1.12,e));tugScene(L,t);
  LN.text(L,'UNDERSTAND',960,130,'ink',{size:100,rev:tw(t,58.5,58.85,'out')});
  LN.text(L,'BOTH.',960,265,'cutred',{size:170,sc:pop(t,59.16,.3)});});
shot(62.35,65.5,(L,t)=>{const e=tw(t,62.35,65.2,'inOut');cam(L,lerp(960,640,e),lerp(520,500,e),lerp(1.12,1.45,e));tugScene(L,t);});

// ---------- frame ----------
function render(s,t){const L=LN.begin();POST=[];s.draw(L,t);return POST;}
window.STYLE={
  name:'Linocut Print',
  fonts:['400 100px "Alfa Slab One"'],
  setup:async(h)=>{LN.setup(h);},
  draw(ctx,t){
    let i=SH.findIndex(s=>t>=s.a&&t<s.b);if(i<0)i=t<SH[0].a?0:SH.length-1;const s=SH[i];
    const TR=.5;
    if(s.tin==='sweep'&&i>0&&t<s.a+TR){
      let post=render(SH[i-1],t);LN.compose(ctx,t);post.forEach(f=>f(ctx));
      post=render(s,t);const p=H.ease.inOut(seg(t,s.a,s.a+TR));const X=-80+p*2100;
      LN.compose(ctx,t,c=>{c.moveTo(0,0);for(let y=0;y<=1440;y+=40)c.lineTo((X+H.noise(y*.03,5)*6)*4/3,y);c.lineTo(0,1440);c.closePath();});
      post.forEach(f=>f(ctx));LN.roller(ctx,X);
    }else{const post=render(s,t);LN.compose(ctx,t);post.forEach(f=>f(ctx));}
  },
  thumb(ctx){const L=LN.begin();cam(L,960,540,1);const k=L.k;const t=1.3;LN.IK(k);k.fillRect(0,0,1920,1080);
    nightSky(L,-300,-40);
    sun(L,1390,500,330,t);
    const P={...LN.BASE,x:1420,y:1560,s:2.75,f:-1,lean:.12,hd:.28,aF1:.6,aF2:1.85,aB1:-.1,aB2:.3,pF:'phone',...ex('sad'),lid:.45,lx:1,ly:2,idle:0};
    const pos=LN.pos(P,{t});rays(L,pos.hF[0],pos.hF[1],22,30,260,9,t,4,'carve',-PI*.95,-PI*.35);
    LN.fig(L,P,{t,lit:-1,seed:3});
    LN.text(L,"QUITTER'S",560,300,'cut',{size:178,rot:-.03});
    LN.text(L,'DAY',540,640,'cutred',{size:430,rot:-.03});
    LN.compose(ctx,0);},
  sfx:[[0.05,'paper'],[0.9,'whoosh'],[1.75,'thud'],[3.25,'pop'],[4.76,'impact'],[5.87,'paper'],[7.19,'thud'],[7.66,'pop'],[8.8,'swish'],[9.07,'scratch'],
    [9.67,'click'],[11.6,'tick'],[12.2,'whoosh'],[13.06,'paper'],[14.07,'tick'],[15.09,'ding'],[15.84,'paper'],[16.0,'buzz'],[16.5,'chime'],[17.4,'click'],
    [18.4,'whoosh'],[19.06,'impact'],[20.4,'slidedown'],[22.41,'thud'],[23.25,'paper'],[25.45,'scratch'],[26.41,'whoosh'],[27.94,'click'],[29.17,'ding'],
    [30.2,'riser'],[31.1,'impact'],[31.9,'whoosh'],[33.0,'scratch'],[34.8,'boing'],[35.4,'whoosh'],[35.8,'thud'],[37.14,'paper'],[37.68,'impact'],
    [38.39,'paper'],[39.93,'scratch'],[42.99,'pop'],[43.91,'pop'],[45.49,'whoosh'],[46.99,'thud'],[47.86,'ding'],[49.05,'thud'],[50.89,'impact'],[51.12,'scratch'],
    [51.53,'paper'],[53.62,'chime'],[55.25,'swish'],[57.05,'swish'],[58.4,'whoosh'],[59.16,'thud'],[60.95,'chime'],[62.45,'slidedown'],[62.63,'riser'],[64.6,'impact']],
};
// sweeps
SH.forEach(s=>{if([5.87,13.06,15.84,23.25,38.39,51.53].includes(s.a))s.tin='sweep';});
})();
