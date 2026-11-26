// ILLUMINATED MANUSCRIPT engine: vellum, gold leaf, ink, borders, lettering, page turns.
(function(){
const PI=Math.PI, TAU=PI*2;
const M={};
window.M=M;
let H;
// palette (mineral pigments)
const C=M.C={
  ink:'#2a1b10', ink2:'#4a3220',
  lapis:'#2546a0', lapisD:'#16306f', lapisL:'#4a6fc4',
  verm:'#d23f24', vermD:'#9c2a17', vermL:'#ec6a48',
  green:'#3d8a49', greenD:'#255d31', greenL:'#69b06a',
  rose:'#d98a8a', roseD:'#b4625f',
  white:'#f7f1df', skin:'#f3dfc2', skinD:'#e0bf9a',
  ochre:'#b5762e', ochreD:'#7f4f1c', brown:'#7a4a2a', brownD:'#55321b',
  vel:'#eedfbc', velD:'#d9c49a', purple:'#7a3f78', purpleD:'#55284f',
  goldD:'#7a5414', gold:'#c99a2e', goldL:'#f2d77a',
};
M.FONT='"Grenze Gotisch"';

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

M.setup=function(h){
  H=h;
  // ---- vellum (design units, 1.25x oversize for camera moves) ----
  {const w=1200,hh=675,c=H.canvas(w,hh),x=c.getContext('2d'),im=x.createImageData(w,hh),d=im.data; // half-res; scaled up softly
   const n1=vnoise(w,hh,260,200,11),n2=vnoise(w,hh,40,40,12),n3=vnoise(w,hh,7,7,13),n4=vnoise(w,hh,90,14,14);
   for(let i=0,p=0;i<w*hh;i++,p+=4){const X=i%w,Y=(i/w)|0;const vx=(X/w-.5),vy=(Y/hh-.5);const e=Math.max(Math.abs(vx)*2,Math.abs(vy)*2);
     const edge=Math.pow(H.clamp((e-.72)/.28),2)*42;
     const v=(n1[i]-.5)*22+(n2[i]-.5)*12+(n3[i]-.5)*7+(n4[i]-.5)*6;
     d[p]=238+v-edge*.8;d[p+1]=223+v-edge*1.05;d[p+2]=186+v*1.15-edge*1.4;d[p+3]=255;}
   x.putImageData(im,0,0);
   // foxing spots & stains
   const r=H.rng(77);
   for(let i=0;i<60;i++){const X=r()*w,Y=r()*hh,R=1+r()*r()*9;const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(140,90,40,.30)');g.addColorStop(1,'rgba(140,90,40,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();}
   for(let i=0;i<6;i++){const X=r()*w,Y=r()*hh,R=40+r()*90;x.strokeStyle='rgba(150,105,55,.10)';x.lineWidth=2+r()*3;x.beginPath();x.ellipse(X,Y,R,R*(.7+r()*.3),r()*3,0,TAU);x.stroke();}
   // hair follicles of the calf skin
   x.fillStyle='rgba(110,75,40,.18)';for(let i=0;i<2200;i++){const X=r()*w,Y=r()*hh;x.fillRect(X,Y,.8,.8);}
   M.VEL=c;}
  // ---- paint/ink tooth overlay (multiply): grainy pigment absorption ----
  {const w=960,hh=540,c=H.canvas(w,hh),x=c.getContext('2d'),im=x.createImageData(w,hh),d=im.data;
   const a=vnoise(w,hh,1.6,1.6,21),b=vnoise(w,hh,9,9,22),e=vnoise(w,hh,60,60,23);
   for(let i=0,p=0;i<w*hh;i++,p+=4){const v=a[i]*.45+b[i]*.35+e[i]*.2;const k=255-H.clamp((v-.45)*1.6)*38;
     d[p]=k;d[p+1]=k*.985;d[p+2]=k*.95;d[p+3]=255;}
   x.putImageData(im,0,0);M.TOOTH=c;}
  // ---- flaking (lighten): tiny worn spots where paint chipped off ----
  {const w=960,hh=540,c=H.canvas(w,hh),x=c.getContext('2d');const r=H.rng(31);
   for(let i=0;i<900;i++){const X=r()*w,Y=r()*hh,R=.4+r()*r()*2.2;x.fillStyle=`rgba(240,226,192,${.25+r()*.5})`;x.beginPath();x.ellipse(X,Y,R,R*(.5+r()*.5),r()*3,0,TAU);x.fill();}
   M.FLAKE=c;}
  // ---- back of a leaf (for page turns) ----
  {const w=600,hh=340,c=H.canvas(w,hh),x=c.getContext('2d');x.drawImage(M.VEL,300,170,600,340,0,0,w,hh);
   x.fillStyle='rgba(255,248,230,.18)';x.fillRect(0,0,w,hh);
   // ghost of text showing through from the other side
   x.globalAlpha=.08;x.fillStyle=C.ink;const r=H.rng(5);for(let L=0;L<16;L++){let X=60;const Y=40+L*17;while(X<540){const ww=8+r()*30;x.fillRect(X,Y,ww,5);X+=ww+5+r()*6;}}
   x.globalAlpha=1;M.BACK=c;}
};

// ---------- vellum page ----------
M.vellum=function(c,dark=0){
  c.drawImage(M.VEL,-120,-68,2160,1216);
  if(dark){c.fillStyle=`rgba(40,22,10,${dark})`;c.fillRect(-200,-200,2320,1480);}
};
// final post: pigment tooth + wear + gutter + vignette (screen space)
M.post=function(c,o={}){
  c.save();const kx=c.canvas.width/1920;c.setTransform(kx,0,0,c.canvas.height/1080,(o.ox||0)*kx,0);
  c.globalCompositeOperation='multiply';c.drawImage(M.TOOTH,0,0,1920,1080);
  c.globalCompositeOperation='source-over';c.globalAlpha=.55;c.drawImage(M.FLAKE,0,0,1920,1080);c.globalAlpha=1;
  // gutter shadow on the left (page is bound there) + soft vignette
  let g=c.createLinearGradient(0,0,90,0);g.addColorStop(0,'rgba(60,35,15,.45)');g.addColorStop(1,'rgba(60,35,15,0)');c.fillStyle=g;c.fillRect(0,0,90,1080);
  g=c.createRadialGradient(960,540,500,960,540,1150);g.addColorStop(0,'rgba(50,28,10,0)');g.addColorStop(1,`rgba(50,28,10,${o.vig==null?.28:o.vig})`);c.fillStyle=g;c.fillRect(0,0,1920,1080);
  if(o.candle){ // warm flicker
    const f=.85+H.noise(o.t*7,3)*.1+H.noise(o.t*19,4)*.05;
    g=c.createRadialGradient(o.candle[0],o.candle[1],40,o.candle[0],o.candle[1],1100*f);
    g.addColorStop(0,'rgba(255,190,90,0)');g.addColorStop(.5,'rgba(60,25,60,.10)');g.addColorStop(1,'rgba(20,8,30,.42)');c.fillStyle=g;c.fillRect(0,0,1920,1080);}
  c.restore();
};

// ---------- gold leaf with a moving light ----------
// light sweeps slowly; position in screen-ish space gives a travelling sheen
M.gold=function(c,x0,y0,x1,y1,t,k=0){
  const g=c.createLinearGradient(x0,y0,x1,y1);
  const p=.5+.4*Math.sin(t*1.25+k);
  const s=(a,col)=>g.addColorStop(H.clamp(a),col);
  s(0,'#6e4a12');s(.18,'#a87a22');s(p-.22,'#c99a2e');s(p-.08,'#e9c862');s(p,'#fff4c4');s(p+.07,'#e2bd55');s(p+.22,'#b98a28');s(.86,'#9a6c1c');s(1,'#6a4410');
  return g;
};
M.glint=function(c,x,y,r,t,seed=0,per=2.6){
  const ph=((t+H.hash(seed)*per)%per)/per;if(ph>.18)return;const a=Math.sin(ph/.18*PI);const R=r*a;
  c.save();c.translate(x,y);c.rotate(.3);c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(0,0,0,0,0,R*.6);g.addColorStop(0,'rgba(255,250,220,.9)');g.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,R*.6,0,TAU);c.fill();
  c.fillStyle='rgba(255,252,235,.95)';c.beginPath();
  for(let i=0;i<4;i++){const an=i*PI/2;c.moveTo(0,0);c.lineTo(Math.cos(an-.12)*R*.12,Math.sin(an-.12)*R*.12);c.lineTo(Math.cos(an)*R,Math.sin(an)*R);c.lineTo(Math.cos(an+.12)*R*.12,Math.sin(an+.12)*R*.12);}
  c.fill();c.restore();
};
// fill current path with gold (raised gesso look): gold + dark rim + ink outline
M.goldPath=function(c,bb,t,k=0,lw=3){
  c.fillStyle=M.gold(c,bb[0],bb[1],bb[2],bb[3],t,k);c.fill();
  c.strokeStyle=C.ink;c.lineWidth=lw;c.stroke();
};

// ---------- ink helpers ----------
M.stroke=(c,w,col=C.ink)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.stroke();};
M.fillInk=(c,col,w=3.5)=>{c.fillStyle=col;c.fill();if(w){c.lineWidth=w;c.strokeStyle=C.ink;c.lineJoin='round';c.lineCap='round';c.stroke();}};
// outlined fat line along points: ink then colour (limbs, vines)
M.tube=function(c,pts,w,col,ow=4){
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=C.ink;c.lineWidth=w+ow*2;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();
};
M.wob=(x,s)=>H.noise(x,s);

// ---------- leaves / vines ----------
// ivy leaf (trefoil) at x,y pointing ang, size s
M.leaf=function(c,x,y,ang,s,col,t,k=0){
  c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-10,-4,-16,-14,-9,-20);c.bezierCurveTo(-12,-28,-4,-34,0,-30);
  c.bezierCurveTo(4,-34,12,-28,9,-20);c.bezierCurveTo(16,-14,10,-4,0,0);c.closePath();
  if(col==='gold'){c.fillStyle=M.gold(c,-14,-34,14,0,t,k+x*.004);c.fill();}else{c.fillStyle=col;c.fill();}
  c.lineWidth=1.8/s*1.4;c.strokeStyle=C.ink;c.stroke();
  if(col!=='gold'){c.beginPath();c.moveTo(0,-3);c.lineTo(0,-24);c.moveTo(0,-12);c.lineTo(-6,-19);c.moveTo(0,-12);c.lineTo(6,-19);c.strokeStyle='rgba(255,250,235,.55)';c.lineWidth=1.3/s*1.4;c.stroke();}
  c.restore();
};
M.bezant=function(c,x,y,r,t,k=0){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=M.gold(c,x-r,y-r,x+r,y+r,t,k+x*.003+y*.002);c.fill();c.lineWidth=1.6;c.strokeStyle=C.ink;c.stroke();};
// pen-flourish spiral tendril
M.curl=function(c,x,y,r,ang,dir,w=2){c.beginPath();for(let i=0;i<=26;i++){const a=ang+dir*i*.3,rr=r*(1-i/30);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py);}c.lineWidth=w;c.strokeStyle=C.ink;c.lineCap='round';c.stroke();};

