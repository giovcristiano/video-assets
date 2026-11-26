// Rubber Hose 1930s: props that come alive (all with faces) + backgrounds
(function(){const L=RH,C=L.C,TAU=Math.PI*2,ell=L.ell,rrect=L.rrect,bob=L.bob,lerp=L.lerp,clamp=L.clamp;
const ink=(ctx,w=6)=>{ctx.lineWidth=w;ctx.strokeStyle=C.ink;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke()};
L.ink=ink;
// beat squash for objects: translate to base (x,y), returns bob
function beatXf(ctx,x,y,sc,t,ph=0,amt=1){const b=bob(t,ph)*amt;ctx.translate(x,y-b*12*sc);const s=1+(b-.55)*.06;ctx.scale(sc/Math.sqrt(s),sc*s);return b}
L.beatXf=beatXf;

// ---------- CALENDAR (y = ground under its feet) ----------
// o:{hdr,big,mode:'big'|'week'|'month',checks,face,flip,hdr2,big2,arms:[[x,y,bend,shape]x2],ph,circle,year}
L.calendar=function(ctx,x,y,sc,t,o={}){ctx.save();const b=beatXf(ctx,x,y,sc,t,o.ph||0);
  const W=380,Hh=540,top=-90-Hh;
  // legs
  if(o.legs!==false){for(const s of[-1,1]){L.leg(ctx,s*80,-95,s*95+(o.step?Math.sin(t*14)*s*20:0),0,s*.1,1.3,s)}}
  // arms (behind page)
  const arms=o.arms||[[-260,-330,.3,'open'],[260,-330,-.3,'open']];
  const drawPage=(hdr,big,mode,shade)=>{
    rrect(ctx,-W/2,top,W,Hh,18);ctx.fillStyle=shade||C.white;ctx.fill();ink(ctx,7);
    // header band
    ctx.save();rrect(ctx,-W/2,top,W,Hh,18);ctx.clip();ctx.fillStyle=C.acc;ctx.fillRect(-W/2,top,W,112);ctx.restore();
    ctx.beginPath();ctx.moveTo(-W/2,top+112);ctx.lineTo(W/2,top+112);ink(ctx,6);
    L.txt(ctx,hdr,0,top+62,hdr.length>5?62:84,C.cream,{shadow:C.accD});
    if(mode==='big'){L.txt(ctx,big,0,top+218,170,C.ink,{f:L.SLAB})}
    else if(mode==='week'){for(let i=0;i<7;i++){const bx=-W/2+26+i*47,by=top+150;ctx.strokeStyle=C.midD;ctx.lineWidth=3;ctx.strokeRect(bx,by,42,58);
      L.txt(ctx,String(i+1),bx+10,by+12,16,C.midD,{f:L.SLAB});
      const k=o.checks?o.checks[i]:0;if(k>0){ctx.save();ctx.translate(bx+21,by+32);const s2=L.E.back(clamp(k));ctx.scale(s2,s2);ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-3,14);ctx.lineTo(18,-22);ink(ctx,8);ctx.restore()}}}
    else if(mode==='month'){for(let r=0;r<5;r++)for(let c=0;c<7;c++){const d=r*7+c+1;if(d>31)continue;const bx=-W/2+26+c*47,by=top+132+r*44;ctx.strokeStyle=C.mid;ctx.lineWidth=2;ctx.strokeRect(bx,by,44,42);L.txt(ctx,String(d),bx+22,by+22,20,C.dark,{f:L.SLAB})}}
  };
  const flip=o.flip||0;
  // arms behind
  ctx.save();for(let i=0;i<2;i++){const a=arms[i],s=i?1:-1;L.limb(ctx,s*170,-380,a[0],a[1],a[2],a[3]||'open',1.25,s<0?1:-1,10)}ctx.restore();
  if(flip>0&&flip<1){drawPage(o.hdr2||o.hdr,o.big2||o.big,o.mode2||o.mode)}
  else if(flip>=1){drawPage(o.hdr2||o.hdr,o.big2||o.big,o.mode2||o.mode)}
  if(flip<1){ctx.save();const k=flip;ctx.translate(0,top);const sy=Math.cos(k*Math.PI);ctx.scale(1,sy);ctx.translate(0,-top);
    if(sy>0)drawPage(o.hdr,o.big,o.mode);else{rrect(ctx,-W/2,top,W,Hh,18);ctx.fillStyle=C.light;ctx.fill();ink(ctx,7)}ctx.restore()}
  if(o.circle>0){const k=o.circle;ctx.save();ctx.beginPath();const cy=top+132+2*44+21;ctx.ellipse(0,cy,W*.52,40,-.04,-1.6,-1.6+TAU*Math.min(1,k));ctx.lineWidth=10;ctx.strokeStyle=C.acc;ctx.lineCap='round';ctx.stroke();ctx.restore()}
  // face (bottom area)
  const f=Object.assign({bg:C.white,gap:52},o.face||{});
  if(flip<.5||flip>=1)L.face(ctx,0,top+(o.mode==='month'?Hh-60:Hh-140)-(o.mode==='month'?10:0),o.mode==='month'?1.1:1.7,f,t,3);
  // rings
  for(const s of[-1,1]){rrect(ctx,s*90-9,top-28,18,52,9);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,5)}
  ctx.restore()};

