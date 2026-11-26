// Rubber Hose 1930s: the 65 s clip
(function(){const L=RH,C=L.C,E=L.E,TAU=Math.PI*2,K=L.K,kf=L.kf,seg=L.seg,tw=L.tw,lerp=L.lerp,clamp=L.clamp,ell=L.ell,rrect=L.rrect,ink=(c,w)=>L.ink(c,w);
const W=(i,w)=>H.wordAt(i,w);
const pop=(t,t0,d=.32)=>t<t0?0:E.back(seg(t,t0,t0+d));
// caption in screen space: pops in at t0 with overshoot, shrinks out at t1
function cap(ctx,s,x,y,sz,t,t0,t1,o={}){let k=pop(t,t0);if(t1!=null)k*=1-E.backIn(seg(t,t1,t1+.22));if(k<=0)return;L.plaque(ctx,s,x,y,sz,k,t,o)}
function shake(ctx,t,list){let x=0,y=0,r=0;for(const [t0,d,a] of list){const k=seg(t,t0,t0+d);if(k>0&&k<1){const f=(1-k)*(1-k)*a;x+=L.noise(t*45,1)*f;y+=L.noise(t*45,2)*f;r+=L.noise(t*30,3)*f*.0008}}ctx.translate(960+x,540+y);ctx.rotate(r);ctx.translate(-960,-540)}
function firework(ctx,x,y,t0,t,R,col){const k=seg(t,t0,t0+1.1);if(k<=0||k>=1)return;ctx.save();ctx.translate(x,y);const r=R*E.out(k);const n=16;
  for(let i=0;i<n;i++){const a=i/n*TAU+t0;const r0=r*.35,r1=r;ctx.globalAlpha=1-k*k;ctx.strokeStyle=i%2?C.cream:(col||C.accL);ctx.lineWidth=7*(1-k)+2;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0+k*k*60);ctx.lineTo(Math.cos(a)*r1,Math.sin(a)*r1+k*k*90);ctx.stroke();
    L.star(ctx,Math.cos(a)*r1*1.08,Math.sin(a)*r1*1.08+k*k*110,9*(1-k)+2,4*(1-k)+1,C.cream)}
  if(k<.15){ctx.globalAlpha=1-k/.15;ctx.fillStyle=C.glow;ell(ctx,0,0,R*.4,R*.4);ctx.fill()}ctx.restore()}
function nightSky(ctx,t,w=1920,h=1080){const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2c2116');g.addColorStop(1,'#6e5638');ctx.fillStyle=g;ctx.fillRect(-300,-300,w+600,h+600);
  for(let i=0;i<70;i++){const x=L.hash(i)*w,y=L.hash(i+50)*h*.7;const tw2=.5+.5*Math.sin(t*3+i);ctx.fillStyle='rgba(245,234,210,'+(.3+.6*tw2)+')';L.star(ctx,x,y,3+tw2*3,1.5,ctx.fillStyle)}}
function walk(t,spd,stride,lift=34){const ph=t*spd*TAU;const s=Math.sin(ph),c=Math.cos(ph);
  return {fL:[-30+s*stride,-Math.max(0,c)*lift,.15],fR:[30-s*stride,-Math.max(0,-c)*lift,-.15],hy:-Math.abs(s)*0-Math.abs(c)*10,sw:s}}
function pencil(len=170){return ctx=>{ctx.save();ctx.translate(20,0);rrect(ctx,0,-12,len-40,24,4);ctx.fillStyle=C.accL;ctx.fill();L.ink(ctx,5);ctx.fillStyle=C.dark;ctx.fillRect(4,-12,16,24);
  ctx.beginPath();ctx.moveTo(len-40,-12);ctx.lineTo(len,0);ctx.lineTo(len-40,12);ctx.closePath();ctx.fillStyle=C.cream;ctx.fill();L.ink(ctx,5);ctx.beginPath();ctx.moveTo(len-12,-4);ctx.lineTo(len,0);ctx.lineTo(len-12,4);ctx.fillStyle=C.ink;ctx.fill();ctx.restore()}}
function stick(len){return ctx=>{ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(len,0);ctx.lineWidth=9;ctx.strokeStyle=C.dark;ctx.lineCap='round';ctx.stroke();ctx.beginPath();ctx.arc(len,0,7,0,TAU);ctx.fillStyle=C.ink;ctx.fill()}}

// ======================= SCENES =======================
const S=[];
// ---- 0 OATH (0 - 2.85)
S.push([0,2.85,(ctx,t)=>{
  ctx.save();const z=lerp(1.0,1.1,E.inOut(seg(t,0,2.85)));L.cam(ctx,lerp(960,930,seg(t,0,2.85)),lerp(540,560,seg(t,0,2.85)),z);
  L.wall(ctx);L.tex(ctx,.9);
  // window with morning
  L.window(ctx,170,170,300,330,c=>{c.fillStyle=C.paper2;c.fillRect(0,0,2000,2000);L.sun(c,320,420,60,t,{c:1,mo:.2})},t);
  const cf=t<W(0,'before')?{c:1,mo:.35,lx:-.6,ly:.3}:{c:0.05,mo:0,lid:.45,lidA:.35,lx:-.9,ly:0};
  const nod=Math.sin(seg(t,1.75,2.1)*Math.PI)*.0;
  L.calendar(ctx,1330,900,1,t,{hdr:'JAN',big:'1',mode:'big',face:cf,arms:[[-240,-260,.25,'grip'],[230,-460,-.35,'open']],ph:.25});
  // book held by calendar
  const bk=[1330-240,900-260-L.bob(t,.25)*12];
  const P=tt=>{const p=K(tt,[[0,{aL:[-90,-330,.3],hL:'palm',absL:1,rL:-1.5}],[.38,{aL:[-128,-528,.25],hL:'palm',absL:1,rL:-1.62},'back'],[.6,{aL:[-118,-500,.25],hL:'palm',absL:1,rL:-1.57}],
      [1.6,{aL:[-118,-505,.25],hL:'palm',absL:1,rL:-1.57}],[1.9,{aL:[-120,-520,.25],hL:'palm',absL:1,rL:-1.57,sq:1.07,happy:1,mc:1,mo:.15,head:-.08},'back'],
      [2.15,{aL:[-120,-515,.25],hL:'palm',absL:1,rL:-1.57,sq:1.04,happy:1,mc:1,mo:.15,head:-.05}],[2.4,{aL:[-110,-470,.25],hL:'palm',absL:1,rL:-1.45,sq:1,mc:.45,mo:.05,lid:.25,lidA:-.4,lx:.2,head:.08,sweat:1,fx:-.05}]]);
    p.x=760;p.y=900;p.s=1.05;p.fx=p.fx||.35;if(tt<2.2){p.lx=.5;p.ly=-.1}
    const lp=L.toLocal(p,bk[0]-40,bk[1]-70);p.aR=[lp[0],lp[1],-.2];p.pinR=1;p.hR='palm';p.absR=1;p.rR=.15;return p};
  ctx.save();ctx.translate(bk[0]-10,bk[1]-28);ctx.rotate(-.08);rrect(ctx,-130,-26,260,56,8);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,5);rrect(ctx,-136,-40,272,30,6);ctx.fillStyle=C.accD;ctx.fill();ink(ctx,5);L.txt(ctx,'RESOLUTIONS',0,-25,22,C.cream,{f:L.SLAB});ctx.restore();
  L.pipF(ctx,P,t);
  // book on top of glove? draw book under: book drawn after pip would hide hand, so draw book then the hand again is complex: book first
  ctx.restore();
  cap(ctx,'THE PROMISE',960,120,96,t,W(0,'promise'),2.6);
}]);
// book drawing hook used by scene 0 (drawn behind Pip's hand via calendar grip)
// ---- 1 MIDNIGHT (2.85 - 5.70)
S.push([2.85,5.7,(ctx,t)=>{
  ctx.save();const tilt=-.03;L.cam(ctx,960,560,1.0,tilt);
  nightSky(ctx,t);
  // fireworks
  firework(ctx,420,260,2.7,t,220);firework(ctx,1500,230,3.55,t,190,C.cream);firework(ctx,900,240,W(1,'different'),t,420);firework(ctx,1250,360,4.95,t,170);firework(ctx,560,380,5.2,t,160);
  // clock tower
  ctx.save();ctx.translate(1560,1080);ctx.fillStyle=C.deep;ctx.fillRect(-120,-700,240,700);ctx.beginPath();ctx.moveTo(-140,-700);ctx.lineTo(0,-880);ctx.lineTo(140,-700);ctx.fill();
  ell(ctx,0,-560,100,100);ctx.fillStyle=C.cream;ctx.fill();L.ink(ctx,8);L.face(ctx,0,-575,1.3,{bg:C.cream,gap:34,c:1,mo:.5,lx:-.4},t,51);
  ctx.save();ctx.translate(0,-560);ctx.strokeStyle=C.ink;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-88);ctx.stroke();ctx.restore();ctx.restore();
  // rooftops
  ctx.fillStyle=C.night;ctx.beginPath();ctx.moveTo(-300,1080);const roofs=[[-300,780],[100,780],[100,720],[300,720],[300,800],[620,800]];for(const r of roofs)ctx.lineTo(r[0],r[1]);ctx.lineTo(620,1080);ctx.fill();
  ctx.fillStyle=C.deep;rrect(ctx,450,940,900,300,0);ctx.fill();
  for(let i=0;i<5;i++){ctx.fillStyle=(Math.floor(t*2+i)%3)?C.accL:C.glow;ctx.fillRect(-200+i*140,820,40,50)}
  // flash
  const fl=Math.max(0,1-seg(t,W(1,'different'),W(1,'different')+.25));if(fl>0&&t>=W(1,'different')){ctx.fillStyle='rgba(255,243,207,'+fl*.35+')';ctx.fillRect(-300,-300,2600,1700)}
  const jd=W(1,'different');
  const P=tt=>{const p=K(tt,[[2.85,{aL:[-150,-470,.2],aR:[150,-480,-.2],hL:'open',hR:'fist',mc:1,mo:.7,happy:1}],[3.36,{aL:[-160,-500,.2],aR:[160,-500,-.2],hL:'open',hR:'fist',mc:1,mo:.8,happy:1,sq:1.05},'back'],
     [3.75,{aL:[-80,-220,.4],aR:[120,-330,.5],hL:'fist',hR:'fist',mc:.9,mo:.12,teeth:1,lid:.35,lidA:.55,fx:.1}],[3.95,{aL:[-80,-220,.4],aR:[130,-470,.2],hL:'fist',hR:'fist',mc:.9,mo:.12,teeth:1,lid:.35,lidA:.55,sq:1.05},'back'],
     [4.15,{aL:[-80,-220,.4],aR:[120,-330,.5],hL:'fist',hR:'fist',mc:.9,mo:.12,teeth:1,lid:.35,lidA:.55}],[4.35,{aL:[-80,-220,.4],aR:[130,-470,.2],hL:'fist',hR:'fist',mc:.9,mo:.12,teeth:1,lid:.35,lidA:.55,sq:1.05},'back'],
     [jd-.05,{aL:[-130,-120,.2],aR:[130,-120,-.2],hL:'fist',hR:'fist',hy:-55,sq:.84,mc:.9,mo:.12,teeth:1,lid:.45,lidA:.6,bounce:0}],
     [jd+.22,{aL:[-130,-520,.15],aR:[130,-540,-.15],hL:'open',hR:'fist',hy:0,sq:1.28,mc:1,mo:.9,happy:0,eyeS:1.2,bounce:0,fL:[-30,10,.3],fR:[30,10,-.3],hat:30},'out'],
     [jd+.5,{aL:[-150,-480,.2],aR:[150,-500,-.2],hL:'open',hR:'fist',sq:1.05,mc:1,mo:.9,eyeS:1.1,bounce:0,hat:10}],
     [jd+.6,{aL:[-160,-430,.2],aR:[160,-440,-.2],hL:'open',hR:'fist',sq:.78,hy:-30,mc:1,mo:.7,happy:1,bounce:0}],
     [jd+.85,{aL:[-150,-480,.2],aR:[150,-500,-.2],hL:'open',hR:'fist',sq:1,mc:1,mo:.75,happy:1},'back']]);
    p.x=900;p.s=1.25;p.y=990-(tt>jd&&tt<jd+.6?Math.sin(seg(tt,jd,jd+.6)*Math.PI)*170*(1-.0):0);
    p.itemR=ctx=>{ctx.save();ctx.rotate(-.6);ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(120,0);ctx.lineWidth=5;ctx.strokeStyle=C.dark;ctx.stroke();
      for(let i=0;i<14;i++){const a=L.hash(i+Math.floor(tt*20))*TAU,r=10+L.hash(i*3+Math.floor(tt*20))*40;ctx.strokeStyle=i%2?C.glow:C.accL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(120,0);ctx.lineTo(120+Math.cos(a)*r,Math.sin(a)*r);ctx.stroke()}ctx.restore()};
    return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'NEW YEAR, NEW ME!',960,120,100,t,W(1,'year'));
}]);
// ---- 2 DUMBBELL (5.70 - 8.25)
S.push([5.7,8.25,(ctx,t)=>{
  ctx.save();L.cam(ctx,960,560,lerp(1.05,1.0,E.out(seg(t,5.7,6.6))));
  L.wall(ctx,{wall:C.paper2});L.tex(ctx);
  // pennant
  ctx.save();ctx.translate(1450,250);ctx.rotate(.05+Math.sin(t*2)*.02);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(330,50);ctx.lineTo(0,110);ctx.closePath();ctx.fillStyle=C.acc;ctx.fill();L.ink(ctx,6);L.txt(ctx,'GYM',120,56,54,C.cream,{f:L.SLAB});ctx.restore();
  const lift=W(2,'hit'),top=W(2,'gym');
  const hold=t>6.35?1:0;
  const strain=t>lift&&t<top+.1;
  const dbF={c:strain?-.4:(t<6.3?.6:.9),mo:strain?.55:(t<6.3?0:.3),close:t<6.3?1:0,eyeS:strain?1.25:1,lid:0};
  const P=tt=>{const p=K(tt,[[5.7,{aL:[-80,-200,-.7],aR:[80,-200,.7],hL:'fist',hR:'fist',ly:.7,lx:.2,mc:.6,mo:.05,lean:.02}],
     [5.95,{aL:[-20,-240,.3],aR:[20,-240,-.3],hL:'open',hR:'open',ly:.6,lx:.1,mc:1,mo:.5,teeth:0}],
     [6.15,{aL:[-20,-235,.3],aR:[20,-235,-.3],hL:'open',hR:'open',ly:.6,mc:1,mo:.5,lid:.3,lidA:.5}],
     [6.35,{aL:[-78,-70,.1],aR:[78,-70,-.1],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:-75,sq:.88,lean:0,ly:.7,mc:.8,mo:.1,teeth:1,lid:.4,lidA:.6,bounce:0,fL:[-80,0,.35],fR:[80,0,-.35]}],
     [lift,{aL:[-78,-70,.1],aR:[78,-70,-.1],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:-85,sq:.84,ly:.4,mc:.6,mo:.12,teeth:1,lid:.5,lidA:.7,bounce:0,sweat:1,fL:[-80,0,.35],fR:[80,0,-.35]}],
     [top,{aL:[-95,-690,.05],aR:[95,-690,-.05],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:5,sq:1.2,ly:-.5,mc:.6,mo:.12,teeth:1,lid:.5,lidA:.7,bounce:0,sweat:1,fL:[-70,0,.2],fR:[70,0,-.2]},'out'],
     [top+.2,{aL:[-95,-650,.05],aR:[95,-650,-.05],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:-10,sq:.94,ly:-.3,mc:1,mo:.65,happy:1,bounce:0,fL:[-70,0,.2],fR:[70,0,-.2]},'back'],
     [7.55,{aL:[-95,-650,.05],aR:[95,-650,-.05],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:-10,ly:-.3,mc:1,mo:.65,happy:1,fL:[-70,0,.2],fR:[70,0,-.2]}],
     [7.75,{aL:[-120,-560,.25],aR:[120,-560,-.25],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:-30,sq:.92,mc:1,mo:.5,happy:1,fL:[-70,0,.2],fR:[70,0,-.2]}],
     [7.95,{aL:[-95,-680,.05],aR:[95,-680,-.05],pinL:1,pinR:1,hL:'grip',hR:'grip',hy:0,sq:1.08,mc:1,mo:.7,happy:1,fL:[-70,0,.2],fR:[70,0,-.2]},'back']]);
    p.x=900;p.y=900;p.s=1.05;
    p.propBack=(c,G)=>{const fx=0,fy=-66;const mx=hold?(G.wL[0]+G.wR[0])/2:fx,my=hold?(G.wL[1]+G.wR[1])/2:fy;L.dumbbell(c,mx,my,.72,0,tt,dbF,dbF,{})};return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'5 DAYS A WEEK',960,120,104,t,W(2,'five'));
  // five ticks
  for(let i=0;i<0;i++){const k=pop(t,W(2,'days')+i*.11,.25);if(k<=0)continue;ctx.save();ctx.translate(960+(i-2)*90,235);ctx.scale(k,k);L.star(ctx,0,0,30,13,C.acc);ctx.restore()}
}]);
// ---- 3 BURGER (8.25 - 9.58)
S.push([8.25,9.58,(ctx,t)=>{
  const sw=W(3,'junk');
  ctx.save();shake(ctx,t,[[sw+.05,.3,14]]);
  L.wall(ctx,{wall:C.paper,floorC:C.light});L.tex(ctx);
  // checker floor
  ctx.fillStyle='rgba(60,40,20,.22)';for(let x=-400;x<2400;x+=80)for(let y=880;y<1080;y+=40)if(((x/80)+(y-880)/40)%2==0)ctx.fillRect(x,y,80,40);
  // burger path
  let bx,by,br;const bEnter=E.out(seg(t,8.25,8.5));bx=lerp(2100,1260,bEnter);by=760-Math.abs(Math.sin(seg(t,8.25,8.5)*Math.PI*2))*90;br=0;
  if(t>sw+.06){const k=seg(t,sw+.06,sw+.6);bx=lerp(1260,2300,k);by=760-Math.sin(k*Math.PI*.8)*700;br=k*9}
  const bf=t<8.4?{c:1,mo:.5,eyeS:1.2,lx:-.6}:t<sw+.06?{c:-.5,mo:.6,eyeS:1.35,lx:-.6,ly:-.2}:{c:-.8,mo:.8,eyeS:1.3,close:0};
  // speed lines for flying burger
  if(t>sw+.06){ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.globalAlpha=.6;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(bx-160-i*30,by+60+i*40-40);ctx.lineTo(bx-340-i*40,by+150+i*50);ctx.stroke()}ctx.restore()}
  if(t<sw+.06&&t>8.38){ctx.save();L.sweatDrops(ctx,bx+60,by-150,2,t);ctx.restore()}
  L.burger(ctx,bx,by,.95,br,t,bf);
  // red X
  const xk=seg(t,8.53,8.7),xk2=seg(t,8.62,8.78);if(t<sw+.06&&xk>0){ctx.save();ctx.strokeStyle=C.acc;ctx.lineWidth=26;ctx.lineCap='round';ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(1100,600);ctx.lineTo(lerp(1100,1420,xk),lerp(600,900,xk));ctx.stroke();
    if(xk2>0){ctx.beginPath();ctx.moveTo(1420,600);ctx.lineTo(lerp(1420,1100,xk2),lerp(600,900,xk2));ctx.stroke()}ctx.restore()}
  const P=tt=>{const p=K(tt,[[8.25,{aL:[-90,-160,.2],aR:[90,-170,-.2],fx:.5,lx:.7,mc:.6,mo:.05,lid:.2}],
     [W(3,'no')+.12,{aL:[-90,-170,.2],aR:[300,-340,-.05],hR:'palm',absR:1,rR:-1.57,fx:.5,lx:.8,mc:-.4,mo:.35,lid:.45,lidA:.6,lean:-.08,sq:1.04},'back'],
     [sw-.16,{aL:[-90,-170,.2],aR:[-60,-430,.5],hR:'open',fx:.5,lx:.8,mc:.5,mo:.1,teeth:1,lid:.45,lidA:.6,lean:-.12,hy:-20}],
     [sw+.04,{aL:[-90,-170,.2],aR:[330,-230,-.3],hR:'open',fx:.5,lx:.8,mc:.8,mo:.3,teeth:1,lid:.4,lidA:.6,lean:.15,stretchX:1.08},'out'],
     [sw+.4,{aL:[-90,-170,.2],aR:[200,-200,-.3],hR:'open',fx:.4,lx:.9,ly:-.3,mc:1,mo:.4,lean:.05}],
     [9.58,{aL:[-40,-240,.3],aR:[40,-240,-.3],hL:'open',hR:'open',fx:.2,mc:1,mo:.3,happy:1,lean:0}]]);p.x=620;p.s=1.05;return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'NO JUNK FOOD!',960,120,104,t,W(3,'no'));
}]);
// ---- 4 BED / PHONE 2:00 (9.58 - 12.85)
S.push([9.58,12.95,(ctx,t)=>{
  const th=W(4,'morning');const rel=th+.07;
  const z=t<11.75?lerp(1.0,1.42,E.inOut(seg(t,9.58,11.6))):lerp(1.42,1.05,E.out(seg(t,11.75,12.2)));
  const cy=t<11.75?lerp(540,470,E.inOut(seg(t,9.58,11.6))):lerp(470,520,E.out(seg(t,11.75,12.2)));
  ctx.save();L.cam(ctx,t<11.75?lerp(900,870,seg(t,9.58,11.6)):lerp(870,980,E.out(seg(t,11.75,12.2))),cy,z);
  L.wall(ctx,{wall:'#7d6648',dado:'#6a5439',floorC:'#4f3d2a',stripe:'rgba(30,20,10,.14)',dot:'rgba(30,20,10,.2)'});
  L.window(ctx,1250,170,320,330,c=>{nightSky(c,t);L.moon(c,1420,300,62,t,{close:t>11.6?0:1,c:t>11.6?-.3:.3,mo:t>11.6?.5:0})},t);
  L.bed(ctx,420,900,'back');
  const P=tt=>{const scrolling=tt>10.2&&tt<11.5?Math.sin(tt*24)*10:0;
    const p=K(tt,[[9.58,{aL:[-40,-300,.4],aR:[40+0,-300,-.4],hL:'grip',hR:'grip',pinL:1,pinR:1,legs:0,lean:-.1,fx:.25,lx:.5,ly:.6,tired:1,lid:.5,lidA:-.15,mc:.1,mo:0,glow:1,shadow:0,bounce:.6}],
      [11.5,{aL:[-40,-300,.4],aR:[40,-300,-.4],hL:'grip',hR:'grip',pinL:1,pinR:1,legs:0,lean:-.1,fx:.25,lx:.5,ly:.6,tired:1,lid:.55,lidA:-.15,mc:.1,mo:0,glow:1,shadow:0,bounce:.6}],
      [11.72,{aL:[-40,-300,.4],aR:[40,-300,-.4],hL:'grip',hR:'grip',pinL:1,pinR:1,legs:0,lean:-.05,fx:.2,lx:.4,ly:.5,tired:1,lid:0,eyeS:1.35,mc:-.4,mo:.6,glow:1,shadow:0,bounce:.3,hat:40},'back'],
      [th-.04,{aL:[-120,-200,.3],aR:[-70,-520,.6],hL:'open',hR:'grip',pinL:0,pinR:1,legs:0,lean:-.22,fx:.2,lx:.6,ly:-.3,tired:1,lid:.4,lidA:.6,mc:.7,mo:.12,teeth:1,glow:.6,shadow:0,bounce:0,hat:0}],
      [rel,{aL:[-120,-200,.3],aR:[330,-420,-.25],hL:'open',hR:'open',pinL:0,pinR:1,legs:0,lean:.18,fx:.4,lx:.9,ly:-.6,tired:1,lid:.4,lidA:.6,mc:.8,mo:.3,teeth:1,glow:0,shadow:0,bounce:0,stretchX:1.06},'out'],
      [12.5,{aL:[-60,-260,.4],aR:[60,-260,-.4],hL:'open',hR:'open',pinL:0,pinR:0,legs:0,lean:0,fx:0,lx:0,ly:0,tired:1,happy:1,mc:1,mo:.4,glow:0,shadow:0,bounce:1}]]);
    p.x=760;p.y=870;p.aR=[p.aR[0],p.aR[1]+scrolling*.6,p.aR[2]];
    if(tt<rel){p.propBack=(c,G)=>{const m=tt<11.75?[(G.wL[0]+G.wR[0])/2,(G.wL[1]+G.wR[1])/2-10]:[G.wR[0],G.wR[1]-10];drawPhone(c,m[0],m[1],tt<11.75?-.08:-.5,tt,1)}}
    return p};
  function drawPhone(c,x,y,rot,tt,sc){L.phone(c,x,y,150*sc,250*sc,rot,tt,(cc,w,h)=>{const g=cc.createRadialGradient(0,0,10,0,0,200);g.addColorStop(0,C.white);g.addColorStop(1,C.glow);cc.fillStyle=g;cc.fillRect(-w,-h,2*w,2*h);
      const pk=tt>W(4,'two')?1+.25*Math.max(0,1-seg(tt,W(4,'two'),W(4,'two')+.3))*Math.sin(seg(tt,W(4,'two'),W(4,'two')+.3)*Math.PI):1;
      cc.save();cc.translate(0,-62);cc.scale(pk,pk);L.txt(cc,'2:00',0,0,54,C.ink,{f:L.SLAB});cc.restore();
      L.face(cc,0,10,.85,{bg:C.glow,gap:24,c:1,mo:.35,lid:.35,lidA:.45,lx:-.5},tt,61);
      const off=(tt*160)%60;cc.fillStyle='rgba(90,60,30,.25)';for(let i=0;i<4;i++)cc.fillRect(-50,40+i*30-off+30,100,10)})}
  L.pipF(ctx,P,t);
  L.blanket(ctx,410,712,800,190,t,40);
  L.bed(ctx,420,900,'front');
  // nightstand + lamp off
  rrect(ctx,1260,700,170,200,10);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,6);
  // flying phone
  if(t>=rel){const k=seg(t,rel,rel+.7);const x=lerp(1060,2050,k),y=lerp(520,-150,k)+Math.sin(k*Math.PI)*-120;ctx.save();
    ctx.strokeStyle=C.cream;ctx.lineWidth=5;ctx.globalAlpha=.7;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x-100-i*20,y+40+i*35);ctx.lineTo(x-260-i*30,y+120+i*45);ctx.stroke()}ctx.restore();
    L.phone(ctx,x,y,150,250,k*14,t,(cc,w,h)=>{cc.fillStyle=C.glow;cc.fillRect(-w,-h,2*w,2*h);L.face(cc,0,0,.85,{bg:C.glow,gap:24,c:-.6,mo:.9,eyeS:1.3,noblink:1},t,61)})}
  // darkness w/ phone glow
  const lightK=t<rel?1:1-seg(t,rel,rel+.35);
  const g=ctx.createRadialGradient(840,520,40,840,520,760);g.addColorStop(0,'rgba(20,12,6,0)');g.addColorStop(.45,'rgba(20,12,6,'+(.25*lightK+.1)+')');g.addColorStop(1,'rgba(14,8,4,'+(.6*lightK+.25)+')');
  ctx.fillStyle=g;ctx.fillRect(-300,-300,2600,1700);
  ctx.restore();
  cap(ctx,'NO MORE SCROLLING',960,1000,92,t,W(4,'scrolling'),11.55);
  cap(ctx,'2 AM!',1560,140,110,t,W(4,'two'),12.4,{bg:C.acc,rot:.06});
}]);
// ---- 5 WEEK ONE (12.95 - 15.75)
const checksT=[13.3,13.62,13.95,14.25,14.55,14.82,15.09];
S.push([12.95,15.75,(ctx,t)=>{
  ctx.save();L.cam(ctx,1000,540,lerp(1.08,1.0,E.out(seg(t,12.95,13.8))));
  L.wall(ctx,{wall:C.paper});L.tex(ctx);
  const checks=checksT.map(c=>seg(t,c,c+.18));
  const nC=checks.filter(c=>c>0).length;
  const wk=t>=W(5,'works');
  L.calendar(ctx,1230,930,1.1,t,{hdr:'WEEK 1',mode:'week',checks,face:{c:.5+nC*.08,mo:.1+nC*.06,happy:wk?1:0,lx:-.5,ly:-.2,eyeS:1+nC*.03}});
  // pencil target
  const boxW=i=>[1230+(-169+i*47)*1.1,930+(-448)*1.1];
  const P=tt=>{let i=0;for(let j=0;j<7;j++)if(tt>=checksT[j]-.16)i=j;const a=checksT[i];const loc=tt-(a-.16);
    // stroke: approach (0-.16), tick (.16-.3), lift
    let [bx,by]=boxW(i);let dx=0,dy=0;if(loc<.16){const pr=boxW(Math.max(0,i-1));const k=E.inOut(seg(loc,0,.16));bx=lerp(i?pr[0]:900,bx,k);by=lerp(i?pr[1]:300,by,k)-Math.sin(k*Math.PI)*50;dx=-14;dy=-20}else{const k=seg(loc,.16,.32);dx=k<.4?lerp(-14,-4,k/.4):lerp(-4,18,(k-.4)/.6);dy=k<.4?lerp(-20,2,k/.4):lerp(2,-26,(k-.4)/.6)}
    const p=K(tt,[[12.95,{mc:.8,mo:.3,fx:.5,lx:.8,ly:-.3,teeth:0}],[13.3,{mc:1,mo:.5,fx:.5,lx:.8,ly:-.3}],[15.0,{mc:1,mo:.55,fx:.5,lx:.8,ly:-.3,lean:.06}],[15.25,{mc:1,mo:.65,fx:0,lx:0,ly:0,happy:1,aL:[-150,-330,.4],hL:'thumb',sq:1.06},'back']]);
    p.x=820;p.y=930;p.s=1.05;const ang=.95,len=170;
    const tip=L.toLocal(p,bx+dx,by+dy);let hx=tip[0]-Math.cos(ang)*len,hy=tip[1]-Math.sin(ang)*len;
    if(tt>15.12){const k=E.out(seg(tt,15.12,15.4));hx=lerp(hx,150,k);hy=lerp(hy,-200,k)}
    p.aR=[hx,hy,-.25];p.pinR=1;p.hR='fist';p.absR=1;p.rR=tt>15.12?lerp(ang,1.4,seg(tt,15.12,15.4)):ang;p.itemR=pencil(len);return p};
  L.pipF(ctx,P,t);
  L.stars(ctx,1230,400,seg(t,W(5,'works'),W(5,'works')+.6),1.4);
  ctx.restore();
  cap(ctx,'IT WORKS!',520,150,110,t,W(5,'works'));
  L.iris(ctx,960,460,t<13.6?lerp(0,1500,E.inOut(seg(t,12.95,13.6))):3000);
}]);
// ---- 6 UP EARLY / EATING CLEAN / UNSTOPPABLE (15.75 - 20.30)
S.push([15.75,17.2,(ctx,t)=>{
  const up=W(6,'up');
  ctx.save();shake(ctx,t,[[16.75,.25,10]]);
  L.wall(ctx,{wall:C.paper2});L.tex(ctx);
  L.window(ctx,1180,160,330,330,c=>{c.fillStyle=C.light;c.fillRect(0,0,2000,2000);L.sun(c,1345,lerp(470,330,E.out(seg(t,15.75,16.6))),62,t,{close:t<up?1:0,c:1,mo:t<up?0:.5})},t);
  L.bed(ctx,300,900,'back');
  rrect(ctx,1120,700,200,200,10);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,6);
  L.alarm(ctx,1220,700,.82,t,t>15.84&&t<16.75?1:0,t<16.75?{c:-.2,mo:.8,eyeS:1.2}:{c:1,mo:.4,happy:1});
  const jp=seg(t,up,up+.45);
  const P=tt=>{const k=seg(tt,up,up+.45);const p=K(tt,[[15.75,{legs:0,shadow:0,close:1,mc:.3,mo:.0,lean:-.15,head:-.15,aL:[-80,-170,.3],aR:[80,-170,-.3],bounce:.4}],[up,{legs:0,shadow:0,close:1,mc:.3,mo:.0,lean:-.15,head:-.15,aL:[-80,-170,.3],aR:[80,-170,-.3],bounce:.4}],
      [up+.12,{legs:1,shadow:0,close:0,eyeS:1.4,mc:-.2,mo:.9,sq:1.3,lean:0,head:0,aL:[-130,-480,.3],aR:[130,-480,-.3],hat:90,hatR:.4,bounce:0,fL:[-30,30,.3],fR:[30,30,-.3]},'out'],
      [up+.45,{legs:1,shadow:1,eyeS:1.2,mc:.4,mo:.6,sq:.75,hy:-40,aL:[-140,-300,.3],aR:[140,-300,-.3],hat:0,bounce:0}],
      [up+.75,{legs:1,shadow:1,happy:1,mc:1,mo:.7,sq:1.08,aL:[-150,-520,.2],aR:[150,-520,-.2],bounce:1},'back']]);
    p.x=700;p.y=tt<up?820:(k<1?lerp(820,690,k)-Math.sin(k*Math.PI)*260:690);p.s=1;return p};
  L.pipF(ctx,P,t);
  // blanket flies off
  if(t<up)L.blanket(ctx,290,712,800,190,t,60);else{const k=seg(t,up,up+.6);ctx.save();ctx.translate(lerp(0,-700,k),lerp(0,-700,k)+k*k*300);ctx.rotate(-k*1.2);L.blanket(ctx,290,712,800,190,t,60+k*100);ctx.restore()}
  L.bed(ctx,300,900,'front');
  if(t<up){const p=(t*.8)%1;L.txt(ctx,'Z',760+p*60,330-p*100,50+p*30,C.ink,{f:L.SLAB,stroke:C.cream,sw:6})}
  ctx.restore();
  cap(ctx,'UP EARLY!',520,130,110,t,W(6,'early'));
}]);
S.push([17.2,18.55,(ctx,t)=>{
  ctx.save();L.cam(ctx,960,540,lerp(1.0,1.06,seg(t,17.2,18.55)));
  L.wall(ctx,{wall:C.paper,dado:C.paper2});L.tex(ctx);
  // table
  const bites=[17.5,18.1];
  const P=tt=>{let p=K(tt,[[17.2,{aR:[280,-260,-.3],hR:'fist',fx:.4,lx:.8,ly:.6,mc:1,mo:.2}],[17.35,{aR:[300,-250,-.3],hR:'fist',fx:.4,lx:.8,ly:.6,mc:1,mo:.2}],
     [17.52,{aR:[150,-360,-.2],hR:'fist',fx:.4,lx:.6,ly:.2,mc:.4,mo:.9},'back'],[17.62,{aR:[160,-355,-.2],hR:'fist',fx:.3,lx:.3,mc:1,mo:.0,happy:1}],
     [17.9,{aR:[300,-250,-.3],hR:'fist',fx:.3,lx:.6,ly:.4,mc:1,mo:.1,happy:1}],[18.12,{aR:[150,-360,-.2],hR:'fist',fx:.4,lx:.6,ly:.2,mc:.4,mo:.9},'back'],[18.22,{aR:[160,-355,-.2],hR:'fist',fx:.3,mc:1,mo:0,happy:1}],[18.55,{aR:[200,-300,-.2],hR:'fist',fx:.2,mc:1,mo:.1,happy:1}]]);
    const chew=(tt>17.62&&tt<18.0)||(tt>18.22)?Math.abs(Math.sin(tt*18))*.25:0;p.mo+=chew;
    p.x=820;p.y=900;p.s=1.05;p.aL=[-100,-250,.4];p.hL='fist';p.absR=1;
    const toMouth=seg(tt,17.38,17.52)>0&&tt<17.75||(tt>17.98&&tt<18.3);
    p.rR=lerp(1.7,3.35,E.inOut(clamp(Math.max(seg(tt,17.35,17.52)*(tt<17.8?1:0)+0,seg(tt,17.95,18.12)*(tt>17.9?1:0))-Math.max(seg(tt,17.62,17.9)*(tt<17.95?1:0),seg(tt,18.25,18.5)))));
    const loaded=(tt>17.3&&tt<17.6)||(tt>17.92&&tt<18.2);
    p.itemR=c=>{c.beginPath();c.moveTo(0,0);c.lineTo(110,0);c.lineWidth=9;c.strokeStyle=C.mid;c.lineCap='round';c.stroke();L.ink(c,0.01);
      c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.moveTo(0,-5);c.lineTo(110,-5);c.stroke();for(const o of[-10,-3,4,11]){c.beginPath();c.moveTo(108,o*.8);c.lineTo(140,o);c.lineWidth=4;c.strokeStyle=C.mid;c.stroke()}
      if(loaded){c.beginPath();c.ellipse(140,0,24,14,.3,0,TAU);c.fillStyle=C.mid;c.fill();c.lineWidth=4;c.strokeStyle=C.ink;c.stroke()}};
    return p};
  L.pipF(ctx,P,t);
  rrect(ctx,420,700,1100,36,10);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,6);
  ctx.beginPath();ctx.moveTo(440,736);ctx.lineTo(1500,736);ctx.lineTo(1520,1000);ctx.lineTo(420,1000);ctx.closePath();ctx.fillStyle=C.cream;ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='rgba(180,81,58,.3)';for(let x=420;x<1520;x+=60)for(let y=736;y<1000;y+=60)if(((x-420)/60+(y-736)/60)%2==0)ctx.fillRect(x,y,60,60);ctx.restore();ink(ctx,6);
  L.salad(ctx,1160,720,.95,t,{c:1,mo:.4,lx:-.8,ly:-.4,happy:t>17.62?1:0});
  ctx.restore();
  cap(ctx,'EATING CLEAN',960,120,104,t,W(6,'clean'));
}]);
S.push([18.55,20.32,(ctx,t)=>{
  const hit=W(6,'unstoppable');const stop=hit-.08;
  ctx.save();shake(ctx,t,[[hit,.35,16]]);
  // scrolling world
  const v=t<stop?1:Math.max(0,1-seg(t,stop,stop+.2));const xs=(t<stop?(t-18.55)*1900:(stop-18.55)*1900+ (1-Math.pow(1-seg(t,stop,stop+.2),2))*190);
  ctx.fillStyle=C.paper;ctx.fillRect(0,0,1920,1080);
  if(t>hit-.02){const k=E.back(seg(t,hit,hit+.4));ctx.save();ctx.globalAlpha=Math.min(1,k);L.sunburst(ctx,880,520,24,t*.25,C.paper,'rgba(180,81,58,.22)');ctx.restore()}
  else{L.sun(ctx,1500,250,70,t,{c:1,mo:.4});}
  ctx.save();L.tex(ctx,.8);ctx.restore();
  // hills
  ctx.fillStyle=C.light;ctx.beginPath();ctx.moveTo(0,800);for(let x=0;x<=1920;x+=20)ctx.lineTo(x,700+Math.sin((x+xs*.3)/260)*60);ctx.lineTo(1920,1080);ctx.lineTo(0,1080);ctx.fill();
  ctx.fillStyle=C.mid;ctx.fillRect(0,880,1920,200);ctx.fillStyle=C.cream;for(let x=-((xs)%300);x<1920;x+=300)ctx.fillRect(x,960,140,16);
  for(let x=-((xs*.9)%700);x<2000;x+=700){ctx.fillStyle=C.dark;ctx.fillRect(x,520,16,370);ctx.fillRect(x-50,540,116,12)}
  const P=tt=>{const r=tt<stop?1:0;const sw=Math.sin(tt*22);
    let p=K(tt,[[18.55,{run:1,lean:.25,fx:.6,lx:.8,mc:.9,mo:.15,teeth:1,lid:.35,lidA:.6,bounce:0}],[stop,{run:1,lean:.25,fx:.6,lx:.8,mc:.9,mo:.15,teeth:1,lid:.35,lidA:.6,bounce:0}],
      [stop+.1,{run:0,lean:-.2,fx:.3,lx:.2,mc:.9,mo:.4,bounce:0,fL:[-110,0,.2],fR:[60,0,-.1],hy:-30}],
      [hit+.25,{run:0,lean:0,fx:0,lx:0,mc:1,mo:.55,teeth:0,happy:1,bounce:1,sq:1.1,aL:[-175,-360,-.65],aR:[175,-360,.65],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.57,rR:-1.57,flexL:1,flexR:1,fL:[-80,0,.25],fR:[80,0,-.25]},'back'],
      [20.32,{run:0,lean:0,fx:0,lx:0,mc:1,mo:.55,happy:1,bounce:1,sq:1.05,aL:[-175,-360,-.65],aR:[175,-360,.65],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.57,rR:-1.57,flexL:1,flexR:1,fL:[-80,0,.25],fR:[80,0,-.25]}]]);
    if(tt<stop+.05){p.aL=[-60-sw*90,-230+Math.abs(sw)*-40,.4];p.aR=[60+sw*90,-230-Math.abs(sw)*40,-.4];p.hL='fist';p.hR='fist';p.absL=0;p.absR=0;p.flexL=0;p.flexR=0}
    p.x=880;p.y=930;p.s=1.05;p.hat=tt<stop?Math.abs(Math.sin(tt*11))*14:0;return p};
  // speed lines while running
  if(t<stop){ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.lineCap='round';for(let i=0;i<6;i++){const y=380+i*80+L.hash(i+Math.floor(t*15))*20;const x0=520-L.hash(i*3+Math.floor(t*15))*150;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x0-240,y);ctx.stroke()}ctx.restore();
    L.puff(ctx,760,920,(t*3)%1,.8)}
  L.puff(ctx,820,920,seg(t,stop,stop+.6),1.4);
  L.pipF(ctx,P,t);
  ctx.restore();
  // falling caption on "But"
  const bt=W(7,'but');
  if(t<bt)cap(ctx,'UNSTOPPABLE!',960,140,120,t,hit);
}]);
// ---- 7 THE TURN (20.30 - 23.95)
S.push([20.32,23.95,(ctx,t)=>{
  const bt=W(7,'but'),fl=W(7,'second');
  ctx.save();L.cam(ctx,lerp(880,980,E.inOut(seg(t,20.6,21.4))),540,lerp(1.0,1.0,0));
  // frozen sunburst desaturating
  const fade=seg(t,bt,bt+.8);
  L.sunburst(ctx,880,520,24,(bt-.0)*.25,C.paper,'rgba(180,81,58,'+(.22*(1-fade))+')');
  ctx.fillStyle='rgba(120,100,75,'+fade*.35+')';ctx.fillRect(-300,-300,2600,1700);L.tex(ctx,.8);
  ctx.fillStyle=C.light;ctx.beginPath();ctx.moveTo(-300,800);for(let x=-300;x<=2300;x+=20)ctx.lineTo(x,700+Math.sin((x+190+1900*(W(6,'unstoppable')-.08-18.55)*.3)/260)*60);ctx.lineTo(2300,1080);ctx.lineTo(-300,1080);ctx.fill();
  ctx.fillStyle=C.mid;ctx.fillRect(-300,880,2600,300);
  // calendar hops in
  const cin=seg(t,20.64,21.25);const cx=lerp(2250,1480,E.out(cin));const hopY=-Math.abs(Math.sin(cin*Math.PI*3))*120*(1-cin);
  const flip=seg(t,fl,fl+.4);
  L.calendar(ctx,cx,930+hopY,1.0,t,{hdr:'WEEK 1',hdr2:'WEEK 2',mode:'big',big:'',flip,face:flip<1?{c:.6,mo:.1,lx:-.7}:{c:1,mo:.15,teeth:1,lid:.4,lidA:.7,lx:-.8},arms:[[-250,-300,.2,flip>0&&flip<1?'grip':'point'],[220,-470,-.3,'open']],ph:.25,step:cin<1&&cin>0});
  if(flip>=1)L.txt(ctx,'2',cx,930-412+L.bob(t,.25)*-12,170,C.acc,{f:L.SLAB});else L.txt(ctx,'1',cx,930-412-L.bob(t,.25)*12,170,C.ink,{f:L.SLAB});
  const P=tt=>{const p=K(tt,[[20.32,{lean:0,fx:0,lx:0,mc:1,mo:.55,happy:1,sq:1.05,aL:[-175,-360,-.65],aR:[175,-360,.65],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.57,rR:-1.57,flexL:1,flexR:1,fL:[-80,0,.25],fR:[80,0,-.25]}],
     [bt+.08,{lean:0,fx:0,lx:0,mc:.6,mo:.3,happy:0,eyeS:1.25,sq:1.02,aL:[-175,-370,-.65],aR:[175,-370,.65],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.57,rR:-1.57,flexL:1,flexR:1,fL:[-80,0,.25],fR:[80,0,-.25],bounce:0,sweat:1,hat:30},'out'],
     [21.2,{lean:0,fx:.4,lx:.9,mc:.3,mo:.1,eyeS:1.1,aL:[-170,-330,-.5],aR:[170,-330,.5],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.3,rR:-1.3,flexL:.6,flexR:.6,fL:[-80,0,.25],fR:[80,0,-.25],bounce:.4,sweat:1}],
     [fl,{lean:0,fx:.4,lx:.9,mc:0,mo:0,wob:0,lid:.2,lidA:-.3,aL:[-160,-260,-.3],aR:[160,-260,.3],hL:'fist',hR:'fist',absL:1,absR:1,rL:-.4,rR:-.4,flexL:.3,flexR:.3,fL:[-70,0,.2],fR:[70,0,-.2],bounce:.4,sweat:1}],
     [fl+.5,{lean:-.06,fx:.4,lx:.9,ly:-.2,mc:-.5,mo:.7,eyeS:1.45,hat:80,hatR:.3,aL:[-150,-180,.3],aR:[150,-180,-.3],hL:'open',hR:'open',absL:0,absR:0,rL:0,rR:0,flexL:0,flexR:0,sq:1.1,fL:[-60,0,.1],fR:[60,0,-.1],bounce:0,sweat:2},'back'],
     [23.4,{lean:.05,fx:.2,lx:.3,mc:-.6,mo:0,wob:1,lid:.45,lidA:-.6,aL:[-80,-150,.2],aR:[80,-150,-.2],sq:.9,hat:0,fL:[-50,0,.1],fR:[50,0,-.1],bounce:.5,sweat:2}],
     [23.95,{lean:.08,fx:.2,lx:.3,mc:-.7,mo:0,wob:1,lid:.5,lidA:-.6,aL:[-80,-140,.2],aR:[80,-140,-.2],sq:.88,fL:[-50,0,.1],fR:[50,0,-.1],bounce:.5,sweat:2}]]);
    p.x=880;p.y=930;p.s=1.05;return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  // UNSTOPPABLE caption sags and drops
  if(t<bt+1.2){const k=seg(t,bt+.25,bt+1.1);ctx.save();ctx.translate(960,140+E.in(k)*1100);ctx.rotate(E.out(seg(t,bt,bt+.3))*.12+k*.6);L.plaque(ctx,'UNSTOPPABLE!',0,0,120,1,t);ctx.restore()}
  cap(ctx,'WEEK 2...',440,150,110,t,fl+.4,null,{bg:C.acc});
}]);
// ---- 7b FALLS APART: couch (23.95 - 26.30)
function fallText(ctx,s,x,y,sz,t,t0,tf){const k=pop(t,t0);if(k<=0)return;ctx.save();ctx.font=sz+'px '+L.DECO;const w=ctx.measureText(s).width;let cx=x-w/2;
  for(let i=0;i<s.length;i++){const ch=s[i],cw=ctx.measureText(ch).width;const ft=tf+i*.045+L.hash(i)*.05;const g=Math.max(0,t-ft);const dy=g*g*2600,rot=g*(L.hash(i+3)-.5)*8;
    ctx.save();ctx.translate(cx+cw/2,y+dy);ctx.rotate(rot);ctx.scale(k,k);L.txt(ctx,ch,0,0,sz,C.cream,{stroke:C.ink,sw:sz*.16,shadow:'rgba(30,18,8,.6)',sd:8});ctx.restore();cx+=cw}ctx.restore()}
S.push([23.95,26.3,(ctx,t)=>{
  const fa=W(7,'falls'),ap=W(7,'apart');
  ctx.save();shake(ctx,t,[[fa+.12,.3,10]]);L.cam(ctx,lerp(960,1000,seg(t,23.95,26.3)),540,lerp(1,1.06,seg(t,23.95,26.3)));
  L.wall(ctx,{wall:'#cdb48a',dado:'#b89c72'});L.tex(ctx);
  // framed picture of himself flexing (memory)
  rrect(ctx,180,180,230,280,8);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,6);rrect(ctx,200,200,190,240,4);ctx.fillStyle=C.paper;ctx.fill();
  ctx.save();ctx.beginPath();ctx.rect(200,200,190,240);ctx.clip();L.pip(ctx,{x:295,y:440,s:.42,happy:1,mc:1,mo:.5,aL:[-175,-360,-.65],aR:[175,-360,.65],hL:'fist',hR:'fist',absL:1,absR:1,rL:-1.57,rR:-1.57,flexL:1,flexR:1,shadow:0},t);ctx.restore();
  ctx.save();ctx.translate(295,320);ctx.rotate(.25);ctx.restore();
  L.dumbbell(ctx,380,840,.55,0,t,{c:-.6,mo:0,lid:.5,lidA:-.5,lx:.6},{c:-.6,mo:0,lid:.5,lidA:-.5,lx:.6},{web:1});
  const sq=Math.max(0,1-seg(t,fa+.12,fa+.7))*Math.cos(seg(t,fa+.12,fa+.7)*12)*(t>fa+.12?1:0);
  const cf={mc:t<fa+.12?.6:(t<fa+.5?-.3:1),mo:t<fa+.12?.05:(t<fa+.5?.6:.3),lid:t>fa+.5?.3:0,lidA:.4,happy:0};
  L.couch(ctx,1120,900,1,t,'back',{sq});
  const P=tt=>{const w=walk(tt,1.3,40,22);let p=K(tt,[[23.95,{lean:.18,head:.18,fx:.2,lx:.3,ly:.5,mc:-.6,mo:0,lid:.55,lidA:-.6,aL:[-60,-100,.1],aR:[60,-100,-.1],bounce:0,sq:.92}],
       [fa-.15,{lean:.12,head:.12,fx:.2,lx:.3,ly:.4,mc:-.6,mo:0,lid:.55,lidA:-.6,aL:[-60,-100,.1],aR:[60,-100,-.1],bounce:0,sq:.92}],
       [fa,{lean:-.05,head:0,mc:-.3,mo:.1,lid:.3,lidA:-.6,aL:[-150,-300,.3],aR:[150,-300,-.3],bounce:0,sq:1.12,fL:[-50,0,.2],fR:[50,0,-.2]},'out'],
       [fa+.14,{lean:-.1,head:-.05,mc:-.2,mo:.4,eyeS:1.2,aL:[-200,-200,.2],aR:[200,-200,-.2],bounce:0,sq:.62,fL:[-70,30,.3],fR:[70,30,-.3],legs:0}],
       [fa+.45,{lean:-.12,head:.05,mc:-.2,mo:0,lid:.5,lidA:-.3,aL:[-210,-150,.3],aR:[200,-170,-.2],bounce:.5,sq:.92,legs:0},'back'],
       [ap+.05,{lean:-.12,head:.08,mc:.0,mo:0,lid:.5,lidA:-.2,ly:.5,lx:.3,fx:.2,aL:[-210,-150,.3],aR:[70,-300,-.4],hR:'grip',bounce:.5,sq:.92,legs:0,tired:1,glow:.0}],
       [ap+.3,{lean:-.12,head:.08,mc:.1,mo:0,lid:.55,lidA:-.15,ly:.6,lx:.4,fx:.2,aL:[-210,-150,.3],aR:[60,-310,-.4],hR:'grip',bounce:.6,sq:.92,legs:0,tired:1,glow:1},'back'],
       [26.3,{lean:-.12,head:.08,mc:.1,mo:0,lid:.6,lidA:-.15,ly:.6,lx:.4,fx:.2,aL:[-210,-150,.3],aR:[60,-310,-.4],hR:'grip',bounce:.6,sq:.92,legs:0,tired:1,glow:1}]]);
    if(tt<fa-.15){p.fL=w.fL;p.fR=w.fR;p.hy=w.hy;p.aL=[-60-w.sw*20,-100,.1];p.aR=[60-w.sw*20,-100,-.1]}
    p.x=tt<fa-.15?lerp(560,960,seg(tt,23.95,fa-.15)):lerp(960,1110,E.inOut(seg(tt,fa-.15,fa+.14)));
    p.y=tt<fa-.15?900:(tt<fa+.14?lerp(900,850,seg(tt,fa-.15,fa+.14))-Math.sin(seg(tt,fa-.15,fa+.14)*Math.PI)*120:850);
    p.s=1.0;p.shadow=tt<fa?1:0;
    if(tt>ap){p.itemR=c=>{c.save();c.rotate(-1.2);L.phone(c,40,-10,90,150,0,tt,(cc,w,h)=>{cc.fillStyle=C.glow;cc.fillRect(-w,-h,2*w,2*h);L.face(cc,0,0,.5,{bg:C.glow,gap:22,c:1,mo:.3,lid:.35,lidA:.5},tt,61)},{sc:pop(tt,ap,.25)});c.restore()}}
    return p};
  L.pipF(ctx,P,t);
  L.couch(ctx,1120,900,1,t,'front',Object.assign({sq},cf));
  L.pizza(ctx,1620,900,1,t,E.back(seg(t,ap,ap+.4)),{c:1,mo:t>ap?.0:0,lid:.4,lidA:.5,lx:-.8});
  // phone glow on scene
  if(t>ap){const k=seg(t,ap,ap+.4);ctx.fillStyle='rgba(20,12,6,'+k*.32+')';ctx.fillRect(-300,-300,2600,1700);const g=ctx.createRadialGradient(1150,500,20,1150,500,320);g.addColorStop(0,'rgba(255,243,207,'+.4*k+')');g.addColorStop(1,'rgba(255,243,207,0)');ctx.fillStyle=g;ctx.fillRect(700,100,900,800)}
  ctx.restore();
  fallText(ctx,'IT ALL FALLS APART',960,150,112,t,fa,ap+.25);
}]);
// ---- 8 NOT ALONE: apartment block (26.30 - 27.85)
S.push([26.3,27.9,(ctx,t)=>{
  const RW=520,RH=380,cols=5,rows=3;const bx0=-RW*2.5,by0=-RH*1.5;
  const k=E.inOut(seg(t,26.35,27.45));const z=3.55*Math.pow(.66/3.55,k);
  ctx.save();ctx.fillStyle=C.night;ctx.fillRect(0,0,1920,1080);L.cam(ctx,0,lerp(0,-40,k),z);
  nightSkyRect(ctx,t);
  // building
  ctx.fillStyle=C.dark;ctx.fillRect(bx0-60,by0-120,RW*cols+120,RH*rows+180);
  ctx.fillStyle=C.deep;ctx.beginPath();ctx.moveTo(bx0-100,by0-120);ctx.lineTo(bx0+RW*cols+100,by0-120);ctx.lineTo(bx0+RW*cols+40,by0-200);ctx.lineTo(bx0-40,by0-200);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(20,12,6,.35)';ctx.lineWidth=3;for(let y=by0-110;y<by0+RH*rows+60;y+=26){ctx.beginPath();ctx.moveTo(bx0-60,y);ctx.lineTo(bx0+RW*cols+60,y);ctx.stroke()}
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=bx0+c*RW,y=by0+r*RH;const id=r*cols+c;ctx.save();ctx.beginPath();ctx.rect(x+14,y+14,RW-28,RH-28);ctx.clip();
    ctx.fillStyle=['#cdb48a','#bfa57b','#d6c098','#c2a87e'][id%4];ctx.fillRect(x,y,RW,RH);ctx.fillStyle='rgba(120,90,60,.15)';for(let sx=x;sx<x+RW;sx+=40)ctx.fillRect(sx,y,16,RH);
    ctx.fillStyle=C.mid;ctx.fillRect(x,y+RH-70,RW,70);
    ctx.save();ctx.translate(x+RW/2,y+RH-40);ctx.scale(.42,.42);
    L.couch(ctx,0,0,1,t,'back',{});
    L.pip(ctx,{x:0,y:-50,s:1,lean:-.12,head:.08+(L.hash(id)-.5)*.1,mc:.1,mo:0,lid:.55,lidA:-.15,ly:.6,lx:.4,fx:.2,aL:[-210,-150,.3],aR:[60,-310,-.4],hR:'grip',bounce:.6,sq:.92,legs:0,tired:1,glow:1,shadow:0,blinkSeed:id+2,hatR:(L.hash(id+4)-.5)*.3,
      itemR:c=>{c.save();c.rotate(-1.2);L.phone(c,40,-10,90,150,0,t,(cc,w,h)=>{cc.fillStyle=C.glow;cc.fillRect(-w,-h,2*w,2*h)});c.restore()}},t);
    L.couch(ctx,0,0,1,t,'front',{mc:.6,mo:.1});
    ctx.restore();
    const g=ctx.createRadialGradient(x+RW/2+20,y+RH-160,10,x+RW/2,y+RH-150,300);g.addColorStop(0,'rgba(255,243,207,.0)');g.addColorStop(1,'rgba(20,12,6,.45)');ctx.fillStyle=g;ctx.fillRect(x,y,RW,RH);
    ctx.restore();ctx.strokeStyle=C.ink;ctx.lineWidth=14;ctx.strokeRect(x+14,y+14,RW-28,RH-28)}
  ctx.restore();
  cap(ctx,"YOU'RE NOT ALONE",960,980,100,t,W(8,'not'));
}]);
function nightSkyRect(ctx,t){ctx.fillStyle=C.night;ctx.fillRect(-3000,-2000,6000,4000);for(let i=0;i<120;i++){const x=(L.hash(i)-.5)*4000,y=(L.hash(i+50)-.5)*2600;const tw2=.5+.5*Math.sin(t*3+i);L.star(ctx,x,y,6+tw2*5,3,'rgba(245,234,210,'+(.4+.5*tw2)+')')}
  ctx.fillStyle=C.deep;ctx.fillRect(-3000,700,6000,2000)}
