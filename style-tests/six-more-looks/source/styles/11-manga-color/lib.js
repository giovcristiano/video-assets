// MANGA TRAINING ARC: ink, screentone, lettering and FX library (pure drawing helpers)
(function(){
const L = window.L = {};
const TAU = Math.PI*2, PI = Math.PI;
L.RED = '#e8212e'; L.INK = '#17111f'; L.PAPER = '#fbf6ec'; L.DEF='#fff'; L.SHADE='rgba(88,52,150,.34)'; L.YEL='#ffd83a';
L.F_SFX = '"Bangers", Impact, sans-serif';
L.F_TTL = '"Dela Gothic One", Impact, sans-serif';
L.F_TXT = '"Comic Neue", "Comic Sans MS", sans-serif';

const hash = n => { const x = Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };
L.hash = hash;
L.rng = seed => { let s=(seed>>>0)||1; return ()=>{ s|=0; s=s+0x6D2B79F5|0; let r=Math.imul(s^s>>>15,1|s); r=r+Math.imul(r^r>>>7,61|r)^r; return((r^r>>>14)>>>0)/4294967296; }; };
L.clamp = (x,a=0,b=1)=>Math.max(a,Math.min(b,x));
L.lerp = (a,b,f)=>a+(b-a)*f;
L.seg = (t,a,b)=>L.clamp((t-a)/(b-a));
L.eo = x=>1-Math.pow(1-x,3);
L.eio = x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
L.back = x=>{const c=1.9,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
L.pop = (t,t0,d=.3)=>t<t0?0:L.back(L.seg(t,t0,t0+d));
L.step = (t,fps=12)=>Math.floor(t*fps)/fps;          // "on twos/threes" timing for flicker
L.wob = (t,f=1,s=0)=>Math.sin(t*f*TAU+s);

// ---------- curves ----------
L.spline = (P, closed=false, seg=7)=>{
  const out=[], n=P.length; if(n<2) return P.slice();
  const g=i=>closed?P[((i%n)+n)%n]:P[Math.max(0,Math.min(n-1,i))];
  const last=closed?n:n-1;
  for(let i=0;i<last;i++){
    const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
    for(let k=0;k<seg;k++){
      const t=k/seg,t2=t*t,t3=t2*t;
      out.push([
        .5*(2*p1[0]+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
        .5*(2*p1[1]+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]);
    }
  }
  if(!closed) out.push(P[n-1].slice());
  return out;
};

// tapered brush stroke along control points
L.stroke = (ctx, P, w, o={})=>{
  const pts = o.raw ? P : L.spline(P,false,o.seg||7);
  const n=pts.length; if(n<2) return;
  const cl=[0]; for(let i=1;i<n;i++) cl[i]=cl[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  const tot=cl[n-1]||1, a=o.a??.3, b=o.b??.3, mn=o.min??0;
  const Lf=[],Rt=[];
  for(let i=0;i<n;i++){
    const s=cl[i]/tot; let f=1;
    if(a>0&&s<a) f=Math.pow(Math.sin(s/a*PI/2),.65);
    if(b>0&&s>1-b) f=Math.min(f,Math.pow(Math.sin((1-s)/b*PI/2),.65));
    f=mn+(1-mn)*f; if(o.prof) f*=o.prof(s);
    const p0=pts[Math.max(0,i-1)], p1=pts[Math.min(n-1,i+1)];
    let tx=p1[0]-p0[0], ty=p1[1]-p0[1]; const d=Math.hypot(tx,ty)||1; tx/=d; ty/=d;
    const hw=w*f/2;
    Lf.push([pts[i][0]-ty*hw, pts[i][1]+tx*hw]); Rt.push([pts[i][0]+ty*hw, pts[i][1]-tx*hw]);
  }
  ctx.beginPath(); ctx.moveTo(Lf[0][0],Lf[0][1]);
  for(let i=1;i<n;i++) ctx.lineTo(Lf[i][0],Lf[i][1]);
  for(let i=n-1;i>=0;i--) ctx.lineTo(Rt[i][0],Rt[i][1]);
  ctx.closePath(); ctx.fillStyle=o.col||L.INK; ctx.fill();
};

// path from dense closed polygon
L.poly = (ctx, pts)=>{ ctx.beginPath(); ctx.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0],pts[i][1]); ctx.closePath(); };

// brush-weighted outline of a closed shape (heavier on the shadow side, lower-right)
L.outline = (ctx, pts, w, o={})=>{
  const n=pts.length; if(n<3) return;
  let A=0; for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n]; A+=p[0]*q[1]-q[0]*p[1];}
  const sg = A>0?1:-1;
  const lx=o.lx??.45, ly=o.ly??.89, out=[], inn=[];
  for(let i=0;i<n;i++){
    const p0=pts[(i-1+n)%n], p1=pts[(i+1)%n];
    let tx=p1[0]-p0[0], ty=p1[1]-p0[1]; const d=Math.hypot(tx,ty)||1; tx/=d; ty/=d;
    const nx=ty*sg, ny=-tx*sg;
    const dd=Math.max(0,nx*lx+ny*ly);
    const ww=w*(.42+1.05*dd)*(1+(hash(i*3.1+(o.seed||0))-.5)*.18);
    out.push([pts[i][0]+nx*ww*.62, pts[i][1]+ny*ww*.62]);
    inn.push([pts[i][0]-nx*ww*.38, pts[i][1]-ny*ww*.38]);
  }
  ctx.beginPath(); ctx.moveTo(out[0][0],out[0][1]); for(let i=1;i<n;i++) ctx.lineTo(out[i][0],out[i][1]); ctx.closePath();
  ctx.moveTo(inn[n-1][0],inn[n-1][1]); for(let i=n-2;i>=0;i--) ctx.lineTo(inn[i][0],inn[i][1]); ctx.closePath();
  ctx.fillStyle=o.col||L.INK; ctx.fill();
};

// filled inked shape. ctrl: control points (closed spline) or dense if o.raw
L.shape = (ctx, ctrl, w, o={})=>{
  const pts = o.raw?ctrl:L.spline(ctrl,true,o.seg||6);
  if(o.fill!==null){ L.poly(ctx,pts); ctx.fillStyle=o.fill||L.DEF; ctx.fill(); }
  if(o.tone){ // shadow tone on lower-right: shape minus a copy shifted to upper-left
    ctx.save(); L.poly(ctx,pts); ctx.clip(); ctx.beginPath(); ctx.rect(-1e5,-1e5,2e5,2e5);
    const dx=o.tox??-w*5, dy=o.toy??-w*3; ctx.moveTo(pts[0][0]+dx,pts[0][1]+dy); for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0]+dx,pts[i][1]+dy); ctx.closePath();
    ctx.globalCompositeOperation='multiply'; ctx.fillStyle=o.sh||L.SHADE; ctx.fill('evenodd');
    ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=.14; ctx.fillStyle=L.tone(ctx,.5); ctx.fill('evenodd'); ctx.restore();
  }
  if(w>0) L.outline(ctx,pts,w,o);
  return pts;
};
L.bbox = pts=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of pts){if(p[0]<a)a=p[0];if(p[1]<b)b=p[1];if(p[0]>c)c=p[0];if(p[1]>d)d=p[1];}return[a,b,c,d];};

