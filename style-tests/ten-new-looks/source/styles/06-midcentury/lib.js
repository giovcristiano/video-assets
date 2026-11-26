// 06-midcentury: core library (palette, print textures, helpers, character rig)
(function(){
const H=window.H;
const P={cream:'#F3E9D2',paper:'#EBDDC0',white:'#FBF6EA',mustard:'#E4A93A',mustD:'#C2861F',teal:'#2E7B77',tealD:'#1F5654',tealL:'#9CCBBE',
  coral:'#E2654B',coralD:'#B54833',salmon:'#F0A486',char:'#2A2522',char2:'#4A3F38',skin:'#F4C9A6',night:'#1B3236',nightL:'#2A4A4E'};
const DARK={[P.teal]:P.tealD,[P.coral]:P.coralD,[P.mustard]:P.mustD,[P.char]:P.char2,[P.cream]:P.paper};
const TX={}; let PATS=null;
function pat(ctx,n){ if(!PATS) PATS={}; if(!PATS[n]) PATS[n]=ctx.createPattern(TX[n],'repeat'); return PATS[n]; }

function textures(){
  const r=H.rng(11);
  let c=H.canvas(512,512),g=c.getContext('2d'),id=g.createImageData(512,512);
  for(let i=0;i<512*512;i++){const v=255-Math.pow(r(),3.2)*80-r()*12; id.data[i*4]=v; id.data[i*4+1]=v*0.985; id.data[i*4+2]=v*0.955; id.data[i*4+3]=255;}
  g.putImageData(id,0,0); TX.grain=c;
  c=H.canvas(960,540); g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,960,540);
  for(let i=0;i<300;i++){const x=r()*960,y=r()*540,rad=16+r()*110,a=0.025+r()*0.05;const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,`rgba(160,128,86,${a})`);gr.addColorStop(1,'rgba(160,128,86,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
  g.strokeStyle='rgba(110,85,55,0.10)'; g.lineWidth=0.5;
  for(let i=0;i<500;i++){const x=r()*960,y=r()*540,a=r()*6.28,l=3+r()*10;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*0.5+r()*3,y+Math.sin(a)*l*0.5+r()*3,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}
  TX.mottle=c;
  c=H.canvas(960,540); g=c.getContext('2d'); let gr=g.createRadialGradient(480,270,200,480,270,600);
  gr.addColorStop(0,'#fff'); gr.addColorStop(1,'rgb(205,185,160)'); g.fillStyle=gr; g.fillRect(0,0,960,540); TX.vig=c;
  {const mg=TX.mottle.getContext('2d');mg.globalCompositeOperation='multiply';mg.drawImage(c,0,0);}
  c=H.canvas(1024,1024); g=c.getContext('2d');
  for(let i=0;i<900;i++){const x=r()*1024,y=r()*1024,rr=0.3+Math.pow(r(),4)*1.6;g.fillStyle=`rgba(250,244,228,${0.2+r()*0.4})`;g.beginPath();g.ellipse(x,y,rr,rr*(0.6+r()*0.6),r()*3,0,6.283);g.fill();}
  for(let i=0;i<700;i++){const x=r()*1024,y=r()*1024,rr=0.4+Math.pow(r(),3)*1.6;g.fillStyle=`rgba(40,30,25,${0.2+r()*0.35})`;g.beginPath();g.arc(x,y,rr,0,6.283);g.fill();}
  TX.speck=c;
  c=H.canvas(12,12); g=c.getContext('2d'); g.fillStyle=P.char; for(const [x,y] of [[3,3],[9,9]]){g.beginPath();g.arc(x,y,2.2,0,6.283);g.fill();} TX.ht=c;
  c=H.canvas(12,12); g=c.getContext('2d'); g.fillStyle=P.white; for(const [x,y] of [[3,3],[9,9]]){g.beginPath();g.arc(x,y,1.7,0,6.283);g.fill();} TX.htw=c;
  c=H.canvas(1024,512); g=c.getContext('2d'); g.lineCap='round';
  for(let i=0;i<1100;i++){const y=r()*512,x=r()*1024,l=40+r()*420,w=0.5+r()*2.4;g.strokeStyle=`rgba(252,246,232,${0.06+r()*0.3})`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*0.3,y+(r()-0.5)*6,x+l*0.7,y+(r()-0.5)*6,x+l,y+(r()-0.5)*5);g.stroke();}
  TX.streak=c;
}

// ---------- drawing helpers ----------
let MX=2.8,MY=2.2;
function F(ctx,path,col,ol=1,inner){
  ctx.fillStyle=col; ctx.fill(path);
  if(inner){ctx.save();ctx.clip(path);inner(ctx);ctx.restore();}
  if(ol){ctx.save();ctx.translate(MX,MY);ctx.lineWidth=ol===1?3.4:ol;ctx.strokeStyle=P.char;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke(path);ctx.restore();}
}
function ht(ctx,a=0.4,w=false){ctx.globalAlpha=a;ctx.fillStyle=pat(ctx,w?'htw':'ht');}
function streak(ctx,x,y,w,h,a=0.5,seed=0){ctx.save();ctx.globalAlpha=a;const ox=(H.hash(seed)*600)|0;ctx.drawImage(TX.streak,ox,0,1024-ox,512,x,y,w,h);ctx.restore();}
function roughPoly(pts,seed=0,amp=3,step=36,close=true){
  const p=new Path2D(); const n=pts.length; let first=true;
  for(let i=0;i<(close?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const m=Math.max(1,Math.round(L/step));
    const nx=-(b[1]-a[1])/L, ny=(b[0]-a[0])/L;
    for(let j=0;j<m;j++){const f=j/m;const o=H.noise(seed*13.1+i*7.7+j*1.37,seed)*amp;const x=a[0]+(b[0]-a[0])*f+nx*o,y=a[1]+(b[1]-a[1])*f+ny*o;if(first){p.moveTo(x,y);first=false}else p.lineTo(x,y);}}
  if(close)p.closePath(); return p;
}
function rrect(x,y,w,h,seed=0,amp=3){return roughPoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],seed,amp);}
function blobP(cx,cy,r,seed=0,amp=0.03,n=56){const p=new Path2D();for(let i=0;i<=n;i++){const a=i/n*6.2832;const rr=r*(1+H.noise(i*0.6+seed*9,seed)*amp*3);const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;i?p.lineTo(x,y):p.moveTo(x,y);}p.closePath();return p;}
function roundRectP(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p;}
function starP(x,y,r1,r2,n,rot=0){const p=new Path2D();for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*6.2832;const r=i%2?r2:r1;const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?p.lineTo(px,py):p.moveTo(px,py);}p.closePath();return p;}
function rays(ctx,x,y,R,n,rot,col){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<n;i++){const a=rot+i/n*6.2832,b=a+3.1416/n;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);ctx.lineTo(x+Math.cos(b)*R,y+Math.sin(b)*R);ctx.closePath();}ctx.fill();}
function atom(ctx,x,y,r,n,rot,col,k=1,lw=5){ // mid-century starburst with dots
  ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';
  for(let i=0;i<n;i++){const a=rot+i/n*6.2832;const rr=r*(i%2?0.72:1)*k;const c=Math.cos(a),s=Math.sin(a);
    ctx.beginPath();ctx.moveTo(x+c*rr*0.28,y+s*rr*0.28);ctx.lineTo(x+c*rr,y+s*rr);ctx.stroke();ctx.beginPath();ctx.arc(x+c*rr,y+s*rr,lw*1.3,0,6.283);ctx.fill();}
  ctx.restore();
}
function sparkle(ctx,x,y,r,col,rot=0){const p=new Path2D();for(let i=0;i<8;i++){const a=rot+i/8*6.2832;const rr=i%2?r*0.22:r;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?p.lineTo(px,py):p.moveTo(px,py);}p.closePath();ctx.fillStyle=col;ctx.fill(p);}
function boomer(ctx,x,y,s,rot,col,ol=1){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);F(ctx,new Path2D('M-100 0 Q-60 -70 0 -40 Q60 -70 100 0 Q60 -30 0 -10 Q-60 -30 -100 0Z'),col,ol);ctx.restore();}
function kidney(cx,cy,s,rot){const p=new Path2D();const m=new DOMMatrix().translate(cx,cy).rotate(rot*57.3).scale(s);p.addPath(new Path2D('M-120 -10 Q-130 -80 -40 -70 Q20 -64 60 -90 Q140 -110 130 -10 Q120 80 20 60 Q-40 50 -80 70 Q-120 80 -120 -10Z'),m);return p;}
function dotsGrid(ctx,x,y,w,h,step,r,col){ctx.fillStyle=col;ctx.beginPath();for(let yy=y;yy<y+h;yy+=step)for(let xx=x;xx<x+w;xx+=step){ctx.moveTo(xx+r,yy);ctx.arc(xx,yy,r,0,6.283);}ctx.fill();}
// dry-brush stroke along polyline, revealed to fraction k
function brush(ctx,pts,w,col,k=1,seed=1,bristles=11){
  if(k<=0)return; const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const tot=L[L.length-1];
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col;
  for(let b=0;b<bristles;b++){const off=(b/(bristles-1)-0.5)*w*0.9;const st=H.hash(seed+b*3.7)*0.06*tot,en=tot*k*(0.9+H.hash(seed+b*1.9)*0.1);
    ctx.globalAlpha=0.75+H.hash(seed+b)*0.25;ctx.lineWidth=w/bristles*(1.3+H.hash(seed+b*5.1)*1.4);ctx.beginPath();let started=false;
    for(let i=1;i<pts.length;i++){if(L[i-1]>en)break;const a=pts[i-1],c=pts[i];const seg=L[i]-L[i-1]||1;const nx=-(c[1]-a[1])/seg,ny=(c[0]-a[0])/seg;
      const f0=Math.max(0,(st-L[i-1])/seg),f1=Math.min(1,(en-L[i-1])/seg);if(f1<f0)continue;
      const x0=a[0]+(c[0]-a[0])*f0+nx*off,y0=a[1]+(c[1]-a[1])*f0+ny*off,x1=a[0]+(c[0]-a[0])*f1+nx*off,y1=a[1]+(c[1]-a[1])*f1+ny*off;
      if(!started){ctx.moveTo(x0,y0);started=true;}ctx.lineTo(x1,y1);}
    ctx.stroke();}
  ctx.restore();
}
function ellPts(cx,cy,rx,ry,a0=-2.2,turns=1.08,n=48,rot=-0.08){const o=[];for(let i=0;i<=n;i++){const a=a0+i/n*turns*6.2832;const wob=1+0.05*Math.sin(i*0.7);const x=Math.cos(a)*rx*wob,y=Math.sin(a)*ry*wob;o.push([cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot)]);}return o;}
// jaunty mid-century lettering with misregistered plate
function jtext(ctx,str,x,y,size,o={}){
  const fam=o.fam||'Jost', wt=o.wt||(fam==='Jost'?'900':'400');
  ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);if(o.sc)ctx.scale(o.sc,o.sc);
  ctx.font=`${wt} ${size}px "${fam}"`;ctx.textBaseline='alphabetic';ctx.textAlign='left';
  const chars=[...str];const sp=(o.sp||0)*size;const ws=chars.map(c=>ctx.measureText(c).width);const tot=ws.reduce((a,b)=>a+b,0)+sp*(chars.length-1);
  let cx=-tot*(o.align==='left'?0:o.align==='right'?1:0.5);const j=o.j??0.07,seed=o.seed||0,po=o.po??0.045;
  for(let i=0;i<chars.length;i++){const c=chars[i];let k=1;if(o.t0!==undefined)k=H.pop(o.t,o.t0+i*(o.st??0.035),o.pd||0.3);
    let fy=0,fr=0; if(o.fall!==undefined){const ft=o.t-(o.fall+H.hash(i+seed*3)*0.5);if(ft>0){fy=900*ft*ft+60*ft;fr=(H.hash(i*2.3+seed)-0.5)*ft*6;}}
    if(k>0.001&&c!==' '){const jy=(H.hash(i*7.31+seed)-0.5)*j*size,jr=(H.hash(i*3.13+seed+5)-0.5)*j*1.3;
      ctx.save();ctx.translate(cx+ws[i]/2,jy+fy);ctx.rotate(jr+fr);ctx.scale(k,k);
      if(o.plate){ctx.fillStyle=o.plate;ctx.fillText(c,-ws[i]/2+size*po,size*0.36+size*po*0.75);}
      if(o.stroke){ctx.lineWidth=o.sw||size*0.08;ctx.strokeStyle=o.stroke;ctx.lineJoin='round';ctx.strokeText(c,-ws[i]/2,size*0.36);}
      ctx.fillStyle=o.fill||P.char;ctx.fillText(c,-ws[i]/2,size*0.36);ctx.restore();}
    cx+=ws[i]+sp;}
  ctx.restore();return tot;
}
function upright(ctx){const m=ctx.getTransform();const sc=Math.hypot(m.a,m.b);ctx.setTransform(sc,0,0,sc,m.e,m.f);}