// ---------- the page border (bar frame + ivy rinceaux) ----------
// o.fall: function(i)->0..1 drop amount per leaf (week-two collapse); o.sag: bar sag
const BR={x0:58,y0:46,x1:1862,y1:1034};M.BR=BR;
let BORDER=null;
function buildBorder(){
  const r=H.rng(808);const L=[];
  const side=(ax,ay,bx,by,nx,ny,n)=>{for(let i=0;i<n;i++){const u=(i+.5+(r()-.5)*.4)/n;const x=ax+(bx-ax)*u,y=ay+(by-ay)*u;const out=r()<.62?1:-1;
    const len=(out>0?24+r()*18:16+r()*12);const tx=x+nx*out*len+(by-ay?0:1)*(r()-.5)*30,ty=y+ny*out*len+(bx-ax?0:1)*(r()-.5)*30;
    const cols=[C.green,C.verm,C.lapis,'gold',C.green,'gold'];const col=cols[(r()*cols.length)|0];
    L.push({x,y,tx,ty,ang:Math.atan2(ty-y,tx-x)+PI/2,s:.85+r()*.5,col,ph:r()*TAU,curl:r()<.45,cd:r()<.5?1:-1,bz:r()<.3});}};
  side(BR.x0,BR.y0,BR.x1,BR.y0,0,-1,40);side(BR.x0,BR.y1,BR.x1,BR.y1,0,1,40);
  side(BR.x0,BR.y0,BR.x0,BR.y1,-1,0,22);side(BR.x1,BR.y0,BR.x1,BR.y1,1,0,22);
  BORDER=L;
}
M.border=function(c,t,o={}){
  if(!BORDER)buildBorder();
  const fall=o.fall||(()=>0);
  // leaves & tendrils
  for(let i=0;i<BORDER.length;i++){const b=BORDER[i];const f=fall(i);const dy=f*f*900,rot=f*(H.hash(i)-.5)*6;
    const sw=Math.sin(t*1.6+b.ph)*.07;
    const tx=b.tx,ty=b.ty+dy;
    if(f<.02){c.beginPath();c.moveTo(b.x,b.y);c.quadraticCurveTo((b.x+tx)/2+(ty-b.y)*.25,(b.y+ty)/2-(tx-b.x)*.25,tx,ty);c.lineWidth=2.2;c.strokeStyle=C.ink;c.stroke();
      if(b.curl)M.curl(c,(b.x+tx)/2+(ty-b.y)*.2,(b.y+ty)/2-(tx-b.x)*.2,9,b.ph,b.cd,1.6);}
    if(b.bz&&f<.02)M.bezant(c,tx,ty,6.5,t,i);
    else M.leaf(c,tx,ty,b.ang+sw+rot,b.s,b.col,t,i);}
  // frame bar: segmented lapis / vermilion with gold corners
  const sag=o.sag||0;
  const bar=(ax,ay,bx,by,vert)=>{const n=vert?6:10;for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n;const x0=ax+(bx-ax)*u0,y0=ay+(by-ay)*u0,x1=ax+(bx-ax)*u1,y1=ay+(by-ay)*u1;
      const fs=fall(1000+i+(vert?50:0)+ax*.01|0);const dy=fs*fs*900;
      c.beginPath();if(vert)c.rect(x0-7,y0+dy,14,y1-y0);else c.rect(x0,y0-7+dy,x1-x0,14);
      c.fillStyle=i%2?C.verm:C.lapis;c.fill();c.lineWidth=2.4;c.strokeStyle=C.ink;c.stroke();
      // white pen-work on bars
      c.beginPath();if(vert){c.moveTo(x0,y0+dy+8);c.lineTo(x0,y1+dy-8);}else{c.moveTo(x0+8,y0+dy);c.lineTo(x1-8,y0+dy);}c.strokeStyle='rgba(255,250,235,.7)';c.lineWidth=1.4;c.setLineDash([5,6]);c.stroke();c.setLineDash([]);}};
  bar(BR.x0,BR.y0,BR.x1,BR.y0,0);bar(BR.x0,BR.y1+sag,BR.x1,BR.y1+sag,0);bar(BR.x0,BR.y0,BR.x0,BR.y1,1);bar(BR.x1,BR.y0,BR.x1,BR.y1,1);
  for(const [x,y] of [[BR.x0,BR.y0],[BR.x1,BR.y0],[BR.x0,BR.y1+sag],[BR.x1,BR.y1+sag]]){
    c.beginPath();c.rect(x-17,y-17,34,34);c.fillStyle=M.gold(c,x-17,y-17,x+17,y+17,t,x*.01);c.fill();c.lineWidth=2.6;c.strokeStyle=C.ink;c.stroke();
    c.beginPath();c.arc(x,y,7,0,TAU);c.fillStyle=C.verm;c.fill();c.stroke();M.glint(c,x-6,y-6,22,t,x+y);}
};

