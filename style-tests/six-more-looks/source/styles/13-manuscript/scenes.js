// ILLUMINATED MANUSCRIPT: shots
(function(){
const H=window.H,M=window.M,C=M.C,PI=Math.PI,TAU=PI*2;
const tw=H.tw,seg=H.seg,lerp=H.lerp,clamp=H.clamp,pop=H.pop,E=H.ease;
const sin=Math.sin,cos=Math.cos;
const W=(i,w)=>H.wordAt(i,w);
const BAR=M.BR.y1-7; // marginalia stand on the bottom frame bar
const cam=(c,x,y,z,r=0)=>{c.translate(960,540);c.rotate(r);c.scale(z,z);c.translate(-x,-y);};
const shk=(t,t0,d=.4,a=12)=>H.shake(t,t0,d,a);
const hipY=(g,s)=>g-212*s;
const walk=(ph,a=1)=>({lF1:.06+.42*a*sin(ph),lF2:-.05-.75*a*Math.max(0,sin(ph+1.9)),lB1:.06-.42*a*sin(ph),lB2:-.05-.75*a*Math.max(0,sin(ph+1.9+PI)),aF1:.12-.38*a*sin(ph),aB1:-.06+.38*a*sin(ph),aF2:.35,aB2:.3});
const SIT={lF1:1.5,lF2:-1.45,lB1:1.38,lB2:-1.42};
const trem=(t,a=.02)=>sin(t*31)*a+sin(t*47)*a*.5;

// ---------- props (hand frame: +y runs out through the fingers) ----------
const P_dumb=(c,t)=>{c.save();c.scale(1.2,1.2);c.fillStyle=C.ink;c.fillRect(-50,13,100,8);
  for(const sx of[-1,1])for(const [ox,w,h] of [[30,13,50],[45,10,36]]){c.beginPath();c.roundRect(sx*ox-w/2,17-h/2,w,h,3);c.fillStyle=M.gold(c,sx*ox-w,-10,sx*ox+w,44,t,1+sx);c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();}c.restore();};
const P_sword=(c,t)=>{c.beginPath();c.moveTo(-6,26);c.lineTo(-6,190);c.lineTo(0,212);c.lineTo(6,190);c.lineTo(6,26);c.closePath();c.fillStyle='#e9e7e1';c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(0,32);c.lineTo(0,186);c.lineWidth=1.4;c.strokeStyle='rgba(60,60,70,.5)';c.stroke();
  c.beginPath();c.roundRect(-26,18,52,9,4);c.fillStyle=M.gold(c,-26,10,26,30,t,2);c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.arc(0,-4,7,0,TAU);c.fillStyle=M.gold(c,-7,-11,7,3,t,2.5);c.fill();c.stroke();};
const P_cab=(bites)=>(c,t)=>{c.save();c.translate(0,40);c.beginPath();c.arc(0,0,40,0,TAU);
  for(let i=0;i<bites;i++){const a=-2.2+i*.55;c.moveTo(cos(a)*40+14,sin(a)*40);c.arc(cos(a)*40,sin(a)*40,14,0,TAU,true);}
  c.fillStyle=C.greenL;c.fill('evenodd');c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();for(let i=0;i<4;i++){c.moveTo(-30+i*4,-18+i*12);c.quadraticCurveTo(0,-30+i*16,30-i*4,-18+i*12);}c.lineWidth=2;c.strokeStyle=C.greenD;c.stroke();c.restore();};
const P_staff=(c,t)=>{c.beginPath();c.moveTo(0,-30);c.lineTo(0,560);c.lineWidth=11;c.strokeStyle=C.ink;c.lineCap='round';c.stroke();c.lineWidth=6;c.strokeStyle=C.brown;c.stroke();
  c.beginPath();c.arc(0,566,9,0,TAU);c.fillStyle=M.gold(c,-9,557,9,575,t);c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();};
const P_rein=()=>{};

// ---------- set pieces ----------
function tablet(c,x,y,s,ang,t,o={}){ // the "phone": an illuminated tablet, glowing
  c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
  const g=c.createRadialGradient(0,0,20,0,0,210);g.addColorStop(0,'rgba(215,235,255,.55)');g.addColorStop(1,'rgba(215,235,255,0)');
  c.fillStyle=g;c.beginPath();c.arc(0,0,210,0,TAU);c.fill();
  c.beginPath();c.roundRect(-62,-92,124,184,16);c.fillStyle=M.gold(c,-62,-92,62,92,t,.7);c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.roundRect(-50,-78,100,156,8);c.fillStyle='#eaf3ff';c.fill();c.lineWidth=2.4;c.stroke();
  c.save();c.clip();
  if(o.clock){c.font=`900 50px ${M.FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=C.lapis;c.lineWidth=5;c.strokeStyle=C.ink;c.strokeText('2:00',0,-4);c.fillText('2:00',0,-4);
    c.font=`700 20px ${M.FONT}`;c.fillStyle=C.verm;c.fillText('am',0,40);}
  else{const sc=(t*(o.speed||90))%46;for(let i=-1;i<5;i++){const yy=-74+i*46-sc+46;c.fillStyle=[C.verm,C.lapis,C.green,C.gold][(i+20+Math.floor((t*(o.speed||90))/46))%4];c.fillRect(-42,yy,30,30);c.fillStyle='rgba(42,27,16,.55)';c.fillRect(-6,yy+4,44,5);c.fillRect(-6,yy+15,32,5);}}
  c.restore();
  c.beginPath();c.arc(0,84,4,0,TAU);c.fillStyle=C.ink;c.fill();
  c.restore();M.glint(c,x+40*s,y-70*s,30*s,t,9);
}
function burger(c,x,y,s,t,o={}){c.save();c.translate(x,y);c.scale(s,s);
  // gold plate
  c.beginPath();c.ellipse(0,40,130,30,0,0,TAU);c.fillStyle=M.gold(c,-130,10,130,70,t,.4);c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  const L=(y0,h,col,w=96,r=14)=>{c.beginPath();c.roundRect(-w,y0,w*2,h,r);c.fillStyle=col;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();};
  L(10,26,C.ochre,90,12);L(-8,22,C.brownD,98,10);
  c.beginPath();c.moveTo(-98,-10);for(let i=0;i<=10;i++)c.lineTo(-98+i*19.6,i%2?6:-12);c.lineTo(98,-12);c.closePath();c.fillStyle=C.goldL;c.fill();c.stroke();
  c.beginPath();c.moveTo(-100,-16);for(let i=0;i<=12;i++)c.lineTo(-100+i*16.6,-16+(i%2?10:0));c.lineWidth=7;c.strokeStyle=C.green;c.stroke();c.lineWidth=2;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(-92,-18);c.quadraticCurveTo(-90,-96,0,-98);c.quadraticCurveTo(90,-96,92,-18);c.closePath();c.fillStyle=C.ochre;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.fillStyle=C.white;for(let i=0;i<9;i++){c.beginPath();c.ellipse(-56+i*14,-60+sin(i*2.1)*14,4,2.2,.4,0,TAU);c.fill();}
  c.beginPath();c.moveTo(30,-86);c.quadraticCurveTo(66,-74,74,-40);c.lineWidth=3;c.strokeStyle='rgba(255,240,200,.6)';c.stroke();
  c.restore();}
function bench(c,x,y,w,t,fl){ // y = seat top, fl = floor
  c.beginPath();c.rect(x,y,w,26);c.fillStyle=C.brown;c.fill();c.lineWidth=3.2;c.strokeStyle=C.ink;c.stroke();
  for(const lx of[x+20,x+w-44]){c.beginPath();c.rect(lx,y+26,24,(fl||y+118)-y-26);c.fillStyle=C.brownD;c.fill();c.stroke();}
  c.beginPath();c.rect(x,y-150,26,150);c.fillStyle=C.brown;c.fill();c.stroke();
  c.beginPath();c.moveTo(x+4,y+8);c.lineTo(x+w-4,y+8);c.lineWidth=1.4;c.strokeStyle='rgba(255,235,200,.35)';c.stroke();
  // cushion
  c.beginPath();c.roundRect(x+30,y-18,w-40,22,10);c.fillStyle=C.verm;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  for(let i=0;i<4;i++)M.bezant(c,x+60+i*(w-90)/3,y-7,4,t,i);
}
function pizza(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);
  c.beginPath();c.rect(-70,-14,140,18);c.fillStyle='#d9c39a';c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(-70,-14);c.lineTo(-56,-64);c.lineTo(84,-64);c.lineTo(70,-14);c.closePath();c.fillStyle='#e8d4aa';c.fill();c.stroke();
  // slice hanging out
  c.beginPath();c.moveTo(40,-16);c.lineTo(120,-6);c.lineTo(92,-30);c.closePath();c.fillStyle=C.goldL;c.fill();c.stroke();
  c.beginPath();c.arc(96,-14,5,0,TAU);c.arc(110,-10,4,0,TAU);c.fillStyle=C.verm;c.fill();
  c.restore();}
function firework(c,x,y,R,t,t0,seed){const p=seg(t,t0,t0+1.4);if(p<=0||p>=1)return;const e=E.out(p);const r=H.rng(seed);
  c.save();c.globalAlpha=p>.7?1-(p-.7)/.3:1;
  const n=16;for(let i=0;i<n;i++){const a=i/n*TAU+r()*.1;const r1=R*e*(.85+r()*.3),r0=r1*.35+R*.1;const dr=p*p*R*.25;
    const x0=x+cos(a)*r0,y0=y+sin(a)*r0+dr*.5,x1=x+cos(a)*r1,y1=y+sin(a)*r1+dr;
    c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=5;c.strokeStyle=C.ink;c.lineCap='round';c.stroke();c.lineWidth=2.5;c.strokeStyle=i%3?C.goldL:C.vermL;c.stroke();
    M.bezant(c,x1,y1,6*(1-p*.5),t,i+seed);}
  c.beginPath();c.arc(x,y,R*.14*(1-p),0,TAU);c.fillStyle=C.white;c.fill();
  c.restore();}
function rays(c,x,y,r0,r1,n,t,col1,col2,spin=.05){for(let i=0;i<n;i++){const a=i/n*TAU+t*spin,a2=a+TAU/n*.5;
  c.beginPath();c.moveTo(x+cos(a)*r0,y+sin(a)*r0);c.lineTo(x+cos(a)*r1,y+sin(a)*r1);c.lineTo(x+cos(a2)*r1,y+sin(a2)*r1);c.closePath();
  c.fillStyle=i%2?col2:col1;c.fill();}}
function puffs(c,x,y,t,t0,n=5,R=80){const p=seg(t,t0,t0+.6);if(p<=0||p>=1)return;c.save();c.globalAlpha=1-p;
  for(let i=0;i<n;i++){const a=PI+i/(n-1)*PI;const px=x+cos(a)*R*E.out(p)*1.4,py=y+sin(a)*R*E.out(p)*.5;M.curl(c,px,py,14*(1-p*.4),a,i%2?1:-1,2.6);}c.restore();}
function crown(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(-22,0);c.lineTo(-24,-26);c.lineTo(-12,-12);c.lineTo(0,-30);c.lineTo(12,-12);c.lineTo(24,-26);c.lineTo(22,0);c.closePath();
  c.fillStyle=M.gold(c,-24,-30,24,0,t,3);c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();c.beginPath();c.arc(0,-8,4,0,TAU);c.fillStyle=C.verm;c.fill();c.stroke();c.restore();}
function manicule(c,x,y,s,ang,t){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
  c.beginPath();c.moveTo(-90,-14);c.lineTo(-30,-16);c.quadraticCurveTo(-20,-30,0,-22);c.lineTo(70,-22);c.quadraticCurveTo(82,-14,70,-6);c.lineTo(10,-6);c.lineTo(10,4);c.quadraticCurveTo(20,14,10,22);c.lineTo(-30,22);c.lineTo(-90,16);c.closePath();
  c.fillStyle=C.skin;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(-10,4);c.lineTo(10,4);c.moveTo(-14,12);c.lineTo(8,12);c.lineWidth=1.8;c.stroke();
  c.beginPath();c.rect(-120,-20,32,42);c.fillStyle=C.verm;c.fill();c.lineWidth=3;c.stroke();c.restore();}
function cloudHand(c,x,y,s,t,stamp){ // hand of God from a cloud, holding a stamp
  c.save();c.translate(x,y);c.scale(s,s);
  if(stamp){c.beginPath();c.rect(-26,40,52,70);c.fillStyle=C.brown;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();c.beginPath();c.rect(-90,110,180,40);c.fillStyle=C.vermD;c.fill();c.stroke();}
  c.beginPath();c.roundRect(-40,-10,80,70,24);c.fillStyle=C.skin;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(-28+i*18,12);c.lineTo(-28+i*18,52);c.lineWidth=1.8;c.stroke();}
  c.beginPath();c.rect(-34,-120,68,112);c.fillStyle=C.lapis;c.fill();c.lineWidth=3;c.stroke();
  c.beginPath();c.rect(-34,-24,68,16);c.fillStyle=M.gold(c,-34,-24,34,-8,t);c.fill();c.stroke();
  // wavy cloud band
  c.beginPath();c.moveTo(-200,-150);for(let i=0;i<=8;i++){const xx=-200+i*50;c.quadraticCurveTo(xx+25,-70+(i%2?-10:10),xx+50,-110);}c.lineTo(200,-400);c.lineTo(-200,-400);c.closePath();
  c.fillStyle=C.white;c.fill();c.lineWidth=3;c.stroke();
  c.beginPath();for(let i=0;i<8;i++){const xx=-175+i*50;c.moveTo(xx,-120);c.quadraticCurveTo(xx+25,-140,xx+50,-120);}c.lineWidth=2;c.strokeStyle=C.lapisL;c.stroke();
  c.restore();}
// letters that tumble off the page one by one
function capFall(c,str,x,y,size,t,t0,o={}){
  c.save();c.font=`900 ${size}px ${M.FONT}`;const wd=c.measureText(str).width;c.restore();
  let cx=x-wd/2;
  for(let i=0;i<str.length;i++){const ch=str[i];c.save();c.font=`900 ${size}px ${M.FONT}`;const cw=c.measureText(ch).width;c.restore();
    const td=t0+H.hash(i*3.1+1)*.5;const f=clamp((t-td)/.7);const dy=f*f*700,r=f*(H.hash(i)-.5)*2.5;
    if(ch!==' ')M.cap(c,ch,cx+cw/2,y+dy,size,t,{...o,rot:r,sc:o.sc});cx+=cw;}
}
function tallies(c,x,y,n,t,newAt){ // groups of five, monk's running count
  c.save();c.strokeStyle=C.ink;c.lineCap='round';c.lineWidth=4;
  for(let i=0;i<n;i++){const g=Math.floor(i/5),k=i%5;const gx=x+g*62;let rev=1;if(newAt!=null&&i===n-1)rev=clamp((t-newAt)/.18);if(rev<=0)continue;
    c.beginPath();if(k<4){c.moveTo(gx+k*11,y);c.lineTo(gx+k*11+(H.hash(i)-.5)*4,y+lerp(0,50,rev));}else{c.moveTo(gx-6,y+40);c.lineTo(lerp(gx-6,gx+44,rev),lerp(y+40,y+8,rev));}c.stroke();}
  c.restore();}

// ---------- shots ----------
const SH=[];const shot=(a,b,draw,o={})=>SH.push({a,b,draw,...o});
const MINI=[130,100,1660,820];

// ===== 0: the oath before a gilded JAN 1 =====
const K0=M.chain([
  [0,{x:590,s:1.45,aF1:1.7,aF2:1.1,hF:'fist',aB1:.75,aB2:2.1,hB:'open',brow:.2,ex:.9,lean:-.04,hd:0,mouth:.1}],
  [.55,{aF1:2.45,aF2:.15,hF:'oath',hrF:.25,brow:.9,lean:-.1,hd:-.16,mouth:.3},'back'],
  [1.4,{aF1:2.4,hd:-.2}],
  [1.85,{lid:.92,hd:-.3,mouth:.5,brow:1}],
  [2.2,{lid:0,ex:-.2,hd:-.1,brow:-.1,mouth:0},'out'],
  [3.2,{ex:-.4}]]);
function plaque(c,x,y,w,h,t,sc){ // gothic arched panel, lapis field, gilded "Jan 1"
  c.save();c.translate(x+w/2,y+h);c.scale(sc,sc);c.translate(-w/2,-h);
  const arch=(i)=>{c.beginPath();c.moveTo(i,h-i);c.lineTo(i,h*.32);c.quadraticCurveTo(i,i+h*.06,w/2,i);c.quadraticCurveTo(w-i,i+h*.06,w-i,h*.32);c.lineTo(w-i,h-i);c.closePath();};
  // pinnacles
  for(const px of[-14,w+14]){c.beginPath();c.moveTo(px-12,h);c.lineTo(px-12,h*.3);c.lineTo(px,h*.16);c.lineTo(px+12,h*.3);c.lineTo(px+12,h);c.closePath();c.fillStyle=M.gold(c,px-12,0,px+12,h,t,px*.01);c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();}
  arch(0);c.fillStyle=M.gold(c,0,0,w,h,t,.3);c.fill();c.lineWidth=4;c.strokeStyle=C.ink;c.stroke();
  arch(26);c.fillStyle=C.lapis;c.fill();c.lineWidth=3;c.stroke();
  c.save();arch(26);c.clip();M.diaper(c,0,0,w,h,t,{kind:'white',bg:C.lapis,s:40});c.restore();
  arch(26);c.lineWidth=3;c.stroke();
  // finial cross
  c.beginPath();c.moveTo(w/2,-6);c.lineTo(w/2,-56);c.moveTo(w/2-16,-38);c.lineTo(w/2+16,-38);c.lineWidth=12;c.strokeStyle=C.ink;c.stroke();c.lineWidth=6;c.strokeStyle=C.goldL;c.stroke();
  M.cap(c,'Jan',w/2,h*.36,150,t,{fill:'gold',halo:false,k:.4});
  M.cap(c,'1',w/2,h*.74,330,t,{fill:'gold',halo:false,k:.9});
  c.restore();
}
shot(0,3.06,(c,t)=>{
  const z=lerp(1.02,1.1,tw(t,0,3.3,'inOut'));const[sx,sy]=shk(t,.55,.3,6);cam(c,lerp(940,1000,tw(t,0,3.3)),540+sy,z);c.translate(sx,0);
  M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'check',bg:C.lapis,bg2:C.verm,s:60},()=>{
    M.ground(c,100,1820,860,t,C.green,2);
    plaque(c,1200,250,440,600,t,1);
    M.glint(c,1410,330,lerp(0,130,pop(t,.55,.3))*(t<1.3?1:0),t*0+.1,0,99);
    const P=M.at(K0,t);P.y=hipY(872,P.s);P.aF1+=t>.6?trem(t,.015):0;
    M.fig(c,P,t,{seed:1});
  });
  // monk keeps count of how many times you've promised
  tallies(c,1240,955,21,t,W(0,'before')+.05);
  const mk=W(0,'before');
  M.monk(c,1690,BAR-8,1.05,-1,t,{side:t<mk?.9:-1,lid:t<mk?.6:.85,brow:t>mk?-.6:0,mouth:-.2});
  if(t>mk-.3&&t<mk+.5)M.quill(c,1240+4*62+lerp(-6,44,clamp((t-mk)/.18)),955+20,.45);
},{post:t=>({})});

// ===== 1: midnight. "This year it's going to be different" =====
const K1=M.chain([
  [3.0,{x:640,s:1.4,aF1:.15,aF2:.3,hF:'open',aB1:-.1,aB2:.25,hB:'open',ex:.5,ey:0,lean:0,hd:0,brow:0,browT:0,mouth:0,lF1:.06,lB1:-.1}],
  [3.5,{hd:-.35,ey:-1,ex:.6,brow:.8,mouth:.4},'out'],
  [4.1,{hd:-.1,ey:0,ex:-.3,lean:.1,aF1:.5,aF2:2.0,hF:'fist',aB1:.4,aB2:1.9,hB:'fist',brow:-.3,browT:1,mouth:-.3,lF1:.25,lB1:-.3,lF2:-.15}],
  [4.78,{lean:-.08,aF1:2.55,aF2:.1,hd:-.12,sq:1},'back'],
  [5.9,{aF1:2.5}]]);
shot(3.06,5.87,(c,t)=>{
  const z=lerp(1,1.08,tw(t,3,6));const[sx,sy]=shk(t,W(1,'different'),.45,14);cam(c,960+sx,540+sy,z);
  M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'stars',bg:C.lapisD,s:54},()=>{
    firework(c,420,330,190,t,3.3,1);firework(c,1480,270,170,t,4.0,2);firework(c,1250,420,300,t,W(1,'different'),3);firework(c,560,240,150,t,5.25,4);
    // moon
    c.beginPath();c.arc(1600,230,60,0,TAU);c.arc(1625,215,52,0,TAU,true);c.fillStyle=M.gold(c,1540,170,1660,290,t,1);c.fill('evenodd');c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
    M.ground(c,100,1820,870,t,C.greenD,5);
    const P=M.at(K1,t);const pu=W(1,'different');P.sq=1-.06*Math.exp(-(((t-pu)*7)**2))+(t>pu?sin((t-pu)*18)*.03*Math.exp(-(t-pu)*4):0);P.y=hipY(882,P.s);
    M.fig(c,P,t,{seed:2});
  });
  M.banner(c,1240,215,820,104,t,'New Year, New Me',78,{unf:tw(t,W(1,'year'),W(1,'year')+.5,'out')});
  const pu=W(1,'different');
  M.rabbit(c,330,BAR,1.1,1,t,{sword:t>pu?-.2:.8,hop:t>pu?Math.max(0,sin((t-pu)*9))*.5*Math.exp(-(t-pu)*2):0});
  M.snail(c,1560,BAR,1,-1,t,{stalk:8,look:-.4});
});

// ===== 2: the plan, five days a week =====
const t5=W(2,'five');
const K2=M.chain([
  [5.7,{x:560,s:1.28,lean:.32,aF1:.25,aF2:.2,hF:'grip',aB1:.2,aB2:.3,hB:'open',hd:.1,ex:.6,ey:.6,brow:-.2,browT:.5,mouth:-.3,lF1:.4,lF2:-.6,lB1:-.1,lB2:-.4}],
  [6.6,{lean:.36,mouth:-.6,browT:1,lid:.2}],
  [7.05,{lean:-.06,aF1:3.0,aF2:.05,hd:-.08,ey:-.5,lF1:.22,lF2:-.04,lB1:-.24,lB2:0,aB1:.75,aB2:-1.6,hB:'fist',mouth:-.2,lid:0,brow:.4},'back'],
  [7.75,{aF1:2.95,mouth:.6,browT:0,brow:.8,ex:-.6,ey:0}],
  [8.5,{aF1:2.9}]]);
shot(5.87,8.37,(c,t)=>{
  const z=lerp(1,1.05,tw(t,5.8,8.4));cam(c,960,540,z);M.vellum(c);M.border(c,t);
  M.miniature(c,140,110,860,800,t,{kind:'check',bg:C.green,bg2:C.greenD,s:56},()=>{
    M.ground(c,120,1020,860,t,C.ochre,7);
    const P=M.at(K2,t);P.y=hipY(872,P.s)+(t<7?10:0)*tw(t,5.8,6.6)*(1-tw(t,6.6,7.05));P.aF1+=t>7.1?trem(t,.025):0;
    M.fig(c,P,t,{seed:3,propF:P_dumb});
  });
  // text column: rubricated caption written by quill, five gilded roundels
  M.initial(c,'5',1220,330,190,t,{sc:pop(t,t5-.05,.35)});
  M.cap(c,'Days',1520,330,170,t,{fill:'blue',rev:tw(t,W(2,'days'),W(2,'days')+.35,'lin'),quill:1,align:'center'});
  M.cap(c,'a Week',1440,540,150,t,{fill:'red',rev:tw(t,W(2,'a'),W(2,'week')+.3,'lin'),quill:1});
  for(let i=0;i<5;i++){const tt=7.85+i*.09;const s=pop(t,tt,.3);if(s>0){c.save();c.translate(1170+i*100,720);c.scale(s,s);M.bezant(c,0,0,30,t,i);M.cap(c,'MTWTF'[i],0,2,40,t,{fill:'ink',halo:false});c.restore();}}
  // rabbit spots him, curling a tiny dumbbell
  const cu=Math.max(0,sin((t-6.5)*6));
  M.rabbit(c,1700,BAR,1.15,-1,t,{sword:-.2-cu*1.2,prop:(c,t)=>{c.save();c.translate(0,-12);c.scale(.5,.5);P_dumb(c,t);c.restore();}});
});

// ===== 3: no more junk food (fast) =====
const K3=M.chain([
  [8.3,{x:640,s:1.45,lean:-.02,aF1:.2,aF2:.3,hF:'open',aB1:-.1,aB2:.3,ex:.9,ey:.4,brow:.3,mouth:0,hd:0}],
  [8.62,{aF1:1.45,aF2:.25,hF:'oath',hrF:-1.25,lean:-.14,hd:-.3,lid:.75,ex:.9,mouth:-.5,brow:.6},'back'],
  [9.4,{hd:-.34,aF1:1.5}],
  [9.8,{hd:-.3}]]);
shot(8.37,9.67,(c,t)=>{
  const ft=W(3,'food');const[sx,sy]=shk(t,ft,.35,12);cam(c,960+sx,540+sy,1.04);M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'check',bg:C.verm,bg2:C.vermD,s:60},()=>{
    const P=M.at(K3,t);P.y=hipY(860,P.s);M.fig(c,P,t,{seed:4});
    // table
    c.beginPath();c.rect(100,640,1720,40);c.fillStyle=C.white;c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();for(let i=0;i<14;i++){c.moveTo(130+i*120,646);c.quadraticCurveTo(160+i*120,700,130+i*120,760);}c.lineWidth=1.8;c.strokeStyle='rgba(120,100,80,.5)';c.stroke();
    c.beginPath();c.moveTo(100,680);for(let i=0;i<=24;i++)c.lineTo(100+i*71.6,i%2?760:740);c.lineTo(1820,1000);c.lineTo(100,1000);c.closePath();c.fillStyle=C.white;c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
    // burger, recoils when stabbed
    const hit=seg(t,ft,ft+.25);burger(c,1220,600+hit*10,1.45-hit*.08,t);
    // rabbit leaps from the margin and stabs it
    const j=tw(t,8.75,ft,'inOut');const rx=lerp(1760,1250,j),ry=lerp(1000,560,j)-sin(j*PI)*260;
    if(t>8.6){M.rabbit(c,rx,ry,1.25,-1,t,{sword:lerp(-.3,PI*.92,tw(t,ft-.12,ft,'in')),hop:t<ft?.4:0});}
    // vermilion strike-out
    const s1=tw(t,ft+.05,ft+.17,'out'),s2=tw(t,ft+.15,ft+.27,'out');
    c.lineCap='round';
    if(s1>0){c.beginPath();c.moveTo(1050,430);c.lineTo(lerp(1050,1400,s1),lerp(430,700,s1));c.lineWidth=36;c.strokeStyle=C.ink;c.stroke();c.lineWidth=26;c.strokeStyle=C.verm;c.stroke();}
    if(s2>0){c.beginPath();c.moveTo(1400,430);c.lineTo(lerp(1400,1050,s2),lerp(430,700,s2));c.lineWidth=36;c.strokeStyle=C.ink;c.stroke();c.lineWidth=26;c.strokeStyle=C.verm;c.stroke();}
  });
  M.cap(c,'No Junk Food',1200,250,140,t,{fill:'gold',sc:pop(t,8.45,.3)});
},{tin:'whip'});

// ===== 4: 2 a.m. scrolling in bed, hurls the tablet =====
const tTwo=W(4,'two'),tMor=W(4,'morning');
const K4=M.chain([
  [9.6,{x:720,s:1.3,...SIT,lean:-.2,aF1:1.05,aF2:1.35,hF:'grip',aB1:.7,aB2:1.4,hB:'open',ex:.9,ey:.2,lid:.38,brow:-.2,browT:-.4,mouth:-.15,hd:.05,blush:0}],
  [11.2,{lid:.45,hd:.08}],
  [tMor-.25,{aF1:2.75,aF2:2.0,lean:-.32,lid:0,brow:.6,browT:.8,mouth:-.6,ex:.9},'inOut'],
  [tMor+.08,{aF1:1.75,aF2:.1,hF:'open',lean:.08,mouth:.4},'back'],
  [12.9,{aF1:1.55,aF2:.3,lean:0,brow:.3,mouth:.6,ex:.9,lid:0}]]);
function tabletPos(t,P,pos){const rel=tMor+.04;
  if(t<rel){const h=pos.hF;return {x:h[0]+16,y:h[1]-30,a:-.15,s:t<11?1:1};}
  const u=clamp((t-rel)/.34);const x0=pos.hF[0],y0=pos.hF[1];return {x:lerp(x0,1690,u),y:lerp(y0,880,u)-sin(u*PI)*320,a:u*9,s:1-u*.35,fly:u};}
shot(9.67,13.06,(c,t)=>{
  const pin=tw(t,10.7,tTwo+.05,'inOut')*(1-tw(t,tMor-.1,tMor+.3,'inOut'));
  const P=M.at(K4,t);P.y=615;const pos=M.figPos(P,t);
  const tp=tabletPos(t,P,pos);
  const bonk=tMor+.38;const[sx,sy]=shk(t,bonk,.35,14);
  cam(c,lerp(960,880,pin)+sx,lerp(540,420,pin)+sy,lerp(1.02,2.05,pin));
  M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'stars',bg:'#1b2a5c',s:50},()=>{
    // canopy bed
    c.beginPath();c.rect(420,170,1080,60);c.fillStyle=M.gold(c,420,170,1500,230,t,.6);c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
    for(const [x0,x1] of [[420,560],[1360,1500]]){c.beginPath();c.moveTo(x0,230);c.lineTo(x1,230);c.quadraticCurveTo(x1-30,520,x1+(x0<900?-60:0),780);c.lineTo(x0+(x0<900?0:60),780);c.quadraticCurveTo(x0+20,500,x0,230);c.closePath();c.fillStyle=C.verm;c.fill();c.stroke();
      c.beginPath();for(let i=1;i<4;i++){const xx=x0+(x1-x0)*i/4;c.moveTo(xx,240);c.quadraticCurveTo(xx-10,500,xx+(x0<900?-15:15),770);}c.lineWidth=2;c.strokeStyle=C.vermD;c.stroke();}
    c.beginPath();c.rect(540,420,60,360);c.fillStyle=C.brown;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();c.ellipse(640,575,80,40,-.2,0,TAU);c.fillStyle=C.white;c.fill();c.stroke();
    const P2={...P};M.fig(c,P2,t,{seed:5});
    // blanket
    c.beginPath();c.moveTo(600,612);c.quadraticCurveTo(760,575,900,612);c.quadraticCurveTo(1100,575,1360,612);c.lineTo(1380,800);c.lineTo(590,800);c.closePath();c.fillStyle=C.lapis;c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
    c.save();c.clip();for(let i=0;i<14;i++){const fx=630+i*60,fy=680+(i%2)*50;c.beginPath();for(let k=0;k<3;k++){const a=k*TAU/3-PI/2;c.moveTo(fx,fy);c.ellipse(fx+cos(a)*8,fy+sin(a)*8,8,4,a,0,TAU);}c.fillStyle=M.gold(c,fx-10,fy-10,fx+10,fy+10,t,i);c.fill();}c.restore();
    // candle
    c.beginPath();c.rect(1560,560,26,120);c.fillStyle=C.white;c.fill();c.lineWidth=3;c.stroke();c.beginPath();c.rect(1530,680,86,20);c.fillStyle=M.gold(c,1530,680,1616,700,t);c.fill();c.stroke();
    const fl=sin(t*13)*.15+sin(t*29)*.08;c.save();c.translate(1573,556);c.rotate(fl*.3);c.beginPath();c.moveTo(0,-44);c.quadraticCurveTo(14,-14,0,0);c.quadraticCurveTo(-14,-14,0,-44);c.fillStyle=C.goldL;c.fill();c.lineWidth=2;c.stroke();c.restore();
    // the glowing tablet (in hand), face-glow
    if(!tp.fly){tablet(c,tp.x,tp.y,tp.s*.95,tp.a,t,{clock:t>tTwo-.45,speed:110});}
  });
  if(tp.fly){if(tp.fly<1)tablet(c,tp.x,tp.y,tp.s*.95,tp.a,t,{clock:true});else tablet(c,1660,996,.5,1.57,t,{clock:true});}
  if(pin>.5)M.cap(c,'2 am',1060,215,62,t,{fill:'red',sc:pin});
  // the monk is hit
  const hb=t>bonk;M.monk(c,1700,BAR-8+(hb?tw(t,bonk,bonk+.2,'out')*20:0),1.05,-1,t,{side:hb?0:1,lid:hb?.1:.7,brow:hb?1.2:-.4,mouth:hb?-1:-.3,shake:hb?Math.exp(-(t-bonk)*3):0});
  if(hb&&t<bonk+.9){for(let i=0;i<3;i++){const a=t*6+i*TAU/3;const sx2=1700+cos(a)*55,sy2=BAR-100+sin(a)*16;c.save();c.translate(sx2,sy2);c.beginPath();for(let k=0;k<10;k++){const r=k%2?5:13;c.lineTo(cos(k*PI/5)*r,sin(k*PI/5)*r);}c.closePath();c.fillStyle=M.gold(c,-13,-13,13,13,t,i);c.fill();c.lineWidth=2;c.strokeStyle=C.ink;c.stroke();c.restore();}}
},{tin:'turn',post:t=>({candle:[1150,400],t,vig:.4})});

// ===== 5: week one, the calendar =====
const ticks=[13.29,13.51,13.74,14.07,14.41,14.58,15.09];
shot(13.06,15.84,(c,t)=>{
  cam(c,960,540,lerp(1,1.04,tw(t,13,15.9)));M.vellum(c);M.border(c,t);
  M.initial(c,'K',240,200,150,t,{bg:C.lapis});
  M.cap(c,'January',560,236,130,t,{fill:'red'});
  M.cap(c,'Week 1',1500,226,130,t,{fill:'gold',sc:pop(t,13.74,.35)});
  // seven day cells
  for(let i=0;i<7;i++){const x=200+i*220,y=330;c.beginPath();c.rect(x,y,200,190);c.fillStyle=i%2?'rgba(255,250,235,.4)':'rgba(37,70,160,.07)';c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
    M.cap(c,String(i+1),x+60,y+92,110,t,{fill:i===6?'red':'blue',halo:false});
    const k=pop(t,ticks[i],.3);if(k>0){c.save();c.translate(x+140,y+120);c.scale(k,k);c.rotate(-.2);c.beginPath();c.moveTo(-36,-4);c.lineTo(-10,26);c.lineTo(42,-40);c.lineCap='round';c.lineJoin='round';c.lineWidth=22;c.strokeStyle=C.ink;c.stroke();c.lineWidth=13;c.strokeStyle=C.goldL;c.stroke();c.restore();M.glint(c,x+150,y+90,50,t*0+ (t-ticks[i])*2.6/0.4,0,2.6);}}
  // bas-de-page strip of ground
  M.ground(c,110,1810,930,t,C.green,9);
  // he strides along beneath the days
  const xs=ticks.map((_,i)=>300+i*220);
  let x;if(t<ticks[0])x=lerp(140,xs[0],seg(t,13.0,ticks[0]));else{let k=0;while(k<6&&t>ticks[k+1])k++;x=k>=6?xs[6]:lerp(xs[k],xs[k+1],seg(t,ticks[k],ticks[k+1]));}
  const wo=W(5,'works');const stop=tw(t,wo-.15,wo+.1);
  const ph=x*.034;const wk=walk(ph,1-stop);
  const P=M.at([[0,{x:0,s:.95,ex:.8,brow:.3,mouth:.3,lean:.06}],[wo-.15,{}],[wo+.15,{aF1:2.9,aF2:.2,aB1:-2.9,aB2:-.2,hF:'point',hB:'oath',lean:-.08,hd:-.15,mouth:1,brow:1,ex:-.3},'back'],[16,{aF1:2.85}]],t);
  if(t<wo-.15){Object.assign(P,wk);}else if(t<wo+.15){for(const k in wk)P[k]=lerp(wk[k],P[k],stop);}
  P.x=x;P.y=hipY(948,P.s)-(1-stop)*(1-Math.abs(sin(ph)))*8;
  M.fig(c,P,t,{seed:6});
  M.monk(c,1730,BAR-8,1.05,-1,t,{side:-1,lid:.6,nod:t>wo?1:0,mouth:t>wo?.6:0,brow:t>wo?.6:0});
},{tin:'turn'});

// ===== 6a: up early =====
shot(15.84,16.91,(c,t)=>{
  const up=W(6,'up');cam(c,960,540,1.04);M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'check',bg:'#e9a25c',bg2:C.rose,s:60},()=>{
    M.sun(c,1300,lerp(980,430,tw(t,15.8,16.4,'back')),150,t,{lid:lerp(.9,.2,tw(t,16.3,16.6)),smile:.3,look:-1});
    M.ground(c,100,1820,860,t,C.green,11);
    const P=M.at([[15.8,{x:620,s:1.5,aF1:.1,aB1:-.1,lid:.95,mo:.6,hd:.1,lean:.06,brow:-.2}],
      [up,{aF1:2.95,aF2:.2,aB1:-2.95,aB2:-.2,hF:'fist',hB:'fist',lean:-.1,hd:-.25,mo:1,lid:1},'back'],
      [W(6,'early'),{mo:0,lid:0,brow:1.1,ex:.9,mouth:.5,hd:-.1}],[17,{aF1:2.8,aB1:-2.8}]],t);
    P.y=hipY(872,P.s);P.sq=1+.05*Math.exp(-(((t-up)*6)**2));M.fig(c,P,t,{seed:7});
  });
  M.snail(c,500,BAR,1,1,t,{hide:1-tw(t,16.4,16.8)});
},{tin:'whip'});
// ===== 6b: eating clean =====
shot(16.91,18.24,(c,t)=>{
  const b1=W(6,'eating'),b2=W(6,'clean');cam(c,960,540,lerp(1.04,1.1,seg(t,16.9,18.3)));M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'stars',bg:C.greenD,s:56},()=>{
    M.ground(c,100,1820,870,t,C.ochre,12);
    const bt=(tb)=>Math.exp(-(((t-tb)*7)**2));
    const raise=Math.max(bt(b1),bt(b2),tw(t,b1-.3,b1)*(1-tw(t,b2+.15,b2+.4)));
    const P={...M.BASE,x:820,s:1.55,aF1:lerp(.9,1.55,raise),aF2:lerp(1.3,1.85,raise),hF:'grip',aB1:.25,aB2:.4,ex:.9,ey:.3,brow:.5,lean:.04,hd:-.05,mo:(t>b1?Math.abs(sin((t-b1)*14))*.8:0),mouth:.3};
    P.y=hipY(882,P.s);
    M.fig(c,P,t,{seed:8,propF:P_cab((t>b1+.05?1:0)+(t>b2+.05?1:0))});
  });
  // rabbit, envious, ears drooping
  M.rabbit(c,1500,BAR,1.15,-1,t,{sword:1.6,ear:.8});
},{tin:'whip'});
// ===== 6c: unstoppable =====
shot(18.24,20.38,(c,t)=>{
  const un=W(6,'unstoppable');const[sx,sy]=shk(t,un,.5,16);
  cam(c,960+sx,lerp(560,520,tw(t,18.2,20.4))+sy,lerp(1.0,1.12,tw(t,18.2,20.4)));M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'stars',bg:C.gold,s:42},()=>{
    // burnished gold ground with punched rays
    rays(c,760,480,40,1400,28,t,'rgba(255,248,210,.25)','rgba(120,80,20,.12)',.08);
    M.ground(c,100,1820,860,t,C.green,13);
    M.snail(c,1250,880,3.4,-1,t,{hide:tw(t,18.6,18.9),shell:C.verm});
    const P=M.at([[18.2,{x:560,s:1.45,lean:.25,aF1:1.3,aF2:.4,aB1:-.6,aB2:.5,hF:'grip',ex:.9,brow:-.3,browT:1,mouth:-.4,lF1:.6,lF2:-.9,lB1:-.5,lB2:-.2}],
      [18.74,{x:900,lean:.05,lF1:.95,lF2:-1.25,lB1:-.18,lB2:0,aF1:1.8,aF2:.6},'out'],
      [un,{lean:-.12,aF1:3.05,aF2:.08,aB1:-.4,aB2:-1.3,hB:'fist',hd:-.22,brow:.6,browT:0,mouth:.7,ex:-.2},'back'],
      [20.5,{aF1:3.0,hd:-.25}]],t);
    P.y=hipY(870,P.s)-tw(t,18.5,18.74)*40;
    M.fig(c,P,t,{seed:9,propF:P_sword});
    M.glint(c,P.x-40,180,lerp(0,160,pop(t,un,.3)),.05,0,99);
  });
  M.cap(c,'Unstoppable',960,250,170,t,{fill:'red',sc:lerp(1.7,1,E.out(seg(t,un,un+.2)))*(t>=un?1:0),rot:-.03});
},{tin:'whip'});

// ===== 7: week two, it all quietly falls apart =====
const fa=W(7,'quietly');
const K7=M.chain([
  [20.3,{x:620,s:1.4,lean:-.12,aF1:3.0,aF2:.08,aB1:-.4,aB2:-1.3,hF:'grip',hB:'fist',hd:-.2,brow:.6,mouth:.6,ex:-.2,lF1:.06,lF2:-.04,lB1:-.1,lB2:0}],
  [21.0,{}],
  [21.8,{lean:.18,aF1:.6,aF2:.2,aB1:-.05,aB2:.25,hB:'open',hd:.25,brow:-.3,browT:-1,mouth:-.5,ex:.4,ey:.6},'inOut'],
  [22.3,{}],
]);
shot(20.38,26.41,(c,t)=>{
  const apart=W(7,'apart');const[sx,sy]=shk(t,apart,.4,9);
  cam(c,960+sx,540+sy,lerp(1,1.06,tw(t,20.4,26.4)));
  M.vellum(c,.05);
  const fall=(i)=>clamp((t-(fa+H.hash(i*1.7)*1.1))/.9);
  M.border(c,t,{fall});
  M.miniature(c,...MINI,t,{kind:'check',bg:'#56708a',bg2:'#40566d',s:60},()=>{
    M.ground(c,100,1820,870,t,'#6e8a55',14);
    // the abandoned dumbbell with a cobweb
    c.save();c.translate(330,850);c.rotate(-.05);P_dumb(c,t);c.restore();
    if(t>23){c.globalAlpha=tw(t,23,24);c.beginPath();for(let i=0;i<6;i++){const a=-PI+i*PI/5;c.moveTo(330,770);c.lineTo(330+cos(a)*90,770+sin(a)*70);}for(let r=20;r<90;r+=22){c.moveTo(330-r,770);for(let i=1;i<=5;i++){const a=-PI+i*PI/5;c.lineTo(330+cos(a)*r,770+sin(a)*r*.78);}}c.lineWidth=1.4;c.strokeStyle='rgba(250,245,230,.8)';c.stroke();c.globalAlpha=1;}
    bench(c,1010,735,460,t,870);
    // sword dropped
    const sd=W(7,'around')+.1;
    // walk to bench and sit
    const w0=22.3,w1=23.1,s1=23.55;
    const P=M.at(K7,t);
    let x=lerp(620,1110,tw(t,w0,w1,'inOut'));
    if(t>w0&&t<w1){Object.assign(P,walk((t-w0)*9,.6));P.lean=.18;}
    const sit=tw(t,w1,s1,'inOut');
    if(sit>0){for(const k in SIT)P[k]=lerp(P[k],SIT[k],sit);P.lean=lerp(.18,-.06,sit);}
    P.x=x+sit*10;P.y=lerp(hipY(882,P.s),744,sit);
    // tablet
    const ph=W(7,'January');const hasT=t>ph;
    if(hasT){const u=tw(t,ph,ph+.4);P.aF1=lerp(P.aF1,1.05,u);P.aF2=lerp(P.aF2,1.45,u);P.hF='grip';P.ex=.9;P.ey=.3;P.lid=lerp(0,.45,u);P.hd=lerp(P.hd,.12,u);P.mouth=-.2;P.brow=-.1;P.browT=0;}
    const pos=M.figPos(P,t);
    if(t<sd){M.fig(c,P,t,{seed:10,propF:P_sword});}
    else{c.save();const u=tw(t,sd,sd+.35,'bounce');c.translate(lerp(pos.hF[0],560,u),lerp(pos.hF[1],868,u));c.rotate(lerp(PI,PI*1.5,u));P_sword(c,t);c.restore();M.fig(c,P,t,{seed:10});}
    if(hasT)tablet(c,pos.hF[0]+20,pos.hF[1]-24,.62,-.1,t,{speed:60});
    const pz=W(7,'January')+.3;if(t>pz){const k=pop(t,pz,.35);c.save();c.translate(1360,725);c.scale(k,k);pizza(c,0,0,1.1,t);c.restore();}
  });
  // caption: Week 2 ... then its letters tumble
  if(t>W(7,'second'))capFall(c,'Week 2',960,215,150,t,W(7,'falls')+.05,{fill:'blue',sc:pop(t,W(7,'second'),.35)});
  // snails arrive along the bar and laugh at him
  const lg=tw(t,W(7,'it'),W(7,'it')+.3);
  for(let i=0;i<3;i++){const x=lerp(2050+i*120,1250+i*190,tw(t,21.2+i*.4,23.6+i*.3,'out'));M.snail(c,x,BAR,.95,-1,t,{laugh:lg*(1-tw(t,26.0,26.3)*0),crawl:t*3+i,shell:i===1?C.verm:'gold'});}
  M.monk(c,250,BAR-8,1.05,1,t,{side:1,lid:.7,shake:t>fa?1:0,mouth:-.4,brow:-.4});
},{tin:'turn',post:t=>({vig:.36})});

// ===== 8: and you're not alone =====
const tunics=[C.lapis,C.verm,C.green,C.purple,C.ochre,C.lapis,C.green,C.verm,C.purple,C.lapis,C.ochre,C.green];
const bgs=[[C.green,C.greenD],[C.lapis,C.lapisD],[C.verm,C.vermD],['#56708a','#40566d']];
function couchCell(c,x,y,w,h,t,i){
  M.miniature(c,x,y,w,h,t,{kind:'check',bg:bgs[i%4][0],bg2:bgs[i%4][1],s:34,b:9,glint:false},()=>{
    c.save();c.translate(x+w/2,y+h);c.scale(.42,.42);c.translate(-1240,-900);
    M.ground(c,900,1600,870,t,'#6e8a55',i);bench(c,1010,735,460,t,870);
    const P={...M.BASE,x:1120,y:744,s:1.4,...SIT,lean:-.06,aF1:1.05,aF2:1.45,hF:'grip',ex:.9,ey:.3,lid:.45,hd:.12+sin(t*2+i)*.03,mouth:-.2,tunic:tunics[i],hoseF:i%2?C.green:C.verm,hoseB:i%2?C.verm:C.green};
    M.fig(c,P,t+i*.37,{seed:i});const pos=M.figPos(P,t+i*.37);tablet(c,pos.hF[0]+20,pos.hF[1]-24,.62,-.1,t+i,{speed:60});
    pizza(c,1360,725,1.1,t);
    c.restore();});
}
shot(26.41,27.94,(c,t)=>{
  const u=tw(t,26.45,27.5,'inOut');
  const cx=170+1*400+190,cy=120+1*290+120;
  cam(c,lerp(cx,960,u),lerp(cy,540,u),lerp(4.3,1,u));
  M.vellum(c,.03);M.border(c,t);
  for(let j=0;j<3;j++)for(let i=0;i<4;i++)couchCell(c,170+i*400,120+j*290,380,240,t,j*4+i);
  for(let i=0;i<4;i++)M.snail(c,330+i*420,BAR,.75,i%2?1:-1,t,{laugh:.8,crawl:t*3+i,shell:i%2?C.verm:'gold'});
},{tin:'cut',post:t=>({})});

// ===== 9: Strava, 31,000,000+ workouts, the drop =====
const tMil=W(9,'million'),tWo=W(9,'workouts'),tDr=W(9,'drops'),tHd=W(9,'hardest');
const lineY=(x)=>{if(x<1010)return 1580+(x-250)*.05+sin(x*.02)*14;if(x<1050)return lerp(1580+760*.05+sin(1010*.02)*14,1920,(x-1010)/40);return 1920-(x-1050)*.1+sin(x*.025)*10;};
function fmt(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}
shot(27.94,36.33,(c,t)=>{
  const pan=tw(t,32.0,32.8,'inOut');
  const[sx,sy]=shk(t,tHd,.45,16);
  cam(c,960+sx,lerp(540,1620,pan)+sy,lerp(1,1,pan));
  // two stacked pages (top: counter, bottom: chart)
  M.vellum(c);M.border(c,t);c.save();c.translate(0,1080);M.vellum(c);M.border(c,t);c.restore();
  // --- top: the tablet of Strava
  {const x=820,y=150,w=880,h=700;
   c.beginPath();c.roundRect(x-30,y-30,w+60,h+60,40);c.fillStyle=M.gold(c,x,y,x+w,y+h,t,.2);c.fill();c.lineWidth=4;c.strokeStyle=C.ink;c.stroke();
   c.beginPath();c.roundRect(x,y,w,h,20);c.fillStyle=C.lapis;c.fill();c.lineWidth=3;c.stroke();
   c.save();c.beginPath();c.roundRect(x,y,w,h,20);c.clip();M.diaper(c,x,y,w,h,t,{kind:'white',bg:C.lapis,s:50});
   c.fillStyle=C.verm;c.fillRect(x,y,w,150);c.beginPath();c.moveTo(x,y+150);c.lineTo(x+w,y+150);c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();c.restore();
   M.cap(c,'Strava',x+w/2,y+76,120,t,{fill:'white',sc:pop(t,W(9,'Strava'),.3),haloCol:C.vermD});
   const cnt=Math.round(31000000*E.out(seg(t,29.6,tMil)));
   if(t>29.55)M.cap(c,fmt(cnt)+(t>=tMil?'+':''),x+w/2,y+330,150,t,{fill:'gold',sc:t>=tMil?lerp(1.25,1,E.out(seg(t,tMil,tMil+.25))):1,halo:false});
   M.cap(c,'Workouts',x+w/2,y+540,130,t,{fill:'white',sc:pop(t,tWo,.35),halo:false});
  }
  {const P=M.at([[27.9,{x:410,s:1.4,ex:.8,ey:-.6,hd:-.2,brow:.3,aF1:.2,lean:-.04}],[W(9,'Strava')+.1,{aF1:2.2,aF2:.15,hF:'point',brow:.6},'back'],
    [tMil-.05,{}],[tMil+.15,{mo:1,brow:1.3,lean:-.14,aF1:1.0,aF2:.6,hF:'open',aB1:.9,aB2:1.2,hd:-.25},'back'],[32.2,{}]],t);P.y=hipY(905,P.s);M.fig(c,P,t,{seed:11});}
  // monk tallies furiously in the margin
  {const n=Math.floor(clamp((t-29.6)/(tMil-29.6))*40);tallies(c,180,955,Math.min(40,n)>0?Math.min(16,n):0,t,null);
   M.monk(c,110,BAR-8,1.0,1,t,{side:1,lid:.3,brow:1,mouth:-.6,shake:t>29.6&&t<tMil?.4:0});}
  // --- bottom: January activity, a line you can fall off
  {const Y0=1080;M.cap(c,'January',1420,Y0+250,120,t,{fill:'red'});
   c.beginPath();c.moveTo(200,Y0+930);c.lineTo(1720,Y0+930);c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
   for(let d=1;d<=31;d++){const x=230+(d-1)*48.7;c.beginPath();c.moveTo(x,Y0+930);c.lineTo(x,Y0+944);c.lineWidth=2;c.stroke();}
   c.beginPath();for(let k=0;k<6;k++){const yy=Y0+330+k*110;c.moveTo(200,yy);c.lineTo(1720,yy);}c.lineWidth=1.2;c.strokeStyle='rgba(170,60,40,.25)';c.stroke(); // ruling
   const rev=lerp(230,1700,tw(t,32.4,35.6,'lin'));
   const pts=[];for(let x=230;x<=rev;x+=8)pts.push([x,lineY(x)]);
   if(pts.length>1){c.beginPath();c.moveTo(230,Y0+930);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(pts[pts.length-1][0],Y0+930);c.closePath();c.fillStyle='rgba(37,70,160,.09)';c.fill();
     M.tube(c,pts,9,C.goldL,3.5);}
   // he walks the line, then walks off the cliff
   const edge=1008;let x=Math.min(rev-40,edge);x=Math.max(260,x);
   const atEdge=t>=tDr-.15;
   const fallU=tw(t,tDr+.18,tHd,'in');
   const P=M.at([[32,{x:0,s:.9,ex:.9,ey:.3,brow:.2,mouth:.2}],[tDr-.15,{}],[tDr+.05,{lean:.25,aF1:2.6,aB1:-2.6,hF:'open',hB:'open',brow:1.2,ey:1,mo:.4,lF1:.5,lF2:-.3},'out'],
     [tHd,{lean:0,rot:-1.4,aF1:2.9,aB1:2.6,brow:1,mo:.9}],[tHd+.2,{rot:-1.52,aF1:.4,aB1:.3,aF2:.2,aB2:.2,lid:.6,mo:0,mouth:-.6,brow:-.3,lF1:.3,lF2:0,lB1:.2,lB2:0},'out']],t);
   if(!atEdge)Object.assign(P,walk(x*.04,.9));
   if(t>tDr&&t<tDr+.2){P.aF1+=sin(t*40)*.6;P.aB1+=sin(t*40+1)*.6;}
   const gy=lineY(Math.min(x,edge));P.x=x+fallU*40;
   P.y=lerp(hipY(gy+4,P.s),1890,fallU)+(t>tHd?-60*Math.exp(-(t-tHd)*12)*Math.abs(sin((t-tHd)*20)):0);
   if(t>tHd){P.y=1920-30;P.x=edge+60;}
   if(t>32.3)M.fig(c,P,t,{seed:12});
   puffs(c,edge+60,1922,t,tHd,6,90);
   const mk=pop(t,tHd+.15,.35);if(mk>0){c.save();c.translate(1160,Y0+640);c.scale(mk,mk);manicule(c,0,0,1.2,.5,t);c.restore();}
  }
},{tin:'turn'});

// ===== 10: Quitter's Day =====
const tQ=W(10,"quitter's"),tD=W(10,'day');
shot(36.33,38.39,(c,t)=>{
  const[sx,sy]=shk(t,tD,.5,18);cam(c,960+sx,540+sy,lerp(1,1.05,tw(t,36.3,38.4)));M.vellum(c);M.border(c,t);
  // gilded rays behind
  c.save();c.globalAlpha=tw(t,tD,tD+.2);rays(c,960,560,120,1200,36,t,'rgba(201,154,46,.35)','rgba(255,240,200,0)',.06);c.restore();
  const qs=pop(t,tQ-.1,.4);
  M.initial(c,'Q',520,500,380,t,{sc:qs});
  M.cap(c,"uitter's",745,560,250,t,{fill:'blue',align:'left',sp:2,rev:tw(t,tQ,tQ+.45,'lin'),quill:1,font:M.FONT,x0:0});
  M.cap(c,'Day',1280,860,300,t,{fill:'gold',sc:t>=tD?lerp(1.8,1,E.out(seg(t,tD,tD+.18))):0,rot:-.03});
  // he sits on top of the initial, sulking
  const P=M.at([[36.3,{x:470,s:.78,...SIT,lean:.22,hd:.3,aF1:1.3,aF2:1.9,aB1:1.0,aB2:2.0,hF:'open',hB:'open',ex:.4,ey:.8,lid:.55,brow:-.3,browT:-1,mouth:-.6}],[tD,{}],[tD+.12,{lean:-.1,hd:-.1,lid:0,brow:1.2,mo:.6,ey:-.2,ex:1},'out'],[38.4,{lean:.15,hd:.2,lid:.4,mo:0,brow:-.2}]],t);
  P.y=500-190*qs-28;P.x=470;P.s=.78*qs;if(qs>0)M.fig(c,P,t,{seed:13});
  // trumpeting angels at the margins
  const an=tw(t,tD-.1,tD+.35,'back');
  if(an>0){M.angel(c,lerp(-150,230,an),460,.85,1,t,{trumpet:true,arm:2.0,side:1});M.angel(c,lerp(2070,1720,an),400,.85,-1,t,{trumpet:true,arm:2.0,side:1});}
},{tin:'turn'});

// ===== 11: mid-January, year after year =====
const tMid=W(11,'middle'),flips=[W(11,'year'),W(11,'after'),W(11,'year')+.33,42.3];
// note: second "year" word start
const yr2=H.WORDS[11].filter(w=>w[0].toLowerCase().startsWith('year'))[1];if(yr2)flips[2]=yr2[1];
function calPage(c,x,y,t,year,circ){
  c.beginPath();c.rect(x,y,1060,700);c.fillStyle='#f3e6c6';c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  M.cap(c,'January',x+300,y+80,96,t,{fill:'red',halo:false});
  M.cap(c,String(year),x+820,y+82,100,t,{fill:'gold',halo:false,k:year});
  for(let d=0;d<31;d++){const col=d%7,row=Math.floor(d/7);const cx=x+80+col*150,cy=y+190+row*110;
    M.cap(c,String(d+1),cx,cy,60,t,{fill:col===6?'red':'blue',halo:false});}
  // ruling
  c.beginPath();for(let r=0;r<6;r++){c.moveTo(x+20,y+135+r*110);c.lineTo(x+1040,y+135+r*110);}c.lineWidth=1.2;c.strokeStyle='rgba(170,60,40,.3)';c.stroke();
  if(circ>0){c.beginPath();const cx=x+80+3*150,cy=y+190+2*110;for(let i=0;i<=60*circ;i++){const a=-PI*.6+i/60*TAU*1.06;c.lineTo(cx+cos(a)*(530+sin(i*.4)*6),cy+sin(a)*(62+sin(i*.3)*4));}
    c.lineCap='round';c.lineWidth=14;c.strokeStyle=C.ink;c.stroke();c.lineWidth=8;c.strokeStyle=C.verm;c.stroke();}
}
shot(38.39,42.84,(c,t)=>{
  cam(c,960,540,lerp(1,1.06,tw(t,38.4,42.9)));M.vellum(c);M.border(c,t);
  M.initial(c,'K',230,190,140,t);
  const X=640,Y=130;
  let yi=0;for(let i=0;i<flips.length;i++)if(t>flips[i])yi=i+1;
  const circ=tw(t,tMid-.1,tMid+.5,'inOut');
  // page underneath (next year) then the turning leaf
  const cur=2019+yi;
  calPage(c,X,Y,t,cur,1*(yi>0?1:circ));
  for(let i=0;i<flips.length;i++){const u=seg(t,flips[i]-.3,flips[i]);if(u>0&&u<1){ // leaf lifts away from the left edge
    const e=E.inOut(u);c.save();c.translate(X,0);c.scale(cos(e*PI),1);c.translate(-X,0);
    if(e<.5)calPage(c,X,Y,t,2019+i,1);else{c.drawImage(M.BACK,X,Y,1060,700);c.lineWidth=3;c.strokeStyle=C.ink;c.strokeRect(X,Y,1060,700);}
    c.restore();}}
  M.banner(c,1170,950,700,108,t,'Mid-January',86,{unf:tw(t,tMid,tMid+.4,'out')});
  // he points at the circle with a long staff, wilting more each year
  const sl=yi/4;
  const P={...M.BASE,x:330,s:1.3,aF1:1.75,aF2:.45,hF:'grip',hrF:1.0,aB1:-.1,aB2:.3,ex:.9,ey:-.1,lean:lerp(-.05,.22,sl),hd:lerp(-.1,.3,sl),brow:lerp(.5,-.4,sl),browT:lerp(0,-1,sl),lid:lerp(0,.55,sl),mouth:lerp(.3,-.6,sl)};
  P.aF1+=sin(t*2.5)*.03;P.y=hipY(990,P.s);
  M.fig(c,P,t,{seed:14,propF:(c,t)=>{c.save();c.rotate(-1.9);P_staff(c,t);c.restore();}});
},{tin:'turn'});

// ===== 12: so why does this keep happening? =====
shot(42.84,44.91,(c,t)=>{
  const wy=W(12,'why'),hp=W(12,'happening');cam(c,lerp(940,980,tw(t,42.8,45)),540,lerp(1.02,1.1,tw(t,42.8,45)));M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'stars',bg:C.purple,s:54},()=>{
    M.ground(c,100,1820,870,t,C.green,15);
    const sc=sin(t*16)*.12;
    const P=M.at([[42.8,{x:720,s:1.5,aF1:.2,aF2:.3,ex:.9,brow:0,hd:0}],[wy+.05,{aF1:2.6,aF2:2.45,hF:'fist',hd:.22,ex:-.6,ey:-.8,brow:.9,browT:-1,mouth:-.5,lean:-.05},'back'],[45,{hd:.28}]],t);
    if(t>wy+.1)P.aF2+=sc;P.y=hipY(882,P.s);M.fig(c,P,t,{seed:15});
    M.cap(c,'?',1240,640,600,t,{fill:'gold',sc:pop(t,wy,.4),rot:sin(t*2)*.06});
    M.cap(c,'?',1560,380,300,t,{fill:'red',sc:pop(t,hp,.4),rot:-.2+sin(t*2.6)*.08});
  });
  M.monk(c,1660,BAR-8,1.05,-1,t,{side:0,lid:.4,brow:.6,mouth:-.4,shake:.25});
  M.snail(c,330,BAR,1,1,t,{stalk:6,look:sin(t*3)*.5});
},{tin:'turn'});

// ===== 13: the wheel of fortune: start strong, quit on schedule =====
const tSt=W(13,'start'),tQu=W(13,'quit');
function wheelAng(t){ // clockwise turning, a lurch on "then quit"
  return (t-44.9)*.42+tw(t,W(13,'then'),tQu+.05,'inOut')*1.2+tw(t,47.8,48.7,'inOut')*.6;}
function rider(c,cx,cy,R,phi,t,i){
  // phi: 0 top, PI/2 right (falling), PI bottom (crushed), 3PI/2 left (climbing)
  const w0=Math.max(0,cos(phi)),wB=Math.max(0,-cos(phi)),wR=Math.max(0,sin(phi)),wL=Math.max(0,-sin(phi));
  const P={...M.BASE,s:.5,x:cx+sin(phi)*R,y:cy-cos(phi)*R,rot:phi,ex:.6,
    aF1:3.0*w0+0.9*wL+2.4*wR+.3*wB,aF2:.2+1.2*wL+.2*wR,aB1:-3.0*w0+.5*wL+2.0*wR+.3*wB,aB2:-.2+1.2*wL,
    hF:w0>.6?'fist':'open',hB:w0>.6?'fist':'open',
    mouth:w0-wB*.6,brow:w0*.8+wR*1.2-wB*.4,browT:-wR,mo:wR*.7,lid:wB*.6,lean:.2*wL-.2*w0,
    lF1:.2*wL+.5*wR,lF2:-.6*wL,lB1:-.2*wL-.4*wR,lB2:-.2*wL};
  // feet on the rim: lift hip off rim
  const off=212*P.s;P.x=cx+sin(phi)*(R+off);P.y=cy-cos(phi)*(R+off);
  M.fig(c,P,t+i*.5,{seed:20+i,headX:w0>.55?(c,t)=>{crown(c,6,-78,1.1,t);}:null});
}
shot(44.91,49.73,(c,t)=>{
  const[sx,sy]=shk(t,tQu,.4,12);cam(c,960+sx,560+sy,lerp(1,1.04,tw(t,44.9,49.8)));M.vellum(c);M.border(c,t);
  const cx=960,cy=548,R=185,a=wheelAng(t);
  // wheel
  c.save();c.translate(cx,cy);
  c.beginPath();c.arc(0,0,R,0,TAU);c.save();c.clip();M.diaper(c,-R,-R,R*2,R*2,t,{kind:'stars',bg:C.lapis,s:46});c.restore();
  c.rotate(a);
  for(let k=0;k<8;k++){c.save();c.rotate(k*PI/4);c.beginPath();c.rect(-9,0,18,R);c.fillStyle=M.gold(c,-9,0,9,R,t,k);c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();c.restore();}
  c.beginPath();c.arc(0,0,R+26,0,TAU);c.arc(0,0,R,0,TAU,true);c.fillStyle=C.verm;c.fill('evenodd');c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.arc(0,0,R+13,0,TAU);c.setLineDash([10,14]);c.lineWidth=3;c.strokeStyle='rgba(255,250,235,.8)';c.stroke();c.setLineDash([]);
  // clock-like ticks
  for(let k=0;k<24;k++){c.save();c.rotate(k*TAU/24);c.beginPath();c.arc(0,-R-13,k%6?3.5:7,0,TAU);c.fillStyle=M.gold(c,-7,-R-20,7,-R-6,t,k);c.fill();c.lineWidth=1.6;c.stroke();c.restore();}
  c.beginPath();c.arc(0,0,58,0,TAU);c.fillStyle=M.gold(c,-58,-58,58,58,t,.4);c.fill();c.lineWidth=3;c.stroke();
  c.restore();
  M.sun(c,cx,cy,44,t,{lid:.55,smile:.15});
  // stand
  c.beginPath();c.moveTo(cx-30,cy+50);c.lineTo(cx-170,cy+470);c.lineTo(cx+170,cy+470);c.lineTo(cx+40,cy+60);c.lineWidth=14;c.strokeStyle=C.ink;c.stroke();c.lineWidth=8;c.strokeStyle=C.brown;c.stroke();
  // four of him, forever going round
  for(let i=0;i<4;i++){const phi=((a+i*PI/2-PI*.25)%TAU+TAU)%TAU;rider(c,cx,cy,R+26,phi,t,i);}
  M.cap(c,'Start',cx-470,240,140,t,{fill:'gold',sc:pop(t,tSt,.35)});
  if(t>tQu)M.cap(c,'Quit',cx+470,860,140,t,{fill:'red',sc:pop(t,tQu,.35),rot:.08});
  if(t>W(13,'schedule'))M.cap(c,'on schedule',cx-470,860,90,t,{fill:'blue',sc:pop(t,W(13,'schedule'),.35),rot:-.06});
},{tin:'whip'});

// ===== 14: not because you're lazy =====
const tLz=W(14,'lazy');
shot(49.73,51.53,(c,t)=>{
  const[sx,sy]=shk(t,tLz,.4,16);cam(c,960+sx,540+sy,1.03);M.vellum(c);M.border(c,t);
  M.miniature(c,...MINI,t,{kind:'check',bg:C.green,bg2:C.greenD,s:60},()=>{
    M.ground(c,100,1820,860,t,C.ochre,16);
    const sl=W(14,'lazy')+.25;
    const P=M.at([[49.7,{x:820,s:1.4,rot:-1.5,aF1:.4,aB1:.3,lid:.4,ex:-.5,ey:-.6,brow:-.2,mouth:-.2,lF1:.2,lB1:.1}],[tLz,{lid:0,brow:.8,ey:-1}],[sl,{}],
      [sl+.3,{rot:0,lF1:1.45,lF2:-.2,lB1:1.35,lB2:-.15,lean:-.05,aF1:2.2,aF2:.6,hF:'point',brow:-.4,browT:1.2,mouth:-.6,ex:.9,ey:-.4},'back'],[51.6,{}]],t);
    if(t>sl+.3)P.aF2+=sin(t*14)*.25;
    P.y=lerp(835,825,clamp((P.rot+1.5)/1.5));
    M.fig(c,P,t,{seed:16});
  });
  // the hand of God stamps the verdict
  const st=tw(t,tLz-.35,tLz,'in')*(1-tw(t,tLz+.15,tLz+.5,'inOut'));
  cloudHand(c,1000,lerp(-120,190,st),1,t,true);
  if(t>=tLz){const k=lerp(1.25,1,E.out(seg(t,tLz,tLz+.15)));c.save();c.translate(1000,420);c.rotate(-.08);c.scale(k,k);
    c.beginPath();c.rect(-260,-110,520,220);c.lineWidth=12;c.strokeStyle=C.verm;c.stroke();c.lineWidth=3;c.strokeStyle=C.ink;c.strokeRect(-272,-122,544,244);c.restore();
    M.cap(c,'Lazy',1000,420,220,t,{fill:'red',sc:k,rot:-.08});}
  // rabbit slashes it out
  const sl=W(14,'lazy')+.22;const j=tw(t,sl-.25,sl+.1,'inOut');
  if(t>sl-.25){M.rabbit(c,lerp(1800,700,j),lerp(BAR,360,j)-sin(j*PI)*120,1.3,-1,t,{sword:lerp(-1.2,2.2,j),hop:.3});
    const s=tw(t,sl-.1,sl+.08,'out');if(s>0){c.beginPath();c.moveTo(1320,290);c.lineTo(lerp(1320,690,s),lerp(290,560,s));c.lineCap='round';c.lineWidth=34;c.strokeStyle=C.ink;c.stroke();c.lineWidth=22;c.strokeStyle=C.ink2;c.stroke();}}
},{tin:'cut'});

// ===== 15-17: two forces in your brain; tug of war; harnessing both; START =====
const tTwoF=W(15,'two'),tFo=W(15,'forces'),tBr=W(15,'brain'),tOne=W(15,'one'),tSt2=W(15,'start'),tQt=W(15,'quit');
const tUn=W(16,'understand'),tBo=W(16,'both'),tAdv=W(16,'advantage');
function forceState(t){
  // positions of angel (A) and demon (D), man x, cart
  const out=tw(t,tOne,tOne+.7,'inOut');
  const headP=[972,345];
  let ax=lerp(headP[0]-20,420,out),ay=lerp(headP[1]-80,500,out),as=lerp(.22,1,out);
  let dx=lerp(headP[0]+30,1500,out),dy=lerp(headP[1]-70,560,out),ds=lerp(.22,1,out);
  let mx=960;
  const ya=tw(t,tSt2-.05,tSt2+.25,'back')*(1-tw(t,tQt-.2,tQt+.1,'inOut')),yd=tw(t,tQt-.05,tQt+.25,'back');
  ax-=ya*60;mx-=ya*70;dx+=yd*60;mx+=yd*140*(1-tw(t,tUn,tUn+.4));
  // "both": yanked inward
  const yb=tw(t,tBo-.08,tBo+.2,'back')*(1-tw(t,59.9,60.5,'inOut'));ax+=yb*200;dx-=yb*200;
  // harnessed: both fly ahead to the right, man rides a cart behind
  const hr=tw(t,59.9,60.6,'inOut');ax=lerp(ax,1330,hr);ay=lerp(ay,430,hr);dx=lerp(dx,1640,hr);dy=lerp(dy,560,hr);mx=lerp(mx,760,hr);
  return {ax,ay,as,dx,dy,ds,mx,out,ya,yd,yb,hr};
}
shot(51.53,65.5,(c,t)=>{
  const S=forceState(t);
  // camera: start close on the head, pull out at "One", then push toward START at the end
  const zin=1-tw(t,tOne-.05,tOne+.7,'inOut');
  const endP=tw(t,62.4,64.9,'inOut');
  let cx=lerp(960,972,zin),cy=lerp(540,300,zin),z=lerp(1,2.0,zin);
  cx=lerp(cx,S.ax+60,endP);cy=lerp(cy,S.ay-190,endP);z=lerp(z,1.75,endP);
  const[sx,sy]=shk(t,tSt2,.35,10);const[sx2,sy2]=shk(t,tQt,.35,12);const[sx3,sy3]=shk(t,tBo,.4,14);
  cam(c,cx+sx+sx2+sx3,cy+sy+sy2+sy3,z);
  M.vellum(c);M.border(c,t);
  // world scroll once riding ("advantage")
  const roll=Math.max(0,t-tAdv+.3)*900*tw(t,tAdv-.3,tAdv+.3);
  // bas-de-page ground and flowers scrolling
  c.save();c.beginPath();c.rect(...MINI);c.clip();
  M.diaper(c,...MINI,t,{kind:'check',bg:C.lapis,bg2:C.lapisD,s:60});
  // gold glory behind the angel during the end push
  if(t>62.2){c.save();c.globalAlpha=tw(t,62.3,63.3);rays(c,S.ax,S.ay-120,60,1200,30,t,'rgba(242,215,122,.55)','rgba(242,215,122,0)',.1);c.restore();}
  c.save();c.translate(-(roll%600),0);M.ground(c,-200,2600,880,t,C.green,17);c.restore();
  c.restore();
  M.frame(c,...MINI,t,{});
  // the man
  const lidOpen=tw(t,tTwoF-.1,tTwoF+.25,'back')*(1-tw(t,tOne+.2,tOne+.6,'inOut'));
  let P;
  if(t<tOne+.3){P=M.at([[51.5,{x:960,s:1.3,ex:.6,ey:-.4,brow:.3,hd:-.05,aF1:.2,aB1:-.1}],[tTwoF,{ey:-1,brow:1,hd:-.12}],[tBr,{mouth:.5,brow:1.2}],[tOne,{}]],t);}
  else{P=M.at([[tOne+.3,{x:960,s:1.3,aF1:1.6,aF2:0,aB1:-1.6,aB2:0,hF:'grip',hB:'grip',brow:1.2,mo:.5,ex:-.8,lF1:.3,lB1:-.3,lF2:-.1}],
    [tSt2,{}],[tSt2+.15,{lean:-.25,ex:-1,hd:.1}],[tQt-.1,{lean:-.1}],[tQt+.15,{lean:.28,ex:1,hd:-.1,mo:.8}],
    [tUn,{lean:.1,mo:0,lid:.45,brow:-.2,browT:1,mouth:.5,ex:.5}],[tBo,{aF1:1.2,aF2:1.4,aB1:-.2,aB2:1.6,lean:-.05,mouth:.8},'back'],
    [59.9,{}],[60.6,{lean:.12,aF1:1.3,aF2:.6,aB1:1.0,aB2:.8,hB:'grip',lid:.2,brow:.4,browT:.6,mouth:.8,ex:.9,hd:-.05,lF1:.25,lB1:-.25,lF2:-.1}],
    [62.4,{}],[63.2,{ex:.9,ey:-.8,hd:-.2,mouth:1,brow:1,lid:0}]],t);}
  P.x=S.mx;
  const onCart=tw(t,60.0,60.5,'inOut');
  P.y=hipY(892,P.s)-onCart*70+(t>tAdv?sin(t*22)*2:0);
  // cart
  if(onCart>0){const k=pop(t,59.95,.4);c.save();c.translate(P.x+10,892-60);c.scale(k,k);
    for(const wx of[-90,90]){c.save();c.translate(wx,40);c.rotate(roll*.012);c.beginPath();c.arc(0,0,44,0,TAU);c.fillStyle=C.verm;c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();for(let k2=0;k2<6;k2++){c.rotate(PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,40);c.lineWidth=4;c.stroke();}c.beginPath();c.arc(0,0,10,0,TAU);c.fillStyle=M.gold(c,-10,-10,10,10,t);c.fill();c.stroke();c.restore();}
    c.restore();}
  const headX=(c,t)=>{if(lidOpen<=0.01)return;
    // brain under the lifted scalp
    c.save();c.beginPath();c.ellipse(-2,-60,30,18,0,0,TAU);c.fillStyle=C.rose;c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();for(let i=0;i<5;i++){c.moveTo(-26+i*12,-66);c.quadraticCurveTo(-20+i*12,-48,-14+i*12,-66);}c.lineWidth=1.8;c.strokeStyle=C.roseD;c.stroke();c.restore();
    c.save();c.translate(-28,-50);c.rotate(-lidOpen*1.1);c.translate(28,50);
    c.beginPath();c.moveTo(31,-50);c.quadraticCurveTo(28,-76,8,-78);c.quadraticCurveTo(-12,-80,-26,-58);c.quadraticCurveTo(0,-46,31,-50);c.closePath();c.fillStyle=C.ochre;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();c.moveTo(25,-52);c.quadraticCurveTo(0,-44,-24,-56);c.quadraticCurveTo(0,-56,25,-52);c.fillStyle=C.skin;c.fill();c.stroke();c.restore();};
  if(onCart>0){c.save();c.beginPath();c.rect(0,0,1920,892-60+(1-onCart)*200);c.clip();M.fig(c,P,t,{seed:30,headX});c.restore();}
  else M.fig(c,P,t,{seed:30,headX});
  const pos=M.figPos(P,t);
  if(onCart>0){const k=pop(t,59.95,.4);c.save();c.translate(P.x+10,892-60);c.scale(k,k);c.beginPath();c.moveTo(-150,-70);c.lineTo(150,-70);c.lineTo(120,30);c.lineTo(-130,30);c.closePath();c.fillStyle=M.gold(c,-150,-70,150,30,t,.3);c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();c.rect(-100,-50,200,56);c.fillStyle=C.lapis;c.fill();c.stroke();M.bezant(c,0,-22,12,t);c.restore();}
  // angel & demon
  const brainPop=pop(t,tFo,.4);
  if(S.out<=0.001){ // tiny ones peeking out of the brain
    if(brainPop>0){const hp=pos.head;c.save();c.beginPath();c.rect(0,0,1920,hp[1]-46);c.clip();
      M.angel(c,hp[0]-24,hp[1]-60+(1-brainPop)*60,.2,1,t,{arm:2.6,side:.5});M.demon(c,hp[0]+34,hp[1]-56+(1-brainPop)*60,.2,-1,t,{arm:2.6});c.restore();}
  }else{
    const A=M.angel(c,S.ax,S.ay,S.as,S.hr>.5?1:1,t,{arm:lerp(2.6,1.7-S.ya*.3,S.out),side:S.hr>.5?1:1,smile:.3,trumpet:t>62.6});
    const D=M.demon(c,S.dx,S.dy,S.ds,S.hr>.5?1:-1,t,{arm:lerp(2.6,1.6,S.out),grin:1-S.yb*.8,tilt:sin(t*3)*.1});
    if(S.out>.95){const sl=(k)=>Math.max(0,40*(1-k));
      M.rope(c,pos.hB,A.hand,lerp(60,8,S.ya+S.hr),t);M.rope(c,pos.hF,D.hand,lerp(60,8,S.yd+S.hr),t);}
    if(t>62.2)M.angel(c,S.ax,S.ay,S.as,1,t,{arm:lerp(2.6,1.7-S.ya*.3,S.out),side:1,smile:.3,trumpet:t>62.6});
  }
  if(lidOpen>0&&t>tBr-.1&&t<tOne){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(pos.head[0],pos.head[1]-60,0,pos.head[0],pos.head[1]-60,120);g.addColorStop(0,`rgba(255,230,150,${.5*tw(t,tBr-.1,tBr+.1)})`);g.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=g;c.fillRect(pos.head[0]-140,pos.head[1]-200,280,280);c.restore();}
  // captions
  if(t>tTwoF&&t<tOne+.1)M.cap(c,'2 Forces',972,180,72,t,{fill:'gold',sc:pop(t,tFo,.3)});
  if(t>tSt2-.05&&t<59.8)M.cap(c,'Start',420,180,130,t,{fill:'gold',sc:pop(t,tSt2,.35)});
  if(t>tQt-.05&&t<59.8)M.cap(c,'Quit',1500,180,130,t,{fill:'red',sc:pop(t,tQt,.35)});
  if(t>tBo-.05&&t<62.3)M.cap(c,'Use Both',960,200,150,t,{fill:'gold',sc:pop(t,tBo,.35)*(1-tw(t,62.0,62.3))});
  if(t>W(17,'force')-.1)M.cap(c,'Start',S.ax+60,S.ay-300,150,t,{fill:'gold',sc:pop(t,W(17,'force'),.4)});
  // margin reactions
  M.monk(c,1740,BAR-8,1.0,-1,t,{side:t>tUn?-1:1,lid:.6,brow:t>tBo?.8:0,mouth:t>tBo?.5:-.2,nod:t>tAdv?1:0});
  M.snail(c,260,BAR,.9,1,t,{hide:t>tSt2&&t<tUn?1:0,look:.3});
},{tin:'turn'});

// ---------- dispatch ----------
const TURN=[.18,.42],WHIP=[.08,.14];
function render(c,s,t,ox=0){c.save();if(ox)c.translate(ox,0);s.draw(c,t);c.restore();const po=s.post?s.post(t):{};M.post(c,{...po,t,ox});}
window.STYLE={
  name:'Illuminated Manuscript',
  fonts:['900 100px "Grenze Gotisch"','700 100px "Grenze Gotisch"'],
  setup:async(h)=>{M.setup(h);},
  draw(ctx,t){
    let i=0;for(let k=0;k<SH.length;k++)if(t>=SH[k].a)i=k;
    const s=SH[i],n=SH[i+1];
    // transitions straddle the cut
    let from=null,to=null,p=0,kind=null;
    if(n&&n.tin==='turn'&&t>=n.a-TURN[0]){from=s;to=n;p=seg(t,n.a-TURN[0],n.a+TURN[1]);kind='turn';}
    else if(n&&n.tin==='whip'&&t>=n.a-WHIP[0]){from=s;to=n;p=seg(t,n.a-WHIP[0],n.a+WHIP[1]);kind='whip';}
    else if(s.tin==='turn'&&i>0&&t<s.a+TURN[1]){from=SH[i-1];to=s;p=seg(t,s.a-TURN[0],s.a+TURN[1]);kind='turn';}
    else if(s.tin==='whip'&&i>0&&t<s.a+WHIP[1]){from=SH[i-1];to=s;p=seg(t,s.a-WHIP[0],s.a+WHIP[1]);kind='whip';}
    if(kind==='turn'&&p>0&&p<1){M.pageTurn(ctx,p,b=>render(b,from,t),c=>render(c,to,t));}
    else if(kind==='whip'&&p>0&&p<1){const e=E.inOut(p);render(ctx,from,t,-1920*e);render(ctx,to,t,1920*(1-e));
      ctx.save();ctx.globalAlpha=Math.sin(p*PI)*.5;ctx.fillStyle=C.vel;for(let k=0;k<14;k++){const y=H.hash(k)*1080;ctx.fillRect(0,y,1920,3+H.hash(k+9)*10);}ctx.restore();}
    else render(ctx,(kind&&p>=1)?to:(kind&&p<=0?from:s),t);
  },
  thumb(ctx){THUMB(ctx);},
  sfx:[[0.05,'paper'],[1.75,'chime'],[2.4,'scratch'],[3.0,'whoosh'],[4.76,'pop'],[5.82,'paper'],[7.19,'thud'],[7.75,'pop'],[8.3,'swish'],[9.07,'impact'],[9.6,'paper'],[11.6,'tick'],[12.49,'thud'],[13.0,'paper'],[14.07,'click'],[15.09,'ding'],[15.8,'swish'],[16.86,'swish'],[18.2,'swish'],[19.06,'chime'],[20.32,'paper'],[22.41,'scratch'],[24.98,'slidedown'],[26.41,'whoosh'],[27.88,'paper'],[29.6,'tick'],[31.1,'cash'],[34.79,'slidedown'],[35.37,'thud'],[36.28,'paper'],[37.14,'impact'],[37.75,'ding'],[38.34,'paper'],[40.57,'pop'],[41.5,'swish'],[42.8,'paper'],[44.85,'swish'],[46.99,'thud'],[50.89,'impact'],[51.2,'scratch'],[51.9,'paper'],[52.49,'pop'],[54.04,'chime'],[56.97,'buzz'],[59.16,'boing'],[59.9,'whoosh'],[62.63,'chime']],
};
function THUMB(c){const t=1.75;
  M.vellum(c);
  M.miniature(c,40,36,1840,1008,t,{kind:'stars',bg:C.lapis,s:64,b:22},()=>{
    rays(c,470,560,80,1500,22,t,'rgba(242,215,122,.30)','rgba(242,215,122,0)',0);
    M.ground(c,0,1000,960,t,C.green,4);
    const P={...M.BASE,x:470,y:760,s:2.3,lean:.06,hd:.1,aF1:1.0,aF2:1.5,hF:'grip',aB1:.15,aB2:.3,ex:-.9,ey:0,lid:.42,brow:.5,browT:-.2,mouth:-.6,lF1:.1,lB1:-.1,idle:0};
    M.fig(c,P,t,{seed:3});const pos=M.figPos(P,t);
    tablet(c,pos.hF[0]+40,pos.hF[1]-60,1.15,-.12,t,{speed:0});
    M.snail(c,pos.head[0]-150,pos.head[1]+150,1.5,1,t,{laugh:.9,shell:C.verm});
  });
  M.cap(c,"Quitter's",1330,400,250,t,{fill:'gold',k:2.2,haloCol:C.lapisD});
  M.cap(c,'Day',1330,720,360,t,{fill:'gold',k:2.6,haloCol:C.lapisD});
  M.glint(c,1530,300,140,.05,0,99);M.glint(c,1150,600,90,.05,0,99);
  M.post(c,{t,vig:.35});
}
})();
