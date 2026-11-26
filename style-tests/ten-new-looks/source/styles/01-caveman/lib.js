// CAVEMAN EXPLAINS - crude boiling-marker drawing library + caveman rig.
(function(){
const H=window.H;
const L={}; window.L=L;
L.INK='#161616'; L.LW=9; L.WOB=2.6;
L.boil=0; L.sc=1;
L.setBoil=(t,rate=10)=>{L.boil=Math.floor(t*rate+1e-6); L.sc=1;};
const jit=(seed,k)=>H.hash(seed*12.9898+k*78.233+L.boil*37.719)*2-1;
L.jit=jit;
const jp=(pts,w,seed)=>pts.map((q,k)=>[q[0]+jit(seed,k*2)*w,q[1]+jit(seed,k*2+1)*w]);

L.sub=(pts,closed,maxL=36)=>{const out=[],n=pts.length,m=closed?n:n-1;
  for(let i=0;i<m;i++){const a=pts[i],b=pts[(i+1)%n];out.push(a);const d=Math.hypot(b[0]-a[0],b[1]-a[1]);const k=Math.floor(d/maxL);
    for(let j=1;j<=k;j++){const f=j/(k+1);out.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]);}}
  if(!closed)out.push(pts[n-1]);return out;};
L.trace=(ctx,p,closed)=>{const n=p.length;ctx.beginPath();if(n<2)return;
  if(closed){const a=p[n-1],b=p[0];ctx.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2);
    for(let i=0;i<n;i++){const c=p[i],d=p[(i+1)%n];ctx.quadraticCurveTo(c[0],c[1],(c[0]+d[0])/2,(c[1]+d[1])/2);}ctx.closePath();}
  else{ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<n-1;i++){const c=p[i],d=p[i+1];ctx.quadraticCurveTo(c[0],c[1],(c[0]+d[0])/2,(c[1]+d[1])/2);}ctx.lineTo(p[n-1][0],p[n-1][1]);}};
L.poly=(ctx,p,closed)=>{ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);if(closed)ctx.closePath();};
L.ellPts=(x,y,rx,ry,n,rot=0)=>{n=n||Math.max(8,Math.min(30,Math.round((Math.abs(rx)+Math.abs(ry))*Math.PI/34)));const p=[],c=Math.cos(rot),s=Math.sin(rot);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,u=Math.cos(a)*rx,v=Math.sin(a)*ry;p.push([x+u*c-v*s,y+u*s+v*c]);}return p;};
// generic wobbly shape
L.shp=(ctx,pts,o={})=>{const seed=o.seed!=null?o.seed:(L.sc++);const w=o.wob!=null?o.wob:L.WOB;const closed=o.closed!==false;
  const P=o.raw?pts:L.sub(pts,closed,o.maxL||36);ctx.lineJoin='round';ctx.lineCap='round';const tr=o.sharp?L.poly:L.trace;
  if(o.fill){tr(ctx,jp(P,w*.8,seed+.37),closed);ctx.fillStyle=o.fill;ctx.fill();}
  if(o.lw!==0){tr(ctx,jp(P,w,seed),closed);ctx.lineWidth=o.lw||L.LW;ctx.strokeStyle=o.ink||L.INK;ctx.stroke();}};
L.ell=(ctx,x,y,rx,ry,o={})=>L.shp(ctx,L.ellPts(x,y,rx,ry,o.n,o.rot||0),Object.assign({},o,{raw:true}));
L.rect=(ctx,x,y,w,h,o={})=>L.shp(ctx,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],o);
L.line=(ctx,pts,o={})=>L.shp(ctx,pts,Object.assign({},o,{closed:false}));
L.limb=(ctx,pts,w,fill,o={})=>{const seed=L.sc++;const P=jp(L.sub(pts,false,28),o.wob!=null?o.wob:L.WOB*.7,seed);ctx.lineCap='round';ctx.lineJoin='round';
  L.trace(ctx,P,false);ctx.strokeStyle=o.ink||L.INK;ctx.lineWidth=w+(o.lw||L.LW)*2;ctx.stroke();ctx.strokeStyle=fill;ctx.lineWidth=w;ctx.stroke();};
