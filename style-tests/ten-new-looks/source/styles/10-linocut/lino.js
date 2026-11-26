// LINOCUT engine: paper, ink layers (K = black key block, R = vermilion block), carving helpers, rig.
(function(){
const INK='#16120e', RED='#d33b20', SC=4/3, DW=2560, DH=1440;
const LN={INK,RED};
window.LN=LN;
let H;

// ---------- noise for texture generation ----------
function vnoise(w,h,cx,cy,seed){
  const gw=Math.ceil(w/cx)+2, gh=Math.ceil(h/cy)+2, r=H.rng(seed), g=new Float32Array(gw*gh);
  for(let i=0;i<g.length;i++) g[i]=r();
  const o=new Float32Array(w*h);
  for(let y=0;y<h;y++){const fy0=y/cy, iy=fy0|0; let fy=fy0-iy; fy=fy*fy*(3-2*fy);
    for(let x=0;x<w;x++){const fx0=x/cx, ix=fx0|0; let fx=fx0-ix; fx=fx*fx*(3-2*fx);
      const a=g[iy*gw+ix], b=g[iy*gw+ix+1], c=g[(iy+1)*gw+ix], d=g[(iy+1)*gw+ix+1];
      o[y*w+x]=a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;}}
  return o;
}
LN.vnoise=(...a)=>vnoise(...a);

// ---------- shape helpers ----------
// lens: pointed both ends, thickness t
function lens(c,x1,y1,x2,y2,t){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l*t,ny=dx/l*t,mx=(x1+x2)/2,my=(y1+y2)/2;
  c.moveTo(x1,y1);c.quadraticCurveTo(mx+nx,my+ny,x2,y2);c.quadraticCurveTo(mx-nx,my-ny,x1,y1);}
// gouge: blunt round start, thickness t, tapering to a point at the end (like a V-tool cut)
function gouge(c,x1,y1,x2,y2,t){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l*t/2,ny=dx/l*t/2;
  c.moveTo(x1+nx,y1+ny);c.quadraticCurveTo(x1+dx*.45+nx*.9,y1+dy*.45+ny*.9,x2,y2);
  c.quadraticCurveTo(x1+dx*.45-nx*.9,y1+dy*.45-ny*.9,x1-nx,y1-ny);
  c.arc(x1,y1,t/2,Math.atan2(-ny,-nx),Math.atan2(ny,nx),false);}
LN.lens=lens; LN.gouge=gouge;
const CV=c=>{c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.strokeStyle='#000';};
const IK=c=>{c.globalCompositeOperation='source-over';c.fillStyle=INK;c.strokeStyle=INK;};
const RD=c=>{c.globalCompositeOperation='source-over';c.fillStyle=RED;c.strokeStyle=RED;};
LN.CV=CV; LN.IK=IK; LN.RD=RD;

function mkGouge(w,h,sp,minL,maxL,th,seed){
  const c=H.canvas(w,h),x=c.getContext('2d'),r=H.rng(seed);x.fillStyle='#000';x.beginPath();
  for(let y=sp*.5;y<h;y+=sp*(.85+r()*.3)){const L=w*(minL+r()*(maxL-minL)),t=sp*th*(.75+r()*.5),x0=r()*w*.03;
    gouge(x,x0,y,x0+L,y+(r()-.5)*sp*.5,t);}
  x.fill();return c;
}

// ---------- setup ----------
LN.setup=function(h){
  H=h;
  // layers
  LN.KC=H.canvas(DW,DH); LN.RC=H.canvas(DW,DH); LN.K=LN.KC.getContext('2d'); LN.R=LN.RC.getContext('2d');
  LN.TC=H.canvas(DW,760); LN.T=LN.TC.getContext('2d');
  // paper
  {const w=DW,hh=DH,c=H.canvas(w,hh),x=c.getContext('2d'),im=x.createImageData(w,hh),d=im.data;
   const n1=vnoise(w,hh,420,420,11),n2=vnoise(w,hh,60,60,12),n3=vnoise(w,hh,3,3,13),n4=vnoise(w,hh,1.3,24,14);
   for(let i=0,p=0;i<w*hh;i++,p+=4){const X=i%w,Y=(i/w)|0;const vx=(X/w-.5),vy=(Y/hh-.5);const vig=1-(vx*vx*0.55+vy*vy*0.8)*0.35;
     const v=(n1[i]-.5)*16+(n2[i]-.5)*8+(n3[i]-.5)*14+(n4[i]-.5)*7;
     d[p]=(238+v)*vig+4;d[p+1]=(228+v)*vig+2;d[p+2]=(206+v*1.1)*vig-4;d[p+3]=255;}
   x.putImageData(im,0,0);
   // fibres
   const r=H.rng(99);x.lineCap='round';for(let i=0;i<1400;i++){const X=r()*w,Y=r()*hh,a=r()*6.28,l=6+r()*26;x.strokeStyle=r()<.5?'rgba(120,95,60,.10)':'rgba(255,250,235,.25)';x.lineWidth=.6+r()*1.1;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a+1)*l*.5,Y+Math.sin(a+1)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();}
   LN.PAPER=c;}
  // ink tooth (alpha = where ink fails to print), bigger than frame for boiling offsets
  const mkTooth=(seed,amt)=>{const w=DW+220,hh=DH+220,c=H.canvas(w,hh),x=c.getContext('2d'),im=x.createImageData(w,hh),d=im.data;
    const a=vnoise(w,hh,2.2,2.2,seed),b=vnoise(w,hh,26,26,seed+1),e=vnoise(w,hh,260,180,seed+2),s=vnoise(w,hh,900,5,seed+3);
    for(let i=0,p=0;i<w*hh;i++,p+=4){let v=a[i]*.5+b[i]*.32+e[i]*.18;let al=H.clamp((v-.73)*6)*.9;
      al+=H.clamp((e[i]-.62)*3)*.09*amt+H.clamp((s[i]-.64)*4)*.08*amt; al=Math.min(1,al);
      d[p]=0;d[p+1]=0;d[p+2]=0;d[p+3]=al*255;}
    x.putImageData(im,0,0);return c;};
  LN.TK=mkTooth(21,1); LN.TR=mkTooth(31,1.6);
  // gouge textures
  LN.G1=mkGouge(512,512,10,.25,.85,.62,5);   // fine shading
  LN.G2=mkGouge(512,512,18,.2,.9,.66,6);     // medium
  LN.GT=mkGouge(512,512,34,.06,.3,.42,7);    // sparse marks for letters
  LN.mkSkies();
};

// ---------- skies (precomputed, world units, stored at SC resolution) ----------
LN.mkSkies=function(){
  // night sky: solid ink, carved streaks brighter toward the horizon, stars
  {const W=2800,Ht=1100,c=H.canvas(W*SC|0,Ht*SC|0),x=c.getContext('2d');x.scale(SC,SC);
   x.fillStyle=INK;x.fillRect(0,0,W,Ht);CV(x);const r=H.rng(404);x.beginPath();
   for(let y=8;y<Ht;y+=11+r()*6){const dens=Math.pow(y/Ht,1.6);const n=Math.floor(dens*14+r()*1.5);
     for(let k=0;k<n;k++){const L=40+r()*(120+dens*420),x0=r()*W,t=1.2+dens*5*r();lens(x,x0,y,x0+L,y+(r()-.5)*4,t);}}
   x.fill();
   x.beginPath();for(let i=0;i<190;i++){const X=r()*W,Y=r()*Ht*.75,s=1+r()*r()*5;x.moveTo(X-s*2.4,Y);x.lineTo(X,Y-s*.4);x.lineTo(X+s*2.4,Y);x.lineTo(X,Y+s*.4);x.closePath();x.moveTo(X,Y-s*2.4);x.lineTo(X+s*.4,Y);x.lineTo(X,Y+s*2.4);x.lineTo(X-s*.4,Y);x.closePath();}
   x.fill();LN.SKYN={c,W,H:Ht};}
  // day sky: cream with ink strokes, darker at top (woodgrain sky)
  {const W=2800,Ht=900,c=H.canvas(W*SC|0,Ht*SC|0),x=c.getContext('2d');x.scale(SC,SC);IK(x);const r=H.rng(505);x.beginPath();
   for(let y=4;y<Ht;y+=9+r()*7){const dens=Math.pow(1-y/Ht,2.2);const n=Math.floor(dens*16+r()*.8);
     for(let k=0;k<n;k++){const L=30+r()*(80+dens*520),x0=r()*W,t=1+dens*6*r();lens(x,x0,y,x0+L,y+(r()-.5)*3,t);}}
   x.fill();LN.SKYD={c,W,H:Ht};}
  // snow / ground strokes
  {const W=2800,Ht=500,c=H.canvas(W*SC|0,Ht*SC|0),x=c.getContext('2d');x.scale(SC,SC);IK(x);const r=H.rng(606);x.beginPath();
   for(let y=3;y<Ht;y+=7+r()*8){const dens=.08+Math.pow(y/Ht,1.5)*.9;const n=Math.floor(dens*9+r()*.7);
     for(let k=0;k<n;k++){const L=20+r()*(60+dens*300),x0=r()*W,t=1+dens*4*r();lens(x,x0,y,x0+L,y+(r()-.5)*2,t);}}
   x.fill();LN.GRND={c,W,H:Ht};}
};

// ---------- frame control ----------
LN.begin=function(){
  for(const c of [LN.K,LN.R]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,DW,DH);c.setTransform(SC,0,0,SC,0,0);}
  return {k:LN.K,r:LN.R};
};
LN.compose=function(ctx,t,clip){
  const b=Math.floor(t*10+0.001), ox=Math.floor(H.hash(b)*200), oy=Math.floor(H.hash(b+7.3)*200);
  for(const [c,tt] of [[LN.K,LN.TK],[LN.R,LN.TR]]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='destination-out';c.globalAlpha=1;c.drawImage(tt,-ox,-oy);c.globalCompositeOperation='source-over';}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  if(clip){ctx.beginPath();clip(ctx);ctx.clip();}
  ctx.globalCompositeOperation='source-over';ctx.drawImage(LN.PAPER,0,0);
  ctx.globalCompositeOperation='multiply';
  const mx=9+H.noise(b*.7,3)*1.5, my=-6+H.noise(b*.7,4)*1.5;
  ctx.drawImage(LN.RC,mx,my);
  ctx.drawImage(LN.KC,0,0);
  ctx.restore();
};
// both layers
LN.B=(L,fn)=>{fn(L.k);fn(L.r);};
LN.cam=(L,x,y,z,rot=0)=>LN.B(L,c=>{c.translate(960,540);c.rotate(rot);c.scale(z,z);c.translate(-x,-y);});
// spot colour: red on R, carve the same shape out of K so red shows through
LN.spot=(L,path,carveK=true)=>{RD(L.r);L.r.beginPath();path(L.r);L.r.fill();if(carveK){CV(L.k);L.k.beginPath();path(L.k);L.k.fill();IK(L.k);}};
LN.ink=(L,path)=>{IK(L.k);L.k.beginPath();path(L.k);L.k.fill();};
LN.carve=(L,path)=>{CV(L.k);L.k.beginPath();path(L.k);L.k.fill();IK(L.k);};
LN.carveStroke=(L,path,w)=>{CV(L.k);L.k.lineWidth=w;L.k.lineCap='round';L.k.lineJoin='round';L.k.beginPath();path(L.k);L.k.stroke();IK(L.k);};
LN.inkStroke=(L,path,w)=>{IK(L.k);L.k.lineWidth=w;L.k.lineCap='round';L.k.lineJoin='round';L.k.beginPath();path(L.k);L.k.stroke();};

