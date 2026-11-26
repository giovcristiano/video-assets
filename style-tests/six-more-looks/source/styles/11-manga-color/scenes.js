// MANGA TRAINING ARC: shots, timing and the STYLE contract
(function(){
const PI=Math.PI, TAU=PI*2;
const seg=L.seg, eo=L.eo, eio=L.eio, lerp=L.lerp, clamp=L.clamp;
const G={};
const wa=(i,w)=>H.wordAt(i,w);
const FULL=L.rect(20,20,1880,1040);

// ---------- helpers ----------
function cam(ctx,cx,cy,z,r=0){ ctx.translate(960,540); ctx.rotate(r); ctx.scale(z,z); ctx.translate(-cx,-cy); }
function camKeys(t,K){ // K: [t,cx,cy,z]
  if(t<=K[0][0]) return K[0].slice(1);
  for(let i=0;i<K.length-1;i++) if(t<K[i+1][0]){ const f=eio(seg(t,K[i][0],K[i+1][0])); return [1,2,3].map(j=>lerp(K[i][j],K[i+1][j],f)); }
  return K[K.length-1].slice(1);
}
function world(P,j){ return [P.x+j[0]*P.s*P.flip, P.y+j[1]*P.s]; }
function flash(ctx,t,times,d=.07){ for(const ti of times) if(t>=ti&&t<ti+d){ L.invert(ctx); return true; } return false; }
function paperBg(ctx){ ctx.fillStyle=L.PAPER; ctx.fillRect(-100,-100,2120,1280); }
function fullPanel(ctx,fn,o={}){ L.panel(ctx,o.poly||FULL,fn,o); }
// sliding/wiping new panel over the previous one
function wipe(ctx,t,t0,d,prev,next,o={}){
  const k=eo(seg(t,t0,t0+d));
  if(k>=1){ next(ctx,t); return; }
  if(k<=0){ prev(ctx,t); return; }
  prev(ctx,t);
  const dir=o.dir||1, sl=o.sl??260;
  let poly;
  if(o.vert){ const off=(1-k)*1400*dir; poly=[[-50,-60+off+sl],[1970,-60+off],[1970,1200+off],[-50,1200+off]]; }
  else { const off=(1-k)*2400*dir; poly=dir>0?[[off+sl,-60],[2300+off,-60],[2300+off,1200],[off,1200]]:[[-400+off,-60],[1920+off,-60],[1920+off-sl,1200],[-400+off,1200]]; }
  ctx.save(); L.poly(ctx,poly); ctx.lineWidth=40; ctx.strokeStyle=L.PAPER; ctx.stroke(); ctx.clip(); paperBg(ctx); next(ctx,t); ctx.restore();
  ctx.save(); L.poly(ctx,poly); ctx.lineWidth=8; ctx.strokeStyle=L.INK; ctx.stroke(); ctx.restore();
}
function shatterTo(ctx,t,t0,d,prevAt,next,o={}){
  const k=seg(t,t0,t0+d);
  if(k>=1){ next(ctx,t); return; }
  next(ctx,t);
  L.shatter(ctx,g=>{ paperBg(g); prevAt(g); if(o.crack) L.cracks(g,1,o); },eo(k)*(o.fall?1:1),o);
}
function bgTone(ctx,lv,x=-100,y=-100,w=2200,h=1300){ ctx.fillStyle=L.tone(ctx,lv); ctx.fillRect(x,y,w,h); }
function grad(ctx,img,a=1){ ctx.save(); ctx.globalAlpha=a; ctx.setTransform(1,0,0,1,0,0); ctx.drawImage(img,0,0,ctx.canvas.width,ctx.canvas.height); ctx.restore(); }
// colour backdrop: vertical gradient + screentone vignette as texture (multiply)
function paint(c,top,bot,o={}){ const r=o.r||[-300,-300,2600,1700]; const g=c.createLinearGradient(0,r[1]+(o.r?0:200),0,r[1]+r[3]-(o.r?0:200)); g.addColorStop(0,top); if(o.mid) g.addColorStop(.55,o.mid); g.addColorStop(1,bot);
  c.fillStyle=g; c.fillRect(r[0],r[1],r[2],r[3]); if(o.vig!==0){ c.save(); c.globalCompositeOperation='multiply'; grad(c,G.vig,o.vig??.28); c.restore(); } }
function radial(c,cx,cy,stops,R=1300){ const g=c.createRadialGradient(cx,cy,0,cx,cy,R); stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s)); c.fillStyle=g; c.fillRect(-300,-300,2600,1700); }
function floor(c,y,col,x0=-200,w=2400){ c.fillStyle=col; c.fillRect(x0,y,w,400); c.save(); c.globalAlpha=.18; c.fillStyle=L.tone(c,.35); c.fillRect(x0,y,w,400); c.restore();
  c.save(); c.globalCompositeOperation='multiply'; const g=c.createLinearGradient(0,y,0,y+200); g.addColorStop(0,'rgba(60,30,90,.35)'); g.addColorStop(1,'rgba(60,30,90,0)'); c.fillStyle=g; c.fillRect(x0,y,w,200); c.restore();
  L.stroke(c,[[x0,y],[x0+w,y]],5,{a:0,b:0,raw:true}); }

// run cycle pose
function runPose(t,base,speed=1){
  const ph=t*TAU/.42*speed, s1=Math.sin(ph), c1=Math.cos(ph);
  return R.with(base,{rl:.85*s1,ll:-.85*s1,rk:.25+1.35*Math.max(0,c1),lk:.25+1.35*Math.max(0,-c1),
    ra:-.95*s1+.15,re:1.6,la:-.95*s1*-1*-1-.15,le:-1.6, y:base.y-Math.abs(Math.cos(ph))*14*base.s, lean:.28, feet:'right'});
}