// ---- 9a STRAVA counter (27.85 - 31.95)
S.push([27.85,31.95,(ctx,t)=>{
  const ms=W(9,'over'),me=W(9,'million')+.05;
  ctx.save();L.cam(ctx,960,lerp(540,520,seg(t,27.85,31.95)),lerp(1.0,1.07,E.inOut(seg(t,27.85,31.95))));
  L.sunburst(ctx,960,500,28,t*.08,C.paper,'rgba(140,105,70,.16)');L.tex(ctx,.8);
  const on=seg(t,28.0,28.25);
  const P=tt=>{const p=K(tt,[[27.85,{lx:0,ly:.8,mc:.6,mo:.1}],[28.9,{lx:-.3,ly:.8,mc:.8,mo:.2}],[ms,{lx:0,ly:.9,mc:.5,mo:.3,eyeS:1.1}],[me,{lx:0,ly:.9,mc:-.2,mo:.8,eyeS:1.4,hat:60,hatR:-.3,sq:1.08},'back'],[me+.4,{lx:0,ly:.9,mc:-.2,mo:.7,eyeS:1.3,hat:0}],[31.95,{lx:.2,ly:.8,mc:.3,mo:.6,eyeS:1.2,hat:0}]]);
    p.x=960;p.y=650;p.s=1.15;p.legs=0;p.shadow=0;p.aL=[-330,-262,0];p.aR=[330,-262,0];p.pinL=1;p.pinR=1;p.hL='grip';p.hR='grip';p.absL=1;p.absR=1;p.rL=1.35;p.rR=1.79;
    p.propBack=(c,G,t2)=>{L.phone(c,0,-26,870,452,0,t2,(cc,w,h)=>{
      if(on<1){cc.fillStyle=C.dark;cc.fillRect(-w,-h,2*w,2*h)}
      cc.globalAlpha=on;const g=cc.createRadialGradient(0,0,20,0,0,500);g.addColorStop(0,C.white);g.addColorStop(1,C.glow);cc.fillStyle=g;cc.fillRect(-w,-h,2*w,2*h);
      cc.fillStyle=C.acc;cc.fillRect(-w/2,-h/2,w,92);L.txt(cc,'STRAVA',0,-h/2+48,64,C.cream,{f:L.SLAB,track:6});
      const v=Math.round(31000000*E.out(seg(t2,ms,me)));const s=v.toLocaleString('en-US')+(t2>=me?'+':'');
      const pk=t2>=me?1+.18*Math.sin(seg(t2,me,me+.3)*Math.PI):1;cc.save();cc.translate(0,10);cc.scale(pk,pk);if(t2>=ms)L.txt(cc,s,0,0,120,C.ink,{f:L.SLAB});cc.restore();if(t2<ms)L.pip(cc,{x:0,y:110,s:.38,run:1,lean:.25,fx:.6,lx:.8,mc:1,mo:.4,bounce:0,shadow:0,aL:[-60-Math.sin(t2*22)*90,-260,.4],aR:[60+Math.sin(t2*22)*90,-260,-.4],hL:'fist',hR:'fist'},t2);
      
      cc.save();const wk=pop(t2,W(9,'workouts'));cc.translate(0,130);cc.scale(wk,wk);L.txt(cc,'WORKOUTS',0,0,84,C.acc,{track:4});cc.restore();cc.globalAlpha=1})};
    return p};
  L.pipF(ctx,P,t);
  if(t>me)L.stars(ctx,960,500,seg(t,me,me+.7),2);
  ctx.restore();
}]);
// ---- 9b chart + cliff (31.95 - 36.20)
S.push([31.95,36.25,(ctx,t)=>{
  const dr=W(9,'drops'),hd=W(9,'hardest');
  ctx.save();shake(ctx,t,[[hd,.4,22]]);
  ctx.fillStyle=C.ink;ctx.fillRect(0,0,1920,1080);
  rrect(ctx,40,30,1840,1020,60);ctx.fillStyle=C.glow;ctx.fill();ctx.save();ctx.clip();
  const g=ctx.createRadialGradient(960,500,100,960,500,1100);g.addColorStop(0,C.white);g.addColorStop(1,C.paper2);ctx.fillStyle=g;ctx.fillRect(0,0,1920,1080);
  ctx.fillStyle=C.acc;ctx.fillRect(0,30,1920,100);L.txt(ctx,'STRAVA',960,82,60,C.cream,{f:L.SLAB,track:6});
  // grid
  const x0=230,x1=1720,yTop=330,yBot=860;ctx.strokeStyle='rgba(90,60,30,.18)';ctx.lineWidth=2;for(let i=0;i<=30;i+=5){const x=lerp(x0,x1,i/30);ctx.beginPath();ctx.moveTo(x,250);ctx.lineTo(x,yBot);ctx.stroke()}
  ctx.beginPath();ctx.moveTo(x0,yBot);ctx.lineTo(x1,yBot);ctx.lineWidth=6;ctx.strokeStyle=C.ink;ctx.stroke();ctx.beginPath();ctx.moveTo(x0,yBot);ctx.lineTo(x0,250);ctx.stroke();
  L.txt(ctx,'JANUARY',960,935,84,C.ink,{track:8});
  ctx.save();ctx.translate(150,560);ctx.rotate(-Math.PI/2);L.txt(ctx,'ACTIVITY',0,0,44,C.midD,{track:6});ctx.restore();
  const cliff=lerp(x0,x1,14.5/30);
  const yAt=x=>x<cliff?yTop+30+Math.sin(x*.02)*14+Math.sin(x*.05)*8+(x-x0)*.06:yBot-70+Math.sin(x*.03)*10-(x-cliff)*.02;
  // line: pre-cliff drawn 32.0 - 33.0
  const rv=lerp(x0,cliff,E.inOut(seg(t,31.95,32.9)));ctx.beginPath();for(let x=x0;x<=rv;x+=6){const y=yAt(x);x===x0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.lineWidth=12;ctx.strokeStyle=C.acc;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
  // plunge + post-cliff after "drops"
  const pl=seg(t,dr,dr+.35);if(pl>0){ctx.beginPath();ctx.moveTo(cliff,yAt(cliff-1));const yd=lerp(yAt(cliff-1),yAt(cliff),E.in(pl));ctx.lineTo(cliff+4,yd);if(pl>=1){const rv2=lerp(cliff,x1,E.out(seg(t,dr+.35,dr+1.1)));for(let x=cliff+4;x<=rv2;x+=6)ctx.lineTo(x,yAt(x))}ctx.stroke()}
  // "one day" marker
  const mk=pop(t,W(9,'day'));if(mk>0){ctx.save();ctx.translate(cliff,240);ctx.scale(mk,mk);ctx.beginPath();ctx.moveTo(-34,-30);ctx.lineTo(34,-30);ctx.lineTo(0,20);ctx.closePath();ctx.fillStyle=C.acc;ctx.fill();ink(ctx,5);ctx.restore();
    ctx.save();ctx.setLineDash([14,14]);ctx.strokeStyle=C.acc;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cliff,270);ctx.lineTo(cliff,yBot);ctx.stroke();ctx.restore()}
  // mini Pip runs on the line, overshoots the cliff, hangs, falls
  const runEnd=34.45;const px=t<runEnd?lerp(x0+40,cliff+70,E.inOut(seg(t,32.15,runEnd))):cliff+70;
  const fallK=seg(t,dr,hd);const groundY=yAt(cliff+70);
  let py=t<runEnd?yAt(Math.min(px,cliff-1)):yAt(cliff-1);if(t>=dr)py=lerp(yAt(cliff-1),groundY,E.in(fallK));
  const P=tt=>{const fk=seg(tt,dr,hd);const land=tt>=hd;
    const p=K(tt,[[31.95,{run:1,lean:.25,fx:.6,lx:.8,mc:1,mo:.4,bounce:0}],[runEnd-.05,{run:1,lean:.25,fx:.6,lx:.8,mc:1,mo:.4,bounce:0}],
      [runEnd+.1,{run:0,lean:0,fx:0,lx:0,ly:.2,mc:-.2,mo:0,wob:1,bounce:0,aL:[-100,-120,.2],aR:[100,-120,-.2],fL:[-30,10,.2],fR:[30,10,-.2]}],
      [dr-.05,{run:0,lean:0,fx:0,lx:0,ly:0,mc:-.5,mo:0,wob:1,lid:.3,lidA:-.6,bounce:0,aL:[-160,-260,.2],aR:[160,-260,-.2],hL:'open',hR:'open',fL:[-30,10,.2],fR:[30,10,-.2],sweat:1}],
      [dr+.15,{run:0,mc:-.6,mo:.8,eyeS:1.4,bounce:0,aL:[-140,-520,.1],aR:[140,-520,-.1],sq:1.35,hat:120,fL:[-20,0,.1],fR:[20,0,-.1]}],
      [hd,{run:0,mc:-.6,mo:.8,eyeS:1.4,bounce:0,aL:[-140,-540,.1],aR:[140,-540,-.1],sq:1.45,hat:200,fL:[-20,0,.1],fR:[20,0,-.1]}],
      [hd+.06,{run:0,mc:-.6,mo:0,close:1,bounce:0,aL:[-220,-30,.2],aR:[220,-30,-.2],sq:.4,hat:0,fL:[-120,0,.3],fR:[120,0,-.3]}],
      [36.25,{run:0,mc:-.4,mo:0,close:.7,wob:1,bounce:0,aL:[-220,-30,.2],aR:[220,-30,-.2],sq:.55,hat:0,hatR:.5,fL:[-120,0,.3],fR:[120,0,-.3]},'el']]);
    p.x=px;p.y=py;p.s=.48;p.shadow=0;return p};
  // fall streaks
  if(t>dr&&t<hd){ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=4;ctx.globalAlpha=.6;for(const o of[-40,0,40]){ctx.beginPath();ctx.moveTo(px+o,py-260);ctx.lineTo(px+o,py-420);ctx.stroke()}ctx.restore()}
  L.pipF(ctx,P,t);
  L.puff(ctx,px,groundY,seg(t,hd,hd+.6),1.2);
  ctx.restore();ctx.restore();
  L.iris(ctx,px,groundY-40,t>35.85?lerp(900,0,E.in(seg(t,35.85,36.25))):3000);
}]);
// ---- 10 QUITTER'S DAY title card (36.25 - 38.30)
function decoFrame(ctx,t){ctx.save();ctx.strokeStyle=C.cream;for(const [m,w] of[[40,10],[62,3],[74,3]]){ctx.lineWidth=w;const s=26;ctx.beginPath();ctx.moveTo(m+s,m);ctx.lineTo(1920-m-s,m);ctx.lineTo(1920-m,m+s);ctx.lineTo(1920-m,1080-m-s);ctx.lineTo(1920-m-s,1080-m);ctx.lineTo(m+s,1080-m);ctx.lineTo(m,1080-m-s);ctx.lineTo(m,m+s);ctx.closePath();ctx.stroke()}
  // corner fans
  for(const [x,y,a] of[[90,90,0],[1830,90,Math.PI/2],[1830,990,Math.PI],[90,990,-Math.PI/2]]){ctx.save();ctx.translate(x,y);ctx.rotate(a);for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(0,0,30+i*22,0,Math.PI/2);ctx.lineWidth=3;ctx.stroke()}ctx.restore()}ctx.restore()}