// draw a precomputed sky canvas into world coords
LN.sky=(c,S,x,y)=>{c.drawImage(S.c,x,y,S.W,S.H);};

// ---------- carved lettering ----------
// simplified: implement inkx in the base (recolour to INK)
LN.text=function(L,str,x,y,mode,o={}){
  if(!str)return;const T=LN.T,size=o.size||120,sc=o.sc==null?1:o.sc;if(sc<=0.001)return;
  T.setTransform(1,0,0,1,0,0);T.globalCompositeOperation='source-over';T.globalAlpha=1;T.clearRect(0,0,DW,760);
  T.setTransform(SC,0,0,SC,0,0);T.translate(x,285);T.rotate(o.rot||0);T.scale(sc,sc);
  T.font=(o.font||'400')+' '+size+'px "Alfa Slab One"';T.textAlign=o.align||'center';T.textBaseline='middle';
  T.letterSpacing=(o.sp||0)+'px';
  T.fillStyle=(mode==='ink')?INK:(mode==='cut'?'#000':RED);T.fillText(str,0,0);
  const wdt=T.measureText(str).width;
  T.globalCompositeOperation='destination-out';
  const x0=(o.align==='left'?0:o.align==='right'?-wdt:-wdt/2);
  if(!o.clean){T.drawImage(LN.GT,x0-10,-size*.5,Math.max(wdt*.45,size*1.3),size);}
  T.setTransform(1,0,0,1,0,0);
  if(o.rev!=null&&o.rev<1){const rx=(x+x0*sc-30+(wdt*sc+60)*o.rev)*SC;T.beginPath();T.moveTo(rx,0);
    for(let yy=0;yy<=760;yy+=24)T.lineTo(rx+H.noise(yy*.05,9)*10,yy);T.lineTo(DW,760);T.lineTo(DW,0);T.fill();}
  T.globalCompositeOperation='source-over';
  const dy=(y-285)*SC;
  const put=(c,op)=>{c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation=op;c.drawImage(LN.TC,0,dy);c.restore();};
  if(mode==='ink') put(L.k,'source-over');
  else if(mode==='cut') put(L.k,'destination-out');
  else if(mode==='red') put(L.r,'source-over');
  else if(mode==='cutred'){put(L.r,'source-over');put(L.k,'destination-out');}
  else if(mode==='cutr'){put(L.r,'destination-out');}
  else if(mode==='cutall'){put(L.r,'destination-out');put(L.k,'destination-out');}
  return wdt*sc;
};
LN.measure=(str,size)=>{const T=LN.T;T.setTransform(1,0,0,1,0,0);T.font='400 '+size+'px "Alfa Slab One"';T.letterSpacing='0px';return T.measureText(str).width;};