// capsule-ish limb outline between A and B (radii rA,rB, bulge on one side)
L.limbPts = (A,B,rA,rB,bulge=0,bside=1,N=9)=>{
  const dx=B[0]-A[0], dy=B[1]-A[1], len=Math.hypot(dx,dy)||1, ux=dx/len, uy=dy/len, nx=-uy, ny=ux;
  const l=[], r=[];
  for(let i=0;i<=N;i++){ const s=i/N; const rad=L.lerp(rA,rB,s); const bl=bulge*Math.sin(PI*Math.min(1,s*1.15));
    const cx=A[0]+dx*s, cy=A[1]+dy*s;
    const rl=rad+(bside>0?bl:bl*.35), rr=rad+(bside>0?bl*.35:bl);
    l.push([cx+nx*rl, cy+ny*rl]); r.push([cx-nx*rr, cy-ny*rr]); }
  const out=[...l];
  const a0=Math.atan2(ny,nx);
  for(let k=1;k<6;k++){ const a=a0-PI*k/6; out.push([B[0]+Math.cos(a)*rB, B[1]+Math.sin(a)*rB]); }
  for(let i=N;i>=0;i--) out.push(r[i]);
  for(let k=1;k<6;k++){ const a=a0+PI-PI*k/6; out.push([A[0]+Math.cos(a)*rA, A[1]+Math.sin(a)*rA]); }
  return out;
};