// ---------- DUMBBELL (center) ----------
L.dumbbell=function(ctx,cx,cy,sc,rot,t,fL={},fR={},o={}){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);ctx.scale(sc,sc);
  rrect(ctx,-150,-13,300,26,10);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,6);
  for(const s of[-1,1]){ctx.save();ctx.translate(s*150,0);const bb=bob(t,s*.12);ctx.scale(1+(bb-.5)*.05,1-(bb-.5)*.05);
    ctx.fillStyle=C.ink;ell(ctx,0,0,92,92);ctx.fill();ctx.fillStyle=C.dark;ell(ctx,0,0,78,78);ctx.fill();
    ctx.fillStyle=C.cream;ell(ctx,0,4,62,60);ctx.fill();
    L.txt(ctx,'50',0,-48,22,C.midD,{f:L.SLAB});
    L.face(ctx,0,-2,1.05,Object.assign({bg:C.cream,gap:24,mw:26},s<0?fL:fR),t,s<0?7:8);ctx.restore()}
  if(o.web){ctx.strokeStyle='rgba(250,245,230,.8)';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(150,-90);const a=Math.PI*.5+i*.25;ctx.lineTo(150+Math.cos(a)*120,-90+Math.sin(a)*120);ctx.stroke()}
    for(let r=30;r<=120;r+=30){ctx.beginPath();ctx.arc(150,-90,r,Math.PI*.5,Math.PI*1.5-.5);ctx.stroke()}}
  ctx.restore()};

// ---------- BURGER (center) ----------
L.burger=function(ctx,x,y,sc,rot,t,f={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);const b=bob(t,.2);ctx.scale(sc*(1-(b-.5)*.05),sc*(1+(b-.5)*.06));
  // bottom bun
  ctx.beginPath();ctx.moveTo(-130,50);ctx.lineTo(130,50);ctx.quadraticCurveTo(130,100,90,100);ctx.lineTo(-90,100);ctx.quadraticCurveTo(-130,100,-130,50);ctx.fillStyle=C.mid;ctx.fill();ink(ctx);
  // patty
  rrect(ctx,-145,18,290,42,20);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);
  // cheese
  ctx.beginPath();ctx.moveTo(-140,14);ctx.lineTo(140,14);ctx.lineTo(120,30);ctx.lineTo(90,58);ctx.lineTo(70,30);ctx.lineTo(-40,30);ctx.lineTo(-60,62);ctx.lineTo(-80,30);ctx.closePath();ctx.fillStyle=C.cream;ctx.fill();ink(ctx,5);
  // lettuce
  ctx.beginPath();ctx.moveTo(-150,10);for(let i=0;i<=12;i++){ctx.quadraticCurveTo(-150+i*25-12,i%2?24:-4,-150+i*25,10)}ctx.lineTo(150,-4);ctx.lineTo(-150,-4);ctx.closePath();ctx.fillStyle=C.midD;ctx.fill();ink(ctx,5);
  // top bun
  ctx.beginPath();ctx.moveTo(-140,0);ctx.bezierCurveTo(-140,-150,140,-150,140,0);ctx.closePath();ctx.fillStyle=C.light;ctx.fill();ink(ctx);
  ctx.fillStyle=C.cream;for(const p of[[-80,-80],[-40,-105],[10,-110],[60,-95],[95,-62],[-105,-40]]){ell(ctx,p[0],p[1],7,4,p[0]*.01);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke()}
  L.face(ctx,0,-58,1.15,Object.assign({bg:C.light,gap:30,my:30},f),t,11);
  ctx.restore()};