// ---------- the roller (brayer) ----------
LN.roller=function(ctx,x,y0=-10,y1=1090){
  ctx.save();ctx.setTransform(SC,0,0,SC,0,0);ctx.beginPath();ctx.rect(-100,y0,2200,y1-y0);ctx.clip();
  ctx.fillStyle='rgba(20,15,10,.25)';ctx.fillRect(x+30,0,40,1080);
  const g=ctx.createLinearGradient(x-46,0,x+46,0);g.addColorStop(0,'#0d0a08');g.addColorStop(.35,'#2c2621');g.addColorStop(.5,'#5a5049');g.addColorStop(.62,'#1d1814');g.addColorStop(1,'#060504');
  ctx.fillStyle=g;ctx.fillRect(x-46,-10,92,1100);
  ctx.fillStyle='rgba(239,229,207,.35)';ctx.fillRect(x-6,-10,5,1100);
  ctx.restore();
};

// ================= CHARACTER RIG =================
const BASE={x:960,y:900,s:1,f:1,rot:0,hy:0,lean:0,hd:0,
  aF1:.12,aF2:.3,aB1:-.1,aB2:.3,lF1:.06,lF2:-.04,lB1:-.07,lB2:-.03,
  br:0,bh:0,ms:0,mo:0,lid:0,ew:1,lx:0,ly:0,wk:0,ph:0,run:0,idle:1,wind:0,brn:0,sq:1};
