// Cut-out puppet "Rowan": limbs hinged on brass split pins, replacement mouths/eyes.
(function(){
const {G,S,piece,jit,pin,rectPts,ellPts,rrPts,capPts,stripPts}=PAPER;
const PAL={skin:'#efb48b',skin2:'#d98f67',hair:'#3a2318',sweat:'#e2a33a',stripe:'#c9432c',collar:'#f3e8cf',pants:'#2f4c7e',pants2:'#26406b',shoe:'#2a1c16',sole:'#efe2c8',mouth:'#561b1d',tongue:'#e27268',white:'#fbf6ea',pupil:'#1d1411',cheek:'#ec8c7c',brow:'#2e1b12'};
const BP={x:960,y:620,s:.9,lean:0,hd:0,aL1:.22,aL2:-.12,aR1:-.22,aR2:.12,lL1:.05,lL2:0,lR1:-.05,lR2:0,face:0,lx:0,ly:0,br:0,bu:0,mo:'smile',ey:'open',hL:'mitt',hR:'mitt',thl:1,fd:0,aLf:0,aRf:0,bob:0,hy:0,lid:0};
const NUM=Object.keys(BP).filter(k=>typeof BP[k]==='number');
const DISC=Object.keys(BP).filter(k=>typeof BP[k]!=='number');

// keys: [[t,{...},ease?],...]  -> fields carry forward
function pose(keys,t){
  if(!keys._m){ let cur=Object.assign({},BP); keys._m=keys.map(k=>{cur=Object.assign({},cur,k[1]); return {t:k[0],p:cur,e:k[2]||'inOut'};}); }
  const m=keys._m;
  if(t<=m[0].t) return Object.assign({},m[0].p);
  for(let i=0;i<m.length-1;i++){
    const a=m[i], b=m[i+1];
    if(t<b.t){ const raw=H.seg(t,a.t,b.t), e=H.ease[b.e](raw), r={};
      for(const k of NUM) r[k]=a.p[k]+(b.p[k]-a.p[k])*e;
      for(const k of DISC) r[k]=raw<.3?a.p[k]:b.p[k];
      return r; }
  }
  return Object.assign({},m[m.length-1].p);
}
// walk/run cycle overlay
function walk(p,ph,amt=1,run=0){
  const s=Math.sin(ph*Math.PI*2), c=Math.cos(ph*Math.PI*2), dir=p.fd||1;
  const sw=(.38+run*.32)*amt;
  p.lL1=s*sw*-dir*-1; p.lR1=-s*sw*-dir*-1;
  p.lL2=Math.max(0,c)*(.5+run*.5)*amt*dir; p.lR2=Math.max(0,-c)*(.5+run*.5)*amt*dir;
  p.aL1+= -s*(.35+run*.5)*amt; p.aR1+= s*(.35+run*.5)*amt;
  p.bob=-Math.abs(s)*(8+run*14)*amt;
  return p;
}
function handWorld(p,side){
  const a1=side<0?p.aL1:p.aR1, a2=side<0?p.aL2:p.aR2;
  let x=side*64, y=-190+p.hy;
  x+=-Math.sin(a1)*86; y+=Math.cos(a1)*86;
  x+=-Math.sin(a1+a2)*90; y+=Math.cos(a1+a2)*90;
  const c=Math.cos(p.lean), s=Math.sin(p.lean);
  return [p.x+(x*c-y*s)*p.s, p.y+p.bob+(x*s+y*c)*p.s, p.lean+a1+a2];
}

// ---------- parts ----------
function shoePts(){ return [[-14,-12],[18,-14],[40,-4],[50,8],[48,20],[-16,20],[-19,4]]; }
function leg(ctx,p,C,side,id){
  const l1=side<0?p.lL1:p.lR1, l2=side<0?p.lL2:p.lR2, thl=Math.round(p.thl*20)/20;
  ctx.save(); ctx.translate(side*34,4); jit(ctx,id+side*3+1);
  ctx.rotate(l1);
  piece(ctx,S('thigh'+thl,()=>capPts(100*thl,50,44),31),C.pants,{seed:3});
  ctx.translate(0,100*thl); ctx.rotate(l2);
  piece(ctx,S('shin',()=>capPts(94,44,38),32),C.pants,{seed:5});
  // turned-up hem
  piece(ctx,S('hem',()=>rrPts(-22,70,44,16,4),33),C.pants2,{d:.4,seed:8});
  pin(ctx,0,0,7.5);
  ctx.translate(0,94);
  ctx.rotate(-(l1+l2)*.85);
  const fdir=p.fd?p.fd:side; ctx.scale(fdir,1);
  piece(ctx,S('shoe',shoePts,34),C.shoe,{seed:9});
  piece(ctx,S('sole',()=>[[-16,13],[48,13],[47,21],[-16,21]],35),C.sole,{d:.3,seed:2});
  ctx.restore();
}
function hand(ctx,type,C,side,cum,id){
  const th=-side; // thumb toward body centre
  if(type==='mitt'){
    piece(ctx,S('mitt',()=>ellPts(0,6,23,27),40),C.skin,{seed:4,d:.8});
    piece(ctx,S('thumb',()=>ellPts(0,0,9,15),41),C.skin,{seed:6,d:.6}, ctx.save(), ctx.translate(th*20,-2), ctx.rotate(th*-.5)); ctx.restore();
  } else if(type==='fist'||type==='point'||type==='thumb'){
    if(type==='point'){ piece(ctx,S('finger',()=>capPts(36,15,13),42),C.skin,{seed:7,d:.7}, ctx.save(), ctx.translate(th*-4,8)); ctx.restore(); }
    if(type==='thumb'){ ctx.save(); ctx.rotate(-cum); piece(ctx,S('thumbup',()=>capPts(-34,17,15),43),C.skin,{seed:5,d:.7}); ctx.restore(); }
    piece(ctx,S('fist',()=>ellPts(0,4,22,22),44),C.skin,{seed:3,d:.8});
    ctx.save(); ctx.strokeStyle='rgba(120,55,30,.45)'; ctx.lineWidth=2.2; ctx.lineCap='round';
    for(let i=-1;i<=1;i++){ ctx.beginPath(); ctx.moveTo(i*9-3,16); ctx.lineTo(i*9+3,16); ctx.stroke(); } ctx.restore();
  } else if(type==='open'){
    for(let i=0;i<4;i++){ ctx.save(); ctx.translate(-13+i*8.7,18); ctx.rotate((i-1.5)*-.16); piece(ctx,S('fing'+i,()=>capPts(22-Math.abs(i-1.5)*3,11,10),50+i),C.skin,{seed:i,d:.6}); ctx.restore(); }
    piece(ctx,S('palm',()=>ellPts(0,4,23,22),45),C.skin,{seed:4,d:.8});
    ctx.save(); ctx.translate(th*21,0); ctx.rotate(th*-.9); piece(ctx,S('thumb',()=>ellPts(0,0,9,15),41),C.skin,{seed:6,d:.6}); ctx.restore();
  }
}
function arm(ctx,p,C,side,id,hold,holdBack){
  const a1=side<0?p.aL1:p.aR1, a2=side<0?p.aL2:p.aR2, ht=side<0?p.hL:p.hR;
  ctx.save(); ctx.translate(side*64,-190+p.hy); jit(ctx,id+side*5+7);
  ctx.rotate(a1);
  piece(ctx,S('uarm',()=>capPts(86,44,38),60),C.sweat,{seed:11});
  pin(ctx,0,0,8);
  ctx.translate(0,86); ctx.rotate(a2);
  if(holdBack){ ctx.save(); ctx.translate(0,90); holdBack(ctx,p.lean+a1+a2); ctx.restore(); }
  piece(ctx,S('farm',()=>capPts(80,38,33),61),C.sweat,{seed:12});
  piece(ctx,S('cuff',()=>rrPts(-18,60,36,18,6),62),C.stripe,{d:.4,seed:13});
  pin(ctx,0,0,7.5);
  ctx.translate(0,90);
  hand(ctx,ht,C,side,p.lean+a1+a2,id);
  if(hold){ hold(ctx,p.lean+a1+a2); }
  ctx.restore();
}
const MOUTH={
  smile:()=>ellPts(0,0,28,20,16,0,Math.PI),
  grin:()=>ellPts(0,-2,40,32,18,0,Math.PI),
  open:()=>ellPts(0,0,19,25),
  O:()=>ellPts(0,0,12,15),
  flat:()=>rrPts(-18,-4,36,8,4),
  frown:()=>stripPts(24,15,Math.PI+.15,Math.PI*2-.15,8),
  smirk:()=>stripPts(24,13,.25,Math.PI-.7,7).map(([x,y])=>[x+4,y-6]),
  wavy:()=>{const a=[],b=[];for(let i=0;i<=12;i++){const x=-24+i*4,y=Math.sin(i/12*Math.PI*3)*5;a.push([x,y-3.5]);b.unshift([x,y+3.5]);}return a.concat(b);},
  grit:()=>rrPts(-27,-13,54,26,9),
  aah:()=>ellPts(0,6,28,26,18,Math.PI,Math.PI*2),
};
function mouth(ctx,m,C){
  if(m==='aah'){ piece(ctx,S('m_aah',()=>ellPts(0,6,28,28,18,Math.PI,Math.PI*2).concat([[28,10],[-28,10]]),71),C.mouth,{d:.5,seed:3});
    piece(ctx,S('m_aaht',()=>ellPts(0,8,15,8,10,Math.PI,Math.PI*2),72),C.tongue,{d:.2,tex:false}); return; }
  piece(ctx,S('m_'+m,MOUTH[m],70),C.mouth,{d:.5,seed:5});
  if(m==='smile'){ piece(ctx,S('m_st',()=>[[-21,1],[21,1],[18,8],[-18,8]],73),C.white,{d:.15,tex:false}); }
  if(m==='grin'){ piece(ctx,S('m_gt',()=>[[-32,0],[32,0],[28,10],[-28,10]],74),C.white,{d:.15,tex:false});
    piece(ctx,S('m_gtg',()=>ellPts(0,22,17,8),75),C.tongue,{d:.2,tex:false}); }
  if(m==='open'){ piece(ctx,S('m_ot',()=>ellPts(0,13,11,7),76),C.tongue,{d:.2,tex:false}); }
  if(m==='grit'){ piece(ctx,S('m_grt',()=>rrPts(-23,-8,46,16,4),77),C.white,{d:.15,tex:false});
    ctx.save(); ctx.strokeStyle='rgba(80,30,30,.6)'; ctx.lineWidth=1.6; ctx.beginPath(); for(let i=-2;i<=2;i++){ctx.moveTo(i*8,-8);ctx.lineTo(i*8,8);} ctx.moveTo(-23,0); ctx.lineTo(23,0); ctx.stroke(); ctx.restore(); }
}
function eye(ctx,side,p,C,mode,id){
  const x=side*30+p.face*17, y=-96;
  ctx.save(); ctx.translate(x,y);
  if(mode==='closed'){ piece(ctx,S('e_cl',()=>stripPts(15,9,.1,Math.PI-.1,5),80),C.pupil,{d:.3,tex:false}); }
  else if(mode==='happy'){ piece(ctx,S('e_hp',()=>stripPts(15,13,Math.PI+.1,Math.PI*2-.1,5.5),81),C.pupil,{d:.3,tex:false}); }
  else {
    const wide=mode==='wide';
    piece(ctx,wide?S('e_wd',()=>ellPts(0,0,19,24),82):S('e_w',()=>ellPts(0,0,16,20),83),C.white,{d:.5,seed:side+2});
    const pr=wide?7:9;
    ctx.save(); ctx.translate(p.lx*(wide?7:6), p.ly*(wide?9:7)); piece(ctx,S('e_p'+pr,()=>ellPts(0,0,pr,pr+.5,14),84),C.pupil,{d:.3,tex:false});
    ctx.fillStyle='rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(-pr*.35,-pr*.4,pr*.28,0,7); ctx.fill(); ctx.restore();
    if(mode==='tired'||mode==='sad'){ piece(ctx,S('e_lid',()=>ellPts(0,-1,19,23,16,Math.PI-.05,Math.PI*2+.05),85),C.skin2,{d:.4,seed:4}); }
    if(mode==='mad'){ ctx.save(); ctx.scale(-side,1); piece(ctx,S('e_mad',()=>[[-21,-26],[21,-26],[21,-10],[-21,4]],86),C.skin2,{d:.4,seed:3}); ctx.restore(); }
  }
  ctx.restore();
}
function head(ctx,p,C,id){
  ctx.save(); ctx.translate(0,-196+p.hy); jit(ctx,id+21,1.1); ctx.rotate(p.hd);
  const fx=p.face*17;
  if(p.headBack) p.headBack(ctx);
  // ears
  for(const s of [-1,1]){ ctx.save(); ctx.translate(s*80-fx*.4,-92); piece(ctx,S('ear',()=>ellPts(0,0,15,20),90),C.skin,{seed:s+5}); piece(ctx,S('eari',()=>ellPts(0,0,7,11),91),C.skin2,{d:.2,tex:false}); ctx.restore(); }
  piece(ctx,S('headp',()=>ellPts(0,-96,82,88,48),92),C.skin,{seed:21,d:1.3});
  // hair (hinged lid)
  ctx.save(); if(p.lid){ ctx.translate(86,-112); ctx.rotate(p.lid); ctx.translate(-86,112); }
  piece(ctx,S('hair',()=>{const a=ellPts(0,-98,90,96,30,Math.PI*1.02,Math.PI*1.98);
      return a.concat([[78,-118],[60,-126],[44,-114],[28,-136],[6,-120],[-18,-140],[-36,-118],[-58,-130],[-76,-112]]);},93),C.hair,{seed:22,d:1});
  piece(ctx,S('tuft',()=>[[-10,-182],[6,-212],[16,-178]],94),C.hair,{seed:23,d:.8});
  if(p.lid) pin(ctx,84,-114,7);
  ctx.restore();
  // face
  if(p.blush>0||true){ for(const s of [-1,1]) { ctx.save(); ctx.translate(s*50+fx,-56); piece(ctx,S('cheek',()=>ellPts(0,0,13,10),95),C.cheek,{d:.2,tex:true,seed:s}); ctx.restore(); } }
  let em=p.ey; const bl=H.blink(G.t,id*.37+1);
  if(bl>.35&&(em==='open'||em==='wide'||em==='tired')) em='closed';
  eye(ctx,-1,p,C,em,id); eye(ctx,1,p,C,em,id);
  // brows
  for(const s of [-1,1]){ ctx.save(); ctx.translate(s*31+fx,-130-Math.max(0,p.br)*7-p.bu*12); ctx.rotate(-s*p.br*.33); piece(ctx,S('brow',()=>rrPts(-17,-4.5,34,9,4),96),C.brow,{d:.4,seed:s+7}); ctx.restore(); }
  ctx.save(); ctx.translate(fx*1.25,-66); piece(ctx,S('nose',()=>ellPts(0,0,12,10),97),C.skin2,{d:.5,seed:9}); ctx.restore();
  ctx.save(); ctx.translate(fx*1.1,-34); mouth(ctx,p.mo,C); ctx.restore();
  if(p.headFx) p.headFx(ctx);
  ctx.restore();
}
function torso(ctx,p,C,id){
  // pelvis
  piece(ctx,S('pelvis',()=>rrPts(-64,-26,128,52,18),100),C.pants,{seed:30});
  ctx.save(); ctx.translate(0,-196+p.hy); piece(ctx,S('neck',()=>rectPts(-17,-14,34,30),101),C.skin2,{d:.3,seed:2}); ctx.restore();
  ctx.save(); jit(ctx,id+31,.6); ctx.translate(0,p.hy*.5);
  piece(ctx,S('torso',()=>[[-60,-198],[60,-198],[78,-160],[72,-60],[68,14],[-68,14],[-72,-60],[-78,-160]],102),C.sweat,{seed:31,d:1.2});
  piece(ctx,S('stripe',()=>[[-77,-128],[77,-128],[76,-102],[-76,-102]],103),C.stripe,{seed:32,d:.5});
  piece(ctx,S('hemb',()=>rrPts(-70,-6,140,20,6),104),C.stripe,{seed:33,d:.4});
  ctx.restore();
  ctx.save(); ctx.translate(0,-196+p.hy); piece(ctx,S('collar',()=>stripPts(34,22,0.05,Math.PI-.05,12),105),C.collar,{seed:34,d:.5}); ctx.restore();
}
// o: {pal, id, holdL, holdR, holdLB, holdRB, clip}
function puppet(ctx,p,o={}){
  const C=o.pal?Object.assign({},PAL,o.pal):PAL; const id=o.id||1;
  ctx.save(); ctx.translate(p.x,p.y+p.bob); ctx.scale(p.s,p.s);
  if(!o.noLegs){ leg(ctx,p,C,-1,id); leg(ctx,p,C,1,id); }
  ctx.save(); ctx.rotate(p.lean);
  const br=Math.sin(G.t*2.3+id)*2.2; ctx.translate(0,-Math.max(0,br));
  torso(ctx,p,C,id);
  if(!p.aLf) arm(ctx,p,C,-1,id,o.holdL,o.holdLB);
  if(!p.aRf) arm(ctx,p,C,1,id,o.holdR,o.holdRB);
  head(ctx,Object.assign({},p,{headFx:o.headFx,headBack:o.headBack}),C,id);
  if(p.aLf) arm(ctx,p,C,-1,id,o.holdL,o.holdLB);
  if(p.aRf) arm(ctx,p,C,1,id,o.holdR,o.holdRB);
  ctx.restore();
  ctx.restore();
}
// two-bone IK for an arm, target in puppet-local (unscaled, hip origin, pre-lean) coords
function ik(side,tx,ty,bend=1,hy=0){
  const sx=side*64, sy=-190+hy; const dx=tx-sx, dy=ty-sy; let d=Math.hypot(dx,dy); d=H.clamp(d,10,175.5);
  const base=Math.atan2(-dx,dy);
  const c1=Math.acos(H.clamp((86*86+d*d-90*90)/(2*86*d),-1,1));
  const c2=Math.acos(H.clamp((86*86+90*90-d*d)/(2*86*90),-1,1));
  return [base+bend*c1, -bend*(Math.PI-c2)];
}
// world target -> local
function ikW(p,side,wx,wy,bend=1){
  const lx=(wx-p.x)/p.s, ly=(wy-p.y-p.bob)/p.s; const c=Math.cos(-p.lean), s=Math.sin(-p.lean);
  return ik(side,lx*c-ly*s,lx*s+ly*c,bend,p.hy);
}
window.PUP={PAL,BP,pose,walk,puppet,handWorld,ik,ikW};
})();