// ---------- pose keyframing (per-field, interruptible) ----------
const BASE={x:960,y:930,s:1,face:1,rot:0,lean:0,sq:0,drop:0,
  nx:84,ny:-4,fx:-70,fy:-6,nB:1,fB:-1,handN:0,handF:0,
  nH:0.05,nK:0,fH:-0.05,fK:0,walk:0,wf:1.8,
  head:0,lx:0.5,ly:0,brow:0,browH:0,lid:0.14,smile:0.25,open:0,mw:1,wink:0,bags:0,blush:0.35,sweat:0,
  hat:0,hatR:0,hatDown:0,brain:0,sw:P.teal,breathe:1,shadow:1,propN:null,propF:null,teeth:0,trem:0,glow:0,hatOn:1};
function KF(keys){
  const base=Object.assign({},BASE,keys[0][1]);const fields={};
  for(let i=1;i<keys.length;i++){const [t0,dl,d=0.22,e='back']=keys[i];for(const f in dl)(fields[f]=fields[f]||[]).push([t0,dl[f],d,e]);}
  return t=>{const p=Object.assign({},base);
    for(const f in fields){const Ls=fields[f];let from=base[f],to=base[f],a=-1e9,d=0,e='lin';
      for(const [t0,v,dd,ee] of Ls){if(t<t0)break;
        if(typeof v!=='number'||typeof to!=='number'){from=to=v;a=t0;d=0;continue;}
        const cur=from+(to-from)*(d>0?H.ease[e](H.seg(t0,a,a+d)):1);from=cur;to=v;a=t0;d=dd;e=ee;}
      p[f]=(typeof to==='number'&&typeof from==='number')?from+(to-from)*(d>0?H.ease[e](H.seg(t,a,a+d)):1):to;}
    return p;};
}
const Q=t=>Math.floor(t*15+1e-6)/15; // characters animate "on twos" (limited animation)

