// Pencil engine: paper, graphite ribbons, side-of-pencil tone, single-stroke hand lettering,
// and a figure drawn over motion-capture skeletons (blue construction under graphite contour).
(function(){
const P = {}; window.P = P;
const hash = n => { let x = Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const noise = (x,s=0) => { const i=Math.floor(x), f=x-i, u=f*f*(3-2*f); const a=hash(i+s*57.3)*2-1, b=hash(i+1+s*57.3)*2-1; return a+(b-a)*u; };
P.hash = hash; P.noise = noise;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len3=a=>Math.hypot(a[0],a[1],a[2]); const nrm=a=>{const l=len3(a)||1; return mul(a,1/l);};
const comb=(...a)=>{ const r=[0,0,0]; for(const [v,k] of a){ r[0]+=v[0]*k; r[1]+=v[1]*k; r[2]+=v[2]*k; } return r; };
P.v3 = {sub,add,mul,cross,nrm,comb,len3};

const INK = { g:[52,49,47], b:[62,128,205], r:[208,84,70], d:[28,26,26], w:[244,240,231] };
P.PAPER = '#efe9dc';

// ---------------------------------------------------------------- textures
function rng(seed){ let s=(seed>>>0)||1; return ()=>{ s|=0; s=s+0x6D2B79F5|0; let r=Math.imul(s^s>>>15,1|s); r=r+Math.imul(r^r>>>7,61|r)^r; return ((r^r>>>14)>>>0)/4294967296; }; }
P.rng = rng;
function grain(col, seed, floor=0.3){
  const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d');
  const id=x.createImageData(256,256), d=id.data, r=rng(seed);
  for(let i=0;i<256*256;i++){
    const v=r(); let a = floor + (1-floor)*Math.pow(v,0.55);
    if(r()<0.12) a*=0.25;            // paper tooth gaps
    d[i*4]=col[0]; d[i*4+1]=col[1]; d[i*4+2]=col[2]; d[i*4+3]=Math.round(a*255);
  }
  x.putImageData(id,0,0); return c;
}
function hatchTile(seed, ang, n, col){
  const S=512, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'), r=rng(seed);
  const gp = x.createPattern(grain(col, seed+7, 0.15),'repeat');
  x.strokeStyle=gp; x.lineCap='round';
  for(let i=0;i<n;i++){
    const cx=r()*S, cy=r()*S, a=ang+(r()-0.5)*0.22, L=25+r()*70, w=1.6+r()*3.2;
    x.globalAlpha=0.05+r()*0.09; x.lineWidth=w;
    const dx=Math.cos(a)*L/2, dy=Math.sin(a)*L/2, bend=(r()-0.5)*6;
    for(const ox of [-S,0,S]) for(const oy of [-S,0,S]){
      if(cx+ox+L<0||cx+ox-L>S||cy+oy+L<0||cy+oy-L>S) continue;
      x.beginPath(); x.moveTo(cx+ox-dx, cy+oy-dy); x.quadraticCurveTo(cx+ox-dy/L*bend*2, cy+oy+dx/L*bend*2, cx+ox+dx, cy+oy+dy); x.stroke();
    }
  }
  return c;
}
function paperSheet(k){
  const W=2560, Hh=1440, c=document.createElement('canvas'); c.width=W; c.height=Hh; const x=c.getContext('2d'), r=rng(1000+k*77);
  const g=x.createRadialGradient(W*0.5,Hh*0.46,60, W*0.5,Hh*0.5,W*0.72);
  g.addColorStop(0,'#f7f3ea'); g.addColorStop(0.55,'#efe9dc'); g.addColorStop(1,'#d3cab8');
  x.fillStyle=g; x.fillRect(0,0,W,Hh);
  const id=x.getImageData(0,0,W,Hh), d=id.data;
  const rowN=new Float32Array(Hh), colN=new Float32Array(W);
  
  for(let y=0,i=0;y<Hh;y++) for(let X=0;X<W;X++,i+=4){
    const n=(r()-0.5)*13;
    d[i]+=n; d[i+1]+=n; d[i+2]+=n*0.9;
  }
  x.putImageData(id,0,0);
  // soft mottling (sizing / handling marks)
  for(let i=0;i<40;i++){ const mx=r()*W, my=r()*Hh, mr=80+r()*260; const gg=x.createRadialGradient(mx,my,0,mx,my,mr); const c=r()<0.5?'120,110,90':'255,255,250'; gg.addColorStop(0,`rgba(${c},${0.03+r()*0.04})`); gg.addColorStop(1,`rgba(${c},0)`); x.fillStyle=gg; x.fillRect(mx-mr,my-mr,2*mr,2*mr); }
  // fibres
  x.lineCap='round';
  for(let i=0;i<500;i++){
    const px=r()*W, py=r()*Hh, a=r()*6.28, L=6+r()*22;
    x.strokeStyle = r()<0.5 ? 'rgba(120,110,95,0.10)' : 'rgba(255,255,250,0.25)'; x.lineWidth=0.8+r();
    x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px+Math.cos(a+1)*L/2, py+Math.sin(a+1)*L/2, px+Math.cos(a)*L, py+Math.sin(a)*L); x.stroke();
  }
  // faint ghost of an erased drawing left on this sheet
  x.globalAlpha=0.05; x.strokeStyle='#555'; x.lineWidth=2;
  for(let i=0;i<14;i++){ x.beginPath(); const cx=300+r()*1900, cy=200+r()*900; x.ellipse(cx,cy,30+r()*120,20+r()*90,r()*3,0,5+r()); x.stroke(); }
  x.globalAlpha=1;
  // peg holes (ACME): round centre hole + two slots, steel peg bar visible through them
  const s=W/1920; x.save(); x.scale(s,s);
  const hole=(path)=>{
    x.save(); path(); x.clip();
    const pg=x.createLinearGradient(0,1018,0,1062); pg.addColorStop(0,'#5d5f63'); pg.addColorStop(0.45,'#a9acb0'); pg.addColorStop(1,'#46484c');
    x.fillStyle=pg; x.fillRect(0,990,1920,90);
    x.fillStyle='rgba(0,0,0,0.35)'; x.fillRect(0,990,1920,12);
    x.restore();
    x.save(); path(); x.strokeStyle='rgba(60,55,50,0.55)'; x.lineWidth=1.6; x.stroke(); x.restore();
  };
  const slot=(cx)=>()=>{ x.beginPath(); x.roundRect(cx-34,1031,68,20,10); };
  hole(()=>{ x.beginPath(); x.arc(960,1041,13,0,7); });
  hole(slot(960-400)); hole(slot(960+400));
  x.restore();
  return c;
}

P.setup = async function(H){
  P.H = H;
  P.grain = {}; for(const k in INK) P.grain[k] = grain(INK[k], 11+k.charCodeAt(0));
  P.hatch = [ hatchTile(5, -1.05, 1500, INK.g), hatchTile(9, 0.7, 1500, INK.g), hatchTile(13, -1.25, 2400, INK.d) ];
  P.paper = [0,1,2].map(paperSheet);
};

// pattern with texels fixed to the paper (design px) regardless of current transform
const _pc=new Map();
function pat(ctx, img, ox=0, oy=0, rot=0){
  let p=_pc.get(img); if(!p){ p=ctx.createPattern(img,'repeat'); _pc.set(img,p); }
  const m = ctx.getTransform().inverse();
  const sDev = ctx.canvas.width/1920;
  let M = m.scale(sDev).translate(ox,oy); if(rot) M = M.rotate(rot*180/Math.PI);
  p.setTransform(M); return p;
}
P.pat = pat;

// ---------------------------------------------------------------- strokes
function catmull(q, step){
  if(q.length<3){ const out=[]; const [a,b]=q; const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const n=Math.max(2,Math.ceil(L/step)); for(let i=0;i<=n;i++) out.push([a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n]); return out; }
  const out=[];
  for(let i=0;i<q.length-1;i++){
    const p0=q[Math.max(0,i-1)], p1=q[i], p2=q[i+1], p3=q[Math.min(q.length-1,i+2)];
    const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]); const n=Math.max(1,Math.ceil(L/step));
    for(let k=0;k<n;k++){ const t=k/n, t2=t*t, t3=t2*t;
      out.push([0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
                0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]); }
  }
  out.push(q[q.length-1]); return out;
}
// o: w width, seed, jit, over (overshoot px), ink, a alpha, dbl (prob of searching second line), taper, step, cut (0..1 partial)
P.line = function(ctx, pts, o={}){
  if(!pts || pts.length<2) return;
  const w=o.w??2.4, seed=o.seed??0, jit=o.jit??1.1, ink=o.ink||'g', a=o.a??1;
  let q = pts.map((p,i)=>[p[0]+noise(i*0.83+seed*0.37,(seed%53)+1)*jit, p[1]+noise(i*0.83+seed*0.59,(seed%47)+7)*jit]);
  const over = o.over ?? 5;
  if(over>0){
    const e0=q[0], e1=q[1], z1=q[q.length-1], z0=q[q.length-2];
    const d0=Math.hypot(e0[0]-e1[0],e0[1]-e1[1])||1, d1=Math.hypot(z1[0]-z0[0],z1[1]-z0[1])||1;
    const k0=over*(0.15+0.9*hash(seed*3.1+1)), k1=over*(0.3+1.1*hash(seed*5.7+2));
    q.unshift([e0[0]+(e0[0]-e1[0])/d0*k0, e0[1]+(e0[1]-e1[1])/d0*k0]);
    q.push([z1[0]+(z1[0]-z0[0])/d1*k1, z1[1]+(z1[1]-z0[1])/d1*k1]);
  }
  let s = o.sharp ? sharpSample(q, o.step||5) : catmull(q, o.step||5);
  if(!o.sharp || o.wob){ const wb=o.wob??Math.min(1.4,w*0.28); const ss=seed%61; for(let i=0;i<s.length;i++){ s[i]=[s[i][0]+noise(i*0.45+ss*3.1,11)*wb, s[i][1]+noise(i*0.45+ss*2.3,12)*wb]; } }
  if(o.cut!=null && o.cut<1){ const n=Math.max(2,Math.round(s.length*o.cut)); s=s.slice(0,n); if(o.cut<=0) return; }
  const n=s.length; if(n<2) return;
  const L=[], R=[]; let acc=0; const tot=(()=>{let t=0; for(let i=1;i<n;i++) t+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]); return t||1;})();
  const tp=o.taper??0.18, pv=o.pv??0.65;
  for(let i=0;i<n;i++){
    if(i>0) acc+=Math.hypot(s[i][0]-s[i-1][0],s[i][1]-s[i-1][1]);
    const u=acc/tot;
    const a0=s[Math.max(0,i-1)], a1=s[Math.min(n-1,i+1)];
    let dx=a1[0]-a0[0], dy=a1[1]-a0[1]; const dl=Math.hypot(dx,dy)||1; dx/=dl; dy/=dl;
    const tap = Math.min(1, Math.pow(Math.min(u/(tp*0.7), (1-u)/tp),0.65));
    const pr = 1 - pv*0.5 + pv*(0.5+0.5*noise(acc/55+seed*1.7, 19));
    const hw = Math.max(0.25, w*0.5*Math.max(0.18,tap)*pr);
    L.push([s[i][0]-dy*hw, s[i][1]+dx*hw]); R.push([s[i][0]+dy*hw, s[i][1]-dx*hw]);
  }
  ctx.save(); ctx.globalAlpha*=a;
  ctx.fillStyle = pat(ctx, P.grain[ink], (seed*37)%256, (seed*53)%256);
  ctx.beginPath(); ctx.moveTo(L[0][0],L[0][1]); for(let i=1;i<n;i++) ctx.lineTo(L[i][0],L[i][1]);
  for(let i=n-1;i>=0;i--) ctx.lineTo(R[i][0],R[i][1]); ctx.closePath(); ctx.fill();
  ctx.restore();
  if(o.dbl && hash(seed*9.13+3)<o.dbl){ // searching second line
    const off=(o.dblOff??2.5);
    P.line(ctx, pts.map((p,i)=>[p[0]+noise(i*0.5+seed,33)*off, p[1]+noise(i*0.5+seed,34)*off]), Object.assign({},o,{seed:seed+911, dbl:0, a:a*0.45, w:w*0.7, over:over*1.3}));
  }
};
function sharpSample(q, step){ const out=[]; for(let i=0;i<q.length-1;i++){ const a=q[i], b=q[i+1]; const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const n=Math.max(1,Math.ceil(L/step)); for(let k=0;k<n;k++) out.push([a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n]); } out.push(q[q.length-1]); return out; }
P.ell = (cx,cy,rx,ry,rot=0,a0=0,a1=6.2832,n=24)=>{ const out=[], c=Math.cos(rot), s=Math.sin(rot); for(let i=0;i<=n;i++){ const t=a0+(a1-a0)*i/n, x=Math.cos(t)*rx, y=Math.sin(t)*ry; out.push([cx+x*c-y*s, cy+x*s+y*c]); } return out; };
// loose ellipse drawn as a pencil loop: starts at random angle, overlaps itself a bit
P.loop = (ctx,cx,cy,rx,ry,o={})=>{ const seed=o.seed||0, st=hash(seed*1.7)*6.28, sw=6.28*(1.04+0.12*hash(seed*2.3)); P.line(ctx, P.ell(cx,cy,rx,ry,o.rot||0,st,st+sw,Math.max(10,Math.round((rx+ry)/6))), Object.assign({over:2},o)); };
P.rect = (ctx,x,y,w,h,o={})=>{ const s=o.seed||0;
  P.line(ctx,[[x,y],[x+w,y]],Object.assign({},o,{seed:s+1})); P.line(ctx,[[x+w,y],[x+w,y+h]],Object.assign({},o,{seed:s+2}));
  P.line(ctx,[[x+w,y+h],[x,y+h]],Object.assign({},o,{seed:s+3})); P.line(ctx,[[x,y+h],[x,y]],Object.assign({},o,{seed:s+4})); };
