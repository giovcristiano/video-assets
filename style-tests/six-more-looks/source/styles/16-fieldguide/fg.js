// FIELD GUIDE engine: paper, colour-pencil fill tiles, pen hatching, specimen rig, labels, trail-cam pass.
(function(){
const H=window.H; const FG={}; window.FG=FG;
const PI=Math.PI, TAU=PI*2;
const INK='#2a2017'; FG.INK=INK;
const C={cream:'#efe5cc',card:'#f3ecd8',skin:'#e0ab84',skinD:'#c88e68',hood:'#c98f3b',hoodD:'#a87430',pants:'#5b6c80',pantsD:'#46566a',
  shoe:'#ece4d2',band:'#b4432e',hair:'#4a3322',beard:'#6b4b31',navy:'#1d2840',navy2:'#2c3a58',sage:'#9aa776',leaf:'#5f8445',rust:'#b4432e',
  slate:'#5b6c80',ochre:'#c98f3b',soil:'#a17b56',soilD:'#6f5139',soilL:'#c4a47c',couch:'#4e7b74',couchD:'#3b5f5a',wood:'#9a6b43',sky:'#b9ccce',
  dawn:'#ecb57c',dawn2:'#f1d3a0',pink:'#d79f99',grey:'#8e8a80',iron:'#4d4d4f',white:'#f5f0e3',brain:'#dba6a0',brainD:'#c0847e',gold:'#d8a640',
  green:'#6f8f4e',blue:'#5d809f',bed:'#93a8b9',pizza:'#d6b06a',box:'#c9ad7f',screen:'#cfe6ef',lettuce:'#86a854',tomato:'#c9503a',bun:'#c98a45',sand:'#dcc79c'};
FG.C=C;
const hex2=(h,k)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*k);g=Math.round(g*k);b=Math.round(b*k);return'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('');};

// ---------- 2D value noise ----------
const n2=(x,y,s=0)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const h=(a,b)=>H.hash(a*157.31+b*311.7+s*91.3);return H.lerp(H.lerp(h(xi,yi),h(xi+1,yi),u),H.lerp(h(xi,yi+1),h(xi+1,yi+1),u),v);};
FG.n2=n2;

// ---------- tiles ----------
const TILES={};FG.TILES=TILES;
function pencilTile(hex,seed){const S=512,c=H.canvas(S,S),x=c.getContext('2d');x.fillStyle=hex;x.fillRect(0,0,S,S);
  const r=H.rng(seed);x.lineCap='round';
  for(let i=0;i<900;i++){const px=r()*S,py=r()*S,l=14+r()*40,a=-1.05+(r()-.5)*.3;const dark=r()<.55;
    x.strokeStyle=dark?`rgba(45,28,12,${.02+r()*.04})`:`rgba(255,250,236,${.03+r()*.07})`;x.lineWidth=1.4+r()*2.4;
    for(const ox of[-S,0,S])for(const oy of[-S,0,S]){const X=px+ox,Y=py+oy;if(X<-70||X>S+10||Y<-10||Y>S+70)continue;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();}}
  for(let i=0;i<2600;i++){x.fillStyle=`rgba(250,244,228,${.18+r()*.4})`;const s=1+r()*2.4;x.fillRect(r()*S,r()*S,s,s*.7);}
  return c;}
function hatchTile(dirs,sp,w,al){const S=512,c=H.canvas(S,S),x=c.getContext('2d');x.strokeStyle=`rgba(42,32,23,${al})`;x.lineCap='round';
  for(const d of dirs)for(let k=-40;k<=72;k++){const o=k*sp;x.lineWidth=w*(.7+.6*H.hash((((k%32)+32)%32)+d*7.7));x.beginPath();
    if(d===0){x.moveTo(o-S,-S);x.lineTo(o+2*S,2*S);}else{x.moveTo(o+2*S,-S);x.lineTo(o-S,2*S);}x.stroke();}
  return c;}
function speckTile(hex,seed){const c=pencilTile(hex,seed),x=c.getContext('2d'),r=H.rng(seed+5);x.globalCompositeOperation='destination-out';
  for(let i=0;i<500;i++){x.beginPath();x.arc(r()*512,r()*512,1+r()*r()*7,0,TAU);x.fillStyle=`rgba(0,0,0,${.4+r()*.6})`;x.fill();}return c;}

