// SAND ON A LIGHT TABLE -- style 18 for The Rewrite.
// Every frame: the scene is drawn as a sand DENSITY field (alpha of an offscreen canvas, design space scaled to 1280x720),
// then each pixel is turned into sand: grain threshold + clumping + Beer-Lambert light transmission through the layer
// (thin sand glows amber-red, thick sand goes near-black). Figures are thickened CMU mocap skeletons; text is written by
// a fingertip along single-stroke glyph paths; pictures change by a hand sweeping sand away in an arc around the elbow.
(function(){
const WW=1280, WH=720, K=WW/1920, N=WW*WH;
let OFF, DUST, d, dcv, ocv, octx, oimg, o32, G, CL, A, B, BGA, BGN, LUTR, LUTG, LUTB, STK, hcv, hctx;
let HANDS=[];
const FLOOR={}, FAC={}, MEMO={};
const TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const sg=(t,a,b)=>cl((t-a)/(b-a));
const sm=x=>x*x*(3-2*x);
const hs=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const nz=(x,s=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (hs(i+s*57.3)*(1-u)+hs(i+1+s*57.3)*u)*2-1};

// ------------------------------------------------------------------ stroke font (fingertip paths)
const GS={
A:'0,6 2,0 4,6|0.8,3.9 3.2,3.9', B:'0,6 0,0 2.8,0 3.6,0.7 3.6,2.2 2.8,3 0,3|2.8,3 3.9,3.8 3.9,5.2 3,6 0,6',
C:'4,1 3,0 1,0 0,1.2 0,4.8 1,6 3,6 4,5', D:'0,0 0,6 2.4,6 3.9,4.6 3.9,1.4 2.4,0 0,0', E:'4,0 0,0 0,6 4,6|0,3 3,3',
F:'4,0 0,0 0,6|0,3 3,3', G:'4,1 3,0 1,0 0,1.2 0,4.8 1,6 3,6 4,5 4,3.4 2.3,3.4', H:'0,0 0,6|4,0 4,6|0,3 4,3',
I:'2,0 2,6|0.8,0 3.2,0|0.8,6 3.2,6', J:'4,0 4,4.8 3,6 1,6 0,4.8', K:'0,0 0,6|4,0 0,3.7|1.4,2.8 4,6', L:'0,0 0,6 4,6',
M:'0,6 0,0 2,3.6 4,0 4,6', N:'0,6 0,0 4,6 4,0', O:'2,0 0.6,0.6 0,2.2 0,3.8 0.6,5.4 2,6 3.4,5.4 4,3.8 4,2.2 3.4,0.6 2,0',
P:'0,6 0,0 3,0 4,0.9 4,2.2 3,3 0,3', Q:'2,0 0.6,0.6 0,2.2 0,3.8 0.6,5.4 2,6 3.4,5.4 4,3.8 4,2.2 3.4,0.6 2,0|2.5,4.3 4.3,6.5',
R:'0,6 0,0 3,0 4,0.9 4,2.2 3,3 0,3|1.9,3 4,6', S:'4,0.9 3,0 1,0 0,0.9 0,2.1 1,2.9 3,3.1 4,3.9 4,5.1 3,6 1,6 0,5.1',
T:'0,0 4,0|2,0 2,6', U:'0,0 0,4.6 1,6 3,6 4,4.6 4,0', V:'0,0 2,6 4,0', W:'0,0 1,6 2,2.4 3,6 4,0', X:'0,0 4,6|4,0 0,6',
Y:'0,0 2,3 4,0|2,3 2,6', Z:'0,0 4,0 0,6 4,6',
'0':'2,0 0.7,0.6 0.2,2.2 0.2,3.8 0.7,5.4 2,6 3.3,5.4 3.8,3.8 3.8,2.2 3.3,0.6 2,0', '1':'0.7,1.3 2.2,0 2.2,6',
'2':'0,1.2 1,0 3,0 4,1.1 4,2.3 0,6 4.2,6', '3':'0,0.9 1,0 3,0 4,0.9 4,2.1 3,3 1.6,3|3,3 4,3.9 4,5.1 3,6 1,6 0,5.1',
'4':'3,6 3,0 0,4.2 4.2,4.2', '5':'4,0 0.5,0 0.1,2.8 2.6,2.4 4,3.4 4,5 3,6 1,6 0,5.2',
'6':'3.6,0.3 2,0 0.8,0.8 0,2.6 0,4.8 1,6 3,6 4,4.9 4,3.8 3,2.9 1,2.9 0,3.8', '7':'0,0 4,0 1.5,6',
'8':'2,3 0.6,2.3 0.4,1 1.2,0.1 2.8,0.1 3.6,1 3.4,2.3 2,3 0.4,3.9 0,5 1,6 3,6 4,5 3.6,3.9 2,3',
'9':'4,2.2 3,3.1 1,3.1 0,2.2 0,1 1,0 3,0 4,1 4,3.5 3.2,5.4 2,6 0.6,5.7',
':':'0.5,1.6 0.6,2|0.5,4.6 0.6,5', ',':'0.8,5.3 0.2,7', '+':'2,1.5 2,5.5|0,3.5 4,3.5', '-':'0.4,3.2 3.4,3.2',
"'":'0.6,0 0.4,1.8', '?':'0,1.2 1,0 3,0 4,1 4,2 2,3.3 2,4.4|2,5.7 2,6.1', '!':'0.5,0 0.5,4.2|0.5,5.6 0.5,6',
};
const GW={':':1.1, ',':1.1, "'":1, '!':1, '1':2.6, '-':3.6};
const GL={}; for(const k in GS) GL[k]=GS[k].split('|').map(s=>s.trim().split(/\s+/).map(p=>p.split(',').map(Number)));

function layout(str,x,y,h,align,seed){
  const key=str+'|'+x+'|'+y+'|'+h+'|'+align+'|'+seed; if(MEMO[key]) return MEMO[key];
  const u=h/6; let cx=0; const st=[];
  for(const ch of str){ if(ch===' '){cx+=3.0;continue} const g=GL[ch]; if(!g){cx+=3;continue}
    for(const s of g) st.push(s.map(p=>[cx+p[0],p[1]])); cx+=(GW[ch]||4)+1.5; }
  const tw=(cx-1.5)*u, x0=align==='left'?x:align==='right'?x-tw:x-tw/2;
  let k=seed*13;
  const out=st.map(s=>{ const q=s.map(p=>[x0+p[0]*u+(hs(k++)-.5)*u*.32, y+p[1]*u+(hs(k++)-.5)*u*.32]); const o=[q[0]];
    for(let i=1;i<q.length;i++){ const a=q[i-1],b=q[i],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/(u*.45))); for(let j=1;j<=n;j++) o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]); } return o; });
  const lens=out.map(s=>{let L=0;for(let i=1;i<s.length;i++)L+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);return L});
  return MEMO[key]={st:out,lens,total:lens.reduce((a,b)=>a+b,0)+out.length*u*1.2,u,w:tw};
}
function pathPart(ctx,pts,len){ // add first `len` px of polyline to path, return tip
  ctx.moveTo(pts[0][0],pts[0][1]); let tip=pts[0];
  for(let i=1;i<pts.length;i++){ const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(len>=L){ctx.lineTo(b[0],b[1]);len-=L;tip=b} else { const f=len/L; tip=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]; ctx.lineTo(tip[0],tip[1]); return tip; } }
  return null;
}
function plen(pts){let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L}
// write text with a fingertip. mode 'scrape' (clear sand -> light line) or 'pour' (lay a sand line)
function writeT(str,x,y,h,prog,mode='scrape',seed=1,align='center',hand=true){
  if(prog<=0) return; const L=layout(str,x,y,h,align,seed); let rem=prog*L.total, tip=null; const segs=[];
  for(let i=0;i<L.st.length && rem>0;i++){ rem-=L.u*1.2; if(rem<=0)break; const pts=L.st[i]; let r2=rem, cum=0;
    for(let j=1;j<pts.length;j++){ const a=pts[j-1],b=pts[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(r2<=0)break;
      let e=b; if(r2<l){ const f=r2/l; e=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]; tip=e; }
      const fe=cl(Math.min(cum,L.lens[i]-cum)/(L.u*.9)); segs.push([a,e,(.72+.28*fe)*(.85+.3*nz(cum/(L.u*1.7),seed+i))]); r2-=l; cum+=l; }
    rem-=L.lens[i]; }
  const w=h*(mode==='scrape'?.125:.095); d.lineCap='round';
  const pass=(mul,style,comp)=>{ d.globalCompositeOperation=comp; d.strokeStyle=style; for(const [a,b,k] of segs){ d.lineWidth=w*k*mul; d.beginPath(); d.moveTo(a[0],a[1]); d.lineTo(b[0],b[1]); d.stroke(); } d.globalCompositeOperation='source-over'; };
  if(mode==='scrape'){ pass(1.85,'rgba(0,0,0,.4)','source-over'); pass(1,'#000','destination-out'); } else pass(1,'rgba(0,0,0,.96)','source-over');
  if(hand && prog<1){ if(!tip){ tip=L.st[L.st.length-1][0]; } pushHand('point',tip[0],tip[1],armTo(tip[0],tip[1],2500,tip[1]+240)+.05*Math.sin(prog*9)); }
}
function strokeMode(mode,w){
  d.lineCap='round'; d.lineJoin='round';
  if(mode==='scrape'){ d.strokeStyle='rgba(0,0,0,.45)'; d.lineWidth=w*1.9; d.stroke(); // displaced sand piles at the edges
    d.globalCompositeOperation='destination-out'; d.strokeStyle='#000'; d.lineWidth=w; d.stroke(); d.globalCompositeOperation='source-over'; }
  else { d.strokeStyle='rgba(0,0,0,.96)'; d.lineWidth=w; d.stroke(); }
}
function line(pts,prog,w,mode='scrape',hand=false,hang=null){
  if(prog<=0) return null; const L=plen(pts); d.beginPath(); const tip=pathPart(d,pts,prog*L); strokeMode(mode,w);
  if(hand && tip && prog<1) pushHand('point',tip[0],tip[1],hang==null?armTo(tip[0],tip[1],2300,1450):hang); return tip;
}
function armTo(x,y,ax,ay){ return Math.atan2(-(ax-x),ay-y); }
function pushHand(kind,x,y,ang){ const m=d.getTransform(); HANDS.push({kind,x:(m.a*x+m.c*y+m.e)/K,y:(m.b*x+m.d*y+m.f)/K,ang,sc:Math.sqrt(Math.abs(m.a*m.d))/K}); }

