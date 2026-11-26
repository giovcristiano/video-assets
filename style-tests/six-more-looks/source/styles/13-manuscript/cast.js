// ILLUMINATED MANUSCRIPT cast: the everyman rig, marginalia creatures, angel & demon.
(function(){
const M=window.M, C=M.C, PI=Math.PI, TAU=PI*2;
let H=window.H;
const sin=Math.sin, cos=Math.cos, lerp=(a,b,f)=>a+(b-a)*f;

// ================= THE EVERYMAN =================
// angles: 0 = limb hangs straight down; + rotates toward the facing direction (forward/up)
const BASE=M.BASE={x:960,y:640,s:1,f:1,lean:0,hd:0,sq:1,
  aF1:.12,aF2:.25,aB1:-.12,aB2:.2,hrF:0,hrB:0,hF:'open',hB:'open',
  lF1:.06,lF2:-.04,lB1:-.08,lB2:-.02,toeF:0,toeB:0,
  brow:0,browT:0,ex:.3,ey:0,lid:0,mouth:0,mo:0,blush:1,idle:1,rot:0,hs:1.3,tunic:C.lapis,hoseF:C.verm,hoseB:C.green};
M.KEYS_NUM=Object.keys(BASE).filter(k=>typeof BASE[k]==='number');
// keyframes: [[t, {pose}, ease]] -> pose at t (numeric props eased, others switch at halfway)
const ACC=new WeakMap();
M.at=function(keys0,t){
  let keys=ACC.get(keys0);if(!keys){let cur={};keys=keys0.map(([tt,p,e])=>{cur={...cur,...p};return [tt,{...cur},e];});ACC.set(keys0,keys);}
  if(t<=keys[0][0])return {...BASE,...keys[0][1]};
  for(let i=0;i<keys.length-1;i++){const [t0,p0]=keys[i],[t1,p1,e]=keys[i+1];
    if(t<t1){const A={...BASE,...p0},B={...BASE,...p1};const u=H.ease[e||'inOut'](H.clamp((t-t0)/(t1-t0)));const o={...A};
      for(const k in B){if(typeof B[k]==='number'&&typeof A[k]==='number')o[k]=A[k]+(B[k]-A[k])*u;else if(u>.5)o[k]=B[k];}
      return o;}}
  return {...BASE,...keys[keys.length-1][1]};
};
// accumulate: keys built from deltas on the previous pose
M.chain=function(list){const out=[];let cur={};for(const [t,p,e] of list){cur={...cur,...p};out.push([t,{...cur},e]);}return out;};

const rot=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const dirv=(a,L)=>[L*sin(a),L*cos(a)];
// skeleton (local, facing right, hip at 0,0)
function skel(P,t){
  const br=P.idle?sin(t*2.3+P.x*.01)*.012:0;
  const lean=P.lean+(P.idle?sin(t*1.1+P.x*.003)*.018:0);
  const S={lean};
  S.neck=rot(0,-150*(1+br),lean);
  S.shF=rot(14,-136*(1+br),lean);S.shB=rot(-10,-138*(1+br),lean);
  const g1F=P.aF1+lean,g1B=P.aB1+lean;
  // arm angles are "forward positive": convert to canvas vectors
  S.elF=add(S.shF,dirv(g1F,86));S.wrF=add(S.elF,dirv(g1F+P.aF2,80));S.angF=g1F+P.aF2+P.hrF;
  S.elB=add(S.shB,dirv(g1B,86));S.wrB=add(S.elB,dirv(g1B+P.aB2,80));S.angB=g1B+P.aB2+P.hrB;
  S.hipF=[7,4];S.hipB=[-7,0];
  S.knF=add(S.hipF,dirv(P.lF1,100));S.anF=add(S.knF,dirv(P.lF1+P.lF2,100));
  S.knB=add(S.hipB,dirv(P.lB1,100));S.anB=add(S.knB,dirv(P.lB1+P.lB2,100));
  S.head=add(S.neck,rot(0,-12,lean+P.hd*.5));S.ha=lean+P.hd;
  return S;
}
const toW=(P,p)=>{const q=rot(p[0],p[1],P.rot||0);return [P.x+q[0]*P.s*P.f,P.y+q[1]*P.s*P.sq];};
M.figPos=function(P,t){const S=skel(P,t);return{hF:toW(P,S.wrF),hB:toW(P,S.wrB),head:toW(P,add(S.head,rot(6*P.hs,-36*P.hs,S.ha))),neck:toW(P,S.neck),S};};

function limb(c,a,b,d,w1,w2,col){
  c.lineCap='round';c.lineJoin='round';
  c.strokeStyle=C.ink;c.lineWidth=w1+8;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.lineWidth=w2+8;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.stroke();
  c.strokeStyle=col;c.lineWidth=w1;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.lineWidth=w2;c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.stroke();
}
function shoe(c,an,ang,toe){c.save();c.translate(an[0],an[1]);c.rotate(-ang*.35+toe);
  c.beginPath();c.moveTo(-12,-8);c.quadraticCurveTo(-14,10,0,12);c.lineTo(46,12);c.quadraticCurveTo(66,10,72,-2);c.quadraticCurveTo(52,0,30,-6);c.quadraticCurveTo(12,-12,-12,-8);c.closePath();
  M.fillInk(c,C.ink,0);c.restore();}
// hands, drawn in hand frame: +y runs along the forearm out through the fingers
function hand(c,kind,t,prop,f){
  if(prop)prop(c,t,f);c.scale(1.22,1.22);
  c.fillStyle=C.skin;c.strokeStyle=C.ink;c.lineWidth=3;c.lineJoin='round';
  if(kind==='oath'){ // flat palm toward viewer, long fingers spread a little
    c.beginPath();c.ellipse(0,12,11,12,0,0,TAU);c.fill();c.stroke();
    for(let i=0;i<4;i++){const a=-.24+i*.16;c.save();c.translate(-6+i*4,18);c.rotate(-a);c.beginPath();c.roundRect(-2.6,0,5.2,22-Math.abs(i-1.5)*3,2.6);c.fill();c.stroke();c.restore();}
    c.save();c.translate(9,8);c.rotate(-1);c.beginPath();c.roundRect(-3,0,6,15,3);c.fill();c.stroke();c.restore();
    c.beginPath();c.ellipse(0,12,9.5,10.5,0,0,TAU);c.fill();
  }else if(kind==='fist'||kind==='grip'){
    c.beginPath();c.roundRect(-11,2,22,24,8);c.fill();c.stroke();
    c.beginPath();c.moveTo(-6,14);c.lineTo(8,14);c.moveTo(-6,20);c.lineTo(8,20);c.lineWidth=1.6;c.stroke();
  }else if(kind==='point'){
    c.beginPath();c.roundRect(-11,2,22,22,8);c.fill();c.stroke();
    c.beginPath();c.roundRect(-9,18,6.5,32,3.2);c.fill();c.stroke();
    c.beginPath();c.moveTo(-2,16);c.lineTo(8,16);c.lineWidth=1.6;c.stroke();
  }else{ // open: fingers together, long
    c.beginPath();c.moveTo(-10,4);c.quadraticCurveTo(-13,22,-8,38);c.quadraticCurveTo(-2,46,4,40);c.quadraticCurveTo(12,24,10,4);c.closePath();c.fill();c.stroke();
    c.beginPath();c.ellipse(11,12,4,8,-.5,0,TAU);c.fill();c.stroke();
    c.beginPath();c.moveTo(-3,24);c.lineTo(-2,38);c.moveTo(3,24);c.lineTo(4,36);c.lineWidth=1.3;c.stroke();
  }
}
function sleeve(c,sh,el,wr,ang,col,colD){
  limb(c,sh,el,wr,28,22,col);
  // dagged cuff (vermilion lining) at the wrist
  c.save();c.translate(wr[0],wr[1]);c.rotate(-ang);
  c.beginPath();c.moveTo(-15,-14);c.lineTo(15,-14);c.lineTo(18,4);for(let i=0;i<=4;i++){const x=18-i*9;c.lineTo(x,4+(i%2?0:7));}c.lineTo(-18,4);c.closePath();
  c.fillStyle=colD;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();c.restore();
}
function head(c,P,S,t,o){
  c.save();c.translate(S.head[0],S.head[1]);c.rotate(S.ha);c.scale(P.hs,P.hs);
  // neck
  c.beginPath();c.roundRect(-8,-14,16,24,4);c.fillStyle=C.skin;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  // face
  c.beginPath();c.moveTo(-18,-12);c.bezierCurveTo(-12,2,8,4,19,-4);c.quadraticCurveTo(27,-8,28,-17);c.bezierCurveTo(31,-22,36,-25,37,-30);c.quadraticCurveTo(33,-34,28,-41);
  c.quadraticCurveTo(31,-50,27,-60);c.quadraticCurveTo(18,-73,2,-72);c.quadraticCurveTo(-18,-70,-25,-48);c.quadraticCurveTo(-28,-26,-18,-12);c.closePath();
  c.fillStyle=C.skin;c.fill();c.lineWidth=3.2;c.stroke();
  // blush (vermilion roundel on the cheek)
  if(P.blush){c.beginPath();c.arc(7,-21,7.5,0,TAU);c.fillStyle='rgba(214,70,50,.32)';c.fill();}
  // eyes
  const lid=Math.max(P.lid,H.blink(t,P.x*.01+(o.seed||0)));
  const eye=(x,y,w,hh)=>{c.save();c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-hh*1.3,x+w,y-1);c.quadraticCurveTo(x,y+hh*.9,x-w,y);c.closePath();c.fillStyle='#fbf6ea';c.fill();c.clip();
    c.beginPath();c.arc(x+P.ex*w*.55,y-1+P.ey*hh*.5,hh*.62,0,TAU);c.fillStyle=C.ink;c.fill();
    if(lid>0){c.fillStyle=C.skin;c.fillRect(x-w-2,y-hh*1.4,w*2+4,hh*2.3*lid);}
    c.restore();c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-hh*1.3+lid*hh*2,x+w,y-1);c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();};
  eye(6,-37,8,5.2);eye(25,-37,5,4.6);
  // brows: brow raises, browT>0 angry (inner down), <0 worried (inner up)
  const by=-47-P.brow*5;c.beginPath();c.moveTo(-2,by+P.browT*2);c.quadraticCurveTo(6,by-4,13,by-P.browT*4);c.moveTo(21,by-P.browT*3.5);c.quadraticCurveTo(26,by-3,30,by+P.browT*1.5);c.lineWidth=2.6;c.stroke();
  // nose shading line
  c.beginPath();c.moveTo(25,-40);c.quadraticCurveTo(28,-31,31,-28);c.lineWidth=1.6;c.stroke();
  // mouth
  const mx=21,my=-13;c.beginPath();
  if(P.mo>.08){c.ellipse(mx,my+1,4+P.mo*2,1.5+P.mo*6,0,0,TAU);c.fillStyle='#5a1e14';c.fill();c.lineWidth=2.2;c.stroke();}
  else{c.moveTo(mx-6,my-P.mouth*1.5);c.quadraticCurveTo(mx,my+P.mouth*4.5,mx+5,my-P.mouth*2.5);c.lineWidth=2.4;c.stroke();}
  // bowl-cut hair
  c.beginPath();c.moveTo(31,-50);c.lineTo(4,-50);c.quadraticCurveTo(-6,-44,-8,-28);c.lineTo(-10,-12);c.lineTo(-24,-12);c.quadraticCurveTo(-33,-38,-26,-58);c.quadraticCurveTo(-12,-80,8,-78);c.quadraticCurveTo(28,-76,31,-50);c.closePath();
  c.fillStyle=C.ochre;c.fill();c.lineWidth=3.2;c.stroke();c.save();c.clip();
  c.beginPath();for(let i=0;i<6;i++){const x=-20+i*8;c.moveTo(x+4,-72+i*1.5);c.quadraticCurveTo(x-2,-52,x-4,-18+Math.abs(i-2)*4);}c.lineWidth=1.4;c.strokeStyle=C.ochreD;c.stroke();
  c.beginPath();for(let i=0;i<5;i++){c.moveTo(6+i*6,-52);c.lineTo(5+i*6,-60);}c.stroke();c.restore();
  if(o.headX)o.headX(c,t);
  c.restore();
}
// main draw; o: {propF, propB, seed, headX, back(extra under-layer)}
M.fig=function(c,P,t,o={}){
  H=window.H;const S=skel(P,t);
  c.save();c.translate(P.x,P.y);c.scale(P.s*P.f,P.s*P.sq);c.rotate(P.rot||0);
  const tun=P.tunic,tunD=shade(tun,.72);
  // back arm (behind body)
  sleeve(c,S.shB,S.elB,S.wrB,S.angB,tunD,C.vermD);
  c.save();c.translate(S.wrB[0],S.wrB[1]);c.rotate(-S.angB);hand(c,P.hB,t,o.propB,P.f);c.restore();
  // legs
  limb(c,S.hipB,S.knB,S.anB,22,18,shade(P.hoseB,.8));shoe(c,S.anB,P.lB1+P.lB2,P.toeB);
  limb(c,S.hipF,S.knF,S.anF,23,19,P.hoseF);shoe(c,S.anF,P.lF1+P.lF2,P.toeF);
  // tunic
  const L=S.lean, R=(x,y,a=L)=>rot(x,y,a);
  const sk=L*.45, sw=-L*26;
  const cB=R(-16,-150),cF=R(18,-150),shB=R(-28,-136),shF=R(30,-132),bk=R(-30,-96),chF=R(32,-98),wB=R(-24,-34,L*.7),wF=R(26,-34,L*.7);
  const hB=rot(-54+sw,94,sk),hF=rot(60+sw,88,sk);
  c.beginPath();c.moveTo(cB[0],cB[1]);c.quadraticCurveTo(shB[0]-4,shB[1]-4,shB[0],shB[1]);c.quadraticCurveTo(bk[0]-4,bk[1],wB[0],wB[1]);
  c.quadraticCurveTo(hB[0]+8,(wB[1]+hB[1])/2,hB[0],hB[1]);
  const N=8;for(let i=1;i<=N;i++){const u=i/N;const x=lerp(hB[0],hF[0],u),y=lerp(hB[1],hF[1],u)+(i%2?7:0)+sin(t*2+i)*1.5*P.idle;c.lineTo(x,y);}
  c.quadraticCurveTo(wF[0]+14,(wF[1]+hF[1])/2,wF[0],wF[1]);c.quadraticCurveTo(chF[0]+6,chF[1],shF[0],shF[1]);c.quadraticCurveTo(shF[0]-2,shF[1]-8,cF[0],cF[1]);c.closePath();
  c.fillStyle=tun;c.fill();c.lineWidth=3.6;c.strokeStyle=C.ink;c.lineJoin='round';c.stroke();
  // folds: darker pigment + white-lead highlights (the manuscript way of modelling)
  c.save();c.clip();
  c.beginPath();for(let i=0;i<4;i++){const u=(i+.6)/4.4;const a=[lerp(wB[0],wF[0],u),lerp(wB[1],wF[1],u)+8];const b=[lerp(hB[0],hF[0],u)+(u-.5)*24,lerp(hB[1],hF[1],u)];c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2+6,(a[1]+b[1])/2,b[0],b[1]+6);}
  c.lineWidth=5;c.strokeStyle=tunD;c.stroke();
  c.beginPath();for(let i=0;i<3;i++){const u=(i+1.1)/4.4;const a=[lerp(wB[0],wF[0],u)+4,lerp(wB[1],wF[1],u)+18];const b=[lerp(hB[0],hF[0],u)+(u-.5)*24+6,lerp(hB[1],hF[1],u)-8];c.moveTo(a[0],a[1]);c.quadraticCurveTo((a[0]+b[0])/2+8,(a[1]+b[1])/2,b[0],b[1]);}
  c.lineWidth=1.8;c.strokeStyle='rgba(250,245,230,.55)';c.stroke();
  // chest highlight
  c.beginPath();const q0=R(18,-120),q1=R(22,-60);c.moveTo(q0[0],q0[1]);c.quadraticCurveTo(q1[0]+8,(q0[1]+q1[1])/2,q1[0],q1[1]);c.stroke();
  c.restore();
  // low-slung gold belt
  {const a=R(-27,-16,L*.6),b=R(30,-14,L*.6);c.beginPath();c.moveTo(a[0],a[1]-6);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+8,b[0],b[1]-6);c.lineTo(b[0],b[1]+5);c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+19,a[0],a[1]+5);c.closePath();
   c.fillStyle=M.gold(c,a[0],a[1]-10,b[0],b[1]+10,t,P.x*.002);c.fill();c.lineWidth=2.6;c.stroke();
   c.beginPath();const m=[(a[0]+b[0])/2+8,(a[1]+b[1])/2+8];c.rect(m[0]-6,m[1]-6,12,12);c.fillStyle=C.verm;c.fill();c.stroke();}
  // white collar
  c.beginPath();c.moveTo(cB[0]-2,cB[1]);c.quadraticCurveTo((cB[0]+cF[0])/2,cB[1]+14,cF[0]+2,cF[1]);c.quadraticCurveTo((cB[0]+cF[0])/2,cB[1]+4,cB[0]-2,cB[1]);c.fillStyle=C.white;c.fill();c.lineWidth=2.4;c.stroke();
  if(o.mid)o.mid(c,S);
  // head
  head(c,P,S,t,o);
  // front arm
  sleeve(c,S.shF,S.elF,S.wrF,S.angF,tun,C.verm);
  c.save();c.translate(S.wrF[0],S.wrF[1]);c.rotate(-S.angF);hand(c,P.hF,t,o.propF,P.f);c.restore();
  c.restore();
  return {hF:toW(P,S.wrF),hB:toW(P,S.wrB),head:toW(P,add(S.head,rot(6*P.hs,-36*P.hs,S.ha))),S};
};
function shade(hex,k){const n=parseInt(hex.slice(1),16);const r=(n>>16)*k|0,g=((n>>8)&255)*k|0,b=(n&255)*k|0;return `rgb(${r},${g},${b})`;}
M.shade=shade;
// cast shadow-less: manuscripts have no cast shadows. (intentional)