// ---------- PHONE (center) ----------
L.phone=function(ctx,x,y,w,h,rot,t,screen,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(o.sc||1,o.sc||1);
  rrect(ctx,-w/2,-h/2,w,h,Math.min(w,h)*.14);ctx.fillStyle=C.ink;ctx.fill();
  const m=Math.min(w,h)*.07;rrect(ctx,-w/2+m,-h/2+m*(w>h?1:1.8),w-2*m,h-m*(w>h?2:3.4),Math.min(w,h)*.06);ctx.fillStyle=o.dark?C.dark:C.glow;ctx.fill();
  if(screen){ctx.save();ctx.clip();screen(ctx,w-2*m,h-m*3);ctx.restore()}
  ctx.restore()};

// ---------- COUCH (x = center, y = floor). part 'back' or 'front' ----------
L.couch=function(ctx,x,y,sc,t,part,o={}){ctx.save();const sq=o.sq||0;const b=beatXf(ctx,x,y,sc,t,o.ph||.25,.8);ctx.scale(1+sq*.08,1-sq*.1);
  if(part==='back'){rrect(ctx,-330,-430,660,280,70);ctx.fillStyle=C.midD;ctx.fill();ink(ctx,7);
    ctx.beginPath();ctx.moveTo(0,-410);ctx.lineTo(0,-170);ink(ctx,4);
    for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*165,-300,10,0,TAU);ctx.fillStyle=C.dark;ctx.fill()}
    rrect(ctx,-300,-215,600,90,30);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,6);ctx.beginPath();ctx.moveTo(0,-210);ctx.lineTo(0,-130);ink(ctx,4)}
  else{// skirt with mouth
    rrect(ctx,-310,-150,620,120,26);ctx.fillStyle=C.midD;ctx.fill();ink(ctx,7);
    L.mouth(ctx,0,-100,120,o.mc!=null?o.mc:.8,o.mo!=null?o.mo:.15,{});
    for(const s of[-1,1]){rrect(ctx,s*330-70,-300,140,270,60);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,7);
      L.eye(ctx,s*330,-215,22,38,{bg:C.mid,close:Math.min(1,(o.close||0)+H.blink(t,21)),lid:o.lid||0,lidA:o.lidA||0,side:s,happy:o.happy});
      ctx.fillStyle=C.ink;rrect(ctx,s*300-14,-30,28,30,6);ctx.fill()}}
  ctx.restore()};

// ---------- PIZZA BOX (x center, y bottom) ----------
L.pizza=function(ctx,x,y,sc,t,open,f={}){ctx.save();beatXf(ctx,x,y,sc,t,.35);
  // inside / pizza (seen when lid opens)
  const a=open*1.1;
  ctx.fillStyle=C.dark;ctx.beginPath();ctx.moveTo(-150,-70);ctx.lineTo(150,-70);ctx.lineTo(150,-70-80*Math.sin(a));ctx.lineTo(-150,-70-80*Math.sin(a));ctx.fill();
  if(open>.05){ctx.save();ctx.beginPath();ctx.rect(-150,-70-90*Math.sin(a),300,90*Math.sin(a));ctx.clip();ell(ctx,0,-70,130,60*Math.sin(a)+6);ctx.fillStyle=C.accL;ctx.fill();ink(ctx,4);
    ctx.fillStyle=C.acc;for(const p of[[-60,-80],[20,-95],[70,-78],[-20,-75]]){ell(ctx,p[0],p[1]*Math.sin(a)/.9+(-70)*(1-Math.sin(a)/.9),12,7);ctx.fill()}ctx.restore()}
  // box front
  rrect(ctx,-150,-70,300,70,6);ctx.fillStyle=C.light;ctx.fill();ink(ctx);
  L.face(ctx,0,-46,.75,Object.assign({bg:C.light,gap:60,my:28,mw:24,c:.6,mo:0},f),t,13);
  // lid
  ctx.save();ctx.translate(0,-70);ctx.scale(1,Math.cos(a));ctx.beginPath();ctx.moveTo(-158,0);ctx.lineTo(158,0);ctx.lineTo(150,-26);ctx.lineTo(-150,-26);ctx.closePath();ctx.fillStyle=C.paper2;ctx.fill();ink(ctx,5);ctx.restore();
  if(open<.1)L.txt(ctx,'PIZZA',0,-82,22,C.accD,{f:L.SLAB});
  ctx.restore()};

