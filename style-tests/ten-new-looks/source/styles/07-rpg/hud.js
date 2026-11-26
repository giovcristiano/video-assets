// LIFE IS AN RPG — HUD, popups, toasts, captions, transitions
(function(){
const R7=window.R7, OL=R7.OL, TAU=Math.PI*2, kf=R7.kf;
const F1=R7.F1, F2=R7.F2;
// ---------- stats over time ----------
const HPk=[[0,72],[4.85,72],[5.35,100,'out'],[25.3,100],[25.55,46,'out'],[58.6,46],[61.2,100,'out']];
const ENk=[[0,55],[4.85,55],[5.35,100,'out'],[20.3,100],[21.4,72],[25.3,66],[25.55,14,'out'],[58.6,14],[61.2,92,'out']];
const MOk=[[0,68],[4.85,68],[5.35,100,'out'],[22.41,100],[22.65,20,'out'],[24.5,20],[25.5,8],[58.6,8],[61.2,100,'out']];
R7.stat=(k,t)=>kf(t,k==='hp'?HPk:k==='en'?ENk:MOk);
// XP events
R7.XPT=[13.74,13.98,14.22,14.46,14.7,14.94,15.18,16.47,17.79];
R7.xp=t=>{ if(t>=19.06) return H.clamp((t-19.06)*0.05)*0.12+ (t>=57.84? H.tw(t,59,61.2)*0.55:0); let n=0; for(const x of R7.XPT) if(t>=x+0.35) n+= H.clamp((t-x-0.35)/0.25); return n/9*0.92 + H.tw(t,18.9,19.06,'in')*0.08; };
R7.lv=t=>t>=19.06?2:1;

function bar(ctx,x,y,w,h,v,trail,c0,c1,label,t){
  R7.rr(ctx,x,y,w,h,h/2); ctx.fillStyle='#0d0a1f'; ctx.fill();
  ctx.save(); R7.rr(ctx,x,y,w,h,h/2); ctx.clip();
  if(trail>v){ ctx.fillStyle='#fff'; ctx.fillRect(x,y,w*trail/100,h); }
  const g=ctx.createLinearGradient(0,y,0,y+h); g.addColorStop(0,c0); g.addColorStop(1,c1); ctx.fillStyle=g; ctx.fillRect(x,y,w*v/100,h);
  ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect(x,y+3,w*v/100,h*0.28);
  // segment ticks
  ctx.fillStyle='rgba(13,10,31,.45)'; for(let i=1;i<10;i++) ctx.fillRect(x+w*i/10-1.5,y,3,h);
  if(v>=99.5){ const sx=((t*1.4)%1.6)*w*1.2-w*0.2; const sg=ctx.createLinearGradient(x+sx-60,0,x+sx+60,0); sg.addColorStop(0,'rgba(255,255,255,0)'); sg.addColorStop(0.5,'rgba(255,255,255,.7)'); sg.addColorStop(1,'rgba(255,255,255,0)'); ctx.fillStyle=sg; ctx.fillRect(x,y,w,h); }
  ctx.restore();
  R7.rr(ctx,x,y,w,h,h/2); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke();
  R7.txt(ctx,label,x-14,y+h/2+1,{font:`26px ${F2}`,align:'right',sw:7,dd:3,fill:'#fff'});
  if(v<25){ const bl=0.5+0.5*Math.sin(t*12); ctx.save(); ctx.globalAlpha=0.5*bl; R7.rr(ctx,x-4,y-4,w+8,h+8,h/2+4); ctx.lineWidth=6; ctx.strokeStyle='#ff3b5c'; ctx.stroke(); ctx.restore(); }
}
R7.hud=function(ctx,t,o={}){
  const a=o.alpha==null?1:o.alpha; if(a<=0) return;
  ctx.save(); ctx.globalAlpha=a;
  const x=30,y=26;
  // panel
  R7.rr(ctx,x,y,610,212,30); ctx.fillStyle='rgba(20,14,48,.78)'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.stroke();
  // portrait
  ctx.save(); ctx.beginPath(); ctx.arc(x+92,y+96,66,0,TAU); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.lineWidth=7; ctx.strokeStyle=OL; ctx.stroke(); ctx.clip();
  ctx.fillStyle='#ff9fb8'; ctx.fillRect(x+20,y+20,150,160);
  const mood=o.mood!=null?o.mood:(R7.stat('mo',t)/100);
  const P=R7.pose({eye:mood<0.3?0.55:1,brow:mood<0.3?-0.9:0.6,mouth:mood<0.3?'flat':mood>0.95?'grin':'smile',bags:mood<0.3?1:0,happy:0,_t:t});
  P.eye*=1-H.blink(t,4);
  ctx.translate(x+86,y+112); ctx.scale(0.62,0.62); R7.head(ctx,P,R7.PAL);
  ctx.restore();
  // level badge
  const lv=R7.lv(t), lvp=H.pop(t,19.06,0.5);
  ctx.save(); ctx.translate(x+150,y+168); const ls=t>=19.06?0.6+0.4*lvp:1; ctx.scale(ls,ls);
  R7.rr(ctx,-44,-24,88,48,14); ctx.fillStyle=t>=19.06&&t<20?'#fff':'#ff3b5c'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke();
  R7.txt(ctx,'LV '+lv,0,1,{font:`28px ${F2}`,sw:0,drop:false,fill:t>=19.06&&t<20?'#ff3b5c':'#fff'}); ctx.restore();
  // bars
  const tr=k=>Math.max(R7.stat(k,t),R7.stat(k,t-0.45));
  const bx=x+270,bw=310;
  bar(ctx,bx,y+30,bw,30,R7.stat('hp',t),tr('hp'),'#ff7a8f','#e5244a','HP',t);
  bar(ctx,bx,y+86,bw,30,R7.stat('en',t),tr('en'),'#ffe56b','#f0a91e','EN',t);
  bar(ctx,bx,y+142,bw,30,R7.stat('mo',t),tr('mo'),'#8af5ff','#3a8cff','MOT',t);
  // xp strip
  const xp=R7.xp(t); R7.rr(ctx,x+30,y+226,560,14,7); ctx.fillStyle='#0d0a1f'; ctx.fill(); ctx.save(); R7.rr(ctx,x+30,y+226,560,14,7); ctx.clip(); ctx.fillStyle='#b66bff'; ctx.fillRect(x+30,y+226,560*H.clamp(xp),14); ctx.restore(); R7.rr(ctx,x+30,y+226,560,14,7); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke();
  R7.txt(ctx,'XP',x+14,y+233,{font:`20px ${F2}`,align:'right',sw:6,dd:2});
  ctx.restore();
  // debuff icons (persist)
  const db=[[22.41,'MOT -80%','#9b5cff'],[24.45,'COUCH GRAVITY','#ff3b9c']];
  const clear=H.tw(t,57.9,58.4);
  db.forEach(([t0,lab,c],i)=>{ const k=H.clamp((t-(t0+0.9))/0.3); if(k<=0||clear>=1) return;
    ctx.save(); ctx.globalAlpha=a*(1-clear); const ix=x+40+i*300, iy=y+280; ctx.translate(ix,iy); const s=H.ease.back(k); ctx.scale(s,s);
    R7.rr(ctx,-28,-28,56,56,14); ctx.fillStyle=c; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke();
    ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(0,16); ctx.lineTo(-12,-2); ctx.lineTo(-4,-2); ctx.lineTo(-4,-16); ctx.lineTo(4,-16); ctx.lineTo(4,-2); ctx.lineTo(12,-2); ctx.closePath(); ctx.fill();
    R7.txt(ctx,lab,40,0,{font:`28px ${F2}`,align:'left',sw:7,dd:3,fill:'#ffd0ff'}); ctx.restore(); });
};

// ---------- quest log ----------
const Q=[
  {txt:'Gym 5 days a week', add:8.25, done:15.2, fail:25.37, prog:true},
  {txt:'No junk food', add:9.62, done:15.0, fail:23.75},
  {txt:'No phone until 2:00', add:13.0, done:15.35, fail:25.9},
];
R7.Q=Q;
R7.questSlot=i=>[1462,118+i*66];
R7.questLog=function(ctx,t){
  const vis=H.tw(t,6.9,7.3,'out')*(1-H.tw(t,26.2,26.45)); if(vis<=0) return;
  ctx.save(); ctx.translate((1-vis)*500,0);
  const n=Q.filter(q=>t>=q.add).length; const hh=78+Math.max(1,n)*66;
  R7.rr(ctx,1430,26,462,hh,26); ctx.fillStyle='rgba(20,14,48,.8)'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.stroke();
  R7.txt(ctx,'QUEST LOG',1462,64,{font:`32px ${F2}`,align:'left',sw:7,dd:3,fill:'#ffd23f'});
  // week chip
  const wk=t>=20.38?2:1; if(t>=13.06){ R7.rr(ctx,1760,44,108,40,12); ctx.fillStyle=wk===2?'#9b5cff':'#22c6b6'; ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle=OL; ctx.stroke(); R7.txt(ctx,'WEEK '+wk,1814,65,{font:`22px ${F2}`,sw:0,drop:false}); }
  Q.forEach((q,i)=>{ if(t<q.add) return; const [x,y]=R7.questSlot(i); const k=H.clamp((t-q.add)/0.25);
    const failed=t>=q.fail, done=t>=q.done&&!failed&&t<20.38;
    ctx.save(); ctx.globalAlpha=k;
    // checkbox
    R7.rr(ctx,x,y-2,40,40,10); ctx.fillStyle=failed?'#ff3b5c':done?'#3fe06f':'#0d0a1f'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle=OL; ctx.stroke();
    if(done){ const dk=H.ease.back(H.clamp((t-q.done)/0.3)); ctx.save(); ctx.translate(x+20,y+18); ctx.scale(dk,dk); ctx.strokeStyle='#fff'; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-10,0); ctx.lineTo(-2,9); ctx.lineTo(12,-9); ctx.stroke(); ctx.restore(); }
    if(failed){ const fk=H.ease.back(H.clamp((t-q.fail)/0.3)); ctx.save(); ctx.translate(x+20,y+18); ctx.scale(fk,fk); ctx.strokeStyle='#fff'; ctx.lineWidth=7; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-9,-9); ctx.lineTo(9,9); ctx.moveTo(9,-9); ctx.lineTo(-9,9); ctx.stroke(); ctx.restore(); }
    R7.txt(ctx,q.txt,x+56,y+19,{font:`31px ${F1}`,align:'left',sw:6,dd:3,fill:failed?'#ff9fb0':done?'#b8ffcc':'#fff'});
    if(failed){ const w=ctx.measureText?0:0; const fk=H.clamp((t-q.fail)/0.25); ctx.strokeStyle='#ff3b5c'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(x+52,y+20); ctx.lineTo(x+52+(q.prog?255:q.txt.length*14.5)*fk,y+20); ctx.stroke(); }
    if(q.prog){ let p=0; if(t<20.38){ for(let d=0;d<5;d++) if(t>=13.74+d*0.24) p=d+1; } else p= t>=25.37?0:0; const s=p+'/5';
      R7.txt(ctx,s,1868,y+19,{font:`26px ${F2}`,align:'right',sw:6,dd:2,fill:failed?'#ff3b5c':p===5?'#3fe06f':'#ffd23f'}); }
    ctx.restore(); });
  ctx.restore();
};
// big NEW QUEST banner that flies into its slot
R7.questBanner=function(ctx,t,i,t0,tf,by=330){
  const q=Q[i]; if(t<t0||t>tf+0.32) return;
  const pk=H.pop(t,t0,0.4); const fl=H.tw(t,tf,tf+0.3,'in');
  const [sx,sy]=R7.questSlot(i);
  const cx=H.lerp(960,sx+190,fl), cy=H.lerp(by,sy+18,fl), sc=H.lerp(1,0.32,fl)*pk;
  ctx.save(); ctx.translate(cx,cy); ctx.scale(sc,sc); ctx.rotate(-0.02*(1-fl));
  ctx.globalAlpha=1-fl*0.6;
  // ribbon
  ctx.font=`88px ${F1}`; const w=Math.max(700,ctx.measureText(q.txt.toUpperCase()).width+150);
  R7.rr(ctx,-w/2,-70,w,170,34); ctx.fillStyle='#1d1340'; ctx.fill(); ctx.lineWidth=8; ctx.strokeStyle=OL; ctx.stroke();
  R7.rr(ctx,-w/2+10,-60,w-20,150,28); ctx.lineWidth=4; ctx.strokeStyle='#ffd23f'; ctx.stroke();
  // header tab
  R7.rr(ctx,-170,-104,340,64,20); ctx.fillStyle='#ffd23f'; ctx.fill(); ctx.lineWidth=7; ctx.strokeStyle=OL; ctx.stroke();
  R7.txt(ctx,'NEW QUEST!',0,-71,{font:`42px ${F2}`,sw:0,drop:false,fill:OL});
  // shine sweep
  const sw=H.seg(t,t0+0.15,t0+0.7); if(sw>0&&sw<1){ ctx.save(); R7.rr(ctx,-w/2,-70,w,170,34); ctx.clip(); ctx.fillStyle='rgba(255,255,255,.25)'; const xx=-w/2+sw*(w+300)-150; ctx.beginPath(); ctx.moveTo(xx,-70); ctx.lineTo(xx+80,-70); ctx.lineTo(xx-20,100); ctx.lineTo(xx-100,100); ctx.closePath(); ctx.fill(); ctx.restore(); }
  R7.txt(ctx,q.txt.toUpperCase(),0,20,{font:`88px ${F1}`,sw:14,dd:7,fill:'#fff',grad:['#ffffff','#ffe9a8']});
  ctx.restore();
};