// ---------- character rig ----------
const A1=100,A2=96,L1=114,L2=116;const SHN=[70,-192],SHF=[-62,-194];
function ik(S,T,bend){let dx=T[0]-S[0],dy=T[1]-S[1];let d=Math.hypot(dx,dy);const mx=A1+A2-0.5;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;}if(d<12){d=12;}
  const a0=Math.atan2(dx,dy);const c=(A1*A1+d*d-A2*A2)/(2*A1*d);const off=Math.acos(H.clamp(c,-1,1));const s=a0+bend*off;
  const E=[S[0]+Math.sin(s)*A1,S[1]+Math.cos(s)*A1];const Wp=[S[0]+dx,S[1]+dy];return {E,W:Wp,ang:Math.atan2(Wp[0]-E[0],Wp[1]-E[1])};}
const PANTS=new Path2D('M-24 -8 L28 -8 L30 16 L-26 16Z');
const TORSO=new Path2D('M-20 8 L24 8 Q64 -84 90 -192 Q91 -204 80 -205 L-70 -206 Q-81 -205 -80 -195 Q-50 -88 -20 8Z');
const COLLAR=new Path2D('M2 -205 L50 -205 L27 -164 Z');
const TIE=new Path2D('M22 -203 L32 -203 L34 -180 L27 -168 L20 -180 Z');
const NECK=new Path2D('M12 -200 L30 -200 L31 -230 L11 -230 Z');
const HEAD=new Path2D('M-28 -8 Q-8 2 26 -2 Q41 -6 42 -26 L42 -60 Q40 -98 14 -104 L-24 -104 Q-44 -100 -45 -72 L-42 -34 Q-40 -12 -28 -8Z');
const NOSE=new Path2D('M38 -68 Q64 -62 78 -44 Q64 -35 40 -40 Z');
const EAR=(()=>{const p=new Path2D();p.ellipse(-18,-52,8.5,12.5,0.15,0,6.283);return p})();
const HAIR=new Path2D('M-45 -86 Q-48 -58 -36 -46 L-29 -56 Q-35 -70 -31 -88 Z');
const BRIM=new Path2D('M-66 2 Q0 -12 72 -2 Q76 6 64 8 Q0 2 -62 10 Q-72 8 -66 2Z');
const CROWN=new Path2D('M-38 -1 L-32 -42 Q-2 -54 34 -44 L40 -3 Z');
const BRAIN=new Path2D('M-44 -98 Q-58 -128 -32 -140 Q-20 -166 6 -152 Q30 -170 46 -142 Q66 -128 50 -98 Z');
const EYEN=[6,-70,8.2,10.5],EYEF=[28,-72,6.3,9.6];
function leg(ctx,hx,hy,h,k,col){
  const K=[hx+Math.sin(h)*L1,hy+Math.cos(h)*L1];const sa=h+k;const A=[K[0]+Math.sin(sa)*L2,K[1]+Math.cos(sa)*L2];
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=col;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(K[0],K[1]);ctx.lineTo(K[0]+Math.sin(sa)*(L2-18),K[1]+Math.cos(sa)*(L2-18));ctx.stroke();
  ctx.strokeStyle=P.coral;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(K[0]+Math.sin(sa)*(L2-20),K[1]+Math.cos(sa)*(L2-20));ctx.lineTo(A[0],A[1]);ctx.stroke();
  ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-sa*0.75);
  const shoe=new Path2D('M-10 -6 Q8 -10 30 -4 Q46 0 44 8 L-12 10 Q-16 2 -10 -6Z');ctx.fillStyle=col;ctx.fill(shoe);ctx.restore();
}
function hand(ctx,type,p){
  const sk=P.skin;
  if(type===1){ // open palm
    const pa=new Path2D();pa.ellipse(0,18,15,19,0,0,6.283);const th=new Path2D();th.ellipse(13,10,5.5,10,-0.7,0,6.283);
    F(ctx,th,sk,2.4);F(ctx,pa,sk,2.6);ctx.strokeStyle=P.char;ctx.lineWidth=2;ctx.beginPath();for(const x of [-6,0,6]){ctx.moveTo(x,26);ctx.lineTo(x*1.2,36);}ctx.stroke();
  }else if(type===2){ // pointing finger
    const fi=new Path2D();fi.roundRect(-4.5,12,9,36,4.5);F(ctx,fi,sk,2.4);const fs=new Path2D();fs.arc(0,12,14,0,6.283);F(ctx,fs,sk,2.6);
  }else if(type===3){ // thumbs up (thumb toward -y in hand frame rotated)
    const th=new Path2D();th.roundRect(-20,-2,9,30,4.5);F(ctx,th,sk,2.4);const fs=new Path2D();fs.arc(0,12,15,0,6.283);F(ctx,fs,sk,2.6);
  }else{
    const fs=new Path2D();fs.arc(0,12,14.5,0,6.283);const th=new Path2D();th.arc(10,5,6,0,6.283);F(ctx,fs,sk,2.6);F(ctx,th,sk,2.2);
  }
}
function arm(ctx,S,K,ht_,col,prop,which,out,p){
  const {E,W:Wp,ang}=K;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.save();ctx.translate(MX,MY);ctx.strokeStyle=P.char;ctx.lineWidth=24;ctx.beginPath();ctx.moveTo(S[0],S[1]);ctx.lineTo(E[0],E[1]);ctx.lineTo(Wp[0],Wp[1]);ctx.stroke();ctx.restore();
  ctx.strokeStyle=col;ctx.lineWidth=20;ctx.beginPath();ctx.moveTo(S[0],S[1]);ctx.lineTo(E[0],E[1]);ctx.lineTo(Wp[0],Wp[1]);ctx.stroke();
  ctx.strokeStyle=P.white;ctx.lineWidth=7;ctx.beginPath();const cx=Wp[0]-Math.sin(ang)*4,cy=Wp[1]-Math.cos(ang)*4;ctx.moveTo(cx-Math.sin(ang)*3,cy-Math.cos(ang)*3);ctx.lineTo(cx,cy);ctx.stroke();
  ctx.save();ctx.translate(Wp[0],Wp[1]);ctx.rotate(-ang);out[which]=ctx.getTransform();
  if(prop){ctx.save();prop(ctx,p);ctx.restore();}
  hand(ctx,Math.round(ht_),p);ctx.restore();
}
function head(ctx,p,t,seed){
  F(ctx,HEAD,P.skin,1,c=>{ht(c,0.28);c.fillRect(-60,-120,34,130);c.globalAlpha=1;});
  F(ctx,EAR,P.salmon,2.6);F(ctx,HAIR,P.char,0);
  if(p.blush>0){ctx.globalAlpha=p.blush;ctx.fillStyle=P.coral;ctx.beginPath();ctx.arc(2,-42,9,0,6.283);ctx.fill();ctx.globalAlpha=1;}
  const bl=H.blink(t,seed);
  for(const [ex,ey,rx,ry,isN] of [[...EYEN,1],[...EYEF,0]]){
    const L=H.clamp(Math.max(p.lid,bl,isN?p.wink:0));const e=new Path2D();e.ellipse(ex,ey,rx,ry,0,0,6.283);
    ctx.fillStyle=P.white;ctx.fill(e);
    ctx.save();ctx.clip(e);ctx.fillStyle=P.char;ctx.beginPath();ctx.arc(ex+p.lx*rx*0.45+1.5,ey+p.ly*ry*0.4+1,rx*0.55,0,6.283);ctx.fill();
    if(L>0.02){ctx.fillStyle=P.skin;ctx.fillRect(ex-rx-2,ey-ry-2,rx*2+4,ry*2*L+2);}ctx.restore();
    ctx.strokeStyle=P.char;ctx.lineWidth=2.2;ctx.stroke(e);
    if(L>0.05){const ly=ey-ry+ry*2*L;const hw=rx*Math.sqrt(Math.max(0,1-Math.pow((ly-ey)/ry,2)));ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ex-hw-1,ly);ctx.lineTo(ex+hw+1,ly);ctx.stroke();}
    if(p.bags>0){ctx.globalAlpha=p.bags;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,ey+ry*0.6,rx*0.9,0.4,2.7);ctx.stroke();ctx.globalAlpha=1;}
    const by=ey-ry-8-p.browH*7, bw=isN?11:8;ctx.lineWidth=isN?6:5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ex-bw,by-p.brow*4.5);ctx.lineTo(ex+bw,by+p.brow*4.5);ctx.stroke();
  }
  F(ctx,NOSE,P.salmon,2.8);
  const mw=p.mw,mx=24,my=-23,lx=mx-12*mw,rx=mx+12*mw,s=p.smile;ctx.strokeStyle=P.char;ctx.lineCap='round';
  if(p.open<0.04){ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(lx,my-s*2);ctx.quadraticCurveTo(mx,my+s*12,rx,my-s*3);ctx.stroke();}
  else{const m=new Path2D();m.moveTo(lx,my-s*2);m.quadraticCurveTo(mx,my+s*6-p.open*3,rx,my-s*3);m.quadraticCurveTo(mx,my+s*12+p.open*24,lx,my-s*2);m.closePath();
    ctx.fillStyle=P.char;ctx.fill(m);ctx.save();ctx.clip(m);ctx.fillStyle=P.coral;ctx.beginPath();ctx.ellipse(mx,my+s*9+p.open*19,10,7,0,0,6.283);ctx.fill();
    if(p.teeth>0){ctx.fillStyle=P.white;ctx.fillRect(lx,my-12,rx-lx,9+s*3);}ctx.restore();ctx.lineWidth=2.4;ctx.stroke(m);}
  if(p.sweat>0){ctx.save();ctx.translate(-34,-96);ctx.scale(p.sweat,p.sweat);F(ctx,new Path2D('M0 -14 Q9 0 6 6 Q0 12 -6 6 Q-9 0 0 -14Z'),P.tealL,2.4);ctx.restore();}
  if(p.brain>0.01){ctx.save();ctx.translate(0,-100);ctx.scale(p.brain,p.brain);ctx.translate(0,100);
    F(ctx,BRAIN,P.salmon,1,c=>{c.fillStyle=P.teal;c.fillRect(-80,-180,80,90);c.fillStyle=P.mustard;c.fillRect(0,-180,80,90);ht(c,0.25);c.fillRect(-80,-180,160,90);c.globalAlpha=1;});
    ctx.strokeStyle=P.char;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-150);ctx.quadraticCurveTo(6,-125,-2,-100);ctx.moveTo(-34,-124);ctx.quadraticCurveTo(-22,-132,-16,-118);ctx.moveTo(18,-136);ctx.quadraticCurveTo(30,-128,24,-114);ctx.moveTo(30,-108);ctx.quadraticCurveTo(40,-118,48,-110);ctx.stroke();ctx.restore();}
  if(p.hatOn){ctx.save();ctx.translate(2,-98-p.hat*70+p.hatDown*30);ctx.rotate(-0.08+p.hatR+p.hatDown*0.12);
    F(ctx,CROWN,P.char,0,c=>{c.fillStyle=P.mustard;c.fillRect(-50,-15,100,11);});F(ctx,BRIM,P.char,0);
    ctx.strokeStyle=P.char2;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(-10,-48);ctx.quadraticCurveTo(0,-38,10,-48);ctx.stroke();ctx.restore();}
}
function man(ctx,p,t,seed=0){
  const out={};const s=p.s,fc=p.face;
  if(p.shadow>0){ctx.save();const sh=new Path2D();sh.ellipse(p.x+6*s*fc,p.y+6*s,125*s*p.shadow,16*s,0,0,6.283);ht(ctx,0.55);ctx.fill(sh);ctx.restore();}
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(s*fc,s);
  const w=p.walk,ph=t*p.wf*6.2832+seed,sn=Math.sin(ph),cs=Math.cos(ph);
  const nH=p.nH+w*sn*0.55,fH=p.fH-w*sn*0.55;const nK=p.nK-w*Math.max(0,cs)*1.15,fK=p.fK-w*Math.max(0,-cs)*1.15;
  const bob=-w*Math.abs(sn)*10;const br=Math.sin(t*2.7+seed*1.7)*0.013*p.breathe;
  const hipY=-(L1+L2)+p.drop+bob;
  leg(ctx,-10,hipY,fH,fK,P.char2);leg(ctx,12,hipY,nH,nK,P.char);
  ctx.save();ctx.translate(0,hipY);ctx.rotate(p.lean*0.35);ctx.fillStyle=P.char;ctx.fill(PANTS);ctx.restore();
  ctx.save();ctx.translate(0,hipY);ctx.rotate(p.lean);ctx.scale(1+p.sq*0.5,1-p.sq+br);
  const tr=p.trem?Math.sin(t*70)*p.trem:0;
  const far=ik(SHF,[p.fx+w*sn*36,p.fy+tr],p.fB),near=ik(SHN,[p.nx-w*sn*36,p.ny-tr],p.nB);
  const swc=p.sw||P.teal;
  arm(ctx,SHF,far,p.handF,DARK[swc]||swc,p.propF,'F',out,p);
  F(ctx,NECK,P.skin,2.4);
  F(ctx,TORSO,swc,1,c=>{c.fillStyle=swc===P.mustard?P.coral:P.mustard;c.fillRect(-100,-160,200,20);c.fillStyle=P.white;c.fillRect(-100,-134,200,5);ht(c,0.33);c.fillRect(-100,-210,62,230);c.globalAlpha=1;});
  F(ctx,COLLAR,P.white,2.4,c=>{c.fillStyle=P.coral;c.fill(TIE);});
  ctx.save();ctx.translate(20,-226);ctx.rotate(p.head);head(ctx,p,t,seed);out.head=ctx.getTransform();ctx.restore();
  arm(ctx,SHN,near,p.handN,swc,p.propN,'N',out,p);
  ctx.restore();ctx.restore();return out;
}
// evaluate keyframes on twos + follow-through on hat
function pose(kf,t,extra){const tq=Q(t);const p=kf(tq);const pr=kf(tq-0.1);
  p.hatR+=((pr.head+pr.lean+pr.rot)-(p.head+p.lean+p.rot))*0.8+(pr.x-p.x)*0.0012*p.face;if(extra)Object.assign(p,extra(p,tq));return p;}