// ---------- ALARM CLOCK (x center, y = ground) ----------
L.alarm=function(ctx,x,y,sc,t,ring,f={}){ctx.save();const shk=ring?Math.sin(t*90)*.12*ring:0;const hop=ring?Math.abs(Math.sin(t*28))*14*ring:0;beatXf(ctx,x,y-hop,sc,t,.1);ctx.rotate(shk);
  for(const s of[-1,1]){L.leg(ctx,s*40,-40,s*60,0,0,.9,s)}
  for(const s of[-1,1]){ctx.save();ctx.translate(s*62,-196);ctx.rotate(s*.5+(ring?Math.sin(t*120+s)*.25*ring:0));ctx.beginPath();ctx.arc(0,0,36,Math.PI,0);ctx.closePath();ctx.fillStyle=C.mid;ctx.fill();ink(ctx);ctx.restore()}
  ctx.beginPath();ctx.moveTo(0,-200);ctx.lineTo(0,-225);ink(ctx,8);
  ell(ctx,0,-120,96,96);ctx.fillStyle=C.ink;ctx.fill();ell(ctx,0,-120,80,80);ctx.fillStyle=C.white;ctx.fill();
  for(let i=0;i<12;i++){const a=i/12*TAU;ctx.beginPath();ctx.moveTo(Math.cos(a)*70,-120+Math.sin(a)*70);ctx.lineTo(Math.cos(a)*62,-120+Math.sin(a)*62);ink(ctx,4)}
  L.face(ctx,0,-138,.95,Object.assign({bg:C.white,gap:26,my:44,mw:28},f),t,17);
  if(ring){ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.lineCap='round';for(const s of[-1,1])for(let i=0;i<3;i++){const r=130+i*24;ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*20+i));ctx.beginPath();ctx.arc(0,-150,r,s<0?Math.PI+.5:-.9,s<0?Math.PI+.9:-.5);ctx.stroke()}ctx.restore()}
  ctx.restore()};

// ---------- SALAD BOWL (x center, y = bottom) ----------
L.salad=function(ctx,x,y,sc,t,f={}){ctx.save();beatXf(ctx,x,y,sc,t,.15);
  const leaves=[[-90,-120,-.6],[-40,-150,-.2],[20,-155,.2],[80,-125,.6],[-10,-135,0]];
  for(const l of leaves){ctx.save();ctx.translate(l[0],l[1]+20);ctx.rotate(l[2]+Math.sin(t*3+l[0])*.05);ctx.beginPath();ctx.moveTo(0,40);ctx.bezierCurveTo(-55,10,-30,-60,0,-60);ctx.bezierCurveTo(30,-60,55,10,0,40);ctx.fillStyle=l[0]%20?C.mid:C.light;ctx.fill();ink(ctx,5);ctx.beginPath();ctx.moveTo(0,35);ctx.lineTo(0,-40);ink(ctx,3);ctx.restore()}
  ell(ctx,55,-112,26,24);ctx.fillStyle=C.acc;ctx.fill();ink(ctx,5);
  ctx.beginPath();ctx.moveTo(-160,-100);ctx.lineTo(160,-100);ctx.bezierCurveTo(150,10,-150,10,-160,-100);ctx.closePath();ctx.fillStyle=C.cream;ctx.fill();ink(ctx,7);
  ctx.beginPath();ctx.moveTo(-150,-82);ctx.lineTo(150,-82);ctx.strokeStyle=C.acc;ctx.lineWidth=6;ctx.stroke();
  L.face(ctx,0,-52,.8,Object.assign({bg:C.cream,gap:40,my:30},f),t,19);
  ctx.restore()};

