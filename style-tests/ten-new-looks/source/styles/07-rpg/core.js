// LIFE IS AN RPG — core: utils, hero rig, NPCs, items, enemies.
(function(){
const R7 = window.R7 = {};
const OL = R7.OL = '#1b1431';
const TAU = Math.PI*2;
R7.F1 = '"Lilita One"'; R7.F2 = '"Russo One"';

// ---------- generic interpolation ----------
function mix(a,b,f){
  if(typeof a==='number' && typeof b==='number') return a+(b-a)*f;
  if(Array.isArray(a) && Array.isArray(b)) return a.map((v,i)=>mix(v,b[i],f));
  if(a && b && typeof a==='object' && typeof b==='object'){
    const o={}; for(const k in a) o[k]=(k in b)?mix(a[k],b[k],f):a[k];
    for(const k in b) if(!(k in a)) o[k]=b[k]; return o;
  }
  return f<0.5?a:b;
}
R7.mix=mix;
// keyframes: [[t,val,ease],...] ease = easing of the segment arriving at that key
R7.kf=function(t,ks){
  if(t<=ks[0][0]) return ks[0][1];
  for(let i=1;i<ks.length;i++){
    if(t<ks[i][0]){ const a=ks[i-1], b=ks[i]; const f=H.ease[b[2]||'inOut'](H.clamp((t-a[0])/(b[0]-a[0]))); return mix(a[1],b[1],f); }
  }
  return ks[ks.length-1][1];
};
R7.rr=function(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();};
R7.fillStroke=function(ctx,fill,lw=6,ol=OL){ if(lw>0){ctx.lineJoin='round';ctx.lineWidth=lw;ctx.strokeStyle=ol;ctx.stroke();} ctx.fillStyle=fill;ctx.fill(); };
R7.olFill=function(ctx,fill,lw=6,ol=OL){ ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=lw*2;ctx.strokeStyle=ol;ctx.stroke();ctx.fillStyle=fill;ctx.fill(); };
// text with outline + drop
R7.txt=function(ctx,s,x,y,o={}){
  ctx.save(); ctx.font=o.font||`86px ${R7.F1}`; ctx.textAlign=o.align||'center'; ctx.textBaseline=o.base||'middle';
  if(o.ls) ctx.letterSpacing=o.ls;
  ctx.lineJoin='round';
  if(o.drop!==false){ ctx.fillStyle=o.dropC||OL; ctx.strokeStyle=o.dropC||OL; ctx.lineWidth=(o.sw||12); const d=o.dd||7; ctx.strokeText(s,x,y+d); ctx.fillText(s,x,y+d); }
  if(o.sw!==0){ ctx.strokeStyle=o.stroke||OL; ctx.lineWidth=o.sw||12; ctx.strokeText(s,x,y); }
  if(o.grad){ const m=ctx.measureText(s); const hh=parseInt(ctx.font)||80; const g=ctx.createLinearGradient(0,y-hh*0.45,0,y+hh*0.4); o.grad.forEach((c,i)=>g.addColorStop(i/(o.grad.length-1),c)); ctx.fillStyle=g; }
  else ctx.fillStyle=o.fill||'#fff';
  ctx.fillText(s,x,y);
  ctx.restore();
};

// ---------- HERO RIG ----------
const PAL = R7.PAL = {skin:'#ffd4b6',skinS:'#f0a98d',hair:'#2b2250',hairH:'#5b4fa3',hood:'#22c6b6',hoodS:'#14908a',hoodH:'#8af5e8',pants:'#363c86',pantsS:'#252963',band:'#ff3b5c',bandS:'#c4213f',shoe:'#f7f5ff',shoeS:'#c5c1e8',sole:'#ff3b5c',ol:OL};
R7.palAlt=function(h,s){ // palette variant for other players: hoodie hue
  return Object.assign({},PAL,{hood:`hsl(${h},70%,58%)`,hoodS:`hsl(${h},65%,40%)`,hoodH:`hsl(${h},90%,80%)`,band:`hsl(${(h+150)%360},85%,60%)`,bandS:`hsl(${(h+150)%360},70%,42%)`,hair:s||PAL.hair});
};
const WHITE={skin:'#fff',skinS:'#fff',hair:'#fff',hairH:'#fff',hood:'#fff',hoodS:'#fff',hoodH:'#fff',pants:'#fff',pantsS:'#fff',band:'#fff',bandS:'#fff',shoe:'#fff',shoeS:'#fff',sole:'#fff',ol:'#fff',mono:1};
R7.WHITE=WHITE;
const G = R7.G = {T:100,R:92,UA:56,FA:52,TH:58,SH:56,AW:31,LW:37,ol:6};
const P0 = R7.P0 = {x:0,y:0,s:1,face:1,rot:0,lean:0,sq:1,head:0,aF:[0.2,0.3],aB:[-0.15,0.3],lF:[0.06,-0.04],lB:[-0.06,-0.04],
  eye:1,happy:0,brow:0,mouth:'smile',px:0,py:0,blush:0.5,sweat:0,bags:0,tail:0,tailW:0,holdF:null,holdB:null,flash:0,tint:null,stars:0,glow:0};
R7.pose=(o)=>Object.assign({},P0,o||{});

function legPts(o,l){const k=[o[0]+G.TH*Math.sin(l[0]),o[1]+G.TH*Math.cos(l[0])];const f=l[0]+l[1];const a=[k[0]+G.SH*Math.sin(f),k[1]+G.SH*Math.cos(f)];return [o,k,a,f];}
function armPts(o,a,lean){const s=a[0]+lean;const e=[o[0]+G.UA*Math.sin(s),o[1]+G.UA*Math.cos(s)];const f=s+a[1];const h=[e[0]+G.FA*Math.sin(f),e[1]+G.FA*Math.cos(f)];return [o,e,h,f];}
// ground distance from hip (local) = lowest foot bottom
R7.footY=function(P){const a=legPts([-10,0],P.lB),b=legPts([10,0],P.lF);return Math.max(a[2][1],b[2][1])+14;};
R7.plant=function(P,gy){P.y=gy-R7.footY(P)*(P.s||1);return P;};

function bone(ctx,pts,w,fill,shade,pal){
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.strokeStyle=pal.ol;ctx.lineWidth=w+G.ol*2;ctx.stroke();
  ctx.strokeStyle=fill;ctx.lineWidth=w;ctx.stroke();
  if(shade&&!pal.mono){ctx.save();ctx.translate(-w*0.2,w*0.05);ctx.strokeStyle=shade;ctx.lineWidth=w*0.34;ctx.stroke();ctx.restore();}
}
function shoe(ctx,p,ang,pal,back){
  ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(-H.clamp(ang,-0.9,1.3)*0.55);
  R7.rr(ctx,-16,-12,52,26,12);ctx.lineWidth=G.ol*2;ctx.strokeStyle=pal.ol;ctx.stroke();ctx.fillStyle=back?pal.shoeS:pal.shoe;ctx.fill();
  if(!pal.mono){ctx.fillStyle=pal.sole;ctx.fillRect(-14,6,48,6);ctx.fillStyle=back?pal.shoeS:'#fff';ctx.beginPath();ctx.arc(18,-3,4,0,TAU);ctx.fill();}
  ctx.restore();
}
function hand(ctx,p,pal,back){ctx.beginPath();ctx.arc(p[0],p[1],17,0,TAU);ctx.lineWidth=G.ol*2;ctx.strokeStyle=pal.ol;ctx.stroke();ctx.fillStyle=back?pal.skinS:pal.skin;ctx.fill();}

R7.heroAt=function(ctx,P){ // draws hero + optional flash overlay
  heroRaw(ctx,P,P.pal||PAL);
  if(P.flash>0){ctx.save();ctx.globalAlpha=H.clamp(P.flash);heroRaw(ctx,P,WHITE);ctx.restore();}
  if(P.tint){ctx.save();ctx.globalAlpha=P.tint[1];heroRaw(ctx,P,Object.assign({},WHITE,{skin:P.tint[0],skinS:P.tint[0],hair:P.tint[0],hairH:P.tint[0],hood:P.tint[0],hoodS:P.tint[0],hoodH:P.tint[0],pants:P.tint[0],pantsS:P.tint[0],band:P.tint[0],bandS:P.tint[0],shoe:P.tint[0],shoeS:P.tint[0],sole:P.tint[0],ol:P.tint[0]}));ctx.restore();}
};
function heroRaw(ctx,P,pal){
  const s=P.s||1, fy=R7.footY(P);
  ctx.save();
  ctx.translate(P.x,P.y); ctx.scale(s*(P.face||1),s); if(P.rot)ctx.rotate(P.rot);
  const sq=P.sq||1; ctx.translate(0,fy); ctx.scale(1/Math.sqrt(sq),sq); ctx.translate(0,-fy);
  const lean=P.lean, T=G.T, cl=Math.cos(lean), sl=Math.sin(lean);
  const neck=[sl*T,-cl*T], sh=[sl*T*0.84,-cl*T*0.84];
  const shB=[sh[0]-12*cl,sh[1]-12*sl], shF=[sh[0]+8*cl,sh[1]+8*sl];
  const AB=armPts(shB,P.aB,lean), AF=armPts(shF,P.aF,lean);
  const LB=legPts([-11,0],P.lB), LF=legPts([11,0],P.lF);
  // back arm
  bone(ctx,[AB[0],AB[1],AB[2]],G.AW,pal.hoodS,null,pal);
  if(P.holdB) R7.item(ctx,P.holdB,AB[2],AB[3],pal);
  hand(ctx,AB[2],pal,true);
  // legs
  bone(ctx,[LB[0],LB[1],LB[2]],G.LW,pal.pantsS,null,pal); shoe(ctx,LB[2],LB[3],pal,true);
  bone(ctx,[LF[0],LF[1],LF[2]],G.LW,pal.pants,pal.pantsS,pal); shoe(ctx,LF[2],LF[3],pal,false);
  // torso
  ctx.save(); ctx.rotate(lean);
  ctx.beginPath(); ctx.moveTo(-36,14); ctx.lineTo(38,14); ctx.quadraticCurveTo(44,-T*0.5,40,-T*0.86); ctx.quadraticCurveTo(2,-T*1.06,-38,-T*0.88); ctx.quadraticCurveTo(-44,-T*0.5,-36,14); ctx.closePath();
  ctx.lineJoin='round'; ctx.lineWidth=G.ol*2; ctx.strokeStyle=pal.ol; ctx.stroke(); ctx.fillStyle=pal.hood; ctx.fill();
  if(!pal.mono){
    ctx.save(); ctx.clip(); ctx.fillStyle=pal.hoodS; ctx.fillRect(-60,-T*1.2,40,T*1.4); ctx.fillRect(-60,0,140,20);
    ctx.fillStyle=pal.hoodH; ctx.fillRect(30,-T*0.85,6,T*0.7);
    ctx.strokeStyle=pal.hoodS; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-6,-22); ctx.quadraticCurveTo(14,-34,34,-22); ctx.stroke();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(-8,-T*0.62); ctx.lineTo(8,-T*0.62); ctx.lineTo(0,-T*0.48);ctx.closePath(); ctx.fill(); // chest emblem
    ctx.restore();
    // drawstrings
    ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(12,-T*0.86); ctx.lineTo(10,-T*0.66); ctx.moveTo(24,-T*0.84); ctx.lineTo(25,-T*0.64); ctx.stroke();
  }
  ctx.restore();
  // head
  ctx.save(); ctx.translate(neck[0],neck[1]); ctx.rotate(lean+P.head); ctx.translate(4,-G.R*0.7);
  R7.head(ctx,P,pal); ctx.restore();
  // front arm
  bone(ctx,[AF[0],AF[1],AF[2]],G.AW,pal.hood,pal.hoodS,pal);
  if(P.holdF) R7.item(ctx,P.holdF,AF[2],AF[3],pal);
  hand(ctx,AF[2],pal,false);
  ctx.restore();
}
R7.handPos=function(P,which){ // world position of a hand (for attaching things)
  const s=P.s||1, fy=R7.footY(P), sq=P.sq||1, lean=P.lean, T=G.T, cl=Math.cos(lean), sl=Math.sin(lean);
  const sh=[sl*T*0.84,-cl*T*0.84]; const o=which==='B'?[sh[0]-12*cl,sh[1]-12*sl]:[sh[0]+8*cl,sh[1]+8*sl];
  const A=armPts(o,which==='B'?P.aB:P.aF,lean); let x=A[2][0], y=A[2][1];
  y=fy+(y-fy)*sq; x=x/Math.sqrt(sq);
  if(P.rot){const c=Math.cos(P.rot),sn=Math.sin(P.rot);[x,y]=[x*c-y*sn,x*sn+y*c];}
  return [P.x+x*s*(P.face||1), P.y+y*s];
};
R7.headPos=function(P){const s=P.s||1,lean=P.lean,T=G.T;const fy=R7.footY(P),sq=P.sq||1;let x=Math.sin(lean)*T*1.6,y=-Math.cos(lean)*T-G.R*0.75;y=fy+(y-fy)*sq;return [P.x+x*s*(P.face||1),P.y+y*s];};

R7.head=function(ctx,P,pal){
  const R=G.R; const t=P._t||0;
  const lw=G.ol*2;
  // headband tails (behind head)
  if(!pal.mono||true){
    const wv=P.tailW||0, lift=P.tail||0;
    for(let i=0;i<2;i++){
      const a=0.35+lift*0.9+i*0.35+Math.sin(t*14+i*1.7)*0.12*(0.3+wv);
      ctx.save(); ctx.translate(-R*0.92,-R*0.42); ctx.rotate(Math.PI-a+0.2);
      const L=70+i*12, wob=Math.sin(t*16+i)*8*(0.2+wv);
      ctx.beginPath(); ctx.moveTo(0,-9); ctx.quadraticCurveTo(L*0.5,-12+wob,L,-4+wob*1.5); ctx.lineTo(L-6,10+wob*1.5); ctx.quadraticCurveTo(L*0.5,8+wob,0,9); ctx.closePath();
      ctx.lineWidth=lw; ctx.strokeStyle=pal.ol; ctx.lineJoin='round'; ctx.stroke(); ctx.fillStyle=i?pal.bandS:pal.band; ctx.fill(); ctx.restore();
    }
  }
  // head shape
  ctx.beginPath(); ctx.ellipse(0,0,R,R*0.9,0,0,TAU); ctx.lineWidth=lw; ctx.strokeStyle=pal.ol; ctx.stroke(); ctx.fillStyle=pal.skin; ctx.fill();
  if(!pal.mono){ ctx.save(); ctx.clip(); ctx.fillStyle=pal.skinS; ctx.beginPath(); ctx.ellipse(-R*0.95,R*0.15,R*0.55,R*0.9,0,0,TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0,R*1.25,R*1.1,R*0.5,0,0,TAU); ctx.fill(); ctx.restore(); }
  // hair
  const hp=[[-1.03,0.3],[-1.0,-0.35],[-1.28,-0.55],[-0.92,-0.72],[-1.02,-1.08],[-0.55,-0.92],[-0.42,-1.3],[-0.12,-0.98],[0.22,-1.26],[0.38,-0.9],[0.8,-1.0],[0.74,-0.68],[1.05,-0.5],[0.72,-0.45],[0.62,-0.22],[0.44,-0.42],[0.2,-0.25],[0.02,-0.44],[-0.36,-0.4],[-0.55,-0.05],[-0.62,0.32],[-0.82,0.5]];
  ctx.beginPath(); hp.forEach(([x,y],i)=>{ const X=x*R, Y=y*R; i?ctx.lineTo(X,Y):ctx.moveTo(X,Y); }); ctx.closePath();
  ctx.lineWidth=lw; ctx.strokeStyle=pal.ol; ctx.lineJoin='round'; ctx.stroke(); ctx.fillStyle=pal.hair; ctx.fill();
  if(!pal.mono){ ctx.strokeStyle=pal.hairH; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-0.6*R,-0.78*R); ctx.quadraticCurveTo(-0.2*R,-0.95*R,0.25*R,-0.82*R); ctx.stroke(); }
  // headband
  ctx.beginPath(); ctx.moveTo(-0.97*R,-0.36*R); ctx.quadraticCurveTo(0,-0.78*R,0.93*R,-0.46*R);
  ctx.lineCap='butt'; ctx.lineWidth=24+lw; ctx.strokeStyle=pal.ol; ctx.stroke(); ctx.lineWidth=24; ctx.strokeStyle=pal.band; ctx.stroke();
  if(!pal.mono){ctx.lineWidth=5; ctx.strokeStyle='#ff8aa0'; ctx.beginPath(); ctx.moveTo(-0.3*R,-0.6*R); ctx.quadraticCurveTo(0.3*R,-0.68*R,0.8*R,-0.52*R); ctx.stroke();}
  // knot
  ctx.beginPath(); ctx.arc(-0.94*R,-0.4*R,13,0,TAU); ctx.lineWidth=lw; ctx.stroke(); ctx.fillStyle=pal.bandS; ctx.fill();
  // ear
  ctx.beginPath(); ctx.ellipse(-0.36*R,0.12*R,15,19,0,0,TAU); ctx.lineWidth=lw; ctx.strokeStyle=pal.ol; ctx.stroke(); ctx.fillStyle=pal.skin; ctx.fill();
  if(pal.mono) return;
  ctx.strokeStyle=pal.skinS; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(-0.36*R,0.12*R,7,-1,1.6); ctx.stroke();
  // face
  const ex=P.px||0, ey=P.py||0;
  if(P.blush>0){ ctx.fillStyle=`rgba(255,110,140,${0.45*P.blush})`; ctx.beginPath(); ctx.ellipse(0.02*R,0.34*R,17,10,0,0,TAU); ctx.ellipse(0.78*R,0.32*R,10,9,0,0,TAU); ctx.fill(); }
  if(P.bags>0){ ctx.strokeStyle=`rgba(120,70,140,${0.7*P.bags})`; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(0.14*R+ex,0.08*R+ey,15,0.3,2.8); ctx.moveTo(0.72*R+ex,0.2*R+ey); ctx.arc(0.6*R+ex,0.08*R+ey,12,0.3,2.6); ctx.stroke(); }
  const open=H.clamp(P.eye), hap=P.happy||0;
  const eyes=[[0.14*R,0,1],[0.6*R,-0.01*R,0.82]];
  for(const [x,y,k] of eyes){
    ctx.save(); ctx.translate(x+ex,y+ey); ctx.scale(k,1);
    if(P.stars>0.5){ star(ctx,0,0,22,9,'#ffd23f'); ctx.restore(); continue; }
    if(hap>0.5){ ctx.strokeStyle=OL; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.arc(0,8,14,Math.PI*1.12,Math.PI*1.88); ctx.stroke(); }
    else if(open<0.15){ ctx.strokeStyle=OL; ctx.lineWidth=6; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-12,4); ctx.quadraticCurveTo(0,10,12,4); ctx.stroke(); }
    else { const h=19*open; ctx.fillStyle=OL; ctx.beginPath(); ctx.ellipse(0,2,11,h,0,0,TAU); ctx.fill();
      ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(3,2-h*0.45,4.5,Math.min(6,h*0.35),0,0,TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-4,2+h*0.45,2.4,0,TAU); ctx.fill();
      if(open<0.75){ ctx.fillStyle=pal.skin; ctx.fillRect(-16,2-21,32,21*(1-open)*1.15); ctx.strokeStyle=OL; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(-14,2-21+21*(1-open)*1.15); ctx.lineTo(14,2-21+21*(1-open)*1.15); ctx.stroke(); }
    }
    ctx.restore();
  }
  // brows: brow>0 angry (inner down), brow<0 sad (inner up)
  const b=P.brow||0;
  ctx.strokeStyle=OL; ctx.lineWidth=7; ctx.lineCap='round';
  ctx.beginPath();
  ctx.moveTo(0.0*R+ex,-0.27*R+ey-b*2); ctx.lineTo(0.26*R+ex,-0.27*R+ey+b*9);
  ctx.moveTo(0.5*R+ex,-0.28*R+ey+b*9); ctx.lineTo(0.7*R+ex,-0.29*R+ey-b*2);
  ctx.stroke();
  // nose hint
  ctx.strokeStyle=pal.skinS; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(0.42*R+ex,0.16*R+ey); ctx.lineTo(0.47*R+ex,0.2*R+ey); ctx.stroke();
  R7.mouth(ctx,P.mouth,0.38*R+ex*1.2,0.43*R+ey,P);
  if(P.sweat>0){ ctx.save(); ctx.globalAlpha=H.clamp(P.sweat); ctx.translate(0.92*R,-0.15*R+((t*2)%1)*14); ctx.beginPath(); ctx.moveTo(0,-16); ctx.quadraticCurveTo(12,4,0,8); ctx.quadraticCurveTo(-12,4,0,-16); ctx.fillStyle='#8fe3ff'; ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke(); ctx.fill(); ctx.restore(); }
};
R7.mouth=function(ctx,m,x,y,P){
  ctx.save(); ctx.translate(x,y); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle=OL; ctx.lineWidth=6;
  const dark='#4a1230', tongue='#ff6f8e';
  if(m==='smile'){ ctx.beginPath(); ctx.moveTo(-15,-3); ctx.quadraticCurveTo(0,13,15,-3); ctx.stroke(); }
  else if(m==='grin'||m==='yell'){ const h=m==='yell'?30:22; ctx.beginPath(); ctx.moveTo(-21,-5); ctx.lineTo(21,-5); ctx.quadraticCurveTo(20,h,0,h); ctx.quadraticCurveTo(-20,h,-21,-5); ctx.closePath(); ctx.fillStyle=dark; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle='#fff'; ctx.fillRect(-22,-6,44,9); ctx.fillStyle=tongue; ctx.beginPath(); ctx.ellipse(0,h,14,9,0,0,TAU); ctx.fill(); ctx.restore(); ctx.stroke(); }
  else if(m==='open'||m==='o'){ const k=m==='o'?0.55:1; ctx.beginPath(); ctx.ellipse(0,4,12*k,16*k,0,0,TAU); ctx.fillStyle=dark; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle=tongue; ctx.beginPath(); ctx.ellipse(0,16*k,10,7,0,0,TAU); ctx.fill(); ctx.restore(); ctx.stroke(); }
  else if(m==='flat'){ ctx.beginPath(); ctx.moveTo(-12,3); ctx.lineTo(12,3); ctx.stroke(); }
  else if(m==='frown'){ ctx.beginPath(); ctx.moveTo(-14,9); ctx.quadraticCurveTo(0,-5,14,9); ctx.stroke(); }
  else if(m==='wobble'){ ctx.beginPath(); ctx.moveTo(-16,6); for(let i=1;i<=4;i++) ctx.lineTo(-16+i*8, i%2?0:6); ctx.stroke(); }
  else if(m==='grit'){ R7.rr(ctx,-20,-8,40,20,7); ctx.fillStyle='#fff'; ctx.fill(); ctx.stroke(); ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-20,2); ctx.lineTo(20,2); for(let i=-1;i<=1;i++){ctx.moveTo(i*10,-8);ctx.lineTo(i*10,12);} ctx.stroke(); }
  else if(m==='chew'){ const c=(Math.sin((P._t||0)*22)+1)/2; ctx.beginPath(); ctx.ellipse(0,4,13,4+8*c,0,0,TAU); ctx.fillStyle=dark; ctx.fill(); ctx.stroke(); }
  else if(m==='cat'){ ctx.beginPath(); ctx.moveTo(-14,0); ctx.quadraticCurveTo(-7,9,0,1); ctx.quadraticCurveTo(7,9,14,0); ctx.stroke(); }
  ctx.restore();
};
function star(ctx,x,y,r1,r2,fill,rot=0){ctx.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,r=i%2?r2:r1;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=OL;ctx.stroke();}
R7.star=star;