L.star=(ctx,x,y,r1,r2,n,o={})=>{const p=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2+(o.rot||0);const r=i%2?r2:r1;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r]);}L.shp(ctx,p,Object.assign({sharp:true,raw:true},o));};
L.bg=(ctx,col)=>{ctx.fillStyle=col;ctx.fillRect(-100,-100,2120,1280);};
L.cam=(ctx,fx,fy,z,r=0)=>{ctx.translate(960,540);if(r)ctx.rotate(r);ctx.scale(z,z);ctx.translate(-fx,-fy);};
L.burst=(ctx,cx,cy,c1,c2,n,rot)=>{ctx.fillStyle=c1;ctx.fillRect(-3000,-3000,8000,8000);ctx.fillStyle=c2;ctx.beginPath();
  for(let i=0;i<n;i++){const a0=rot+i/n*Math.PI*2,a1=a0+Math.PI/n;ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a0)*4000,cy+Math.sin(a0)*4000);ctx.lineTo(cx+Math.cos(a1)*4000,cy+Math.sin(a1)*4000);ctx.closePath();}ctx.fill();};
L.floor=(ctx,y,fill,x0=-1200,x1=3100)=>{L.shp(ctx,[[x0,y],[x1,y],[x1,y+1500],[x0,y+1500]],{fill,maxL:60});};
L.punch=(t,t0,d=.08)=>t<t0?0:H.ease.out(H.seg(t,t0,t0+d));

// ---------- text ----------
L.imp=(ctx,str,x,y,size,o={})=>{ctx.save();ctx.translate(x+jit(91,1)*1.2,y+jit(91,2)*1.2);ctx.rotate((o.rot||0)+jit(91,3)*.006);const sc=o.sc!=null?o.sc:1;ctx.scale(sc,sc);
  if(o.alpha!=null)ctx.globalAlpha=o.alpha;
  ctx.font=`${size}px Anton`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';
  const sh=size*.075;ctx.lineWidth=size*.2;
  if(o.shadow!==false){ctx.strokeStyle=o.shadowCol||L.INK;ctx.strokeText(str,sh,sh);ctx.fillStyle=o.shadowCol||L.INK;ctx.fillText(str,sh,sh);}
  ctx.strokeStyle=L.INK;ctx.strokeText(str,0,0);ctx.fillStyle=o.fill||'#fff';ctx.fillText(str,0,0);ctx.restore();};
L.cap=(ctx,str,x,y,size,o={})=>{ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);const sc=o.sc!=null?o.sc:1;ctx.scale(sc,sc);
  ctx.font=`${size}px "Permanent Marker"`;const w=ctx.measureText(str).width;const pw=size*.42,ph=size*.3;
  L.rect(ctx,-w/2-pw+8,-size/2-ph+10,w+2*pw,size+2*ph,{fill:L.INK,lw:0});
  L.rect(ctx,-w/2-pw,-size/2-ph,w+2*pw,size+2*ph,{fill:o.box||'#fff',lw:8});
  ctx.fillStyle=o.fill||L.INK;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,0,size*.06);ctx.restore();};
L.stamp=(ctx,str,x,y,size,lt,o={})=>{if(lt<0)return;const k=H.ease.out(H.seg(lt,0,.13));const sc=(1+1.7*(1-k));ctx.save();ctx.translate(x,y);ctx.rotate(o.rot!=null?o.rot:-.14);ctx.scale(sc,sc);ctx.globalAlpha=H.clamp(lt/.06);
  const col=o.col||'#E3262B';ctx.font=`${size}px Anton`;const w=ctx.measureText(str).width;
  L.rect(ctx,-w/2-size*.25,-size*.62,w+size*.5,size*1.22,{fill:o.box||null,lw:size*.11,ink:col,wob:4});
  ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(str,0,size*.03);ctx.restore();};

// ---------- pose system ----------
L.DEF={x:0,y:0,s:1,dir:1,rot:0,lean:0,bob:0,sq:1,ht:0,hx:0,hy:0,hs:1,face:0,lx:0,ly:0,lid:0,pup:1,brow:0,browY:0,browT:0,
  mouth:'smile',mo:.5,armL:[.25,.15],armR:[.25,.15],legL:[.06,0],legR:[.06,0],tL:[0,0],tR:[0,0],wL:0,wR:0,armW:1,
  blush:0,sweat:0,cross:0,tired:0,shades:0,shY:0,band:0,open:0,glow:0,noBlink:0,eyeL:1,eyeR:1,seed:0,sparkle:0,
  fur:'#F7941D',spot:'#B8560E',skin:'#F6B98A',skin2:'#E3946A',hair:'#4A2A12'};