// ---------- RUBBER STAMP (x center, y = bottom of rubber) ----------
L.stamp=function(ctx,x,y,sc,rot,t,f={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);
  rrect(ctx,-150,-40,300,40,8);ctx.fillStyle=C.accD;ctx.fill();ink(ctx);
  rrect(ctx,-170,-140,340,104,14);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,7);
  L.face(ctx,0,-104,.9,Object.assign({bg:C.mid,gap:60,my:30,mw:40},f),t,23);
  rrect(ctx,-34,-260,68,124,20);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);
  ell(ctx,0,-290,64,56);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,7);ctx.strokeStyle=C.midD;ctx.lineWidth=5;ctx.beginPath();ctx.arc(-14,-300,30,-2.6,-1.6);ctx.stroke();
  ctx.restore()};

// ---------- QUESTION MARK with a face ----------
L.qmark=function(ctx,x,y,sc,rot,t,f={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);
  ctx.font='400 420px '+L.DECO;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=26;ctx.strokeStyle=C.ink;ctx.strokeText('?',0,0);ctx.fillStyle=C.cream;ctx.fillText('?',0,0);
  L.face(ctx,6,-80,.75,Object.assign({bg:C.cream,gap:24,my:30,mw:20},f),t,29);ctx.restore()};

// ---------- START imp (spark) & QUIT imp (sleepy pillow) ----------
// o:{hl:[x,y] world-ish local, hr, f, s}
L.startImp=function(ctx,x,y,sc,t,o={}){ctx.save();const b=beatXf(ctx,x,y,sc,t,.0);
  if(o.legs!==false)for(const s of[-1,1])L.leg(ctx,s*30,-60,s*48,0,s*.1,.85,s);
  const ar=o.arms||[[-120,-170,.3,'open'],[120,-170,-.3,'open']];
  // flame hair
  for(let i=0;i<5;i++){const fx=-50+i*25,fh=70+Math.sin(t*14+i*1.7)*16+(i==2?30:0)+(o.flare||0)*60;ctx.beginPath();ctx.moveTo(fx-20,-190);ctx.quadraticCurveTo(fx-24,-190-fh*.6,fx+Math.sin(t*9+i)*10,-190-fh);ctx.quadraticCurveTo(fx+24,-190-fh*.5,fx+20,-190);ctx.closePath();ctx.fillStyle=i%2?C.accL:C.acc;ctx.fill();ink(ctx,5)}
  for(let i=0;i<2;i++){const s=i?1:-1;const a=ar[i];L.limb(ctx,s*60,-130,a[0],a[1],a[2],a[3],1.1,s<0?1:-1,11)}
  ell(ctx,0,-120,84,86);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,7);
  // bolt
  ctx.beginPath();ctx.moveTo(8,-70);ctx.lineTo(-18,-40);ctx.lineTo(2,-40);ctx.lineTo(-10,-10);ctx.lineTo(22,-48);ctx.lineTo(2,-48);ctx.closePath();ctx.fillStyle=C.acc;ctx.fill();ink(ctx,4);
  L.face(ctx,0,-150,.95,Object.assign({bg:C.cream,gap:28,my:34,c:1,mo:.5,teeth:0},o.f||{}),t,31);
  ctx.restore()};