// ---------- screentone ----------
const TONES={}; let toneLv=[];
L.setupTones = ()=>{
  const levels=[.08,.15,.25,.35,.5,.65,.8];
  const S=15; // device px tile; dots at corners + centre = 45deg lattice, ~8 design px pitch
  for(const lv of levels){
    const c=document.createElement('canvas'); c.width=c.height=S; const g=c.getContext('2d');
    const cell=S*S/2; // area per dot
    const pts=[[0,0],[S,0],[0,S],[S,S],[S/2,S/2]];
    if(lv<=.55){ g.fillStyle='#000'; const r=Math.sqrt(lv*cell/PI); pts.forEach(p=>{g.beginPath(); g.arc(p[0],p[1],r,0,TAU); g.fill();}); }
    else { g.fillStyle='#000'; g.fillRect(0,0,S,S); g.fillStyle='#fff'; const r=Math.sqrt((1-lv)*cell/PI); pts.forEach(p=>{g.beginPath(); g.arc(p[0],p[1],r,0,TAU); g.fill();}); }
    TONES[lv]={c, pat:null};
  }
  { const S2=10,c=document.createElement('canvas'); c.width=c.height=S2; const g=c.getContext('2d');
    g.fillStyle='#000'; g.fillRect(0,0,S2,S2*.32); TONES.hatch={c,pat:null}; }
  toneLv=levels;
};
const IDM=new DOMMatrix();
L.tone = (ctx, lv)=>{
  let key=lv;
  if(lv!=='hatch'){ let best=toneLv[0]; for(const l of toneLv) if(Math.abs(l-lv)<Math.abs(best-lv)) best=l; key=best; }
  const T=TONES[key]; if(!T.pat) T.pat=ctx.createPattern(T.c,'repeat');
  const m=ctx.getTransform(); const B=(ctx.canvas.width||2560)/1920; const hk=Math.hypot(m.a,m.b)||B;
  const sc=.75*B/hk; T.pat.setTransform(new DOMMatrix([sc,0,0,sc,0,0]));
  return T.pat;
};
L.toneRect = (ctx,lv,x,y,w,h,rot)=>{ ctx.fillStyle=L.tone(ctx,lv,rot); ctx.fillRect(x,y,w,h); };

// gradient screentone canvases (2560x1440 device px, dots by level fn)
L.gradTone = (fn, sp=12)=>{
  const W=2560,Hh=1440,c=document.createElement('canvas'); c.width=W; c.height=Hh; const g=c.getContext('2d');
  g.fillStyle='#000';
  const s2=sp/Math.SQRT2;
  for(let j=-2;j*s2<Hh+sp;j++){ for(let i=-2;i*sp<W+sp;i++){
    const x=i*sp+(j%2?sp/2:0), y=j*s2; const lv=L.clamp(fn(x/W,y/Hh)); if(lv<.03) continue;
    const r=sp*Math.sqrt(Math.min(lv,.7)/PI)*.9;
    g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } }
  return c;
};

// paper grain
L.grain = ()=>{
  const c=document.createElement('canvas'); c.width=1280; c.height=720; const g=c.getContext('2d');
  const id=g.createImageData(1280,720), r=L.rng(7);
  for(let i=0;i<id.data.length;i+=4){ const v=r(); const a = v<.035? 40+r()*50 : (v>.997? 90:0); id.data[i]=id.data[i+1]=id.data[i+2]=20; id.data[i+3]=a; }
  g.putImageData(id,0,0); return c;
};

