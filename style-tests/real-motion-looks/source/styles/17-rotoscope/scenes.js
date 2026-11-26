// "Rotoscoped Pencil Test" - shots for Why You Always Quit In January.
(function(){
const MC=window.MC, hash=P.hash, noise=P.noise;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const seg=(t,a,b)=>cl((t-a)/(b-a));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const PI=Math.PI;

// ---------- clip helpers: per-clip scale normalisation (CMU subjects were captured at different scales)
const KS={};
function kOf(c){ if(KS[c]) return KS[c]; const p=MC.pose(c,0.5), d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
  return KS[c]=94/(d(p.lhipjoint,p.lfemur)+d(p.lfemur,p.ltibia)); }
function pose(c,rel,o={}){ const p=MC.pose(c,rel,o), k=kOf(c); for(const j in p){ const v=p[j]; v[0]*=k; v[1]*=k; v[2]*=k; } return p; }
// draw the man. o: clip, from, rel, x,y, sc, turn, ref (clip time for facing), inPlace, expr, seed, lod, onion, pitch
function man(ctx,o){
  const p = o.pose || pose(o.clip,o.rel,{from:o.from,to:o.to,loop:o.loop,inPlace:o.inPlace});
  const yaw = o.yaw ?? P.yawFor(o.clip,o.ref??o.from,o.turn||0);
  return P.figure(ctx,p,Object.assign({scale:o.sc,yaw,pitch:o.pitch??0.08},o));
}
// time helpers
const D = t => Math.round(t*12);                    // drawing number
// ---------- background sketch helpers (held drawings: fixed seed per shot, they don't boil)
const sk=(ctx,pts,seed,o={})=>P.line(ctx,pts,Object.assign({w:2.2,seed,jit:1.2,over:7,a:0.8,dbl:0.3,sharp:true},o));
const skb=(ctx,pts,seed,o={})=>P.line(ctx,pts,Object.assign({w:1.5,seed,jit:1.5,over:14,a:0.42,ink:'b'},o));
const rectP=(x,y,w,h)=>{ const f=c=>{c.rect(x,y,w,h);}; f.bb=[Math.min(x,x+w),Math.min(y,y+h),Math.max(x,x+w),Math.max(y,y+h)]; return f; };
function write(ctx,t,str,x,y,size,t0,dur,o={}){
  if(t<t0) return; const prog=dur>0?cl((t-t0)/dur):1;
  return P.write(ctx,str,x,y,size,Object.assign({prog, seed:o.seed??(prog<1?D(t):(str.length*7+Math.round(x))), w:size*0.075, heavy:true},o));
}
function floorLine(ctx,y,seed,x0=60,x1=1860){ sk(ctx,[[x0,y+3],[960,y-2],[x1,y+4]],seed,{a:0.55,w:2}); }
// screen-space point (design px) through the current transform
function scr(ctx,x,y){ const m=ctx.getTransform(), k=ctx.canvas.width/1920; return [(m.a*x+m.c*y+m.e)/k,(m.b*x+m.d*y+m.f)/k]; }
function cam(ctx,cx,cy,s){ ctx.translate(960,540); ctx.scale(s,s); ctx.translate(-cx,-cy); }
// figure hand helper
const hand=(Q,sd)=>P.handPt(Q,sd);
const blink=(t,s)=>{ const p=3.1+hash(s)*1.7, ph=((t+s*1.3)%p); return ph<0.17?1:0; };

// ---------- props
function phone(ctx,x,y,ang,s,seed,glow=true){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang);
  const w=7.5*s, h=14*s;
  ctx.fillStyle=P.PAPER; ctx.fillRect(-w/2,-h/2,w,h);
  P.tone(ctx,rectP(-w/2,-h/2,w,h),{a:0.9,tex:2,seed});
  if(glow){ ctx.fillStyle='rgba(250,248,240,0.95)'; ctx.fillRect(-w/2+s,-h/2+1.5*s,w-2*s,h-3*s); }
  P.rect(ctx,-w/2,-h/2,w,h,{seed:seed*7,w:Math.max(1.6,s*0.5),over:s});
  ctx.restore();
}
function dumbbell(ctx,x,y,ang,s,seed){
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang+PI/2);
  const L=17*s, pw=4.5*s, ph=12*s;
  P.line(ctx,[[-L,0],[L,0]],{seed,w:Math.max(2,s*1.1)});
  for(const sx of [-1,1]){ const cx=sx*L; ctx.fillStyle=P.PAPER; ctx.fillRect(cx-pw/2,-ph/2,pw,ph);
    P.tone(ctx,rectP(cx-pw/2,-ph/2,pw,ph),{a:0.85,tex:2,seed:seed+sx});
    P.rect(ctx,cx-pw/2,-ph/2,pw,ph,{seed:seed+sx*5,w:Math.max(1.8,s*0.6),over:s*0.6}); }
  ctx.restore();
}
function burger(ctx,x,y,s,seed){
  const o={seed, w:2.6};
  ctx.fillStyle=P.PAPER; ctx.beginPath(); ctx.ellipse(x,y-26*s,62*s,30*s,0,PI,0); ctx.fill();
  P.line(ctx,[[x-62*s,y-22*s],[x-58*s,y-48*s],[x-30*s,y-62*s],[x,y-66*s],[x+30*s,y-62*s],[x+58*s,y-48*s],[x+62*s,y-22*s]],{...o,seed:seed+1});
  P.line(ctx,[[x-64*s,y-20*s],[x+64*s,y-20*s]],{...o,seed:seed+2});
  // patty
  P.tone(ctx,c=>c.rect(x-66*s,y-18*s,132*s,16*s),{a:0.95,tex:2,seed:seed+3});
  P.line(ctx,[[x-66*s,y-18*s],[x-40*s,y-12*s],[x-10*s,y-15*s],[x+30*s,y-10*s],[x+66*s,y-16*s]],{...o,seed:seed+4});
  // lettuce wiggle
  const lw=[]; for(let i=0;i<=12;i++) lw.push([x-68*s+i*136*s/12, y-1*s+(i%2?6:-2)*s]); P.line(ctx,lw,{...o,seed:seed+5,w:2});
  P.line(ctx,[[x-60*s,y+4*s],[x-58*s,y+16*s],[x+58*s,y+16*s],[x+60*s,y+4*s]],{...o,seed:seed+6});
  for(let i=0;i<6;i++){ const sx=x-35*s+i*14*s, sy=y-50*s+((i*7)%3)*5*s; P.line(ctx,[[sx,sy],[sx+5*s,sy-2*s]],{seed:seed+20+i,w:2.4,over:1}); }
}
function table(ctx,x,y,w,seed){ sk(ctx,[[x-w/2,y],[x+w/2,y]],seed,{w:3}); sk(ctx,[[x-w/2+20,y],[x-w/2+30,y+300]],seed+1); sk(ctx,[[x+w/2-20,y],[x+w/2-30,y+300]],seed+2);
  P.tone(ctx,c=>c.rect(x-w/2,y,w,14),{a:0.5,seed}); }
