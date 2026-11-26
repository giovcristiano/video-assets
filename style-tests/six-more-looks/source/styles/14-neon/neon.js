// NEON SIGN ANIMATION: engine (wall, tubes, glow pipeline, wet floor, rig)
(function(){
const H=window.H, PI=Math.PI, TAU=PI*2;
const NE={}; window.NE=NE;
const C=NE.C={
  pink:[255,52,150], hot:[255,70,110], orange:[255,128,36], amber:[255,180,50], yellow:[255,226,80],
  blue:[50,160,255], ice:[150,215,255], red:[255,34,26], white:[255,238,222], green:[70,255,130],
  purple:[175,80,255], teal:[40,240,220], cream:[255,214,170]
};
const mix=NE.mix=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
const rgba=NE.rgba=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const FLOOR=NE.FLOOR=900;
let CAM={x:960,y:560,z:1};
NE.setCam=(x,y,z)=>{CAM={x,y,z};};
NE.cam=()=>CAM;
NE.w2s=(x,y)=>[(x-CAM.x)*CAM.z+960,(y-CAM.y)*CAM.z+540];
let TB=[],SP=[],BG=[],FR=[];
NE.begin=()=>{TB=[];SP=[];BG=[];FR=[];};
NE.tube=(pts,col,on=1,o={})=>{if(!pts||pts.length<2)return;TB.push({pts,col,on:Math.max(0,on),w:o.w||10,closed:!!o.closed,glass:o.glass!==false,glow:o.glow==null?1:o.glow,core:o.core==null?.7:o.core});};
NE.bg=fn=>BG.push(fn);
NE.front=fn=>FR.push(fn);
NE.visible=(x0,x1,m=300)=>{const hw=960/CAM.z;return x1>CAM.x-hw-m&&x0<CAM.x+hw+m;};

// ---------- flicker / ignition ----------
const hh=H.hash;
// 0 before t0, buzzing flicker over dur, then steady 1 with a small hum
NE.ign=(t,t0,seed=0,dur=.4)=>{
  if(t<t0)return 0;
  const p=(t-t0)/dur; if(p>=1){return 1-.035*(H.noise(t*9+seed*7,seed)*.5+.5);}
  const k=Math.floor((t-t0)*30);const r=hh(seed*31.7+k*1.37);
  // early: mostly dark with stabs of light; late: mostly lit with drops
  if(k===0)return 1.25;
  return r<(.25+p*.7)?(.8+hh(k+seed)*.45):(.05+hh(k*3+seed)*.12);
};
NE.off=(t,t1,seed=0,dur=.3)=>{
  if(t<t1)return 1; const p=(t-t1)/dur; if(p>=1)return 0;
  const k=Math.floor((t-t1)*30);const r=hh(seed*19.3+k*2.11);
  return r>(.2+p*.75)?(.7+hh(k+seed*2)*.3):(.04+hh(k*5+seed)*.1);
};
NE.lit=(t,a,b,seed=0,da=.4,db=.3)=>NE.ign(t,a,seed,da)*NE.off(t,b,seed+5,db);
// failing tube: mostly on, with sputter clusters; amt 0..1 how broken
NE.fail=(t,seed=0,amt=.5)=>{
  const k=Math.floor(t*30);const cl=H.noise(t*2.3+seed*5,seed+3)*.5+.5; // cluster envelope
  if(cl<1-amt*.9)return 1-.04*hh(k+seed);
  const r=hh(k*1.7+seed*13.1);
  return r<.45?.04+hh(k+seed)*.1:(r<.7?.45:1.05);
};
NE.hum=(t,seed=0)=>1-.04*(H.noise(t*11+seed*3,seed)*.5+.5);

// ---------- geometry ----------
NE.circle=(cx,cy,r,n=28,a0=0,a1=TAU,ry)=>{ry=ry==null?r:ry;const p=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*ry]);}return p;};
NE.cr=(P,closed=false,sub=6)=>{const n=P.length;if(n<3)return P.slice();const out=[];const g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];
  const m=closed?n:n-1;for(let i=0;i<m;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
    for(let s=0;s<sub;s++){const u=s/sub,u2=u*u,u3=u2*u;
      out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*u+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*u2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*u3),
                .5*((2*p1[1])+(-p0[1]+p2[1])*u+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*u2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*u3)]);}}
  out.push(closed?[P[0][0],P[0][1]]:[P[n-1][0],P[n-1][1]]);return out;};
// round every interior corner like bent glass
NE.bend=(P,r=14)=>{if(P.length<3)return P;const out=[P[0]];for(let i=1;i<P.length-1;i++){const a=P[i-1],p=P[i],b=P[i+1];
  const la=Math.hypot(a[0]-p[0],a[1]-p[1])||1,lb=Math.hypot(b[0]-p[0],b[1]-p[1])||1;const ra=Math.min(r,la*.45),rb=Math.min(r,lb*.45);
  const A=[p[0]+(a[0]-p[0])/la*ra,p[1]+(a[1]-p[1])/la*ra],B=[p[0]+(b[0]-p[0])/lb*rb,p[1]+(b[1]-p[1])/lb*rb];
  for(let s=0;s<=4;s++){const u=s/4,v=1-u;out.push([v*v*A[0]+2*u*v*p[0]+u*u*B[0],v*v*A[1]+2*u*v*p[1]+u*u*B[1]]);}}
  out.push(P[P.length-1]);return out;};
