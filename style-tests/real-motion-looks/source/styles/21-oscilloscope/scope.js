// Oscilloscope engine: instrument panel, off-axis camera, electron-beam renderer with
// speed-dependent brightness, retrace, corner ringing, phosphor persistence and bloom.
(function(){
  const S = {};
  const F = 2600;                       // camera focal length (panel units)
  const WX = 545, WY = 445, WR = 78;    // screen window half size + corner radius (panel units)
  S.WX=WX; S.WY=WY;

  // ---------------- camera ----------------
  S.cam = function(c){
    const cy=Math.cos(c.yaw||0), sy=Math.sin(c.yaw||0), cp=Math.cos(c.pitch||0), sp=Math.sin(c.pitch||0);
    const cr=Math.cos(c.roll||0), sr=Math.sin(c.roll||0), z=c.zoom||1, CX=c.cx||0, CY=c.cy||0;
    const P=(u,v,w=0)=>{ const X=u-CX, Y=v-CY;
      const x1=X*cy + w*sy, z1=-X*sy + w*cy;
      const y1=Y*cp - z1*sp, z2=Y*sp + z1*cp;
      const s=F/(F+z2)*z, px=x1*s, py=y1*s;
      return [960+px*cr-py*sr, 540+px*sr+py*cr]; };
    P.scaleAt=(u,v,w=0)=>{ const a=P(u,v,w), b=P(u+10,v,w); return Math.hypot(b[0]-a[0],b[1]-a[1])/10; };
    return P;
  };

  // ---------------- geometry helpers ----------------
  function rrect(x0,y0,x1,y1,r,n=6){ const pts=[]; const c=[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]];
    for(const [cx,cy,a0] of c) for(let i=0;i<=n;i++){ const a=(a0+90*i/n)*Math.PI/180; pts.push([cx+r*Math.cos(a), cy+r*Math.sin(a)]); }
    return pts; }
  function circ(cx,cy,r,n=28){ const p=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; p.push([cx+r*Math.cos(a), cy+r*Math.sin(a)]); } return p; }
  function poly(ctx,P,pts,w=0){ ctx.beginPath(); pts.forEach((q,i)=>{ const p=P(q[0],q[1],w); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]); }); ctx.closePath(); }
  S.rrect=rrect; S.circ=circ;

  // ---------------- clips ----------------
  const CL={};
  S.clip=function(n){
    if(CL[n]) return CL[n];
    const c=window.MOCAP[n]; const ix={}; c.joints.forEach((j,i)=>ix[j]=i);
    let leg=0, cnt=0, floor=1e9;
    const d=(f,a,b)=>Math.hypot(f[ix[a]*3]-f[ix[b]*3], f[ix[a]*3+1]-f[ix[b]*3+1], f[ix[a]*3+2]-f[ix[b]*3+2]);
    for(let i=0;i<c.n;i+=3){ const f=c.frames[i];
      leg+=d(f,'lhipjoint','lfemur')+d(f,'lfemur','ltibia'); cnt++;
      for(const j of ['lfoot','rfoot','ltoes','rtoes','ltibia','rtibia']) floor=Math.min(floor,f[ix[j]*3+1]); }
    const k=86/(leg/cnt);
    return CL[n]={k, floor:floor*k - 2};
  };
  // pose in normalized cm (standing ~170), floor y=0
  S.pose=function(n,t,o={}){
    const c=S.clip(n); const p=MC.pose(n,t,o);
    for(const j in p){ const q=p[j]; q[0]*=c.k; q[1]=q[1]*c.k - c.floor; q[2]*=c.k; }
    return p;
  };
  S.blend=MC.blend;

  // ---------------- figure (beam outline built from a mocap skeleton) ----------------
  const KIDS={ root:['lhipjoint','rhipjoint','lowerback'], lhipjoint:['lfemur'], lfemur:['ltibia'], ltibia:['lfoot'],
    rhipjoint:['rfemur'], rfemur:['rtibia'], rtibia:['rfoot'], lowerback:['thorax'],
    thorax:['lclavicle','rclavicle'], lclavicle:['lhumerus'], lhumerus:['lradius'], lradius:['lhand'],
    rclavicle:['rhumerus'], rhumerus:['rradius'], rradius:['rhand'] };
  const WID={ root:10, lhipjoint:8.5, rhipjoint:8.5, lfemur:5.6, rfemur:5.6, ltibia:3.6, rtibia:3.6, lfoot:2.6, rfoot:2.6,
    lowerback:10.5, thorax:11.5, lclavicle:5.2, rclavicle:5.2, lhumerus:3.9, rhumerus:3.9, lradius:2.9, rradius:2.9, lhand:3.4, rhand:3.4, lowerneck:4.2 };

  // project pose: o {x,y (floor point in scope space), s (scope units per cm), yaw}
  S.proj=function(p,o){ const P=MC.project(p,{x:0,y:0,scale:o.s,yaw:o.yaw||0,pitch:o.pitch||0}); const out={};
    for(const j in P){ out[j]=[o.x+P[j][0], o.y-P[j][1], P[j][2]]; } return out; };

  function tour(P,s){
    const edges=[];
    function visit(node,parent){
      let kids=(KIDS[node]||[]).slice();
      const din = parent? [P[node][0]-P[parent][0], P[node][1]-P[parent][1]] : [0,1];
      const turn=k=>{ const d=[P[k][0]-P[node][0], P[k][1]-P[node][1]]; return Math.atan2(din[0]*d[1]-din[1]*d[0], din[0]*d[0]+din[1]*d[1]); };
      kids.sort((a,b)=>turn(b)-turn(a));
      for(const k of kids){ edges.push([node,k]); visit(k,node); edges.push([k,node]); }
    }
    visit('root',null);
    const out=[]; const W=j=>(WID[j]||3)*s;
    let prev=null;
    const seg=e=>{ const a=P[e[0]], b=P[e[1]]; let dx=b[0]-a[0], dy=b[1]-a[1]; let L=Math.hypot(dx,dy); if(L<1e-4){dx=0;dy=1;L=1;}
      dx/=L; dy/=L; const nx=-dy, ny=dx; return {a,b,dx,dy,nx,ny, p0:[a[0]+nx*W(e[0]), a[1]+ny*W(e[0])], p1:[b[0]+nx*W(e[1]), b[1]+ny*W(e[1])], wb:W(e[1])}; };
    const segs=edges.map(seg);
    for(let i=0;i<segs.length;i++){
      const s1=segs[i], s2=segs[(i+1)%segs.length];
      out.push(s1.p0, s1.p1);
      const v=s1.b; const cr=s1.dx*s2.dy-s1.dy*s2.dx, dt=s1.dx*s2.dx+s1.dy*s2.dy;
      const a1=Math.atan2(s1.ny,s1.nx);
      if(dt<-0.97 && Math.abs(cr)<0.25){ // leaf cap: sweep clockwise 180
        const r=s1.wb; for(let k=1;k<6;k++){ const a=a1-Math.PI*k/6; out.push([v[0]+r*Math.cos(a), v[1]+r*Math.sin(a)]); }
      } else if(cr<0){ // right turn: outer side, arc clockwise
        const a2=Math.atan2(s2.ny,s2.nx); let da=a2-a1; while(da>0) da-=Math.PI*2; while(da<-Math.PI*2) da+=Math.PI*2;
        const r=s1.wb, n=Math.max(1,Math.round(-da/0.5)); for(let k=1;k<n;k++){ const a=a1+da*k/n; out.push([v[0]+r*Math.cos(a), v[1]+r*Math.sin(a)]); }
      } else { // inner side: miter (intersection of the two offset lines)
        const den=s1.dx*s2.dy-s1.dy*s2.dx;
        if(Math.abs(den)>1e-3){ const qx=s2.p0[0]-s1.p1[0], qy=s2.p0[1]-s1.p1[1]; const tt=(qx*s2.dy-qy*s2.dx)/den;
          if(tt<0 && tt>-4*s1.wb) { out.pop(); out.push([s1.p1[0]+s1.dx*tt, s1.p1[1]+s1.dy*tt]); s2._skip=true; s2._pt=[s1.p1[0]+s1.dx*tt, s1.p1[1]+s1.dy*tt]; } }
      }
      if(s2._skip){ s2.p0=s2._pt; }
    }
    out.push(out[0]);
    return out;
  }

  // full figure: returns list of beam items. o: {x,y,s,yaw, face:{mouth,brow}, t (for blink), noHead}
  S.figure=function(p3,o){
    const P=S.proj(p3,o); const s=o.s;
    const items=[{p:tour(P,s), i:o.i||1}];
    // head
    const hn=P.upperneck, ht=P.head; let ax=ht[0]-hn[0], ay=ht[1]-hn[1]; const al=Math.hypot(ax,ay)||1; ax/=al; ay/=al;
    const R=12.5*s, cx=hn[0]+ax*R*1.05, cy=hn[1]+ay*R*1.05;
    // facing: from clavicle line in projected space (x, depth)
    const rx=P.rclavicle[0]-P.lclavicle[0], rz=P.rclavicle[2]-P.lclavicle[2]; const rl=Math.hypot(rx,rz)||1;
    let fx=rz/rl, fz=-rx/rl; if(o.flipFace){fx=-fx;}
    const head=[]; const tilt=Math.atan2(ax,ay); // rotate so 'up' follows neck axis
    const rot=(lx,ly)=>{ const c=Math.cos(-tilt), sn=Math.sin(-tilt); return [cx+lx*c-ly*sn, cy+lx*sn+ly*c]; };
    for(let k=0;k<=30;k++){ const a=k/30*Math.PI*2; let lx=Math.cos(a)*R*0.92, ly=Math.sin(a)*R*1.06;
      // nose bump on facing side
      const side=Math.cos(a)*Math.sign(fx||1); const bump=Math.abs(fx)>0.35? Math.max(0,Math.cos((a-(fx>0?-0.15:Math.PI+0.15))*4.5))*(Math.abs(Math.cos(a))>0.8?1:0)*R*0.22*Math.abs(fx):0;
      lx+=Math.sign(Math.cos(a))*bump*(side>0?1:0);
      head.push(rot(lx,ly)); }
    items.push({p:head,i:o.i||1});
    { const th=P.thorax; const nb=[cx-ax*R*1.0, cy-ay*R*1.0]; items.push({p:[[th[0]*0.35+nb[0]*0.65, th[1]*0.35+nb[1]*0.65],nb],i:(o.i||1)*0.9}); }
    if(o.face!==false && fz>-0.55){
      const f=o.face||{}; const bl=o.blink||0;
      const ex=fx*R*0.42, sep=R*0.30*Math.max(0.15,fz);
      const eyes = Math.abs(fx)>0.8? [ex] : [ex-sep, ex+sep];
      for(const e of eyes){
        if(bl>0.5) items.push({p:[rot(e-R*0.1,R*0.18),rot(e+R*0.1,R*0.18)], i:1.2});
        else items.push({p:[rot(e,R*0.24),rot(e,R*0.12)], i:1.5});
        if(f.brow){ const b=f.brow; // 'angry' 'sad' 'up'
          const dir = b==='angry'? (e<ex?1:-1) : b==='sad'? (e<ex?-1:1) : 0;
          const lift = b==='up'?0.1:0;
          items.push({p:[rot(e-R*0.16,R*(0.44+lift)+dir*R*0.07),rot(e+R*0.16,R*(0.44+lift)-dir*R*0.07)], i:1}); }
      }
      const mx=fx*R*0.38, mw=R*0.28*Math.max(0.45,fz)+R*0.06, my=-R*0.42; const m=f.mouth||'flat';
      let mp=[];
      if(m==='smile'){ for(let k=0;k<=6;k++){ const u=k/6*2-1; mp.push(rot(mx+u*mw, my - (1-u*u)*R*0.16 +R*0.04)); } }
      else if(m==='grin'){ for(let k=0;k<=6;k++){ const u=k/6*2-1; mp.push(rot(mx+u*mw*1.2, my - (1-u*u)*R*0.24 +R*0.08)); } mp.push(mp[0]); }
      else if(m==='frown'){ for(let k=0;k<=6;k++){ const u=k/6*2-1; mp.push(rot(mx+u*mw, my + (1-u*u)*R*0.12 - R*0.08)); } }
      else if(m==='o'){ for(let k=0;k<=10;k++){ const a=k/10*Math.PI*2; mp.push(rot(mx+Math.cos(a)*R*0.11, my+Math.sin(a)*R*0.14)); } }
      else if(m==='grit'){ mp=[rot(mx-mw,my),rot(mx+mw,my)]; items.push({p:[rot(mx-mw*0.9,my-R*0.07),rot(mx+mw*0.9,my-R*0.07)],i:.7}); }
      else mp=[rot(mx-mw*0.8,my),rot(mx+mw*0.8,my)];
      items.push({p:mp,i:1.1});
    }
    items.P=P; items.head=[cx,cy,R];
    return items;
  };

  // ---------------- panel drawing ----------------
  const KNOBS={
    intensity:{u:690,v:-430,r:30,label:'INTENSITY'}, focus:{u:810,v:-430,r:30,label:'FOCUS'}, trot:{u:930,v:-430,r:20,label:'TRACE ROT'},
    v1:{u:760,v:-185,r:74,label:'VOLTS/DIV',skirt:1,sub:'CH 1'}, v2:{u:1070,v:-185,r:74,label:'VOLTS/DIV',skirt:1,sub:'CH 2'},
    pos1:{u:690,v:40,r:30,label:'POSITION'}, pos2:{u:1150,v:40,r:30,label:'POSITION'},
    time:{u:920,v:120,r:96,label:'TIME/DIV',skirt:1,cap:'#4a5f86'},
    hpos:{u:720,v:330,r:30,label:'X POS'}, trig:{u:1120,v:330,r:30,label:'TRIG LEVEL'},
  };
  S.KNOBS=KNOBS;
  function label(ctx,P,str,u,v,h,w=0,alpha=.78,col='232,226,208'){
    const st=VF.text(str,u,-v,h); ctx.beginPath();
    for(const s of st){ s.forEach((q,i)=>{ const p=P(q[0],-q[1],w); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]); }); if(s.length===2&&Math.hypot(s[0][0]-s[1][0],s[0][1]-s[1][1])<0.3){ const p=P(s[0][0],-s[0][1],w); ctx.moveTo(p[0]-1,p[1]); ctx.lineTo(p[0]+1,p[1]); } }
    ctx.strokeStyle=`rgba(${col},${alpha})`; ctx.lineWidth=Math.max(1,h*0.13*P.scaleAt(u,v,w)); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.stroke(); }

  function knob(ctx,P,k,ang,glow){
    const {u,v,r}=k; const sc=P.scaleAt(u,v,-10);
    // skirt scale
    if(k.skirt){ ctx.save(); poly(ctx,P,circ(u,v,r*1.32,40),-2); ctx.fillStyle='#1a1d1f'; ctx.fill();
      ctx.beginPath(); for(let i=0;i<=11;i++){ const a=(-225+i*270/11)*Math.PI/180; const a0=[u+Math.cos(a)*r*1.38, v+Math.sin(a)*r*1.38], a1=[u+Math.cos(a)*r*(i%2?1.5:1.6), v+Math.sin(a)*r*(i%2?1.5:1.6)];
        const p0=P(a0[0],a0[1],-1), p1=P(a1[0],a1[1],-1); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p1[0],p1[1]); }
      ctx.strokeStyle='rgba(225,220,200,.7)'; ctx.lineWidth=1.6*sc; ctx.stroke(); ctx.restore(); }
    // shadow
    const c0=P(u+r*0.12,v+r*0.18,0); ctx.fillStyle='rgba(0,0,0,.55)'; ctx.beginPath(); ctx.ellipse(c0[0],c0[1],r*1.08*sc,r*1.08*sc,0,0,7); ctx.fill();
    // body (side wall then cap)
    poly(ctx,P,circ(u,v,r,30),-6); const c=P(u,v,-20);
    let g=ctx.createLinearGradient(c[0]-r*sc,c[1]-r*sc,c[0]+r*sc,c[1]+r*sc); g.addColorStop(0,'#3a3d40'); g.addColorStop(1,'#08090a'); ctx.fillStyle=g; ctx.fill();
    // knurl ticks around edge
    ctx.beginPath(); for(let i=0;i<24;i++){ const a=i/24*Math.PI*2+ang; const p0=P(u+Math.cos(a)*r*0.86,v+Math.sin(a)*r*0.86,-22), p1=P(u+Math.cos(a)*r*0.99,v+Math.sin(a)*r*0.99,-14); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p1[0],p1[1]); }
    ctx.strokeStyle='rgba(120,125,128,.35)'; ctx.lineWidth=1.1*sc; ctx.stroke();
    poly(ctx,P,circ(u,v,r*0.8,26),-26);
    g=ctx.createRadialGradient(c[0]-r*0.3*sc,c[1]-r*0.35*sc,1,c[0],c[1],r*0.9*sc); g.addColorStop(0,k.cap?'#7d8fb2':'#4b4f53'); g.addColorStop(1,k.cap||'#141516'); ctx.fillStyle=g; ctx.fill();
    // pointer
    const p0=P(u+Math.cos(ang)*r*0.25,v+Math.sin(ang)*r*0.25,-27), p1=P(u+Math.cos(ang)*r*0.95,v+Math.sin(ang)*r*0.95,-24);
    ctx.beginPath(); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p1[0],p1[1]); ctx.strokeStyle='rgba(240,236,225,.9)'; ctx.lineWidth=Math.max(1.2,r*0.09*sc); ctx.lineCap='round'; ctx.stroke();
    // green spill from the screen on the left rim
    if(glow>0){ poly(ctx,P,circ(u,v,r,30),-6); const gg=ctx.createLinearGradient(c[0]-r*sc,c[1],c[0]+r*0.2*sc,c[1]); gg.addColorStop(0,`rgba(${glow>1?'255,170,60':'90,255,130'},${0.10})`); gg.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=gg; ctx.fill(); }
    label(ctx,P,k.label,u,v-r*(k.skirt?1.62:1.25)-14,k.skirt?17:14);
    if(k.sub) label(ctx,P,k.sub,u,v+r*1.62+22,14,0,.6);
  }

  S.drawPanel=function(ctx,P,st){
    // room
    let g=ctx.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#0c0c0b'); g.addColorStop(.62,'#141210'); g.addColorStop(1,'#1d1915');
    ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080);
    // desk top
    const d0=P(-1400,640,-400), d1=P(2200,640,-400), d2=P(2400,640,-1600), d3=P(-1600,640,-1600);
    ctx.beginPath(); ctx.moveTo(d0[0],d0[1]); ctx.lineTo(d1[0],d1[1]); ctx.lineTo(d1[0],1200); ctx.lineTo(d0[0],1200); ctx.closePath();
    g=ctx.createLinearGradient(0,d0[1],0,1100); g.addColorStop(0,'#2a2219'); g.addColorStop(1,'#120f0c'); ctx.fillStyle=g; ctx.fill();
    // case: top face and side face
    const X0=-700,X1=1290,Y0=-650,Y1=650,DZ=900;
    const face=(q)=>{ ctx.beginPath(); q.forEach((a,i)=>{const p=P(a[0],a[1],a[2]); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}); ctx.closePath(); };
    face([[X0,Y0,0],[X1,Y0,0],[X1,Y0,DZ],[X0,Y0,DZ]]); ctx.fillStyle='#34362f'; ctx.fill();
    face([[X1,Y0,0],[X1,Y1,0],[X1,Y1,DZ],[X1,Y0,DZ]]); ctx.fillStyle='#1f201c'; ctx.fill();
    face([[X0,Y0,0],[X0,Y1,0],[X0,Y1,DZ],[X0,Y0,DZ]]); ctx.fillStyle='#24251f'; ctx.fill();
    // front frame (case lip)
    poly(ctx,P,rrect(X0,Y0,X1,Y1,26),-8); ctx.fillStyle='#3b3d36'; ctx.fill();
    // panel
    poly(ctx,P,rrect(X0+30,Y0+30,X1-30,Y1-30,16),0);
    const a=P(0,-620), b=P(0,620); g=ctx.createLinearGradient(a[0],a[1],b[0],b[1]); g.addColorStop(0,'#3a4146'); g.addColorStop(.5,'#2b3135'); g.addColorStop(1,'#202528'); ctx.fillStyle=g; ctx.fill();
    // panel wear: a few scuffs (deterministic)
    const R=H.rng(77); ctx.strokeStyle='rgba(200,205,200,.05)'; ctx.lineWidth=1; ctx.beginPath();
    for(let i=0;i<40;i++){ const u=-650+R()*1900, v=-600+R()*1200; const l=10+R()*40, an=R()*3; const p0=P(u,v), p1=P(u+Math.cos(an)*l,v+Math.sin(an)*l); ctx.moveTo(p0[0],p0[1]); ctx.lineTo(p1[0],p1[1]); }
    ctx.stroke();
    // section line between screen and controls
    ctx.beginPath(); let p=P(620,-600),q=P(620,600); ctx.moveTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); ctx.strokeStyle='rgba(0,0,0,.45)'; ctx.lineWidth=3; ctx.stroke();
    ctx.beginPath(); p=P(623,-600); q=P(623,600); ctx.moveTo(p[0],p[1]); ctx.lineTo(q[0],q[1]); ctx.strokeStyle='rgba(255,255,255,.06)'; ctx.lineWidth=1.5; ctx.stroke();
    // CRT bezel block (raised)
    poly(ctx,P,rrect(-WX-55,-WY-55,WX+55,WY+55,WR+40),-18); ctx.fillStyle='#0c0d0d'; ctx.fill();
    poly(ctx,P,rrect(-WX-55,-WY-55,WX+55,WY+55,WR+40),-30);
    const b0=P(0,-WY-55,-30), b1=P(0,WY+55,-30); g=ctx.createLinearGradient(b0[0],b0[1],b1[0],b1[1]); g.addColorStop(0,'#2b2d2d'); g.addColorStop(.08,'#151616'); g.addColorStop(1,'#0a0a0a'); ctx.fillStyle=g; ctx.fill();
    // labels
    label(ctx,P,'THE REWRITE',-WX-30,-WY-90+10-12,26,0,.85);
    label(ctx,P,'R-1  OSCILLOSCOPE',-WX+250,-WY-90-2,16,0,.55);
    
    label(ctx,P,'CAL .5V',-WX+40,WY+92,14,0,.5); label(ctx,P,'X-Y',-WX+300,WY+92,14,0,.5); label(ctx,P,'BEAM FIND',-WX+520,WY+92,14,0,.5);
    // push buttons under screen
    for(const [u,v] of [[-WX+40,WY+120],[-WX+300,WY+120],[-WX+520,WY+120]]){ poly(ctx,P,rrect(u-26,v-12,u+26,v+12,5),-6); ctx.fillStyle='#1b1c1d'; ctx.fill(); poly(ctx,P,rrect(u-22,v-10,u+22,v+8,4),-10); ctx.fillStyle='#4c4f50'; ctx.fill(); }
    // power switch + lamp
    poly(ctx,P,rrect(1060,-460,1180,-400,8),-4); ctx.fillStyle='#121314'; ctx.fill();
    poly(ctx,P,rrect(1068,-455,1120,-405,6),-14); ctx.fillStyle='#585b5c'; ctx.fill();
    label(ctx,P,'POWER',1120,-490,14);
    const lp=P(1150,-430,-6); const lc=st.amber?'255,150,40':'255,70,40'; let lg=ctx.createRadialGradient(lp[0],lp[1],0,lp[0],lp[1],22*P.scaleAt(1150,-430));
    lg.addColorStop(0,`rgba(${lc},1)`); lg.addColorStop(.35,`rgba(${lc},.5)`); lg.addColorStop(1,`rgba(${lc},0)`); ctx.fillStyle=lg; ctx.beginPath(); ctx.arc(lp[0],lp[1],22*P.scaleAt(1150,-430),0,7); ctx.fill();
    // BNC connectors
    for(const [u,v,l] of [[700,500,'CH 1'],[910,500,'CH 2'],[1120,500,'EXT TRIG']]){
      const sc=P.scaleAt(u,v); const c=P(u,v,-12);
      poly(ctx,P,circ(u,v,30,24),-2); ctx.fillStyle='#0d0e0e'; ctx.fill();
      ctx.beginPath(); ctx.arc(c[0],c[1],22*sc,0,7); let bg=ctx.createRadialGradient(c[0]-6*sc,c[1]-8*sc,1,c[0],c[1],22*sc); bg.addColorStop(0,'#e2e2dc'); bg.addColorStop(.6,'#8d8f8c'); bg.addColorStop(1,'#3d3f3e'); ctx.fillStyle=bg; ctx.fill();
      ctx.beginPath(); ctx.arc(c[0],c[1],8*sc,0,7); ctx.fillStyle='#1a1a1a'; ctx.fill();
      label(ctx,P,l,u,v-52,14);
    }
    // probe cable into CH 1 (dark curved line leaving frame)
    { const c=P(700,500,-40), e=P(560,900,-700), m=P(760,760,-160); ctx.beginPath(); ctx.moveTo(c[0],c[1]); ctx.quadraticCurveTo(m[0],m[1],e[0],e[1]); ctx.strokeStyle='#060606'; ctx.lineWidth=16*P.scaleAt(700,500); ctx.lineCap='round'; ctx.stroke();
      ctx.strokeStyle='rgba(120,140,130,.18)'; ctx.lineWidth=3*P.scaleAt(700,500); ctx.stroke(); }
    // knobs
    const glow=st.amber?2:1;
    for(const name in KNOBS){ const k=KNOBS[name]; const base=(H.hash(k.u*0.37+k.v)*2-1)*2.2 - Math.PI/2; knob(ctx,P,k, base+((st.knobs&&st.knobs[name])||0), glow); }
  };

  // window (screen) outline in panel coords
  S.windowPath=function(ctx,P,w=0){ poly(ctx,P,rrect(-WX,-WY,WX,WY,WR,8),w); };

  // ---------------- beam rendering ----------------
  let B=null,C=null,D=null;
  function ensure(cw,ch){
    const bs = cw>=2000?0.5:0.75;
    const bw=Math.round(cw*bs), bh=Math.round(ch*bs);
    if(!B||B.width!==bw){ B=H.canvas(bw,bh); C=H.canvas(Math.round(bw/4),Math.round(bh/4)); D=H.canvas(Math.round(bw/12),Math.round(bh/12)); }
    return bw/1920;
  }
  const PHOS={ green:{core:[205,255,215], halo:[50,255,110], dot:[235,255,235]}, amber:{core:[255,225,160], halo:[255,140,20], dot:[255,240,210]} };

  // items: [{p:[[x,y]..] scope coords, i}] ; sig: signal transform; P camera; returns nothing (draws to B)
  function project(items,P,sig,tt){
    const out=[];
    const jx=(H.hash(Math.floor(tt*30)*1.7)-.5)*1.4, jy=(H.hash(Math.floor(tt*30)*2.9)-.5)*1.4;
    for(const it of items){
      const q=[];
      for(const pt of it.p){
        let x=pt[0], y=pt[1];
        x=x*sig.sx+sig.ox; y=y*sig.sy+sig.oy;
        if(sig.wob) x+=sig.wob*Math.sin(y*0.021+tt*31)*22 + sig.wob*(y>sig.tear?40:0);
        if(sig.noise) y+=sig.noise*(H.noise(x*0.08+tt*41,3)*9 + H.noise(x*0.6+tt*13,5)*3);
        x+=jx + Math.sin(y*0.012+tt*7.1)*0.9; y+=jy;
        // faceplate curvature (slight pincushion)
        const r2=(x/520)*(x/520)+(y/420)*(y/420); const f=1+0.018*r2;
        q.push(P(x*f,-y*f,4));
      }
      out.push({q,i:it.i==null?1:it.i, head:it.head, dot:it.dot, noRing:it.noRing});
    }
    return out;
  }
  function ring(q,zs){
    // add damped ringing after sharp corners; returns new pts and corner list
    if(q.length<3) return {pts:q,corners:[]};
    const pts=[q[0]], corners=[];
    for(let i=1;i<q.length;i++){
      const a=q[i-1], b=q[i]; pts.push(b);
      if(i<q.length-1){ const c=q[i+1];
        const d1x=b[0]-a[0], d1y=b[1]-a[1], d2x=c[0]-b[0], d2y=c[1]-b[1]; const l1=Math.hypot(d1x,d1y), l2=Math.hypot(d2x,d2y);
        if(l1>1e-3&&l2>1e-3){ const cs=(d1x*d2x+d1y*d2y)/(l1*l2); if(cs<0.55){ const sev=(0.55-cs)/1.55; corners.push([b,sev]);
            if(l2>14*zs){ const ux=d2x/l2, uy=d2y/l2, nx=-uy, ny=ux; const sg=Math.sign(d1x*d2y-d1y*d2x)||1; const A=3.2*zs*sev, per=7*zs;
              for(let k=1;k<=7;k++){ const dd=k*per*0.5; const off=A*Math.exp(-dd/(per*1.3))*(k%2?1:-1)*sg; pts.push([b[0]+ux*dd+nx*off, b[1]+uy*dd+ny*off]); } } } }
      }
    }
    return {pts,corners};
  }

  S.renderBeam=function(ctx,P,spec,t){
    const cw=ctx.canvas.width, ch=ctx.canvas.height; const kb=ensure(cw,ch);
    const b=B.getContext('2d'); b.setTransform(1,0,0,1,0,0); b.globalCompositeOperation='source-over'; b.clearRect(0,0,B.width,B.height);
    b.setTransform(kb,0,0,kb,0,0); b.globalCompositeOperation='lighter'; b.lineCap='round'; b.lineJoin='round';
    const zs=P.scaleAt(0,0,4);
    const NG=spec.ghosts||5, gdt=spec.gdt||1/15;
    for(let g=NG-1; g>=0; g--){
      const tt=t-g*gdt; const wg=Math.pow(spec.decay||0.42,g);
      const ph=PHOS[spec.phos?spec.phos(tt):'green'];
      const items=spec.display(tt); if(!items||!items.length) continue;
      const sig=spec.sig?spec.sig(tt):{sx:1,sy:1,ox:0,oy:0};
      const pr=project(items,P,sig,tt);
      // beam load -> brightness
      let L=0; for(const s of pr) for(let i=1;i<s.q.length;i++) L+=Math.hypot(s.q[i][0]-s.q[i-1][0], s.q[i][1]-s.q[i-1][1]);
      const load=H.clamp(Math.pow(9000*zs/(L+400),0.35),0.62,1.35)*(sig.bright||1);
      // retrace (faint) between strokes
      if(g<2){ b.beginPath(); for(let i=1;i<pr.length;i++){ const a=pr[i-1].q[pr[i-1].q.length-1], c=pr[i].q[0]; if(!a||!c) continue; b.moveTo(a[0],a[1]); b.lineTo(c[0],c[1]); }
        b.strokeStyle=`rgba(${ph.halo},${0.07*wg*(spec.retrace==null?1:spec.retrace)})`; b.lineWidth=1.1*zs; b.stroke(); }
      const corners=[]; const heads=[];
      const buckets={};
      for(const s of pr){
        const r=s.noRing?{pts:s.q,corners:[]}:ring(s.q,zs); corners.push(...r.corners.map(c=>[c[0],c[1]*s.i]));
        const k=Math.round(s.i*10)/10; (buckets[k]=buckets[k]||[]).push(r.pts);
        if(s.q.length){ corners.push([s.q[0],0.5*s.i],[s.q[s.q.length-1],0.5*s.i]); }
        if(s.head) heads.push(s.q[s.q.length-1]);
        if(s.dot) heads.push(s.q[0]);
      }
      for(const k in buckets){ const inten=k*load*wg; if(inten<=0.004) continue;
        const path=new Path2D(); for(const pts of buckets[k]){ pts.forEach((p,i)=>i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1])); }
        if(g<2){ b.strokeStyle=`rgba(${ph.halo},${H.clamp(0.16*inten)})`; b.lineWidth=7.5*zs*(spec.lw||1); b.stroke(path); }
        b.strokeStyle=`rgba(${ph.core},${H.clamp(0.8*inten)})`; b.lineWidth=2.3*zs*(spec.lw||1); b.stroke(path);
      }
      // corner / endpoint dwell dots
      b.fillStyle=`rgba(${ph.dot},${0.5*wg*load})`;
      for(const [p,sv] of corners){ if(sv<0.15) continue; b.globalAlpha=H.clamp(sv); b.beginPath(); b.arc(p[0],p[1],1.9*zs,0,7); b.fill(); }
      b.globalAlpha=1;
      for(const p of heads){ const rg=b.createRadialGradient(p[0],p[1],0,p[0],p[1],16*zs); rg.addColorStop(0,`rgba(${ph.dot},${0.95*wg})`); rg.addColorStop(.25,`rgba(${ph.halo},${0.45*wg})`); rg.addColorStop(1,`rgba(${ph.halo},0)`); b.fillStyle=rg; b.beginPath(); b.arc(p[0],p[1],16*zs,0,7); b.fill(); }
    }
    // bloom
    const c=C.getContext('2d'); c.setTransform(1,0,0,1,0,0); c.globalCompositeOperation='source-over'; c.clearRect(0,0,C.width,C.height);
    c.filter=`blur(${Math.max(1,C.width/260)}px)`; c.drawImage(B,0,0,C.width,C.height); c.filter='none';
    const d=D.getContext('2d'); d.setTransform(1,0,0,1,0,0); d.clearRect(0,0,D.width,D.height);
    d.filter=`blur(${Math.max(1,D.width/90)}px)`; d.drawImage(C,0,0,D.width,D.height); d.filter='none';
    ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha=0.9; ctx.drawImage(D,0,0,cw,ch);
    ctx.globalAlpha=0.85; ctx.drawImage(C,0,0,cw,ch);
    ctx.globalAlpha=1; ctx.drawImage(B,0,0,cw,ch);
    ctx.restore();
  };

  // graticule on the inside of the faceplate
  S.graticule=function(ctx,P,amber,lit){
    ctx.save(); ctx.beginPath();
    for(let i=-5;i<=5;i++){ const a=P(i*100,-400,0), b=P(i*100,400,0); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); }
    for(let j=-4;j<=4;j++){ const a=P(-500,j*100,0), b=P(500,j*100,0); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); }
    for(let i=-25;i<=25;i++){ const a=P(i*20,-7,0), b=P(i*20,7,0); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); }
    for(let j=-20;j<=20;j++){ const a=P(-7,j*20,0), b=P(7,j*20,0); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); }
    ctx.strokeStyle=amber?`rgba(255,190,120,${0.10+lit})`:`rgba(170,210,185,${0.10+lit})`; ctx.lineWidth=1.3*P.scaleAt(0,0); ctx.stroke();
    // percent markers
    ctx.restore();
  };

  S.glass=function(ctx,P,t,amber){
    // inner shadow at the bezel edge (depth of the tube face)
    ctx.save(); S.windowPath(ctx,P,0); ctx.clip();
    const c=P(0,0,0), sc=P.scaleAt(0,0);
    let g=ctx.createRadialGradient(c[0],c[1],WY*0.6*sc,c[0],c[1],WX*1.2*sc); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,.55)'); ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080);
    // window reflection (soft lamp + room window shape) and diagonal sheen
    const r0=P(-330,-300,-30); g=ctx.createRadialGradient(r0[0],r0[1],0,r0[0],r0[1],260*sc); g.addColorStop(0,'rgba(255,240,220,.07)'); g.addColorStop(1,'rgba(255,240,220,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080);
    const q=[[-480,-380],[-150,-380],[-260,380],[-560,380]]; ctx.beginPath(); q.forEach((a,i)=>{const p=P(a[0]+Math.sin(t*0.3)*6,a[1],-30); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}); ctx.closePath();
    const a=P(-480,0), bb=P(-150,0); g=ctx.createLinearGradient(a[0],a[1],bb[0],bb[1]); g.addColorStop(0,'rgba(220,235,255,0)'); g.addColorStop(.5,'rgba(220,235,255,.035)'); g.addColorStop(1,'rgba(220,235,255,0)'); ctx.fillStyle=g; ctx.fill();
    // a faint reflected silhouette of the camera operator (dark blob), shifts with handheld
    const o=P(260,140,-40); g=ctx.createRadialGradient(o[0],o[1],0,o[0],o[1],300*sc); g.addColorStop(0,'rgba(0,0,0,.18)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080);
    // curved specular streak along the top
    ctx.beginPath(); for(let i=0;i<=20;i++){ const u=-470+i*47; const p=P(u,-405+Math.pow((u/520),2)*30,-30); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]); }
    ctx.strokeStyle='rgba(255,255,255,.06)'; ctx.lineWidth=10*sc; ctx.stroke(); ctx.strokeStyle='rgba(255,255,255,.08)'; ctx.lineWidth=2.5*sc; ctx.stroke();
    // dust specks on the glass
    const R=H.rng(5); ctx.fillStyle='rgba(220,230,220,.08)'; for(let i=0;i<60;i++){ const p=P(-520+R()*1040,-420+R()*840,-30); ctx.fillRect(p[0],p[1],1.4+R()*1.5,1.4+R()); }
    ctx.restore();
    // bezel rubber lip over the window edge
    ctx.save(); ctx.beginPath(); const out=rrect(-WX-26,-WY-26,WX+26,WY+26,WR+22,8), inn=rrect(-WX,-WY,WX,WY,WR,8);
    out.forEach((q,i)=>{const p=P(q[0],q[1],-26); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}); ctx.closePath();
    inn.slice().reverse().forEach((q,i)=>{const p=P(q[0],q[1],-8); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}); ctx.closePath();
    const t0=P(0,-WY-26,-26), t1=P(0,WY+26,-26); g=ctx.createLinearGradient(t0[0],t0[1],t1[0],t1[1]); g.addColorStop(0,'#2c2e2e'); g.addColorStop(.06,'#121313'); g.addColorStop(.94,'#0b0b0b'); g.addColorStop(1,'#1c1d1d'); ctx.fillStyle=g; ctx.fill('evenodd');
    // green light on the inner lip
    ctx.beginPath(); inn.forEach((q,i)=>{const p=P(q[0],q[1],-9); i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}); ctx.closePath(); ctx.strokeStyle=amber?'rgba(255,150,40,.13)':'rgba(80,255,130,.10)'; ctx.lineWidth=3*sc; ctx.stroke();
    ctx.restore();
  };

  // ---------------- the hand (operator, backlit by the screen) ----------------
  let HC=null;
  S.hand=function(ctx,P,kn,ang,reach,amber){
    if(reach<=0) return;
    const cw=ctx.canvas.width, ch=ctx.canvas.height;
    const hs=0.5; if(!HC||HC.width!==Math.round(cw*hs)) HC=H.canvas(Math.round(cw*hs),Math.round(ch*hs));
    const k=KNOBS[kn]; const c=P(k.u,k.v,-60); const sc=P.scaleAt(k.u,k.v,-60); const R=k.r*sc*1.08;
    const off=(1-reach); const ox=c[0]+off*800*sc, oy=c[1]+off*900*sc;
    const rot=ang*0.9 - 0.1;
    const T=(x,y)=>{ const cs=Math.cos(rot), sn=Math.sin(rot); return [ox+(x*cs-y*sn)*R, oy+(x*sn+y*cs)*R]; };
    const g=HC.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.clearRect(0,0,HC.width,HC.height);
    const kk=cw/1920*hs; g.setTransform(kk,0,0,kk,0,0); g.lineCap='round'; g.lineJoin='round';
    const fingers=[ // pts, w0, w1
      [[[0.95,1.75],[0.25,1.45],[-0.45,1.0],[-0.95,0.45]],0.62,0.40],     // thumb
      [[[1.05,0.45],[1.0,-0.35],[0.75,-0.85],[0.3,-1.08]],0.50,0.36],     // index over the knob
      [[[1.55,0.55],[1.62,-0.15],[1.38,-0.65],[1.0,-0.86]],0.50,0.37],    // middle
      [[[2.0,0.85],[2.12,0.25],[1.92,-0.2],[1.62,-0.38]],0.46,0.34],      // ring
      [[[2.35,1.3],[2.5,0.82],[2.35,0.42],[2.1,0.25]],0.40,0.30],         // little
    ];
    const shape=(dx,dy,fill)=>{
      g.fillStyle=fill; g.strokeStyle=fill;
      // back of hand
      g.beginPath(); [[0.75,0.3],[1.4,0.15],[2.2,0.6],[2.65,1.45],[2.55,2.4],[1.6,2.75],[0.85,2.25],[0.6,1.2]].forEach((q,i)=>{const p=T(q[0],q[1]); i?g.lineTo(p[0]+dx,p[1]+dy):g.moveTo(p[0]+dx,p[1]+dy);}); g.closePath(); g.fill();
      for(const [pts,w0,w1] of fingers){ for(let i=1;i<pts.length;i++){ const a=T(pts[i-1][0],pts[i-1][1]), b=T(pts[i][0],pts[i][1]); g.beginPath(); g.moveTo(a[0]+dx,a[1]+dy); g.lineTo(b[0]+dx,b[1]+dy); g.lineWidth=R*H.lerp(w0,w1,i/(pts.length-1)); g.stroke(); } }
      // wrist + forearm
      g.beginPath(); [[1.0,2.3],[2.55,1.6],[4.2,4.6],[6.4,9.5],[3.6,10.5],[2.2,5.0]].forEach((q,i)=>{const p=T(q[0],q[1]); i?g.lineTo(p[0]+dx,p[1]+dy):g.moveTo(p[0]+dx,p[1]+dy);}); g.closePath(); g.fill();
    };
    // rim colour first, then skin shifted away from the screen -> lit edge remains on the screen side
    shape(0,0, amber?'#8a5c30':'#3f7050');
    g.globalCompositeOperation='source-atop';
    shape(R*0.06,R*0.045,'#2e211a');
    // warm lamp highlight on the knuckles / back of hand, darkening down the forearm
    const a=T(1.0,0.2), b=T(4.5,7); const lg=g.createLinearGradient(a[0],a[1],b[0],b[1]); lg.addColorStop(0,'rgba(170,118,88,.22)'); lg.addColorStop(.35,'rgba(110,70,50,.12)'); lg.addColorStop(1,'rgba(0,0,0,.55)');
    g.fillStyle=lg; g.fillRect(0,0,1920,1080);
    // sleeve (dark knit cuff) over the forearm
    g.globalCompositeOperation='source-over';
    g.beginPath(); [[3.0,3.4],[4.5,2.7],[7.5,8.5],[4.4,10.5]].forEach((q,i)=>{const p=T(q[0],q[1]); i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}); g.closePath();
    const sl=g.createLinearGradient(...T(3,3),...T(6,9)); sl.addColorStop(0,'#2d3238'); sl.addColorStop(1,'#0c0d0f'); g.fillStyle=sl; g.fill();
    g.strokeStyle=amber?'rgba(255,160,70,.25)':'rgba(90,220,140,.22)'; g.lineWidth=R*0.08; g.beginPath(); g.moveTo(...T(3.0,3.4)); g.lineTo(...T(4.4,10.5)); g.stroke();
    // knit ribs
    g.strokeStyle='rgba(0,0,0,.35)'; g.lineWidth=R*0.05; for(let i=0;i<7;i++){ const u=i/6; g.beginPath(); g.moveTo(...T(3.0+u*1.5,3.4-u*0.7)); g.lineTo(...T(3.25+u*1.5,4.0-u*0.7)); g.stroke(); }
    // fingernails
    g.fillStyle='rgba(215,180,160,.35)'; for(const [pts] of fingers.slice(1)){ const e=pts[pts.length-1]; const q=T(e[0],e[1]); g.beginPath(); g.arc(q[0],q[1],R*0.1,0,7); g.fill(); }
    // composite: soft drop shadow on the panel, then the hand (upscaled -> camera softness)
    ctx.save(); ctx.setTransform(1,0,0,1,0,0);
    ctx.shadowColor='rgba(0,0,0,.7)'; ctx.shadowBlur=R*0.9*cw/1920; ctx.shadowOffsetX=R*0.35*cw/1920; ctx.shadowOffsetY=R*0.5*cw/1920;
    ctx.drawImage(HC,0,0,cw,ch); ctx.restore();
  };

  // ---------------- film grain / vignette ----------------
  let GR=null;
  S.post=function(ctx,t){
    if(!GR){ GR=H.canvas(256,256); const g=GR.getContext('2d'); const id=g.createImageData(256,256); const R=H.rng(9);
      for(let i=0;i<id.data.length;i+=4){ const v=R()*255; id.data[i]=id.data[i+1]=id.data[i+2]=v; id.data[i+3]=255; } g.putImageData(id,0,0); }
    ctx.save();
    let g=ctx.createRadialGradient(960,540,380,960,540,1150); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,.6)'); ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080);
    ctx.globalCompositeOperation='overlay'; ctx.globalAlpha=0.10; const f=Math.floor(t*30);
    const pat=ctx.createPattern(GR,'repeat'); const m=new DOMMatrix([1.6,0,0,1.6,(H.hash(f)*256)|0,(H.hash(f+.5)*256)|0]); pat.setTransform(m); ctx.fillStyle=pat; ctx.fillRect(0,0,1920,1080);
    ctx.restore();
  };

  window.SCOPE=S;
})();