function calendarPage(ctx,x,y,w,h,seed,a=1){
  ctx.fillStyle='rgba(247,244,236,0.97)'; ctx.fillRect(x,y,w,h);
  P.tone(ctx,c=>{c.rect(x+w,y+12,14,h);c.rect(x+12,y+h,w,12);},{a:0.6,seed});
  sk(ctx,[[x,y],[x+w,y+2]],seed+1,{a}); sk(ctx,[[x+w,y],[x+w-2,y+h]],seed+2,{a}); sk(ctx,[[x+w,y+h],[x,y+h+2]],seed+3,{a}); sk(ctx,[[x,y+h],[x+1,y]],seed+4,{a});
  for(let i=0;i<5;i++){ const rx=x+w*(0.15+i*0.175); P.loop(ctx,rx,y,9,14,{seed:seed+10+i,w:2.4}); }
}
function couch(ctx,x,y,w,seed,tone=0.4){ // x,y = seat front centre on floor line y
  const k=w/900, L=x-w/2, R=x+w/2, back=y-330*k, seat=y-150*k;
  const pts=[[L,y],[L-10*k,seat-40*k],[L+5*k,back+40*k],[L+60*k,back],[R-60*k,back],[R-5*k,back+40*k],[R+10*k,seat-40*k],[R,y]];
  ctx.fillStyle=P.PAPER; ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.closePath(); ctx.fill();
  P.tone(ctx,c=>{pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath();},{a:tone,seed,tex:1});
  sk(ctx,pts.slice(0,4),seed+1,{w:2.6}); sk(ctx,pts.slice(3,5),seed+2,{w:2.6}); sk(ctx,pts.slice(4),seed+3,{w:2.6});
  sk(ctx,[[L+50*k,seat],[R-50*k,seat]],seed+4); sk(ctx,[[x,seat],[x+4*k,back+30*k]],seed+5,{a:0.5});
  sk(ctx,[[L+40*k,seat-50*k],[L+60*k,seat-10*k],[L+50*k,y-20*k]],seed+6,{a:0.6}); sk(ctx,[[R-40*k,seat-50*k],[R-60*k,seat-10*k],[R-50*k,y-20*k]],seed+7,{a:0.6});
  P.tone(ctx,c=>c.ellipse(x,y+8*k,w*0.55,22*k,0,0,6.3),{a:0.5,seed:seed+9});
}
function rope(ctx,a,b,sag,seed,o={}){ const pts=[]; for(let i=0;i<=10;i++){ const u=i/10; pts.push([a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u+sag*4*u*(1-u)]); }
  P.line(ctx,pts,Object.assign({seed,w:4.2,jit:1.5,over:4,dbl:0.5},o)); P.line(ctx,pts.map(p=>[p[0],p[1]+3]),Object.assign({seed:seed+3,w:2,a:0.6},o)); }

// ---------- per-shot overlays: scene number, timing chart, drawing number
function overlay(ctx,t,sh,si){
  const local=Math.floor((t-sh.t0)*12+1e-6), num=1+local*2;
  // drawing number, circled, bottom right
  const s=String(num);
  P.write(ctx,s,1790,1010,34,{seed:D(t),w:2.6,a:0.85});
  P.loop(ctx,1790,994,22+s.length*9,26,{seed:D(t)*3,w:2,a:0.7});
  // scene label top left (held per shot)
  P.write(ctx,'SC '+(si+1),70,95,30,{align:'left',seed:si*13+1,w:2.4,a:0.75});
  P.line(ctx,[[66,108],[200,104]],{seed:si*13+5,w:1.6,a:0.5});
  // timing chart top right (spacing ticks, held per shot)
  const tx=1800, ty0=70, ty1=230, n=7, kind=si%3;
  P.line(ctx,[[tx,ty0],[tx,ty1]],{seed:si*7+1,w:2,a:0.7});
  for(let i=0;i<n;i++){ let u=i/(n-1); u = kind===0?u*u:kind===1?1-(1-u)*(1-u):ease(u); const y=ty0+(ty1-ty0)*u, L=(i===0||i===n-1)?22:12;
    P.line(ctx,[[tx-L,y],[tx+L*0.6,y]],{seed:si*7+10+i,w:1.8,a:0.7,over:2}); }
  P.write(ctx,'1',tx-44,ty0+8,20,{seed:si+3,w:1.8,a:0.7}); P.write(ctx,String(1+2*Math.round((sh.t1-sh.t0)*12-1)),tx-52,ty1+8,20,{seed:si+4,w:1.8,a:0.7});
  P.line(ctx,[[tx+30,ty0+10],[tx+44,(ty0+ty1)/2],[tx+30,ty1-10]],{seed:si*7+30,w:1.5,a:0.6,ink:'b'});
}

// ---------- shots
const S=[];
const shot=(t0,t1,draw,o={})=>S.push(Object.assign({t0,t1,draw},o));

// 0: the promise - oath to a giant JAN 1
shot(0,3.06,(ctx,t,L,d)=>{
  const z=1+0.07*ease(seg(t,0,3.06)); cam(ctx,880,560,z);
  floorLine(ctx,930,11);
  skb(ctx,[[0,930],[1920,925]],12); skb(ctx,[[180,110],[180,930]],13);
  calendarPage(ctx,170,150,560,640,21);
  P.write(ctx,'JAN',450,320,110,{seed:31,w:9,heavy:true});
  P.write(ctx,'1',450,700,330,{seed:32,w:20,heavy:true});
  P.tone(ctx,c=>c.rect(178,160,544,30),{a:0.4,seed:33});
  const Q=man(ctx,{clip:'13_27',from:17.15,rel:L*0.92,ref:18.4,turn:-0.75,x:1230,y:930,sc:4.0,inPlace:true,seed:d,
    expr:{brow:0.7,smile:0.15,blink:blink(t,1),lookX:-0.6}});
},{});
// 1: this year it's going to be different - very happy, fireworks
function burst(ctx,t,x,y,r,t0,seed){ if(t<t0) return; const k=seg(t,t0,t0+0.35);
  for(let i=0;i<14;i++){ const a=i/14*2*PI+hash(seed+i)*0.3, r0=r*0.25, r1=r*(0.75+0.35*hash(seed*3+i));
    const e=r0+(r1-r0)*k; P.line(ctx,[[x+Math.cos(a)*r0,y+Math.sin(a)*r0],[x+Math.cos(a)*e,y+Math.sin(a)*e]],{seed:seed*31+i,w:3,over:6});
    if(k>=1) P.loop(ctx,x+Math.cos(a)*(r1+14),y+Math.sin(a)*(r1+14),4,4,{seed:seed+i*3,w:2.2}); }
  P.loop(ctx,x,y,r*0.12,r*0.12,{seed:seed+77,w:2}); }
