// Paper cut-out toolkit: procedural paper textures, scissor-cut / torn shapes, drop shadows,
// brass split pins and cut-paper lettering. Everything deterministic.
(function(){
const SC = 2560/1920;
const G = { zm:1, fr:0, t:0 };            // per-frame globals (reset at the top of every draw)
const PC = new Map();
const P = (k, fn) => { let p = PC.get(k); if (!p) { p = fn(); PC.set(k, p); } return p; };
const FONT = '"Bowlby One"', HAND = '"Caveat Brush"';
const R = {};                             // textures

// ---------- geometry ----------
function rectPts(x,y,w,h){ return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]]; }
function ellPts(cx,cy,rx,ry,n,a0=0,a1=Math.PI*2,closedArc=true){
  n = n || Math.max(14, Math.round((rx+ry)*Math.PI/7));
  const p=[]; const full = Math.abs(a1-a0)>=Math.PI*2-1e-6;
  const m = full? n : n+1;
  for(let i=0;i<m;i++){ const a=a0+(a1-a0)*i/n; p.push([cx+Math.cos(a)*rx, cy+Math.sin(a)*ry]); }
  return p;
}
function rrPts(x,y,w,h,r){
  r=Math.min(r,w/2,h/2); const p=[]; const n=Math.max(3,Math.round(r/5));
  const c=[[x+w-r,y+r,-Math.PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,Math.PI/2],[x+r,y+r,Math.PI]];
  for(const [cx,cy,a0] of c) for(let i=0;i<=n;i++){ const a=a0+Math.PI/2*i/n; p.push([cx+Math.cos(a)*r, cy+Math.sin(a)*r]); }
  return p;
}
// limb capsule from (0,0) to (0,len)
function capPts(len,w0,w1){
  const p=[], r0=w0/2, r1=w1/2, n0=Math.max(6,Math.round(r0/3)), n1=Math.max(6,Math.round(r1/3));
  for(let i=0;i<=n0;i++){ const a=Math.PI+Math.PI*i/n0; p.push([Math.cos(a)*r0, Math.sin(a)*r0]); }
  for(let i=0;i<=n1;i++){ const a=Math.PI*i/n1; p.push([Math.cos(a)*r1, len+Math.sin(a)*r1]); }
  return p;
}
// thick arc strip
function stripPts(rx,ry,a0,a1,th,n=18){
  const p=[];
  for(let i=0;i<=n;i++){ const a=a0+(a1-a0)*i/n; p.push([Math.cos(a)*rx, Math.sin(a)*ry]); }
  for(let i=n;i>=0;i--){ const a=a0+(a1-a0)*i/n; p.push([Math.cos(a)*(rx-th), Math.sin(a)*(ry-th)]); }
  return p;
}
function polyPath(path, pts){ path.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length;i++) path.lineTo(pts[i][0],pts[i][1]); path.closePath(); }
function densify(pts,step){
  const out=[], n=pts.length;
  for(let i=0;i<n;i++){ const a=pts[i], b=pts[(i+1)%n]; const L=Math.hypot(b[0]-a[0],b[1]-a[1]); const k=Math.max(1,Math.ceil(L/step));
    for(let j=0;j<k;j++) out.push([a[0]+(b[0]-a[0])*j/k, a[1]+(b[1]-a[1])*j/k]); }
  return out;
}
function area(p){ let s=0; for(let i=0;i<p.length;i++){ const a=p[i], b=p[(i+1)%p.length]; s+=a[0]*b[1]-b[0]*a[1]; } return s/2; }
function offsetPts(d, offs){
  const n=d.length, sg=area(d)>0?1:-1, out=[];
  for(let i=0;i<n;i++){ const a=d[(i-1+n)%n], b=d[(i+1)%n]; let tx=b[0]-a[0], ty=b[1]-a[1]; const l=Math.hypot(tx,ty)||1; tx/=l; ty/=l;
    out.push([d[i][0]+sg*ty*offs[i], d[i][1]-sg*tx*offs[i]]); }
  return out;
}
// build a paper piece outline. torn: ragged edge + white fibrous core showing around it.
function shape(pts, seed, o={}){
  const torn=!!o.torn, step=o.step||(torn?5:16), amp=o.amp!=null?o.amp:(torn?2.0:0.8);
  const d=densify(pts,step), r=H.rng(seed*9973+17), n=d.length, offs=[], offc=[];
  let w=0;
  for(let i=0;i<n;i++){ w+=(r()-.5)*.7; w*=.8; offs.push(amp*((r()-.5)*1.1+w)); }
  const p=new Path2D(); polyPath(p, offsetPts(d,offs));
  let c=null;
  if(torn){ const core=o.core!=null?o.core:2.4;
    for(let i=0;i<n;i++){ const sp=r()<.14? r()*3.2:0; offc.push(offs[i]+core*(.35+r()*.9)+sp); }
    c=new Path2D(); polyPath(c, offsetPts(d,offc)); }
  return {p,c};
}
const S = (key, ptsFn, seed, o) => P(key, ()=>shape(ptsFn(), seed, o));

