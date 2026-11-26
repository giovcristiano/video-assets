// "Oscilloscope Vector Art" — shot list. Everything on the screen is a beam path in scope space
// (x -500..500, y -400..400, y up). Body motion = CMU motion capture, sampled on 2s (15 fps).
(function(){
  const S=window.SCOPE, T=VF.text, PI=Math.PI;
  const W=(i,w)=>H.wordAt(i,w);
  const step=t=>Math.floor(t*15+1e-6)/15;      // poses on 2s
  const sm=x=>x*x*(3-2*x);
  const yawCache={};
  // yaw so the clip faces a chosen screen direction (a = PI/2 profile right, 0 front-ish), fixed per clip range
  function yawFor(clip,tRef,a){ const k=clip+'@'+tRef; if(yawCache[k]==null) yawCache[k]=-MC.facing(clip,tRef); return yawCache[k]+a; }
  function yawTravel(clip,t0,t1,a=0){ const k=clip+'#'+t0+'#'+t1; if(yawCache[k]==null){ const p0=MC.pose(clip,t0), p1=MC.pose(clip,t1); yawCache[k]=-Math.atan2(p1.root[2]-p0.root[2], p1.root[0]-p0.root[0]); } return yawCache[k]+a; }
  function pose(clip,lt,o={}){ return S.pose(clip,lt,o); }
  function fig(p3,o){ return S.figure(p3,o); }
  function line(a,b,i=1){ return {p:[a,b],i}; }
  function ell(cx,cy,rx,ry,i=1,a0=0,a1=PI*2,n=40){ const p=[]; for(let k=0;k<=n;k++){ const a=a0+(a1-a0)*k/n; p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]); } return {p,i}; }
  function rect(x0,y0,x1,y1,i=1){ return {p:[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]],i}; }
  function txt(str,x,y,h,o={}){ return T(str,x,y,h,o).map(p=>({p,i:o.i||1.15})); }
  // reveal a list of items progressively along their total length (the beam writing), f 0..1; adds hot head
  function reveal(items,f){
    if(f>=1) return items; if(f<=0) return [];
    let L=0; const lens=items.map(it=>{ let l=0; for(let k=1;k<it.p.length;k++) l+=Math.hypot(it.p[k][0]-it.p[k-1][0],it.p[k][1]-it.p[k-1][1]); l=Math.max(l,6); L+=l; return l; });
    let left=f*L; const out=[];
    for(let n=0;n<items.length;n++){ const it=items[n], l=lens[n];
      if(left>=l){ out.push(it); left-=l; continue; }
      const p=[it.p[0]]; let acc=0;
      for(let k=1;k<it.p.length;k++){ const a=it.p[k-1], b=it.p[k]; const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(acc+d>=left){ const u=d>0?(left-acc)/d:0; p.push([a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u]); break; } p.push(b); acc+=d; }
      if(p.length===1) p.push([p[0][0]+0.01,p[0][1]]);
      out.push({p,i:it.i,head:true}); break; }
    return out;
  }
  function xf(items,fx){ return items.map(it=>({...it,p:it.p.map(fx)})); }
  function blinkAt(t,seed){ return H.blink(t,seed)>0.5?1:0; }

  // ---------------- shots ----------------
  const CAM0={cx:70,cy:0,zoom:1.02,yaw:0.10,pitch:-0.035};
  const SH=[];
  // knob clicks: knob angle accumulates, the wrist twists with each click then re-grips
  function clicks(t,times,stp,dur=0.14){ let k=0,tw=0; for(const tc of times){ const p=sm(H.seg(t,tc-dur,tc)); k+=stp*p; tw+=stp*p*(1-sm(H.seg(t,tc+0.1,tc+0.3))); } return {k,tw}; }
  const shot=(t0,t1,o)=>SH.push(Object.assign({t0,t1},o));

  // 0 — the oath to a giant JAN 1 calendar
  shot(0,2.95,{
    cam:t=>({...CAM0, zoom:H.lerp(0.97,1.07,sm(H.seg(t,0,2.95))), cx:H.lerp(40,80,H.seg(t,0,2.95))}),
    draw(t){
      const lt=15.0+t*0.92; const p=pose('13_27',step(lt));
      const out=fig(p,{x:-200,y:-370,s:3.15,yaw:yawFor('13_27',15.0,PI/2-0.55),face:{mouth:'grit',brow:'angry'},blink:blinkAt(t,2)});
      // calendar page
      const cx=250, top=300;
      out.push(rect(85,-170,415,top,1));
      out.push(line([85,top-80],[415,top-80],0.8));
      for(const rx of [150,250,350]) out.push(ell(rx,top+6,14,22,1,PI*0.95,PI*2.05,14));
      out.push(...txt('JAN',cx,top-64,48));
      out.push(...txt('1',cx,-120,230,{i:1.3}));
      // ground
      out.push(line([-480,-372],[480,-372],0.45));
      return out;
    }});
  // 1 — new year: fireworks bursts, arms up
  function burst(t,t0,cx,cy,R,n,seed,kind){
    const a=t-t0; if(a<0||a>1.6) return [];
    const out=[]; const r=R*(1-Math.exp(-a*5)); const fall=a*a*60; const fade=H.clamp(1.25-a*0.8);
    if(a<0.12){ out.push({p:[[cx,cy-200+a/0.12*200],[cx,cy-170+a/0.12*200]],i:1.3,head:true}); return out; }
    for(let k=0;k<n;k++){ const an=k/n*PI*2+seed; const r0=Math.max(0,r-55-a*30), r1=r;
      out.push({p:[[cx+Math.cos(an)*r0,cy+Math.sin(an)*r0-fall],[cx+Math.cos(an)*r1,cy+Math.sin(an)*r1-fall*1.2]],i:fade*1.2}); }
    if(kind){ // rose (Lissajous) ring
      const p=[]; for(let k=0;k<=120;k++){ const th=k/120*PI*2; const rr=r*0.55*Math.abs(Math.cos(kind*th)); p.push([cx+rr*Math.cos(th+seed), cy+rr*Math.sin(th+seed)-fall]); } out.push({p,i:fade*0.8}); }
    return out;
  }
  shot(2.95,5.72,{
    cam:t=>({...CAM0, zoom:1.0, cy:-10, cx:60}),
    draw(t){
      const lt=1.9+(t-2.95); const p=pose('79_69',step(lt));
      const out=fig(p,{x:0,y:-380,s:2.7,yaw:yawFor('79_69',1.9,0.35),face:{mouth:'grin',brow:'up'},blink:blinkAt(t,4)});
      out.push(...burst(t,3.06,-280,200,170,14,0.2,0));
      out.push(...burst(t,3.75,290,240,150,12,0.5,3));
      out.push(...burst(t,4.45,-60,300,120,10,1.1,0));
      out.push(...burst(t,4.9,330,90,110,10,0.3,5));
      out.push(line([-480,-382],[480,-382],0.45));
      return out;
    }});
  // 2 — gym: barbell, 5 DAYS A WEEK
  shot(5.72,8.22,{
    cam:t=>({...CAM0, zoom:1.03, cx:75}),
    draw(t){
      const lt=4.4+(t-5.72)*1.05; const p=pose('79_93',step(lt));
      const out=fig(p,{x:-250,y:-380,s:2.75,yaw:yawFor('79_93',4.4,0.5),face:{mouth:'grit',brow:'angry'},blink:blinkAt(t,7)});
      const P=out.P; const a=P.lhand, b=P.rhand; const dx=b[0]-a[0], dy=b[1]-a[1]; const L=Math.hypot(dx,dy)||1; const ux=dx/L, uy=dy/L;
      const e0=[a[0]-ux*70,a[1]-uy*70], e1=[b[0]+ux*70,b[1]+uy*70]; out.push(line(e0,e1,1.1));
      for(const [e,sg] of [[e0,-1],[e1,1]]) for(const off of [0,18]){ const c=[e[0]-ux*off*sg*-1, e[1]-uy*off*sg*-1]; const nx=-uy, ny=ux; const h=off?40:52;
        out.push({p:[[c[0]+nx*h,c[1]+ny*h],[c[0]-nx*h,c[1]-ny*h],[c[0]-nx*h+ux*12,c[1]-ny*h+uy*12],[c[0]+nx*h+ux*12,c[1]+ny*h+uy*12],[c[0]+nx*h,c[1]+ny*h]],i:1}); }
      const f=H.seg(t,W(2,'five')-0.05,W(2,'five')+0.75);
      out.push(...reveal([...txt('5 DAYS',255,150,96),...txt('A WEEK',255,-10,96)],f));
      out.push(line([-480,-382],[60,-382],0.45));
      return out;
    }});
  // 3 — junk food: punch the burger away
  function burger(cx,cy,sc,rot){
    const R=(x,y)=>{ const c=Math.cos(rot),s=Math.sin(rot); return [cx+(x*c-y*s)*sc, cy+(x*s+y*c)*sc]; };
    const out=[]; const arc=(pts,i=1)=>out.push({p:pts.map(q=>R(q[0],q[1])),i});
    const top=[]; for(let k=0;k<=24;k++){ const a=PI*k/24; top.push([-110*Math.cos(a), 30+75*Math.sin(a)]); } top.push([-110,30]); arc(top);
    for(const [x,y] of [[-50,70],[0,88],[45,72],[-20,55],[70,50]]) arc([[x,y],[x+8,y+3]],1.4);
    const let_=[]; for(let k=0;k<=12;k++){ let_.push([-118+k*236/12, 18+(k%2?-14:0)]); } arc(let_,0.9);
    arc([[-112,0],[112,0],[118,-14],[112,-30],[-112,-30],[-118,-14],[-112,0]]);
    const bot=[[-108,-38],[108,-38]]; for(let k=0;k<=10;k++){ const a=PI*k/10; bot.push([108*Math.cos(a), -38-26*Math.sin(a)]); } arc(bot);
    return out;
  }
  shot(8.22,9.55,{
    cam:t=>({...CAM0, zoom:1.06, cx:60}),
    draw(t){
      const hit=W(3,'junk')+0.12; const lt=8.6+(t-hit); const p=pose('02_05',step(lt));
      const ph=pose('02_05',8.6); const d=[ph.rhand[0]-ph.thorax[0], ph.rhand[2]-ph.thorax[2]]; const yaw=-Math.atan2(d[1],d[0])-0.25;
      const fo={x:-200,y:-380,s:2.8,yaw};
      const fist=S.proj(ph,fo).rhand;
      const out=fig(p,{...fo,face:{mouth:'grit',brow:'angry'}});
      const a=Math.max(0,t-hit-0.02); const bx=fist[0]+125+a*1300, by=fist[1]-10+a*420-a*a*500, rot=a*-9;
      out.push(...burger(bx,by,1.15,rot));
      if(a>0&&a<0.25){ for(let k=0;k<6;k++){ const an=k/6*PI*2; out.push(line([fist[0]+10+Math.cos(an)*40,fist[1]+Math.sin(an)*40],[fist[0]+10+Math.cos(an)*(90+a*300),fist[1]+Math.sin(an)*(90+a*300)],1.3-a*4)); } }
      out.push(line([-480,-382],[480,-382],0.45));
      return out;
    }});
  // 4 — 2:00, amber phosphor, doom scrolling; then he throws the phone
  const THROW=11.45;
  shot(9.55,12.6,{
    cam:t=>({...CAM0, zoom:H.lerp(1.02,1.12,H.seg(t,9.55,11.4)), cx:60, cy:-20}),
    amber:true,
    draw(t){
      const p=pose('13_04',step(3.7+(t-9.55)*0.85),{inPlace:true});
      const out=fig(p,{x:-170,y:-380,s:2.7,yaw:yawFor('13_04',3.7,PI/2-0.75),face:{mouth:'flat',brow:'sad'},blink:(H.hash(Math.floor(t*1.5))>0.7?1:0)});
      const P=out.P;
      // bed under him (top at seat height)
      const seat=P.root[1]-14;
      out.push({p:[[-470,seat],[90,seat],[90,-382]],i:0.9},{p:[[-470,seat-40],[90,seat-40]],i:0.5},{p:[[-440,seat],[-430,seat+60],[-330,seat+70],[-320,seat]],i:0.8});
      // phone between the hands, screen tilted toward his face
      const m=[(P.lhand[0]+P.rhand[0])/2+6,(P.lhand[1]+P.rhand[1])/2+14];
      const prot=-0.5; const pr=(x,y)=>{ const c=Math.cos(prot),s=Math.sin(prot); return [m[0]+x*c-y*s, m[1]+x*s+y*c]; };
      out.push({p:[pr(-22,-38),pr(22,-38),pr(22,38),pr(-22,38),pr(-22,-38)],i:1.3});
      const sc=(t*2.2)%1; for(let k=0;k<4;k++){ const y=28-((k*17+sc*17)%64); out.push({p:[pr(-12,y),pr(12,y)],i:0.8}); }
      // phone glow on the face: three faint rays
      const hd=out.head; for(const d of [-0.5,0,0.5]) out.push({p:[pr(0,40),[hd[0]+d*hd[2]+hd[2]*0.5,hd[1]-hd[2]*0.2]],i:0.22,noRing:true});
      // clock
      const col=(Math.floor(t*2)%2)?1:0;
      out.push(...txt('2',230,200,130,{i:1.25,align:'r'}),...txt('00',282,200,130,{i:1.25,align:'l'}));
      if(col) out.push(...txt(':',256,200,130,{i:1.4}));
      // moon + window
      out.push(ell(-360,270,48,48,0.9,PI*0.35,PI*1.65,24), ell(-338,270,40,44,0.9,PI*0.5,PI*1.5,20));
      out.push(line([-480,-382],[480,-382],0.4));
      return out;
    }});
  // 5 — week 1: calendar row fills with ticks; happy walk across
  shot(12.6,15.75,{
    cam:t=>{ const w=1-sm(H.seg(t,13.15,13.6)); return {...CAM0, zoom:H.lerp(1.02,0.6,w), cx:H.lerp(70,330,w), cy:H.lerp(0,60,w), yaw:H.lerp(0.10,0.16,w)}; },
    hand:t=>({knob:'time', reach:sm(H.seg(t,12.55,12.82))*(1-sm(H.seg(t,13.2,13.5))), ang:clicks(t,[12.9,13.05],0.52).tw}),
    knobs:t=>({time:clicks(t,[12.9,13.05],0.52).k}),
    sig:t=>{ let sx=1; for(const tc of [12.9,13.05]){ const a=t-tc+0.14; if(a>0&&a<0.3) sx*=1-0.35*Math.sin(a/0.3*PI); } return {sx}; },
    draw(t){
      const out=[];
      const lt=0.2+(t-12.6)*0.95; const p=pose('104_11',step(lt));
      const f=fig(p,{x:-560,y:-380,s:2.0,yaw:yawTravel('104_11',0.2,3.2,0.3),face:{mouth:'smile',brow:'up'},blink:blinkAt(t,9)});
      out.push(...f);
      const days='MTWTFSS';
      for(let k=0;k<7;k++){ const x0=-455+k*130; out.push(rect(x0,90,x0+120,230,0.85)); out.push(...txt(days[k],x0+18,200,22,{align:'l',i:0.6})); }
      out.push(...txt('WEEK 1',0,290,72));
      const ticks=[13.55,13.95,14.35,14.75,15.15];
      ticks.forEach((tt,k)=>{ const x0=-455+k*130; const ck=[{p:[[x0+28,150],[x0+52,118],[x0+100,196]],i:1.3}]; out.push(...reveal(ck,H.seg(t,tt,tt+0.18))); });
      out.push(line([-480,-382],[480,-382],0.45));
      return out;
    }});
  // 6a — up early: stretch at dawn, alarm clock
  shot(15.75,17.25,{
    cam:t=>({...CAM0, zoom:1.04}),
    draw(t){
      const p=pose('56_07',step(2.75+(t-15.75)*1.15));
      const out=fig(p,{x:-170,y:-380,s:2.8,yaw:yawFor('56_07',2.75,0.4),face:{mouth:t>16.3?'o':'flat',brow:'up'},blink:t<16.1?1:0});
      // sun rising over horizon
      const sy=-382+H.seg(t,15.75,17.2)*120; const sun=[]; for(let k=0;k<=30;k++){ const a=PI*k/30; const y=sy+Math.sin(a)*110; if(y>=-382) sun.push([300+Math.cos(a)*110, y]); } if(sun.length>1) out.push({p:sun,i:1});
      for(let k=0;k<7;k++){ const a=PI*(0.12+k*0.127); out.push(line([300+Math.cos(a)*140,sy+Math.sin(a)*140],[300+Math.cos(a)*175,sy+Math.sin(a)*175],0.8)); }
      // alarm clock (shaking until he stretches)
      const sh=t<16.45? Math.sin(t*90)*8:0; const cx=340+sh, cy=230;
      out.push(ell(cx,cy,62,62,1.1), ell(cx-48,cy+58,22,14,1,0,PI,10), ell(cx+48,cy+58,22,14,1,0,PI,10), line([cx,cy],[cx,cy+40],1.2), line([cx,cy],[cx+28,cy-6],1.2), line([cx-40,cy-58],[cx-55,cy-80]), line([cx+40,cy-58],[cx+55,cy-80]));
      if(t<16.45){ for(const s of [-1,1]) for(let k=0;k<3;k++){ out.push(line([cx+s*(85+k*16),cy+20-k*22],[cx+s*(100+k*16),cy+30-k*22],0.9)); } }
      out.push(line([-480,-382],[480,-382],0.5));
      return out;
    }});
  // 6b — eating clean: salad bowl, happy
  shot(17.25,18.55,{
    cam:t=>({...CAM0, zoom:1.08, cx:40, cy:-30}),
    draw(t){
      const p=pose('80_43',step(1.0+(t-17.25)));
      const out=fig(p,{x:-200,y:-380,s:2.8,yaw:yawFor('80_43',1.0,0.6),face:{mouth:'smile',brow:'up'},blink:blinkAt(t,11)});
      // table + bowl
      out.push(line([60,-110],[470,-110],0.9), line([100,-110],[100,-382],0.8), line([430,-110],[430,-382],0.8));
      const bw=[]; for(let k=0;k<=20;k++){ const a=PI+PI*k/20; bw.push([265+Math.cos(a)*120, -60+Math.sin(a)*60]); } bw.push([145,-60]); out.push({p:bw,i:1.1});
      for(let k=0;k<5;k++){ const x=180+k*40, y=-58; const l=[]; for(let j=0;j<=8;j++){ const a=PI*j/8; l.push([x+Math.cos(a)*26, y+Math.sin(a)*(30+8*Math.sin(k*3))]); } out.push({p:l,i:0.9}); }
      out.push(line([320,-30],[360,90],0.9), line([345,-30],[400,85],0.9)); // fork tines
      out.push(line([-480,-382],[480,-382],0.45));
      return out;
    }});
  // 6c — unstoppable: running, speed lines
  shot(18.55,20.25,{
    cam:t=>({...CAM0, zoom:H.lerp(1.0,1.1,H.seg(t,18.55,20.25)), cx:60}),
    draw(t){
      const p=pose('102_05',step(t-18.55),{loop:true,inPlace:true});
      const out=fig(p,{x:-20,y:-370,s:2.75,yaw:yawFor('102_05',0,PI/2),face:{mouth:'grin',brow:'angry'}});
      for(let k=0;k<6;k++){ const x=480-((t*900+k*190)%960); out.push(line([x,-372],[x+70,-372],1)); }
      for(let k=0;k<5;k++){ const y=-120+k*70, x=-260-((t*1400+k*130)%240); out.push(line([x,y],[x-90-k*10,y],0.7)); }
      const f=H.seg(t,W(6,'unstoppable')-0.1,W(6,'unstoppable')+0.5);
      out.push(...reveal(txt('UNSTOPPABLE',0,250,84),f));
      return out;
    }});
  // 7 — week 2: the slow collapse. depressed walk to the couch, sit, phone
  const SIT=23.35, COUCHX=230;
  function couch(cx,y,sc=1){ const X=x=>cx+x*sc, Y=v=>y+v*sc; return [
    {p:[[X(-190),Y(0)],[X(-190),Y(150)],[X(-150),Y(160)],[X(-150),Y(70)],[X(150),Y(70)],[X(150),Y(160)],[X(190),Y(150)],[X(190),Y(0)]],i:0.9},
    {p:[[X(-150),Y(160)],[X(-140),Y(250)],[X(140),Y(250)],[X(150),Y(160)]],i:0.8},
    {p:[[X(-150),Y(70)],[X(150),Y(70)]],i:0.6} ]; }
  shot(20.25,26.3,{
    cam:t=>({...CAM0, zoom:H.lerp(1.0,1.08,H.seg(t,23.5,26.2)), cx:H.lerp(60,110,H.seg(t,23.5,26.2))}),
    sig:t=>({noise:H.seg(t,21.5,25.5)*0.45, bright:1-H.seg(t,21,25.8)*0.25}),
    draw(t){
      const walk0=3.5; const lw=walk0+(t-20.25)*0.95;
      const yw=yawTravel('91_14',3.6,9.0,0.25), ys=yawFor('13_04',1.35,PI/2-0.6);
      const lsw=walk0+(SIT-0.2-20.25)*0.95;
      const pr0=S.proj(pose('91_14',lsw),{x:0,y:0,s:2.4,yaw:yw}).root[0];
      const x=COUCHX+20-pr0;
      let items;
      if(t<SIT-0.2){ items=fig(pose('91_14',step(lw)),{x,y:-370,s:2.4,yaw:yw,face:{mouth:'frown',brow:'sad'},blink:blinkAt(t,13)}); }
      else {
        const f=sm(H.seg(t,SIT-0.2,SIT+0.2));
        const ps=pose('13_04',step(1.35+(t-(SIT-0.2))*0.9),{inPlace:true});
        const pw=pose('91_14',step(Math.min(lw,lsw+0.1)),{inPlace:true});
        let dy=ys-yw; while(dy>PI) dy-=2*PI; while(dy<-PI) dy+=2*PI;
        // turn the walk pose around its root toward the sit yaw while blending
        items=fig(f>=1?ps:S.blend(pw,ps,f),{x:COUCHX+20,y:-370,s:2.4,yaw:yw+dy*f,face:{mouth:'frown',brow:'sad'},blink:blinkAt(t,13)});
      }
      return [...items, ...scenery7(t, items)];
    }});
  function scenery7(t,items){
    const out=[...couch(COUCHX,-372,1.0)];
    // pizza box on the floor
    out.push({p:[[-40,-372],[60,-372],[80,-350],[-20,-350],[-40,-372]],i:0.8});
    // tipped-over dumbbell
    out.push(line([-330,-360],[-250,-360],0.7), ell(-340,-360,10,18,0.7,0,PI*2,10), ell(-240,-360,10,18,0.7,0,PI*2,10));
    // WEEK 2 wall calendar, page sagging
    const sag=H.seg(t,22.4,25.0)*28;
    out.push({p:[[-430,330],[-250,330],[-250,170],[-430,170-sag],[-430,330]],i:0.8});
    out.push(...txt('WEEK 2',-340,260,40,{i:0.95}));
    if(t>SIT+0.6){ const P=items.P; const m=[(P.lhand[0]+P.rhand[0])/2,(P.lhand[1]+P.rhand[1])/2+8]; out.push({p:[[m[0]-18,m[1]-26],[m[0]+18,m[1]-26],[m[0]+18,m[1]+26],[m[0]-18,m[1]+26],[m[0]-18,m[1]-26]],i:1.3}); }
    out.push(line([-480,-372],[480,-372],0.4));
    return out;
  }
  // 8 — not alone: a grid of couch people
  shot(26.3,27.85,{
    cam:t=>({...CAM0, zoom:H.lerp(1.12,0.98,sm(H.seg(t,26.3,27.6))), cx:60}),
    draw(t){
      const out=[]; const L=[['13_04',4.6],['14_30',3.0],['13_04',33.0],['82_05',3.0],['14_30',14.0],['13_04',23.5]];
      for(let k=0;k<6;k++){ const c=k%3, r=Math.floor(k/3); const cx=-330+c*330, fy=r?-365:30; const [cl,t0]=L[k];
        const p=pose(cl,step(t0+(t-26.3)*0.9),{inPlace:true});
        out.push(...couch(cx,fy-2,0.6));
        out.push(...fig(p,{x:cx,y:fy+(cl==='82_05'?40:0),s:1.4,yaw:yawFor(cl,t0,0.35+k*0.2),face:{mouth:'frown',brow:'sad'},blink:blinkAt(t,k+20),i:0.9}));
      }
      return out;
    }});
  // 9 — Strava: 31,000,000+ WORKOUTS, then the January activity trace with one hard drop
  const DAYX=d=>-440+(d-1)*(880/30);
  function activity(d){ // activity level per day (smooth noise), with the sharp drop
    const base=150-d*2.2 + H.noise(d*1.3,4)*22 + H.noise(d*3.1,8)*9 + (d%7<1?-14:0);
    const drop=Math.exp(-Math.pow((d-17)/0.9,2))*330;
    const after=d>17? -60*(1-Math.exp(-(d-17)*1.2)):0;
    return base-drop+after;
  }
  shot(27.85,36.2,{
    cam:t=>({...CAM0, zoom:t<32.3?1.02:H.lerp(1.02,1.14,sm(H.seg(t,34.6,36.1))), cx:t<32.3?70:H.lerp(70,110,sm(H.seg(t,34.6,36.1))), cy:t<32.3?0:H.lerp(0,60,sm(H.seg(t,34.6,36.1)))}),
    sig:t=>{ const c=H.seg(t,32.15,32.35), e=H.seg(t,32.35,32.6); return {sy: t<32.35? 1-c*0.98 : 0.02+0.98*sm(e)}; },
    draw(t){
      const out=[];
      if(t<32.35){
        // phone app header + counter, small runner on a treadmill line
        out.push(...reveal(txt('STRAVA',0,280,70),H.seg(t,W(9,'fitness'),W(9,'fitness')+0.6)));
        const c0=W(9,'thirty')-0.15, c1=W(9,'workouts')+0.1;
        if(t>=c0){ const f=H.seg(t,c0,c1); const n=Math.round(31000000*Math.pow(f,0.6)); const s=n.toLocaleString('en-US')+(f>=1?'+':'');
          out.push(...txt(s,0,110,96,{i:1.25})); }
        out.push(...reveal(txt('WORKOUTS',0,-40,80),H.seg(t,W(9,'workouts'),W(9,'workouts')+0.45)));
        const p=pose('104_04',step(t*0.9),{loop:true,inPlace:true});
        out.push(...fig(p,{x:0,y:-370,s:1.05,yaw:yawFor('104_04',0,PI/2),face:{mouth:'smile'}}));
        for(let k=0;k<12;k++){ const x=400-((t*500+k*80)%800); out.push(line([x,-372],[x+36,-372],0.7)); }
        return out;
      }
      // graph
      out.push(line([-460,-330],[460,-330],0.7), line([-460,-330],[-460,300],0.5));
      for(let d=1;d<=31;d++){ const x=DAYX(d); out.push(line([x,-330],[x,d%7===1?-352:-342],0.6)); }
      out.push(...txt('JAN',-400,-385,40,{i:0.9}), ...txt('31',DAYX(31),-385,28,{i:0.7}));
      const s0=W(9,'found'), s1=W(9,'drops')+0.05; // sweep reaches day 17 at "drops"
      const dAt=tt=> tt<s1? 1+16*H.seg(tt,s0,s1) : 17+14*H.seg(tt,s1,s1+1.1);
      const dh=dAt(t);
      const pts=[]; for(let d=1; d<=dh+1e-6; d+=0.25) pts.push([DAYX(d), activity(d)]); pts.push([DAYX(dh),activity(dh)]);
      out.push({p:pts,i:1.15,head:dh<31});
      // runner riding the trace head, falls into the drop
      const tf=s1-0.18;
      if(t<tf){ const p=pose('104_04',step(t*0.9),{loop:true,inPlace:true}); const x=DAYX(dh); out.push(...fig(p,{x,y:activity(dh)+6,s:0.95,yaw:yawFor('104_04',0,PI/2),face:{mouth:'smile'}})); }
      else { const a=t-tf; const p=pose('90_16',step(2.45+a*1.15)); const y0=activity(dh>0?Math.min(dAt(tf),16.2):16)+6, yb=activity(17)+4;
        const y=Math.max(yb, y0-a*a*1800); out.push(...fig(p,{x:DAYX(17)-70,y,s:0.95,yaw:yawTravel('90_16',2.4,4.2,0),face:{mouth:'o',brow:'up'}})); }
      if(t>s1) out.push(...reveal([ell(DAYX(17),activity(17)+10,60,70,1.2,PI*0.6,PI*2.55,36)],H.seg(t,W(9,'hardest'),W(9,'hardest')+0.4)));
      return out;
    }});
  // 10 — QUITTER'S DAY, then collapse into a flatline
  shot(36.2,38.35,{
    cam:t=>({...CAM0, zoom:H.lerp(1.04,1.1,H.seg(t,36.2,37.8)), cx:70}),
    sig:t=>{ const c=sm(H.seg(t,38.0,38.18)); return {sy:1-c*0.995, noise:c*0.15, bright:1+c*0.3}; },
    draw(t){
      const out=[]; const a=W(10,'quitter')-0.15;
      out.push(...reveal([...txt("QUITTER'S",0,120,128,{i:1.3}),...txt('DAY',0,-80,128,{i:1.3})],H.seg(t,a,a+0.62)));
      const p=pose('90_16',5.6); out.push(...fig(p,{x:-60,y:-360,s:1.5,yaw:yawFor('90_16',2.35,PI/2),face:{mouth:'frown'},i:0.9}));
      out.push(line([-480,-362],[480,-362],0.4));
      return out;
    }});
  // 11 — MID-JANUARY, year after year (hand clicks the TIME/DIV knob)
  const YEARS=[[38.0,'2019'],[40.55,'2020'],[41.2,'2021'],[41.85,'2022']];
  const yearAt=t=>{ let y=YEARS[0][1]; for(const [a,s] of YEARS) if(t>=a) y=s; return y; };
  const lastFlip=t=>{ let y=YEARS[0][0]; for(const [a] of YEARS) if(t>=a) y=a; return y; };
  shot(38.35,42.7,{
    cam:t=>{ const w=sm(H.seg(t,40.05,40.45))*(1-sm(H.seg(t,42.25,42.6))); return {...CAM0, zoom:H.lerp(1.02,0.74,w), cx:H.lerp(70,250,w), cy:H.lerp(0,40,w), yaw:H.lerp(0.10,0.14,w)}; },
    sig:t=>{ const c=1-sm(H.seg(t,38.35,38.6)); const fl=lastFlip(t); const w=(t>40.5&&t-fl<0.16)?1-(t-fl)/0.16:0; return {sy:Math.max(0.005,1-c), wob:w*0.45, tear:-330}; },
    hand:t=>({knob:'time', reach:sm(H.seg(t,40.15,40.45))*(1-sm(H.seg(t,42.15,42.45))), ang:clicks(t,[40.55,41.2,41.85],0.5).tw}),
    knobs:t=>({time:clicks(t,[40.55,41.2,41.85],0.5).k}),
    draw(t){
      const out=[];
      out.push(...reveal(txt('MID-JANUARY',0,300,80,{i:1.25}),H.seg(t,W(11,'lands'),W(11,'lands')+0.8)));
      // calendar grid 7x5
      const gx0=-420, gy0=200, cw=120, chh=100;
      for(let r=0;r<=5;r++) out.push(line([gx0,gy0-r*chh],[gx0+7*cw,gy0-r*chh],0.55));
      for(let c=0;c<=7;c++) out.push(line([gx0+c*cw,gy0],[gx0+c*cw,gy0-5*chh],0.55));
      const yr=yearAt(t); const off=0;
      for(let d=1;d<=31;d++){ const k=d-1+off%3; const r=Math.floor(k/7), c=k%7; if(r>4) continue; out.push(...txt(String(d),gx0+c*cw+12,gy0-r*chh-34,24,{align:'l',i:0.55})); }
      // circle the mid-month cell (same spot every year)
      const mk=16+off%3, mr=Math.floor(mk/7), mc=mk%7; const cx=gx0+mc*cw+60, cy=gy0-mr*chh-50;
      const fl=lastFlip(t); const cs=Math.max(W(11,'middle')+0.2, fl+0.05);
      out.push(...reveal([ell(cx,cy,78,62,1.35,PI*0.7,PI*2.85,40)],H.seg(t,cs,cs+0.35)));
      // tiny figure faceplants in that cell each year
      const fp=pose('90_16',step(2.4+Math.min(1.9,(t-Math.max(38.6,fl))*1.4)));
      out.push(...fig(fp,{x:cx-20,y:cy-40,s:0.4,yaw:yawFor('90_16',2.35,PI/2),face:false,i:0.9}));
      // year label (big, flips)
      out.push(...txt(yr,330,-370,90,{i:1.3}));
      return out;
    }});
  // 12 — why? chin in hand, giant question mark
  shot(42.7,44.8,{
    cam:t=>({...CAM0, zoom:H.lerp(1.02,1.1,H.seg(t,42.7,44.8)), cx:60}),
    draw(t){
      const p=pose('13_04',step(12.7+(t-42.7)*0.9),{inPlace:true});
      const out=fig(p,{x:-170,y:-372,s:2.7,yaw:yawFor('13_04',12.7,0.5),face:{mouth:'flat',brow:'sad'},blink:blinkAt(t,30)});
      out.push({p:[[-330,-372],[-330,-200],[-60,-200],[-60,-372]],i:0.7}); // box he sits on
      out.push(...reveal(txt('?',290,-120,380,{i:1.4}),H.seg(t,W(12,'why')-0.05,W(12,'why')+0.5)));
      out.push(line([-480,-374],[480,-374],0.4));
      return out;
    }});
  // 13 — the predictable schedule: a periodic "start strong / quit" waveform, triggered stable
  function sched(x){ // one period = 300 units: fast rise, strong plateau, sharp fall, flat
    const u=((x+450)%300+300)%300/300;
    if(u<0.08) return 40+u/0.08*240; if(u<0.42) return 280-(u-0.08)*80; if(u<0.46) return 252-(u-0.42)/0.04*212; return 40+Math.sin(u*40)*3;
  }
  shot(44.8,49.6,{
    cam:t=>({...CAM0, zoom:1.03}),
    draw(t){
      const out=[]; const x0=-450, x1=450;
      const per=1.35; const sw=((t-44.8)%per)/per; const hx=x0+(x1-x0)*sw;
      // trace with sweep-head brightness (persistence)
      let seg=[]; for(let x=x0;x<=x1;x+=6){ seg.push([x,sched(x)]); if(seg.length>=8){ const mid=seg[4][0]; let age=(hx-mid)/(x1-x0); if(age<0) age+=1; out.push({p:seg,i:0.35+1.0*Math.exp(-age*4)}); seg=[[x,sched(x)]]; } }
      if(seg.length>1) out.push({p:seg,i:0.5});
      out.push({p:[[hx,sched(hx)],[hx+0.1,sched(hx)]],i:1,head:true});
      for(const xm of [-450+130,-150+130,150+130]) out.push(...txt('JAN',xm,-20,34,{i:0.8}));
      // runner: strong start, then quits
      const q=W(13,'quit');
      let p; const ps=pose('104_06',step(Math.min(2.7,0.4+(t-44.8)*0.9)));
      if(t<q-0.1) p=ps; else { const pb=pose('82_10',step(0.3+(t-(q-0.1))*0.9),{inPlace:true}); const f=sm(H.seg(t,q-0.1,q+0.2)); p=f>=1?pb:S.blend(ps,pb,f); }
      out.push(...fig(p,{x:-40,y:-375,s:1.75,yaw:t<q?yawFor('104_06',0.4,PI/2):yawFor('82_10',0.3,PI/2),face:{mouth:t<q?'grin':'frown',brow:t<q?'angry':'sad'},blink:blinkAt(t,33)}));
      out.push(line([-480,-377],[480,-377],0.4));
      return out;
    }});
  // 14 — LAZY, struck out
  shot(49.6,51.45,{
    cam:t=>({...CAM0, zoom:1.04}),
    sig:t=>{ const s=W(14,'lazy')+0.27; const w=t>s&&t<s+0.2?1-(t-s)/0.2:0; return {wob:w*0.8, tear:-50}; },
    draw(t){
      const p=pose('82_05',step(3.0+(t-49.6)*0.9),{inPlace:true});
      const out=fig(p,{x:-330,y:-375,s:1.8,yaw:yawFor('82_05',3.0,0.7),face:{mouth:'flat'},blink:blinkAt(t,40)});
      const a=W(14,'because');
      out.push(...reveal(txt('LAZY',120,-60,190,{i:1.2}),H.seg(t,a,a+0.55)));
      const s=W(14,'lazy')+0.05; out.push(...reveal([{p:[[-150,190],[400,-210]],i:1.5},{p:[[400,190],[-150,-210]],i:1.5}],H.seg(t,s,s+0.22)));
      out.push(line([-480,-377],[480,-377],0.4));
      return out;
    }});
  // 15 — two forces in your brain: START and QUIT tug him
  function brain(cx,cy,sc,t){
    const p=[]; for(let k=0;k<=90;k++){ const a=k/90*PI*2; const r=1+0.07*Math.sin(a*9+0.5)+0.03*Math.sin(a*17); p.push([cx+Math.cos(a)*190*sc*r, cy+Math.sin(a)*120*sc*r*(a>PI?0.85:1)]); }
    const out=[{p,i:1}];
    out.push({p:[[cx,cy+118*sc],[cx-8*sc,cy+60*sc],[cx+6*sc,cy],[cx-6*sc,cy-60*sc],[cx,cy-100*sc]],i:0.9});
    for(const s of [-1,1]) for(let j=0;j<3;j++){ const q=[]; for(let k=0;k<=10;k++){ const u=k/10; q.push([cx+s*(40+u*110)*sc, cy+(60-j*55)*sc+Math.sin(u*9+j+s)*14*sc]); } out.push({p:q,i:0.6}); }
    return out;
  }
  shot(51.45,57.75,{
    cam:t=>({...CAM0, zoom:1.03}),
    draw(t){
      const out=[];
      const p=pose('19_03',step(0.25+(t-51.45)*0.78),{inPlace:true});
      const f=fig(p,{x:0,y:-375,s:1.95,yaw:yawFor('19_03',0.25,PI/2-0.25),face:{mouth:'grit',brow:'angry'},blink:blinkAt(t,50)});
      out.push(...f);
      const bA=51.55;
      const bi=1-0.4*H.seg(t,54.0,54.6);
      out.push(...reveal(brain(0,210,1.0,t).map(it=>({...it,i:it.i*bi})),H.seg(t,bA,bA+0.9)));
      const P=f.P; const hs=[P.lhand,P.rhand].sort((a,b)=>a[0]-b[0]);
      const sT=W(15,'start')-0.15, qT=W(15,'quit')-0.15;
      if(t>sT-0.2){ out.push(...reveal(txt('START',-310,-10,76,{i:1.25}),H.seg(t,sT,sT+0.4))); const k=H.seg(t,sT,sT+0.3); const a=[-310,-50], b=hs[0]; out.push({p:[a,[H.lerp(a[0],b[0],k*.5),H.lerp(a[1],b[1],k*.5)-30*k],[H.lerp(a[0],b[0],k),H.lerp(a[1],b[1],k)]],i:0.9}); }
      if(t>qT-0.2){ out.push(...reveal(txt('QUIT',330,-10,76,{i:1.25}),H.seg(t,qT,qT+0.4))); const k=H.seg(t,qT,qT+0.3); const a=[330,-50], b=hs[1]; out.push({p:[a,[H.lerp(a[0],b[0],k*.5),H.lerp(a[1],b[1],k*.5)-30*k],[H.lerp(a[0],b[0],k),H.lerp(a[1],b[1],k)]],i:0.9}); }
      out.push(line([-480,-377],[480,-377],0.4));
      return out;
    }});
  // 16 — use them: the operator's hand dials the two forces into one stable Lissajous loop
  shot(57.75,62.25,{
    cam:t=>{ const w=sm(H.seg(t,57.75,58.3)); const back=sm(H.seg(t,61.3,62.2)); return {...CAM0, zoom:H.lerp(1.02,0.7,w*(1-back)), cx:H.lerp(70,300,w*(1-back)), cy:H.lerp(0,-60,w*(1-back)), yaw:H.lerp(0.1,0.15,w*(1-back))}; },
    hand:t=>({knob:'v1', reach:sm(H.seg(t,58.0,58.35))*(1-sm(H.seg(t,60.9,61.3))), ang:clicks(t,[59.0,59.8,60.6],-0.47,0.5).tw}),
    knobs:t=>({v1:clicks(t,[59.0,59.8,60.6],-0.47,0.5).k}),
    draw(t){
      const out=[]; const ph=H.lerp(0.15,PI/2,clicks(t,[59.0,59.8,60.6],1/3,0.5).k);
      const lis=[]; for(let k=0;k<=160;k++){ const a=k/160*PI*2; lis.push([Math.sin(a)*400, Math.sin(a+ph)*330+(1-Math.sin(ph))*0]); }
      out.push({p:lis,i:1.1,noRing:true});
      const p=pose('81_07',step(1.0+(t-57.75)*0.9),{inPlace:true});
      out.push(...fig(p,{x:0,y:-280,s:1.7,yaw:yawFor('81_07',1.0,PI/2-0.3),face:{mouth:'grit',brow:'angry'},blink:blinkAt(t,60)}));
      const k=sm(H.seg(t,59.9,60.6)); if(k>0){ out.push(...txt('START',-250,345,44,{i:0.9*k})); out.push(...txt('QUIT',260,345,44,{i:0.9*k})); }
      return out;
    }});
  // 17 — START: push in to the end frame
  shot(62.25,65.5,{
    cam:t=>({...CAM0, zoom:H.lerp(1.0,1.22,sm(H.seg(t,62.4,65.2))), cx:H.lerp(70,10,sm(H.seg(t,62.4,65.2))), cy:H.lerp(0,-40,sm(H.seg(t,62.4,65.2)))}),
    sig:t=>{ const c=1-sm(H.seg(t,62.25,62.45)); return {sx:1-c*0.995, sy:1-c*0.995, bright:1+c}; },
    draw(t){
      const out=[];
      out.push(...reveal(txt('START',0,190,150,{i:1.35}),H.seg(t,W(17,'start')-0.1,W(17,'start')+0.6)));
      const lt=0.2+Math.max(0,t-62.9)*0.95; const p=pose('104_06',step(Math.min(lt,2.75)),{inPlace:true});
      out.push(...fig(p,{x:-40,y:-375,s:2.2,yaw:yawTravel('104_06',1.0,2.7,0.35),face:{mouth:'grit',brow:'angry'},blink:blinkAt(t,70)}));
      const run=Math.max(0,t-63.6); for(let k=0;k<7;k++){ const x=480-((run*run*260+run*300+k*150)%960); if(run>0) out.push(line([x,-377],[x+60,-377],0.9)); }
      if(t<63.6) out.push(line([-480,-377],[480,-377],0.45));
      return out;
    }});

  // transitions between shots: dot collapse / sync wobble (by default a quick wobble at each cut)
  const DOTS=[5.72, 26.3, 51.45];
  function shotAt(t){ for(let i=SH.length-1;i>=0;i--) if(t>=SH[i].t0) return SH[i]; return SH[0]; }
  function sigAt(tt){
    const sh=shotAt(tt); const s=Object.assign({sx:1,sy:1,ox:0,oy:0}, sh.sig?sh.sig(tt):{});
    for(const d of DOTS){ const a=tt-d; if(a>-0.2&&a<0.22){ const k=a<0? sm(-a/0.2) : sm(a/0.22); s.sx*=Math.max(0.004,1-(1-k)); s.sy*=Math.max(0.004,k*k); s.bright=(s.bright||1)*(1+(1-k)*1.5); } }
    // cut wobble
    const a=tt-sh.t0; if(a>=0&&a<0.12&&!DOTS.includes(sh.t0)&&sh.t0>0){ s.wob=Math.max(s.wob||0,(1-a/0.12)*0.9); s.tear=s.tear==null?60:s.tear; }
    // occasional sync slip
    const ev=Math.floor(tt/3.7); const et=ev*3.7+H.hash(ev*9.1)*3.0; if(tt>et&&tt<et+0.1&&H.hash(ev*3.3)>0.45){ s.wob=Math.max(s.wob||0,0.35); s.tear=s.tear==null?(H.hash(ev)*600-300):s.tear; }
    return s;
  }
  function displayAt(tt){
    const sh=shotAt(Math.max(0,tt)); const out=sh.draw(Math.max(0,tt));
    const s=sigAt(tt);
    if(s.sx<0.05&&s.sy<0.05) out.push({p:[[0,0],[0.1,0]],i:1,dot:true});
    return out;
  }
  function camAt(t){
    const sh=shotAt(t); const c=Object.assign({},sh.cam(t));
    c.cx+=H.noise(t*0.45,1)*9+H.noise(t*1.9,2)*2.2; c.cy+=H.noise(t*0.4,3)*7+H.noise(t*2.3,4)*2;
    c.roll=(H.noise(t*0.35,5)*0.006); c.yaw+=H.noise(t*0.3,6)*0.008; c.zoom*=1+H.noise(t*0.25,7)*0.008;
    return c;
  }

  const SFX=[[0.3,'buzz'],[2.95,'glitch'],[3.1,'whoosh'],[3.75,'swish'],[5.6,'slidedown'],[7.2,'typekey'],[8.92,'impact'],[9.5,'click'],[11.6,'tick'],[12.9,'click'],[13.04,'click'],
    [13.55,'tick'],[13.95,'tick'],[14.35,'tick'],[14.75,'tick'],[15.15,'tick'],[15.9,'buzz'],[17.25,'glitch'],[18.55,'glitch'],[19.06,'riser'],[23.35,'thud'],[26.2,'slidedown'],
    [29.17,'typekey'],[30.4,'tick'],[31.57,'ding'],[32.2,'slidedown'],[34.84,'thud'],[37.1,'typekey'],[38.0,'heartbeat'],[38.5,'buzz'],[39.95,'scratch'],[40.55,'click'],[41.2,'click'],[41.85,'click'],
    [42.99,'typekey'],[46.99,'slidedown'],[50.89,'scratch'],[51.25,'glitch'],[51.35,'slidedown'],[55.18,'swish'],[56.97,'swish'],[58.5,'click'],[60.6,'chime'],[62.3,'buzz'],[62.63,'typekey']];

  window.STYLE={
    name:'Oscilloscope Vector Art',
    fps:30,
    sfx:SFX,
    setup:async()=>{ for(const k of ['13_27','79_69','79_93','02_05','79_36','33_01','104_11','56_07','80_43','102_05','91_14','13_04','14_30','82_05','104_04','90_16','104_06','82_10','19_03','81_07']) S.clip(k);
      // warm-up so the first rendered frame isn't paying for JIT/canvas allocation
      try{ const c=H.canvas(1280,720), x=c.getContext('2d'); x.setTransform(1280/1920,0,0,720/1080,0,0); for(const t of [0.5,12.9,40.6]) window.STYLE.draw(x,t,H); }catch(e){} },
    draw(ctx,t){
      const sh=shotAt(t); const c=camAt(t); const P=S.cam(c);
      const amber=!!sh.amber;
      const knobs=sh.knobs?sh.knobs(t):{};
      S.drawPanel(ctx,P,{amber,knobs});
      // screen face
      ctx.save(); S.windowPath(ctx,P,0); const cc=P(0,0,0), sc=P.scaleAt(0,0);
      let g=ctx.createRadialGradient(cc[0],cc[1],0,cc[0],cc[1],620*sc); g.addColorStop(0,amber?'#1d140b':'#0f1a14'); g.addColorStop(1,amber?'#0b0805':'#060a08'); ctx.fillStyle=g; ctx.fill(); ctx.clip();
      S.graticule(ctx,P,amber,0.02);
      S.renderBeam(ctx,P,{display:displayAt, sig:sigAt, phos:tt=>shotAt(Math.max(0,tt)).amber?'amber':'green'},t);
      ctx.restore();
      S.glass(ctx,P,t,amber);
      // screen light spilling onto the panel
      ctx.save(); ctx.globalCompositeOperation='lighter'; g=ctx.createRadialGradient(cc[0],cc[1],400*sc,cc[0],cc[1],900*sc); g.addColorStop(0,amber?'rgba(255,140,30,.06)':'rgba(60,255,120,.05)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,1920,1080); ctx.restore();
      if(sh.hand){ const h=sh.hand(t); S.hand(ctx,P,h.knob,h.ang,h.reach,amber); }
      S.post(ctx,t);
    },
    thumb(ctx){
      const P=S.cam({cx:20,cy:0,zoom:1.19,yaw:0.11,pitch:-0.035});
      S.drawPanel(ctx,P,{amber:false,knobs:{}});
      ctx.save(); S.windowPath(ctx,P,0); const cc=P(0,0,0), sc=P.scaleAt(0,0);
      let g=ctx.createRadialGradient(cc[0],cc[1],0,cc[0],cc[1],620*sc); g.addColorStop(0,'#10201a'); g.addColorStop(1,'#060a08'); ctx.fillStyle=g; ctx.fill(); ctx.clip();
      S.graticule(ctx,P,false,0.03);
      const act=x=>{ const d=Math.exp(-Math.pow((x-210)/38,2)); return -150+H.noise(x*0.03,2)*16+H.noise(x*0.11,5)*7 - d*230 - (x>210?40*(1-Math.exp(-(x-210)/60)):0); };
      const disp=tt=>{ const out=[]; const TP=+(new URLSearchParams(location.search).get('tp')||3.05); const p=S.pose('90_16',TP+(tt-3.0)*0.6); out.push(...S.figure(p,{x:150,y:act(150)-165,s:2.5,i:1.4,yaw:yawTravel('90_16',2.4,4.2,0),face:{mouth:'o',brow:'up'}}));
        out.push(...txt('QUIT',-215,185,165,{i:1.6}));
        const pts=[]; for(let x=-480;x<=480;x+=6) pts.push([x,act(x)]); out.push({p:pts,i:1.2});
        return out; };
      S.renderBeam(ctx,P,{display:disp, sig:()=>({sx:1,sy:1,ox:0,oy:0,bright:1.25}), phos:()=>'green', ghosts:3, gdt:1/15, decay:0.35, lw:1.9},3.0);
      ctx.restore();
      S.glass(ctx,P,1,false);
      S.post(ctx,1);
    }
  };
})();