LN.BASE=BASE;
LN.track=function(keys){let cur={...BASE};const out=[];for(const k of keys){cur={...cur,...k[1]};out.push([k[0],{...cur},k[2]||'inOut']);}return out;};
LN.at=function(tr,t){
  if(t<=tr[0][0])return{...tr[0][1]};
  for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<b[0]){const e=H.ease[b[2]](H.seg(t,a[0],b[0]));const o={};
      for(const k in b[1]){const va=a[1][k],vb=b[1][k];o[k]=(typeof vb==='number'&&typeof va==='number')?va+(vb-va)*e:(e<.5?va:vb);}return o;}}
  return{...tr[tr.length-1][1]};
};
// expression presets
LN.EX={
  neutral:{br:0,bh:0,ms:0,mo:0,lid:0,ew:1},
  determined:{br:-.7,bh:-.3,ms:.15,mo:0,lid:.15,ew:1},
  grin:{br:-.4,bh:.2,ms:.9,mo:.35,lid:0,ew:1},
  happy:{br:.1,bh:.4,ms:.8,mo:.1,lid:0,ew:1},
  sad:{br:.8,bh:.1,ms:-.6,mo:0,lid:.35,ew:1},
  tired:{br:.4,bh:-.2,ms:-.3,mo:0,lid:.6,ew:1},
  shock:{br:.6,bh:.9,ms:-.2,mo:.8,lid:0,ew:1.25},
  worried:{br:.9,bh:.5,ms:-.4,mo:.15,lid:0,ew:1.1},
  tempted:{br:.3,bh:.5,ms:.5,mo:.2,lid:.2,ew:1},
  disgust:{br:-.6,bh:-.2,ms:-.7,mo:.25,lid:.4,ew:.9},
  zombie:{br:.2,bh:-.3,ms:-.1,mo:.05,lid:.62,ew:1},
  confused:{br:.7,bh:.6,ms:-.25,mo:.28,lid:0,ew:1.1},
  angry:{br:-1,bh:-.4,ms:-.5,mo:.3,lid:.1,ew:1},
  calm:{br:-.2,bh:0,ms:.35,mo:0,lid:.25,ew:1},
  yawn:{br:.5,bh:.3,ms:0,mo:1,lid:.85,ew:1},
  chew:{br:.1,bh:.3,ms:.6,mo:.25,lid:.3,ew:1},
};

function walkPose(P){
  const ph=P.ph, run=P.run, A=H.lerp(.42,.78,run);
  const kb=p=>-.06-H.lerp(.8,1.75,run)*Math.pow(Math.max(0,Math.cos(p)),2)-run*.25;
  return {lF1:A*Math.sin(ph)+run*.15,lB1:A*Math.sin(ph+Math.PI)+run*.15,lF2:kb(ph),lB2:kb(ph+Math.PI),
    aF1:-H.lerp(.38,1.0,run)*Math.sin(ph),aB1:H.lerp(.38,1.0,run)*Math.sin(ph),aF2:H.lerp(.35,1.75,run),aB2:H.lerp(.35,1.75,run),
    lean:H.lerp(.04,.3,run),hd:-run*.15,flight:run*12*Math.max(0,Math.sin(2*ph))};
}
LN.stride=(s,run)=>4*182*Math.sin(H.lerp(.42,.78,run))*s*.92;

