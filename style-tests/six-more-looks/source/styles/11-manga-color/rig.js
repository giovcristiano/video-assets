// MANGA TRAINING ARC: shonen protagonist rig (joints, poses, face) drawn with tapered ink
(function(){
const R = window.R = {};
const C = R.C = {skin:'#ffd8bc',hair:'#2f3f9e',hairHi:'#7a95ff',top:'#ff7a1a',topSh:'rgba(190,40,60,.38)',pants:'#253064',pantsHi:'#5a6ab8',iris:'#e0901c',iris2:'#ffd25a',mouth:'#7a1626',tongue:'#ff6b78',shoe:'#fff',blush:'#ff7d8f'};
const PI=Math.PI, lerp=L.lerp;
const dir=a=>[Math.sin(a),Math.cos(a)];
const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a), v[0]*Math.sin(a)+v[1]*Math.cos(a)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,k)=>[a[0]*k,a[1]*k];
R.dir=dir; R.rot=rot; R.add=add;

R.E0={brow:.5,open:1,pupil:1,lx:0,ly:0,mo:0,mw:1,smile:0,grit:0,teeth:1,mode:'n',sweat:0,gloom:0,blush:0,tears:0,vein:0,bags:0,wavy:0,shade:0,blinkOff:0};
R.P0={x:0,y:0,s:1,flip:1,lean:0,tor:0,head:0,turn:0,la:.2,le:.2,ra:.2,re:.2,ll:-.1,lk:0,rl:.1,rk:0,lh:'fist',rh:'fist',lhr:0,rhr:0,
  sq:1,chibi:0,wind:.5,wdir:0,tdir:1,feet:'out',lFront:0,breath:1,shrug:0,hx:0,hy:0,armS:1};
R.P0.e=R.E0;

const EASE={io:L.eio,o:L.eo,b:L.back,l:x=>x,i:x=>x*x*x,s:x=>1-Math.pow(1-x,5),
  el:x=>x===0?0:x===1?1:Math.pow(2,-9*x)*Math.sin((x*10-.75)*(2*PI/3))+1};
R.EASE=EASE;
R.lerpP=(a,b,f)=>{
  const o={};
  for(const k in a){ if(k==='e') continue; const va=a[k], vb=b[k]; o[k]= typeof va==='number'? va+(vb-va)*f : (f<.5?va:vb); }
  const e={}; for(const k in a.e){ const va=a.e[k], vb=b.e[k]; e[k]= typeof va==='number'? va+(vb-va)*f : (f<.5?va:vb); }
  o.e=e; return o;
};
const CACHE=new WeakMap();
R.kf=(t,keys)=>{
  let full=CACHE.get(keys);
  if(!full){ full=[]; let cur={...R.P0,e:{...R.E0}};
    for(const k of keys){ cur={...cur,...k[1],e:{...cur.e,...(k[1].e||{})}}; full.push([k[0],cur,k[2]||'io']); }
    CACHE.set(keys,full); }
  if(t<=full[0][0]) return full[0][1];
  for(let i=0;i<full.length-1;i++) if(t<full[i+1][0]){ const a=full[i],b=full[i+1]; return R.lerpP(a[1],b[1],EASE[b[2]](L.seg(t,a[0],b[0]))); }
  return full[full.length-1][1];
};
R.with=(P,o)=>({...P,...o,e:{...P.e,...(o.e||{})}});

// ---------- hands (wrist at 0,0; fingers toward +y) ----------
const SKIN='#fff';
function hand(ctx,type,sc){
  ctx.save(); ctx.scale(sc,sc);
  const w=3.4;
  if(type==='open'){
    const fing=[[-12,19,-.16,32],[-4,21,-.05,38],[4,21,.05,37],[12,19,.15,31]];
    fing.forEach(f=>{ const b=[f[0],f[1]], tp=add(b,mul(dir(-f[2]),f[3])); L.shape(ctx,L.limbPts(b,tp,6,5,0,1,4),2.8,{raw:true}); });
    L.shape(ctx,L.limbPts([-16,8],[-34,-4],6.5,5,0,1,4),2.6,{raw:true});
    L.shape(ctx,[[-16,-2],[15,-2],[17,12],[15,24],[-14,24],[-18,10]],w,{tone:.15});
    L.stroke(ctx,[[-6,8],[0,16],[8,15]],1.8,{a:.3,b:.3});
  } else {
    if(type==='point'){ L.shape(ctx,L.limbPts([10,26],[11,62],6,5,0,1,4),2.8,{raw:true}); }
    if(type==='thumb'){ L.shape(ctx,L.limbPts([-14,14],[-40,6],7,6,0,1,4),2.8,{raw:true}); }
    L.shape(ctx,[[-15,-3],[15,-3],[20,14],[18,30],[8,37],[-8,37],[-18,30],[-20,14]],w,{tone:.15,tox:-6,toy:-6});
    L.stroke(ctx,[[-8,27],[-8,36]],2.2,{a:.2,b:.4}); L.stroke(ctx,[[0,27],[0,37]],2.2,{a:.2,b:.4}); if(type!=='point') L.stroke(ctx,[[8,27],[8,36]],2.2,{a:.2,b:.4});
    if(type!=='thumb') L.stroke(ctx,[[-18,12],[-8,19],[4,18]],2.6,{a:.2,b:.5});
  }
  ctx.restore();
}
R.hand=hand;