// ---------- FX ----------
// focus lines (concentration lines) converging to (cx,cy)
L.focus = (ctx,cx,cy,rx,ry,n,seed,o={})=>{
  const r=L.rng(seed), R=o.R||2600; ctx.beginPath();
  for(let i=0;i<n;i++){
    const a=(i+r()*.9)/n*TAU, ri=.8+r()*.75, hw=(o.w||.006)*(.4+r()*1.6);
    const tx=cx+Math.cos(a)*rx*ri, ty=cy+Math.sin(a)*ry*ri;
    ctx.moveTo(cx+Math.cos(a-hw)*R, cy+Math.sin(a-hw)*R); ctx.lineTo(tx,ty); ctx.lineTo(cx+Math.cos(a+hw)*R, cy+Math.sin(a+hw)*R);
  }
  ctx.fillStyle=o.col||L.INK; ctx.fill();
};
// parallel speed lines over a rect, moving along angle
L.speed = (ctx,x,y,w,h,ang,n,seed,t,o={})=>{
  const r=L.rng(seed); ctx.save(); ctx.translate(x+w/2,y+h/2); ctx.rotate(ang);
  const D=Math.hypot(w,h); ctx.beginPath();
  for(let i=0;i<n;i++){
    const yy=(r()-.5)*D, len=(o.len||500)*(.4+r()), th=(o.th||5)*(.3+r()), sp=(o.sp||2200)*(.6+r()*.8);
    let xx=((r()*D*2 - t*sp)%(D*2)+D*2)%(D*2)-D;
    if(o.gap && Math.abs(yy)<o.gap*(.7+r()*.5)) continue;
    ctx.moveTo(xx,yy); ctx.lineTo(xx+len*.5,yy-th/2); ctx.lineTo(xx+len,yy); ctx.lineTo(xx+len*.5,yy+th/2); ctx.closePath();
  }
  ctx.fillStyle=o.col||L.INK; ctx.fill(); ctx.restore();
};
// starburst flash / sparkle
L.spark = (ctx,x,y,s,rot=0,col='#fff',ink=true)=>{
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
  const pts=[]; for(let i=0;i<8;i++){ const a=i/8*TAU; const r=i%2?s*.16:s*(i%4?0.55:1); pts.push([Math.cos(a)*r,Math.sin(a)*r]); }
  ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath();
  if(ink){ ctx.lineWidth=Math.max(2,s*.07); ctx.strokeStyle=L.INK; ctx.lineJoin='miter'; ctx.stroke(); }
  ctx.fillStyle=col; ctx.fill(); ctx.restore();
};
// jagged aura flame outline around an ellipse
L.aura = (ctx,cx,cy,rx,ry,t,o={})=>{
  const n=o.n||26, pts=[];
  for(let i=0;i<n*2;i++){ const a=i/(n*2)*TAU - PI/2; const up=Math.max(0,-Math.sin(a));
    const flick=Math.sin(t*11+i*1.7)*.07+Math.sin(t*17+i*.9)*.05;
    const k=i%2? .84+flick : 1.08+up*.5+flick*2+hash(i+Math.floor(t*12))*.12;
    pts.push([cx+Math.cos(a)*rx*k, cy+Math.sin(a)*ry*k - up*up*ry*.35*(i%2?0:1)]); }
  ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath();
  if(o.fill){ ctx.fillStyle=o.fill; ctx.fill(); }
  ctx.lineJoin='round'; ctx.lineWidth=o.lw||6; ctx.strokeStyle=o.col||'#fff'; ctx.stroke();
};
// invert everything drawn so far (impact frame)
L.invert = ctx=>{ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='difference'; ctx.fillStyle='#fff'; ctx.fillRect(0,0,99999,99999); ctx.restore(); };

// sweat drop
L.drop = (ctx,x,y,s,rot=0)=>{
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
  const P=[[0,-s*1.25],[s*.45,-s*.25],[s*.62,s*.28],[0,s*.7],[-s*.62,s*.28],[-s*.45,-s*.25]];
  L.shape(ctx,P,Math.max(2,s*.16),{fill:'#9fe2ff'});
  L.stroke(ctx,[[-s*.3,s*.05],[-s*.22,s*.35],[0,s*.48]],s*.13,{a:.3,b:.3,col:'#fff'});
  ctx.restore();
};