const D=a=>[Math.sin(a),Math.cos(a)];
function joints(P){
  const L=P.lean;
  const ank=(l1,l2)=>92*Math.cos(l1)+90*Math.cos(l1+l2);
  const lowest=Math.max(ank(P.lF1,P.lF2),ank(P.lB1,P.lB2));
  const hip=[0,-(lowest+12)+P.hy-(P.flight||0)];
  const up=[Math.sin(L),-Math.cos(L)];
  const at=d=>[hip[0]+up[0]*d,hip[1]+up[1]*d*P.sq];
  const sh=at(116),nk=at(126);const ha=L+P.hd;
  const hc=[nk[0]+Math.sin(ha)*46,nk[1]-Math.cos(ha)*46];
  const arm=(a1,a2,off)=>{const s0=[sh[0]+Math.cos(L)*off,sh[1]+Math.sin(L)*off];const A1=a1+L,A2=A1+a2;
    const e=[s0[0]+Math.sin(A1)*66,s0[1]+Math.cos(A1)*66];const w=[e[0]+Math.sin(A2)*60,e[1]+Math.cos(A2)*60];
    const h=[w[0]+Math.sin(A2)*11,w[1]+Math.cos(A2)*11];return{s:s0,e,w,h,A1,A2};};
  const leg=(l1,l2,off)=>{const h0=[hip[0]+off,hip[1]];const A2=l1+l2;const k=[h0[0]+Math.sin(l1)*92,h0[1]+Math.cos(l1)*92];
    const a=[k[0]+Math.sin(A2)*90,k[1]+Math.cos(A2)*90];return{h:h0,k,a,A2};};
  return{hip,sh,nk,hc,ha,L,aF:arm(P.aF1,P.aF2,5),aB:arm(P.aB1,P.aB2,-9),lF:leg(P.lF1,P.lF2,7),lB:leg(P.lB1,P.lB2,-7)};
}

// light vector in figure-local coords: from upper-front by default
function litN(ax,ay,bx,by,lv){const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;if(nx*lv[0]+ny*lv[1]<0){nx=-nx;ny=-ny;}return[nx,ny,dx/l,dy/l,l];}

function limb(c,pts,ws,gap,mode,lv){
  c.lineCap='round';c.lineJoin='round';
  if(mode==='full'){CV(c);c.lineWidth=Math.max(...ws)+gap*2;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.stroke();}
  IK(c);
  for(let i=0;i<pts.length-1;i++){c.lineWidth=ws[i];c.beginPath();c.moveTo(...pts[i]);c.lineTo(...pts[i+1]);c.stroke();}
  if(mode!=='full')return;
  CV(c);c.beginPath();
  for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const[nx,ny,dx,dy,l]=litN(a[0],a[1],b[0],b[1],lv);const w=ws[i]/2;
    // long rim cut along the lit edge
    const off=w-3.4;lens(c,a[0]+dx*l*.1+nx*off,a[1]+dy*l*.1+ny*off,a[0]+dx*l*.9+nx*off,a[1]+dy*l*.9+ny*off,1.9);
    // short gouges from the lit edge inward (form hatching)
    const n=Math.floor(l/8);for(let j=1;j<n;j++){const u=j/n,len=w*(.55+.35*Math.sin(j*2.3+i))*(1-Math.abs(u-.5)*.9);
      const px=a[0]+dx*l*u+nx*(w-5),py=a[1]+dy*l*u+ny*(w-5);gouge(c,px,py,px-nx*len+dx*3,py-ny*len+dy*3,2.6);}}
  c.fill();IK(c);
}
function boot(c,leg,mode){
  const A=leg.A2,fd=[Math.cos(A),-Math.sin(A)],a=leg.a;
  c.lineCap='round';
  if(mode==='full'){CV(c);c.lineWidth=26;c.beginPath();c.moveTo(a[0]-fd[0]*6,a[1]-fd[1]*6+4);c.lineTo(a[0]+fd[0]*28,a[1]+fd[1]*28+4);c.stroke();}
  IK(c);c.lineWidth=17;c.beginPath();c.moveTo(a[0]-fd[0]*6,a[1]-fd[1]*6+4);c.lineTo(a[0]+fd[0]*27,a[1]+fd[1]*27+5);c.stroke();
  if(mode==='full'){CV(c);c.lineWidth=2;c.beginPath();c.moveTo(a[0]-fd[0]*7+Math.sin(A)*7,a[1]-fd[1]*7+Math.cos(A)*7+4);c.lineTo(a[0]+fd[0]*30+Math.sin(A)*7,a[1]+fd[1]*30+Math.cos(A)*7+4);c.stroke();IK(c);}
}
function torsoPath(c){c.moveTo(-40,40);c.lineTo(41,40);c.quadraticCurveTo(36,0,29,-40);c.quadraticCurveTo(39,-82,33,-110);
  c.quadraticCurveTo(25,-131,0,-133);c.quadraticCurveTo(-33,-131,-38,-108);c.quadraticCurveTo(-37,-62,-30,-40);c.quadraticCurveTo(-37,0,-40,40);c.closePath();}