FG.setup=function(){
  let sd=1;for(const k in C)TILES[k]=pencilTile(C[k],sd++*13);
  TILES.hatch=hatchTile([0],16,2.6,.78);TILES.hatchF=hatchTile([0],12,1.9,.6);TILES.xhatch=hatchTile([0,1],14,2.4,.75);
  TILES.stampR=speckTile(C.rust,77);TILES.stampK=speckTile('#2a2017',78);
  // paper
  {const W=2560,Hh=1440,c=H.canvas(W,Hh),x=c.getContext('2d');
   const g=x.createRadialGradient(W/2,Hh*.45,200,W/2,Hh/2,1650);g.addColorStop(0,'#f3ead4');g.addColorStop(.7,'#ebdfc3');g.addColorStop(1,'#d9c9a6');x.fillStyle=g;x.fillRect(0,0,W,Hh);
   const w=320,h=180,s=H.canvas(w,h),sx=s.getContext('2d'),im=sx.createImageData(w,h),d=im.data;
   for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=n2(i/40,j/40,1)*.6+n2(i/12,j/12,2)*.4;const a=H.clamp((v-.55)*2.2);const p=(j*w+i)*4;d[p]=150;d[p+1]=110;d[p+2]=60;d[p+3]=a*38;}
   sx.putImageData(im,0,0);x.imageSmoothingQuality='high';x.drawImage(s,0,0,W,Hh);
   const r=H.rng(9);
   for(let i=0;i<70;i++){const X=r()*W,Y=r()*Hh,R=4+r()*r()*40;const gg=x.createRadialGradient(X,Y,0,X,Y,R);gg.addColorStop(0,`rgba(150,95,45,${.06+r()*.1})`);gg.addColorStop(1,'rgba(150,95,45,0)');x.fillStyle=gg;x.fillRect(X-R,Y-R,R*2,R*2);}
   x.lineCap='round';for(let i=0;i<1600;i++){const X=r()*W,Y=r()*Hh,a=r()*TAU,l=5+r()*22;x.strokeStyle=r()<.5?'rgba(120,90,55,.09)':'rgba(255,252,240,.28)';x.lineWidth=.6+r();x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a+1)*l*.5,Y+Math.sin(a+1)*l*.5,X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke();}
   // fine grain tile
   const gt=H.canvas(256,256),gx=gt.getContext('2d'),gi=gx.createImageData(256,256);for(let i=0;i<gi.data.length;i+=4){const v=r();gi.data[i]=gi.data[i+1]=gi.data[i+2]=v<.5?0:255;gi.data[i+3]=Math.abs(v-.5)*26;}gx.putImageData(gi,0,0);
   x.fillStyle=x.createPattern(gt,'repeat');x.fillRect(0,0,W,Hh);
   FG.PAPER=c;}
  // night-vision grain (alpha noise)
  {const gt=H.canvas(512,512),gx=gt.getContext('2d'),gi=gx.createImageData(512,512),r=H.rng(31);for(let i=0;i<gi.data.length;i+=4){const v=r();gi.data[i]=gi.data[i+1]=gi.data[i+2]=v<.5?0:255;gi.data[i+3]=Math.abs(v-.5)*150;}gx.putImageData(gi,0,0);FG.GRAIN=gt;}
};

// patterns are cached per context
const PC=new WeakMap();
FG.pat=(c,name)=>{let p=PC.get(c);if(!p){p={};PC.set(c,p);}if(!p[name]){const pt=c.createPattern(TILES[name],'repeat');pt.setTransform(new DOMMatrix([.5,0,0,.5,0,0]));p[name]=pt;}return p[name];};
FG.fill=(c,name,path,rule)=>{c.fillStyle=FG.pat(c,name);c.beginPath();path(c);c.fill(rule||'nonzero');};
FG.pen=(c,w=3,col=INK)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';};
FG.stroke=(c,path,w=3,col=INK)=>{FG.pen(c,w,col);c.beginPath();path(c);c.stroke();};
// fill + hatched shadow crescent + outline. lv = direction toward light (unit), k = shift amount
FG.shape=(c,tile,path,o={})=>{
  c.save();if(o.reg!==false)c.translate(2.5,2);FG.fill(c,tile,path);c.restore();
  if(o.k){c.save();c.beginPath();path(c);c.clip();c.fillStyle=FG.pat(c,o.ht||'hatch');c.beginPath();c.rect(-4000,-4000,8000,8000);
    c.translate(o.lv[0]*o.k,o.lv[1]*o.k);path(c);c.fill('evenodd');c.restore();}
  if(o.w!==0)FG.stroke(c,path,o.w||3.2);
};
FG.paper=(c)=>{c.drawImage(FG.PAPER,0,0,1920,1080);};

// ---------- geometry helpers ----------
function capsule(c,a,b,ra,rb){const dx=b[0]-a[0],dy=b[1]-a[1],ang=Math.atan2(dy,dx),h=PI/2;
  c.moveTo(a[0]+Math.cos(ang+h)*ra,a[1]+Math.sin(ang+h)*ra);c.lineTo(b[0]+Math.cos(ang+h)*rb,b[1]+Math.sin(ang+h)*rb);
  c.arc(b[0],b[1],rb,ang+h,ang-h,true);c.lineTo(a[0]+Math.cos(ang-h)*ra,a[1]+Math.sin(ang-h)*ra);c.arc(a[0],a[1],ra,ang-h,ang-3*h,true);c.closePath();}
