// LIFE IS AN RPG — rooms / levels (side view, game platform look)
(function(){
const R7=window.R7, OL=R7.OL, TAU=Math.PI*2, GY=R7.GY=860;
const BOL='#251a45'; // background outline (slightly softer)
const L0=-400, L1=2320; // world extents drawn
function lg(ctx,y0,y1,stops){const g=ctx.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g;}
function box(ctx,x,y,w,h,r,fill,lw=5,ol=BOL){R7.rr(ctx,x,y,w,h,r);ctx.lineJoin='round';ctx.lineWidth=lw;ctx.strokeStyle=ol;ctx.stroke();ctx.fillStyle=fill;ctx.fill();}
R7.box=box; R7.lg=lg;

function floor(ctx,top,lip,plank,dark){
  ctx.fillStyle=top; ctx.fillRect(L0,GY,L1-L0,500);
  ctx.fillStyle=lip; ctx.fillRect(L0,GY,L1-L0,16);
  ctx.fillStyle=BOL; ctx.fillRect(L0,GY-4,L1-L0,6);
  ctx.strokeStyle=plank; ctx.lineWidth=4;
  for(let r=0;r<4;r++){ const y=GY+16+r*56; ctx.beginPath(); ctx.moveTo(L0,y+56); ctx.lineTo(L1,y+56); ctx.stroke();
    for(let x=L0+(r%2)*120;x<L1;x+=240){ ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y+56); ctx.stroke(); } }
  const g=ctx.createLinearGradient(0,GY,0,1100); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,dark||'rgba(10,5,30,.35)'); ctx.fillStyle=g; ctx.fillRect(L0,GY,L1-L0,500);
}
function wall(ctx,c0,c1,stripe){
  ctx.fillStyle=lg(ctx,-200,GY,[c0,c1]); ctx.fillRect(L0,-300,L1-L0,GY+300);
  if(stripe){ ctx.fillStyle=stripe; for(let x=L0;x<L1;x+=96) ctx.fillRect(x,-300,40,GY+300); }
  // baseboard
  ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(L0,GY-34,L1-L0,30); ctx.fillStyle='rgba(0,0,0,.18)'; ctx.fillRect(L0,GY-10,L1-L0,8);
}
// ---------------- fireworks ----------------
function fireworks(ctx,t,x0,y0,w,h){
  for(let i=0;i<14;i++){
    const st=i*0.55-0.6, age=t-st; if(age<0||age>1.6) continue;
    const bx=x0+w*(0.15+0.7*H.hash(i*3.1)), by=y0+h*(0.2+0.45*H.hash(i*7.7));
    const hue=[350,48,180,280,20][i%5]; const n=16, R=40+90*H.ease.out(H.clamp(age/0.9));
    const a=age<1?1:1-(age-1)/0.6;
    ctx.globalAlpha=H.clamp(a);
    if(age<0.25){ ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(bx,by+ (0.25-age)*500,4,0,TAU); ctx.fill(); }
    else for(let k=0;k<n;k++){ const an=k/n*TAU+i; const px=bx+Math.cos(an)*R, py=by+Math.sin(an)*R+age*age*40;
      ctx.strokeStyle=`hsl(${hue},100%,${65+(k%2)*15}%)`; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(bx+Math.cos(an)*R*0.75,by+Math.sin(an)*R*0.75+age*age*30); ctx.stroke(); }
  }
  ctx.globalAlpha=1;
}
R7.fireworks=fireworks;
function windowBox(ctx,t,x,y,w,h,mode){
  ctx.save(); R7.rr(ctx,x,y,w,h,12); ctx.clip();
  if(mode==='dawn'){ ctx.fillStyle=lg(ctx,y,y+h,['#ffb36b','#ffd98a','#fff1c4']); ctx.fillRect(x,y,w,h); const su=y+h*0.75-H.clamp((t-15.8)/2)*60; ctx.fillStyle='#fff6a0'; ctx.beginPath(); ctx.arc(x+w*0.5,su,60,0,TAU); ctx.fill(); }
  else if(mode==='day'){ ctx.fillStyle=lg(ctx,y,y+h,['#7fd3ff','#c9f0ff']); ctx.fillRect(x,y,w,h); ctx.fillStyle='#fff'; for(let i=0;i<3;i++){const cx=x+((i*170+t*14)%(w+200))-100,cy=y+60+i*70;ctx.beginPath();ctx.ellipse(cx,cy,60,22,0,0,TAU);ctx.ellipse(cx+30,cy-14,36,22,0,0,TAU);ctx.fill();} }
  else if(mode==='rain'){ ctx.fillStyle=lg(ctx,y,y+h,['#4d5478','#6a7094']); ctx.fillRect(x,y,w,h); ctx.strokeStyle='rgba(200,215,255,.55)'; ctx.lineWidth=3; for(let i=0;i<40;i++){ const rx=x+((H.hash(i)*w+ t*60)%w), ry=y+((H.hash(i+9)*h+t*900)%(h+40))-20; ctx.beginPath(); ctx.moveTo(rx,ry); ctx.lineTo(rx-8,ry+26); ctx.stroke(); } }
  else { ctx.fillStyle=lg(ctx,y,y+h,['#0f1238','#2b2468','#4a2f7a']); ctx.fillRect(x,y,w,h);
    ctx.fillStyle='#fff'; for(let i=0;i<30;i++){ const tw=0.5+0.5*Math.sin(t*3+i); ctx.globalAlpha=0.4+0.6*tw; ctx.fillRect(x+H.hash(i)*w,y+H.hash(i+50)*h*0.7,3,3);} ctx.globalAlpha=1;
    ctx.fillStyle='#fff6c8'; ctx.beginPath(); ctx.arc(x+w*0.78,y+h*0.22,30,0,TAU); ctx.fill(); ctx.fillStyle='#0f1238'; ctx.beginPath(); ctx.arc(x+w*0.78+14,y+h*0.22-8,26,0,TAU); ctx.fill();
    if(mode==='midnight') fireworks(ctx,t,x,y,w,h);
  }
  // skyline
  ctx.fillStyle=mode==='dawn'?'#c76a7a':mode==='day'?'#8fb6d8':'#151236';
  for(let i=0;i<9;i++){ const bw=40+H.hash(i+3)*50, bh=60+H.hash(i+1)*120; const bx=x+i*(w/8)-20; ctx.fillRect(bx,y+h-bh,bw,bh);
    if(mode!=='day'&&mode!=='dawn'){ ctx.fillStyle='#ffd86b'; for(let j=0;j<4;j++) if(H.hash(i*9+j)>0.5) ctx.fillRect(bx+8+(j%2)*18,y+h-bh+14+Math.floor(j/2)*26,8,10); ctx.fillStyle='#151236'; } }
  ctx.restore();
  // frame
  ctx.lineWidth=16; ctx.strokeStyle='#f1ecff'; R7.rr(ctx,x,y,w,h,12); ctx.stroke(); ctx.lineWidth=5; ctx.strokeStyle=BOL; R7.rr(ctx,x-8,y-8,w+16,h+16,16); ctx.stroke();
  ctx.lineWidth=10; ctx.strokeStyle='#f1ecff'; ctx.beginPath(); ctx.moveTo(x+w/2,y); ctx.lineTo(x+w/2,y+h); ctx.moveTo(x,y+h*0.45); ctx.lineTo(x+w,y+h*0.45); ctx.stroke();
  box(ctx,x-24,y+h+4,w+48,22,8,'#f1ecff');
}
R7.windowBox=windowBox;

