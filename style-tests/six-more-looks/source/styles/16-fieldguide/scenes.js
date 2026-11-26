// NATURE DOCUMENTARY FIELD GUIDE: scenes
(function(){
const H=window.H,FG=window.FG,E=FG.EX,C=FG.C,INK=FG.INK,PI=Math.PI,TAU=PI*2;
const tw=H.tw,seg=H.seg,lerp=H.lerp,clamp=H.clamp;
const W=(i,w)=>H.wordAt(i,w);
const ex=(n,o={})=>({...E[n],...o});
const cam=(c,x,y,z,rot=0)=>{c.translate(960,540);c.rotate(rot);c.scale(z,z);c.translate(-x,-y);};
const shk=(c,t,t0,d=.4,a=14)=>{const s=H.shake(t,t0,d,a);c.translate(s[0],s[1]);};
const ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
function plate(c,n,right){c.save();FG.pen(c,2.4);c.strokeRect(26,26,1868,1028);FG.pen(c,1);c.strokeRect(36,36,1848,1008);
  c.fillStyle='#ece2c8';const w=FG.measure(c,'PLATE '+ROMAN[n-1],'sc',34,3)+40;c.fillRect(70,14,w,36);
  FG.write(c,'PLATE '+ROMAN[n-1],90,44,'sc',34,1,{align:'left',sp:3});
  if(right){const w2=FG.measure(c,right,'it',32)+40;c.fillRect(1850-w2,14,w2,36);FG.write(c,right,1830,42,'it',32,1,{align:'right'});}
  c.restore();}
// hand-drawn marks
function check(c,x,y,s,p,col=C.rust){if(p<=0)return;FG.pen(c,7*s,col);c.beginPath();const a=[x-22*s,y],b=[x-6*s,y+18*s],d=[x+26*s,y-26*s];const q=clamp(p*2),r=clamp(p*2-1);
  c.moveTo(...a);c.lineTo(lerp(a[0],b[0],q),lerp(a[1],b[1],q));if(r>0)c.lineTo(lerp(b[0],d[0],r),lerp(b[1],d[1],r));c.stroke();}
function ring(c,x,y,rx,ry,p,col=C.rust,w=6){if(p<=0)return;FG.pen(c,w,col);c.beginPath();const n=50,e=H.ease.out(clamp(p))*1.12;for(let i=0;i<=n*e;i++){const a=-2.2+i/n*TAU,k=1+.06*Math.sin(i*.4)+i/n*.07;const X=x+Math.cos(a)*rx*k,Y=y+Math.sin(a)*ry*k;i?c.lineTo(X,Y):c.moveTo(X,Y);}c.stroke();}
function strike(c,x0,y0,x1,y1,p,col=C.rust,w=9){if(p<=0)return;FG.pen(c,w,col);c.beginPath();c.moveTo(x0,y0);const e=H.ease.out(clamp(p));c.lineTo(lerp(x0,x1,e),lerp(y0,y1,e)+Math.sin(e*9)*3);c.stroke();}
function scribX(c,x,y,s,p,col=C.rust){strike(c,x-s,y-s*.8,x+s,y+s*.9,p*2,col,12);strike(c,x+s,y-s,x-s*.9,y+s*.8,p*2-1,col,12);}
const bumps=(t,ts,up=.16,dn=.28)=>{let v=0;for(const a of ts){if(t<a-up||t>a+dn)continue;v=Math.max(v,t<a?H.ease.out(seg(t,a-up,a)):1-H.ease.inOut(seg(t,a,a+dn)));}return v;};
const worldT=c=>c.getTransform();

// ---------- props ----------
const PR=FG.PROPS;
PR.phone=(c,t,o,P)=>{c.save();c.rotate(FG.curA+(o.phoneRot||0));c.translate(4,-14);
  if(o.glow){const g=c.createRadialGradient(0,-10,0,0,-10,170);g.addColorStop(0,'rgba(215,240,255,.55)');g.addColorStop(1,'rgba(215,240,255,0)');c.fillStyle=g;c.fillRect(-170,-180,340,340);}
  FG.shape(c,'iron',cc=>cc.roundRect(-13,-34,26,50,5),{w:2.6,reg:false});c.fillStyle=C.screen;c.fillRect(-9,-29,18,38);
  c.fillStyle='rgba(42,32,23,.35)';const sc=(t*40)%10;for(let i=0;i<4;i++)c.fillRect(-6,-26+i*10+sc*.6,12,3);c.restore();};
PR.dumbbell=(c)=>{c.save();c.rotate(FG.curA);FG.pen(c,8);c.beginPath();c.moveTo(-40,0);c.lineTo(40,0);c.stroke();
  for(const s of[-1,1]){FG.shape(c,'iron',cc=>cc.roundRect(s*34-10,-30,20,60,5),{k:5,lv:[-.6,-.8],w:2.6,reg:false});FG.shape(c,'iron',cc=>cc.roundRect(s*50-6,-20,12,40,4),{w:2.4,reg:false});}c.restore();};
PR.fork=(c,t)=>{c.save();c.rotate(FG.curA-.3);FG.pen(c,5,'#8b8a86');c.beginPath();c.moveTo(0,4);c.lineTo(0,-58);c.stroke();FG.pen(c,3,'#8b8a86');c.beginPath();for(const x of[-6,0,6]){c.moveTo(x,-56);c.lineTo(x,-74);}c.stroke();
  FG.pen(c,1.6);c.beginPath();c.moveTo(-3,4);c.lineTo(-3,-56);c.stroke();
  if(o_leaf(t))FG.shape(c,'lettuce',cc=>{cc.moveTo(-14,-70);cc.quadraticCurveTo(0,-96,16,-72);cc.quadraticCurveTo(0,-64,-14,-70);},{w:2.2,reg:false});c.restore();};
let LEAF=1;const o_leaf=()=>LEAF;
PR.bowl=(c)=>{c.save();c.rotate(FG.curA);c.translate(34,-16);
  FG.shape(c,'lettuce',cc=>{cc.moveTo(-58,0);for(let i=0;i<=8;i++){const x=-58+i*14.5;cc.quadraticCurveTo(x-6,-34-(i%3)*8,x+7,-4);}cc.closePath();},{k:8,lv:[-.6,-.8],w:2.6,reg:false});
  for(const [x,y,r] of[[-24,-22,10],[16,-26,9],[38,-14,8]])FG.shape(c,'tomato',cc=>cc.arc(x,y,r,0,TAU),{w:2.2,reg:false});
  FG.shape(c,'white',cc=>{cc.moveTo(-66,-4);cc.lineTo(66,-4);cc.quadraticCurveTo(62,44,0,46);cc.quadraticCurveTo(-62,44,-66,-4);cc.closePath();},{k:12,lv:[-.5,-.86],w:3,reg:false});
  FG.pen(c,2,C.blue);c.beginPath();c.moveTo(-58,10);c.quadraticCurveTo(0,20,58,10);c.stroke();c.restore();};

// ---------- scenery ----------
function couch(c,x,fl,s,part){c.save();c.translate(x,fl);c.scale(s,s);
  if(part==='back'){FG.shape(c,'couch',cc=>cc.roundRect(-205,-300,90,280,34),{k:18,lv:[.6,-.8],w:3});
    FG.shape(c,'couchD',cc=>cc.roundRect(-200,-80,330,62,10),{w:3});
    FG.shape(c,'couch',cc=>cc.roundRect(-190,-130,320,60,20),{k:12,lv:[.4,-.9],w:3});
    FG.shape(c,'wood',cc=>{cc.rect(-185,-20,18,20);cc.rect(100,-20,18,20);},{w:2.4});}
  else{FG.shape(c,'couch',cc=>{cc.moveTo(-225,-30);cc.lineTo(-225,-118);cc.quadraticCurveTo(-225,-155,-185,-155);cc.lineTo(5,-155);cc.quadraticCurveTo(45,-155,45,-118);cc.lineTo(45,-30);cc.closePath();},{k:24,lv:[.6,-.8],ht:'xhatch',w:3.2});
    FG.pen(c,2.2);c.beginPath();c.moveTo(-205,-124);c.quadraticCurveTo(-90,-130,25,-124);c.stroke();
    c.fillStyle=INK;for(const bx of[-160,-90,-20])for(const by of[-95,-60]){c.beginPath();c.arc(bx,by,3.5,0,TAU);c.fill();}
    FG.pen(c,1.4);c.beginPath();for(const bx of[-160,-90,-20])for(const by of[-95,-60]){c.moveTo(bx-12,by-8);c.lineTo(bx,by);c.lineTo(bx+12,by-8);}c.stroke();}
  c.restore();}
function pizzaBox(c,x,fl,s,open=0){c.save();c.translate(x,fl);c.scale(s,s);
  FG.shape(c,'box',cc=>cc.rect(-80,-24,160,24),{k:6,lv:[0,-1],w:2.8});
  c.save();c.translate(-80,-24);c.rotate(-open*.9);FG.shape(c,'box',cc=>cc.rect(0,-6,160,8),{w:2.6});c.restore();
  if(open>.2){FG.shape(c,'pizza',cc=>{cc.moveTo(-60,-24);cc.lineTo(40,-30);cc.lineTo(50,-24);cc.closePath();},{w:2.2,reg:false});}
  FG.write(c,'PIZZA',0,-6,'sc',18,1,{col:C.rust});c.restore();}
function sky(c,tile,cx,cy,rx,ry,seed){FG.vignette(c,tile,cx,cy,rx,ry,seed);}
function stars(c,t,seed,n,x0,y0,w,h){const r=H.rng(seed);c.fillStyle='#f3e7c4';for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+r()*h,s=1.5+r()*3,tw_=.6+.4*Math.sin(t*3+i);c.globalAlpha=tw_;c.beginPath();c.moveTo(x-s*2,y);c.lineTo(x,y-s*.4);c.lineTo(x+s*2,y);c.lineTo(x,y+s*.4);c.closePath();c.moveTo(x,y-s*2);c.lineTo(x+s*.4,y);c.lineTo(x,y+s*2);c.lineTo(x-s*.4,y);c.closePath();c.fill();}c.globalAlpha=1;}
function bigCap(c,str,x,y,size,p,o={}){FG.write(c,str,x,y,o.kind||'sc',size,H.ease.out(clamp(p)),{halo:o.halo??14,haloCol:o.haloCol||'#efe5cc',col:o.col,align:o.align,sp:o.sp});
  if(o.ul){const w=FG.measure(c,str,o.kind||'sc',size,o.sp);const x0=o.align==='left'?x:o.align==='right'?x-w:x-w/2;FG.flourish(c,x0,x0+w,y+size*.22,clamp(p*1.4-.4),o.ulCol||C.rust,o.ulW||7);}}

// =============== SHOTS ===============
// 0. PLATE I: the oath
const TR0=FG.track([[0,{x:760,y:900,s:1.32,...E.proud,aF1:.7,aF2:.9,hO:1,aB1:.9,aB2:1.9,puff:.3,hd:-.02}],
  [.45,{aF1:1.45,aF2:1.5,puff:.7,hd:-.1,...E.proud,ms:.5},'back'],[1.6,{hd:-.1}],[1.85,{hd:.06,lid:.4},'inOut'],[2.2,{hd:-.08,lid:.2}],[3.2,{aF1:1.5}]]);
function S0(c,t){FG.paper(c);c.save();cam(c,lerp(930,900,tw(t,0,3)),lerp(560,540,tw(t,0,3)),lerp(1.02,1.1,tw(t,0,3.2,'out')));
  FG.ground(c,300,1720,900,3);
  // calendar specimen pinned
  c.save();c.translate(1430,330);c.rotate(.04+Math.sin(t*2)*.015);
  c.fillStyle='rgba(60,40,20,.18)';c.fillRect(-170+10,0+12,340,400);
  FG.shape(c,'white',cc=>cc.rect(-170,0,340,400),{k:10,lv:[-.7,-.7],w:3});FG.shape(c,'rust',cc=>cc.rect(-170,0,340,90),{w:3,reg:false});
  FG.write(c,'JANUARY',0,62,'sc',54,1,{col:'#f5efe0',sp:2});FG.write(c,'1',0,355,'big',260,1);
  FG.pen(c,1.4);c.beginPath();for(let i=0;i<9;i++){c.moveTo(-150+i*37,8);c.lineTo(-150+i*37,-6);}c.stroke();
  c.fillStyle=C.rust;c.beginPath();c.arc(0,-6,12,0,TAU);c.fill();FG.pen(c,2.4);c.stroke();c.restore();
  FG.write(c,'Fig. 2. — the date of the vow',1430,790,'it',36,clamp((t-.8)*2));
  const P=FG.at(TR0,t);const r=FG.fig(c,P,{t,seed:1});
  FG.callout(c,r.hF[0]+12,r.hF[1]+10,r.hF[0]+40,r.hF[1]+150,'forelimb raised',seg(t,1.0,2.0),{size:42});
  FG.callout(c,r.head[0]-50,r.head[1]-40,450,330,'new headband',seg(t,1.9,2.8),{size:42});
  c.restore();
  bigCap(c,'HOMO RESOLUTIONIS',960,150,92,.35+t*1.1,{sp:4});
  FG.write(c,'the January Human, in its natural habitat',960,215,'it',48,seg(t,.5,1.6));
  plate(c,1,'Homo resolutionis');}
// 1. The January display (night, fireworks)
const T1=3.06;
const TR1=FG.track([[2.8,{x:900,y:900,s:1.3,...E.determined,lF1:.5,lF2:-1.1,lB1:.35,lB2:-.95,lean:.28,aF1:-.7,aB1:-.8,aF2:.4,aB2:.4,hd:.1}],
  [3.2,{lF1:.5,lF2:-1.1,lean:.3},'inOut'],
  [3.5,{lF1:.08,lF2:-.15,lB1:-.1,lB2:-.2,lean:-.05,aF1:2.75,aB1:2.9,aF2:.15,aB2:.15,hy:-110,...E.shout,puff:1,hd:-.15,hO:1,hOB:1},'out'],
  [3.85,{hy:0,lF1:.45,lF2:-1.0,lB1:.3,lB2:-.9,lean:.2},'in'],
  [4.15,{lF1:.1,lF2:-.1,lB1:-.08,lB2:-.05,lean:-.04,...E.grin,puff:1},'back'],
  [4.6,{lF1:.35,lF2:-.8,lB1:.25,lB2:-.7,lean:.15,aF1:2.3,aB1:2.4},'inOut'],
  [4.85,{lF1:.08,lF2:-.15,lB1:-.1,lB2:-.2,hy:-80,lean:-.06,aF1:2.9,aB1:3.0,...E.shout},'out'],
  [5.1,{hy:0,lF1:.2,lF2:-.4,lB1:.1,lB2:-.3},'in'],[5.4,{lF1:.06,lF2:-.06,lB1:-.06,lB2:-.03,...E.grin,aF1:2.6,aB1:2.7},'back']]);
function S1(c,t){FG.paper(c);c.save();shk(c,t,3.86,.3,10);shk(c,t,5.1,.3,12);cam(c,960,540,lerp(1.0,1.06,tw(t,3,5.9)));
  sky(c,'navy',960,470,1000,470,11);stars(c,t,4,70,120,80,1680,620);
  FG.dandelion(c,560,300,170,seg(t,3.1,4.6),'#f1d9a0',3);FG.dandelion(c,1400,240,150,seg(t,3.7,5.2),C.pink,5);
  FG.dandelion(c,1150,330,260,seg(t,4.7,6.2),'#f6eedb',7);FG.dandelion(c,380,220,110,seg(t,5.05,6.3),C.gold,9);
  // hill
  FG.shape(c,'navy2',cc=>{cc.moveTo(60,1000);cc.quadraticCurveTo(500,820,960,880);cc.quadraticCurveTo(1450,940,1860,850);cc.lineTo(1860,1060);cc.lineTo(60,1060);cc.closePath();},{w:3,reg:false});
  const P=FG.at(TR1,t);P.y=895;const r=FG.fig(c,P,{t,seed:2,shadow:false});
  FG.callout(c,r.head[0]+60,r.head[1]+200,1350,640,'chest inflated',seg(t,4.2,5.0),{size:44,col:'#f3e7c4'});
  c.restore();
  bigCap(c,'THE JANUARY DISPLAY',960,150,92,seg(t,3.06,3.7),{col:'#f3e7c4',halo:0,sp:3,ul:1,ulCol:C.gold});
  plate(c,2,'behaviour: courtship of the self');}
// 2. intended range: 5 days a week
const reps=[6.62,7.0,7.42,7.75];
function S2(c,t){FG.paper(c);c.save();cam(c,lerp(960,990,tw(t,5.8,8.4)),540,lerp(1.0,1.05,tw(t,5.8,8.4)));
  FG.ground(c,260,1150,900,8);
  const rp=bumps(t,reps,.2,.22);
  const P={...FG.BASE,x:680,y:900,s:1.32,...(rp>.5?E.strain:E.determined),aF1:.2,aF2:.35+rp*2.2,pF:'dumbbell',aB1:-.5,aB2:1.9,lean:-.03-rp*.05,hd:-.04,puff:.4,sq:1-rp*.015};
  const r=FG.fig(c,P,{t,seed:3});
  // sweat drop
  const sp=seg(t,7.8,8.3);if(sp>0&&sp<1){const x=r.head[0]-40-sp*60,y=r.head[1]-40+sp*sp*160;FG.shape(c,'sky',cc=>{cc.moveTo(x,y-14);cc.quadraticCurveTo(x+9,y,x,y+6);cc.quadraticCurveTo(x-9,y,x,y-14);},{w:2,reg:false});}
  // log book
  c.save();c.translate(1430,420);c.rotate(-.02);
  FG.write(c,'field log — planned visits',0,-120,'it',42,seg(t,5.9,6.6));
  const days=['M','T','W','T','F','S','S'];
  for(let i=0;i<7;i++){const x=-345+i*115,pp=seg(t,6.0+i*.07,6.3+i*.07);if(pp<=0)continue;c.save();c.globalAlpha=i>4?.45:1;
    FG.pen(c,3);c.strokeRect(x-45,-60,90,90);FG.write(c,days[i],x,72,'hand',52,1);c.restore();
    if(i<5)check(c,x,-14,1.15,seg(t,W(2,'five')+i*.13,W(2,'five')+i*.13+.18));}
  c.restore();
  FG.callout(c,r.hF[0]+40,r.hF[1]-10,1040,330,'intended range: gym',seg(t,6.3,7.0),{size:40});
  c.restore();
  const k=seg(t,W(2,'five')-.05,W(2,'five')+.35);
  if(k>0){c.save();c.translate(1430,720);const s=H.ease.back(k);c.scale(s,s);bigCap(c,'5 DAYS',0,0,150,1,{kind:'big',col:C.rust});bigCap(c,'A WEEK',0,110,96,seg(t,W(2,'days'),W(2,'week')+.2),{sp:4});c.restore();}
  plate(c,3,'intended behaviour');}
// 3. NO JUNK FOOD
function burger(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);
  FG.shape(c,'bun',cc=>{cc.moveTo(-120,30);cc.lineTo(120,30);cc.quadraticCurveTo(122,56,100,62);cc.lineTo(-100,62);cc.quadraticCurveTo(-122,56,-120,30);cc.closePath();},{k:10,lv:[-.4,-.9],w:3});
  FG.shape(c,'beard',cc=>cc.roundRect(-128,-2,256,34,16),{k:10,lv:[-.4,-.9],ht:'xhatch',w:3});
  FG.shape(c,'gold',cc=>{cc.moveTo(-124,-4);cc.lineTo(124,-4);cc.lineTo(110,14);cc.lineTo(90,0);cc.lineTo(60,18);cc.lineTo(30,0);cc.lineTo(-130,6);cc.closePath();},{w:2.4,reg:false});
  FG.shape(c,'lettuce',cc=>{cc.moveTo(-132,-8);for(let i=0;i<=12;i++)cc.lineTo(-132+i*22,i%2?-24:-6);cc.lineTo(132,-8);cc.closePath();},{w:2.4,reg:false});
  FG.shape(c,'bun',cc=>{cc.moveTo(-122,-16);cc.quadraticCurveTo(-118,-112,0,-114);cc.quadraticCurveTo(118,-112,122,-16);cc.closePath();},{k:18,lv:[-.4,-.9],w:3.2});
  c.fillStyle='#f3e8cc';for(let i=0;i<14;i++){const a=PI+.3+i*.19,rr=80+(i%3)*12;c.beginPath();c.ellipse(Math.cos(a)*rr*1.1,-40+Math.sin(a)*rr*.62,5,2.6,a,0,TAU);c.fill();}
  c.restore();}