// ------------------------------------------------------------------ sand primitives (density)
const A_=a=>`rgba(0,0,0,${a})`;
function blob(x,y,rx,ry,a,seed=1,rough=.12,rot=0){
  d.fillStyle=A_(a); d.beginPath();
  for(let i=0;i<=48;i++){ const th=i/48*TAU; const r=1+rough*(nz(i*.45,seed)+.5*nz(i*1.3,seed+3));
    const px=Math.cos(th)*rx*r, py=Math.sin(th)*ry*r; const X=x+px*Math.cos(rot)-py*Math.sin(rot), Y=y+px*Math.sin(rot)+py*Math.cos(rot);
    i?d.lineTo(X,Y):d.moveTo(X,Y);} d.fill();
}
function patch(x0,y0,x1,y1,t,t0,dur,seed){ const p=sm(sg(t,t0,t0+dur)); if(p<=0) return; if(p>=1){ slabO(x0,y0,x1,y1,.95,seed); return; }
  const xe=x0-80+(x1-x0+160)*p; const wav=(off)=>{ d.beginPath(); d.moveTo(x0-80,y0-80); for(let y=y0-80;y<=y1+80;y+=16) d.lineTo(xe+off+30*nz(y/50,seed)+12*nz(y/13,seed+2),y); d.lineTo(x0-80,y1+80); d.closePath(); };
  d.save(); wav(0); d.clip(); slabO(x0,y0,x1,y1,.95,seed); d.restore();
  for(const [o,a] of [[40,.45],[85,.2]]){ d.save(); wav(o); d.clip(); slabO(x0,y0,x1,y1,a,seed); d.restore(); } }
function slabO(x0,y0,x1,y1,a,seed=1){ // organic patch: rounded, wobbly, feathered edge (how a palm lays sand down)
  if(a<=0) return; const cx=(x0+x1)/2, cy=(y0+y1)/2;
  for(const [inf,al] of [[26,.16],[11,.32],[0,1]]){ const rx=(x1-x0)/2+inf, ry=(y1-y0)/2+inf; d.fillStyle=A_(a*al); d.beginPath();
    for(let i=0;i<=120;i++){ const th=i/120*TAU, c=Math.cos(th), s_=Math.sin(th); const px=Math.sign(c)*Math.pow(Math.abs(c),.28), py=Math.sign(s_)*Math.pow(Math.abs(s_),.28);
      const X=cx+px*rx, Y=cy+py*ry, j=14*nz(i*.33,seed)+5*nz(i*1.7,seed+1); const nx=c, ny=s_; i?d.lineTo(X+nx*j,Y+ny*j):d.moveTo(X+nx*j,Y+ny*j); }
    d.fill(); }
}
function slab(x0,y0,x1,y1,a,seed=1,j=10){ // sand mass with ragged edges
  d.fillStyle=A_(a); d.beginPath(); let k=seed*7;
  const E=(ax,ay,bx,by)=>{const n=Math.max(2,Math.round(Math.hypot(bx-ax,by-ay)/30)); for(let i=0;i<n;i++){const f=i/n; d.lineTo(ax+(bx-ax)*f+(hs(k++)-.5)*j, ay+(by-ay)*f+(hs(k++)-.5)*j);} };
  d.moveTo(x0,y0); E(x0,y0,x1,y0); E(x1,y0,x1,y1); E(x1,y1,x0,y1); E(x0,y1,x0,y0); d.fill();
}
function smear(x,y,w,h,a){ d.globalAlpha=a; d.drawImage(STK,x,y,w,h); d.globalAlpha=1; }
function ground(y,a=1,seed=1,amp=14,x0=-300,x1=2220){
  d.fillStyle=A_(a); d.beginPath(); d.moveTo(x0,y+400);
  for(let x=x0;x<=x1;x+=30) d.lineTo(x, y+amp*nz(x/170,seed)+amp*.4*nz(x/37,seed+2)); d.lineTo(x1,y+400); d.fill();
}
function erase(fn){ d.globalCompositeOperation='destination-out'; fn(); d.globalCompositeOperation='source-over'; }
function sprinkleA(t,t0,dur=.45){ return sm(sg(t,t0,t0+dur)); }
// palm smear that refills an area (hides what was scraped), moving left->right
function palmWipe(t,t0,t1,x0,y0,x1,y1){ // the palm pushes a patch off the table, left -> right
  const p=sg(t,t0,t1); if(p<=0) return; const xe=x0-60+(x1-x0+120)*sm(p);
  erase(()=>{ d.beginPath(); d.moveTo(x0-80,y0-60); d.lineTo(xe,y0-60); for(let y=y0-60;y<=y1+60;y+=20) d.lineTo(xe+16*nz(y/40,3),y); d.lineTo(x0-80,y1+60); d.fill(); });
  d.lineCap='round'; d.strokeStyle=A_(.85); d.lineWidth=30; d.beginPath(); for(let y=y0-40;y<=y1+40;y+=20) (y===y0-40?d.moveTo:d.lineTo).call(d,xe+22+14*nz(y/30,5),y); if(p<1) d.stroke();
  for(let i=0;i<6;i++){ d.strokeStyle=A_(.25); d.lineWidth=3; d.beginPath(); const y=y0+(y1-y0)*hs(i+3); d.moveTo(Math.max(x0,xe-300),y); d.lineTo(xe,y+4); d.stroke(); }
  if(p<1) pushHand('flat',xe+70,(y0+y1)/2+60,Math.PI/2+.2);
}
function palmRefill(t,t0,t1,x0,y0,x1,y1){
  const p=sg(t,t0,t1); if(p<=0) return; const xe=x0+(x1-x0)*sm(p);
  d.save(); d.beginPath(); d.rect(x0-20,y0-30,xe-x0+20,y1-y0+60); d.clip(); slabO(x0,y0,x1,y1,.95,77,14); smear(x0,y0,x1-x0,y1-y0,.25); d.restore();
  if(p<1) pushHand('flat',xe+40,(y0+y1)/2+60,Math.PI/2+.25);
}

// ------------------------------------------------------------------ figure from mocap
function floorOf(c){ if(FLOOR[c]!=null) return FLOOR[c]; const C=window.MOCAP[c]; const ix={}; C.joints.forEach((j,i)=>ix[j]=i);
  let m=1e9; for(const F of C.frames) for(const j of ['lfoot','rfoot','ltoes','rtoes']) m=Math.min(m,F[ix[j]*3+1]); return FLOOR[c]=m-3; }