function torso(c,J,mode,lit){
  c.save();c.translate(J.hip[0],J.hip[1]);c.rotate(J.L);
  if(mode==='full'){CV(c);c.lineWidth=11;c.lineJoin='round';c.beginPath();torsoPath(c);c.stroke();}
  IK(c);c.beginPath();torsoPath(c);c.fill();
  if(mode==='full'){
    c.save();c.beginPath();torsoPath(c);c.clip();CV(c);
    // rim-light gouges along the lit edge, following the form
    c.beginPath();
    for(let i=0;i<15;i++){const y=-118+i*10.5;const ex=(y<-40?33-Math.abs(y+80)*.08:30+(y+40)*.27)+ (i===0?-6:0);const len=10+Math.sin(i*1.9)*5+(i%3)*5;
      if(lit>0)gouge(c,ex+2,y,ex-len,y+3,3.6);else gouge(c,-ex-2,y,-ex+len,y+3,3.6);}
    c.fill();
    // coat details: seam, toggles, pocket, belt
    c.lineCap='round';c.lineWidth=2.6;c.beginPath();c.moveTo(20,-118);c.quadraticCurveTo(24,-40,26,38);c.stroke();
    c.beginPath();for(const y of[-92,-62,-32])c.arc(13,y,3.2,0,7);c.fill();
    c.lineWidth=2.4;c.beginPath();c.moveTo(-6,6);c.lineTo(18,2);c.moveTo(-30,-36);c.quadraticCurveTo(0,-30,29,-38);c.stroke();
    c.beginPath();gouge(c,-30,-104,-18,-60,3.4);gouge(c,-24,-20,-16,30,3);c.fill();
    c.restore();IK(c);
  }
  c.restore();
}
function headSil(c){c.moveTo(-40,-6);c.bezierCurveTo(-44,-52,-6,-63,10,-59);c.bezierCurveTo(34,-55,45,-34,42,-12);c.lineTo(43,-2);
  c.quadraticCurveTo(46,5,54,15);c.quadraticCurveTo(51,21,44,21);c.lineTo(44,27);c.quadraticCurveTo(47,31,43,34);c.quadraticCurveTo(45,42,38,47);
  c.quadraticCurveTo(26,55,9,53);c.quadraticCurveTo(-14,53,-30,38);c.quadraticCurveTo(-42,22,-40,-6);c.closePath();}
function faceProfile(c){c.moveTo(42,-14);c.lineTo(43,-2);c.quadraticCurveTo(46,5,54,15);c.quadraticCurveTo(51,21,44,21);c.lineTo(44,27);c.quadraticCurveTo(47,31,43,34);c.quadraticCurveTo(45,42,38,47);c.quadraticCurveTo(26,55,9,53);}
function facePlane(c){c.moveTo(-1,-14);c.lineTo(42,-14);c.lineTo(43,-2);c.quadraticCurveTo(46,5,54,15);c.quadraticCurveTo(51,21,44,21);c.lineTo(44,27);c.quadraticCurveTo(47,31,43,34);
  c.quadraticCurveTo(45,42,38,47);c.quadraticCurveTo(26,55,9,53);c.quadraticCurveTo(-3,51,-6,40);c.quadraticCurveTo(-10,12,-1,-14);c.closePath();}