const TR3=FG.track([[8.3,{x:640,y:900,s:1.32,...E.neutral,lx:.6}],[8.55,{...E.disgust,lean:-.2,hd:-.18,aF1:1.5,aF2:.05,hO:1,aB1:.3,aB2:1.6,lF1:-.1,lB1:-.25},'back'],
  [9.05,{lean:-.26,aF1:1.62,hd:-.24}],[9.4,{lean:-.12,...E.determined,aF1:1.0,aF2:.6,hO:0,hd:0,lx:.4},'inOut']]);
function S3(c,t){FG.paper(c);c.save();shk(c,t,W(3,'junk'),.35,12);cam(c,960,540,lerp(1.02,1.08,tw(t,8.3,9.7)));
  FG.ground(c,240,1700,900,12);
  const bx=lerp(2100,1280,H.ease.out(seg(t,8.33,8.6)))+H.ease.in(seg(t,9.15,9.62))*900,by=500+Math.sin(t*20)*3*seg(t,8.8,9.1);
  burger(c,bx,by,1.15,lerp(.4,0,H.ease.out(seg(t,8.33,8.6)))+H.ease.in(seg(t,9.15,9.62))*.8);
  FG.write(c,'Fig. 4. — Burgerus junkus',bx,720,'it',40,seg(t,8.5,8.9));
  scribX(c,bx,by-20,170,seg(t,W(3,'junk'),W(3,'junk')+.35));
  const P=FG.at(TR3,t);FG.fig(c,P,{t,seed:4});
  c.restore();bigCap(c,'NO JUNK FOOD',960,170,120,seg(t,8.4,8.85),{sp:4,ul:1});plate(c,4,'dietary restrictions (self-imposed)');}