// ---------- miniature panel: gold frame + diapered background ----------
M.diaper=function(c,x,y,w,h,t,o={}){
  const bg=o.bg||C.lapis, kind=o.kind||'stars', s=o.s||46;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=bg;c.fillRect(x,y,w,h);
  if(kind==='check'){ // lozenge check: alternating colours with gold dots
    c.fillStyle=o.bg2||C.verm;
    for(let j=-1;j<h/s+1;j++)for(let i=-1;i<w/s+1;i++){if((i+j)%2)continue;const cx=x+i*s,cy=y+j*s;c.beginPath();c.moveTo(cx,cy-s/2);c.lineTo(cx+s/2,cy);c.lineTo(cx,cy+s/2);c.lineTo(cx-s/2,cy);c.fill();}
    c.strokeStyle='rgba(30,15,5,.6)';c.lineWidth=1.6;c.beginPath();
    for(let k=-h/s-2;k<w/s+2;k++){c.moveTo(x+k*s-s/2,y-s/2);c.lineTo(x+k*s+h+s/2,y+h+s);c.moveTo(x+k*s+s/2,y-s/2);c.lineTo(x+k*s-h-s/2,y+h+s);}c.stroke();
    for(let j=0;j<h/s+1;j++)for(let i=0;i<w/s+1;i++){const cx=x+i*s,cy=y+j*s;c.beginPath();c.arc(cx,cy,3.2,0,TAU);c.fillStyle=M.gold(c,cx-4,cy-4,cx+4,cy+4,t,cx*.01);c.fill();}
  }else{ // stars / rosettes in gold on lapis
    for(let j=0;j<h/s+1;j++)for(let i=0;i<w/s+1;i++){const cx=x+i*s+(j%2?s/2:0),cy=y+j*s+s/2;
      c.save();c.translate(cx,cy);c.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,rr=k%2?3:9;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();
      c.fillStyle=kind==='white'?'rgba(250,244,225,.75)':M.gold(c,-9,-9,9,9,t,cx*.006+cy*.004);c.fill();c.restore();}
    // fine white pen-work grid
    c.strokeStyle='rgba(255,250,235,.16)';c.lineWidth=1;c.beginPath();for(let i=0;i<w/s+1;i++){c.moveTo(x+i*s,y);c.lineTo(x+i*s,y+h);}c.stroke();
  }
  c.restore();
};
M.frame=function(c,x,y,w,h,t,o={}){ // gold raised frame with ink rims
  const b=o.b||16;
  c.beginPath();c.rect(x-b,y-b,w+b*2,h+b*2);c.rect(x+w,y,-w,h);c.fillStyle=M.gold(c,x-b,y-b,x+w+b,y+h+b,t,o.k||0);c.fill('evenodd');
  c.lineWidth=3;c.strokeStyle=C.ink;c.strokeRect(x-b,y-b,w+b*2,h+b*2);c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(90,55,10,.6)';c.lineWidth=1.2;c.strokeRect(x-b/2,y-b/2,w+b,h+b);
  if(o.glint!==false){M.glint(c,x-b/2,y-b/2,40,t,x);M.glint(c,x+w+b/2,y+h+b/2,34,t,y+3);}
};
// a framed miniature: diaper bg + ground; content drawn by fn clipped inside
M.miniature=function(c,x,y,w,h,t,o,fn){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  M.diaper(c,x,y,w,h,t,o);
  if(fn)fn();
  c.restore();
  M.frame(c,x,y,w,h,t,o);
};
// stylised ground mound with flowers
M.ground=function(c,x0,x1,y,t,col=C.green,seed=3){
  c.beginPath();c.moveTo(x0,y+300);c.lineTo(x0,y+20);
  const n=12;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;c.lineTo(x,y+Math.sin(i*1.7+seed)*10);}c.lineTo(x1,y+300);c.closePath();
  c.fillStyle=col;c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
  const r=H.rng(seed);c.lineWidth=2;
  for(let i=0;i<Math.abs(x1-x0)/60;i++){const x=x0+r()*(x1-x0),yy=y+14+r()*60;
    c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x-4,yy-10,x-3,yy-18);c.moveTo(x,yy);c.quadraticCurveTo(x+5,yy-9,x+6,yy-16);c.strokeStyle=C.greenD;c.stroke();
    if(r()<.5){c.beginPath();c.arc(x-3,yy-20,4,0,TAU);c.fillStyle=r()<.5?C.white:C.verm;c.fill();c.lineWidth=1.3;c.strokeStyle=C.ink;c.stroke();c.lineWidth=2;}}
};