function facing0(c,f){ const k=c+'@'+f; if(FAC[k]==null) FAC[k]=MC.facing(c,f); return FAC[k]; }
const XF=.25;
function projSeg(g,t){
  const lt=(t-g.t), opt={from:g.from||0,to:g.to,loop:!!g.loop,inPlace:g.inPlace!==false,speed:g.speed||1};
  const p=MC.pose(g.clip,lt,opt), fl=floorOf(g.clip); for(const j in p) p[j][1]-=fl;
  const yaw=(g.a||0)-facing0(g.clip,opt.from);
  let x=typeof g.x==='function'?g.x(t):g.x, y=typeof g.y==='function'?g.y(t):g.y;
  if(g.endX!=null){ const k='end'+g.clip+g.from+g.endT+g.a+g.s; if(MEMO[k]==null){ const pe=MC.pose(g.clip,g.endT,opt); MEMO[k]=MC.project(pe,{x:0,y:0,scale:g.s,yaw}).root[0]; } x=g.endX-MEMO[k]; }
  const P=MC.project(p,{x,y,scale:g.s,yaw});
  const ct=cl(opt.from+opt.speed*lt, opt.from, opt.to!=null?opt.to:MC.dur(g.clip));
  P._a=MC.facing(g.clip,ct)+yaw; P._s=g.s; P._g=g; return P;
}
function figJ(t,segs){
  let k=0; for(let i=0;i<segs.length;i++) if(t>=segs[i].t) k=i;
  const P=projSeg(segs[k],t);
  if(k>0 && t<segs[k].t+XF){ const Q=projSeg(segs[k-1],t), f=sm((t-segs[k].t)/XF);
    for(const j in P) if(j[0]!=='_') P[j]=[Q[j][0]+(P[j][0]-Q[j][0])*f,Q[j][1]+(P[j][1]-Q[j][1])*f,Q[j][2]+(P[j][2]-Q[j][2])*f];
    let da=P._a-Q._a; da=Math.atan2(Math.sin(da),Math.cos(da)); P._a=Q._a+da*f; P._s=Q._s+(P._s-Q._s)*f; }
  return P;
}
function taper(x0,y0,x1,y1,r0,r1){ const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1e-3, nx=-dy/L, ny=dx/L;
  d.beginPath(); d.arc(x0,y0,r0,0,TAU); d.fill(); d.beginPath(); d.arc(x1,y1,r1,0,TAU); d.fill();
  d.beginPath(); d.moveTo(x0+nx*r0,y0+ny*r0); d.lineTo(x1+nx*r1,y1+ny*r1); d.lineTo(x1-nx*r1,y1-ny*r1); d.lineTo(x0-nx*r0,y0-ny*r0); d.fill(); }
function seg2(P,a,b,w){ d.moveTo(P[a][0],P[a][1]); d.lineTo(P[b][0],P[b][1]); }
function chain(P,names,ws,sep,t,seed){
  d.lineCap='round'; d.lineJoin='round';
  const go=(extra,comp)=>{ d.globalCompositeOperation=comp; d.strokeStyle='#000';
    for(let i=1;i<names.length;i++){ d.beginPath(); seg2(P,names[i-1],names[i]); d.lineWidth=ws[i-1]+extra; d.stroke(); } };
  if(sep>0) go(sep*2,'destination-out');
  go(0,'source-over'); d.globalCompositeOperation='source-over';
}
// draws a sand person. o: {mood, t, seed, prop(P)}
function drawFig(P,o={}){
  const s=P._s, t=o.t||0, seed=o.seed||1; const bw=cm=>cm*s*(1+.05*nz(t*12+cm,seed)); // boil: width re-made each frame
  // jitter every joint a hair (the figure is re-pushed in sand every frame)
  const J={}; let k=Math.floor(t*12)*31+seed*7; for(const j in P) if(j[0]!=='_') J[j]=[P[j][0]+(hs(k++)-.5)*1.6,P[j][1]+(hs(k++)-.5)*1.6,P[j][2]];
  const z=ns=>ns.reduce((a,n)=>a+J[n][2],0)/ns.length;
  const zt=z(['root','thorax']);
  const parts=[
    {n:['lhipjoint','lfemur','ltibia','lfoot','ltoes'],r:[10.5,7.6,6.4,4.4,4.2,3.6]},
    {n:['rhipjoint','rfemur','rtibia','rfoot','rtoes'],r:[10.5,7.6,6.4,4.4,4.2,3.6]},
    {n:['lclavicle','lhumerus','lradius','lhand'],r:[6.8,5.4,5.0,3.8,4.2,4.8]},
    {n:['rclavicle','rhumerus','rradius','rhand'],r:[6.8,5.4,5.0,3.8,4.2,4.8]} ];
  parts.forEach(p=>p.z=z(p.n));
  const sep=Math.max(4.5,s*2.1);
  const far=parts.filter(p=>p.z<zt).sort((a,b)=>a.z-b.z), near=parts.filter(p=>p.z>=zt).sort((a,b)=>a.z-b.z);
  const limb=(p,grow)=>{ for(let i=1;i<p.n.length;i++){ const A=J[p.n[i-1]],B=J[p.n[i]]; taper(A[0],A[1],B[0],B[1],bw(p.r[(i-1)*2])+grow,bw(p.r[(i-1)*2+1])+grow); } };
  const comp=(c)=>{ d.globalCompositeOperation=c; };
  d.fillStyle='#000';
  for(const p of far) limb(p,0);
  // torso: a hoodie shape (shoulders, chest, waist, hips) + spine depth so it holds up in profile
  const sh=[J.lclavicle,J.rclavicle], hp=[J.lhipjoint,J.rhipjoint];
  d.strokeStyle='#000'; d.lineCap='round'; d.lineJoin='round';
  taper(J.thorax[0],J.thorax[1],J.lowerback[0],J.lowerback[1],bw(14.5),bw(12));
  taper(J.lowerback[0],J.lowerback[1],J.root[0],J.root[1],bw(12),bw(13));
  taper(sh[0][0],sh[0][1],sh[1][0],sh[1][1],bw(7.5),bw(7.5));
  { const mx=(sh[0][0]+sh[1][0])/2*.6+J.upperback[0]*.4, my=(sh[0][1]+sh[1][1])/2*.6+J.upperback[1]*.4, hw=Math.hypot(sh[1][0]-sh[0][0],sh[1][1]-sh[0][1])/2;
    d.beginPath(); d.ellipse(mx,my,Math.max(hw*.92,bw(13)),bw(13),Math.atan2(sh[1][1]-sh[0][1],sh[1][0]-sh[0][0]),0,TAU); d.fill(); }
  taper(hp[0][0],hp[0][1],hp[1][0],hp[1][1],bw(10.5),bw(10.5));
  d.beginPath(); seg2(J,'thorax','upperneck'); d.lineWidth=bw(11); d.stroke();
  // head
  const hx=J.upperneck[0]+(J.head[0]-J.upperneck[0])*.5, hy=J.upperneck[1]+(J.head[1]-J.upperneck[1])*.5;
  let ux=J.head[0]-J.upperneck[0], uy=J.head[1]-J.upperneck[1]; const ul=Math.hypot(ux,uy)||1; ux/=ul; uy/=ul; const rx=-uy, ry=ux; // up & right(screen)
  const R=12.5*s, a=P._a, ca=Math.cos(a), sa=Math.sin(a);
  d.fillStyle='#000'; d.beginPath(); d.ellipse(hx,hy,R*.98,R*1.08,Math.atan2(uy,ux)+Math.PI/2,0,TAU); d.fill();
  if(Math.abs(ca)>.35){ blob(hx+rx*R*.9*ca-ux*R*.08, hy+ry*R*.9*ca-uy*R*.08, R*.24,R*.2,1,seed+3,.1); }
  // hair: a messy cap toward the back, plus a few loose strands
  blob(hx+ux*R*.32-rx*ca*R*.22, hy+uy*R*.32-ry*ca*R*.22, R*1.02, R*.78, 1, seed+9, .16, Math.atan2(uy,ux)+Math.PI/2);
  d.lineWidth=R*.2; for(let i=0;i<5;i++){ const th=(i/4-.5)*1.6-ca*.6; const cx=Math.cos(th), sx=Math.sin(th);
    const bx=hx+(ux*cx+rx*sx)*R*1.0, by=hy+(uy*cx+ry*sx)*R*1.0; const L=R*(.28+.2*hs(seed+i));
    d.beginPath(); d.moveTo(bx,by); d.lineTo(bx+(ux*.6-rx*ca*.8)*L+(hs(i+seed)-.5)*4, by+(uy*.6-ry*ca*.8)*L); d.stroke(); }
  for(const p of near){ comp('destination-out'); limb(p,sep); comp('source-over'); limb(p,0); }
  if(o.prop) o.prop(J);
  // face, scraped out with a fingertip
  if(sa>-.25 && R>14){
    const mood=o.mood||'neutral', bl=H.blink(t,seed);
    erase(()=>{ d.fillStyle='#000';
      for(const e of [-.45,.45]){ const ea=a+e, de=Math.sin(ea); if(de<.08) continue;
        const ex=hx+rx*R*.62*Math.cos(ea)+ux*R*.1, ey=hy+ry*R*.62*Math.cos(ea)+uy*R*.1;
        const er=R*.15*Math.sqrt(de)+1.6; d.beginPath(); d.ellipse(ex,ey,er,Math.max(1.2,R*.2*(1-bl*.9)),0,0,TAU); d.fill();
        // brows
        const tilt=mood==='sad'||mood==='worried'?(e>0?.5:-.5):mood==='determined'||mood==='angry'?(e>0?-.45:.45):0;
        if(tilt!==0||mood==='happy'){ const bx=ex+ux*R*.33, by=ey+uy*R*.33, bw2=R*.24*Math.sqrt(de);
          d.lineWidth=Math.max(2.4,R*.08); d.strokeStyle='#000'; d.beginPath(); d.moveTo(bx-rx*bw2,by-ry*bw2+(mood==='happy'?0:tilt*R*.12)); d.lineTo(bx+rx*bw2,by+ry*bw2-(mood==='happy'?0:tilt*R*.12)); d.stroke(); }
      }
      // mouth
      if(sa>.15){ const mx=hx+rx*R*.5*ca-ux*R*.48, my=hy+ry*R*.5*ca-uy*R*.48, mw=R*.34*Math.max(.45,sa);
        d.lineWidth=Math.max(2.4,R*.09); d.strokeStyle='#000'; d.beginPath();
        if(mood==='shock'){ d.ellipse(mx,my,mw*.45,R*.17,0,0,TAU); d.fill(); }
        else { const c=mood==='happy'?R*.22:mood==='sad'||mood==='worried'?-R*.16:mood==='determined'?-R*.04:0;
          d.moveTo(mx-rx*mw,my-ry*mw); d.quadraticCurveTo(mx-ux*c,my-uy*c,mx+rx*mw,my+ry*mw); d.stroke(); }
      }
    });
  }
}
function seatUnder(P,fy,w=46){ const s=P._s, r=P.root; const top=r[1]+9*s; if(top>fy-6) return; slab(r[0]-w*s*.5,top,r[0]+w*s*.5,fy+6,1,5,5); }