// 4. TRAIL CAM: nocturnal scrolling
const TR4=FG.track([[9.6,{x:640,y:735,s:1.2,gnd:0,hy:0,lean:-.38,hd:.32,lF1:1.5,lF2:-.04,lB1:1.45,lB2:-.02,aF1:1.15,aF2:1.55,aB1:.9,aB2:.5,pF:'phone',...E.zombie,lx:.8,ly:.6,idle:.4}],
  [11.45,{hd:.42,lid:.7}],[11.7,{hd:.2,...E.shock,lid:0,lx:-.6,ly:0,shine:1},'back'],[11.98,{shine:1}],
  [12.18,{aF1:3.3,aF2:.6,lean:-.25,...E.determined,shine:0,lx:.3},'out'],[12.3,{aF1:1.6,aF2:.1,pF:null,hO:1,lean:-.15},'out'],
  [12.8,{lean:-.5,hd:-.1,aF1:.8,aF2:.4,hO:0,...E.calm,lid:.95},'inOut']]);
function S4(c,t){c.save();
  const z=lerp(1.28,1.42,tw(t,11.5,12.0,'out'));c.save();cam(c,lerp(900,940,tw(t,9.6,12.5)),600,z);
  c.fillStyle='#55606a';c.fillRect(-200,-200,2400,1300);FG.pen(c,1.2,'rgba(30,30,30,.25)');c.beginPath();for(let x=-200;x<2200;x+=90){c.moveTo(x,-200);c.lineTo(x,880);}c.stroke();
  c.fillStyle='#6b5240';c.fillRect(-200,880,2400,400);FG.stroke(c,cc=>{cc.moveTo(-200,880);cc.lineTo(2200,880);},3);
  // window w/ moon
  FG.shape(c,'navy',cc=>cc.rect(1180,170,330,300),{w:5});FG.fill(c,'white',cc=>cc.arc(1400,250,34,0,TAU));FG.stroke(c,cc=>{cc.moveTo(1345,170);cc.lineTo(1345,470);cc.moveTo(1180,320);cc.lineTo(1510,320);},6);
  // bed
  FG.shape(c,'wood',cc=>cc.roundRect(360,480,60,410,10),{k:10,lv:[.7,-.7],w:3});
  FG.shape(c,'wood',cc=>cc.rect(400,790,850,60),{w:3});FG.shape(c,'white',cc=>cc.roundRect(400,722,850,72,14),{k:10,lv:[0,-1],w:3});
  FG.shape(c,'white',cc=>cc.ellipse(500,680,95,48,-.5,0,TAU),{k:12,lv:[.4,-.9],w:3});
  // nightstand + clock
  FG.shape(c,'wood',cc=>cc.rect(1330,690,200,190),{k:12,lv:[-.7,-.7],w:3});FG.shape(c,'iron',cc=>cc.roundRect(1355,600,150,90,10),{w:3});
  const fl=bumps(t,[W(4,'two')+.15],.12,.5);c.save();const gg=c.createRadialGradient(1430,650,0,1430,650,140);gg.addColorStop(0,`rgba(230,255,220,${.35+fl*.4})`);gg.addColorStop(1,'rgba(230,255,220,0)');c.fillStyle=gg;c.fillRect(1290,510,280,280);FG.pix(c,'2:00',1430,622,8+fl*1.2,'#e8ffe0','center');c.restore();
  const WT=worldT(c);
  const P=FG.at(TR4,t);const thumb=Math.sin(t*16)>.6?.06:0;P.aF2+=thumb;
  const blanket=cc=>{cc.save();cc.setTransform(WT);FG.shape(cc,'bed',q=>{q.moveTo(600,800);q.lineTo(600,720);q.quadraticCurveTo(700,690,800,700);q.quadraticCurveTo(900,640,1000,700);q.quadraticCurveTo(1100,712,1240,714);q.lineTo(1248,800);q.closePath();},{k:14,lv:[0,-1],ht:'xhatch',w:3});cc.restore();};
  const r=FG.fig(c,P,{t,seed:5,mid:blanket,glow:1});
  // thrown phone
  const tp=seg(t,12.3,12.8);if(tp>0&&tp<1){const x=r.hF[0]+tp*900,y=r.hF[1]-tp*520+tp*tp*300;c.save();c.translate(x,y);c.rotate(tp*12);FG.shape(c,'iron',cc=>cc.roundRect(-14,-26,28,52,6),{w:2.6,reg:false});c.fillStyle=C.screen;c.fillRect(-9,-20,18,36);c.restore();}
  c.restore();
  FG.nightVision(c,t,{cx:780,cy:560});
  // HUD
  c.fillStyle='#000';c.fillRect(0,925,1920,80);
  FG.pix(c,'TRAILCAM 03',90,944,6,'#fff');FG.pix(c,'-2°C',880,944,6,'#fff');
  const sec=String(Math.floor(5+t*1)%60).padStart(2,'0');FG.pix(c,'01/02/2026 02:00:'+sec,1830,944,6,'#fff','right');
  c.fillStyle='#fff';c.beginPath();c.arc(820,965,16,0,TAU);c.fill();c.fillStyle='#000';c.beginPath();c.arc(828,959,14,0,TAU);c.fill();
  const k=seg(t,W(4,'two')-.05,W(4,'two')+.2);if(k>0){c.save();c.translate(1560,200);c.scale(H.ease.back(k),H.ease.back(k));c.fillStyle='rgba(0,0,0,.55)';c.fillRect(-250,-90,500,190);FG.pix(c,'2:00',0,-63,19,'#f4fff0','center');c.restore();}
  // pasted into the journal: paper margin + tape + note
  c.restore();
  c.save();c.beginPath();c.rect(0,0,1920,1080);c.save();c.translate(960,520);c.rotate(-.012);c.rect(-905,-480,1810,960);c.restore();c.clip('evenodd');FG.paper(c);c.restore();
  c.save();c.translate(960,520);c.rotate(-.012);FG.pen(c,3);c.strokeRect(-905,-480,1810,960);
  for(const [x,y,a] of[[-880,-470,-.6],[880,-470,.6]]){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(232,220,180,.8)';c.fillRect(-70,-22,140,44);c.restore();}c.restore();
  FG.write(c,'nocturnal scrolling — subject caught at 2:00',960,1056,'hand',44,seg(t,9.8,10.6));}
// 5. WEEK 1
const T5=13.06;
function S5(c,t){FG.paper(c);c.save();
  const x=lerp(220,1640,seg(t,13.0,15.84));cam(c,960,540,1.0);
  FG.ground(c,120,1800,900,21);
  // log grid
  for(let i=0;i<7;i++){const cx=420+i*180,p=seg(t,13.0+i*.04,13.3+i*.04);if(p<=0)continue;FG.pen(c,3);c.strokeRect(cx-70,330,140,140);FG.write(c,'Jan '+(i+1),cx,520,'hand',44,1);
    const tt=13.06+(cx-220)/(1640-220)*2.78;check(c,cx,395,1.5,seg(t,tt,tt+.2));}
  const run=.55,s=1.2;const ph=(x-220)/FG.stride(s,run)*TAU;
  const end=seg(t,15.0,15.3);
  const P={...FG.BASE,x,y:900,s,wk:1,run,ph,...(t>15.05?E.grin:E.happy),lx:.3};
  if(t>15.05){P.aF1=lerp(P.aF1||0,2.5,end);}
  const r=FG.fig(c,P,{t,seed:6});
  FG.callout(c,r.head[0]+30,r.head[1]+90,r.head[0]+220,r.head[1]+150,'high activity',seg(t,14.2,14.9),{size:40});
  c.restore();
  bigCap(c,'WEEK 1',960,215,140,seg(t,13.06,13.6),{sp:6,ul:1});
  if(t>W(5,'works')){const k=seg(t,W(5,'works'),W(5,'works')+.3);FG.stamp(c,'IT WORKS',1560,180,70,k,{rot:.08,kind:'sc'});}
  plate(c,5,'week one observations');}
// 6a UP EARLY
const TR6a=FG.track([[15.7,{x:860,y:900,s:1.32,...E.yawn,aF1:2.9,aF2:.4,aB1:3.0,aB2:.4,lean:-.12,hd:-.25,hO:1,hOB:1,sq:1.03}],
  [16.25,{...E.yawn,lean:-.16,hd:-.3,sq:1.05}],[16.55,{...E.grin,lean:.02,hd:0,aF1:2.5,aF2:.3,aB1:2.6,sq:1,puff:.8},'back'],[17.4,{aF1:2.6}]]);
function S6a(c,t){FG.paper(c);c.save();cam(c,960,540,lerp(1.05,1.0,tw(t,15.8,17.35,'out')));
  sky(c,'dawn2',960,560,980,420,31);
  const sy=lerp(860,640,tw(t,15.8,17.3,'out'));
  c.save();c.beginPath();c.rect(0,0,1920,900);c.clip();
  FG.pen(c,3,C.gold);c.beginPath();for(let i=0;i<18;i++){const a=PI+i/17*PI;c.moveTo(1380+Math.cos(a)*190,sy+Math.sin(a)*190);c.lineTo(1380+Math.cos(a)*(250+(i%2)*40),sy+Math.sin(a)*(250+(i%2)*40));}c.stroke();
  FG.shape(c,'gold',cc=>cc.arc(1380,sy,170,0,TAU),{k:20,lv:[-.6,-.8],w:3});c.restore();
  FG.ground(c,160,1760,900,33,{tile:'sage'});
  // alarm clock
  const ring_=t<16.4?Math.sin(t*60)*.12:0;c.save();c.translate(480,860);c.rotate(ring_);FG.shape(c,'rust',cc=>cc.arc(0,-50,46,0,TAU),{k:10,lv:[-.6,-.8],w:3});FG.shape(c,'white',cc=>cc.arc(0,-50,34,0,TAU),{w:2.4,reg:false});
  FG.stroke(c,cc=>{cc.moveTo(0,-50);cc.lineTo(0,-74);cc.moveTo(0,-50);cc.lineTo(16,-50);},3);for(const s of[-1,1])FG.shape(c,'gold',cc=>cc.arc(s*32,-96,15,PI,TAU),{w:2.4,reg:false});c.restore();
  if(t<16.4){FG.pen(c,3);c.beginPath();for(const s of[-1,1])for(let k=0;k<2;k++){c.moveTo(480+s*(70+k*22),770);c.lineTo(480+s*(84+k*22),750-k*10);}c.stroke();}
  const P=FG.at(TR6a,t);const r=FG.fig(c,P,{t,seed:7});
  FG.callout(c,r.head[0]+50,r.head[1]+30,1240,330,'the dawn call',seg(t,16.0,16.8),{size:44});
  c.restore();bigCap(c,'UP EARLY',960,170,130,seg(t,W(6,'up')-.1,W(6,'early')+.2),{sp:6,ul:1});plate(c,6,'diurnal phase');}
// 6b EATING CLEAN
function S6b(c,t){FG.paper(c);c.save();cam(c,920,560,lerp(1.12,1.18,tw(t,17.3,18.74)));
  sky(c,'sage',900,560,700,420,41);FG.ground(c,300,1500,900,42,{patch:false});
  const ph=(t-17.35)*TAU/.7,lift=Math.pow(Math.max(0,Math.sin(ph)),1.5);LEAF=Math.sin(ph)>-0.2&&Math.cos(ph)<.6?1:0;
  const P={...FG.BASE,x:820,y:900,s:1.3,...E.chew,chew:1-lift*.8,aB1:.75,aB2:1.0,pB:'bowl',aF1:lerp(.75,1.35,lift),aF2:lerp(1.1,2.1,lift),pF:'fork',hd:.08-lift*.05,lx:.6,ly:.5,lid:.25,blush:.4};
  if(lift>.8){P.mo=.4;}
  const r=FG.fig(c,P,{t,seed:8});LEAF=1;
  FG.callout(c,r.hB[0]+90,r.hB[1]-30,1260,560,'feeding on leafy greens',seg(t,17.5,18.3),{size:44});
  c.restore();bigCap(c,'EATING CLEAN',960,170,120,seg(t,W(6,'eating')-.05,W(6,'clean')+.2),{sp:5,ul:1,ulCol:C.leaf});plate(c,7,'diet: herbivorous (temporarily)');}
// 6c UNSTOPPABLE: gait study with tracks
function S6c(c,t){FG.paper(c);c.save();cam(c,960,560,1);
  FG.ground(c,60,1860,900,51,{ph:40});
  const s=1.2,run=1,x0=120,x=x0+(t-18.72)*960;const L=FG.stride(s,run);
  // tracks (footprints) behind the runner
  for(let k=0;k<30;k++){const fx=x0+40+k*L/2;if(fx>x-120)break;c.save();c.translate(fx,912+(k%2)*14);FG.fill(c,'soilD',cc=>{cc.ellipse(0,0,22,8,0,0,TAU);cc.ellipse(-30,0,9,7,0,0,TAU);});c.restore();}
  for(let g=3;g>=1;g--){const gx=x-g*170;if(gx<0)continue;c.save();c.globalAlpha=.18+(3-g)*.06;FG.fig(c,{...FG.BASE,x:gx,y:900,s,wk:1,run,ph:(gx-x0)/L*TAU,...E.determined},{t,seed:9,shadow:false});c.restore();}
  const P={...FG.BASE,x,y:900,s,wk:1,run,ph:(x-x0)/L*TAU,...E.grin,puff:.5};
  FG.fig(c,P,{t,seed:9});
  FG.write(c,'Fig. 8. — gait at full confidence, with tracks',960,1000,'it',38,seg(t,18.8,19.4));
  c.restore();
  const k=seg(t,W(6,'unstoppable')-.05,W(6,'unstoppable')+.3);if(k>0){c.save();c.translate(960,230);const sc=H.ease.back(k);c.scale(sc,sc);bigCap(c,'UNSTOPPABLE',0,0,150,1,{kind:'big',col:C.rust,halo:16});c.restore();}
  plate(c,8,'locomotion');}
// 7a migration map: gym -> couch
function mapBase(c,t,seed=61){
  FG.vignette(c,'sand',960,470,820,300,seed,{alpha:.65});
  // contour lines
  for(let k=0;k<6;k++){FG.pen(c,1.6,'rgba(110,80,50,.55)');c.beginPath();FG.blobPath(c,620,430,90+k*48,60+k*30,seed+k,.18);c.stroke();}
  for(let k=0;k<4;k++){FG.pen(c,1.6,'rgba(110,80,50,.55)');c.beginPath();FG.blobPath(c,1380,520,70+k*44,46+k*26,seed+9+k,.2);c.stroke();}
  // river
  FG.pen(c,10,C.blue);c.beginPath();c.moveTo(980,170);c.bezierCurveTo(900,330,1100,420,960,560);c.bezierCurveTo(860,660,1020,720,980,780);c.stroke();
  // trees
  const r=H.rng(seed);for(let i=0;i<18;i++){const x=260+r()*1400,y=230+r()*480;if(Math.abs(x-980)<70)continue;FG.shape(c,'leaf',cc=>{cc.moveTo(x,y-26);cc.lineTo(x+14,y);cc.lineTo(x-14,y);cc.closePath();},{w:2,reg:false});FG.stroke(c,cc=>{cc.moveTo(x,y);cc.lineTo(x,y+8);},2);}
  // compass
  c.save();c.translate(1660,250);FG.pen(c,2);c.beginPath();c.arc(0,0,44,0,TAU);c.stroke();FG.fill(c,'rust',cc=>{cc.moveTo(0,-60);cc.lineTo(10,0);cc.lineTo(-10,0);cc.closePath();});FG.write(c,'N',0,-70,'sc',32,1);c.restore();}
function gymIcon(c,x,y){FG.shape(c,'white',cc=>{cc.rect(x-60,y-50,120,70);},{k:8,lv:[-.6,-.8],w:3});FG.shape(c,'rust',cc=>{cc.moveTo(x-72,y-50);cc.lineTo(x,y-96);cc.lineTo(x+72,y-50);cc.closePath();},{w:3});
  FG.stroke(c,cc=>{cc.moveTo(x-26,y-16);cc.lineTo(x+26,y-16);},6);FG.fill(c,'iron',cc=>{cc.rect(x-34,y-30,10,28);cc.rect(x+24,y-30,10,28);});}
function couchIcon(c,x,y){c.save();c.translate(x,y);FG.shape(c,'couch',cc=>{cc.roundRect(-70,-50,140,40,10);cc.roundRect(-84,-34,26,44,8);cc.roundRect(58,-34,26,44,8);cc.roundRect(-60,-18,120,28,6);},{w:3});c.restore();}
function S7a(c,t){FG.paper(c);c.save();cam(c,960,540,lerp(1.0,1.04,tw(t,20.3,22.9)));
  mapBase(c,t);gymIcon(c,440,420);couchIcon(c,1500,560);
  FG.write(c,'GYM',440,500,'sc',56,1);FG.write(c,'DEN',1500,640,'sc',56,1);
  FG.write(c,'(abandoned)',440,550,'it',36,seg(t,21.8,22.4),{col:C.rust});
  // migration route
  const p=tw(t,20.5,22.6,'inOut');const pts=[];for(let i=0;i<=60;i++){const u=i/60;pts.push([lerp(500,1420,u)+Math.sin(u*PI)*40,420+(560-420)*u-Math.sin(u*PI)*170]);}
  c.save();FG.pen(c,6,C.rust);c.setLineDash([16,14]);c.beginPath();const n=Math.floor(60*p);for(let i=0;i<=n;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i]);c.stroke();c.restore();
  if(n>2){const a=pts[n],b=pts[n-2],ang=Math.atan2(a[1]-b[1],a[0]-b[0]);c.save();c.translate(...a);c.rotate(ang);FG.fill(c,'rust',cc=>{cc.moveTo(16,0);cc.lineTo(-18,-16);cc.lineTo(-10,0);cc.lineTo(-18,16);cc.closePath();});c.restore();}
  FG.write(c,'migration route',960,250,'it',44,seg(t,21.2,21.9));
  // trudging subject foreground
  const s=1.3,x=lerp(200,880,seg(t,20.3,22.9));const L=FG.stride(s,0);
  const bandOff=t>22.45;
  const P={...FG.BASE,x,y:1010,s,wk:1,run:0,ph:(x-200)/L*TAU,...E.tired,lean:.12,hd:.18,ly:.6,band:bandOff?0:1};
  const r=FG.fig(c,P,{t,seed:10});
  if(bandOff){const k=seg(t,22.45,22.95);const bx=lerp(r.head[0]-10,r.head[0]-120,k),by=lerp(r.head[1]-70,1000,H.ease.bounce(k));c.save();c.translate(bx,by);c.rotate(k*2.5);FG.shape(c,'band',cc=>cc.ellipse(0,0,46,10,0,0,TAU),{w:2.6,reg:false});c.restore();
    FG.callout(c,bx,by,bx-60,860,'seasonal moult',seg(t,22.5,23.0),{size:42});}
  c.restore();bigCap(c,'WEEK 2',1560,960,130,seg(t,W(7,'second')-.05,W(7,'week')+.1),{sp:6,ul:1});plate(c,9,'seasonal range shift');}