L.mix=(a,b,f)=>{const o={};for(const k in b){const x=a[k],y=b[k];
    if(typeof y==='number'&&typeof x==='number')o[k]=x+(y-x)*f;
    else if(Array.isArray(y)&&Array.isArray(x))o[k]=y.map((v,i)=>x[i]+(v-x[i])*f);
    else o[k]=(f<.5&&x!==undefined)?x:y;}
  for(const k in a)if(!(k in o))o[k]=a[k];return o;};
const AC=new WeakMap();
L.anim=(t,keys,base)=>{let full=AC.get(keys);if(!full){full=[];let cur=Object.assign({},L.DEF,base||{});for(const k of keys){cur=Object.assign({},cur,k[1]);full.push([k[0],cur,k[2]||'inOut']);}AC.set(keys,full);}
  if(t<=full[0][0])return Object.assign({},full[0][1]);
  for(let i=0;i<full.length-1;i++){if(t<full[i+1][0]){const f=H.ease[full[i+1][2]](H.seg(t,full[i][0],full[i+1][0]));return L.mix(full[i][1],full[i+1][1],f);}}
  return Object.assign({},full[full.length-1][1]);};

// ---------- rig ----------
const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
L.rot=rot;L.add=add;
const dv=(a,m,len)=>[m*Math.sin(a)*len,Math.cos(a)*len];
L.ik=(S,T,L1,L2,m,lean,bend=1)=>{let v=rot([T[0]-S[0],T[1]-S[1]],-lean);const lx=v[0]*m,ly=v[1];let d=Math.hypot(lx,ly);
  d=Math.min(Math.max(d,Math.abs(L1-L2)+1),L1+L2-.5);const phi=Math.atan2(lx,ly);
  const A=Math.acos(H.clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));const B=Math.acos(H.clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1));
  return[phi+bend*A,-bend*(Math.PI-B)];};
L.toLocal=(P,w)=>[(w[0]-P.x)/(P.s*P.dir),(w[1]-P.y)/P.s];
L.toWorld=(P,l)=>[P.x+l[0]*P.s*P.dir,P.y+l[1]*P.s];
const A1=58,A2=54;
// joints in character-local space (before squash)
L.joints=(P,t)=>{const br=Math.sin(t*2.7+P.seed*1.7)*1.4;const hip=[0,-112+P.bob];const ln=P.lean;
  const J={hip,br};J.neck=add(hip,rot([0,-150-br],ln));J.head=add(add(J.neck,rot([0,-86*P.hs],ln+P.ht)),[P.hx,P.hy]);
  for(const m of[-1,1]){const k=m<0?'L':'R';const S=add(hip,rot([m*64,-128-br],ln));let a=(m<0?P.armL:P.armR).slice();
    const w=m<0?P.wL:P.wR;if(w>0){const T=L.toLocal(P,m<0?P.tL:P.tR);const ik=L.ik(S,T,A1,A2,m,ln,1);a=[a[0]+(ik[0]-a[0])*w,a[1]+(ik[1]-a[1])*w];}
    const E=add(S,rot(dv(a[0],m,A1),ln));const Hd=add(E,rot(dv(a[0]+a[1],m,A2),ln));J['S'+k]=S;J['E'+k]=E;J['H'+k]=Hd;
    J['a'+k]=Math.atan2(Hd[1]-E[1],Hd[0]-E[0])-Math.PI/2;}
  return J;};
L.handWorld=(P,t,side)=>{const J=L.joints(P,t);const h=J['H'+side];return[P.x+h[0]*P.s*P.dir*(1+(1-P.sq)*.6),P.y+h[1]*P.s*P.sq];};