// ---------- head ----------
function hairBack(ctx,P,t){
  const C=[0,-30], Rr=60, wind=P.wind, cs=1-.4*P.chibi;
  const sp=[[-132,28],[-108,48],[-83,66],[-57,80],[-30,90],[-2,96],[26,90],[54,80],[80,66],[105,48],[128,30]];
  const up=a=>[Math.sin(a),-Math.cos(a)];
  ctx.beginPath(); ctx.moveTo(-58,4);
  sp.forEach((s,i)=>{
    const a=s[0]*PI/180, hw=17*PI/180, Lh=s[1]*cs*(1+.04*Math.sin(t*3+i));
    const sw=(Math.sin(t*7.5+i*1.3)*4*wind + P.wdir*14)*PI/180;
    const ta=a*1.1+sw;
    const bl=add(C,mul(up(a-hw),Rr)), br=add(C,mul(up(a+hw),Rr)), tip=add(C,mul(up(ta),Rr+Lh));
    const perp=up(ta+PI/2);
    const c1=add(mul(add(bl,tip),.5),mul(perp,Lh*.16)), c2=add(mul(add(br,tip),.5),mul(perp,Lh*.1));
    ctx.lineTo(bl[0],bl[1]); ctx.quadraticCurveTo(c1[0],c1[1],tip[0],tip[1]); ctx.quadraticCurveTo(c2[0],c2[1],br[0],br[1]);
  });
  ctx.lineTo(58,4); ctx.lineTo(64,30); ctx.lineTo(54,0); ctx.lineTo(-54,0); ctx.lineTo(-64,30); ctx.closePath();
  ctx.fillStyle=P.hairCol||R.C.hair; ctx.fill(); ctx.lineJoin='round'; ctx.lineWidth=4.5; ctx.strokeStyle=L.INK; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.globalCompositeOperation='multiply'; ctx.fillStyle='rgba(60,30,110,.4)'; ctx.beginPath(); ctx.ellipse(70,-10,60,150,.5,0,PI*2); ctx.fill(); ctx.restore();
  // gloss
  for(let i=0;i<5;i++){ const a=(-95+i*22)*PI/180, a2=a*1.1; const p1=add(C,mul(up(a),Rr*.62)), p2=add(C,mul(up(a2),Rr+sp[i+1][1]*cs*.55));
    L.stroke(ctx,[p1,add(mul(add(p1,p2),.5),mul(up(a+PI/2),4)),p2],5,{col:P.hairHi||R.C.hairHi,a:.35,b:.6}); L.stroke(ctx,[p1,p2],1.8,{col:'#fff',a:.5,b:.6}); }
}
function tails(ctx,P,t){
  const knot=[56,-37], wind=P.wind; ctx.save(); if(P.tdir<0) ctx.scale(-1,1);
  [[132,0,0],[104,1.7,.3]].forEach(([len,ph,da])=>{
    const a0=lerp(1.35,.12,Math.min(1,wind))+P.wdir+da+Math.sin(t*2+ph)*.05;
    const d=[Math.cos(a0),Math.sin(a0)], pp=[-d[1],d[0]], pts=[];
    for(let i=0;i<=10;i++){ const s=i/10, amp=(4+15*wind)*s; const w=Math.sin(s*6.5-t*12*(.35+wind)+ph)*amp;
      pts.push([knot[0]+d[0]*s*len+pp[0]*w, knot[1]+d[1]*s*len+pp[1]*w+ (1-wind)*s*s*10]); }
    const dense=L.spline(pts,false,3), l=[], r=[];
    dense.forEach((p,i)=>{ const q=dense[Math.min(dense.length-1,i+1)], o=dense[Math.max(0,i-1)]; let tx=q[0]-o[0],ty=q[1]-o[1]; const dd=Math.hypot(tx,ty)||1; tx/=dd;ty/=dd;
      const s=i/(dense.length-1), hw=lerp(7,5.5,s); l.push([p[0]-ty*hw,p[1]+tx*hw]); r.push([p[0]+ty*hw,p[1]-tx*hw]); });
    const end=dense[dense.length-1], prev=dense[dense.length-4]; const ed=[end[0]-prev[0],end[1]-prev[1]]; const el=Math.hypot(ed[0],ed[1])||1;
    const notch=[end[0]-ed[0]/el*7,end[1]-ed[1]/el*7];
    const poly=[...l,notch,...r.reverse()];
    L.poly(ctx,poly); ctx.fillStyle=L.RED; ctx.fill(); L.outline(ctx,poly,3.2);
  });
  ctx.restore();
}
function bangs(ctx,P,t){
  const tips=[[-47,-21],[-23,-13],[3,-19],[28,-14],[48,-27]], bases=[-60,-36,-12,13,37,60];
  const w=P.wind;
  ctx.beginPath(); ctx.moveTo(-60,-34);
  tips.forEach((tp,i)=>{ const tx=tp[0]+Math.sin(t*7+i*2)*2.5*w+P.wdir*6, ty=tp[1];
    const b0=bases[i], b1=bases[i+1];
    ctx.quadraticCurveTo(b0+8,-40, tx,ty); ctx.quadraticCurveTo((tx+b1)/2+5,-36, b1,-54+(i===tips.length-1?20:0)); });
  ctx.lineTo(62,-62); ctx.quadraticCurveTo(0,-90,-62,-62); ctx.closePath();
  ctx.fillStyle=P.hairCol||R.C.hair; ctx.fill(); ctx.lineJoin='round'; ctx.lineWidth=4; ctx.strokeStyle=L.INK; ctx.stroke();
  L.stroke(ctx,[[-30,-58],[-26,-44],[-23,-26]],4,{col:P.hairHi||C.hairHi,a:.3,b:.6});
  L.stroke(ctx,[[22,-60],[24,-46],[27,-28]],3.4,{col:P.hairHi||C.hairHi,a:.3,b:.6});
}
function band(ctx){
  const top=L.spline([[-56,-46],[-28,-51],[0,-52],[28,-51],[56,-46]],false,4), bot=L.spline([[55,-29],[28,-33],[0,-34],[-28,-33],[-55,-29]],false,4);
  const poly=[...top,...bot]; L.poly(ctx,poly); ctx.fillStyle=L.RED; ctx.fill(); L.outline(ctx,poly,3.2);
  L.stroke(ctx,[[-50,-40],[0,-44],[50,-40]],1.6,{col:'#fff',a:.2,b:.2});
  // knot
  L.shape(ctx,[[52,-44],[64,-50],[68,-36],[62,-28],[52,-31]],3,{fill:L.RED});
}
function eye(ctx,sd,E,P,t,blink){
  const tn=P.turn, ex=sd*23+tn*13, ey=6, es=(1+sd*tn*.1)*(1.08+P.chibi*.3);
  ctx.save(); ctx.translate(ex,ey); ctx.scale(sd*es,es);
  const ang=E.brow, mode=E.mode;
  let o=E.open*(1-blink);
  if(mode==='h'){ L.stroke(ctx,[[-13,5],[-4,-5],[8,-6],[16,3]],5.2,{a:.3,b:.3}); }
  else if(mode==='x'){ L.stroke(ctx,[[13,-9],[-10,0],[13,9]],5.5,{a:.2,b:.2}); }
  else if(mode==='d'){ ctx.beginPath(); ctx.ellipse(2,0,12,12,0,0,PI*2); ctx.fillStyle='#fff'; ctx.fill(); ctx.lineWidth=3.2; ctx.strokeStyle=L.INK; ctx.stroke();
    ctx.beginPath(); ctx.arc(2,0,2,0,PI*2); ctx.fillStyle=L.INK; ctx.fill(); }
  else if(o<.14){ L.stroke(ctx,[[-14,1],[0,4],[19,-1]],4.5,{a:.2,b:.3}); }
  else {
    const U=[[-15,0+ang*3],[-5,-8.5*o-ang*1.5],[7,-10.5*o],[16,-7.5*o],[21,-2]];
    const Lw=[[19,-2],[12,7.5*o],[1,9.5*o],[-9,6.5*o],[-14,1]];
    const opening=[...L.spline(U,false,4),...L.spline(Lw,false,4)];
    ctx.save(); L.poly(ctx,opening); ctx.clip();
    ctx.fillStyle='#fff'; ctx.fill();
    const ix=2+E.lx*5*sd, iy=1+E.ly*3.5;
    if(mode==='w'||E.pupil<.5){ ctx.beginPath(); ctx.arc(ix,iy,2.6,0,PI*2); ctx.fillStyle=L.INK; ctx.fill(); }
    else {
      const rx=8.6*E.pupil, ry=11.5*E.pupil;
      ctx.beginPath(); ctx.ellipse(ix,iy,rx,ry,0,0,PI*2); ctx.fillStyle=L.INK; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.ellipse(ix,iy+1,rx*.8,ry*.8,0,0,PI*2); ctx.clip();
      ctx.fillStyle=P.iris||C.iris; ctx.fillRect(ix-rx,iy-ry,rx*2,ry*2); ctx.fillStyle=C.iris2; ctx.beginPath(); ctx.ellipse(ix,iy+ry*.6,rx*.75,ry*.45,0,0,PI*2); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.ellipse(ix,iy-1,rx*.42,ry*.45,0,0,PI*2); ctx.fillStyle=L.INK; ctx.fill();
      ctx.beginPath(); ctx.ellipse(ix-3.4,iy-4.5,3.2,4.2,-.3,0,PI*2); ctx.fillStyle='#fff'; ctx.fill();
      ctx.beginPath(); ctx.arc(ix+3.6,iy+5,1.5,0,PI*2); ctx.fill();
    }
    ctx.restore();
    L.stroke(ctx,[[-16,1+ang*3],...U.slice(1),[24,1]],7,{a:.1,b:.22,prof:s=>.55+.6*s});
    L.stroke(ctx,[[17,1],[10,7.5*o],[1,9*o]],2.1,{a:.4,b:.5});
  }
  if(E.bags>0){ L.stroke(ctx,[[-9,15],[3,17.5],[14,13]],1.6*E.bags+.4,{a:.3,b:.3}); L.stroke(ctx,[[-4,20],[6,21],[13,18]],1.2*E.bags,{a:.3,b:.3}); }
  // brow
  const bi=[-12,-19+(ang>0?ang*7:ang*11)], bo=[21,-24-(ang>0?ang*3:ang*3)];
  if(mode!=='d') L.stroke(ctx,[bi,[4,(bi[1]+bo[1])/2-3],bo],7.5,{a:.06,b:.75});
  ctx.restore();
}
function mouth(ctx,E,P,t){
  const mx=P.turn*10, my=45; const mw=E.mw, sm=E.smile, mo=E.mo;
  ctx.save(); ctx.translate(mx,my);
  if(E.wavy>0){ const pts=[]; for(let i=0;i<=8;i++){ const x=-16+i*4; pts.push([x,Math.sin(i*PI*.9+t*8)*3*E.wavy]); } L.stroke(ctx,pts,3.2,{a:.2,b:.2}); }
  else if(E.grit>.5){
    const w=17*mw, h=8+mo*10; const pts=[[-w,-h*.5-sm*3],[0,-h*.55],[w,-h*.5-sm*3],[w*.92,h*.55],[0,h*.6],[-w*.92,h*.55]];
    L.shape(ctx,pts,3,{fill:'#fff'});
    L.stroke(ctx,[[-w+2,1-sm*1.5],[0,1.5],[w-2,1-sm*1.5]],1.8,{a:.1,b:.1});
    for(let i=-2;i<=2;i++) L.stroke(ctx,[[i*w*.34,-h*.45],[i*w*.34,h*.45]],1.5,{a:.2,b:.2});
  } else if(mo<.08){
    L.stroke(ctx,[[-13*mw,-sm*4],[0,sm*3],[13*mw,-sm*4]],3.6,{a:.25,b:.25});
    L.stroke(ctx,[[-4,9],[4,9]],1.6,{a:.4,b:.4});
  } else {
    const w=12*mw+mo*5, h=mo*24;
    const top=[[-w,-sm*5],[-w*.5,-3],[0,-2.5],[w*.5,-3],[w,-sm*5]];
    const bot=[[w*.75,h*.7],[0,h],[-w*.75,h*.7]];
    const pts=[...top,...bot];
    const dense=L.spline(pts,true,4);
    L.poly(ctx,dense); ctx.fillStyle=C.mouth; ctx.fill();
    ctx.save(); L.poly(ctx,dense); ctx.clip();
    if(E.teeth>0){ ctx.fillStyle='#fff'; ctx.fillRect(-w,-12,w*2,8.5); }
    ctx.fillStyle=C.tongue; ctx.beginPath(); ctx.ellipse(0,h*.95,w*.6,h*.35,0,0,PI*2); ctx.fill();
    ctx.restore();
    L.outline(ctx,dense,3);
  }
  ctx.restore();
}
R.head=(ctx,P,t,o={})=>{
  const E=P.e;
  const blink = E.blinkOff?0:H.blink(t,(o.seed||0)+1.7);
  const hv=P.hair||'spiky';
  if(hv==='spiky') hairBack(ctx,P,t); else hairAlt(ctx,hv,0,P.hairCol||C.hair);
  if(P.band!==0) tails(ctx,P,t);
  // ears
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*51+P.turn*-4,6); ctx.scale(sd,1);
    L.shape(ctx,[[-2,-15],[9,-14],[14,0],[9,15],[-2,17]],3.4,{}); L.stroke(ctx,[[3,-7],[8,0],[4,8]],2,{a:.3,b:.3}); ctx.restore(); });
  const tn=P.turn;
  const face=[[-50,-42],[-53,-6],[-49,24],[-38,46],[-21,63],[-1+tn*7,74],[18,64],[37,46],[49,24],[53,-6],[50,-42],[30,-64],[0,-70],[-30,-64]];
  const fp=L.spline(face,true,6);
  L.poly(ctx,fp); ctx.fillStyle=C.skin; ctx.fill();
  // cheek tone on shadow side + under-hair shadow
  ctx.save(); L.poly(ctx,fp); ctx.clip();
  ctx.globalCompositeOperation='multiply'; ctx.fillStyle=L.SHADE; ctx.beginPath(); ctx.moveTo(60,-40); ctx.quadraticCurveTo(36,10,50,42); ctx.lineTo(60,60); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60,-30); ctx.quadraticCurveTo(0,-14,60,-30); ctx.lineTo(60,-60); ctx.lineTo(-60,-60); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30,60); ctx.quadraticCurveTo(0,80,30,60); ctx.lineTo(30,90); ctx.lineTo(-30,90); ctx.closePath(); ctx.fill(); ctx.globalCompositeOperation='source-over';
  if(E.gloom>0){ ctx.globalAlpha=Math.min(1,E.gloom*1.5); for(let i=0;i<12;i++){ const x=-48+i*8.5; L.stroke(ctx,[[x,-34],[x,-34+(26+L.hash(i)*14)*E.gloom]],2.4,{a:0,b:.6}); } ctx.globalAlpha=1; }
  if(E.shade>0){ ctx.globalAlpha=E.shade*.92; ctx.fillStyle='#1a1440'; ctx.beginPath(); ctx.moveTo(-60,-60); ctx.lineTo(60,-60); ctx.lineTo(60,18); ctx.quadraticCurveTo(0,30,-60,14); ctx.closePath(); ctx.fill(); ctx.globalAlpha=1; }
  ctx.restore();
  L.outline(ctx,fp,4.4);
  if(P.band!==0) band(ctx);
  if(hv==='spiky') bangs(ctx,P,t); else hairAlt(ctx,hv,1,P.hairCol||C.hair);
  if(E.shade>.5){ // glowing eyes in shadow
    [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*23+tn*13,6); ctx.scale(sd,1);
      L.stroke(ctx,[[-13,2],[0,-3],[19,-3]],5,{col:'#fff',a:.1,b:.6}); ctx.restore(); });
  } else { eye(ctx,-1,E,P,t,blink); eye(ctx,1,E,P,t,blink); }
  // nose
  L.stroke(ctx,[[4+tn*15,14],[-1+tn*15,27],[6+tn*15,29]],2.7,{a:.2,b:.5});
  mouth(ctx,E,P,t);
  if(E.blush>0){ ctx.globalAlpha=E.blush; [-1,1].forEach(sd=>{ ctx.fillStyle='rgba(255,110,130,.45)'; ctx.beginPath(); ctx.ellipse(sd*30+tn*12,26,15,8,0,0,PI*2); ctx.fill(); for(let i=0;i<4;i++){ const x=sd*28+tn*12+i*5-8; L.stroke(ctx,[[x+3,22],[x-2,31]],2,{a:.3,b:.3,col:'#d8384f'}); } }); ctx.globalAlpha=1; }
  if(E.tears>0){ [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*30+tn*13,14); ctx.scale(sd,1);
    const len=30+80*E.tears, pts=[]; for(let i=0;i<=6;i++){ const s=i/6; pts.push([4+Math.sin(s*7-t*14)*3*s+s*6, s*len]); }
    const l=pts.map(p=>[p[0]-5-p[1]*.04,p[1]]), r=pts.map(p=>[p[0]+5+p[1]*.04,p[1]]).reverse();
    L.shape(ctx,[...l,...r],2.4,{fill:'#a8e6ff',raw:true}); ctx.restore(); }); }
  if(E.sweat>0){ L.drop(ctx,64,-28+ (t*30%20)*E.sweat*.4,13*E.sweat,-.2); }
  if(E.vein>0){ ctx.save(); ctx.translate(-46,-80); ctx.scale(E.vein,E.vein);
    for(let i=0;i<4;i++){ ctx.save(); ctx.rotate(i*PI/2); L.stroke(ctx,[[4,-14],[5,-5],[14,-4]],4,{a:.2,b:.2,col:L.INK}); ctx.restore(); } ctx.restore(); }
};