shot(3.06,5.87,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.04-0.04*ease(seg(t,3.06,5.87)));
  floorLine(ctx,950,41);
  skb(ctx,[[90,700],[1830,705]],42);
  // skyline far behind (quick sketch)
  const sky=[[60,700],[60,560],[200,560],[200,470],[330,470],[330,600],[470,600],[470,420],[560,420],[560,640],[1330,640],[1330,460],[1450,460],[1450,560],[1600,560],[1600,500],[1720,500],[1720,700]];
  sk(ctx,sky,43,{a:0.5,w:1.8}); P.tone(ctx,P.polyPath(sky.concat([[1720,705],[60,705]])),{a:0.35,seed:44});
  burst(ctx,t,330,250,170,3.3,1); burst(ctx,t,1560,210,150,3.75,2); burst(ctx,t,1120,120,110,4.62,3);
  man(ctx,{clip:'79_69',from:1.95,rel:L,ref:2.0,turn:0.3,x:860,y:950,sc:4.1,inPlace:true,seed:d,
    expr:{brow:0.6,smile:1,open:L>0.9&&L<2.3?0.55:0,blink:blink(t,2)}});
});
// 2: gym five days a week
shot(5.87,8.37,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0+0.05*ease(seg(t,5.87,8.37)));
  floorLine(ctx,950,51);
  // weight rack sketch
  sk(ctx,[[1380,950],[1390,420]],52); sk(ctx,[[1760,950],[1750,420]],53); sk(ctx,[[1370,430],[1770,425]],54);
  for(let i=0;i<3;i++){ const y=560+i*130; sk(ctx,[[1385,y],[1755,y+3]],55+i,{a:0.6});
    for(let k=0;k<4;k++){ const cx=1430+k*85; P.loop(ctx,cx,y-28,26,26,{seed:60+i*5+k,w:2.2}); P.tone(ctx,c=>c.arc(cx,y-28,24,0,7),{a:0.55,seed:70+i*5+k,tex:2}); } }
  skb(ctx,[[1200,950],[1300,300]],58);
  const f={clip:'79_93',from:5.25,ref:5.3,turn:0.25,x:1000,y:950,sc:4.0,inPlace:true};
  for(const k of [2,1]){ const tt=L-k/12; if(tt<0) continue; man(ctx,Object.assign({},f,{rel:tt,seed:D(t)-k,lod:'onion',ink:'g'})); }
  const Q=man(ctx,Object.assign({},f,{rel:L,seed:d,expr:{brow:0.9,smile:-0.2,open:0.2,blink:blink(t,3)}}));
  for(const sd of ['l','r']){ const h=hand(Q,sd); dumbbell(ctx,h[0],h[1],h[2],4.0,90+(sd==='l'?0:9)+d*3); }
  write(ctx,t,'5 DAYS',380,330,130,7.15,0.45,{seed0:3});
  write(ctx,t,'A WEEK',400,500,110,7.6,0.45,{seed0:4});
  if(t>7.95){ const k=seg(t,7.95,8.2); P.line(ctx,[[170,530],[640,520]],{seed:59,w:5,cut:k,over:10}); }
});
// 3: no more junk food
shot(8.37,9.67,(ctx,t,L,d)=>{
  cam(ctx,1000,560,1.06);
  floorLine(ctx,950,61);
  table(ctx,1420,650,420,62);
  burger(ctx,1420,640,1.6,63);
  man(ctx,{clip:'13_27',from:4.25,rel:L*1.05,ref:4.85,turn:1.25,x:760,y:950,sc:4.1,inPlace:true,seed:d,
    expr:{brow:0.9,smile:-0.5,eyes:0.7,lookX:1}});
  if(t>8.82){ const k1=seg(t,8.82,8.98), k2=seg(t,8.98,9.14);
    P.line(ctx,[[1270,470],[1580,700]],{seed:64,w:9,cut:k1,over:16,dbl:1}); if(t>8.98) P.line(ctx,[[1585,465],[1265,705]],{seed:65,w:9,cut:k2,over:16,dbl:1}); }
});
// 4: scrolling at 2 in the morning
shot(9.67,13.06,(ctx,t,L,d)=>{
  const z=1.0+0.12*ease(seg(t,9.67,13.06)); cam(ctx,900,560,z);
  floorLine(ctx,950,71);
  // bed (side), pillow, window with moon
  const bed=[[200,950],[200,690],[1150,690],[1150,950]];
  sk(ctx,[[180,950],[185,480],[230,470],[240,700]],72,{w:3}); sk(ctx,[[200,700],[1180,690]],73,{w:3}); sk(ctx,[[1180,690],[1175,950]],74,{w:3});
  sk(ctx,[[200,760],[1180,756]],75); P.tone(ctx,P.polyPath([[200,700],[1180,690],[1180,756],[200,760]]),{a:0.35,seed:76});
  sk(ctx,[[250,690],[270,620],[420,610],[470,650],[460,690]],77);
  sk(ctx,[[1400,200],[1820,200],[1820,560],[1400,560],[1400,200]],78,{a:0.6}); sk(ctx,[[1610,200],[1610,560]],79,{a:0.5});
  P.loop(ctx,1720,300,40,40,{seed:80,w:2.4});
  // nightstand + clock
  sk(ctx,[[1300,950],[1300,720],[1560,720],[1560,950]],81,{w:2.6});
  sk(ctx,[[1350,720],[1352,640],[1510,640],[1508,720]],82,{w:2.6});
  const Q=man(ctx,{clip:'22_03',from:0.3,rel:L*0.6,ref:1.0,turn:0.45,x:820,y:950,sc:3.9,inPlace:true,seed:d,
    expr:{brow:-0.4,smile:-0.2,eyes:t>12.3?0:0.5,lookY:1,lookX:0.2}});
  // phone in the hand nearest the face
  const hd=Q.hc, hl=hand(Q,'l'), hr=hand(Q,'r'); const h=hl[0]>hr[0]?hl:hr;
  const ph=t<12.3; const px=ph?h[0]:1000, py=ph?h[1]-8:938;
  phone(ctx,px,py,ph?-0.3:1.45,3.9,d);
  // darkness with erased glows
  const g1=scr(ctx,px,py), g2=scr(ctx,hd[0],hd[1]), g3=scr(ctx,1430,680), g4=scr(ctx,1720,300);
  P.dark(ctx,{seed:9,a:0.95,layers:3,holes:[[g1[0],g1[1],330*z,1],[g2[0],g2[1],210*z,0.9],[g3[0],g3[1],150*z,0.85],[g4[0],g4[1],120*z,0.5]]});
  // clock digits written in white (eraser)
  const two=t>=11.6, txt=two?'2:00':'1:59';
  P.write(ctx,txt,1430,708,two?62:58,{seed:two?83:84,w:6,ink:'d',heavy:true});
  if(two && t<12.2){ const k=seg(t,11.6,11.85); P.loop(ctx,1430,678,110,52,{seed:85,w:3,cut:k}); }
  if(t>=12.2) P.loop(ctx,1430,678,110,52,{seed:85,w:3});
});
// 5: first week, it actually works - happy walk past a calendar getting crossed off
shot(13.06,15.84,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0);
  floorLine(ctx,960,91);
  const cx=300, cy=130, cw=1320, chh=420, colW=cw/7;
  calendarPage(ctx,cx,cy,cw,chh,92);
  P.write(ctx,'JANUARY',cx+cw/2,cy+100,70,{seed:93,w:6,heavy:true});
  for(let r=0;r<2;r++) for(let c=0;c<7;c++){ const x=cx+c*colW, y=cy+140+r*140;
    if(c>0) sk(ctx,[[x,cy+130],[x,cy+chh-10]],100+c,{a:0.4,w:1.6});
    P.write(ctx,String(1+r*7+c),x+18,y+44,32,{align:'left',seed:110+r*7+c,w:2.4,a:0.8});
    const i=r*7+c; const tc=13.25+i*0.33;
    if(r===0 && t>=tc){ const k1=seg(t,tc,tc+0.1), k2=seg(t,tc+0.1,tc+0.2);
      P.line(ctx,[[x+40,y+20],[x+colW-30,y+125]],{seed:130+i,w:6,cut:k1,over:8}); if(t>tc+0.1) P.line(ctx,[[x+colW-30,y+22],[x+42,y+122]],{seed:140+i,w:6,cut:k2,over:8}); } }
  sk(ctx,[[cx,cy+130],[cx+cw,cy+132]],95,{a:0.6}); sk(ctx,[[cx,cy+275],[cx+cw,cy+277]],96,{a:0.5});
  write(ctx,t,'WEEK 1',cx+cw+20,cy+250,58,14.0,0.4,{align:'left',seed0:5});
  man(ctx,{clip:'82_12',from:0,rel:L*1.0,ref:0.6,turn:PI/2,x:280,y:960,sc:3.15,inPlace:false,seed:d,
    expr:{brow:0.5,smile:0.9,blink:blink(t,4)}});
});
// 6a: up early - stretch at dawn
shot(15.84,17.3,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.08);
  floorLine(ctx,950,151);
  // window with rising sun
  const wx=1150, wy=170, ww=560, wh=480;
  sk(ctx,[[wx,wy],[wx+ww,wy],[wx+ww,wy+wh],[wx,wy+wh],[wx,wy]],152,{w:3}); sk(ctx,[[wx+ww/2,wy],[wx+ww/2,wy+wh]],153); sk(ctx,[[wx,wy+wh/2],[wx+ww,wy+wh/2]],154);
  const sunY=wy+wh-30-L*40; ctx.save(); ctx.beginPath(); ctx.rect(wx,wy,ww,wh); ctx.clip();
  P.loop(ctx,wx+ww*0.62,sunY,90,90,{seed:155+d,w:3});
  for(let i=0;i<9;i++){ const a=PI+i/8*PI; P.line(ctx,[[wx+ww*0.62+Math.cos(a)*115,sunY+Math.sin(a)*115],[wx+ww*0.62+Math.cos(a)*165,sunY+Math.sin(a)*165]],{seed:160+i+d*2,w:2.6}); }
  sk(ctx,[[wx,wy+wh-40],[wx+ww,wy+wh-60]],157,{a:0.6}); P.tone(ctx,c=>c.rect(wx,wy+wh-50,ww,60),{a:0.5,seed:158});
  ctx.restore();
  // alarm clock on the floor, rattling on 2s
  const ax=420+(d%2?4:-4), ay=900;
  ctx.fillStyle=P.PAPER; ctx.beginPath(); ctx.arc(ax,ay-50,48,0,7); ctx.fill();
  P.loop(ctx,ax,ay-50,48,48,{seed:170+d,w:3}); P.loop(ctx,ax-34,ay-104,16,12,{seed:171+d,w:2.6}); P.loop(ctx,ax+34,ay-104,16,12,{seed:172+d,w:2.6});
  P.line(ctx,[[ax,ay-50],[ax,ay-82]],{seed:173,w:3}); P.line(ctx,[[ax,ay-50],[ax+22,ay-40]],{seed:174,w:3});
  P.line(ctx,[[ax-30,ay-6],[ax-38,ay+6]],{seed:175,w:3}); P.line(ctx,[[ax+30,ay-6],[ax+38,ay+6]],{seed:176,w:3});
  if(L<1.0) for(let i=0;i<3;i++){ const a=-2.4+i*0.35+(d%2)*0.1; P.line(ctx,[[ax+Math.cos(a)*75,ay-50+Math.sin(a)*75],[ax+Math.cos(a)*105,ay-50+Math.sin(a)*105]],{seed:180+i+d,w:2.6});
    const b=-0.7-i*0.35; P.line(ctx,[[ax+Math.cos(b)*75,ay-50+Math.sin(b)*75],[ax+Math.cos(b)*105,ay-50+Math.sin(b)*105]],{seed:190+i+d,w:2.6}); }
  const yawn=seg(L,0.35,0.6)*(1-seg(L,1.15,1.4));
  man(ctx,{clip:'56_07',from:3.55,rel:L*1.25,ref:4.8,turn:0.15,x:830,y:950,sc:3.9,inPlace:true,seed:d,
    expr:{brow:-0.2+0.4*yawn,smile:0,open:0.85*yawn,eyes:1-0.8*yawn}});
});
// 6b: eating clean - drinks a green smoothie
shot(17.3,18.5,(ctx,t,L,d)=>{
  cam(ctx,940,520,1.12);
  floorLine(ctx,950,201);
  sk(ctx,[[1200,640],[1840,636]],202,{w:3}); sk(ctx,[[1210,640],[1215,950]],203); P.tone(ctx,c=>c.rect(1200,640,640,24),{a:0.5,seed:204});
  // salad bowl + blender on counter
  sk(ctx,[[1300,600],[1330,640],[1490,640],[1520,600]],205,{w:2.8}); sk(ctx,[[1295,600],[1525,600]],206);
  for(let i=0;i<6;i++){ const lx=1320+i*34; P.line(ctx,[[lx,600],[lx+10,575-((i*5)%3)*8],[lx+30,598]],{seed:207+i,w:2.2}); }
  sk(ctx,[[1640,640],[1620,470],[1720,470],[1700,640]],215,{w:2.6}); P.tone(ctx,P.polyPath([[1636,600],[1626,520],[1714,520],[1704,600]]),{a:0.45,seed:216});
  const f={clip:'56_05',from:4.15,ref:4.6,turn:0.35,x:780,y:950,sc:3.9,inPlace:true};
  const Q=man(ctx,Object.assign({},f,{rel:L*1.05,seed:d,expr:{brow:0.3,smile:0.4,eyes:L>0.8?0.3:1}}));
  const hd=Q.hc, hl=hand(Q,'l'), hr=hand(Q,'r');
  const h=(Math.hypot(hl[0]-hd[0],hl[1]-hd[1])<Math.hypot(hr[0]-hd[0],hr[1]-hd[1]))?hl:hr;
  // cup held upright-ish, tilting as it nears the mouth
  const near=cl(1-(Math.hypot(h[0]-hd[0],h[1]-hd[1])-60)/160);
  ctx.save(); ctx.translate(h[0],h[1]); ctx.rotate((hd[0]<h[0]?-1:1)*near*1.1);
  const cp=[[-26,-70],[26,-70],[20,40],[-20,40]]; ctx.fillStyle=P.PAPER; ctx.beginPath(); cp.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])); ctx.fill();
  P.tone(ctx,P.polyPath([[-24,-40],[24,-40],[20,40],[-20,40]]),{a:0.7,tex:1,seed:d});
  P.poly(ctx,cp,{seed:220+d,w:2.8}); P.line(ctx,[[8,-70],[22,-110],[34,-112]],{seed:225,w:2.6});
  ctx.restore();
});
// 6c: you feel unstoppable - running
shot(18.5,20.38,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.0);
  const fy=930, sp=L*1150;
  floorLine(ctx,fy,231);
  // scrolling street sketch (lamp posts, kerb dashes) - background held per position
  for(let i=-1;i<7;i++){ const x=((i*420-sp)%2940+2940)%2940-300; sk(ctx,[[x,fy],[x+6,fy-520],[x+70,fy-540]],240+i,{w:2.6}); P.loop(ctx,x+80,fy-525,16,10,{seed:250+i,w:2.2}); }
  for(let i=0;i<14;i++){ const x=((i*160-sp*1.3)%2240+2240)%2240-160; P.line(ctx,[[x,fy+50],[x+70,fy+52]],{seed:260+i,w:3,a:0.6}); }
  for(let i=0;i<4;i++){ const yy=360+i*90+((d*13+i*7)%5)*6; P.line(ctx,[[240+((d*37+i*53)%120),yy],[520+((d*29+i*31)%140),yy+3]],{seed:270+i+d*5,w:2.2,a:0.6,over:10}); }
  man(ctx,{clip:'104_04',from:0,to:1.55,loop:true,rel:L*0.95,ref:0.3,turn:PI/2,x:980,y:fy,sc:3.9,inPlace:true,seed:d,pitch:0.0,
    expr:{brow:0.8,smile:0.7,blink:0}});
});
// 7a: second week - depressed walk past the gym
shot(20.38,23.25,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0);
  floorLine(ctx,950,301);
  // gym doorway
  sk(ctx,[[900,950],[905,330],[1300,325],[1305,950]],302,{w:3}); sk(ctx,[[960,950],[962,390],[1245,388],[1248,950]],303,{a:0.6});
  P.tone(ctx,P.polyPath([[962,390],[1245,388],[1248,950],[960,950]]),{a:0.55,seed:304,a2:0.3});
  sk(ctx,[[960,200],[1250,198],[1252,300],[958,302],[960,200]],305,{w:2.6});
  P.write(ctx,'GYM',1104,282,70,{seed:306,w:6,heavy:true});
  P.write(ctx,'OPEN',1110,640,46,{seed:307,w:3.4,a:0.7});
  sk(ctx,[[60,950],[70,380],[800,378]],308,{a:0.35});
  man(ctx,{clip:'91_14',from:2.0,rel:L,ref:2.2,turn:PI/2,x:260,y:950,sc:3.6,inPlace:false,seed:d,
    expr:{brow:-0.9,smile:-0.6,eyes:0.55,lookY:1,blink:blink(t,6)}});
});
// 7b: it all quietly falls apart - couch, pizza, phone
shot(23.25,26.41,(ctx,t,L,d)=>{
  const z=1+0.08*ease(seg(t,23.25,26.41)); cam(ctx,900,600,z);
  floorLine(ctx,950,321);
  couch(ctx,880,950,900,322);
  // pizza box on the floor
  const bx=1420, by=960; sk(ctx,[[bx-170,by],[bx-120,by-60],[bx+150,by-60],[bx+190,by]],323,{w:2.6}); sk(ctx,[[bx-170,by],[bx+190,by]],324,{w:2.6});
  sk(ctx,[[bx-120,by-60],[bx-90,by-250],[bx+170,by-250],[bx+150,by-60]],325,{w:2.6}); P.tone(ctx,P.polyPath([[bx-120,by-60],[bx-90,by-250],[bx+170,by-250],[bx+150,by-60]]),{a:0.35,seed:326});
  P.line(ctx,[[bx-60,by-30],[bx+40,by-50],[bx+30,by-12],[bx-60,by-30]],{seed:327,w:2.6});
  const Q=man(ctx,{clip:'75_17',from:0.45,rel:L*1.05,ref:2.5,turn:0.1,x:880,y:950,sc:3.6,inPlace:true,seed:d,
    expr:{brow:-0.7,smile:-0.5,eyes:0.5,lookY:1,blink:blink(t,7)}});
  const k=seg(t,24.3,25.8);
  const hl=hand(Q,'l'); if(t>24.4) phone(ctx,hl[0],hl[1]-10,hl[2]+PI/2,3.6,d);
  if(k>0){ const g1=scr(ctx,hl[0],hl[1]), g2=scr(ctx,Q.hc[0],Q.hc[1]);
    P.dark(ctx,{seed:12,a:0.9,layers:3,alpha:0.85*k,holes:[[g1[0],g1[1],300*z,1],[g2[0],g2[1],200*z,0.8]]}); }
});
// 8: you're not alone - pull back to a block of lit windows
shot(26.41,27.94,(ctx,t,L,d)=>{
  const k=ease(seg(t,26.41,27.5)); const z=2.6+(1-2.6)*k; cam(ctx,960,560,z);
  // building block
  sk(ctx,[[230,1000],[240,110],[1690,100],[1700,1000]],401,{w:3});
  const wins=[]; for(let r=0;r<2;r++) for(let c=0;c<3;c++) wins.push([370+c*420,180+r*400]);
  wins.forEach(([x,y],i)=>{ sk(ctx,[[x,y],[x+340,y],[x+340,y+300],[x,y+300],[x,y]],410+i,{w:2.6}); });
  const holes=[];
  wins.forEach(([x,y],i)=>{
    const g=scr(ctx,x+170,y+170); holes.push([g[0],g[1],230*z,0.95]);
  });
  P.dark(ctx,{seed:14,a:0.95,layers:2,holes});
  const clips=[['75_17',2.3,2.6],['13_04',5.5,6],['22_03',1.2,1.5],['75_17',2.9,3.0],['13_04',13,14],['22_03',3.0,3.2]];
  wins.forEach(([x,y],i)=>{
    ctx.save(); ctx.beginPath(); ctx.rect(x,y,340,300); ctx.clip();
    const [c,f,r]=clips[i], cx=x+170, fy=y+290;
    if(i!==4) couch(ctx,cx,fy,270,430+i,0.25);
    const ctr=i===1;  // centre-top window: the same guy, same couch
    man(ctx,{clip:c,from:f,rel:L*0.7,ref:r,turn:(i%2?-0.4:0.4),x:cx,y:fy,sc:1.05,inPlace:true,seed:d+i*17,lod:z>1.6&&ctr?'full':'rough',construct:false,shadow:false,
      expr:{brow:-0.7,smile:-0.4,eyes:0.5,lookY:1}});
    ctx.restore();
  });
});
// 9a: Strava looked at 31,000,000+ workouts
shot(27.94,31.95,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0+0.03*ease(seg(t,27.94,31.95)));
  floorLine(ctx,960,501);
  // big phone sketched on the right
  const px=1250, py=400, pw=400, ph=590;
  ctx.fillStyle=P.PAPER; ctx.fillRect(px,py,pw,ph);
  const rr=(x,y,w,h,r)=>{ const o=[]; const c=[[x+w-r,y+r,-PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,PI/2],[x+r,y+r,PI]]; for(const [cx,cy,a0] of c) for(let i=0;i<=4;i++){ const a=a0+i/4*PI/2; o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); } o.push(o[0]); return o; };
  sk(ctx,rr(px,py,pw,ph,50),502,{w:3.6,sharp:false});
  sk(ctx,rr(px+22,py+60,pw-44,ph-120,10),503,{a:0.6,sharp:false});
  sk(ctx,[[px+pw/2-40,py+32],[px+pw/2+40,py+32]],504,{w:4});
  P.loop(ctx,px+pw/2,py+ph-30,14,14,{seed:505,w:2.4});
  write(ctx,t,'STRAVA',px+pw/2,py+140,62,29.1,0.45,{seed0:9});
  sk(ctx,[[px+40,py+170],[px+pw-40,py+168]],506,{a:0.5});
  for(let i=0;i<7;i++){ const bh=80+((i*37)%5)*40, bx=px+46+i*46; const k=seg(t,29.7+i*0.07,29.95+i*0.07);
    if(k<=0) continue; const hh=bh*k; P.tone(ctx,c=>c.rect(bx,py+ph-80-hh,32,hh),{a:0.7,seed:510+i,tex:1}); P.rect(ctx,bx,py+ph-80-hh,32,hh,{seed:520+i,w:2}); }
  // count up, rewritten each drawing
  if(t>=30.3){ const k=1-Math.pow(1-seg(t,30.3,31.4),3); const v=Math.round(31000000*k/1000)*1000;
    const s=v.toLocaleString('en-US')+(k>=1?'+':''); P.write(ctx,s,770,250,128,{seed:k>=1?531:D(t),w:10,heavy:true,align:'center'}); }
  write(ctx,t,'WORKOUTS',770,390,92,31.55,0.5,{seed0:11});
  const Q=man(ctx,{clip:'13_27',from:13.0,rel:L*0.9,ref:15.4,turn:0.75,x:620,y:960,sc:3.2,inPlace:true,seed:d,
    expr:{brow:0.3,smile:0.2,open:t>30.3&&t<31.5?0.5:0,lookX:0.8,lookY:-0.6,blink:blink(t,8)}});
});
// 9b + 10: activity line across January drops hard; he falls flat; QUITTER'S DAY
function graphFrame(ctx,t,showAll){
  const gx=200, gy=150, gw=1150, gh=600;
  sk(ctx,[[gx,gy-20],[gx,gy+gh],[gx+gw+40,gy+gh]],601,{w:3.4});
  for(let i=0;i<=30;i+=5){ const x=gx+i/30*gw; sk(ctx,[[x,gy+gh-10],[x,gy+gh+12]],610+i,{w:2}); }
  P.write(ctx,'JANUARY',gx+gw/2,gy+gh+90,64,{seed:602,w:5,heavy:true});
  P.write(ctx,'1',gx,gy+gh+70,40,{seed:603,w:3}); P.write(ctx,'31',gx+gw,gy+gh+70,40,{seed:604,w:3});
}
const actY=u=>{ // u 0..1 across January, returns 0..1 activity
  const base=0.86-0.08*u+0.018*Math.sin(u*37)+0.022*noise(u*21,5)+0.012*noise(u*67,6);
  const drop = u<0.46?0: (u<0.5? (u-0.46)/0.04 : 1);
  return base - drop*0.52 + (u>0.5?0.03*noise(u*25,7):0);
};
shot(31.95,36.33,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0+0.04*ease(seg(t,34.6,36.3)));
  const gx=200, gy=150, gw=1150, gh=600;
  graphFrame(ctx,t);
  // pencil drawing the line: reaches the drop (u=.46) on "drops" 34.79
  const u1 = t<34.79 ? 0.46*seg(t,32.1,34.79) : 0.46+0.54*seg(t,34.79,36.0);
  if(u1>0){ const pts=[]; const N=Math.max(2,Math.round(u1*120)); for(let i=0;i<=N;i++){ const u=i/N*u1; pts.push([gx+u*gw, gy+gh-actY(u)*gh]); }
    P.line(ctx,pts,{seed:620,w:5.5,jit:1.6,over:3,step:6});
    const tip=pts[pts.length-1]; // the pencil tip itself
    P.line(ctx,[[tip[0]+6,tip[1]-6],[tip[0]+110,tip[1]-130]],{seed:621+d,w:16,a:0.25,over:0}); }
  if(t>35.0){ const ux=gx+0.48*gw; P.loop(ctx,ux,gy+gh-actY(0.5)*gh+10,70,70,{seed:630,w:3.5,cut:seg(t,35.0,35.35)}); }
  // the man, standing on the floor below the chart, falls on "drops"
  man(ctx,{clip:'90_16',from:1.35,rel:Math.max(0,L-(34.45-31.95)+1.1)*1.0,ref:1.5,turn:PI/2,x:1720,y:1000,sc:2.7,inPlace:true,seed:d,
    expr:{brow:L>2.8?-0.8:0.2,smile:L>2.8?-0.6:0.2,open:L>2.8&&L<3.6?0.6:0}});
});
shot(36.33,38.39,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.0+0.05*ease(seg(t,36.33,38.39)));
  floorLine(ctx,960,701);
  write(ctx,t,"QUITTER'S",960,450,190,36.95,0.6,{seed0:21,w:15});
  write(ctx,t,'DAY',960,720,230,37.6,0.35,{seed0:22,w:18});
  if(t>37.98){ const k=seg(t,37.98,38.2); P.line(ctx,[[560,760],[1380,752]],{seed:702,w:8,cut:k,over:20}); P.line(ctx,[[600,785],[1330,780]],{seed:703,w:5,cut:seg(t,38.1,38.3),over:20}); }
  man(ctx,{clip:'90_16',from:4.0,rel:L*0.9,ref:1.5,turn:PI/2,x:720,y:960,sc:2.6,inPlace:true,seed:d,
    expr:{brow:-0.8,smile:-0.6,eyes:0.2}});
});
// 11: mid-January, year after year
shot(38.39,42.84,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.0);
  floorLine(ctx,980,801);
  const years=[2019,2020,2021,2022,2023,2024,2025]; const per=(42.84-38.9)/years.length;
  const yi=Math.min(years.length-1,Math.max(0,Math.floor((t-38.65)/per))); const tp=38.65+yi*per;
  // pages already flipped: stack edge grows
  for(let i=0;i<=yi;i++) sk(ctx,[[300+i*3,960-i*5],[1250+i*3,962-i*5]],810+i,{a:0.5,w:1.6});
  const ox=hash(yi*3.3)*20-10, oy=hash(yi*5.1)*14-7, x=300+ox, y=330+oy, w=950, h=600;
  calendarPage(ctx,x,y,w,h,820+yi*7);
  P.write(ctx,'JAN '+years[yi],x+w/2,y+95,64,{seed:830+yi,w:5,heavy:true});
  const cw=w/7;
  for(let r=0;r<5;r++) for(let c=0;c<7;c++){ const n=r*7+c+1; if(n>31) continue;
    P.write(ctx,String(n),x+20+c*cw,y+180+r*88,30,{align:'left',seed:840+n+yi*3,w:2.2,a:0.75}); }
  // circle mid-month (the 3rd week)
  const mc=2+((yi*3)%3), mr=2, mx=x+20+mc*cw+22, my=y+180+mr*88-14;
  if(t>tp+0.12) P.loop(ctx,mx,my,62,40,{seed:860+yi,w:5,cut:seg(t,tp+0.12,tp+0.3),ink:'g'});
  write(ctx,t,'MID-JANUARY',960,175,112,39.85,0.75,{seed0:13,w:9});
  man(ctx,{clip:'13_04',from:5.3,rel:L*0.8,ref:6,turn:-0.7,x:1520,y:980,sc:3.3,inPlace:true,seed:d,
    expr:{brow:-0.6,smile:-0.3,eyes:0.7,lookX:-1,blink:blink(t,9)}});
  sk(ctx,[[1380,980],[1400,780],[1640,780],[1660,980]],870,{a:0.0});
});
// 12: so why does this keep happening?
shot(42.84,44.91,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0+0.05*ease(seg(t,42.84,44.91)));
  const Q=man(ctx,{clip:'14_30',from:12.2,rel:L*0.9,ref:13,turn:0.35,x:860,y:1220,sc:6.6,inPlace:true,seed:d,shadow:false,
    expr:{brow:-0.5,smile:-0.3,lookX:0.6,lookY:-0.8,blink:blink(t,10)}});
  write(ctx,t,'?',1350,520,300,43.0,0.35,{seed0:31,w:20});
  write(ctx,t,'?',1560,380,170,43.75,0.25,{seed0:32,w:12});
});
// 13: start strong, quit on schedule - strobe motion study
function walkerPose(rel){ // happy walk then crossfade into depressed walk, with continuous travel
  const sw=1.75, cf=0.3;
  const happy=r=>pose('82_12',r,{from:0.2,to:3.3,inPlace:true}), sad=r=>pose('91_14',r,{from:2.0,inPlace:true});
  const hx=r=>{ const a=pose('82_12',r,{from:0.2}), b=pose('82_12',0,{from:0.2}); return Math.hypot(a.root[0]-b.root[0],a.root[2]-b.root[2]); };
  const sx=r=>{ const a=pose('91_14',r,{from:2.0}), b=pose('91_14',0,{from:2.0}); return Math.hypot(a.root[0]-b.root[0],a.root[2]-b.root[2]); };
  if(rel<sw) return {p:happy(rel), x:hx(rel), c:'82_12', ref:0.6};
  const H0=hx(sw), r2=rel-sw;
  if(r2<cf){ const f=ease(r2/cf); return {p:MC.blend(happy(rel),sad(r2),f), x:H0+(hx(rel)-H0)*(1-f)+sx(r2)*f, blend:f}; }
  return {p:sad(r2), x:H0+sx(r2), c:'91_14', ref:2.2};
}
shot(44.91,49.73,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0);
  const fy=820, sc=2.5, x0=170;
  floorLine(ctx,fy,901);
  const yawH=P.yawFor('82_12',0.6,PI/2), yawS=P.yawFor('91_14',2.2,PI/2);
  const drawAt=(rel,o)=>{ const w=walkerPose(rel); const yaw=w.blend!=null? yawH+(yawS-yawH)*w.blend : (w.c==='82_12'?yawH:yawS);
    return P.figure(ctx,w.p,Object.assign({x:x0+w.x*sc,y:fy,scale:sc,yaw,pitch:0.08},o)); };
  // strobe ghosts every 0.45 s (earlier drawings left on the sheet, fainter)
  const step=0.6; const xs=[];
  for(let k=0;k*step<L-0.05;k++){ const rel=k*step; const Q=drawAt(rel,{seed:900+k,lod:'onion',ink:k*step<2?'g':'b',construct:false,shadow:false}); xs.push(Q.root[0]); }
  const Q=drawAt(L,{seed:d,expr:{brow:L<2?0.6:-0.8,smile:L<2?0.8:-0.5,eyes:L<2?1:0.55,lookY:L<2?0:1}});
  xs.push(Q.root[0]);
  // spacing chart under the walk
  sk(ctx,[[x0-20,fy+90],[1800,fy+92]],902,{w:2.4});
  xs.forEach((x,i)=>P.line(ctx,[[x,fy+70],[x,fy+112]],{seed:910+i,w:2.4,over:2}));
  write(ctx,t,'START',x0-10,fy+190,70,45.45,0.4,{align:'left',seed0:41});
  if(t>46.95){ const qx=Math.max(x0+600,xs[Math.min(xs.length-1,Math.round((46.99-44.91)/step))]||900); write(ctx,t,'QUIT',qx-20,fy+190,70,46.95,0.35,{align:'left',seed0:42}); }
});
// 14: it's not because you're lazy
shot(49.73,51.53,(ctx,t,L,d)=>{
  cam(ctx,960,560,1.0);
  floorLine(ctx,960,1001);
  man(ctx,{clip:'82_05',from:9.0,rel:L*0.9,ref:9.5,turn:0.5,x:1000,y:960,sc:3.6,inPlace:true,seed:d,
    expr:{brow:-0.2,smile:0.1,eyes:0.6,blink:blink(t,11)}});
  write(ctx,t,'LAZY',960,330,230,50.8,0.35,{seed0:51,w:18});
  if(t>51.15){ const k=seg(t,51.15,51.45); const pts=[]; for(let i=0;i<=9;i++) pts.push([640+i*72,(i%2?150:330)+hash(i)*20]);
    P.line(ctx,pts,{seed:1002,w:10,cut:k,over:20,jit:3,dbl:1}); }
});
// 15a: two forces in your brain - head close-up, brain sketched in
shot(51.53,54.0,(ctx,t,L,d)=>{
  const Q=man(ctx,{clip:'19_03',from:0.0,rel:L*0.5,ref:0.2,turn:PI/2*0.8,x:880,y:2470,sc:12,inPlace:true,seed:d,shadow:false,
    expr:{brow:0.2,smile:0,eyes:1,lookX:0.4,blink:blink(t,12)}});
  const h=Q.hc, R=11.2*12, bx=h[0]-R*0.12, by=h[1]-R*0.45;
  // skull lid drawn open (dashed cut line) and brain inside, sketched on during "two forces ... brain"
  const k=seg(t,52.0,53.7);
  if(k>0){
    ctx.fillStyle='rgba(244,240,231,0.97)'; ctx.beginPath(); ctx.ellipse(bx,by,R*0.95*k+1,R*0.62*k+1,0,0,7); ctx.fill();
    const bl=[]; for(let i=0;i<=26;i++){ const a=i/26*2*PI; const r=1+0.08*Math.sin(a*7)+0.05*Math.sin(a*13); bl.push([bx+Math.cos(a)*R*0.85*r, by+Math.sin(a)*R*0.55*r]); }
    P.line(ctx,bl,{seed:1101,w:5,cut:k,dbl:1});
    if(k>0.5){ const k2=seg(k,0.5,1); P.line(ctx,[[bx,by-R*0.55],[bx-10,by],[bx+4,by+R*0.5]],{seed:1102,w:4,cut:k2});
      for(let i=0;i<6;i++){ const sx=bx+(i<3?-1:1)*(30+((i%3)*22)), sy=by-30+((i*37)%3)*26; const sq=[]; for(let j=0;j<=5;j++) sq.push([sx+j*7-18,sy+Math.sin(j*1.7+i)*9]); P.line(ctx,sq,{seed:1110+i,w:3,cut:k2}); } }
  }
  if(t>52.5){ const a=seg(t,52.5,52.9), b=seg(t,52.8,53.2);
    P.line(ctx,[[h[0]-R*1.1,h[1]-R*0.3],[h[0]-R*1.9,h[1]-R*0.5]],{seed:1120,w:6,cut:a,over:6}); if(a>=1) P.line(ctx,[[h[0]-R*1.9,h[1]-R*0.5],[h[0]-R*1.72,h[1]-R*0.62],[h[0]-R*1.9,h[1]-R*0.5],[h[0]-R*1.75,h[1]-R*0.32]],{seed:1121,w:5,over:2,sharp:true});
    P.line(ctx,[[h[0]+R*1.1,h[1]-R*0.3],[h[0]+R*1.9,h[1]-R*0.5]],{seed:1122,w:6,cut:b,over:6}); if(b>=1) P.line(ctx,[[h[0]+R*1.9,h[1]-R*0.5],[h[0]+R*1.72,h[1]-R*0.62],[h[0]+R*1.9,h[1]-R*0.5],[h[0]+R*1.75,h[1]-R*0.32]],{seed:1123,w:5,over:2,sharp:true}); }
});
// 15b: one makes you start, one makes you quit - tugged both ways
shot(54.0,57.84,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0);
  floorLine(ctx,950,1201);
  const Q=man(ctx,{clip:'19_03',from:0.9,rel:L*0.95,ref:2.0,turn:PI/2,x:860,y:950,sc:3.8,inPlace:true,seed:d,armBias:1000,
    expr:{brow:0.4,smile:-0.6,open:0.25,eyes:0.8,lookX:1}});
  const hl=hand(Q,'l'), hr=hand(Q,'r'); const h=hl[0]>hr[0]?hl:hr;
  rope(ctx,[h[0],h[1]],[1960,h[1]-60],30,1210+d);
  write(ctx,t,'START',1620,h[1]-110,84,55.15,0.4,{seed0:61});
  // QUIT rope round his waist going off left
  if(t>55.9){ const w=Q.root; const k=seg(t,55.9,56.3); const end=[w[0]-(w[0]+60)*k, w[1]+40];
    rope(ctx,[w[0]-10,w[1]-10],end,18,1220+d); }
  write(ctx,t,'QUIT',170,Q.root[1]-40,84,56.95,0.35,{seed0:62});
});
// 16: once you understand both, use them - he hauls both ropes in
shot(57.84,62.35,(ctx,t,L,d)=>{
  cam(ctx,960,540,1.0+0.04*ease(seg(t,57.84,62.35)));
  floorLine(ctx,950,1301);
  const Q=man(ctx,{clip:'81_07',from:1.6,rel:L*0.92,ref:3.0,turn:PI/2,x:760,y:950,sc:3.6,inPlace:false,seed:d,armBias:1000,
    expr:{brow:0.9,smile:0.3,eyes:0.9,lookX:1}});
  const hl=hand(Q,'l'), hr=hand(Q,'r');
  const lead=hl[0]>hr[0]?hl:hr, back=hl[0]>hr[0]?hr:hl;
  rope(ctx,[back[0],back[1]],[lead[0],lead[1]],10,1310+d,{a:0.9});
  rope(ctx,[lead[0],lead[1]-6],[1960,330],40,1320+d);
  rope(ctx,[lead[0],lead[1]+8],[1960,700],30,1330+d);
  P.write(ctx,'START',1660,300,74,{seed:1340,w:6,heavy:true});
  P.write(ctx,'QUIT',1700,880,74,{seed:1341,w:6,heavy:true});
});
// 17: let's start with the force that gets you going
shot(62.35,65.4,(ctx,t,L,d)=>{
  const k=ease(seg(t,63.4,65.3)); cam(ctx,960+330*k,560-60*k,1.0+0.3*k);
  floorLine(ctx,950,1401);
  const f={clip:'104_06',from:0.0,ref:0.1,turn:PI/2,x:240,y:950,sc:3.6,inPlace:false};
  for(const kk of [2,1]){ const tt=L-kk/12; if(tt<0) continue; man(ctx,Object.assign({},f,{rel:tt,seed:D(t)-kk,lod:'onion',ink:'g'})); }
  man(ctx,Object.assign({},f,{rel:L,seed:d,expr:{brow:0.8,smile:0.6,eyes:1,lookX:1}}));
  write(ctx,t,'START',1480,520,190,62.6,0.5,{seed0:71,w:15});
  if(t>63.25) P.loop(ctx,1480,430,370,150,{seed:1410,w:6,cut:seg(t,63.25,63.7)});
});