// ------------------------------------------------------------------ hand overlay (the artist's hand above the glass)
function cap(c,x0,y0,x1,y1,r0,r1){ const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1e-3,nx=-dy/L,ny=dx/L;
  c.beginPath(); c.arc(x0,y0,r0,0,TAU); c.fill(); c.beginPath(); c.arc(x1,y1,r1,0,TAU); c.fill();
  c.beginPath(); c.moveTo(x0+nx*r0,y0+ny*r0); c.lineTo(x1+nx*r1,y1+ny*r1); c.lineTo(x1-nx*r1,y1-ny*r1); c.lineTo(x0-nx*r0,y0-ny*r0); c.closePath(); c.fill(); }
function handPath(c,kind){ // right hand seen from above, palm down. origin = fingertip (point) or leading finger edge (flat); arm runs toward +y
  c.beginPath();
  if(kind==='point'){
    cap(c,0,10,4,118,11,14);                       // index finger
    cap(c,22,118,30,140,15,17); cap(c,44,124,50,146,15,16); cap(c,64,132,66,152,13,14); // curled fingers (knuckles)
    cap(c,-12,205,-26,150,15,11);                  // thumb tucked along the side
    c.beginPath(); c.moveTo(-26,140); c.bezierCurveTo(-30,190,-24,240,-14,262); c.lineTo(76,262); c.bezierCurveTo(86,220,84,170,80,140); c.closePath(); c.fill(); // back of hand
    cap(c,30,262,46,900,44,58);                    // forearm
  } else {
    const f=[[-45,30,92],[-16,6,112],[14,10,106],[42,30,86]];
    for(const [x,y0,L] of f) cap(c,x,y0+11,x+(x*.04),y0+L,11,13);
    cap(c,-62,200,-98,128,17,12);                  // thumb out to the side
    c.beginPath(); c.moveTo(-60,112); c.bezierCurveTo(-70,170,-58,230,-42,262); c.lineTo(58,262); c.bezierCurveTo(70,220,66,160,58,104); c.closePath(); c.fill();
    cap(c,8,258,24,900,46,60);
  }
}
// The artist's hand seen through the camera above the glass: a soft, out-of-focus dark silhouette, densest near the
// glass (fingers/palm) and fading up the forearm; the fingertip is sharp where it touches the sand. One hand at a time.
function drawHands(ctx,t){
  if(!HANDS.length) return;
  const h=HANDS.find(x=>x.kind==='flat')||HANDS[HANDS.length-1];
  const hr=hcv.width/1920, sc=1.5*Math.pow(h.sc||1,.3);
  hctx.setTransform(1,0,0,1,0,0); hctx.globalCompositeOperation='source-over'; hctx.clearRect(0,0,hcv.width,hcv.height);
  hctx.fillStyle='#000'; hctx.setTransform(hr,0,0,hr,0,0); hctx.translate(h.x,h.y); hctx.rotate(h.ang); hctx.scale(sc*(h.mirror?-1:1),sc);
  handPath(hctx,h.kind);
  hctx.globalCompositeOperation='source-in';
  const g=hctx.createLinearGradient(0,0,0,820); g.addColorStop(0,'rgba(22,11,6,.92)'); g.addColorStop(.28,'rgba(26,13,7,.85)'); g.addColorStop(.55,'rgba(30,15,8,.5)'); g.addColorStop(1,'rgba(30,15,8,.12)');
  hctx.fillStyle=g; hctx.fillRect(-500,-200,1000,1400); hctx.globalCompositeOperation='source-over';
  ctx.save(); ctx.globalCompositeOperation='multiply'; ctx.globalAlpha=.75; ctx.filter='blur(7px)'; ctx.drawImage(hcv,0,0,1920,1080); ctx.filter='none';
  if(h.kind==='point'){ // the fingertip on the sand: in focus
    const tx=h.x, ty=h.y; ctx.globalAlpha=.8; ctx.fillStyle='rgb(24,12,7)'; ctx.translate(tx,ty); ctx.rotate(h.ang); ctx.beginPath(); ctx.ellipse(0,14*sc,10*sc,18*sc,0,0,TAU); ctx.fill(); }
  ctx.restore();
}
// ------------------------------------------------------------------ camera & arc sweep
function setCam(c){ d.setTransform(K,0,0,K,0,0); if(!c) return; d.translate(960,540); d.scale(c.s,c.s); d.translate(-c.x,-c.y); }
function drift(t){ const q=Math.floor(t*12)/12; return {x:960+3*nz(q*.7,4)+1.5*nz(q*3,6), y:540+3*nz(q*.6,5)+1.5*nz(q*3,7), s:1}; }
function sweep(t,T0,T1,side,oldF,newF){
  const p=sm(sg(t,T0,T1));
  const R=side==='R', pv=R?[2350,1500]:[-430,1500], th0=R?-1.80:-1.34, th1=R?-3.12:-.02, th=th0+(th1-th0)*p, dir=R?-1:1;
  oldF(t);
  d.setTransform(K,0,0,K,0,0);
  const sector=()=>{ d.beginPath(); d.moveTo(pv[0],pv[1]); d.arc(pv[0],pv[1],4200,th0,th,R); d.closePath(); };
  d.save(); d.globalCompositeOperation='destination-out'; sector(); d.fill(); d.restore();
  d.save(); sector(); d.clip(); newF(t); d.restore();
  d.setTransform(K,0,0,K,0,0);
  // drag marks just behind the hand (concentric with the elbow pivot)
  for(let i=0;i<16;i++){ const r=500+i*150+hs(i*3+T0)*90, back=(.04+.16*hs(i+T0))*(1-p*.3);
    d.strokeStyle=A_(.35*hs(i*7+1)); d.lineWidth=2+5*hs(i*5+T0); d.beginPath(); d.arc(pv[0],pv[1],r,th,th-dir*back,!R); d.stroke(); }
  // ridge of pushed sand along the front
  const ux=Math.cos(th), uy=Math.sin(th), nx=-uy*dir, ny=ux*dir;
  d.lineCap='round'; d.lineJoin='round';
  for(const [w,a,off] of [[46,.35,10],[22,.9,6]]){ d.strokeStyle=A_(a); d.lineWidth=w; d.beginPath();
    for(let r=200;r<3600;r+=60){ const o=off+8*nz(r/90,T0); const X=pv[0]+ux*r+nx*o, Y=pv[1]+uy*r+ny*o; r===200?d.moveTo(X,Y):d.lineTo(X,Y);} d.stroke(); }
  if(p>0 && p<1){ const r=(960-pv[0])*ux+(540-pv[1])*uy; HANDS.push({kind:'flat',x:pv[0]+ux*(r+60)+nx*70,y:pv[1]+uy*(r+60)+ny*70,ang:th+Math.PI/2,sc:1,mirror:!R}); }
}

// ------------------------------------------------------------------ scenes
const W=(i,w)=>H.wordAt(i,w);
const ST=[-9,5.6,9.55,12.85,20.15,27.75,38.6,44.7,49.5,51.4,62.15];
const SIDE=['R','L','R','L','R','L','R','L','R','L','R'];
const SW0=.55, SW1=.15; // sweep runs [T-.55, T+.15]

// 0: oath at midnight, fireworks
const F0=[{t:-1,clip:'13_27',from:.55,a:1.35,x:640,y:872,s:3.0,mood:'determined',speed:.85},{t:3.06,clip:'79_69',from:1.75,a:1.45,x:640,y:872,s:3.0,mood:'happy'}];
function burst(x,y,r,p,seed){ if(p<=0) return; for(let i=0;i<11;i++){ const th=i/11*TAU+hs(seed+i)*.3, q=cl(p*1.4-i*.03);
  const r0=r*.22, r1=r*(.4+.6*q)*(.8+.3*hs(seed+i*2)); line([[x+Math.cos(th)*r0,y+Math.sin(th)*r0],[x+Math.cos(th)*r1,y+Math.sin(th)*r1]],q>0?1:0,11,'scrape');
  if(q>.9){ erase(()=>{d.beginPath();d.arc(x+Math.cos(th)*(r1+16),y+Math.sin(th)*(r1+16),5,0,TAU);d.fill();}); } }
  if(p<1){ const hx=x+Math.cos(p*TAU)*r*.6, hy=y+Math.sin(p*TAU)*r*.6; pushHand('point',hx,hy,armTo(hx,hy,2500,hy+240)); } }
