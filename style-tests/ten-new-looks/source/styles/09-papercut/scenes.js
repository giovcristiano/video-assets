// Shots for "Why You Always Quit In January" in paper cut-out stop-motion.
(function(){
const {G,S,P,piece,pc,jit,pin,glow,cutText,textW,rectPts,ellPts,rrPts,capPts,stripPts,FONT,HAND,R,shadow,SC}=PAPER;
const {pose,walk,puppet,handWorld,ik,ikW}=PUP;
const SH={};
const COL={red:'#c9432c',navy:'#1f2b52',cream:'#f6efdc',mustard:'#e6a63a',teal:'#2f8a87',green:'#4f9e4a',pink:'#f2a7b0',dark:'#2a2a33',brown:'#6b4228',kraft:'#b8875a',orange:'#f26b3a',purple:'#5b4a86'};
const E=H.ease;
const seg=H.seg, lerp=H.lerp, tw=H.tw;

// ---------- frame helpers ----------
function bg(ctx,n){ ctx.drawImage(SH[n],-60,-40,2040,1160); }
function cam(ctx,z,cx,cy,sh){ sh=sh||[0,0]; ctx.translate(960+sh[0],540+sh[1]); ctx.scale(z,z); ctx.translate(-cx,-cy); G.zm=z; }
function shk(t,list){ let x=0,y=0; for(const [t0,a,d] of list){ const s=H.shake(t,t0,d||.35,a); x+=s[0]; y+=s[1]; } return [x,y]; }
function floor(ctx,y,col,seed,o={}){ pc(ctx,'floor'+seed+'_'+y,()=>[[-300,y],[2220,y],[2220,1400],[-300,1400]],col,{torn:true,step:6,amp:2.4,seed,d:o.d!=null?o.d:.8,sy:-.5,sx:.2}); }
function star4(ctx,x,y,r,col,rot,id){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); jit(ctx,id,.6); ctx.scale(r/40,r/40);
  pc(ctx,'star4',()=>{const p=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2-Math.PI/2, rr=i%2?13:40; p.push([Math.cos(a)*rr,Math.sin(a)*rr]);}return p;},col,{seed:3,d:.7}); ctx.restore(); }