// ---------- lettering ----------
// SFX: staggered pop-in letters, black fill with white + black outlines
L.sfx = (ctx,str,x,y,size,rot,t,t0,o={})=>{
  if(t<t0) return; const t1=o.t1??1e9; if(t>t1+.25) return;
  const out=o.t1!=null?L.seg(t,t1,t1+.25):0;
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.font=`${size}px ${L.F_SFX}`;
  const chars=[...str], grow=o.grow||0, ws=chars.map((c,i)=>{ctx.font=`${size*(1+i*grow)}px ${L.F_SFX}`;return ctx.measureText(c).width*.92;});
  const tw=ws.reduce((a,b)=>a+b,0); let cx=o.align==='left'?0:-tw/2;
  ctx.textAlign='center'; ctx.textBaseline='alphabetic'; ctx.lineJoin='round';
  const sh=t-t0<.3? (1-(t-t0)/.3)*size*.05 : 0;
  chars.forEach((c,i)=>{
    const s=size*(1+i*grow), ti=t0+i*(o.stag??.035), p=L.pop(t,ti,.22)*(1-out);
    if(p<=0){ cx+=ws[i]; return; }
    ctx.save(); ctx.translate(cx+ws[i]/2+ (hash(i+t*60)-.5)*sh, s*.35+(hash(i*7.3)-.5)*s*(o.jy??.18) + (hash(i+t*50+3)-.5)*sh + (o.arc?Math.sin(i/(chars.length-1||1)*PI)*-o.arc:0));
    ctx.rotate((hash(i*3.7+1)-.5)*(o.jr??.25)); ctx.scale(p,p);
    ctx.font=`${s}px ${L.F_SFX}`;
    if(o.white){ ctx.lineWidth=s*.22; ctx.strokeStyle=L.INK; ctx.strokeText(c,0,0); ctx.fillStyle=o.fill||'#fff'; ctx.fillText(c,0,0); }
    else { ctx.lineWidth=s*.34; ctx.strokeStyle=L.INK; ctx.strokeText(c,0,0); ctx.lineWidth=s*.2; ctx.strokeStyle='#fff'; ctx.strokeText(c,0,0); ctx.fillStyle=o.fill||L.YEL; ctx.fillText(c,0,0); ctx.lineWidth=s*.04; ctx.strokeStyle=L.INK; ctx.strokeText(c,0,0); }
    ctx.restore(); cx+=ws[i];
  });
  ctx.restore();
};
// narration caption box (black box, white heavy text) slides in
L.cap = (ctx,str,x,y,size,t,t0,o={})=>{
  if(t<t0) return; const t1=o.t1??1e9; if(t>t1+.2) return;
  const k=L.eo(L.seg(t,t0,t0+.22)), out=o.t1!=null?L.eio(L.seg(t,t1,t1+.2)):0;
  ctx.save(); ctx.font=`${size}px ${L.F_TTL}`; const w=ctx.measureText(str).width, pad=size*.38, h=size*1.32;
  const ax = o.align==='right'?-w-pad*2: o.align==='center'?-(w+pad*2)/2:0;
  ctx.translate(x+(1-k)*(o.dx??-120)+out*(o.dx??-120)*-1, y); ctx.rotate(o.rot||0);
  ctx.globalAlpha=Math.min(1,k*1.5)*(1-out);
  ctx.fillStyle=o.inv?'#fff':(o.red?L.RED:L.INK);
  ctx.beginPath(); ctx.moveTo(ax-6,-h/2); ctx.lineTo(ax+w+pad*2+8,-h/2-3); ctx.lineTo(ax+w+pad*2+2,h/2+4); ctx.lineTo(ax,h/2); ctx.closePath(); ctx.fill();
  ctx.lineWidth=5; ctx.strokeStyle=L.INK; if(o.inv||o.red) ctx.stroke();
  ctx.fillStyle=o.inv?L.INK:'#fff'; ctx.textBaseline='middle'; ctx.textAlign='left';
  ctx.fillText(str, ax+pad, size*.04);
  ctx.restore();
};
// big title word: heavy outlined text with optional red fill and slam scale
L.title = (ctx,str,x,y,size,t,t0,o={})=>{
  if(t<t0) return; const t1=o.t1??1e9; if(t>t1+.2) return;
  const out=o.t1!=null?L.seg(t,t1,t1+.2):0;
  const k=L.seg(t,t0,t0+(o.d||.18)); const sc=(o.slam? L.lerp(2.4,1,L.eo(k)) : L.back(k))*(1+out*.3);
  ctx.save(); ctx.translate(x,y); ctx.rotate(o.rot||0); ctx.scale(sc*(o.sx||1),sc); ctx.globalAlpha=Math.min(1,k*2)*(1-out);
  ctx.font=`${size}px ${o.font||L.F_TTL}`; ctx.textAlign=o.align||'center'; ctx.textBaseline='middle'; ctx.lineJoin='round';
  if(o.shadow!==false){ ctx.fillStyle=L.INK; ctx.fillText(str,size*.06,size*.07); }
  ctx.lineWidth=size*(o.ow??.28); ctx.strokeStyle=o.outer||'#fff'; ctx.strokeText(str,0,0);
  ctx.lineWidth=size*(o.iw??.14); ctx.strokeStyle=o.inner||L.INK; ctx.strokeText(str,0,0);
  ctx.fillStyle=o.fill||L.YEL; ctx.fillText(str,0,0);
  ctx.save(); ctx.beginPath(); ctx.rect(-4000,-size*.62,8000,size*.5); ctx.clip(); ctx.globalAlpha*=.35; ctx.fillStyle='#fff'; ctx.fillText(str,0,0); ctx.restore();
  ctx.restore();
};
// speech bubble (round or spiky) with tail, text inside
L.bubble = (ctx,x,y,w,h,tx,ty,str,size,t,t0,o={})=>{
  if(t<t0) return; const t1=o.t1??1e9; if(t>t1+.15) return;
  const k=L.pop(t,t0,.25)*(1-L.seg(t,t1,t1+.15));
  ctx.save(); ctx.translate(x,y); ctx.scale(k,k);
  const pts=[]; const n=o.spiky?22:28;
  for(let i=0;i<n;i++){ const a=i/n*TAU; const sp=o.spiky?(i%2?.78:1.08+hash(i)*.12):1;
    pts.push([Math.cos(a)*w/2*sp, Math.sin(a)*h/2*sp]); }
  // tail
  const ta=Math.atan2(ty-y,tx-x); let best=0,bd=1e9; pts.forEach((p,i)=>{const d=Math.abs(((Math.atan2(p[1],p[0])-ta+PI*3)%TAU)-PI); if(d<bd){bd=d;best=i;}});
  const tail=[tx-x,ty-y];
  const dense=o.spiky?pts:L.spline(pts,true,3);
  // insert tail into dense polygon
  let bi=0,bdd=1e9; dense.forEach((p,i)=>{const d=Math.abs(((Math.atan2(p[1],p[0])-ta+PI*3)%TAU)-PI); if(d<bdd){bdd=d;bi=i;}});
  const m=dense.length, tw=Math.max(2,Math.round(m*.035));
  const poly=[]; for(let i=0;i<m;i++){ const d=((i-bi)%m+m)%m; if(d===0){ poly.push(tail); } else if(d<=tw||d>=m-tw) continue; else poly.push(dense[i]); }
  L.poly(ctx,poly); ctx.fillStyle=o.fill||'#fff'; ctx.fill();
  L.outline(ctx,poly,o.lw||7,{lx:0,ly:0});
  ctx.fillStyle=o.col||L.INK; ctx.font=`${o.font||'700'} ${size}px ${o.ff||L.F_TXT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
  const lines=str.split('\n'); lines.forEach((ln,i)=>ctx.fillText(ln,0,(i-(lines.length-1)/2)*size*1.05+size*.04));
  ctx.restore();
};

// ---------- panels ----------
// draw panel: clip to poly, run fn, then ink border. poly in current coords
L.panel = (ctx, poly, fn, o={})=>{
  ctx.save(); L.poly(ctx,poly); if(o.gutter!==false){ ctx.lineWidth=(o.gw||26); ctx.strokeStyle=o.gcol||L.PAPER; ctx.lineJoin='miter'; ctx.stroke(); }
  ctx.clip(); ctx.fillStyle=o.bg||'#fff'; ctx.fill();
  fn(ctx);
  ctx.restore();
  ctx.save(); L.poly(ctx,poly); ctx.lineWidth=o.bw||7; ctx.strokeStyle=L.INK; ctx.lineJoin='miter'; ctx.stroke(); ctx.restore();
};
L.lerpPoly = (A,B,f)=>A.map((p,i)=>[L.lerp(p[0],B[i][0],f),L.lerp(p[1],B[i][1],f)]);
L.offPoly = (A,dx,dy)=>A.map(p=>[p[0]+dx,p[1]+dy]);
L.rect = (x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];

// ---------- shatter ----------
let SHARDS=null;
L.setupShards = ()=>{
  const r=L.rng(99), cx=960, cy=540, rings=[0,150,360,640,1000,1500], NA=12;
  const ang=[]; for(let j=0;j<NA;j++) ang.push((j+r()*.7)/NA*TAU);
  const P=rings.map((R,ri)=>ang.map(a=>{const rr=R*(ri?(.8+r()*.45):0); const aa=a+(r()-.5)*.18; return [cx+Math.cos(aa)*rr, cy+Math.sin(aa)*rr];}));
  SHARDS=[];
  for(let ri=0;ri<rings.length-1;ri++) for(let j=0;j<NA;j++){
    const a=P[ri][j], b=P[ri][(j+1)%NA], c=P[ri+1][(j+1)%NA], d=P[ri+1][j];
    if(ri===0) SHARDS.push([a,c,d]); else if(r()<.5&&ri>1){ SHARDS.push([a,b,c]); SHARDS.push([a,c,d]); } else SHARDS.push([a,b,c,d]);
  }
  SHARDS.forEach((s,i)=>{ const c=s.reduce((m,p)=>[m[0]+p[0]/s.length,m[1]+p[1]/s.length],[0,0]); s.c=c; s.r1=r(); s.r2=r(); s.r3=r(); });
};
// draw source (fn) shattering with progress k (0..1). origin offset shifts the center of breakage.
L.SCR=null;
L.shatter = (ctx, srcFn, k, o={})=>{
  const CWd=ctx.canvas.width, CHd=ctx.canvas.height, K=CWd/1920;
  if(!L.SCR||L.SCR.width!==CWd){ L.SCR=document.createElement('canvas'); L.SCR.width=CWd; L.SCR.height=CHd; }
  const S=L.SCR, g=S.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.clearRect(0,0,CWd,CHd);
  g.setTransform(K,0,0,K,0,0); g.save(); srcFn(g); g.restore();
  const ox=(o.cx??960)-960, oy=(o.cy??540)-540, grav=o.grav??1;
  for(const s of SHARDS){
    const c=[s.c[0]+ox,s.c[1]+oy];
    const dx=c[0]-(o.cx??960), dy=c[1]-(o.cy??540), dl=Math.hypot(dx,dy)||1;
    const sp=(o.fall? 60 : 500+s.r1*700)*(o.power??1);
    const kk=Math.max(0,k-(o.fall? s.r2*.35 + (1-c[1]/1080)*.25 :0));
    const mx=dx/dl*sp*kk + (s.r2-.5)*80*kk, my=dy/dl*sp*kk + grav*1500*kk*kk;
    const rot=(s.r3-.5)*(o.fall?1.4:3.2)*kk, sc=1+(o.fall?0:.25*kk);
    if(c[1]+my>1500||Math.abs(c[0]+mx-960)>1700||c[1]+my<-600) continue;
    ctx.save(); ctx.translate(c[0]+mx,c[1]+my); ctx.rotate(rot); ctx.scale(sc,sc); ctx.translate(-c[0],-c[1]);
    ctx.beginPath(); s.forEach((p,i)=>{const q=[p[0]+ox,p[1]+oy]; i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath();
    ctx.save(); ctx.clip();
    const bb=L.bbox(s.map(p=>[p[0]+ox,p[1]+oy])); const x0=Math.max(0,bb[0]-2),y0=Math.max(0,bb[1]-2),x1=Math.min(1920,bb[2]+2),y1=Math.min(1080,bb[3]+2);
    if(x1>x0&&y1>y0) ctx.drawImage(S,x0*K,y0*K,(x1-x0)*K,(y1-y0)*K,x0,y0,x1-x0,y1-y0); ctx.restore();
    if(kk<.35){ ctx.globalAlpha=1-kk/.35; ctx.lineWidth=2.5; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.globalAlpha=1; }
    ctx.restore();
  }
};
// crack lines overlay before shattering
L.cracks = (ctx, k, o={})=>{
  if(k<=0) return; const cx=o.cx??960, cy=o.cy??540;
  ctx.save(); ctx.lineCap='round';
  for(const s of SHARDS){ ctx.beginPath(); s.forEach((p,i)=>{const q=[p[0]+cx-960,p[1]+cy-540]; i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}); ctx.closePath();
    ctx.globalAlpha=Math.min(1,k*1.5); ctx.lineWidth=7; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.lineWidth=2.5; ctx.strokeStyle=L.INK; ctx.stroke(); }
  ctx.restore();
};
})();