P.poly = (ctx,pts,o={})=>{ const s=o.seed||0; for(let i=0;i<pts.length-(o.open?1:0);i++) P.line(ctx,[pts[i],pts[(i+1)%pts.length]],Object.assign({},o,{seed:s+i*3+1})); };

// side-of-pencil tone inside a path. o: a alpha, tex 0/1/2, seed (re-hatched per drawing), soft
P.tone = function(ctx, pathFn, o={}){
  ctx.save(); ctx.beginPath(); pathFn(ctx); ctx.clip();
  ctx.globalAlpha*=(o.a??0.5); const seed=o.seed||0;
  ctx.fillStyle = pat(ctx, P.hatch[o.tex||0], hash(seed*3.3)*512, hash(seed*4.1)*512);
  const m=ctx.getTransform().inverse(), cw=ctx.canvas.width, ch=ctx.canvas.height;
  const cs=[[0,0],[cw,0],[0,ch],[cw,ch]].map(([x,y])=>[m.a*x+m.c*y+m.e, m.b*x+m.d*y+m.f]);
  const x0=Math.min(...cs.map(c=>c[0])), x1=Math.max(...cs.map(c=>c[0])), y0=Math.min(...cs.map(c=>c[1])), y1=Math.max(...cs.map(c=>c[1]));
  let bx0=x0,by0=y0,bx1=x1,by1=y1; const bb=o.bb||pathFn.bb; if(bb){ o={...o,bb}; bx0=Math.max(x0,o.bb[0]); by0=Math.max(y0,o.bb[1]); bx1=Math.min(x1,o.bb[2]); by1=Math.min(y1,o.bb[3]); }
  ctx.fillRect(bx0,by0,bx1-bx0,by1-by0);
  if(o.a2){ ctx.globalAlpha = o.a2; ctx.fillStyle = pat(ctx, P.hatch[1], hash(seed*5.3)*512, hash(seed*6.1)*512); ctx.fillRect(bx0,by0,bx1-bx0,by1-by0); }
  ctx.restore();
};
P.polyPath = pts => { const f=ctx => { ctx.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0],pts[i][1]); ctx.closePath(); }; let a=1e9,b=1e9,c=-1e9,d=-1e9; for(const p of pts){ a=Math.min(a,p[0]); b=Math.min(b,p[1]); c=Math.max(c,p[0]); d=Math.max(d,p[1]); } f.bb=[a-2,b-2,c+2,d+2]; return f; };
// a full-sheet dark graphite layer with a soft erased (kneaded-eraser) glow hole
let _buf=null;
P.dark = function(ctx, o){
  const cw=ctx.canvas.width, ch=ctx.canvas.height;
  if(!_buf || _buf.width!==cw){ _buf=document.createElement('canvas'); _buf.width=cw; _buf.height=ch; }
  const b=_buf.getContext('2d'); b.setTransform(1,0,0,1,0,0); b.globalCompositeOperation='source-over'; b.globalAlpha=1; b.clearRect(0,0,cw,ch);
  const sc=cw/1920; b.setTransform(sc,0,0,sc,0,0);
  const seed=o.seed||0;
  b.globalAlpha=0.5; { const p=b.createPattern(P.grain.g,'repeat'); b.fillStyle=p; b.fillRect(0,0,1920,1080); }
  for(let L=0;L<(o.layers||3);L++){ b.globalAlpha=o.a??0.9; const p=b.createPattern(P.hatch[L%3===2?2:L%2],'repeat'); p.setTransform(new DOMMatrix().translate(hash(seed+L*7.1)*512, hash(seed+L*3.3)*512)); b.fillStyle=p; b.fillRect(0,0,1920,1080); }
  b.globalAlpha=1; b.globalCompositeOperation='destination-out';
  for(const g of (o.holes||[])){ // erased glows
    const [x,y,r,k] = g; const gr=b.createRadialGradient(x,y,0,x,y,r);
    gr.addColorStop(0,`rgba(0,0,0,${k??1})`); gr.addColorStop(0.45,`rgba(0,0,0,${(k??1)*0.6})`); gr.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle=gr; b.fillRect(x-r,y-r,2*r,2*r);
  }
  b.globalCompositeOperation='source-over';
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=o.alpha??1; ctx.drawImage(_buf,0,0); ctx.restore();
};
// kneaded-eraser lift on top of anything: paper colour soft radial
P.lift = (ctx,x,y,r,k=0.8)=>{ const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(246,242,232,${k})`); g.addColorStop(1,'rgba(246,242,232,0)'); ctx.fillStyle=g; ctx.fillRect(x-r,y-r,2*r,2*r); };

// ---------------------------------------------------------------- hand lettering (single-stroke caps)
const E=(cx,cy,rx,ry,n=14,a0=-Math.PI/2)=>{ const o=[]; for(let i=0;i<=n;i++){ const t=a0+i/n*Math.PI*2*1.04; o.push([cx+Math.cos(t)*rx, cy+Math.sin(t)*ry]); } return o; };
const G = {
 A:[6,[[0,10],[3,0],[6,10]],[[1.2,6.6],[4.9,6.6]]],
 B:[6,[[0,10],[0,0],[3.6,0],[5.1,1],[5.1,3.9],[3.6,5],[0.2,5]],[[3.4,5],[5.6,6.2],[5.6,9],[4,10],[0,10]]],
 C:[6,[[6,1.6],[4.6,0],[2.1,0],[0.3,2],[0,5],[0.3,8],[2.1,10],[4.6,10],[6,8.4]]],
 D:[6,[[0,0],[0,10]],[[0,0],[3,0],[5.4,1.8],[6,5],[5.4,8.2],[3,10],[0,10]]],
 E:[5.5,[[5.5,0],[0,0],[0,10],[5.5,10]],[[0,5],[4.2,5]]],
 F:[5.5,[[5.5,0],[0,0],[0,10]],[[0,5],[4.2,5]]],
 G:[6.2,[[6,1.6],[4.6,0],[2.1,0],[0.3,2],[0,5],[0.3,8],[2.1,10],[4.6,10],[6.2,8.4],[6.2,5.6],[3.6,5.6]]],
 H:[6,[[0,0],[0,10]],[[6,0],[6,10]],[[0,5],[6,5]]],
 I:[1.4,[[0.7,0],[0.7,10]]],
 J:[5,[[5,0],[5,7.4],[4,9.6],[2.5,10],[1,9.4],[0,7.6]]],
 K:[5.8,[[0,0],[0,10]],[[5.8,0],[0,6.2]],[[2,4.4],[5.8,10]]],
 L:[5.2,[[0,0],[0,10],[5.2,10]]],
 M:[7.6,[[0,10],[0,0],[3.8,7],[7.6,0],[7.6,10]]],
 N:[6,[[0,10],[0,0],[6,10],[6,0]]],
 O:[6.6,E(3.3,5,3.3,5,16)],
 P:[5.8,[[0,10],[0,0],[4,0],[5.8,1.2],[5.8,3.8],[4,5],[0,5]]],
 Q:[6.6,E(3.3,5,3.3,5,16),[[3.8,7],[6.6,10.4]]],
 R:[5.8,[[0,10],[0,0],[4,0],[5.8,1.2],[5.8,3.8],[4,5],[0,5]],[[2.6,5],[5.9,10]]],
 S:[5.8,[[5.7,1.5],[4.4,0.1],[2,0],[0.4,1.3],[0.4,3.5],[2,4.6],[4,5.4],[5.8,6.7],[5.8,8.8],[4,10],[1.5,10],[0,8.5]]],
 T:[6,[[0,0],[6,0]],[[3,0],[3,10]]],
 U:[6,[[0,0],[0,7],[1,9.3],[3,10],[5,9.3],[6,7],[6,0]]],
 V:[6,[[0,0],[3,10],[6,0]]],
 W:[8.4,[[0,0],[2.1,10],[4.2,3],[6.3,10],[8.4,0]]],
 X:[6,[[0,0],[6,10]],[[6,0],[0,10]]],
 Y:[6,[[0,0],[3,5]],[[6,0],[3,5],[3,10]]],
 Z:[6,[[0,0],[6,0],[0,10],[6,10]]],
 '0':[5.4,E(2.7,5,2.7,5,16)],
 '1':[3,[[0.4,2],[2.4,0],[2.4,10]]],
 '2':[5.6,[[0.2,2.3],[1.5,0.3],[3.5,0],[5.2,1.2],[5.2,3.2],[3.5,5.5],[0,10],[5.6,10]]],
 '3':[5.5,[[0.3,1],[2,0],[4,0],[5.3,1.3],[5.2,3.3],[3.5,4.7],[2,4.8]],[[3.5,4.7],[5.5,6.2],[5.5,8.6],[4,10],[1.8,10],[0,8.8]]],
 '4':[6,[[4.6,10],[4.6,0],[0,7],[6,7]]],
 '5':[5.7,[[5.5,0],[1,0],[0.5,4.3],[2.5,3.8],[4.5,4.2],[5.7,5.8],[5.7,8.5],[4,10],[1.8,10],[0,8.8]]],
 '6':[5.6,[[5,0.6],[3.5,0],[1.5,0.6],[0.2,3.5],[0,6.5],[0.5,8.8],[2.5,10],[4.4,9.6],[5.6,8],[5.5,6.2],[4,5],[2,5],[0.3,6.5]]],
 '7':[5.6,[[0,0],[5.6,0],[2.2,10]]],
 '8':[5.8,[[3,5],[1,4],[0.6,2],[1.8,0.3],[3,0],[4.3,0.3],[5.4,2],[5,4],[3,5],[0.8,6.2],[0.2,8.3],[1.5,9.8],[3,10],[4.5,9.8],[5.8,8.3],[5.2,6.2],[3,5]]],
 '9':[5.6,[[5.5,4],[4,5],[2,5],[0.5,3.8],[0.4,1.8],[1.8,0.2],[3.5,0],[5.2,0.8],[5.6,3],[5.4,7],[4.5,9.3],[2.5,10],[0.6,9.4]]],
 "'":[1.4,[[1,0],[0.5,3]]],
 ',':[1.4,[[1,9],[0.3,11.6]]],
 ':':[1.6,[[0.8,2.6],[0.9,3.4]],[[0.8,8.8],[0.9,9.6]]],
 '-':[4,[[0.2,5.4],[3.8,5.4]]],
 '+':[5,[[0,5],[5,5]],[[2.5,2.4],[2.5,7.6]]],
 '?':[5.2,[[0.2,2.2],[1.4,0.3],[3.2,0],[5,0.9],[5.2,3],[3.5,4.7],[2.7,6.2],[2.7,7.4]],[[2.7,9.3],[2.8,9.9]]],
 '!':[1.8,[[0.9,0],[0.9,7]],[[0.9,9.3],[0.9,9.9]]],
 '.':[1.4,[[0.6,9.3],[0.8,9.9]]],
 '#':[5.5,[[1.6,0],[0.8,10]],[[4.6,0],[3.8,10]],[[0,3.2],[5.5,3.2]],[[0,6.8],[5.5,6.8]]],
 '/':[4,[[4,0],[0,10]]],
 ' ':[3.2],
};
P.textW = (str,size,sp=2.1)=>{ const u=size/10; let w=0; for(const ch of str){ const g=G[ch]||G[' ']; w+=(g[0]+sp)*u; } return w-sp*u; };
// write str with baseline-bottom at y. o: prog 0..1, seed, w, ink, a, align, sp, slant, heavy (re-traced double)
P.write = function(ctx, str, x, y, size, o={}){
  const u=size/10, sp=o.sp??2.1, slant=o.slant??0.08, W=P.textW(str,size,sp);
  let x0 = o.align==='left'?x : o.align==='right'? x-W : x-W/2;
  const strokes=[];
  let cx=x0, ci=0;
  for(const ch of str){ const g=G[ch]||G[' '];
    const dy=noise(ci*1.7+(o.seed0||0),71)*size*0.04, rot=noise(ci*2.3+(o.seed0||0),72)*0.05;
    for(let k=1;k<g.length;k++) strokes.push(g[k].map(([gx,gy])=>{ const lx=(gx-g[0]/2), ly=gy-10; const rx=lx*Math.cos(rot)-ly*Math.sin(rot), ry=lx*Math.sin(rot)+ly*Math.cos(rot);
      return [cx+(g[0]/2+rx)*u - ry*u*slant, y+ry*u+dy]; }));
    cx+=(g[0]+sp)*u; ci++; }
  const N=strokes.length, prog=o.prog??1, upto=prog*N;
  const seed=o.seed||0;
  for(let i=0;i<N;i++){
    if(i>=upto) break;
    const cut = Math.min(1, upto-i);
    const base={w:o.w??Math.max(2,size*0.075), seed:seed*31+i*7, jit:o.jit??size*0.012, over:o.over??size*0.05, ink:o.ink||'g', a:o.a??1, cut, step:Math.max(3,size/14), taper:0.12, pv:0.5};
    P.line(ctx, strokes[i], base);
    if(o.heavy) P.line(ctx, strokes[i], Object.assign({},base,{seed:base.seed+5, a:(o.a??1)*0.8, jit:base.jit*1.6, w:base.w*0.8}));
  }
  return {x0, w:W, strokes};
};

// ---------------------------------------------------------------- the figure
// pose: MC pose (cm). o: x,y,scale,yaw,pitch,flip, seed, expr{brow,smile,open,eyes,lookX,lookY}, fill, lod ('full'|'rough'|'onion'), ink
P.figure = function(ctx, pose, o){
  const s=o.scale, seed=o.seed|0, J=pose;
  const up=nrm(sub(J.head,J.upperneck)), rt=nrm(sub(J.rclavicle,J.lclavicle));
  const fw=nrm(cross(up,rt));
  const cUp=nrm(sub(J.lowerneck,J.upperback)), cRt=rt, cFw=nrm(cross(cUp,cRt));
  const hRt=nrm(sub(J.rhipjoint,J.lhipjoint)), sUp=nrm(sub(J.thorax,J.root)), hFw=nrm(cross(sUp,hRt));
  const R=11.2;
  const X={};
  const hc = comb([J.upperneck,1],[up,7.2],[fw,1.2]); X.hc=hc;
  const sph=(d,k=1)=>add(hc,mul(nrm(d),R*k));
  X.eyeL=sph(comb([fw,0.92],[up,0.1],[rt,-0.36])); X.eyeR=sph(comb([fw,0.92],[up,0.1],[rt,0.36]));
  X.browLi=sph(comb([fw,0.95],[up,0.34],[rt,-0.16]),1.02); X.browLo=sph(comb([fw,0.8],[up,0.36],[rt,-0.55]),1.02);
  X.browRi=sph(comb([fw,0.95],[up,0.34],[rt,0.16]),1.02); X.browRo=sph(comb([fw,0.8],[up,0.36],[rt,0.55]),1.02);
  X.noseTop=sph(comb([fw,1],[up,0.05]),1.0); X.noseTip=sph(comb([fw,1],[up,-0.22]),1.2); X.noseBot=sph(comb([fw,1],[up,-0.36]),1.03);
  X.mouthL=sph(comb([fw,0.9],[up,-0.55],[rt,-0.26]),0.98); X.mouthR=sph(comb([fw,0.9],[up,-0.55],[rt,0.26]),0.98); X.mouthC=sph(comb([fw,1],[up,-0.55]),1.0);
  X.mouthD=sph(comb([fw,1],[up,-0.75]),0.98);
  X.chin=add(hc,comb([fw,0.62*R],[up,-1.12*R])); X.jawL=add(hc,comb([fw,0.0],[up,-0.85*R],[rt,-0.7*R])); X.jawR=add(hc,comb([fw,0],[up,-0.85*R],[rt,0.7*R]));
  X.earL=sph(comb([rt,-1],[up,-0.1],[fw,-0.05]),1.02); X.earR=sph(comb([rt,1],[up,-0.1],[fw,-0.05]),1.02);
  // head silhouette ring (great circle perpendicular to view approx: sample many sphere points, hull later)
  const ring=[]; for(let i=0;i<18;i++){ const a=i/18*6.283; ring.push('hr'+i); X['hr'+i]=add(hc,[Math.cos(a)*R,Math.sin(a)*R,0]); }
  // hair cap samples
  const hair=[];
  for(let i=0;i<9;i++) for(let j=0;j<5;j++){ const az=i/9*6.283, el=0.15+j*0.32; // elevation from horizontal (rad)
    const d=comb([up,Math.sin(el)],[fw,Math.cos(el)*Math.cos(az)],[rt,Math.cos(el)*Math.sin(az)]);
    const front=Math.cos(el)*Math.cos(az); // hairline: forehead stays clear
    if(front>0.35 && Math.sin(el)<0.75) continue;
    if(Math.sin(el)<0.3 && front>-0.2 && Math.abs(Math.cos(el)*Math.sin(az))<0.9) continue;
    const k='hair'+i+'_'+j; X[k]=sph(d,1.06); hair.push(k); }
  for(let i=0;i<5;i++){ const k='hb'+i; X[k]=sph(comb([fw,-0.9],[up,-0.4+i*0.08],[rt,(i-2)*0.3]),1.03); hair.push(k); }
  // torso cross-sections
  const ellK=(name,c,r1,ax1,r2,ax2,n=12)=>{ const ks=[]; for(let i=0;i<n;i++){ const a=i/n*6.283; const k=name+i; X[k]=comb([c,1],[ax1,Math.cos(a)*r1],[ax2,Math.sin(a)*r2]); ks.push(k);} return ks; };
  const chest=ellK('ch', comb([J.thorax,1],[cUp,-1]), 18, cRt, 11.5, cFw);
  const waist=ellK('wa', J.lowerback, 16, hRt, 11, hFw);
  const hem=ellK('he', comb([J.root,1],[sUp,-6]), 16, hRt, 11.5, hFw);
  X.shL=comb([J.lclavicle,1],[cUp,1.5],[cRt,-1.5]); X.shR=comb([J.rclavicle,1],[cUp,1.5],[cRt,1.5]);
  X.hood=comb([J.lowerneck,1],[cFw,-9],[cUp,5]); X.hoodL=comb([J.lowerneck,1],[cFw,-5],[cRt,-8],[cUp,2]); X.hoodR=comb([J.lowerneck,1],[cFw,-5],[cRt,8],[cUp,2]);
  X.neckF=comb([J.lowerneck,1],[cFw,6],[cUp,-1]);
  X.strL=comb([J.lowerneck,1],[cFw,9.5],[cRt,-3.5],[cUp,-2]); X.strL2=comb([J.lowerneck,1],[cFw,11],[cRt,-3.8],[cUp,-15]);
  X.strR=comb([J.lowerneck,1],[cFw,9.5],[cRt,3.5],[cUp,-2]); X.strR2=comb([J.lowerneck,1],[cFw,11],[cRt,3.2],[cUp,-14]);
  const pk=(a,b,c)=>comb([J.root,1],[sUp,a],[hRt,b],[hFw,c]);
  X.pk1=pk(0,-9.5,12.3); X.pk2=pk(0,9.5,12.3); X.pk3=pk(10,7,12.6); X.pk4=pk(10,-7,12.6);
  // feet
  for(const sd of ['l','r']){
    const an=J[sd+'tibia'], ft=J[sd+'foot']; const fd=nrm([ft[0]-an[0],0,ft[2]-an[2]]);
    X[sd+'heel']=comb([an,1],[fd,-6]); X[sd+'heel'][1]=Math.min(an[1]-5,X[sd+'heel'][1]);
    X[sd+'toe']=comb([ft,1],[fd,7]); X[sd+'toe'][1]=ft[1]-0.5;
    X[sd+'instep']=comb([an,0.45],[ft,0.55],[[0,1,0],4]);
    X[sd+'sole']=comb([an,1],[fd,-6],[[0,-1,0],an[1]-Math.max(0,ft[1]-1.5)]);
    X[sd+'tipF']=comb([J[sd+'fingers'],1],[nrm(sub(J[sd+'fingers'],J[sd+'radius'])),2.5]);
    X[sd+'knuck']=comb([J[sd+'radius'],0.35],[J[sd+'fingers'],0.65]);
  }
  const all=Object.assign({},J,X);
  const Q=window.MC.project(all,o);
  const S=k=>Q[k];
  const lod=o.lod||'full', onion=lod==='onion', rough=lod==='rough';
  const ink = onion ? (o.ink||'r') : (o.ink||'g');
  const fill = o.fill===undefined ? P.PAPER : o.fill;
  const W=v=>v*s;
  const toCam = fw2 => 0; // unused
  const depth = k=>Q[k][2];
  const sd0 = seed*101;

  // ---- floor shadow
  if(!onion && o.shadow!==false){
    const fl=window.MC.project({f:[J.root[0],o.floorY||0,J.root[2]]},o).f;
    P.tone(ctx, c=>{ c.ellipse(fl[0],fl[1],W(38),W(7.5),0,0,6.283); }, {a:0.55, seed:seed, tex:0, bb:[fl[0]-W(40),fl[1]-W(9),fl[0]+W(40),fl[1]+W(9)]});
  }
  // ---- blue construction
  const construct=()=>{ if(onion || o.construct===false) return;
    const bo={ink:'b', w:Math.max(1.2,W(0.5)), jit:W(0.7), over:W(4.5), a:0.46, seed:sd0+1, taper:0.25};
    const hcS=S('hc');
    P.loop(ctx,hcS[0],hcS[1],W(R),W(R)*1.02,Object.assign({},bo,{seed:sd0+2}));
    // face cross: vertical great circle through fw, and eye line
    const vc=[], hz=[]; for(let i=-5;i<=5;i++){ const a=i/5*1.3; const kk='vc'+i, kh='hz'+i; vc.push(kk); hz.push(kh); }
    const extra={}; for(let i=-5;i<=5;i++){ const a=i/5*1.3; extra['vc'+i]=sph(comb([fw,Math.cos(a)],[up,Math.sin(a)])); extra['hz'+i]=sph(comb([fw,Math.cos(a)],[rt,Math.sin(a)],[up,0.08])); }
    const EQ=window.MC.project(extra,o);
    const vis=arr=>arr.filter(k=>EQ[k][2]>=Q.hc[2]-W(1)).map(k=>EQ[k]);
    const v1=vis(vc), h1=vis(hz); if(v1.length>1) P.line(ctx,v1,Object.assign({},bo,{seed:sd0+3})); if(h1.length>1) P.line(ctx,h1,Object.assign({},bo,{seed:sd0+4}));
    // line of action
    P.line(ctx,[S('hc'),S('lowerneck'),S('thorax'),S('lowerback'),S('root')],Object.assign({},bo,{seed:sd0+5, a:0.45, over:W(10)}));
    P.line(ctx,chest.map(S).concat([S(chest[0]),S(chest[1])]),Object.assign({},bo,{seed:sd0+6, a:0.4}));
    P.line(ctx,hem.map(S).concat([S(hem[0]),S(hem[1])]),Object.assign({},bo,{seed:sd0+7, a:0.4}));
    for(const c of [['lclavicle','lhumerus','lradius','lfingers'],['rclavicle','rhumerus','rradius','rfingers'],['lhipjoint','lfemur','ltibia','lfoot'],['rhipjoint','rfemur','rtibia','rfoot'],['lclavicle','rclavicle']])
      P.line(ctx,c.map(S),Object.assign({},bo,{seed:sd0+c[0].length*13+c[1].length, a:0.5, step:8}));
    for(const k of ['lhumerus','rhumerus','lfemur','rfemur']){ const p=S(k); P.loop(ctx,p[0],p[1],W(3.5),W(3.5),Object.assign({},bo,{seed:sd0+k.length+k.charCodeAt(0),a:0.4})); }
  };
  if(o.constructOnly){ construct(); return Q; }

  const lw = o.lw ?? Math.max(1.8, W(0.95));
  const gl = (pts,k,extra={})=>P.line(ctx,pts,Object.assign({ink, w:lw, seed:sd0+k, jit:W(0.35), over:W(2.6), dbl: onion?0:0.6, dblOff:W(0.7), a: onion?(o.oa??0.4):1},extra));
  const fillPoly=(pts)=>{ if(onion||fill==null) return; ctx.save(); ctx.globalAlpha*=o.fillA??0.8; ctx.fillStyle=fill; ctx.beginPath(); ctx.moveTo(pts[0][0],pts[0][1]); for(const p of pts) ctx.lineTo(p[0],p[1]); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const toneOn = !onion && !rough && o.tone!==false;

  // limb outline through joints a,b,c with half widths
  function limb(keys, widths, kseed, opt={}){
    const pts=keys.map(S), n=pts.length; const Ls=[], Rs=[];
    for(let i=0;i<n;i++){
      const p0=pts[Math.max(0,i-1)], p1=pts[Math.min(n-1,i+1)]; let dx=p1[0]-p0[0], dy=p1[1]-p0[1]; const d=Math.hypot(dx,dy);
      if(d<1e-3){ dx=1; dy=0; } else { dx/=d; dy/=d; }
      const hw=W(widths[i])/2; Ls.push([pts[i][0]-dy*hw, pts[i][1]+dx*hw]); Rs.push([pts[i][0]+dy*hw, pts[i][1]-dx*hw]);
    }
    const poly=Ls.concat(Rs.slice().reverse());
    fillPoly(poly);
    // joint fills so foreshortened bends stay solid
    if(!onion && fill!=null){ ctx.save(); ctx.globalAlpha*=o.fillA??0.94; ctx.fillStyle=fill; for(let i=1;i<n-1;i++){ ctx.beginPath(); ctx.arc(pts[i][0],pts[i][1],W(widths[i])/2,0,6.283); ctx.fill(); } ctx.restore(); }
    if(opt.tone && toneOn) P.tone(ctx, P.polyPath(poly), {a:opt.tone, seed:seed+kseed});
    gl(Ls,kseed); gl(Rs,kseed+1);
    return {Ls,Rs,pts};
  }
  function hand(sd,k){
    const w=S(sd+'radius'), f=S(sd+'tipF'), th=S(sd+'thumb');
    let dx=f[0]-w[0], dy=f[1]-w[1]; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d;
    const L=Math.max(W(7),d*0.82), Wd=W(8.2);
    const loc=[[0,-0.4],[0.5,-0.5],[0.9,-0.36],[1.02,0],[0.92,0.33],[0.5,0.47],[0,0.38]];
    const pts=loc.map(([u,v])=>[w[0]+dx*u*L-dy*v*Wd, w[1]+dy*u*L+dx*v*Wd]);
    fillPoly(pts); gl(pts,k);
    const tdx=th[0]-w[0], tdy=th[1]-w[1]; const tl=Math.hypot(tdx,tdy)||1;
    gl([[w[0]+tdx*0.3,w[1]+tdy*0.3],[w[0]+tdx/tl*W(6.5),w[1]+tdy/tl*W(6.5)]],k+3,{w:lw*0.8});
  }
  function shoe(sd,k){
    const pts=[S(sd+'tibia'),S(sd+'instep'),S(sd+'toe'),S(sd+'sole'),S(sd+'heel')];
    const an=S(sd+'tibia'), toe=S(sd+'toe'), heel=S(sd+'heel');
    const top=[[an[0]+(heel[0]-an[0])*0.3, an[1]-W(2)], S(sd+'instep'), toe];
    const bottom=[toe,[toe[0]+(heel[0]-toe[0])*0.5, Math.max(toe[1],heel[1])+W(1.5)], heel];
    const poly=[...top, ...bottom.slice(1), [heel[0],heel[1]-W(7)]];
    fillPoly(poly);
    if(toneOn) P.tone(ctx,P.polyPath(poly),{a:0.25,seed:seed+k});
    gl(top,k); gl(bottom.concat([[heel[0],heel[1]-W(7)]]),k+1,{w:lw*1.2});
  }
  // depth keys
  const avgD=ks=>ks.reduce((a,k)=>a+Q[k][2],0)/ks.length;
  const parts=[];
  for(const sd of ['l','r']){
    const th=sub(J[sd+'femur'],J[sd+'hipjoint']); const seated=(-th[1]/(len3(th)||1))<0.55;
    parts.push({d:(seated?avgD([sd+'femur'])+W(6):-1e6+avgD([sd+'femur',sd+'tibia'])), f:()=>{ shoe(sd,sd==='l'?40:50); limb([sd+'hipjoint',sd+'femur',sd+'tibia'],[17,14,12.5], sd==='l'?60:70, {tone:0.22});
      if(!onion){ const a=S(sd+'tibia'); } }});
    parts.push({d:avgD([sd+'humerus',sd+'radius'])+(o.armBias||0), f:()=>{ limb([sd+'clavicle',sd+'humerus',sd+'radius'],[12.5,11,9.5], sd==='l'?80:90, {tone:0.6}); hand(sd, sd==='l'?100:110); }});
  }
  parts.push({d:avgD(['thorax','lowerback']), f:()=>torso()});
  parts.push({d:Q.hc[2]+W(4), f:()=>head()});
  function hull(pts){ pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
    const lo=[]; for(const p of pts){ while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p);} const upp=[]; for(let i=pts.length-1;i>=0;i--){ const p=pts[i]; while(upp.length>=2&&cr(upp[upp.length-2],upp[upp.length-1],p)<=0) upp.pop(); upp.push(p);} upp.pop(); lo.pop(); return lo.concat(upp); }
  function torso(){
    const hp=hull([...chest,...waist,...hem,'shL','shR','hood','hoodL','hoodR','lowerneck'].map(S));
    fillPoly(hp);
    if(toneOn) P.tone(ctx,P.polyPath(hp),{a:0.62,seed:seed+5});
    // contour in 3 overlapping strokes
    const n=hp.length, c1=Math.floor(n/3), c2=Math.floor(2*n/3);
    const seg=(a,b)=>{ const o2=[]; for(let i=a;i<=b;i++) o2.push(hp[i%n]); return o2; };
    gl(seg(0,c1+1),20); gl(seg(c1,c2+1),21); gl(seg(c2,n),22);
    if(onion||rough) return;
    // hem band (front half)
    const camF = Q[hem[0]]; // pick visible half of hem ellipse
    const hv=hem.filter(k=>Q[k][2]>=Q.root[2]-W(2)).map(S);
    if(hv.length>2){ hv.sort((a,b)=>a[0]-b[0]); gl(hv,23,{w:lw*0.8,a:0.8}); }
    // pocket + drawstrings when chest faces camera
    const facing = Q.neckF[2]-Q.lowerneck[2];
    if(facing>W(2.5)){
      gl([S('pk1'),S('pk4'),S('pk3'),S('pk2')],24,{w:lw*0.75,a:0.75});
      gl([S('strL'),S('strL2')],25,{w:lw*0.6}); gl([S('strR'),S('strR2')],26,{w:lw*0.6});
    }
    // hood rim
    gl([S('hoodL'),S('hood'),S('hoodR')],27,{w:lw*0.8,a:0.8});
  }
  function head(){
    const E2=o.expr||{};
    // neck
    const nk=[S('lowerneck'),S('upperneck')]; const nd=Math.atan2(nk[1][1]-nk[0][1],nk[1][0]-nk[0][0]);
    const nw=W(5.2); const ndx=Math.cos(nd+1.5708)*nw, ndy=Math.sin(nd+1.5708)*nw;
    const neckPoly=[[nk[0][0]+ndx,nk[0][1]+ndy],[nk[1][0]+ndx,nk[1][1]+ndy],[nk[1][0]-ndx,nk[1][1]-ndy],[nk[0][0]-ndx,nk[0][1]-ndy]];
    fillPoly(neckPoly); gl([neckPoly[0],neckPoly[1]],30,{w:lw*0.8}); gl([neckPoly[3],neckPoly[2]],31,{w:lw*0.8});
    const hcS=S('hc');
    const circ=P.ell(hcS[0],hcS[1],W(R),W(R)*1.04,0,0,6.283,22);
    const hp=hull(circ.concat([S('chin'),S('jawL'),S('jawR')]));
    fillPoly(hp);
    const n=hp.length, st=Math.floor(hash(seed*1.3)*n);
    const segA=[], segB=[]; for(let i=0;i<=Math.ceil(n*0.6);i++) segA.push(hp[(st+i)%n]); for(let i=Math.floor(n*0.5);i<=n+1;i++) segB.push(hp[(st+i)%n]);
    gl(segA,32); gl(segB,33);
    const vis=k=>Q[k][2]>Q.hc[2]+W(0.5);
    // ears
    for(const e of ['earL','earR']) if(Q[e][2]>Q.hc[2]-W(2.5) && Q[e][2]<Q.hc[2]+W(8.5)){ const p=S(e); const dir=Math.sign(p[0]-hcS[0])||1;
      const ear=P.ell(p[0],p[1],W(2.4),W(3.6),0,-1.9,1.9,8).map(q=>[p[0]+(q[0]-p[0])*dir,q[1]]); fillPoly(ear); gl(ear,34+e.length,{w:lw*0.8}); }
    // hair: union of dabs at cap samples, filled with dark side-of-pencil tone
    if(!onion){
      const hp2=c=>{ for(const k of hair){ if(Q[k][2]<Q.hc[2]-W(3.5)) continue; const p=S(k); const r=W(4.6+1.2*hash(k.length*3.1+k.charCodeAt(4))); c.moveTo(p[0]+r,p[1]); c.arc(p[0],p[1],r,0,6.283); } };
      ctx.save(); ctx.beginPath(); hp2(ctx); ctx.globalAlpha*=rough?0.3:0.55; ctx.fillStyle=pat(ctx,P.grain.d,(seed*13)%256,(seed*7)%256); ctx.fill(); ctx.restore();
      P.tone(ctx,hp2,{a:rough?0.5:0.95,tex:2,seed:seed+3,a2:rough?0:0.6,bb:[hcS[0]-W(R*1.8),hcS[1]-W(R*1.8),hcS[0]+W(R*1.8),hcS[1]+W(R*1.8)]});
    }
    // tufts
    { const hu=S('head'), hn=S('upperneck'); let ux=hu[0]-hn[0], uy=hu[1]-hn[1]; const ul=Math.hypot(ux,uy)||1; ux/=ul; uy/=ul;
      const tx=hcS[0]+ux*W(R*1.12), ty=hcS[1]+uy*W(R*1.12);
      [[-0.5,0.9],[0.1,1.25],[0.6,0.8]].forEach(([a,l],i)=>{ const ca=Math.cos(a), sa=Math.sin(a); const vx=ux*ca-uy*sa, vy=ux*sa+uy*ca;
        const bx=tx-ux*W(2)+(-uy)*W(a*5), by=ty-uy*W(2)+(ux)*W(a*5);
        gl([[bx,by],[bx+vx*W(3*l),by+vy*W(3*l)],[bx+vx*W(5.5*l)+(-uy)*W(1.5),by+vy*W(5.5*l)+ux*W(1.5)]],36+i,{w:lw*0.9}); }); }
    if(rough || onion){ return; }
    // face
    const showFace = vis('noseTop');
    if(!showFace) return;
    const blink=E2.blink||0, open=(E2.eyes??1)*(1-blink);
    for(const [e,bi,bo2,sgn] of [['eyeL','browLi','browLo',-1],['eyeR','browRi','browRo',1]]){
      if(!vis(e)) continue;
      const p=S(e); const lx=(E2.lookX||0)*W(1.2), ly=(E2.lookY||0)*W(1.0);
      if(open>0.25){
        ctx.save(); ctx.fillStyle=pat(ctx,P.grain.d,0,0); ctx.beginPath(); ctx.ellipse(p[0]+lx,p[1]+ly,W(1.25),W(1.7)*Math.min(1,open+0.15),0,0,6.283); ctx.fill(); ctx.restore();
        gl([[p[0]-W(2.4),p[1]-W(1.2)*open+W(0.3)],[p[0],p[1]-W(2.4)*open],[p[0]+W(2.4),p[1]-W(1.2)*open+W(0.3)]],41+sgn,{w:lw*0.75,over:W(1)});
      } else gl([[p[0]-W(2.4),p[1]],[p[0],p[1]+W(0.9)],[p[0]+W(2.4),p[1]]],43+sgn,{w:lw*0.9,over:W(0.8)});
      // brows: E2.brow  +1 = determined (inner down), -1 = sad/worried (inner up)
      const b=E2.brow||0; const pi=S(bi), po=S(bo2);
      const inner=[pi[0],pi[1]+W(1.6)*b-W(0.4)], outer=[po[0],po[1]-W(0.6)*b];
      gl([inner,[(inner[0]+outer[0])/2,(inner[1]+outer[1])/2-W(0.7)],outer],45+sgn,{w:lw*1.15,over:W(0.8)});
    }
    // nose
    gl([S('noseTop'),S('noseTip'),S('noseBot')],48,{w:lw*0.85,over:W(0.6)});
    // mouth: smile -1..1, open 0..1
    const mL=S('mouthL'), mR=S('mouthR'), mC=S('mouthC'), mD=S('mouthD');
    const sm=E2.smile||0, op=E2.open||0;
    const upx=(mC[0]-mD[0]), upy=(mC[1]-mD[1]); const ul=Math.hypot(upx,upy)||1;
    const ux=upx/ul, uy=upy/ul, mw=Math.hypot(mR[0]-mL[0],mR[1]-mL[1]);
    const cornerL=[mL[0]+ux*W(1.5)*sm, mL[1]+uy*W(1.5)*sm], cornerR=[mR[0]+ux*W(1.5)*sm, mR[1]+uy*W(1.5)*sm];
    if(op>0.1){
      const lower=[mC[0]-ux*W(3.2)*op, mC[1]-uy*W(3.2)*op];
      const mp=[cornerL,[mC[0]+ux*W(0.4),mC[1]+uy*W(0.4)],cornerR,lower];
      ctx.save(); ctx.fillStyle=pat(ctx,P.grain.d,0,0); ctx.globalAlpha*=0.8; ctx.beginPath(); ctx.moveTo(cornerL[0],cornerL[1]); ctx.quadraticCurveTo(mC[0]+ux*W(0.5),mC[1]+uy*W(0.5),cornerR[0],cornerR[1]); ctx.quadraticCurveTo(lower[0],lower[1],cornerL[0],cornerL[1]); ctx.fill(); ctx.restore();
    } else if(mw>W(0.8)) {
      gl([cornerL,[mC[0]-ux*W(1.2)*sm,mC[1]-uy*W(1.2)*sm],cornerR],49,{w:lw*0.9,over:W(0.5)});
    }
  }
  parts.sort((a,b)=>a.d-b.d);
  for(const p of parts) p.f();
  construct();
  return Q;
};

// a pose helper: pose of clip at local time with options, plus facing-aware yaw for a desired turn
// turn: 0 = facing camera, +PI/2 = facing screen right, PI = back to camera
P.yawFor = (clip, t0, turn)=> Math.PI/2 - window.MC.facing(clip,t0) - turn;

// hand position (screen) helper from a projected Q
P.handPt = (Q,sd)=>{ const a=Q[sd+'radius'], b=Q[sd+'tipF']; return [(a[0]+b[0])/2,(a[1]+b[1])/2, Math.atan2(b[1]-a[1],b[0]-a[0])]; };
})();
