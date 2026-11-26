// NEON SIGN ANIMATION: the story, told by signs along one long wet-brick wall at night
(function(){
const H=window.H,NE=window.NE,C=NE.C,PI=Math.PI,TAU=PI*2;
const tw=H.tw,seg=H.seg,lerp=H.lerp,clamp=H.clamp,E=NE.EX,mix=NE.mix;
const GL=820; // sign "ground" line (world y of feet)
const W=(i,w)=>H.wordAt(i,w);
const ign=NE.ign,off=NE.off,lit=NE.lit,fail=NE.fail;
const tube=NE.tube,text=NE.text;
const ease=H.ease;

// ---------- camera ----------
// [t, x, y, z, ease]
const CK=[
 [0,920,560,1.0],[2.95,860,540,1.1,'inOut'],
 [3.3,560,480,1.03,'inOut'],[5.7,600,490,1.06,'inOut'],
 [6.05,3600,560,1.0,'inOut'],[8.3,3640,555,1.05,'lin'],
 [8.6,5880,560,1.04,'inOut'],[9.6,5900,555,1.08,'lin'],
 [9.98,8230,560,1.12,'inOut'],[12.95,8250,550,1.2,'lin'],
 [13.35,10500,560,1.0,'inOut'],[15.75,10540,560,1.04,'lin'],
 [16.05,12620,560,1.0,'inOut'],[17.3,12650,560,1.05,'lin'],
 [17.55,14000,560,1.0,'inOut'],[18.45,14030,560,1.04,'lin'],
 [18.72,15560,560,1.0,'inOut'],[20.9,15600,560,1.04,'lin'],
 [22.7,18600,560,1.04,'inOut'],[26.3,18620,545,1.12,'inOut'],
 [27.75,18600,900-340/.33,.33,'inOut'],[27.95,18600,900-340/.33,.33,'lin'],
 [28.45,22080,560,1.0,'inOut'],[32.05,22120,560,1.06,'lin'],
 [32.75,23760,560,1.0,'inOut'],[35.95,23780,580,1.08,'lin'],
 [36.62,26400,540,1.0,'inOut'],[37.1,26400,540,1.02,'lin'],[37.3,26400,520,1.1,'out'],[38.3,26400,520,1.13,'lin'],
 [38.7,28820,560,1.05,'inOut'],[39.2,28860,560,1.05,'lin'],[41.35,30320,900-340/.42,.42,'inOut'],[42.75,30320,900-340/.43,.43,'lin'],
 [43.1,34200,560,1.0,'inOut'],[44.85,34240,555,1.1,'lin'],
 [45.2,36400,560,1.0,'inOut'],[49.65,36400,555,1.06,'lin'],
 [49.98,38800,560,1.0,'inOut'],[51.45,38820,560,1.06,'lin'],
 [51.9,41300,520,.95,'inOut'],[57.7,41300,520,.97,'lin'],[61.4,41300,500,1.0,'inOut'],
 [65.4,41000,470,1.42,'inOut'],
];
function camAt(t){if(t<=CK[0][0])return CK[0];for(let i=1;i<CK.length;i++){const b=CK[i];if(t<b[0]){const a=CK[i-1];const e=ease[b[4]||'inOut'](seg(t,a[0],b[0]));
  return[t,lerp(a[1],b[1],e),lerp(a[2],b[2],e),1/lerp(1/a[3],1/b[3],e)];}}return CK[CK.length-1];}
const SHK=[[4.82,.5,16],[9.02,.35,12],[12.56,.3,12],[25.0,.35,7],[34.8,.5,18],[37.14,.4,14],[37.72,.35,12],[51.07,.35,14],[55.2,.25,6],[57.0,.3,8]];
function shakeAt(t){let x=0,y=0;for(const[t0,d,a]of SHK){const s=H.shake(t,t0,d,a);x+=s[0];y+=s[1];}return[x,y];}

// ---------- shared shapes ----------
const walk=(P,t,sp=7.5)=>{if(!P.walk)return;const k=P.walk,ph=t*sp;const A=.42*k;
  P.lF1=A*Math.sin(ph);P.lB1=-A*Math.sin(ph);P.lF2=-1.0*k*Math.max(0,Math.sin(ph+1.7));P.lB2=-1.0*k*Math.max(0,Math.sin(ph+1.7+PI));
  P.aF1+=-A*.7*Math.sin(ph);P.aB1+=A*.7*Math.sin(ph);P.jump=(P.jump||0)+Math.abs(Math.cos(ph))*7*k;};
function dumbbell(x,y,a,sc,col,on){const L=[[-40,0],[40,0]];tube(NE.xf(L,x,y,a,sc),col,on,{w:9*sc});
  for(const sx of[-1,1]){tube(NE.xf(NE.rrect(sx*34-9,-26,18,52,6),x,y,a,sc),col,on,{w:8*sc,closed:true});tube(NE.xf(NE.rrect(sx*52-6,-17,12,34,5),x,y,a,sc),col,on,{w:7*sc,closed:true});}}
function phone(x,y,a,sc,col,on,t,scroll=true){tube(NE.xf(NE.rrect(-26,-46,52,92,10),x,y,a,sc),col,on,{w:7*sc,closed:true});
  if(scroll){for(let i=0;i<4;i++){const k=Math.floor(t*7);const yy=-30+((i*18-k*6)%72+72)%72;tube(NE.xf([[-14,yy],[i%2?10:14,yy]],x,y,a,sc),col,on*.9,{w:5*sc,glass:false});}}}
function burger(x,y,sc,on,bon){const am=C.amber,gr=C.green,rd=C.hot;
  tube(NE.xf(NE.cr([[-150,-10],[-140,-80],[-60,-130],[60,-130],[140,-80],[150,-10]],false,6).concat([[-150,-10]]),x,y,0,sc),am,on*bon,{w:11*sc,closed:true});
  for(const[sx,sy]of[[-70,-80],[-20,-100],[30,-90],[80,-70],[0,-60]])tube(NE.xf([[sx-6,sy+3],[sx+6,sy-3]],x,y,0,sc),C.cream,on*bon,{w:7*sc});
  const z=[];for(let i=0;i<=12;i++)z.push([-160+i*26.6,i%2?22:6]);tube(NE.xf(z,x,y,0,sc),gr,on*bon,{w:9*sc});
  tube(NE.xf(NE.rrect(-158,34,316,40,20),x,y,0,sc),rd,on*bon,{w:11*sc,closed:true});
  tube(NE.xf(NE.cr([[-150,92],[-130,132],[0,142],[130,132],[150,92]],false,6).concat([[-150,92]]),x,y,0,sc),am,on*bon,{w:11*sc,closed:true});}
function firework(x,y,R,t0,col,seed,t){
  for(let k=0;k<3;k++)for(let i=0;i<12;i++){const a=i/12*TAU+k*.26;const r0=R*(.22+k*.27),r1=r0+R*.17;
    const on=ign(t,t0+k*.08,seed+k,.1)*off(t,t0+k*.08+.32,seed+k+9,.18);
    tube([[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*r1,y+Math.sin(a)*r1]],k===1?C.white:col,on,{w:8});}
  for(let k=0;k<3;k++){const on=lit(t,t0-.3+k*.09,t0-.3+k*.09+.12,seed+k,.05,.05);tube([[x,y+R*(1.9-k*.45)],[x,y+R*(1.65-k*.45)]],C.amber,on,{w:7});}}
function checkmark(x,y,sc,col,on){tube(NE.xf([[-26,0],[-8,20],[28,-24]],x,y,0,sc),col,on,{w:10*sc});}
function couch(cx,cy,sc,col,on){const P=(q)=>NE.xf(q,cx,cy,0,sc);
  tube(P(NE.rrect(-330,-170,660,180,40)),col,on,{w:10*sc,closed:true});
  tube(P([[-300,10],[300,10]]),col,on,{w:10*sc});tube(P([[0,-160],[0,10]]),col,on*.8,{w:7*sc});
  for(const sx of[-1,1]){tube(P(NE.rrect(sx>0?300:-380,-80,80,170,30)),col,on,{w:10*sc,closed:true});tube(P([[sx*330,90],[sx*320,120]]),col,on,{w:9*sc});}
  tube(P([[-300,90],[300,90]]),col,on,{w:10*sc});}
function counterStr(n){const s=Math.round(n).toString().padStart(8,'0');return s.slice(0,2)+','+s.slice(2,5)+','+s.slice(5);}
function seg7Lead(str,x,y,h,col,on,firstSig){let cx=x;for(let i=0;i<str.length;i++){const ch=str[i];const o=i<firstSig?0:on;cx+=NE.seg7(ch,cx,y,h,col,ch===','&&i<firstSig?0:o)+(ch===','?0:0);}return cx-x;}
function arrowBox(cx,cy,w,h,dir,col,on){const hw=w/2,hh=h/2,hd=h*.55;const q=dir<0?[[-hw,0],[-hw+hd,-hh-24],[-hw+hd,-hh],[hw,-hh],[hw,hh],[-hw+hd,hh],[-hw+hd,hh+24]]:[[hw,0],[hw-hd,-hh-24],[hw-hd,-hh],[-hw,-hh],[-hw,hh],[hw-hd,hh],[hw-hd,hh+24]];
  q.push(q[0]);const pts=NE.bend(NE.xf(q,cx,cy),14);tube(pts,col,on,{w:11,closed:true});NE.clips(pts,6);return pts;}
function sparks(x,y,t0,t,col,seed){const p=seg(t,t0,t0+.45);if(p<=0||p>=1)return;const g=H.rng(seed);
  for(let i=0;i<10;i++){const a=g()*TAU,sp=120+g()*260;const r=sp*p;const rr=r-26;tube([[x+Math.cos(a)*Math.max(0,rr),y+Math.sin(a)*Math.max(0,rr)+p*p*120],[x+Math.cos(a)*r,y+Math.sin(a)*r+p*p*140]],col,(1-p)*1.2,{w:5,glass:false});}}
function groundLine(x0,x1,col,on){const p=[[x0,GL+4],[x1,GL+4]];tube(p,col,on,{w:8});NE.clips(p,3);}

// ================= STATIONS =================
const ST=[];const stn=(x0,x1,fn)=>ST.push({x0,x1,fn});

// ---- A: the oath under JAN 1, fireworks, "different"
const trA=NE.track([
  [0,{x:800,gnd:GL,s:1.05,f:1,...E.determined,aF1:2.3,aF2:.55,hF:0,aB1:.75,aB2:2.05,hB:1,lean:-.04,hd:-.1}],
  [1.6,{aF1:2.4,hd:-.16,lean:-.07},'inOut'],
  [1.95,{aF1:2.55,aF2:.4,hd:-.2,br:-.95,ms:.35,lean:-.09},'back'],
  [2.6,{aF1:2.5,hd:-.12}],
  [3.06,{aF1:2.45}],
  [3.4,{aF1:2.15,aF2:.35,hF:2,...E.happy,lx:-.4,ly:.8,hd:-.25,aB1:.2,aB2:.4,hB:0,f:-1},'back'],
  [4.25,{aF1:2.25,lean:-.02}],
  [4.62,{aF1:.6,aF2:1.9,hF:1,aB1:.4,aB2:1.9,hB:1,lean:.28,hd:.2,lF1:.6,lF2:-1.25,lB1:.15,lB2:-1.0,...E.determined,lx:0,ly:0,sq:.06},'inOut'],
  [4.86,{aF1:2.55,aF2:.45,aB1:.5,aB2:1.4,lean:-.14,hd:-.28,lF1:.05,lF2:-.1,lB1:-.25,lB2:-.4,jump:95,...E.joy,sq:-.06},'out'],
  [5.15,{jump:0,lF1:.25,lF2:-.55,lB1:-.05,lB2:-.4,sq:.08,lean:.05},'in'],
  [5.45,{lF1:.08,lF2:-.04,lB1:-.08,lB2:-.04,sq:0,aF1:2.5,lean:-.06,...E.grin},'back'],
  [6.2,{}],
]);
stn(-700,1900,(t)=>{
  const A=lit(t,-1,6.1,1);
  // calendar sign
  const fr=NE.rrect(1160,150,520,610,34);NE.backer(1140,130,560,650,30,'#101014');
  tube(fr,C.white,A*.95,{closed:true,w:12});NE.clips(fr,8);
  const hb=[[1170,290],[1670,290]];tube(hb,C.red,A,{w:11});
  for(const rx of[1290,1550]){tube(NE.circle(rx,150,22,16,PI*.95,TAU+PI*.05),C.white,A,{w:9});}
  text('jan',1420,222,1,A*NE.hum(t,2));
  text('one',1420,540,1,ign(t,.05,3,.55)*off(t,6.1,3)*(t>2.6&&t<3.0?fail(t,4,.8):1));
  NE.electrode(1160,700,PI,1);NE.transformer(1720,690,.9,A);NE.cable([[1720,740],[1690,800],[1650,780]]);
  // promise
  const pr=tw(t,1.62,2.25,'lin');if(t<3.2)text('promise',380,250,1,ign(t,1.6,6,.15)*off(t,2.95,6,.25),{reveal:pr,clips:3});
  else text('promise',380,250,1,0,{clips:3});
  // fireworks (mounted bursts)
  firework(140,90,170,3.25,C.pink,11,t);firework(-260,320,130,3.7,C.amber,21,t);firework(330,-40,120,4.3,C.teal,31,t);
  firework(160,120,210,4.84,C.orange,41,t);firework(-220,-10,150,5.05,C.pink,51,t);firework(560,40,130,5.25,C.amber,61,t);
  text('thisyear',300,560,1,lit(t,3.36,6.1,7,.25),{clips:3});
  const dp=tw(t,4.78,5.25,'lin');text('different',230,700,.88,ign(t,4.76,8,.12)*off(t,6.1,8),{reveal:dp,clips:3});
  groundLine(560,1060,C.orange,A*.8);
  // the oath
  const col=mix(C.orange,C.pink,tw(t,3.0,4.6));
  if(t>4.66&&t<5.2)NE.trail(trA,t,{col},3,.03);
  NE.fig(trA,t,{col,on:A*(t<.25?ign(t,0,99,.25):1),seed:1});
});

// ---- B: gym, 5 DAYS A WEEK
const trB=NE.track([
  [5.8,{x:3260,gnd:GL,s:1.05,f:1,...E.determined,aF1:.25,aF2:.35,hF:1,aB1:.55,aB2:1.6,hB:1,lean:0}],
  [6.45,{aF2:2.5,lean:-.05,hd:-.05,sq:-.03},'inOut'],
  [6.75,{aF2:.4,lean:0,sq:0},'inOut'],
  [7.08,{aF2:2.5,lean:-.05,sq:-.03},'inOut'],
  [7.22,{aF1:.6,aF2:2.4,lF1:.3,lF2:-.6,lB1:-.1,lB2:-.5,lean:.12,sq:.06},'inOut'],
  [7.5,{aF1:3.0,aF2:.1,lF1:.08,lF2:-.04,lB1:-.08,lB2:-.04,lean:-.06,...E.grin,sq:-.04,jump:20},'back'],
  [7.8,{jump:0,sq:0}],
  [8.4,{aF1:2.9}],
]);
stn(2700,4500,(t)=>{
  const A=lit(t,5.7,8.6,2);
  groundLine(2950,3600,C.orange,A*.85);
  NE.backer(3660,170,700,420,24);
  text('fivedays',4010,300,1,lit(t,7.19,8.7,12,.2));
  text('aweek',4010,480,1,lit(t,7.58,8.7,13,.2));
  for(let i=0;i<7;i++){const x=3700+i*90,y=640;const b=NE.rrect(x,y,72,72,12);tube(b,C.white,A*.55,{closed:true,w:6});
    if(i<5)checkmark(x+36,y+38,.95,C.green,lit(t,7.2+i*.11,8.7,30+i,.12));}
  const P=NE.fig(trB,t,{col:C.orange,on:A,seed:2});
  const d=P.armF.dir;dumbbell(P.hF[0]+d[0]*6,P.hF[1]+d[1]*6,Math.atan2(d[1],d[0])+PI/2,1.05,C.white,A);
  NE.transformer(2760,640,.8,A);NE.cable([[2820,700],[2900,800],[2980,824]]);
});

// ---- C: junk food diner sign
const trC=NE.track([
  [8.3,{x:5470,gnd:GL,s:1.05,f:1,...E.tempted,aF1:1.0,aF2:.5,hF:0,aB1:-.1,aB2:.4,lean:.12,hd:.12,lx:.6}],
  [8.75,{aF1:1.25,aF2:.3,lean:.18,hd:.16}],
  [8.98,{aF1:1.55,aF2:-.1,hF:0,lean:-.2,hd:-.25,...E.disgust,lx:0,aB1:.9,aB2:1.9,hB:1,lF1:-.1,lB1:-.35,lB2:-.2},'back'],
  [9.7,{lean:-.22}],
]);
stn(5000,6800,(t)=>{
  const A=lit(t,8.25,9.9,3);
  text('nomore',6170,120,1,lit(t,8.4,9.9,14,.2));
  burger(6170,430,1.25,A,off(t,9.12,15,.35));
  const nr=NE.circle(6170,430,290,40);const ns=[[6170-205,430-205],[6170+205,430+205]];
  const no=ign(t,9.0,16,.12)*off(t,9.9,16);tube(nr,C.red,no,{w:14});tube(ns,C.red,no,{w:14});NE.clips(nr,6);
  text('junk',6170,790,1,lit(t,8.8,9.9,17,.2));
  NE.fig(trC,t,{col:C.orange,on:A,seed:3});
});

// ---- D: 2:00, bed, phone light, the throw
const trD=NE.track([
  [9.6,{x:8170,y:672,s:1.0,f:1,lean:-1.5,hd:-.05,idle:.5,lF1:1.5,lF2:.02,lB1:1.55,lB2:-.02,aF1:3.05,aF2:-.75,hF:0,aB1:1.4,aB2:.3,...E.zombie,lx:.3,ly:.2}],
  [11.55,{hd:-.02}],
  [11.8,{...E.shock,lx:.2,ly:.2,hd:-.1},'back'],
  [12.02,{aF1:3.6,aF2:-1.2,...E.angry},'inOut'],
  [12.24,{aF1:2.1,aF2:.15,hF:0},'out'],
  [12.7,{aF1:1.6,aF2:.6,...E.smug,lid:.85},'inOut'],
  [13.1,{aF1:1.5}],
]);
const phD=t=>{const P=NE.at(trD,Math.min(t,12.2));const J=NE.figure; return P;};
stn(7300,9300,(t)=>{
  const A=lit(t,9.55,13.3,4);
  // bed
  const bedc=C.ice;
  tube(NE.rrect(7700,520,60,300,24),bedc,A*.8,{closed:true,w:10});
  tube([[7760,720],[8780,720]],bedc,A*.8,{w:10});tube([[8780,600],[8780,820]],bedc,A*.8,{w:10});
  tube([[7760,800],[8780,800]],bedc,A*.6,{w:8});
  tube(NE.cr([[7780,690],[7820,650],[7900,648],[7930,690]],false,5),C.white,A*.6,{w:8});
  tube(NE.cr([[8100,700],[8160,610],[8400,600],[8600,625],[8760,700]],false,6),C.blue,A*.85,{w:10});
  // clock
  const fl=t>11.6&&t<12.0?(Math.floor((t-11.6)*10)%2?1:.15):1;
  NE.backer(8350,150,470,230,20);
  NE.seg7('2',8400,190,150,C.blue,A*fl);NE.seg7(':',8500,190,150,C.blue,A*fl*(Math.floor(t*2)%2?1:.1));NE.seg7('00',8560,190,150,C.blue,A*fl);
  text('am',8790,345,1,A*fl,{clips:0});
  NE.transformer(8900,560,.8,A);NE.cable([[8960,620],[8960,700],[8850,760]]);
  // figure
  const P=NE.fig(trD,t,{col:C.blue,face:C.ice,on:A,seed:4});
  // phone in hand or flying
  if(t<12.2){const d=P.armF.dir;phone(P.hF[0]+d[0]*20,P.hF[1]+d[1]*20,Math.atan2(d[1],d[0])-PI/2,1,C.ice,A,t);}
  else{const u=t-12.2;const x=P.hF[0],y=P.hF[1];const px=8040+u*1900,py=470-u*900+u*u*1500;
    const hit=t>12.55;const bx=hit?8640:px,by=hit?py:py;
    if(!hit)phone(px,py,u*16,1,C.ice,A,t);else{phone(8640+(t-12.55)*100,470-.35*900+.35*.35*1500+(t-12.55)*(t-12.55)*1800,6+(t-12.55)*5,1,C.ice,off(t,12.56,40,.4),t,false);}
    sparks(8640,280,12.55,t,C.ice,8);}
});

// ---- E: week one, checks
const trE=NE.track([
  [13.0,{x:9900,gnd:GL,s:1.0,f:1,...E.happy,walk:1,aF1:.1,aB1:-.1,hF:1,hB:1}],
  [14.95,{x:10780,walk:1},'lin'],
  [15.15,{x:10800,walk:0,lF1:.08,lF2:-.04,lB1:-.08,lB2:-.04,aF1:1.35,aF2:1.5,hF:3,f:-.6,...E.grin,hd:-.05},'out'],
  [15.9,{}],
]);
stn(9500,11500,(t)=>{
  const A=lit(t,13.0,16.2,5);
  text('week1',10500,110,1,lit(t,13.15,16.2,18,.25));
  for(let i=0;i<7;i++){const x=10500-3.5*150+i*150+10,y=225;tube(NE.rrect(x,y,130,130,18),C.white,A*.6,{closed:true,w:7});
    checkmark(x+65,y+68,1.35,C.amber,lit(t,13.35+i*.26,16.2,50+i,.1));}
  groundLine(9700,11300,C.amber,A*.8);
  NE.fig(trE,t,{col:C.amber,on:A,seed:5,pre:P=>walk(P,t)});
});

// ---- F1: up early (alarm + sunrise)
const trF1=NE.track([
  [15.8,{x:12420,gnd:GL,s:1.0,f:1,...E.tired,lid:.9,aF1:.15,aB1:-.1,lean:.15,hd:.25}],
  [16.25,{...E.shock,lid:0,lean:-.05,hd:-.1,jump:40,aF1:2.2,aF2:.4,aB1:2.0,aB2:.4},'back'],
  [16.55,{jump:0,aF1:2.9,aF2:.25,aB1:2.8,aB2:.3,...E.joy,lean:-.1},'out'],
  [17.4,{aF1:3.0}],
]);
stn(11900,13300,(t)=>{
  const A=lit(t,15.75,17.7,6);
  // sun rising (ray sequence)
  const sx=12880,sy=760;tube(NE.circle(sx,sy,130,24,PI,TAU),C.amber,A,{w:11});
  for(let i=0;i<9;i++){const a=PI+(i+.5)/9*PI;const on=ign(t,15.9+i*.06,70+i,.08)*off(t,17.7,70+i);tube([[sx+Math.cos(a)*165,sy+Math.sin(a)*165],[sx+Math.cos(a)*235,sy+Math.sin(a)*235]],C.amber,on,{w:9});}
  // alarm clock
  const ring=t>15.84&&t<16.7;const jx=ring?Math.sin(t*90)*5:0;const ax=12880+jx,ay=330;
  tube(NE.circle(ax,ay,105,30),C.white,A,{w:11,closed:true});
  for(const s2 of[-1,1]){tube(NE.circle(ax+s2*72,ay-92,36,10,s2<0?PI*1.05:PI*1.4,s2<0?PI*1.6:PI*1.95),C.red,A,{w:10});tube([[ax+s2*60,ay+92],[ax+s2*78,ay+124]],C.white,A,{w:9});}
  const hA=-PI/2+(t-15.8)*.4;tube([[ax,ay],[ax+Math.cos(hA)*70,ay+Math.sin(hA)*70]],C.red,A,{w:8});tube([[ax,ay],[ax+55,ay+10]],C.red,A,{w:8});
  if(ring)for(let k=0;k<3;k++){const on=(Math.floor(t*12)+k)%2?1:.05;for(const s2 of[-1,1])tube(NE.circle(ax+s2*20,ay,150+k*28,8,s2<0?PI*.85:-PI*.15,s2<0?PI*1.15:PI*.15),C.white,on,{w:6,glass:false});}
  text('upearly',12600,130,1,lit(t,16.3,17.7,19,.2));
  groundLine(12200,12700,C.amber,A*.8);
  NE.fig(trF1,t,{col:C.amber,on:A,seed:6});
});

// ---- F2: eating clean
const trF2=NE.track([
  [17.3,{x:13720,gnd:GL,s:1.0,f:1,...E.happy,aF1:.5,aF2:1.0,hF:1,aB1:.6,aB2:1.2,hB:1,lean:.05}],
  [17.6,{aF1:.35,aF2:2.55,...E.chew,mo:.5},'inOut'],
  [17.85,{aF1:.55,aF2:1.2,mo:.1},'inOut'],
  [18.1,{aF1:.35,aF2:2.55,mo:.5},'inOut'],
  [18.4,{aF1:.6,aF2:1.1,...E.happy},'inOut'],
]);
stn(13300,14700,(t)=>{
  const A=lit(t,17.2,18.9,7);
  text('clean',14000,140,1,lit(t,17.75,18.9,20,.2));
  // bowl
  const bx=14250,by=600;tube(NE.cr([[bx-200,by],[bx-170,by+120],[bx,by+160],[bx+170,by+120],[bx+200,by]],false,6).concat([[bx-200,by]]),C.white,A,{w:11,closed:true});
  for(let i=0;i<6;i++){const x=bx-150+i*60,y=by-30-Math.sin(i*1.7)*25;const lf=NE.cr([[x-40,y+20],[x,y-30],[x+40,y+20]],false,4);tube(lf,C.green,A,{w:9});}
  for(const[tx,ty]of[[bx-80,by-40],[bx+90,by-50]])tube(NE.circle(tx,ty,22,14),C.red,A,{w:9,closed:true});
  const P=NE.fig(trF2,t,{col:C.green,on:A,seed:7});
  const d=P.armF.dir;const a=Math.atan2(d[1],d[0]);
  tube(NE.xf([[0,0],[70,0]],P.hF[0],P.hF[1],a-1.2),C.white,A,{w:6});for(const o of[-8,0,8])tube(NE.xf([[70,o*.9],[92,o*1.2]],P.hF[0],P.hF[1],a-1.2),C.white,A,{w:5});
});

// ---- F3: UNSTOPPABLE classic 3-pose neon runner (crisp on/off sequencing), then it dies
const RUN=[
  {lF1:.85,lF2:-.3,lB1:-.65,lB2:-1.5,aF1:-.9,aF2:1.4,aB1:1.1,aB2:1.6,lean:.25,jump:30},
  {lF1:.2,lF2:-1.6,lB1:.1,lB2:-.2,aF1:.2,aF2:1.5,aB1:-.2,aB2:1.5,lean:.22,jump:0},
  {lF1:-.65,lF2:-1.5,lB1:.85,lB2:-.3,aF1:1.1,aF2:1.6,aB1:-.9,aB2:1.4,lean:.25,jump:30},
];
stn(14700,16700,(t)=>{
  const A=lit(t,18.4,21.3,8);
  const runner=t<20.9;const fr=Math.floor(t*9)%3;
  const dying=t>20.45;const sp=dying?fail(t,9,.95)*off(t,21.0,9,.3):1;
  for(let i=0;i<3;i++){const P={...NE.BASE,x:15380,gnd:GL,s:1.25,f:1,...E.grin,hF:1,hB:1,...RUN[i],idle:0};NE.ground(P);
    const on=A*sp*(t>21.0?0:(i===(dying&&t>20.8?1:fr)?1:0));NE.figure(P,t,{col:C.pink,on,seed:8,noBlink:true});}
  // speed lines chase
  for(let k=0;k<3;k++){const yy=440+k*110;const on=A*sp*((Math.floor(t*9)+k)%3===0?1:.0);tube([[14880,yy],[15080-k*40,yy]],C.pink,on,{w:8});}
  const up=tw(t,19.06,19.7,'lin');text('unstop',15720,190,1,ign(t,19.04,21,.1)*(t>20.6?fail(t,22,.85)*off(t,21.25,22,.3):1),{reveal:up});
  groundLine(14900,16000,C.pink,A*sp*.8);
});

// ---- G: week 2, the couch, falls apart (+ the windows of everyone else)
const trG=NE.track([
  [21.6,{x:18060,y:635,gnd:GL,s:1.0,f:1,...E.happy,aF1:.15,aB1:-.1,hF:1,hB:1}],
  [22.4,{}],
  [22.9,{...E.worried,hd:-.15,lx:.5,ly:1,lean:-.05,f:1}],
  [23.4,{...E.sad,hd:.15,lean:.15,aF1:.05,aB1:-.05,lx:0,ly:0},'inOut'],
  [23.75,{x:18380,jump:60,lean:-.2,f:-.8,aF1:1.5,aB1:1.4,aF2:.5,aB2:.5,lF1:.6,lF2:-.9,lB1:.3,lB2:-.6,...E.tired},'inOut'],
  [24.05,{x:18560,gnd:null,y:688,jump:0,lean:-.35,lF1:1.5,lF2:-1.45,lB1:1.4,lB2:-1.4,aF1:.9,aF2:1.9,aB1:.25,aB2:.4,hF:0,hB:0,f:-1,...E.zombie,hd:.2,ly:-.3,lx:-.4,idle:.6},'out'],
  [26.4,{lean:-.42,hd:.26}],
]);
function slumpPose(x,y,f=-1){return{...NE.BASE,x,y,s:1,f,lean:-.38,lF1:1.5,lF2:-1.45,lB1:1.4,lB2:-1.4,aF1:.9,aF2:1.9,aB1:.25,aB2:.4,hF:0,hB:0,...E.zombie,hd:.22,ly:-.3,lx:-.4,idle:.6};}
const COP=[];for(const r of[0,1])for(const c of[-2,-1,0,1,2]){if(r===0&&(c===0||Math.abs(c)===2))continue;COP.push([18600+c*1250,-r*1080,r*5+c+7]);}
function couchUnit(cx,dy,t,on,seed,P0){couch(cx,600+dy,1,C.purple,on);const P=P0||slumpPose(cx-40,688+dy,-1);const F=NE.figure(P,t,{col:C.blue,face:C.ice,on,seed});
  const d=F.armF.dir;phone(F.hF[0]+d[0]*16,F.hF[1]+d[1]*16,Math.atan2(d[1],d[0])-PI/2,1,C.ice,on,t+seed);return F;}
stn(16800,20400,(t)=>{
  const A=lit(t,21.4,40,9);
  // week 2 with a failing "2"
  NE.backer(18300,70,600,170,20);
  text('week2',18600,150,1,1,{lon:i=>i<5?ign(t,22.45,23+i,.3):ign(t,22.9,29,.2)*fail(t,30,.75)});
  // couch + props
  couch(18600,600,1,C.purple,ign(t,21.8,24,.3)*(t>25?fail(t,26,.35):1));
  dumbbell(18020,860,0,.7,C.ice,0);
  const pz=lit(t,24.1,40,27,.2);tube(NE.rrect(19060,780,240,40,6),C.orange,pz,{closed:true,w:9});tube([[19060,780],[19100,640],[19340,640],[19300,780]],C.orange,pz,{w:9});
  tube([[19100,800],[19180,790],[19170,812]],C.amber,pz,{w:7});
  // the man: warm -> cold, and his tubes start failing on "falls apart"
  const cw=tw(t,23.3,24.4);const col=mix(C.orange,C.blue,cw);
  const fa=W(7,'falls');const broken=t>fa;
  const P=NE.fig(trG,t,{col,face:mix(C.white,C.ice,cw),seed:9,on:p=>A*ign(t,21.7,33,.35)*(broken?(p==='torso'||p==='head'?fail(t,41,.6):fail(t,44+p.length,.85)):1)});
  if(t>24.05){const d=P.armF.dir;phone(P.hF[0]+d[0]*16,P.hF[1]+d[1]*16,Math.atan2(d[1],d[0])-PI/2,1,C.ice,A*ign(t,24.15,55,.2),t);}
  // FALLS APART: lights, sputters, the T drops and swings on its cable
  const fy=330;const wF=NE.textW('falls'),wA=NE.textW('apar'),wT=NE.textW('T');const gap=50;const tot=wF+gap+wA+wT;const x0=18600-tot/2;
  text('falls',x0+wF/2,fy,1,1,{lon:i=>ign(t,fa+i*.04,60+i,.15)*(t>25.3?fail(t,61+i,.5):1)});
  text('apar',x0+wF+gap+wA/2,fy,1,1,{lon:i=>ign(t,W(7,'apart')+i*.04,70+i,.15)*(t>25.5?fail(t,71+i,.6):1)});
  const td=W(7,'apart')+.3;const sw=t<td?0:Math.sin((t-td)*6)*Math.exp(-(t-td)*1.1)*.9+Math.min(1,(t-td)*5)*1.25;
  const tx=x0+wF+gap+wA+wT/2,ty=fy;const px=tx-wT/2,py=ty-60;
  NE.text('T',px+Math.cos(sw)*wT/2+Math.sin(sw)*60,py+Math.sin(sw)*wT/2+60*Math.cos(sw),1,ign(t,W(7,'apart')+.18,80,.15)*(t>td?fail(t,81,.5):1),{rot:sw,clips:0});
  NE.transformer(19420,420,.8,A);NE.cable([[19480,480],[19460,560],[19380,600]]);
  // everyone else
  for(const[cx,dy,sd]of COP){if(!NE.visible(cx-500,cx+500))continue;if(dy<0&&NE.cam().z>.8)continue;
    NE.backer(cx-440,dy+300,880,560,20,'#0c0c10');
    couchUnit(cx,dy,t,ign(t,26.5+H.hash(sd)*.75,sd,.35),sd);}
  if(t>26)text('notalone',18600,-1430,2.6,ign(t,27.0,90,.3),{clips:4});
});

// ---- I: Strava phone + 31,000,000+ counter, then the January graph
const trI=NE.track([
  [27.9,{x:22620,gnd:GL,s:1.0,f:-1,...E.neutral,hd:-.25,ly:1,lx:.5,aF1:.1,aB1:-.1}],
  [29.3,{aF1:.9,aF2:.6,hF:2,hd:-.3,...E.happy,ly:1}],
  [30.4,{aF1:.2,aF2:.3,hF:0}],
  [31.05,{}],
  [31.3,{...E.shock,ly:.5,hd:-.35,lean:-.18,jump:45,aF1:1.8,aF2:.5,aB1:1.7,aB2:.5,lx:.4},'back'],
  [31.7,{jump:0,lean:-.1,aF1:1.3,aB1:1.2}],
  [32.2,{}],
]);
const gx0=23180,gdx=36;
const gy=d=>{if(d<16)return 400+Math.sin(d*1.3)*26+Math.sin(d*.5)*14-d*2;if(d<17)return lerp(gy(15.999),720,ease.in(d-16));return 690-Math.sin(d*1.1)*18-(d-17)*4;};
function gpt(d){return[gx0+d*gdx,gy(d)];}
const trIg=NE.track([
  [32.2,{x:0,gnd:0,s:.62,f:1,...E.happy,walk:1,aF1:.1,aB1:-.1,hF:1,hB:1}],
  [34.75,{walk:1}],
  [34.85,{...E.shock,walk:0,aF1:2.6,aF2:.3,aB1:2.7,aB2:.3,lF1:.5,lF2:-.9,lB1:-.3,lB2:-.6,lean:-.1,hF:0,hB:0},'out'],
  [35.35,{}],
  [35.55,{lF1:1.4,lF2:-.2,lB1:1.3,lB2:-.1,lean:-.3,aF1:.6,aB1:-.5,...E.confused}],
  [36.3,{}],
]);
stn(21300,24600,(t)=>{
  const A=lit(t,27.8,36.5,10);
  // phone
  const ph=NE.rrect(21660,110,700,760,70);tube(ph,C.ice,A*.95,{closed:true,w:13});NE.clips(ph,8);tube([[21950,160],[22070,160]],C.ice,A*.8,{w:8});
  text('strava',22010,280,1,lit(t,W(9,'strava'),36.5,24,.2));
  const cn=ease.out(seg(t,30.42,31.6))*31000000;const s=counterStr(cn);let first=0;while(first<s.length-1&&(s[first]==='0'||s[first]===','))first++;
  const on=A*(t>30.4?1:0);const h=82;const wdt=NE.seg7Width?0:0;
  let cx=21720;for(let i=0;i<s.length;i++){cx+=NE.seg7(s[i],cx,430,h,C.orange,i<first?0:on);}
  NE.seg7('+',cx+4,430,h,C.orange,ign(t,31.62,25,.15)*A);
  text('workouts',22010,690,1,lit(t,31.6,36.5,26,.2));
  NE.transformer(21480,700,.8,A);NE.cable([[21540,760],[21600,820],[21670,800]]);
  NE.fig(trI,t,{col:C.teal,face:C.white,glow:.5,on:A,seed:10});
  // graph
  const G=lit(t,32.3,36.5,11);
  tube([[gx0-20,240],[gx0-20,780],[gx0+31*gdx+40,780]],C.white,G*.85,{w:9});NE.clips([[gx0-20,240],[gx0-20,780],[gx0+31*gdx+40,780]],5);
  for(let d=0;d<=31;d+=5)tube([[gx0+d*gdx,780],[gx0+d*gdx,800]],C.white,G*.7,{w:6});
  text('january',gx0+15.5*gdx,850,1,G,{clips:0});
  const reveal=t<34.78?lerp(0,15.98,tw(t,32.45,34.75,'inOut')):(t<35.0?15.98+tw(t,34.78,34.98,'in')*1.02:17+tw(t,35.05,35.85,'out')*14);
  const pre=[],drop=[],post=[];for(let d=0;d<=31;d+=.25){const p=gpt(d);if(d<=16)pre.push(p);if(d>=16&&d<=17)drop.push(p);if(d>=17)post.push(p);}
  const cut=(arr,d0,d1)=>arr.filter((p,i)=>{const d=d0+i*.25;return d<=reveal;});
  tube(pre,C.orange,0,{w:10});tube(drop,C.red,0,{w:12});tube(post,C.orange,0,{w:10});
  tube(cut(pre,0),C.orange,G,{w:10,glass:false});
  if(reveal>16)tube(cut(drop,16),C.red,G*(t<35.3?1:fail(t,88,.4)),{w:13,glass:false});
  if(reveal>17)tube(cut(post,17),mix(C.orange,C.red,.35),G*.9,{w:10,glass:false});
  // the rider walks the line, then drops with it
  const P0=NE.at(trIg,t);let fx,fy2;
  if(t<34.8){const d=Math.max(.6,reveal-.6);[fx,fy2]=gpt(d);}else{const u=seg(t,34.8,35.25);const a=gpt(15.4),b=gpt(17.05);fx=lerp(a[0],b[0]+30,u);fy2=t<34.86?a[1]-ease.out(seg(t,34.8,34.86))*20:lerp(a[1]-20,b[1],ease.in(seg(t,34.86,35.25)));}
  if(t>32.2)NE.fig(trIg,t,{col:C.amber,on:G,seed:12,pre:P=>{P.x=fx;P.gnd=fy2-4;walk(P,t,9);}});
});

// ---- J: QUITTER'S DAY motel sign
const trJ=NE.track([
  [36.2,{x:25830,gnd:GL,s:1.0,f:1,...E.sad,lean:.25,hd:.35,aF1:-.05,aB1:.05,aF2:.1,aB2:.1,ly:-1,idle:.7}],
  [37.1,{}],
  [37.3,{...E.shock,hd:-.3,lean:-.05,ly:1,lx:.4,jump:24},'back'],
  [37.7,{jump:0,...E.worried,ly:1,lx:.4,hd:-.25}],
  [38.4,{}],
]);
stn(25200,27600,(t)=>{
  const A=lit(t,36.3,39,12);
  // arrow-shaped motel board with chase bulbs
  NE.backer(25980,70,940,580,28,'#130c0e');
  const arr=NE.bend([[25950,90],[26940,90],[26940,560],[26520,560],[26520,660],[26380,760],[26300,660],[26300,560],[25950,560],[25950,90]],20);
  tube(arr,C.orange,A*.9,{closed:true,w:10});
  for(let i=0;i<36;i++){const[x,y]=NE.pointAt(arr,i/36);const on=A*((i+Math.floor(t*10))%3===0?1:.0);tube(NE.circle(x,y,9,10),C.amber,on,{w:6,closed:true,glow:.7});}
  const qs=W(10,'quitter');text('quitters',26445,230,1,1,{lon:i=>ign(t,qs-.12+i*.06,100+i,.32)*(i===4?fail(t,105,.75):NE.hum(t,i))});
  text('day',26445,440,1,1,{lon:i=>ign(t,W(10,'day')+.04,110,.25)});
  NE.transformer(27060,640,.8,A);NE.cable([[27120,700],[27100,780],[27000,820]]);
  NE.fig(trJ,t,{col:C.red,on:A*ign(t,36.3,120,.3),face:C.white,seed:13});
});

// ---- K: mid-January circled, year after year
const YRS=['2019','2020','2021','2022','2023'];
const trK=NE.track([
  [38.3,{x:28390,gnd:GL,s:1.0,f:1,...E.neutral,aF1:.2,aB1:-.1}],
  [39.7,{aF1:2.25,aF2:.15,hF:2,...E.determined,hd:-.15,lx:.6,ly:.6},'back'],
  [40.6,{}],
  [41.2,{aF1:.4,aF2:.6,hF:0,...E.tired,aB1:.4,aB2:.5,lean:-.02,hd:.1},'inOut'],
  [42.8,{}],
]);
stn(28000,32500,(t)=>{
  const A=lit(t,38.3,43.2,13);
  const ct=[W(11,'middle'),W(11,'year'),W(11,'after'),W(11,'year')+.25+.0,H.ws(11,10)+.3];
  ct[3]=H.WORDS[11][10][1];ct[4]=H.WORDS[11][10][1]+.25;
  for(let k=0;k<5;k++){const cx=28820+k*760,y0=200;
    const fr=NE.rrect(cx-280,y0,560,500,26);tube(fr,C.white,A*.8,{closed:true,w:9});NE.clips(fr,6);
    tube([[cx-270,y0+100],[cx+270,y0+100]],C.red,A,{w:9});
    text('jcal',cx-150,y0+52,1,A,{clips:0});text('y'+YRS[k],cx+130,y0+52,1,A,{clips:0});
    for(let r=0;r<5;r++)for(let c=0;c<7;c++){const x=cx-225+c*75,y=y0+150+r*72;if(r===4&&c>2)continue;tube([[x-6,y],[x+6,y]],C.white,A*.55,{w:7});}
    const mx=cx-225+2*75,my=y0+150+2*72;const cr=NE.circle(mx,my,40,26,-PI*.6,TAU*1.05-PI*.6,32);
    const p=tw(ct[k],ct[k],ct[k]+.01);const dr=seg(t,ct[k],ct[k]+.22);tube(cr,C.red,0,{w:11});if(dr>0)tube(NE.partial(cr,dr),C.red,ign(t,ct[k],200+k,.12),{w:11,glass:false});}
  text('midjan',30320,40,1.6,ign(t,W(11,'middle')-.05,140,.3),{clips:5});
  NE.fig(trK,t,{col:C.amber,on:A,seed:14});
});

// ---- L: why? (the question mark draws itself)
const trL=NE.track([
  [42.7,{x:33900,gnd:GL,s:1.05,f:1,...E.confused,aF1:2.6,aF2:1.85,hF:0,aB1:.3,aB2:.4,hd:.2,lx:.5,ly:1}],
  [43.6,{hd:.28,lean:-.03}],
  [43.95,{aF1:1.2,aF2:-.9,aB1:1.1,aB2:-.9,hF:0,hB:0,hd:-.05,lean:0,...E.worried,lx:-.3,ly:0,sq:.04},'back'],
  [44.9,{sq:0}],
]);
stn(33300,35200,(t)=>{
  const A=lit(t,42.7,45.3,15);
  const q=NE.cr([[34320,330],[34330,200],[34480,130],[34640,190],[34650,320],[34540,420],[34490,520],[34490,600]],false,8);
  const dr=tw(t,W(12,'why')-.05,W(12,'why')+.45,'inOut');tube(q,C.purple,0,{w:16});
  if(dr>0)tube(NE.partial(q,dr),C.purple,A*(dr<1?1.1:NE.hum(t,3)),{w:16,glass:false});NE.clips(q,4);
  const dot=NE.circle(34490,700,14,12);tube(dot,C.purple,ign(t,W(12,'happening')+.1,150,.35)*off(t,45.3,150),{w:16,closed:true});
  text('why',33900,140,1,lit(t,W(12,'why'),45.3,151,.2));
  NE.fig(trL,t,{col:C.ice,face:C.white,on:A,seed:15});
});

// ---- M: START / QUIT on a schedule (two crisp pose-tubes)
const STRONG={aF1:1.75,aF2:2.4,hF:1,aB1:1.6,aB2:2.3,hB:1,lean:-.05,...E.grin,hd:-.05,lF1:.25,lF2:-.1,lB1:-.3,lB2:-.1};
const SLUMP={aF1:-.05,aF2:.1,hF:0,aB1:.05,aB2:.1,hB:0,lean:.32,...E.sad,hd:.4,lF1:.15,lF2:-.25,lB1:-.05,lB2:-.2,ly:-1};
const trM=NE.track([
  [44.8,{x:36400,gnd:GL,s:.95,f:1,...E.neutral,hd:-.2,ly:1}],
  [45.3,{}],
  [45.62,{...STRONG,sq:-.05},'back'],
  [46.5,{sq:0}],
  [46.9,{}],
  [47.35,{...SLUMP},'inOut'],
  [47.8,{}],
]);
stn(35400,37500,(t)=>{
  const A=lit(t,44.8,50,16);
  const sch=t>47.86&&t<49.3;const tick=Math.floor((t-47.86)/.3);const sOn=sch?(tick%2===1):(t>W(13,'start')&&t<W(13,'quit'));
  const qOn=sch?!sOn:t>=W(13,'quit');
  text('start',35770,250,1,sOn?(t<W(13,'quit')?ign(t,W(13,'start'),160,.25):1):0);
  text('quit',37030,250,1,qOn?(sch?1:ign(t,W(13,'quit'),161,.25)):0);
  // clock
  const cx=36400,cy=175;tube(NE.circle(cx,cy,105,32),C.white,A,{w:10,closed:true});
  for(let i=0;i<12;i++){const a=i/12*TAU;tube([[cx+Math.cos(a)*88,cy+Math.sin(a)*88],[cx+Math.cos(a)*100,cy+Math.sin(a)*100]],C.white,A*.8,{w:6});}
  const ha=sch?-PI/2+tick*PI/6:-PI/2+(t-44.8)*1.2;tube([[cx,cy],[cx+Math.cos(ha)*80,cy+Math.sin(ha)*80]],sOn?C.orange:C.red,A,{w:8});tube([[cx,cy],[cx+Math.cos(ha*.08)*50,cy+Math.sin(ha*.08)*50]],C.white,A,{w:8});
  groundLine(36050,36800,C.white,A*.6);
  if(!sch){const col=t<W(13,'quit')?C.orange:mix(C.orange,C.red,tw(t,46.99,47.3));if(t>45.45&&t<45.75)NE.trail(trM,t,{col},3,.03);NE.fig(trM,t,{col,on:A,seed:16});}
  else{for(const[pz,on,col]of[[STRONG,sOn,C.orange],[SLUMP,!sOn,C.red]]){const P={...NE.BASE,x:36400,gnd:GL,s:.95,f:1,...pz};NE.ground(P);NE.figure(P,t,{col,on:on?A:0,seed:16,noBlink:true});}}
});

// ---- N: not LAZY
const trN=NE.track([
  [49.6,{x:38330,gnd:GL,s:1.05,f:1,...E.determined,aF1:.2,aB1:-.1}],
  [50.0,{aF1:2.4,aF2:.35,hF:2,...E.angry,ms:-.1,hd:-.05},'back'],
  [50.9,{aF1:2.45}],
  [51.1,{aF1:1.4,aF2:.1,hF:0,lean:.08,...E.smug},'back'],
  [51.6,{}],
]);
stn(37800,39800,(t)=>{
  const A=lit(t,49.6,52,17);
  text('not',39060,170,1,lit(t,W(14,'not'),52,170,.15));
  const lz=W(14,'lazy');const xo=ign(t,lz+.2,172,.1);
  text('lazy',39080,420,1,ign(t,lz,171,.2)*(t>lz+.25?fail(t,173,.9)*off(t,lz+.55,174,.3):1));
  const x1=[[38780,250],[39380,600]],x2=[[39380,250],[38780,600]];
  tube(NE.partial(x1,tw(t,lz+.18,lz+.28,'out')),C.red,xo,{w:16,glass:false});tube(NE.partial(x2,tw(t,lz+.26,lz+.36,'out')),C.red,xo,{w:16,glass:false});
  const wag=t>50.0&&t<50.9?Math.sin(t*16)*.22:0;
  NE.fig(trN,t,{col:C.teal,face:C.white,on:A,seed:17,pre:P=>{P.aF1+=wag;P.hd+=wag*.3;}});
});

// ---- O/P/Q: the brain, two forces, harness both, push in on START
const SX=40760,QX=41930,CXO=41300;
const trO=NE.track([
  [51.5,{x:CXO,gnd:GL,s:1.0,f:1,...E.neutral,aF1:.2,aB1:-.1,hd:-.15,ly:1}],
  [53.3,{...E.happy,ly:1,lx:0,hd:-.25}],
  [54.0,{}],
  [55.25,{aB1:-1.5,aB2:-.1,hB:1,lean:-.12,f:1,...E.worried,lx:-1,ly:0,hd:.05,lB1:-.35,lF1:.25,aF1:.3},'back'],
  [56.9,{}],
  [57.1,{aF1:1.45,aF2:.05,hF:1,lean:.1,...E.shock,lx:1,lF1:.35,lB1:-.25,sq:.03},'back'],
  [57.4,{lean:-.08},'inOut'],[57.7,{lean:.06},'inOut'],
  [58.6,{aF1:1.3,aF2:1.4,aB1:-1.3,aB2:-1.4,lean:0,...E.determined,lx:0,sq:0,lF1:.2,lB1:-.2,lF2:-.04,lB2:-.04},'inOut'],
  [59.9,{aF1:.9,aF2:1.9,aB1:-.9,aB2:-1.9,...E.smug},'inOut'],
  [60.4,{...E.grin,jump:16},'back'],[60.8,{jump:0}],
  [62.4,{}],
  [62.9,{aB1:.3,aB2:.4,hB:0,aF1:1.75,aF2:-.05,hF:2,f:-1,lx:.3,...E.grin,hd:-.12},'back'],
  [65.4,{hd:-.16}],
]);
stn(39900,42800,(t)=>{
  const A=lit(t,51.4,70,18);
  // brain
  const bx=CXO,by=170;const br=[];for(let i=0;i<=40;i++){const a=i/40*TAU;const r=1+.07*Math.sin(a*9);br.push([bx+Math.cos(a)*230*r,by+Math.sin(a)*120*r]);}
  const bOn=ign(t,W(15,'brain')-.05,180,.4)*(t>62.6?lerp(1,.35,tw(t,62.6,63.4)):1);
  tube(br,C.pink,bOn,{w:12,closed:true});tube([[bx,by-120],[bx,by+120]],C.pink,bOn*.9,{w:9});NE.clips(br,6);
  for(let k=0;k<4;k++){const s2=k<2?-1:1,o=k%2;tube(NE.cr([[bx+s2*(40+o*80),by-80+o*30],[bx+s2*(90+o*60),by-30+o*20],[bx+s2*(50+o*90),by+30],[bx+s2*(100+o*60),by+70]],false,5),C.pink,bOn*.85,{w:8});}
  // force signs
  const sOn=Math.max(ign(t,W(15,'start'),181,.3),t>52.5&&t<53.3?fail(t,182,.8)*.6:0);
  const qOn=Math.max(ign(t,W(15,'quit'),183,.3),t>52.7&&t<53.4?fail(t,184,.8)*.6:0);
  const endS=t>62.6?(1+.25*tw(t,62.6,63.2))*(t<62.75?fail(t,185,.9):1):1, endQ=t>62.55?off(t,62.55,186,.4):1;
  const qDim=t>62.6?0:1;
  arrowBox(SX,460,330,150,-1,C.orange,sOn*endS);text('start2',SX+25,462,1,sOn*endS,{clips:0});
  arrowBox(QX,460,300,150,1,C.red,qOn*endQ);text('quit2',QX-22,462,1,qOn*endQ,{clips:0});
  NE.cable([[bx-200,220],[SX+40,300],[SX+60,385]],5);NE.cable([[bx+200,220],[QX-40,300],[QX-60,385]],5);
  // figure + the two ropes of light into his hands
  const P=NE.fig(trO,t,{col:mix(C.ice,C.teal,.3),face:C.white,glow:.5,on:A,seed:18});
  const rope=(a,b,col,on,sag,seed)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag];const pts=NE.cr([a,m,b],false,10);tube(pts,col,on*.8,{w:7,glass:false});
    for(let k=0;k<3;k++){const f=((t*1.4+k/3+seed)%1);const s0=NE.partial(pts,f),s1=NE.partial(pts,Math.min(1,f+.07));const piece=s1.slice(s0.length-1);if(piece.length>1)tube(piece,mix(col,[255,255,255],.5),on,{w:9,glass:false});}};
  const tens=t<57?0:1;
  if(t>W(15,'start')&&t<62.7)rope([SX+170,470],P.hB,C.orange,sOn*off(t,62.45,190,.25),lerp(80,10,tw(t,55.2,55.5)),0);
  if(t>W(15,'quit'))rope([QX-160,470],P.hF,C.red,qOn*endQ,lerp(80,10,tw(t,57,57.3)),.5);
  NE.transformer(42150,700,.8,A);NE.cable([[42210,760],[42200,820],[42100,860]]);
});