function S0(t){ setCam(drift(t));
  const g=d.createLinearGradient(0,0,0,560); g.addColorStop(0,A_(.97)); g.addColorStop(.6,A_(.62)); g.addColorStop(1,A_(0));
  d.fillStyle=g; d.fillRect(-300,-300,2520,860); smear(-100,-80,2120,520,.3);
  ground(872,1,11);
  writeT('JAN 1',1330,95,200,sg(t,-.75,1.55),'scrape',3);
  burst(330,170,170,sg(t,3.12,3.55),5); burst(960,250,120,sg(t,3.55,3.9),9); burst(1680,370,110,sg(t,4.55,4.9),13);
  const P=figJ(t,F0); drawFig(P,{t,mood:P._g.mood,seed:2});
}
// 1: gym plan + junk food
const F1=[{t:5.0,clip:'79_93',from:4.25,a:1.45,x:1170,y:880,s:2.55,mood:'determined'},{t:8.42,clip:'13_27',from:4.15,a:1.35,x:1170,y:880,s:2.55,mood:'angry'}];
function barbell(J,s){ const a=J.lhand,b=J.rhand; let dx=b[0]-a[0],dy=b[1]-a[1]; const L=Math.hypot(dx,dy)||1; dx/=L;dy/=L; const e=26*s;
  d.strokeStyle='#000'; d.lineCap='round'; d.lineWidth=3.2*s; d.beginPath(); d.moveTo(a[0]-dx*e,a[1]-dy*e); d.lineTo(b[0]+dx*e,b[1]+dy*e); d.stroke();
  for(const [p,sg_] of [[a,-1],[b,1]]){ const cx=p[0]+dx*sg_*e*.8, cy=p[1]+dy*sg_*e*.8; d.save(); d.translate(cx,cy); d.rotate(Math.atan2(dy,dx)); d.fillStyle='#000'; d.beginPath(); d.roundRect(-7*s,-17*s,14*s,34*s,4*s); d.fill(); d.restore(); } }
function S1(t){ setCam(drift(t));
  ground(880,1,21,10);
  patch(150,62,1770,330,t,5.3,.5,4);
  writeT('5 DAYS A WEEK',960,118,150,sg(t,5.95,7.85),'scrape',21);
  // burger, sprinkled then crossed out
  const ba=sprinkleA(t,8.05,.3); if(ba>0){ d.save(); d.globalAlpha=ba;
    blob(430,640,150,72,1,31,.05); slab(285,650,575,706,1,32,6); blob(430,712,160,22,1,33,.25); slab(290,728,570,770,1,34,6); d.restore();
    erase(()=>{ for(const [x,y] of [[360,600],[430,585],[500,605],[400,625],[470,628]]){ d.beginPath(); d.ellipse(x,y,7,4,.3,0,TAU); d.fill(); } d.lineWidth=7; d.beginPath(); d.moveTo(300,700); d.lineTo(560,700); d.stroke(); });
  }
  line([[250,560],[610,820]],sg(t,W(3,'junk'),W(3,'junk')+.18),24,'scrape',true);
  line([[610,560],[250,820]],sg(t,W(3,'food'),W(3,'food')+.18),24,'scrape',true,-.9);
  const P=figJ(t,F1); drawFig(P,{t,mood:P._g.mood,seed:3,prop:J=>{ if(t<8.5) barbell(J,P._s); }});
  if(t>=8.5){ d.save(); d.translate(1170,868); d.fillStyle='#000'; d.fillRect(-150,-8,300,9); for(const x of [-120,120]){ d.beginPath(); d.roundRect(x-18,-44,36,48,8); d.fill(); } d.restore(); }
}
// 2: 2 a.m. scrolling (blue gel)
const F2=[{t:9.0,clip:'13_04',from:4.4,a:.55,x:900,y:775,s:2.9,mood:'neutral',speed:.9}];
function S2(t){ setCam(drift(t));
  d.fillStyle=A_(.6); d.fillRect(-300,-300,2520,1680); smear(-100,-60,2120,1200,.3);
  const P=figJ(t,F2); const lo=P.rhand[2]>P.lhand[2]?P.rhand:P.lhand, px=lo[0]-6, py=lo[1]+16;
  // the phone's light pushes the sand away around his face
  const gx=P.head[0]*.8+px*.2+40, gy=P.head[1]*.8+py*.2;
  erase(()=>{ const g=d.createRadialGradient(gx,gy,10,gx,gy,400); g.addColorStop(0,A_(1)); g.addColorStop(.4,A_(.65)); g.addColorStop(1,A_(0)); d.fillStyle=g; d.fillRect(gx-450,gy-450,900,900); });
  ground(775,1,44,8);
  const hipY=P.root[1]+9*P._s, bx1=P.root[0]+60;
  slab(120,hipY,bx1,800,1,8,10); blob(260,hipY-40,130,55,1,9,.1); // mattress + pillow
  slab(140,hipY+40,bx1+10,hipY+110,1,10,8);                         // blanket edge
  erase(()=>{ d.lineWidth=7; d.strokeStyle='#000'; d.beginPath(); d.moveTo(170,hipY+34); d.bezierCurveTo(400,hipY+20,560,hipY+50,bx1-20,hipY+30); d.stroke(); });
  drawFig(P,{t,mood:t>11.6?'worried':'neutral',seed:4});
  // the phone: a sand frame with a glowing screen
  d.save(); d.translate(px,py); d.rotate(-.6); d.fillStyle='#000'; d.beginPath(); d.roundRect(-30,-50,60,100,11); d.fill();
  d.globalCompositeOperation='destination-out'; d.beginPath(); d.roundRect(-21,-38,42,76,5); d.fill(); d.restore();
  writeT('2:00',1480,150,230,sg(t,9.95,11.05),'scrape',41);
}
// 3: week one works
const F3=[{t:12.3,clip:'104_11',from:0,a:.3,inPlace:false,endX:1160,endT:3.54,y:880,s:2.6,mood:'happy'},
          {t:15.84,clip:'56_07',from:3.0,a:1.3,x:1160,y:880,s:2.6,mood:'happy'},
          {t:18.55,clip:'79_69',from:2.0,a:1.3,x:1160,y:880,s:2.6,mood:'happy'}];
function ticks(t,x0,y,n,t0,dt,stop=1){ for(let i=0;i<n;i++){ const x=x0+i*165; const pts=[[x-34,y+46],[x-4,y+84],[x+52,y-4]];
    const q=sg(t,t0+i*dt,t0+i*dt+.2); line(pts,(i===n-1?stop:1)*q,20,'scrape',q<1); } }
function S3(t){ setCam(drift(t));
  ground(880,1,31);
  patch(110,60,1810,300,t,12.45,.45,12);
  writeT('WEEK 1',420,112,128,sg(t,12.95,13.8),'scrape',51);
  ticks(t,860,118,5,13.9,.3);
  // the sun comes up (sprinkled ring + poured rays)
  const sa=sprinkleA(t,15.85,.35); if(sa>0){ blob(1650,560,105,105,sa,61,.04); for(let i=0;i<12;i++){ const th=i/12*TAU; line([[1650+Math.cos(th)*135,560+Math.sin(th)*135],[1650+Math.cos(th)*190,560+Math.sin(th)*190]],sg(t,15.95+i*.04,16.1+i*.04),12,'pour'); } }
  // salad bowl
  const ba=sprinkleA(t,W(6,'eating')-.15,.3); if(ba>0){ d.save(); d.globalAlpha=ba; d.fillStyle='#000'; d.beginPath(); d.ellipse(420,800,130,80,0,0,Math.PI); d.fill();
    for(let i=0;i<7;i++) blob(320+i*33,795-18*Math.sin(i/6*Math.PI),26,17,1,70+i,.2,i); d.restore();
    erase(()=>{ d.lineWidth=7; d.beginPath(); d.moveTo(310,830); d.quadraticCurveTo(420,850,530,830); d.stroke(); }); }
  const P=figJ(t,F3); drawFig(P,{t,mood:'happy',seed:5});
}
// 4: week two falls apart, then you're not alone (pull back)
const SITX=600;
const F4=[{t:19.7,clip:'91_14',from:4.2,a:Math.PI,inPlace:false,endX:SITX+40,endT:3.8,y:880,s:2.5,mood:'sad'},
          {t:23.5,clip:'75_20',from:2.25,a:1.25,x:SITX,y:880,s:2.5,mood:'sad',speed:.8}];