NE.rrect=(x,y,w,h,r)=>{const p=[];const q=(cx,cy,a0)=>{for(let i=0;i<=5;i++){const a=a0+i/5*PI/2;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}};
  q(x+w-r,y+r,-PI/2);q(x+w-r,y+h-r,0);q(x+r,y+h-r,PI/2);q(x+r,y+r,PI);p.push([p[0][0],p[0][1]]);return p;};
NE.xf=(P,x,y,rot=0,sx=1,sy)=>{sy=sy==null?sx:sy;const c=Math.cos(rot),s=Math.sin(rot);return P.map(q=>{const a=q[0]*sx,b=q[1]*sy;return[x+a*c-b*s,y+a*s+b*c];});};
NE.len=P=>{let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L;};
NE.partial=(P,f)=>{if(f>=1)return P;if(f<=0)return[];const L=NE.len(P)*f;let acc=0;const out=[P[0]];
  for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(acc+d>=L){const u=(L-acc)/(d||1);out.push([P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]);return out;}acc+=d;out.push(P[i]);}return out;};
NE.pointAt=(P,f)=>{const q=NE.partial(P,Math.max(.0001,f));const a=q[q.length-1],b=q.length>1?q[q.length-2]:P[1];return[a[0],a[1],Math.atan2(a[1]-b[1],a[0]-b[0])];};
// mounting clips (glass holders) along a polyline
NE.clips=(P,n=3,sc=1)=>{if(!P||P.length<2)return;for(let i=0;i<n;i++){const f=(i+.5)/n;const[x,y,a]=NE.pointAt(P,f);FR.push(c=>clip(c,x,y,a,sc));}};
NE.clip=(x,y,a=0,sc=1)=>FR.push(c=>clip(c,x,y,a,sc));
function clip(c,x,y,a,sc){c.save();c.translate(x,y);c.rotate(a+PI/2);c.scale(sc,sc);
  c.fillStyle='rgba(0,0,0,.45)';c.fillRect(-3,4,10,16);
  c.fillStyle='#2a2a31';c.fillRect(-4,-9,8,18);c.fillStyle='#6b6b78';c.fillRect(-4,-9,2.5,18);
  c.fillStyle='#18181c';c.fillRect(-6,-3,12,3);c.restore();}
// electrode cap + cable into the wall at tube end
NE.electrode=(x,y,a=0,sc=1,cable=true)=>BG.push(c=>{c.save();c.translate(x,y);c.rotate(a);c.scale(sc,sc);
  if(cable){c.strokeStyle='#0b0b0e';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,30,-4,70);c.stroke();}
  c.fillStyle='#1b1b20';c.beginPath();c.roundRect(-9,-9,26,18,5);c.fill();c.fillStyle='#4a4a55';c.fillRect(-6,-7,20,3);c.restore();});
// transformer box on the wall + cable
NE.transformer=(x,y,sc=1,lit=1)=>BG.push(c=>{c.save();c.translate(x,y);c.scale(sc,sc);
  c.fillStyle='rgba(0,0,0,.5)';c.fillRect(8,10,120,80);
  const g=c.createLinearGradient(0,0,0,80);g.addColorStop(0,'#55565e');g.addColorStop(1,'#26262c');c.fillStyle=g;c.fillRect(0,0,120,80);
  c.strokeStyle='#15151a';c.lineWidth=3;c.strokeRect(0,0,120,80);
  c.fillStyle='#1a1a1f';for(let i=0;i<5;i++)c.fillRect(14+i*20,18,8,44);
  c.fillStyle=lit>0.5?'#ff3a2a':'#401010';c.beginPath();c.arc(108,12,4,0,TAU);c.fill();c.restore();});
NE.cable=(pts,w=6)=>BG.push(c=>{c.strokeStyle='#0a0a0d';c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();
  const q=NE.cr(pts,false,8);c.moveTo(q[0][0],q[0][1]);for(const p of q)c.lineTo(p[0],p[1]);c.stroke();
  c.strokeStyle='rgba(120,120,140,.18)';c.lineWidth=w*.3;c.stroke();});
// dark metal backer / raceway behind letters
NE.backer=(x,y,w,h,r=10,col='#121216')=>BG.push(c=>{c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(x+10,y+14,w,h,r);c.fill();
  c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=3;c.stroke();
  c.fillStyle='rgba(255,255,255,.12)';for(const[px,py]of[[x+14,y+14],[x+w-14,y+14],[x+14,y+h-14],[x+w-14,y+h-14]]){c.beginPath();c.arc(px,py,4,0,TAU);c.fill();}});