const P_CAP='#3fb0ff';
function hairAlt(ctx,hv,front,HC){
  if(!front){
    if(hv==='bob'||hv==='bun'){ L.shape(ctx,[[-64,44],[-70,-16],[-46,-78],[0,-90],[46,-78],[70,-16],[64,44],[40,40],[0,-20],[-40,40]],3,{fill:HC});
      if(hv==='bun'){ ctx.beginPath(); ctx.arc(0,-98,30,0,Math.PI*2); ctx.fillStyle=HC; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=L.INK; ctx.stroke(); } }
    if(hv==='buzz'){ L.shape(ctx,[[-56,-10],[-52,-56],[0,-78],[52,-56],[56,-10]],3,{fill:HC}); }
    if(hv==='cap'){ L.shape(ctx,[[-60,10],[-66,-30],[66,-30],[60,10]],3,{fill:HC}); }
    return;
  }
  if(hv==='bob'||hv==='bun'){ ctx.beginPath(); ctx.moveTo(-58,-18); for(let i=0;i<=8;i++){ ctx.lineTo(-58+i*14.5,-22+(i%2?-8:0)); } ctx.lineTo(58,-60); ctx.quadraticCurveTo(0,-96,-58,-60); ctx.closePath(); ctx.fillStyle=HC; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=L.INK; ctx.stroke();
    L.stroke(ctx,[[-34,-70],[-20,-78],[0,-80]],4,{col:'#fff',a:.3,b:.3}); }
  if(hv==='buzz'){ ctx.save(); ctx.beginPath(); ctx.moveTo(-54,-30); ctx.quadraticCurveTo(0,-46,54,-30); ctx.lineTo(54,-60); ctx.quadraticCurveTo(0,-88,-54,-60); ctx.closePath(); ctx.fillStyle=HC; ctx.fill(); ctx.restore(); }
  if(hv==='cap'){ L.shape(ctx,[[-58,-28],[-56,-62],[-30,-86],[0,-92],[30,-86],[56,-62],[58,-28]],4,{fill:P_CAP,tone:.25});
    L.shape(ctx,[[-62,-30],[0,-38],[62,-30],[70,-18],[0,-10],[-70,-18]],4,{fill:L.INK});
    L.stroke(ctx,[[0,-90],[0,-40]],2,{a:.2,b:.2}); }
}
let NULLC=null;
R.joints=(P,t)=>{ if(!NULLC) NULLC=document.createElement('canvas').getContext('2d'); return R.draw(NULLC,P,t,{dry:1}); };
// ---------- body ----------
R.draw=(ctx,P,t,o={})=>{
  const c=P.chibi;
  const T=lerp(190,96,c), NK=lerp(24,4,c), UA=lerp(118,50,c)*P.armS, FA=lerp(112,46,c)*P.armS, TH=lerp(165,52,c), SHN=lerp(158,46,c);
  const SW=lerp(78,46,c), HW=lerp(36,24,c), HS=lerp(1,1.95,c), LW=lerp(1,.82,c), wx=SW/78;
  const prevDef=L.DEF; L.DEF=P.skinCol||C.skin;
  ctx.save(); ctx.translate(P.x,P.y); ctx.scale(P.s*P.flip/Math.sqrt(P.sq), P.s*P.sq);
  const br=Math.sin(t*2.4+(o.seed||0))*.013*P.breath;
  const B=P.lean, TB=B+P.tor;
  const N=rot([0,-T*(1+br)],TB);
  const shY=20-P.shrug*16-br*70;
  const shL=add(N,rot([-SW,shY],TB)), shR=add(N,rot([SW,shY],TB));
  const hipL=rot([-HW,-4],B), hipR=rot([HW,-4],B);
  const uL=-P.la-TB, fL=uL-P.le, uR=P.ra-TB, fR=uR+P.re;
  const elL=add(shL,mul(dir(uL),UA)), wrL=add(elL,mul(dir(fL),FA));
  const elR=add(shR,mul(dir(uR),UA)), wrR=add(elR,mul(dir(fR),FA));
  const tL=P.ll-B, sL=tL-P.lk, tR=P.rl-B, sR=tR-P.rk;
  const knL=add(hipL,mul(dir(tL),TH)), anL=add(knL,mul(dir(sL),SHN));
  const knR=add(hipR,mul(dir(tR),TH)), anR=add(knR,mul(dir(sR),SHN));
  const J={N,shL,shR,elL,elR,wrL,wrR,knL,knR,anL,anR};
  if(o.dry){ ctx.restore(); L.DEF=prevDef; return J; }

  const arm=(sh,el,wr,fa,hnd,hr,side,prop)=>{
    L.shape(ctx,L.limbPts(sh,el,23*LW,16*LW,6*LW,side),4.2,{raw:true,tone:.2,tox:-7,toy:-3});
    L.shape(ctx,L.limbPts(el,wr,16.5*LW,12*LW,5*LW,side),4,{raw:true,tone:.2,tox:-6,toy:-3});
    // muscle line
    const m1=L.lerp(sh[0],el[0],.35), m2=L.lerp(sh[1],el[1],.35), m3=L.lerp(sh[0],el[0],.7), m4=L.lerp(sh[1],el[1],.7);
    const d=dir(fa); void d;
    L.stroke(ctx,[[m1,m2],[ (m1+m3)/2+3*side,(m2+m4)/2],[m3,m4]],1.8,{a:.4,b:.4});
    ctx.save(); ctx.translate(wr[0],wr[1]); ctx.rotate(-(fa)+hr*side); if(side<0) ctx.scale(-1,1);
    if(prop){ L.DEF='#fff'; prop(ctx,()=>{ if(side<0) ctx.scale(-1,1); ctx.rotate(fa-hr*side); }); L.DEF=P.skinCol||C.skin; }
    hand(ctx,hnd,LW*1.22);
    ctx.restore();
  };
  const leg=(hip,kn,an,sh,side)=>{
    const th=L.limbPts(hip,kn,31*LW,24*LW,3,1), sn=L.limbPts(kn,an,24*LW,18*LW,2,1);
    L.shape(ctx,th,4,{raw:true,fill:C.pants,tone:1,tox:-8,toy:-2}); L.shape(ctx,sn,4,{raw:true,fill:C.pants,tone:1,tox:-7,toy:-2});
    // white stripe + folds
    const side2=-1;
    const off=(A,Bp,r)=>{ const dx=Bp[0]-A[0],dy=Bp[1]-A[1],l=Math.hypot(dx,dy)||1; return [-dy/l*r*side2, dx/l*r*side2]; };
    const o1=off(hip,kn,20*LW), o2=off(kn,an,15*LW);
    L.stroke(ctx,[add(hip,o1),add(mul(add(hip,kn),.5),o1),add(kn,mul(add(o1,o2),.5)),add(mul(add(kn,an),.5),o2),add(an,mul(o2,.9))],4.5*LW,{col:'#fff',a:.08,b:.15});
    const kx=kn[0], ky=kn[1];
    L.stroke(ctx,[[kx-10,ky-8],[kx+4,ky-2],[kx-6,ky+6]],2.4,{col:'#fff',a:.3,b:.3});
    // shoe
    ctx.save(); ctx.translate(an[0],an[1]); ctx.rotate(-sh*.85);
    const fs=(P.feet==='out'?side:1)*LW*1.05; ctx.scale(fs,Math.abs(fs));
    L.shape(ctx,[[-17,-10],[8,-12],[26,-4],[40,6],[40,16],[-18,17],[-20,4]],3.6,{fill:'#fff',tone:.2});
    L.stroke(ctx,[[-10,-2],[12,4],[30,8]],4,{col:L.RED,a:.1,b:.3});
    ctx.fillStyle=L.INK; ctx.beginPath(); ctx.moveTo(-20,11); ctx.lineTo(41,11); ctx.lineTo(40,18); ctx.lineTo(-19,19); ctx.closePath(); ctx.fill();
    L.stroke(ctx,[[0,-10],[6,-2]],2,{a:.2,b:.2}); L.stroke(ctx,[[8,-9],[14,-1]],2,{a:.2,b:.2});
    ctx.restore();
  };

  if(!P.lFront) arm(shL,elL,wrL,fL,P.lh,P.lhr,-1,o.propL);
  leg(hipL,knL,anL,sL,-1); leg(hipR,knR,anR,sR,1);
  // pelvis / pants top
  ctx.save(); ctx.rotate(B);
  L.shape(ctx,[[-HW-14,-14],[HW+14,-14],[HW+18,26],[0,30],[-HW-18,26]],4,{fill:C.pants,tone:1,tox:-10,toy:-3});
  L.stroke(ctx,[[-HW-12,-8],[0,-6],[HW+12,-8]],2.2,{col:'#fff',a:.1,b:.1});
  L.stroke(ctx,[[-6,-6],[-9,12]],2,{col:'#fff',a:.1,b:.6}); L.stroke(ctx,[[5,-6],[9,14]],2,{col:'#fff',a:.1,b:.6});
  ctx.restore();
  // torso
  ctx.save(); ctx.rotate(TB); ctx.translate(0,-T*br);
  const X=x=>x*wx, Y=y=>y; void Y;
  const skin=[[X(-86),-T+26],[X(-70),-T+6],[X(-26),-T-4],[X(26),-T-4],[X(70),-T+6],[X(86),-T+26],[X(74),-T+64],[X(52),-T+100],[X(44),-40],[X(38),-6],[X(-38),-6],[X(-44),-40],[X(-52),-T+100],[X(-74),-T+64]];
  L.shape(ctx,skin,4.4,{tone:.22,tox:-10,toy:-4});
  L.stroke(ctx,[[X(-42),-T+16],[X(-24),-T+22],[X(-8),-T+20]],2.2,{a:.3,b:.4}); L.stroke(ctx,[[X(42),-T+16],[X(24),-T+22],[X(8),-T+20]],2.2,{a:.3,b:.4});
  const top=[[X(-50),-T+6],[X(-34),-T+2],[X(-20),-T+44],[0,-T+56],[X(20),-T+44],[X(34),-T+2],[X(50),-T+6],[X(58),-T+66],[X(54),-T+104],[X(46),-40],[X(42),-2],[X(-42),-2],[X(-46),-40],[X(-54),-T+104],[X(-58),-T+66]];
  L.shape(ctx,top,4.2,{fill:P.topCol||C.top,tone:.3,tox:-14,toy:-6,sh:C.topSh});
  L.stroke(ctx,[[X(-34),-T+4],[X(-22),-T+42],[0,-T+54],[X(22),-T+42],[X(34),-T+4]],3,{col:'#fff',a:.1,b:.1});
  L.stroke(ctx,[[X(-40),-T+86],[X(-18),-T+98],[X(-2),-T+90]],2,{a:.4,b:.4}); L.stroke(ctx,[[X(40),-T+86],[X(18),-T+98],[X(2),-T+90]],2,{a:.4,b:.4});
  L.stroke(ctx,[[X(-30),-T*.34],[X(-18),-T*.27]],1.8,{a:.3,b:.3}); L.stroke(ctx,[[X(26),-T*.4],[X(36),-T*.3]],1.8,{a:.3,b:.3});
  ctx.restore();
  // neck + head
  const hb=add(N,rot([0,-NK],TB));
  if(c<.8) L.shape(ctx,L.limbPts(add(N,rot([0,8],TB)),hb,17,15,0,1,5),3.6,{raw:true,tone:.35,tox:-8,toy:4});
  const ha=TB+P.head;
  const hc=add(hb,rot([P.hx,-60*HS+P.hy],ha));
  ctx.save(); ctx.translate(hc[0],hc[1]); ctx.rotate(ha); ctx.scale(HS,HS);
  R.head(ctx,P,t,o); ctx.restore();
  if(P.lFront) arm(shL,elL,wrL,fL,P.lh,P.lhr,-1,o.propL);
  arm(shR,elR,wrR,fR,P.rh,P.rhr,1,o.propR);
  if(o.after) o.after(ctx,J);
  ctx.restore(); L.DEF=prevDef;
  return J;
};
})();
