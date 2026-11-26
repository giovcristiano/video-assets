// Rubber Hose 1930s: drawing library (palette, rig, gloves, faces, props, film)
(function(){
const C={paper:'#efe2c4',paper2:'#e3d1ab',light:'#d6c098',mid:'#b0956b',midD:'#87704f',dark:'#594530',deep:'#3a2c1e',
  night:'#2b2117',ink:'#1b130c',cream:'#f5ead2',white:'#fbf5e6',acc:'#b4513a',accL:'#cf8a68',accD:'#7e3626',glow:'#fff3cf'};
const BEAT=0.5, TAU=Math.PI*2;
const DECO='"Limelight", serif', SLAB='"Alfa Slab One", serif', POI='"Poiret One", sans-serif';
const L={C,BEAT,DECO,SLAB,POI};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,f)=>a+(b-a)*f;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
L.clamp=clamp; L.lerp=lerp; L.seg=seg;
const E={lin:x=>x,in:x=>x*x*x,out:x=>1-Math.pow(1-x,3),inOut:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
  s:x=>x*x*(3-2*x),
  back:x=>{const c=1.9,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)},
  backIn:x=>{const c=1.7;return (c+1)*x*x*x-c*x*x},
  el:x=>x===0?0:x===1?1:Math.pow(2,-9*x)*Math.sin((x*9-.75)*(2*Math.PI/3))+1,
  bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375}};
L.E=E;
const tw=(t,a,b,e='inOut')=>E[e](seg(t,a,b)); L.tw=tw;
// beat bob: 0 at the beat (contact), 1 mid-air (ballistic)
const bob=(t,ph=0)=>{const p=(((t+ph)/BEAT)%1+1)%1;return 4*p*(1-p)}; L.bob=bob;
const hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}; L.hash=hash;
const noise=(x,seed=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i+seed*57.3)*2-1,hash(i+1+seed*57.3)*2-1,u)}; L.noise=noise;
// scalar keyframes: [[t,v],[t,v,'ease'],...]
L.kf=(t,keys)=>{if(t<=keys[0][0])return keys[0][1];for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];if(t<b[0]){const f=E[b[2]||'inOut'](seg(t,a[0],b[0]));return lerp(a[1],b[1],f)}}return keys[keys.length-1][1]};

// ---------------- pose system ----------------
const DEF={x:960,y:930,s:1,dir:1,sq:1,lean:0,hy:0,head:0,lx:0,ly:0,close:0,happy:0,eyeS:1,lid:0,lidA:0,
  mc:.8,mo:.35,mw:1,teeth:0,wob:0,fx:0,aL:[-92,-150,.25],aR:[92,-150,-.25],hL:'open',hR:'open',rL:0,rR:0,absL:0,absR:0,
  frontL:0,frontR:0,pinL:0,pinR:0,fL:[-48,0,.12],fR:[48,0,-.12],hat:0,hatR:0,hatOn:1,bounce:1,bph:0,run:0,legs:1,flexL:0,flexR:0,
  sweat:0,blinkSeed:1,shadow:1,glow:0,tired:0,blush:0,stretchX:1,dust:0};
L.DEF=DEF;
function mixv(a,b,f){if(typeof a==='number'&&typeof b==='number')return lerp(a,b,f);
  if(Array.isArray(a)&&Array.isArray(b))return a.map((v,i)=>mixv(v,b[i],f));return f<.5?a:b}
function full(p){return Object.assign({},DEF,p)}
L.full=full;
L.mixPose=(a,b,f)=>{const o={};const A=full(a),B=full(b);for(const k in A)o[k]=mixv(A[k],B[k],f);for(const k in B)if(!(k in A))o[k]=f<.5?undefined:B[k];return o};
// pose keys: [[t,pose],[t,pose,'ease'],...]
L.K=(t,keys)=>{if(t<=keys[0][0])return full(keys[0][1]);for(let i=0;i<keys.length-1;i++){const a=keys[i],b=keys[i+1];
  if(t<b[0]){const f=E[b[2]||'inOut'](seg(t,a[0],b[0]));return L.mixPose(a[1],b[1],f)}}return full(keys[keys.length-1][1])};

// ---------------- primitives ----------------
function ell(ctx,x,y,rx,ry,r=0){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,TAU)}
L.ell=ell;
function rrect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
L.rrect=rrect;
// rubber hose limb: quadratic from p0 to p1; returns end tangent angle
function hoseGeom(x0,y0,x1,y1,bend){const mx=(x0+x1)/2,my=(y0+y1)/2,dx=x1-x0,dy=y1-y0,Ln=Math.hypot(dx,dy)||1;
  const nx=-dy/Ln,ny=dx/Ln;const cx=mx+nx*bend*Ln,cy=my+ny*bend*Ln;return {cx,cy,ang:Math.atan2(y1-cy,x1-cx),ang0:Math.atan2(cy-y0,cx-x0),len:Ln}}