// ---------- seven segment tubes ----------
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};
NE.seg7=(str,x,y,h,col,on=1,o={})=>{ // x,y = left/top; returns width
  const w=h*.52,gap=h*.07,sp=o.sp||h*.2;let cx=x;const pad=h*.06;const sl=o.slant==null?.12:o.slant;
  const P=(px,py)=>[px-(py-y)*sl+h*sl*.5,py];
  for(const ch of str){
    if(ch===':'||ch===','||ch==='.'){const dots=ch===':'?[y+h*.3,y+h*.72]:[y+h*.98];
      for(const dy of dots){const q=P(cx+h*.06,dy);NE.tube([[q[0],q[1]-h*.02],[q[0]+h*.01,q[1]+h*.03]],col,o.colOn?o.colOn(cx):on,{w:h*.085});}
      if(ch===',')NE.tube([P(cx+h*.075,y+h*1.0),P(cx+h*.02,y+h*1.1)],col,on,{w:h*.07});
      cx+=h*.2+sp*.3;continue;}
    if(ch==='+'){const m=y+h*.5;NE.tube([P(cx,m),P(cx+w*.8,m)],col,on,{w:h*.08});NE.tube([P(cx+w*.4,m-w*.4),P(cx+w*.4,m+w*.4)],col,on,{w:h*.08});cx+=w*.8+sp;continue;}
    if(ch===' '){cx+=w*.6;continue;}
    const segs=SEG[ch]||'';const x0=cx,x1=cx+w,y0=y,y1=y+h*.5,y2=y+h;
    const D={a:[[x0+gap,y0],[x1-gap,y0]],b:[[x1,y0+gap],[x1,y1-gap]],c:[[x1,y1+gap],[x1,y2-gap]],d:[[x0+gap,y2],[x1-gap,y2]],e:[[x0,y1+gap],[x0,y2-gap]],f:[[x0,y0+gap],[x0,y1-gap]],g:[[x0+gap,y1],[x1-gap,y1]]};
    for(const k in D){const lit=segs.includes(k);NE.tube([P(...D[k][0]),P(...D[k][1])],col,lit?on:0,{w:h*.08});}
    cx+=w+sp;}
  return cx-x;};

// ---------- text sprites ----------
const SPR={};NE.SPR=SPR;const R=2;
const FONT={block:'"Tilt Neon"',script:'"Neonderthaw"',retro:'"Monoton"',sac:'"Sacramento"'};
const ERODE={block:.06,script:.032,retro:.018,sac:.03};
NE.mkText=(key,str,face,size,col,o={})=>{
  const f=`400 ${size*R}px ${FONT[face]}`;const m=H.canvas(8,8).getContext('2d');m.font=f;
  const tw=m.measureText(str).width;const pad=size*R*(face==='script'?.6:.25);const W=Math.ceil(tw+pad*2),Hh=Math.ceil(size*R*(face==='script'?1.9:1.35));
  const by=Hh*(face==='script'?.62:.53);
  const letters=[];for(let i=0;i<str.length;i++){const a=m.measureText(str.slice(0,i)).width,b=m.measureText(str.slice(0,i+1)).width;letters.push([pad+a,pad+b]);}
  const draw=(c,fill)=>{c.font=f;c.textBaseline='middle';c.textAlign='left';c.fillStyle=fill;c.fillText(str,pad,by);};
  const lit=H.canvas(W,Hh),lc=lit.getContext('2d');draw(lc,rgba(col));
  const core=H.canvas(W,Hh),cc=core.getContext('2d');draw(cc,rgba(mix(col,[255,255,255],.78)));
  cc.globalCompositeOperation='destination-out';cc.font=f;cc.textBaseline='middle';cc.lineWidth=size*R*ERODE[face];cc.lineJoin='round';cc.strokeText(str,pad,by);
  lc.drawImage(core,0,0);
  const un=H.canvas(W,Hh),uc=un.getContext('2d');draw(uc,'rgba(150,155,172,.42)');
  const uc2=H.canvas(W,Hh),u2=uc2.getContext('2d');draw(u2,'rgba(230,235,250,.55)');u2.globalCompositeOperation='destination-out';u2.font=f;u2.textBaseline='middle';u2.lineWidth=size*R*ERODE[face]*1.35;u2.strokeText(str,pad,by);
  uc.drawImage(uc2,0,0);
  SPR[key]={lit,un,W,Hh,letters,pad,tw,str,col,by,size};return SPR[key];};
// x,y = centre (world); sc = scale; on = brightness; o:{rot, reveal 0..1, lon:i=>on, clips:n, glass}
NE.text=(key,x,y,sc=1,on=1,o={})=>{const s=SPR[key];if(!s)return;SP.push({s,x,y,sc,on,rot:o.rot||0,reveal:o.reveal==null?1:o.reveal,lon:o.lon,glass:o.glass!==false,glow:o.glow==null?1:o.glow});
  const nc=o.clips==null?Math.max(2,Math.round(s.tw/R/260)):o.clips;
  if(nc>0){const w=s.tw/R*sc;for(let i=0;i<nc;i++){const px=x-w/2+w*(i+.5)/nc;const py=y+s.size*sc*.42;NE.clip(px,py,0,sc*.9);}}};
NE.textW=(key,sc=1)=>SPR[key]?SPR[key].tw/R*sc:0;
function drawSprite(c,it,img,alphaF){const s=it.s;c.save();c.translate(it.x,it.y);if(it.rot)c.rotate(it.rot);c.scale(it.sc/R,it.sc/R);
  const ox=-s.pad-s.tw/2,oy=-s.by;
  if(it.lon){for(let i=0;i<s.letters.length;i++){const a=alphaF(it.lon(i));if(a<=.004)continue;const[x0,x1]=s.letters[i];const sx=i===0?0:x0,ex=i===s.letters.length-1?s.W:x1;
      c.globalAlpha=Math.min(1,a);c.drawImage(img,sx,0,ex-sx,s.Hh,ox+sx,oy,ex-sx,s.Hh);}}
  else{const a=alphaF(it.on);if(a>.004){c.globalAlpha=Math.min(1,a);const w=it.reveal>=1?s.W:Math.max(1,(s.pad+s.tw*it.reveal));c.drawImage(img,0,0,w,s.Hh,ox,oy,w,s.Hh);}}
  c.restore();}