function head(c,r,J,P,mode,t,seed){
  for(const q of [c,r]){q.save();q.translate(J.hc[0],J.hc[1]);q.rotate(J.ha);}
  if(mode==='full'){CV(c);c.lineWidth=11;c.lineJoin='round';c.beginPath();headSil(c);c.stroke();}
  IK(c);c.beginPath();
  if(P.brn>0){c.save();c.beginPath();c.rect(-70,-15,140,90);c.clip();c.beginPath();headSil(c);c.fill();c.restore();}
  else{headSil(c);c.fill();}
  if(mode!=='full'){c.restore();r.restore();return;}
  c.save();c.beginPath();headSil(c);c.clip();
  CV(c);c.beginPath();facePlane(c);c.fill();
  c.lineCap='round';
  if(!(P.brn>0)){
    c.lineWidth=2.3;c.beginPath();for(let x=-34;x<=40;x+=7){c.moveTo(x,-29);c.lineTo(x+.6,-19);}c.stroke();
    c.lineWidth=2.6;c.beginPath();c.moveTo(-42,-17);c.quadraticCurveTo(0,-13,44,-18);c.stroke();
    c.beginPath();for(let i=0;i<4;i++){gouge(c,22-i*3,-40-i*4,-24+i*4,-36-i*5,3-i*.4);}c.fill();
  }
  // ear + hair strands carved in the dark side
  c.lineWidth=2.6;c.beginPath();c.arc(-17,14,8,-1.9,1.6);c.stroke();
  c.beginPath();gouge(c,-34,-6,-30,22,2.6);gouge(c,-27,-8,-26,8,2);c.fill();
  // face shading from the back cheek + under-chin
  IK(c);c.save();c.beginPath();facePlane(c);c.clip();
  c.beginPath();for(let i=0;i<9;i++){const y=-10+i*7,len=11+Math.sin(i*1.7)*3+(i>6?5:0);gouge(c,-7,y,-7+len,y+1.5,3.6);}
  for(let i=0;i<3;i++){gouge(c,10+i*9,54,16+i*9,44-i*2,3);}
  c.fill();
  c.lineWidth=4;c.lineJoin='round';c.beginPath();faceProfile(c);c.stroke();
  // features
  const bl=H.blink(t,seed);const eo=Math.max(.08,(1-bl)*(1-P.lid*.6)*P.ew);
  const by=-4-P.bh*4.5;
  c.lineWidth=5;c.beginPath();c.moveTo(4,by+P.br*2);c.lineTo(18,by-P.br*4.5);c.moveTo(25,by-P.br*4.5);c.lineTo(38,by+P.br*2);c.stroke();
  const ey=7;c.beginPath();c.ellipse(11+P.lx,ey+P.ly,3.6*P.ew,5.4*eo,0,0,Math.PI*2);c.ellipse(31+P.lx,ey+P.ly,3.6*P.ew,5.4*eo,0,0,Math.PI*2);c.fill();
  if(P.lid>.2){c.lineWidth=2.8;c.beginPath();const ly=ey-5.4*eo-.6;c.moveTo(5,ly);c.lineTo(17,ly);c.moveTo(25,ly);c.lineTo(37,ly);c.stroke();}
  c.beginPath();c.moveTo(43,10);c.quadraticCurveTo(38,20,44,21);c.closePath();c.fill();
  const mw=7.5+P.mo*2,s=P.ms,mo=P.mo,mx=32,my=32;
  c.beginPath();c.moveTo(mx-mw,my-s*3.5);c.quadraticCurveTo(mx,my+s*5.5,mx+mw,my-s*3.5);
  if(mo>.06){c.quadraticCurveTo(mx,my+s*5+mo*18,mx-mw,my-s*3.5);c.fill();}else{c.lineWidth=3.4;c.stroke();}
  c.restore();
  c.restore();
  if(!(P.brn>0)){const pa=Math.sin(t*3.1+seed)*.12-(P.hd||0)*.6;const px=8+Math.sin(pa)*-14,py=-62-Math.cos(pa)*12;
    CV(c);c.beginPath();c.arc(px,py,17,0,7);c.fill();IK(c);
    RD(r);r.beginPath();r.arc(px,py,13,0,7);r.fill();r.globalCompositeOperation='destination-out';r.lineWidth=2;r.beginPath();for(let i=0;i<6;i++){const a=i*1.05+.3;r.moveTo(px+Math.cos(a)*4,py+Math.sin(a)*4);r.lineTo(px+Math.cos(a)*11,py+Math.sin(a)*11);}r.stroke();r.globalCompositeOperation='source-over';}
  if(P.brn>0){
    const b=P.brn;
    c.save();c.beginPath();c.rect(-70,-90,140,76);c.clip();
    CV(c);c.beginPath();headSil(c);c.fill();
    IK(c);c.lineWidth=5;c.beginPath();c.ellipse(1,-12,40,44,0,Math.PI,Math.PI*2);c.stroke();c.restore();
    const bs=Math.min(1,b*1.15);
    r.save();RD(r);r.beginPath();r.rect(-70,-90,140,78);r.clip();r.beginPath();r.ellipse(2,-16,33*bs,38*bs,0,0,Math.PI*2);r.fill();
    r.globalCompositeOperation='destination-out';r.lineWidth=3;r.lineCap='round';r.beginPath();
    for(let i=0;i<11;i++){const x=-24+((i*13)%44),y=-46+((i*7)%26);r.moveTo(x,y);r.bezierCurveTo(x+6,y-8,x+11,y+7,x+17,y-1);}
    r.moveTo(2,-52);r.quadraticCurveTo(6,-34,1,-16);r.stroke();r.restore();
    c.save();c.translate(-36,-14);c.rotate(-b*.7);c.translate(0,-b*46);c.translate(36,14);
    IK(c);c.beginPath();c.moveTo(-41,-15);c.bezierCurveTo(-44,-52,-6,-63,10,-59);c.bezierCurveTo(34,-55,45,-34,43,-16);c.quadraticCurveTo(0,-11,-41,-15);c.fill();
    CV(c);c.lineWidth=2.3;c.beginPath();for(let x=-34;x<=40;x+=7){c.moveTo(x,-29);c.lineTo(x+.6,-20);}c.stroke();IK(c);
    c.restore();
  }
  c.restore();r.restore();
}
function scarf(L,J,P,t){
  const k=L.k,r=L.r;
  LN.B(L,c=>{c.save();c.translate(J.hip[0],J.hip[1]);c.rotate(J.L);});
  const wind=P.wind||0;
  const tail=c=>{ // flowing tail behind
    let x=-28,y=-124,a=-1.25+wind*.9-(P.run||0)*.8;const pts=[[x,y]];
    for(let i=1;i<=6;i++){a+=Math.sin(t*5.2-i*.9)*.13*(.4+wind+(P.run||0))+.12;x+=Math.sin(a)*-13;y+=Math.cos(a)*13;pts.push([x,y]);}
    c.moveTo(pts[0][0],pts[0][1]-8);for(let i=1;i<pts.length;i++){const w=8-i*.7;c.lineTo(pts[i][0],pts[i][1]-w);}
    for(let i=pts.length-1;i>=0;i--){const w=8-i*.7;c.lineTo(pts[i][0]+2,pts[i][1]+w);}c.closePath();};
  const band=c=>{c.ellipse(2,-125,37,13,-.04,0,Math.PI*2);c.moveTo(17,-121);c.lineTo(33,-119);c.lineTo(34,-80);c.lineTo(18,-82);c.closePath();};
  LN.spot(L,c=>{tail(c);band(c);});
  // knit stripes carved in red
  r.save();r.globalCompositeOperation='destination-out';r.lineWidth=2.6;r.beginPath();r.moveTo(18,-92);r.lineTo(34,-90);r.moveTo(18,-98);r.lineTo(34,-96);
  r.moveTo(-26,-131);r.quadraticCurveTo(0,-127,30,-131);r.stroke();r.restore();
  LN.B(L,c=>c.restore());
}
// props are drawn in hand frame: origin at hand, +y points away from the elbow
const PROPS={};LN.PROPS=PROPS;
function hand(c,a,mode){c.lineCap='round';if(mode==='full'){CV(c);c.beginPath();c.arc(a.h[0],a.h[1],20,0,7);c.fill();}IK(c);c.beginPath();c.arc(a.h[0],a.h[1],14.5,0,7);c.fill();
  c.beginPath();const A=a.A2+1.1;c.arc(a.h[0]+Math.sin(A)*9,a.h[1]+Math.cos(A)*9,6,0,7);c.fill();}