function hose(ctx,x0,y0,x1,y1,bend,w,col){const g=hoseGeom(x0,y0,x1,y1,bend);ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(g.cx,g.cy,x1,y1);
  ctx.lineWidth=w;ctx.lineCap='round';ctx.strokeStyle=col||C.ink;ctx.stroke();return g}
L.hose=hose; L.hoseGeom=hoseGeom;

// ---------------- gloves ----------------
const GL={
 open:[['e',8,0,11,20],['e',34,0,22,20],['c',44,-12,70,-28,8],['c',49,0,80,-3,8.5],['c',45,12,72,22,8],['c',28,-13,36,-40,8]],
 palm:[['e',8,0,11,20],['e',34,0,22,21],['c',46,-13,78,-17,8],['c',49,-1,83,-1,8.5],['c',46,12,78,15,8],['c',28,-15,34,-42,8]],
 fist:[['e',8,0,11,20],['e',33,0,22,21],['e',50,-11,11,9],['e',54,1,11,9],['e',50,13,11,9],['c',30,-15,48,-8,7]],
 point:[['e',8,0,11,20],['e',32,0,21,19],['c',42,-6,86,-9,8],['e',50,8,12,11],['c',30,-13,46,-18,7]],
 thumb:[['e',8,0,11,20],['e',33,0,22,21],['e',50,-9,10,9],['e',53,3,10,9],['e',50,14,10,8],['c',30,-14,30,-48,8.5]],
 grip:[['e',8,0,11,20],['e',33,0,22,21],['e',52,-12,10,8.5],['e',56,0,10,8.5],['e',52,12,10,8.5],['c',32,-17,50,-22,7]],
};
const KN={fist:[[50,-11,11,9],[54,1,11,9],[50,13,11,9]],thumb:[[50,-9,10,9],[53,3,10,9],[50,14,10,8]],grip:[[52,-12,10,8.5],[56,0,10,8.5],[52,12,10,8.5]],point:[[50,8,12,11]]};
function primPath(ctx,p,grow){if(p[0]==='e'){ell(ctx,p[1],p[2],p[3]+grow,p[4]+grow);ctx.fill()}
  else{ctx.beginPath();ctx.moveTo(p[1],p[2]);ctx.lineTo(p[3],p[4]);ctx.lineWidth=(p[5]+grow)*2;ctx.lineCap='round';ctx.stroke()}}
function glove(ctx,x,y,ang,shape,mir,sc=1,alpha=1){const P=GL[shape]||GL.open;ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(sc,sc*mir);
  if(alpha<1)ctx.globalAlpha*=alpha;
  ctx.fillStyle=C.ink;ctx.strokeStyle=C.ink;for(const p of P)primPath(ctx,p,5);
  ctx.fillStyle=C.white;ctx.strokeStyle=C.white;for(const p of P)primPath(ctx,p,0);
  ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.lineCap='round';
  // cuff rolls
  ctx.beginPath();ctx.moveTo(14,-16);ctx.quadraticCurveTo(19,0,14,16);ctx.stroke();
  ctx.beginPath();ctx.moveTo(4,-17);ctx.quadraticCurveTo(9,0,4,17);ctx.stroke();
  if(shape==='open'||shape==='palm'){ctx.lineWidth=2.6;for(const k of [-7,0,7]){ctx.beginPath();ctx.moveTo(26,k*1.1);ctx.lineTo(40,k*1.4);ctx.stroke()}}
  if(KN[shape]){ctx.lineWidth=3;for(const k of KN[shape]){ctx.beginPath();ctx.ellipse(k[0],k[1],k[2],k[3],0,-1.9,1.9);ctx.stroke()}}
  ctx.restore()}
L.glove=glove;