function drawArm(ctx,P,J,k,t){const S=J['S'+k],E=J['E'+k],Hd=J['H'+k];const w=30*Math.sqrt(P.armW);
  L.limb(ctx,[S,E,Hd],w,P.skin);
  if(P.armW>1.08){const mx=(S[0]+E[0])/2,my=(S[1]+E[1])/2;const r=13*(P.armW-1)+14;L.ell(ctx,mx,my-r*.25,r*1.15,r,{fill:P.skin,lw:8});}
  const pr=P['prop'+k];
  ctx.save();ctx.translate(Hd[0],Hd[1]);ctx.rotate(J['a'+k]);
  if(pr)pr(ctx,P,t,J['a'+k]);
  const hr=21*Math.pow(P.armW,.25);
  L.ell(ctx,0,0,hr,hr*1.05,{fill:P.skin,lw:8});
  L.ell(ctx,(k==='L'?1:-1)*hr*.85*(P.dir),-hr*.25,hr*.42,hr*.5,{fill:P.skin,lw:6});
  if(P['top'+k])P['top'+k](ctx,P,t);
  ctx.restore();}

function drawLeg(ctx,P,m){const a=m<0?P.legL:P.legR;const hip=[m*30,-112+P.bob];
  const K=add(hip,dv(a[0],m,50));const F=add(K,dv(a[0]+a[1],m,46));L.limb(ctx,[hip,K,F],34,P.skin);
  L.ell(ctx,F[0]+m*12,F[1]+8,31,16,{fill:P.skin,lw:8,rot:-m*(a[0]+a[1])*.5});}

function drawBody(ctx,P){const B=[[-72,12],[-84,-40],[-74,-100],[-56,-138],[0,-154],[56,-138],[74,-100],[84,-40],[72,12],[0,24]];
  L.shp(ctx,B,{fill:P.skin,raw:true,lw:9});
  const T=[[-60,-136],[-30,-148],[18,-112],[60,-92],[80,-50],[84,0],[88,30]];
  for(let x=66;x>=-88;x-=22){T.push([x,((88-x)/22)%2<1?14:34]);}
  T.push([-88,30],[-84,-10],[-82,-60],[-74,-104]);
  L.shp(ctx,T,{fill:P.fur,sharp:true,raw:false,maxL:40,lw:9});
  const sp=[[-40,-80,12,9],[22,-60,10,8],[-55,-20,9,11],[48,-10,12,9],[-10,-20,8,7],[10,10,10,7],[-60,10,7,6],[40,-80,6,6]];
  for(const s of sp)L.ell(ctx,s[0],s[1],s[2],s[3],{fill:P.spot,lw:0});
  // belt rope
  L.line(ctx,[[-84,-6],[-30,2],[30,2],[84,-6]],{lw:7,ink:'#6B3A12'});}

function eye(ctx,P,ex,ey,rx,ry,lid,t,side){
  L.ell(ctx,ex,ey,rx,ry,{fill:'#fff',lw:7});
  ctx.save();ctx.beginPath();ctx.ellipse(ex,ey,Math.max(1,rx-3),Math.max(1,ry-3),0,0,7);ctx.clip();
  if(P.tired>0){ctx.globalAlpha=P.tired;L.line(ctx,[[ex-rx,ey+4],[ex-rx*.5,ey+1],[ex-rx*.3,ey+8]],{lw:3,ink:'#E04040',wob:1});L.line(ctx,[[ex+rx,ey-6],[ex+rx*.5,ey-2],[ex+rx*.4,ey+10]],{lw:3,ink:'#E04040',wob:1});ctx.globalAlpha=1;}
  const pr=12*P.pup;const cx=-side*P.cross*10;
  const px=ex+H.clamp(P.lx+cx/14,-1.2,1.2)*(rx-pr-3),py=ey+H.clamp(P.ly,-1.2,1.2)*(ry-pr-3);
  ctx.fillStyle=L.INK;ctx.beginPath();ctx.arc(px,py,pr,0,7);ctx.fill();
  if(P.pup>.6){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px-pr*.35,py-pr*.38,pr*.33,0,7);ctx.fill();}
  if(P.sparkle>0){ctx.fillStyle='#fff';L.star(ctx,px+pr*.2,py-pr*.2,pr*.9*P.sparkle,pr*.25,4,{fill:'#fff',lw:0});}
  if(lid>.02){ctx.fillStyle=P.skin;const yl=ey-ry+2*ry*lid;ctx.fillRect(ex-rx-6,ey-ry-6,2*rx+12,yl-(ey-ry-6));}
  ctx.restore();
  if(lid>.02){const yl=ey-ry+2*ry*Math.min(lid,.97);const q=H.clamp((yl-ey)/ry,-1,1);const hw=rx*Math.sqrt(1-q*q)+2;
    L.line(ctx,[[ex-hw,yl],[ex,yl+(lid>.85?5:1)],[ex+hw,yl]],{lw:8});}
  if(P.tired>0){ctx.globalAlpha=P.tired;L.line(ctx,[[ex-rx*.75,ey+ry+5],[ex,ey+ry+15],[ex+rx*.75,ey+ry+5]],{lw:5,ink:'#8E4C6E'});ctx.globalAlpha=1;}}

