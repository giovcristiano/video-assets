// Real human motion (CMU Graphics Lab Motion Capture Database, free incl. commercial use) for the style harness.
// Load clips with <script src="../../shared/mocap/clips/90_16.js"></script> (one file per clip, see CATALOG.md),
// then this file. All coordinates: centimetres, y up, standing height ~170, floor at y=0.
//
//   MC.pose(clip, t, opt)    -> {joint:[x,y,z]} at clip time t (s). opt: {loop:false, inPlace:false, from:0, to:clip.end, speed:1}
//                               inPlace removes horizontal root travel (relative to the first used frame).
//   MC.facing(clip, t)       -> yaw (radians) the body faces at t (from the hip line); use it to turn any clip to profile/front.
//   MC.project(pose, o)      -> {joint:[sx,sy]} screen coords. o: {x,y (screen pos of the root's floor point), scale (px per cm),
//                               yaw (rad, rotation about vertical so the figure faces where you want), pitch (rad, camera tilt), flip}
//                               Typical: yaw = -MC.facing(clip,t) + Math.PI/2 gives a side view facing right.
//   MC.blend(a, b, f)        -> pose blended a..b (crossfade between clips; keep f eased and the root aligned).
//   MC.dur(clip)             -> seconds.  MC.has(clip) -> loaded?
//   MC.BONES                 -> [[jointA, jointB], ...] the full skeleton for drawing.
//   MC.J                     -> handy aliases: hip, neck, head, headTop, shoulderL/R, elbowL/R, wristL/R, handL/R, hipL/R, kneeL/R, ankleL/R, toeL/R
// Joint names follow CMU: a bone's point is its END (lfemur = left knee, ltibia = left ankle, lhumerus = left elbow, lradius = left wrist).
(function(){
  const MC = {};
  const clip = n => { const c = (window.MOCAP||{})[n]; if(!c) throw new Error('mocap clip not loaded: '+n); if(!c._ix){ c._ix={}; c.joints.forEach((j,i)=>c._ix[j]=i);} return c; };
  MC.has = n => !!(window.MOCAP||{})[n];
  MC.dur = n => (clip(n).n-1)/clip(n).fps;
  function frameAt(c, f){ const i=Math.max(0,Math.min(c.n-1,f)); return c.frames[i]; }
  MC.pose = function(n, t, o={}){
    const c=clip(n), from=o.from||0, to=(o.to!=null?o.to:MC.dur(n)), span=Math.max(1e-6,to-from);
    let tt = from + (o.speed||1)*t;
    if(o.loop) tt = from + (((tt-from)%span)+span)%span; else tt=Math.max(from,Math.min(to,tt));
    const fx=tt*c.fps, i0=Math.floor(fx), fr=fx-i0, A=frameAt(c,i0), B=frameAt(c,i0+1);
    const r0=frameAt(c,Math.round(from*c.fps)), ri=c._ix.root*3;
    const out={};
    for(const j of c.joints){ const k=c._ix[j]*3; out[j]=[A[k]+(B[k]-A[k])*fr, A[k+1]+(B[k+1]-A[k+1])*fr, A[k+2]+(B[k+2]-A[k+2])*fr]; }
    if(o.inPlace){ const rx=out.root[0], rz=out.root[2]; for(const j in out){ out[j][0]-=rx; out[j][2]-=rz; } }
    else { const rx=r0[ri], rz=r0[ri+2]; for(const j in out){ out[j][0]-=rx; out[j][2]-=rz; } }
    return out;
  };
  MC.facing = function(n, t, o={}){
    const p=MC.pose(n,t,o), a=p.lhipjoint, b=p.rhipjoint; // body right vector = r - l ; forward = up x right
    const rx=b[0]-a[0], rz=b[2]-a[2];
    return Math.atan2(-rx, rz) ; // yaw of forward vector, measured from +x toward +z
  };
  MC.project = function(p, o={}){
    const yaw=o.yaw||0, cy=Math.cos(yaw), sy=Math.sin(yaw), pitch=o.pitch||0, cp=Math.cos(pitch), sp=Math.sin(pitch);
    const s=o.scale||1, X=o.x||0, Y=o.y||0, fl=o.flip?-1:1, out={};
    for(const j in p){ const [x,y,z]=p[j]; const xr=x*cy - z*sy, zr=x*sy + z*cy; const yr=y*cp - zr*sp, zz=y*sp + zr*cp;
      out[j]=[X + fl*xr*s, Y - yr*s, zz*s]; }   // [2] = depth (bigger = closer to camera) for layering left/right limbs
    return out;
  };
  MC.blend = function(a,b,f){ const o={}; for(const j in a){ const p=a[j], q=b[j]||p; o[j]=[p[0]+(q[0]-p[0])*f, p[1]+(q[1]-p[1])*f, p[2]+(q[2]-p[2])*f]; } return o; };
  MC.BONES=[['root','lhipjoint'],['lhipjoint','lfemur'],['lfemur','ltibia'],['ltibia','lfoot'],['lfoot','ltoes'],['root','rhipjoint'],['rhipjoint','rfemur'],['rfemur','rtibia'],['rtibia','rfoot'],['rfoot','rtoes'],['root','lowerback'],['lowerback','upperback'],['upperback','thorax'],['thorax','lowerneck'],['lowerneck','upperneck'],['upperneck','head'],['thorax','lclavicle'],['lclavicle','lhumerus'],['lhumerus','lradius'],['lradius','lwrist'],['lwrist','lhand'],['thorax','rclavicle'],['rclavicle','rhumerus'],['rhumerus','rradius'],['rradius','rwrist'],['rwrist','rhand']];
  MC.J={hip:'root',neck:'lowerneck',head:'upperneck',headTop:'head',shoulderL:'lclavicle',shoulderR:'rclavicle',elbowL:'lhumerus',elbowR:'rhumerus',wristL:'lradius',wristR:'rradius',handL:'lhand',handR:'rhand',hipL:'lhipjoint',hipR:'rhipjoint',kneeL:'lfemur',kneeR:'rfemur',ankleL:'ltibia',ankleR:'rtibia',toeL:'lfoot',toeR:'rfoot'};
  window.MC=MC;
})();