// ---------------- eyes / mouths ----------------
// pie-cut eye; bg = colour of the surface behind (for the cut and lids)
function eye(ctx,x,y,rx,ry,o){const bg=o.bg||C.cream;const cl=clamp(o.close||0);
  if((o.happy||0)>.5){ctx.beginPath();ctx.moveTo(x-rx*1.1,y+ry*.25);ctx.quadraticCurveTo(x,y-ry*1.1,x+rx*1.1,y+ry*.25);ctx.lineWidth=Math.max(3,rx*.45);ctx.lineCap='round';ctx.strokeStyle=C.ink;ctx.stroke();return}
  const ryy=ry*(1-cl*.92);
  if(ryy<ry*.16){ctx.beginPath();ctx.moveTo(x-rx*1.1,y+ry*.1);ctx.quadraticCurveTo(x,y+ry*.35,x+rx*1.1,y+ry*.1);ctx.lineWidth=Math.max(3,rx*.4);ctx.lineCap='round';ctx.strokeStyle=C.ink;ctx.stroke();return}
  const yy=y+(ry-ryy)*.7;
  ctx.save();ell(ctx,x,yy,rx,ryy);ctx.fillStyle=C.ink;ctx.fill();ctx.clip();
  // pie cut wedge
  const a=-1.05+(o.cutA||0),sp=.42,ax=x+rx*.12,ay=yy-ryy*.18,R=ry*3;
  ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ax+Math.cos(a-sp)*R,ay+Math.sin(a-sp)*R);ctx.lineTo(ax+Math.cos(a+sp)*R,ay+Math.sin(a+sp)*R);ctx.closePath();ctx.fillStyle=bg;ctx.fill();
  ctx.restore();
  // lid (brow substitute): lid 0..1 covers top; lidA tilts (+ angry inner-down, - sad outer-down); side -1 left eye, 1 right eye
  const lid=o.lid||0;if(lid>0.02){const s=o.side||1,tilt=(o.lidA||0)*s*-1;const ly=yy-ryy+lid*ryy*1.3;
    ctx.save();ell(ctx,x,yy,rx+3,ryy+3);ctx.clip();ctx.beginPath();ctx.moveTo(x-rx*2,ly-tilt*rx*2-ry*3);ctx.lineTo(x+rx*2,ly+tilt*rx*2-ry*3);ctx.lineTo(x+rx*2,ly+tilt*rx*2);ctx.lineTo(x-rx*2,ly-tilt*rx*2);ctx.closePath();ctx.fillStyle=bg;ctx.fill();ctx.restore();
    ctx.beginPath();ctx.moveTo(x-rx*1.25,ly-tilt*rx*1.25);ctx.lineTo(x+rx*1.25,ly+tilt*rx*1.25);ctx.lineWidth=Math.max(3,rx*.38);ctx.lineCap='round';ctx.strokeStyle=C.ink;ctx.stroke()}
}
L.eye=eye;
// mouth: c curve (-1 frown..1 smile), mo openness 0..1
function mouth(ctx,cx,cy,w,c,mo,o={}){const k=w/46;const lx=cx-w,rx=cx+w,ey=cy-c*14*k;const uy=cy+c*16*k;
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=C.ink;
  if(o.wob){ctx.beginPath();const n=6;for(let i=0;i<=n;i++){const x=lerp(lx,rx,i/n);const y=cy+(i%2?6:-6)*k*o.wob-c*8*k*Math.sin(Math.PI*i/n)*-1;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.lineWidth=5*k;ctx.stroke();return}
  if(mo<.06){ctx.beginPath();ctx.moveTo(lx,ey);ctx.quadraticCurveTo(cx,cy+c*30*k,rx,ey);ctx.lineWidth=5.5*k;ctx.stroke();
    if(c>.3){for(const s of[-1,1]){const x=s<0?lx:rx;ctx.beginPath();ctx.moveTo(x-s*2*k,ey-9*k);ctx.lineTo(x+s*4*k,ey+5*k);ctx.lineWidth=4*k;ctx.stroke()}}
    if(o.teeth){}return}
  const dy=uy+mo*62*k+Math.max(0,c)*18*k;
  ctx.save();ctx.beginPath();ctx.moveTo(lx,ey);ctx.quadraticCurveTo(cx,uy,rx,ey);ctx.quadraticCurveTo(cx,dy+(c<0?mo*14*k:0),lx,ey);ctx.closePath();
  ctx.fillStyle=C.ink;ctx.fill();ctx.save();ctx.clip();
  ell(ctx,cx+4*k,dy-4*k,w*.55,22*k*Math.min(1,mo*2+.3));ctx.fillStyle=C.accL;ctx.fill();
  if(o.teeth||mo>.25){ctx.fillStyle=C.white;ctx.beginPath();ctx.moveTo(lx,ey);ctx.quadraticCurveTo(cx,uy,rx,ey);ctx.lineTo(rx,ey+13*k);ctx.quadraticCurveTo(cx,uy+13*k,lx,ey+13*k);ctx.closePath();ctx.fill();
    if(o.teeth&&mo<.3){ctx.fillRect(lx,ey,w*2,80*k);ctx.strokeStyle=C.ink;ctx.lineWidth=2.5*k;for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(cx+i*w*.32,cy-30*k);ctx.lineTo(cx+i*w*.32,cy+60*k);ctx.stroke()}
      ctx.beginPath();ctx.moveTo(lx,(ey+dy)/2+2*k);ctx.quadraticCurveTo(cx,(uy+dy)/2+4*k,rx,(ey+dy)/2+2*k);ctx.stroke()}}
  ctx.restore();ctx.lineWidth=5*k;ctx.stroke();ctx.restore();
  if(c>.3){for(const s of[-1,1]){const x=s<0?lx:rx;ctx.beginPath();ctx.moveTo(x-s*1*k,ey-10*k);ctx.lineTo(x+s*5*k,ey+6*k);ctx.lineWidth=4*k;ctx.strokeStyle=C.ink;ctx.stroke()}}
}
L.mouth=mouth;
// generic object face. f:{lx,ly,close,happy,c,mo,lid,lidA,teeth,bg,gap,eyeS,wob}
L.face=function(ctx,x,y,sc,f={},t=0,seed=0){const bg=f.bg||C.cream;const g=(f.gap||30)*sc,es=f.eyeS||1;
  const bl=(f.close!=null?f.close:0)+(f.noblink?0:H.blink(t,seed));
  for(const s of[-1,1])eye(ctx,x+s*g+(f.lx||0)*7*sc,y+(f.ly||0)*6*sc,11*sc*es,20*sc*es,{bg,close:Math.min(1,bl),happy:f.happy,lid:f.lid,lidA:f.lidA,side:s});
  mouth(ctx,x+(f.lx||0)*5*sc,y+(f.my||36)*sc,(f.mw||30)*sc,f.c!=null?f.c:.8,f.mo!=null?f.mo:.2,{teeth:f.teeth,wob:f.wob})};