S.push([36.25,38.3,(ctx,t)=>{
  const q=W(10,"quitter's"),d=W(10,'day');
  ctx.save();shake(ctx,t,[[q+.1,.45,26]]);
  L.sunburst(ctx,960,560,32,t*.15,C.dark,C.deep);
  const gr=ctx.createRadialGradient(960,540,100,960,540,900);gr.addColorStop(0,'rgba(180,81,58,.35)');gr.addColorStop(1,'rgba(20,12,6,.5)');ctx.fillStyle=gr;ctx.fillRect(0,0,1920,1080);
  decoFrame(ctx,t);
  // small top line
  const tk=pop(t,36.4,.4);if(tk>0){ctx.save();ctx.globalAlpha=Math.min(1,tk);L.txt(ctx,'THEY CALLED IT',960,250,76,C.cream,{track:10,shadow:'rgba(0,0,0,.5)'});ctx.restore();
    ctx.strokeStyle=C.cream;ctx.lineWidth=4;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(960+s*400,250);ctx.lineTo(960+s*620*tk,250);ctx.stroke()}}
  // QUITTER'S slam
  if(t>=q-.12){const k=seg(t,q-.12,q+.02);const sc=lerp(3.2,1,E.in(k))*(t>q+.02?1+.06*Math.sin(seg(t,q+.02,q+.4)*Math.PI*3)*(1-seg(t,q+.02,q+.4)):1);
    ctx.save();ctx.translate(960,500);ctx.scale(sc,sc);ctx.globalAlpha=Math.min(1,k*2);
    for(let i=14;i>0;i-=2)L.txt(ctx,"QUITTER'S",i,i,230,C.accD,{track:4});
    L.txt(ctx,"QUITTER'S",0,0,230,C.cream,{stroke:C.ink,sw:14,track:4});ctx.restore()}
  // DAY ribbon
  const dk=pop(t,d,.35);if(dk>0){ctx.save();ctx.translate(960,720);ctx.scale(dk,dk);ctx.rotate(-.02);
    ctx.fillStyle=C.accD;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*260,-50);ctx.lineTo(s*380,-50);ctx.lineTo(s*340,0);ctx.lineTo(s*380,50);ctx.lineTo(s*260,50);ctx.closePath();ctx.fill();ink(ctx,5)}
    rrect(ctx,-300,-75,600,150,10);ctx.fillStyle=C.acc;ctx.fill();ink(ctx,7);ctx.strokeStyle=C.cream;ctx.lineWidth=3;ctx.strokeRect(-284,-60,568,120);
    L.txt(ctx,'DAY',0,6,140,C.cream,{stroke:C.ink,sw:10,track:20});ctx.restore()}
  L.stars(ctx,960,500,seg(t,q+.02,q+.6),2.4);
  // Pip peeking with white flag
  const pk=E.back(seg(t,36.9,37.3));
  const P=tt=>{const p=K(tt,[[36.25,{mc:.6,mo:.1,lid:.3,lidA:-.4,blush:.8,lx:-.6,ly:-.3,fx:-.3}],[q,{mc:-.2,mo:.5,eyeS:1.3,lx:-.8,ly:-.4,fx:-.4,hat:40,blush:.8}],[q+.4,{mc:.5,mo:.05,lid:.35,lidA:-.5,blush:1,lx:-.2,ly:0,fx:-.1,hat:0}]]);
    p.x=1700;p.y=1300-pk*170;p.s=.95;p.legs=0;p.shadow=0;p.aR=[150,-170,-.3];p.hR='fist';p.aL=[-110,-470+Math.sin(tt*9)*15,.4];p.hL='fist';p.absL=1;p.rL=-1.4;
    p.itemL=c=>{c.beginPath();c.moveTo(34,-20);c.lineTo(34,-150);c.lineWidth=8;c.strokeStyle=C.dark;c.stroke();c.beginPath();c.moveTo(34,-150);for(let i=0;i<=6;i++){c.lineTo(34+i*16,-150+Math.sin(tt*10+i)*8*i/6)}for(let i=6;i>=0;i--){c.lineTo(34+i*16,-85+Math.sin(tt*10+i)*8*i/6)}c.closePath();c.fillStyle=C.white;c.fill();L.ink(c,5)};
    p.rL=0;p.aL=[-130,-430+Math.sin(tt*9)*15,.35];return p};
  ctx.save();L.pipF(ctx,P,t);ctx.restore();
  ctx.restore();
  L.iris(ctx,960,540,t<36.6?lerp(0,1300,E.out(seg(t,36.25,36.6))):3000);
}]);
// ---- 11 MID-JANUARY year after year (38.30 - 42.70)
S.push([38.3,42.7,(ctx,t)=>{
  const mid=W(11,'middle');const flips=[41.15,41.47,41.85,42.2];const years=['2019','2020','2021','2022','2023'];
  ctx.save();L.cam(ctx,lerp(1000,980,seg(t,38.3,42.7)),540,lerp(1.0,1.05,E.inOut(seg(t,38.3,42.7))));
  L.wall(ctx,{wall:C.paper});L.tex(ctx);
  let yi=0,fl=0;for(let i=0;i<flips.length;i++){if(t>=flips[i]+.22)yi=i+1;else if(t>=flips[i]){yi=i;fl=seg(t,flips[i],flips[i]+.22)}}
  const lastF=yi>0?flips[yi-1]+.22:mid;let circ=seg(t,mid,mid+.45);if(yi>0)circ=seg(t,lastF,lastF+.16);if(fl>0)circ=0;
  L.calendar(ctx,1200,1000,1.22,t,{hdr:'JAN '+years[yi],hdr2:'JAN '+years[Math.min(4,yi+1)],mode:'month',mode2:'month',flip:fl,circle:circ,face:{c:.9,mo:.2,lx:-.5,lid:yi>1?.3:0,lidA:-.3},arms:[[-250,-300,.25,'open'],[250,-300,-.25,'open']],ph:.25});
  const circL=[1200-380*.52*1.22,1000+(-630+132+88+21)*1.22];
  const P=tt=>{const nod=flips.reduce((a,f)=>a+Math.sin(seg(tt,f,f+.25)*Math.PI)*.12,0);
    const p=K(tt,[[38.3,{fx:.5,lx:.8,ly:-.4,mc:.8,mo:.2,lean:0}],[mid,{fx:.5,lx:.8,ly:-.3,mc:1,mo:.4,lean:.08,sq:1.04},'back'],[40.9,{fx:.5,lx:.8,ly:-.3,mc:1,mo:.3,lean:.05}],[41.3,{fx:0,lx:0,ly:0,mc:.6,mo:0,lid:.35,lidA:-.35,lean:0}],[42.7,{fx:0,lx:0,ly:0,mc:.6,mo:0,lid:.4,lidA:-.4,lean:0}]]);
    p.x=580;p.y=930;p.s=1.05;p.head=nod;
    const ang=-.22,len=260;const reach=E.inOut(seg(tt,38.6,39.4));const tip=L.toLocal(p,circL[0]+10,circL[1]);const hx=lerp(120,tip[0]-Math.cos(ang)*len,reach),hy=lerp(-200,tip[1]-Math.sin(ang)*len,reach);
    const tap=Math.abs(Math.sin(tt*Math.PI*2))*10*reach;
    p.aR=[hx-tap,hy,-.2];p.pinR=1;p.hR='fist';p.absR=1;p.rR=ang;p.itemR=stick(len);p.aL=[-80,-200,-.6];p.hL='fist';return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'MID-JANUARY',560,150,104,t,W(11,'january'),null,{bg:C.acc});
  cap(ctx,'YEAR AFTER YEAR',560,290,74,t,W(11,'year'),null);
}]);
// ---- 12 WHY? (42.70 - 44.85)
function stage(ctx,t){ctx.fillStyle=C.deep;ctx.fillRect(-300,-300,2600,1700);
  const g=ctx.createRadialGradient(960,620,50,960,700,650);g.addColorStop(0,'rgba(255,243,207,.75)');g.addColorStop(1,'rgba(255,243,207,0)');ctx.fillStyle=g;ctx.fillRect(-300,-300,2600,1700);
  ctx.fillStyle=C.dark;ctx.fillRect(-300,880,2600,500);ctx.strokeStyle='rgba(20,12,6,.4)';ctx.lineWidth=3;for(let x=-300;x<2300;x+=120){ctx.beginPath();ctx.moveTo(x,880);ctx.lineTo(x+(x-960)*.3,1100);ctx.stroke()}
  const sg=ctx.createRadialGradient(960,930,20,960,930,420);sg.addColorStop(0,'rgba(255,243,207,.55)');sg.addColorStop(1,'rgba(255,243,207,0)');ctx.fillStyle=sg;ctx.save();ctx.scale(1,.25);ctx.fillRect(0,3200,1920,1000);ctx.restore();
  for(const s of[-1,1]){ctx.save();ctx.translate(s<0?0:1920,0);ctx.scale(s<0?1:-1,1);ctx.fillStyle=C.accD;ctx.beginPath();ctx.moveTo(-300,-100);ctx.lineTo(360+Math.sin(t*1.3)*8,-100);ctx.quadraticCurveTo(230,500,300+Math.sin(t*1.1)*10,1100);ctx.lineTo(-300,1100);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(20,12,6,.45)';ctx.lineWidth=6;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(40+i*60,-100);ctx.quadraticCurveTo(10+i*50,500,30+i*58,1100);ctx.stroke()}ctx.restore()}
  ctx.fillStyle=C.accD;ctx.beginPath();ctx.moveTo(-300,-100);for(let x=-300;x<=2300;x+=160)ctx.quadraticCurveTo(x+80,90,x+160,-10);ctx.lineTo(2300,-100);ctx.fill();L.ink(ctx,6)}
S.push([42.7,44.85,(ctx,t)=>{
  ctx.save();L.cam(ctx,960,540,lerp(1.0,1.08,E.inOut(seg(t,42.7,44.85))),Math.sin(t*1.2)*.025);
  stage(ctx,t);
  const P=tt=>{const sc=Math.sin(tt*26)*12;const p=K(tt,[[42.7,{aR:[90,-170,-.2],aL:[-80,-200,-.6],hL:'fist',mc:.2,mo:0,lx:.2,ly:0}],[42.95,{aR:[70,-480,-.6],aL:[-80,-200,-.6],hL:'fist',mc:-.2,mo:0,wob:1,lx:.6,ly:-.8,head:.15,hat:30,hatR:.3},'back'],[44.85,{aR:[70,-480,-.6],aL:[-80,-200,-.6],hL:'fist',mc:-.2,mo:0,wob:1,lx:-.4,ly:-.8,head:.1,hat:30,hatR:.3}]]);
    if(tt>43.0){p.aR=[p.aR[0]+sc,p.aR[1],p.aR[2]]}p.frontR=1;p.x=900;p.y=930;p.s=1.1;return p};
  L.pipF(ctx,P,t);
  const q=pop(t,W(12,'why'),.4);if(q>0)L.qmark(ctx,1380,380+Math.sin(t*4)*14,q*1.15,Math.sin(t*3)*.12,t,{c:-.3,mo:.4,eyeS:1.2,lx:-.6});
  for(const [i,tw0] of[[0,W(12,'keep')],[1,W(12,'happening')]]){const k=pop(t,tw0,.35);if(k>0)L.qmark(ctx,i?560:1580,i?300:620,k*.38,(i?-1:1)*.2+Math.sin(t*4+i)*.1,t,{c:.2,mo:.2})}
  ctx.restore();
  cap(ctx,'WHY?',360,1000,120,t,W(12,'why'),null,{bg:C.acc});
}]);
// ---- 13 STRONG START / QUIT ON SCHEDULE (44.85 - 49.65)
S.push([44.85,49.65,(ctx,t)=>{
  const st=W(13,'start'),qt=W(13,'quit'),pr=W(13,'predictable');
  const xAt=tt=>tt<st?380:tt<qt-.05?380+ (tt-st)*(tt-st)*300+(tt-st)*900:(()=>{const x0=380+(qt-.05-st)*(qt-.05-st)*300+(qt-.05-st)*900;const v=(qt-.05-st)*600+900;const d=tt-(qt-.05);return x0+Math.min(d,.25)*v*.5})();
  const px=xAt(t);const camX=clamp(px+200,960,2700);
  ctx.save();shake(ctx,t,[[qt,.3,12],[47.55,.3,10]]);L.cam(ctx,camX,540,1.0);
  ctx.fillStyle=C.paper;ctx.fillRect(camX-1000,-300,2000,1700);
  ctx.save();ctx.translate(camX*.7,0);L.sun(ctx,600,240,70,t,{c:t<qt?1:-.5,mo:t<qt?.4:.2,lx:.5});ctx.restore();
  ctx.fillStyle=C.light;ctx.beginPath();ctx.moveTo(camX-1000,800);for(let x=camX-1000;x<=camX+1000;x+=20)ctx.lineTo(x,700+Math.sin((x*.7+camX*.3)/260)*60);ctx.lineTo(camX+1000,1200);ctx.lineTo(camX-1000,1200);ctx.fill();
  L.tex(ctx,.6);
  ctx.fillStyle=C.mid;ctx.fillRect(camX-1000,880,2000,300);ctx.fillStyle=C.cream;for(let x=Math.floor((camX-1100)/300)*300;x<camX+1000;x+=300)ctx.fillRect(x,960,140,16);
  // start line + banner
  ctx.fillStyle=C.white;ctx.fillRect(300,880,22,200);ctx.save();ctx.translate(310,400);ctx.fillStyle=C.dark;ctx.fillRect(-180,0,12,480);ctx.fillRect(170,0,12,480);
  rrect(ctx,-200,-40,400,100,10);ctx.fillStyle=C.acc;ctx.fill();ink(ctx,6);L.txt(ctx,'START',0,12,72,C.cream,{track:6});ctx.restore();
  // telegraph poles
  for(let x=900;x<3600;x+=700){ctx.fillStyle=C.dark;ctx.fillRect(x,520,16,370);ctx.fillRect(x-50,540,116,12)}
  // the schedule clock
  const ring=t>qt&&t<qt+.8?1:0;
  L.alarm(ctx,2900,890,1.55,t,ring,t<qt?{c:.6,mo:.1,lx:-.8,lid:.3,lidA:.4}:t<pr?{c:1,mo:.6,lx:-.8}:{c:1,mo:.2,lid:.4,lidA:.5,lx:-.8,teeth:1});
  // clipboard check
  const ck=pop(t,pr,.3);if(ck>0){ctx.save();ctx.translate(2640,560);ctx.rotate(-.1);ctx.scale(ck,ck);rrect(ctx,-80,-100,160,200,10);ctx.fillStyle=C.cream;ctx.fill();ink(ctx,6);ctx.fillStyle=C.dark;ctx.fillRect(-30,-112,60,24);
    for(let i=0;i<3;i++){ctx.fillStyle='rgba(60,40,20,.4)';ctx.fillRect(-50,-50+i*45,70,8);ctx.beginPath();ctx.moveTo(30,-56+i*45);ctx.lineTo(40,-44+i*45);ctx.lineTo(60,-70+i*45);ink(ctx,5)}ctx.restore();
    L.limb(ctx,2900-110,890-180*1.55,2700,600,.3,'grip',1.3,-1,11)}
  const P=tt=>{const sw=Math.sin(tt*22);let p=K(tt,[[44.85,{lean:.45,hy:-60,fx:.6,lx:.9,mc:.9,mo:.12,teeth:1,lid:.4,lidA:.6,aL:[-120,-60,.3],aR:[140,-130,-.3],hL:'fist',hR:'fist',fL:[-110,0,.3],fR:[60,0,-.2],bounce:0}],
      [st,{lean:.5,hy:-70,fx:.6,lx:.9,mc:.9,mo:.12,teeth:1,lid:.4,lidA:.6,aL:[-120,-60,.3],aR:[140,-130,-.3],hL:'fist',hR:'fist',fL:[-110,0,.3],fR:[60,0,-.2],bounce:0}],
      [st+.12,{lean:.3,run:1,fx:.6,lx:.9,mc:1,mo:.4,teeth:1,lid:.3,lidA:.6,bounce:0}],[qt-.05,{lean:.3,run:1,fx:.6,lx:.9,mc:1,mo:.4,teeth:1,lid:.3,lidA:.6,bounce:0}],
      [qt+.15,{lean:-.25,run:0,fx:.5,lx:.9,ly:-.2,mc:-.2,mo:.7,eyeS:1.3,bounce:0,hat:60,fL:[-120,0,.2],fR:[40,0,-.1],hy:-30,aL:[-160,-300,.2],aR:[160,-300,-.2],hL:'open',hR:'open'}],
      [47.35,{lean:0,run:0,fx:.3,lx:.6,mc:-.4,mo:.2,lid:.5,lidA:-.6,bounce:0,hat:0,aL:[-90,-150,.2],aR:[90,-150,-.2],sq:.95}],
      [47.75,{lean:0,run:0,fx:0,lx:0,mc:-.6,mo:0,close:.65,wob:1,bounce:0,hat:0,hatR:.5,aL:[-230,-20,.25],aR:[230,-20,-.25],hL:'open',hR:'open',sq:.55,fL:[-120,0,.3],fR:[120,0,-.3]},'bounce'],
      [49.65,{lean:0,run:0,fx:0,lx:0,mc:-.6,mo:0,close:.65,wob:1,bounce:.3,hatR:.5,aL:[-230,-20,.25],aR:[230,-20,-.25],hL:'open',hR:'open',sq:.58,fL:[-120,0,.3],fR:[120,0,-.3]}]]);
    if(tt>st+.1&&tt<qt){p.aL=[-60-sw*90,-230-Math.abs(sw)*40,.4];p.aR=[60+sw*90,-230-Math.abs(sw)*40,-.4];p.hL='fist';p.hR='fist'}
    p.x=xAt(tt);p.y=930;p.s=1.05;return p};
  if(t>st&&t<qt){ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=5;ctx.lineCap='round';for(let i=0;i<6;i++){const y=380+i*80+L.hash(i+Math.floor(t*15))*20;const x0=px-340-L.hash(i*3+Math.floor(t*15))*150;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x0-260,y);ctx.stroke()}ctx.restore();L.puff(ctx,px-120,920,(t*3)%1,.8)}
  L.puff(ctx,px+60,920,seg(t,qt,qt+.6),1.3);
  L.pipF(ctx,P,t);
  if(t>qt&&t<qt+.6){L.speedLines(ctx,2900,600,t,22,260,520,.6)}
  ctx.restore();
  cap(ctx,'STRONG START',960,130,104,t,st,qt-.1);
  cap(ctx,'RIGHT ON SCHEDULE',960,130,96,t,pr,null,{bg:C.acc});
}]);
// ---- 14 LAZY (49.65 - 51.45)
S.push([49.65,51.45,(ctx,t)=>{
  const sl=W(14,"it's")+.0;const nt=W(14,'not'),bc=W(14,'because'),yr=W(14,"you're"),lz=W(14,'lazy');
  ctx.save();shake(ctx,t,[[sl,.35,22]]);
  L.wall(ctx,{wall:C.paper2});L.tex(ctx);
  // LAZY print
  if(t>=sl){ctx.save();ctx.translate(1250,520);ctx.rotate(-.08);const wob=t>lz?Math.sin((t-lz)*20)*.03*(1-seg(t,lz,lz+.5)):0;ctx.rotate(wob);
    ctx.globalAlpha=.9;L.txt(ctx,'LAZY',0,0,250,C.acc,{f:L.SLAB,track:10});
    ctx.globalCompositeOperation='destination-out';for(let i=0;i<90;i++){ell(ctx,(L.hash(i)-.5)*700,(L.hash(i+7)-.5)*220,2+L.hash(i+3)*7,2+L.hash(i+5)*5);ctx.fill()}ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=C.acc;ctx.lineWidth=10;rrect(ctx,-390,-150,780,300,20);ctx.stroke();ctx.restore();
    // X strokes
    ctx.save();ctx.strokeStyle=C.ink;ctx.lineCap='round';ctx.lineWidth=34;
    const a=E.out(seg(t,bc,bc+.14)),b=E.out(seg(t,yr,yr+.14));
    if(a>0){ctx.beginPath();ctx.moveTo(880,330);ctx.lineTo(lerp(880,1620,a),lerp(330,700,a));ctx.stroke()}
    if(b>0){ctx.beginPath();ctx.moveTo(1620,330);ctx.lineTo(lerp(1620,880,b),lerp(330,700,b));ctx.stroke()}ctx.restore()}
  // stamp
  const sy=t<sl?lerp(-300,700,E.in(seg(t,49.65,sl))):lerp(700,-500,E.backIn(seg(t,sl+.2,sl+.75)));
  if(t<sl+.8)L.stamp(ctx,1250,sy,1.25,Math.sin(t*6)*.05,t,t<sl?{c:1,mo:.2,teeth:1,lid:.4,lidA:.6}:{c:1,mo:.5,happy:1});
  const P=tt=>{const p=K(tt,[[49.65,{fx:.4,lx:.6,ly:-.5,mc:.5,mo:.1}],[sl+.08,{fx:.4,lx:.8,ly:-.2,mc:-.5,mo:.6,eyeS:1.35,lean:-.15,hat:50,sq:1.1},'out'],
      [nt+.1,{fx:.3,lx:0,ly:0,mc:-.4,mo:.1,lid:.4,lidA:.6,lean:0,hat:0,aR:[120,-430,-.3],hR:'point',absR:1,rR:-1.57}],
      [bc-.08,{fx:.4,mc:.6,mo:.2,teeth:1,lid:.4,lidA:.6,aR:[-40,-470,.5],hR:'open',absR:0,rR:0,lean:-.1}],
      [bc+.1,{fx:.5,mc:.8,mo:.3,teeth:1,lid:.4,lidA:.6,aR:[340,-120,-.3],hR:'open',lean:.15},'out'],
      [yr-.08,{fx:.5,mc:.8,mo:.3,teeth:1,lid:.4,lidA:.6,aR:[340,-470,-.3],hR:'open',lean:.05}],
      [yr+.1,{fx:.5,mc:.8,mo:.3,teeth:1,lid:.4,lidA:.6,aR:[-20,-150,.4],hR:'open',lean:-.08},'out'],
      [lz+.15,{fx:0,lx:0,mc:1,mo:.45,happy:1,aR:[150,-330,-.3],hR:'thumb',aL:[-80,-200,-.6],hL:'fist',lean:0,sq:1.05},'back']]);
    p.x=560;p.y=930;p.s=1.08;return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'NOT LAZY!',520,140,104,t,lz,null,{bg:C.acc});
}]);
// ---- 15 BRAIN + TUG OF WAR (51.45 - 57.75)
S.push([51.45,57.75,(ctx,t)=>{
  const fo=W(15,'forces'),br=W(15,'brain'),o1=W(15,'one'),st=W(15,'start'),an=55.59,mk2=W(15,'makes')>55?W(15,'makes'):56.37,qt=W(15,'quit');
  const z=t<o1?lerp(1.35,1.2,seg(t,51.45,o1)):lerp(1.2,.92,E.inOut(seg(t,o1,o1+.6)));
  ctx.save();shake(ctx,t,[[qt,.35,10]]);L.cam(ctx,960,t<o1?430:lerp(430,560,E.inOut(seg(t,o1,o1+.6))),z);
  L.sunburst(ctx,960,420,26,t*.1,C.paper,'rgba(140,105,70,.16)');L.tex(ctx,.8);
  ctx.fillStyle=C.mid;ctx.fillRect(-500,930,2900,600);ctx.fillStyle='rgba(40,25,10,.25)';ctx.fillRect(-500,930,2900,12);
  // imps
  const sIn=seg(t,o1,o1+.4),qIn=seg(t,an,an+.4);
  const tug=t>qt?Math.sin((t-qt)*9):0;
  const gR=[lerp(2300,1480,E.out(sIn))+(t>st?40:0)+tug*40,620];const gL=[lerp(-400,440,E.out(qIn))-(t>qt?40:0)+tug*40,640];
  const sX=gR[0]+230,qX=gL[0]-230;
  const grabR=t>st-.25,grabL=t>mk2;
  if(sIn>0)L.startImp(ctx,sX,930-(sIn<1?Math.sin(sIn*Math.PI)*200:0),1.25,t,{flare:t>st?.5:0,arms:[grabR?[(gR[0]-sX)/1.25,(gR[1]-930)/1.25,.2,'grip']:[-120,-260,.3,'open'],[120,-170,-.3,'open']],f:{c:1,mo:.5,lid:t>st?.3:0,lidA:.5,lx:-.8}});
  if(qIn>0)L.quitImp(ctx,qX,930,1.25,t,{arms:[[-120,-120,.3,'open'],grabL?[(gL[0]-qX)/1.25,(gL[1]-930)/1.25,-.2,'grip']:[120,-150,-.3,'open']],f:{c:.3,mo:0,lid:.6,lidA:-.3,lx:.8},z:true});
  const P=tt=>{const tg=tt>qt?Math.sin((tt-qt)*9):0;
    const p=K(tt,[[51.45,{fx:.2,lx:.5,ly:-.8,mc:.2,mo:0,aR:[110,-420,-.5],hR:'point',frontR:1,aL:[-80,-200,-.6],hL:'fist'}],[fo,{fx:.2,lx:.5,ly:-.8,mc:.2,mo:0,aR:[110,-420,-.5],hR:'point',frontR:1,aL:[-80,-200,-.6],hL:'fist'}],
       [fo+.2,{fx:0,lx:0,ly:-.9,mc:-.2,mo:.7,eyeS:1.3,aR:[150,-260,-.3],hR:'open',aL:[-150,-260,.3],hL:'open',sq:1.08,hat:330,hatR:-.5},'back'],
       [o1,{fx:0,lx:.3,ly:-.3,mc:.6,mo:.2,aR:[110,-200,-.3],hR:'open',aL:[-110,-200,.3],hL:'open',hat:330,hatR:-.3}],
       [st,{fx:.5,lx:.9,ly:0,mc:-.3,mo:.6,eyeS:1.25,lean:.12,hat:330,hatR:-.3}],[qt,{fx:-.3,lx:-.9,ly:0,mc:-.4,mo:.7,eyeS:1.3,lean:0,hat:330,hatR:-.3,stretchX:1.12,sq:.95}],[57.75,{fx:0,lx:0,mc:-.5,mo:.3,wob:1,eyeS:1.2,lean:0,hat:330,hatR:-.3,stretchX:1.12,sq:.95}]]);
    p.x=960;p.y=930;p.s=1.0;if(tt>qt)p.lx=tg;
    const ext=E.el(seg(tt,fo,fo+.7))*150;
    if(tt>fo){p.headExtra=c=>{c.beginPath();c.moveTo(0,-80);for(let i=1;i<=10;i++)c.lineTo((i%2?-18:18),-80-ext*i/10);c.lineWidth=6;c.strokeStyle=C.ink;c.stroke();L.brain(c,0,-80-ext+40,.75,tt,{c:1,mo:.3,lx:tt>st?(tt>an?-.8:.8):0,ly:.2})}}
    if(grabR||tt>st-.25){const l=L.toLocal(p,gR[0],gR[1]);p.aR=[l[0],l[1],-.15];p.pinR=1;p.hR='grip';p.frontR=0}
    if(tt>mk2){const l=L.toLocal(p,gL[0],gL[1]);p.aL=[l[0],l[1],.15];p.pinL=1;p.hL='grip'}
    return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  cap(ctx,'START',1500,200,110,t,st,null,{bg:C.acc,ph:.1});
  cap(ctx,'QUIT',420,200,110,t,qt,null,{ph:.3});
  if(t<o1)cap(ctx,'TWO FORCES',1450,940,104,t,W(15,'two'),o1-.2);
}]);
// ---- 16 CONTROLS (57.75 - 62.25)
S.push([57.75,62.25,(ctx,t)=>{
  const un=W(16,'understand'),bo=W(16,'both'),us=W(16,'use'),ad=W(16,'advantage');
  ctx.save();L.cam(ctx,960,lerp(560,520,seg(t,57.75,62.25)),lerp(1.0,1.08,E.inOut(seg(t,57.75,62.25))));
  L.wall(ctx,{wall:'#cdb48a',dado:C.dark});L.tex(ctx);
  // gauges on wall
  for(const [gx,gy,ph] of[[330,300,0],[1590,300,1]]){ell(ctx,gx,gy,110,110);ctx.fillStyle=C.dark;ctx.fill();ink(ctx,7);ell(ctx,gx,gy,90,90);ctx.fillStyle=C.cream;ctx.fill();
    for(let i=0;i<9;i++){const a=Math.PI*.8+i/8*Math.PI*1.4;ctx.beginPath();ctx.moveTo(gx+Math.cos(a)*80,gy+Math.sin(a)*80);ctx.lineTo(gx+Math.cos(a)*66,gy+Math.sin(a)*66);ink(ctx,4)}
    const v=t<us?.1+Math.sin(t*3+ph)*.05:lerp(.1,.95,E.el(seg(t,us,us+.8)))+Math.sin(t*20)*.02;const a=Math.PI*.8+v*Math.PI*1.4;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx+Math.cos(a)*72,gy+Math.sin(a)*72);ctx.lineWidth=7;ctx.strokeStyle=C.acc;ctx.stroke();ell(ctx,gx,gy,12,12);ctx.fillStyle=C.ink;ctx.fill();
    L.txt(ctx,ph?'GO':'POWER',gx,gy+40,22,C.dark,{f:L.SLAB})}
  // levers (pivot on console)
  const lv=(x,ang)=>[x+Math.sin(ang)*250,720-Math.cos(ang)*250];
  const aS=t<us?-.25:lerp(-.25,.45,E.back(seg(t,us,us+.35))),aQ=t<us?.25:lerp(.25,-.45,E.back(seg(t,us,us+.35)));
  const kS=lv(1220,aS),kQ=lv(700,aQ);
  const drawLever=(x,ang,k,type)=>{ctx.beginPath();ctx.moveTo(x,720);ctx.lineTo(k[0],k[1]);ctx.lineWidth=18;ctx.strokeStyle=C.ink;ctx.lineCap='round';ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle=C.mid;ctx.stroke();
    ctx.save();ctx.translate(k[0],k[1]+60);ctx.scale(.45,.45);if(type)L.startImp(ctx,0,0,1,t,{legs:false,arms:[[-110,-60,.3,'open'],[110,-60,-.3,'open']],flare:t>us?1:0});else L.quitImp(ctx,0,0,1,t,{legs:false,arms:[[-110,-60,.3,'open'],[110,-60,-.3,'open']],z:false});ctx.restore()};
  const grab=t>bo-.1;
  const P=tt=>{const p=K(tt,[[57.75,{fx:0,lx:-.7,ly:.3,mc:.3,mo:0,aL:[-60,-330,.4],hL:'fist',aR:[90,-200,-.3]}],[58.2,{fx:0,lx:.7,ly:.3,mc:.3,mo:0,aL:[-60,-330,.4],hL:'fist',aR:[90,-200,-.3]}],
      [un+.1,{fx:0,lx:0,ly:-.8,mc:1,mo:.5,eyeS:1.25,sq:1.08,aL:[-150,-300,.3],aR:[150,-300,-.3],hL:'open',hR:'open',hat:40},'back'],[bo-.1,{fx:0,lx:0,ly:.2,mc:1,mo:.2,teeth:1,lid:.35,lidA:.6,aL:[-150,-300,.3],aR:[150,-300,-.3],hL:'open',hR:'open'}],
      [us+.3,{fx:0,lx:0,ly:0,mc:1,mo:.35,teeth:1,lid:.3,lidA:.6,lean:0,sq:1.04},'back'],[ad,{fx:0,lx:0,mc:1,mo:.5,teeth:0,lid:0,lean:0}],[ad+.25,{fx:0,lx:0,mc:1,mo:.7,happy:1,sq:1.08,hat:50},'back'],[62.25,{fx:0,lx:0,mc:1,mo:.6,happy:1,hat:0}]]);
    p.x=960;p.y=800;p.s=1.0;p.legs=0;p.shadow=0;
    if(grab){const k=E.out(seg(tt,bo-.1,bo+.1));const lS=L.toLocal(p,kS[0],kS[1]),lQ=L.toLocal(p,kQ[0],kQ[1]);p.aR=[lerp(150,lS[0],k),lerp(-300,lS[1],k),-.3];p.aL=[lerp(-150,lQ[0],k),lerp(-300,lQ[1],k),.3];p.pinR=k;p.pinL=k;p.hR='grip';p.hL='grip'}
    return p};
  drawLever(700,aQ,kQ,0);drawLever(1220,aS,kS,1);
  L.pipF(ctx,P,t);
  // console
  ctx.beginPath();ctx.moveTo(380,720);ctx.lineTo(1540,720);ctx.lineTo(1640,1100);ctx.lineTo(280,1100);ctx.closePath();ctx.fillStyle=C.mid;ctx.fill();ink(ctx,8);
  ctx.fillStyle=C.midD;ctx.fillRect(380,720,1160,40);ctx.beginPath();ctx.moveTo(380,760);ctx.lineTo(1540,760);ink(ctx,5);
  for(let i=0;i<8;i++){const on=Math.floor(t*(t>us?10:3)+i)%3==0;ell(ctx,560+i*115,830,20,20);ctx.fillStyle=on?C.glow:C.dark;ctx.fill();ink(ctx,4)}
  for(const [x,s,bg] of[[700,'QUIT',C.ink],[1220,'START',C.acc]]){L.plaque(ctx,s,x,960,74,1,t,{bg,ph:x*.001})}
  for(const x of[700,1220]){ell(ctx,x,720,30,18);ctx.fillStyle=C.ink;ctx.fill()}
  // bulb
  const bk=pop(t,un,.35);if(bk>0){ctx.save();ctx.translate(960+0,170);ctx.scale(bk,bk);ctx.strokeStyle=C.ink;ctx.lineWidth=6;for(let i=0;i<10;i++){const a=i/10*TAU;ctx.beginPath();ctx.moveTo(Math.cos(a)*90,Math.sin(a)*90-10);ctx.lineTo(Math.cos(a)*(120+Math.sin(t*12+i)*8),Math.sin(a)*(120+Math.sin(t*12+i)*8)-10);ctx.stroke()}
    ell(ctx,0,-10,70,70);ctx.fillStyle=C.glow;ctx.fill();ink(ctx,7);rrect(ctx,-32,50,64,46,8);ctx.fillStyle=C.mid;ctx.fill();ink(ctx,6);L.face(ctx,0,-20,.8,{bg:C.glow,c:1,mo:.4,gap:24},t,71);ctx.restore()}
  if(t>us&&t<us+1){L.puff(ctx,1560,640,seg(t,us,us+1),1.2);L.puff(ctx,360,640,seg(t,us+.1,us+1),1)}
  ctx.restore();
  cap(ctx,'USE BOTH!',1540,140,104,t,us,null,{bg:C.acc,rot:.04});
}]);
// ---- 17 THE START FORCE (62.25 - 65.40)
S.push([62.25,65.5,(ctx,t)=>{
  const go=W(17,'going'),fo=W(17,'force');
  const k=E.inOut(seg(t,62.35,64.4));const z=lerp(1.0,1.85,k);const cx=lerp(960,1250,k),cy=lerp(540,470,k);
  ctx.save();L.cam(ctx,cx,cy,z);
  stage(ctx,t);
  // pedestal
  ctx.save();ctx.translate(1250,930);ctx.fillStyle=C.dark;ctx.beginPath();ctx.moveTo(-170,0);ctx.lineTo(170,0);ctx.lineTo(140,-60);ctx.lineTo(120,-200);ctx.lineTo(150,-230);ctx.lineTo(-150,-230);ctx.lineTo(-120,-200);ctx.lineTo(-140,-60);ctx.closePath();ctx.fill();ink(ctx,7);
  L.txt(ctx,'START',0,-120,64,C.cream,{track:6});ctx.restore();
  const fl=seg(t,go,go+.5);const jump=Math.sin(fl*Math.PI)*120;
  L.startImp(ctx,1250,700-jump,1.15,t,{flare:t>go?1-fl*.5:(t>fo?.4:0),arms:t>fo?[[-150,-280,-.3,'fist'],[150,-280,.3,'fist']]:[[-130,-170,.3,'open'],[130,-190,-.3,'point']],f:{c:1,mo:t>go?.7:.4,lx:-.3,happy:t>go?1:0}});
  if(t>go)L.stars(ctx,1250,500,seg(t,go,go+.7),1.6);
  const P=tt=>{const p=K(tt,[[62.25,{fx:.5,lx:.8,ly:-.2,mc:1,mo:.4,aR:[330,-360,-.15],hR:'point',absR:1,rR:-.25,aL:[-80,-200,-.6],hL:'fist'}],[63.3,{fx:0,lx:0,mc:1,mo:.5,lid:.25,lidA:.5,aR:[330,-360,-.15],hR:'point',absR:1,rR:-.25,aL:[-80,-200,-.6],hL:'fist'}],[65.4,{fx:.4,lx:.8,mc:1,mo:.5,aR:[330,-360,-.15],hR:'point',absR:1,rR:-.25,aL:[-80,-200,-.6],hL:'fist'}]]);
    p.x=600;p.y=930;p.s=1.05;return p};
  L.pipF(ctx,P,t);
  ctx.restore();
  // iris close on START imp face (screen coords)
  const fx=(1250-cx)*z+960,fy=(700-jump-140*1.15-cy)*z+540;
  L.iris(ctx,fx,fy,t>64.5?lerp(1400,300,E.inOut(seg(t,64.5,65.3))):3000);
}]);