const CROWD=[[-1700,-1000,'13_04',5,1.0],[0,-1000,'22_03',1,2.3],[1700,-1000,'75_20',4.2,1.4],[-1700,0,'22_03',3,1.9],[1700,0,'13_04',13,1.1]];
function couch(x,fy,s){ slab(x-250,fy-150,x+250,fy-40,.97,91,8); slab(x-290,fy-210,x+290,fy-120,.9,92,10); blob(x-280,fy-120,40,80,1,93); blob(x+280,fy-120,40,80,1,94); erase(()=>{d.lineWidth=6;d.beginPath();d.moveTo(x-230,fy-118);d.lineTo(x+230,fy-118);d.stroke();}); }
function S4cam(t){ const c=drift(t), p=sm(sg(t,26.15,27.25)); const s=1-.5*p; return {x:c.x+(SITX+100-c.x)*p,y:c.y+(330-c.y)*p,s}; }
function S4(t){ setCam(S4cam(t));
  ground(880,1,41,12,-300,2220);
  patch(110,60,1810,300,t,19.75,.45,13);
  writeT('WEEK 2',420,112,128,sg(t,20.45,21.25),'scrape',52);
  ticks(t,860,118,3,21.35,.32,.45);
  palmWipe(t,24.3,25.2,110,60,1810,300);
  couch(SITX,880,2.3);
  // pizza box on the floor
  const pa=sprinkleA(t,22.1,.3); if(pa>0){ d.save(); d.globalAlpha=pa; slab(1230,846,1530,884,1,95,5); d.translate(1230,846); d.rotate(-.5); slab(0,-14,300,0,1,96,5); d.restore();
    erase(()=>{ d.beginPath(); d.ellipse(1380,866,90,9,0,0,TAU); d.fill(); }); }
  const P=figJ(t,F4); drawFig(P,{t,mood:'sad',seed:6});
  if(t>25.9) for(let i=0;i<CROWD.length;i++){ const [dx,dy,clip,from,a]=CROWD[i]; d.save(); d.translate(dx,dy);
    slab(-150,868,1450,960,1,50+i,10); couch(SITX,880,2.3);
    const Q=projSeg({t:0,clip,from,a,x:SITX+(hs(i)-.5)*60,y:880,s:2.5,speed:.7,loop:true,to:from+3.5},t-20+i); if(clip!=='75_20') seatUnder(Q,880,58); drawFig(Q,{t:t+i,mood:'sad',seed:20+i}); d.restore(); }
}
// 5: Strava data -> Quitter's Day. A walker strolls along a bed of sand; the fingertip scrapes the activity line;
// on "drops" the palm shoves the right half of the bed down; on "Quitter's Day" he walks off the edge.
const CXD=1000, TDROP=34.8;
function curveY(x,t){ const w=14*nz(x/80,3)+8*nz(x/23,5); if(x<CXD) return 610+w; const dp=sm(sg(t,TDROP,TDROP+.45));
  const low=x<CXD+50?610+(905-610)*sm((x-CXD)/50):905-(x-CXD-50)/700*140; return 610+w+(low-610)*dp; }
const WV=95, WX0=250, WT0=28.9, XEDGE=CXD-6;
const wx=t=>Math.min(XEDGE,WX0+(t-WT0)*WV);
const JOG=[{t:WT0,clip:'104_11',from:0,a:0,loop:true,to:4.4,x:wx,y:t=>curveY(wx(t),t),s:1.05,mood:'happy'},
           {t:33.3,clip:'104_11',from:.25,a:0,loop:true,to:4.4,x:wx,y:t=>curveY(wx(t),t),s:1.05,mood:'neutral'},
           {t:36.2,clip:'90_16',from:2.5,a:0,x:t=>XEDGE+12+sg(t,36.2,36.8)*50,y:t=>610+(905-610)*Math.pow(sg(t,36.3,36.85),2),s:1.05,mood:'shock'}];
function S5(t){ setCam(drift(t));
  patch(120,48,1800,395,t,27.4,.4,14);
  writeT('31,000,000+',960,80,140,sg(t,28.45,30.6),'scrape',61);
  writeT('WORKOUTS',960,262,92,sg(t,30.75,31.5),'scrape',62);
  palmRefill(t,35.85,36.3,120,48,1800,395);
  writeT("QUITTER'S DAY",960,112,150,sg(t,36.35,37.25),'scrape',63);
  const ba=sprinkleA(t,27.45,.4);
  if(ba>0){ d.save(); d.globalAlpha=ba; d.fillStyle='#000'; d.beginPath(); d.moveTo(80,1300); d.lineTo(80,curveY(100,t)+30);
    for(let x=100;x<=1840;x+=10) d.lineTo(x,curveY(x,t)); d.lineTo(1860,curveY(1840,t)+40); d.lineTo(1880,1300); d.fill(); d.restore(); }
  if(t>TDROP&&t<TDROP+.45) pushHand('flat',1400,curveY(1400,t)-60,-Math.PI/2+.15);
  const pr=sg(t,31.6,34.75), xe=130+(1800-130)*pr;
  if(pr>0){ const pts=[]; for(let x=130;x<=xe;x+=12) pts.push([x,curveY(x,t)+24]); if(pts.length>1) line(pts,1,9,'scrape'); if(pr<1) pushHand('point',xe,curveY(xe,t)+24,-.5); }
  writeT('JANUARY',470,975,62,sg(t,W(9,'january')-.1,W(9,'january')+.5),'scrape',64);
  const P=figJ(t,JOG); drawFig(P,{t,mood:P._g.mood,seed:7});
}
// 6: mid-January, year after year; why?
const F6=[{t:37.6,clip:'22_03',from:.4,a:2.1,x:1560,y:900,s:2.6,mood:'sad'},{t:42.84,clip:'13_04',from:4.6,a:2.3,x:1560,y:900,s:2.6,mood:'worried'}];
function S6(t){ setCam(drift(t));
  ground(900,1,71);
  patch(110,70,1190,1010,t,38.15,.4,15);
  const yr=[['2019',38.75],['2020',41.4],['2021',42.1],['2022',43.1]]; let cur=0; for(let i=0;i<yr.length;i++) if(t>=yr[i][1]) cur=i;
  if(cur>0) palmRefill(t,yr[cur][1]-.32,yr[cur][1]-.02,330,90,970,250);
  writeT(yr[cur][0],650,120,110,sg(t,yr[cur][1],yr[cur][1]+.45),'scrape',80+cur);
  // calendar grid
  const gx0=180,gx1=1120,gy0=290,gy1=850; const gp=sg(t,39.1,39.8);
  for(let i=0;i<=7;i++){ const x=gx0+(gx1-gx0)*i/7; line([[x,gy0],[x+4,gy1]],cl(gp*8-i*.6),8,'scrape',i===Math.floor(gp*8)); }
  for(let j=0;j<=5;j++){ const y=gy0+(gy1-gy0)*j/5; line([[gx0,y],[gx1,y+3]],cl(gp*6-j*.5),8,'scrape'); }
  // circle the middle of the month
  const cx=gx0+(gx1-gx0)*2.5/7, cy=gy0+(gy1-gy0)*2.5/5, cp=sg(t,W(11,'middle')-.05,W(11,'middle')+.45);
  if(cp>0){ const pts=[]; for(let i=0;i<=40;i++){ const th=-2.2+i/40*TAU*1.12; pts.push([cx+Math.cos(th)*(118+8*Math.sin(i)),cy+Math.sin(th)*(78+6*Math.cos(i*1.3))]); } line(pts,cp,15,'scrape',true); }
  writeT('MID-JANUARY',650,888,84,sg(t,40.5,41.3),'scrape',90);
  const P=figJ(t,F6); seatUnder(P,900,50); drawFig(P,{t,mood:P._g.mood,seed:8});
  writeT('?',1640,160,240,sg(t,42.95,43.45),'pour',91);
}
// 7: start strong, quit on schedule
const F7=[{t:44.4,clip:'104_06',from:0,a:.05,inPlace:false,x:420,y:880,s:2.2,mood:'determined'},
          {t:W(13,'quit'),clip:'82_10',from:1.9,a:.05,inPlace:false,x:null,y:880,s:2.2,mood:'sad',speed:.8}];
