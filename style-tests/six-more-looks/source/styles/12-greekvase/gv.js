// BLACK-FIGURE GREEK VASE: core library (vase surface, borders, rig, props, type)
(function(){
const H=window.H, PI=Math.PI, TAU=PI*2;
const G={}; window.G=G;
G.CLAY='#d2703a'; G.CLAYL='#e48d55'; G.CLAYD='#a5502a'; G.INC='#e8935a';
G.BLK='#1b120d'; G.RED='#82261a'; G.WHT='#f2e6cc';
G.R=1300; G.BW=4500; G.BH=1080; G.TOP=94; G.BOT=986; G.GY=884;
G.PW=2240; G.DIV=210;
const clamp=H.clamp, lerp=H.lerp;
G.font=(s,w=900)=>`${w} ${s}px Cinzel`;

// ---------------- textures (lazy, sized to the real backing canvas) ----------------
const TW=1200;
function mkTex(k){
  const c=H.canvas(Math.round(TW*k),Math.round(1080*k)),x=c.getContext('2d');x.scale(k,k);
  x.fillStyle=G.CLAY;x.fillRect(0,0,TW,1080);
  const r=H.rng(11);
  for(let i=0;i<110;i++){const bx=r()*TW,by=r()*1080,rad=40+r()*300,light=r()<.5,a=.04+r()*.09;
    for(const ox of[-TW,0,TW]){const g=x.createRadialGradient(bx+ox,by,0,bx+ox,by,rad);
      g.addColorStop(0,light?`rgba(245,170,110,${a})`:`rgba(110,40,15,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(bx+ox-rad,by-rad,rad*2,rad*2);}}
  for(let i=0;i<60;i++){const y=r()*1080;x.strokeStyle=r()<.55?`rgba(100,38,12,${.015+r()*.03})`:`rgba(255,205,160,${.015+r()*.03})`;
    x.lineWidth=.6+r()*2.4;x.beginPath();x.moveTo(-5,y);x.lineTo(TW+5,y+(r()-.5)*1.5);x.stroke();}
  const id=x.getImageData(0,0,c.width,c.height),d=id.data;let s=12345;
  for(let i=0;i<d.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const n=((s>>8)&255)/255-.5;const v=n*16;d[i]+=v;d[i+1]+=v*.8;d[i+2]+=v*.6;}
  x.putImageData(id,0,0);
  return c;
}
const MW=760; // meander tile (10 cells of 76)
function mkMeander(k){
  const c=H.canvas(Math.round(MW*k),Math.round(G.TOP*k)),x=c.getContext('2d');x.scale(k,k);
  x.fillStyle=G.BLK;x.fillRect(0,0,MW,9);x.fillRect(0,G.TOP-12,MW,9);
  x.strokeStyle=G.BLK;x.lineWidth=8.5;x.lineJoin='miter';x.lineCap='square';
  for(let i=0;i<10;i++){const o=i*76;x.beginPath();x.moveTo(o,72);x.lineTo(o,22);x.lineTo(o+58,22);x.lineTo(o+58,60);x.lineTo(o+20,60);x.lineTo(o+20,38);x.lineTo(o+40,38);x.lineTo(o+40,46);
    x.moveTo(o,72);x.lineTo(o+76,72);x.stroke();}
  return c;
}
const RW=520;
function mkRays(k){
  const h=1080-G.BOT,c=H.canvas(Math.round(RW*k),Math.round(h*k)),x=c.getContext('2d');x.scale(k,k);
  x.fillStyle=G.BLK;x.fillRect(0,2,RW,8);x.fillRect(0,h-10,RW,10);
  for(let i=0;i<10;i++){const o=i*52;x.beginPath();x.moveTo(o+4,h-14);x.quadraticCurveTo(o+20,40,o+26,16);x.quadraticCurveTo(o+32,40,o+48,h-14);x.closePath();x.fill();}
  x.fillStyle=G.RED;for(let i=0;i<10;i++){x.beginPath();x.arc(i*52+52,h-30,4,0,TAU);x.fill();}
  return c;
}
G.ensure=(ctx)=>{
  const k=ctx.canvas.width/1920;
  if(G.k===k&&G.B)return;
  G.k=k;G.B=H.canvas(Math.round(G.BW*k),Math.round(G.BH*k));G.BX=G.B.getContext('2d');
  G.tex=mkTex(k);G.mea=mkMeander(k);G.ray=mkRays(k);
};

// ---------------- anim helpers ----------------
G.mix=(a,b,f)=>{const o={};for(const k in b){const x=a[k],y=b[k];
  if(typeof y==='number'&&typeof x==='number')o[k]=x+(y-x)*f;
  else if(Array.isArray(y)&&Array.isArray(x))o[k]=y.map((v,i)=>typeof v==='number'?x[i]+(v-x[i])*f:(f<.5?x[i]:v));
  else o[k]=(f<.5&&x!==undefined)?x:y;}
  for(const k in a)if(!(k in o))o[k]=a[k];return o;};
const AC=new WeakMap();
G.anim=(t,keys,base)=>{let full=AC.get(keys);if(!full){full=[];let cur=Object.assign({},G.DEF,base||{});
    for(const k of keys){cur=Object.assign({},cur,k[1]);full.push([k[0],cur,k[2]||'inOut']);}AC.set(keys,full);}
  if(t<=full[0][0])return Object.assign({},full[0][1]);
  for(let i=0;i<full.length-1;i++)if(t<full[i+1][0]){const f=H.ease[full[i+1][2]](H.seg(t,full[i][0],full[i+1][0]));return G.mix(full[i][1],full[i+1][1],f);}
  return Object.assign({},full[full.length-1][1]);};

// ---------------- vase surface ----------------
// band: render flat strip around uc into G.B, then warp columns onto the cylinder.
G.renderBand=(t,uc,span,panels)=>{
  const x=G.BX,k=G.k,BW=G.BW;
  x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
  x.setTransform(k,0,0,k,(BW/2-uc)*k,0);
  const u0=uc-span,u1=uc+span;
  for(let u=Math.floor(u0/TW)*TW;u<u1;u+=TW)x.drawImage(G.tex,u,0,TW+.5,1080);
  for(let i=0;i<panels.length;i++){const P=panels[i];
    if(P.u1>u0&&P.u0<u1){x.save();x.beginPath();x.rect(P.u0,G.TOP,P.u1-P.u0,G.BOT-G.TOP);x.clip();
      x.translate(P.uc-960,0);P.fn(x,t,960+(uc-P.uc),P);x.restore();}
    const du=P.u1+G.DIV/2;
    if(i<panels.length-1&&du>u0-200&&du<u1+200)G.divider(x,du,t);
  }
  for(let u=Math.floor(u0/MW)*MW;u<u1;u+=MW)x.drawImage(G.mea,u,0,MW+.5,G.TOP);
  for(let u=Math.floor(u0/RW)*RW;u<u1;u+=RW)x.drawImage(G.ray,u,G.BOT,RW+.5,1080-G.BOT);
};
G.blurBand=(px)=>{ // horizontal smear for whip rotations
  const x=G.BX;x.setTransform(1,0,0,1,0,0);const o=px*G.k;
  x.globalAlpha=.4;x.drawImage(G.B,o,0);x.drawImage(G.B,-o,0);x.globalAlpha=.3;x.drawImage(G.B,o*.5,0);x.drawImage(G.B,-o*.5,0);x.globalAlpha=1;
};
// palmette column between panels
G.divider=(c,u,t)=>{
  c.save();c.translate(u,0);
  c.fillStyle=G.BLK;c.fillRect(-G.DIV/2,G.TOP,9,G.BOT-G.TOP);c.fillRect(G.DIV/2-9,G.TOP,9,G.BOT-G.TOP);
  c.fillRect(-G.DIV/2+16,G.TOP,4,G.BOT-G.TOP);c.fillRect(G.DIV/2-20,G.TOP,4,G.BOT-G.TOP);
  for(let i=0;i<4;i++){const y=G.TOP+110+i*225,fl=i%2?-1:1;palmette(c,0,y,fl);}
  c.strokeStyle=G.BLK;c.lineWidth=5;c.beginPath();
  for(let i=0;i<4;i++){const y=G.TOP+110+i*225;c.moveTo(0,y+40);c.bezierCurveTo(-40,y+90,40,y+140,0,y+185);}c.stroke();
  c.restore();
};
function palmette(c,x,y,fl){
  c.save();c.translate(x,y);c.scale(1,fl);
  c.fillStyle=G.BLK;
  for(let i=0;i<9;i++){const a=-PI/2+(i-4)*.3,L=i===4?64:58-Math.abs(i-4)*4;c.save();c.rotate(a+PI/2);
    c.beginPath();c.moveTo(-4,-8);c.quadraticCurveTo(-11,-L*.6,0,-L);c.quadraticCurveTo(11,-L*.6,4,-8);c.fill();c.restore();}
  c.beginPath();c.arc(0,4,15,0,TAU);c.fill();c.fillStyle=G.RED;c.beginPath();c.arc(0,4,8,0,TAU);c.fill();
  c.strokeStyle=G.BLK;c.lineWidth=5;c.beginPath();c.arc(-24,22,12,-PI*.2,PI*1.3);c.moveTo(36,22);c.arc(24,22,12,-PI*.8+PI,PI*1.7+PI,true);c.stroke();
  c.restore();
}
G.palmette=palmette;

// vase body silhouette, local coords: band centre at 0, R=1300
function vasePath(c){const R=G.R;
  c.beginPath();
  c.moveTo(0,-1790);c.lineTo(.41*R,-1790);c.lineTo(.47*R,-1768);c.lineTo(.47*R,-1700);c.quadraticCurveTo(.36*R,-1690,.35*R,-1640);
  c.lineTo(.35*R,-1330);c.bezierCurveTo(.66*R,-1270,.99*R,-1030,R,-620);c.lineTo(R,470);
  c.bezierCurveTo(.99*R,920,.58*R,1390,.27*R,1560);c.lineTo(.23*R,1600);c.lineTo(.23*R,1650);c.quadraticCurveTo(.44*R,1660,.46*R,1700);c.lineTo(.46*R,1765);c.lineTo(0,1765);
  c.lineTo(-.46*R,1765);c.lineTo(-.46*R,1700);c.quadraticCurveTo(-.44*R,1660,-.23*R,1650);c.lineTo(-.23*R,1600);c.lineTo(-.27*R,1560);
  c.bezierCurveTo(-.58*R,1390,-.99*R,920,-R,470);c.lineTo(-R,-620);c.bezierCurveTo(-.99*R,-1030,-.66*R,-1270,-.35*R,-1330);
  c.lineTo(-.35*R,-1640);c.quadraticCurveTo(-.36*R,-1690,-.47*R,-1700);c.lineTo(-.47*R,-1768);c.lineTo(-.41*R,-1790);c.closePath();
}
G.vasePath=vasePath;
const BOWY=60;
function ring(c,w,y,lw,col){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let i=0;i<=40;i++){const f=-PI/2+i/40*PI;const px=w*Math.sin(f),py=y-BOWY*(w/G.R)*(1-Math.cos(f));i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();}

G.present=(ctx,t,uc,cam,panels)=>{
  G.ensure(ctx);
  const R=G.R,z=cam.z,k=G.k,BW=G.BW;
  const span=Math.min(BW/2-10,R*Math.asin(clamp((960/z+60)/R,0,1))+80);
  G.renderBand(t,uc,span,panels);
  if(cam.blur>2)G.blurBand(cam.blur);
  ctx.save();
  // museum backdrop
  {const g=ctx.createRadialGradient(960,470,80,960,560,1250);g.addColorStop(0,'#3a2418');g.addColorStop(.55,'#1d110b');g.addColorStop(1,'#080403');
    ctx.fillStyle=g;ctx.fillRect(-50,-50,2020,1180);
    if(z<.95){ctx.fillStyle='rgba(255,210,160,.16)';const r=H.rng(5);for(let i=0;i<40;i++){const x=(r()*2100+t*(8+r()*14))%2100-90,y=(r()*1100+Math.sin(t*.7+i)*20);ctx.beginPath();ctx.arc(x,y,1+r()*2.5,0,TAU);ctx.fill();}}
  }
  const cx=cam.cx+(cam.sx||0),cy=cam.cy+(cam.sy||0);
  ctx.translate(cx,cy);ctx.scale(z,z);
  if(z<.95){ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.ellipse(0,1770,R*.9,110,0,0,TAU);ctx.fill();}
  ctx.lineCap='round';
  for(const s of[-1,1]){ctx.strokeStyle=G.BLK;ctx.lineWidth=82;ctx.beginPath();ctx.moveTo(s*.78*R,-1080);ctx.bezierCurveTo(s*1.13*R,-1210,s*1.06*R,-1560,s*.36*R,-1500);ctx.stroke();
    ctx.strokeStyle='rgba(255,220,180,.10)';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(s*.86*R,-1130);ctx.bezierCurveTo(s*1.06*R,-1240,s*1.0*R,-1500,s*.5*R,-1500);ctx.stroke();}
  vasePath(ctx);ctx.fillStyle=G.BLK;ctx.fill();
  ctx.save();vasePath(ctx);ctx.clip();
  const th=uc/R;
  if(z<.98){
    ctx.fillStyle=G.CLAY;ctx.beginPath();
    for(let i=0;i<=40;i++){const f=-PI/2+i/40*PI;const w=R*.985;ctx.lineTo(w*Math.sin(f),-735-BOWY*.985*(1-Math.cos(f)));}
    for(let i=40;i>=0;i--){const f=-PI/2+i/40*PI;const w=R;ctx.lineTo(w*Math.sin(f),-600-BOWY*(1-Math.cos(f)));}
    ctx.fill();
    const N=56;for(let i=0;i<N;i++){const f=((i/N*TAU-th)%TAU+TAU*1.5)%TAU-PI;if(Math.cos(f)<.04)continue;const w=R*.99;
      const px=w*Math.sin(f),py=-610-BOWY*(1-Math.cos(f)),hw=w*TAU/N*.36*Math.cos(f);
      ctx.fillStyle=i%2?G.RED:G.BLK;ctx.beginPath();ctx.moveTo(px-hw,py-118);ctx.lineTo(px+hw,py-118);ctx.lineTo(px+hw,py-50);ctx.quadraticCurveTo(px+hw,py-8,px,py-6);ctx.quadraticCurveTo(px-hw,py-8,px-hw,py-50);ctx.closePath();ctx.fill();}
    ring(ctx,R*.37,-1330,22,G.CLAY);ring(ctx,R*.35,-1700,16,G.CLAY);ring(ctx,R*.44,1560,16,G.CLAY);
    ctx.fillStyle=G.CLAY;ctx.beginPath();for(let i=0;i<=30;i++){const f=-PI/2+i/30*PI;ctx.lineTo(.352*R*Math.sin(f),-1600-BOWY*.35*(1-Math.cos(f)));}for(let i=30;i>=0;i--){const f=-PI/2+i/30*PI;ctx.lineTo(.352*R*Math.sin(f),-1400-BOWY*.35*(1-Math.cos(f)));}ctx.fill();
    for(let i=0;i<16;i++){const f=((i/16*TAU-th)%TAU+TAU*1.5)%TAU-PI;if(Math.cos(f)<.15)continue;const w=.35*R;ctx.save();ctx.translate(w*Math.sin(f),-1500-BOWY*.35*(1-Math.cos(f)));ctx.scale(Math.cos(f)*.95,.95);palmette(ctx,0,0,i%2?1:-1);ctx.restore();}
  }
  ctx.restore();
  // band columns (cylindrical warp)
  const scrL=(-cx-30)/z,scrR=(1950-cx)/z;
  const xL=Math.max(-R,scrL),xR=Math.min(R,scrR),step=Math.max(4,5/z);
  const B=G.B,BH=G.BH*k;
  for(let x=xL;x<xR;x+=step){const x1=Math.min(x+step,xR);
    const a0=Math.asin(clamp(x/R,-1,1)),a1=Math.asin(clamp(x1/R,-1,1)),am=(a0+a1)/2,cs=Math.cos(am);
    const bx0=(R*a0+BW/2)*k,bw=Math.max(.6,R*(a1-a0)*k);
    const sy=1-.06*(1-cs),dy=-BOWY*(1-cs);
    ctx.drawImage(B,bx0,0,bw,BH,x,-540*sy+dy,x1-x+.9/z,1080*sy);}
  // gloss + shading
  ctx.save();vasePath(ctx);ctx.clip();
  let g=ctx.createLinearGradient(-R,0,R,0);
  g.addColorStop(0,'rgba(8,3,1,.92)');g.addColorStop(.06,'rgba(8,3,1,.62)');g.addColorStop(.17,'rgba(8,3,1,.25)');g.addColorStop(.3,'rgba(8,3,1,0)');
  g.addColorStop(.7,'rgba(8,3,1,0)');g.addColorStop(.86,'rgba(8,3,1,.3)');g.addColorStop(.95,'rgba(8,3,1,.7)');g.addColorStop(1,'rgba(8,3,1,.92)');
  ctx.fillStyle=g;ctx.fillRect(-R,-1800,2*R,3600);
  g=ctx.createLinearGradient(-R,0,R,0);
  g.addColorStop(0,'rgba(255,236,210,0)');g.addColorStop(.2,'rgba(255,236,210,0)');g.addColorStop(.28,'rgba(255,236,210,.11)');g.addColorStop(.305,'rgba(255,245,230,.26)');
  g.addColorStop(.33,'rgba(255,236,210,.1)');g.addColorStop(.42,'rgba(255,236,210,0)');g.addColorStop(.9,'rgba(255,236,210,0)');g.addColorStop(.935,'rgba(255,220,190,.10)');g.addColorStop(.96,'rgba(255,220,190,0)');
  ctx.fillStyle=g;ctx.fillRect(-R,-1800,2*R,3600);
  ctx.restore();
  ctx.restore();
  const v=ctx.createRadialGradient(960,540,600,960,540,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=v;ctx.fillRect(0,0,1920,1080);
};

// ---------------- drawing helpers ----------------
G.inc=(c,w=2.6,col)=>{c.strokeStyle=col||G.INC;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';};
function seg(c,a,b,w1,w2){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  c.beginPath();c.moveTo(a[0]+nx*w1/2,a[1]+ny*w1/2);c.lineTo(b[0]+nx*w2/2,b[1]+ny*w2/2);c.lineTo(b[0]-nx*w2/2,b[1]-ny*w2/2);c.lineTo(a[0]-nx*w1/2,a[1]-ny*w1/2);c.closePath();
  c.moveTo(a[0]+w1/2,a[1]);c.arc(a[0],a[1],w1/2,0,TAU);c.moveTo(b[0]+w2/2,b[1]);c.arc(b[0],b[1],w2/2,0,TAU);c.fill();}
G.seg=seg;
const dv=(a,L)=>[Math.sin(a)*L,Math.cos(a)*L];
const ad=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const lp=(p,q,f)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
G.dv=dv;G.ad=ad;G.lp=lp;
function ik2(a,tg,L1,L2,sgn){const dx=tg[0]-a[0],dy=tg[1]-a[1];let d=Math.hypot(dx,dy);d=clamp(d,Math.abs(L1-L2)+1,L1+L2-.01);
  const base=Math.atan2(dx,dy),a1=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),a2=Math.acos(clamp((L2*L2+d*d-L1*L1)/(2*L2*d),-1,1));
  return[base+sgn*a1,base-sgn*a2];}
G.ik2=ik2;
function bulge(c,a,b,f,off,rx,ry){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;const ux=dx/L,uy=dy/L;
  const p=[a[0]+dx*f-uy*off,a[1]+dy*f+ux*off];c.beginPath();c.ellipse(p[0],p[1],rx,ry,Math.atan2(dy,dx),0,TAU);c.fill();}

// ---------------- RIG ----------------
// angles are absolute directions measured from straight down, + = forward (facing direction)
G.DEF={x:0,y:0,s:1,dir:1,tor:0,head:0,aF:[.15,.35],aB:[-.12,.2],lF:[.06,0],lB:[-.06,0],ik:0,fF:18,fB:-20,ankF:0,ankB:0,
  tF:null,tB:null,hF:'fist',hB:'fist',wF:0,wB:0,lid:0,eyeW:0,px:0,py:0,brow:0,smile:.4,mo:0,wreath:0,sweat:0,
  kind:'hero',robe:0,wings:0,wingA:0,sq:1,tired:0,blush:0,tail:0,alpha:1,headS:1.22};
const TS=168,NK=22,UA=100,FA=92,TL=142,SL=136,ANK=14;
G.TS=TS;G.LEGH=TL+SL+ANK;
G.fig=(c,P,t=0)=>{
  const k=P.kind, white=k==='nike', sk=white?G.WHT:G.BLK, inc=white?G.BLK:(P.inc||G.INC), redfig=P.redfig;
  const SK=redfig?G.CLAY:sk, IN=redfig?G.BLK:inc;
  c.save();c.translate(P.x,P.y);c.scale(P.dir*P.s/Math.sqrt(P.sq),P.s*P.sq);
  if(P.alpha<1)c.globalAlpha=P.alpha;
  const tor=P.tor, sh=[Math.sin(tor)*TS,-Math.cos(tor)*TS];
  const hip=[0,4];
  let lF=P.lF,lB=P.lB;
  if(P.ik){const g=Array.isArray(P.ik)?P.ik:[P.ik,P.ik];const gF=(g[0]-P.y)/(P.s*P.sq)-ANK,gB=(g[1]-P.y)/(P.s*P.sq)-ANK;lF=ik2(hip,[P.fF,gF],TL,SL,1);lB=ik2(hip,[P.fB,gB],TL,SL,1);}
  const kF=ad(hip,dv(lF[0],TL)),aF_=ad(kF,dv(lF[1],SL)),kB=ad(hip,dv(lB[0],TL)),aB_=ad(kB,dv(lB[1],SL));
  const ct=Math.cos(tor),st=Math.sin(tor);const shF=ad(sh,[36*ct-14*st,36*st+14*ct]),shB=ad(sh,[-36*ct-14*st,-36*st+14*ct]);
  let aF=P.aF,aB=P.aB;
  if(P.tF)aF=ik2(shF,P.tF,UA,FA,-1);
  if(P.tB)aB=ik2(shB,P.tB,UA,FA,-1);
  const eF=ad(shF,dv(aF[0],UA)),wF=ad(eF,dv(aF[1],FA)),eB=ad(shB,dv(aB[0],UA)),wB=ad(eB,dv(aB[1],FA));
  const fill=col=>{c.fillStyle=col;};
  if(P.wings)wing(c,ad(sh,[-14,24]),P.wingA,P.wings,k==='hypnos');
  if(k==='satyr'||P.tail)tail(c,t,P);
  fill(SK);arm(c,shB,eB,wB,aB,P.hB,P.wB,false,IN,SK,P.holdB,P.robe?G.BLK:null);
  fill(SK);leg(c,hip,kB,aB_,lB,false,IN,SK);foot(c,aB_,P.ankB,P,false,IN,SK);
  if(!P.robe){fill(IN);legShape(c,hip,kF,aF_,4);fill(SK);leg(c,hip,kF,aF_,lF,true,IN,SK);}
  foot(c,aF_,P.ankF,P,true,IN,SK);
  const nt=ad(sh,[Math.sin(tor)*NK+2,-Math.cos(tor)*NK]);
  fill(SK);seg(c,ad(sh,[0,8]),nt,40,36);
  c.save();c.rotate(tor);torso(c,P,IN,SK);c.restore();
  if(P.robe)robe(c,P,kF,kB,aF_,aB_,IN,SK,t);
  else if(k!=='satyr')skirt(c,P,kF,kB,IN,SK);
  else{fill(SK);c.beginPath();c.ellipse(4,-6,38,30,0,0,TAU);c.fill();}
  if(!P.robe){fill(SK);seg(c,ad(sh,[0,-4]),nt,40,36);}
  c.save();c.translate(nt[0],nt[1]);c.rotate(tor*.6+P.head);c.scale(P.headS,P.headS);head(c,P,t,IN,SK);c.restore();
  if(!P.robe){fill(IN);armShape(c,shF,eF,wF,4);}
  fill(SK);arm(c,shF,eF,wF,aF,P.hF,P.wF,!P.robe,IN,SK,P.holdF,P.robe?G.BLK:null);
  c.restore();
  const W=p=>[P.x+p[0]*P.dir*P.s/Math.sqrt(P.sq),P.y+p[1]*P.s*P.sq];
  return{wF:W(ad(wF,dv(aF[1],14))),wB:W(ad(wB,dv(aB[1],14))),head:W(ad(nt,[18,-40])),sh:W(sh),nt:W(nt)};
};
function legShape(c,hip,kn,an,g){seg(c,hip,kn,46+g,28+g);seg(c,kn,an,28+g,15+g);bulge(c,kn,an,.32,-9,22+g/2,13+g/2);bulge(c,hip,kn,.45,10,40+g/2,20+g/2);}
function leg(c,hip,kn,an,L,front,IN,SK){
  legShape(c,hip,kn,an,0);
  if(front){G.inc(c,2.4,IN);c.beginPath();
    const kx=kn[0],ky=kn[1];c.moveTo(kx+8,ky-12);c.quadraticCurveTo(kx+16,ky,kx+8,ky+10);
    const m=lp(kn,an,.45);c.moveTo(m[0]-10,m[1]-26);c.quadraticCurveTo(m[0]-2,m[1],m[0]-6,m[1]+18);
    const th=lp(hip,kn,.55);c.moveTo(th[0]+6,th[1]-30);c.quadraticCurveTo(th[0]+16,th[1],th[0]+8,th[1]+28);c.stroke();}
}
function armShape(c,s,e,w,g){seg(c,s,e,32+g,22+g);seg(c,e,w,22+g,14+g);bulge(c,s,e,.45,7,30+g/2,15+g/2);bulge(c,e,w,.3,-3,22+g/2,12+g/2);}
function arm(c,s,e,w,A,hand,wr,front,IN,SK,hold,sleeve){
  armShape(c,s,e,w,0);
  if(sleeve){c.fillStyle=sleeve;seg(c,s,lp(s,e,.8),36,28);bulge(c,s,e,.4,7,30,16);c.fillStyle=SK;}
  if(front){G.inc(c,2.2,IN);c.beginPath();const m=lp(s,e,.5);c.moveTo(m[0]-4,m[1]-18);c.quadraticCurveTo(m[0]+6,m[1],m[0]-2,m[1]+18);
    c.moveTo(e[0]-6,e[1]-4);c.lineTo(e[0]+4,e[1]+4);c.stroke();}
  c.save();c.translate(w[0],w[1]);c.rotate(-A[1]+wr);
  if(hold)hold(c,A[1]-wr);
  c.fillStyle=SK;handShape(c,hand,front,IN);c.restore();
}
function handShape(c,h,front,IN){
  if(h==='open'||h==='flat'||h==='oath'){
    c.beginPath();c.roundRect(-11,2,22,26,8);c.fill();
    c.beginPath();c.roundRect(-10,20,20,30,7);c.fill();
    c.beginPath();c.ellipse(13,14,6,13,-.6,0,TAU);c.fill();
    if(front){G.inc(c,1.8,IN);c.beginPath();c.moveTo(-4,26);c.lineTo(-4,46);c.moveTo(2,26);c.lineTo(2,47);c.moveTo(7,26);c.lineTo(7,44);c.stroke();}
  }else if(h==='point'){
    c.beginPath();c.arc(0,14,13,0,TAU);c.fill();c.beginPath();c.roundRect(4,14,9,34,4);c.fill();
  }else{ // fist
    c.beginPath();c.arc(0,14,14,0,TAU);c.fill();c.beginPath();c.ellipse(11,9,6,9,-.5,0,TAU);c.fill();
    if(front){G.inc(c,1.8,IN);c.beginPath();c.moveTo(-8,20);c.quadraticCurveTo(0,26,8,20);c.stroke();}
  }
}
function foot(c,an,ang,P,front,IN,SK){
  c.save();c.translate(an[0],an[1]);c.rotate(ang);
  if(P.kind==='hero'&&!P.barefoot){ // modern man: white sneakers
    c.fillStyle=front?IN:G.BLK;c.beginPath();c.moveTo(-18,-14);c.quadraticCurveTo(-8,-24,10,-18);c.quadraticCurveTo(40,-10,58,6);c.quadraticCurveTo(60,16,50,18);c.lineTo(-20,18);c.quadraticCurveTo(-24,0,-18,-14);c.fill();
    c.fillStyle=G.WHT;c.beginPath();c.moveTo(-15,-11);c.quadraticCurveTo(-6,-20,10,-15);c.quadraticCurveTo(38,-8,55,6);c.quadraticCurveTo(56,13,48,14);c.lineTo(-17,14);c.quadraticCurveTo(-20,0,-15,-11);c.fill();
    c.fillStyle=G.BLK;c.fillRect(-17,8,70,5);
    c.strokeStyle=G.RED;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(16,6,40,-4);c.stroke();
  }else{c.fillStyle=SK;c.beginPath();c.moveTo(-12,-12);c.quadraticCurveTo(10,-12,30,0);c.quadraticCurveTo(48,6,50,12);c.lineTo(-14,14);c.closePath();c.fill();}
  c.restore();
}
function torso(c,P,IN,SK){
  c.fillStyle=P.robe?G.BLK:SK;c.beginPath();c.moveTo(-32,22);c.quadraticCurveTo(-30,-40,-46,-110);c.quadraticCurveTo(-64,-146,-54,-162);c.quadraticCurveTo(-36,-170,-16,-186);
  c.lineTo(16,-186);c.quadraticCurveTo(40,-170,58,-162);c.quadraticCurveTo(66,-140,50,-112);c.quadraticCurveTo(34,-60,32,-20);c.lineTo(36,22);c.closePath();c.fill();
  if(P.robe){G.inc(c,2.2,G.INC);c.beginPath();for(let i=0;i<4;i++){c.moveTo(-24+i*16,-150);c.quadraticCurveTo(-28+i*16,-80,-20+i*14,10);}c.moveTo(-40,-150);c.quadraticCurveTo(0,-128,44,-150);c.stroke();return;}
  G.inc(c,2.4,IN);c.beginPath();
  c.moveTo(0,-160);c.quadraticCurveTo(30,-156,40,-128);c.quadraticCurveTo(22,-112,2,-122);
  c.moveTo(0,-160);c.quadraticCurveTo(-28,-156,-36,-128);c.quadraticCurveTo(-20,-112,-2,-122);
  c.moveTo(0,-118);c.lineTo(1,-26);
  for(const y of[-96,-72,-48]){c.moveTo(-18,y);c.quadraticCurveTo(-8,y+5,0,y);c.quadraticCurveTo(10,y+5,20,y);}
  c.moveTo(-24,-36);c.quadraticCurveTo(-4,-10,24,-36);
  c.stroke();
}
function skirt(c,P,kF,kB,IN,SK){
  const hf=lp([0,4],kF,.5),hb=lp([0,4],kB,.5);
  const HF=[Math.max(hf[0]+26,40),hf[1]+4],HB=[Math.min(hb[0]-26,-40),hb[1]+4],HM=[(HF[0]+HB[0])/2,Math.max(HF[1],HB[1])+8];
  c.fillStyle=SK;c.beginPath();c.moveTo(-36,-22);c.lineTo(34,-22);c.quadraticCurveTo(HF[0]+4,(HF[1]-22)/2,HF[0],HF[1]);c.quadraticCurveTo(HM[0]+20,HM[1],HM[0],HM[1]);c.quadraticCurveTo(HM[0]-20,HM[1],HB[0],HB[1]);c.quadraticCurveTo(HB[0]-2,(HB[1]-22)/2,-36,-22);c.fill();
  G.inc(c,2.4,IN);c.beginPath();for(let i=1;i<5;i++){const f=i/5;const top=[lerp(-30,30,f),-14];const bot=[lerp(HB[0],HF[0],f),lerp(HB[1],HF[1],f)+Math.sin(f*PI)*8-4];c.moveTo(top[0],top[1]);c.lineTo(bot[0],bot[1]);}c.stroke();
  c.strokeStyle=G.RED;c.lineWidth=10;c.beginPath();c.moveTo(HF[0],HF[1]-5);c.quadraticCurveTo(HM[0]+20,HM[1]-5,HM[0],HM[1]-5);c.quadraticCurveTo(HM[0]-20,HM[1]-5,HB[0],HB[1]-5);c.stroke();
  c.lineWidth=9;c.beginPath();c.moveTo(-38,-20);c.lineTo(36,-20);c.stroke();
}
function robe(c,P,kF,kB,aF,aB,IN,SK,t){
  const by=Math.max(aF[1],aB[1])-4,fx=Math.max(aF[0],kF[0])+30,bx=Math.min(aB[0],kB[0])-28;
  c.fillStyle=G.BLK;
  c.beginPath();c.moveTo(-40,-150);c.lineTo(40,-150);c.quadraticCurveTo(48,-60,fx,by);c.lineTo(bx,by);c.quadraticCurveTo(-52,-60,-40,-150);c.fill();
  G.inc(c,2.4,G.INC);c.beginPath();for(let i=1;i<6;i++){const f=i/6;c.moveTo(lerp(-34,34,f),-110);c.quadraticCurveTo(lerp(-40,40,f)+Math.sin(t*2+i)*3,by*.4,lerp(bx,fx,f),by-4);}c.stroke();
  c.fillStyle=G.RED;c.beginPath();c.moveTo(bx,by);c.lineTo(fx,by);c.lineTo(fx-3,by-16);c.lineTo(bx+3,by-16);c.fill();
  c.fillStyle=G.WHT;for(let i=0;i<8;i++){c.beginPath();c.arc(lerp(bx+10,fx-10,i/7),by-8,3,0,TAU);c.fill();}
  c.strokeStyle=G.RED;c.lineWidth=12;c.lineCap='butt';c.beginPath();c.moveTo(0,-140);c.lineTo((fx+bx)/2,by-16);c.stroke();
}
function wing(c,p,ang,amt,dark){
  c.save();c.translate(p[0],p[1]);c.rotate(-.35+ang);c.scale(amt*1.35,amt*1.35);
  c.fillStyle=G.BLK;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-40,-40,-110,-80,-150,-190);c.bezierCurveTo(-120,-150,-60,-120,-20,-110);c.bezierCurveTo(-60,-100,-80,-60,-30,30);c.closePath();c.fill();
  c.fillStyle=dark?'#3a2418':G.RED;c.beginPath();c.moveTo(-6,-6);c.bezierCurveTo(-40,-40,-80,-70,-100,-120);c.bezierCurveTo(-60,-100,-30,-80,-4,-40);c.closePath();c.fill();
  G.inc(c,2.2,G.INC);c.beginPath();for(let i=0;i<7;i++){const f=i/7;c.moveTo(-20-f*90,-40-f*100);c.lineTo(-40-f*80,-10-f*80);}c.stroke();
  if(!dark){c.fillStyle=G.WHT;for(let i=0;i<6;i++){c.beginPath();c.arc(-18-i*16,-22-i*20,3.5,0,TAU);c.fill();}}
  c.restore();
}
function tail(c,t,P){c.save();c.strokeStyle=G.BLK;c.lineCap='round';c.lineWidth=14;c.beginPath();c.moveTo(-30,-10);
  const w=Math.sin(t*5)*12;c.bezierCurveTo(-80,-30,-110,20+w,-90,90+w);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(-60,-6);c.bezierCurveTo(-110,0,-120,40+w,-110,100+w);c.stroke();c.restore();}

function head(c,P,t,IN,SK){
  const k=P.kind, sat=k==='satyr';
  c.fillStyle=SK;c.beginPath();
  c.moveTo(-24,-2);c.bezierCurveTo(-52,-14,-56,-72,-24,-88);c.bezierCurveTo(-4,-97,26,-92,34,-72);c.quadraticCurveTo(41,-62,41,-52);
  if(sat){c.quadraticCurveTo(52,-40,56,-30);c.quadraticCurveTo(58,-22,48,-20);}
  else{c.lineTo(60,-27);c.lineTo(57,-21);c.quadraticCurveTo(52,-19,47,-19);}
  c.lineTo(48,-14);c.lineTo(43,-11);c.lineTo(47,-7);
  if(k==='nike'){c.quadraticCurveTo(46,6,34,8);c.quadraticCurveTo(18,8,10,2);}
  else if(sat){c.quadraticCurveTo(54,30,40,60);c.quadraticCurveTo(20,40,8,6);}
  else if(k==='hypnos'){c.quadraticCurveTo(48,8,34,12);c.quadraticCurveTo(18,10,10,2);}
  else{c.quadraticCurveTo(50,-2,50,6);c.quadraticCurveTo(50,22,40,34);c.quadraticCurveTo(22,30,10,14);}
  c.lineTo(-20,6);c.closePath();c.fill();
  if(k==='nike'){c.fillStyle=G.BLK;c.beginPath();c.moveTo(36,-73);c.quadraticCurveTo(12,-76,6,-62);c.quadraticCurveTo(0,-46,4,-24);c.quadraticCurveTo(-6,-4,-20,8);
    c.quadraticCurveTo(-40,40,-34,70);c.quadraticCurveTo(-56,40,-52,0);c.bezierCurveTo(-58,-40,-46,-84,-20,-90);c.quadraticCurveTo(14,-96,36,-73);c.fill();
    G.inc(c,1.6,G.INC);c.beginPath();for(let i=0;i<4;i++){c.moveTo(-44+i*4,-6+i*16);c.quadraticCurveTo(-36+i*4,0+i*16,-30+i*3,-6+i*16);}c.stroke();}
  if(sat){c.beginPath();c.moveTo(-10,-60);c.quadraticCurveTo(-4,-108,10,-104);c.quadraticCurveTo(6,-80,4,-56);c.fill();}
  G.inc(c,2.4,IN);c.beginPath();
  if(!sat&&k!=='hypnos'){c.moveTo(35,-73);c.quadraticCurveTo(12,-74,6,-62);c.quadraticCurveTo(0,-46,4,-22);}
  if(sat){c.moveTo(30,-60);c.quadraticCurveTo(10,-56,6,-30);}
  if(k!=='nike'){c.moveTo(-2,-50);c.arc(-8,-42,8,-1.2,1.6);}
  if(k==='hero'||sat){c.moveTo(4,-22);c.quadraticCurveTo(14,-4,28,-6);}
  c.stroke();
  if(!sat&&k!=='nike'){G.inc(c,1.7,IN);c.beginPath();for(let r=0;r<3;r++)for(let j=0;j<4;j++){const x=-40+j*11+r*3,y=-74+r*16+(j%2)*3;if(x>-2)continue;c.moveTo(x-5,y);c.quadraticCurveTo(x,y+7,x+5,y);}c.stroke();}
  if(k==='hero'){G.inc(c,1.7,IN);c.beginPath();for(let i=0;i<4;i++){const x=14+i*8;c.moveTo(x,-2+i);c.quadraticCurveTo(x+4,8+i*2,x+1,18+i*3);}c.moveTo(48,-17);c.quadraticCurveTo(38,-16,30,-8);c.stroke();}
  if(k!=='satyr'&&k!=='hypnos'){c.strokeStyle=G.RED;c.lineWidth=7;c.beginPath();c.moveTo(-50,-46);c.quadraticCurveTo(-20,-90,32,-77);c.stroke();}
  if(P.wreath>0){const n=Math.round(9*P.wreath);for(let i=0;i<n;i++){const f=i/8;const x=lerp(-48,28,f),y=-48-Math.sin(f*PI)*40+f*-6;
    c.save();c.translate(x,y);c.rotate(-.6+f*.9);c.fillStyle=G.RED;c.beginPath();c.ellipse(0,-9,5,11,.4,0,TAU);c.fill();c.fillStyle=G.WHT;c.beginPath();c.ellipse(4,-2,4,9,1.2,0,TAU);c.fill();c.restore();}}
  if(k==='hypnos'){c.save();c.translate(-20,-80);c.scale(.32,.32);wing(c,[0,0],-.5,1,true);c.restore();}
  const op=Math.max(0,(1-P.lid))*(1+P.eyeW*.45),ex=24,ey=-50;
  c.save();
  if(op>.08){c.beginPath();c.moveTo(ex-13,ey);c.quadraticCurveTo(ex,ey-10*op,ex+13,ey-1);c.quadraticCurveTo(ex,ey+6*op,ex-13,ey);c.closePath();
    c.fillStyle=k==='nike'?'#fff8ec':G.INC;if(P.redfig)c.fillStyle='#f4c79a';c.fill();c.save();c.clip();c.fillStyle=G.BLK;c.beginPath();c.arc(ex+1+P.px*5,ey-1+P.py*3,5.6,0,TAU);c.fill();c.restore();
    G.inc(c,2,IN);c.stroke();}
  else{G.inc(c,2.6,IN);c.beginPath();c.moveTo(ex-13,ey);c.quadraticCurveTo(ex,ey+3,ex+13,ey-1);c.stroke();}
  G.inc(c,2.6,IN);c.beginPath();c.moveTo(ex-14,ey-12+P.brow*-2);c.quadraticCurveTo(ex,ey-17-P.brow*1,ex+15,ey-13+P.brow*6);c.stroke();
  if(P.tired>0){c.beginPath();c.moveTo(ex-10,ey+8);c.quadraticCurveTo(ex,ey+12,ex+10,ey+7);c.stroke();}
  if(P.mo>.05){c.fillStyle=G.RED;c.beginPath();c.moveTo(48,-15);c.lineTo(36,-13);c.quadraticCurveTo(38,-12+P.mo*16,47,-11+P.mo*12);c.closePath();c.fill();}
  else{G.inc(c,2.4,IN);c.beginPath();c.moveTo(45,-12);c.quadraticCurveTo(40,-11+P.smile*-1,33,-12-P.smile*6);c.stroke();}
  if(P.sweat>0){c.fillStyle=G.WHT;for(let i=0;i<2;i++){const ph=(t*1.3+i*.5)%1;c.globalAlpha=P.sweat*(1-ph);c.beginPath();c.ellipse(-30-i*12,-70+ph*40,4,6,0,0,TAU);c.fill();}c.globalAlpha=1;}
  c.restore();
}

// ---------------- text ----------------
// painted caption, letters pop in staggered
G.cap=(c,str,x,y,size,t,t0,o={})=>{
  if(t<t0)return;
  c.save();c.font=G.font(size,o.w||900);c.textBaseline='middle';c.textAlign='left';
  const sp=size*(o.sp!=null?o.sp:.04);
  const ws=[...str].map(ch=>c.measureText(ch).width);const tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);
  let cx=x-(o.align==='left'?0:o.align==='right'?tot:tot/2);
  const st=o.st!=null?o.st:.035,dur=o.d||.22;
  const out=o.out!=null?H.seg(t,o.out,o.out+.25):0;
  [...str].forEach((ch,i)=>{const lt=t-t0-i*st;if(lt<0){cx+=ws[i]+sp;return;}
    const k=H.ease.back(H.seg(lt,0,dur)),a=H.seg(lt,0,dur*.5);
    c.save();c.translate(cx+ws[i]/2,y+(1-k)*-size*.3+out*size*.6);c.rotate((o.rot||0)+(H.hash(i+str.length*7)-.5)*(o.jit!=null?o.jit:.05));const sc=.4+.6*k;c.scale(sc,sc);c.globalAlpha=a*(1-out);
    if(o.sh!==false){c.fillStyle=o.shc||G.RED;c.fillText(ch,-ws[i]/2+size*.05,size*.05);}
    c.fillStyle=o.col||G.BLK;c.fillText(ch,-ws[i]/2,0);
    c.restore();cx+=ws[i]+sp;});
  c.restore();
  return tot;
};
G.rosette=(c,x,y,r,t,seed=0,col)=>{c.save();c.translate(x,y);c.rotate(Math.sin(t*.8+seed)*.15);c.fillStyle=col||G.BLK;
  c.beginPath();c.arc(0,0,r*.35,0,TAU);c.fill();for(let i=0;i<8;i++){const a=i/8*TAU;c.beginPath();c.arc(Math.cos(a)*r*.75,Math.sin(a)*r*.75,r*.2,0,TAU);c.fill();}c.restore();};
G.dotRos=(c,x,y,r,t,seed=0)=>{c.save();c.translate(x,y+Math.sin(t*1.3+seed)*3);c.fillStyle=G.BLK;
  for(let i=0;i<8;i++){const a=i/8*TAU+seed;c.save();c.rotate(a);c.beginPath();c.ellipse(0,-r*.6,r*.18,r*.42,0,0,TAU);c.fill();c.restore();}c.beginPath();c.arc(0,0,r*.22,0,TAU);c.fill();c.restore();};
G.ground=(c,y=G.GY,x0=-300,x1=2300)=>{c.fillStyle=G.BLK;c.fillRect(x0,y,x1-x0,7);};
G.pcam=(c,fx,fy,z,rot=0)=>{c.translate(960,540);if(rot)c.rotate(rot);c.scale(z,z);c.translate(-fx,-fy);};
})();