const SFX=[[0.05,'whoosh'],[1.75,'chime'],[2.85,'whoosh'],[3.0,'pop'],[4.76,'impact'],[5.7,'swish'],[6.62,'riser'],[7.0,'boing'],[7.19,'ding'],
 [8.37,'swish'],[8.8,'whoosh'],[10.22,'click'],[11.6,'tick'],[12.11,'whoosh'],[12.55,'swish'],[13.3,'tick'],[13.95,'tick'],[14.55,'tick'],[15.09,'ding'],
 [15.84,'buzz'],[16.28,'boing'],[17.55,'pop'],[18.55,'whoosh'],[19.06,'impact'],[20.38,'scratch'],[22.41,'paper'],[23.2,'heartbeat'],[24.98,'thud'],[25.37,'slidedown'],
 [26.35,'whoosh'],[27.94,'click'],[30.16,'typekey'],[31.15,'cash'],[33.03,'pop'],[34.79,'slidedown'],[35.37,'thud'],[36.25,'shutter'],[37.14,'impact'],[37.68,'ding'],
 [38.39,'paper'],[39.95,'swish'],[41.15,'paper'],[41.85,'paper'],[42.99,'boing'],[45.49,'whoosh'],[46.99,'ding'],[47.55,'slidedown'],[47.86,'click'],
 [49.73,'impact'],[50.16,'swish'],[50.55,'swish'],[52.75,'boing'],[54.1,'whoosh'],[55.18,'pop'],[55.65,'whoosh'],[56.97,'pop'],
 [57.84,'swish'],[58.56,'ding'],[59.92,'click'],[60.85,'chime'],[62.35,'whoosh'],[63.32,'riser'],[64.25,'impact'],[64.6,'swish']];