FG.capsule=capsule;
// irregular painted blob (habitat vignette)
FG.blobPath=(c,cx,cy,rx,ry,seed,rough=.12,n=64)=>{for(let i=0;i<=n;i++){const a=i/n*TAU;const k=1+(n2(Math.cos(a)*2+5,Math.sin(a)*2+5,seed)-.5)*rough*2+(n2(Math.cos(a)*7+9,Math.sin(a)*7,seed+3)-.5)*rough*.7;
  const x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();};
FG.vignette=(c,tile,cx,cy,rx,ry,seed,o={})=>{c.save();
  c.globalAlpha=(o.alpha??1)*.35;FG.fill(c,tile,cc=>FG.blobPath(cc,cx,cy,rx*1.06,ry*1.08,seed+1,.16));
  c.globalAlpha=(o.alpha??1);FG.fill(c,tile,cc=>FG.blobPath(cc,cx,cy,rx,ry,seed,.12));
  // dry-brush streaks at the edge
  const r=H.rng(seed*7+1);c.globalAlpha=(o.alpha??1)*.5;c.fillStyle=FG.pat(c,tile);c.beginPath();
  for(let i=0;i<26;i++){const a=r()*TAU,k=.92+r()*.16,x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k,l=30+r()*70;c.ellipse(x,y,l,3+r()*5,a+PI/2+(r()-.5)*.4,0,TAU);}c.fill();
  c.restore();};
FG.tuft=(c,x,y,s=1,seed=0)=>{const r=H.rng(seed+3);FG.pen(c,2.2*s);c.beginPath();const n=4+Math.floor(r()*3);
  for(let i=0;i<n;i++){const a=-PI/2+(i/(n-1)-.5)*1.4+(r()-.5)*.2,l=(14+r()*16)*s;c.moveTo(x+(i-n/2)*3*s,y);c.quadraticCurveTo(x+(i-n/2)*3*s+Math.cos(a)*l*.3,y+Math.sin(a)*l*.6,x+(i-n/2)*3*s+Math.cos(a)*l,y+Math.sin(a)*l);}c.stroke();};
// ground line with tufts & pebbles (static)
FG.ground=(c,x0,x1,y,seed=1,o={})=>{const r=H.rng(seed);
  if(o.patch!==false)FG.vignette(c,o.tile||'sage',(x0+x1)/2,y+16,(x1-x0)/2,o.ph||34,seed,{alpha:o.alpha??.75});
  FG.pen(c,2.6);c.beginPath();for(let x=x0+40;x<=x1-40;x+=22){const yy=y+Math.sin(x*.013+seed)*2.5;x===x0+40?c.moveTo(x,yy):c.lineTo(x,yy);}c.stroke();
  FG.pen(c,1.6);c.beginPath();for(let i=0;i<14;i++){const x=x0+80+r()*(x1-x0-160),yy=y+8+r()*22,l=10+r()*30;c.moveTo(x,yy);c.lineTo(x+l,yy+(r()-.5)*2);}c.stroke();
  for(let i=0;i<7;i++){const x=x0+60+r()*(x1-x0-120);FG.tuft(c,x,y+1,.8+r()*.6,seed*13+i);}
  for(let i=0;i<5;i++){const x=x0+80+r()*(x1-x0-160),yy=y+6+r()*18,s=4+r()*6;FG.shape(c,'grey',cc=>cc.ellipse(x,yy,s*1.4,s,0,0,TAU),{w:1.8,reg:false});}
};

// ---------- text ----------
const F={sc:'"IM Fell English SC"',rm:'"IM Fell English"',hand:'Caveat',big:'"Playfair Display"'};FG.F=F;
FG.font=(kind,size)=>kind==='it'?`italic 400 ${size}px ${F.rm}`:kind==='hand'?`700 ${size}px ${F.hand}`:kind==='big'?`900 ${size}px ${F.big}`:kind==='sc'?`400 ${size}px ${F.sc}`:`400 ${size}px ${F.rm}`;
// write-on text (reveals left to right like a pen). p 0..1
FG.write=(c,str,x,y,kind,size,p=1,o={})=>{if(p<=0||!str)return 0;c.save();c.font=FG.font(kind,size);c.textAlign=o.align||'center';c.textBaseline='alphabetic';
  if(o.sp)c.letterSpacing=o.sp+'px';
  const w=c.measureText(str).width;const x0=o.align==='left'?x:o.align==='right'?x-w:x-w/2;
  if(p<1){c.beginPath();c.rect(x0-20,y-size*1.3,(w+40)*p,size*2);c.clip();}
  if(o.halo){c.lineWidth=o.halo;c.strokeStyle=o.haloCol||'#efe5cc';c.lineJoin='round';c.strokeText(str,x,y);}
  if(o.tile){c.fillStyle=FG.pat(c,o.tile);}else c.fillStyle=o.col||INK;c.fillText(str,x,y);c.restore();return w;};
FG.measure=(c,str,kind,size,sp)=>{c.save();c.font=FG.font(kind,size);if(sp)c.letterSpacing=sp+'px';const w=c.measureText(str).width;c.restore();return w;};
// pen underline flourish
FG.flourish=(c,x0,x1,y,p,col=C.rust,w=6)=>{if(p<=0)return;FG.pen(c,w,col);c.beginPath();const n=24;for(let i=0;i<=n*p;i++){const u=i/n,x=H.lerp(x0,x1,u),yy=y+Math.sin(u*PI)*-5+Math.sin(u*9)*1.2;i?c.lineTo(x,yy):c.moveTo(x,yy);}c.stroke();};
// leader-line callout: anchor (ax,ay) -> label at (lx,ly)
FG.callout=(c,ax,ay,lx,ly,str,p,o={})=>{if(p<=0)return;const e=H.ease.out(H.clamp(p*2));
  const size=o.size||40,al=o.align||(lx>ax?'left':'right');
  c.save();if(o.alpha!=null)c.globalAlpha=o.alpha;
  FG.pen(c,2.2,o.col||INK);c.beginPath();const ex=H.lerp(ax,lx,e),ey=H.lerp(ay,ly,e);c.moveTo(ax,ay);c.lineTo(ex,ey);c.stroke();
  c.beginPath();c.arc(ax,ay,5,0,TAU);c.fillStyle=o.col||INK;c.fill();
  if(p>.4){const s=H.type(str,p,.4,1);FG.write(c,s,lx+(al==='left'?10:-10),ly+size*.32,o.kind||'it',size,1,{align:al,col:o.col,halo:o.halo});}
  c.restore();};
// specimen label card
FG.card=(c,x,y,w,h,p,draw,o={})=>{if(p<=0)return;const s=H.ease.back(H.clamp(p));c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(s,s);
  c.fillStyle='rgba(60,40,20,.18)';c.fillRect(-w/2+8,-h/2+10,w,h);
  FG.fill(c,'card',cc=>cc.rect(-w/2,-h/2,w,h));FG.pen(c,3);c.strokeRect(-w/2+10,-h/2+10,w-20,h-20);FG.pen(c,1.4);c.strokeRect(-w/2+17,-h/2+17,w-34,h-34);
  if(o.pin){c.fillStyle=C.rust;c.beginPath();c.arc(0,-h/2+4,9,0,TAU);c.fill();FG.pen(c,2);c.stroke();}
  draw(c);c.restore();};
// rubber stamp
FG.stamp=(c,str,x,y,size,p,o={})=>{if(p<=0)return;const k=H.clamp(p/.18);const s=H.lerp(o.from||1.9,1,H.ease.out(k));c.save();c.translate(x,y);c.rotate(o.rot||-.06);c.scale(s,s);c.globalAlpha=H.clamp(k*1.4)*(o.alpha??.92);
  c.font=FG.font(o.kind||'big',size);if(o.sp)c.letterSpacing=o.sp+'px';const w=c.measureText(str).width;const tile=o.tile||'stampR';
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=FG.pat(c,tile);c.fillText(str,0,size*.04);
  if(o.box!==false){c.strokeStyle=FG.pat(c,tile);c.lineWidth=size*.07;c.strokeRect(-w/2-size*.3,-size*.68,w+size*.6,size*1.34);}
  c.restore();};

// ---------- rig ----------
const BASE={x:960,y:860,s:1,f:1,rot:0,lean:0,hd:0,hy:0,gnd:1,sq:1,puff:0,belly:1,
  aF1:.12,aF2:.25,aB1:-.08,aB2:.25,lF1:.05,lF2:-.05,lB1:-.06,lB2:-.03,
  br:0,bh:0,ms:.1,mo:0,lid:0,lx:.2,ly:0,ew:1,band:1,wk:0,ph:0,run:0,idle:1,shine:0,hO:0,hOB:0,chew:0,blush:0,tired:0};
FG.BASE=BASE;
FG.track=keys=>{let cur={...BASE};const out=[];for(const k of keys){cur={...cur,...k[1]};out.push([k[0],{...cur},k[2]||'inOut']);}return out;};
FG.at=(tr,t)=>{if(t<=tr[0][0])return{...tr[0][1]};
  for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<b[0]){const e=H.ease[b[2]](H.seg(t,a[0],b[0]));const o={};
    for(const k in b[1]){const va=a[1][k],vb=b[1][k];o[k]=(typeof vb==='number'&&typeof va==='number')?va+(vb-va)*e:(e<.5?va:vb);}return o;}}
  return{...tr[tr.length-1][1]};};
