// GRAFFITI WALL engine: wall textures, spray-paint helpers, lettering, character rig.
(function(){
const GF={}; window.GF=GF; let H;
const TAU=Math.PI*2, PI=Math.PI;
const INK='#141118';
const C={mag:'#ff2e7e',yel:'#ffd21f',cya:'#1ec8f0',lime:'#9cf53a',ora:'#ff7a1a',pur:'#7d3cf0',red:'#f2302b',wht:'#fbfaf5',pink:'#ff8fc2',teal:'#17b3a6',blu:'#2a5cff'};
GF.C=C; GF.INK=INK;
const TW=960, TOP=-340, TH=1380; GF.TW=TW; GF.TOP=TOP;
let SC=4/3, R=SC*1.1;

// ---------- tileable value noise ----------
function tnoise(w,h,cx,cy,seed){
  const gw=Math.max(1,Math.round(w/cx)),gh=Math.max(1,Math.round(h/cy));const r=H.rng(seed),g=new Float32Array(gw*gh);
  for(let i=0;i<g.length;i++)g[i]=r();
  const o=new Float32Array(w*h),sx=gw/w,sy=gh/h;
  for(let y=0;y<h;y++){const fy0=y*sy,iy=fy0|0;let fy=fy0-iy;fy=fy*fy*(3-2*fy);const y0=(iy%gh)*gw,y1=((iy+1)%gh)*gw;
    for(let x=0;x<w;x++){const fx0=x*sx,ix=fx0|0;let fx=fx0-ix;fx=fx*fx*(3-2*fx);const x0=ix%gw,x1=(ix+1)%gw;
      const a=g[y0+x0],b=g[y0+x1],c=g[y1+x0],d=g[y1+x1];o[y*w+x]=a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;}}
  return o;
}
const hstr=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
GF.hstr=hstr;

// ---------- wall tiles (colour + relief for multiply over the paint) ----------
function mkTiles(){
  const w=Math.round(TW*SC),h=Math.round(TH*SC);
  const nF=tnoise(w,h,1.6,1.6,3),nM=tnoise(w,h,26*SC,26*SC,4),nL=tnoise(w,h,240*SC,200*SC,5),nS=tnoise(w,h,14*SC,420*SC,6),nX=tnoise(w,h,70*SC,70*SC,7);
  const T={};
  for(const mat of ['brick','concrete','shutter']){
    const col=H.canvas(w,h),rel=H.canvas(w,h),cx=col.getContext('2d'),rx=rel.getContext('2d');
    const ci=cx.createImageData(w,h),ri=rx.createImageData(w,h),cd=ci.data,rd=ri.data;
    for(let y=0;y<h;y++){const v=y/SC+TOP,vv=v+2000;
      for(let x=0;x<w;x++){const i=y*w+x,p=i*4,u=x/SC;let r,g,b,s;
        const f=nF[i]-.5,m=nM[i]-.5,L=nL[i],st=nS[i],X=nX[i];
        if(mat==='brick'){
          const row=Math.floor(vv/40),vy=vv-row*40,sh=(row&1)?60:0,uu=(u+sh)%960,ci2=Math.floor(uu/120),ux=uu-ci2*120;
          const mort=vy<5||ux<5;const hb=H.hash(row*17.31+ci2*3.71);
          if(mort){r=150+f*30+m*20;g=141+f*30+m*20;b=128+f*30+m*18;s=.56+f*.15;}
          else{const k=hb;r=128+k*46+m*30+f*26;g=58+k*24+m*16+f*18;b=44+k*16+m*12+f*14;
            if(hb>.86){r-=30;g-=16;b-=10;}
            const d=Math.min(vy-5,40-vy,ux-5,120-ux);s=.93+f*.14+m*.06;if(vy>35)s*=.82;if(d<2.5&&X>.55)s*=.78;if(f>.42)s*=.85;}
          const wsh=H.clamp((L-.6)*3)*.65;r=r+(186-r)*wsh;g=g+(178-g)*wsh;b=b+(166-b)*wsh;
          const dirt=H.clamp((v-700)/300)*.25;r*=1-dirt;g*=1-dirt;b*=1-dirt;
        }else if(mat==='concrete'){
          r=158+m*26+(L-.5)*44+f*22;g=155+m*26+(L-.5)*42+f*22;b=148+m*24+(L-.5)*38+f*22;s=.95+f*.1;
          const sk=H.clamp((st-.58)*3)*(.4+.6*H.clamp((v+200)/1000));r-=sk*40;g-=sk*38;b-=sk*34;s*=1-sk*.12;
          const uu=u%480,ry=(vv%340);if(uu<3||ry<3){s=.62;r-=18;g-=18;b-=18;}
          for(const hx of[120,360])for(const hy of[85,255]){const dd=Math.hypot(uu-hx,ry-hy);if(dd<8){s=.4+dd*.03;}}
          if(f>.46)s*=.8;
          const dirt=H.clamp((v-760)/260)*.3;r*=1-dirt;g*=1-dirt;b*=1-dirt;
        }else{
          const pp=(vv%30)/30;let k=pp<.12?1.08:pp<.78?1-.12*pp:.7;
          r=(124+m*12+f*14)*k;g=(134+m*12+f*14)*k;b=(144+m*12+f*14)*k;s=pp<.12?1:pp<.78?.95-.1*pp:.72;s+=f*.06;
          const rust=H.clamp((L-.66)*4)*.7;r=r+(132-r)*rust;g=g+(82-g)*rust;b=b+(52-b)*rust;
          const sk=H.clamp((st-.6)*3)*H.clamp((v+100)/900);r-=sk*30;g-=sk*30;b-=sk*28;
          if((u%480)<5){r*=.8;g*=.8;b*=.8;s*=.8;}
        }
        cd[p]=r;cd[p+1]=g;cd[p+2]=b;cd[p+3]=255;const sv=Math.max(0,Math.min(1,s))*255;rd[p]=sv;rd[p+1]=sv*.99;rd[p+2]=sv*.97;rd[p+3]=255;}}
    cx.putImageData(ci,0,0);rx.putImageData(ri,0,0);T[mat]={col,rel};
  }
  GF.TILES=T;GF.TWd=w;GF.THd=h;
}
GF.BUFF={brick:'#a7867a',concrete:'#c2bdb2',shutter:'#a9b1b8'};
GF.BUFF2={brick:'#b39589',concrete:'#cbc7bd',shutter:'#b6bdc2'};

// ---------- setup ----------
GF.setup=function(h){
  H=h;
  const st=document.getElementById('stage');SC=st.width/1920;R=SC*1.1;GF.SC=SC;GF.R=R;
  GF.FB=H.canvas(st.width,st.height);GF.F=GF.FB.getContext('2d');
  GF.TL=H.canvas(st.width,st.height);GF.T=GF.TL.getContext('2d');
  GF.MK=H.canvas(Math.ceil(st.width/4),Math.ceil(st.height/4));GF.M=GF.MK.getContext('2d');
  GF.LM=H.canvas(320,180);GF.L=GF.LM.getContext('2d');
  mkTiles();
  {const c=H.canvas(512,512),x=c.getContext('2d'),im=x.createImageData(512,512),d=im.data,r=H.rng(77);
   for(let i=0;i<512*512;i++){const v=128+(r()-.5)*150;d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v;d[i*4+3]=255;}x.putImageData(im,0,0);GF.GRAIN=c;}
  {const c=H.canvas(960,540),x=c.getContext('2d'),g=x.createRadialGradient(480,270,160,480,270,600);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,0,0,.12)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,960,540);GF.VIG=c;}
};