// =============== SHOT A: the oath (0 - 3.06) ===============
const A_K=[
  [0,{x:640,y:1150,s:1.85,ra:2.3,re:.6,rh:'open',rhr:.15,la:.55,le:2.05,lFront:1,ll:-.15,rl:.15,head:-.07,turn:.2,wind:1,e:{brow:.75,grit:1,lx:.6,ly:-.7,blinkOff:1}}],
  [.42,{ra:2.95,re:.12},'b'],
  [1.6,{ra:2.9,head:-.1,la:.6,le:1.9}],
  [1.8,{la:.45,le:2.35,lean:-.03,wind:1.4,e:{brow:1}},'b'],
  [3.2,{ra:2.86}],
];
function shotA(ctx,t){
  fullPanel(ctx,c=>{
    const k=seg(t,0,3.1), z=1.02+.1*eio(k);
    c.save(); cam(c,930,560,z,-.012+.02*k);
    paint(c,'#ff5f45','#ffe28a',{mid:'#ffa24a',vig:.2});
    L.focus(c,1390,380,300,330,110,11+Math.floor(t*12),{w:.007,col:'#b3341f'});
    radial(c,1390,380,['rgba(255,250,200,.9)','rgba(255,220,120,.35)','rgba(255,200,100,0)'],520);
    c.save(); c.translate(1390,380+Math.sin(t*1.5)*6); c.rotate(.05);
    PR.calendar(c,500,580,'JAN',{red:1,hs:96,fn:(g,w,h)=>{ g.fillStyle=L.INK; g.font=`380px ${L.F_TTL}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText('1',0,h*.1); }});
    c.restore();
    L.speed(c,-100,-100,2200,1300,-.5,26,4,t,{col:'#fff',th:6,len:300,sp:1400});
    const P=R.kf(t,A_K);
    R.draw(c,R.with(P,{ra:P.ra+Math.sin(t*31)*.006}),t);
    const sp=L.pop(t,1.78,.25)*(1-seg(t,2.5,2.9));
    if(sp>0) L.spark(c,700,690,100*sp,t*1.5,"#ffe14a");
    c.restore();
    L.sfx(c,'SHING!',1210,860,120,-.12,t,1.78,{});
    L.cap(c,'THE PROMISE',70,105,84,t,1.76);
  });
}

// =============== SHOT B: this year, different (3.06 - 5.87) ===============
const B_K=[
  [3.06,{x:1230,y:1490,s:3.0,ra:.25,re:.3,la:.25,le:.3,head:-.08,turn:-.35,wind:.6,e:{brow:.2,smile:.5,lx:-.6,ly:-.8,mo:0}}],
  [3.9,{turn:-.3}],
  [4.25,{turn:.05,head:.02,e:{brow:.95,smile:0,grit:1,lx:0,ly:0}},'b'],
  [4.6,{ra:.05,re:.4},'io'],
  [4.8,{ra:.75,re:2.0,wind:1.2,e:{brow:1,grit:1}},'b'],
  [5.9,{ra:.72}],
];
function shotB(ctx,t){
  fullPanel(ctx,c=>{
    const k=seg(t,3.06,5.9), sh=H.shake(t,4.76,.45,22);
    c.save(); cam(c,1000-sh[0],540-sh[1],1.0+.08*eio(k)+.05*L.pop(t,4.76,.3)*(1-seg(t,4.9,5.6)));
    paint(c,'#120a38','#8a2a78',{mid:'#3a1660',vig:.35});
    PR.firework(c,380,300,260,seg(t,3.12,4.3),3,'#ffd84a'); PR.firework(c,760,160,190,seg(t,3.5,4.6),5,'#ff5fa8');
    PR.firework(c,250,640,200,seg(t,3.95,5.0),7,'#5ff0ff'); PR.firework(c,620,470,240,seg(t,4.4,5.6),9,'#ff8a3a');
    if(t>4.76){ L.focus(c,1230,560,520,560,90,3+Math.floor(t*12),{col:'#ffcf5a',w:.006}); L.aura(c,1230,760,470,560,t,{col:'#ffe14a',lw:12,n:22,fill:'rgba(255,140,40,.35)'}); }
    const P=R.kf(t,B_K);
    R.draw(c,P,t);
    c.restore();
    L.cap(c,'THIS YEAR',70,105,84,t,3.36,{red:1});
    L.title(c,'DIFFERENT.',640,900,140,t,4.76,{slam:1,rot:-.06});
    L.sfx(c,'FWOOSH',1380,190,130,.1,t,4.8,{fill:'#ff8a1f',grow:.05});
    flash(c,t,[4.76,4.9]);
  },{bg:L.INK});
}

// =============== SHOT C: the plan page (5.87 - 13.06) ===============
const C_P1=[[30,30],[1880,30],[1840,1050],[30,1050]], C_P2=[[1910,30],[2730,30],[2670,1050],[1870,1050]], C_P3=[[2760,30],[3990,30],[3990,1050],[2700,1050]];
const C_CAM=[[5.87,960,540,1.0],[8.12,985,540,1.06],[8.4,2300,540,1.3],[9.52,2305,545,1.37],[9.82,3345,600,1.52],[13.1,3345,610,1.64]];
const C1_K=[
  [5.87,{x:760,y:1060,s:1.45,ra:.12,re:.3,la:.75,le:-1.6,ll:-.15,rl:.15,head:.05,turn:.25,wind:.4,e:{brow:.9,grit:1,lx:.6,ly:.2}}],
  [6.45,{re:.08,lean:.04},'io'],
  [6.9,{re:2.6,lean:-.03,head:-.05,e:{lx:.9,ly:-.4}},'b'],
  [7.3,{re:2.45}],
  [7.55,{re:.35,e:{lx:.5,ly:.2}},'io'],
  [7.9,{re:2.6,e:{lx:.9,ly:-.4}},'b'],
  [8.5,{re:2.45}],
];
const C2_K=[
  [8.15,{x:2080,y:1000,s:1.1,ra:1.0,re:.8,rh:'open',la:.4,le:1.2,turn:.35,head:.05,wind:.6,e:{brow:1,mo:.3,lx:.9,ly:.5}}],
  [8.62,{ra:2.95,re:.45,lean:-.08,e:{mo:.85}},'o'],
  [8.85,{ra:1.3,re:.05,lean:.1,e:{mo:.6}},'s'],
  [9.7,{ra:1.22,re:.12,lean:.08}],
];
const C3_K=[
  [9.6,{x:3420,y:1010,s:1.18,lean:.03,tor:.08,head:.22,ra:.22,re:2.75,la:.22,le:2.75,lFront:1,wind:0,e:{brow:-.2,open:.55,pupil:.75,bags:1,ly:.7,lx:0,mo:0,blinkOff:1}}],
  [11.6,{e:{open:.6}}],
  [11.8,{e:{open:1.15,pupil:.5,ly:.5,brow:-.5}},'s'],
  [12.0,{ra:2.75,re:1.7,tor:-.06,head:-.06,e:{brow:1,grit:1,open:1,pupil:1,bags:.6,ly:-.2}},'o'],
  [12.22,{ra:1.45,re:.1,tor:.1,lean:.12},'s'],
  [12.7,{ra:1.35,re:.25,tor:.06,e:{shade:1}}],
];
function c1(c,t){
  paint(c,'#ffe7b8','#ffab62',{r:[0,0,1920,1080]});
  // gym backdrop: rack + plates
  c.save(); c.globalAlpha=.9;
  for(let i=0;i<3;i++){ L.stroke(c,[[80,300+i*190],[600,300+i*190]],7,{a:.02,b:.02}); for(let j=0;j<4;j++){ c.beginPath(); c.ellipse(130+j*120,262+i*190,28,40,0,0,TAU); c.fillStyle=j%2?'#2b3566':L.RED; c.fill(); c.lineWidth=4; c.strokeStyle=L.INK; c.stroke(); c.beginPath(); c.ellipse(130+j*120,262+i*190,8,11,0,0,TAU); c.fillStyle='#fff'; c.fill(); } }
  c.restore();
  L.focus(c,900,540,520,460,70,21+Math.floor(t*10),{w:.005,col:'#c4541c'});
  const P=R.kf(t,C1_K);
  R.draw(c,P,t,{propR:(g)=>{ g.save(); g.translate(0,18); PR.dumbbell(g,140); g.restore(); }});
  for(const ti of [6.9,7.9]){ const k=seg(t,ti,ti+.6); if(k>0&&k<1){ for(let i=0;i<4;i++){ const a=-2.2+i*.4; L.drop(c,820+Math.cos(a)*(120+200*k),420+Math.sin(a)*(120+200*k)+k*k*120,12*(1-k*.5),a+PI/2); } } }
}
function c2(c,t){
  paint(c,'#ffe04a','#ff5a3a',{r:[1850,0,900,1080]});
  L.focus(c,2470,780,240,200,80,41+Math.floor(t*12),{w:.006,col:'#fff7d0'});
  const P=R.kf(t,C2_K);
  // burger
  const k=seg(t,8.85,9.5), bx=2470, by=800;
  if(k<=0){ c.save(); c.translate(bx,by+Math.sin(t*5)*6); c.scale(1.15,1.15); PR.burger(c); c.restore(); }
  else {
    [[-1,-.55,-130,280],[1,.7,150,240]].forEach(([sd,rt,dx,g])=>{ c.save(); c.translate(bx+dx*eo(k)*1.2,by+g*k*k-60*eo(k)); c.rotate(rt*eo(k)); c.scale(1.15,1.15);
      c.beginPath(); c.rect(sd<0?-300:6,-300,294,600); c.clip(); c.translate(sd*6,0); PR.burger(c); c.restore(); });
    for(let i=0;i<9;i++){ const a=-PI/2+(L.hash(i)-.5)*2.6, d=eo(k)*(150+L.hash(i+9)*200); c.save(); c.translate(bx+Math.cos(a)*d,by+Math.sin(a)*d+k*k*200); c.rotate(i+k*6); c.fillStyle=i%2?'#6b3518':'#f3a64c'; c.fillRect(-8,-6,16,12); c.lineWidth=2.5; c.strokeStyle=L.INK; c.strokeRect(-8,-6,16,12); c.restore(); }
  }
  R.draw(c,P,t);
  if(t>8.85&&t<9.05){ L.spark(c,2440,760,180*(1-seg(t,8.85,9.05)),.3,'#fff'); }
}
function c3(c,t){
  paint(c,'#141c52','#0a0f30',{r:[2600,0,1500,1100],vig:.3});
  // window + moon
  c.save(); c.fillStyle='#24418e'; c.fillRect(3560,120,330,380); c.fillStyle='#fff'; for(let i=0;i<12;i++){ c.fillRect(3570+L.hash(i)*310,130+L.hash(i+20)*360,3,3); } c.beginPath(); c.arc(3720,250,60,0,TAU); c.fillStyle='#fff6c8'; c.fill();
  c.lineWidth=8; c.strokeStyle='#7f95d6'; c.strokeRect(3560,120,330,380); c.beginPath(); c.moveTo(3725,120); c.lineTo(3725,500); c.moveTo(3560,310); c.lineTo(3890,310); c.stroke(); c.restore();
  // headboard
  L.shape(c,[[3120,560],[3720,560],[3720,1100],[3120,1100]],5,{fill:'#3a2a6a',raw:true}); L.stroke(c,[[3135,575],[3705,575]],4,{col:'#7a64c0',a:.1,b:.1});
  L.shape(c,[[3200,700],[3640,690],[3660,800],[3190,810]],4,{fill:'#c9d6ff',tone:.3});
  const P=R.kf(t,C3_K), thrown=t>=12.22;
  const J=R.draw(c,P,t,{propR:thrown?null:(g,up)=>{ up(); g.save(); g.translate(14,-10); g.rotate(-.15); PR.phone(g,80,150,null); g.fillStyle='#fff'; g.beginPath(); g.arc(-20,-55,6,0,TAU); g.fill(); g.restore(); }});
  // blanket
  L.shape(c,[[2900,860],[3200,830],[3500,850],[3800,830],[4000,860],[4000,1100],[2900,1100]],6,{fill:'#5b7be0',tone:.25});
  L.stroke(c,[[3100,900],[3300,950],[3420,1000]],3,{a:.2,b:.2}); L.stroke(c,[[3600,890],[3700,960]],3,{a:.2,b:.2});
  // darkness with phone light
  const pw=world(P,J.wrR);
  const lit=thrown?Math.max(0,1-seg(t,12.22,12.5)):1;
  c.save(); const gr=c.createRadialGradient(pw[0],pw[1]-80,40,pw[0],pw[1]-80,620);
  gr.addColorStop(0,`rgba(8,12,50,${.0+(1-lit)*.55})`); gr.addColorStop(.45,`rgba(8,12,50,${.4+(1-lit)*.3})`); gr.addColorStop(1,'rgba(6,8,36,.8)');
  c.fillStyle=gr; c.fillRect(2600,0,1500,1100);
  if(lit>0){ c.globalCompositeOperation='screen'; const g2=c.createRadialGradient(pw[0],pw[1]-60,10,pw[0],pw[1]-60,360); g2.addColorStop(0,`rgba(90,220,255,${.55*lit})`); g2.addColorStop(1,'rgba(90,220,255,0)'); c.fillStyle=g2; c.fillRect(2600,0,1500,1100); }
  c.restore();
  if(t>=12.4){ // glowing eyes in the dark
    const hc=[P.x+20,P.y-268]; c.save(); c.translate(hc[0],hc[1]);
    [-1,1].forEach(sd=>{ L.stroke(c,[[sd*12,4],[sd*24,0],[sd*40,-4]],7,{col:'#ffe14a',a:.1,b:.5}); }); c.restore(); }
  // nightstand + clock
  L.shape(c,[[2760,720],[3110,720],[3110,1100],[2760,1100]],5,{fill:'#2a1f55',raw:true}); L.stroke(c,[[2775,735],[3095,735]],4,{col:'#fff',a:.1,b:.1}); L.stroke(c,[[2775,880],[3095,880]],3,{col:'#fff',a:.1,b:.1});
  const cp=L.pop(t,11.6,.3); const cs=.95+.25*(cp>0?Math.max(0,1-seg(t,11.75,12.2)):0);
  c.save(); c.translate(2935,600); if(t>11.6&&t<12.1) L.focus(c,0,0,220,170,50,7+Math.floor(t*12),{col:'#fff',w:.008});
  PR.digi(c,'2:00',cs,(Math.floor(t*2)%2)||1); c.restore();
  if(thrown){ const k=seg(t,12.22,12.6); if(k<1){ const x=lerp(pw[0],4150,eo(k)), y=lerp(pw[1],-150,k);
    L.speed(c,x-700,y-60,700,120,0,10,5,t,{col:'#fff',th:5,len:200}); c.save(); c.translate(x,y); c.rotate(k*14); PR.phone(c,80,150,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(-w/2,-h/2,w,h);}); c.restore(); } }
}
function shotC(ctx,t){
  const [cx,cy,z]=camKeys(t,C_CAM); const sh=H.shake(t,8.85,.3,16), sh2=H.shake(t,7.0,.2,7);
  ctx.save(); paperBg(ctx); cam(ctx,cx+sh[0]+sh2[0],cy+sh[1]+sh2[1],z);
  ctx.fillStyle=L.PAPER; ctx.fillRect(-500,-300,5000,1700);
  L.panel(ctx,C_P1,c=>c1(c,t));
  const k2=eo(seg(t,8.05,8.35)); if(k2>0) L.panel(ctx,L.offPoly(C_P2,0,-(1-k2)*1100),c=>{ c.translate(0,-(1-k2)*1100); c2(c,t); });
  const k3=eo(seg(t,9.45,9.75)); if(k3>0) L.panel(ctx,L.offPoly(C_P3,(1-k3)*1300,0),c=>{ c.translate((1-k3)*1300,0); c3(c,t); },{bg:'#0a0f30'});
  ctx.restore();
  // screen-space lettering
  L.sfx(ctx,'CLANK!',1150,800,120,.15,t,6.92,{t1:7.6});
  L.title(ctx,'5 DAYS',1350,300,200,t,7.19,{slam:1,rot:-.05,t1:8.15,fill:L.RED,inner:'#fff',outer:L.INK});
  L.title(ctx,'A WEEK',1400,500,120,t,7.66,{slam:1,rot:-.05,t1:8.15,fill:'#fff',inner:L.INK,outer:'#fff'});
  L.bubble(ctx,560,250,300,190,760,420,'NO!',110,t,8.37,{spiky:1,t1:9.45,ff:L.F_SFX,font:''});
  L.sfx(ctx,'KRAK!',1350,360,150,-.2,t,8.86,{t1:9.4,grow:.05});
  L.sfx(ctx,'FWOOSH',1250,230,150,-.15,t,12.24,{fill:'#5ff3ff',grow:.06});
  flash(ctx,t,[8.86]);
}

// =============== SHOT D: week 1 works (13.06 - 15.84) ===============
function shotD(ctx,t){
  fullPanel(ctx,c=>{
    const z=1.0+.05*seg(t,13.06,15.84); c.save(); cam(c,960,540,z);
    paint(c,'#7fd0ff','#e6f8ff');
    floor(c,900,'#e9a86a');
    // calendar
    c.save(); c.translate(470,500); c.rotate(-.03);
    PR.calendar(c,640,760,'WEEK 1',{hs:92});
    for(let d=0;d<7;d++){ const col=d%4, row=Math.floor(d/4); const x=-240+col*160, y=-110+row*200;
      c.lineWidth=4; c.strokeStyle=L.INK; c.strokeRect(x-70,y-80,140,170);
      c.fillStyle=L.INK; c.font=`700 44px ${L.F_TXT}`; c.textAlign='left'; c.textBaseline='top'; c.fillText(String(d+1),x-60,y-72);
      const ti=13.3+d*.25; PR.brushX(c,x+4,y+10,52,seg(t,ti,ti+.14)); }
    c.restore();
    // jump rope hero
    const tt=t-13.06, ph=(tt*2.1)%1, stop=t>=14.95;
    const jump=stop?0:Math.pow(Math.sin(ph*PI),1.4)*80;
    const land=stop?0:Math.max(0,1-Math.sin(ph*PI)*3);
    const base={x:1400,y:690-jump,s:.95,ra:.55,re:1.0,la:.55,le:1.0,ll:-.06,rl:.06,lk:.25*jump/80,rk:.25*jump/80,sq:1-.07*land,wind:.6+jump/160,turn:-.15,e:{brow:.6,smile:.6,mo:0,lx:-.2}};
    const sw=Math.sin(ph*TAU)*.15; base.ra+=sw; base.la+=sw;
    let P=R.with(R.P0,base);
    if(stop){ const k=seg(t,14.95,15.15); P=R.lerpP(P,R.with(P,{ra:1.05,re:2.0,rh:'thumb',rhr:-.2,la:.3,le:.3,turn:.1,head:-.05,e:{mode:'h',mo:.55,smile:1,teeth:1,brow:.7}}),L.back(k)); }
    const theta=ph*TAU;
    let J=null;
    const ropeDraw=(front)=>{ if(stop||!J) return; const front2=Math.sin(theta+PI/2)<0; if(front!==front2) return;
      const a=world(P,J.wrL), b=world(P,J.wrR); const ap=[(a[0]+b[0])/2, (a[1]+b[1])/2 - Math.cos(theta)*480];
      L.stroke(c,[a,[a[0]-30,(a[1]+ap[1])/2],ap,[b[0]+30,(b[1]+ap[1])/2],b],front?6:4.5,{a:0,b:0,min:1}); };
    // pre-pass for joints (draw rope behind first using last frame's joint guess)
    J=R.joints(P,t);
    ropeDraw(false);
    R.draw(c,P,t);
    ropeDraw(true);
    if(!stop&&land>.6) PR.dust(c,1400,1020,50,seg(ph,0,.2),Math.floor(tt*2.1));
    if(stop){ const sp=L.pop(t,15.1,.25)*(1-seg(t,15.6,15.84)); if(sp>0) L.spark(c,1415,415,70*sp,t,'#ffe14a'); }
    c.restore();
    L.title(c,'IT WORKS!',1420,150,130,t,15.09,{slam:1,rot:-.04});
    L.sfx(c,'TAP',1660,990,70,.1,t,13.5,{t1:14.6});
  });
}
const DUMMY={};

// =============== SHOT E: unstoppable page (15.84 - 20.38) ===============
const E_P1=[[30,30],[1000,30],[950,515],[30,535]], E_P2=[[1030,30],[1890,30],[1890,495],[980,515]], E_P3=[[30,565],[1890,525],[1890,1050],[30,1050]];
const E_CAM=[[15.84,545,290,1.72],[16.86,545,290,1.8],[17.1,1450,275,1.85],[18.2,1450,280,1.92],[18.5,960,560,1.0],[18.9,960,560,1.02],[19.06,960,790,1.62],[20.4,960,790,1.7]];
const E1_K=[
  [15.84,{x:610,y:425,s:.78,lean:-1.5,ra:.15,re:.2,la:.15,le:.2,ll:0,rl:0,wind:.2,e:{open:0,blinkOff:1,mo:.1,brow:0}}],
  [16.22,{lean:-1.42,sq:.95}],
  [16.5,{lean:.04,sq:1.12,ra:2.75,re:.25,la:2.75,le:.25,wind:1,e:{open:1.15,brow:.7,mo:.55,smile:.9,ly:-.3}},'b'],
  [16.9,{lean:0,sq:1,ra:2.65,la:2.65}],
];
const E2_K=[
  [16.9,{x:1430,y:600,s:.95,ra:.35,re:2.3,la:.5,le:1.9,lFront:1,turn:-.2,wind:.4,e:{mode:'h',blush:.7,mo:.6,smile:.6}}],
  [17.25,{re:2.85,e:{mo:0}},'s'],[17.5,{re:2.35,e:{mo:.7}}],[17.7,{re:2.85,e:{mo:0}},'s'],[17.95,{re:2.4,e:{mo:.6}}],[18.15,{re:2.85,e:{mo:0}},'s'],
];
function e1(c,t){
  paint(c,'#ffd7a0','#ff9e7a',{r:[0,0,1000,560]});
  c.save(); c.beginPath(); c.rect(80,70,330,260); c.clip(); paint(c,'#ff8a5a','#ffe27a',{r:[80,70,330,260],vig:0});
  L.focus(c,200,170,40,40,40,3+Math.floor(t*8),{w:.012,col:'#fff3b0'}); c.beginPath(); c.arc(200,170,52,0,TAU); c.fillStyle='#fff6c8'; c.fill(); c.lineWidth=5; c.strokeStyle=L.INK; c.stroke(); c.restore();
  c.lineWidth=9; c.strokeStyle=L.INK; c.strokeRect(80,70,330,260);
  L.shape(c,[[90,420],[960,420],[960,560],[90,560]],5,{fill:'#f1ecff',tone:.2,raw:true});   // mattress
  L.shape(c,[[200,370],[420,360],[430,440],[190,450]],4,{fill:'#ffffff',tone:.15});
  const P=R.kf(t,E1_K); R.draw(c,P,t);
  const up=seg(t,16.22,16.5);
  L.shape(c,[[lerp(440,470,up),lerp(400,440,up)],[700,lerp(390,440,up)],[960,430],[960,560],[lerp(440,470,up),560]],5,{fill:'#5fa8ff',tone:.3});
  c.save(); c.translate(830,330); c.scale(.8,.8); PR.alarm(c,t,t<16.7); c.restore();
  if(t>16.47){ const sp=L.pop(t,16.47,.2)*(1-seg(t,16.8,17)); L.spark(c,548,233,40*sp,t,'#ffe14a'); }
}
function e2(c,t){
  paint(c,'#d6ffe2','#6fdcae',{r:[960,0,960,540]});
  L.focus(c,1440,300,200,160,60,5+Math.floor(t*10),{w:.006,col:'#fff'});
  const P=R.kf(t,E2_K);
  R.draw(c,P,t,{propL:(g,up)=>{ up(); g.save(); g.translate(30,30); g.scale(.85,.85); PR.bowl(g); g.restore(); },
    propR:(g,up)=>{ up(); g.save(); g.translate(0,10); g.rotate(-.5); g.scale(.6,.6); PR.fork(g); g.restore(); }});
  for(let i=0;i<4;i++){ const sp=Math.max(0,Math.sin(t*5+i*1.6)); L.spark(c,1180+i*150+(i%2)*40,110+(i%2)*300,26*sp,t+i,'#ffe14a'); }
}
function e3(c,t,ext){
  paint(c,'#fff07a','#ff8a2a',{r:[0,500,1920,600]});
  L.speed(c,0,520,1920,540,0,46,8,t,{th:7,len:600,sp:3400,gap:0,col:'#fff'});
  floor(c,960,'#c8562a',0,1920);
  const P=runPose(t,R.with(R.P0,{x:900,y:815,s:.62,wind:1.3,tdir:-1,wdir:-.6,turn:.3,e:{brow:1,grit:1,lx:.8}}));
  if(t>18.74){ L.aura(c,940,720,150,200,t,{col:'#ff4a1a',lw:7,fill:'#fff3a0',n:20}); }
  R.draw(c,P,t);
  PR.dust(c,820,950,40,seg((t*2.4)%1,0,.6),Math.floor(t*2.4));
}
function shotE(ctx,t){
  const [cx,cy,z]=camKeys(t,E_CAM); const sh=H.shake(t,19.06,.45,20);
  ctx.save(); paperBg(ctx); cam(ctx,cx+sh[0],cy+sh[1],z);
  L.panel(ctx,E_P1,c=>e1(c,t));
  const k2=eo(seg(t,16.8,17.05)); if(k2>0) L.panel(ctx,L.offPoly(E_P2,(1-k2)*1100,0),c=>{ c.translate((1-k2)*1100,0); e2(c,t); });
  const k3=eo(seg(t,18.15,18.45)); if(k3>0) L.panel(ctx,L.offPoly(E_P3,0,(1-k3)*700),c=>{ c.translate(0,(1-k3)*700); e3(c,t); });
  ctx.restore();
  L.sfx(ctx,'RIIING!',560,190,120,-.1,t,15.88,{t1:16.75,fill:'#ff4a5a'});
  L.cap(ctx,'UP EARLY',70,960,84,t,16.3,{t1:16.9});
  L.sfx(ctx,'CRUNCH',1320,800,120,.08,t,17.3,{t1:18.15,fill:'#7ee05a'});
  L.cap(ctx,'EATING CLEAN',70,960,84,t,17.4,{t1:18.15});
  L.title(ctx,'UNSTOPPABLE',960,960,170,t,19.06,{slam:1,rot:-.04});
  flash(ctx,t,[19.06,19.2]);
}

// =============== SHOT F: the turn (20.38 - 26.41) ===============
const F1_K=[
  [20.38,{x:860,y:700,s:1.0,lean:.28,rl:.6,rk:.6,ll:-.6,lk:1.2,ra:-.5,re:1.6,la:.6,le:-1.6,feet:'right',wind:1.2,tdir:-1,turn:.3,e:{brow:1,grit:1,lx:.8}}],
  [20.58,{lean:-.32,rl:1.0,rk:0,ll:-.35,lk:.9,ra:2.3,re:.5,la:2.5,le:.5,tdir:1,wind:.9,e:{mode:'w',grit:0,mo:.6,sweat:1,brow:-.6,open:1.3}},'s'],
  [21.1,{lean:-.26}],
];
const F2_K=[
  [21.03,{x:1410,y:700,s:.95,lean:-.05,rl:.2,ll:-.2,ra:.7,re:-1.5,la:.7,le:-1.5,turn:-.25,wind:.5,e:{brow:.3,mo:0,sweat:.8,lx:-.6,smile:.2}}],
  [21.6,{lean:0,turn:-.3,e:{brow:.1,lx:-.8,ly:-.1}}],
  [22.41,{tor:.1,head:.15,shrug:-.6,ra:.2,re:.2,la:.2,le:.2,wind:.15,e:{brow:-.6,open:.75,wavy:1,smile:0,lx:-.3,ly:.3}},'io'],
  [23.4,{tor:.2,head:.3,lean:.05,shrug:-1,ra:.08,re:.1,la:.08,le:.1,wind:0,e:{gloom:1,open:.5,pupil:.6,ly:.8}},'io'],
  [24.5,{tor:.25,head:.35}],
];
function f1(c,t){
  const cool=seg(t,20.4,21);
  paint(c,'#ffe38a','#ff9a5a');
  c.save(); c.globalAlpha=cool*.5; paint(c,'#c9d4ea','#8794b8',{vig:0}); c.restore();
  const sp=1-cool;
  L.speed(c,0,0,1920,1080,0,40,8,t,{th:7,len:600,sp:3400*sp+50,col:'#fff'});
  floor(c,960,'#b8653a');
  const P=R.kf(t,F1_K);
  for(let i=0;i<3;i++){ const k=seg(t,20.45+i*.06,20.95+i*.06); PR.dust(c,1000-i*90,955,70,k,20+i); }
  if(t>20.5) { L.stroke(c,[[1060,968],[1060-500*eo(seg(t,20.5,20.8)),970]],6,{a:.1,b:.6}); }
  R.draw(c,P,t);
}
function f2(c,t){
  const dk=seg(t,22.4,24.4);
  paint(c,'#b9c6dc','#7684a6');
  floor(c,900,'#5c6888');
  c.save(); c.translate(500,500); c.rotate(.02);
  PR.calendar(c,640,760,'WEEK 2',{hs:92,head:'#4a5578'});
  for(let d=0;d<7;d++){ const col=d%4, row=Math.floor(d/4); const x=-240+col*160, y=-110+row*200;
    c.lineWidth=4; c.strokeStyle=L.INK; c.strokeRect(x-70,y-80,140,170);
    c.fillStyle=L.INK; c.font=`700 44px ${L.F_TXT}`; c.textAlign='left'; c.textBaseline='top'; c.fillText(String(d+8),x-60,y-72);
    if(d<2) PR.brushX(c,x+4,y+10,52,1);
    if(d===2) PR.brushX(c,x+4,y+16,30,seg(t,21.6,21.8),L.RED,9);
    if(d===3&&t>22.6){ const k=seg(t,22.6,23.0); L.stroke(c,[[x-20,y+10],[x-20+30*k,y+18+Math.sin(k*9)*4]],5,{col:L.RED,a:.2,b:.6}); }
  }
  c.restore();
  // gloom gradient from the top
  c.save(); c.globalAlpha=dk*.55; c.fillStyle='#2a3156'; c.globalCompositeOperation='multiply'; c.fillRect(-100,-100,2200,1300); c.globalCompositeOperation='source-over'; c.globalAlpha=dk*.5; c.drawImage(G.gloomC,0,0,1920,1080); c.restore();
  const P=R.kf(t,F2_K); R.draw(c,P,t);
  L.bubble(c,1180,250,190,120,1330,340,'...',80,t,23.0,{ff:L.F_SFX,font:''});
}
const F3_K=[
  [24.4,{x:960,y:430,s:1.05,chibi:1,lean:.05,tor:0,head:0,ra:2.4,re:.3,la:2.4,le:.3,ll:-.3,rl:.3,lk:-.4,rk:.4,wind:0,band:1,e:{mode:'x',mo:.7}}],
  [24.98,{y:705,sq:.78,ra:.6,re:1.9,la:.3,le:.3,ll:-.5,rl:.5,lk:-1,rk:1,e:{mode:'x',mo:.3}},'i'],
  [25.2,{sq:1.04,tor:.22,head:.3,lean:.1,e:{mode:'d',mo:.25,gloom:1}},'b'],
  [26.5,{sq:1,head:.33}],
];
const COUCH_PAL=[['#4a3c86','#231c4a','#8a5cd6','#2c2458'],['#3a5a86','#1a2a4a','#e0644a','#1f3048'],['#5a3a6a','#2a1a3a','#4ab0a0','#2c1c3a'],['#6a4a3a','#2e1e1a','#5a7ae0','#3a281e']];
function couchScene(c,t,P,soulK,o={}){
  const pal=COUCH_PAL[o.pal||0];
  paint(c,pal[0],pal[1],{r:[0,0,1920,1080],vig:.35});
  c.save(); c.globalCompositeOperation='screen'; const tg=c.createRadialGradient(960,420,40,960,420,800); tg.addColorStop(0,'rgba(90,200,255,.35)'); tg.addColorStop(1,'rgba(90,200,255,0)'); c.fillStyle=tg; c.fillRect(0,0,1920,1080); c.restore();
  floor(c,920,pal[3],0,1920);
  c.save(); c.translate(960,800); PR.couch(c,900,380,pal[2]); c.restore();
  const J=R.draw(c,P,t,{propR:(g,up)=>{ up(); g.save(); g.translate(10,-6); PR.phone(g,52,94,null); g.restore(); }});
  c.save(); c.translate(960+(o.px||0),860); c.scale(1.2,1.2); PR.pizza(c); c.restore();
  if(soulK>0){ c.save(); c.translate(P.x+(o.sx??22)*P.s,P.y-150*P.s); PR.soul(c,t,soulK); c.restore(); }
  return J;
}
function f3(c,t){
  const P=R.kf(t,F3_K);
  couchScene(c,t,P,seg(t,25.3,26.3));
  if(t>24.98) L.sfx(c,'FLOP',1400,350,140,.12,t,24.98,{fill:'#9fb4ff'});
}
function shotF(ctx,t){
  if(t<21.03){ fullPanel(ctx,c=>{ const sh=H.shake(t,20.5,.4,10); c.translate(sh[0],sh[1]); f1(c,t); L.sfx(c,'SKRRT!',1300,250,170,-.1,t,20.45,{grow:.05}); }); return; }
  const F2=(g,tt)=>{ fullPanel(g,c=>{ f2(c,tt); }); };
  if(t<24.45){ wipe(ctx,t,21.03,.25,(g,tt)=>fullPanel(g,c=>f1(c,tt)),F2,{dir:-1}); return; }
  const F3=(g,tt)=>{ fullPanel(g,c=>f3(c,tt)); };
  shatterTo(ctx,t,24.45,.95,g=>F2(g,24.45),F3,{fall:1,grav:1.4,power:.35});
}

// =============== SHOT G: not alone (26.41 - 27.94) ===============
const G_CELL=(i)=>{ const c=i%4, r=Math.floor(i/4); return [25+c*(450+15), 15+r*(253+16)]; };
const G_HERO=5;
function shotG(ctx,t){
  const k=eio(seg(t,26.45,27.35));
  const hc=G_CELL(G_HERO); const hcx=hc[0]+225, hcy=hc[1]+126.5;
  const z=lerp(1920/450,1,k), cx=lerp(hcx,960,k), cy=lerp(hcy,540,k);
  ctx.save(); paperBg(ctx); cam(ctx,cx,cy,z);
  for(let i=0;i<16;i++){ const [x,y]=G_CELL(i);
    if(i===G_HERO){ L.panel(ctx,L.rect(x,y,450,253),c=>{ c.translate(x,y); c.scale(450/1920,253/1080); couchScene(c,t,R.kf(t,F3_K),1); },{bw:4,gw:10}); }
    else if(k>0.02){ L.panel(ctx,L.rect(x,y,450,253),c=>{ c.drawImage(G.cells[i%G.cells.length],x,y+Math.sin(t*3+i)*0,450,253); },{bw:4,gw:10}); }
  }
  ctx.restore();
  L.title(ctx,'NOT ALONE.',960,540,150,t,27.07,{slam:1,rot:-.04});
}

// =============== SHOT H: Strava (27.94 - 36.33) ===============
const H_FACE_K=[
  [27.94,{x:1610,y:950,s:2.0,ra:.2,la:.2,turn:-.35,head:.08,wind:.3,e:{brow:.3,lx:-.8,ly:.5,mo:0}}],
  [29.2,{e:{brow:.1,lx:-.9,ly:.4}}],
  [31.1,{head:-.04,e:{mode:'w',open:1.35,mo:.55,sweat:1,brow:-.5}},'s'],
  [32.2,{head:-.02}],
];
function fmt(n){ return Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,','); }
function h1(ctx,t){
  fullPanel(ctx,c=>{
    paint(c,'#ffb347','#ff5a3a',{vig:.25});
    L.focus(c,760,560,420,520,100,13+Math.floor(t*10),{w:.005,col:'#fff0c8'});
    c.save(); c.translate(780,600); c.rotate(-.06+Math.sin(t*1.3)*.01);
    PR.phone(c,700,1080,(g,w,h)=>{
      g.fillStyle=L.INK; g.fillRect(-w/2,-h/2,w,170);
      const sk=L.pop(t,29.17,.3); if(sk>0){ g.save(); g.translate(0,-h/2+92); g.scale(sk,sk); g.fillStyle='#fff'; g.font=`86px ${L.F_TTL}`; g.textAlign='center'; g.textBaseline='middle'; g.fillText('STRAVA',0,0); g.restore(); }
      else { g.save(); g.translate(0,-h/2+92); g.rotate(t*8); g.lineWidth=8; g.strokeStyle='#fff'; g.beginPath(); g.arc(0,0,30,0,4.5); g.stroke(); g.restore(); }
      const nk=seg(t,30.16,31.45); if(t>30.1){ const v=nk>=1?'31,000,000+':fmt(31e6*eo(nk)); g.fillStyle=L.INK; g.font=`80px ${L.F_TTL}`; g.textAlign='center'; g.textBaseline='middle';
        const fit=Math.min(1,(w*.92)/g.measureText('31,000,000+').width); const s=fit*(1+.12*L.pop(t,31.45,.3)*(1-seg(t,31.6,32))); g.save(); g.translate(0,-130); g.scale(s,s); g.fillText(v,0,0); g.restore(); }
      if(t>31.57){ g.font=`80px ${L.F_TTL}`; const fw=Math.min(1,(w*.85)/g.measureText('WORKOUTS').width); g.save(); g.translate(0,0); const k=L.pop(t,31.57,.25); g.scale(fw*k,fw*k); g.fillStyle=L.RED; g.textAlign='center'; g.textBaseline='middle'; g.fillText('WORKOUTS',0,0); g.restore(); }
      // mini bars
      for(let i=0;i<9;i++){ const hh=(60+L.hash(i+2)*150)*eo(seg(t,29.4+i*.05,29.9+i*.05)); g.fillStyle=i===5?L.RED:'#ff8a1f'; g.fillRect(-w/2+60+i*52,330-hh,34,hh); g.lineWidth=3; g.strokeStyle=L.INK; g.strokeRect(-w/2+60+i*52,330-hh,34,hh); }
    });
    c.restore();
    // holding hand + forearm
    c.save(); c.translate(560,900); c.rotate(.5);
    L.shape(c,L.limbPts([0,40],[-60,420],70,80,0,1,6),6,{raw:true,tone:.2});
    c.rotate(PI); c.scale(3.6,3.6); R.hand(c,'fist',1); c.restore();
    // reaction inset
    const ip=[[1290,110],[1880,80],[1880,640],[1320,670]];
    const kin=eo(seg(t,28.2,28.5));
    if(kin>0) L.panel(c,L.offPoly(ip,(1-kin)*700,0),g=>{ g.translate((1-kin)*700,0); paint(g,'#bfe6ff','#7fb0ff',{r:[1200,0,800,800],vig:0});
      if(t>31.1){ paint(g,'#fff27a','#ffb02e',{r:[1200,0,800,800],vig:0}); L.focus(g,1600,380,200,200,60,9+Math.floor(t*12),{w:.008,col:'#ff6a1a'}); }
      R.draw(g,R.kf(t,H_FACE_K),t); });
    L.sfx(c,'!!',1450,180,150,.1,t,31.12,{fill:L.RED});
  });
}
// activity line
const LINE=[]; (function(){ for(let i=0;i<=30;i++){ const x=170+i*(1600/30); let y; if(i<=14) y=330+Math.sin(i*1.7)*28+Math.sin(i*.7)*22; else y=700+Math.sin(i*1.3)*24; LINE.push([x,y]); } })();
const DROP=14;
function linePt(u){ // u in [0,30]
  const i=Math.min(29,Math.floor(u)), f=u-i; return [lerp(LINE[i][0],LINE[i+1][0],f),lerp(LINE[i][1],LINE[i+1][1],f)]; }
function h2(ctx,t){
  fullPanel(ctx,c=>{
    const z=1+.04*seg(t,32.1,36.3); const sh=H.shake(t,35.37,.35,14);
    c.save(); cam(c,960+sh[0],540+sh[1],z);
    paint(c,'#eaf5ff','#b8dcff');
    // axes
    L.stroke(c,[[150,180],[150,900],[1800,900]],8,{a:.02,b:.02,raw:true});
    for(let i=0;i<=30;i++){ const x=170+i*(1600/30); L.stroke(c,[[x,900],[x,915]],3,{a:0,b:0}); }
    // reveal progress
    let u; if(t<34.79) u=lerp(0,DROP,seg(t,32.3,34.79)); else if(t<35.05) u=DROP+seg(t,34.79,35.05); else u=lerp(DROP+1,30,seg(t,35.05,35.95));
    const pts=[]; for(let i=0;i<=Math.floor(u);i++) pts.push(LINE[i]); pts.push(linePt(u));
    if(pts.length>1){
      c.save(); c.beginPath(); c.moveTo(pts[0][0],900); pts.forEach(p=>c.lineTo(p[0],p[1])); c.lineTo(pts[pts.length-1][0],900); c.closePath(); const ag=c.createLinearGradient(0,300,0,900); ag.addColorStop(0,'rgba(255,120,30,.85)'); ag.addColorStop(1,'rgba(255,200,60,.5)'); c.fillStyle=ag; c.fill(); c.globalAlpha=.2; c.fillStyle=L.tone(c,.5); c.fill(); c.restore();
      L.stroke(c,pts,11,{raw:true,a:.01,b:.01});
    }
    // red circle at drop
    const dp=LINE[DROP+1]; PR.brushCircle(c,(LINE[DROP][0]+dp[0])/2,(LINE[DROP][1]+dp[1])/2,110,230,seg(t,35.15,35.5),12,.1);
    // chibi riding the pen
    let P;
    const tip=linePt(Math.min(u,DROP));
    if(t<34.79){ P=runPose(t,R.with(R.P0,{x:tip[0]-10,y:tip[1]-118,s:.5,chibi:1,wind:1,tdir:-1,turn:.3,e:{brow:.8,grit:1,lx:.6}}),1.2); }
    else if(t<35.0){ const hang=seg(t,34.79,35.0); P=R.with(R.P0,{x:LINE[DROP][0]+30+hang*25,y:LINE[DROP][1]-118,s:.5,chibi:1,ra:2.2,re:.5,la:2.2,le:.5,rl:.5,ll:-.3,rk:.6,lk:.6,feet:'right',wind:.3,e:{mode:'w',open:1.3,sweat:1,mo:.4,ly:.8}}); }
    else { const k=seg(t,35.0,35.37); const land=t>=35.37; P=R.with(R.P0,{x:LINE[DROP][0]+55+k*20,y:lerp(LINE[DROP][1]-118,880-118*.8,k*k),s:.5,chibi:1,ra:2.8,re:.2,la:2.8,le:.2,rl:.3,ll:-.3,feet:'right',lean:land?0:k*.6,sq:land?lerp(.6,1,eo(seg(t,35.37,35.8))):1,wind:land?.2:1.4,e:{mode:land?'x':'w',open:1.3,sweat:1,mo:land?.3:.9}}); }
    R.draw(c,P,t);
    c.restore();
    L.cap(c,'JANUARY',70,105,84,t,33.44);
    L.sfx(c,'WAAAH!',1350,300,120,.15,t,34.95,{t1:35.6,grow:.04});
    L.sfx(c,'THUD',1060,1000,120,-.08,t,35.37,{});
  });
}
function shotH(ctx,t){
  if(t<32.15){ h1(ctx,t); return; }
  wipe(ctx,t,32.15,.3,h1,h2,{dir:1});
}

// =============== SHOT I: BOSS (36.33 - 38.39) ===============
function shotI(ctx,t){
  fullPanel(ctx,c=>{
    const sh=H.shake(t,37.14,.7,26), sh0=H.shake(t,36.36,.35,14);
    c.save(); c.translate(sh[0]+sh0[0],sh[1]+sh0[1]);
    radial(c,960,420,['#ff4a2a','#c4101e','#5a0612','#1a0008'],1300); grad(c,G.bossBg,.18);
    L.focus(c,960,420,360,300,120,17+Math.floor(t*12),{col:'#ffb08a',w:.004});
    const rise=eo(seg(t,36.33,37.05));
    c.save(); c.translate(960,lerp(1150,520,rise)+Math.sin(t*2)*6); const zz=.78+.06*seg(t,37.14,38.4); c.scale(zz,zz);
    PR.boss(c,t,{glow:t>37.14?1:0,claw:seg(t,36.9,37.3)}); c.restore();
    // lightning
    if(t>36.33&&t<36.6){ const r=L.rng(3); const pts=[[1400,-20]]; for(let i=1;i<8;i++) pts.push([1400-i*40+(r()-.5)*120,i*70]); L.stroke(c,pts,16,{col:'#fff',raw:true,a:.05,b:.3}); }
    // tiny hero, trembling
    const P=R.with(R.P0,{x:250+Math.sin(t*70)*3,y:1080,s:1.05,ra:.6,re:2.2,la:.6,le:2.2,lFront:1,turn:.45,head:-.12,wind:.8,e:{mode:'w',open:1.3,sweat:1,mo:.4,ly:-1,lx:.6,brow:-.8}});
    R.draw(c,P,t);
    c.restore();
    L.sfx(c,'RUMBLE',140,330,96,-1.35,t,36.5,{fill:'#ffe14a',stag:.05});
    L.sfx(c,'RUMBLE',1790,560,96,1.35,t,36.6,{fill:'#ffe14a',stag:.05});
    L.cap(c,'BOSS',960,800,80,t,37.14,{align:'center',dx:0});
    L.title(c,"QUITTER'S DAY",1010,940,165,t,37.14,{slam:1,fill:L.YEL,inner:L.INK,outer:'#fff',rot:-.03,d:.16});
    flash(c,t,[36.34,37.14,37.24],.06);
  },{bg:'#3a0008'});
}

// =============== SHOT J: mid-January, year after year (38.39 - 42.84) ===============
const YEARS=[[38.84,'2019',2,-.06,-20],[41.15,'2020',3,.05,30],[41.47,'2021',5,-.03,-10],[41.85,'2022',6,.07,20]];
const J_K=[
  [38.39,{x:1560,y:770,s:1.25,chibi:1,flip:-1,ra:.3,re:.3,la:.3,le:.3,turn:.3,wind:.4,e:{brow:-.4,lx:.6,ly:-.5,sweat:.5}}],
  [38.84,{sq:.85,e:{mode:'x',mo:.5}},'s'],[39.2,{sq:1,e:{mode:'n',mo:0,brow:-.5}},'b'],
  [40.0,{ra:1.75,re:.1,rh:'point',e:{brow:.4,mo:.4,smile:.3,lx:.9,ly:0}},'b'],
  [41.0,{ra:1.7}],
  [41.15,{ra:.4,re:2.4,rh:'fist',la:.4,le:2.4,lFront:1,sq:.85,e:{mode:'x',mo:.5,sweat:1}},'s'],
  [41.4,{sq:1}],[41.47,{sq:.86}],[41.65,{sq:1}],[41.85,{sq:.82}],
  [42.3,{sq:1,ra:.5,re:2.2,e:{mode:'w',open:1.2,mo:.3,brow:-.7}}],
];
function shotJ(ctx,t){
  fullPanel(ctx,c=>{
    let sh=[0,0]; YEARS.forEach(y=>{ const s=H.shake(t,y[0]+.12,.25,12); sh[0]+=s[0]; sh[1]+=s[1]; });
    c.save(); c.translate(sh[0],sh[1]);
    paint(c,'#e6dcff','#a894ff');
    YEARS.forEach(([t0,yr,st,rt,dx],i)=>{
      const k=seg(t,t0-.12,t0+.06); if(k<=0) return;
      const y=lerp(-700,500,k*k)+(k>=1?-Math.sin(seg(t,t0+.06,t0+.3)*PI)*12:0);
      c.save(); c.translate(820+dx,y); c.rotate(rt);
      PR.calendar(c,620,720,'JAN '+yr,{hs:80,red:0,fn:(g,w,h)=>{ const gr=PR.monthGrid(g,w,h,st);
        const ck=i===0?seg(t,39.93,40.4):1; PR.brushCircle(g,0,gr.gy+gr.ch*2.5,w*.5,gr.ch*.75,ck,13,-.03); }});
      c.restore();
      if(t>t0&&t<t0+.4) PR.dust(c,820+dx,880,90,seg(t,t0,t0+.4),i+40);
    });
    const P=R.kf(t,J_K); R.draw(c,P,t);
    c.restore();
    L.title(c,'MID-JANUARY',880,985,110,t,40.57,{rot:-.03,fill:L.RED,inner:'#fff',outer:L.INK,sx:1});
    L.sfx(c,'THUD!',1520,330,110,.15,t,41.15,{t1:42.4});
  });
}

// =============== SHOT K: why? (42.84 - 44.91) ===============
const K_K=[
  [42.84,{x:960,y:1060,s:1.6,ra:.3,re:.3,la:.25,le:.3,head:-.05,turn:.2,wind:.3,e:{brow:-.2,lx:0,ly:0}}],
  [43.1,{ra:2.95,re:1.75,head:.22,turn:.3,e:{brow:-.8,wavy:1,lx:.3,ly:-.6,sweat:1}},'b'],
  [44.9,{head:.25}],
];
function shotK(ctx,t){
  fullPanel(ctx,c=>{
    c.save(); cam(c,960,560,1.0+.05*seg(t,42.84,44.91));
    paint(c,'#ffe2f1','#ffaed2');
    // swirl lines
    for(let i=0;i<5;i++){ const pts=[]; for(let j=0;j<30;j++){ const a=j*.4+t*1.5+i; const r=60+j*14; pts.push([300+i*340+Math.cos(a)*r*.4,250+Math.sin(a)*r*.25+i*30]); } c.save(); c.globalAlpha=.45; L.stroke(c,pts,4,{raw:true,a:.3,b:.3,col:'#d0408a'}); c.restore(); }
    const P=R.kf(t,K_K);
    R.draw(c,R.with(P,{re:P.re+(t>43.1?Math.sin(t*28)*.08:0)}),t);
    c.restore();
    PR.qmark(c,1450,300,L.pop(t,43.0,.3)*1.4,.2+Math.sin(t*3)*.08);
    PR.qmark(c,1650,200,L.pop(t,43.42,.3)*.9,-.15+Math.sin(t*3+1)*.08);
    PR.qmark(c,1290,140,L.pop(t,43.91,.3)*.7,.3+Math.sin(t*3+2)*.08);
    L.bubble(c,420,330,420,230,640,460,'WHY?!',110,t,42.99,{spiky:1,ff:L.F_SFX,font:''});
  });
}

// =============== SHOT L: start strong ... quit on schedule (44.91 - 49.73) ===============
function l1(c,t){
  paint(c,'#fff27a','#ff8a2a');
  L.speed(c,0,0,1920,1080,0,50,12,t,{th:8,len:700,sp:3600,col:'#fff'});
  const P=runPose(t,R.with(R.P0,{x:960,y:640,s:1.0,wind:1.4,tdir:-1,wdir:-.6,turn:.35,e:{brow:1,grit:1,lx:.8}}),1.1);
  if(t>45.49){ L.aura(c,1000,500,250,330,t,{col:'#ff4a1a',lw:8,fill:'#fff3a0',n:20}); }
  R.draw(c,P,t);
}
function l2(c,t){
  paint(c,'#c4f5ec','#4fb8b0');
  // giant clock
  c.save(); c.translate(1150,470);
  c.beginPath(); c.arc(0,0,400,0,TAU); c.fillStyle='#fff'; c.fill(); c.lineWidth=14; c.strokeStyle=L.INK; c.stroke();
  c.fillStyle='#fffbe8'; c.beginPath(); c.arc(0,0,380,0,TAU); c.fill(); c.lineWidth=26; c.strokeStyle='#ff8a1f'; c.beginPath(); c.arc(0,0,394,0,TAU); c.stroke();
  for(let i=0;i<60;i++){ const a=i/60*TAU, l=i%5?16:40; L.stroke(c,[[Math.cos(a)*(372-l),Math.sin(a)*(372-l)],[Math.cos(a)*372,Math.sin(a)*372]],i%5?3:9,{a:0,b:0}); }
  const tick=Math.floor((t-46.9)*2); const sa=tick/60*TAU-PI/2+.0;
  L.stroke(c,[[0,0],[Math.cos(sa)*330,Math.sin(sa)*330]],6,{a:0,b:.3,col:L.RED});
  L.stroke(c,[[0,0],[Math.cos(-PI/2+1.1)*200,Math.sin(-PI/2+1.1)*200]],18,{a:0,b:.4});
  L.stroke(c,[[0,0],[Math.cos(-PI/2+tick*.05)*300,Math.sin(-PI/2+tick*.05)*300]],12,{a:0,b:.4});
  c.beginPath(); c.arc(0,0,20,0,TAU); c.fillStyle=L.INK; c.fill();
  c.restore();
  floor(c,900,'#2f8a84');
  // faceplant chibi
  const k=seg(t,46.99,47.15);
  const P=R.with(R.P0,{x:lerp(330,470,k),y:lerp(640,850,k*k),s:1.05,chibi:1,lean:lerp(.4,1.55,eo(k)),ra:2.6,re:.2,la:2.6,le:.2,ll:-.4,rl:.5,lk:1.3,rk:1.0,feet:'right',wind:t>47.15?0:1,sq:t>47.15?lerp(.75,1,eo(seg(t,47.15,47.5))):1,e:{mode:'x',mo:.4,gloom:t>47.3?1:0}});
  R.draw(c,P,t);
  if(t>47.4){ c.save(); c.translate(630,780); PR.soul(c,t,seg(t,47.4,48.4)); c.restore(); }
  if(t>47.0&&t<47.5) PR.dust(c,650,890,80,seg(t,47.0,47.5),61);
}
function shotL(ctx,t){
  const L1=(g,tt)=>fullPanel(g,c=>{ l1(c,tt); L.title(c,'START STRONG',960,960,150,tt,45.49,{slam:1,rot:-.04}); });
  const L2=(g,tt)=>fullPanel(g,c=>{ const sh=H.shake(tt,47.12,.35,16); c.translate(sh[0],sh[1]); l2(c,tt);
    L.sfx(c,'THUD',330,420,150,-.1,tt,47.12,{});
    L.sfx(c,'TICK',1690,140,90,.1,tt,47.6,{fill:'#fff'}); L.sfx(c,'TOCK',1750,290,90,-.1,tt,48.1,{fill:'#fff'});
    L.title(c,'ON SCHEDULE',1150,1000,110,tt,48.55,{slam:1,rot:-.03,fill:L.RED,inner:'#fff'}); });
  wipe(ctx,t,46.95,.18,L1,L2,{dir:1,sl:380});
}

// =============== SHOT M: not lazy (49.73 - 51.53) ===============
const M_K=[
  [49.73,{x:960,y:820,s:1.1,tor:.08,head:.12,ra:.15,re:.15,la:.15,le:.15,shrug:-.4,wind:.1,e:{brow:-.4,open:.75,lx:0,ly:-.8,sweat:.6}}],
  [50.5,{e:{mode:'w',open:1.3,mo:.4,ly:-1}},'s'],
  [50.89,{sq:.72,e:{mode:'x',mo:.5}},'i'],
  [51.05,{sq:1.12,tor:-.05,head:-.08,shrug:0,ra:2.75,re:.3,la:.9,le:1.9,lFront:1,wind:1.2,e:{mode:'n',brow:1,grit:1,open:1,vein:1,ly:-.3}},'b'],
  [51.3,{sq:1}],
];
function stampImprint(c,k){
  c.save(); c.globalAlpha=k; c.rotate(-.14);
  c.lineWidth=18; c.strokeStyle=L.RED; c.strokeRect(-380,-150,760,300); c.lineWidth=6; c.strokeRect(-350,-122,700,244);
  c.fillStyle=L.RED; c.font=`210px ${L.F_TTL}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('LAZY',0,10);
  // grunge
  c.fillStyle='#fff'; c.globalAlpha=k*.8; const r=L.rng(4); for(let i=0;i<60;i++){ c.beginPath(); c.arc((r()-.5)*740,(r()-.5)*280,1.5+r()*4,0,TAU); c.fill(); }
  c.restore();
}
function shotMcore(c,t){
  paint(c,'#fff1cf','#ffc078');
  floor(c,960,'#d9905a');
  const P=R.kf(t,M_K);
  // stamp shadow
  const dsc=seg(t,49.9,50.85); if(t<50.89){ c.save(); c.globalAlpha=.6*dsc; c.fillStyle='rgba(80,30,60,.7)'; c.beginPath(); c.ellipse(960,700,380*dsc+40,150*dsc+20,-.14,0,TAU); c.fill(); c.restore(); }
  R.draw(c,P,t);
  if(t>=50.89){ c.save(); c.translate(960,700); stampImprint(c,1); c.restore(); }
  // the stamp block
  const sy = t<50.89 ? lerp(-900,370,Math.pow(seg(t,49.9,50.89),2.2)) : lerp(370,-900,eo(seg(t,50.95,51.3)));
  if(sy>-700){ c.save(); c.translate(960,sy); c.rotate(-.14);
    L.shape(c,[[-400,-20],[400,-20],[400,60],[-400,60]],7,{fill:L.RED,raw:true});
    L.shape(c,[[-330,-130],[330,-130],[380,-20],[-380,-20]],7,{fill:'#c9884a',tone:.35,raw:true});
    L.shape(c,PR.rrPts(-70,-600,140,480,30),7,{fill:'#6a3a1e',raw:true}); L.stroke(c,[[-40,-580],[-40,-150]],6,{col:'#fff',a:.1,b:.3});
    c.restore(); }
  // rejection slash
  const sk=seg(t,51.12,51.26);
  if(sk>0){ L.stroke(c,[[500,440],[lerp(500,1440,sk),lerp(440,960,sk)]],46,{a:.05,b:.3}); }
}
function shotM(ctx,t){
  fullPanel(ctx,c=>{ const sh=H.shake(t,50.89,.4,22); c.translate(sh[0],sh[1]); shotMcore(c,t);
    L.cap(c,'NOT',70,105,90,t,49.97,{inv:1});
    L.sfx(c,'SLAM!',1500,250,130,.15,t,50.89,{t1:51.3,fill:L.RED});
    flash(c,t,[50.89]);
  });
}

// =============== SHOT N: two forces (51.53 - 57.84) ===============
const N1_K=[
  [51.4,{x:560,y:1190,s:1.55,ra:.25,re:.3,la:.25,le:.3,turn:.4,head:-.06,wind:.4,e:{brow:.3,lx:.8,ly:-.9,mo:.3}}],
  [53.62,{e:{mode:'w',open:1.25,mo:.5,ly:-.9}},'s'],
];
function n1(c,t){
  paint(c,'#3a1f7a','#140a3a',{vig:.3});
  const gl=L.pop(t,53.62,.3);
  L.focus(c,1330,420,330,300,90,23+Math.floor(t*12),{w:.005,col:'#b89aff'});
  c.save(); c.translate(1330,430+Math.sin(t*2)*10); const bs=2.3*(1+.08*gl*(1-seg(t,53.9,54.3))); c.scale(bs,bs);
  // two halves: START (light) and QUIT (dark)
  PR.brain(c,t,gl>0?1:0,1);
  c.restore();
  // thought dots
  for(let i=0;i<3;i++){ const k=L.pop(t,51.8+i*.15,.2); c.beginPath(); c.arc(820+i*110,690-i*70,(14+i*8)*k,0,TAU); c.fillStyle='#ffd8ec'; c.fill(); c.lineWidth=4; c.strokeStyle=L.INK; if(k>0) c.stroke(); }
  R.draw(c,R.kf(t,N1_K),t);
}
const N2_K=[
  [54.0,{x:960,y:700,s:.85,ra:1.5,re:.05,la:1.5,le:.05,armS:1.25,ll:-.32,rl:.32,turn:0,wind:.8,e:{mode:'x',mo:.5,sweat:1}}],
  [55.18,{lean:-.16,x:900,tor:-.08,head:-.1},'b'],
  [56.3,{lean:-.12,x:920}],
  [56.97,{lean:.2,x:1030,tor:.1,head:.12},'b'],
  [57.9,{lean:.16}],
];
function split(c,f=.5){ const g=c.createLinearGradient(0,0,1920,0); g.addColorStop(0,'#ffcf4a'); g.addColorStop(f-.08,'#ff8a3a'); g.addColorStop(f+.08,'#6a3aa8'); g.addColorStop(1,'#2a1458'); c.fillStyle=g; c.fillRect(-300,-300,2600,1700); c.save(); c.globalCompositeOperation='multiply'; grad(c,G.vig,.28); c.restore(); }
function n2(c,t){
  split(c,.5+.06*(L.pop(t,55.18,.3)*(1-seg(t,56.97,57.3)))-.06*L.pop(t,56.97,.3));
  floor(c,960,'#3a2a50');
  const P=R.kf(t,N2_K);
  const pullL=L.pop(t,55.18,.3)*(1-seg(t,56.97,57.3)), pullR=L.pop(t,56.97,.3);
  const sxL=300-pullL*50+pullR*40, sxR=1640+pullR*60-pullL*40;
  let J=null;
  const Jc=R.joints(P,t);
  const wl=world(P,Jc.wrL), wr=world(P,Jc.wrR);
  c.save(); c.translate(sxL,560+Math.sin(t*4)*10); PR.startSpirit(c,t,1.3); c.restore();
  c.save(); c.translate(sxR,600+Math.sin(t*3)*8); PR.quitSpirit(c,t,1.15); c.restore();
  PR.rope(c,[sxL+180,610],wl,10); PR.rope(c,[sxR-195,640],wr,10);
  R.draw(c,P,t);
  if(t>55.18) L.cap(c,'START',sxL,870,96,t,55.18,{red:1,align:'center',dx:0});
  if(t>56.97) L.cap(c,'QUIT',sxR,880,96,t,56.97,{align:'center',dx:0});
  void J;
}
function shotN(ctx,t){
  const N1=(g,tt)=>fullPanel(g,c=>{ c.save(); cam(c,960,540,1+.05*seg(tt,51.5,54)); n1(c,tt); c.restore(); L.cap(c,'TWO FORCES',70,105,84,tt,52.49); });
  const N2=(g,tt)=>fullPanel(g,c=>{ n2(c,tt); L.sfx(c,'YANK!',600,220,110,-.15,tt,55.2,{t1:56.8}); L.sfx(c,'YANK!',1350,200,110,.15,tt,57.0,{}); });
  if(t<52){ shatterTo(ctx,t,51.45,.55,g=>{ fullPanel(g,c=>{ shotMcore(c,51.45); }); },N1,{cx:960,cy:520}); return; }
  wipe(ctx,t,54.0,.25,N1,N2,{vert:1,dir:1,sl:-200});
}

// =============== SHOT O: harness both (57.84 - 62.35) ===============
const O_K=[
  [57.84,{x:960,y:720,s:.95,ra:.6,re:.5,la:.6,le:.5,ll:-.25,rl:.25,turn:0,wind:.6,e:{brow:.6,mo:0,lx:0,ly:0}}],
  [58.56,{e:{brow:1,smile:.4},head:-.04},'b'],
  [59.16,{ra:.35,re:1.3,la:.35,le:1.3,lean:0,tor:-.05},'b'],
  [60.6,{ra:.3,re:1.45,la:.3,le:1.45,lean:0}],
  [60.85,{ra:.15,re:2.3,la:.15,le:2.3,tor:-.1,head:-.08,wind:1.4,sq:1.05,e:{grit:1,brow:1}},'b'],
  [61.5,{sq:1}],
];
function shotO(ctx,t){
  fullPanel(ctx,c=>{
    const sh=H.shake(t,60.85,.5,18); c.save(); cam(c,960+sh[0],540+sh[1],1+.06*seg(t,57.84,62.35));
    split(c,.5);
    if(t>60.85){ L.focus(c,960,450,360,380,110,31+Math.floor(t*12),{w:.006,col:'#fff3a0'}); }
    floor(c,980,'#3a2a50',-100,2200);
    const P=R.kf(t,O_K);
    const pull=eo(seg(t,59.16,59.6)), snap=L.pop(t,60.85,.35);
    const Jc=R.joints(P,t);
    const wl=world(P,Jc.wrL), wr=world(P,Jc.wrR);
    const lx=lerp(330,460,pull)+snap*60, rx=lerp(1600,1470,pull)-snap*60;
    c.save(); c.translate(lx,520+Math.sin(t*4)*12); PR.startSpirit(c,t,.85,{arms:false}); c.restore();
    c.save(); c.translate(rx,600+Math.sin(t*3)*8); PR.quitSpirit(c,t,.75,{arms:false}); c.restore();
    PR.rope(c,[lx+40,600],wl,lerp(60,8,pull)); PR.rope(c,[rx-40,650],wr,lerp(60,8,pull));
    if(t>60.85) L.aura(c,960,560,300,420,t,{col:'#ff4a1a',lw:9,fill:'#fff3a0',n:22});
    if(t>60.85){ // redraw spirits/ropes over the aura fill
      c.save(); c.translate(lx,520+Math.sin(t*4)*12); PR.startSpirit(c,t,.85,{arms:false}); c.restore();
      c.save(); c.translate(rx,600+Math.sin(t*3)*8); PR.quitSpirit(c,t,.75,{arms:false}); c.restore();
      PR.rope(c,[lx+40,600],wl,8); PR.rope(c,[rx-40,650],wr,8); }
    R.draw(c,P,t);
    const sp=L.pop(t,58.56,.2)*(1-seg(t,59,59.3)); if(sp>0) L.spark(c,985,420,60*sp,t,'#ffe14a');
    c.restore();
    L.title(c,'ADVANTAGE',960,140,150,t,60.85,{slam:1,rot:-.03});
    L.sfx(c,'SHING',1240,330,90,.1,t,58.56,{t1:59.4});
    flash(c,t,[60.85,61.0]);
  });
}

// =============== SHOT P: cliffhanger (62.35 - 65.4) ===============
const P_K=[
  [62.35,{x:470,y:1240,s:1.55,ra:.4,re:.4,la:.25,le:.3,turn:.45,head:-.04,wind:1,e:{brow:.9,lx:.9,ly:-.6,smile:.3}}],
  [62.63,{ra:2.85,re:.05,rh:'point',rhr:0,e:{grit:1,brow:1,smile:.5}},'b'],
  [64.25,{ra:2.18}],
];
function shotPcore(c,t){
  radial(c,1200,420,['#fff1a0','#ff8a1a','#c42a10','#2a0406'],1300); grad(c,G.bossBg,.15);
  const k=eio(seg(t,62.35,64.25));
  c.save(); cam(c,lerp(960,1180,k),lerp(540,470,k),1+.35*k);
  L.focus(c,1200,440,330,330,120,51+Math.floor(t*12),{col:'#fff6c8',w:.004});
  c.save(); c.translate(1200,450+Math.sin(t*2)*10); PR.startSpirit(c,t,3.0,{dark:1}); c.restore();
  c.restore();
  c.save(); const z2=1+.08*k; c.translate(960,540); c.scale(z2,z2); c.translate(-960,-540);
  R.draw(c,R.kf(t,P_K),t);
  c.restore();
  L.title(c,'START',1440,170,200,t,62.63,{slam:1,rot:-.05});
}
function shotP(ctx,t){
  fullPanel(ctx,c=>{
    const fr=t>=64.3;
    const tt=fr?64.3:t;
    if(fr){ const z=1+.03*seg(t,64.3,65.4); c.translate(960,540); c.scale(z,z); c.translate(-960,-540); }
    shotPcore(c,tt);
    if(fr){ c.save(); c.globalCompositeOperation='multiply'; c.fillStyle='rgba(200,150,90,.55)'; c.fillRect(-100,-100,2200,1300); c.globalCompositeOperation='source-over'; c.globalAlpha=.3; c.fillStyle=L.tone(c,.3); c.fillRect(-100,-100,2200,1300); c.restore();
      // TO BE CONTINUED arrow
      const k=eo(seg(t,64.3,64.6)); c.save(); c.setTransform(c.getTransform()); c.translate(lerp(2500,1130,k),940);
      const pts=[[-470,0],[-400,-75],[-400,-48],[470,-48],[470,48],[-400,48],[-400,75]];
      L.shape(c,pts,8,{raw:true,fill:'#ffd83a'}); c.lineWidth=6; c.strokeStyle=L.INK; L.poly(c,pts); c.stroke();
      c.fillStyle=L.INK; c.font=`64px ${L.F_TTL}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('TO BE CONTINUED',40,4);
      c.restore(); }
  },{bg:'#2a0406'});
}

// =============== timeline ===============
function draw(ctx,t){
  paperBg(ctx);
  if(t<3.06) shotA(ctx,t);
  else if(t<5.87) wipe(ctx,t,3.0,.28,shotA,shotB,{dir:1});
  else if(t<13.06){ wipe(ctx,t,5.8,.25,shotB,shotC,{dir:-1}); }
  else if(t<15.84) shatterTo(ctx,t,13.04,.6,g=>shotC(g,13.04),shotD,{cx:1120,cy:470,crack:1});
  else if(t<20.38) wipe(ctx,t,15.8,.25,shotD,shotE,{vert:1,dir:1,sl:-200});
  else if(t<26.41) shotF(ctx,t);
  else if(t<27.94) shotG(ctx,t);
  else if(t<36.33) wipe(ctx,t,27.9,.25,shotG,shotH,{dir:1});
  else if(t<38.39) shotI(ctx,t);
  else if(t<42.84) wipe(ctx,t,38.36,.22,shotI,shotJ,{vert:1,dir:-1,sl:200});
  else if(t<44.91) wipe(ctx,t,42.8,.22,shotJ,shotK,{dir:1});
  else if(t<49.73) wipe(ctx,t,44.87,.22,shotK,shotL,{dir:-1});
  else if(t<51.45) wipe(ctx,t,49.7,.2,shotL,shotM,{vert:1,dir:1,sl:-200});
  else if(t<57.84) shotN(ctx,t);
  else if(t<62.35) wipe(ctx,t,57.8,.25,shotN,shotO,{dir:1});
  else shotP0(ctx,t);
  // print grain
  ctx.save(); ctx.globalAlpha=.5; ctx.drawImage(G.grain,0,0,1920,1080); ctx.restore();
}
function shotP0(ctx,t){ wipe(ctx,t,62.3,.25,shotO,shotP,{dir:-1}); }

// =============== thumbnail ===============
function thumb(ctx){
  const t=7.3;
  radial(ctx,1480,420,['#ff4a2a','#c4101e','#5a0612','#1a0008'],1100); grad(ctx,G.bossBg,.15);
  L.focus(ctx,1500,380,300,260,90,5,{col:'#ff9a7a',w:.004});
  ctx.save(); ctx.translate(1480,600); ctx.scale(.9,.9); PR.boss(ctx,1.2,{glow:1,claw:1}); ctx.restore();
  const poly=[[-20,-20],[1120,-20],[820,1100],[-20,1100]];
  ctx.save(); L.poly(ctx,poly); ctx.clip();
  radial(ctx,480,420,['#fff6b0','#ffd23a','#ff8a1a','#e8401a'],900);
  L.focus(ctx,500,420,300,300,140,77,{w:.006,col:'#fff7d0'});
  const P=R.with(R.P0,{x:520,y:1880,s:4.0,turn:.35,head:-.08,wind:1.4,ra:.2,la:.2,e:{brow:1,grit:1,mo:.4,mw:1.15,lx:.95,ly:-.2,sweat:1,blinkOff:1,pupil:.85}});
  R.draw(ctx,P,t);
  ctx.restore();
  ctx.save(); L.poly(ctx,poly); ctx.lineWidth=44; ctx.strokeStyle='#fff'; ctx.stroke(); ctx.lineWidth=14; ctx.strokeStyle=L.INK; ctx.stroke(); ctx.restore();
  const fitT=(str,x,y,size,maxW,o)=>{ ctx.font=`${size}px ${L.F_TTL}`; const w=ctx.measureText(str).width; const k=Math.min(1,maxW/w); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); L.title(ctx,str,0,0,size,9,0,o); ctx.restore(); };
  fitT("QUITTER'S",1270,790,210,1220,{rot:-.05,ow:.32});
  fitT('DAY',1500,965,200,800,{fill:'#fff',inner:L.INK,outer:L.RED,rot:-.05,ow:.32});
}

window.__SH={shotA,shotB,shotC,shotD,shotE,shotF,shotG,shotH,shotI,shotJ,shotK,shotL,shotM,shotN,shotO,shotP};
window.STYLE={
  name:'Manga Training Arc',
  fonts:['64px "Bangers"','64px "Dela Gothic One"','700 64px "Comic Neue"'],
  setup(Hh){
    L.setupTones(); L.setupShards();
    G.grain=L.grain();
    G.sky=L.gradTone((x,y)=>.55*Math.pow(1-y,1.6)+.15*Math.pow(Math.abs(x-.5)*2,2));
    G.night=L.gradTone((x,y)=>{ const v=1-.85*Math.pow(1-y,.4); return 1-v; });
    G.vig=L.gradTone((x,y)=>{ const d=Math.hypot((x-.5)*1.2,(y-.5)); return Math.max(0,(d-.42)*1.6); });
    G.gloomC=L.gradTone((x,y)=>Math.max(0,.75-y*1.1));
    G.bossBg=(()=>{ const c=document.createElement('canvas'); c.width=2560; c.height=1440; const g=c.getContext('2d');
      const tone=L.gradTone((x,y)=>{ const d=Math.hypot((x-.5)*1.4,(y-.42)); return Math.max(0,.62-d*1.1); });
      g.fillStyle='#000'; g.fillRect(0,0,2560,1440);
      // invert: white dots on black
      g.globalCompositeOperation='source-over'; const m=document.createElement('canvas'); m.width=2560; m.height=1440; const mg=m.getContext('2d');
      mg.fillStyle='#fff'; mg.fillRect(0,0,2560,1440); mg.globalCompositeOperation='destination-in'; mg.drawImage(tone,0,0);
      g.drawImage(m,0,0); return c; })();
    // pre-rendered crowd cells
    const hairs=['bob','cap','buzz','bun','spiky','bob','cap','buzz','bun','cap','bob','buzz','bun','cap','bob','buzz'];
    G.cells=[];
    for(let i=0;i<16;i++){
      const c=document.createElement('canvas'); c.width=900; c.height=506; const g=c.getContext('2d');
      g.setTransform(900/1920,0,0,506/1080,0,0);
      const P=R.with(R.P0,{x:960,y:705,s:1.05,chibi:1,tor:.2+L.hash(i)*.1,head:.25+L.hash(i+3)*.15,lean:(L.hash(i+5)-.5)*.2,ra:.6,re:1.9,la:.3,le:.3,ll:-.5,rl:.5,lk:-1,rk:1,wind:0,hair:hairs[i],band:hairs[i]==='spiky'?1:0,hairCol:['#5a3418','#f2c14a','#2a2a2a','#e05a8a','#232a5c','#9a4a2a'][i%6],topCol:['#4ab0ff','#7ee05a','#ff5a8a','#b07aff','#ffb02e'][i%5],skinCol:['#ffd8bc','#e8b08a','#c88a5a','#ffe0c8'][i%4],e:{mode:i%3?'d':'n',open:.5,ly:.8,mo:.2,gloom:1}});
      couchScene(g,i*1.3,P,i%2?.8:0,{pal:i%4,px:(L.hash(i+8)-.5)*200});
      G.cells.push(c);
    }
  },
  draw(ctx,t,Hh){ draw(ctx,t); },
  thumb(ctx,Hh){ thumb(ctx); },
  sfx:[
    [0.05,'whoosh'],[1.78,'chime'],[3.0,'swish'],[3.15,'pop'],[3.55,'pop'],[4.76,'impact'],
    [5.8,'whoosh'],[6.92,'thud'],[8.1,'swish'],[8.37,'pop'],[8.86,'impact'],[9.48,'swish'],[11.6,'tick'],[12.24,'whoosh'],
    [13.04,'glitch'],[13.3,'swish'],[15.09,'ding'],
    [15.86,'buzz'],[16.47,'boing'],[16.85,'swish'],[17.3,'click'],[18.15,'whoosh'],[19.06,'impact'],
    [20.45,'scratch'],[22.41,'paper'],[24.45,'slidedown'],[24.98,'thud'],
    [26.45,'whoosh'],[27.07,'pop'],
    [27.9,'swish'],[29.17,'click'],[30.16,'riser'],[31.12,'ding'],[32.15,'swish'],[34.85,'slidedown'],[35.37,'thud'],
    [36.34,'impact'],[36.5,'heartbeat'],[37.14,'impact'],
    [38.84,'thud'],[39.93,'scratch'],[41.15,'paper'],[41.47,'paper'],[41.85,'paper'],
    [42.8,'swish'],[43.0,'boing'],[43.42,'pop'],
    [44.87,'whoosh'],[45.49,'riser'],[47.12,'thud'],[47.6,'tick'],[48.1,'tick'],[48.55,'ding'],
    [49.97,'pop'],[50.89,'impact'],[51.12,'swish'],[51.45,'glitch'],
    [52.49,'pop'],[53.62,'heartbeat'],[54.0,'whoosh'],[55.2,'swish'],[57.0,'swish'],
    [57.8,'swish'],[58.56,'chime'],[60.85,'impact'],
    [62.3,'whoosh'],[62.63,'riser'],[64.3,'scratch'],
  ],
};
})();