FG.EX={
  neutral:{br:0,bh:0,ms:.1,mo:0,lid:0,ew:1},
  proud:{br:-.3,bh:.3,ms:.6,mo:0,lid:.25,ew:1},
  determined:{br:-.8,bh:0,ms:.1,mo:0,lid:.2,ew:1},
  grin:{br:-.2,bh:.4,ms:1,mo:.45,lid:0,ew:1},
  shout:{br:-.5,bh:.6,ms:.6,mo:1,lid:0,ew:1.1},
  happy:{br:.2,bh:.4,ms:.8,mo:.15,lid:.1,ew:1},
  strain:{br:-1,bh:-.2,ms:-.5,mo:.35,lid:.45,ew:.9},
  disgust:{br:-.7,bh:-.2,ms:-.8,mo:.25,lid:.5,ew:.9},
  sad:{br:.9,bh:.2,ms:-.6,mo:0,lid:.45,ew:1},
  tired:{br:.4,bh:-.1,ms:-.3,mo:0,lid:.6,ew:1},
  zombie:{br:.1,bh:-.2,ms:-.15,mo:.08,lid:.55,ew:1},
  shock:{br:.6,bh:1,ms:-.3,mo:.8,lid:0,ew:1.3},
  confused:{br:.8,bh:.6,ms:-.3,mo:.2,lid:0,ew:1.1},
  yawn:{br:.5,bh:.4,ms:0,mo:1,lid:.9,ew:1},
  chew:{br:.1,bh:.3,ms:.5,mo:.15,lid:.3,ew:1},
  calm:{br:-.2,bh:0,ms:.4,mo:0,lid:.3,ew:1},
  worried:{br:1,bh:.5,ms:-.4,mo:.15,lid:0,ew:1.1},
};
const TH=96,SHN=92,UA=74,FA=66,TOR=126,NK=142;
function walkPose(P){const ph=P.ph,run=P.run,A=H.lerp(.4,.74,run);
  const kb=p=>-.1-H.lerp(.75,1.75,run)*Math.pow(Math.max(0,Math.cos(p)),2)-run*.25;
  return{lF1:A*Math.sin(ph)+run*.22,lB1:A*Math.sin(ph+PI)+run*.22,lF2:kb(ph),lB2:kb(ph+PI),
    aF1:-H.lerp(.35,1.05,run)*Math.sin(ph)+run*.1,aB1:H.lerp(.35,1.05,run)*Math.sin(ph)+run*.1,aF2:H.lerp(.3,1.7,run),aB2:H.lerp(.3,1.7,run),
    lean:H.lerp(.03,.26,run),hd:-run*.12,flight:run*16*Math.max(0,Math.sin(2*ph)),hyw:-Math.abs(Math.cos(ph))*(4+run*4)};}