function fangs(ctx,mx,my){for(const m of[-1,1]){L.shp(ctx,[[mx+m*16-7,my+3],[mx+m*16+7,my+3],[mx+m*16+m*1,my-11]],{fill:'#fff',lw:5,sharp:true,raw:true,wob:1});}}
function mouth(ctx,P,mx,my){const ty=P.mouth,mo=P.mo,dk='#4A1010';
  if(ty==='smile'){L.line(ctx,[[mx-42,my-10],[mx,my+16],[mx+42,my-10]],{lw:9});fangs(ctx,mx,my+5);}
  else if(ty==='grin'){const p=[[mx-50,my-12],[mx+50,my-12],[mx+38,my+18],[mx,my+38],[mx-38,my+18]];L.shp(ctx,p,{fill:dk,lw:0,raw:true});
    ctx.save();L.trace(ctx,p,true);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(mx-60,my-16,120,16);ctx.fillStyle='#E8677A';ctx.beginPath();ctx.ellipse(mx,my+34,26,14,0,0,7);ctx.fill();ctx.restore();
    L.shp(ctx,p,{lw:9,raw:true});}
  else if(ty==='open'||ty==='chew'||ty==='o'){const rx=ty==='o'?14:22+mo*12,ry=ty==='o'?16:4+mo*28;L.ell(ctx,mx,my+6,rx,ry,{fill:dk,lw:8});
    if(ry>14){ctx.fillStyle='#E8677A';ctx.beginPath();ctx.ellipse(mx,my+6+ry*.55,rx*.6,ry*.32,0,0,7);ctx.fill();}}
  else if(ty==='flat'){L.line(ctx,[[mx-34,my+4],[mx,my+6],[mx+34,my+3]],{lw:9});fangs(ctx,mx,my+5);}
  else if(ty==='frown'){L.line(ctx,[[mx-38,my+16],[mx,my-4],[mx+38,my+16]],{lw:9});fangs(ctx,mx,my+5);}
  else if(ty==='wavy'){L.line(ctx,[[mx-40,my+6],[mx-26,my-4],[mx-12,my+8],[mx+2,my-4],[mx+16,my+8],[mx+30,my-4],[mx+42,my+4]],{lw:8,sharp:true,raw:true});}
  else if(ty==='grit'){L.rect(ctx,mx-44,my-14,88,30,{fill:'#fff',lw:8});L.line(ctx,[[mx-40,my+1],[mx+40,my+1]],{lw:5});for(const x of[-22,0,22])L.line(ctx,[[mx+x,my-12],[mx+x,my+14]],{lw:5});}
  else if(ty==='smirk'){L.line(ctx,[[mx-34,my+8],[mx+8,my+8],[mx+40,my-14]],{lw:9});fangs(ctx,mx-6,my+11);}
  else if(ty==='yawn'){L.ell(ctx,mx,my+14,30,40*mo+6,{fill:dk,lw:8});}}