// ================= STYLE =================
window.STYLE={
  name:'Neon Sign',
  fonts:['400 80px "Tilt Neon"','400 80px "Neonderthaw"','400 80px "Monoton"'],
  setup:async()=>{
    NE.setup();
    const T=NE.mkText;
    T('jan','JANUARY','block',62,C.white);T('one','1','retro',330,C.pink);
    T('promise','promise','script',190,C.pink);T('thisyear','THIS YEAR','block',96,C.amber);T('different','different!','script',240,C.pink);
    T('fivedays','5 DAYS','block',190,C.orange);T('aweek','A WEEK','block',120,C.orange);
    T('nomore','NO MORE','block',96,C.white);T('junk','JUNK FOOD','block',120,C.amber);
    T('am','AM','block',60,C.blue);
    T('week1','WEEK 1','block',150,C.amber);T('upearly','UP EARLY','block',120,C.amber);T('clean','EATING CLEAN','block',104,C.green);
    T('unstop','unstoppable','script',230,C.pink);
    T('week2','WEEK 2','block',120,C.purple);T('falls','FALLS','block',140,C.ice);T('apar','APAR','block',140,C.ice);T('T','T','block',140,C.ice);
    T('notalone','NOT ALONE','block',150,C.ice);
    T('strava','STRAVA','block',110,C.orange);T('workouts','WORKOUTS','block',100,C.white);T('january','JANUARY','block',54,C.white);
    T('quitters',"QUITTER'S",'block',180,C.red);T('day','DAY','block',180,C.red);
    T('jcal','JAN','block',62,C.red);for(const y of YRS)T('y'+y,y,'block',62,C.white);T('midjan','MID-JANUARY','block',150,C.amber);
    T('why','WHY?','block',110,C.purple);
    T('start','START','block',140,C.orange);T('quit','QUIT','block',140,C.red);
    T('not','not','script',210,C.red);T('lazy','LAZY','block',260,C.amber);
    T('start2','START','block',74,C.orange);T('quit2','QUIT','block',74,C.red);T('useboth','use both','script',150,C.white);
    T('thq',"QUITTER'S",'block',250,C.red);T('thd','DAY','block',250,C.red);
  },
  draw:(ctx,t,H)=>{
    NE.begin();const c=camAt(t),c0=camAt(t-1/30);const s=shakeAt(t);NE.setCam(c[1]+s[0],c[2]+s[1],c[3]);
    for(const st of ST)if(NE.visible(st.x0,st.x1))st.fn(t);
    const v=(c[1]-c0[1])*c[3]/30;NE.render(ctx,t,{streak:clamp(v/40,-1.2,1.2)*(Math.abs(v)>12?1:0)});
  },
  thumb:(ctx,H)=>{
    const t=40.2;NE.begin();NE.setCam(960,560,1);
    NE.backer(560,40,1320,700,30,'#130c0e');
    const arr=NE.bend([[540,60],[1860,60],[1860,720],[540,720],[540,60]],24);tube(arr,C.orange,1,{closed:true,w:12});
    for(let i=0;i<44;i++){const[x,y]=NE.pointAt(arr,i/44);tube(NE.circle(x,y,10,10),C.amber,i%3===0?1:0,{w:7,closed:true,glow:.7});}
    text('thq',1200,250,1,1,{lon:i=>i===4?.12:1});text('thd',1200,540,1,1,{lon:i=>1});
    const P={...NE.BASE,x:270,gnd:GL+90,s:1.6,f:1,...E.sad,lean:.22,hd:.36,aF1:.35,aB1:.0,aF2:1.5,aB2:.2,hF:0,ly:-1,lx:.3,idle:0,lid:.45};NE.ground(P);
    const F=NE.figure(P,t,{col:C.blue,face:C.ice,seed:3,noBlink:true,glow:.5});const d=F.armF.dir;phone(F.hF[0]+d[0]*20,F.hF[1]+d[1]*20,Math.atan2(d[1],d[0])-PI/2,1.5,C.blue,.85,t);
    NE.render(ctx,t);
  },
  sfx:[
    [0.05,'buzz'],[1.95,'chime'],[3.25,'pop'],[3.7,'pop'],[4.76,'impact'],[5.05,'pop'],
    [5.85,'whoosh'],[6.5,'click'],[7.2,'ding'],[7.5,'click'],
    [8.4,'whoosh'],[9.0,'buzz'],
    [9.75,'whoosh'],[11.6,'tick'],[12.2,'swish'],[12.55,'glitch'],
    [13.1,'whoosh'],[13.35,'tick'],[14.13,'tick'],[14.91,'tick'],[15.15,'ding'],
    [15.86,'whoosh'],[15.9,'tick'],[16.25,'boing'],[17.35,'whoosh'],[17.62,'click'],[18.5,'whoosh'],[19.06,'riser'],
    [20.5,'glitch'],[22.45,'buzz'],[23.7,'slidedown'],[24.98,'glitch'],[25.75,'thud'],
    [26.5,'buzz'],[27.0,'heartbeat'],
    [28.0,'whoosh'],[29.17,'click'],[30.42,'typekey'],[31.62,'cash'],[32.3,'whoosh'],[34.8,'impact'],
    [36.4,'whoosh'],[37.1,'buzz'],[37.72,'impact'],
    [38.5,'whoosh'],[39.93,'scratch'],[41.15,'pop'],[41.47,'pop'],[41.86,'pop'],
    [42.9,'whoosh'],[43.0,'riser'],[44.0,'pop'],
    [45.0,'whoosh'],[45.49,'boing'],[46.99,'slidedown'],[47.86,'tick'],[48.46,'tick'],[49.06,'tick'],
    [49.8,'whoosh'],[50.9,'buzz'],[51.1,'impact'],
    [51.65,'whoosh'],[53.62,'buzz'],[55.18,'click'],[56.97,'glitch'],[58.6,'swish'],[60.4,'chime'],[62.62,'riser'],[64.3,'impact'],
  ],
};
})();