FG.stride=(s,run)=>4*188*Math.sin(H.lerp(.4,.74,run))*s*.88;
function joints(P){const L=P.lean;
  const ank=(l1,l2)=>TH*Math.cos(l1)+SHN*Math.cos(l1+l2);
  const hy=P.gnd?-(Math.max(ank(P.lF1,P.lF2),ank(P.lB1,P.lB2))+16)+P.hy-(P.flight||0):P.hy;
  const hip=[0,hy],up=[Math.sin(L),-Math.cos(L)];const at=d=>[hip[0]+up[0]*d*P.sq,hip[1]+up[1]*d*P.sq];
  const sh=at(TOR),nk=at(NK),ha=L+P.hd,hc=[nk[0]+Math.sin(ha)*46,nk[1]-Math.cos(ha)*46];
  const arm=(a1,a2,off)=>{const s0=[sh[0]+Math.cos(L)*off,sh[1]+Math.sin(L)*off];const A1=a1+L,A2=A1+a2;
    const e=[s0[0]+Math.sin(A1)*UA,s0[1]+Math.cos(A1)*UA],w=[e[0]+Math.sin(A2)*FA,e[1]+Math.cos(A2)*FA],h=[w[0]+Math.sin(A2)*12,w[1]+Math.cos(A2)*12];return{s:s0,e,w,h,A1,A2};};
  const leg=(l1,l2,off)=>{const h0=[hip[0]+off,hip[1]],A2=l1+l2,k=[h0[0]+Math.sin(l1)*TH,h0[1]+Math.cos(l1)*TH],a=[k[0]+Math.sin(A2)*SHN,k[1]+Math.cos(A2)*SHN];return{h:h0,k,a,A1:l1,A2};};
  return{hip,sh,nk,hc,ha,L,aF:arm(P.aF1,P.aF2,4),aB:arm(P.aB1,P.aB2,-8),lF:leg(P.lF1,P.lF2,6),lB:leg(P.lB1,P.lB2,-6)};}
const LV=[.55,-.83];
function torsoPath(c,P){const p=P.puff||0,b=P.belly;
  c.moveTo(-31,10);c.bezierCurveTo(-40,-36,-42,-92,-30,-122);c.quadraticCurveTo(-16,-142,4,-141);c.quadraticCurveTo(28,-140,33,-116);
  c.bezierCurveTo(42+p*16,-96,44+p*10+b*4,-62,47+b*8,-34);c.quadraticCurveTo(47+b*7,2,30,10);c.closePath();}
function headPath(c){c.moveTo(-36,-6);c.bezierCurveTo(-40,-46,-6,-58,16,-52);c.bezierCurveTo(34,-46,42,-30,41,-14);
  c.quadraticCurveTo(44,-6,51,6);c.quadraticCurveTo(52,11,44,12);c.quadraticCurveTo(46,17,43,21);c.quadraticCurveTo(46,26,42,30);
  c.quadraticCurveTo(43,42,28,46);c.quadraticCurveTo(8,50,-6,38);c.quadraticCurveTo(-22,30,-32,16);c.quadraticCurveTo(-37,6,-36,-6);c.closePath();}
function hairPath(c){c.moveTo(-40,10);c.bezierCurveTo(-46,-44,-6,-62,18,-54);c.bezierCurveTo(32,-50,40,-38,40,-28);c.quadraticCurveTo(30,-36,18,-33);
  c.quadraticCurveTo(4,-30,-2,-18);c.quadraticCurveTo(-8,-2,-14,6);c.quadraticCurveTo(-22,14,-40,10);c.closePath();}
function beardPath(c){c.moveTo(-8,4);c.quadraticCurveTo(-4,22,8,26);c.quadraticCurveTo(22,30,30,24);c.quadraticCurveTo(38,22,45,25);c.quadraticCurveTo(46,30,42,30);
  c.quadraticCurveTo(44,44,28,48);c.quadraticCurveTo(6,52,-8,40);c.quadraticCurveTo(-22,31,-30,18);c.quadraticCurveTo(-20,12,-8,4);c.closePath();}
function limb(c,a,b,ra,rb,tile,ht){FG.shape(c,tile,cc=>capsule(cc,a,b,ra,rb),{k:Math.min(ra,rb)*.75,lv:LV,ht:ht||'hatch',w:3});}
function shoe(c,leg,tile){const A=leg.A2*.55;c.save();c.translate(leg.a[0],leg.a[1]);c.rotate(-A);
  const p=cc=>{cc.moveTo(-15,-12);cc.quadraticCurveTo(-20,4,-15,15);cc.lineTo(38,15);cc.quadraticCurveTo(48,13,45,4);cc.quadraticCurveTo(40,-4,22,-6);cc.quadraticCurveTo(8,-9,4,-16);cc.closePath();};
  FG.shape(c,'shoe',p,{k:6,lv:[0,-1],ht:'hatchF'});
  FG.pen(c,2.4);c.beginPath();c.moveTo(-17,9);c.lineTo(44,9);c.stroke();
  FG.pen(c,4,C.rust);c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(12,-2,24,2);c.stroke();
  FG.pen(c,1.8);c.beginPath();c.moveTo(10,-8);c.lineTo(16,-3);c.moveTo(15,-9);c.lineTo(21,-4);c.stroke();
  c.restore();
  // jogger cuff
  c.save();c.translate(leg.a[0],leg.a[1]);c.rotate(-leg.A2);FG.shape(c,tile,cc=>cc.roundRect(-15,-16,30,14,5),{w:2.6});c.restore();}