// ---------- lettering ----------
// o: fill 'gold'|'red'|'blue'|'ink'|'white', sc, rot, rev (0..1 write-on wipe), quill, halo
M.cap=function(c,str,x,y,size,t,o={}){
  const sc=o.sc==null?1:o.sc;if(sc<=.001||!str)return;
  c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(sc,sc);
  c.font=`${o.w||900} ${size}px ${o.font||M.FONT}`;c.textAlign=o.align||'center';c.textBaseline='alphabetic';c.letterSpacing=(o.sp||0)+'px';
  const wd=c.measureText(str).width;const x0=o.align==='left'?0:o.align==='right'?-wd:-wd/2;const yb=size*.34;
  if(o.rev!=null&&o.rev<1){c.beginPath();c.rect(x0-size*.3,-size*1.2,(wd+size*.6)*o.rev,size*2.4);c.clip();}
  c.lineJoin='round';
  if(o.halo!==false){c.lineWidth=size*.22;c.strokeStyle=o.haloCol||'rgba(240,228,196,.96)';c.strokeText(str,0,yb);}
  c.lineWidth=size*.085;c.strokeStyle=C.ink;c.strokeText(str,0,yb);
  const f=o.fill||'gold';
  c.fillStyle=f==='gold'?M.gold(c,x0,-size*.6,x0+wd,yb,t,o.k||0):f==='red'?C.verm:f==='blue'?C.lapis:f==='green'?C.green:f==='white'?C.white:C.ink;
  c.fillText(str,0,yb);
  if(f==='gold'){c.save();c.globalCompositeOperation='source-atop';c.restore();}
  c.restore();
  if(o.quill&&o.rev!=null&&o.rev>0&&o.rev<1){const qx=x+(x0+(wd)*o.rev)*sc,qy=y+(-size*.1)*sc+Math.sin(t*40)*size*.06;M.quill(c,qx,qy,size*sc/160);}
  return wd*sc;
};
M.quill=function(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.65);
  c.beginPath();c.moveTo(0,0);c.lineTo(-5,-30);c.bezierCurveTo(-34,-90,-30,-180,-6,-250);c.bezierCurveTo(14,-180,22,-90,5,-30);c.closePath();
  c.fillStyle=C.white;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.moveTo(0,-20);c.quadraticCurveTo(-4,-140,-6,-250);c.stroke();
  c.beginPath();for(let i=0;i<10;i++){const yy=-60-i*18;c.moveTo(-2,yy);c.lineTo(-20+i*.8,yy-16);c.moveTo(0,yy);c.lineTo(14-i*.6,yy-14);}c.lineWidth=1.4;c.strokeStyle='rgba(42,27,16,.6)';c.stroke();
  c.beginPath();c.moveTo(0,0);c.lineTo(-3,-14);c.lineTo(3,-14);c.closePath();c.fillStyle=C.ink;c.fill();c.restore();};