// ---------- popups ----------
R7.popup=function(ctx,t,t0,x,y,s,o={}){
  const d=o.d||1.0; if(t<t0||t>t0+d) return; const k=(t-t0)/d;
  const sc=H.ease.back(H.clamp(k/0.25))*(o.size||1); const a=1-H.clamp((k-0.7)/0.3);
  ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y-H.ease.out(k)*(o.rise||110)); ctx.scale(sc,sc); ctx.rotate(o.rot||0);
  R7.txt(ctx,s,0,0,{font:`${o.px||64}px ${F1}`,sw:12,dd:6,fill:o.fill||'#ffd23f',grad:o.grad,dropC:o.dropC});
  ctx.restore();
};
// ---------- toast (achievement) ----------
R7.toast=function(ctx,t,t0,t1,head,body,o={}){
  if(t<t0||t>t1+0.4) return;
  const k=H.ease.back(H.clamp((t-t0)/0.4))-H.ease.in(H.clamp((t-t1)/0.4));
  const y=o.y>540?H.lerp(1220,o.y,k):H.lerp(-140,o.y||150,k);
  ctx.save(); ctx.translate(960,y);
  const w=720; R7.rr(ctx,-w/2,-62,w,124,62); ctx.fillStyle='rgba(16,12,40,.94)'; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle=o.c||'#ffd23f'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-w/2+62,0,46,0,TAU); ctx.fillStyle=o.c||'#ffd23f'; ctx.fill(); ctx.lineWidth=6; ctx.strokeStyle=OL; ctx.stroke();
  // trophy glyph
  ctx.fillStyle=OL; ctx.beginPath(); ctx.moveTo(-w/2+40,-24); ctx.lineTo(-w/2+84,-24); ctx.quadraticCurveTo(-w/2+84,4,-w/2+62,8); ctx.quadraticCurveTo(-w/2+40,4,-w/2+40,-24); ctx.fill(); ctx.fillRect(-w/2+58,6,8,10); ctx.fillRect(-w/2+48,16,28,8);
  R7.txt(ctx,head,-w/2+130,-24,{font:`30px ${F2}`,align:'left',sw:0,drop:false,fill:o.c||'#ffd23f'});
  R7.txt(ctx,body,-w/2+130,20,{font:`54px ${F1}`,align:'left',sw:0,drop:false,fill:'#fff'});
  // shimmer
  const sh=H.seg(t,t0+0.3,t0+1.1); if(sh>0&&sh<1){ ctx.save(); R7.rr(ctx,-w/2,-62,w,124,62); ctx.clip(); ctx.fillStyle='rgba(255,255,255,.18)'; const xx=-w/2+sh*(w+200)-100; ctx.fillRect(xx,-70,60,140); ctx.restore(); }
  ctx.restore();
};
// ---------- big centre debuff hit ----------
R7.debuffHit=function(ctx,t,t0,txt,c){
  if(t<t0||t>t0+1.2) return; const k=t-t0;
  const sc=k<0.12?H.lerp(2.2,1,H.ease.out(k/0.12)):1; const fl=H.tw(t,t0+0.85,t0+1.2,'in');
  const [ix,iy]=[40+((txt.indexOf('COUCH')>=0)?300:0)+30, 306];
  const x=H.lerp(960,ix+150,fl), y=H.lerp(440,iy,fl), s=sc*H.lerp(1,0.3,fl);
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.rotate(0.03*Math.sin(k*30)*(1-fl));
  ctx.globalAlpha=1-fl*0.7;
  R7.txt(ctx,'DEBUFF',0,-90,{font:`48px ${F2}`,sw:10,dd:4,fill:c});
  R7.txt(ctx,txt,0,10,{font:`120px ${F1}`,sw:18,dd:9,grad:['#ffffff','#f2d0ff'],dropC:c});
  ctx.restore();
};
// ---------- captions (bottom, per-word pop) ----------
R7.cap=function(ctx,t,text,t0,t1,o={}){
  if(t<t0||t>t1) return;
  const size=o.size||108, y=o.y||962; const words=text.split(' ');
  ctx.save(); ctx.font=`${size}px ${F1}`;
  const sp=size*0.26; const ws=words.map(w=>ctx.measureText(w).width); const tot=ws.reduce((a,b)=>a+b,0)+sp*(words.length-1);
  let x=960-tot/2; const out=H.clamp((t1-t)/0.18);
  words.forEach((w,i)=>{ const st=t0+(o.stagger==null?0.07:o.stagger)*i; const k=H.pop(t,st,0.3)*H.ease.out(out);
    if(k>0){ ctx.save(); ctx.translate(x+ws[i]/2,y+(1-out)*30); ctx.scale(k,k); ctx.rotate((i%2?0.025:-0.025));
      const hi=o.hi&&o.hi.includes(i);
      R7.txt(ctx,w,0,0,{font:`${size}px ${F1}`,sw:size*0.17,dd:size*0.09,grad:hi?['#fff7b0','#ffc21f']:(o.grad||['#ffffff','#e6ecff']),dropC:o.drop||'#ff3b5c'}); ctx.restore(); }
    x+=ws[i]+sp; });
  ctx.restore();
};
// ---------- stage card ----------
R7.stage=function(ctx,t,t0,t1,top,main,o={}){
  if(t<t0||t>t1) return; const kin=H.tw(t,t0,t0+0.35,'out'), kout=H.tw(t,t1-0.3,t1,'in');
  ctx.save();
  const bandX=(1-kin)*-2200+kout*2200;
  ctx.translate(bandX,0);
  ctx.fillStyle=o.band||'rgba(20,14,48,.88)'; ctx.beginPath(); ctx.moveTo(-100,o.y-120); ctx.lineTo(2100,o.y-150); ctx.lineTo(2100,o.y+120); ctx.lineTo(-100,o.y+150); ctx.closePath(); ctx.fill();
  ctx.fillStyle=o.c||'#ffd23f'; ctx.fillRect(-100,o.y-130,2200,10); ctx.fillRect(-100,o.y+124,2200,10);
  ctx.restore();
  const tk=H.pop(t,t0+0.15,0.4);
  ctx.save(); ctx.translate(960+kout*600,o.y); ctx.scale(tk,tk);
  let gx=0; if(o.glitch){ gx=(H.hash(Math.floor(t*20))-0.5)*18*(H.hash(Math.floor(t*20)+3)>0.6?1:0); }
  R7.txt(ctx,top,0,-82,{font:`46px ${F2}`,sw:9,dd:4,fill:o.c||'#ffd23f'});
  if(o.glitch){ ctx.globalAlpha=0.7; R7.txt(ctx,main,gx+8,22,{font:`180px ${F1}`,sw:0,drop:false,fill:'#ff3b9c'}); R7.txt(ctx,main,-gx-8,22,{font:`180px ${F1}`,sw:0,drop:false,fill:'#3fe0ff'}); ctx.globalAlpha=1; }
  R7.txt(ctx,main,gx,22,{font:`180px ${F1}`,sw:22,dd:12,grad:o.grad||['#ffffff','#ffe27a'],dropC:o.drop||'#ff3b5c'});
  ctx.restore();
};
// ---------- wipe transition ----------
R7.CUTS=[5.87,8.37,9.67,13.06,15.84,17.35,18.74,20.38,27.94,38.39,42.84,44.91,49.73,51.53];
R7.wipe=function(ctx,t){
  for(const c of R7.CUTS){ const k=(t-(c-0.2))/0.4; if(k<=0||k>=1) continue;
    const cx=H.lerp(-1500,3400,k), hw=1150, sk=320;
    ctx.save();
    const band=(off,w,col)=>{ ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(cx+off-w+sk,0); ctx.lineTo(cx+off+w+sk,0); ctx.lineTo(cx+off+w-sk,1080); ctx.lineTo(cx+off-w-sk,1080); ctx.closePath(); ctx.fill(); };
    band(80,hw+40,'#ffd23f'); band(40,hw+20,'#ff3b5c'); band(0,hw,'#1d1340');
    // chevrons
    ctx.globalAlpha=0.25; ctx.fillStyle='#7a5cff'; for(let i=-6;i<=6;i++){ const x=cx+i*170; ctx.beginPath(); ctx.moveTo(x,540-180); ctx.lineTo(x+90,540); ctx.lineTo(x,540+180); ctx.lineTo(x-40,540+180); ctx.lineTo(x+50,540); ctx.lineTo(x-40,540-180); ctx.closePath(); ctx.fill(); }
    ctx.restore(); }
};
})();