// 7b + 8: the den, then the colony
const FLOOR=900;
function denWorld(c,t,detail){
  // soil
  FG.fill(c,'soil',cc=>{cc.rect(-4000,230,10000,6000);});
  FG.pen(c,1.6,'rgba(70,45,25,.5)');c.beginPath();for(let k=0;k<70;k++){const y=270+k*90;for(let x=-4000;x<6000;x+=120){const yy=y+Math.sin(x*.004+k)*14;x===-4000?c.moveTo(x,yy):c.lineTo(x,yy);}}c.stroke();
  c.fillStyle=FG.pat(c,'xhatch');c.globalAlpha=.25;c.fillRect(-4000,230,10000,40);c.globalAlpha=1;
  FG.stroke(c,cc=>{cc.moveTo(-4000,230);for(let x=-4000;x<=6000;x+=40)cc.lineTo(x,230+Math.sin(x*.02)*3);},3.4);
  for(let x=-3900;x<6000;x+=170)FG.tuft(c,x+((x*7)%60),229,1.4,x);
}
function denCavity(c,cx,cy,seed){FG.shape(c,'soilL',cc=>FG.blobPath(cc,cx,cy,640,300,seed,.08),{k:30,lv:[.7,.7],ht:'hatch',w:4,reg:false});}
const DENS=[];{const r=H.rng(808);for(const row of[0,1,2])for(let k=-2;k<=2;k++){if(row===0&&k===0)continue;DENS.push({x:1000+k*1600+(row%2)*700+(r()-.5)*200,y:640+row*820,seed:k*7+row*13,ph:r()*TAU,f:r()<.4?-1:1});}}
function seatedPose(t,ph,seed){return{...FG.BASE,gnd:0,hy:-112,lean:-.32,hd:.3,lF1:1.4,lF2:-1.35,lB1:1.35,lB2:-1.3,aF1:1.2,aF2:1.4,pF:'phone',aB1:.5,aB2:.6,...E.zombie,lx:.8,ly:.5,band:0,idle:.5};}
function denScene(c,t,cx,cy,P,seed,full){const fl=cy+260;
  denCavity(c,cx,cy,seed);
  // rug, lamp
  FG.shape(c,'rust',cc=>cc.ellipse(cx+40,fl+6,300,16,0,0,TAU),{w:2.4,reg:false});
  couch(c,cx-60,fl,1.25,'back');
  const WT=worldT(c);
  const P2={...P};P2.y=fl;
  const r=FG.fig(c,P2,{t,seed:seed+1,glow:1,shadow:false,mid:cc=>{cc.save();cc.setTransform(WT);couch(cc,cx-60,fl,1.25,'arm');cc.restore();}});
  pizzaBox(c,cx+330,fl,1,.6);
  return r;}