R7.calendar=function(ctx,x,y,w,h,o={}){
  ctx.save(); ctx.translate(x,y); ctx.rotate(o.rot||0);
  box(ctx,-w/2,0,w,h,18,'#fffaf0',8,OL);
  ctx.save(); R7.rr(ctx,-w/2,0,w,h*0.28,18); ctx.clip(); ctx.fillStyle='#ff3b5c'; ctx.fillRect(-w/2,0,w,h*0.28); ctx.restore();
  ctx.lineWidth=8; ctx.strokeStyle=OL; ctx.beginPath(); ctx.moveTo(-w/2,h*0.28); ctx.lineTo(w/2,h*0.28); ctx.stroke();
  for(const sx of [-0.3,0.3]){ box(ctx,sx*w-8,-22,16,44,8,'#c8c4e0',5,OL); }
  R7.txt(ctx,o.month||'JAN',0,h*0.15,{font:`${Math.round(h*0.16)}px ${R7.F1}`,sw:0,drop:false,fill:'#fff'});
  R7.txt(ctx,o.day||'1',0,h*0.64,{font:`${Math.round(h*0.52)}px ${R7.F1}`,sw:0,drop:false,fill:OL});
  ctx.restore();
};

R7.bedroom=function(ctx,t,o={}){
  const mode=o.mode||'night';
  const night=mode!=='dawn';
  wall(ctx, night?'#3a3888':'#f2a37e', night?'#2a2768':'#d07890', night?'rgba(255,255,255,.035)':'rgba(255,255,255,.08)');
  windowBox(ctx,t,1560,190,300,370,mode);
  // poster
  ctx.save(); ctx.translate(760,330); ctx.rotate(-0.03); box(ctx,-95,-130,190,260,10,night?'#ff6b8b':'#ff8f9f',5); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.moveTo(0,-90); ctx.lineTo(18,40); ctx.lineTo(-18,40); ctx.closePath(); ctx.fill(); ctx.fillStyle=BOL; ctx.fillRect(-40,40,80,14); ctx.fillRect(-8,54,16,40); ctx.restore();
  if(o.cal!==false) R7.calendar(ctx,1270,170,o.calW||300,o.calH||340,{});
  // shelf with trophies
  floor(ctx, night?'#5b3f78':'#c98a7a', night?'#7a5aa0':'#e8a898', night?'#4a3166':'#b07466');
  // rug
  ctx.fillStyle=night?'#2fb7c0':'#4fd6c8'; ctx.beginPath(); ctx.ellipse(1250,GY+80,360,46,0,0,TAU); ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=BOL; ctx.stroke();
  // bed
  box(ctx,170,450,70,410,16,'#a0607a',6);
  box(ctx,200,690,720,110,18,'#a0607a',6);
  box(ctx,215,640,690,70,26,'#ffffff',6);
  box(ctx,235,590,190,70,30,'#e9e4ff',6);
  if(o.blanket!==false){ ctx.beginPath(); ctx.moveTo(400,640); ctx.quadraticCurveTo(650,600,915,646); ctx.lineTo(920,760); ctx.quadraticCurveTo(650,780,390,752); ctx.closePath(); ctx.lineWidth=6; ctx.strokeStyle=BOL; ctx.stroke(); ctx.fillStyle=night?'#ff5c86':'#ff7a9a'; ctx.fill(); ctx.fillStyle='rgba(255,255,255,.25)'; for(let i=0;i<5;i++) ctx.fillRect(430+i*100,660,40,90); }
  box(ctx,230,800,40,60,6,'#7a4060',5); box(ctx,860,800,40,60,6,'#7a4060',5);
  // nightstand + clock
  box(ctx,950,690,170,170,12,'#8a5a7a',6); box(ctx,965,740,140,40,8,'#a8708f',4); ctx.fillStyle=BOL; ctx.fillRect(1022,756,26,8);
  if(o.clock==='alarm'){
    const ring=o.ring||0; const sh=ring?Math.sin(t*70)*0.12*ring:0;
    ctx.save(); ctx.translate(1035,640); ctx.rotate(sh);
    for(const sx of [-1,1]){ ctx.beginPath(); ctx.arc(sx*30,-40,16,0,TAU); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0,0,46,0,TAU); ctx.fillStyle='#ff3b5c'; ctx.fill(); ctx.lineWidth=6; ctx.stroke(); ctx.beginPath(); ctx.arc(0,0,34,0,TAU); ctx.fillStyle='#fff'; ctx.fill(); ctx.stroke();
    ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-24); ctx.moveTo(0,0); ctx.lineTo(18,6); ctx.stroke();
    ctx.restore();
    if(ring){ ctx.strokeStyle='#ffd23f'; ctx.lineWidth=7; ctx.lineCap='round'; for(const sx of [-1,1]) for(let i=0;i<3;i++){ const a=-0.6+i*0.6; ctx.beginPath(); ctx.moveTo(1035+sx*(64)*Math.cos(a),640+64*Math.sin(a)-20); ctx.lineTo(1035+sx*(88+Math.sin(t*40)*6)*Math.cos(a),640+(88)*Math.sin(a)-20); ctx.stroke(); } }
  } else {
    box(ctx,965,610,140,80,14,'#1d1736',6,OL);
    const txt=o.clockTxt||'2:00', glow=o.clockGlow||0;
    ctx.save(); if(glow){ ctx.shadowColor='#ff3b5c'; ctx.shadowBlur=30*glow; }
    ctx.fillStyle='#ff4d6a'; ctx.font=`50px ${R7.F2}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,1035,652); ctx.restore();
  }
  // lamp
  box(ctx,1130,560,26,130,4,'#c8c4e0',4); ctx.beginPath(); ctx.moveTo(1095,560); ctx.lineTo(1190,560); ctx.lineTo(1170,500); ctx.lineTo(1115,500); ctx.closePath(); ctx.fillStyle=night&&o.lamp?'#fff2a8':'#ffd9a0'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=BOL; ctx.stroke();
};

R7.gym=function(ctx,t,o={}){
  wall(ctx,'#30346a','#1f2148','rgba(255,255,255,.03)');
  // mirrors
  for(let i=0;i<3;i++){ const x=150+i*330; box(ctx,x,150,300,560,10,'#8fb8e8',6); ctx.save(); R7.rr(ctx,x,150,300,560,10); ctx.clip(); ctx.fillStyle=lg(ctx,150,710,['#a8d0ff','#5f7fc0']); ctx.fillRect(x,150,300,560); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(x+40+((t*20)%300),150); ctx.lineTo(x+110+((t*20)%300),150); ctx.lineTo(x+((t*20)%300)-60,710); ctx.lineTo(x+((t*20)%300)-130,710); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // neon sign
  const fl=(H.noise(t*9,3)>-0.85)?1:0.35;
  ctx.save(); ctx.shadowColor='#ff3b9c'; ctx.shadowBlur=40*fl; ctx.globalAlpha=0.5+0.5*fl;
  ctx.font=`150px ${R7.F1}`; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.lineWidth=12; ctx.strokeStyle='#ff5cb4'; ctx.strokeText('GYM',1480,250); ctx.fillStyle='#ffd0ec'; ctx.fillText('GYM',1480,250); ctx.restore();
  // rack
  box(ctx,1200,520,580,24,6,'#5b5f8f',5); box(ctx,1200,640,580,24,6,'#5b5f8f',5); box(ctx,1210,500,24,360,6,'#44476e',5); box(ctx,1746,500,24,360,6,'#44476e',5);
  for(let r=0;r<2;r++) for(let i=0;i<5;i++){ const x=1270+i*105, y=500+r*120; const c=['#ff3b5c','#ffd23f','#22c6b6','#7a5cff','#3fe06f'][i];
    box(ctx,x-30,y-4,60,10,4,'#9aa0c8',4); box(ctx,x-40,y-22,20,44,6,c,4); box(ctx,x+20,y-22,20,44,6,c,4); }
  floor(ctx,'#2f2f48','#4a4a6a','#262640');
  ctx.fillStyle='#ffd23f'; ctx.fillRect(L0,GY+90,L1-L0,10);
  // bench
  box(ctx,560,760,360,34,14,'#ff3b5c',6); box(ctx,600,790,24,70,4,'#5b5f8f',5); box(ctx,860,790,24,70,4,'#5b5f8f',5);
};

R7.kitchen=function(ctx,t,o={}){
  wall(ctx,'#ffd2a3','#f6a985');
  // tile backsplash
  ctx.fillStyle='#fff3e6'; ctx.fillRect(L0,520,L1-L0,180); ctx.strokeStyle='rgba(200,130,110,.5)'; ctx.lineWidth=3; for(let x=L0;x<L1;x+=60){ctx.beginPath();ctx.moveTo(x,520);ctx.lineTo(x,700);ctx.stroke();} for(let y=520;y<700;y+=60){ctx.beginPath();ctx.moveTo(L0,y);ctx.lineTo(L1,y);ctx.stroke();}
  windowBox(ctx,t,1000,200,360,280,'day');
  // cabinets
  for(let i=0;i<3;i++) box(ctx,380+i*200,160,180,300,12,'#7fd6c2',6);
  for(let i=0;i<3;i++) box(ctx,1440+i*180,160,160,300,12,'#7fd6c2',6);
  ctx.fillStyle=BOL; for(let i=0;i<3;i++) ctx.fillRect(540+i*200,420,10,30);
  // fridge
  box(ctx,80,240,260,620,26,'#f4f6ff',7); ctx.fillStyle=BOL; ctx.fillRect(80,470,260,6); box(ctx,300,300,16,120,6,'#c8c4e0',4); box(ctx,300,520,16,160,6,'#c8c4e0',4);
  ctx.fillStyle='#ff3b5c'; ctx.beginPath(); ctx.arc(150,320,14,0,TAU); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.fillRect(190,300,40,30);
  // counter
  box(ctx,360,700,1560,40,8,'#fff8ee',6); box(ctx,380,740,1520,120,8,'#64b8a6',6);
  for(let i=0;i<7;i++){ ctx.fillStyle=BOL; ctx.fillRect(420+i*215,770,60,8); }
  // fruit bowl + plant
  ctx.fillStyle='#ff5a4f'; ctx.beginPath(); ctx.arc(1560,676,22,0,TAU); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(1600,680,20,0,TAU); ctx.fill(); ctx.fillStyle='#5fd35f'; ctx.beginPath(); ctx.arc(1580,664,18,0,TAU); ctx.fill();
  box(ctx,1500,684,160,20,10,'#fff',4);
  floor(ctx,'#f0e6ff','#ffffff','#d8cdea','rgba(80,40,90,.25)');
  ctx.fillStyle='rgba(120,90,170,.14)'; for(let x=L0;x<L1;x+=120) for(let r=0;r<4;r++) if(((x/120)+r)%2===0) ctx.fillRect(x,GY+16+r*56,120,56);
};

R7.living=function(ctx,t,o={}){
  const sad=o.sad||0;
  wall(ctx, sad?'#4a3f74':'#8a72c0', sad?'#2e2752':'#5f4a96','rgba(255,255,255,.04)');
  windowBox(ctx,t,820,180,330,330, sad?'rain':'day');
  // picture frames
  box(ctx,300,240,160,120,8,'#ffd23f',5); box(ctx,320,258,120,84,4,sad?'#5fa0b0':'#7fe0f0',4);
  box(ctx,500,280,110,140,8,'#ff8f9f',5);
  // TV + stand
  box(ctx,1260,420,360,220,16,'#141028',7,OL); ctx.save(); R7.rr(ctx,1276,436,328,188,8); ctx.clip(); ctx.fillStyle=o.tvOn?lg(ctx,436,624,['#5fb4ff','#7a5cff']):'#221c3e'; ctx.fillRect(1276,436,328,188); ctx.fillStyle='rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(1300,436); ctx.lineTo(1380,436); ctx.lineTo(1320,624); ctx.lineTo(1240,624); ctx.fill(); ctx.restore();
  box(ctx,1220,660,440,200,12,'#6a4a7e',6); box(ctx,1240,700,190,120,8,'#8a6a9e',4); box(ctx,1450,700,190,120,8,'#8a6a9e',4);
  // door w/ EXIT
  box(ctx,1720,300,230,560,10,'#c08a5a',7); box(ctx,1750,340,170,200,6,'#d8a070',4); box(ctx,1750,580,170,240,6,'#d8a070',4); ctx.beginPath(); ctx.arc(1760,600,12,0,TAU); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.stroke();
  box(ctx,1760,236,150,50,8,'#1d1736',5,OL); ctx.save(); ctx.shadowColor='#3fe06f'; ctx.shadowBlur=20; R7.txt(ctx,'GYM',1835,262,{font:`40px ${R7.F2}`,sw:0,drop:false,fill:'#3fe06f'}); ctx.restore();
  // lamp
  box(ctx,140,380,20,480,4,'#c8c4e0',4); ctx.beginPath(); ctx.moveTo(80,380); ctx.lineTo(220,380); ctx.lineTo(190,300); ctx.lineTo(110,300); ctx.closePath(); ctx.fillStyle='#ffe7a0'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=BOL; ctx.stroke();
  floor(ctx, sad?'#4a3a5a':'#9a6a5a', sad?'#5e4a70':'#b88070', sad?'#3a2c48':'#865848');
  ctx.fillStyle=sad?'#5a4a8a':'#ff9f6b'; ctx.beginPath(); ctx.ellipse(640,GY+70,420,44,0,0,TAU); ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=BOL; ctx.stroke();
  if(o.pizzaBox){ ctx.save(); ctx.translate(1000,GY+30); ctx.rotate(-0.05); box(ctx,-90,-24,180,30,6,'#e8c08a',5); R7.txt(ctx,'PIZZA',0,-8,{font:`22px ${R7.F2}`,sw:0,drop:false,fill:'#e5413c'}); ctx.restore(); }
};
R7.couch=function(ctx,x,y,s,o={}){ // front-layer couch (character sits on it). x center, y floor
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  const c=o.c||'#ff6b6b', cS=o.cS||'#d84a5a';
  box(ctx,-330,-330,660,220,46,cS,7,OL);
  box(ctx,-300,-300,290,150,36,c,6,OL); box(ctx,10,-300,290,150,36,c,6,OL);
  box(ctx,-340,-150,680,100,30,c,7,OL);
  box(ctx,-400,-260,110,220,44,c,7,OL); box(ctx,290,-260,110,220,44,c,7,OL);
  box(ctx,-340,-60,680,40,12,cS,6,OL);
  box(ctx,-320,-24,30,24,4,'#3d2a50',4); box(ctx,290,-24,30,24,4,'#3d2a50',4);
  ctx.restore();
};
R7.SEAT=-150; // couch seat top relative to floor (at s=1)

R7.outdoor=function(ctx,t,o={}){
  const cx=o.scroll||0; const sky=o.sky||['#7fd0ff','#c8efff','#fff0cf'];
  ctx.fillStyle=lg(ctx,-300,GY,sky); ctx.fillRect(L0,-300,L1-L0,GY+400);
  ctx.fillStyle='#fff7b0'; ctx.beginPath(); ctx.arc(1550,220,90,0,TAU); ctx.fill(); ctx.fillStyle='rgba(255,250,200,.35)'; ctx.beginPath(); ctx.arc(1550,220,140,0,TAU); ctx.fill();
  // clouds
  ctx.fillStyle='#fff'; for(let i=0;i<6;i++){ const w=2600; const x=((i*470-cx*0.1-t*12)%w+w)%w-400, y=120+H.hash(i)*200; ctx.beginPath(); ctx.ellipse(x,y,90,30,0,0,TAU); ctx.ellipse(x+50,y-22,56,34,0,0,TAU); ctx.ellipse(x-40,y-10,46,26,0,0,TAU); ctx.fill(); }
  // far hills
  const hill=(par,col,base,amp,f,sd)=>{ ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(L0,GY+10); for(let x=L0;x<=L1;x+=40){ const wx=x+cx*par; ctx.lineTo(x,base-amp*(0.5+0.5*Math.sin(wx*f+sd))-amp*0.4*Math.sin(wx*f*2.3+sd*2)); } ctx.lineTo(L1,GY+10); ctx.closePath(); ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='rgba(37,26,69,.35)'; ctx.stroke(); };
  hill(0.2,'#a9c8ff',600,120,0.003,1); hill(0.45,'#7fd6a8',700,110,0.005,2);
  // trees
  for(let i=-2;i<14;i++){ const w=260; const x=((i*w-cx*0.7)%(w*14)+w*14)%(w*14)-400; const h=120+H.hash(i+40)*80; ctx.fillStyle='#7a4a3a'; ctx.fillRect(x-8,GY-h*0.5,16,h*0.5); ctx.beginPath(); ctx.arc(x,GY-h*0.6,h*0.35,0,TAU); ctx.fillStyle='#3fb36a'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='rgba(37,26,69,.5)'; ctx.stroke(); ctx.fillStyle='rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(x+h*0.1,GY-h*0.7,h*0.14,0,TAU); ctx.fill(); }
  // ground tiles
  const pit=o.pit; // [x0,x1] in world (screen-space after scroll)
  const T=80;
  for(let k=-6;k<34;k++){
    const x=k*T-((cx%T)+T)%T; const wx=x+cx;
    if(pit && wx+T>pit[0] && wx<pit[1]) continue;
    ctx.fillStyle='#b8734a'; ctx.fillRect(x,GY,T,400); ctx.fillStyle='#a0603a'; if(((Math.floor(wx/T))%2+2)%2) ctx.fillRect(x,GY+40,T,40); ctx.fillRect(x+((Math.floor(wx/T)%2+2)%2)*40,GY+120,40,40);
    ctx.fillStyle='#5fd35f'; ctx.fillRect(x,GY-6,T,30); ctx.fillStyle='#3fae4a'; ctx.fillRect(x,GY+20,T,8); ctx.fillStyle='#8af07a'; ctx.fillRect(x,GY-6,T,7);
  }
  ctx.fillStyle=OL; if(!pit) ctx.fillRect(L0,GY-10,L1-L0,6);
  if(pit){ const a=pit[0]-cx, b=pit[1]-cx; ctx.fillRect(L0,GY-10,a-L0,6); ctx.fillRect(b,GY-10,L1-b,6); ctx.fillRect(a-3,GY-10,6,500); ctx.fillRect(b-3,GY-10,6,500);
    ctx.fillStyle=lg(ctx,GY,1100,['#2a1a40','#0d0820']); ctx.fillRect(a+3,GY-4,b-a-6,500); }
};

R7.holo=function(ctx,t,o={}){
  const c0=o.c0||'#1a1645', c1=o.c1||'#0b0a24';
  const g=ctx.createRadialGradient(960,420,50,960,420,1300); g.addColorStop(0,c0); g.addColorStop(1,c1); ctx.fillStyle=g; ctx.fillRect(L0,-300,L1-L0,1700);
  // perspective grid floor
  ctx.save(); ctx.strokeStyle=o.grid||'rgba(80,220,255,.35)'; ctx.lineWidth=3;
  for(let i=-20;i<=20;i++){ ctx.beginPath(); ctx.moveTo(960+i*40,GY-60); ctx.lineTo(960+i*260,1300); ctx.stroke(); }
  for(let k=0;k<12;k++){ const f=((k+(t*0.6)%1)/12); const y=GY-60+Math.pow(f,2)*560; ctx.globalAlpha=f; ctx.beginPath(); ctx.moveTo(L0,y); ctx.lineTo(L1,y); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle=o.grid||'rgba(80,220,255,.35)'; ctx.fillRect(L0,GY-62,L1-L0,3);
  // floating particles
  for(let i=0;i<40;i++){ const x=(H.hash(i)*2400-200), y=((H.hash(i+7)*1100 - t*(20+H.hash(i+3)*40))%1100+1100)%1100; ctx.globalAlpha=0.3+0.4*H.hash(i+2); ctx.fillStyle=o.part||'#7fe8ff'; ctx.fillRect(x,y,4,4); }
  ctx.globalAlpha=1;
};

R7.arena=function(ctx,t,o={}){
  const g=ctx.createRadialGradient(1200,500,60,1200,500,1400); g.addColorStop(0,'#5a1040'); g.addColorStop(0.5,'#2a0828'); g.addColorStop(1,'#0e0412'); ctx.fillStyle=g; ctx.fillRect(L0,-300,L1-L0,1700);
  // spotlights
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const [x,a] of [[700,0.35],[1700,-0.35]]){ ctx.save(); ctx.translate(x,-100); ctx.rotate(a+Math.sin(t*0.8+x)*0.05); const sg=ctx.createLinearGradient(0,0,0,1000); sg.addColorStop(0,'rgba(255,80,120,.25)'); sg.addColorStop(1,'rgba(255,80,120,0)'); ctx.fillStyle=sg; ctx.beginPath(); ctx.moveTo(-30,0); ctx.lineTo(30,0); ctx.lineTo(260,1000); ctx.lineTo(-260,1000); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
  // floor
  ctx.fillStyle='#24102e'; ctx.fillRect(L0,GY,L1-L0,500); ctx.fillStyle='#3a1a48'; ctx.fillRect(L0,GY,L1-L0,14); ctx.fillStyle=OL; ctx.fillRect(L0,GY-4,L1-L0,6);
  ctx.strokeStyle='#120818'; ctx.lineWidth=5; for(let i=0;i<8;i++){ const x=H.hash(i)*2200-100; ctx.beginPath(); ctx.moveTo(x,GY+14); ctx.lineTo(x+40,GY+60); ctx.lineTo(x+10,GY+110); ctx.stroke(); }
  // embers
  for(let i=0;i<50;i++){ const x=H.hash(i)*2400-200, y=1100-((t*(60+H.hash(i+1)*90)+H.hash(i+4)*1200)%1300); ctx.globalAlpha=0.6*H.hash(i+9)+0.2; ctx.fillStyle=i%3?'#ff6b4a':'#ffd23f'; ctx.beginPath(); ctx.arc(x+Math.sin(t*2+i)*20,y,3+H.hash(i+5)*3,0,TAU); ctx.fill(); }
  ctx.globalAlpha=1;
};
})();