// ---------- thumbnail: slumped on the couch at night, lit by the phone
function thumb(ctx,H){
  ctx.drawImage(P.paper[1],-16,-10,1952,1100);
  ctx.save();
  couch(ctx,1300,1060,1100,2002,0.5);
  const Q=man(ctx,{clip:'22_03',from:1.25,rel:0,ref:1.0,turn:0.35,x:1300,y:1060,sc:5.0,inPlace:true,seed:5,
    expr:{brow:-1,smile:-0.8,eyes:0.5,lookY:1}});
  const hl=hand(Q,'l'), hr=hand(Q,'r'), hd=Q.hc; const h=hl[0]>hr[0]?hl:hr;
  phone(ctx,h[0],h[1]-10,-0.35,5.0,4);
  ctx.restore();
  P.dark(ctx,{seed:33,a:0.95,layers:4,holes:[[h[0],h[1],380,1],[hd[0],hd[1]+20,250,0.95]]});
  P.lift(ctx,480,420,560,0.6);
  P.write(ctx,"QUITTER'S",560,330,168,{seed:7,w:17,heavy:true,ink:'d'});
  P.write(ctx,'DAY',470,640,280,{seed:8,w:26,heavy:true,ink:'d'});
  P.line(ctx,[[190,690],[770,676]],{seed:9,w:12,ink:'d',over:24});
}
// ---------- style
const STYLE={
  name:'Rotoscoped Pencil Test',
  fps:12,
  setup: async H=>{ await P.setup(H); },
  draw:(ctx,t,H)=>{
    let si=S.findIndex(s=>t>=s.t0-1e-6 && t<s.t1); if(si<0) si=t<S[0].t0?0:S.length-1;
    const sh=S[si], d=D(t);
    const dx=noise(t*0.35,1)*5, dy=noise(t*0.3,2)*4, rot=noise(t*0.2,3)*0.0015;
    ctx.translate(960+dx,540+dy); ctx.rotate(rot); ctx.translate(-960,-540);
    ctx.drawImage(P.paper[d%3],-16,-10,1952,1100);
    ctx.save(); sh.draw(ctx,t,t-sh.t0,d); ctx.restore();
    overlay(ctx,t,sh,si);
  },
  thumb,
  sfx:[[0.25,'paper'],[3.06,'paper'],[5.87,'paper'],[7.18,'scratch'],[8.82,'scratch'],[9.67,'paper'],[11.6,'tick'],[13.06,'paper'],[13.3,'tick'],[14.3,'tick'],
       [15.84,'buzz'],[17.3,'paper'],[18.5,'swish'],[20.38,'paper'],[24.35,'thud'],[26.41,'whoosh'],[27.94,'paper'],[31.55,'scratch'],[34.79,'slidedown'],[35.75,'thud'],
       [36.95,'scratch'],[38.39,'paper'],[39.85,'scratch'],[42.84,'paper'],[45.45,'tick'],[46.95,'tick'],[49.73,'paper'],[51.15,'scratch'],[51.53,'paper'],[55.15,'swish'],[56.95,'swish'],
       [57.84,'paper'],[62.35,'paper'],[62.6,'scratch']],
};
window.STYLE=STYLE;
})();