function S7cam(t){ const c=drift(t); const P=figJ(t,fixF7()); const fx=P.root[0]; c.x+=Math.max(0,fx-1250)*.75; return c; }
function fixF7(){ if(F7[1].x==null){ const P=projSeg(F7[0],F7[1].t); const Q=projSeg(Object.assign({},F7[1],{x:0}),F7[1].t); F7[1].x=P.root[0]-Q.root[0]; } return F7; }
function S7(t){ setCam(S7cam(t));
  ground(880,1,81,12,-300,3400);
  const ca=sprinkleA(t,44.3,.4), cx=470, cy=330, r=225;
  if(ca>0){ d.save(); d.globalAlpha=ca; d.lineWidth=30; d.strokeStyle='#000'; d.beginPath(); d.arc(cx,cy,r,0,TAU); d.stroke(); d.restore();
    for(let i=0;i<12;i++){ const th=i/12*TAU; line([[cx+Math.cos(th)*(r-60),cy+Math.sin(th)*(r-60)],[cx+Math.cos(th)*(r-30),cy+Math.sin(th)*(r-30)]],ca,12,'pour'); }
    blob(cx,cy,22,22,1,99); }
  const sp=sg(t,45.3,W(13,'quit')); const ang=-Math.PI/2+TAU*1.55*(1-Math.pow(1-sp,2.2));
  line([[cx,cy],[cx+Math.cos(ang)*(r-55),cy+Math.sin(ang)*(r-55)]],ca,15,'pour');
  line([[cx,cy],[cx+Math.cos(ang*.083-1.5)*(r-110),cy+Math.sin(ang*.083-1.5)*(r-110)]],ca,20,'pour');
  if(t>W(13,'quit')){ const ex=cx+Math.cos(ang)*(r+60), ey=cy+Math.sin(ang)*(r+60); line([[ex-26,ey-26],[ex+26,ey+26]],sg(t,W(13,'quit'),W(13,'quit')+.15),14,'pour',true); line([[ex+26,ey-26],[ex-26,ey+26]],sg(t,W(13,'quit')+.15,W(13,'quit')+.3),14,'pour',true); }
  const P=figJ(t,fixF7()); drawFig(P,{t,mood:P._g.mood,seed:9});
}
// 8: not lazy
const F8=[{t:49.0,clip:'13_27',from:14.6,a:1.6,x:960,y:1000,s:2.05,mood:'worried'}];
function S8(t){ setCam(drift(t));
  ground(1000,1,85);
  patch(300,150,1620,600,t,49.1,.4,16);
  writeT('LAZY',960,235,270,sg(t,49.72,50.55),'scrape',101);
  line([[360,560],[1560,250]],sg(t,W(14,'lazy')+.12,W(14,'lazy')+.32),30,'scrape',true);
  const P=figJ(t,F8); drawFig(P,{t,mood:'worried',seed:10});
}
// 9: two forces in the brain -> tug of war -> harness them
const F9=[{t:53.4,clip:'19_03',from:.35,a:.1,x:1010,y:900,s:2.6,mood:'worried'},{t:57.84,clip:'81_07',from:.9,a:.15,x:880,y:900,s:2.6,mood:'determined',speed:.9}];
function head9(t){ setCam(drift(t));
  const a=sprinkleA(t,50.9,.5); d.save(); d.globalAlpha=a; blob(900,430,300,285,1,111,.04); blob(1160,600,130,110,1,112,.08); blob(1215,470,48,60,1,113,.1); slab(800,560,1010,1000,1,114,8); slabO(430,900,1420,1200,1,115); d.restore();
  // brain scraped in with a fingertip, then split in two
  const bp=sg(t,51.7,53.15); const pts=[]; for(let i=0;i<=60;i++){ const th=Math.PI*1.02+i/60*Math.PI*1.0; const rr=1+.06*Math.sin(i*.8); pts.push([880+Math.cos(th)*235*rr,385+Math.sin(th)*175*rr]); }
  pts.push([1110,400],[650,400]); line(pts,bp,14,'scrape',true);
  for(let k=0;k<4;k++){ const q=[]; for(let i=0;i<=16;i++) q.push([700+k*120+(k<2?-1:1)*30*Math.sin(i*.5+k),255+i*9]); line(q,cl(bp*1.6-.6-k*.08),10,'scrape'); }
  line([[880,215],[885,420]],sg(t,53.25,53.55),13,'scrape',true);
  erase(()=>{ d.beginPath(); d.ellipse(1095,470,16,22,0,0,TAU); d.fill(); });
}
function rope(x0,y0,x1,y1,sag,t,seed,prog=1){ const pts=[]; for(let i=0;i<=20;i++){ const f=i/20; pts.push([x0+(x1-x0)*f, y0+(y1-y0)*f+sag*4*f*(1-f)+3*Math.sin(f*9+t*20+seed)*f*(1-f)*4]); } line(pts,prog,9,'pour'); }
function tug9(t){ dust(9); setCam(drift(t));
  ground(900,1,121);
  const la=sprinkleA(t,53.9,.4), ra=sprinkleA(t,55.4,.4), pull=sg(t,58.6,61.6);
  patch(60,110,640,330,t,53.9,.4,17);
  const qx=-150*sm(pull); patch(1290+qx,110,1860+qx,330,t,55.4,.4,18);
  writeT('START',350,148,120,sg(t,W(15,'start')-.4,W(15,'start')+.35),'scrape',121);
  writeT('QUIT',1575+qx,140,140,sg(t,W(15,'quit')-.3,W(15,'quit')+.35),'scrape',122);
  const P=figJ(t,F9);
  // rope from the hips back to START, from the hands to QUIT
  const hp=P.root, hd=P.rhand[0]>P.lhand[0]?P.rhand:P.lhand;
  if(t>W(15,'start')-.2) rope(hp[0],hp[1]-10,560,330,40-30*sg(t,55,55.4),t,1,sg(t,W(15,'start')-.2,W(15,'start')+.2));
  if(t>W(15,'quit')-.2) rope(hd[0],hd[1],1330+qx,320,30,t,2,sg(t,W(15,'quit')-.2,W(15,'quit')+.15));
  drawFig(P,{t,mood:P._g.mood,seed:11});
}
function S9(t){ if(t<53.75+.4) sweep(t,53.75-.2,53.75+.4,'L',head9,tug9); else tug9(t); }
// 10: the force that gets you going
const F10=[{t:61.8,clip:'104_06',from:0,a:.05,inPlace:false,x:330,y:900,s:2.4,mood:'determined'}];
function S10cam(t){ const c=drift(t), p=sm(sg(t,63.3,65.4)); c.s=1+.16*p; c.x+=(980-c.x)*p; c.y+=(470-c.y)*p; return c; }
function S10(t){ setCam(S10cam(t));
  ground(900,1,131);
  patch(300,110,1620,470,t,61.9,.4,19);
  writeT('START',960,170,250,sg(t,W(17,'start')-.3,W(17,'start')+.55),'scrape',131);
  const P=figJ(t,F10); drawFig(P,{t,mood:'determined',seed:12});
}
function dust(k){ d.save(); d.setTransform(1,0,0,1,0,0); if(k%2){ d.translate(WW,0); d.scale(-1,1); } d.drawImage(DUST,0,0); d.restore(); }
const SC=[S0,S1,S2,S3,S4,S5,S6,S7,S8,S9,S10].map((f,k)=>t=>{ dust(k); f(t); });

// ------------------------------------------------------------------ the sand renderer
function toSand(ctx,gel){
  const im=d.getImageData(0,0,WW,WH).data;
  for(let i=0,j=3;i<N;i++,j+=4) A[i]=im[j];
  for(let pass=0;pass<3;pass++){
    for(let y=0;y<WH;y++){ const o=y*WW; B[o]=A[o]; for(let x=1;x<WW-1;x++){ const i=o+x; B[i]=(A[i-1]+A[i]+A[i]+A[i+1])*.25; } B[o+WW-1]=A[o+WW-1]; }
    for(let i=0;i<WW;i++){A[i]=B[i];A[N-WW+i]=B[N-WW+i];}
    for(let i=WW;i<N-WW;i++) A[i]=(B[i-WW]+B[i]+B[i]+B[i+WW])*.25;
  }
  const bgA=BGA, bgN=BGN, mix=gel>0&&gel<1, gi=Math.round(gel*256);
  for(let i=0;i<N;i++){
    let bg=gel>=1?bgN[i]:bgA[i];
    if(mix){ const a=bgA[i], n=bgN[i]; const r=((a&255)*(256-gi)+(n&255)*gi)>>8, g=(((a>>8)&255)*(256-gi)+((n>>8)&255)*gi)>>8, b=(((a>>16)&255)*(256-gi)+((n>>16)&255)*gi)>>8; bg=r|(g<<8)|(b<<16); }
    let v=A[OFF[i]]*(1/255), c=0;
    if(v<.006){ if(G[i]<.0016) c=95; }
    else { const m=CL[i]; v*=.8+.4*m; let q=(v*1.38-G[i]*.86)*2.3; if(q<0)q=0; else if(q>1)q=1+(q-1)*(.35+.9*m); if(q>1.4)q=1.4; c=(q*182)|0; if(G[i]<.0016&&c<95)c=95; }
    if(c===0){ o32[i]=0xff000000|bg; continue; }
    o32[i]=0xff000000|((((bg>>16)&255)*LUTB[c])<<16)|((((bg>>8)&255)*LUTG[c])<<8)|(((bg&255)*LUTR[c])|0);
  }
  octx.putImageData(oimg,0,0);
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=true; ctx.imageSmoothingQuality='high';
  ctx.drawImage(ocv,0,0,ctx.canvas.width,ctx.canvas.height); ctx.restore();
}
function gelAt(t){ return sg(t,ST[2]-.45,ST[2])-sg(t,ST[3]-.45,ST[3]); }
function frame(ctx,t){
  HANDS=[]; d.setTransform(1,0,0,1,0,0); d.globalCompositeOperation='source-over'; d.globalAlpha=1; d.clearRect(0,0,WW,WH);
  let k=0; for(let i=0;i<ST.length;i++) if(t>=ST[i]-SW0) k=i;
  if(k>0 && t<ST[k]+SW1) sweep(t,ST[k]-SW0,ST[k]+SW1,SIDE[k],SC[k-1],SC[k]); else SC[k](t);
  toSand(ctx,gelAt(t));
  drawHands(ctx,t);
}