// ---------------- the character: "Pip" ----------------
function geom(P,t){const b=bob(t,P.bph)*P.bounce;const lift=b*16;const hipY=-140+P.hy-lift;
  const cs=Math.cos(P.lean),sn=Math.sin(P.lean);
  const R=(x,y)=>{const dx=x,dy=y-hipY;return [dx*cs-dy*sn,hipY+dx*sn+dy*cs]};
  const sh={L:R(-58,hipY-128),R:R(58,hipY-128)};
  const hand=(a,pin)=>{const r=R(a[0],a[1]+(hipY+140)*.85);return [lerp(r[0],a[0],pin),lerp(r[1],a[1],pin)]};
  return {b,lift,hipY,R,sh,wL:hand(P.aL,P.pinL),wR:hand(P.aR,P.pinR),neck:R(0,hipY-160)}}
L.geom=geom;
function sweatDrops(ctx,x,y,n,t){for(let i=0;i<n;i++){const p=((t*1.6+i*.37)%1);const sx=x+(i%2?1:-1)*(30+i*14),sy=y+p*40;ctx.save();ctx.globalAlpha=1-p*.6;
  ctx.beginPath();ctx.moveTo(sx,sy-16);ctx.quadraticCurveTo(sx+10,sy,sx,sy+6);ctx.quadraticCurveTo(sx-10,sy,sx,sy-16);ctx.fillStyle=C.white;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke();ctx.restore()}}
L.sweatDrops=sweatDrops;
function hat(ctx,x,y,r,sc){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(sc,sc);
  ctx.fillStyle=C.ink;ell(ctx,0,-2,74,13);ctx.fill();
  ctx.beginPath();ctx.moveTo(-46,-4);ctx.bezierCurveTo(-50,-70,50,-70,46,-4);ctx.closePath();ctx.fill();
  ctx.fillStyle=C.midD;ctx.beginPath();ctx.moveTo(-47,-6);ctx.lineTo(47,-6);ctx.lineTo(46,-20);ctx.lineTo(-46,-20);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C.mid;ctx.lineWidth=4;ctx.beginPath();ctx.arc(-6,-34,22,-2.6,-1.7);ctx.stroke();ctx.restore()}
L.hat=hat;
function shoe(ctx,x,y,side,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.fillStyle=C.ink;
  ell(ctx,side*18,-20,44,23);ctx.fill();ctx.fillStyle=C.ink;ctx.fillRect(-10,-26,20,10);
  ctx.strokeStyle=C.mid;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(side*28,-28,18,8,0,side>0?-2.6:-1.6,side>0?-1.4:-.5);ctx.stroke();ctx.restore()}
function drawArm(ctx,P,G,side,alpha=1,wOverride){const sh=side<0?G.sh.L:G.sh.R,w=wOverride||(side<0?G.wL:G.wR);const a=side<0?P.aL:P.aR;
  ctx.save();if(alpha<1)ctx.globalAlpha*=alpha;
  const g=hose(ctx,sh[0],sh[1],w[0],w[1],a[2],15);
  const flex=side<0?P.flexL:P.flexR;if(flex>0.01){const mx=(sh[0]+w[0])/2*.5+g.cx*.5,my=(sh[1]+w[1])/2*.5+g.cy*.5;ctx.fillStyle=C.ink;ell(ctx,mx,my-8*flex,26*flex+6,20*flex+6,g.ang0);ctx.fill()}
  ctx.restore();
  const ang=(side<0?P.absL:P.absR)?(side<0?P.rL:P.rR):g.ang+(side<0?P.rL:P.rR);
  const item=side<0?P.itemL:P.itemR;
  if(item&&alpha>=1){ctx.save();ctx.translate(w[0],w[1]);ctx.rotate(ang);item(ctx);ctx.restore()}
  glove(ctx,w[0],w[1],ang,side<0?P.hL:P.hR,side<0?1:-1,1,alpha);
  return {w,ang}}