L.quitImp=function(ctx,x,y,sc,t,o={}){ctx.save();beatXf(ctx,x,y,sc,t,.25,.6);
  if(o.legs!==false)for(const s of[-1,1])L.leg(ctx,s*34,-50,s*50,0,s*.1,.85,s);
  const ar=o.arms||[[-120,-120,.3,'open'],[120,-120,-.3,'open']];
  for(let i=0;i<2;i++){const s=i?1:-1;const a=ar[i];L.limb(ctx,s*80,-110,a[0],a[1],a[2],a[3],1.1,s<0?1:-1,11)}
  // pillow body
  ctx.beginPath();ctx.moveTo(-100,-200);ctx.quadraticCurveTo(0,-180,100,-200);ctx.quadraticCurveTo(80,-110,100,-30);ctx.quadraticCurveTo(0,-50,-100,-30);ctx.quadraticCurveTo(-80,-110,-100,-200);ctx.closePath();ctx.fillStyle=C.mid;ctx.fill();ink(ctx,7);
  // nightcap
  ctx.save();ctx.translate(0,-195);ctx.rotate(-.1+Math.sin(t*2)*.05);ctx.beginPath();ctx.moveTo(-80,0);ctx.quadraticCurveTo(-10,-120,120,-60+Math.sin(t*3)*10);ctx.quadraticCurveTo(30,-50,80,0);ctx.closePath();ctx.fillStyle=C.dark;ctx.fill();ink(ctx,6);
  ell(ctx,124,-56+Math.sin(t*3)*10,20,20);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,5);rrect(ctx,-90,-14,180,26,12);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,5);ctx.restore();
  L.face(ctx,0,-130,.95,Object.assign({bg:C.mid,gap:30,my:36,c:.2,mo:0,lid:.55,lidA:-.3},o.f||{}),t,37);
  if(o.z!==false){const p=(t*.6)%1;L.txt(ctx,'z',110+p*40,-230-p*80,40+p*20,C.ink,{f:L.SLAB});}
  ctx.restore()};

// ---------- BRAIN ----------
L.brain=function(ctx,x,y,sc,t,f={}){ctx.save();beatXf(ctx,x,y,sc,t,.4);
  ctx.beginPath();const n=9;for(let i=0;i<=n;i++){const a=Math.PI+i/n*Math.PI;const r=i%2?118:104;const px=Math.cos(a)*r*1.25,py=Math.sin(a)*r*.95-20;i?ctx.quadraticCurveTo(Math.cos(a-.17)*150,Math.sin(a-.17)*130-20,px,py):ctx.moveTo(px,py)}
  ctx.quadraticCurveTo(140,40,0,40);ctx.quadraticCurveTo(-140,40,-130,-20);ctx.closePath();ctx.fillStyle=C.accL;ctx.fill();ink(ctx,7);
  ctx.strokeStyle=C.accD;ctx.lineWidth=4;for(const p of[[-80,-80,30],[-10,-110,24],[60,-80,30],[95,-30,22],[-100,-20,22]]){ctx.beginPath();ctx.arc(p[0],p[1],p[2],.2,2.6);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(0,-125);ctx.quadraticCurveTo(10,-90,0,-60);ctx.stroke();
  L.face(ctx,0,-30,.8,Object.assign({bg:C.accL,gap:30,my:30},f),t,41);ctx.restore()};

// ---------- SUN / MOON ----------
L.sun=function(ctx,x,y,r,t,f={}){ctx.save();ctx.translate(x,y);ctx.rotate(t*.4);ctx.fillStyle=C.cream;for(let i=0;i<14;i++){ctx.rotate(TAU/14);ctx.beginPath();ctx.moveTo(-14,-r-6);ctx.lineTo(0,-r-46-(i%2)*24);ctx.lineTo(14,-r-6);ctx.fill();ink(ctx,4)}ctx.restore();
  ctx.save();ctx.translate(x,y);ell(ctx,0,0,r,r);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,6);L.face(ctx,0,-10,r/70,Object.assign({bg:C.cream,gap:24,my:30},f),t,43);ctx.restore()};
L.moon=function(ctx,x,y,r,t,f={}){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,5);
  L.face(ctx,-4,-6,r/80,Object.assign({bg:C.cream,gap:22,my:30,close:1,c:.3,mo:0},f),t,47);ctx.restore()};

