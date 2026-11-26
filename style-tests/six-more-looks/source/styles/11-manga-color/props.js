// MANGA TRAINING ARC: props, creatures and the boss
(function(){
const PR = window.PR = {};
const PI=Math.PI, TAU=PI*2;
const rr=(ctx,x,y,w,h,r)=>{ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); };
PR.rr=rr;
const rrPts=(x,y,w,h,r)=>{ const p=[]; const c=[[x+w-r,y+r,-PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,PI/2],[x+r,y+r,PI]]; c.forEach(([cx,cy,a0])=>{ for(let i=0;i<=4;i++){ const a=a0+i/4*PI/2; p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); } }); return p; };
PR.rrPts=rrPts;

PR.dumbbell=(ctx,len=170)=>{
  L.shape(ctx,rrPts(-len/2,-7,len,14,5),3,{raw:true,fill:'#c9d2e6',tone:.3});
  [-1,1].forEach(sd=>{
    L.shape(ctx,rrPts(sd*len/2-15-(sd>0?0:0),-52,30,104,8),3.5,{raw:true,fill:'#2b3566',tone:1});
    L.shape(ctx,rrPts(sd*(len/2+18)-11,-40,22,80,7),3.5,{raw:true,fill:L.RED,tone:1});
    L.stroke(ctx,[[sd*len/2-6,-40],[sd*len/2-6,38]],3,{col:'#fff',a:.2,b:.2});
  });
};
PR.burger=(ctx)=>{
  L.shape(ctx,[[-120,40],[120,40],[112,70],[-112,70]],4,{fill:'#f0a54a',tone:.35});           // bottom bun
  L.shape(ctx,[[-126,10],[126,10],[130,34],[-130,34]],4,{fill:'#6b3518'});                    // patty
  L.stroke(ctx,[[-100,22],[-40,26],[20,20],[90,24]],2.5,{col:'#fff',a:.2,b:.2});
  L.shape(ctx,[[-124,2],[124,2],[110,14],[80,30],[70,14],[20,14],[0,34],[-14,14],[-124,12]],3.5,{fill:'#ffc72e',tone:.15}); // cheese
  const lt=[]; for(let i=0;i<=12;i++) lt.push([-136+i*22.6, -6+(i%2?-12:6)]); lt.push([136,-18],[-136,-18]);
  L.shape(ctx,lt,3.5,{fill:'#62cc4a',tone:.5,raw:true});
  L.shape(ctx,[[-128,-14],[-118,-70],[-70,-112],[0,-124],[70,-112],[118,-70],[128,-14]],4.5,{fill:'#f3a64c',tone:.3});
  L.stroke(ctx,[[-80,-80],[-40,-104],[0,-110]],8,{col:'#ffd79a',a:.3,b:.4});
  [[-60,-80],[-20,-100],[30,-92],[70,-70],[-90,-48],[10,-60],[50,-40]].forEach(([x,y],i)=>{ ctx.save(); ctx.translate(x,y); ctx.rotate(i); ctx.beginPath(); ctx.ellipse(0,0,7,3.5,0,0,TAU); ctx.fillStyle='#fff6dc'; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle=L.INK; ctx.stroke(); ctx.restore(); });
};
PR.phone=(ctx,w,h,screenFn)=>{
  L.shape(ctx,rrPts(-w/2,-h/2,w,h,w*.14),5,{raw:true,fill:L.INK});
  const sw=w-w*.1, sh=h-h*.12;
  ctx.save(); rr(ctx,-sw/2,-sh/2,sw,sh,w*.08); ctx.clip(); ctx.fillStyle=screenFn?'#fff':'#2a2f55'; ctx.fillRect(-sw/2,-sh/2,sw,sh);
  if(screenFn) screenFn(ctx,sw,sh);
  ctx.restore();
  L.stroke(ctx,[[-w/2+6,-h/2+w*.2],[-w/2+5,h/2-w*.2]],3,{col:'#fff',a:.2,b:.2});
};
PR.digi=(ctx,str,s=1,colon=1)=>{
  ctx.save(); ctx.scale(s,s);
  L.shape(ctx,rrPts(-170,-80,340,160,22),5,{raw:true,fill:'#10142e'});
  ctx.fillStyle='#5ff3ff'; ctx.shadowColor='#5ff3ff'; ctx.shadowBlur=18; ctx.font=`118px ${L.F_TTL}`; ctx.textAlign='center'; ctx.textBaseline='middle';
  const parts=str.split(':'); ctx.textAlign='right'; ctx.fillText(parts[0],-14,6); ctx.textAlign='left'; ctx.fillText(parts[1],14,6);
  if(colon){ ctx.beginPath(); ctx.arc(0,-18,8,0,TAU); ctx.arc(0,26,8,0,TAU); ctx.fill(); }
  ctx.shadowBlur=0; ctx.restore();
};
PR.calendar=(ctx,w,h,head,o={})=>{
  // page
  L.shape(ctx,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+4,h/2+4]],6,{raw:true,fill:'#fff'});
  ctx.fillStyle=o.red?L.RED:(o.head||'#2b3566'); ctx.fillRect(-w/2,-h/2,w,h*.2);
  ctx.fillStyle='#fff'; ctx.font=`${o.hs||h*.13}px ${L.F_TTL}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(head,0,-h/2+h*.105);
  for(let i=0;i<4;i++){ const x=-w/2+w*(.2+i*.2); ctx.save(); ctx.lineWidth=9; ctx.strokeStyle=L.INK; ctx.beginPath(); ctx.arc(x,-h/2,16,PI*1.05,PI*1.95); ctx.stroke(); ctx.lineWidth=3; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.restore(); }
  if(o.fn) o.fn(ctx,w,h);
};
// month grid: start weekday, days; returns cell centers
PR.monthGrid=(ctx,w,h,start,o={})=>{
  const gx=-w/2+w*.06, gy=-h/2+h*.27, cw=w*.88/7, ch=h*.68/5;
  ctx.font=`700 ${ch*.42}px ${L.F_TXT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
  const cells=[];
  for(let d=1; d<=31; d++){ const k=start+d-1, c=k%7, r=Math.floor(k/7)%5; const x=gx+cw*(c+.5), y=gy+ch*(r+.5);
    cells[d]=[x,y]; ctx.fillStyle=L.INK; ctx.fillText(String(d),x,y); }
  ctx.lineWidth=2; ctx.strokeStyle=L.INK; ctx.beginPath();
  for(let i=0;i<=7;i++){ ctx.moveTo(gx+cw*i,gy); ctx.lineTo(gx+cw*i,gy+ch*5); }
  for(let j=0;j<=5;j++){ ctx.moveTo(gx,gy+ch*j); ctx.lineTo(gx+cw*7,gy+ch*j); }
  ctx.stroke();
  return {cells,gx,gy,cw,ch};
};
// red brush ellipse that draws on (k 0..1)
PR.brushCircle=(ctx,cx,cy,rx,ry,k,w=14,rot=-.08)=>{
  if(k<=0) return; const pts=[]; const n=Math.max(2,Math.round(40*k));
  for(let i=0;i<=n;i++){ const a=-PI*.6+i/40*TAU*1.08; const wob=1+Math.sin(i*.7)*.03; pts.push([cx+Math.cos(a+rot)*rx*wob, cy+Math.sin(a+rot)*ry*wob+i*.25]); }
  L.stroke(ctx,pts,w,{col:L.RED,a:.08,b:.25,raw:false,seg:2});
};
PR.brushX=(ctx,x,y,s,k,col=L.RED,w=16)=>{
  if(k<=0) return; const k1=L.clamp(k*2), k2=L.clamp(k*2-1);
  L.stroke(ctx,[[x-s,y-s],[x-s+2*s*k1,y-s+2*s*k1]],w,{col,a:.1,b:.4});
  if(k2>0) L.stroke(ctx,[[x+s,y-s],[x+s-2*s*k2,y-s+2*s*k2]],w,{col,a:.1,b:.4});
};
PR.alarm=(ctx,t,ring)=>{
  const j=ring?Math.sin(t*70)*.12:0; ctx.save(); ctx.rotate(j);
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*44,-56); ctx.rotate(sd*.5); ctx.beginPath(); ctx.arc(0,0,24,PI,TAU); ctx.closePath(); ctx.fillStyle='#ffd83a'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=L.INK; ctx.stroke(); ctx.restore(); });
  L.stroke(ctx,[[-40,58],[-50,78]],8,{a:.1,b:.1}); L.stroke(ctx,[[40,58],[50,78]],8,{a:.1,b:.1});
  ctx.beginPath(); ctx.arc(0,0,72,0,TAU); ctx.fillStyle=L.RED; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=L.INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,58,0,TAU); ctx.fillStyle='#fff'; ctx.fill();
  for(let i=0;i<12;i++){ const a=i/12*TAU; L.stroke(ctx,[[Math.cos(a)*46,Math.sin(a)*46],[Math.cos(a)*54,Math.sin(a)*54]],3,{a:0,b:0}); }
  L.stroke(ctx,[[0,0],[0,-40]],6,{a:0,b:.5}); L.stroke(ctx,[[0,0],[26,8]],6,{a:0,b:.5});
  ctx.restore();
  if(ring){ for(let i=0;i<3;i++){ const a=-PI/2+(i-1)*.6; L.stroke(ctx,[[Math.cos(a)*92,Math.sin(a)*92],[Math.cos(a)*124,Math.sin(a)*124]],7,{a:.2,b:.5}); } }
};
PR.bowl=(ctx)=>{
  // leaves
  [[-50,-20,-.5],[-20,-34,-.1],[16,-30,.3],[46,-18,.6],[0,-22,0]].forEach(([x,y,r],i)=>{ ctx.save(); ctx.translate(x,y); ctx.rotate(r);
    L.shape(ctx,[[0,-30],[18,-10],[14,14],[0,22],[-14,14],[-18,-10]],3,{fill:i%2?'#7ee05a':'#3fb04a',tone:1}); L.stroke(ctx,[[0,-22],[0,18]],1.8,{a:.2,b:.2}); ctx.restore(); });
  L.shape(ctx,[[-84,-14],[84,-14],[66,40],[30,58],[-30,58],[-66,40]],4.5,{fill:'#5fc4ff',tone:.25});
  L.stroke(ctx,[[-80,-6],[0,0],[80,-6]],2,{a:.2,b:.2});
};
PR.fork=(ctx)=>{ L.stroke(ctx,[[0,40],[0,-50]],7,{a:0,b:0,col:'#55607a'}); for(let i=-1;i<=1;i++) L.stroke(ctx,[[i*7,-48],[i*7,-78]],4,{a:0,b:.4});
  ctx.save(); ctx.translate(0,-80); L.shape(ctx,[[0,-22],[14,-6],[10,12],[-10,12],[-14,-6]],2.5,{fill:'#ff5a4a',tone:.5}); ctx.restore(); };