window.STYLE={name:'Rubber Hose 1930s',fps:30,fonts:['400 80px "Limelight"','400 80px "Alfa Slab One"','400 40px "Poiret One"'],sfx:SFX,
setup(){L.setup()},
draw(ctx,t,Hh){ctx.save();L.weave(ctx,t);ctx.fillStyle=C.paper;ctx.fillRect(-50,-50,2020,1180);
  let sc=S[0];for(const s of S)if(t>=s[0])sc=s;
  ctx.save();sc[2](ctx,t);ctx.restore();
  if(t<.45)L.iris(ctx,780,480,lerp(520,1500,E.in(seg(t,0,.45))));
  ctx.restore();L.film(ctx,t)},
thumb(ctx,Hh){THUMB(ctx)}};
function THUMB(ctx){const t=19.3;
  L.sunburst(ctx,1300,560,28,0.05,C.dark,C.deep);
  const g=ctx.createRadialGradient(1300,560,100,1300,560,900);g.addColorStop(0,'rgba(181,81,58,.55)');g.addColorStop(1,'rgba(20,12,6,.5)');ctx.fillStyle=g;ctx.fillRect(0,0,1920,1080);
  // spotlight disc
  ell(ctx,1330,560,470,470);ctx.fillStyle=C.cream;ctx.fill();ctx.lineWidth=14;ctx.strokeStyle=C.ink;ctx.stroke();ell(ctx,1330,560,440,440);ctx.lineWidth=4;ctx.strokeStyle=C.acc;ctx.stroke();
  // couch swallowing Pip
  ctx.save();ctx.beginPath();ctx.arc(1330,560,456,0,TAU);ctx.clip();
  L.couch(ctx,1330,1090,1.15,0.25,'back',{});
  L.pip(ctx,{x:1330,y:1040,s:1.5,legs:0,shadow:0,eyeS:1.5,mc:-.8,mo:.9,lid:.15,lidA:-.7,lx:-.3,ly:-.3,sweat:2,hat:70,hatR:-.4,head:.08,aL:[-200,-480,.25],aR:[220,-330,-.3],hL:'open',hR:'grip',bounce:0,sq:1.05,
    itemR:c=>{c.save();c.rotate(-1.3);L.phone(c,46,-12,96,160,0,0,(cc,w,h)=>{cc.fillStyle=C.glow;cc.fillRect(-w,-h,2*w,2*h);L.txt(cc,'2:00',0,-30,34,C.ink,{f:L.SLAB});L.face(cc,0,20,.5,{bg:C.glow,gap:22,c:1,mo:.4,lid:.35,lidA:.5,noblink:1},0,61)});c.restore()}},0.25);
  L.couch(ctx,1330,1090,1.15,0.25,'front',{mc:1,mo:.5,lid:.35,lidA:.6});
  ctx.restore();
  // speed/shock lines
  ctx.save();ctx.strokeStyle=C.cream;ctx.lineWidth=8;ctx.lineCap='round';for(let i=0;i<9;i++){const a=-Math.PI*.95+i*.22;ctx.beginPath();ctx.moveTo(1330+Math.cos(a)*490,560+Math.sin(a)*490);ctx.lineTo(1330+Math.cos(a)*560,560+Math.sin(a)*560);ctx.stroke()}ctx.restore();
  // title
  ctx.save();ctx.translate(500,300);ctx.rotate(-.05);for(let i=16;i>0;i-=2)L.txt(ctx,'WHY',i,i,250,C.accD);L.txt(ctx,'WHY',0,0,250,C.cream,{stroke:C.ink,sw:16});ctx.restore();
  ctx.save();ctx.translate(500,560);ctx.rotate(-.05);for(let i=16;i>0;i-=2)L.txt(ctx,'YOU',i,i,250,C.accD);L.txt(ctx,'YOU',0,0,250,C.cream,{stroke:C.ink,sw:16});ctx.restore();
  ctx.save();ctx.translate(520,830);ctx.rotate(-.05);rrect(ctx,-370,-120,740,240,24);ctx.fillStyle=C.acc;ctx.fill();ctx.lineWidth=12;ctx.strokeStyle=C.ink;ctx.stroke();ctx.strokeStyle=C.cream;ctx.lineWidth=4;rrect(ctx,-348,-98,696,196,14);ctx.stroke();
  for(let i=12;i>0;i-=2)L.txt(ctx,'QUIT',i,i,230,C.accD);L.txt(ctx,'QUIT',0,8,230,C.cream,{stroke:C.ink,sw:14});ctx.restore();
  decoFrame(ctx,0);
  L.film(ctx,0.4)}
})();