// decorated initial: lapis square, vermilion inner, white pen-work, gold letter
M.initial=function(c,L,x,y,S,t,o={}){
  const sc=o.sc==null?1:o.sc;if(sc<=0)return;
  c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(o.rot||0);
  const h=S/2;
  // flourish tails trailing into the margin
  c.beginPath();c.moveTo(-h,h*.6);c.bezierCurveTo(-h-S*.3,h*.9,-h-S*.2,h+S*.5,-h+S*.1,h+S*.45);c.moveTo(-h*.4,h);c.bezierCurveTo(-h*.3,h+S*.35,h*.3,h+S*.2,h*.2,h+S*.5);
  c.lineWidth=S*.03;c.strokeStyle=C.verm;c.lineCap='round';c.stroke();
  M.leaf(c,-h+S*.1,h+S*.45,2.4,S*.012,C.green,t);M.leaf(c,h*.2,h+S*.5,3.6,S*.011,'gold',t,2);
  c.beginPath();c.rect(-h-S*.06,-h-S*.06,S*1.12,S*1.12);c.fillStyle=M.gold(c,-h,-h,h,h,t,1.3);c.fill();c.lineWidth=S*.014;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.rect(-h,-h,S,S);c.fillStyle=o.bg||C.lapis;c.fill();c.stroke();
  // inner lozenge
  c.beginPath();c.moveTo(0,-h*.92);c.lineTo(h*.92,0);c.lineTo(0,h*.92);c.lineTo(-h*.92,0);c.closePath();c.fillStyle=o.bg2||C.verm;c.fill();c.lineWidth=S*.008;c.stroke();
  // white pen-work filigree
  c.strokeStyle='rgba(255,250,235,.85)';c.lineWidth=S*.007;
  for(let k=0;k<4;k++){c.save();c.rotate(k*PI/2);c.beginPath();for(let i=0;i<=20;i++){const a=i*.35,rr=S*.12*(1-i/24);const px=-h*.62+Math.cos(a)*rr,py=-h*.62+Math.sin(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
    c.beginPath();c.arc(-h*.86,-h*.86,S*.025,0,TAU);c.fillStyle='rgba(255,250,235,.9)';c.fill();c.restore();}
  if(o.inner)o.inner(c); // inhabited initial
  c.font=`900 ${S*.95}px ${M.FONT}`;c.textAlign='center';c.textBaseline='alphabetic';
  const yb=S*.3+(o.dy||0);
  c.lineJoin='round';c.lineWidth=S*.06;c.strokeStyle=C.ink;c.strokeText(L,o.dx||0,yb);
  c.fillStyle=M.gold(c,-h,-h,h,h,t,.2);c.fillText(L,o.dx||0,yb);
  c.restore();
  M.glint(c,x+S*.3*sc,y-S*.28*sc,S*.35*sc,t,7);
};

// phylactery (speech banner) with curled ends; unf 0..1 unfurl from centre
M.banner=function(c,x,y,w,h,t,txt,size,o={}){
  const u=o.unf==null?1:o.unf;if(u<=0)return;const hw=w/2*u;
  c.save();c.translate(x,y);c.rotate(o.rot||0);
  const wave=(xx)=>Math.sin(xx/w*TAU*1+t*2)*h*.12;
  // ends (curled)
  for(const s of[-1,1]){const ex=s*hw;c.beginPath();c.moveTo(ex,-h/2+wave(ex));c.bezierCurveTo(ex+s*h*.9,-h/2+wave(ex),ex+s*h*.9,h*.7,ex+s*h*.2,h*.55);c.lineTo(ex+s*h*.55,h*.95);c.lineTo(ex-s*h*.1,h*.5+wave(ex));c.closePath();
    c.fillStyle=C.velD;c.fill();c.lineWidth=3;c.strokeStyle=C.ink;c.stroke();}
  c.beginPath();const N=24;for(let i=0;i<=N;i++){const xx=-hw+2*hw*i/N;c.lineTo(xx,-h/2+wave(xx));}for(let i=N;i>=0;i--){const xx=-hw+2*hw*i/N;c.lineTo(xx,h/2+wave(xx));}c.closePath();
  c.fillStyle=o.col||'#f4ead0';c.fill();c.lineWidth=3.5;c.strokeStyle=C.ink;c.stroke();
  c.beginPath();c.rect(-hw,-h,2*hw,2*h);c.clip();
  if(txt){c.font=`900 ${size}px ${M.FONT}`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=o.tcol||C.verm;c.lineJoin='round';
    c.lineWidth=size*.06;c.strokeStyle=C.ink;c.strokeText(txt,0,size*.33+wave(0));c.fillText(txt,0,size*.33+wave(0));}
  c.restore();
};

// ---------- page turn transition ----------
// draws: new page fully, then old page (from buffer) on the kept side, then the turning flap
let BUF=null;
M.buffer=function(ctx){const w=ctx.canvas.width,h=ctx.canvas.height;if(!BUF||BUF.width!==w||BUF.height!==h){BUF=H.canvas(w,h);}return BUF;};
M.pageTurn=function(ctx,p,drawOld,drawNew,dir=1){
  // p 0..1 ; fold line sweeps from right edge to off the left edge, slanted
  const W=1920,Hh=1080;const e=H.ease.inOut(p);
  drawNew(ctx);
  const B=M.buffer(ctx),b=B.getContext('2d');
  b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,B.width,B.height);b.setTransform(B.width/W,0,0,B.height/Hh,0,0);b.save();drawOld(b);b.restore();
  // fold: line through point F with normal n (pointing to the turned side)
  const fx=lerp(W+160,-W*.75,e), ang=-.22+e*.12;
  const nx=Math.cos(ang),ny=Math.sin(ang);
  const fy=Hh*.5;
  ctx.save();ctx.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/Hh,0,0);
  // shadow cast on new page next to the fold
  const big=4000;
  const half=(c,sgn,off=0)=>{const px=fx+nx*off,py=fy+ny*off;const tx=-ny,ty=nx;c.beginPath();c.moveTo(px+tx*big,py+ty*big);c.lineTo(px-tx*big,py-ty*big);c.lineTo(px-tx*big+sgn*nx*big,py-ty*big+sgn*ny*big);c.lineTo(px+tx*big+sgn*nx*big,py+ty*big+sgn*ny*big);c.closePath();};
  // old page: kept side (behind normal)
  ctx.save();half(ctx,-1);ctx.clip();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(B,0,0);ctx.restore();
  // turned flap: the reflection of the region beyond the fold, lying on the kept side; width = distance from fold to right edge
  ctx.save();
  // region of the page that has turned = page ∩ {beyond fold}; its mirror lies at kept side
  ctx.translate(fx,fy);ctx.rotate(ang);ctx.scale(-1,1);ctx.rotate(-ang);ctx.translate(-fx,-fy);
  ctx.beginPath();ctx.rect(0,0,W,Hh);ctx.clip();half(ctx,1);ctx.clip();
  ctx.drawImage(M.BACK,-40,-30,W+80,Hh+60);
  ctx.restore();
  // shading on the flap near the fold + shadow on the new page
  ctx.save();
  const g=ctx.createLinearGradient(fx-nx*260,fy-ny*260,fx,fy);g.addColorStop(0,'rgba(60,35,15,0)');g.addColorStop(.75,'rgba(60,35,15,.10)');g.addColorStop(1,'rgba(60,35,15,.38)');
  ctx.save();ctx.translate(fx,fy);ctx.rotate(ang);ctx.scale(-1,1);ctx.rotate(-ang);ctx.translate(-fx,-fy);ctx.beginPath();ctx.rect(0,0,W,Hh);ctx.clip();half(ctx,1);ctx.restore();
  ctx.save();ctx.clip();ctx.fillStyle=g;ctx.fillRect(-W,-Hh,W*4,Hh*4);ctx.restore();
  // flap edge line
  ctx.restore();
  const g2=ctx.createLinearGradient(fx,fy,fx+nx*120,fy+ny*120);g2.addColorStop(0,'rgba(40,20,5,.45)');g2.addColorStop(1,'rgba(40,20,5,0)');
  ctx.save();half(ctx,1);ctx.clip();ctx.fillStyle=g2;ctx.fillRect(-W,-Hh,W*4,Hh*4);ctx.restore();
  ctx.restore();
};
const lerp=(a,b,f)=>a+(b-a)*f;
})();