const TR7=FG.track([[22.9,{x:1640,y:FLOOR,s:1.25,f:-1,wk:1,...E.tired,band:0,lean:.1}],
  [23.45,{x:1060,wk:1},'lin'],[23.5,{wk:0,lF1:.05,lF2:-.05,lB1:-.06,lB2:-.03},'out'],
  [23.58,{f:1,gnd:1,hy:0,sq:.97}],[23.5801,{gnd:0,hy:-204}],
  [23.95,{x:950,hy:-112,lean:-.32,hd:.3,lF1:1.4,lF2:-1.35,lB1:1.35,lB2:-1.3,aF1:.9,aF2:.4,aB1:.5,aB2:.6,...E.sad,sq:1},'in'],
  [24.1,{hy:-104,sq:.96},'out'],[24.25,{hy:-112,sq:1}],
  [24.45,{aF1:1.2,aF2:1.4,pF:'phone',...E.zombie,lx:.8,ly:.5}],
  [25.85,{x:1000,hy:-80,lean:-.72,hd:.6,lF1:1.15,lF2:-.55,lB1:1.1,lB2:-.5,aF1:1.5,aF2:1.4,ms:-.3,lid:.62}],
]);
function S7b(c,t){FG.paper(c);
  const zo=H.ease.inOut(seg(t,26.41,27.3));const z=lerp(1,0.28,zo);
  c.save();cam(c,lerp(960,1000,zo),lerp(560,1450,zo),z);
  denWorld(c,t);
  if(zo>0){for(const d of DENS){c.save();denScene(c,t,d.x,d.y,{...seatedPose(t),x:d.x-50,f:1,hd:.3+Math.sin(t*1.5+d.ph)*.05},d.seed,false);c.restore();
    c.save();c.globalAlpha=zo;FG.write(c,'n° '+(DENS.indexOf(d)*7+12),d.x,d.y-200,'sc',90,1);c.restore();}}
  // tunnel to the surface
  FG.shape(c,'soilL',cc=>{cc.moveTo(1560,236);cc.bezierCurveTo(1620,500,1700,700,1560,880);cc.lineTo(1430,880);cc.bezierCurveTo(1540,700,1480,480,1440,236);cc.closePath();},{w:3.5,reg:false});
  const P=FG.at(TR7,t);const pre=t<23.58;
  if(pre&&P.wk){P.ph=(1640-P.x)/FG.stride(1.25,0)*TAU;}
  const r=denScene(c,t,1000,640,P,71,true);
  c.restore();
  if(zo<.3){c.save();cam(c,960,560,1);c.globalAlpha=1-zo/.3;
    FG.callout(c,1330,FLOOR-30,1500,975,'food cache',seg(t,24.2,24.9),{size:40});
    FG.callout(c,r.hF[0],r.hF[1]-30,1500,420,'glowing object of devotion',seg(t,24.6,25.4),{size:40});
    c.restore();}
  if(zo<.6){c.save();c.globalAlpha=1-zo/.6;bigCap(c,'RETREAT TO THE DEN',960,150,96,seg(t,W(7,'January')-.3,W(7,'January')+.4),{sp:4,ul:1});
    if(t>W(7,'falls'))FG.stamp(c,'FALLS APART',1540,300,64,seg(t,W(7,'falls'),W(7,'falls')+.3),{kind:'sc',rot:.06});c.restore();}
  if(zo>.4){bigCap(c,'NOT ALONE',960,140,140,seg(t,W(8,'not')-.1,W(8,'alone')+.2),{sp:8,ul:1});
    FG.write(c,'Fig. 11. — a typical colony, mid-January',960,1010,'it',42,seg(t,26.9,27.4),{halo:10,haloCol:'#efe5cc'});}
  plate(c,zo>.5?11:10,zo>.5?'colonial behaviour':'den & food cache');}
// 9. STRAVA population chart
const CH={x0:300,x1:1660,y0:420,y1:900};
const actv=d=>{const n=H.noise(d*1.3,7)*.035+H.noise(d*3.1,8)*.015;return d<12.5?.84-d*.006+n:.36+n*.8+(d-13)*.002;};
const chY=v=>lerp(CH.y1,CH.y0,v),chX=d=>lerp(CH.x0,CH.x1,(d-1)/30);
function S9(c,t){FG.paper(c);c.save();
  const k=tw(t,32.3,32.9);
  // graph paper
  c.save();c.globalAlpha=k;FG.fill(c,'card',cc=>cc.rect(CH.x0-40,CH.y0-60,CH.x1-CH.x0+80,CH.y1-CH.y0+100));
  FG.pen(c,1,'rgba(93,128,159,.35)');c.beginPath();for(let x=CH.x0-40;x<=CH.x1+40;x+=22){c.moveTo(x,CH.y0-60);c.lineTo(x,CH.y1+40);}for(let y=CH.y0-60;y<=CH.y1+40;y+=22){c.moveTo(CH.x0-40,y);c.lineTo(CH.x1+40,y);}c.stroke();
  FG.stroke(c,cc=>{cc.moveTo(CH.x0,CH.y0-30);cc.lineTo(CH.x0,CH.y1);cc.lineTo(CH.x1+20,CH.y1);},3.4);
  for(const d of[1,8,15,22,29]){FG.write(c,String(d),chX(d),CH.y1+44,'hand',40,1);}
  FG.write(c,'JANUARY',(CH.x0+CH.x1)/2,CH.y1+100,'sc',60,1,{sp:6});
  c.save();c.translate(CH.x0-60,(CH.y0+CH.y1)/2);c.rotate(-PI/2);FG.write(c,'activity',0,0,'it',44,1);c.restore();
  c.restore();
  // plotted line
  const pe=seg(t,32.6,35.0);const dEnd=1+30*pe;
  const drop=t>W(9,'drops')-.1;
  if(pe>0){FG.pen(c,6,C.rust);c.beginPath();for(let d=1;d<=dEnd;d+=.25){const x=chX(d),y=chY(actv(d));d===1?c.moveTo(x,y):c.lineTo(x,y);}c.stroke();}
  // subject running on the line
  if(t>32.4){const d=Math.min(dEnd,12.6);const onLine=dEnd<12.6;const s=.44;
    let P;if(onLine){const x=chX(d);P={...FG.BASE,x,y:chY(actv(d))+2,s,wk:1,run:.8,ph:x/FG.stride(s,.8)*TAU,...E.grin};}
    else{const k2=seg(t,34.75,35.35);const x=lerp(chX(12.6),chX(13.6),k2),y=lerp(chY(actv(12.5)),chY(actv(13.6)),H.ease.in(k2));
      P={...FG.BASE,x,y,s,...(k2<1?E.shock:E.sad),rot:k2<=0?Math.sin(t*14)*.12:k2*TAU,aF1:2.6,aB1:2.8,hO:1,hOB:1,gnd:0,hy:0,y:y-lerp(204,112,k2)*s,lF1:k2*1.45,lF2:-k2*.2,lB1:k2*1.4,lB2:-k2*.1,lean:-k2*.2};
      if(k2>=1){P.rot=0;P.gnd=0;P.hy=-112;P.lF1=1.45;P.lF2=-.2;P.lB1=1.4;P.lB2=-.1;P.lean=-.2;P.aF1=.4;P.aB1=.3;P.aF2=.3;P.aB2=.3;P.y=y+4;}}
    FG.fig(c,P,{t,seed:12,shadow:false});}
  ring(c,chX(12.9),(chY(.82)+chY(.36))/2,90,200,seg(t,W(9,'hardest')-.1,W(9,'hardest')+.4),C.rust,7);
  if(t>35.3)FG.write(c,'one day',chX(12.9)+110,chY(.62),'hand',58,seg(t,35.3,35.8),{align:'left',col:C.rust});
  // header + counter
  const hk=seg(t,W(9,'fitness')-.1,W(9,'Strava')+.2);
  const cs=lerp(1,.5,k),cx=lerp(960,1300,k),cy=lerp(560,250,k);
  bigCap(c,'STRAVA',lerp(960,520,k),lerp(250,250,k),lerp(120,84,k),hk,{sp:8,col:C.rust});
  FG.write(c,'population survey of a migrating species',lerp(960,520,k),lerp(320,310,k),'it',lerp(46,34,k),seg(t,29.4,30.2));
  const ck=seg(t,W(9,'thirty')-.05,W(9,'workouts'));
  if(ck>0){const n=Math.round(31000000*H.ease.out(ck)/1000)*1000;let s=n.toLocaleString('en-US');if(ck>=1)s+='+';
    c.save();c.translate(cx,cy);c.scale(cs,cs);bigCap(c,s,0,0,180,1,{kind:'big',halo:16});bigCap(c,'WORKOUTS',0,110,96,seg(t,W(9,'workouts')-.05,W(9,'workouts')+.3),{sp:8});c.restore();}
  // exercising specimen (before the chart) = one of the 31 million workouts
  if(k<1){const sq=Math.max(0,Math.sin((t-27.9)*TAU/0.9));c.save();c.globalAlpha=1-k;
    const P={...FG.BASE,x:260,y:960,s:1.0,...E.strain,lF1:.1+sq*1.0,lF2:-.1-sq*1.9,lB1:.05+sq*.95,lB2:-.1-sq*1.85,lean:.1+sq*.45,aF1:1.5+sq*.1,aF2:.05,aB1:1.4,aB2:.05,hd:-sq*.3,hO:1,hOB:1};
    FG.fig(c,P,{t,seed:13});FG.write(c,'specimen n° 31,000,000',260,1030,'it',30,1);c.restore();}
  c.restore();plate(c,12,'population data');}