// ================= MARGINALIA =================
// snail: o.laugh 0..1, o.hide 0..1 (into shell), o.crawl phase, o.shell colour
M.snail=function(c,x,y,s,f,t,o={}){
  const lg=o.laugh||0,hide=o.hide||0,cr=o.crawl==null?t*3:o.crawl;
  const bob=lg?Math.abs(sin(t*18))*6*lg:0;
  c.save();c.translate(x,y);c.scale(s*f,s);
  const st=sin(cr)*.06;
  // body (foot)
  const ext=1-hide;
  c.beginPath();c.moveTo(-46,0);c.quadraticCurveTo(-50,-8,-30,-8);c.lineTo(20*ext,-8);
  c.quadraticCurveTo(44*ext,-12-bob,46*ext,-34-bob);c.quadraticCurveTo(58*ext,-40-bob,62*ext,-26-bob);c.quadraticCurveTo(66*ext,-6,46*ext*(1+st),0);c.closePath();
  c.fillStyle='#cfc2a4';c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
  // eye stalks
  if(ext>.2){for(const [bx,ph] of [[52,0],[58,1.7]]){const wav=sin(t*(lg?14:3)+ph)*(lg?.5:.2);const L=(30+(o.stalk||0))*ext;const ex=bx*ext+sin(-.3+wav+(o.look||0))*L,ey=-34-bob-cos(.3+wav)*L;
    c.beginPath();c.moveTo(bx*ext,-34-bob);c.quadraticCurveTo(bx*ext+4,-34-bob-L*.6,ex,ey);c.lineWidth=2.4;c.stroke();
    c.beginPath();c.arc(ex,ey,4.5,0,TAU);c.fillStyle='#fbf6ea';c.fill();c.stroke();c.beginPath();c.arc(ex+1.5,ey,2.2,0,TAU);c.fillStyle=C.ink;c.fill();}
   // mouth
   c.beginPath();if(lg>.1){c.ellipse(60*ext,-20-bob,5,3+lg*4,0,0,TAU);c.fillStyle='#5a1e14';c.fill();c.lineWidth=1.8;c.stroke();}else{c.moveTo(56*ext,-20);c.quadraticCurveTo(60*ext,-17,64*ext,-21);c.lineWidth=1.8;c.stroke();}}
  // shell
  const sc=o.shell||'gold';
  c.beginPath();c.arc(-6,-34,32,0,TAU);
  if(sc==='gold')c.fillStyle=M.gold(c,-38,-66,26,-2,t,x*.003);else c.fillStyle=sc;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();for(let i=0;i<=40;i++){const a=i*.42+.6,r=30*(1-i/44);const px=-6+cos(a)*r,py=-34+sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py);}c.lineWidth=2.4;c.stroke();
  c.restore();
};
// rabbit with a sword. o: sword angle (rad, 0 = up), hop 0..1, ear, arm
M.rabbit=function(c,x,y,s,f,t,o={}){
  const hop=o.hop||0;c.save();c.translate(x,y-hop*40);c.scale(s*f,s*(1+hop*.08));
  // feet
  c.beginPath();c.ellipse(-6,-4,22,8,0,0,TAU);c.fillStyle=C.white;c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
  // body
  c.beginPath();c.ellipse(-4,-38,24,34,-.1,0,TAU);c.fill();c.stroke();
  // tail
  c.beginPath();c.arc(-28,-22,9,0,TAU);c.fill();c.stroke();
  // ears
  const ea=(o.ear||0)+sin(t*2.2)*.05;
  for(const [ex,ph] of [[-2,0],[10,.3]]){c.save();c.translate(ex,-92);c.rotate(-.15+ph*.6+ea);c.beginPath();c.ellipse(0,-26,7,26,0,0,TAU);c.fillStyle=C.white;c.fill();c.stroke();c.beginPath();c.ellipse(0,-24,3,18,0,0,TAU);c.fillStyle=C.rose;c.fill();c.restore();}
  // head
  c.beginPath();c.ellipse(6,-84,18,15,.2,0,TAU);c.fillStyle=C.white;c.fill();c.stroke();
  c.beginPath();c.arc(12,-88,2.8,0,TAU);c.fillStyle=C.verm;c.fill(); // killer red eye
  c.beginPath();c.arc(22,-80,2,0,TAU);c.fillStyle=C.rose;c.fill();
  c.beginPath();c.moveTo(18,-75);c.lineTo(24,-74);c.lineWidth=1.6;c.stroke();
  // sword in paw
  const sa=o.sword==null?0:o.sword;c.save();c.translate(16,-44);c.rotate(sa);if(o.prop){o.prop(c,t);}else{
  c.beginPath();c.moveTo(-3,0);c.lineTo(-3,-58);c.lineTo(0,-66);c.lineTo(3,-58);c.lineTo(3,0);c.closePath();c.fillStyle='#e8e6e0';c.fill();c.lineWidth=2;c.stroke();
  c.beginPath();c.rect(-11,0,22,5);c.fillStyle=M.gold(c,-11,0,11,5,t,1);c.fill();c.stroke();c.beginPath();c.rect(-2.5,5,5,12);c.fillStyle=C.brown;c.fill();c.stroke();}
  c.restore();
  c.beginPath();c.ellipse(14,-42,7,6,0,0,TAU);c.fillStyle=C.white;c.fill();c.lineWidth=2.2;c.stroke();
  c.restore();
};
// judgmental monk peeking over a bar. o: side (pupils -1..1), shake, brow, mouth, nod, candle
M.monk=function(c,x,y,s,f,t,o={}){
  c.save();c.translate(x,y);c.scale(s*f,s);
  const sh=o.shake?sin(t*14)*.18*o.shake:0, nod=o.nod?sin(t*9)*.08*o.nod:0;
  // hood & shoulders (brown habit)
  c.beginPath();c.moveTo(-58,30);c.quadraticCurveTo(-56,-18,-30,-30);c.lineTo(30,-30);c.quadraticCurveTo(56,-18,58,30);c.closePath();c.fillStyle=C.brown;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(-34,-26);c.quadraticCurveTo(0,0,34,-26);c.lineWidth=2;c.strokeStyle=C.brownD;c.stroke();
  c.save();c.translate(0,-36);c.rotate(sh+nod*0);c.translate(0,nod*30);
  // head
  c.beginPath();c.ellipse(0,-30,26,31,0,0,TAU);c.fillStyle=C.skin;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  // tonsure ring of hair
  c.beginPath();c.ellipse(0,-40,27,22,0,PI*.92,PI*2.08);c.lineWidth=9;c.strokeStyle=C.brownD;c.stroke();
  c.beginPath();c.ellipse(0,-30,26,31,0,0,TAU);c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  // half-lidded side-eye
  const sd=o.side==null?1:o.side;
  for(const ex of[-10,10]){c.beginPath();c.ellipse(ex,-28,6.5,4,0,0,TAU);c.fillStyle='#fbf6ea';c.fill();c.lineWidth=2;c.stroke();
    c.beginPath();c.arc(ex+sd*3.5,-27,2.6,0,TAU);c.fillStyle=C.ink;c.fill();
    c.beginPath();c.rect(ex-7,-34,14,4.5*(o.lid==null?1:o.lid));c.fillStyle=C.skin;c.fill();
    c.beginPath();c.moveTo(ex-7,-34+4.5*(o.lid==null?1:o.lid));c.lineTo(ex+7,-34+4.5*(o.lid==null?1:o.lid));c.lineWidth=2.2;c.stroke();}
  const b=(o.brow||0);c.beginPath();c.moveTo(-17,-40-b*3);c.lineTo(-4,-38+b*2);c.moveTo(4,-38+b*2);c.lineTo(17,-40-b*3);c.lineWidth=2.4;c.stroke();
  c.beginPath();c.moveTo(0,-24);c.lineTo(3,-16);c.lineTo(-1,-15);c.lineWidth=1.8;c.stroke();
  const mo=o.mouth||0;c.beginPath();c.moveTo(-8,-6-mo*2);c.quadraticCurveTo(0,-6+mo*4,8,-6-mo*2);c.lineWidth=2.4;c.stroke();
  c.restore();
  // hands gripping the bar
  if(o.hands!==false)for(const hx of[-40,40]){c.beginPath();c.roundRect(hx-11,20,22,18,7);c.fillStyle=C.skin;c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();c.beginPath();c.moveTo(hx-4,22);c.lineTo(hx-4,34);c.moveTo(hx+3,22);c.lineTo(hx+3,34);c.lineWidth=1.4;c.stroke();}
  c.restore();
};
// rooster-less sun with a face
M.sun=function(c,x,y,R,t,o={}){
  c.save();c.translate(x,y);
  c.beginPath();for(let i=0;i<32;i++){const a=i/32*TAU+t*.15;const r=i%2?R*1.18:R*1.48+sin(t*3+i)*R*.04;c.lineTo(cos(a)*r,sin(a)*r);}c.closePath();
  c.fillStyle=M.gold(c,-R*1.5,-R*1.5,R*1.5,R*1.5,t,2);c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle=C.verm;c.fill();c.stroke();
  c.beginPath();c.arc(0,0,R*.86,0,TAU);c.fillStyle=M.gold(c,-R,-R,R,R,t,.5);c.fill();c.lineWidth=2;c.stroke();
  // smug face
  c.strokeStyle=C.ink;c.lineWidth=R*.05;
  const lid=o.lid==null?.45:o.lid;
  for(const ex of[-R*.32,R*.32]){c.beginPath();c.ellipse(ex,-R*.12,R*.15,R*.09,0,0,TAU);c.fillStyle='#fbf6ea';c.fill();c.stroke();c.beginPath();c.arc(ex+(o.look||0)*R*.07,-R*.11,R*.055,0,TAU);c.fillStyle=C.ink;c.fill();
    c.beginPath();c.rect(ex-R*.16,-R*.22,R*.32,R*.18*lid);c.fillStyle=C.goldL;c.fill();c.beginPath();c.moveTo(ex-R*.16,-R*.22+R*.18*lid);c.lineTo(ex+R*.16,-R*.22+R*.18*lid);c.stroke();}
  c.beginPath();c.moveTo(0,-R*.05);c.lineTo(R*.06,R*.16);c.lineTo(-R*.04,R*.18);c.stroke();
  c.beginPath();c.moveTo(-R*.24,R*.36);c.quadraticCurveTo(0,R*(.36+(o.smile||.2)),R*.24,R*.36);c.stroke();
  c.beginPath();c.arc(-R*.5,R*.2,R*.1,0,TAU);c.arc(R*.5,R*.2,R*.1,0,TAU);c.fillStyle='rgba(214,70,50,.35)';c.fill();
  c.restore();
};