// ---------- precomputed textures ----------
let WALL,WALLPAT,FLOORC,FLOORPAT,GRAIN,VIG,G1,G1B,G2,G3,LM;
NE.setup=()=>{
  // brick wall tile: 1200x800 world units at 1.5 px/unit
  const TW=1200,TH=800,PX=1.5;WALL=H.canvas(TW*PX,TH*PX);const w=WALL.getContext('2d');w.scale(PX,PX);
  w.fillStyle='#4a4541';w.fillRect(0,0,TW,TH);const g=H.rng(7);
  const bw=120,bh=40;
  for(let r=0;r<TH/bh;r++)for(let k=-1;k<TW/bw+1;k++){const x=k*bw+(r%2)*bw/2,y=r*bh;const v=g();
    const base=v<.1?[86,52,44]:v<.25?[118,70,56]:[100+g()*30,58+g()*18,46+g()*14];const d=.85+g()*.3;
    w.fillStyle=`rgb(${base[0]*d|0},${base[1]*d|0},${base[2]*d|0})`;w.fillRect(x+3,y+3,bw-6,bh-6);
    // highlight top edge & shadow bottom
    w.fillStyle='rgba(255,230,210,.10)';w.fillRect(x+3,y+3,bw-6,3);w.fillStyle='rgba(0,0,0,.28)';w.fillRect(x+3,y+bh-6,bw-6,3);
    if(g()<.12){w.fillStyle='rgba(0,0,0,.25)';w.beginPath();w.arc(x+10+g()*100,y+8+g()*24,4+g()*8,0,TAU);w.fill();}}
  // speckle noise
  const id=w.getImageData(0,0,WALL.width,WALL.height),D=id.data;const g2=H.rng(9);
  for(let i=0;i<D.length;i+=4){const n=(g2()-.5)*34;D[i]+=n;D[i+1]+=n;D[i+2]+=n;}
  w.putImageData(id,0,0);
  // soot / water stains (vertical drips)
  w.setTransform(PX,0,0,PX,0,0);for(let i=0;i<14;i++){const x=g()*TW,ww=20+g()*80;const gr=w.createLinearGradient(0,0,0,TH);gr.addColorStop(0,'rgba(0,0,0,.25)');gr.addColorStop(.5+g()*.4,'rgba(0,0,0,0)');w.fillStyle=gr;w.fillRect(x,0,ww,TH);}
  WALLPAT=null;
  // floor tile (wet asphalt)
  const FW=1000,FH=500;FLOORC=H.canvas(FW,FH);const f=FLOORC.getContext('2d');f.fillStyle='#101116';f.fillRect(0,0,FW,FH);
  const fd=f.getImageData(0,0,FW,FH),FD=fd.data;const g3=H.rng(11);for(let i=0;i<FD.length;i+=4){const n=(g3()-.5)*22;FD[i]+=n;FD[i+1]+=n;FD[i+2]+=n+2;}f.putImageData(fd,0,0);
  for(let i=0;i<9;i++){f.fillStyle='rgba(0,0,0,.35)';f.beginPath();f.ellipse(g3()*FW,g3()*FH,60+g3()*160,10+g3()*30,0,0,TAU);f.fill();}
  // grain
  GRAIN=H.canvas(256,256);const gc=GRAIN.getContext('2d');const gd=gc.createImageData(256,256);const g4=H.rng(13);for(let i=0;i<gd.data.length;i+=4){const v=g4()*255;gd.data[i]=gd.data[i+1]=gd.data[i+2]=v;gd.data[i+3]=255;}gc.putImageData(gd,0,0);
  // vignette
  VIG=H.canvas(480,270);const vc=VIG.getContext('2d');const vg=vc.createRadialGradient(240,135,60,240,135,300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.6,'rgba(0,0,0,.15)');vg.addColorStop(1,'rgba(0,0,0,.75)');vc.fillStyle=vg;vc.fillRect(0,0,480,270);
  G1=H.canvas(480,270);G1B=H.canvas(480,270);G2=H.canvas(240,135);G3=H.canvas(120,68);LM=H.canvas(120,68);
};