// ---------- textures ----------
function fibreTex(size, seed, k=1){
  const c=H.canvas(size,size), g=c.getContext('2d'), r=H.rng(seed);
  const wrap=fn=>{ for(const dx of [-size,0,size]) for(const dy of [-size,0,size]){ g.save(); g.translate(dx,dy); fn(); g.restore(); } };
  for(let i=0;i<90;i++){ const x=r()*size,y=r()*size,rad=12+r()*70,lt=r()<.5,a=(.025+.05*r())*k;
    wrap(()=>{ const gr=g.createRadialGradient(x,y,0,x,y,rad); gr.addColorStop(0,lt?`rgba(255,253,240,${a})`:`rgba(60,34,10,${a})`); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(x-rad,y-rad,2*rad,2*rad); }); }
  g.lineCap='round';
  for(let i=0;i<2200;i++){ const x=r()*size,y=r()*size,L=3+r()*15,a0=r()*Math.PI*2,cv=(r()-.5),lt=r()<.58,al=(.05+.14*r())*k,lw=.45+r()*.7;
    const ex=x+Math.cos(a0)*L, ey=y+Math.sin(a0)*L, mx=(x+ex)/2-Math.sin(a0)*cv*L*.3, my=(y+ey)/2+Math.cos(a0)*cv*L*.3;
    wrap(()=>{ g.strokeStyle=lt?`rgba(255,255,250,${al})`:`rgba(45,26,8,${al*.75})`; g.lineWidth=lw; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(mx,my,ex,ey); g.stroke(); }); }
  for(let i=0;i<900;i++){ const x=r()*size,y=r()*size,rd=.35+r()*1.1,lt=r()<.4,al=(.08+.2*r())*k;
    wrap(()=>{ g.fillStyle=lt?`rgba(255,255,250,${al})`:`rgba(40,22,6,${al})`; g.beginPath(); g.arc(x,y,rd,0,7); g.fill(); }); }
  return c;
}
function makeSheet(w,h,col,seed,o={}){
  const c=H.canvas(w,h), g=c.getContext('2d'), r=H.rng(seed);
  g.fillStyle=col; g.fillRect(0,0,w,h);
  // mottling
  for(let i=0;i<70;i++){ const x=r()*w,y=r()*h,rad=80+r()*300,lt=r()<.5,a=.03+.04*r();
    const gr=g.createRadialGradient(x,y,0,x,y,rad); gr.addColorStop(0,lt?`rgba(255,250,235,${a})`:`rgba(50,28,8,${a})`); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(x-rad,y-rad,2*rad,2*rad); }
  if(o.flutes){ for(let y=0;y<h;y+=o.flutes){ g.fillStyle='rgba(60,35,10,.035)'; g.fillRect(0,y,w,o.flutes*.45); } }
  const pat=g.createPattern(R.tex,'repeat'); g.fillStyle=pat; g.save(); g.scale(w/1920,w/1920); g.fillRect(0,0,1920,1920*h/w); g.restore();
  g.lineCap='round';
  const nf=o.fibres||7000;
  for(let i=0;i<nf;i++){ const x=r()*w,y=r()*h,L=(4+r()*22)*w/1920,a0=r()*Math.PI*2,lt=r()<.5,al=.04+.12*r();
    g.strokeStyle=lt?`rgba(255,250,235,${al})`:`rgba(40,22,5,${al})`; g.lineWidth=(.5+r()*.9)*w/1920; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a0)*L,y+Math.sin(a0)*L); g.stroke(); }
  if(o.specks){ for(let i=0;i<o.specks;i++){ const x=r()*w,y=r()*h; g.fillStyle=`rgba(${r()<.3?'250,240,220':'35,18,4'},${.15+.35*r()})`; g.beginPath(); g.arc(x,y,(.4+r()*1.6)*w/1920,0,7); g.fill(); } }
  return c;
}
function makeVignette(){
  const c=H.canvas(1920,1080), g=c.getContext('2d');
  let gr=g.createRadialGradient(820,430,200,960,540,1250); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(.6,'rgba(30,14,0,.10)'); gr.addColorStop(1,'rgba(25,10,0,.52)');
  g.fillStyle=gr; g.fillRect(0,0,1920,1080);
  gr=g.createRadialGradient(380,60,0,380,60,1100); gr.addColorStop(0,'rgba(255,236,200,.12)'); gr.addColorStop(1,'rgba(255,236,200,0)');
  g.fillStyle=gr; g.fillRect(0,0,1920,1080);
  return c;
}