function tape(ctx,x,y,w,rot,id){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); pc(ctx,'tape'+w,()=>rectPts(-w/2,-14,w,28),'#efe6c8',{torn:true,step:4,amp:1.4,alpha:.78,d:.3,seed:id}); ctx.restore(); }
function hand2(ctx,str,x,y,px,col,rot=0){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.font=`${px}px ${HAND}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle=col; ctx.fillText(str,0,0); ctx.restore(); }
const capBack='#1f2b52';
function caption(ctx,t,str,x,y,px,o={}){ return cutText(ctx,t,str,x,y,px,o.col||COL.cream,Object.assign({back:o.back===undefined?capBack:o.back,st:.04,dur:.28},o)); }

// ---------- props ----------
function bigCal(ctx,t,x,y,w,h,month,num,o={}){
  ctx.save(); ctx.translate(x,y); ctx.rotate(o.r||0); jit(ctx,o.id||5,.35);
  const k='cal'+w+'x'+h;
  pc(ctx,k+'b',()=>rrPts(-w/2-16,-h/2-12,w+32,h+30,12),'#5b3a27',{d:1.8,seed:3});
  pc(ctx,k+'p',()=>rectPts(-w/2,-h/2+h*.25,w,h*.75),'#f7efdc',{d:.7,seed:4});
  pc(ctx,k+'h',()=>rectPts(-w/2,-h/2,w,h*.27),COL.red,{d:.9,seed:5});
  for(let i=0;i<6;i++){ const rx=-w/2+w*(i+.5)/6;
    ctx.fillStyle='#2b1a12'; ctx.beginPath(); ctx.arc(rx,-h/2+18,7,0,7); ctx.fill();
    ctx.save(); ctx.translate(rx,-h/2+16); pc(ctx,'ring',()=>stripPts(9,26,Math.PI,Math.PI*2,4.5,12),'#8b8f99',{d:.6,seed:i,tex:false}); ctx.restore(); }
  cutText(ctx,t,month,0,-h/2+h*.145,h*.13,COL.cream,{t0:o.t0!=null?o.t0:-9,id:61,wob:.6});
  cutText(ctx,t,num,0,h*.135,h*.5,COL.navy,{t0:o.t1!=null?o.t1:-9,id:62,from:'pop',dur:.35});
  ctx.restore();
}
function burst(ctx,t,t0,x,y,Rr,c1,c2,n,seed){
  const dt=t-t0; if(dt<0||dt>2.6) return;
  const e=E.back(seg(dt,0,.28));
  for(let k=0;k<n;k++){ const a=k/n*Math.PI*2+seed, hh=H.hash(seed*7+k);
    const fall=dt>.75?Math.pow(dt-.75,2)*700:0, rr=Rr*(.25+.12*e)+(dt>.75?(dt-.75)*Rr*.2:0);
    const len=Rr*.62*e*(k%2?.7:1);
    ctx.save(); ctx.translate(x+Math.cos(a)*rr, y+Math.sin(a)*rr+fall); ctx.rotate(a-Math.PI/2+(dt>.75?(dt-.75)*(hh-.5)*6:0)); ctx.scale(1,Math.max(.01,len/100));
    pc(ctx,'ray',()=>[[-8,0],[8,0],[1,100],[-1,100]],k%2?c2:c1,{d:.8,seed:k}); ctx.restore(); }
  if(dt<.8){ ctx.save(); ctx.translate(x,y); const s=Rr/100*e*(1-seg(dt,.5,.8)); ctx.scale(s,s); pc(ctx,'bcore',()=>ellPts(0,0,22,22),COL.cream,{d:.8}); ctx.restore(); }
}
const CONF=['#c9432c','#e6a63a','#f6efdc','#2f8a87','#f2a7b0','#7fb9e0'];
function confetti(ctx,t,n,seed,o={}){
  const top=o.top!=null?o.top:-80, h=o.h||1250;
  for(let i=0;i<n;i++){ const r1=H.hash(seed+i*3.1),r2=H.hash(seed+i*5.7),r3=H.hash(seed+i*9.3);
    const v=140+r2*160, y=top+((r1*h+t*v)%h), x=(r3*2100-90)+Math.sin(t*1.7+i)*40;
    ctx.save(); ctx.translate(x,y); ctx.rotate(t*(r2-.5)*5+i); ctx.scale(1,Math.cos(t*(3+r1*4)+i));
    pc(ctx,'conf'+(i%3),()=>i%3===0?rectPts(-11,-6,22,12):i%3===1?rectPts(-7,-7,14,14):ellPts(0,0,8,8,10),CONF[i%CONF.length],{d:.5,seed:i,edge:false}); ctx.restore(); }
}
function skyline(ctx,y0,col,seed,win,lit){
  const key='sky'+seed;
  pc(ctx,key,()=>{ const r=H.rng(seed); const p=[[-200,1200]]; let x=-200; while(x<2150){ const w=90+r()*170, h=120+r()*260; p.push([x,y0-h]); p.push([x+w,y0-h]); x+=w; if(r()<.3){p.push([x,y0-h-40-r()*80]);} } p.push([2150,1200]); return p; },col,{d:1,seed});
  if(win){ const r=H.rng(seed+5); ctx.fillStyle=lit; for(let i=0;i<70;i++){ const wx=r()*1920, wy=y0-30-r()*200; if(H.hash(i+G.fr*.0)<.5) ctx.fillRect(wx,wy,14,18); } }
}
function dumbbell(ctx,cum){
  pc(ctx,'dbbar',()=>rrPts(-50,-6,100,12,5),'#8b8f99',{d:.6,tex:false});
  for(const s of [-1,1]){ pc(ctx,'dbp'+s,()=>rrPts(s*38-11,-30,22,60,7),'#2b2d33',{d:1,seed:s+3}); pc(ctx,'dbp2'+s,()=>rrPts(s*56-8,-22,16,44,5),'#3c3f47',{d:.8,seed:s+5}); }
}
function burger(ctx,t,x,y,s){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); jit(ctx,77,.5);
  pc(ctx,'bunb',()=>ellPts(0,70,170,52,30,0,Math.PI).concat([[-170,60]]),'#d48a3e',{d:1.4,seed:1});
  pc(ctx,'patty',()=>rrPts(-180,18,360,56,26),'#5e321e',{d:1.1,seed:2});
  pc(ctx,'cheese',()=>[[-185,12],[185,12],[170,30],[120,30],[100,62],[80,30],[-40,30],[-60,70],[-80,30],[-185,30]],'#f2c230',{d:.9,seed:3});
  pc(ctx,'tom',()=>rrPts(-160,-8,320,26,12),'#d8432f',{d:.8,seed:4});
  pc(ctx,'lett',()=>{const p=[];for(let i=0;i<=24;i++){p.push([-195+i*16.25,-18+(i%2?14:0)]);}p.push([195,6]);p.push([-195,6]);return p;},'#6fb04a',{d:.8,seed:5});
  pc(ctx,'bunt',()=>ellPts(0,-10,178,150,40,Math.PI,Math.PI*2).concat([[178,-4],[-178,-4]]),'#e0973f',{d:1.2,seed:6});
  const r=H.rng(9); for(let i=0;i<14;i++){ const a=Math.PI*1.12+r()*Math.PI*.76, rr=.45+r()*.45; ctx.save(); ctx.translate(Math.cos(a)*178*rr,-10+Math.sin(a)*150*rr); ctx.rotate(r()*3); pc(ctx,'seed',()=>ellPts(0,0,9,4.5,10),'#f6e9c8',{d:.3,tex:false}); ctx.restore(); }
  ctx.restore();
}
function bigX(ctx,t,t0,x,y,s){
  if(t<t0) return; const k=seg(t,t0,t0+.14); const sc=s*(1.7-.7*E.out(k));
  ctx.save(); ctx.translate(x,y); ctx.scale(sc,sc); jit(ctx,88,.6);
  for(const a of [.78,-.78]){ ctx.save(); ctx.rotate(a); pc(ctx,'xbar'+a,()=>rectPts(-290,-42,580,84),COL.red,{torn:true,step:6,amp:3,d:2,seed:a>0?3:4}); ctx.restore(); }
  ctx.restore();
}
function phone(ctx,w,h,scr,o={}){ // centred
  pc(ctx,'ph'+w+'x'+h,()=>rrPts(-w/2,-h/2,w,h,Math.min(w,h)*.14),'#26262e',{d:o.d!=null?o.d:1.3,seed:5});
  const m=Math.min(w,h)*.08;
  pc(ctx,'phs'+w+'x'+h,()=>rrPts(-w/2+m,-h/2+m,w-2*m,h-2*m,Math.min(w,h)*.08),o.scol||'#dff1f4',{d:.25,seed:6,edgeCol:'rgba(255,255,255,.6)'});
  if(scr){ ctx.save(); ctx.beginPath(); ctx.rect(-w/2+m,-h/2+m,w-2*m,h-2*m); ctx.clip(); scr(ctx,w-2*m,h-2*m); ctx.restore(); }
}
function smallPhone(ctx,t,show200){ // hand-local upright, phone above the hand
  ctx.save(); ctx.translate(-6,-58);
  phone(ctx,92,160,(c,w,h)=>{
    if(show200){ hand2(c,'2:00',0,-8,46,'#1f2b52'); hand2(c,'AM',0,30,22,'#c9432c'); }
    else { const off=(G.fr%6)*-9; for(let i=0;i<5;i++){ c.fillStyle=['#f2a7b0','#e6a63a','#7fb9e0','#6fb04a','#c9432c'][i]; c.fillRect(-32,-70+i*34+off,64,26); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-26,-64+i*34+off,30,5); } }
  },{d:1});
  ctx.restore();
}
function alarmClock(ctx,t,x,y,ring){
  ctx.save(); ctx.translate(x,y);
  if(ring) ctx.rotate((G.fr%2?1:-1)*.12);
  for(const s of [-1,1]){ ctx.save(); ctx.translate(s*48,-82); ctx.rotate(s*.5); pc(ctx,'bell',()=>ellPts(0,0,34,26,20,Math.PI,Math.PI*2).concat([[34,4],[-34,4]]),COL.red,{d:1,seed:s+2}); ctx.restore(); }
  for(const s of [-1,1]){ ctx.save(); ctx.translate(s*50,70); ctx.rotate(-s*.4); pc(ctx,'cleg',()=>rrPts(-7,0,14,34,5),'#2a1c16',{d:.7}); ctx.restore(); }
  pc(ctx,'cbody',()=>ellPts(0,0,84,84),COL.red,{d:1.5,seed:5});
  pc(ctx,'cface',()=>ellPts(0,0,64,64),COL.cream,{d:.5,seed:6});
  ctx.save(); ctx.rotate(-.5); pc(ctx,'chh',()=>rrPts(-4,-40,8,44,3),'#2a1c16',{d:.4,tex:false}); ctx.restore();
  ctx.save(); ctx.rotate(2.2); pc(ctx,'chm',()=>rrPts(-3,-52,6,56,3),'#2a1c16',{d:.4,tex:false}); ctx.restore();
  pin(ctx,0,0,7);
  ctx.restore();
  if(ring){ for(let i=0;i<6;i++){ const a=-Math.PI/2+(i-2.5)*.42; const rr=118+((G.fr+i)%3)*12; ctx.save(); ctx.translate(x+Math.cos(a)*rr,y-40+Math.sin(a)*rr); ctx.rotate(a+Math.PI/2); pc(ctx,'ringl',()=>rrPts(-5,-22,10,44,5),COL.navy,{d:.5}); ctx.restore(); } }
}
function sun(ctx,t,x,y,s){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.save(); ctx.rotate(Math.floor(t*6)/6*.15);
  for(let i=0;i<14;i++){ ctx.save(); ctx.rotate(i/14*Math.PI*2); pc(ctx,'sray',()=>[[-22,-200],[22,-200],[0,-290]],'#f29a3c',{d:.6,seed:i}); ctx.restore(); }
  ctx.restore();
  pc(ctx,'sun1',()=>ellPts(0,0,190,190),'#f0883a',{d:1,seed:2});
  pc(ctx,'sun2',()=>ellPts(0,0,150,150),'#f7c948',{d:.8,seed:3});
  ctx.restore();
}
function hills(ctx,y,col,seed,amp){ pc(ctx,'hill'+seed,()=>{const p=[];for(let i=0;i<=40;i++){const x=-200+i*58;p.push([x,y-amp*(.5+.5*Math.sin(i*.42+seed))-amp*.3*Math.sin(i*1.3+seed*2)]);}p.push([2120,1300]);p.push([-200,1300]);return p;},col,{torn:true,step:7,amp:2.2,seed,d:1,sy:-.4}); }
function cloud(ctx,x,y,s,id){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); jit(ctx,id,.4);
  pc(ctx,'cloud',()=>{const p=[];const b=[[-120,0,60],[-50,-40,70],[40,-30,62],[110,0,52]];for(let i=0;i<=60;i++){const a=Math.PI+i/60*Math.PI;let best=-1e9;let pt=null;}
    return ellPts(-110,0,60,46,14,Math.PI*.5,Math.PI*1.5).concat(ellPts(-50,-30,66,58,16,Math.PI,Math.PI*1.9)).concat(ellPts(40,-24,62,54,16,Math.PI*1.15,Math.PI*2)).concat(ellPts(108,4,50,42,14,Math.PI*1.5,Math.PI*2.5)); },'#fbf6ea',{torn:true,step:6,amp:1.6,d:1.2,seed:id});
  ctx.restore(); }
function couch(ctx,x,y,col,col2){ // y = seat top
  ctx.save(); ctx.translate(x,y);
  pc(ctx,'cback',()=>rrPts(-360,-230,720,250,40),col,{d:1.3,seed:1});
  for(const s of [-1,1]) pc(ctx,'ccush'+s,()=>rrPts(s>0?6:-330,-205,324,170,30),col2,{d:.8,seed:s+4});
  pc(ctx,'cseat',()=>rrPts(-340,-20,680,90,22),col2,{d:1,seed:6});
  for(const s of [-1,1]) pc(ctx,'carm'+s,()=>rrPts(s>0?300:-400,-90,100,200,40),col,{d:1.4,seed:s+8});
  pc(ctx,'cbase',()=>rectPts(-330,60,660,60),col,{d:1,seed:9});
  for(const s of [-1,1]) pc(ctx,'cfoot'+s,()=>[[s*330-14,118],[s*330+14,118],[s*330+8,150],[s*330-8,150]],'#3a2416',{d:.5});
  ctx.restore();
}
function wallCal(ctx,t,x,y,flipT){
  ctx.save(); ctx.translate(x,y); jit(ctx,41,.3);
  pc(ctx,'wcb',()=>rectPts(-170,-30,340,380),'#5b3a27',{d:1.4,seed:2});
  const page=(lbl,num,sy)=>{ ctx.save(); ctx.scale(1,sy);
    pc(ctx,'wcp',()=>rectPts(-160,-18,320,356),'#f7efdc',{d:.6,seed:3});
    pc(ctx,'wch',()=>rectPts(-160,-18,320,84),COL.red,{d:.5,seed:4});
    cutText(ctx,t,'JAN',0,26,58,COL.cream,{id:401,wob:.5});
    cutText(ctx,t,lbl,0,138,72,COL.navy,{id:402,wob:.5});
    cutText(ctx,t,num,0,258,150,num==='2'?COL.red:COL.green,{id:403,wob:.5});
    ctx.restore(); };
  const k=seg(t,flipT,flipT+.25);
  if(k<=0) page('WEEK','1',1);
  else { page('WEEK','2',1); if(k<1){ const sy=Math.cos(k*Math.PI); if(sy>0) page('WEEK','1',sy); else { ctx.save(); ctx.scale(1,sy); pc(ctx,'wcp',()=>rectPts(-160,-18,320,356),'#e9dfc6',{d:.6,seed:3}); ctx.restore(); } } }
  pin(ctx,0,-14,9);
  ctx.restore();
}
function pizzaBox(ctx,t,x,y,openT){
  ctx.save(); ctx.translate(x,y); jit(ctx,55,.4);
  const k=E.back(seg(t,openT,openT+.3));
  pc(ctx,'pzb',()=>[[-150,-30],[150,-30],[170,20],[-170,20]],'#d9b98a',{d:1.2,seed:1});
  if(k>0){ pc(ctx,'pz',()=>ellPts(0,-8,120,22,24),'#f2c230',{d:.4,seed:2}); for(let i=0;i<5;i++){ ctx.save(); ctx.translate(-80+i*40,-8+(i%2?6:-6)); pc(ctx,'pep',()=>ellPts(0,0,12,6,10),'#b8402e',{d:.2,tex:false}); ctx.restore(); } }
  ctx.save(); ctx.translate(0,-30); ctx.scale(1,lerp(-.25,-1.6,k)); pc(ctx,'pzl',()=>[[-150,0],[150,0],[140,40],[-140,40]],'#e6c999',{d:1,seed:3}); ctx.restore();
  if(k>.5) hand2(ctx,'PIZZA',0,-30-40*1.6*.5,30,'#b8402e');
  ctx.restore();
}

// ---------- shots ----------
const SHOTS=[];
function shot(a,b,f){ SHOTS.push({a,b,f}); }

// 0: the promise
const K0=[[0,{x:600,y:619,s:1.0,face:.35,lx:.7,ly:-.35,aL1:1.75,aL2:.75,hL:'open',aR1:.15,aR2:2.3,mo:'smile',br:-.2,hd:.04}],
  [.5,{aL1:2.05,aL2:1.05},'back'],[1.65,{}],[1.9,{ey:'closed',mo:'flat',br:-.5,hd:-.07,aL1:2.12,lean:-.03}],[2.5,{ey:'open',mo:'smile',hd:.04,br:-.15,lx:.9,lean:0}],[3.1,{}]];
shot(0,3.0,(ctx,t)=>{
  ctx.save(); cam(ctx,1.0+.07*E.out(seg(t,0,3)),930,520);
  bg(ctx,'kraft');
  for(let i=0;i<5;i++) star4(ctx,[1080,1690,1150,1720,1400][i],[230,280,690,640,150][i],[26,34,22,28,20][i],i%2?COL.cream:COL.mustard,Math.floor(t*4+i)*.2,500+i);
  floor(ctx,836,'#8a5a36',3);
  bigCal(ctx,t,1390,478,520,600,'JAN','1',{r:.035,id:7});
  { const q=pose(K0,t); [q.aR1,q.aR2]=ik(1,22,-118,1); puppet(ctx,q,{id:3}); }
  ctx.restore();
  caption(ctx,t,'THE PROMISE',560,138,104,{t0:1.72,from:'up'});
});
// 1: midnight, different
const K1=[[3.0,{x:960,y:640,s:.9,aL1:.3,aL2:-.2,aR1:-.3,aR2:.2,face:0,lx:0,ly:-1,mo:'O',br:.6,ey:'wide',hd:0}],[3.45,{mo:'open',hd:-.08,lx:.6}],[4.15,{lx:-.4}],
  [4.5,{aR1:-.5,aR2:2.1,hR:'fist',y:656,br:-.7,mo:'grit',ey:'mad',ly:0,lx:0,hd:.04}],[4.78,{aR1:-2.95,aR2:-.05,y:628,mo:'grin',ey:'open',br:-.45,ly:-.4},'back'],[5.9,{aR1:-2.85}]];
shot(3.0,5.85,(ctx,t)=>{
  const sh=shk(t,[[4.76,14,.4]]);
  ctx.save(); cam(ctx,1+.05*E.inOut(seg(t,3,5.85)),960,540,sh);
  bg(ctx,'night');
  const r=H.rng(4); for(let i=0;i<40;i++){ const x=r()*1920, y=r()*600; ctx.fillStyle=COL.cream; ctx.globalAlpha=.5+.5*H.hash(i+G.fr*.3); ctx.beginPath(); ctx.arc(x,y,1.5+r()*2.2,0,7); ctx.fill(); } ctx.globalAlpha=1;
  burst(ctx,t,3.08,470,300,240,COL.mustard,COL.cream,14,1);
  burst(ctx,t,3.4,1480,250,220,COL.pink,COL.cream,12,2);
  burst(ctx,t,4.76,960,300,380,COL.mustard,COL.red,18,3);
  burst(ctx,t,5.05,300,560,200,'#7fb9e0',COL.cream,12,4);
  burst(ctx,t,5.2,1660,560,210,COL.pink,COL.mustard,12,5);
  skyline(ctx,760,'#3a3570',11,true,'#e6c56a');
  skyline(ctx,850,'#272250',12,true,'#f2d27a');
  floor(ctx,838,'#1b1838',4);
  puppet(ctx,pose(K1,t),{id:5});
  if(t>4.7) confetti(ctx,t-4.7,46,7,{top:-60,h:1200});
  ctx.restore();
  caption(ctx,t,'DIFFERENT.',960,150,150,{t0:4.76,from:'drop',st:.035,col:COL.mustard});
});
// 2: gym 5 days a week
const K2=[[5.85,{x:600,y:619,s:1.0,face:.25,aL1:.1,aL2:-.15,hL:'fist',aR1:-.25,aR2:.1,mo:'grit',ey:'mad',br:-.6,lx:.5}],
  [6.15,{aL2:-2.3}],[6.45,{aL2:-.25}],[6.75,{aL2:-2.3}],[7.0,{aL2:-.3}],[7.25,{aL2:-2.45,aR1:-1.55,aR2:-1.65,hR:'fist',mo:'grin',ey:'open',br:-.3,lx:1,hd:-.05},'back'],[8.4,{aL2:-2.35}]];
shot(5.85,8.35,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.04*seg(t,5.85,8.35),900,540,shk(t,[[7.19,8,.3]]));
  bg(ctx,'teal');
  pc(ctx,'gymband',()=>rectPts(-100,250,2200,70),'#e6a63a',{d:.8,torn:true,step:6,seed:2});
  pc(ctx,'gymband2',()=>rectPts(-100,330,2200,22),COL.cream,{d:.5,torn:true,step:6,seed:3});
  // kettlebell + plates
  ctx.save(); ctx.translate(1700,770); pc(ctx,'kbh',()=>stripPts(50,60,Math.PI,Math.PI*2,18),'#2b2d33',{d:1}); pc(ctx,'kb',()=>ellPts(0,30,80,72),'#2b2d33',{d:1.3,seed:4}); ctx.restore();
  floor(ctx,836,'#3b3f45',5);
  const p=pose(K2,t);
  puppet(ctx,p,{id:7,holdLB:dumbbell});
  if(t>7.2&&t<8.2){ const k=seg(t,7.2,8.2); for(let i=0;i<3;i++){ ctx.save(); ctx.translate(p.x+(i-1)*70+(i-1)*k*120, p.y-380-k*60+k*k*300); ctx.rotate((i-1)*.5); pc(ctx,'drop',()=>[[0,-22],[12,0],[8,10],[0,14],[-8,10],[-12,0]],'#9fd3ef',{d:.6}); ctx.restore(); } }
  ctx.restore();
  caption(ctx,t,'5 DAYS',1360,360,190,{t0:7.19,from:'pop',cols:[COL.red],col:COL.cream});
  caption(ctx,t,'A WEEK',1360,590,150,{t0:7.62,from:'up'});
});
// 3: no junk food
const K3=[[8.35,{x:540,y:619,s:1.0,face:.2,aR1:-.4,aR2:.3,mo:'O',ey:'wide',br:.5,lx:1}],[8.55,{aR1:-1.45,aR2:-.1,hR:'open',lean:-.08,face:-.45,hd:-.14,ey:'closed',mo:'wavy',br:-.5},'back'],[8.85,{ey:'mad',lean:-.12}],[9.7,{}]];
shot(8.35,9.65,(ctx,t)=>{
  ctx.save(); cam(ctx,1.04,940,540,shk(t,[[8.8,16,.35]]));
  bg(ctx,'blue');
  floor(ctx,836,'#e6a63a',6);
  const bx=lerp(2300,1320,E.out(seg(t,8.35,8.6)));
  burger(ctx,t,bx,560,1.25);
  puppet(ctx,pose(K3,t),{id:9});
  bigX(ctx,t,8.8,1320,560,1);
  ctx.restore();
  caption(ctx,t,'NO JUNK FOOD',960,140,118,{t0:8.37,from:'pop',st:.025});
});
// 4: bed, phone till 2:00
const K4=[[9.65,{x:860,y:706,s:1.08,face:-.15,lx:-.6,ly:.9,ey:'tired',mo:'flat',br:.2,aR1:.3,aR2:1.64,aL1:.15,aL2:-.25,hd:.08}],[11.45,{hd:.12}],
  [11.7,{ey:'wide',lx:-.4,ly:.6,mo:'O',br:.9,bu:.5,hd:0}],[12.02,{aR1:.95,aR2:2.45,lean:.06,ey:'mad',mo:'grit',br:-.7,bu:0,lx:.4,ly:-.2}],
  [12.22,{aR1:-2.45,aR2:-.4,lean:-.04},'out'],[12.6,{ey:'happy',mo:'grin',br:-.2,aR1:-2.15,aR2:-.3}],[13.1,{}]];
const TR4=12.2;
shot(9.65,13.05,(ctx,t)=>{
  const p=pose(K4,t);
  { const w=1-seg(t,11.95,12.05); if(w>0){ const a=ik(1,128,-128,1); p.aR1=lerp(p.aR1,a[0],w); p.aR2=lerp(p.aR2,a[1],w); } }
  const zi=E.inOut(seg(t,11.5,11.68))*(1-E.inOut(seg(t,11.95,12.08)));
  const p6=pose(K4,11.6); { const a=ik(1,128,-128,1); p6.aR1=a[0]; p6.aR2=a[1]; } const hw=handWorld(p6,1);
  const z=lerp(1.02,2.1,zi), cx=lerp(930,hw[0]-5,zi), cy=lerp(540,hw[1]-60,zi);
  ctx.save(); cam(ctx,z,cx,cy,shk(t,[[12.62,8,.3]]));
  bg(ctx,'night');
  for(let i=0;i<9;i++) pc(ctx,'wstrip'+i,()=>rectPts(-60+i*240,-50,120,1200),'#243260',{d:0,seed:i,edge:false});
  // window
  ctx.save(); ctx.translate(300,320); jit(ctx,31,.3);
  pc(ctx,'winf',()=>rectPts(-170,-200,340,400),'#e9dcc0',{d:1.5,seed:1});
  pc(ctx,'wins',()=>rectPts(-150,-180,300,360),'#121a3c',{d:.4,seed:2});
  pc(ctx,'moon',()=>ellPts(40,-80,60,60),'#f6efdc',{d:.6,seed:3}); pc(ctx,'moonc',()=>ellPts(70,-100,52,52),'#121a3c',{d:0,seed:4,edge:false});
  for(let i=0;i<4;i++) star4(ctx,[-90,-40,60,-100][i],[-120,40,90,120][i],12,COL.mustard,0,600+i);
  pc(ctx,'winx',()=>rectPts(-150,-6,300,12),'#e9dcc0',{d:.6,seed:5}); pc(ctx,'winy',()=>rectPts(-6,-180,12,360),'#e9dcc0',{d:.6,seed:6});
  ctx.restore();
  // nightstand + clock
  ctx.save(); ctx.translate(1460,760); pc(ctx,'nst',()=>rectPts(-150,-60,300,340),'#6b4228',{d:1.4,seed:2}); pc(ctx,'nstd',()=>rectPts(-130,10,260,90),'#7d5233',{d:.6,seed:3}); pc(ctx,'nstk',()=>ellPts(0,55,14,14),COL.mustard,{d:.5});
  pc(ctx,'clk',()=>rrPts(-130,-200,260,140,18),'#1b1b22',{d:1.3,seed:4});
  cutText(ctx,t,'2:00',0,-130,92,'#ff5b3d',{id:404,wob:.3,d:.3});
  ctx.restore();
  // bed
  ctx.save(); ctx.translate(860,0);
  pc(ctx,'hb',()=>rrPts(-330,380,660,420,60),'#7a4a2c',{d:1.6,seed:5});
  pc(ctx,'hb2',()=>rrPts(-290,420,580,330,40),'#8d5a37',{d:.6,seed:6});
  pc(ctx,'pil',()=>rrPts(-240,600,480,110,50),COL.cream,{d:1,seed:7});
  ctx.restore();
  const holdPhone=(c,cum)=>{ if(t<TR4){ c.save(); c.rotate(-cum); smallPhone(c,t,t>11.55&&t<12.05); c.restore(); } };
  puppet(ctx,p,{id:11,holdR:holdPhone});
  ctx.save(); ctx.translate(860,0);
  pc(ctx,'blank',()=>{const pp=[];for(let i=0;i<=16;i++)pp.push([-400+i*50,690+Math.sin(i*.9)*8]);pp.push([420,1150]);pp.push([-420,1150]);return pp;},'#b8402e',{d:1.6,seed:8});
  for(let i=0;i<6;i++){ ctx.save(); ctx.translate(-300+i*120,820+(i%2)*90); ctx.rotate(.785); pc(ctx,'patch',()=>rectPts(-34,-34,68,68),i%2?COL.mustard:COL.cream,{d:.5,seed:i}); ctx.restore(); }
  pc(ctx,'fold',()=>{const pp=[];for(let i=0;i<=16;i++)pp.push([-400+i*50,686+Math.sin(i*.9)*8]);for(let i=16;i>=0;i--)pp.push([-400+i*50,730+Math.sin(i*1.3)*6]);return pp;},COL.cream,{d:.8,seed:9});
  ctx.restore();
  // night tint, then cut-out phone glow
  ctx.fillStyle='rgba(10,14,48,.30)'; ctx.fillRect(-200,-200,2400,1500);
  if(t<TR4+.05){ const h=handWorld(p,1);
    ctx.save(); ctx.translate(h[0],h[1]);
    glow(ctx,S('beam',()=>[[-40,-150],[-40,-10],[-260,-60],[-250,-230]],3,{torn:true,step:6,amp:3}),'#bfe6ff',.26);
    ctx.scale(p.s,p.s); smallPhone(ctx,t,t>11.55&&t<12.05); ctx.restore(); }
  else { const h=handWorld(pose(K4,TR4),1); const dt=t-TR4; const x=h[0]+1500*dt, y=h[1]-1400*dt+1600*dt*dt;
    ctx.save(); ctx.translate(x,y); ctx.rotate(dt*16); ctx.scale(p.s,p.s); smallPhone(ctx,t,false); ctx.restore(); }
  ctx.restore();
  caption(ctx,t,'NO MORE SCROLLING',960,130,92,{t0:9.9,st:.03,t1:11.3,back:COL.red});
  if(t>12.1) caption(ctx,t,'GOODNIGHT!',960,130,110,{t0:12.25,from:'pop',col:COL.mustard});
});
// 5: week one works
const K5=[[13.05,{x:420,y:619,s:1.0,face:.45,lx:1,ly:0,aR1:-.3,aR2:.2,mo:'smile',br:-.1}],[13.45,{aR1:-1.15,aR2:-.95,hR:'thumb'},'back'],[14.9,{y:662,aR1:-.9,aR2:-.6,lL1:.2,lR1:-.2,mo:'grin'}],
  [15.15,{y:540,aL1:2.6,aL2:.2,aR1:-2.6,aR2:-.2,hR:'fist',hL:'fist',ey:'happy',mo:'grin',lL1:.25,lR1:-.25,lL2:-.3,lR2:.3,br:-.2},'out'],[15.45,{y:619,lL1:.05,lR1:-.05,lL2:0,lR2:0},'in'],[15.9,{}]];
shot(13.05,15.83,(ctx,t)=>{
  ctx.save(); cam(ctx,1.03,960,540,shk(t,[[15.45,8,.3]]));
  bg(ctx,'mint');
  floor(ctx,836,'#b8875a',7);
  // pop-up calendar card standing up from the floor
  const k=E.back(seg(t,13.08,13.42));
  ctx.save(); ctx.translate(1240,790); ctx.scale(1,Math.max(.02,k)); jit(ctx,71,.35);
  pc(ctx,'wkb',()=>rectPts(-450,-520,900,520),'#5b3a27',{d:1.8,seed:1});
  pc(ctx,'wkp',()=>rectPts(-434,-505,868,490),'#f7efdc',{d:.6,seed:2});
  pc(ctx,'wkh',()=>rectPts(-434,-505,868,120),COL.red,{d:.6,seed:3});
  cutText(ctx,t,'WEEK 1',0,-445,90,COL.cream,{id:405,wob:.5,t0:13.2});
  const days='MTWTFSS';
  for(let i=0;i<7;i++){ const x=-372+i*124; ctx.save(); ctx.translate(x,-200); pc(ctx,'dbx',()=>rectPts(-54,-120,108,250),'#efe2c2',{d:.4,seed:i}); hand2(ctx,days[i],0,-80,52,'#3a2a20');
    const tk=13.62+i*.2; if(t>=tk){ const s=E.back(seg(t,tk,tk+.18)); ctx.translate(0,30); ctx.scale(s,s); ctx.rotate(-.1); pc(ctx,'chk',()=>[[-40,-4],[-14,22],[38,-40],[48,-28],[-14,42],[-50,8]],COL.green,{d:1,seed:i}); } ctx.restore(); }
  ctx.restore();
  puppet(ctx,pose(K5,t),{id:13});
  ctx.restore();
  caption(ctx,t,'IT WORKS!',1240,150,124,{t0:15.09,from:'pop',col:COL.mustard});
});
// 6a: up early
const K6a=[[15.83,{x:900,y:619,s:1.0,ey:'closed',mo:'O',aL1:.15,aR1:-.15,hd:.15,br:.4,face:0}],[16.12,{aL1:.55,aL2:.4,aR1:-.55,aR2:-.4,y:654,hd:.1}],
  [16.38,{aL1:2.75,aL2:.1,aR1:-2.75,aR2:-.1,y:628,ey:'happy',mo:'grin',hd:0,br:-.2,hL:'open',hR:'open'},'back'],[16.9,{aL1:2.6,aR1:-2.6,hd:-.06,lean:-.04}],[17.4,{}]];
shot(15.83,17.35,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02,960,540);
  bg(ctx,'peach');
  sun(ctx,t,1360,lerp(820,470,E.out(seg(t,15.85,16.7))),1);
  hills(ctx,700,'#9cc66a',3,90);
  hills(ctx,830,'#5f9c4c',5,40);
  alarmClock(ctx,t,330,720,t<16.35);
  puppet(ctx,pose(K6a,t),{id:15});
  ctx.restore();
  caption(ctx,t,'UP EARLY',1360,150,130,{t0:16.28,from:'up'});
});
// 6b: eating clean
const K6b=[[17.35,{x:780,y:705,s:.9,face:.2,lx:.5,ly:.4,aR1:.05,aR2:1.2,aL1:.3,aL2:-.6,mo:'smile',ey:'open',br:-.1}],
  [17.55,{aR1:0,aR2:2.8,mo:'open',ly:.2}],[17.8,{aR2:2.82,mo:'smile',ey:'happy'}],[18.0,{aR2:1.4,ey:'open',mo:'flat'}],[18.25,{aR2:2.8,mo:'open'}],[18.5,{mo:'smile',ey:'happy'}]];
shot(17.35,18.45,(ctx,t)=>{
  ctx.save(); cam(ctx,1.03,960,540);
  bg(ctx,'lime');
  const p=pose(K6b,t); if(p.mo==='smile'&&t>17.8&&(G.fr%3===0)) p.mo='flat';
  const fork=(c,cum)=>{ c.save(); c.rotate(-cum); c.rotate(-.55); pc(c,'fork',()=>rrPts(-5,-110,10,110,4),'#9aa0aa',{d:.6,tex:false}); for(let i=-1;i<=1;i++) pc(c,'tine'+i,()=>rrPts(i*8-2.5,-140,5,34,2),'#9aa0aa',{d:.4,tex:false}); c.translate(0,-140); c.rotate(.4); pc(c,'leaf',()=>ellPts(0,0,26,14),'#5fae48',{d:.6,seed:2}); c.restore(); };
  puppet(ctx,p,{id:17,holdRB:fork,noLegs:true});
  // table
  pc(ctx,'table',()=>rectPts(-100,760,2200,400),'#c9432c',{d:1.5,seed:3,torn:true});
  for(let i=0;i<12;i++) pc(ctx,'tstr'+i,()=>rectPts(-100+i*190,760,70,400),'rgba(246,239,220,.55)',{d:0,seed:i,edge:false,tex:false});
  ctx.save(); ctx.translate(1180,770);
  const r=H.rng(5); for(let i=0;i<9;i++){ ctx.save(); ctx.translate(-150+i*38,-40-r()*40); ctx.rotate((r()-.5)*1.4); pc(ctx,'lf'+(i%3),()=>ellPts(0,0,40,22),['#5fae48','#7cc55a','#3f8a3c'][i%3],{d:.6,seed:i}); ctx.restore(); }
  for(let i=0;i<3;i++){ ctx.save(); ctx.translate(-80+i*80,-50); pc(ctx,'tomc',()=>ellPts(0,0,22,22),'#d8432f',{d:.7,seed:i}); ctx.restore(); }
  pc(ctx,'bowl',()=>ellPts(0,-20,200,140,30,0,Math.PI).concat([[-200,-20]]),'#2f8a87',{d:1.4,seed:6});
  pc(ctx,'bowlr',()=>rrPts(-206,-34,412,22,10),'#3fa39f',{d:.6,seed:7});
  ctx.restore();
  ctx.restore();
  caption(ctx,t,'EATING CLEAN',960,140,118,{t0:17.37,from:'pop',st:.025});
});
// 6c: unstoppable run
shot(18.45,20.37,(ctx,t)=>{
  const z=1.02+(t>19.06?.07*E.out(seg(t,19.06,19.3)):0);
  ctx.save(); cam(ctx,z,960,540,shk(t,[[19.06,12,.4]]));
  bg(ctx,'sky');
  for(let i=0;i<4;i++){ const sp=[90,140,60,110][i]; const x=((([300,900,1500,1900][i]-t*sp*4)%2400)+2400)%2400-250; cloud(ctx,x,[180,300,120,260][i],[.9,1.1,.7,1][i],700+i); }
  hills(ctx,760,'#9cc66a',8,60);
  floor(ctx,836,'#6aa84f',9);
  for(let i=0;i<8;i++){ const x=((i*300-t*1500)%2400+2400)%2400-200; ctx.save(); ctx.translate(x,900+(i%2)*60); pc(ctx,'dash',()=>rrPts(-60,-8,120,16,8),'#8fc46f',{d:.5,seed:i}); ctx.restore(); }
  const p=walk(pose([[0,{x:900,y:610,s:.9,face:.65,fd:1,lean:.18,lx:1,ly:0,aL1:.2,aL2:-1.5,aR1:-.2,aR2:-1.5,hL:'fist',hR:'fist',mo:'grin',ey:'open',br:-.4}]],t),t*2.5,1,1);
  if(t>19.06){ p.mo='grin'; p.br=-.6; }
  for(let i=0;i<5;i++){ const k=((t*3+i*.2)%1); ctx.save(); ctx.translate(p.x-260-k*300, p.y-260+i*60); pc(ctx,'spd',()=>rrPts(-90,-6,180,12,6),COL.cream,{d:.5,seed:i}); ctx.restore(); }
  puppet(ctx,p,{id:19});
  ctx.restore();
  caption(ctx,t,'UNSTOPPABLE',960,150,132,{t0:19.06,from:'drop',st:.03,col:COL.mustard});
});
// 7: week two, it quietly falls apart
const SEAT=770;
const K7=[[20.37,{x:-160,y:640,s:.86,face:.6,fd:1,lean:.08,hd:.12,lx:.6,ly:.6,ey:'tired',mo:'frown',br:.5,aL1:.08,aR1:-.08}],[22.55,{x:1120}],
  [22.72,{face:0,fd:0,hd:.05,lean:0,lx:0,ly:.4}],[22.9,{y:SEAT+10,thl:.25,lL1:.3,lR1:-.3,lL2:-.3,lR2:.3},'in'],[23.05,{y:SEAT-8,ey:'sad'},'out'],
  [23.35,{aR1:.3,aR2:1.64,lx:-.6,ly:.9,ey:'tired',mo:'flat',hd:.1}],[26.5,{}]];
shot(20.37,26.41,(ctx,t)=>{
  ctx.save(); cam(ctx,1.0+.05*seg(t,23,26.4),980,520,shk(t,[[22.9,8,.3]]));
  bg(ctx,'dusty');
  floor(ctx,846,'#8a6446',10);
  wallCal(ctx,t,380,170,22.41);
  // poster of goals above the couch, quietly falling apart
  const fallT=[24.98,25.2,25.42], PX=1250, PY=230;
  const pk=seg(t,25.42,25.9); const prot=-E.bounce(pk)*.55;
  ctx.save(); ctx.translate(PX+190,PY-110); ctx.rotate(prot); ctx.translate(-190,110); jit(ctx,81,.3);
  pc(ctx,'post',()=>rectPts(-200,-130,400,280),COL.cream,{d:1.2,seed:3});
  hand2(ctx,'MY GOALS',0,-90,54,COL.red);
  tape(ctx,180,-125,90,.6,5); if(pk<=0) tape(ctx,-180,-125,90,-.6,6);
  ctx.restore();
  const icons=[ (c)=>{ c.scale(.7,.7); dumbbell(c); }, (c)=>{ pc(c,'ilf',()=>ellPts(0,0,40,22),'#5fae48',{d:.7,seed:4}); }, (c)=>{ pc(c,'imn',()=>ellPts(0,0,30,30),COL.navy,{d:.7}); pc(c,'imn2',()=>ellPts(14,-10,24,24),COL.cream,{d:0,edge:false}); } ];
  for(let i=0;i<3;i++){ const ft=fallT[i]; const dt=Math.max(0,t-ft); const x=PX-120+i*120, y=PY+20+dt*dt*1500, rr=dt*(i-1+.5)*3;
    if(y<900){ ctx.save(); ctx.translate(x+dt*(i-1)*60,y); ctx.rotate(rr); icons[i](ctx); ctx.restore(); } }
  // gym bag forgotten
  ctx.save(); ctx.translate(560,800); jit(ctx,83,.3); pc(ctx,'bag',()=>rrPts(-120,-70,240,110,40),'#2f8a87',{d:1.3,seed:2}); pc(ctx,'bagh',()=>stripPts(70,50,Math.PI,Math.PI*2,14),'#1f5e5c',{d:.6}); pc(ctx,'bagst',()=>rectPts(-120,-20,240,16),COL.cream,{d:.3}); ctx.restore();
  couch(ctx,1150,SEAT+6,'#8b6a7d','#a07f91');
  let p=pose(K7,t);
  if(t<22.6) p=walk(p,(t-20.37)*1.45,.75,0);
  { const w=E.inOut(seg(t,23.1,23.35)); if(w>0){ const q=ik(1,135,-120,1); p.aR1=lerp(p.aR1,q[0],w); p.aR2=lerp(p.aR2,q[1],w); } }
  const holdPhone=(c,cum)=>{ if(t>23.3){ c.save(); c.rotate(-cum); smallPhone(c,t,false); c.restore(); } };
  puppet(ctx,p,{id:21,holdR:holdPhone});
  if(t>23.3){ const h=handWorld(p,1); ctx.save(); ctx.translate(h[0],h[1]); glow(ctx,S('beam2',()=>[[-50,-90],[50,-90],[120,-300],[-190,-300]],5,{torn:true,step:6,amp:3}),'#cfeeff',.28*seg(t,23.3,23.5)); ctx.restore(); }
  if(t>22.86){ ctx.save(); ctx.translate(1150,SEAT+6); pc(ctx,'cseatF',()=>rrPts(-345,-22,690,96,26),'#a07f91',{d:1.4,seed:16}); pc(ctx,'cseam',()=>rectPts(-4,-18,8,86),'#8b6a7d',{d:.2,seed:2}); ctx.restore(); }
  pizzaBox(ctx,t,820,880,23.95);
  ctx.restore();
  caption(ctx,t,'WEEK 2',760,96,96,{t0:22.41,from:'drop',back:COL.red,t1:24.6});
  caption(ctx,t,'FALLS APART',800,96,100,{t0:24.98,from:'up',st:.05,t1:26.0});
});
// 8: not alone (apartment block, many couches)
shot(26.41,27.93,(ctx,t)=>{
  const k=E.out(seg(t,26.45,27.25));
  const z=lerp(3.3,1,k), cx=lerp(960,960,k), cy=lerp(645,600,k);
  ctx.save(); cam(ctx,z,cx,cy);
  bg(ctx,'night');
  const r=H.rng(4); ctx.fillStyle=COL.cream; for(let i=0;i<40;i++){ ctx.beginPath(); ctx.arc(r()*1920,r()*240,1.5+r()*2,0,7); ctx.fill(); }
  pc(ctx,'bld',()=>rectPts(170,230,1580,1000),'#a8443a',{d:2,seed:3});
  pc(ctx,'bldt',()=>rectPts(150,215,1620,40),'#7e2f28',{d:1,seed:4});
  for(let row=0;row<3;row++) for(let col=0;col<5;col++){ const x=380+col*290, y=415+row*230; const v=(row*5+col)%4, fr=(G.fr+row+col)%4<2?0:1;
    ctx.save(); ctx.translate(x,y); jit(ctx,900+row*5+col,.25);
    pc(ctx,'winfr',()=>rectPts(-122,-97,244,194),'#e9dcc0',{d:1.2,seed:row*5+col});
    ctx.drawImage(SH['win'+v+fr],-110,-85,220,170);
    pc(ctx,'sill',()=>rectPts(-134,92,268,18),'#e9dcc0',{d:.8,seed:col});
    ctx.restore(); }
  ctx.restore();
  caption(ctx,t,'NOT ALONE',960,120,130,{t0:26.89,from:'pop',col:COL.mustard});
});
// 9a: Strava, 31,000,000+ workouts
const K9a=[[27.93,{x:400,y:642,s:.9,face:.5,lx:1,ly:0,aR1:-.3,aR2:.1,mo:'smile',br:0}],[28.3,{aR1:-1.3,aR2:-.12,hR:'point'},'back'],[29.1,{aR1:-1.36,mo:'open'}],[29.3,{aR1:-1.3}],
  [30.3,{ey:'wide',mo:'O',br:.6,bu:.6,lx:.6,ly:-.9,lean:-.05}],[31.6,{mo:'aah',aL1:1.0,aL2:1.6,hL:'open'}],[32.4,{}]];
function fmt(n){ return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,','); }
shot(27.93,32.3,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.03*seg(t,28,32.3),960,560,shk(t,[[31.3,8,.3]]));
  bg(ctx,'blue');
  floor(ctx,836,'#d6c29a',11);
  ctx.save(); ctx.translate(1190,600); ctx.rotate(-.03); jit(ctx,91,.35);
  glow(ctx,S('phglow',()=>rrPts(-470,-280,940,560,90),6,{torn:true,step:7,amp:4}),'#fff2b0',.5);
  phone(ctx,860,470,(c,w,h)=>{
    c.save(); c.translate(0,-h/2+48); pc(c,'hdr',()=>rectPts(-w/2,-48,w,96),COL.orange,{d:.5,seed:2}); cutText(c,t,'Strava',0,0,74,COL.cream,{t0:29.17,from:'down',id:406,back:null,d:.6}); c.restore();
    const out=seg(t,31.45,31.6);
    for(let i=0;i<3;i++){ const ti=29.45+i*.2; if(t<ti) continue; const kk=E.back(seg(t,ti,ti+.2)); c.save(); c.translate(-w/2+40+i*262+(1-kk)*0, 60+(1-kk)*300+out*400); pc(c,'feed',()=>rrPts(0,-70,230,150,18),'#ffffff',{d:.6,seed:i}); pc(c,'av',()=>ellPts(40,-30,22,22),['#e6a63a','#2f8a87','#c9432c'][i],{d:.3}); c.fillStyle='#c9c2b2'; c.fillRect(74,-40,120,12); c.fillRect(20,10,180,10); c.fillRect(20,32,130,10); c.restore(); }
    if(t>31.5) cutText(c,t,'WORKOUTS',0,70,100,COL.navy,{t0:31.57,from:'up',id:407,st:.03,back:null});
  },{scol:'#f7f1e1'});
  ctx.restore();
  puppet(ctx,pose(K9a,t),{id:23});
  ctx.restore();
  if(t>=30.16){ const v=Math.round(31000000*E.out(seg(t,30.3,31.28))); const s=fmt(v);
    cutText(ctx,t,s,1640,215,150,COL.cream,{t0:30.16,st:.02,back:COL.red,align:'right',id:408,from:'pop'});
    if(t>31.28) cutText(ctx,t,'+',1735,215,150,COL.mustard,{t0:31.28,back:COL.red,id:409,from:'pop'}); }
});
// 9b: the January activity line drops hard on one day
const CH=(()=>{ const r=H.rng(21); const pre=[],post=[]; for(let i=0;i<31;i++){ const v=-150+(r()-.5)*40-Math.sin(i*.6)*12+i*1.2; pre.push(v); post.push(i<=11?v:(i===12?190:70+(r()-.5)*40)); } return {pre,post,D:11}; })();
const K9b=[[32.3,{x:1650,y:650,s:.85,face:-.5,lx:-1,ly:0,aL1:1.25,aL2:.15,hL:'fist',mo:'smile',br:0}],[33.4,{aL1:1.15}],[34.6,{aL1:1.1,lean:0}],
  [34.82,{ey:'wide',mo:'aah',br:.9,bu:1,lean:.08,x:1680,aL1:1.5,aL2:.5},'back'],[35.4,{mo:'O'}],[36.4,{}]];
shot(32.3,36.32,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.04*seg(t,32.3,36.3),900,540,shk(t,[[34.79,12,.4],[35.37,8,.3]]));
  bg(ctx,'teal');
  floor(ctx,846,'#25615f',12);
  for(const s of [-1,1]){ ctx.save(); ctx.translate(800+s*420,800); ctx.rotate(s*.12); pc(ctx,'easl',()=>rectPts(-14,-200,28,300),'#7a4a2c',{d:1}); ctx.restore(); }
  ctx.save(); ctx.translate(800,500); jit(ctx,95,.3);
  pc(ctx,'board',()=>rectPts(-640,-330,1280,660),COL.cream,{d:1.8,seed:2});
  ctx.strokeStyle='rgba(60,50,40,.18)'; ctx.lineWidth=2; for(let i=0;i<6;i++){ ctx.beginPath(); ctx.moveTo(-560,-250+i*80); ctx.lineTo(560,-250+i*80); ctx.stroke(); }
  hand2(ctx,'activity',-470,-280,48,'#5a4a3a');
  pc(ctx,'axis',()=>rectPts(-570,215,1140,10),'#3a2a20',{d:.4});
  cutText(ctx,t,'JANUARY',0,272,72,COL.red,{t0:32.4,id:410,back:null,from:'up',st:.03});
  const xs=i=>-540+i*36;
  const kd=t<34.79?0:E.bounce(seg(t,34.79,35.25));
  const pts=CH.pre.map((v,i)=>[xs(i), lerp(v,CH.post[i],i>CH.D?kd:0)]);
  const laid=Math.floor(lerp(0,30,seg(t,32.55,34.5)));
  for(let i=0;i<laid;i++){ const a=pts[i], b=pts[i+1]; const L=Math.hypot(b[0]-a[0],b[1]-a[1]), an=Math.atan2(b[1]-a[1],b[0]-a[0]);
    ctx.save(); ctx.translate(a[0],a[1]); ctx.rotate(an); ctx.scale(L/100,1); pc(ctx,'seg',()=>rrPts(-4,-7,108,14,6),i>CH.D?COL.red:COL.orange,{d:.9,seed:i}); ctx.restore(); }
  for(let i=0;i<=laid;i+=1) pin(ctx,pts[i][0],pts[i][1],i===CH.D?9:5.5);
  if(t>=35.37){ const kk=E.bounce(seg(t,35.37,35.6)); const fp=pts[12]; ctx.save(); ctx.translate(fp[0],fp[1]-(1-kk)*400); pc(ctx,'flagp',()=>rectPts(-3,-130,6,130),'#3a2a20',{d:.6}); pc(ctx,'flag',()=>[[3,-130],[90,-108],[3,-84]],COL.red,{d:.8}); ctx.restore(); }
  ctx.restore();
  const p=pose(K9b,t);
  const stick=(c,cum)=>{ pc(c,'stick',()=>rrPts(-4,0,8,250,4),'#8d5a37',{d:.7}); pc(c,'stip',()=>rrPts(-5,230,10,24,4),COL.red,{d:.4}); };
  puppet(ctx,p,{id:25,holdLB:stick});
  ctx.restore();
  caption(ctx,t,'ONE DAY',900,110,104,{t0:32.8,from:'pop',back:COL.red});
});
// 10: QUITTER'S DAY (paper theatre)
const K10=[[36.32,{x:1640,y:690,s:.74,face:-.6,lx:-1,ly:-.3,mo:'smile',br:.2,aL1:.2,aR1:-.2}],[37.0,{mo:'O',ey:'wide'}],
  [37.2,{lean:.16,aL1:2.4,aL2:.6,aR1:-2.3,aR2:-.6,hL:'open',hR:'open',ey:'wide',mo:'aah',br:1,bu:1,x:1680},'back'],[37.6,{}],[37.75,{y:640},'out'],[37.9,{y:690},'in'],[38.5,{}]];
shot(36.32,38.38,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.04*E.out(seg(t,37.1,38.3)),960,540,shk(t,[[37.14,18,.4],[37.68,24,.45]]));
  bg(ctx,'red');
  ctx.save(); ctx.translate(900,520); ctx.rotate(Math.floor(t*6)/6*.12);
  for(let i=0;i<16;i++){ ctx.save(); ctx.rotate(i/16*Math.PI*2); pc(ctx,'wedge',()=>[[0,0],[-240,-1400],[240,-1400]],'#a92f22',{d:.4,seed:i,edge:false}); ctx.restore(); }
  ctx.restore();
  floor(ctx,880,'#5b2a1f',13);
  puppet(ctx,pose(K10,t),{id:27});
  if(t>37.14) for(let i=0;i<12;i++){ const dt=t-37.14, a=i/12*Math.PI*2; ctx.save(); ctx.translate(880+Math.cos(a)*(300+dt*700), 380+Math.sin(a)*(160+dt*400)+dt*dt*800); ctx.rotate(dt*6+i); pc(ctx,'bit'+(i%3),()=>rectPts(-10,-6,20,12),CONF[i%6],{d:.5}); ctx.restore(); }
  // curtains + valance
  const ck=E.inOut(seg(t,36.5,37.0));
  for(const s of [-1,1]){ ctx.save(); ctx.translate(960+s*(480+ck*620),540); jit(ctx,960+s,.3);
    pc(ctx,'curt'+s,()=>{const p=[];for(let i=0;i<=10;i++)p.push([-490+i*98,-600+(i%2)*10]);p.push([490,600]);for(let i=10;i>=0;i--)p.push([-490+i*98,640+(i%2?14:0)]);return p;},'#7d1d22',{d:2,seed:s+3});
    for(let i=0;i<5;i++) pc(ctx,'fold'+s+i,()=>rectPts(-430+i*190,-600,24,1240),'#651519',{d:0,seed:i,edge:false});
    ctx.restore(); }
  pc(ctx,'val',()=>{const p=[[-100,-50],[2020,-50],[2020,60]];for(let i=20;i>=0;i--){p.push([i*96,60+(i%2?0:34)]);}return p;},COL.mustard,{d:1.6,seed:5});
  ctx.restore();
  caption(ctx,t,"QUITTER'S",860,350,180,{t0:37.14,from:'drop',st:.035});
  caption(ctx,t,'DAY',860,640,300,{t0:37.68,from:'drop',st:.05,col:COL.mustard});
});
// 11: mid-January, year after year
const K11=[[38.38,{x:1560,y:650,s:.88,face:-.55,lx:-1,ly:.1,aL1:1.35,aL2:.25,hL:'fist',mo:'smile',br:-.1}],[39.9,{aL1:1.42,aL2:.2}],[40.1,{aL1:1.33,mo:'grin'},'back'],
  [41.3,{hd:.08}],[41.6,{hd:-.06}],[41.9,{hd:.08}],[42.2,{hd:-.04,mo:'smirk',ey:'happy'}],[42.9,{}]];
function janPage(ctx,t,year,ring,rk){
  pc(ctx,'jpb',()=>rectPts(-440,-350,880,700),'#f7efdc',{d:1.3,seed:year});
  pc(ctx,'jph',()=>rectPts(-440,-350,880,130),COL.red,{d:.6,seed:year+1});
  cutText(ctx,t,'JANUARY',-40,-285,84,COL.cream,{id:411,wob:.5,back:null});
  if(year) { ctx.save(); ctx.translate(345,-285); ctx.rotate(.08); pc(ctx,'ytag',()=>rrPts(-80,-36,160,72,10),COL.mustard,{d:.8,seed:year}); hand2(ctx,String(year),0,2,54,COL.navy); ctx.restore(); }
  ctx.font=`40px ${HAND}`; ctx.fillStyle='#3a2a20'; ctx.textAlign='center'; ctx.textBaseline='middle';
  for(let d=1;d<=31;d++){ const i=d+1, c=i%7, r=Math.floor(i/7); const x=-375+c*125, y=-160+r*100; ctx.strokeStyle='rgba(60,40,20,.15)'; ctx.strokeRect(x-60,y-48,120,96); ctx.fillText(String(d),x-30,y-20); }
  if(ring>0){ ctx.save(); ctx.translate(-375+2*125-28,-160+2*100-18); ctx.scale(ring,ring); ctx.rotate(-.15); pc(ctx,'ringc',()=>stripPts(64,48,0,Math.PI*2*1.04,12,40),COL.red,{d:1,torn:true,step:5,amp:1.6,seed:7}); ctx.restore(); }
}
shot(38.38,42.83,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.05*seg(t,38.4,42.8),900,560,shk(t,[[39.93,8,.3]]));
  bg(ctx,'kraft');
  const years=[2019,2020,2021,2022,2023,2024]; const T0=41.15;
  let top=0; for(let i=1;i<years.length;i++) if(t>=T0+(i-1)*.2) top=i;
  const rk=E.back(seg(t,39.93,40.13));
  for(let i=Math.max(0,top-2);i<=top;i++){ const ti=T0+(i-1)*.2; const k=i===0?1:E.out(seg(t,ti,ti+.16));
    ctx.save(); ctx.translate(760+(1-k)*1400+(i-top)*-8, 590+(i-top)*-6); ctx.rotate((H.hash(i*3.3)-.5)*.06+(1-k)*.5); jit(ctx,1100+i,.3);
    janPage(ctx,t,years[i],i===0?rk:1,1); ctx.restore(); }
  const p=pose(K11,t);
  const stick=(c,cum)=>{ pc(c,'stick',()=>rrPts(-4,0,8,250,4),'#8d5a37',{d:.7}); pc(c,'stip',()=>rrPts(-5,230,10,24,4),COL.red,{d:.4}); };
  puppet(ctx,p,{id:29,holdLB:stick});
  ctx.restore();
  caption(ctx,t,'MID-JANUARY',760,110,112,{t0:39.93,from:'up',st:.03,col:COL.mustard});
  if(t>41.1) caption(ctx,t,'EVERY YEAR',1590,112,74,{t0:41.15,from:'pop',back:COL.red,st:.03});
});
// 12: why?
const K12=[[42.83,{x:860,y:619,s:1.0,face:.3,lx:.6,ly:-.8,aL1:.4,aL2:.3,aR1:-.6,aR2:1.5,mo:'flat',br:.6,hd:-.12}],[43.1,{aL1:2.4,aL2:1.45,hL:'mitt',mo:'wavy',br:.8},'back'],[44.95,{}]];
shot(42.83,44.9,(ctx,t)=>{
  ctx.save(); cam(ctx,1.02+.06*seg(t,42.83,44.9),960,540);
  bg(ctx,'purple');
  floor(ctx,836,'#3e3160',14);
  const p=pose(K12,t); if(t>43.1) p.aL2+=((G.fr%2)?.12:-.08);
  puppet(ctx,p,{id:31});
  const qs=[[1180,330,240,43.42,-.15],[1560,250,170,43.9,.2],[620,230,140,44.2,-.25]];
  for(const [x,y,px,t0,r] of qs){ if(t<t0) continue; ctx.save(); ctx.translate(x,y+Math.sin(t*3+x)*10); ctx.rotate(r+Math.sin(t*2+x)*.08); cutText(ctx,t,'?',0,0,px,COL.mustard,{t0,from:'pop',back:COL.navy,id:x}); ctx.restore(); }
  ctx.restore();
  caption(ctx,t,'WHY?',1420,560,190,{t0:42.99,from:'pop',col:COL.cream,back:COL.red});
});
// 13: start strong, quit on schedule
function rocketAt(t){
  if(t<45.75) return [520,760,0];
  if(t<46.99){ const k=E.out(seg(t,45.75,46.9)); return [lerp(520,760,k),lerp(760,330,k),lerp(0,.3,k)]; }
  const k=seg(t,46.99,47.75); return [760+k*360, 330-Math.sin(k*Math.PI*.5)*-0+k*k*1100-k*120, lerp(.3,2.7,E.in(k))];
}
shot(44.9,49.72,(ctx,t)=>{
  ctx.save(); cam(ctx,1.0,960,540,shk(t,[[45.49,8,.6],[47.72,20,.45]]));
  bg(ctx,'sky');
  cloud(ctx,300,200,.9,801); cloud(ctx,1100,140,.7,802);
  // clock of the schedule
  ctx.save(); ctx.translate(1470,470); jit(ctx,131,.3);
  pc(ctx,'bclk',()=>ellPts(0,0,270,270),COL.red,{d:2,seed:2});
  pc(ctx,'bclf',()=>ellPts(0,0,232,232),COL.cream,{d:.6,seed:3});
  pc(ctx,'qwedge',()=>{const p=[[0,0]];for(let i=0;i<=8;i++){const a=-Math.PI/2+Math.PI/6*1.0+i/8*Math.PI/6;p.push([Math.cos(a)*226,Math.sin(a)*226]);}return p;},'#e9867a',{d:.3,seed:4});
  for(let i=0;i<12;i++){ ctx.save(); ctx.rotate(i/12*Math.PI*2); pc(ctx,'tick',()=>rectPts(-5,-222,10,34),'#2a1c16',{d:.4}); ctx.restore(); }
  hand2(ctx,'QUIT',118,-150,44,COL.red,.5);
  const ha=lerp(-.6,Math.PI/6*1.5,E.back(seg(t,47.86,48.1)))+Math.floor((t-44.9)*2)*.0;
  const ma=Math.floor((t-44.9)*2)/2*1.5;
  ctx.save(); ctx.rotate(ma); pc(ctx,'bmh',()=>rrPts(-7,-200,14,210,6),'#2a1c16',{d:.8}); ctx.restore();
  ctx.save(); ctx.rotate(ha); pc(ctx,'bhh',()=>rrPts(-10,-140,20,150,8),COL.navy,{d:.9}); ctx.restore();
  pin(ctx,0,0,14);
  ctx.restore();
  floor(ctx,880,'#6aa84f',15);
  // launch pad
  pc(ctx,'pad',()=>rrPts(400,820,240,40,10),'#55585f',{d:1});
  const [rx,ry,ra]=rocketAt(t);
  const quit=t>=46.99, airborne=t>=45.6;
  const P13=[[44.9,{x:0,y:0,s:.72,face:.4,lx:1,ly:-.4,aL1:.3,aR1:-1.2,aR2:-.5,hR:'fist',mo:'smile',br:-.3}],[45.49,{aL1:2.7,aL2:.2,hL:'fist',mo:'grin',br:-.6,ey:'open'},'back'],[46.99,{}],[47.1,{ey:'wide',mo:'aah',br:1,bu:1,aL1:2.9,aL2:-.4,hL:'open'}]];
  if(t<47.8){ ctx.save(); ctx.translate(rx,ry); ctx.rotate(ra);
    // flame (replacement every frame)
    if(airborne&&!quit||(t>45.49&&t<45.75)){ const L=110+H.hash(G.fr)*80; ctx.save(); ctx.translate(0,120); ctx.scale(1,L/100); pc(ctx,'fl1',()=>[[-36,0],[36,0],[0,100]],COL.orange,{d:.4,seed:G.fr%3}); ctx.scale(.6,.7); pc(ctx,'fl2',()=>[[-36,0],[36,0],[0,100]],'#f7c948',{d:.2,seed:1}); ctx.restore(); }
    if(quit&&t<47.5){ for(let i=0;i<4;i++){ const dt=t-46.99; ctx.save(); ctx.translate((i-1.5)*30, 140+dt*200*i); const s=.5+dt*1.5; ctx.scale(s,s); pc(ctx,'puff',()=>ellPts(0,0,30,26),'#e9e3d6',{d:.6,seed:i}); ctx.restore(); } }
    for(const s of [-1,1]) pc(ctx,'fin'+s,()=>[[s*40,40],[s*90,120],[s*40,110]],COL.red,{d:1,seed:s+3});
    const pp=pose(P13,t); pp.x=-10; pp.y=-40;
    puppet(ctx,pp,{id:33,noLegs:true});
    pc(ctx,'rbody',()=>rrPts(-44,-90,88,210,44),'#f3ead6',{d:1.4,seed:5});
    pc(ctx,'rnose',()=>[[-40,-70],[40,-70],[0,-170]],COL.red,{d:1,seed:6});
    pc(ctx,'rwin',()=>ellPts(0,10,22,22),'#7fb9e0',{d:.6}); pin(ctx,0,10,6);
    pc(ctx,'rband',()=>rectPts(-44,70,88,18),COL.red,{d:.4});
    ctx.restore(); }
  if(t>47.7){ // crash: puff, then he pops back up dizzy
    const dt=t-47.72; for(let i=0;i<5;i++){ ctx.save(); ctx.translate(1060+(i-2)*70, 880-Math.min(dt,.6)*80*(1+i%2)); const s=Math.max(0,1.2-dt*.5); ctx.scale(s,s); pc(ctx,'puffb',()=>ellPts(0,0,60,48),'#efe8da',{d:1,seed:i}); ctx.restore(); }
    const P2=[[47.7,{x:1000,y:1100,s:.9,face:.2,ey:'closed',mo:'wavy',br:.8,aL1:.5,aR1:-.5,lx:0,ly:0}],[48.4,{y:900},'back'],[49.0,{ey:'open',lx:.8,ly:-.6,mo:'flat',hd:.15}],[49.8,{}]];
    const pp=pose(P2,t); puppet(ctx,pp,{id:34});
    if(t>48.3) for(let i=0;i<4;i++){ const a=t*5+i*Math.PI/2; star4(ctx,pp.x+Math.cos(a)*110, pp.y-430+Math.sin(a)*24,18,COL.mustard,a,1300+i); }
  }
  ctx.restore();
  caption(ctx,t,'START STRONG',740,120,116,{t0:45.49,from:'up',st:.03,t1:46.85});
  caption(ctx,t,'...THEN QUIT',740,120,116,{t0:46.99,from:'drop',st:.03,t1:47.5,back:COL.red});
  caption(ctx,t,'PREDICTABLE.',740,120,118,{t0:47.86,from:'pop',st:.03,col:COL.mustard});
});
// 14: not lazy (stamp torn in half)
const K14=[[49.72,{x:540,y:619,s:1.0,face:.3,lx:.8,ly:.3,ey:'sad',mo:'frown',br:.6,hd:.12,aL1:.05,aR1:-.05}],[50.2,{ey:'closed',lean:-.05,hd:.2}],[50.5,{}],
  [51.0,{ey:'wide',mo:'grin',br:-.2,bu:.6,hd:0,lean:0,aL1:1.4,aL2:-.8,aR1:-1.4,aR2:.8,hL:'open',hR:'open'},'back'],[51.6,{}]];
function lazyCard(ctx,t){
  pc(ctx,'lzb',()=>rectPts(-400,-170,800,340),COL.cream,{d:2,seed:3});
  ctx.strokeStyle=COL.red; ctx.lineWidth=18; ctx.strokeRect(-370,-140,740,280);
  cutText(ctx,t,'LAZY',0,10,210,COL.red,{t0:-9,id:412,back:null,wob:.6,d:.6});
}
const TEAR=(()=>{const r=H.rng(5);const p=[];for(let i=0;i<=20;i++)p.push([(r()-.5)*36+Math.sin(i)*8,-180+i*18]);return p;})();
shot(49.72,51.52,(ctx,t)=>{
  ctx.save(); cam(ctx,1.03,960,540,shk(t,[[50.2,18,.35]]));
  bg(ctx,'kraft');
  floor(ctx,836,'#8a5a36',16);
  puppet(ctx,pose(K14,t),{id:35});
  if(t>=50.2){ const k=seg(t,50.2,50.32), sc=lerp(2.2,1,E.out(k));
    ctx.save(); ctx.translate(1240,450); ctx.rotate(-.12); ctx.scale(sc,sc);
    const rt=50.98; const dt=Math.max(0,t-rt);
    if(dt<=0){ jit(ctx,141,.4); lazyCard(ctx,t); }
    else for(const s of [-1,1]){ ctx.save(); ctx.translate(s*(dt*500), dt*dt*1600); ctx.rotate(s*dt*1.6);
      const half=new Path2D(); const pts=s<0?[[-420,-190]].concat(TEAR).concat([[-420,190]]):[[420,-190]].concat(TEAR).concat([[420,190]]);
      half.moveTo(pts[0][0],pts[0][1]); for(const q of pts) half.lineTo(q[0],q[1]); half.closePath();
      ctx.save(); ctx.clip(half); lazyCard(ctx,t); ctx.restore();
      ctx.save(); ctx.strokeStyle='#fffaf0'; ctx.lineWidth=7; ctx.lineJoin='round'; ctx.beginPath(); TEAR.forEach((q,i)=>i?ctx.lineTo(q[0]+s*2,q[1]):ctx.moveTo(q[0]+s*2,q[1])); ctx.stroke(); ctx.restore();
      ctx.restore(); }
    ctx.restore(); }
  ctx.restore();
  caption(ctx,t,'NOT',1240,150,140,{t0:49.97,from:'pop',col:COL.mustard});
});
// 15: two forces in your brain
function brain(ctx,t,gl,gr){
  const cl=(a,b,k)=>{const pa=[parseInt(a.slice(1,3),16),parseInt(a.slice(3,5),16),parseInt(a.slice(5,7),16)],pb=[parseInt(b.slice(1,3),16),parseInt(b.slice(3,5),16),parseInt(b.slice(5,7),16)];return 'rgb('+pa.map((v,i)=>Math.round(v+(pb[i]-v)*k)).join(',')+')';};
  for(const s of [-1,1]){ const col=cl('#f2a2b4',s<0?'#7cc576':'#e2574a',s<0?gl:gr);
    ctx.save(); ctx.scale(-s,1);
    pc(ctx,'brh',()=>{const p=[];for(let i=0;i<=34;i++){const a=Math.PI/2+Math.PI*i/34, r=1+.06*Math.sin(i*1.7);p.push([-5+Math.cos(a)*104*r,Math.sin(a)*80*r]);}return p;},col,{d:1.2,seed:7});
    for(let i=0;i<4;i++){ ctx.save(); ctx.translate(-30-i*16,-50+i*32); ctx.rotate(.4+i*.3); pc(ctx,'fold'+i,()=>stripPts(30,16,0,Math.PI*1.2,6,12),'rgba(150,60,80,.45)',{d:0,tex:false,edge:false}); ctx.restore(); }
    ctx.restore(); }
}
const K15=[[51.52,{x:960,y:700,s:.9,face:0,lx:0,ly:-.9,mo:'flat',br:.3,aL1:.15,aR1:-.15}],[53.3,{}],[53.5,{lid:1.25,ey:'wide',mo:'O',bu:.6},'back'],
  [54.05,{lid:1.15,ey:'open',mo:'smile',ly:-.6,bu:0}],[54.6,{aL1:1.35,aL2:.1,aR1:-1.35,aR2:-.1,hL:'fist',hR:'fist',lx:-.5,ly:0,mo:'grit',br:-.4},'back'],
  [55.18,{x:800,lean:-.2,lx:-1,face:-.3},'back'],[56.6,{x:840,lean:-.12}],[56.97,{x:1110,lean:.22,lx:1,face:.3,ey:'wide',mo:'aah',br:.8},'back'],[57.9,{}]];
shot(51.52,57.83,(ctx,t)=>{
  const k=E.inOut(seg(t,53.9,54.5));
  const z=lerp(1.75,1.0,k), cy=lerp(400,540,k);
  ctx.save(); cam(ctx,z,960,cy,shk(t,[[55.18,10,.3],[56.97,14,.35]]));
  bg(ctx,'pink');
  floor(ctx,880,'#c97b88',17);
  const p=pose(K15,t);
  const bk=E.back(seg(t,53.5,53.85));
  const gl=E.out(seg(t,54.04,54.4)), gr=E.out(seg(t,55.83,56.2));
  const headBack=(c)=>{ if(bk<=0) return; c.save(); c.translate(0,lerp(-100,-262,bk)); c.rotate(-p.hd); brain(c,t,gl,gr); c.restore(); };
  // force cards + ropes
  if(t>54.1){ const ck=E.back(seg(t,54.1,54.45));
    const cards=[[-1,250,COL.green,'START',55.18],[1,1670,COL.red,'QUIT',56.97]];
    for(const [s,x,col,lbl,tug] of cards){ const tugk=t>tug?Math.sin(seg(t,tug,tug+.4)*Math.PI)*-s*40:0;
      const h=handWorld(p,s);
      const cx=x+tugk+(1-ck)*s*600, cy=470;
      // rope
      ctx.save(); const dx=h[0]-cx, dy=h[1]-cy, L=Math.hypot(dx,dy), an=Math.atan2(dy,dx); ctx.translate(cx,cy); ctx.rotate(an);
      for(let i=0;i<Math.ceil(L/26);i++){ ctx.save(); ctx.translate(i*26+13,0); ctx.rotate(.5); pc(ctx,'rope',()=>ellPts(0,0,16,6,10),i%2?'#c9a26a':'#b38a52',{d:.6,seed:i%4}); ctx.restore(); }
      ctx.restore();
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(s*.06+Math.sin(t*4)*.02); jit(ctx,1500+s,.5);
      pc(ctx,'fcard'+s,()=>rrPts(-190,-110,380,220,26),col,{d:2,seed:s+5});
      pc(ctx,'fcard2'+s,()=>rrPts(-170,-90,340,180,18),s<0?'#5fb35a':'#e0675a',{d:.5,seed:s+6});
      cutText(ctx,t,lbl,0,0,96,COL.cream,{t0:54.15,id:1600+s*20,from:'pop',back:null});
      ctx.restore(); }
  }
  puppet(ctx,p,{id:37,headBack});
  ctx.restore();
  caption(ctx,t,'TWO FORCES',960,110,118,{t0:52.49,from:'up',st:.035,t1:54.0,col:COL.mustard});
});
// 16-17: harness both, then push in on START
function lever(ctx,t,x,y,ang,col,lbl,lit){
  ctx.save(); ctx.translate(x,y);
  ctx.save(); ctx.rotate(ang); pc(ctx,'lrod',()=>rrPts(-10,-170,20,180,8),'#9aa0aa',{d:1,tex:false}); ctx.translate(0,-170); pc(ctx,'lknob',()=>ellPts(0,0,40,40),col,{d:1.3,seed:3}); ctx.restore();
  pc(ctx,'lbase',()=>ellPts(0,0,46,22),'#3a3d44',{d:.8});
  ctx.translate(0,120); pc(ctx,'lplate',()=>rrPts(-150,-46,300,92,12),col,{d:.8,seed:4});
  cutText(ctx,t,lbl,0,2,76,COL.cream,{id:1700+x,back:null,d:.6,wob:.4});
  const bx=lbl==='START'?-195:195;
  pc(ctx,'bulb0',()=>ellPts(bx,0,26,26),lit>.02?(col===COL.green?'#9af07e':'#ff8a70'):'#4a4d55',{d:.8,seed:5});
  if(lit>.02){ ctx.save(); ctx.translate(bx,0); ctx.scale(lit,lit); glow(ctx,S('bulbg',()=>ellPts(0,0,70,70),9,{torn:true,step:6,amp:3}),col===COL.green?'#c8ffb0':'#ffc0b0',.45); ctx.restore(); }
  ctx.restore();
}
const K16=[[57.83,{x:960,y:640,s:.9,face:0,lx:0,ly:.4,mo:'smile',br:-.2,aL1:.3,aR1:-.3}],[58.6,{mo:'smirk',ly:.3}],[59.5,{}],[59.92,{y:652,lean:0,mo:'grit',br:-.6,ey:'mad'},'back'],[60.3,{}],
  [60.85,{ey:'happy',mo:'grin',br:-.3,y:636},'back'],[62.35,{face:-.35,lx:-1,ly:-.3,ey:'open',bu:.5}],[62.63,{mo:'grin',br:-.5},'back'],[65.5,{}]];
shot(57.83,65.41,(ctx,t)=>{
  const pk=E.inOut(seg(t,62.4,64.3));
  const z=lerp(1.02,1.55,pk), cx=lerp(960,760,pk), cy=lerp(540,430,pk);
  ctx.save(); cam(ctx,z,cx,cy,shk(t,[[59.92,8,.3],[62.63,10,.35]]));
  bg(ctx,'navyb');
  for(let i=0;i<7;i++) star4(ctx,160+i*270,120+(i%3)*70,16,COL.mustard,Math.floor(t*3+i)*.3,1400+i);
  const p=pose(K16,t);
  const pull=E.back(seg(t,59.92,60.15));
  const la=lerp(-.25,.35,pull), ra=lerp(.25,-.35,pull);
  const LX=760, RX=1160, LY=780;
  const knob=(x,a)=>[x+Math.sin(a)*170, LY-Math.cos(a)*170];
  const grab=E.inOut(seg(t,58.1,58.5));
  const kl=knob(LX,la), kr=knob(RX,ra);
  // START sign pops up behind the left lever
  if(t>62.6){ const sk=E.back(seg(t,62.63,62.95)); ctx.save(); ctx.translate(560,560); ctx.scale(1,Math.max(.02,sk)); ctx.rotate(-.05);
    if(t>64.25){ const bk=E.out(seg(t,64.25,64.6)); ctx.save(); ctx.translate(0,-200); ctx.rotate(Math.floor(t*6)*.05); for(let i=0;i<14;i++){ ctx.save(); ctx.rotate(i/14*Math.PI*2); ctx.scale(bk,bk); pc(ctx,'sray2',()=>[[-30,-230],[30,-230],[0,-420]],i%2?COL.mustard:COL.cream,{d:.8,seed:i}); ctx.restore(); } ctx.restore(); }
    pc(ctx,'ssign',()=>rrPts(-260,-330,520,230,30),COL.green,{d:2,seed:2}); pc(ctx,'spost',()=>rectPts(-16,-100,32,130),'#7a4a2c',{d:1});
    cutText(ctx,t,'START',0,-215,130,COL.cream,{t0:62.7,id:1801,from:'up',back:null,st:.04}); ctx.restore(); }
  // control panel
  const hold=(side,k)=>{ const tgt=side<0?kl:kr; const rest=handWorld(pose(K16,57.83),side); return [lerp(rest[0],tgt[0],grab),lerp(rest[1],tgt[1],grab)]; };
  let q=Object.assign({},p);
  const hl=hold(-1), hr=hold(1);
  [q.aL1,q.aL2]=ikW(q,-1,hl[0],hl[1],-1); [q.aR1,q.aR2]=ikW(q,1,hr[0],hr[1],1);
  q.hL=grab>.5?'fist':'mitt'; q.hR=grab>.5?'fist':'mitt';
  if(t>62.5){ // let go of START lever and point at the sign
    const pt=E.back(seg(t,62.5,62.8)); q.aL1=lerp(q.aL1,2.25,pt); q.aL2=lerp(q.aL2,.25,pt); q.hL='point'; }
  puppet(ctx,q,{id:39,headBack:(c)=>{ c.save(); c.translate(0,-262); c.scale(.8,.8); brain(c,t,1,1); c.restore(); }});
  const lit=E.back(seg(t,60.85,61.1));
  pc(ctx,'panel',()=>rrPts(420,760,1080,420,30),'#e6a63a',{d:2,seed:3});
  pc(ctx,'panel2',()=>rrPts(450,790,1020,380,20),'#d39431',{d:.4,seed:4});
  lever(ctx,t,LX,LY,la,COL.green,'START',lit);
  lever(ctx,t,RX,LY,ra,COL.red,'QUIT',lit);
  // gauge
  ctx.save(); ctx.translate(960,1010); pc(ctx,'gauge',()=>ellPts(0,0,70,70),COL.cream,{d:1}); ctx.rotate(lerp(-1.2,1.2,lit)+(G.fr%2?.03:-.03)*lit); pc(ctx,'needle',()=>[[-5,0],[5,0],[0,-58]],COL.red,{d:.5}); ctx.restore(); pin(ctx,960,1010,8);
  ctx.restore();
  caption(ctx,t,'USE BOTH',960,110,124,{t0:59.92,from:'pop',col:COL.mustard,t1:62.2});
});

// ---------- transitions: paper sheets in front of the lens ----------
const TRANS=[[3.0,'slide',COL.red,COL.mustard],[5.85,'drop',COL.mustard,COL.cream],[8.35,'slide',COL.teal,COL.cream],[9.65,'flip',COL.navy],[13.05,'slide',COL.mustard,COL.red],
  [15.83,'drop',COL.pink,COL.cream],[17.35,'slide','#6fb04a',COL.cream],[18.45,'slide','#86c4e3',COL.cream],[20.37,'flip',COL.purple],[26.41,'drop',COL.navy,COL.mustard],
  [27.93,'slide',COL.orange,COL.cream],[32.3,'slide',COL.teal,COL.mustard],[36.32,'flip','#7d1d22'],[38.38,'slide',COL.cream,COL.red],[42.83,'drop',COL.purple,COL.mustard],
  [44.9,'slide','#86c4e3',COL.cream],[49.72,'flip',COL.kraft],[51.52,'slide',COL.pink,COL.red],[57.83,'drop',COL.teal,COL.mustard]];
function transitions(ctx,t){
  for(const [T,type,c1,c2] of TRANS){
    const d=.24; if(t<T-d||t>T+d) continue;
    const k=seg(t,T-d,T+d);
    G.zm=1;
    if(type==='slide'||type==='drop'){
      const e=E.inOut(k);
      ctx.save();
      if(type==='slide'){ const x=lerp(1960,-2480,e); ctx.translate(x,0); if(c2){ ctx.save(); ctx.translate(-90,0); pc(ctx,'trA',()=>rectPts(0,-80,2400,1240),c2,{torn:true,step:6,amp:3.5,d:2.5,seed:3}); ctx.restore(); } ctx.translate(30,0); pc(ctx,'trB',()=>rectPts(0,-80,2400,1240),c1,{torn:true,step:6,amp:3.5,d:2.5,seed:4}); }
      else { const y=lerp(-1500,1200,e); ctx.translate(0,y); if(c2){ ctx.save(); ctx.translate(0,90); pc(ctx,'trC',()=>rectPts(-80,0,2080,1400),c2,{torn:true,step:6,amp:3.5,d:2.5,seed:5}); ctx.restore(); } pc(ctx,'trD',()=>rectPts(-80,0,2080,1400),c1,{torn:true,step:6,amp:3.5,d:2.5,seed:6}); }
      ctx.restore();
    } else { // flip: a card swings in on a left hinge, then swings out on the right
      ctx.save();
      let sx, ax; if(k<.5){ sx=E.out(k*2); ax=0; } else { sx=1-E.in((k-.5)*2); ax=1920; }
      sx=Math.max(.001,sx);
      ctx.translate(ax,0); ctx.scale(sx,1); ctx.translate(-ax,0);
      pc(ctx,'trF',()=>rectPts(-20,-20,1960,1120),c1,{d:2.5,seed:7});
      ctx.fillStyle=`rgba(0,0,0,${(1-sx)*.35})`; ctx.fillRect(-20,-20,1960,1120);
      ctx.restore();
    }
  }
}

// ---------- thumbnail ----------
function thumb(ctx){
  G.t=1.3; G.fr=0; G.zm=1;
  // background diorama, softly out of focus
  const b=H.canvas(2560,1440), g=b.getContext('2d'); g.scale(SC,SC);
  g.drawImage(SH.kraft,-60,-40,2040,1160);
  g.save(); g.translate(1430,500); g.rotate(.06); g.scale(1.25,1.25); janPage(g,9,null,1,1); g.restore();
  ctx.save(); ctx.filter='blur(3px)'; ctx.drawImage(b,0,0,1920,1080); ctx.restore();
  ctx.fillStyle='rgba(40,20,5,.18)'; ctx.fillRect(0,0,1920,1080);
  const p=Object.assign({},PUP.BP,{x:1560,y:800,s:1.45,face:-.35,lx:-.5,ly:-.1,ey:'wide',mo:'aah',br:1,bu:1,hd:-.1,lean:-.05,hL:'open',hR:'open'});
  [p.aL1,p.aL2]=ik(-1,-96,-232,-1); [p.aR1,p.aR2]=ik(1,96,-232,1);
  PUP.puppet(ctx,p,{id:3});
  cutText(ctx,99,'WHY YOU',500,215,170,COL.cream,{back:COL.navy,id:2003,wob:1.2,sp:.01,d:2.4});
  cutText(ctx,99,'QUIT',520,560,380,COL.cream,{back:COL.red,id:2001,wob:1.3,sp:.01,d:2.6});
  for(let i=0;i<5;i++){ const xs=[120,880,980,300,1000][i], ys=[880,860,120,950,700][i]; ctx.save(); ctx.translate(xs,ys); ctx.rotate(i*1.3); pc(ctx,'conf'+(i%3),()=>i%3===0?rectPts(-11,-6,22,12):i%3===1?rectPts(-7,-7,14,14):ellPts(0,0,8,8,10),CONF[i%6],{d:1,seed:i}); ctx.scale(2,2); ctx.restore(); }
  ctx.drawImage(R.vig,0,0,1920,1080);
  ctx.drawImage(R.vig,0,0,1920,1080);
}

window.SCENES={SHOTS,transitions,thumb,SH,COL};
})();