// ---------- render ----------
const world=c=>{c.translate(960,540);c.scale(CAM.z,CAM.z);c.translate(-CAM.x,-CAM.y);};
function pathOf(tb){const p=new Path2D();const P=tb.pts;p.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)p.lineTo(P[i][0],P[i][1]);if(tb.closed)p.closePath();return p;}
NE.render=(ctx,t,o={})=>{
  const z=CAM.z,hw=960/z,hh2=540/z;const vx0=CAM.x-hw,vy0=CAM.y-hh2,vx1=CAM.x+hw,vy1=CAM.y+hh2;
  const hy=NE.w2s(0,FLOOR)[1];
  for(const tb of TB)tb.path=pathOf(tb);
  // ---- glow buffers
  const g1=G1.getContext('2d');g1.setTransform(1,0,0,1,0,0);g1.globalCompositeOperation='source-over';g1.globalAlpha=1;g1.clearRect(0,0,480,270);
  g1.setTransform(.25,0,0,.25,0,0);world(g1);g1.lineCap='round';g1.lineJoin='round';
  for(const tb of TB){if(tb.on<=.01||tb.glow<=0)continue;g1.globalAlpha=Math.min(1,tb.on*tb.glow);g1.strokeStyle=rgba(tb.col);g1.lineWidth=tb.w*2.4;g1.stroke(tb.path);}
  g1.globalCompositeOperation='lighter';
  for(const it of SP){drawSprite(g1,it,it.s.lit,a=>a*it.glow);}
  g1.globalCompositeOperation='source-over';g1.globalAlpha=1;
  const gb=G1B.getContext('2d');gb.setTransform(1,0,0,1,0,0);gb.clearRect(0,0,480,270);gb.filter='blur(2px)';gb.drawImage(G1,0,0);gb.filter='none';
  const g2=G2.getContext('2d');g2.setTransform(1,0,0,1,0,0);g2.clearRect(0,0,240,135);g2.filter='blur(3px)';g2.drawImage(G1,0,0,240,135);g2.filter='none';
  const g3=G3.getContext('2d');g3.setTransform(1,0,0,1,0,0);g3.clearRect(0,0,120,68);g3.filter='blur(5px)';g3.drawImage(G2,0,0,120,68);g3.filter='none';
  const lm=LM.getContext('2d');lm.setTransform(1,0,0,1,0,0);lm.globalCompositeOperation='source-over';
  const amb=o.ambient||[30,28,40];lm.fillStyle=rgba(amb);lm.fillRect(0,0,120,68);
  lm.globalCompositeOperation='lighter';lm.globalAlpha=1;lm.drawImage(G3,0,0);lm.drawImage(G3,0,0);lm.drawImage(G3,0,0);lm.globalAlpha=.8;lm.drawImage(G2,0,0,120,68);lm.drawImage(G2,0,0,120,68);lm.globalAlpha=1;lm.globalCompositeOperation='source-over';
  // ---- wall
  if(!WALLPAT){WALLPAT=ctx.createPattern(WALL,'repeat');}
  ctx.save();world(ctx);
  WALLPAT.setTransform(new DOMMatrix([1/1.5,0,0,1/1.5,0,0]));
  ctx.fillStyle=WALLPAT;ctx.fillRect(vx0-10,vy0-10,vx1-vx0+20,FLOOR-vy0+20);
  for(const fn of BG)fn(ctx);
  ctx.restore();
  // light the wall: multiply by the light map
  ctx.save();ctx.beginPath();ctx.rect(0,0,1920,Math.min(1080,hy+2));ctx.clip();ctx.globalCompositeOperation='multiply';ctx.drawImage(LM,0,0,1920,1080);ctx.restore();
  // ---- glass + lit tubes
  ctx.save();world(ctx);ctx.lineCap='round';ctx.lineJoin='round';
  for(const tb of TB){if(!tb.glass||tb.on>.95)continue;const a=1-Math.min(1,tb.on);
    ctx.globalAlpha=a;ctx.strokeStyle='rgba(120,124,140,.42)';ctx.lineWidth=tb.w*1.05;ctx.stroke(tb.path);
    ctx.strokeStyle='rgba(225,230,245,.28)';ctx.lineWidth=tb.w*.28;ctx.stroke(tb.path);}
  ctx.globalAlpha=1;
  for(const it of SP){if(it.glass)drawSprite(ctx,it,it.s.un,a=>1-Math.min(1,a));}
  for(const tb of TB){if(tb.on<=.01)continue;const a=Math.min(1,tb.on);ctx.globalAlpha=a;
    ctx.strokeStyle=rgba(tb.col);ctx.lineWidth=tb.w;ctx.stroke(tb.path);
    ctx.strokeStyle=rgba(mix(tb.col,[255,255,255],tb.core));ctx.lineWidth=tb.w*.42;ctx.stroke(tb.path);}
  ctx.globalAlpha=1;
  for(const it of SP)drawSprite(ctx,it,it.s.lit,a=>a);
  ctx.globalAlpha=1;for(const fn of FR)fn(ctx);
  ctx.restore();
  // ---- floor
  if(hy<1080){
    ctx.save();ctx.beginPath();ctx.rect(0,hy,1920,1080-hy);ctx.clip();
    ctx.save();world(ctx);if(!FLOORPAT)FLOORPAT=ctx.createPattern(FLOORC,'repeat');ctx.fillStyle=FLOORPAT;ctx.fillRect(vx0-10,FLOOR,vx1-vx0+20,vy1-FLOOR+20);ctx.restore();
    const fg=ctx.createLinearGradient(0,hy,0,1080);fg.addColorStop(0,'rgba(0,0,0,.1)');fg.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=fg;ctx.fillRect(0,hy,1920,1080-hy);
    ctx.globalCompositeOperation='lighter';
    const dh=1080-hy,st=4;
    for(let dy=0;dy<dh;dy+=st){const dst=hy+dy,src=hy-dy*1.08-st;if(src<0)break;
      const fall=Math.max(0,1-dy/(560*z+120));const off=Math.sin(dy*.045+t*2.2)*(1+dy*.025)+Math.sin(dy*.017-t*1.3)*dy*.015;
      ctx.globalAlpha=.75*fall;ctx.drawImage(G1B,0,src*.25,480,st*.25,off,dst,1920,st);
      ctx.globalAlpha=.6*fall;ctx.drawImage(G2,0,src/8,240,st/8,off*1.5,dst,1920,st);}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    // curb
    ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,hy,1920,6*z);ctx.fillStyle='rgba(200,200,220,.06)';ctx.fillRect(0,hy-2*z,1920,2*z);
    ctx.restore();
  }
  // ---- bloom
  ctx.save();ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=.85;ctx.drawImage(G1B,0,0,1920,1080);ctx.globalAlpha=.95;ctx.drawImage(G2,0,0,1920,1080);ctx.globalAlpha=.7;ctx.drawImage(G3,0,0,1920,1080);
  const sv=o.streak||0;if(Math.abs(sv)>.02){for(let i=1;i<=5;i++){ctx.globalAlpha=Math.min(.5,Math.abs(sv))*(1-i/6);ctx.drawImage(G2,-sv*i*60,0,1920,1080);ctx.drawImage(G1B,-sv*i*40,0,1920,1080);}}
  ctx.restore();
  // ---- rain
  ctx.save();ctx.strokeStyle='rgba(200,215,255,.13)';ctx.lineWidth=1.6;ctx.beginPath();
  for(let i=0;i<150;i++){const sp=.75+hh(i*3.1)*.6;const x=((hh(i*7.7)*2100+t*120*sp)%2100)-90;const y=((hh(i*1.3)*1300+t*1700*sp)%1300)-110;const L=26+sp*26;ctx.moveTo(x,y);ctx.lineTo(x-L*.12,y+L);}
  ctx.stroke();
  if(hy<1060){ctx.strokeStyle='rgba(200,215,255,.16)';ctx.lineWidth=1.4;ctx.beginPath();
    for(let i=0;i<16;i++){const per=.8+hh(i*5.3)*.6;const ph=(t/per+hh(i*2.9))%1;const cyc=Math.floor(t/per+hh(i*2.9));
      const x=hh(i*11+cyc*3.7)*1920,y=hy+12+hh(i*13+cyc*1.9)*(1080-hy-12);const r=4+ph*34;ctx.globalAlpha=1-ph;ctx.moveTo(x+r,y);ctx.ellipse(x,y,r,r*.22,0,0,TAU);}
    ctx.stroke();ctx.globalAlpha=1;}
  ctx.restore();
  // ---- grain + vignette
  ctx.save();ctx.globalAlpha=.06;const fr=Math.floor(t*30);ctx.translate(-hh(fr)*256,-hh(fr+.5)*256);ctx.fillStyle=ctx.createPattern(GRAIN,'repeat');ctx.fillRect(0,0,2200,1350);ctx.restore();
  ctx.drawImage(VIG,0,0,1920,1080);
};