function hand(c,a,open,tile='skin'){c.save();c.translate(a.h[0],a.h[1]);c.rotate(-a.A2);
  if(open){FG.shape(c,tile,cc=>{cc.moveTo(-10,-8);cc.quadraticCurveTo(-13,14,-6,24);cc.quadraticCurveTo(0,30,6,24);cc.quadraticCurveTo(12,10,10,-8);cc.closePath();},{w:2.6});
    FG.shape(c,tile,cc=>cc.ellipse(13,0,5,10,-.5,0,TAU),{w:2.4,reg:false});FG.pen(c,1.6);c.beginPath();c.moveTo(-3,12);c.lineTo(-3,24);c.moveTo(2,12);c.lineTo(2,25);c.stroke();}
  else{FG.shape(c,tile,cc=>cc.ellipse(0,2,12,13,0,0,TAU),{w:2.6});FG.pen(c,1.8);c.beginPath();c.moveTo(-6,6);c.quadraticCurveTo(0,9,6,6);c.stroke();}
  c.restore();
  // cuff
  c.save();c.translate(a.w[0],a.w[1]);c.rotate(-a.A2);c.restore();}
const PROPS={};FG.PROPS=PROPS;
function prep(P0,o){const t=o.t||0;const P={...P0};
  if(P.wk>0){const w=walkPose(P);for(const k of['lF1','lB1','lF2','lB2','aF1','aB1','aF2','aB2','lean','hd'])P[k]=H.lerp(P[k],w[k],P.wk);P.flight=w.flight*P.wk;P.hy+=w.hyw*P.wk;}
  if(P.idle>0){const s=o.seed||0,i=P.idle;P.sq+=Math.sin(t*2.2+s)*.008*i;P.lean+=Math.sin(t*1.3+1+s)*.012*i;P.hd+=Math.sin(t*1.1+s)*.035*i;
    P.aF1+=Math.sin(t*1.7+s)*.03*i;P.aB1+=Math.sin(t*1.5+2+s)*.03*i;}
  if(P.chew>0){P.mo=H.lerp(P.mo,.12+.25*Math.max(0,Math.sin(t*14)),P.chew);}
  const J=joints(P);return{P,J,t};}