// ---------- small utils ----------
GF.px=c=>{const m=c.getTransform();return Math.hypot(m.a,m.b);};
GF.rgb=(a,al=1)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${al})`;
function hex2(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
GF.hex2=hex2;
GF.shade=(h,k)=>{const a=hex2(h);return GF.rgb(a.map(v=>k<1?v*k:v+(255-v)*(k-1)));};
const rr=s=>H.rng(s);

function shp(x,path,fill,ow=8,o={}){x.lineJoin='round';x.lineCap='round';x.beginPath();path(x);
  if(ow>0){x.save();if(o.soft){x.shadowColor='rgba(10,8,12,.6)';x.shadowBlur=o.soft*GF.px(x);}x.strokeStyle=o.oc||INK;x.lineWidth=ow*2;x.stroke();x.restore();}
  if(fill){x.fillStyle=fill;x.fill();}}
GF.shp=shp;
function hi(x,pts,w=5,col='#fff'){x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(pts[0],pts[1]);
  if(pts.length===4)x.lineTo(pts[2],pts[3]);else x.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);x.stroke();x.restore();}
GF.hi=hi;
function sparkle(x,X,Y,s,col='#fff'){x.save();x.fillStyle=col;x.beginPath();x.moveTo(X,Y-s);x.quadraticCurveTo(X,Y,X+s*.9,Y);x.quadraticCurveTo(X,Y,X,Y+s);x.quadraticCurveTo(X,Y,X-s*.9,Y);x.quadraticCurveTo(X,Y,X,Y-s);x.fill();x.restore();}
GF.sparkle=sparkle;
function speckle(x,cx,cy,w,h,n,col,seed,al=.5){const r=rr(seed);x.save();x.fillStyle=col;for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r());const X=cx+Math.cos(a)*w*d,Y=cy+Math.sin(a)*h*d;x.globalAlpha=al*r();x.beginPath();x.arc(X,Y,.6+r()*2.2,0,TAU);x.fill();}x.restore();}
GF.speckle=speckle;

// ---------- bitmaps (static pieces painted once) ----------
GF.B={};
GF.mk=function(name,w,h,fn,o={}){
  const RR=R*(o.res||1);const c=H.canvas(Math.ceil(w*RR),Math.ceil(h*RR)),x=c.getContext('2d',{willReadFrequently:true});x.scale(RR,RR);x.translate(w/2,h/2);fn(x,w,h);
  const drips=[];const n=o.drips==null?Math.round(w/70):o.drips;
  if(n>0){const d=x.getImageData(0,0,c.width,c.height).data,r=rr(hstr(name));
    for(let i=0;i<n*4&&drips.length<n;i++){const px=Math.floor((.04+r()*.92)*c.width);let yb=-1;
      for(let y=c.height-1;y>=0;y-=2){if(d[(y*c.width+px)*4+3]>235){yb=y;break;}}
      if(yb<0)continue;const k=((yb-Math.round(3*RR))*c.width+px)*4;if(k<0)continue;
      drips.push({x:px/RR-w/2,y:yb/RR-h/2-3,col:`rgb(${d[k]},${d[k+1]},${d[k+2]})`,L:(14+r()*r()*120)*(o.dripL||1),wd:3+r()*4.5,d:r()*.6});}}
  return GF.B[name]={c,w,h,drips};
};
GF.aux=(c)=>H.canvas(c.width,c.height);

GF.drips=function(c,B,X,Y,age,mul=1){if(age<=0||!B.drips.length)return;c.save();c.lineCap='round';
  for(const d of B.drips){const k=H.ease.out(H.clamp((age-d.d)/2.2));if(k<=0)continue;const L=d.L*k*mul;const x0=X+d.x,y0=Y+d.y;
    c.strokeStyle=d.col;c.fillStyle=d.col;c.lineWidth=d.wd;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+.5,y0+L);c.stroke();
    c.beginPath();c.ellipse(x0+.5,y0+L,d.wd*.75,d.wd*.95,0,0,TAU);c.fill();}
  c.restore();};
GF.put=function(c,B,X,Y,o={}){c.save();if(o.a!=null)c.globalAlpha=o.a;
  if(o.rot||o.sc!=null){c.translate(X,Y);c.rotate(o.rot||0);const s=o.sc==null?1:o.sc;c.scale(s,s);c.drawImage(B.c,-B.w/2,-B.h/2,B.w,B.h);}
  else c.drawImage(B.c,X-B.w/2,Y-B.h/2,B.w,B.h);c.restore();};

// spray reveal: zigzag brush strokes uncover the bitmap; pushes the artist's can to GF.cans
GF.cans=[];
GF.zig=function(B,X,Y,rows,p){const pts=[];const x0=X-B.w/2-20,x1=X+B.w/2+20,y0=Y-B.h/2,dy=B.h/rows;
  for(let i=0;i<rows;i++){const y=y0+dy*(i+.5);const a=i%2?x1:x0,b=i%2?x0:x1;const n=8;for(let k=0;k<=n;k++){pts.push([a+(b-a)*k/n,y+Math.sin(k*1.7+i)*dy*.18]);}}
  let tot=0;for(let i=1;i<pts.length;i++)tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  const want=tot*p;let acc=0;const out=[pts[0]];
  for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(l<1e-6)continue;if(acc+l>=want){const f=(want-acc)/l;out.push([pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f]);return{out,bw:dy*1.55};}acc+=l;out.push(pts[i]);}
  return{out,bw:dy*1.55};};
GF.reveal=function(c,B,X,Y,p,o={}){
  if(p<=0)return;if(p>=1){GF.put(c,B,X,Y,o);return;}
  const T=GF.T,M=GF.M,m=c.getTransform();
  T.setTransform(1,0,0,1,0,0);T.globalCompositeOperation='source-over';T.globalAlpha=1;T.clearRect(0,0,GF.TL.width,GF.TL.height);
  T.setTransform(m);T.drawImage(B.c,X-B.w/2,Y-B.h/2,B.w,B.h);
  M.setTransform(1,0,0,1,0,0);M.clearRect(0,0,GF.MK.width,GF.MK.height);M.setTransform(m.a/4,m.b/4,m.c/4,m.d/4,m.e/4,m.f/4);
  let head;
  if(o.mode==='wipe'){const xx=X-B.w/2-30+(B.w+60)*p;M.fillStyle='#000';M.beginPath();M.moveTo(X-B.w/2-40,Y-B.h/2-40);
    for(let yy=-B.h/2-40;yy<=B.h/2+40;yy+=30)M.lineTo(xx+Math.sin(yy*.05)*14,Y+yy);M.lineTo(X-B.w/2-40,Y+B.h/2+40);M.fill();head=[xx,Y+Math.sin(p*40)*B.h*.35];}
  else{const z=GF.zig(B,X,Y,o.rows||Math.max(2,Math.round(B.h/150)),p);M.strokeStyle='#000';M.lineCap='round';M.lineJoin='round';M.lineWidth=z.bw;
    M.beginPath();M.moveTo(...z.out[0]);for(const q of z.out)M.lineTo(...q);M.stroke();head=z.out[z.out.length-1];}
  T.setTransform(1,0,0,1,0,0);T.globalCompositeOperation='destination-in';T.imageSmoothingEnabled=true;T.drawImage(GF.MK,0,0,GF.TL.width,GF.TL.height);T.globalCompositeOperation='source-over';
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(GF.TL,0,0);c.restore();
  if(o.can!==false)GF.cans.push({x:head[0],y:head[1],col:o.can||C.mag});
};

// the street artist's gloved hand + spray can (a real object in front of the wall)
GF.drawCan=function(c,x,y,col,t,k=0){
  if(!isFinite(x)||!isFinite(y))return;c.save();
  const r=rr(Math.floor(t*30)+k*31);
  c.save();const g=c.createRadialGradient(x,y,0,x,y,70);const a=hex2(col);
  g.addColorStop(0,GF.rgb(a,.45));g.addColorStop(1,GF.rgb(a,0));c.fillStyle=g;c.beginPath();c.arc(x,y,70,0,TAU);c.fill();
  c.fillStyle=col;for(let i=0;i<26;i++){const an=r()*TAU,d=r()*58;c.globalAlpha=.3+r()*.5;c.beginPath();c.arc(x+Math.cos(an)*d,y+Math.sin(an)*d,1+r()*2.5,0,TAU);c.fill();}c.restore();
  const up=y<330,sg=up?-1:1;const cx=x+70,cy=y+100*sg,ang=Math.atan2(x-cx,-(y-cy));
  c.save();c.globalAlpha=.25;c.strokeStyle='#000';c.lineCap='round';c.lineWidth=56;c.beginPath();c.moveTo(cx+60,cy+70);c.lineTo(cx+480,cy+70+560*sg);c.stroke();c.restore();
  c.save();c.lineCap='round';c.strokeStyle='#23222b';c.lineWidth=62;c.beginPath();c.moveTo(cx+20,cy+40*sg);c.quadraticCurveTo(cx+200,cy+260*sg,cx+520,cy+760*sg);c.stroke();
  c.strokeStyle='#33313d';c.lineWidth=20;c.beginPath();c.moveTo(cx+34,cy+64*sg);c.quadraticCurveTo(cx+206,cy+262*sg,cx+512,cy+744*sg);c.stroke();c.restore();
  c.translate(cx,cy);c.rotate(ang);
  const bg=c.createLinearGradient(-30,0,30,0);bg.addColorStop(0,GF.shade(col,.55));bg.addColorStop(.35,col);bg.addColorStop(.5,GF.shade(col,1.45));bg.addColorStop(.7,col);bg.addColorStop(1,GF.shade(col,.5));
  c.fillStyle=bg;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.roundRect(-30,-70,60,150,12);c.fill();c.stroke();
  c.fillStyle='#d9dde2';c.beginPath();c.moveTo(-26,-70);c.quadraticCurveTo(0,-98,26,-70);c.closePath();c.fill();c.stroke();
  c.fillStyle='#111';c.fillRect(-7,-104,14,14);c.fillStyle='#fff';c.fillRect(-3,-100,4,4);
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-8,-40,40,8);
  c.fillStyle='#16151b';c.beginPath();c.roundRect(-40,-6,80,64,22);c.fill();
  c.strokeStyle='#3a3946';c.lineWidth=4;c.beginPath();for(let i=0;i<3;i++){c.moveTo(-26+i*20,4);c.lineTo(-26+i*20,22);}c.stroke();
  c.fillStyle='#16151b';c.beginPath();c.ellipse(-12,-62,16,24,.3,0,TAU);c.fill();
  c.restore();
};

// ---------- lettering ----------
function ent(x,e,mode,ox,oy,font){x.save();x.translate(e.x+ox,e.y+oy);x.rotate(e.rot||0);if(e.sx)x.scale(e.sx,1);
  if(e.s!=null){x.font=`400 ${e.size}px "${e.font||font}"`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(e.sp||0)+'px';
    if(mode==='s')x.strokeText(e.s,0,e.size*.04);else x.fillText(e.s,0,e.size*.04);}
  else{x.beginPath();e.p(x);if(mode==='s')x.stroke();else x.fill();}
  x.restore();}
GF.piece=function(x,ents,o){
  const font=o.font||'Bungee',dep=o.dep||[10,13],N=12,ow=o.ow||8,cw=o.cw==null?14:o.cw,can=x.canvas;
  x.lineJoin='round';x.miterLimit=2;
  if(o.back)o.back(x);
  if(cw>0){x.save();x.shadowColor=o.cloud||'#fff';x.shadowBlur=10*R;x.strokeStyle=o.cloud||'#fff';x.lineWidth=(ow+cw)*2;
    for(const e of ents){for(let i=0;i<=4;i++)ent(x,e,'s',dep[0]*i/4,dep[1]*i/4,font);}x.restore();}
  x.save();x.strokeStyle=INK;x.lineWidth=ow*2;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=3*R;
  for(const e of ents){for(let i=0;i<=N;i++)ent(x,e,'s',dep[0]*i/N,dep[1]*i/N,font);}x.restore();
  x.save();for(const e of ents){for(let i=N;i>=1;i--){x.fillStyle=i>N*.5?GF.shade(o.d3,.72):o.d3;ent(x,e,'f',dep[0]*i/N,dep[1]*i/N,font);}}x.restore();
  const A=GF.aux(can),a=A.getContext('2d');a.setTransform(x.getTransform());a.lineJoin='round';
  const B2=GF.aux(can),b=B2.getContext('2d');b.setTransform(x.getTransform());
  const hh=o.gh||200;const g=a.createLinearGradient(0,-hh,0,hh);const fc=o.fill;fc.forEach((cc,i)=>g.addColorStop(i/(fc.length-1),cc));
  a.fillStyle=g;for(const e of ents)ent(a,e,'f',0,0,font);
  a.globalCompositeOperation='source-atop';
  if(o.pat)o.pat(a);
  b.fillStyle='#000';for(const e of ents)ent(b,e,'f',0,0,font);b.globalCompositeOperation='destination-out';for(const e of ents)ent(b,e,'f',-7,-8,font);
  a.save();a.setTransform(1,0,0,1,0,0);a.globalAlpha=.32;a.drawImage(B2,0,0);a.restore();
  b.globalCompositeOperation='source-over';b.save();b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,B2.width,B2.height);b.restore();
  b.fillStyle='#fff';for(const e of ents)ent(b,e,'f',0,0,font);b.globalCompositeOperation='destination-out';for(const e of ents)ent(b,e,'f',4.5,5.5,font);
  a.save();a.setTransform(1,0,0,1,0,0);a.globalAlpha=.9;a.drawImage(B2,0,0);a.restore();
  x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(A,0,0);x.restore();
  x.save();x.strokeStyle=INK;x.lineWidth=2.5;x.globalAlpha=.8;for(const e of ents)ent(x,e,'s',0,0,font);x.restore();
  if(o.spark)for(const s of o.spark)sparkle(x,s[0],s[1],s[2]||22);
  if(o.speck!==false)speckle(x,0,0,(o.w||600)*.55,(o.h||250)*.6,180,o.speckCol||INK,hstr(ents.map(e=>e.s||'p').join('')),.35);
};
GF.stencil=function(x,str,o){
  x.font=`400 ${o.size}px "Saira Stencil One"`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(o.sp||4)+'px';
  const W=x.measureText(str).width,hS=o.size;
  x.save();x.globalAlpha=.1;x.fillStyle=o.col;x.shadowColor=o.col;x.shadowBlur=26*R;x.fillRect(-W/2-30,-hS*.52,W+60,hS*1.04);x.restore();
  x.save();x.globalAlpha=.22;x.fillStyle=o.col;x.fillText(str,4,4);x.restore();
  x.save();x.shadowColor=o.col;x.shadowBlur=3*R;x.fillStyle=o.col;x.fillText(str,0,0);x.restore();
  if(o.hi){x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-W/2,-hS*.5,W,hS*.22);x.restore();}
  speckle(x,0,0,W*.6,hS*.75,220,o.col,hstr(str),.4);
  return W;
};
GF.tag=function(x,str,o){
  x.font=`400 ${o.size}px "Sedgwick Ave Display"`;x.textAlign='center';x.textBaseline='middle';x.letterSpacing=(o.sp||0)+'px';x.lineJoin='round';
  x.save();x.rotate(o.rot||0);
  if(o.shadow!==false){x.save();x.globalAlpha=.85;x.fillStyle=o.sh||INK;x.fillText(str,o.size*.06,o.size*.07);x.restore();}
  if(o.ow){x.save();x.strokeStyle=o.oc||INK;x.lineWidth=o.ow*2;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=4*R;x.strokeText(str,0,0);x.restore();}
  x.save();x.shadowColor=o.col;x.shadowBlur=3*R;x.fillStyle=o.col;x.fillText(str,0,0);x.restore();
  if(o.hi!==false){x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-2000,-o.size*.5,4000,o.size*.18);x.restore();}
  x.restore();
};
GF.paper=function(x,w,h,seed,fn,o={}){
  const r=rr(seed);const pts=[];const jag=(x0,y0,x1,y1,n)=>{for(let i=0;i<n;i++){const f=i/n;pts.push([x0+(x1-x0)*f+(r()-.5)*5,y0+(y1-y0)*f+(r()-.5)*5]);}};
  jag(-w/2,-h/2,w/2,-h/2,18);jag(w/2,-h/2,w/2,h/2,18);jag(w/2,h/2,-w/2,h/2,18);jag(-w/2,h/2,-w/2,-h/2,18);
  const path=c=>{c.moveTo(...pts[0]);for(const p of pts)c.lineTo(...p);c.closePath();};
  x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=8*R;x.shadowOffsetY=4*R;x.fillStyle=o.bg||'#efe9db';x.beginPath();path(x);x.fill();x.restore();
  x.save();x.beginPath();path(x);x.clip();
  fn(x);
  x.globalAlpha=1;x.lineCap='round';
  for(let i=0;i<9;i++){const X=(r()-.5)*w,Y=(r()-.5)*h,L=40+r()*120,a=(r()-.5)*1.2+(r()<.5?0:PI/2);
    x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke();
    x.strokeStyle='rgba(60,40,20,.18)';x.lineWidth=2;x.beginPath();x.moveTo(X+2,Y+2);x.lineTo(X+2+Math.cos(a)*L,Y+2+Math.sin(a)*L);x.stroke();}
  const g=x.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.45,'rgba(255,255,255,.18)');g.addColorStop(.55,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-w/2,-h/2,w,h);
  x.fillStyle='rgba(120,100,70,.08)';for(let i=0;i<5;i++){x.beginPath();x.ellipse((r()-.5)*w,(r()-.5)*h,30+r()*80,20+r()*60,r()*3,0,TAU);x.fill();}
  x.restore();
  if(o.peel){const[px,py]=[w/2,-h/2];x.save();x.fillStyle='#d9d1bf';x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.beginPath();x.moveTo(px-70,py);x.quadraticCurveTo(px-40,py+30,px,py+64);x.lineTo(px-38,py+52);x.quadraticCurveTo(px-60,py+30,px-70,py);x.fill();x.stroke();x.restore();}
};

// ================= CHARACTER RIG =================
const PALS=[
  {hood:'#1ec8f0',hoodS:'#0d7fb5',pants:'#7d3cf0',pantsS:'#4c1fae',cap:'#ff2e7e',capS:'#b8124f',skin:'#d98a58',skinS:'#a35a33',shoe:'#fbfaf5',shoeS:'#b8c0cc',stripe:'#9cf53a',sole:'#ff2e7e'},
  {hood:'#ffd21f',hoodS:'#d08a00',pants:'#2a5cff',pantsS:'#1736a8',cap:'#17b3a6',capS:'#0b746c',skin:'#8a5634',skinS:'#5e3820',shoe:'#fbfaf5',shoeS:'#b8c0cc',stripe:'#ff2e7e',sole:'#2a5cff'},
  {hood:'#ff7a1a',hoodS:'#c04800',pants:'#21302f',pantsS:'#101a19',cap:'#9cf53a',capS:'#5ea214',skin:'#f0b98d',skinS:'#c78560',shoe:'#fbfaf5',shoeS:'#b8c0cc',stripe:'#1ec8f0',sole:'#ff7a1a'},
  {hood:'#9cf53a',hoodS:'#56a313',pants:'#ff2e7e',pantsS:'#b0124d',cap:'#7d3cf0',capS:'#4c1fae',skin:'#c27a4a',skinS:'#8f512c',shoe:'#fbfaf5',shoeS:'#b8c0cc',stripe:'#ffd21f',sole:'#7d3cf0'},
  {hood:'#ff2e7e',hoodS:'#b0124d',pants:'#1ec8f0',pantsS:'#0d7fb5',cap:'#ffd21f',capS:'#cf9700',skin:'#5b3a26',skinS:'#3a2416',shoe:'#fbfaf5',shoeS:'#b8c0cc',stripe:'#9cf53a',sole:'#ffd21f'},
];
GF.PALS=PALS;
const BASE={x:0,y:952,s:1.15,f:1,rot:0,lean:0,hd:0,hy:0,sq:1,fix:0,hipY:-226,flight:0,
  aF1:.2,aF2:.35,aB1:-.14,aB2:.3,lF1:.05,lF2:-.04,lB1:-.08,lB2:-.03,
  br:0,bh:0,ms:.35,mo:0,lid:0,ew:1,lx:0,ly:0,tongue:0,
  hF:0,hB:0,pF:0,pB:0,ph:0,walk:0,run:0,legs:1,pal:0,glow:0,stars:0,sweat:0};
GF.BASE=BASE;
GF.track=function(keys){let cur={...BASE};const out=[];for(const k of keys){cur={...cur,...k[1]};out.push([k[0],{...cur},k[2]||'inOut']);}return out;};
GF.at=function(tr,t){
  if(t<=tr[0][0])return{...tr[0][1]};
  for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<b[0]){const e=H.ease[b[2]](H.seg(t,a[0],b[0]));const o={};
      for(const k in b[1]){const va=a[1][k],vb=b[1][k];o[k]=(typeof vb==='number'&&typeof va==='number')?va+(vb-va)*e:(e<.5?va:vb);}return o;}}
  return{...tr[tr.length-1][1]};
};
GF.EX={
  neutral:{br:0,bh:0,ms:.25,mo:0,lid:0,ew:1},
  determined:{br:-.8,bh:-.2,ms:.35,mo:0,lid:.2,ew:1},
  grin:{br:-.3,bh:.3,ms:1,mo:.55,lid:0,ew:1},
  shout:{br:-.7,bh:.1,ms:.6,mo:1,lid:0,ew:1},
  happy:{br:.1,bh:.4,ms:.9,mo:.25,lid:0,ew:1},
  sad:{br:.9,bh:.2,ms:-.7,mo:0,lid:.35,ew:1},
  tired:{br:.5,bh:-.1,ms:-.35,mo:0,lid:.62,ew:1},
  shock:{br:.7,bh:1,ms:-.2,mo:.9,lid:0,ew:1.28},
  worried:{br:.9,bh:.5,ms:-.45,mo:.2,lid:0,ew:1.1},
  disgust:{br:-.6,bh:-.2,ms:-.8,mo:.35,lid:.4,ew:.9},
  strain:{br:-.9,bh:-.3,ms:.2,mo:.6,lid:.55,ew:.95},
  zombie:{br:.3,bh:-.3,ms:-.2,mo:.08,lid:.66,ew:1},
  confused:{br:.6,bh:.6,ms:-.35,mo:.3,lid:0,ew:1.12},
  angry:{br:-1,bh:-.3,ms:-.6,mo:.4,lid:.15,ew:1},
  smug:{br:-.4,bh:.2,ms:.8,mo:0,lid:.35,ew:1},
  chew:{br:.1,bh:.3,ms:.6,mo:.3,lid:.3,ew:1},
  dizzy:{br:.6,bh:.4,ms:-.3,mo:.45,lid:.2,ew:1.1},
};
GF.walk=function(P){
  const ph=P.ph,run=P.run,A=H.lerp(.46,.82,run);
  const kb=p=>-.08-H.lerp(.85,1.8,run)*Math.pow(Math.max(0,Math.cos(p)),2)-run*.3;
  const w=P.walk;const mix=(k,v)=>{P[k]=H.lerp(P[k],v,w);};
  mix('lF1',A*Math.sin(ph)+run*.18);mix('lB1',A*Math.sin(ph+PI)+run*.18);mix('lF2',kb(ph));mix('lB2',kb(ph+PI));
  mix('aF1',-H.lerp(.45,1.15,run)*Math.sin(ph));mix('aB1',H.lerp(.45,1.15,run)*Math.sin(ph));mix('aF2',H.lerp(.45,1.9,run));mix('aB2',H.lerp(.45,1.9,run));
  mix('lean',H.lerp(.06,.32,run));P.flight=(P.flight||0)+w*run*26*Math.max(0,Math.sin(2*ph));P.hy+=w*(1-run)*-6*Math.abs(Math.cos(ph));
  return P;
};
const LTH=100,LSH=96,LFT=30,LTO=152,LUA=84,LFA=80,HR=86;
function joints(P){
  const L=P.lean;
  const ank=(l1,l2)=>LTH*Math.cos(l1)+LSH*Math.cos(l1+l2);
  let hy;if(P.fix)hy=P.hipY;else hy=-(Math.max(ank(P.lF1,P.lF2),ank(P.lB1,P.lB2))+LFT)+P.hy-(P.flight||0);
  const hip=[0,hy];const up=[Math.sin(L),-Math.cos(L)];
  const sh=[hip[0]+up[0]*LTO*P.sq,hip[1]+up[1]*LTO*P.sq];
  const ha=L+P.hd;const hc=[sh[0]+Math.sin(ha)*(HR*.92)+Math.sin(L)*6,sh[1]-Math.cos(ha)*(HR*.92)];
  const arm=(a1,a2,off)=>{const s0=[sh[0]+Math.cos(L)*off,sh[1]+Math.sin(L)*off+16];const A1=a1+L,A2=A1+a2;
    const e=[s0[0]+Math.sin(A1)*LUA,s0[1]+Math.cos(A1)*LUA],w=[e[0]+Math.sin(A2)*LFA,e[1]+Math.cos(A2)*LFA];
    const h=[w[0]+Math.sin(A2)*18,w[1]+Math.cos(A2)*18];return{s:s0,e,w,h,A1,A2};};
  const gy=P.fix?0:hy+Math.max(ank(P.lF1,P.lF2),ank(P.lB1,P.lB2));
  const leg=(l1,l2,off)=>{const h0=[hip[0]+off,hip[1]];const A2=l1+l2;const k=[h0[0]+Math.sin(l1)*LTH,h0[1]+Math.cos(l1)*LTH];
    const a=[k[0]+Math.sin(A2)*LSH,k[1]+Math.cos(A2)*LSH];const lift=H.clamp((gy-a[1])/40);return{h:h0,k,a,A2,fa:P.fix?(P.footA||0):lift*A2*.8};};
  return{hip,sh,hc,ha,L,up,aF:arm(P.aF1,P.aF2,18),aB:arm(P.aB1,P.aB2,-34),lF:leg(P.lF1,P.lF2,14),lB:leg(P.lB1,P.lB2,-18)};
}
GF.joints=joints;
GF.handW=function(P,which='F'){const J=joints(P);const h=which==='F'?J.aF.h:J.aB.h;const s=P.s;const c=Math.cos(P.rot),si=Math.sin(P.rot);const lx=h[0]*P.f*s,ly=h[1]*s;return[P.x+lx*c-ly*si,P.y+lx*si+ly*c];};
GF.headW=function(P){const J=joints(P);const s=P.s;const c=Math.cos(P.rot),si=Math.sin(P.rot);const lx=J.hc[0]*P.f*s,ly=J.hc[1]*s;return[P.x+lx*c-ly*si,P.y+lx*si+ly*c];};

let CUR=null;
const col=(pal,k)=>CUR.g?CUR.buff:pal[k];
const O=8.5;
function outl(c){if(CUR.g){c.strokeStyle=CUR.oc;c.lineWidth=O*2;c.stroke();return;}c.save();c.shadowColor='rgba(8,6,12,.55)';c.shadowBlur=CUR.px*5;c.strokeStyle=INK;c.lineWidth=O*2;c.stroke();c.restore();}
function limb(c,pts,w,fill,shadeC,lightOff){
  c.lineCap='round';c.lineJoin='round';
  const path=()=>{c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);};
  path();if(CUR.g){c.strokeStyle=CUR.oc;c.lineWidth=w+O*2;c.stroke();c.strokeStyle=CUR.buff;c.lineWidth=w;c.stroke();return;}
  c.save();c.shadowColor='rgba(8,6,12,.5)';c.shadowBlur=CUR.px*5;c.strokeStyle=INK;c.lineWidth=w+O*2;c.stroke();c.restore();
  c.strokeStyle=shadeC;c.lineWidth=w;c.stroke();
  c.save();c.translate(lightOff[0],lightOff[1]);path();c.strokeStyle=fill;c.lineWidth=w*.62;c.stroke();c.restore();
}
function hand(c,pos,ang,type,pal){
  c.save();c.translate(pos[0],pos[1]);c.rotate(-ang);
  const sk=col(pal,'skin');
  if(type==='open'){
    const fp=c2=>{c2.ellipse(0,0,26,24,0,0,TAU);for(const a of[-.75,-.25,.25,.7]){const fx=Math.sin(a)*30,fy=Math.cos(a)*30;c2.moveTo(fx+9,fy);c2.ellipse(fx,fy,9,15,-a,0,TAU);}c2.moveTo(-14,-6);c2.ellipse(-24,-6,9,14,1.2,0,TAU);};
    c.beginPath();fp(c);outl(c);c.fillStyle=sk;c.beginPath();fp(c);c.fill();
  }else if(type==='point'){
    c.beginPath();c.ellipse(0,0,25,24,0,0,TAU);c.moveTo(8,20);c.roundRect(-8,10,17,50,8);outl(c);c.fillStyle=sk;c.beginPath();c.ellipse(0,0,25,24,0,0,TAU);c.fill();c.beginPath();c.roundRect(-8,10,17,50,8);c.fill();
  }else{
    c.beginPath();c.ellipse(0,0,27,25,0,0,TAU);outl(c);c.fillStyle=sk;c.fill();
    if(!CUR.g){c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-14,10);c.quadraticCurveTo(-4,22,8,14);c.moveTo(-18,-2);c.lineTo(-6,6);c.stroke();}
  }
  if(!CUR.g)hi(c,[10,-16,18,-6],4);
  c.restore();
}
function prop(c,type,pos,ang,pal,t,P){
  if(!type)return;c.save();c.translate(pos[0],pos[1]);
  const g=CUR.g;
  if(type==='can'){c.rotate(-ang+PI);c.translate(0,-10);const cc=P.canCol||C.yel;
    c.beginPath();c.roundRect(-20,-70,40,100,9);outl(c);c.fillStyle=g?CUR.buff:cc;c.fill();
    if(!g){c.fillStyle='#ddd';c.fillRect(-12,-92,24,22);c.strokeStyle=INK;c.lineWidth=4;c.strokeRect(-12,-92,24,22);c.fillStyle=INK;c.fillRect(-5,-104,10,12);hi(c,[-10,-58,-10,10],5);}
  }else if(type==='phone'){c.rotate(P.phoneRot||0);
    c.beginPath();c.roundRect(-26,-70,52,100,10);outl(c);c.fillStyle=g?CUR.buff:'#222030';c.fill();
    if(!g){c.fillStyle='#bff4ff';c.beginPath();c.roundRect(-19,-62,38,82,5);c.fill();c.fillStyle='#45c9ef';const o=(t*60)%26;for(let i=0;i<4;i++){const y=-58+i*26-o+26;if(y>-60&&y<14)c.fillRect(-14,y,28,14);}}
  }else if(type==='dumbbell'){c.rotate(-ang+PI/2);
    const pth=c2=>{c2.rect(-80,-9,160,18);for(const s of[-1,1]){c2.roundRect(s*70-16,-50,32,100,8);c2.roundRect(s*100-12,-38,24,76,7);}};
    c.beginPath();pth(c);outl(c);c.fillStyle=g?CUR.buff:'#3a3a48';c.fill();
    if(!g){c.fillStyle=C.mag;for(const s of[-1,1]){c.beginPath();c.roundRect(s*70-16,-50,32,100,8);c.fill();}hi(c,[-80,-36,-80,30],5);hi(c,[60,-36,60,30],5);}
  }else if(type==='fork'){c.rotate(-ang+PI*.9);
    c.beginPath();c.rect(-5,-110,10,110);c.moveTo(-16,-150);c.rect(-16,-150,32,44);outl(c);c.fillStyle=g?CUR.buff:'#e8edf2';c.fillRect(-5,-110,10,110);c.fillRect(-16,-150,32,44);
    if(!g){c.fillStyle=C.lime;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.ellipse(0,-160,34,20,.3,0,TAU);c.stroke();c.fill();c.strokeStyle='#4c9a12';c.lineWidth=3;c.beginPath();c.moveTo(-26,-152);c.lineTo(26,-168);c.stroke();}
  }
  c.restore();
}
function sneaker(c,pos,fa,pal){
  c.save();c.translate(pos[0],pos[1]);c.rotate(-fa);
  const pth=c2=>{c2.moveTo(-34,-38);c2.quadraticCurveTo(-8,-52,14,-34);c2.quadraticCurveTo(52,-26,70,-8);c2.quadraticCurveTo(78,6,64,12);c2.lineTo(-38,12);c2.quadraticCurveTo(-48,-8,-34,-38);c2.closePath();};
  c.beginPath();pth(c);outl(c);c.fillStyle=col(pal,'shoe');c.fill();
  if(!CUR.g){
    c.save();c.beginPath();pth(c);c.clip();c.fillStyle=pal.shoeS;c.fillRect(-60,-4,150,30);c.fillStyle=pal.sole;c.fillRect(-60,2,150,12);
    c.fillStyle=pal.stripe;c.beginPath();c.moveTo(-26,-16);c.lineTo(8,-30);c.lineTo(4,-18);c.lineTo(40,-28);c.lineTo(30,-8);c.lineTo(-20,-4);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
    c.restore();c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-40,2);c.lineTo(68,2);c.stroke();
    c.lineWidth=4;c.beginPath();for(let i=0;i<3;i++){c.moveTo(8+i*11,-38+i*4);c.lineTo(18+i*11,-30+i*4);}c.stroke();
    hi(c,[40,-24,58,-12,64,-2],5);
  }
  c.restore();
}
function torsoPath(c){c.moveTo(-62,24);c.quadraticCurveTo(2,34,66,22);c.quadraticCurveTo(80,-56,72,-120);c.quadraticCurveTo(64,-156,20,-162);c.lineTo(-28,-162);c.quadraticCurveTo(-74,-156,-74,-104);c.quadraticCurveTo(-76,-40,-62,24);c.closePath();}
function headPath(c){c.ellipse(0,0,HR,HR*.94,0,0,TAU);}
function drawHead(c,J,P,t,pal,seed){
  c.save();c.translate(J.hc[0],J.hc[1]);c.rotate(J.ha);c.scale(1.12,1.12);
  const g=CUR.g;
  const brim=c2=>{c2.moveTo(-56,-52);c2.quadraticCurveTo(-120,-60,-138,-40);c2.quadraticCurveTo(-130,-24,-64,-28);c2.closePath();};
  c.beginPath();brim(c);outl(c);c.fillStyle=col(pal,'capS');c.fill();
  c.beginPath();headPath(c);outl(c);
  const ear=c2=>{c2.ellipse(-40,10,18,24,-.15,0,TAU);};
  c.beginPath();ear(c);outl(c);
  c.fillStyle=col(pal,'skin');c.beginPath();headPath(c);c.fill();
  if(!g){c.save();c.beginPath();headPath(c);c.clip();c.fillStyle=pal.skinS;c.beginPath();c.ellipse(-70,30,60,90,0,0,TAU);c.fill();c.beginPath();c.ellipse(10,96,80,26,0,0,TAU);c.fill();c.restore();}
  c.fillStyle=col(pal,'skin');c.beginPath();ear(c);c.fill();if(!g){c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(-40,12,9,-1.4,1.8);c.stroke();}
  const cap=c2=>{c2.moveTo(-90,-26);c2.bezierCurveTo(-96,-96,-10,-118,40,-96);c2.bezierCurveTo(76,-80,92,-56,88,-34);c2.quadraticCurveTo(0,-56,-90,-26);c2.closePath();};
  c.beginPath();cap(c);outl(c);c.fillStyle=col(pal,'cap');c.fill();
  if(!g){c.save();c.beginPath();cap(c);c.clip();c.fillStyle=pal.capS;c.beginPath();c.ellipse(-84,-40,46,60,0,0,TAU);c.fill();
    c.fillStyle='#fff';c.globalAlpha=.9;sparkle(c,20,-76,16);c.restore();
    c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-60,-34);c.quadraticCurveTo(-40,-50,-30,-44);c.stroke();
    c.fillStyle=INK;c.beginPath();c.arc(-6,-108,8,0,TAU);c.fill();
    hi(c,[30,-102,64,-88,80,-62],6);}
  if(g){c.restore();return;}
  const bl=H.blink(t,seed);const lid=Math.min(1,Math.max(P.lid,bl));const ew=P.ew;
  const eyes=[[16,-6],[58,-6]];
  for(const[ex,ey] of eyes){c.save();c.translate(ex,ey);
    c.beginPath();c.ellipse(0,0,21*ew,28*ew,0,0,TAU);c.fillStyle='#fff';c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();
    c.save();c.beginPath();c.ellipse(0,0,21*ew,28*ew,0,0,TAU);c.clip();
    c.fillStyle=INK;c.beginPath();c.ellipse(4+P.lx*9,4+P.ly*10,10*ew,13*ew,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(8+P.lx*9,-2+P.ly*10,4,0,TAU);c.fill();
    if(lid>0.02){c.fillStyle=pal.skin;c.fillRect(-30,-34,60,62*lid);c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(-26,-34+62*lid-2);c.lineTo(26,-34+62*lid-2);c.stroke();}
    c.restore();c.restore();}
  if(P.stars>0){c.save();c.globalAlpha=P.stars;for(const[ex,ey] of eyes){c.strokeStyle=INK;c.lineWidth=5;c.beginPath();for(let k=0;k<3;k++){const a=k*1.05+t*8;c.moveTo(ex+Math.cos(a)*16,ey+Math.sin(a)*16);c.lineTo(ex-Math.cos(a)*16,ey-Math.sin(a)*16);}c.stroke();}c.restore();}
  c.strokeStyle=INK;c.lineCap='round';c.lineWidth=10;
  const by=-44-P.bh*12;c.beginPath();c.moveTo(-2,by-P.br*-2);c.lineTo(30,by-P.br*9);c.moveTo(44,by-P.br*9);c.lineTo(74,by+P.br*2);c.stroke();
  c.beginPath();c.ellipse(84,22,15,13,0,0,TAU);c.fillStyle=pal.skin;c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();hi(c,[80,15,88,13],3.5);
  const mx=42,my=52,mw=30+P.mo*6,s=P.ms,mo=P.mo;
  c.lineWidth=6;c.strokeStyle=INK;
  if(mo>.08){c.beginPath();c.moveTo(mx-mw,my-s*10);c.quadraticCurveTo(mx,my+s*12-2,mx+mw,my-s*10);c.quadraticCurveTo(mx,my+s*8+mo*44,mx-mw,my-s*10);c.closePath();
    c.fillStyle='#4a0f1c';c.fill();c.save();c.clip();c.fillStyle='#fff';c.fillRect(mx-mw,my-s*12-14,mw*2,16+s*6);c.fillStyle='#ff6b8a';c.beginPath();c.ellipse(mx,my+s*6+mo*40,mw*.6,14,0,0,TAU);c.fill();c.restore();c.stroke();}
  else{c.beginPath();c.moveTo(mx-mw,my-s*10);c.quadraticCurveTo(mx,my+s*14,mx+mw,my-s*10);c.stroke();}
  if(P.sweat>0){c.save();c.globalAlpha=P.sweat;c.fillStyle='#bff4ff';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-10,-70);c.quadraticCurveTo(-24,-44,-10,-38);c.quadraticCurveTo(4,-44,-10,-70);c.fill();c.stroke();c.restore();}
  hi(c,[60,40,74,30],5);
  c.restore();
}
function drawTorso(c,J,P,pal){
  c.save();c.translate(J.hip[0],J.hip[1]);c.rotate(J.L);c.scale(1,P.sq);
  const hood=c2=>{c2.ellipse(-34,-150,46,30,-.35,0,TAU);};
  c.beginPath();hood(c);outl(c);c.fillStyle=col(pal,'hoodS');c.fill();
  c.beginPath();torsoPath(c);outl(c);c.fillStyle=col(pal,'hood');c.fill();
  if(!CUR.g){
    c.save();c.beginPath();torsoPath(c);c.clip();c.fillStyle=pal.hoodS;c.beginPath();c.ellipse(-80,-60,40,130,0,0,TAU);c.fill();c.fillRect(-80,4,170,30);c.restore();
    c.strokeStyle=INK;c.lineWidth=4.5;c.lineJoin='round';
    c.beginPath();c.moveTo(-58,6);c.quadraticCurveTo(2,14,66,4);c.stroke();
    c.beginPath();c.moveTo(-8,-6);c.lineTo(4,-58);c.lineTo(56,-62);c.lineTo(66,-6);c.stroke();
    c.lineWidth=4;c.beginPath();c.moveTo(18,-156);c.quadraticCurveTo(22,-120,16,-98);c.moveTo(40,-152);c.quadraticCurveTo(44,-122,40,-100);c.stroke();
    c.fillStyle='#fff';c.beginPath();c.arc(16,-96,5,0,TAU);c.arc(40,-98,5,0,TAU);c.fill();
    hi(c,[44,-150,66,-132,70,-100],6);hi(c,[70,-80,72,-50],5);
  }
  c.restore();
}
GF.char=function(c,P,t,mode='full',seed=0){
  const pal=PALS[P.pal|0];
  CUR={g:mode==='ghost',buff:P.buff||'#bbb',oc:P.buffO||'rgba(40,34,34,.22)',px:GF.px(c)*P.s};
  const J=joints(P);
  c.save();c.translate(P.x,P.y);c.rotate(P.rot);c.scale(P.s*P.f,P.s);
  if(mode!=='ghost'&&P.shadowOff!==1&&!P.fix){
    c.save();c.fillStyle='rgba(20,16,24,.28)';c.beginPath();c.ellipse(10,-2,120-Math.min(60,(P.flight||0)*.4),14,0,0,TAU);c.fill();c.restore();}
  const lo=[-6,-5];
  limb(c,[J.aB.s,J.aB.e,J.aB.w],40,col(pal,'hood'),col(pal,'hoodS'),lo);prop(c,P.pB,J.aB.h,J.aB.A2,pal,t,P);hand(c,J.aB.h,J.aB.A2,P.hB===1?'open':P.hB===2?'point':'fist',pal);
  if(P.legs){
    for(const lg of[J.lB,J.lF]){limb(c,[lg.h,lg.k,lg.a],58,col(pal,'pants'),col(pal,'pantsS'),lo);
      if(!CUR.g){c.save();c.translate(lg.a[0],lg.a[1]);c.rotate(-lg.A2);c.fillStyle=pal.pantsS;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.ellipse(0,-6,34,14,0,0,TAU);c.fill();c.stroke();c.restore();}
      sneaker(c,[lg.a[0],lg.a[1]+LFT-10],lg.fa,pal);}
  }
  drawTorso(c,J,P,pal);
  const fa=()=>{limb(c,[J.aF.s,J.aF.e,J.aF.w],40,col(pal,'hood'),col(pal,'hoodS'),lo);
    prop(c,P.pF,J.aF.h,J.aF.A2,pal,t,P);hand(c,J.aF.h,J.aF.A2,P.hF===1?'open':P.hF===2?'point':'fist',pal);};
  // a raised front arm goes behind the head so it never covers the face
  const behind=P.aF1>1.95&&P.aF1<4.2&&!P.armFront;
  if(behind)fa();
  drawHead(c,J,P,t,pal,seed);
  if(!behind)fa();
  c.restore();
  return J;
};
})();