// convert world point to the torso frame of pose p (ignores sq)
function w2l(p,wx,wy){let lx=(wx-p.x)/(p.s*p.face),ly=(wy-p.y)/p.s;const r=p.rot*p.face;let x=lx*Math.cos(-r)-ly*Math.sin(-r),y=lx*Math.sin(-r)+ly*Math.cos(-r);y-=-(L1+L2)+p.drop;
  const l=p.lean;return [x*Math.cos(l)+y*Math.sin(l),-x*Math.sin(l)+y*Math.cos(l)];}
let CAM=null;
function cam(ctx,x,y,z,r=0,sh){ctx.translate(960,540);if(sh){ctx.translate(sh[0],sh[1]);}ctx.rotate(r);ctx.scale(z,z);ctx.translate(-x,-y);CAM=ctx.getTransform();}
function toScene(m,lx=0,ly=0){const d=m.transformPoint(new DOMPoint(lx,ly));const q=CAM.inverse().transformPoint(d);return [q.x,q.y];}
function bg(ctx,col){ctx.fillStyle=col;ctx.fillRect(-3000,-3000,8000,7000);}
function lerpC(a,b,f){const pa=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),pb=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return 'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*f)).join(',')+')';}

// screen-space transitions
function wipe(ctx,t,T,cols,o={}){const dur=o.dur||0.4;const k=H.seg(t,T-dur/2,T+dur/2);if(k<=0||k>=1)return;
  ctx.save();const sk=o.skew??0.35;const n=cols.length;const e=H.ease.inOut(k);
  for(let i=0;i<n;i++){const x=-2900+5600*e-i*170;ctx.fillStyle=cols[i];ctx.beginPath();ctx.moveTo(x+sk*1080,0);ctx.lineTo(x+2700+sk*1080,0);ctx.lineTo(x+2700,1080);ctx.lineTo(x,1080);ctx.closePath();ctx.fill();}
  if(o.lines){ctx.strokeStyle=P.cream;ctx.lineWidth=4;for(let i=0;i<14;i++){const y=H.hash(i)*1080;const x=-2900+5600*e+2700+H.hash(i+9)*300-150;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-600-H.hash(i+3)*600,y);ctx.stroke();}}
  ctx.restore();}