function drawHead(ctx,P,G,t){const n=G.neck;ctx.save();ctx.translate(n[0],n[1]);ctx.rotate(P.lean+P.head);
  // follow-through on the head
  const b2=bob(t-.07,P.bph)*P.bounce;ctx.translate(0,(G.b-b2)*-7-88);
  const fx=P.fx;
  ctx.fillStyle=C.ink;ell(ctx,0,0,86,92);ctx.fill();
  ctx.save();ell(ctx,0,0,86,92);ctx.clip();
  ctx.fillStyle=C.cream;ctx.beginPath();ctx.arc(fx*22-29,-16,35,0,TAU);ctx.arc(fx*22+29,-16,35,0,TAU);ctx.fill();ell(ctx,fx*20,26,64,50);ctx.fill();
  ctx.restore();
  if(P.glow>0){ctx.save();ell(ctx,0,0,86,92);ctx.clip();const gr=ctx.createRadialGradient(fx*20+30,20,10,fx*20,10,140);gr.addColorStop(0,'rgba(255,245,215,'+(.2*P.glow)+')');gr.addColorStop(1,'rgba(255,245,215,0)');ctx.fillStyle=gr;ctx.fillRect(-100,-100,200,200);ctx.restore()}
  const bl=Math.min(1,P.close+H.blink(t,P.blinkSeed));const es=P.eyeS;
  for(const s of[-1,1]){eye(ctx,fx*26+s*27+P.lx*7,-20+P.ly*6,14*es,26*es,{bg:C.cream,close:bl,happy:P.happy,lid:P.lid,lidA:P.lidA,side:s});}
  if(P.tired>0){ctx.strokeStyle=C.midD;ctx.lineWidth=3;for(const s of[-1,1]){ctx.beginPath();ctx.arc(fx*26+s*27,6,13,.3,Math.PI-.3);ctx.stroke()}}
  if(P.blush>0){ctx.fillStyle='rgba(181,81,58,'+.35*P.blush+')';for(const s of[-1,1]){ell(ctx,fx*22+s*46,30,14,8);ctx.fill()}}
  ctx.fillStyle=C.ink;ell(ctx,fx*36,10,18,13);ctx.fill();ctx.fillStyle=C.cream;ell(ctx,fx*36-6,5,6,3.5,-.4);ctx.fill();
  mouth(ctx,fx*30,42,46*P.mw,P.mc,P.mo,{teeth:P.teeth,wob:P.wob});
  if(P.hatOn)hat(ctx,fx*6+4,-80-P.hat,-.12+P.hatR,1);
  if(P.sweat>0)sweatDrops(ctx,70,-40,Math.round(P.sweat*2),t);
  if(P.headExtra)P.headExtra(ctx);
  ctx.restore()}
function bowtie(ctx,G,P,t){const n=G.neck;ctx.save();ctx.translate(n[0],n[1]+6);ctx.rotate(P.lean+Math.sin(t*TAU/BEAT)*.08);
  ctx.fillStyle=C.acc;ctx.strokeStyle=C.ink;ctx.lineWidth=4;ctx.lineJoin='round';
  for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*34,-17);ctx.quadraticCurveTo(s*40,0,s*34,17);ctx.closePath();ctx.fill();ctx.stroke()}
  ell(ctx,0,0,9,10);ctx.fill();ctx.stroke();ctx.restore()}
function drawLegs(ctx,P,G,t,alpha=1){if(!P.legs)return;ctx.save();if(alpha<1)ctx.globalAlpha*=alpha;
  if(P.run>0.01){const cy=G.hipY+70;ctx.save();ctx.globalAlpha*=P.run;
    ctx.strokeStyle='rgba(27,19,12,.45)';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(10,cy+10,88,62,0,0,TAU);ctx.stroke();
    for(let i=0;i<5;i++){const a=t*30+i*TAU/5;const fx=Math.cos(a)*85+10,fy=cy+10+Math.sin(a)*58;ctx.save();ctx.globalAlpha*=i<2?.9:.35;
      hose(ctx,(i%2?1:-1)*20,G.hipY+5,fx,fy-14,(i%2?.25:-.25),15);shoe(ctx,fx,fy+8,Math.cos(a)>0?1:-1,Math.sin(a)*.4);ctx.restore()}
    ctx.restore();ctx.restore();if(P.run>.6)return;ctx.save();ctx.globalAlpha*=1-P.run}
  for(const s of[-1,1]){const f=s<0?P.fL:P.fR;const hx=s*32,hy=G.hipY+5;hose(ctx,hx,hy,f[0],f[1]-18,f[2],17);shoe(ctx,f[0],f[1],s,(f[3]||0))}
  ctx.restore()}
function drawTorso(ctx,P,G){ctx.save();ctx.translate(0,G.hipY);ctx.rotate(P.lean);
  ctx.fillStyle=C.ink;ell(ctx,0,-72,70,84);ctx.fill();
  ctx.save();ell(ctx,0,-72,70,84);ctx.clip();ctx.fillStyle=C.midD;ctx.fillRect(-80,-40,160,80);
  ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-80,-40);ctx.quadraticCurveTo(0,-32,80,-40);ctx.stroke();ctx.restore();
  ctx.fillStyle=C.white;ctx.strokeStyle=C.ink;ctx.lineWidth=4;for(const s of[-1,1]){ell(ctx,s*30,-22,11,12);ctx.fill();ctx.stroke()}
  ctx.restore()}