// 10. QUITTER'S DAY: the great migration
function S10(c,t){FG.paper(c);c.save();shk(c,t,W(10,'quitter'),.45,16);const px=lerp(900,1060,tw(t,36.2,38.4));cam(c,px,560,1);
  FG.vignette(c,'sand',960,700,1200,300,91,{alpha:.7});
  // distant couches on the horizon
  for(let i=0;i<5;i++)couchIcon(c,1700+i*150,640-i*6);
  FG.write(c,'wintering grounds',1950,560,'it',38,1);
  const herd=[];const r=H.rng(99);for(let i=0;i<14;i++){const row=i%3;herd.push({x:200+i*120+r()*60,y:700+row*60,s:.42+row*.1,ph:r()*TAU});}
  herd.sort((a,b)=>a.y-b.y);
  for(const h of herd){const x=h.x+(t-36.2)*90;FG.fig(c,{...FG.BASE,x,y:h.y,s:h.s,wk:1,ph:h.ph+x/FG.stride(h.s,0)*TAU,...E.tired,lean:.14,hd:.2,band:0,pF:H.hash(h.ph)>.5?'phone':null,aF1:H.hash(h.ph)>.5?1.2:0,aF2:H.hash(h.ph)>.5?1.5:.3},{t,seed:20+h.ph});}
  // dust
  c.fillStyle='rgba(160,130,90,.25)';for(let i=0;i<30;i++){const x=300+((i*137+t*60)%1700),y=860+Math.sin(i)*30;c.beginPath();c.arc(x,y,20+(i%4)*8,0,TAU);c.fill();}
  const x=600+(t-36.2)*95;const P={...FG.BASE,x,y:1000,s:1.3,wk:1,ph:x/FG.stride(1.3,0)*TAU,...E.tired,lean:.12,hd:.15,band:0};
  FG.fig(c,P,{t,seed:14});
  c.restore();
  const k=seg(t,W(10,'quitter')-.05,W(10,'quitter')+.5);
  if(k>0){FG.stamp(c,"QUITTER'S DAY",960,220,170,k,{kind:'big',from:2.2,rot:-.04,box:false,tile:'stampR'});}
  FG.write(c,'the great annual migration',960,370,'it',56,seg(t,W(10,'day'),W(10,'day')+.5),{halo:10,haloCol:'#efe5cc'});
  if(t<37.1)bigCap(c,'They called it…',960,220,70,seg(t,36.3,36.9),{kind:'it'});
  plate(c,13,'mass movement event');}
// 11. phenology wheel
const LAPS=[38.55,40.15,41.05,41.6,42.0,42.3,42.55];
function wheelAng(t){if(t<LAPS[0])return 0;for(let i=0;i<LAPS.length-1;i++){if(t<LAPS[i+1]){const u=seg(t,LAPS[i],LAPS[i+1]);return i+u;}}return LAPS.length-1+.04;}
function S11(c,t){FG.paper(c);c.save();cam(c,960,540,lerp(1.0,1.04,tw(t,38.3,42.8)));
  const cx=1220,cy=560,R=370;const months='JFMAMJJASOND';const tiles=['sky','sky','sage','sage','leaf','gold','gold','ochre','ochre','rust','rust','sky'];
  for(let m=0;m<12;m++){const a0=-PI/2+m/12*TAU,a1=a0+TAU/12;FG.shape(c,tiles[m],cc=>{cc.moveTo(cx+Math.cos(a0)*R*.42,cy+Math.sin(a0)*R*.42);cc.arc(cx,cy,R,a0,a1);cc.arc(cx,cy,R*.42,a1,a0,true);cc.closePath();},{w:2.6,reg:false});
    const am=(a0+a1)/2;FG.write(c,months[m],cx+Math.cos(am)*(R+44),cy+Math.sin(am)*(R+44)+16,'sc',46,1);}
  FG.pen(c,1.4);c.beginPath();for(let d=0;d<73;d++){const a=-PI/2+d/73*TAU;c.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx+Math.cos(a)*(R-12),cy+Math.sin(a)*(R-12));}c.stroke();
  FG.pen(c,4);c.beginPath();c.arc(cx,cy,R,0,TAU);c.stroke();
  // mid-January mark
  const am=-PI/2+.5/12*TAU;const mx=cx+Math.cos(am)*R*.72,my=cy+Math.sin(am)*R*.72;
  const fr=wheelAng(t)%1;const near=Math.exp(-Math.pow((fr-.042)/.03,2))*(t>38.6?1:0);
  ring(c,mx,my,62,62,seg(t,W(11,'middle')-.2,W(11,'middle')+.3),C.rust,7);
  if(near>.05){c.save();c.globalAlpha=near*.5;FG.fill(c,'rust',cc=>cc.arc(mx,my,58,0,TAU));c.restore();}
  // hand
  const a=-PI/2+wheelAng(t)*TAU;FG.pen(c,8);c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*(R-20),cy+Math.sin(a)*(R-20));c.stroke();
  FG.fill(c,'card',cc=>cc.arc(cx,cy,R*.4,0,TAU));FG.stroke(c,cc=>cc.arc(cx,cy,R*.4,0,TAU),3);
  const yr=2019+Math.min(6,Math.floor(wheelAng(t)));
  FG.write(c,String(yr),cx,cy+40,'big',110,1);
  FG.write(c,'phenology wheel',cx,cy+R+120,'it',38,1);
  // subject watching, slumping each mid-January
  const slump=near;
  const P={...FG.BASE,x:430,y:960,s:1.15,...(slump>.3?E.sad:E.worried),lean:.05+slump*.35,hd:.1+slump*.35,sq:1-slump*.04,lF1:.05+slump*.25,lF2:-.05-slump*.5,aF1:.05,aB1:-.05,lx:.9,ly:-.3+slump*.8,band:0};
  FG.ground(c,180,700,960,111,{ph:24});
  FG.fig(c,P,{t,seed:15});
  // tally of years
  for(let i=0;i<Math.min(6,Math.floor(wheelAng(t)+.958));i++){const x=140+i*48;strike(c,x,330,x+16,410,1,C.rust,6);}
  c.restore();bigCap(c,'MID-JANUARY',430,200,100,seg(t,W(11,'middle')-.1,W(11,'january')+.2),{sp:4,ul:1});
  if(t>W(11,'year'))FG.write(c,'…year after year',430,290,'hand',56,seg(t,W(11,'year'),W(11,'year')+.5),{col:C.rust});
  plate(c,14,'seasonal cycle');}
// 12. binoculars: why?
function S12(c,t){c.fillStyle='#14100c';c.fillRect(0,0,1920,1080);c.save();c.beginPath();c.arc(700,540,520,0,TAU);c.moveTo(1740,540);c.arc(1220,540,520,0,TAU);c.clip();FG.paper(c);
  const jx=H.noise(t*1.3,4)*24,jy=H.noise(t*1.1,5)*16;
  c.save();cam(c,1000+jx,610+jy,1.35);
  denWorld(c,t);
  const sc=bumps(t,[43.2,43.55,43.9,44.25],.15,.2);
  const P={...seatedPose(t),x:950,aF1:2.3,aF2:1.65,pF:null,aB1:.9,aB2:1.4,pB:'phone',...E.confused,lx:-.6+Math.sin(t*2.2)*.6,ly:-.4,hd:.15+sc*.06};
  P.aF2+=sc*.25;
  const r=denScene(c,t,1000,640,P,71,true);
  c.restore();
  const q=k=>H.ease.back(clamp(k));
  for(const [tt,x,y,s,rot] of[[43.0,900,330,170,-.2],[43.5,720,300,110,.15],[43.95,1040,260,90,.3]]){const k=seg(t,tt,tt+.3);if(k>0){c.save();c.translate(x,y);c.rotate(rot);c.scale(q(k),q(k));FG.write(c,'?',0,0,'hand',s,1,{col:C.rust,halo:10});c.restore();}}
  // binocular mask (scene is clipped to the two lenses)
  {const g=c.createRadialGradient(960,540,300,960,540,900);g.addColorStop(0,'rgba(20,16,12,0)');g.addColorStop(.6,'rgba(20,16,12,.15)');g.addColorStop(1,'rgba(20,16,12,.8)');c.fillStyle=g;c.fillRect(0,0,1920,1080);}
  FG.pen(c,2,'rgba(42,32,23,.5)');c.beginPath();c.moveTo(960,380);c.lineTo(960,700);for(let i=-4;i<=4;i++){c.moveTo(940,540+i*36);c.lineTo(980,540+i*36);}c.stroke();
  c.restore();c.save();FG.write(c,'WHY?',1600,1040,'sc',96,seg(t,W(12,'why')-.1,W(12,'why')+.3),{col:'#efe5cc',sp:6});
  FG.write(c,'observer’s note: behaviour repeats',330,1050,'it',36,seg(t,43.6,44.4),{col:'#cdbf9f'});
  c.restore();}