// ---------- drawing ----------
const NOSHADOW='rgba(0,0,0,0)';
function shadow(ctx,d,o={}){
  if(d<=0){ ctx.shadowColor=NOSHADOW; return; }
  const z=G.zm*SC;
  ctx.shadowColor=`rgba(38,20,4,${o.sa!=null?o.sa:(.30+.05*d)})`;
  ctx.shadowBlur=(2.5+4.5*d)*z; ctx.shadowOffsetX=(1.2+2.6*d)*z*(o.sx!=null?o.sx:1); ctx.shadowOffsetY=(1.8+3.6*d)*z*(o.sy!=null?o.sy:1);
}
let patM=null;
function piece(ctx, sh, col, o={}){
  const d=o.d!=null?o.d:1;
  ctx.save();
  if(o.alpha!=null) ctx.globalAlpha=o.alpha;
  shadow(ctx,d,o);
  if(sh.c){ ctx.fillStyle=o.core||'#f7f1e1'; ctx.fill(sh.c); ctx.shadowColor=NOSHADOW; }
  ctx.fillStyle=col; ctx.fill(sh.p);
  ctx.shadowColor=NOSHADOW;
  if(o.tex!==false){
    const s=(o.seed||0);
    R.texP.setTransform(patM.translate((s*137)%512,(s*71)%512));
    ctx.globalAlpha=(o.alpha!=null?o.alpha:1)*(o.ta!=null?o.ta:1); ctx.fillStyle=R.texP; ctx.fill(sh.p);
  }
  if(o.edge!==false){ ctx.globalAlpha=o.alpha!=null?o.alpha:1; ctx.strokeStyle=o.edgeCol||'rgba(255,248,230,.28)'; ctx.lineWidth=o.lw||1.3; ctx.stroke(sh.p); }
  ctx.restore();
}
// convenience: cached piece by key
function pc(ctx,key,ptsFn,col,o={}){ piece(ctx, S(key,ptsFn,o.seed||key.length*7+3,o), col, o); }
// stop-motion placement jitter, deterministic per frame & piece
function jit(ctx,id,a=1){
  if(a<=0) return; const f=G.fr;
  const h1=H.hash(f*13.71+id*7.13), h2=H.hash(f*5.37+id*3.91+11.3), h3=H.hash(f*9.13+id*1.77+23.9);
  ctx.translate((h1-.5)*2.4*a,(h2-.5)*2.4*a); ctx.rotate((h3-.5)*.012*a);
}
function pin(ctx,x,y,r=7){
  ctx.save(); ctx.translate(x,y);
  const z=G.zm*SC; ctx.shadowColor='rgba(30,15,0,.55)'; ctx.shadowBlur=2.5*z; ctx.shadowOffsetX=1.2*z; ctx.shadowOffsetY=1.8*z;
  const g=ctx.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r); g.addColorStop(0,'#fff6cf'); g.addColorStop(.3,'#e6bd57'); g.addColorStop(.78,'#a8781d'); g.addColorStop(1,'#6a470c');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill(); ctx.shadowColor=NOSHADOW;
  ctx.strokeStyle='rgba(70,42,4,.75)'; ctx.lineWidth=Math.max(1,r*.18); ctx.beginPath(); ctx.moveTo(-r*.55,r*.12); ctx.lineTo(r*.55,-r*.12); ctx.stroke();
  ctx.restore();
}
// translucent vellum glow (cut-out light)
function glow(ctx, sh, col, a){
  ctx.save(); ctx.globalCompositeOperation='screen'; ctx.globalAlpha=a; ctx.fillStyle=col; ctx.fill(sh.p);
  R.texP.setTransform(patM); ctx.globalAlpha=a*.6; ctx.fillStyle=R.texP; ctx.fill(sh.p); ctx.restore();
}