// ---------- items (drawn at hand point) ----------
R7.item=function(ctx,it,p,fa,pal){
  ctx.save(); ctx.translate(p[0],p[1]); ctx.rotate(it.r||0);
  const k=it.k, lw=G.ol*2;
  if(k==='disc'){
    ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.beginPath(); ctx.arc(0,0,40,0,Math.PI*2); ctx.stroke(); ctx.fillStyle='#3b3f63'; ctx.fill();
    ctx.beginPath(); ctx.arc(0,0,26,0,Math.PI*2); ctx.lineWidth=5; ctx.stroke(); ctx.fillStyle='#4d5280'; ctx.fill();
    ctx.fillStyle='#8a90c8'; ctx.beginPath(); ctx.arc(-12,-14,8,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ff3b5c'; ctx.fillRect(-8,-40,16,8);
  } else if(k==='dumbbell'){
    ctx.fillStyle='#8a8fb0'; ctx.strokeStyle=OL; ctx.lineWidth=lw; ctx.beginPath(); ctx.rect(-40,-6,80,12); ctx.stroke(); ctx.fill();
    for(const sx of [-1,1]){ R7.rr(ctx,sx*30-11,-30,22,60,7); ctx.lineWidth=lw; ctx.stroke(); ctx.fillStyle='#3b3f63'; ctx.fill(); R7.rr(ctx,sx*46-7,-22,14,44,5); ctx.stroke(); ctx.fill(); ctx.fillStyle='#6d73a8'; ctx.fillRect(sx*30-7,-26,5,52); }
  } else if(k==='phone'){
    R7.rr(ctx,-20,-40,40,72,9); ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#232036'; ctx.fill();
    const g=ctx.createLinearGradient(0,-34,0,26); g.addColorStop(0,'#bff4ff'); g.addColorStop(1,'#5fb4ff'); R7.rr(ctx,-15,-34,30,58,5); ctx.fillStyle=g; ctx.fill();
    if(it.clock){ ctx.fillStyle='#1b1431'; ctx.font=`19px ${R7.F2}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('2:00',0,-12); ctx.fillStyle='rgba(27,20,49,.4)'; ctx.fillRect(-10,4,20,4); ctx.fillRect(-10,12,14,4); }
  } else if(k==='salad'){
    // bowl
    ctx.beginPath(); ctx.moveTo(-50,-10); ctx.quadraticCurveTo(0,60,50,-10); ctx.closePath(); ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#fff3e0'; ctx.fill();
    const leaves=['#5fd35f','#3fb34a','#9be36b','#ff5a4f','#5fd35f'];
    leaves.forEach((c,i)=>{ctx.beginPath();ctx.arc(-34+i*17,-14-(i%2)*8,15,0,TAU);ctx.fillStyle=c;ctx.lineWidth=4;ctx.stroke();ctx.fill();});
    ctx.fillStyle='#ffb3a0'; ctx.fillRect(-48,-8,96,6);
  } else if(k==='fork'){
    ctx.strokeStyle=OL; ctx.lineWidth=12; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(0,10); ctx.lineTo(0,-50); ctx.stroke(); ctx.strokeStyle='#cfd3ea'; ctx.lineWidth=6; ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-62,12,0,TAU); ctx.fillStyle='#5fd35f'; ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke(); ctx.fill();
  } else if(k==='pizza'){
    ctx.beginPath(); ctx.moveTo(-10,20); ctx.lineTo(60,-40); ctx.quadraticCurveTo(70,-10,45,15); ctx.closePath(); ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#ffc94a'; ctx.fill();
    ctx.lineWidth=14; ctx.strokeStyle='#d98a3a'; ctx.beginPath(); ctx.moveTo(57,-36); ctx.quadraticCurveTo(66,-10,46,13); ctx.stroke();
    ctx.fillStyle='#e5413c'; [[20,-4],[34,0],[30,-18]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,6,0,TAU);ctx.fill();});
  } else if(k==='bag'){
    ctx.strokeStyle=OL; ctx.lineWidth=lw; ctx.beginPath(); ctx.moveTo(-14,0); ctx.lineTo(-30,46); ctx.moveTo(14,0); ctx.lineTo(30,46); ctx.stroke();
    R7.rr(ctx,-54,40,108,56,20); ctx.stroke(); ctx.fillStyle='#ff3b5c'; ctx.fill(); ctx.fillStyle='#c4213f'; ctx.fillRect(-50,74,100,8); ctx.fillStyle='#fff'; ctx.font=`20px ${R7.F2}`; ctx.textAlign='center'; ctx.fillText('GYM',0,66);
  } else if(k==='controller'){
    ctx.beginPath(); ctx.moveTo(-70,-20); ctx.quadraticCurveTo(0,-34,70,-20); ctx.quadraticCurveTo(96,30,72,40); ctx.quadraticCurveTo(50,44,30,16); ctx.lineTo(-30,16); ctx.quadraticCurveTo(-50,44,-72,40); ctx.quadraticCurveTo(-96,30,-70,-20); ctx.closePath();
    ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.fillStyle='#f0a91e'; ctx.fillRect(-70,8,140,6);
    ctx.fillStyle=OL; ctx.fillRect(-52,-10,26,8); ctx.fillRect(-43,-19,8,26);
    [['#ff3b5c',40,-14],['#22c6b6',52,-4],['#7a5cff',28,-4],['#3fe06f',40,6]].forEach(([c,x,y])=>{ctx.beginPath();ctx.arc(x,y-4,6,0,TAU);ctx.fillStyle=c;ctx.fill();ctx.lineWidth=3;ctx.stroke();});
  } else if(k==='trophy'){
    ctx.beginPath(); ctx.moveTo(-26,-60); ctx.lineTo(26,-60); ctx.quadraticCurveTo(26,-20,0,-14); ctx.quadraticCurveTo(-26,-20,-26,-60); ctx.closePath(); ctx.lineWidth=lw; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.fillRect(-6,-16,12,14); ctx.fillRect(-18,-4,36,8);
  }
  ctx.restore();
};

// ---------- NPCs ----------
// START: golden flame spirit
R7.startNPC=function(ctx,x,y,s,t,o={}){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  const bob=Math.sin(t*4)*8; ctx.translate(0,bob);
  // glow
  const g=ctx.createRadialGradient(0,-20,10,0,-20,190); g.addColorStop(0,'rgba(255,214,70,.55)'); g.addColorStop(1,'rgba(255,214,70,0)'); ctx.fillStyle=g; ctx.fillRect(-200,-220,400,400);
  // flame body
  const f=(i)=>Math.sin(t*9+i*1.9)*10;
  ctx.beginPath(); ctx.moveTo(0,80);
  ctx.bezierCurveTo(-90,80,-96,0,-60,-50); ctx.lineTo(-58+f(1),-110); ctx.lineTo(-28,-80); ctx.lineTo(-10+f(2),-160); ctx.lineTo(16,-92); ctx.lineTo(44+f(3),-130); ctx.lineTo(56,-56); ctx.bezierCurveTo(96,0,90,80,0,80); ctx.closePath();
  ctx.lineWidth=12; ctx.strokeStyle=OL; ctx.lineJoin='round'; ctx.stroke();
  const fg=ctx.createLinearGradient(0,-160,0,80); fg.addColorStop(0,'#fff27a'); fg.addColorStop(0.5,'#ffc01f'); fg.addColorStop(1,'#ff7a1a'); ctx.fillStyle=fg; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle='rgba(255,90,20,.45)'; ctx.beginPath(); ctx.ellipse(-60,40,50,90,0,0,TAU); ctx.fill(); ctx.fillStyle='rgba(255,255,220,.7)'; ctx.beginPath(); ctx.ellipse(30,-40,14,40,0.3,0,TAU); ctx.fill(); ctx.restore();
  // face
  const bl=H.blink(t,7);
  ctx.fillStyle=OL; for(const ex of [-24,22]){ ctx.beginPath(); ctx.ellipse(ex,0,11,18*(1-bl)+1,0,0,TAU); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(ex+3,-7,4,0,TAU); ctx.fill(); ctx.fillStyle=OL; }
  ctx.lineWidth=7; ctx.lineCap='round'; ctx.strokeStyle=OL; ctx.beginPath(); ctx.moveTo(-38,-26); ctx.lineTo(-12,-20); ctx.moveTo(36,-26); ctx.lineTo(10,-20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16,28); ctx.quadraticCurveTo(0,46,16,28); ctx.closePath(); ctx.fillStyle='#4a1230'; ctx.fill(); ctx.stroke();
  // arms
  const arm=o.arm||0;
  ctx.lineWidth=16; ctx.strokeStyle=OL; ctx.beginPath(); ctx.moveTo(-70,30); ctx.lineTo(-104,10-arm*40); ctx.moveTo(70,30); ctx.lineTo(104,10-arm*50+Math.sin(t*6)*6); ctx.stroke();
  ctx.lineWidth=8; ctx.strokeStyle='#ffb21f'; ctx.stroke();
  ctx.restore();
};
// QUIT: sleepy purple blob with nightcap
R7.quitNPC=function(ctx,x,y,s,t,o={}){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  const sag=Math.sin(t*1.6)*0.04;
  ctx.scale(1+sag,1-sag);
  const g=ctx.createRadialGradient(0,0,10,0,0,190); g.addColorStop(0,'rgba(150,80,255,.45)'); g.addColorStop(1,'rgba(150,80,255,0)'); ctx.fillStyle=g; ctx.fillRect(-200,-200,400,400);
  ctx.beginPath(); ctx.moveTo(-96,80); ctx.bezierCurveTo(-110,-20,-70,-100,0,-100); ctx.bezierCurveTo(70,-100,110,-20,96,80); ctx.quadraticCurveTo(70,96,40,82); ctx.quadraticCurveTo(0,100,-40,84); ctx.quadraticCurveTo(-70,98,-96,80); ctx.closePath();
  ctx.lineWidth=12; ctx.strokeStyle=OL; ctx.lineJoin='round'; ctx.stroke();
  const bg=ctx.createLinearGradient(0,-100,0,90); bg.addColorStop(0,'#b58cff'); bg.addColorStop(1,'#6a3fd0'); ctx.fillStyle=bg; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle='rgba(60,20,140,.4)'; ctx.beginPath(); ctx.ellipse(-80,40,50,90,0,0,TAU); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(40,-60,22,12,-0.4,0,TAU); ctx.fill(); ctx.restore();
  // nightcap
  const cw=Math.sin(t*2)*6;
  ctx.beginPath(); ctx.moveTo(-70,-74); ctx.quadraticCurveTo(-10,-150,60,-160+cw); ctx.quadraticCurveTo(110,-150,120,-100+cw); ctx.quadraticCurveTo(80,-130,60,-80); ctx.closePath(); ctx.lineWidth=10; ctx.stroke(); ctx.fillStyle='#3fd0ff'; ctx.fill();
  ctx.beginPath(); ctx.arc(122,-96+cw,16,0,TAU); ctx.fillStyle='#fff'; ctx.fill(); ctx.stroke();
  R7.rr(ctx,-80,-92,150,26,13); ctx.fillStyle='#fff'; ctx.fill(); ctx.stroke();
  // sleepy eyes
  ctx.strokeStyle=OL; ctx.lineWidth=8; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(-46,-6); ctx.quadraticCurveTo(-28,4,-10,-6); ctx.moveTo(14,-6); ctx.quadraticCurveTo(32,4,50,-6); ctx.stroke();
  ctx.fillStyle='rgba(80,30,150,.6)'; ctx.beginPath(); ctx.ellipse(-28,14,16,6,0,0,TAU); ctx.ellipse(32,14,16,6,0,0,TAU); ctx.fill();
  // mouth + drool bubble
  ctx.beginPath(); ctx.ellipse(4,38,10,7,0,0,TAU); ctx.fillStyle='#3a1260'; ctx.fill(); ctx.lineWidth=5; ctx.stroke();
  const bb=(t*0.7)%1; ctx.globalAlpha=1-bb*0.6; ctx.beginPath(); ctx.arc(22,40,6+bb*20,0,TAU); ctx.fillStyle='rgba(190,240,255,.5)'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#e8fbff'; ctx.stroke(); ctx.globalAlpha=1;
  // zzz
  if(o.z!==false){ ctx.fillStyle='#fff'; ctx.font=`40px ${R7.F1}`; for(let i=0;i<3;i++){ const k=((t*0.6+i/3)%1); ctx.globalAlpha=Math.sin(k*Math.PI); ctx.save(); ctx.translate(90+k*60,-120-k*90); ctx.rotate(-0.2); ctx.lineWidth=8; ctx.strokeStyle=OL; ctx.strokeText('z',0,0); ctx.fillText('z',0,0); ctx.restore(); } ctx.globalAlpha=1; }
  // stubby arms
  const arm=o.arm||0; ctx.lineWidth=18; ctx.strokeStyle=OL; ctx.beginPath(); ctx.moveTo(-90,40); ctx.lineTo(-126,60-arm*30); ctx.moveTo(90,40); ctx.lineTo(126,60-arm*30); ctx.stroke(); ctx.lineWidth=9; ctx.strokeStyle='#8a5ce6'; ctx.stroke();
  ctx.restore();
};
// BOSS: QUITTER'S DAY — the couch monster
R7.boss=function(ctx,x,y,s,t,o={}){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  const br=Math.sin(t*2.2)*0.025; ctx.scale(1+br,1-br);
  const rage=o.rage||0;
  // aura
  const g=ctx.createRadialGradient(0,-150,40,0,-150,520); g.addColorStop(0,`rgba(255,40,90,${0.35+rage*0.2})`); g.addColorStop(1,'rgba(120,0,60,0)'); ctx.fillStyle=g; ctx.fillRect(-560,-700,1120,900);
  ctx.lineJoin='round'; ctx.lineWidth=14; ctx.strokeStyle=OL;
  // horns
  for(const sx of [-1,1]){ ctx.beginPath(); ctx.moveTo(sx*190,-330); ctx.quadraticCurveTo(sx*300,-420,sx*270,-540); ctx.quadraticCurveTo(sx*240,-430,sx*120,-370); ctx.closePath(); ctx.fillStyle='#f3e6d0'; ctx.stroke(); ctx.fill(); ctx.fillStyle='#c9b79a'; ctx.beginPath(); ctx.moveTo(sx*200,-345); ctx.quadraticCurveTo(sx*260,-400,sx*262,-470); ctx.lineTo(sx*240,-420); ctx.closePath(); ctx.fill(); }
  // backrest
  R7.rr(ctx,-330,-380,660,330,90); ctx.stroke(); const bgd=ctx.createLinearGradient(0,-380,0,-40); bgd.addColorStop(0,'#c2358a'); bgd.addColorStop(1,'#7a1f62'); ctx.fillStyle=bgd; ctx.fill();
  // tufting buttons
  ctx.fillStyle='#3d0f33'; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.arc(-210+i*140,-110,9,0,TAU); ctx.fill(); }
  // eyes (angry, glowing)
  const bl=H.blink(t,3)*0.9;
  for(const sx of [-1,1]){
    ctx.save(); ctx.translate(sx*120,-240);
    ctx.beginPath(); ctx.moveTo(-70,-20*(1-bl)); ctx.quadraticCurveTo(0,-56*(1-bl),70,-10*(1-bl)+sx*0); ctx.lineTo(70,20); ctx.quadraticCurveTo(0,44,-70,20); ctx.closePath();
    ctx.scale(sx,1);
    ctx.restore();
    ctx.save(); ctx.translate(sx*120,-235); ctx.scale(sx,1);
    ctx.beginPath(); ctx.moveTo(-72,-2+20*bl); ctx.lineTo(62,-34+28*bl); ctx.quadraticCurveTo(76,30,20,38); ctx.quadraticCurveTo(-60,40,-72,-2+20*bl); ctx.closePath();
    ctx.lineWidth=12; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#fff7a8'; ctx.fill();
    ctx.save(); ctx.clip(); const pg=ctx.createRadialGradient(-6,12,2,-6,12,30); pg.addColorStop(0,'#fff'); pg.addColorStop(0.3,'#ff2a4a'); pg.addColorStop(1,'#7a0020'); ctx.fillStyle=pg; ctx.beginPath(); ctx.arc(-6+Math.sin(t*1.3)*8,12,26,0,TAU); ctx.fill(); ctx.restore();
    ctx.lineWidth=20; ctx.beginPath(); ctx.moveTo(-90,-16); ctx.lineTo(76,-62); ctx.stroke();
    ctx.restore();
  }
  // seat cushions w/ mouth
  R7.rr(ctx,-360,-90,720,150,50); ctx.lineWidth=14; ctx.stroke(); ctx.fillStyle='#a02a78'; ctx.fill();
  // mouth slit between cushions
  const mo=0.5+0.5*Math.sin(t*3)*0.4+rage*0.5;
  ctx.beginPath(); ctx.moveTo(-280,-30); ctx.quadraticCurveTo(0,-30+70*mo,280,-30); ctx.quadraticCurveTo(0,-30+150*mo,-280,-30); ctx.closePath(); ctx.fillStyle='#2a0420'; ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle='#fff'; for(let i=0;i<9;i++){ const xx=-240+i*60; ctx.beginPath(); ctx.moveTo(xx-22,-30); ctx.lineTo(xx,-30+40*mo+(i%2)*6); ctx.lineTo(xx+22,-30); ctx.closePath(); ctx.fill(); ctx.lineWidth=4; ctx.stroke(); }
  ctx.fillStyle='#ff4f7a'; ctx.beginPath(); ctx.ellipse(0,-30+120*mo,120,40,0,0,TAU); ctx.fill(); ctx.restore();
  // armrests (arms)
  for(const sx of [-1,1]){ ctx.save(); ctx.translate(sx*380,-60); ctx.rotate(sx*(Math.sin(t*2.5)*0.05-rage*0.15)); R7.rr(ctx,-70,-140,140,230,60); ctx.lineWidth=14; ctx.strokeStyle=OL; ctx.stroke(); ctx.fillStyle='#c2358a'; ctx.fill(); ctx.fillStyle='#8a2468'; ctx.fillRect(-60*sx-10,-120,20,190); // claws
    ctx.fillStyle='#f3e6d0'; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(-50+i*40,85); ctx.lineTo(-36+i*40,125); ctx.lineTo(-22+i*40,85); ctx.closePath(); ctx.fill(); ctx.lineWidth=6; ctx.stroke(); } ctx.restore(); }
  // base + legs
  ctx.fillStyle='#3d0f33'; R7.rr(ctx,-340,50,680,60,24); ctx.lineWidth=14; ctx.stroke(); ctx.fill();
  ctx.restore();
};
// Burger enemy
R7.burger=function(ctx,x,y,s,t,o={}){
  ctx.save(); ctx.translate(x,y); ctx.rotate(o.rot||0); ctx.scale(s*(o.sx||1),s*(o.sy||1));
  ctx.lineWidth=10; ctx.strokeStyle=OL; ctx.lineJoin='round';
  R7.rr(ctx,-80,10,160,40,18); ctx.stroke(); ctx.fillStyle='#e8a04a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-90,0); for(let i=0;i<=8;i++) ctx.lineTo(-90+i*22.5, i%2?18:2); ctx.lineTo(90,-6); ctx.lineTo(-90,-6); ctx.closePath(); ctx.fillStyle='#6ad04a'; ctx.stroke(); ctx.fill();
  R7.rr(ctx,-86,-16,172,26,12); ctx.stroke(); ctx.fillStyle='#6b3a1e'; ctx.fill();
  ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.moveTo(-70,-14); ctx.lineTo(60,-14); ctx.lineTo(40,6); ctx.lineTo(20,-6); ctx.lineTo(-30,4); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-84,-14); ctx.quadraticCurveTo(-84,-96,0,-96); ctx.quadraticCurveTo(84,-96,84,-14); ctx.closePath(); ctx.stroke(); const g=ctx.createLinearGradient(0,-96,0,-14); g.addColorStop(0,'#ffbf5a'); g.addColorStop(1,'#e08a2a'); ctx.fillStyle=g; ctx.fill();
  ctx.fillStyle='#fff5d6'; [[-40,-66],[-6,-80],[28,-62],[50,-44],[-56,-40]].forEach(([a,b])=>{ctx.beginPath();ctx.ellipse(a,b,6,3.5,0.4,0,TAU);ctx.fill();});
  // angry face
  if(o.ko){ ctx.strokeStyle=OL; ctx.lineWidth=7; for(const ex of [-28,22]){ ctx.beginPath(); ctx.moveTo(ex-10,-46); ctx.lineTo(ex+10,-30); ctx.moveTo(ex+10,-46); ctx.lineTo(ex-10,-30); ctx.stroke(); } }
  else { ctx.fillStyle=OL; for(const ex of [-28,22]){ ctx.beginPath(); ctx.ellipse(ex,-38,9,13,0,0,TAU); ctx.fill(); } ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(-44,-60); ctx.lineTo(-16,-50); ctx.moveTo(38,-60); ctx.lineTo(10,-50); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-14,-18); ctx.quadraticCurveTo(0,-26,14,-18); ctx.lineWidth=6; ctx.stroke();
  ctx.restore();
};
})();
// ---------- IK + cycles ----------
(function(){
const R7=window.R7,G=R7.G;
R7.ik=function(P,which,tx,ty,bend=-1){
  const lean=P.lean,T=G.T,cl=Math.cos(lean),sl=Math.sin(lean); const sh=[sl*T*0.84,-cl*T*0.84];
  const o=which==='B'?[sh[0]-12*cl,sh[1]-12*sl]:[sh[0]+8*cl,sh[1]+8*sl];
  const dx=tx-o[0],dy=ty-o[1]; const L1=G.UA,L2=G.FA; let d=Math.min(Math.hypot(dx,dy),L1+L2-0.01); d=Math.max(d,8);
  const base=Math.atan2(dx,dy); const off=Math.acos(H.clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1));
  const a1=base+bend*off; const e=[o[0]+L1*Math.sin(a1),o[1]+L1*Math.cos(a1)]; const a2=Math.atan2(tx-e[0],ty-e[1]);
  P['a'+which]=[a1-lean,a2-a1]; return P;
};
R7.ikW=function(P,which,wx,wy,bend){ const s=P.s||1; return R7.ik(P,which,(wx-P.x)/(s*(P.face||1)),(wy-P.y)/s,bend); };
R7.run=function(P,ph,amp=1){ const s=Math.sin(ph);
  P.lF=[0.8*s*amp,-(0.25+1.25*Math.max(0,Math.cos(ph)))*amp];
  P.lB=[-0.8*s*amp,-(0.25+1.25*Math.max(0,-Math.cos(ph)))*amp];
  P.aF=[-0.95*s*amp,1.5]; P.aB=[0.95*s*amp,1.5]; P.lean=0.22*amp; return P; };
R7.walk=function(P,ph,amp=1){ const s=Math.sin(ph);
  P.lF=[0.42*s*amp,-(0.1+0.6*Math.max(0,Math.cos(ph)))*amp]; P.lB=[-0.42*s*amp,-(0.1+0.6*Math.max(0,-Math.cos(ph)))*amp];
  P.aF=[-0.35*s*amp,0.35]; P.aB=[0.35*s*amp,0.35]; return P; };
R7.idle=function(P,t,seed=0){ const b=Math.sin(t*2.6+seed); P.sq=(P.sq||1)*(1+0.014*b); P.head+=0.03*Math.sin(t*1.3+seed);
  P.aF=[P.aF[0]+0.03*b,P.aF[1]]; P.aB=[P.aB[0]-0.03*b,P.aB[1]]; P.eye=P.eye*(1-H.blink(t,seed+1)); P._t=t; return P; };
})();

R7.mouthLocal=function(P){const R=R7.G.R,T=R7.G.T,l=P.lean,a=P.lean+P.head;const nx=Math.sin(l)*T,ny=-Math.cos(l)*T;const c=Math.cos(a),s=Math.sin(a);
 const hx=nx+4*c-(-R*0.7)*s, hy=ny+4*s+(-R*0.7)*c; const mx=0.38*R,my=0.43*R; return [hx+mx*c-my*s, hy+mx*s+my*c];};
R7.headLocal=function(P){const R=R7.G.R,T=R7.G.T,l=P.lean,a=P.lean+P.head;const nx=Math.sin(l)*T,ny=-Math.cos(l)*T;const c=Math.cos(a),s=Math.sin(a);return [nx+4*c+R*0.7*s, ny+4*s-R*0.7*c];};
R7.toW=function(P,lx,ly){const s=P.s||1;return [P.x+lx*s*(P.face||1),P.y+ly*s];};