FG.fig=function(c,P0,o={}){
  const{P,J,t}=prep(P0,o);
  c.save();c.translate(P.x,P.y);c.rotate(P.rot);c.scale(P.s*P.f,P.s);
  if(o.shadow!==false&&P.gnd){c.save();c.fillStyle='rgba(60,40,20,.18)';c.beginPath();c.ellipse(J.hip[0]*.3+10,4,95,11,0,0,TAU);c.fill();c.restore();}
  const arm=(a,tile,back)=>{limb(c,a.s,a.e,16,14,tile);limb(c,a.e,a.w,14,12,tile);hand(c,a,back?P.hOB:P.hO,back?'skinD':'skin');};
  const leg=(l,tile)=>{limb(c,l.h,l.k,23,18,tile);limb(c,l.k,l.a,18,14,tile);shoe(c,l,tile);};
  const prop=(a,name,back)=>{if(!name||!PROPS[name])return;c.save();c.translate(a.h[0],a.h[1]);c.rotate(-a.A2);FG.curA=a.A2;PROPS[name](c,t,o,P,back);c.restore();};
  if(o.behind)o.behind(c,J,P);
  arm(J.aB,'hoodD',1);prop(J.aB,P.pB,1);
  leg(J.lB,'pantsD');leg(J.lF,'pants');
  // torso
  c.save();c.translate(J.hip[0],J.hip[1]);c.rotate(J.L);c.scale(1,P.sq);
  // hood bunched behind neck
  FG.shape(c,'hoodD',cc=>{cc.moveTo(-30,-118);cc.quadraticCurveTo(-52,-130,-40,-150);cc.quadraticCurveTo(-24,-160,-6,-146);cc.closePath();},{w:3});
  FG.shape(c,'hood',cc=>torsoPath(cc,P),{k:16,lv:LV,ht:'hatch'});
  FG.pen(c,2.4);c.beginPath();c.moveTo(-33,-6);c.quadraticCurveTo(8,0,42,-6);c.stroke(); // waistband
  c.beginPath();c.moveTo(0,-14);c.quadraticCurveTo(2,-48,30,-52);c.stroke(); // pocket
  FG.pen(c,2);c.beginPath();c.moveTo(26,-128);c.quadraticCurveTo(30,-108,27,-92);c.moveTo(18,-130);c.quadraticCurveTo(21,-112,18,-98);c.stroke();
  c.fillStyle=INK;c.beginPath();c.arc(27,-90,3,0,TAU);c.arc(18,-96,3,0,TAU);c.fill();
  c.restore();
  // neck + head
  c.save();c.translate(J.hc[0],J.hc[1]);c.rotate(J.ha);
  FG.shape(c,'skinD',cc=>cc.roundRect(-16,26,26,36,8),{w:2.6});
  drawHead(c,P,t,o.seed||0);
  c.restore();
  if(o.mid)o.mid(c,J,P);
  arm(J.aF,'hood',0);prop(J.aF,P.pF,0);
  c.restore();
  const W=p=>{const x=p[0]*P.s*P.f,y=p[1]*P.s,cr=Math.cos(P.rot),sr=Math.sin(P.rot);return[P.x+x*cr-y*sr,P.y+x*sr+y*cr];};
  return{hF:W(J.aF.h),hB:W(J.aB.h),head:W(J.hc),hip:W(J.hip),nk:W(J.nk),J,W};
};
FG.pos=(P0,o={})=>{const{P,J}=prep(P0,o);const W=p=>{const x=p[0]*P.s*P.f,y=p[1]*P.s,cr=Math.cos(P.rot),sr=Math.sin(P.rot);return[P.x+x*cr-y*sr,P.y+x*sr+y*cr];};return{hF:W(J.aF.h),hB:W(J.aB.h),head:W(J.hc),hip:W(J.hip),W,J};};
function drawHead(c,P,t,seed){
  FG.shape(c,'skin',headPath,{k:13,lv:[.6,-.8],ht:'hatchF',w:0});
  c.save();c.beginPath();headPath(c);c.clip();
  FG.fill(c,'hair',hairPath);FG.fill(c,'beard',beardPath);
  // beard texture strokes
  FG.pen(c,1.6,'rgba(42,32,23,.55)');c.beginPath();const r=H.rng(5);for(let i=0;i<34;i++){const x=-24+r()*64,y=22+r()*24;c.moveTo(x,y);c.lineTo(x+2,y+5);}c.stroke();
  FG.pen(c,1.6,'rgba(42,32,23,.5)');c.beginPath();for(let i=0;i<20;i++){const x=-34+r()*50,y=-44+r()*40;c.moveTo(x,y);c.quadraticCurveTo(x+6,y-3,x+12,y+1);}c.stroke();
  if(P.blush>0){c.globalAlpha=P.blush*.5;c.fillStyle=C.rust;c.beginPath();c.ellipse(24,8,9,6,0,0,TAU);c.fill();c.globalAlpha=1;}
  // headband
  if(P.band>0){c.save();c.globalAlpha=Math.min(1,P.band);c.translate(0,-(1-Math.min(1,P.band))*0);FG.shape(c,'band',cc=>{cc.moveTo(-50,-30);cc.quadraticCurveTo(0,-42,50,-38);cc.lineTo(50,-24);cc.quadraticCurveTo(0,-28,-50,-14);cc.closePath();},{w:2.6,reg:false});c.restore();}
  c.restore();
  FG.stroke(c,headPath,3.2);
  // ear
  FG.shape(c,'skinD',cc=>{cc.moveTo(-6,-6);cc.bezierCurveTo(-20,-12,-24,12,-8,16);cc.quadraticCurveTo(-2,6,-6,-6);},{w:2.4,reg:false});
  // headband knot tails
  if(P.band>0){const w=Math.sin(t*7+seed)*.25;c.save();c.globalAlpha=Math.min(1,P.band);c.translate(-36,-24);
    for(const k of[0,1]){c.save();c.rotate(.5+k*.5+w*(k?1:-1));FG.shape(c,'band',cc=>{cc.moveTo(0,-5);cc.quadraticCurveTo(-14,-2,-26,6+k*4);cc.lineTo(-24,14+k*4);cc.quadraticCurveTo(-12,6,0,5);cc.closePath();},{w:2.2,reg:false});c.restore();}
    c.restore();}
  // eye
  const bl=H.blink(t,seed+2);const ew=P.ew;const lid=H.clamp(Math.max(P.lid,bl));
  c.save();c.translate(22,-5);c.scale(ew,ew);
  if(P.shine>0){const g=c.createRadialGradient(1,0,0,1,0,38);g.addColorStop(0,`rgba(255,255,255,${P.shine})`);g.addColorStop(.3,`rgba(255,255,255,${.6*P.shine})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(1,0,38,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(1,0,10,8,0,0,TAU);c.fill();c.restore();}
  else{
  const eye=cc=>{cc.moveTo(-9,0);cc.quadraticCurveTo(0,-9,11,-1);cc.quadraticCurveTo(2,7,-9,0);cc.closePath();};
  c.fillStyle='#f7f1e4';c.beginPath();eye(c);c.fill();
  c.save();c.beginPath();eye(c);c.clip();c.fillStyle=INK;c.beginPath();c.arc(3+P.lx*4,P.ly*3,4.6,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(4.5+P.lx*4,-1.6+P.ly*3,1.4,0,TAU);c.fill();
  if(lid>0.02){c.fillStyle=FG.pat(c,'skin');c.fillRect(-14,-12,30,3+lid*16);FG.pen(c,2.6);c.beginPath();c.moveTo(-10,-9+lid*16);c.quadraticCurveTo(1,-11+lid*16,12,-8+lid*16);c.stroke();}
  c.restore();
  FG.pen(c,2.6);c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(0,-9,11,-1);c.stroke();FG.pen(c,1.6);c.beginPath();c.moveTo(-9,0);c.quadraticCurveTo(2,7,11,-1);c.stroke();
  c.restore();}
  // brow
  const by=-19-P.bh*5;FG.pen(c,5.5,C.hair);c.beginPath();c.moveTo(10,by+P.br*2);c.quadraticCurveTo(22,by-4-P.br*1,34,by-P.br*7);c.stroke();
  // nose line + nostril
  FG.pen(c,2);c.beginPath();c.moveTo(43,10);c.quadraticCurveTo(39,8,40,4);c.stroke();
  // mouth
  const mx=40,my=24,s=P.ms,mo=P.mo;
  c.save();
  if(mo>.08){const oh=4+mo*16;c.fillStyle='#5a2a20';c.beginPath();c.moveTo(mx+3,my-2-s*2);c.quadraticCurveTo(mx-6,my-4,mx-12,my-s*5);c.quadraticCurveTo(mx-8,my+oh,mx+3,my+oh*.8);c.closePath();c.fill();FG.pen(c,2.6);c.stroke();
    c.fillStyle='#f5efe0';c.fillRect(mx-9,my-3,10,3);}
  else{FG.pen(c,3);c.beginPath();c.moveTo(mx+3,my);c.quadraticCurveTo(mx-6,my+s*2,mx-13,my-s*6);c.stroke();}
  c.restore();
}

// ---------- trail-cam post pass (screen space) ----------
FG.nightVision=(c,t,o={})=>{c.save();c.setTransform(1,0,0,1,0,0);const W=c.canvas.width,Hh=c.canvas.height;
  if(!FG.NVV){const v=H.canvas(640,360),x=v.getContext('2d');const g=x.createRadialGradient(320,175,0,320,180,420);g.addColorStop(0,'rgb(255,255,255)');g.addColorStop(.45,'rgb(215,215,215)');g.addColorStop(1,'rgb(25,32,25)');x.fillStyle=g;x.fillRect(0,0,640,360);FG.NVV=v;}
  c.globalCompositeOperation='color';c.fillStyle='#7fa07a';c.fillRect(0,0,W,Hh);
  c.globalCompositeOperation='multiply';c.drawImage(FG.NVV,0,0,W,Hh);
  c.globalCompositeOperation='source-over';const f=Math.floor(t*30);const ox=Math.floor(H.hash(f)*512),oy=Math.floor(H.hash(f+3.1)*512);
  if(!FG._gp||FG._gc!==c){FG._gp=c.createPattern(FG.GRAIN,'repeat');FG._gc=c;}c.fillStyle=FG._gp;c.translate(-ox,-oy);c.globalAlpha=.22;c.fillRect(0,0,W+512,Hh+512);
  c.restore();};
// 5x7 pixel font for the camera HUD
const GL={'0':'01110100011001110101110011000101110','1':'00100011000010000100001000010001110','2':'01110100010000100010001000100011111','3':'11110000010000101110000010000111110',
 '4':'00010001100101010010111110001000010','5':'11111100001111000001000011000101110','6':'00110010001000011110100011000101110','7':'11111000010001000100010000100001000',
 '8':'01110100011000101110100011000101110','9':'01110100011000101111000010001001100',':':'00000011000110000000011000110000000','/':'00001000010001000100010001000010000',
 '-':'00000000000000011111000000000000000',' ':'00000000000000000000000000000000000','°':'01100100101001001100000000000000000','.':'00000000000000000000000000110001100',
 'A':'01110100011000111111100011000110001','C':'01110100011000010000100001000101110','M':'10001110111010110101100011000110001','R':'11110100011000111110101001001010001',
 'E':'11111100001000011110100001000011111','T':'11111001000010000100001000010000100','I':'01110001000010000100001000010001110','L':'10000100001000010000100001000011111',
 'O':'01110100011000110001100011000101110','N':'10001110011010110011100011000110001','J':'00111000100001000010000101001001100','P':'11110100011000111110100001000010000',
 'S':'01111100001000001110000010000111110','U':'10001100011000110001100011000101110','D':'11110100011000110001100011000111110','F':'11111100001000011110100001000010000',
 'H':'10001100011000111111100011000110001','K':'10001100101010011000101001001010001','B':'11110100011000111110100011000111110','G':'01110100011000010111100011000101111','W':'10001100011000110101101011101110001','Y':'10001100010101000100001000010000100','Q':'01110100011000110001101011001001101','V':'10001100011000110001100010101000100'};
FG.pix=(c,str,x,y,px,col='#fff',align='left')=>{const w=str.length*6*px-px;let x0=align==='right'?x-w:align==='center'?x-w/2:x;c.fillStyle=col;
  for(const ch of str){const g=GL[ch]||GL[' '];for(let i=0;i<35;i++)if(g[i]==='1')c.fillRect(x0+(i%5)*px,y+Math.floor(i/5)*px,px*.92,px*.92);x0+=6*px;}return w;};

// ---------- misc drawn objects ----------
FG.dandelion=(c,x,y,R,p,col,seed)=>{if(p<=0||p>=1)return;const r=H.rng(seed),e=H.ease.out(p),fade=1-H.clamp((p-.6)/.4);c.save();c.globalAlpha=fade;
  const n=26;FG.pen(c,2.2,col);c.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU+r()*.15,rr=R*e*(.8+r()*.3),dr=p*p*R*.3;c.moveTo(x+Math.cos(a)*rr*.15,y+Math.sin(a)*rr*.15+dr*.2);c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr+dr);}c.stroke();
  c.fillStyle=col;for(let i=0;i<n;i++){const a=i/n*TAU+H.hash(seed+i)*.15,rr=R*e*(.8+H.hash(seed+i*3)*.3),dr=p*p*R*.3;const X=x+Math.cos(a)*rr,Y=y+Math.sin(a)*rr+dr;
    c.beginPath();c.arc(X,Y,4,0,TAU);c.fill();FG.pen(c,1.2,col);c.beginPath();for(let k=-2;k<=2;k++){const b=a+k*.25;c.moveTo(X,Y);c.lineTo(X+Math.cos(b)*12,Y+Math.sin(b)*12);}c.stroke();}
  c.restore();};
})();