// ---------- cut-paper letters ----------
const LS=new Map(); let MC=null; let CAP=0.72;
function letter(ch,px,col,back,font){
  font=font||FONT; const key=ch+'|'+px+'|'+col+'|'+back+'|'+font;
  let L=LS.get(key); if(L) return L;
  MC.font=`${px}px ${font}`; const m=MC.measureText(ch);
  const pad=Math.ceil(px*.2)+8, w=Math.ceil(m.width+pad*2), h=Math.ceil(px*1.35+pad*2);
  const c=H.canvas(Math.ceil(w*SC*1.15),Math.ceil(h*SC*1.15)), g=c.getContext('2d'); g.scale(SC*1.15,SC*1.15);
  g.font=`${px}px ${font}`; g.textBaseline='alphabetic'; const by=pad+px*1.0;
  if(back){ g.lineJoin='round'; g.lineWidth=px*.17; g.strokeStyle=back; g.strokeText(ch,pad,by); g.fillStyle=back; g.fillText(ch,pad,by);
    g.globalCompositeOperation='source-atop'; g.fillStyle=g.createPattern(R.tex,'repeat'); g.fillRect(0,0,w,h); g.globalCompositeOperation='source-over'; }
  g.fillStyle=col; g.fillText(ch,pad,by);
  g.globalCompositeOperation='source-atop';
  const pt=g.createPattern(R.tex2,'repeat'); pt.setTransform(new DOMMatrix().translate(px*3.1%300,px*1.7%300)); g.fillStyle=pt; g.fillRect(0,0,w,h);
  g.lineWidth=Math.max(1.2,px*.02); g.strokeStyle='rgba(255,252,240,.35)'; g.strokeText(ch,pad,by);
  g.globalCompositeOperation='source-over';
  L={c,w,h,pad,by,adv:m.width}; LS.set(key,L); return L;
}
// text laid out as individual cut letters that slide in one by one.
// o: t0 start, st stagger, dur, from ('up','down','left','right','drop','pop'), t1 exit time, back colour,
//    sp letter spacing (fraction of px), cols per-char colour array, align, id, wob (rest tilt amount), font
function cutText(ctx,t,str,x,y,px,col,o={}){
  const t0=o.t0!=null?o.t0:-9, st=o.st!=null?o.st:.045, dur=o.dur||.3, sp=(o.sp!=null?o.sp:.02)*px, id=o.id||(str.length*13+px);
  const font=o.font||FONT;
  MC.font=`${px}px ${font}`;
  const chars=[...str]; const adv=chars.map(ch=>MC.measureText(ch).width+sp); const tot=adv.reduce((a,b)=>a+b,0)-sp;
  let cx=o.align==='left'? x : o.align==='right'? x-tot : x-tot/2;
  const capH=px*(font===FONT?CAP:.62);
  const wob=o.wob!=null?o.wob:1;
  for(let i=0;i<chars.length;i++){
    const ch=chars[i], a=adv[i]; const mx=cx+a/2; cx+=a;
    if(ch===' ') continue;
    const ti=t0+i*st; if(t<ti) continue;
    const k=H.seg(t,ti,ti+dur);
    const e=o.from==='drop'? H.ease.bounce(k) : H.ease.back(k);
    const hr=H.hash(id*3.7+i*1.31), hy=H.hash(id*5.1+i*2.7);
    let dx=0, dy=0, rot=(hr-.5)*.13*wob, sc=1;
    const fr=o.from||'up';
    if(fr==='up'){ dy=(1-e)*px*1.6; rot+=(1-e)*(hr<.5?-.6:.6); }
    else if(fr==='down'){ dy=-(1-e)*px*1.6; rot+=(1-e)*(hr<.5?-.6:.6); }
    else if(fr==='left'){ dx=-(1-e)*px*2.2; rot+=(1-e)*-.5; }
    else if(fr==='right'){ dx=(1-e)*px*2.2; rot+=(1-e)*.5; }
    else if(fr==='drop'){ dy=-(1-e)*px*3; }
    else if(fr==='pop'){ sc=e; rot+=(1-e)*.8; }
    if(o.t1!=null){ const te=o.t1+i*st*.3; if(t>te){ const q=H.seg(t,te,te+.25); const qe=H.ease.in(q); dy-=qe*(y+px*2); rot+=qe*(hr-.5)*1.5; if(q>=1) continue; } }
    const L=letter(ch,px,o.cols?o.cols[i]||col:col,o.back,font);
    ctx.save(); ctx.translate(mx+dx, y+dy+(hy-.5)*px*.07*wob); ctx.rotate(rot); if(sc!==1) ctx.scale(sc,sc);
    jit(ctx,id+i*17,o.jit!=null?o.jit:.8);
    shadow(ctx,o.d!=null?o.d:1.2,{sa:.42});
    ctx.drawImage(L.c, -L.pad-L.adv/2, -L.by+capH/2, L.w, L.h);
    ctx.restore();
  }
  return tot;
}
function textW(str,px,o={}){ const font=o.font||FONT; MC.font=`${px}px ${font}`; const sp=(o.sp!=null?o.sp:.02)*px; return [...str].reduce((a,ch)=>a+MC.measureText(ch).width+sp,0)-sp; }

async function init(){
  MC=H.canvas(8,8).getContext('2d');
  R.tex=fibreTex(512,11,1); R.tex2=fibreTex(300,29,1.25);
  R.texP=MC.createPattern(R.tex,'repeat'); patM=new DOMMatrix();
  MC.font=`100px ${FONT}`; const mm=MC.measureText('H'); CAP=(mm.actualBoundingBoxAscent||72)/100;
  R.vig=makeVignette();
}
window.PAPER={SC,G,P,S,shape,piece,pc,jit,pin,glow,cutText,textW,letter,init,R,makeSheet,rectPts,ellPts,rrPts,capPts,stripPts,FONT,HAND,shadow};
})();