// ================= CHARACTER RIG =================
const BASE={x:0,y:0,s:1,f:1,lean:0,hd:0,hy:0,aF1:.12,aF2:.25,aB1:-.12,aB2:.25,lF1:.08,lF2:-.04,lB1:-.08,lB2:-.04,
  br:0,ms:.2,mo:0,lid:0,lx:0,ly:0,sq:0,idle:1,hF:0,hB:0,eyeHappy:0,ph:0,walk:0};
NE.BASE=BASE;
NE.track=keys=>{let cur={...BASE};const out=[];for(const k of keys){cur={...cur,...k[1]};out.push([k[0],{...cur},k[2]||'inOut']);}return out;};
NE.at=(tr,t)=>{if(t<=tr[0][0])return{...tr[0][1]};
  for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<b[0]){const e=H.ease[b[2]](H.seg(t,a[0],b[0]));const o={};
    for(const k in b[1]){const va=a[1][k],vb=b[1][k];o[k]=(typeof vb==='number'&&typeof va==='number')?va+(vb-va)*e:(e<.5?va:vb);}return o;}}
  return{...tr[tr.length-1][1]};};
NE.EX={
  neutral:{br:0,ms:.1,mo:0,lid:0,eyeHappy:0},
  happy:{br:.15,ms:.8,mo:.15,lid:0,eyeHappy:0},
  joy:{br:.3,ms:1,mo:.6,lid:0,eyeHappy:1},
  determined:{br:-.8,ms:.25,mo:0,lid:.2,eyeHappy:0},
  grin:{br:-.4,ms:1,mo:.45,lid:0,eyeHappy:0},
  sad:{br:.9,ms:-.7,mo:0,lid:.4,eyeHappy:0},
  tired:{br:.5,ms:-.35,mo:0,lid:.6,eyeHappy:0},
  shock:{br:.8,ms:-.2,mo:.9,lid:0,eyeHappy:0},
  worried:{br:1,ms:-.5,mo:.15,lid:0,eyeHappy:0},
  disgust:{br:-.7,ms:-.8,mo:.3,lid:.35,eyeHappy:0},
  zombie:{br:.25,ms:-.15,mo:.08,lid:.65,eyeHappy:0},
  confused:{br:.8,ms:-.3,mo:.25,lid:0,eyeHappy:0},
  angry:{br:-1,ms:-.6,mo:.35,lid:.1,eyeHappy:0},
  smug:{br:-.3,ms:.6,mo:0,lid:.35,eyeHappy:0},
  tempted:{br:.4,ms:.55,mo:.25,lid:.15,eyeHappy:0},
};
const dirv=(th,f)=>[f*Math.sin(th),Math.cos(th)];
const add=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k];
// returns joint positions; pushes tubes
NE.rig=(P,t,seed=0)=>{
  const s=P.s,f=P.f;const id=P.idle;
  const br=Math.sin(t*2.4+seed)*id;
  const lean=P.lean+Math.sin(t*1.3+seed*2)*.015*id;
  const hip=[P.x,P.y+P.hy-Math.abs(br)*1.2*s];
  const up=[f*Math.sin(lean),-Math.cos(lean)],fw=[f*Math.cos(lean),Math.sin(lean)];
  const sq=P.sq;const su=s*(1+sq),sv=s*(1-sq*.5);
  const L=(v,u)=>[hip[0]+up[0]*u*su+fw[0]*v*sv,hip[1]+up[1]*u*su+fw[1]*v*sv];
  const chest=1+br*.012;
  const shF=L(12,118*chest),shB=L(-16,120*chest),neck=L(0,132*chest);
  const ha=lean*.5+P.hd+Math.sin(t*1.1+seed)*.02*id;const hu=[f*Math.sin(ha),-Math.cos(ha)],hf=[f*Math.cos(ha),Math.sin(ha)];
  const hc=add(neck,hu,70*s);
  return{hip,up,fw,L,shF,shB,neck,hc,hu,hf,ha,s,f,su,sv,chest};
};
NE.figure=(P,t,o={})=>{
  const seed=o.seed||0;const J=NE.rig(P,t,seed);const{s,f,L,hc,hu,hf}=J;
  const col=o.col||C.pink,fcol=o.face||mix(col,[255,255,255],.55);
  const onf=typeof o.on==='function'?o.on:(()=>o.on==null?1:o.on);
  const w=(o.w||10)*s;const id=P.idle;
  const gl=o.glow==null?(col[2]>150&&col[1]>150?.45:.6):o.glow;const T=(pts,part,cl,ww,cc)=>NE.tube(pts,cc||col,onf(part),{w:ww||w,closed:cl,glow:part==='face'?gl*.35:(part==='head'?gl*.8:gl)});
  const sw=Math.sin(t*1.6+seed)*.04*id;
  // legs
  const leg=(hj,a1,a2,part)=>{const knee=add(hj,dirv(a1,f),86*s),ank=add(knee,dirv(a1+a2,f),84*s);
    const dn=dirv(a1+a2,f),fwv=dirv(a1+a2+PI/2,f);
    const shoe=NE.cr([add(add(ank,fwv,-11*s),dn,-6*s),add(add(ank,dn,14*s),fwv,-13*s),add(add(ank,dn,15*s),fwv,34*s),add(add(ank,dn,2*s),fwv,40*s),add(add(ank,dn,-4*s),fwv,10*s)],true,5);
    T(NE.bend([hj,knee,ank],18*s),part);T(shoe,part,true);return{knee,ank,toe:add(add(ank,dn,15*s),fwv,34*s)};};
  const arm=(sh,a1,a2,part,hand)=>{const el=add(sh,dirv(a1,f),74*s),wr=add(el,dirv(a1+a2,f),66*s);const d=dirv(a1+a2,f);
    const hcn=add(wr,d,12*s);T(NE.bend([sh,el,wr],16*s),part);
    if(hand==='fist'||hand===1){T(NE.circle(hcn[0],hcn[1],12*s,16),part,true);}
    else if(hand==='point'||hand===2){T(NE.circle(hcn[0],hcn[1],11*s,16),part,true);T([add(hcn,d,8*s),add(hcn,d,34*s)],part);}
    else if(hand==='thumb'||hand===3){T(NE.circle(hcn[0],hcn[1],12*s,16),part,true);T([[hcn[0],hcn[1]-10*s],[hcn[0]+f*2*s,hcn[1]-30*s]],part);}
    else {const a=Math.atan2(d[1],d[0]);T(NE.circle(hcn[0],hcn[1],13*s,16,a+.5,a+TAU-.5),part);T([add(hcn,[Math.cos(a+1.1),Math.sin(a+1.1)],12*s),add(hcn,[Math.cos(a+.7),Math.sin(a+.7)],26*s)],part);}
    return{el,wr,hand:hcn,dir:d};};
  const hjF=L(14,6),hjB=L(-14,6);
  const back=o.backOn==null?.72:o.backOn;
  const onB=part=>onf(part)*back;
  const T2=(pts,part,cl)=>NE.tube(pts,mix(col,[0,0,0],.12),onB(part),{w,closed:cl,glow:gl});
  // back limbs first (dimmer)
  const legB=(()=>{const a1=P.lB1,a2=P.lB2,hj=hjB;const knee=add(hj,dirv(a1,f),86*s),ank=add(knee,dirv(a1+a2,f),84*s);const dn=dirv(a1+a2,f),fwv=dirv(a1+a2+PI/2,f);
    T2(NE.bend([hj,knee,ank],18*s),'legB');T2(NE.cr([add(add(ank,fwv,-11*s),dn,-6*s),add(add(ank,dn,14*s),fwv,-13*s),add(add(ank,dn,15*s),fwv,34*s),add(add(ank,dn,2*s),fwv,40*s),add(add(ank,dn,-4*s),fwv,10*s)],true,5),'legB',true);return{knee,ank};})();
  const armB=(()=>{const a1=P.aB1-sw,a2=P.aB2,sh=J.shB;const el=add(sh,dirv(a1,f),74*s),wr=add(el,dirv(a1+a2,f),66*s);const d=dirv(a1+a2,f);const hcn=add(wr,d,12*s);
    T2(NE.bend([sh,el,wr],16*s),'armB');T2(NE.circle(hcn[0],hcn[1],12*s,16),'armB',true);return{el,wr,hand:hcn,dir:d};})();
  // torso: hoodie contour
  const ch=J.chest;
  const tor=[[-50,2],[0,-5],[48,2],[58,46],[54,94*ch],[40,122*ch],[16,135*ch],[-16,135*ch],[-42,124*ch],[-58,84*ch],[-54,34]].map(q=>L(q[0],q[1]));
  T(NE.cr(tor,true,5),'torso',true);
  // hoodie pocket line + collar hint
  // head
  const hs=1.12*s;const H2=(v,u)=>[hc[0]+hf[0]*v*hs+hu[0]*u*hs,hc[1]+hf[1]*v*hs+hu[1]*u*hs]; // u up
  const head=[];for(let i=0;i<=30;i++){const a=i/30*TAU;const rr=58*(1+.035*Math.cos(2*a))+(Math.sin(a)<0?0:3*Math.max(0,Math.cos(a)));head.push(H2(Math.cos(a)*rr,-Math.sin(a)*rr*1.02));}
  T(head,'head',true);
  // nose bump on the profile edge + ear
  T(NE.cr([H2(53,10),H2(68,0),H2(55,-10)],false,4),'head');
  T(NE.cr([H2(-16,12),H2(-26,8),H2(-26,-6),H2(-16,-10)],false,4),'head',false,w*.85);
  // hair quiff with follow-through (from head motion a moment ago)
  const fl=o.hairLag||0;
  T(NE.cr([H2(-44,38),H2(-20,62),H2(10+fl*.3,74+fl*.15),H2(34+fl,62+fl*.4),H2(26+fl*.8,52)],false,5),'head');
  // face
  const fc=fcol;const fw2=w*.95;
  const lx=P.lx*7,ly=P.ly*6;
  const eyes=[[14+lx,10+ly],[40+lx,10+ly]];
  for(let i=0;i<2;i++){const[ev,eu]=eyes[i];const lid=Math.max(P.lid,H.blink(t,seed+i*.01)*(o.noBlink?0:1));
    if(P.eyeHappy>.5){T(NE.cr([H2(ev-8,eu-2),H2(ev,eu+6),H2(ev+8,eu-2)],false,3),'face',false,fw2,fc);}
    else if(lid>.8){T([H2(ev-7,eu-1),H2(ev+7,eu-1)],'face',false,fw2,fc);}
    else{const hh3=8*(1-lid*.9);T([H2(ev,eu+hh3),H2(ev,eu-hh3)],'face',false,fw2*1.05,fc);}
    // brows: br>0 worried (inner up), br<0 angry (inner down)
    const bu=26+ly*.5+Math.max(0,P.br)*3;const bi=bu+P.br*7,bo=bu-P.br*2;
    T(i===0?[H2(ev-9,bo),H2(ev+9,bi)]:[H2(ev-9,bi),H2(ev+9,bo)],'face',false,fw2*.85,fc);}
  // mouth
  const mv=30+lx*.4,mu=-26;const mw=15;const sm=P.ms*11;
  if(P.mo>.08){const oh=P.mo*24;T(NE.cr([H2(mv-mw,mu+sm*.3),H2(mv,mu-sm*.4),H2(mv+mw,mu+sm*.3),H2(mv+mw*.5,mu-oh+sm*.1),H2(mv-mw*.5,mu-oh+sm*.1)],true,4),'face',true,fw2,fc);}
  else T(NE.cr([H2(mv-mw,mu+sm*.5),H2(mv,mu-sm*.5),H2(mv+mw,mu+sm*.5)],false,4),'face',false,fw2,fc);
  // front limbs
  const legF=leg(hjF,P.lF1,P.lF2,'legF');
  const armF=arm(J.shF,P.aF1+sw,P.aF2,'armF',P.hF);
  return{...J,armF,armB,legF,legB,head:hc,hF:armF.hand,hB:armB.hand};
};
// figure with hair follow-through computed from a lagged head position
NE.fig=(tr,t,o={})=>{const P=NE.at(tr,t);const P0=NE.at(tr,t-.08);const a=NE.rig(P,t,o.seed||0),b=NE.rig(P0,t-.08,o.seed||0);
  const dx=(b.hc[0]-a.hc[0])*P.f;const lag=H.clamp(dx*.35,-26,26)+Math.sin(t*3+(o.seed||0))*1.5;
  if(o.pre)o.pre(P);NE.ground(P);return NE.figure(P,t,{...o,hairLag:lag});};
// plant the lowest foot on P.gnd (world y), lifted by P.jump
NE.ground=P=>{if(P.gnd==null)return P;const lf=86*Math.cos(P.lF1)+84*Math.cos(P.lF1+P.lF2),lb=86*Math.cos(P.lB1)+84*Math.cos(P.lB1+P.lB2);P.y=P.gnd-(Math.max(lf,lb)+16)*P.s-(P.jump||0);P.hy=0;return P;};
// light trail: ghost copies of the figure into the glow only
NE.trail=(tr,t,o={},n=3,dt=.035)=>{for(let i=n;i>=1;i--){const P=NE.at(tr,t-i*dt);if(o.pre)o.pre(P);NE.ground(P);const k=.32*(1-i/(n+1));const save=TB.length;
  NE.figure(P,t-i*dt,{...o,on:()=>k,noBlink:true});for(let j=save;j<TB.length;j++)TB[j].glass=false;}};
})();