function drawHead(ctx,P,t,J){const hc=J.head;ctx.save();ctx.translate(hc[0],hc[1]);ctx.rotate(P.lean+P.ht);ctx.scale(P.hs,P.hs);
  const f=P.face;const sk=P.skin;
  // ears
  L.ell(ctx,-104+f*10,6,22,27,{fill:sk,lw:8});L.ell(ctx,104+f*10,6,22,27,{fill:sk,lw:8});
  const cut=-66;const open=P.open;
  const skull=()=>{L.ell(ctx,0,0,108,99,{fill:sk,lw:9,seed:501});};
  const hair=()=>{const p=[];const n=12;for(let i=0;i<=n;i++){const a=Math.PI*(1.1+.8*i/n);const r=(i===0||i===n)?92:(i%2?98:132+(i%4===0?12:0));p.push([Math.cos(a)*r*1.0+f*8,Math.sin(a)*r*.95-4]);}
    p.push([92,-40],[72,-70],[52,-52],[28,-74],[4,-56],[-22,-74],[-46,-54],[-70,-72],[-94,-40]);L.shp(ctx,p,{fill:P.hair,sharp:true,raw:true,lw:8});
    if(P.band>0){L.line(ctx,[[-104,-58],[-40,-70],[40,-70],[104,-58]],{lw:30,ink:L.INK});L.line(ctx,[[-102,-58],[-40,-70],[40,-70],[102,-58]],{lw:16,ink:'#E8312F'});}};
  if(open>0.01){
    ctx.save();ctx.beginPath();ctx.rect(-200,cut,400,300);ctx.clip();skull();ctx.restore();
    // brain
    const by=cut-6-48*open;L.ell(ctx,0,by,82,52,{fill:'#FF9EC4',lw:8});
    for(const s of[[-40,-12],[0,-24],[36,-8],[-14,14],[30,18]])L.line(ctx,[[by*0+s[0]-18,by+s[1]],[s[0]-6,by+s[1]-10],[s[0]+6,by+s[1]+6],[s[0]+18,by+s[1]-4]],{lw:5,ink:'#C2457A'});
    L.ell(ctx,0,cut+12,92,22,{fill:sk,lw:0});
    const zz=[];for(let x=-104;x<=104;x+=16)zz.push([x,cut+((x+104)/16%2?8:-6)]);L.line(ctx,zz,{lw:7,sharp:true,raw:true});
    ctx.save();ctx.translate(100,cut);ctx.rotate(-open*1.9);ctx.translate(-100,-cut);ctx.beginPath();ctx.rect(-200,-300,400,300+cut);ctx.clip();skull();hair();ctx.restore();
  } else {skull();}
  // stubble
  ctx.fillStyle='rgba(90,45,15,0.16)';ctx.beginPath();ctx.ellipse(f*16,58,78,38,0,0,7);ctx.fill();
  if(P.glow>0){ctx.save();ctx.beginPath();ctx.ellipse(0,0,104,95,0,0,7);ctx.clip();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(f*20,120,10,f*20,60,170);
    g.addColorStop(0,`rgba(90,200,255,${.85*P.glow})`);g.addColorStop(1,'rgba(40,120,255,0)');ctx.fillStyle=g;ctx.fillRect(-120,-120,240,240);ctx.restore();}
  if(open<=0.01)hair();
  // eyes
  const bl=P.noBlink?0:H.blink(t,P.seed);const lid=H.clamp(P.lid+bl);
  const ex=40,ey=-6;eye(ctx,P,-ex+f*24,ey,30*P.eyeL,37*P.eyeL,lid,t,-1);eye(ctx,P,ex+f*24,ey,30*P.eyeR,37*P.eyeR,lid,t,1);
  // unibrow
  const by=-50+P.browY-(P.eyeL>1.05||P.eyeR>1.05?8:0),b=P.brow;
  const bp=[-84,-44,0,44,84].map((x,i)=>{const end=(i===0||i===4);const midW=(i===2)?1:(end?-.55:.3);return[x+f*24,by-14*b*midW+x*P.browT*.18];});
  L.line(ctx,bp,{lw:21});
  // nose
  L.ell(ctx,f*30,28,23,18,{fill:P.skin2,lw:8});
  mouth(ctx,P,f*22,64);
  if(P.blush>0){ctx.globalAlpha=P.blush*.6;ctx.fillStyle='#FF6F8E';ctx.beginPath();ctx.ellipse(-62+f*20,40,18,10,0,0,7);ctx.ellipse(66+f*20,40,18,10,0,0,7);ctx.fill();ctx.globalAlpha=1;}
  if(P.shades>0){ctx.save();ctx.translate(f*24,P.shY);for(const m of[-1,1]){L.shp(ctx,[[m*6,-30],[m*82,-34],[m*76,10],[m*48,26],[m*14,14]],{fill:'#111',lw:8,raw:true});}
    L.line(ctx,[[-90,-28],[90,-28]],{lw:12});ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-64,-20);ctx.lineTo(-48,-6);ctx.moveTo(30,-20);ctx.lineTo(46,-6);ctx.stroke();ctx.restore();}
  if(P.sweat>0){const k=(t*1.3)%1;ctx.globalAlpha=P.sweat*(1-k*.6);for(const s of[[112,-40],[-118,-10]]){const y=s[1]+k*40;L.shp(ctx,[[s[0],y-26],[s[0]+12,y],[s[0],y+12],[s[0]-12,y]],{fill:'#8FDBFF',lw:6,raw:true});}ctx.globalAlpha=1;}
  ctx.restore();}