// main figure draw. returns world positions of hands/head.
function prep(P0,o){
  const t=o.t||0;let P={...P0};
  if(P.wk>0){const w=walkPose(P);for(const k of['lF1','lB1','lF2','lB2','aF1','aB1','aF2','aB2','lean','hd'])P[k]=H.lerp(P[k],w[k],P.wk);P.flight=w.flight*P.wk;}
  if(P.idle>0){const s=o.seed||0,i=P.idle;P.hy+=Math.sin(t*2.3+s)*2.2*i;P.lean+=Math.sin(t*2.3+1+s)*.012*i;P.hd+=Math.sin(t*1.4+s)*.035*i;
    P.aF1+=Math.sin(t*1.9+s)*.03*i;P.aB1+=Math.sin(t*1.7+2+s)*.03*i;}
  const J=joints(P);const rot=P.rot||0;
  const W=p=>{const x=p[0]*P.s*P.f,y=p[1]*P.s;return[P.x+x*Math.cos(rot)-y*Math.sin(rot),P.y+x*Math.sin(rot)+y*Math.cos(rot)];};
  return{P,J,W,rot,t};
}
LN.pos=(P0,o={})=>{const{J,W}=prep(P0,o);return{hF:W(J.aF.h),hB:W(J.aB.h),head:W(J.hc),hip:W(J.hip),J};};
LN.fig=function(L,P0,o={}){
  const{P,J,W,rot,t}=prep(P0,o);
  const lit=o.lit==null?1:o.lit;const lv=[.8*lit*Math.sign(P.f||1),-.6];
  const k=L.k;
  const place=c=>{c.save();c.translate(P.x,P.y);c.rotate(rot);c.scale(P.s*P.f,P.s);};
  if(o.shadow){const[sx,sy]=o.shadow;const sL={k,r:{save(){},restore(){},translate(){},rotate(){},scale(){}}};k.save();k.translate(P.x,P.y);k.transform(1,0,sx,sy,0,0);k.rotate(rot);k.scale(P.s*P.f,P.s);drawParts(sL,J,P,'sh',lit,lv,t,o);k.restore();}
  LN.B(L,place);
  drawParts(L,J,P,'full',lit,lv,t,o);
  LN.B(L,c=>c.restore());
  return{hF:W(J.aF.h),hB:W(J.aB.h),head:W(J.hc),hip:W(J.hip),J};
};
function drawParts(L,J,P,mode,lit,lv,t,o){
  const k=L.k;
  const arm=a=>{limb(k,[a.s,a.e,a.w],[27,21],5,mode,lv);hand(k,a,mode);};
  const prop=(a,name)=>{if(!name||!PROPS[name]||mode!=='full')return;LN.B(L,c=>{c.save();c.translate(a.h[0],a.h[1]);c.rotate(-a.A2);});LN.curA=a.A2;PROPS[name](L,t,o,P);LN.B(L,c=>c.restore());};
  const leg=l=>{limb(k,[l.h,l.k,l.a],[34,26],5,mode,lv);boot(k,l,mode);};
  if(P.pB&&P.pBback)prop(J.aB,P.pB);
  arm(J.aB);if(!P.pBback)prop(J.aB,P.pB);
  leg(J.lB);leg(J.lF);
  torso(k,J,mode,lit>0?1:-1);
  head(k,L.r,J,P,mode,t,o.seed||0);
  if(mode==='full')scarf(L,J,P,t);
  if(o.under&&mode==='full')o.under(J);
  arm(J.aF);prop(J.aF,P.pF);
}
})();