// ------------------------------------------------------------------ setup
async function setup(){
  dcv=H.canvas(WW,WH); d=dcv.getContext('2d',{willReadFrequently:true});
  ocv=H.canvas(WW,WH); octx=ocv.getContext('2d'); oimg=octx.createImageData(WW,WH); o32=new Uint32Array(oimg.data.buffer);
  hcv=H.canvas(960,540); hctx=hcv.getContext('2d');
  A=new Float32Array(N); B=new Float32Array(N); G=new Float32Array(N); CL=new Float32Array(N);
  const r=H.rng(1234);
  const grid=(cs,seed)=>{ const gw=Math.ceil(WW/cs)+2, gh=Math.ceil(WH/cs)+2, a=new Float32Array(gw*gh), rr=H.rng(seed); for(let i=0;i<a.length;i++)a[i]=rr();
    return (x,y)=>{ const fx=x/cs, fy=y/cs, ix=fx|0, iy=fy|0, u=fx-ix, v=fy-iy; const o=iy*gw+ix; return (a[o]*(1-u)+a[o+1]*u)*(1-v)+(a[o+gw]*(1-u)+a[o+gw+1]*u)*v; }; };
  const g2=grid(2.2,5), c1=grid(46,9), c2=grid(13,11);
  const w1=grid(3.5,21), w2=grid(3.5,22);
  OFF=new Int32Array(N);
  for(let y=0,i=0;y<WH;y++) for(let x=0;x<WW;x++,i++){ G[i]=.58*r()+.42*g2(x,y); CL[i]=.6*c1(x,y)+.4*c2(x,y);
    const xx=cl(Math.round(x+(w1(x,y)-.5)*5+(r()-.5)*2.4),0,WW-1), yy=cl(Math.round(y+(w2(x,y)-.5)*5+(r()-.5)*2.4),0,WH-1); OFF[i]=yy*WW+xx; }
  // the table is never clean: a dusting, old finger drags, and sand piled at the edges
  DUST=H.canvas(WW,WH); const u=DUST.getContext('2d'), rd=H.rng(4242);
  for(let i=0;i<260;i++){ const x=rd()*WW,y=rd()*WH,rr=10+rd()*70; const g=u.createRadialGradient(x,y,0,x,y,rr); g.addColorStop(0,A_(.05+rd()*.1)); g.addColorStop(1,A_(0)); u.fillStyle=g; u.fillRect(x-rr,y-rr,rr*2,rr*2); }
  u.lineCap='round'; for(let i=0;i<34;i++){ const px=rd()*WW*1.6-WW*.3, py=WH+200+rd()*300, R0=300+rd()*700, a0=-Math.PI/2-.9+rd()*1.8, da=.12+rd()*.35;
    u.strokeStyle=A_(.06+rd()*.12); u.lineWidth=2+rd()*7; u.beginPath(); u.arc(px,py,R0,a0,a0+da); u.stroke(); }
  for(const [x,y,rr,al] of [[0,WH,330,.95],[WW,WH,260,.9],[WW,0,240,.85],[0,0,170,.7]]){ for(let k=0;k<5;k++){ const ox=x+(rd()-.5)*160, oy=y+(rd()-.5)*120, R2=rr*(.6+rd()*.6);
    const g=u.createRadialGradient(ox,oy,0,ox,oy,R2); g.addColorStop(0,A_(al)); g.addColorStop(.55,A_(al*.6)); g.addColorStop(1,A_(0)); u.fillStyle=g; u.fillRect(ox-R2,oy-R2,R2*2,R2*2); } }
  // light table backgrounds (amber, and a blue gel for 2 a.m.)
  BGA=new Uint32Array(N); BGN=new Uint32Array(N); const rn=H.rng(77);
  for(let y=0,i=0;y<WH;y++) for(let x=0;x<WW;x++,i++){
    const dx=(x-WW*.5)/(WW*.62), dy=(y-WH*.47)/(WH*.66); const dd=Math.min(1.6,Math.sqrt(dx*dx+dy*dy)); const f=Math.pow(dd,1.7), n=(rn()-.5)*5+ (CL[i]-.5)*10;
    const mixc=(c0,c1_)=>c0.map((v,k)=>cl(v+(c1_[k]-v)*f+n,0,255)|0);
    const a=mixc([255,222,160],[178,92,34]), b=mixc([150,190,248],[22,34,92]);
    BGA[i]=a[0]|(a[1]<<8)|(a[2]<<16); BGN[i]=b[0]|(b[1]<<8)|(b[2]<<16); }
  LUTR=new Float32Array(256); LUTG=new Float32Array(256); LUTB=new Float32Array(256);
  for(let c=0;c<256;c++){ const od=c/182*3.4; LUTR[c]=Math.exp(-od*.78); LUTG[c]=Math.exp(-od*1.08); LUTB[c]=Math.exp(-od*1.5); }
  // streak texture for palm smears
  STK=H.canvas(640,240); const s=STK.getContext('2d'); const rs=H.rng(99);
  s.fillStyle='rgba(0,0,0,.75)'; s.beginPath(); s.moveTo(0,30); for(let x=0;x<=640;x+=16) s.lineTo(x,22+14*rs()); for(let x=640;x>=0;x-=16) s.lineTo(x,206+14*rs()); s.fill();
  for(let i=0;i<260;i++){ const y=20+rs()*200, x=rs()*640, L=60+rs()*300; s.strokeStyle=`rgba(0,0,0,${.1+rs()*.25})`; s.lineWidth=1+rs()*4; s.globalCompositeOperation=rs()<.5?'destination-out':'source-over';
    s.beginPath(); s.moveTo(x,y); s.quadraticCurveTo(x+L/2,y+(rs()-.5)*8,x+L,y+(rs()-.5)*6); s.stroke(); }
  s.globalCompositeOperation='destination-out'; let g=s.createLinearGradient(0,0,90,0); g.addColorStop(0,'#000'); g.addColorStop(1,'rgba(0,0,0,0)'); s.fillStyle=g; s.fillRect(0,0,90,240);
  g=s.createLinearGradient(550,0,640,0); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'#000'); s.fillStyle=g; s.fillRect(550,0,90,240);
  for(const c of Object.keys(window.MOCAP)) floorOf(c);
}

// ------------------------------------------------------------------ thumbnail
const FT={t:0,clip:'90_16',from:3.3,a:-.25,x:1430,y:1330,s:3.5};
function thumbScene(){ setCam({x:960,y:540,s:1}); dust(0);
  slabO(40,40,1230,600,.97,201); smear(40,40,1190,560,.18);
  writeT("QUITTER'S",635,95,150,1,'scrape',202,'center',false);
  writeT('DAY',635,330,210,1,'scrape',203,'center',false);
  // the ledge he just went off
  d.fillStyle='#000'; d.beginPath(); d.moveTo(-50,1300); for(let x=-50;x<=1290;x+=10){ d.lineTo(x, x<1250?800+12*nz(x/70,2):800+(x-1250)*6); } d.lineTo(1400,1300); d.fill();
  ground(1040,1,9,10);
  const pts=[]; for(let x=0;x<1240;x+=12) pts.push([x,824+12*nz(x/70,2)]); line(pts,1,9,'scrape');
  const P=projSeg(FT,0); drawFig(P,{t:.2,mood:'shock',seed:7});
  for(let i=0;i<14;i++){ blob(1230+hs(i)*140,820+hs(i+9)*200,4+hs(i+3)*7,4+hs(i+4)*7,1,300+i,.3); }
}
window.STYLE={
  name:'Sand on a Light Table', fps:12,
  setup, draw:(ctx,t)=>frame(ctx,t),
  thumb:(ctx)=>{ HANDS=[]; d.setTransform(1,0,0,1,0,0); d.clearRect(0,0,WW,WH); thumbScene(); toSand(ctx,0);
    drawHands(ctx,0); },
  sfx:[[.15,'scratch'],[3.12,'swish'],[5.1,'swish'],[6.0,'scratch'],[8.82,'scratch'],[9.0,'swish'],[10.0,'scratch'],[12.3,'swish'],[13.95,'tick'],[15.15,'tick'],[19.6,'swish'],[21.4,'tick'],[24.3,'paper'],
       [27.2,'swish'],[28.5,'scratch'],[32.2,'scratch'],[36.55,'thud'],[36.6,'scratch'],[37.65,'swish'],[39.9,'scratch'],[41.1,'paper'],[44.15,'swish'],[46.99,'tick'],[48.95,'swish'],[49.75,'scratch'],
       [50.85,'swish'],[53.55,'swish'],[54.8,'scratch'],[56.6,'scratch'],[58.6,'slidedown'],[61.6,'swish'],[62.4,'scratch']],
};
})();