function post(ctx,t){
  ctx.save();ctx.globalCompositeOperation='multiply';ctx.drawImage(TX.mottle,0,0,1920,1080);
  const f=Math.floor(t*15);const ox=(H.hash(f*1.3)*512)|0,oy=(H.hash(f*2.7+1)*512)|0;
  const gp=pat(ctx,'grain');gp.setTransform(new DOMMatrix([1.4,0,0,1.4,ox,oy]));ctx.fillStyle=gp;ctx.fillRect(0,0,1920,1080);
  ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=0.35;const sx=(H.hash(f*3.1)*100)|0,sy=(H.hash(f*5.3)*100)|0;ctx.drawImage(TX.speck,-sx,-sy,2048,2048);
  ctx.globalAlpha=1;
  if(H.hash(f*7.7)<0.07){const x=H.hash(f)*1920,y=H.hash(f+3)*1080;ctx.strokeStyle='rgba(42,37,34,0.45)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+30,y+40,x-20,y+70,x+15,y+110);ctx.stroke();}
  const fl=H.noise(t*9,3)*0.025;ctx.fillStyle=fl>0?`rgba(255,248,230,${fl})`:`rgba(40,30,20,${-fl})`;ctx.fillRect(0,0,1920,1080);
  ctx.restore();
}
window.MC={P,TX,textures,F,ht,pat,streak,roughPoly,rrect,blobP,roundRectP,starP,rays,atom,sparkle,boomer,kidney,dotsGrid,brush,ellPts,jtext,upright,KF,Q,man,pose,w2l,cam,toScene,bg,lerpC,wipe,post,get CAM(){return CAM},BASE};
})();