// draw Pip. prev = pose at t-1/30 for smears
L.pip=function(ctx,P,t,prev){P=full(P);const G=geom(P,t);let Gp=null;if(prev){prev=full(prev);Gp=geom(prev,t-1/30)}
  ctx.save();ctx.translate(P.x,P.y);ctx.scale(P.s*P.dir,P.s);
  if(P.shadow){ctx.fillStyle='rgba(43,28,14,.22)';ell(ctx,0,6,120*(1-.18*G.b),16);ctx.fill()}
  // body speed smear
  const vx=prev?(P.x-prev.x)*P.dir:0,vy=prev?(P.y-prev.y):0;const sp=Math.hypot(vx,vy);
  if(sp>18){ctx.save();ctx.strokeStyle=C.ink;ctx.lineCap='round';const n=7;const ux=-vx/sp,uy=-vy/sp;
    for(let i=0;i<n;i++){const yy=-60-i*58+(hash(i)*30);const L0=80+sp*2.5*hash(i+5);ctx.globalAlpha=.55;ctx.lineWidth=5;ctx.beginPath();
      const ox=ux*120,oy=uy*120;ctx.moveTo(ox+(-uy)*(yy+200)*.0,yy+oy);ctx.lineTo(ox+ux*L0,yy+oy+uy*L0);ctx.stroke()}ctx.restore()}
  const sq=P.sq*(1+(G.b-.6)*.045*P.bounce);const sx=1/Math.pow(sq,.75)*P.stretchX;ctx.scale(sx,sq);
  drawLegs(ctx,P,G,t);
  if(P.backL)drawArm(ctx,P,G,-1);if(P.backR)drawArm(ctx,P,G,1);
  drawTorso(ctx,P,G);bowtie(ctx,G,P,t);if(P.propBack)P.propBack(ctx,G,t);
  // smear multiples (classic 1930s "multiple hands")
  const out={};
  for(const s of[-1,1]){if((s<0&&P.backL)||(s>0&&P.backR))continue;const front=s<0?P.frontL:P.frontR;if(front)continue;
    if(Gp)smear(ctx,P,G,Gp,s);out[s<0?'L':'R']=drawArm(ctx,P,G,s)}
  drawHead(ctx,P,G,t);
  for(const s of[-1,1]){const front=s<0?P.frontL:P.frontR;if(!front)continue;if(Gp)smear(ctx,P,G,Gp,s);out[s<0?'L':'R']=drawArm(ctx,P,G,s)}
  if(P.prop)P.prop(ctx,G,t);
  ctx.restore();return G};
function smear(ctx,P,G,Gp,s){const w=s<0?G.wL:G.wR,wp=s<0?Gp.wL:Gp.wR;const d=Math.hypot(w[0]-wp[0],w[1]-wp[1]);if(d<34)return;
  const n=Math.min(4,Math.floor(d/30));for(let i=n;i>=1;i--){const k=i/(n+1)*1.25;const gx=lerp(w[0],wp[0],k),gy=lerp(w[1],wp[1],k);
    drawArm(ctx,P,G,s,.5-.38*(i/n),[gx,gy])}
  ctx.save();ctx.strokeStyle=C.ink;ctx.lineCap='round';ctx.lineWidth=4;ctx.globalAlpha=.6;const ux=(wp[0]-w[0])/d,uy=(wp[1]-w[1])/d;
  for(const o of[-26,0,26]){ctx.beginPath();ctx.moveTo(w[0]+ux*40-uy*o,w[1]+uy*40+ux*o);ctx.lineTo(w[0]+ux*(40+d*1.4)-uy*o,w[1]+uy*(40+d*1.4)+ux*o);ctx.stroke()}ctx.restore()}
// convenience: draw with automatic smear from a pose function
L.pipF=(ctx,fn,t)=>L.pip(ctx,fn(t),t,fn(t-1/30));
// world point -> Pip local (ignores squash)
L.toLocal=(P,wx,wy)=>[(wx-P.x)/(P.s*P.dir),(wy-P.y)/P.s];

// small limbs for objects
L.limb=function(ctx,x0,y0,x1,y1,bend,shape,sc,mir,w){const g=hose(ctx,x0,y0,x1,y1,bend,(w||11)*sc);glove(ctx,x1,y1,g.ang,shape,mir,sc*.75);return g};
L.leg=function(ctx,x0,y0,x1,y1,bend,sc,side){hose(ctx,x0,y0,x1,y1-14*sc,bend,13*sc);ctx.save();ctx.translate(x1,y1);ctx.scale(sc*.7,sc*.7);shoe(ctx,0,0,side,0);ctx.restore()};