L.cave=(ctx,P,t)=>{ctx.save();ctx.translate(P.x,P.y);if(P.rot)ctx.rotate(P.rot);ctx.scale(P.s*P.dir,P.s);ctx.scale(1+(1-P.sq)*.6,P.sq);
  const J=L.joints(P,t);
  if(P.under)P.under(ctx,P,t,J);
  drawLeg(ctx,P,-1);drawLeg(ctx,P,1);
  ctx.save();ctx.translate(J.hip[0],J.hip[1]);ctx.rotate(P.lean);ctx.scale(1,1+J.br*.008);drawBody(ctx,P);ctx.restore();
  if(P.armsBack){drawArm(ctx,P,J,'L',t);drawArm(ctx,P,J,'R',t);}
  drawHead(ctx,P,t,J);
  if(P.mid)P.mid(ctx,P,t,J);
  if(!P.armsBack){drawArm(ctx,P,J,'L',t);drawArm(ctx,P,J,'R',t);}
  if(P.top)P.top(ctx,P,t,J);
  ctx.restore();return J;};

// ---------- cycles ----------
const W=(m,a)=>a*m; // world-direction angle -> side angle
L.run=(ph,amp=1)=>{const s=Math.sin(ph),c=Math.cos(ph);return{
  legR:[W(1,.85*s*amp),W(1,-(.9+.6*c)*amp*.8)],legL:[W(-1,-.85*s*amp),W(-1,-(.9-.6*c)*amp*.8)],
  armR:[W(1,-.9*s*amp),W(1,1.5)],armL:[W(-1,.9*s*amp),W(-1,1.5)],bob:-Math.abs(Math.sin(ph))*20*amp};};
L.walk=(ph,amp=1)=>{const s=Math.sin(ph);return{legR:[W(1,.45*s*amp),W(1,-.25*Math.max(0,-Math.cos(ph))*amp)],legL:[W(-1,-.45*s*amp),W(-1,-.25*Math.max(0,Math.cos(ph))*amp)],
  armR:[W(1,-.5*s*amp),W(1,.4)],armL:[W(-1,.5*s*amp),W(-1,.4)],bob:-Math.abs(Math.cos(ph))*7*amp};};