PR.couch=(ctx,w,h,col='#8a5cd6')=>{
  L.shape(ctx,[[-w/2,-h*.95],[w/2,-h*.95],[w/2+10,-h*.2],[-w/2-10,-h*.2]],5,{fill:col,tone:.5});   // back
  L.shape(ctx,[[-w/2-40,-h*.45],[-w/2+30,-h*.5],[-w/2+34,h*.3],[-w/2-36,h*.3]],5,{fill:col,tone:.35}); // arm L
  L.shape(ctx,[[w/2+40,-h*.45],[w/2-30,-h*.5],[w/2-34,h*.3],[w/2+36,h*.3]],5,{fill:col,tone:.35});
  L.shape(ctx,[[-w/2+20,-h*.25],[w/2-20,-h*.25],[w/2-16,h*.15],[-w/2+16,h*.15]],5,{fill:col,tone:.2}); // seat
  L.stroke(ctx,[[0,-h*.9],[0,-h*.28]],2.5,{a:.2,b:.2}); L.stroke(ctx,[[0,-h*.24],[0,h*.12]],2.5,{a:.2,b:.2});
  ctx.fillStyle=L.INK; ctx.fillRect(-w/2,h*.3,18,26); ctx.fillRect(w/2-18,h*.3,18,26);
};
PR.pizza=(ctx)=>{
  L.shape(ctx,[[-80,-10],[80,-10],[86,24],[-86,24]],4,{fill:'#e2b67a',tone:.2});                      // box base
  L.shape(ctx,[[-80,-10],[80,-10],[70,-90],[-70,-90]],4,{fill:'#efc88e',tone:.35});                    // open lid
  ctx.beginPath(); ctx.ellipse(0,6,66,14,0,0,TAU); ctx.fillStyle='#ffcc4a'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=L.INK; ctx.stroke();
  ctx.fillStyle='#d8262f'; [[-30,4],[10,10],[36,2],[-6,0]].forEach(([x,y])=>{ ctx.beginPath(); ctx.ellipse(x,y,7,3.5,0,0,TAU); ctx.fill(); });
};
PR.soul=(ctx,t,k)=>{ // little ghost rising, local origin at mouth
  if(k<=0) return; ctx.save(); ctx.globalAlpha=Math.min(1,k*2);
  const y=-k*120, x=Math.sin(t*3)*12*k;
  const tail=[]; for(let i=0;i<=8;i++){ const s=i/8; tail.push([x*s+Math.sin(s*6-t*6)*8*s, y*s]); }
  L.stroke(ctx,tail,22*k,{col:'#dff3ff',a:.4,b:0});
  ctx.translate(x,y);
  L.shape(ctx,[[0,-36],[26,-18],[28,10],[14,24],[0,14],[-14,24],[-28,10],[-26,-18]],3,{fill:'#dff3ff'});
  ctx.fillStyle=L.INK; ctx.beginPath(); ctx.arc(-9,-8,3.5,0,TAU); ctx.arc(9,-8,3.5,0,TAU); ctx.fill();
  L.stroke(ctx,[[-6,4],[0,8],[6,4]],2,{a:.3,b:.3});
  ctx.restore();
};
PR.qmark=(ctx,x,y,s,rot=0)=>{ if(s<=0) return; ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s,s);
  ctx.font=`150px ${L.F_TTL}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.lineJoin='round';
  ctx.lineWidth=30; ctx.strokeStyle='#fff'; ctx.strokeText('?',0,0); ctx.lineWidth=16; ctx.strokeStyle=L.INK; ctx.strokeText('?',0,0); ctx.fillStyle='#ff5aa8'; ctx.fillText('?',0,0); ctx.restore(); };
PR.firework=(ctx,x,y,R,k,seed,col='#ffd84a')=>{
  if(k<=0||k>=1) return; const r=L.rng(seed); const n=26; const e=L.eo(k);
  ctx.save(); ctx.globalAlpha=k>.7?(1-k)/.3:1;
  for(let i=0;i<n;i++){ const a=i/n*TAU+r()*.1, l=R*(.8+r()*.3);
    const p1=e*l, p0=Math.max(0,p1-R*.45*(1-k*.6));
    const g=k*k*40;
    L.stroke(ctx,[[x+Math.cos(a)*p0,y+Math.sin(a)*p0+g*.3],[x+Math.cos(a)*p1,y+Math.sin(a)*p1+g]],7*(1-k*.5),{col:col,a:.6,b:.05});
    L.stroke(ctx,[[x+Math.cos(a)*p0,y+Math.sin(a)*p0+g*.3],[x+Math.cos(a)*p1,y+Math.sin(a)*p1+g]],2.5*(1-k*.5),{col:'#fff',a:.6,b:.05});
    ctx.fillStyle=i%2?'#fff':col; ctx.beginPath(); ctx.arc(x+Math.cos(a)*p1*1.05,y+Math.sin(a)*p1*1.05+g,4*(1-k*.5),0,TAU); ctx.fill(); }
  ctx.restore();
};
PR.dust=(ctx,x,y,s,k,seed)=>{ if(k<=0||k>=1) return; const r=L.rng(seed);
  for(let i=0;i<6;i++){ const dx=(r()-.3)*s*2.2*L.eo(k), dy=-r()*s*.8*L.eo(k), rad=s*(.25+r()*.35)*(1-k*.7)+s*.1;
    ctx.save(); ctx.translate(x+dx,y+dy); const pts=[]; for(let j=0;j<10;j++){ const a=j/10*TAU; const rr2=rad*(j%2?.82:1); pts.push([Math.cos(a)*rr2,Math.sin(a)*rr2]); }
    L.shape(ctx,pts,3,{fill:'#fff'}); ctx.restore(); } };
PR.rope=(ctx,a,b,sag=0,w=7)=>{ const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+sag]; L.stroke(ctx,[a,m,b],w,{a:0,b:0,min:1});
  const n=Math.floor(Math.hypot(b[0]-a[0],b[1]-a[1])/22); const pts=L.spline([a,m,b],false,Math.max(2,n));
  for(let i=1;i<pts.length-1;i+=1){ const p=pts[i]; ctx.fillStyle='#fff'; ctx.save(); ctx.translate(p[0],p[1]); ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+.8); ctx.fillRect(-1,-w*.35,2,w*.7); ctx.restore(); } };

// ---------- brain ----------
PR.brain=(ctx,t,glow=0,split=0)=>{
  // lumpy cerebrum outline
  const pts=[]; const n=26;
  for(let i=0;i<n;i++){ const a=i/n*TAU; const bump=1+.07*Math.sin(i*2.3)+(i%2?-.04:.04);
    let x=Math.cos(a)*92*bump, y=Math.sin(a)*70*bump-8; if(y>20) y=20+(y-20)*.5; pts.push([x,y]); }
  const dense=L.spline(pts,true,4);
  if(glow>0){ ctx.save(); ctx.globalAlpha=glow; for(let i=0;i<16;i++){ const a=i/16*TAU+t*.5; L.stroke(ctx,[[Math.cos(a)*110,Math.sin(a)*86-8],[Math.cos(a)*(150+glow*20),Math.sin(a)*(118+glow*14)-8]],7,{a:.1,b:.6,col:'#ffe14a'}); } ctx.restore(); }
  L.poly(ctx,dense); ctx.fillStyle='#ff9fbe'; ctx.fill();
  ctx.save(); L.poly(ctx,dense); ctx.clip();
  if(split){ ctx.fillStyle='#3a2370'; ctx.fillRect(0,-120,140,200); ctx.fillStyle=L.tone(ctx,.8); }
  // stem/cerebellum shadow
  ctx.fillStyle='rgba(120,40,110,.35)'; ctx.beginPath(); ctx.ellipse(40,26,60,24,0,0,TAU); ctx.fill();
  const folds=[[[-70,-30],[-50,-44],[-38,-26],[-56,-10]],[[-40,-60],[-24,-46],[-34,-30],[-14,-20]],[[-70,4],[-44,0],[-30,14]],[[-20,-6],[-30,10],[-10,20]],
               [[20,-60],[30,-44],[16,-30],[36,-18]],[[60,-40],[44,-26],[62,-10]],[[24,0],[46,6],[40,18]],[[70,6],[54,16]]];
  folds.forEach((f,i)=>L.stroke(ctx,f,4,{a:.25,b:.3,col:(split&&f[0][0]>0)?'#fff':L.INK}));
  ctx.restore();
  L.stroke(ctx,[[2,-78],[-2,-40],[4,-4],[0,16]],4.5,{a:.1,b:.1,col:split?'#fff':L.INK});
  L.outline(ctx,dense,5);
};

// ---------- spirits ----------
PR.startSpirit=(ctx,t,s=1,o={})=>{
  ctx.save(); ctx.scale(s,s);
  const fl=[]; const sw=i=>Math.sin(t*9+i*1.7)*10;
  for(let i=0;i<=8;i++){ const a=i/8*PI; fl.push([Math.cos(a)*86, 20+Math.sin(a)*70]); }   // round bottom (right->left)
  const tips=[[-100,-70],[-52,-150],[4,-215],[56,-140],[100,-60]], vals=[[-66,-20],[-28,-70],[30,-80],[70,-10]];
  fl.push([-96,0]);
  tips.forEach((tp,i)=>{ fl.push([tp[0]+sw(i),tp[1]+Math.sin(t*7+i)*8]); if(vals[i]) fl.push([vals[i][0]+sw(i+3)*.4,vals[i][1]]); });
  fl.push([94,0]);
  if(o.dark){ L.poly(ctx,L.spline(fl,true,4)); }
  L.shape(ctx,fl,6,{fill:'#ff8a1f',seg:4,tone:1,sh:'rgba(220,40,30,.45)'});
  const inn=fl.map(p=>[p[0]*.6,p[1]*.62+22]); L.shape(ctx,inn,0,{fill:'#ffd83a',seg:4});
  const in2=fl.map(p=>[p[0]*.32,p[1]*.34+34]); L.shape(ctx,in2,0,{fill:'#fff7c2',seg:4});
  // fierce face
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*30,10); ctx.scale(sd,1);
    L.shape(ctx,[[-16,-4],[20,-16],[18,8],[-12,9]],3,{fill:L.INK}); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(4,-2,3.6,0,TAU); ctx.fill(); ctx.restore(); });
  L.shape(ctx,[[-28,36],[28,36],[18,54],[-18,54]],3,{fill:'#fff'}); L.stroke(ctx,[[-24,44],[24,44]],1.6,{a:.1,b:.1});
  if(o.arms!==false){ L.stroke(ctx,[[-74,30],[-112,52],[-142,40]],11,{a:.1,b:.3}); L.stroke(ctx,[[74,30],[112,52],[142,40]],11,{a:.1,b:.3}); }
  ctx.restore();
};
PR.quitSpirit=(ctx,t,s=1,o={})=>{
  ctx.save(); ctx.scale(s,s);
  const wob=Math.sin(t*2.2)*4;
  // horns = binder rings
  [-1,1].forEach(sd=>{ L.stroke(ctx,[[sd*40,-70],[sd*70,-130],[sd*120,-140],[sd*140,-100],[sd*126,-74]],30,{a:.02,b:.75}); L.stroke(ctx,[[sd*52,-92],[sd*76,-126],[sd*116,-130]],4,{col:'#fff',a:.2,b:.5}); });
  const body=[[-110,70],[-120,10],[-96,-50],[-50,-86+wob],[0,-96+wob],[50,-86+wob],[96,-50],[120,10],[110,70],[60,90],[0,96],[-60,90]];
  L.shape(ctx,body,5,{fill:'#4a2a86',tone:1,tox:-30,toy:-14,sh:'rgba(30,10,60,.6)'});
  L.stroke(ctx,[[-90,-46],[-50,-78],[0,-88]],6,{col:'#9a7ae0',a:.2,b:.6});
  // lazy half-lidded eyes
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*36,-22); ctx.scale(sd,1);
    ctx.beginPath(); ctx.ellipse(0,0,22,15,0,0,PI); ctx.fillStyle='#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(4,5,6,0,TAU); ctx.fillStyle=L.INK; ctx.fill();
    L.stroke(ctx,[[-26,0],[0,-2],[26,2]],5,{col:'#fff',a:.1,b:.1}); ctx.restore(); });
  // smirk
  ctx.save(); ctx.translate(4,32); L.stroke(ctx,[[-30,0],[0,8],[30,-6]],5,{col:'#fff',a:.2,b:.2});
  L.shape(ctx,[[-14,4],[-6,4],[-10,14]],0,{fill:'#fff'}); ctx.restore();
  if(o.arms!==false){ L.stroke(ctx,[[-100,20],[-140,40],[-170,30]],14,{a:.1,b:.3}); L.stroke(ctx,[[100,20],[140,40],[170,30]],14,{a:.1,b:.3}); }
  ctx.restore();
};

// ---------- BOSS: QUITTER'S DAY ----------
PR.boss=(ctx,t,o={})=>{
  const br=Math.sin(t*1.6)*6;
  // cloak / body
  const r=L.rng(5); const cl=[];
  cl.push([-330,-40]); cl.push([-560,120]);
  for(let i=0;i<=16;i++){ const x=-640+i*80; cl.push([x, 700+(i%2?-60-r()*40:30)+Math.sin(t*3+i)*12]); }
  cl.push([560,120]); cl.push([330,-40]);
  L.poly(ctx,L.spline(cl,true,4)); ctx.fillStyle='#24102f'; ctx.fill();
  // tone folds
  ctx.save(); L.poly(ctx,L.spline(cl,true,4)); ctx.clip();
  for(let i=0;i<7;i++){ const x=-420+i*140; ctx.fillStyle='#4a1a52'; ctx.beginPath(); ctx.moveTo(x,100); ctx.lineTo(x+40,700); ctx.lineTo(x+90,700); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // shoulder spikes
  [-1,1].forEach(sd=>{ ctx.save(); ctx.scale(sd,1);
    L.shape(ctx,[[180,-60],[330,-130],[300,-30],[420,-60],[380,40],[480,40],[360,140],[200,60]],5,{fill:'#3a1846'});
    L.stroke(ctx,[[200,-56],[320,-120]],4,{col:'#fff',a:.1,b:.6}); L.stroke(ctx,[[310,-30],[410,-56]],3,{col:'#fff',a:.1,b:.6});
    ctx.restore(); });
  // rim light on cloak
  L.stroke(ctx,[[-330,-30],[-470,60],[-560,130]],7,{col:'#ff5a4a',a:.1,b:.5});
  L.stroke(ctx,[[330,-30],[470,60],[560,130]],7,{col:'#ff5a4a',a:.1,b:.5});
  // claws rising
  const cr=o.claw??1;
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*520,260-cr*90+br); ctx.scale(sd,1); ctx.rotate(-.3);
    L.shape(ctx,[[-60,120],[-70,0],[-40,-40],[40,-40],[70,0],[60,120]],5,{fill:'#24102f'});
    for(let i=0;i<4;i++){ const x=-48+i*32; L.shape(ctx,[[x-12,-34],[x+12,-34],[x+6,-110-i%2*20],[x-2,-140-i%2*20]],3,{fill:'#24102f'});
      L.stroke(ctx,[[x-8,-40],[x-2,-120-i%2*20]],2.5,{col:'#fff',a:.2,b:.6}); }
    ctx.restore(); });
  // head: calendar pad
  ctx.save(); ctx.translate(0,-170+br); ctx.rotate(Math.sin(t*1.1)*.03);
  [-1,1].forEach(sd=>{ L.stroke(ctx,[[sd*95,-140],[sd*190,-210],[sd*250,-300],[sd*250,-400],[sd*215,-470]],86,{a:0,b:.97});
    L.stroke(ctx,[[sd*100,-146],[sd*188,-212],[sd*246,-300],[sd*246,-396],[sd*214,-462]],70,{a:0,b:.97,col:'#e8d6b8'});
    L.stroke(ctx,[[sd*150,-200],[sd*215,-260],[sd*240,-330],[sd*232,-400]],7,{col:'#fff',a:.2,b:.7}); });
  L.shape(ctx,[[-170,-160],[170,-160],[180,170],[-176,176]],7,{fill:'#fff1dc'});
  ctx.fillStyle=L.RED; ctx.fillRect(-168,-158,336,74);
  ctx.fillStyle='#fff'; ctx.font=`64px ${L.F_TTL}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('JAN',0,-118);
  ctx.fillStyle=L.INK; ctx.fillRect(-176,-176,352,22);
  ctx.save(); ctx.beginPath(); ctx.rect(-170,-84,340,256); ctx.clip(); ctx.fillStyle='rgba(120,30,80,.4)'; ctx.beginPath(); ctx.moveTo(-180,-84); ctx.lineTo(180,-84); ctx.lineTo(180,-10); ctx.quadraticCurveTo(0,30,-180,-10); ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(120,30,80,.25)'; ctx.fillRect(100,-84,80,260); ctx.restore();
  // torn page corner
  L.shape(ctx,[[120,140],[176,120],[178,170],[110,172]],3,{fill:'#fff',tone:.35});
  // eyes
  const g=o.glow??0;
  [-1,1].forEach(sd=>{ ctx.save(); ctx.translate(sd*70,-20); ctx.scale(sd,1);
    L.shape(ctx,[[-50,10],[46,-40],[56,-12],[-40,30]],4,{fill:L.INK});
    ctx.beginPath(); ctx.ellipse(4,-5,11+g*4,8+g*3,-.45,0,TAU); ctx.fillStyle=g>0?'#ffe14a':'#fff'; ctx.shadowColor='#ffe14a'; ctx.shadowBlur=g*30; ctx.fill(); ctx.shadowBlur=0;
    ctx.beginPath(); ctx.arc(4,-5,4,0,TAU); ctx.fillStyle=L.RED; ctx.fill();
    ctx.restore(); });
  // grin
  const gp=[[-120,50],[-60,80],[0,90],[60,80],[120,50],[100,110],[50,140],[0,146],[-50,140],[-100,110]];
  L.shape(ctx,gp,5,{fill:'#4a0618'});
  ctx.fillStyle='#fff'; ctx.beginPath();
  for(let i=0;i<9;i++){ const x=-100+i*25; const yt=58+Math.abs(i-4)*-6+24; ctx.moveTo(x-10,yt-4+Math.abs(x)*.12); ctx.lineTo(x+10,yt-4+Math.abs(x)*.12); ctx.lineTo(x,yt+20+Math.abs(x)*.08); }
  for(let i=0;i<8;i++){ const x=-86+i*25; const yb=132-Math.abs(x)*.18; ctx.moveTo(x-10,yb); ctx.lineTo(x+10,yb); ctx.lineTo(x,yb-20); }
  ctx.fill();
  ctx.restore();
};
})();