// ---------- backgrounds ----------
L.wall=function(ctx,o={}){const fy=o.floor||880;ctx.fillStyle=o.wall||C.paper;ctx.fillRect(-400,-400,2720,fy+400);
  // wallpaper: vertical stripes + diamonds
  ctx.fillStyle=o.stripe||'rgba(140,105,70,.10)';for(let x=-400;x<2320;x+=96)ctx.fillRect(x,-400,36,fy+400);
  ctx.fillStyle=o.dot||'rgba(120,90,60,.16)';for(let x=-352;x<2320;x+=96)for(let y=-340;y<fy-60;y+=110){ctx.save();ctx.translate(x+48,y+(Math.floor(x/96)%2)*55);ctx.rotate(Math.PI/4);ctx.fillRect(-7,-7,14,14);ctx.restore()}
  // dado rail
  ctx.fillStyle=o.dado||C.light;ctx.fillRect(-400,fy-230,2720,230);ctx.fillStyle='rgba(60,40,20,.18)';ctx.fillRect(-400,fy-236,2720,10);
  for(let x=-380;x<2320;x+=160){ctx.strokeStyle='rgba(60,40,20,.15)';ctx.lineWidth=3;ctx.strokeRect(x,fy-200,120,170)}
  // floor
  ctx.fillStyle=o.floorC||C.mid;ctx.fillRect(-400,fy,2720,700);ctx.fillStyle='rgba(40,25,10,.25)';ctx.fillRect(-400,fy,2720,14);
  ctx.strokeStyle='rgba(40,25,10,.18)';ctx.lineWidth=3;for(let y=fy+40;y<fy+700;y+=50){ctx.beginPath();ctx.moveTo(-400,y);ctx.lineTo(2320,y);ctx.stroke()}};
L.window=function(ctx,x,y,w,h,sky,t){ctx.save();rrect(ctx,x,y,w,h,8);ctx.fillStyle=C.dark;ctx.fill();ctx.save();ctx.beginPath();ctx.rect(x+14,y+14,w-28,h-28);ctx.clip();sky(ctx);ctx.restore();
  ctx.strokeStyle=C.dark;ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2,y+h);ctx.moveTo(x,y+h/2);ctx.lineTo(x+w,y+h/2);ctx.stroke();ink(ctx,0.01);
  // curtains
  for(const s of[0,1]){ctx.beginPath();const cx=s?x+w+30:x-30;ctx.moveTo(cx,y-40);ctx.quadraticCurveTo(cx+(s?-1:1)*90,y+h*.4,cx+(s?-1:1)*30,y+h+30);ctx.lineTo(cx+(s?1:-1)*40,y+h+30);ctx.lineTo(cx+(s?1:-1)*40,y-40);ctx.closePath();ctx.fillStyle=C.accD;ctx.fill();ink(ctx,5)}
  ctx.fillStyle=C.ink;ctx.fillRect(x-90,y-56,w+180,18);ctx.restore()};
L.bed=function(ctx,x,y,part){// x left edge, y floor
  if(part==='back'){rrect(ctx,x-20,y-430,60,430,16);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);ell(ctx,x+10,y-440,40,24);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);
    rrect(ctx,x,y-230,720,110,30);ctx.fillStyle=C.white;ctx.fill();ink(ctx);
    rrect(ctx,x+30,y-300,190,90,40);ctx.fillStyle=C.white;ctx.fill();ink(ctx)}
  else{rrect(ctx,x,y-140,720,60,10);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);rrect(ctx,x+690,y-330,50,330,14);ctx.fillStyle=C.dark;ctx.fill();ink(ctx);for(const lx of[x+20,x+680]){ctx.fillStyle=C.ink;ctx.fillRect(lx,y-90,24,90)}}};
L.blanket=function(ctx,x,y,w,h,t,lump){ctx.save();ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+w*.2,y-lump,x+w*.6,y-lump*.6,x+w,y-10);ctx.lineTo(x+w+10,y+h);ctx.lineTo(x-10,y+h);ctx.closePath();ctx.fillStyle=C.light;ctx.fill();ctx.save();ctx.clip();
  ctx.fillStyle='rgba(126,54,38,.28)';for(let i=-2;i<w/60+2;i++)for(let j=-3;j<h/60+2;j++)if((i+j)%2==0)ctx.fillRect(x+i*60,y-lump+j*60,60,60);ctx.restore();ink(ctx,6);ctx.restore()};
})();