// ================= ANGEL & DEMON =================
function wing(c,cols,flap,dir,bat){
  c.save();c.rotate(dir*(-.15+flap));
  if(bat){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(dir*40,-90,dir*120,-110);c.quadraticCurveTo(dir*110,-70,dir*124,-40);c.quadraticCurveTo(dir*96,-44,dir*92,-10);c.quadraticCurveTo(dir*66,-26,dir*56,8);c.quadraticCurveTo(dir*30,-8,0,10);c.closePath();
    c.fillStyle=cols[0];c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();c.moveTo(0,0);c.lineTo(dir*120,-110);c.moveTo(dir*20,-10);c.lineTo(dir*124,-40);c.moveTo(dir*14,0);c.lineTo(dir*92,-10);c.lineWidth=2;c.stroke();}
  else{ // tall gothic wing: three feather tiers, tip up and back
    for(let k=0;k<3;k++){const sc=1-k*.25;c.save();c.scale(sc,sc);
      c.beginPath();c.moveTo(0,10);c.bezierCurveTo(dir*20,-60,dir*40,-150,dir*70,-200);c.bezierCurveTo(dir*96,-150,dir*104,-70,dir*84,10);
      const n=5;for(let i=0;i<n;i++){const x0=dir*(84-i*84/n),x1=dir*(84-(i+1)*84/n);c.quadraticCurveTo((x0+x1)/2,46-i*4,x1,10+(i==n-1?0:4));}
      c.closePath();c.fillStyle=cols[k];c.fill();c.lineWidth=2.8/sc;c.strokeStyle=C.ink;c.stroke();
      c.beginPath();for(let i=1;i<5;i++){c.moveTo(dir*(84-i*17),18);c.quadraticCurveTo(dir*(80-i*12),-50,dir*(70-i*4),-150+i*20);}c.lineWidth=1.4/sc;c.strokeStyle='rgba(255,250,235,.45)';c.stroke();
      c.restore();}}
  c.restore();
}
// angel: o.pull 0..1 (arms reach toward pull point), returns hand pos (world)
M.angel=function(c,x,y,s,f,t,o={}){
  c.save();c.translate(x,y+sin(t*2.4)*8);c.scale(s*f,s);
  const fl=sin(t*6)*.16;
  c.save();c.translate(-10,-104);wing(c,[C.verm,C.green,C.lapis],fl,-1);c.restore();c.save();c.translate(14,-104);wing(c,[C.verm,C.green,C.lapis],-fl,1);c.restore();
  // robe
  c.beginPath();c.moveTo(-26,-120);c.quadraticCurveTo(-46,-40,-58,40);for(let i=0;i<=6;i++){c.lineTo(-58+i*20,40+(i%2?8:0)+sin(t*3+i)*3);}c.quadraticCurveTo(50,-40,28,-120);c.closePath();
  c.fillStyle=C.white;c.fill();c.lineWidth=3.4;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();for(let i=0;i<4;i++){c.moveTo(-14+i*10,-90);c.quadraticCurveTo(-22+i*14,-20,-36+i*24,38);}c.lineWidth=1.8;c.strokeStyle='rgba(120,90,90,.6)';c.stroke();
  // rose mantle
  c.beginPath();c.moveTo(-28,-118);c.quadraticCurveTo(-40,-60,-30,0);c.quadraticCurveTo(-10,-30,10,-60);c.quadraticCurveTo(20,-100,28,-118);c.closePath();c.fillStyle=C.rose;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  // halo
  c.beginPath();c.arc(4,-172,40,0,TAU);c.fillStyle=M.gold(c,-36,-212,44,-132,t,.8);c.fill();c.lineWidth=3;c.stroke();
  c.beginPath();c.arc(4,-172,33,0,TAU);c.lineWidth=1.4;c.strokeStyle='rgba(90,55,10,.7)';c.stroke();
  for(let i=0;i<16;i++){const a=i/16*TAU;c.beginPath();c.arc(4+cos(a)*36.5,-172+sin(a)*36.5,1.6,0,TAU);c.fillStyle='rgba(90,55,10,.6)';c.fill();}
  // head
  c.beginPath();c.ellipse(6,-162,22,26,0,0,TAU);c.fillStyle=C.skin;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  // golden curls
  c.beginPath();c.moveTo(-18,-150);c.quadraticCurveTo(-24,-190,6,-190);c.quadraticCurveTo(32,-190,28,-160);c.quadraticCurveTo(20,-178,6,-176);c.quadraticCurveTo(-8,-176,-10,-150);c.closePath();c.fillStyle=C.goldL;c.fill();c.lineWidth=2.6;c.stroke();
  for(let i=0;i<3;i++)M.curl(c,-14,-158+i*9,5,0,1,1.6);
  // serene deadpan face
  const sd=o.side==null?.4:o.side;
  for(const ex of[-2,14]){c.beginPath();c.moveTo(ex-5,-162);c.quadraticCurveTo(ex,-166,ex+5,-162);c.quadraticCurveTo(ex,-159,ex-5,-162);c.fillStyle='#fbf6ea';c.fill();c.lineWidth=1.8;c.stroke();c.beginPath();c.arc(ex+sd*2,-162.5,1.8,0,TAU);c.fillStyle=C.ink;c.fill();}
  c.beginPath();c.moveTo(1,-148);c.quadraticCurveTo(6,-145+(o.smile||0)*3,11,-148);c.lineWidth=2;c.stroke();
  c.beginPath();c.arc(-4,-152,4.5,0,TAU);c.arc(18,-152,4,0,TAU);c.fillStyle='rgba(214,70,50,.3)';c.fill();
  
  // arms
  const pa=o.arm==null?.6:o.arm;
  const sh=[18,-112],el=[18+sin(pa)*48,-112+cos(pa)*48],wr=[el[0]+sin(pa+.3)*44,el[1]+cos(pa+.3)*44];
  M.tube(c,[sh,el,wr],18,C.white,3.5);
  c.beginPath();c.arc(wr[0],wr[1],10,0,TAU);c.fillStyle=C.skin;c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
  if(o.trumpet){c.save();c.translate(wr[0],wr[1]);c.rotate(-.5);c.beginPath();c.moveTo(-6,-4);c.lineTo(150,-8);c.lineTo(190,-34);c.lineTo(190,26);c.lineTo(150,6);c.lineTo(-6,6);c.closePath();c.fillStyle=M.gold(c,-6,-34,190,26,t,1.1);c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();c.restore();}
  const m=c.getTransform();c.restore();
  return {hand:[x+wr[0]*s*f,y+sin(t*2.4)*8+wr[1]*s]};
};
M.demon=function(c,x,y,s,f,t,o={}){
  c.save();c.translate(x,y+sin(t*3.1+1)*9);c.scale(s*f,s);
  const fl=sin(t*9)*.2;
  c.save();c.translate(-8,-96);wing(c,[C.purple],fl,-1,true);c.restore();
  // tail
  c.beginPath();c.moveTo(-20,-10);c.bezierCurveTo(-90,20,-60,-80,-110,-70+sin(t*4)*10);c.lineWidth=6;c.strokeStyle=C.ink;c.lineCap='round';c.stroke();c.lineWidth=3;c.strokeStyle=C.green;c.stroke();
  c.save();c.translate(-110,-70+sin(t*4)*10);c.beginPath();c.moveTo(0,-12);c.lineTo(-16,2);c.lineTo(0,12);c.lineTo(-4,0);c.closePath();c.fillStyle=C.verm;c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();c.restore();
  // legs (goat-ish)
  M.tube(c,[[-12,-6],[-22,24],[-10,52]],14,C.greenD,3.5);M.tube(c,[[12,-6],[20,26],[12,54]],14,C.green,3.5);
  for(const hx of[-10,12]){c.beginPath();c.moveTo(hx-9,52);c.lineTo(hx+11,52);c.lineTo(hx+6,62);c.lineTo(hx-7,62);c.closePath();c.fillStyle=C.ink;c.fill();}
  // pot belly body
  c.beginPath();c.ellipse(0,-50,40,52,0,0,TAU);c.fillStyle=C.green;c.fill();c.lineWidth=3.4;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.ellipse(8,-42,24,34,0,0,TAU);c.fillStyle=C.verm;c.fill();c.lineWidth=2.4;c.stroke();
  c.beginPath();for(let i=0;i<4;i++){c.moveTo(-8,-62+i*14);c.quadraticCurveTo(8,-56+i*14,24,-62+i*14);}c.lineWidth=1.6;c.strokeStyle=C.vermD;c.stroke();
  // second face on the belly (classic grylle!)
  c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.arc(0,-50,3,0,TAU);c.arc(16,-50,3,0,TAU);c.fillStyle=C.ink;c.fill();c.beginPath();c.moveTo(-2,-34);c.quadraticCurveTo(8,-26,18,-34);c.stroke();
  // head
  c.save();c.translate(6,-118);c.rotate(o.tilt||0);
  for(const hx of[-1,1]){c.beginPath();c.moveTo(hx*14,-18);c.quadraticCurveTo(hx*34,-40,hx*26,-62);c.quadraticCurveTo(hx*22,-38,hx*4,-24);c.closePath();c.fillStyle=C.white;c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();}
  c.beginPath();c.ellipse(0,0,30,27,0,0,TAU);c.fillStyle=C.green;c.fill();c.lineWidth=3.2;c.stroke();
  // pointy ears
  for(const hx of[-1,1]){c.beginPath();c.moveTo(hx*26,-8);c.lineTo(hx*46,-18);c.lineTo(hx*28,6);c.closePath();c.fillStyle=C.green;c.fill();c.stroke();}
  // eyes: yellow, mean
  const sd=o.side==null?-.4:o.side;
  for(const ex of[-11,11]){c.beginPath();c.ellipse(ex,-6,7,6,0,0,TAU);c.fillStyle=C.goldL;c.fill();c.lineWidth=2;c.stroke();c.beginPath();c.ellipse(ex+sd*2.5,-5,1.8,4.2,0,0,TAU);c.fillStyle=C.ink;c.fill();}
  c.beginPath();c.moveTo(-18,-16);c.lineTo(-4,-10);c.moveTo(18,-16);c.lineTo(4,-10);c.lineWidth=2.8;c.stroke();
  // grin with teeth
  const g=o.grin==null?1:o.grin;
  c.beginPath();c.moveTo(-18,6);c.quadraticCurveTo(0,6+18*g,18,6);c.quadraticCurveTo(0,10,-18,6);c.closePath();c.fillStyle='#5a1e14';c.fill();c.lineWidth=2.2;c.stroke();
  c.beginPath();for(let i=0;i<5;i++){const tx=-12+i*6;c.moveTo(tx,7);c.lineTo(tx+3,7+5*g);c.lineTo(tx+6,7);}c.fillStyle=C.white;c.fill();c.lineWidth=1.2;c.stroke();
  c.restore();
  c.save();c.translate(-8,-96);wing(c,[M.shade(C.purple,.8)],-fl*.6,1,true);c.restore();
  // arm
  const pa=o.arm==null?.6:o.arm;
  const sh=[22,-84],el=[22+sin(pa)*40,-84+cos(pa)*40],wr=[el[0]+sin(pa+.3)*38,el[1]+cos(pa+.3)*38];
  M.tube(c,[sh,el,wr],14,C.green,3.5);
  c.beginPath();c.arc(wr[0],wr[1],9,0,TAU);c.fillStyle=C.green;c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(wr[0]+6,wr[1]-6+i*6);c.lineTo(wr[0]+14,wr[1]-4+i*6);c.lineWidth=2.4;c.stroke();}
  c.restore();
  return {hand:[x+wr[0]*s*f,y+sin(t*3.1+1)*9+wr[1]*s]};
};
// a rope between two points that sags with slack
M.rope=function(c,a,b,slack,t){
  const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+slack;
  c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(mx,my,b[0],b[1]);c.lineCap='round';c.lineWidth=11;c.strokeStyle=C.ink;c.stroke();c.lineWidth=6;c.strokeStyle=C.ochre;c.stroke();
  c.setLineDash([6,7]);c.lineWidth=6;c.strokeStyle=C.ochreD;c.lineDashOffset=-t*0;c.stroke();c.setLineDash([]);
};
})();