// 13. the schedule
function S13(c,t){FG.paper(c);c.save();cam(c,960,560,1);
  const LY=820;FG.ground(c,100,1820,LY,131,{ph:26});
  // railway line ties
  FG.pen(c,3);c.beginPath();for(let x=200;x<1720;x+=40){c.moveTo(x,LY+6);c.lineTo(x+14,LY+22);}c.stroke();
  const sign=(x,l1,l2,tile,p)=>{if(p<=0)return;c.save();c.translate(x,LY);const s=H.ease.back(clamp(p));c.scale(1,s);FG.shape(c,'wood',cc=>cc.rect(-8,-260,16,260),{w:2.6});
    FG.shape(c,tile,cc=>cc.roundRect(-150,-380,300,130,30),{k:10,lv:[-.6,-.8],w:3.4});FG.pen(c,2,'#f3ead4');c.beginPath();c.roundRect(-138,-368,276,106,22);c.stroke();
    FG.write(c,l1,0,-322,'sc',58,1,{col:'#f5efe0',sp:3});FG.write(c,l2,0,-276,'it',34,1,{col:'#f5efe0'});c.restore();};
  sign(380,'START','1 January','rust',seg(t,44.95,45.3));sign(1400,'QUIT','mid-January','slate',seg(t,45.3,45.65));
  // runner
  const t0=W(13,'start'),t1=W(13,'quit');const s=1.1,run=.95,L=FG.stride(s,run);
  let P;
  if(t<t0){P={...FG.BASE,x:360,y:LY,s,...E.determined,lean:.5,lF1:.8,lF2:-1.3,lB1:-.25,lB2:-.6,aF1:-.9,aF2:.4,aB1:.9,aB2:.6,hd:-.2};}
  else if(t<t1){const x=lerp(360,1330,seg(t,t0,t1));P={...FG.BASE,x,y:LY,s,wk:1,run,ph:(x-360)/L*TAU,...E.shout,puff:.5};}
  else{const k=seg(t,t1,t1+.3);P={...FG.BASE,x:1330+k*40,y:LY-k*24,s,...(k<1?E.shock:E.sad),rot:H.ease.in(k)*PI/2,aF1:lerp(1.5,2.9,k),aB1:lerp(1.2,2.9,k),lF1:.2,lF2:-.2,hO:1,hOB:1,idle:k<1?0:.6,lid:k<1?0:.7};}
  const r=FG.fig(c,P,{t,seed:16});
  if(t>t1)c.save(),shk(c,t,t1+.3,.3,10),c.restore();
  // pocket watch
  c.save();c.translate(960,330);FG.shape(c,'gold',cc=>cc.arc(0,0,120,0,TAU),{k:14,lv:[-.6,-.8],w:4});FG.shape(c,'white',cc=>cc.arc(0,0,96,0,TAU),{w:2.4,reg:false});FG.shape(c,'gold',cc=>cc.roundRect(-16,-150,32,32,8),{w:3});
  FG.pen(c,2);c.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU;c.moveTo(Math.cos(a)*82,Math.sin(a)*82);c.lineTo(Math.cos(a)*94,Math.sin(a)*94);}c.stroke();
  const ha=Math.floor((t-44.9)*2)/2*1.2;FG.pen(c,6);c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(ha*.1)*50,-Math.cos(ha*.1)*50);c.stroke();FG.pen(c,3,C.rust);c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(ha)*80,-Math.cos(ha)*80);c.stroke();c.restore();
  c.restore();
  const sk=seg(t,W(13,'schedule')-.05,W(13,'schedule')+.35);if(sk>0){c.save();shk(c,t,W(13,'schedule')+.05,.3,12);FG.stamp(c,'ON SCHEDULE',1430,200,96,sk,{kind:'sc',rot:-.07,sp:4});c.restore();}
  if(t<47.7)FG.write(c,'Fig. 15. — route & timetable of the migration',520,170,'it',40,seg(t,45,45.8));
  plate(c,15,'timetable');}
// 14. not lazy
const TR14=FG.track([[49.6,{x:620,y:930,s:1.38,...E.worried,lx:.9,ly:-.2,aF1:.55,aF2:1.95,aB1:.6,aB2:1.85}],
  [49.95,{hd:-.12}],[50.15,{hd:.1}],[50.35,{hd:-.12}],[50.55,{hd:.08}],[50.75,{hd:0,...E.disgust,lx:.9}],
  [51.3,{...E.proud,lean:-.05,aF1:2.6,aF2:.4,hO:1},'back']]);
function S14(c,t){FG.paper(c);c.save();cam(c,960,540,lerp(1.0,1.06,tw(t,49.7,51.5)));
  FG.ground(c,250,1100,930,141);
  const P=FG.at(TR14,t);const r=FG.fig(c,P,{t,seed:17});
  // string from wrist to tag
  const tx=1290,ty=520;
  FG.card(c,tx,ty,640,420,seg(t,49.7,50.05),cc=>{FG.write(cc,'Diagnosis:',-230,-110,'it',50,1,{align:'left'});
    FG.write(cc,'LAZY',0,70,'big',190,1);
    strike(cc,-220,40,230,10,seg(t,W(14,'lazy')+.05,W(14,'lazy')+.35),C.rust,16);
    FG.write(cc,'incorrect.',140,160,'hand',62,seg(t,W(14,'lazy')+.3,W(14,'lazy')+.6),{col:C.rust});},{rot:.05,pin:1});
  c.restore();plate(c,16,'misidentification');}
// 15. the brain plate
function brainPath(c){c.moveTo(-170,30);c.bezierCurveTo(-200,-60,-140,-150,-40,-160);c.bezierCurveTo(60,-175,170,-120,180,-20);c.bezierCurveTo(190,50,150,90,90,92);
  c.bezierCurveTo(40,96,10,80,-20,90);c.bezierCurveTo(-60,104,-120,100,-150,80);c.quadraticCurveTo(-176,62,-170,30);c.closePath();}
function startPath(c){c.moveTo(40,-166);c.bezierCurveTo(120,-160,182,-110,182,-20);c.bezierCurveTo(186,40,150,86,96,92);c.quadraticCurveTo(70,20,40,-166);c.closePath();}
function quitPath(c){c.moveTo(-60,-158);c.bezierCurveTo(-150,-140,-196,-60,-170,30);c.quadraticCurveTo(-160,70,-130,92);c.quadraticCurveTo(-110,-20,-60,-158);c.closePath();}
function brain(c,x,y,s,pS,pQ,t,o={}){c.save();c.translate(x,y);c.scale(s,s);
  // cerebellum + stem
  FG.shape(c,'brainD',cc=>{cc.ellipse(-110,90,62,40,.2,0,TAU);},{k:10,lv:[.6,-.8],w:3});
  FG.shape(c,'brainD',cc=>{cc.moveTo(-40,80);cc.quadraticCurveTo(-30,150,-50,190);cc.lineTo(-10,190);cc.quadraticCurveTo(0,140,10,82);cc.closePath();},{w:3});
  FG.shape(c,'brain',brainPath,{k:26,lv:[.6,-.8],w:0});
  c.save();c.beginPath();brainPath(c);c.clip();
  if(pS>0){c.save();c.globalAlpha=Math.min(1,pS)*(o.pulseS||1);FG.fill(c,'gold',startPath);c.restore();}
  if(pQ>0){c.save();c.globalAlpha=Math.min(1,pQ)*(o.pulseQ||1);FG.fill(c,'blue',quitPath);c.restore();}
  // gyri
  FG.pen(c,2.6,'rgba(90,40,35,.85)');c.beginPath();const r=H.rng(4);
  for(let i=0;i<9;i++){const x=-150+i*37+(r()-.5)*10;let y=-150+Math.abs(x)*.12;c.moveTo(x,y);for(let k=1;k<=5;k++){const yy=y+k*24,xx=x+Math.sin(k*1.9+i)*14;c.quadraticCurveTo(x+(k%2?18:-18)+Math.sin(i)*6,yy-12,xx,yy);}}
  for(let i=0;i<5;i++){const y=-110+i*30;c.moveTo(-150,y);for(let k=1;k<=10;k++){c.quadraticCurveTo(-150+k*32-16,y+(k%2?-10:10),-150+k*32,y+Math.sin(k+i)*5);}}
  c.stroke();c.restore();
  FG.pen(c,4,'rgba(90,40,35,.9)');c.beginPath();c.moveTo(-150,40);c.bezierCurveTo(-60,0,40,30,120,10);c.stroke();
  FG.stroke(c,brainPath,3.6);
  c.restore();}
function S15(c,t){FG.paper(c);c.save();
  const zp=tw(t,51.5,53.8);cam(c,lerp(820,760,zp),lerp(560,520,zp),lerp(1,1.08,zp));
  const look=seg(t,52.6,53.2);
  const P={...FG.BASE,x:520,y:1360,s:2.1,...E.calm,lx:lerp(.3,.6,look),ly:lerp(.2,-.8,look),hd:-look*.12,aF1:.1,aB1:-.05,band:0,idle:1};
  if(t>W(15,'start')){P.ms=.5;}if(t>W(15,'quit')){P.br=.5;P.ms=-.1;}
  const r=FG.fig(c,P,{t,seed:18});
  // magnification inset
  const ik=H.ease.out(seg(t,52.3,53.1));
  if(ik>0){const bx=1180,by=540,R=lerp(40,310,ik),hx=r.head[0]-10,hy=r.head[1]-40;
    c.save();FG.pen(c,2.2,'rgba(42,32,23,.7)');c.setLineDash([6,8]);c.beginPath();c.moveTo(hx,hy-42);c.lineTo(bx-R*.35,by-R*.94);c.moveTo(hx,hy+42);c.lineTo(bx-R*.35,by+R*.94);c.stroke();c.restore();
    FG.pen(c,3);c.beginPath();c.arc(hx,hy,46,0,TAU);c.stroke();
    c.save();c.beginPath();c.arc(bx,by,R,0,TAU);FG.fill(c,'card',cc=>cc.arc(bx,by,R,0,TAU));c.clip();
    const pS=seg(t,W(15,'start')-.1,W(15,'start')+.4),pQ=seg(t,W(15,'quit')-.1,W(15,'quit')+.4);
    brain(c,bx,by-10,R/230,pS,pQ,t,{pulseS:1-.25*Math.sin(t*8)*(pS>=1?1:0),pulseQ:1-.25*Math.sin(t*8+1)*(pQ>=1?1:0)});
    c.restore();FG.pen(c,5);c.beginPath();c.arc(bx,by,R,0,TAU);c.stroke();FG.pen(c,2);c.beginPath();c.arc(bx,by,R-10,0,TAU);c.stroke();
    if(ik>=1){const s=R/230;
      FG.callout(c,bx+120*s,by-90*s,bx+60,by-R-24,'a. START',seg(t,W(15,'start')-.05,W(15,'start')+.6),{size:72,kind:'sc',col:C.rust});
      FG.write(c,'instinctus incipiendi',bx+90,by-R-86,'it',36,seg(t,W(15,'start')+.4,W(15,'start')+1.0),{align:'left'});
      FG.callout(c,bx-140*s,by-40*s,bx-60,by+R+50,'b. QUIT',seg(t,W(15,'quit')-.05,W(15,'quit')+.5),{size:72,kind:'sc',col:C.blue,align:'right'});
      FG.write(c,'instinctus desistendi',bx-80,by+R+100,'it',36,seg(t,W(15,'quit')+.3,W(15,'quit')+.8),{align:'right'});}}
  c.restore();
  if(t<W(15,'start')-.2)bigCap(c,'TWO FORCES',1180,150,110,seg(t,W(15,'two')-.1,W(15,'forces')+.3),{sp:5,ul:1});
  plate(c,17,'anatomy of the January Human');}