// ---------------- text & deco ----------------
L.font=(sz,f)=>sz+'px '+(f||DECO);
L.txt=function(ctx,s,x,y,sz,fill,o={}){ctx.save();ctx.font=(o.w||'400')+' '+sz+'px '+(o.f||DECO);ctx.textAlign=o.al||'center';ctx.textBaseline='middle';
  if(o.track){ctx.letterSpacing=o.track+'px'}
  if(o.shadow){ctx.fillStyle=o.shadow;ctx.fillText(s,x+(o.sd||sz*.06),y+(o.sd||sz*.06))}
  if(o.stroke){ctx.lineJoin='round';ctx.lineWidth=o.sw||sz*.12;ctx.strokeStyle=o.stroke;ctx.strokeText(s,x,y)}
  ctx.fillStyle=fill;ctx.fillText(s,x,y);ctx.restore()};
L.tw2=(ctx,s,sz,f)=>{ctx.save();ctx.font=sz+'px '+(f||DECO);const w=ctx.measureText(s).width;ctx.restore();return w};
// Art-deco plaque caption. k = pop progress (0..1+), bounce with beat
L.plaque=function(ctx,s,x,y,sz,k,t,o={}){if(k<=0)return;ctx.save();const bb=bob(t,o.ph||0);ctx.translate(x,y-bb*5);ctx.rotate(o.rot||0);
  const sc=k;ctx.scale(sc*(1+(1-bb)*.02),sc*(1-(1-bb)*.02));
  ctx.font=sz+'px '+(o.f||DECO);if(o.track)ctx.letterSpacing=o.track+'px';const w=ctx.measureText(s).width+sz*.9,h=sz*1.35;const n=sz*.22;
  const shape=(g)=>{const x0=-w/2-g,y0=-h/2-g,x1=w/2+g,y1=h/2+g,m=n+g*.4;ctx.beginPath();ctx.moveTo(x0+m,y0);ctx.lineTo(x1-m,y0);ctx.lineTo(x1,y0+m);ctx.lineTo(x1+(o.arrow?n:0),0);ctx.lineTo(x1,y1-m);ctx.lineTo(x1-m,y1);ctx.lineTo(x0+m,y1);ctx.lineTo(x0,y1-m);ctx.lineTo(x0-(o.arrow?n:0),0);ctx.lineTo(x0,y0+m);ctx.closePath()};
  ctx.fillStyle='rgba(43,28,14,.35)';ctx.save();ctx.translate(10,12);shape(6);ctx.fill();ctx.restore();
  shape(6);ctx.fillStyle=o.bg||C.ink;ctx.fill();shape(-6);ctx.strokeStyle=o.line||C.cream;ctx.lineWidth=3;ctx.stroke();shape(-13);ctx.lineWidth=1.5;ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=o.fg||C.cream;ctx.fillText(s,0,sz*.04);ctx.restore()};
L.sunburst=function(ctx,cx,cy,n,rot,c1,c2,R=2400){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.fillStyle=c1;ctx.fillRect(-R,-R,R*2,R*2);ctx.fillStyle=c2;
  for(let i=0;i<n;i++){const a=i/n*TAU,a2=a+TAU/n/2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R);ctx.lineTo(Math.cos(a2)*R,Math.sin(a2)*R);ctx.closePath();ctx.fill()}ctx.restore()};
L.iris=function(ctx,cx,cy,r){if(r>2400)return;ctx.save();ctx.setTransform(1,0,0,1,0,0);const k=ctx.canvas.width/1920;ctx.beginPath();ctx.rect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.arc(cx*k,cy*k,Math.max(0,r)*k,0,TAU,true);ctx.fillStyle='#0d0906';ctx.fill('evenodd');ctx.restore()};
L.cam=function(ctx,cx,cy,z,rot=0){ctx.translate(960,540);ctx.scale(z,z);ctx.rotate(rot);ctx.translate(-cx,-cy)};
L.speedLines=function(ctx,cx,cy,t,n,r0,r1,alpha=.5,col){ctx.save();ctx.strokeStyle=col||C.ink;ctx.lineCap='round';for(let i=0;i<n;i++){const a=hash(i*3.1)*TAU,fl=Math.floor(t*12);const j=hash(i+fl*.37);ctx.globalAlpha=alpha*j;ctx.lineWidth=2+j*5;const a0=r0*(1+j*.2);ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*a0,cy+Math.sin(a)*a0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke()}ctx.restore()};
L.stars=function(ctx,x,y,k,sc=1){if(k<=0||k>=1)return;ctx.save();ctx.translate(x,y);for(let i=0;i<6;i++){const a=i/6*TAU+.3;const r=(40+k*120)*sc;ctx.save();ctx.translate(Math.cos(a)*r,Math.sin(a)*r);ctx.rotate(k*3);ctx.scale((1-k)*sc,(1-k)*sc);star(ctx,0,0,18,8,C.white);ctx.restore()}ctx.restore()};
function star(ctx,x,y,R,r,fill){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5;const rr=i%2?r:R;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=C.ink;ctx.stroke()}
L.star=star;
L.puff=function(ctx,x,y,k,sc=1){if(k<=0||k>=1)return;ctx.save();ctx.translate(x,y);ctx.globalAlpha=1-k;for(let i=0;i<5;i++){const a=Math.PI+i/4*Math.PI;const r=(20+k*90)*sc;ctx.fillStyle=C.cream;ctx.strokeStyle=C.ink;ctx.lineWidth=3;ell(ctx,Math.cos(a)*r*1.3,Math.sin(a)*r*.4-k*20*sc,(26-k*10)*sc,(20-k*8)*sc);ctx.fill();ctx.stroke()}ctx.restore()};