// ---------- the two forces ----------
L.force=(ctx,kind,x,y,s,o,t)=>{o=o||{};const ln=o.lean||0,sq=o.sq||1;const seed=kind==='S'?3:7;
  ctx.save();ctx.translate(x,y);ctx.rotate(ln);ctx.scale(s*(1+(1-sq)*.6)*(o.dir||1),s*sq);
  const col=kind==='S'?'#6FD94A':'#9C7BE6',col2=kind==='S'?'#4CB52E':'#7A5BC4';
  const by=kind==='S'?-112:-84,rx=kind==='S'?70:88,ry=kind==='S'?82:70;
  const lp=o.legs||0;
  for(const m of[-1,1]){const sw=Math.sin(lp)*m*14;L.limb(ctx,[[m*28,by+ry-20],[m*30+sw,-6]],22,col2);L.ell(ctx,m*34+sw,0,20,11,{fill:col2,lw:7});}
  // arm toward target (local)
  const sh=[(o.armSide||1)*rx*.85,by+6];let hand=[sh[0]+(o.armSide||1)*40,sh[1]+40];
  if(o.target){const tl=[((o.target[0]-x)/s)/(o.dir||1),(o.target[1]-y)/(s*sq)];const tr=L.rot([tl[0],tl[1]],-ln);const d=[tr[0]-sh[0],tr[1]-sh[1]];const dl=Math.hypot(d[0],d[1])||1;hand=[sh[0]+d[0]/dl*62,sh[1]+d[1]/dl*62];}
  const other=[-(o.armSide||1)*rx*.85,by+6];const oh=o.wave?[other[0]-(o.armSide||1)*30,other[1]-60+Math.sin(t*14)*12]:[other[0]-(o.armSide||1)*30,other[1]+44];
  L.limb(ctx,[other,oh],20,col2);
  if(kind==='S'){const fl=[];const n=9;for(let i=0;i<=n;i++){const a=Math.PI*(1.15+.7*i/n);const r=i%2?ry*.8:ry*1.35+Math.sin(t*20+i)*6;fl.push([Math.cos(a)*r*.9,by+Math.sin(a)*r]);}L.shp(ctx,fl,{fill:'#FFB21E',sharp:true,raw:true,lw:8});}
  L.ell(ctx,0,by,rx,ry,{fill:col,lw:9});
  const lx=o.lx||0;
  if(kind==='S'){
    L.shp(ctx,[[8,by+12],[-14,by+40],[0,by+40],[-10,by+66],[18,by+32],[4,by+32],[14,by+12]],{fill:'#FFE14D',sharp:true,raw:true,lw:6});
    for(const m of[-1,1]){L.ell(ctx,m*27,by-26,21,24,{fill:'#fff',lw:7});ctx.fillStyle=L.INK;ctx.beginPath();ctx.arc(m*27+lx*8,by-24,9,0,7);ctx.fill();
      L.line(ctx,[[m*48,by-58],[m*10,by-48]],{lw:10});}
    const mo=o.mouth==='o';if(mo)L.ell(ctx,0,by+6,14,16,{fill:'#4A1010',lw:7});else{const p=[[-30,by-2],[30,by-2],[0,by+22]];L.shp(ctx,p,{fill:'#4A1010',lw:7,raw:true});}
  } else {
    // nightcap
    const sw=Math.sin(t*2.4)*8;L.shp(ctx,[[-70,by-48],[70,by-48],[60,by-82],[130+sw,by-60],[150+sw,by-20]],{fill:'#4C5BD4',lw:8,raw:true});
    L.line(ctx,[[-68,by-52],[0,by-62],[66,by-52]],{lw:14,ink:'#fff'});
    L.ell(ctx,152+sw,by-14,16,16,{fill:'#fff',lw:7});
    for(const m of[-1,1]){L.ell(ctx,m*30,by-14,22,20,{fill:'#fff',lw:7});ctx.fillStyle=L.INK;ctx.beginPath();ctx.arc(m*30+lx*8,by-8,8,0,7);ctx.fill();
      ctx.fillStyle=col;ctx.fillRect(m*30-24,by-38,48,22);L.line(ctx,[[m*30-21,by-16],[m*30+21,by-14]],{lw:7});}
    if(o.mouth==='o')L.ell(ctx,0,by+30,12,14,{fill:'#4A1010',lw:7});else L.line(ctx,[[-20,by+30],[20,by+28]],{lw:8});
    if(o.zz!==false){ctx.save();ctx.font='46px "Permanent Marker"';ctx.fillStyle=L.INK;for(let i=0;i<2;i++){const k=((t*.6+i*.5)%1);ctx.globalAlpha=Math.sin(k*Math.PI);ctx.fillText('z',100+k*50+i*10,by-110-k*70);}ctx.restore();}
  }
  L.limb(ctx,[sh,hand],20,col2);L.ell(ctx,hand[0],hand[1],15,15,{fill:col2,lw:7});
  ctx.restore();
  const hr=L.rot([hand[0]*s*(1+(1-sq)*.6)*(o.dir||1),hand[1]*s*sq],ln);return[x+hr[0],y+hr[1]];};

L.rope=(ctx,a,b,sag)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag];const sd=L.sc++;L.line(ctx,[a,m,b],{lw:22,maxL:30,seed:sd});L.line(ctx,[a,m,b],{lw:10,ink:'#C98A3C',maxL:30,seed:sd});};
})();