// 16. use both: reins
const TR16=FG.track([[57.8,{x:960,y:1000,s:1.12,...E.confused,lx:.2,ly:-.9,hd:-.2,aF1:.1,aB1:-.05,band:0}],
  [W(16,'both')-.15,{aF1:2.35,aF2:.3,aB1:-2.35,aB2:-.3,...E.determined,ly:-.7,hd:-.15},'back'],
  [W(16,'advantage')-.2,{aF1:2.6}],[W(16,'advantage')+.25,{aF1:1.75,aF2:.5,aB1:-1.75,aB2:-.5,lean:-.12,...E.grin,lF1:.35,lB1:-.3,puff:.6},'back'],[62.4,{lean:-.1}]]);
function rope(c,a,b,sag,col){FG.pen(c,9,INK);c.beginPath();c.moveTo(...a);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,...b);c.stroke();FG.pen(c,5,col);c.stroke();
  FG.pen(c,1.6,'rgba(42,32,23,.7)');c.setLineDash([3,9]);c.stroke();c.setLineDash([]);}
function S16(c,t){FG.paper(c);c.save();cam(c,960,540,lerp(1.0,1.05,tw(t,57.8,62.3)));
  FG.ground(c,500,1420,1000,161);
  const glow=seg(t,W(16,'advantage'),W(16,'advantage')+.4);
  const bx=960,by=250,bs=.95+Math.sin(t*2)*.01;
  // brain plate floating
  const P=FG.at(TR16,t);const pos=FG.pos(P,{t,seed:19});
  const grab=t>W(16,'both')-.15;const taut=seg(t,W(16,'advantage')-.2,W(16,'advantage')+.25);
  const aS=[bx+130*bs,by-10],aQ=[bx-130*bs,by-10];
  const endS=grab?pos.hF:[bx+300,980],endQ=grab?pos.hB:[bx-300,980];
  const sag=grab?lerp(120,0,taut):200;
  rope(c,aQ,endQ,sag,C.blue);
  brain(c,bx,by,bs*.85,1,1,t,{pulseS:1-.3*glow*Math.sin(t*10),pulseQ:1-.3*glow*Math.sin(t*10+2)});
  FG.write(c,'START',bx+290,by-120,'sc',62,1,{col:C.rust});FG.write(c,'QUIT',bx-290,by-120,'sc',62,1,{col:C.blue});
  FG.fig(c,P,{t,seed:19});
  rope(c,aS,endS,sag,C.gold);
  c.restore();
  bigCap(c,'UNDERSTAND BOTH',440,860,64,seg(t,W(16,'understand')-.1,W(16,'both')+.2),{sp:3});
  if(t>W(16,'use')-.1)bigCap(c,'USE BOTH',1480,660,120,seg(t,W(16,'use')-.1,W(16,'advantage')),{kind:'big',col:C.rust,ul:1,ulCol:INK});
  plate(c,18,'domestication');}
// 17. PLATE II: the start instinct
function S17(c,t){FG.paper(c);c.save();const zz=tw(t,62.3,65.4,'inOut');cam(c,lerp(960,1040,zz),540,lerp(1.0,1.1,zz));shk(c,t,W(17,'going'),.4,14);
  FG.ground(c,120,1800,880,171,{ph:30});
  // start line
  FG.pen(c,6,'#f3ead4');c.beginPath();c.moveTo(620,860);c.lineTo(580,920);c.stroke();
  // gold START region illustration enlarged on right
  c.save();c.translate(1370,470);const pk=H.ease.out(seg(t,62.3,62.9));c.scale(pk,pk);
  FG.vignette(c,'gold',0,0,330,280,171,{alpha:.9});
  c.restore();
  const tg=W(17,'going');
  let P;
  if(t<tg-.1){const set=tw(t,62.6,63.3);P={...FG.BASE,x:520,y:880,s:1.2,...E.determined,lean:lerp(.3,1.0,set),lF1:lerp(.6,1.3,set),lF2:lerp(-1.0,-2.1,set),lB1:lerp(-.2,-.1,set),lB2:lerp(-.5,-1.2,set),aF1:lerp(-.2,-.95,set),aF2:.1,aB1:lerp(.2,-.85,set),aB2:.1,hd:lerp(-.2,-.5,set),lx:.9,ly:-.4,band:0};}
  else{const k=seg(t,tg-.1,65.4);const x=520+k*260;P={...FG.BASE,x,y:880,s:1.2,wk:1,run:1,ph:PI*.5+(x-520)/FG.stride(1.2,1)*TAU,...E.shout,puff:.6,band:0};}
  FG.fig(c,P,{t,seed:20});
  // dust burst
  const dk=seg(t,tg-.05,tg+.8);if(dk>0&&dk<1){c.fillStyle=`rgba(150,120,80,${.4*(1-dk)})`;for(let i=0;i<8;i++){c.beginPath();c.arc(480-dk*120*(1+i%3*.4),870-i*8*dk,20+dk*50,0,TAU);c.fill();}}
  c.restore();
  bigCap(c,'PLATE II',1370,170,64,seg(t,62.35,62.9),{sp:8});
  const sk=seg(t,W(17,'start')-.05,W(17,'start')+.4);
  if(sk>0){c.save();c.translate(1370,520);const s=H.ease.back(sk);c.scale(s,s);bigCap(c,'START',0,0,230,1,{kind:'big',col:C.rust,halo:18});c.restore();}
  FG.write(c,'the force that gets you going',1370,660,'it',52,seg(t,W(17,'force'),W(17,'going')+.3),{halo:10,haloCol:'#efe5cc'});
  plate(c,19,'Homo resolutionis');}

// ---------- shot list & transitions ----------
const SHOTS=[[0,S0],[3.0,S1,'page'],[5.82,S2],[8.33,S3],[9.62,S4],[13.0,S5,'page'],[15.8,S6a],[17.3,S6b],[18.72,S6c],[20.3,S7a,'page'],[22.9,S7b],
  [27.9,S9,'page'],[36.28,S10],[38.36,S11,'page'],[42.8,S12],[44.88,S13,'page'],[49.68,S14],[51.48,S15,'page'],[57.8,S16],[62.3,S17,'page']];
function draw(c,t){let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k][0])i=k;
  const nx=SHOTS[i+1];const PT=.42;
  if(nx&&nx[2]==='page'&&t>nx[0]-PT){const p=H.ease.inOut(seg(t,nx[0]-PT,nx[0]));
    c.save();SHOTS[i][1](c,t);c.restore();
    const edge=1920*(1-p);
    c.save();c.beginPath();c.rect(edge,0,1920,1080);c.clip();c.translate(edge*.25,0);nx[1](c,nx[0]+.02);c.restore();
    const g=c.createLinearGradient(edge-60,0,edge,0);g.addColorStop(0,'rgba(40,25,10,0)');g.addColorStop(1,'rgba(40,25,10,.35)');c.fillStyle=g;c.fillRect(edge-60,0,60,1080);
    FG.pen(c,2);c.beginPath();c.moveTo(edge,0);c.lineTo(edge,1080);c.stroke();return;}
  SHOTS[i][1](c,t);}

// ---------- thumbnail: trail-cam frame ----------
function thumb(c){const t=30;
  c.save();cam(c,1150,610,1.9);
  denWorld(c,t);
  const P={...seatedPose(t),x:950,...E.shock,ew:1.45,shine:1,hd:.05,lean:-.25};
  denScene(c,t,1000,640,P,71,true);
  c.restore();
  FG.nightVision(c,t,{cx:820,cy:520});
  c.fillStyle='#000';c.fillRect(0,990,1920,90);FG.pix(c,'TRAILCAM 03',40,1012,8,'#fff');FG.pix(c,'02:00:07',1880,1012,8,'#fff','right');
  c.save();c.font=FG.font('big',190);c.textAlign='right';c.lineJoin='round';c.lineWidth=26;c.strokeStyle='#000';
  c.strokeText('CAUGHT',1870,420);c.strokeText('QUITTING',1870,620);c.fillStyle='#fff';c.fillText('CAUGHT',1870,420);c.fillStyle='#ffd23a';c.fillText('QUITTING',1870,620);c.restore();
  c.save();c.fillStyle='#e23';c.beginPath();c.arc(70,80,20,0,TAU);c.fill();FG.pix(c,'REC',104,62,6,'#fff');c.restore();}

window.STYLE={name:'Nature Documentary Field Guide',
  fonts:['400 40px "IM Fell English SC"','italic 400 40px "IM Fell English"','400 40px "IM Fell English"','700 40px Caveat','900 40px "Playfair Display"'],
  setup:async()=>{FG.setup();},draw,thumb,
  sfx:[[0.3,'swish'],[1.0,'paper'],[2.0,'pop'],[2.7,'paper'],[3.25,'pop'],[3.86,'thud'],[4.76,'chime'],[5.1,'thud'],[5.85,'whoosh'],[6.62,'swish'],[7.19,'tick'],[7.8,'ding'],
    [8.35,'whoosh'],[8.8,'scratch'],[9.62,'shutter'],[10.3,'click'],[11.62,'buzz'],[12.2,'whoosh'],[12.7,'thud'],[12.75,'paper'],[14.3,'tick'],[15.09,'ding'],
    [15.82,'buzz'],[16.47,'boing'],[17.35,'swish'],[18.0,'pop'],[18.74,'whoosh'],[19.06,'impact'],[20.05,'paper'],[21.0,'scratch'],[22.45,'slidedown'],
    [23.95,'thud'],[24.98,'slidedown'],[26.45,'whoosh'],[26.95,'pop'],[27.65,'paper'],[29.17,'typekey'],[30.46,'riser'],[31.6,'cash'],[33.0,'scratch'],[34.8,'slidedown'],[35.35,'thud'],
    [36.6,'whoosh'],[37.14,'impact'],[38.1,'paper'],[39.93,'scratch'],[41.15,'tick'],[41.6,'tick'],[42.0,'tick'],[42.82,'shutter'],[43.0,'boing'],[44.6,'paper'],
    [45.49,'whoosh'],[46.99,'thud'],[48.55,'impact'],[49.7,'pop'],[50.95,'scratch'],[51.25,'paper'],[52.5,'whoosh'],[55.18,'ding'],[56.97,'buzz'],[57.82,'swish'],
    [59.1,'swish'],[60.85,'impact'],[62.05,'paper'],[62.63,'pop'],[64.25,'whoosh']],
  fps:30};
})();