// ---------------- film ----------------
L.setup=function(){const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  L.grain=[];for(let g=0;g<8;g++){const c=mk(640,360),x=c.getContext('2d'),id=x.createImageData(640,360),r=H.rng(77+g*13);
    for(let i=0;i<id.data.length;i+=4){const v=r();const d=v<.5;const a=Math.pow(Math.abs(v-.5)*2,2.2)*95;id.data[i]=d?20:255;id.data[i+1]=d?14:244;id.data[i+2]=d?8:220;id.data[i+3]=a}x.putImageData(id,0,0);L.grain.push(c)}
  const v=mk(1920,1080),vx=v.getContext('2d');const gr=vx.createRadialGradient(960,540,380,960,540,1180);gr.addColorStop(0,'rgba(30,18,8,0)');gr.addColorStop(.7,'rgba(30,18,8,.28)');gr.addColorStop(1,'rgba(20,12,5,.8)');vx.fillStyle=gr;vx.fillRect(0,0,1920,1080);L.vig=v;
  // paper mottling
  const p=mk(960,540),px=p.getContext('2d'),r=H.rng(5);for(let i=0;i<700;i++){const x=r()*960,y=r()*540,rad=10+r()*90;const g=px.createRadialGradient(x,y,0,x,y,rad);const d=r()<.5;
    g.addColorStop(0,d?'rgba(90,60,30,.035)':'rgba(255,250,235,.05)');g.addColorStop(1,'rgba(0,0,0,0)');px.fillStyle=g;px.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(let i=0;i<2500;i++){px.fillStyle='rgba(80,55,30,'+(r()*.08)+')';px.fillRect(r()*960,r()*540,1+r()*2,1+r()*2)}
  L.paperTex=p};
L.tex=(ctx,a=1)=>{ctx.save();ctx.globalAlpha=a;ctx.drawImage(L.paperTex,0,0,1920,1080);ctx.restore()};
L.film=function(ctx,t){const f=Math.floor(t*30+1e-6);ctx.save();ctx.setTransform(1,0,0,1,0,0);const k=ctx.canvas.width/1920;ctx.scale(k,k);
  // sepia unify
  ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(248,236,212,1)';ctx.fillRect(0,0,1920,1080);ctx.globalCompositeOperation='source-over';
  // flicker
  const fl=hash(f*1.7);const big=hash(f*.31)>.965;ctx.fillStyle=big?'rgba(255,246,220,.07)':'rgba(25,15,5,'+(fl*.06)+')';ctx.fillRect(0,0,1920,1080);
  // grain
  ctx.globalAlpha=.32;ctx.drawImage(L.grain[f%8],(hash(f)*40)|0,(hash(f+9)*40)|0,640,360,0,0,1920,1080);ctx.globalAlpha=1;
  // scratches
  const w=Math.floor(t/1.4);for(let j=0;j<2;j++){const hw=hash(w*3+j*17);if(hw>.45){const x=hash(w*5+j)*1920+noise(t*.8,w+j)*40;const a=.12+hash(f+j)*.25;ctx.strokeStyle=j?'rgba(255,248,230,'+a+')':'rgba(30,18,8,'+a*.8+')';ctx.lineWidth=1+hash(w+j)*1.6;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+noise(t*3,j)*6,1080);ctx.stroke()}}
  // dust & hairs
  const n=2+Math.floor(hash(f*2.3)*6);for(let i=0;i<n;i++){const h1=hash(f*13.1+i*7.7),h2=hash(f*3.7+i*1.3),h3=hash(f*9.9+i*5.1);const x=h1*1920,y=h2*1080;const white=h3>.7;ctx.fillStyle=white?'rgba(255,248,230,.75)':'rgba(20,12,6,.7)';ctx.strokeStyle=ctx.fillStyle;
    if(h3<.25){ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+20*h1,y-30,x+40,y+10*h2,x+30+h3*40,y+30);ctx.stroke()}else{ell(ctx,x,y,1+h3*4,1+h2*3.5,h1*3);ctx.fill()}}
  ctx.drawImage(L.vig,0,0);
  ctx.restore()};
L.weave=function(ctx,t){const f=Math.floor(t*30+1e-6);const wx=noise(t*1.9,4)*2.2+(hash(f)-.5)*.9,wy=noise(t*1.4,8)*2.8+(hash(f+3)-.5)*1.1;ctx.translate(960+wx,540+wy);ctx.scale(1.012,1.012);ctx.translate(-960,-540)};
window.RH=L;
})();
