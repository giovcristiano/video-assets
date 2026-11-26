// CAVEMAN EXPLAINS - shots
(function(){
const H=window.H,L=window.L,E=H.ease;
const seg=H.seg,tw=H.tw,lerp=H.lerp,clamp=H.clamp;
const INK=L.INK;
const S={};window.SC=S;
const txt=(ctx,str,x,y,size,col,o={})=>{ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);ctx.font=`${size}px ${o.font||'Anton'}`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(str,0,0);ctx.restore();};
const slam=(t,t0,d=.14)=>t<t0?0:1+1.4*(1-E.out(seg(t,t0,t0+d)));
const pop=(t,t0,d=.32)=>H.pop(t,t0,d);
const sh=(t,list)=>{let x=0,y=0;for(const [t0,d,a] of list){const s=H.shake(t,t0,d,a);x+=s[0];y+=s[1];}return[x,y];};
const P=(t,keys,extra)=>Object.assign(L.anim(t,keys),extra||{});

// ---------- props ----------
function tablet(ctx,x,y,w,h,col='#BDB7AC'){L.rect(ctx,x+12,y+14,w,h,{fill:INK,lw:0,maxL:50});L.rect(ctx,x,y,w,h,{fill:col,lw:10,maxL:50});
  L.line(ctx,[[x+w*.8,y],[x+w*.74,y+40],[x+w*.79,y+70]],{lw:6});L.line(ctx,[[x,y+h*.7],[x+30,y+h*.74]],{lw:6});
  ctx.fillStyle='rgba(0,0,0,0.08)';for(const s of[[.2,.15,30],[.7,.85,40],[.15,.8,22],[.88,.4,18]]){ctx.beginPath();ctx.arc(x+w*s[0],y+h*s[1],s[2],0,7);ctx.fill();}}
function dumbbell(ctx){L.line(ctx,[[-82,0],[82,0]],{lw:22});L.line(ctx,[[-80,0],[80,0]],{lw:9,ink:'#8B6B4A'});
  for(const m of[-1,1])L.ell(ctx,m*80,0,30,44,{fill:'#9A958C',lw:9});}
function phoneBack(ctx,w,h){L.rect(ctx,-w/2,-h/2,w,h,{fill:'#2E2F3E',lw:8});L.ell(ctx,-w*.25,-h*.36,7,7,{fill:'#555',lw:4});}
function club(ctx){L.shp(ctx,[[-10,-22],[10,-22],[26,120],[0,150],[-26,120]],{fill:'#9B5B2A',lw:8,raw:true});L.line(ctx,[[-6,60],[4,74]],{lw:5});}
function burger(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  L.shp(ctx,[[-150,60],[150,60],[140,100],[-140,100]],{fill:'#E9A23B'});
  L.rect(ctx,-160,20,320,46,{fill:'#7A3E1C'});
  L.shp(ctx,[[-150,16],[150,16],[120,40],[90,16],[40,48],[0,16],[-40,46],[-90,16],[-130,44]],{fill:'#FFD23F',sharp:true,raw:true,lw:7});
  const lz=[];for(let x=-170;x<=170;x+=20)lz.push([x,((x+170)/20)%2?6:-12]);L.line(ctx,lz,{lw:16,sharp:true,raw:true});L.line(ctx,lz,{lw:7,ink:'#5BC83A',sharp:true,raw:true});
  L.shp(ctx,[[-155,-6],[-140,-80],[-60,-125],[60,-125],[140,-80],[155,-6]],{fill:'#F2A93B'});
  for(const s of[[-60,-80],[0,-100],[60,-78],[-20,-60],[95,-50],[-100,-46]])L.ell(ctx,s[0],s[1],8,5,{fill:'#FFF6D8',lw:3});
  ctx.restore();}
function couch(ctx,cx,col='#7E7A93',col2='#938FAB'){L.rect(ctx,cx-400,520,800,280,{fill:col,maxL:60});L.rect(ctx,cx-440,750,880,140,{fill:col2,maxL:60});
  L.ell(ctx,cx-430,760,70,95,{fill:col});L.ell(ctx,cx+430,760,70,95,{fill:col});L.line(ctx,[[cx,760],[cx,880]],{lw:6});}
function phoneProp(ctx,P,t,a){ctx.rotate(-a);ctx.translate(0,-62);phoneBack(ctx,64,112);
  ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,-40,4,0,-40,90);g.addColorStop(0,'rgba(120,220,255,0.35)');g.addColorStop(1,'rgba(120,220,255,0)');ctx.fillStyle=g;ctx.fillRect(-100,-140,200,200);ctx.globalCompositeOperation='source-over';}
function pizzaSlice(ctx,P,t,a){ctx.rotate(-a+.5);ctx.translate(0,-50);L.shp(ctx,[[0,-70],[34,30],[-34,30]],{fill:'#FFCF4A',lw:8,raw:true});L.line(ctx,[[-38,30],[38,30]],{lw:22});L.line(ctx,[[-36,30],[36,30]],{lw:11,ink:'#D9893A'});
  L.ell(ctx,-6,-8,8,8,{fill:'#D63A2E',lw:4});L.ell(ctx,10,12,8,8,{fill:'#D63A2E',lw:4});}
function cobweb(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=.7;for(let i=0;i<5;i++){const a=-Math.PI*.1-i*.2;L.line(ctx,[[0,0],[Math.cos(a)*120,Math.sin(a)*120]],{lw:3,wob:1.5});}
  for(const r of[40,80,115]){const p=[];for(let i=0;i<5;i++){const a=-Math.PI*.1-i*.2;p.push([Math.cos(a)*r,Math.sin(a)*r]);}L.line(ctx,p,{lw:3,wob:1.5});}ctx.restore();}
function fireworks(ctx,t,list){for(const [t0,x,y,col] of list){const lt=t-t0;if(lt<0||lt>1.15)continue;const r=40+200*E.out(clamp(lt/.9));ctx.globalAlpha=1-seg(lt,.55,1.15);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t0;const p=[[x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55+lt*40],[x+Math.cos(a)*r,y+Math.sin(a)*r+lt*60]];const sd=L.sc++;L.line(ctx,p,{lw:17,seed:sd});L.line(ctx,p,{lw:8,ink:col,seed:sd});}
  ctx.globalAlpha=1;}}
function speedLines(ctx,t,col,n=16,spd=2800){ctx.save();ctx.strokeStyle=col;ctx.lineCap='round';for(let i=0;i<n;i++){const y=60+H.hash(i*3.1)*960;const len=200+H.hash(i*7.7)*300;const x=((H.hash(i*5.3)*3200-t*spd)%3200+3200)%3200-600;
  ctx.lineWidth=6+H.hash(i)*8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len,y);ctx.stroke();}ctx.restore();}
function bubble(ctx,x,y,rx,ry,k){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  const p=[];const n=16;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const r=i%2?1:1.1;p.push([Math.cos(a)*rx*r,Math.sin(a)*ry*r]);}L.shp(ctx,p,{fill:'#fff',lw:9,raw:true});ctx.restore();}

// ================= SHOT 0: the oath =================
const K0=[[-0.5,{x:760,y:900,s:1.25,face:.3,lx:.5,ly:-.2,armR:[.3,.25],armL:[.2,.15],brow:-.3,mouth:'smile',seed:1}],
 [0.38,{armR:[2.05,.95],armL:[-.45,-2.3],lean:-.08,lx:.2,ly:-.4,brow:-.6},'back'],
 [1.68,{face:.15,lx:.1}],
 [1.8,{brow:-1,mouth:'grit',lid:.12,lx:0,ly:0,face:0,ht:-.04},'out'],
 [2.17,{}],
 [2.42,{lx:-.9,ly:.1,face:-.18,brow:.7,mouth:'flat',sweat:1,lid:.3,ht:.06},'out'],
 [3.1,{}]];
S.s0=(ctx,t)=>{L.bg(ctx,'#FFF4D6');const pk=L.punch(t,1.75);const z=1.03+.05*t/3+.3*pk;const s=sh(t,[[1.75,.35,14]]);
  ctx.save();L.cam(ctx,lerp(930,800,pk)+s[0],lerp(560,440,pk)+s[1],z);
  L.floor(ctx,900,'#F0D7A6');tablet(ctx,1130,230,560,670);
  txt(ctx,'JAN 1',1410,390,190,'#6E675E');
  for(let g=0;g<3;g++){const gx=1200+g*140,gy=560;for(let i=0;i<4;i++)L.line(ctx,[[gx+i*22,gy],[gx+i*22+3,gy+90]],{lw:9,ink:'#5D564D'});L.line(ctx,[[gx-12,gy+70],[gx+80,gy+18]],{lw:9,ink:'#5D564D'});}
  for(let i=0;i<2;i++)L.line(ctx,[[1620+i*22,560],[1623+i*22,650]],{lw:9,ink:'#5D564D'});
  const p=P(t,K0);p.x+=Math.sin(t*1.3)*4;L.cave(ctx,p,t);
  ctx.restore();
  L.cap(ctx,'caveman make promise',960,104,76,{sc:pop(t,-.12),rot:-.025});
  L.stamp(ctx,'AGAIN',1560,800,120,t-2.17);};

// ================= SHOT 1: new year =================
const K1=[[3.0,{x:960,y:950,s:1.0,mouth:'grin',brow:-.2,armL:[.3,.2],armR:[.3,.2],ly:-.4,seed:2}],
 [3.2,{sq:.8,armL:[.7,.6],armR:[.7,.6]},'out'],
 [3.42,{sq:1.12,y:850,armR:[2.9,.15],armL:[1.2,1.2],ly:-.6},'out'],
 [3.62,{y:950,sq:1.0},'in'],[3.72,{sq:.86},'out'],[3.92,{sq:1},'out'],
 [4.55,{brow:-1,mouth:'smirk',lid:.28,ly:0,lx:0,armR:[.9,2.0],armL:[.9,2.0],face:0}],[5.9,{}]];
const STARS=[...Array(34)].map((_,i)=>[H.hash(i*1.7)*1920,H.hash(i*2.9)*700,4+H.hash(i*4.1)*7]);
S.s1=(ctx,t)=>{L.bg(ctx,'#1A1C48');for(const s of STARS){L.star(ctx,s[0],s[1],s[2]*2,s[2]*.6,4,{fill:'#FFF6B0',lw:0});}
  const pk=L.punch(t,4.98);const z=1+.85*pk;const s=sh(t,[[4.98,.4,16],[3.62,.2,6]]);
  ctx.save();L.cam(ctx,960+s[0],lerp(540,600,pk)+s[1],z);
  fireworks(ctx,t,[[3.0,420,300,'#FF5DA2'],[3.38,1500,260,'#FFE14D'],[3.8,700,180,'#5CE1E6'],[4.25,1350,360,'#9CFF57'],[4.7,300,520,'#FF8C42'],[5.15,1650,540,'#FF5DA2'],[5.4,560,300,'#FFE14D']]);
  L.floor(ctx,950,'#2B2E6E');
  const p=P(t,K1);if(t>4.7){p.shades=1;p.shY=-430*(1-tw(t,4.76,5.0,'bounce'));}
  L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'NEW YEAR',960,112,140,{fill:'#FFE14D',sc:pop(t,3.06)});L.imp(ctx,'NEW ME',960,262,140,{fill:'#FF5DA2',sc:pop(t,3.42)});};

// ================= SHOT 2: gym =================
const K2=[[5.85,{x:760,y:940,s:1.3,armR:[.12,.05],armL:[.35,.2],brow:-.5,mouth:'grit',ly:.4,lx:.3,face:.15,band:1,seed:3}],
 [6.35,{sq:.9,armR:[.1,.05],ly:.6}],[6.62,{sq:1}],
 [6.98,{armR:[.3,2.5],lid:.5,sweat:1,brow:-1,armL:[1.5,1.6],armW:1.35,ly:0,lx:0,face:0},'back'],
 [7.55,{}],[7.78,{armR:[.14,.1],armW:1.2}],[8.05,{armR:[.3,2.5],armW:1.4},'out'],[8.4,{}]];
S.s2=(ctx,t)=>{L.bg(ctx,'#E3F2FF');const s=sh(t,[[7.19,.3,14],[7.66,.2,8]]);const z=1+.06*seg(t,5.85,8.35)+.06*L.punch(t,7.19);
  ctx.save();L.cam(ctx,960+s[0],540+s[1],z);
  // cave painting of a strong man
  ctx.globalAlpha=.55;const c='#A0522D';L.ell(ctx,330,250,26,26,{lw:8,ink:c});L.line(ctx,[[330,276],[330,360]],{lw:8,ink:c});L.line(ctx,[[270,290],[300,310],[330,300],[360,310],[390,290]],{lw:8,ink:c});
  L.line(ctx,[[330,360],[300,420]],{lw:8,ink:c});L.line(ctx,[[330,360],[360,420]],{lw:8,ink:c});L.line(ctx,[[250,290],[410,290]],{lw:8,ink:c});ctx.globalAlpha=1;
  L.floor(ctx,940,'#C9DDEE');
  const p=P(t,K2);if(p.lid>.3){p.x+=H.noise(t*35,4)*6*p.lid;p.hx=H.noise(t*40,5)*3;}p.propR=dumbbell;L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'5 DAYS',1450,390,180,{fill:'#FFE14D',sc:slam(t,7.19)});L.imp(ctx,'A WEEK',1450,590,180,{fill:'#fff',sc:slam(t,7.66)});};

// ================= SHOT 3: no junk food =================
const K3=[[8.35,{x:640,y:950,s:1.3,face:.45,lx:.9,ly:-.1,mouth:'smile',brow:.4,armR:[.3,.2],armL:[.25,.2],seed:4,pup:1.2}],
 [8.62,{face:-.75,ht:-.14,lean:-.07,lid:1,noBlink:1,mouth:'frown',brow:-.7,armR:[1.62,.25],pup:1},'back'],[9.7,{}]];
S.s3=(ctx,t)=>{L.bg(ctx,'#FFFFFF');const s=sh(t,[[8.8,.25,12],[8.93,.25,10]]);ctx.save();L.cam(ctx,960+s[0],540+s[1],1.02+.04*seg(t,8.35,9.65));
  L.floor(ctx,950,'#F3E3E3');
  const bx=lerp(2150,1270,E.back(seg(t,8.37,8.62))),by=560+Math.sin(t*4)*10;
  if(t<8.8){ctx.globalAlpha=.8;L.star(ctx,bx+190,by-150,30,8,4,{fill:'#FFE14D',lw:5});ctx.globalAlpha=1;}
  burger(ctx,bx,by,1.05);
  const p=P(t,K3);L.cave(ctx,p,t);
  const x1=seg(t,8.8,8.9),x2=seg(t,8.93,9.03);
  for(const [k,a,b] of[[x1,[bx-200,by-180],[bx+200,by+170]],[x2,[bx+200,by-180],[bx-200,by+170]]]){if(k<=0)continue;const e=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];const sd=L.sc++;L.line(ctx,[a,e],{lw:62,seed:sd});L.line(ctx,[a,e],{lw:40,ink:'#E3262B',seed:sd});}
  ctx.restore();
  L.imp(ctx,'NO JUNK FOOD',960,120,130,{fill:'#fff',sc:pop(t,8.38)});};

// ================= SHOT 4: 2 AM scrolling =================
const K4=[[9.65,{x:870,y:905,s:1.25,lean:.06,ht:.16,ly:.75,lx:.15,pup:.55,tired:1,glow:1,mouth:'flat',lid:.22,wL:1,wR:1,tL:[835,640],tR:[905,640],seed:5,noBlink:1,legL:[1.2,-1.4],legR:[1.2,-1.4]}],
 [11.0,{ht:.2}],[12.08,{}],
 [12.25,{wR:0,armR:[2.5,.4],wL:0,armL:[.5,.4],ly:-.5,lx:.6,lean:-.05,ht:-.05,mouth:'grit',brow:-1,lid:0,pup:.8},'out'],
 [12.6,{glow:0,mouth:'grin',lx:0,ly:0,tired:.6,armR:[.7,.3],noBlink:0}],[13.1,{}]];
function clock(ctx,x,y){L.rect(ctx,x-130,y-75,260,150,{fill:'#111',lw:10});ctx.save();ctx.shadowColor='#FF2A2A';ctx.shadowBlur=24;txt(ctx,'2:00',x,y+4,120,'#FF3B3B');ctx.restore();}
S.s4=(ctx,t)=>{L.bg(ctx,'#151A3A');let fx=910,fy=560,z=1.04+.12*seg(t,9.65,11.6);
  if(t>=11.6&&t<12.05){fx=1610;fy=600;z=2.0+.1*seg(t,11.6,12.05);}else if(t>=12.05){fx=960;fy=540;z=1.03;}
  const s=sh(t,[[11.6,.3,10],[12.25,.3,8]]);ctx.save();L.cam(ctx,fx+s[0],fy+s[1],z);
  // window
  L.rect(ctx,220,150,320,250,{fill:'#24306A',lw:10});L.ell(ctx,440,240,40,40,{fill:'#FFF3B0',lw:7});L.ell(ctx,462,226,34,34,{fill:'#24306A',lw:0});
  L.line(ctx,[[380,150],[380,400]],{lw:8});L.line(ctx,[[220,275],[540,275]],{lw:8});
  L.floor(ctx,900,'#232850');
  L.rect(ctx,380,740,1060,160,{fill:'#7A6A5A',maxL:60});L.ell(ctx,520,705,110,48,{fill:'#E8E4F5'});
  L.rect(ctx,1470,700,290,200,{fill:'#6E6A7A',maxL:50});clock(ctx,1615,605);
  const r=[10.2,11.6];const p=P(t,K4);
  if(t>r[0]&&t<r[1])p.tR=[p.tR[0],p.tR[1]-Math.abs(Math.sin(t*9))*14];
  const tl=p.tL,trr=p.tR;
  if(t<12.13){p.mid=(c,PP)=>{const a=L.toLocal(PP,[(tl[0]+trr[0])/2,(tl[1]+trr[1])/2-10]);c.save();c.translate(a[0],a[1]);phoneBack(c,74,122);c.restore();};}
  else if(t<12.27){p.propR=(c,PP,tt,a)=>{c.rotate(-a);c.translate(0,-40);phoneBack(c,74,122);};}
  // glow
  L.cave(ctx,p,t);
  if(t<12.13){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(870,600,10,870,560,330);g.addColorStop(0,'rgba(90,190,255,0.32)');g.addColorStop(1,'rgba(90,190,255,0)');ctx.fillStyle=g;ctx.fillRect(400,200,900,700);ctx.restore();}
  // blanket
  L.shp(ctx,[[560,760],[700,730],[900,745],[1100,725],[1300,740],[1420,770],[1440,900],[540,900]],{fill:'#7B4FC9'});
  for(const q of[[680,820],[860,800],[1040,830],[1230,800],[1350,850]])L.ell(ctx,q[0],q[1],22,16,{fill:'#5E37A6',lw:0});
  if(t>=12.27){const k=t-12.27;const x=980+k*2400,y=520-k*1900+.5*3600*k*k;ctx.save();ctx.translate(x,y);ctx.rotate(k*16);phoneBack(ctx,92,152);ctx.restore();
    ctx.globalAlpha=clamp(1-k*2);for(let i=1;i<4;i++)L.line(ctx,[[x-i*60,y+i*40],[x-i*60-60,y+i*44]],{lw:8});ctx.globalAlpha=1;}
  ctx.restore();};

// ================= SHOT 5: week one jumping jacks =================
const FL=[13.12,13.38,13.64,13.9,14.16,14.42];
function calPage(ctx,day,x,y,check){L.rect(ctx,x,y,460,560,{fill:'#fff',lw:10});L.rect(ctx,x,y,460,130,{fill:'#E3262B',lw:10});txt(ctx,'JAN',x+230,y+68,100,'#fff');
  txt(ctx,String(day),x+230,y+350,300,INK);if(check){L.line(ctx,[[x+330,y+470],[x+370,y+520],[x+450,y+400]],{lw:30});L.line(ctx,[[x+330,y+470],[x+370,y+520],[x+450,y+400]],{lw:16,ink:'#3DCB4A'});}}
S.s5=(ctx,t)=>{L.bg(ctx,'#FFFFFF');const pk=L.punch(t,15.09);const z=1.02+.04*seg(t,13,15.8)+.7*pk;
  ctx.save();L.cam(ctx,lerp(960,620,pk),lerp(540,450,pk),z);L.floor(ctx,900,'#EFE6D2');
  let n=0;for(const f of FL)if(t>=f)n++;
  for(let r=0;r<2;r++){L.ell(ctx,1250+r*220,236,16,30,{fill:'#bbb',lw:7});}
  calPage(ctx,1+n,1130,240,false);
  for(let i=0;i<FL.length;i++){const k=t-FL[i];if(k<0||k>.5)continue;ctx.save();ctx.globalAlpha=1-seg(k,.25,.5);ctx.translate(1360+k*900,520-k*700);ctx.rotate(k*3);calPage(ctx,1+i,-230,-280,true);ctx.restore();}
  const lt=t-13.06;const ph=(lt/.52)%1;const o=.5-.5*Math.cos(ph*Math.PI*2);
  const jack={x:600,y:900,s:1.25,armL:[.25+2.5*o,.1*o],armR:[.25+2.5*o,.1*o],legL:[.06+.36*o,-.1*o],legR:[.06+.36*o,-.1*o],bob:-26*Math.abs(Math.sin(ph*Math.PI*2)),mouth:'grin',brow:-.5,ly:-.2,lx:.3,face:.2,band:1,seed:6};
  const shock={x:600,y:900,s:1.25,armL:[1.1,.5],armR:[1.1,.5],legL:[.12,0],legR:[.12,0],bob:0,mouth:'open',mo:.85,brow:1,pup:1.25,sparkle:1,face:0,lx:0,ly:0,band:1,seed:6};
  const b=tw(t,14.58,14.8,'back');const p=L.mix(Object.assign({},L.DEF,jack),Object.assign({},L.DEF,shock),b);
  L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'WEEK 1',1360,120,110,{fill:'#7BE04A',sc:pop(t,13.74)*(1-pk)});
  L.cap(ctx,'IT WORKS?!',960,118,100,{sc:pop(t,15.09),rot:-.03});};

// ================= SHOT 6a: up early =================
const K6a=[[15.82,{x:960,y:930,s:1.25,sq:.72,lid:1,noBlink:1,mouth:'flat',armL:[.3,.3],armR:[.3,.3],seed:7}],
 [16.05,{sq:1.15,y:900,lid:0,pup:.55,brow:1,mouth:'open',mo:.7,armL:[2.75,.15],armR:[2.75,.15]},'out'],
 [16.25,{sq:1}],[16.6,{mouth:'grin',brow:-.3,pup:1,noBlink:0}],[17,{}]];
S.s6a=(ctx,t)=>{L.bg(ctx,'#FFE27A');ctx.save();L.cam(ctx,960,540,1.02+.05*seg(t,15.82,16.9));
  const sy=lerp(980,420,E.out(seg(t,15.84,16.6)));ctx.save();ctx.translate(1380,sy);ctx.rotate(t*.6);for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);L.shp(ctx,[[-26,-170],[26,-170],[0,-260]],{fill:'#FFB627',raw:true,sharp:true,lw:7});}ctx.restore();
  L.ell(ctx,1380,sy,150,150,{fill:'#FF9A1F',lw:10});
  L.floor(ctx,880,'#9FD86B');
  const ring=t<16.5;const cx=500+(ring?H.noise(t*50,8)*8:0);L.ell(ctx,cx,800,62,62,{fill:'#E8312F',lw:9});L.ell(ctx,cx,800,44,44,{fill:'#fff',lw:6});L.line(ctx,[[cx,800],[cx,770]],{lw:6});L.line(ctx,[[cx,800],[cx+22,808]],{lw:6});
  L.ell(ctx,cx-44,742,20,16,{fill:'#E8312F',lw:7});L.ell(ctx,cx+44,742,20,16,{fill:'#E8312F',lw:7});
  if(ring)for(const m of[-1,1])for(let i=0;i<3;i++)L.line(ctx,[[cx+m*(90+i*6),760+i*30],[cx+m*(120+i*6),752+i*30]],{lw:7});
  const p=P(t,K6a);L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'UP EARLY',960,110,130,{fill:'#fff',sc:pop(t,16.28)});};

// ================= SHOT 6b: eat leaf =================
S.s6b=(ctx,t)=>{L.bg(ctx,'#DDF5CC');const z=1.0+.08*seg(t,16.9,18.22);ctx.save();L.cam(ctx,960,560,z);
  const ch=Math.sin(t*20);const p=Object.assign({},L.DEF,{x:960,y:1190,s:1.6,lid:.5,pup:.8,brow:.35,mouth:'chew',mo:.5+.5*ch,hy:ch*3,wL:1,wR:1,tL:[850,880],tR:[1070,880],seed:8,ly:0,lx:0,armL:[.3,.3],armR:[.3,.3]});
  const lw=150-40*seg(t,17,18.2);
  p.mid=(c,PP)=>{const a=L.toLocal(PP,[960,860]);c.save();c.translate(a[0],a[1]);c.rotate(-.08);
    const pts=[];for(let i=0;i<18;i++){const ang=i/18*Math.PI*2;const r=(i%2?1:1.08);pts.push([Math.cos(ang)*lw/1.6*r,Math.sin(ang)*60*r]);}L.shp(c,pts,{fill:'#5BC83A',raw:true});
    L.line(c,[[-lw/1.6+12,0],[lw/1.6-12,0]],{lw:6,ink:'#2F8A1E'});for(const x of[-50,-15,20,50])L.line(c,[[x,0],[x+16,-34]],{lw:5,ink:'#2F8A1E'});c.restore();};
  L.cave(ctx,p,t);
  for(let i=0;i<5;i++){const k=((t*2.3+i*.21)%1);ctx.globalAlpha=1-k;L.ell(ctx,960+(i-2)*40+k*(i-2)*90,760-k*120+k*k*260,9,6,{fill:'#7BE04A',lw:4});}ctx.globalAlpha=1;
  ctx.restore();L.cap(ctx,'caveman eat leaf.',960,110,84,{sc:pop(t,17.35),rot:.02});};

// ================= SHOT 6c: unstoppable run =================
S.s6c=(ctx,t,ov,noText)=>{L.burst(ctx,960,620,'#FFB13B','#FFC861',18,t*.35);
  speedLines(ctx,t,'rgba(255,255,255,0.75)');
  const s=sh(t,[[19.06,.35,16]]);ctx.save();L.cam(ctx,960+s[0]+Math.sin(t*20)*2,540+s[1],1.04);
  L.floor(ctx,905,'#E07A1F');for(let i=0;i<8;i++){const x=((i*300-t*2600)%2400+2400)%2400-200;L.line(ctx,[[x,960],[x+120,960]],{lw:9});}
  const ph=t*Math.PI*2*2.4;const p=Object.assign({},L.DEF,{x:880,y:905,s:1.15,face:.65,lx:.8,lean:.18,band:1,mouth:'grin',brow:-.8,seed:9,sq:1-.04*Math.cos(ph*2)},L.run(ph),ov||{});
  for(let i=0;i<3;i++){const k=((t*2.4+i/3)%1);ctx.globalAlpha=(1-k)*.9;L.ell(ctx,760-k*260,895-k*30,22+k*30,14+k*18,{fill:'#fff',lw:6});}ctx.globalAlpha=1;
  L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'UNSTOPPABLE',960,140,175,{fill:'#fff',sc:slam(t,19.06)});};

// ================= SHOT 7a: record-scratch freeze =================
S.s7a=(ctx,t)=>{const tf=20.33;L.setBoil(tf);const k=E.out(seg(t,20.38,21.9));const zz=1+.32*k;
  ctx.save();ctx.translate(960,540);ctx.scale(zz,zz);ctx.translate(-960-60*k,-540-90*k);
  const look=tw(t,20.85,21.05,'out');
  S.s6c(ctx,tf,{lx:lerp(.8,-.35,look),ly:lerp(0,-.1,look),mouth:t>21.25?'flat':'grin',brow:lerp(-.8,.1,tw(t,21.2,21.4))});ctx.restore();
  ctx.save();ctx.globalCompositeOperation='saturation';ctx.globalAlpha=E.out(seg(t,20.38,20.46));ctx.fillStyle='#808080';ctx.fillRect(0,0,1920,1080);ctx.restore();
  L.setBoil(t);L.imp(ctx,'BUT THEN...',960,950,150,{fill:'#FF3B30',sc:pop(t,20.4)});};

// ================= SHOT 7b: week two couch =================
const K7=[[21.9,{x:960,y:895,s:1.2,legL:[.95,-.95],legR:[.95,-.95],sq:.95,ht:.16,lid:.55,mouth:'flat',glow:.55,ly:.3,lx:.35,face:.15,wR:1,tR:[1040,610],wL:1,tL:[900,720],seed:10}],
 [22.9,{}],[23.15,{tL:[930,650],mouth:'chew'}],[23.5,{tL:[900,720]}],
 [24.9,{}],[25.45,{y:935,sq:.8,brow:.9,mouth:'frown',ly:-.7,lx:-.25,ht:.04,lid:.25,face:0,glow:.3},'out'],[26.5,{}]];
function banner(ctx,t,x0,x1,y){const pv=[x0,y];let th=0,fy=0;if(t>24.98){const u=t-24.98;th=1.3*(1-Math.exp(-5*u)*Math.cos(11*u));}
  if(t>25.37){const u=t-25.37;fy=.5*4200*u*u;th+=u*2;}
  ctx.save();ctx.translate(pv[0],pv[1]+fy);ctx.rotate(th);ctx.translate(-pv[0],-pv[1]);
  L.rect(ctx,x0-20,y-60,x1-x0+40,120,{fill:'#FFF6DC',lw:9,maxL:60});txt(ctx,'NEW YEAR NEW ME',(x0+x1)/2,y+4,92,INK);ctx.restore();
  if(t<25.37)L.ell(ctx,x0,y-40,9,9,{fill:'#777',lw:5});if(t<24.98)L.ell(ctx,x1,y-40,9,9,{fill:'#777',lw:5});}
S.s7b=(ctx,t)=>{L.bg(ctx,'#E8D9BD');const s=sh(t,[[24.98,.3,8],[22.41,.2,6]]);const z=1.0+.1*E.inOut(seg(t,21.9,26.4));
  ctx.save();L.cam(ctx,960+s[0],560+s[1],z);
  ctx.fillStyle='rgba(120,80,40,0.10)';for(let i=0;i<14;i++){ctx.beginPath();ctx.ellipse(H.hash(i*3.3)*1920,H.hash(i*5.1)*700,30+H.hash(i)*50,18+H.hash(i*2)*30,0,0,7);ctx.fill();}
  L.floor(ctx,880,'#CDB48F');
  const wk=pop(t,22.41);if(wk>0){ctx.save();ctx.translate(320,430);ctx.scale(wk,wk);tablet(ctx,-150,-100,300,200);txt(ctx,'WEEK 2',0,4,92,'#E3262B');ctx.restore();}
  couch(ctx,960);
  L.rect(ctx,1150,600,170,140,{fill:'#C99A5B'});L.rect(ctx,1130,730,210,44,{fill:'#C99A5B'});L.ell(ctx,1235,732,80,14,{fill:'#F3C04F',lw:6});
  dumbbell.call(null,(()=>{ctx.save();ctx.translate(1640,860);return ctx;})());ctx.restore();
  cobweb(ctx,1560,820,1);cobweb(ctx,1720,820,-1);
  const sy=760+Math.sin(t*2)*30;L.line(ctx,[[1700,700],[1700,sy]],{lw:2,wob:.5});L.ell(ctx,1700,sy,10,9,{fill:INK,lw:0});
  const p=P(t,K7);if(p.mouth==='chew')p.mo=.5+.5*Math.sin(t*16);p.propR=phoneProp;p.propL=t<24.9?pizzaSlice:null;L.cave(ctx,p,t);
  banner(ctx,t,600,1320,190);
  ctx.restore();
  const bk=pop(t,23.4)*(1-seg(t,24.85,24.98));if(bk>0){ctx.save();ctx.globalAlpha=1;L.ell(ctx,1170,520,14,14,{fill:'#fff',lw:6});L.ell(ctx,1215,470,22,22,{fill:'#fff',lw:7});bubble(ctx,1500,400,300,120,bk);
    ctx.save();ctx.translate(1500,400);ctx.scale(bk,bk);txt(ctx,'caveman brain say:',0,-40,46,INK,{font:'"Permanent Marker"'});txt(ctx,'TOMORROW.',0,30,92,'#E3262B',{font:'Anton'});ctx.restore();ctx.restore();}};

// ================= SHOT 8: not alone =================
const FURS=['#F7941D','#3FA9F5','#E94B8A','#8CC63F','#9B59B6','#F4D03F','#1ABC9C'];
const SKINS=['#F6B98A','#E8A374','#F9C9A0','#D98E62'];
S.s8=(ctx,t)=>{L.bg(ctx,'#E8D9BD');const k=E.out(seg(t,26.41,27.05));const z=lerp(1.0,.3,k);ctx.save();L.cam(ctx,960,560,z);
  for(let j=-2;j<=2;j++){ctx.save();ctx.translate(0,j*640);L.rect(ctx,-2700,880,5400,90,{fill:'#CDB48F',maxL:200});ctx.restore();}
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const id=(i+2)*5+(j+2);const ox=i*1000,oy=j*640;
    ctx.save();ctx.translate(ox,oy);couch(ctx,960,'#7E7A93','#938FAB');
    const tt=27.07+H.hash(id*1.3)*.16;const b=tw(t,tt,tt+.12,'out');const c=(i===0&&j===0);
    const p=Object.assign({},L.DEF,{x:960,y:895,s:1.2,legL:[.95,-.95],legR:[.95,-.95],sq:.95,ht:lerp(.16+H.hash(id)*.1-.05,0,b),lid:.55,mouth:'flat',glow:.55,ly:lerp(.3,0,b),lx:lerp(.35,0,b),face:lerp(.15,0,b),
      wR:1,tR:[1040,610],armL:[.3,.3],seed:id,fur:c?'#F7941D':FURS[id%FURS.length],skin:c?'#F6B98A':SKINS[id%4]});
    p.propR=phoneProp;L.cave(ctx,p,t);ctx.restore();}
  ctx.restore();L.imp(ctx,'NOT ALONE',960,120,130,{fill:'#fff',sc:pop(t,26.89)});};

// ================= SHOT 9a: strava phone =================
const K9=[[27.9,{x:700,y:1090,s:1.45,face:.45,lx:.85,ly:-.15,mouth:'o',brow:.5,wR:1,tR:[930,690],wL:1,tL:[690,800],seed:11,glow:0}],
 [28.47,{}],[28.6,{glow:.4,pup:1.15}],[29.17,{}],[29.4,{brow:1,pup:.8,mouth:'open',mo:.45},'out'],[30.2,{}]];
function bigPhone(ctx,t,x,y){ctx.save();ctx.translate(x,y);ctx.rotate(-.05);const w=400,h=740;
  L.rect(ctx,-w/2+14,-h/2+16,w,h,{fill:INK,lw:0});L.rect(ctx,-w/2,-h/2,w,h,{fill:'#24242E',lw:10});
  const sx=-w/2+22,sy=-h/2+40,sw=w-44,shh=h-80;
  if(t<28.47){ctx.fillStyle='#0D0D12';ctx.fillRect(sx,sy,sw,shh);}
  else{ctx.fillStyle='#fff';ctx.fillRect(sx,sy,sw,shh);ctx.save();ctx.beginPath();ctx.rect(sx,sy,sw,shh);ctx.clip();
    const off=-(t-28.47)*70;for(let i=0;i<4;i++){const cy=sy+150+i*210+off;L.rect(ctx,sx+18,cy,sw-36,180,{fill:'#F7F7F7',lw:6});L.ell(ctx,sx+60,cy+44,22,22,{fill:'#FFB27A',lw:5});
      L.line(ctx,[[sx+100,cy+36],[sx+250,cy+36]],{lw:10,ink:'#bbb'});L.line(ctx,[[sx+40,cy+140],[sx+90,cy+100],[sx+150,cy+130],[sx+210,cy+88],[sx+300,cy+120]],{lw:8,ink:'#FF5A1F'});}
    ctx.fillStyle='#FF5A1F';ctx.fillRect(sx,sy,sw,120);const k=pop(t,29.17);if(k>0){ctx.save();ctx.translate(0,sy+62);ctx.scale(k,k);txt(ctx,'STRAVA',0,0,84,'#fff');ctx.restore();}
    ctx.restore();}
  ctx.restore();}
S.s9a=(ctx,t)=>{L.bg(ctx,'#FFF1E6');const z=1.0+.08*seg(t,27.9,30.14);ctx.save();L.cam(ctx,980,540,z);
  ctx.fillStyle='#FFE0C7';ctx.beginPath();ctx.arc(1110,500,470,0,7);ctx.fill();
  bigPhone(ctx,t,1110,500);
  const p=P(t,K9);L.cave(ctx,p,t);
  if(t>28.47){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.25*seg(t,28.47,28.6);const g=ctx.createRadialGradient(1110,500,50,1110,500,600);g.addColorStop(0,'rgba(255,255,255,0.6)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(400,0,1500,1080);ctx.restore();}
  ctx.restore();};

// ================= SHOT 9b: 31,000,000+ =================
S.s9b=(ctx,t)=>{L.burst(ctx,960,420,'#FF6A1A','#FF8240',20,t*.25);const s=sh(t,[[31.5,.4,14],[31.57,.3,10]]);
  const v=Math.floor(31000000*E.out(seg(t,30.46,31.5)));const str=v.toLocaleString('en-US');
  ctx.save();ctx.translate(s[0],s[1]);
  const ks=t<31.5?1+.03*Math.sin(t*60):slam(t,31.5,.12);
  L.imp(ctx,str+(t>=31.5?'+':''),960,400,230,{fill:'#fff',sc:ks*pop(t,30.16,.2)});
  L.imp(ctx,'WORKOUTS',960,640,130,{fill:'#FFE14D',sc:slam(t,31.57)});
  const up=E.back(seg(t,30.16,30.5));const p=Object.assign({},L.DEF,{x:1600,y:lerp(1500,1160,up),s:1.25,pup:.4,mouth:'open',mo:1,brow:1,eyeL:1.2,eyeR:1.2,wL:1,wR:1,tL:[1480,800],tR:[1720,800],seed:12,hx:H.noise(t*30,3)*3});
  p.tL=[1480,p.y-360];p.tR=[1720,p.y-360];L.cave(ctx,p,t);
  ctx.restore();};

// ================= SHOT 9c: the graph cliff =================
const GX=d=>240+(d-1)/30*1440;const GY=d=>d<=11?400+22*Math.sin(d*1.7)+14*Math.sin(d*.6):690+18*Math.sin(d*1.3)-(d-12)*2;
const GPTS=(()=>{const p=[];for(let d=1;d<=11;d++)p.push([GX(d),GY(d)]);p.push([GX(11)+10,GY(12)]);for(let d=12;d<=31;d++)p.push([GX(d),GY(d)]);return p;})();
const lineY=x=>{for(let i=0;i<10;i++){const a=GPTS[i],b=GPTS[i+1];if(x<=b[0])return lerp(a[1],b[1],clamp((x-a[0])/(b[0]-a[0])));}return GPTS[10][1];};
S.s9c=(ctx,t)=>{L.bg(ctx,'#FFFFFF');const xc=GX(11);
  let px;if(t<34.75)px=lerp(300,xc-14,seg(t,32.5,34.75));else px=lerp(xc-14,xc+46,E.out(seg(t,34.75,34.98)));
  let py=lineY(Math.min(px,xc));if(t>35.55){const u=t-35.55;py+=.5*4600*u*u;}
  const hang=t>=35.12&&t<35.52;if(hang)L.setBoil(35.12);
  let fx=960,fy=540,z=1.0;if(hang){fx=px+20;fy=py-250;z=2.3+.15*seg(t,35.12,35.52);}
  const s=sh(t,[[34.79,.25,8]]);ctx.save();L.cam(ctx,fx+s[0],fy+s[1],z);
  ctx.strokeStyle='#EEF2F6';ctx.lineWidth=3;for(let x=240;x<=1700;x+=96){ctx.beginPath();ctx.moveTo(x,230);ctx.lineTo(x,860);ctx.stroke();}
  L.line(ctx,[[220,230],[220,860],[1730,860]],{lw:11});
  txt(ctx,'JANUARY',975,935,80,INK);txt(ctx,'ACTIVITY',130,545,72,INK,{rot:-Math.PI/2});
  const r1=lerp(240,xc+1,E.out(seg(t,32.45,33.5))),r2=t<34.79?xc+1:lerp(xc+1,1730,E.out(seg(t,34.79,35.3)));
  ctx.save();ctx.beginPath();ctx.rect(0,0,r2,1080);ctx.clip();if(r1<xc){ctx.beginPath();ctx.rect(0,0,r1,1080);ctx.clip();}
  ctx.fillStyle='#FFE6D6';ctx.beginPath();ctx.moveTo(GPTS[0][0],860);for(const q of GPTS)ctx.lineTo(q[0],q[1]);ctx.lineTo(1680,860);ctx.closePath();ctx.fill();
  const sd=L.sc++;L.line(ctx,GPTS,{lw:30,seed:sd,raw:true,sharp:true});L.line(ctx,GPTS,{lw:16,ink:'#FF5A1F',seed:sd,raw:true,sharp:true});ctx.restore();
  const ak=pop(t,34.85);if(ak>0){ctx.save();ctx.translate(xc+70,560+Math.sin(t*12)*8);ctx.scale(ak,ak);L.shp(ctx,[[-22,-80],[22,-80],[22,-10],[50,-10],[0,50],[-50,-10],[-22,-10]],{fill:'#E3262B',sharp:true,raw:true});ctx.restore();}
  const walking=t<34.98;const ph=(t-32.5)*Math.PI*2*1.5;
  let p=Object.assign({},L.DEF,{x:px,y:py,s:.75,face:.6,lx:.8,mouth:'smile',brow:-.2,seed:13},walking&&t>32.5?L.walk(ph):{});
  if(!walking){p.legL=[.25,.3];p.legR=[.1,.4];p.armL=[.6,.3];p.armR=[.6,.3];
    if(t<35.15){p.ly=1;p.lx=.3;p.mouth='flat';p.brow=.6;}else{p.face=0;p.lx=0;p.ly=0;p.lid=.5;p.mouth='flat';p.brow=.1;p.sweat=1;p.noBlink=1;}
    if(t>35.55){p.armL=[2.7,.2];p.armR=[2.7,.2];p.mouth='open';p.mo=.9;p.pup=.4;p.lid=0;p.brow=1;p.sweat=0;p.legL=[.4,.6];p.legR=[.3,.7];}}
  L.cave(ctx,p,t);ctx.restore();L.setBoil(t);};

// ================= SHOT 10: QUITTER'S DAY =================
S.s10=(ctx,t)=>{L.burst(ctx,960,700,'#E3262B','#FF4B3E',16,t*.3);const s=sh(t,[[36.55,.45,22],[37.14,.45,20],[37.68,.3,12]]);
  ctx.save();ctx.translate(s[0],s[1]);
  const land=36.55;const fy=t<land?lerp(-450,1000,E.in(seg(t,36.3,land))):1000;
  let sq=1;if(t>=land)sq=lerp(.45,.82,E.back(seg(t,land,land+.35)));
  const p=Object.assign({},L.DEF,{x:960,y:fy,s:1.1,sq,seed:14});
  if(t<land){Object.assign(p,{armL:[2.8,.2],armR:[2.8,.2],mouth:'open',mo:1,pup:.4,brow:1,legL:[.4,.5],legR:[.3,.6]});}
  else{Object.assign(p,{armL:[1.65,.2],armR:[1.65,.2],legL:[.55,.1],legR:[.55,.1],mouth:'wavy',cross:1,brow:.8,lid:.15,ht:Math.sin(t*5)*.06});}
  if(t>=land){const u=t-land;for(const m of[-1,1])for(let i=0;i<3;i++){ctx.globalAlpha=clamp(1-u*1.6);L.ell(ctx,960+m*(160+u*500+i*60),990-i*20-u*60,40+u*40,26+u*20,{fill:'#fff',lw:7});}ctx.globalAlpha=1;}
  const J=L.cave(ctx,p,t);
  if(t>=land){const hx=960,hy=fy+(J.head[1])*1.1*sq;for(let i=0;i<3;i++){const a=t*6+i*2.1;L.star(ctx,hx+Math.cos(a)*150,hy-90+Math.sin(a)*34,26,10,5,{fill:'#FFE14D',lw:6});}}
  ctx.restore();
  L.imp(ctx,"QUITTER'S",960,215,235,{fill:'#FFE14D',sc:slam(t,37.14)});L.imp(ctx,'DAY',960,440,235,{fill:'#fff',sc:slam(t,37.68)});};

// ================= SHOT 11: mid-January, every year =================
const YF=[41.15,41.47,41.85,42.2];
function calFace(ctx,year,circ){tablet(ctx,780,190,920,800);txt(ctx,String(year),1240,262,96,'#4F4840');txt(ctx,'JANUARY',1240,345,62,'#6E675E');
  let d=1;for(let r=0;r<5;r++)for(let c=0;c<7;c++){const i=r*7+c;if(i<2||d>31)continue;txt(ctx,String(d),830+c*126+48,420+r*112+40,48,'#5D564D');d++;}
  if(circ>0){const pts=[];const n=40;const m=Math.ceil(n*circ);for(let i=0;i<=m;i++){const a=-Math.PI*.95+i/n*Math.PI*2.1;pts.push([1240+Math.cos(a)*470,420+2*112+40+Math.sin(a)*72]);}
    if(pts.length>1){const sd=L.sc++;L.line(ctx,pts,{lw:30,seed:sd,raw:true});L.line(ctx,pts,{lw:17,ink:'#E3262B',seed:sd,raw:true});}}}
const K11=[[38.37,{x:470,y:960,s:1.2,face:.5,lx:.8,ly:-.3,mouth:'o',brow:.5,armR:[.5,.4],armL:[.3,.2],seed:15}],
 [39.85,{}],[40.1,{wR:1,tR:[650,650],brow:-.4,mouth:'smirk',ly:0,lx:.9},'back'],
 [41.15,{}],[41.3,{lid:.2,mouth:'flat',brow:0,face:.3,lx:.4},'out'],
 [41.47,{}],[41.6,{lid:.4,face:.1,lx:0},'out'],[41.85,{}],[42.0,{lid:.58,face:0,lx:0,ly:0,brow:-.15},'out'],[42.9,{}]];
S.s11=(ctx,t)=>{L.bg(ctx,'#FFFFFF');ctx.save();L.cam(ctx,960,560,1.0+.05*seg(t,38.37,42.82));L.floor(ctx,960,'#EFE6D2');
  let n=0;for(const f of YF)if(t>=f)n++;const circ=n>0?1:seg(t,39.93,40.4);
  calFace(ctx,2019+n,circ);
  if(n>0){const k=seg(t,YF[n-1],YF[n-1]+.16);if(k<1){ctx.save();ctx.translate(0,190);ctx.scale(1,1-E.in(k));ctx.translate(0,-190);calFace(ctx,2018+n,1);ctx.restore();}}
  const p=P(t,K11);for(const f of YF){const k=seg(t,f,f+.2);if(k>0&&k<1)p.tR=[p.tR[0]+Math.sin(k*Math.PI)*30,p.tR[1]];}
  p.propR=club;L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'MID-JANUARY',960,92,120,{fill:'#E3262B',sc:pop(t,40.57)});};

// ================= SHOT 12: confused =================
S.s12=(ctx,t)=>{L.bg(ctx,'#EEE6FF');const pk=L.punch(t,43.91);const z=1+.65*pk;const s=sh(t,[[43.91,.3,10]]);
  ctx.save();L.cam(ctx,960+s[0],lerp(540,470,pk)+s[1],z);L.floor(ctx,960,'#D9CCF5');
  const p=Object.assign({},L.DEF,{x:960,y:960,s:1.35,mouth:'wavy',brow:.6,browT:.8,eyeL:1.18,eyeR:.85,ly:-.5,lx:.3,wR:1,tR:[1108+Math.sin(t*26)*8,520+Math.cos(t*26)*7],armL:[.3,.2],seed:16,ht:-.08+Math.sin(t*1.5)*.03});
  if(t>43.91){p.cross=1;p.mouth='o';p.ly=0;p.lx=0;p.ht=-.12;}
  L.cave(ctx,p,t);ctx.restore();
  L.imp(ctx,'?',1420,300,280,{fill:'#FFE14D',rot:.2,sc:pop(t,42.99)});L.imp(ctx,'?',520,330,210,{fill:'#B596FF',rot:-.25,sc:pop(t,43.42)});L.imp(ctx,'?',1560,640,170,{fill:'#fff',rot:.1,sc:pop(t,43.91)});};

// ================= SHOT 13: start strong, quit on schedule =================
const K13=[[44.9,{x:960,y:965,s:1.25,mouth:'smile',brow:-.2,armL:[.3,.2],armR:[.3,.2],seed:17}],
 [45.35,{sq:.9,armL:[.6,.5],armR:[.6,.5]}],
 [45.6,{sq:1,armL:[1.55,1.65],armR:[1.55,1.65],mouth:'grin',brow:-.9,armW:1.25},'back'],
 [46.0,{}],[46.25,{armW:2.0,sparkle:1},'elastic'],
 [46.95,{}],[47.4,{armW:.65,armL:[.12,.1],armR:[.12,.1],sq:.86,ht:.2,lid:.55,mouth:'frown',brow:.9,sparkle:0,ly:.4},'out'],
 [48.4,{}],[48.7,{ly:0,lx:0,ht:.05,mouth:'flat'}],[49.8,{}]];
function flapBoard(ctx,t){L.rect(ctx,460,60,1000,250,{fill:'#1E1E1E',lw:10,maxL:60});
  const q=t>=46.99;const w=q?'QUIT':'START';const col=q?'#FF4B3E':'#7BE04A';const n=5;
  for(let i=0;i<n;i++){const cx=560+i*200,cy=185;const ch=w[i]||'';const fk=seg(t,46.99+i*.05,46.99+i*.05+.1);
    L.rect(ctx,cx-80,cy-100,160,200,{fill:'#333',lw:7});ctx.save();ctx.translate(cx,cy);ctx.scale(1,q?(fk<1?Math.abs(Math.cos(fk*Math.PI)):1):1);txt(ctx,(q&&fk<.5)?'START'[i]:ch,0,6,165,(q&&fk<.5)?'#7BE04A':col);ctx.restore();
    ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(cx-80,cy);ctx.lineTo(cx+80,cy);ctx.stroke();}}
S.s13=(ctx,t)=>{L.bg(ctx,'#FFFFFF');const s=sh(t,[[46.25,.3,8],[46.99,.3,8]]);ctx.save();L.cam(ctx,960+s[0],540+s[1],1.0+.04*seg(t,44.9,49.7));
  L.floor(ctx,965,'#EAEAEA');L.line(ctx,[[560,310],[560,965]],{lw:14});L.line(ctx,[[1360,310],[1360,965]],{lw:14});flapBoard(ctx,t);
  const p=P(t,K13);L.cave(ctx,p,t);
  if(t>46.99&&t<47.6){const u=t-46.99;for(const m of[-1,1])for(let i=0;i<3;i++){ctx.globalAlpha=1-u/.6;L.ell(ctx,960+m*(200+u*300+i*30),640-i*30-u*80,18+u*30,12+u*20,{fill:'#fff',lw:5});}ctx.globalAlpha=1;}
  ctx.restore();L.stamp(ctx,'ON TIME',1380,330,90,t-47.86,{col:'#2EAD4B',box:'#fff',rot:-.1});};

// ================= SHOT 14: not lazy =================
S.s14=(ctx,t)=>{L.bg(ctx,'#FFFFFF');const s=sh(t,[[50.89,.4,18],[51.15,.2,8],[51.27,.2,8]]);ctx.save();L.cam(ctx,960+s[0],560+s[1],1.04+.06*seg(t,49.7,51.5));
  L.floor(ctx,900,'#F1E7D6');
  const wake=tw(t,51.0,51.12,'out');const yw=Math.max(0,Math.sin((t-49.75)*3.2));
  const p=Object.assign({},L.DEF,{x:1400,y:800,s:1.7,rot:-1.5,lid:lerp(.62,0,wake),mouth:wake>.5?'grit':(t<50.75?'yawn':'flat'),mo:yw,brow:lerp(.1,-1,wake),pup:lerp(1,.7,wake),
    armR:[.9+Math.sin(t*9)*.25*(1-wake),1.2],armL:[.2,.3],legL:[.3,.2],legR:[.05,.1],seed:18,noBlink:wake>0?1:0,lx:wake*.6});
  L.cave(ctx,p,t);ctx.restore();
  L.stamp(ctx,'LAZY',980,250,220,t-50.89,{rot:-.12});
  const x1=seg(t,51.12,51.22),x2=seg(t,51.24,51.34);const C=[980,250];
  for(const [k,a,b] of[[x1,[C[0]-260,C[1]-170],[C[0]+260,C[1]+170]],[x2,[C[0]+260,C[1]-170],[C[0]-260,C[1]+170]]]){if(k<=0)continue;const e=[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];L.line(ctx,[a,e],{lw:48});}};

// ================= SHOT 15: two forces + big brain =================
function tugU(t){const K=[[54.3,0],[54.9,-.2],[55.18,-1],[55.6,-.6],[56.0,-.8],[56.6,0],[56.97,1],[57.3,.7],[57.84,.85],[58.3,0]];
  if(t<=K[0][0])return 0;for(let i=0;i<K.length-1;i++)if(t<K[i+1][0]){const f=seg(t,K[i][0],K[i+1][0]);const e=(K[i+1][1]===-1||K[i+1][1]===1)?E.back(f):E.inOut(f);return lerp(K[i][1],K[i+1][1],e);}return 0;}
S.s15=(ctx,t)=>{L.bg(ctx,'#FFF8E8');
  let z=1.0,fx=960,fy=540;if(t<52.49){z=1.65;fy=420;}else if(t<53.1){const k=E.out(seg(t,52.49,53.05));z=lerp(1.65,1.0,k);fy=lerp(420,540,k);}
  if(t>58.4&&t<60.4){const k=E.out(seg(t,58.5,58.7));z=1+.18*k;fy=540-30*k;}
  const s=sh(t,[[55.18,.3,12],[56.97,.3,12],[60.2,.2,10]]);
  ctx.save();L.cam(ctx,fx+s[0],fy+s[1],z);L.floor(ctx,940,'#F2E2C0');
  const big=tw(t,58.56,58.95,'elastic');
  if(big>0){ctx.save();ctx.globalAlpha=clamp(big);const g=ctx.createRadialGradient(960,430,20,960,430,520);g.addColorStop(0,'rgba(160,120,255,0.9)');g.addColorStop(.6,'rgba(90,200,255,0.4)');g.addColorStop(1,'rgba(90,200,255,0)');ctx.fillStyle=g;ctx.fillRect(300,-200,1320,1100);
    ctx.translate(960,430);ctx.rotate(t*.5);for(let i=0;i<16;i++){ctx.rotate(Math.PI/8);L.line(ctx,[[0,-230],[0,-330-((i%2)*60)]],{lw:10,ink:'#fff'});}ctx.restore();}
  const u=tugU(t);const pulling=Math.abs(u)>.25;
  const p=Object.assign({},L.DEF,{x:960+u*80,y:940,s:1.2,seed:19,lean:u*.33,mouth:'smile',brow:.2,armL:[.3,.2],armR:[.3,.2]});
  p.open=t<53.7?tw(t,51.95,52.3,'back'):1-tw(t,53.7,53.95,'out');
  if(t<52.6){p.ly=-1;p.lx=0;p.brow=1;p.mouth='o';p.pup=.8;}
  else if(t<54.1){p.lx=Math.sin(t*3)*.9;p.brow=.6;p.mouth='o';}
  if(pulling){p.mouth='grit';p.lid=.45;p.sweat=1;p.brow=-.6;p.lx=u<0?-.9:.9;p.face=u<0?-.3:.3;p.legL=[.25-u*.2,.1];p.legR=[.25+u*.2,.1];}
  if(t>58.3){p.hs=1+.35*big;p.sparkle=big;p.mouth='smirk';p.brow=-.3;p.lid=.25;p.lx=0;p.ly=-.2;p.glow=0;}
  if(t>59.92){p.shades=1;p.shY=-430*(1-tw(t,59.92,60.15,'bounce'));}
  // forces
  const homeS=[420+u*70,940],homeQ=[1500+u*70,940];const head=[960,940-345*1.2];
  const showF=t>=52.73;const fS=homeS.slice(),fQ=homeQ.slice();let sS=1.3,sQ=1.3;
  if(t<53.3){const k=seg(t,52.73,53.3);fS[0]=lerp(head[0],homeS[0],k);fS[1]=lerp(head[1]-60,homeS[1],k)-380*Math.sin(Math.PI*k);sS=lerp(.3,1.3,k);}
  if(t<53.45){const k=seg(t,52.88,53.45);fQ[0]=lerp(head[0],homeQ[0],k);fQ[1]=lerp(head[1]-60,homeQ[1],k)-300*Math.sin(Math.PI*k);sQ=lerp(.3,1.3,k);}
  const yank=t>60.15?E.out(seg(t,60.15,60.35)):0;fS[0]+=yank*160;fQ[0]-=yank*160;
  const ropes=t>=54.04;
  const shL=[p.x-64*1.2,940-240*1.2],shR=[p.x+64*1.2,940-240*1.2];
  const dir=(a,b)=>{const d=[b[0]-a[0],b[1]-a[1]];const l=Math.hypot(d[0],d[1]);return[d[0]/l,d[1]/l];};
  if(ropes){const dS=dir(shL,[fS[0]+60,fS[1]-120]),dQ=dir(shR,[fQ[0]-70,fQ[1]-90]);p.wL=1;p.wR=1;p.tL=[shL[0]+dS[0]*150,shL[1]+dS[1]*150];p.tR=[shR[0]+dQ[0]*150,shR[1]+dQ[1]*150];}
  let hS=null,hQ=null;
    if(showF){const lookS=t>58.3?1:(u<-.25?-1:1),lookQ=t>58.3?-1:(u>.25?1:-1);
    hS=L.force(ctx,'S',fS[0],fS[1],sS,{lean:ropes?-.12+Math.min(0,u)*.35:0,armSide:1,target:ropes?p.tL:null,legs:t*14*(u<-.25?1:0),lx:lookS,mouth:t>58.3?'o':'grin',sq:1+.05*Math.sin(t*9)},t);
    hQ=L.force(ctx,'Q',fQ[0],fQ[1],sQ,{lean:ropes?.12+Math.max(0,u)*.35:0,armSide:-1,target:ropes?p.tR:null,lx:lookQ,mouth:t>58.3?'o':'flat'},t);}
  const J=L.cave(ctx,p,t);
  if(ropes&&hS){const k=E.out(seg(t,54.04,54.3));const hl=L.handWorld(p,t,'L'),hr=L.handWorld(p,t,'R');
    const sag=pulling?6:40;L.rope(ctx,hS,[lerp(hS[0],hl[0],k),lerp(hS[1],hl[1],k)],sag);L.rope(ctx,hQ,[lerp(hQ[0],hr[0],k),lerp(hQ[1],hr[1],k)],sag);}
  ctx.restore();
  if(showF&&t<58.3){L.imp(ctx,'START',fS[0],500,120,{fill:'#7BE04A',sc:pop(t,53.3)});L.imp(ctx,'QUIT',fQ[0],540,120,{fill:'#B596FF',sc:pop(t,53.45)});}
  L.imp(ctx,'2 FORCES',960,110,120,{fill:'#fff',sc:pop(t,52.49)*(1-seg(t,54.0,54.15))});
  L.cap(ctx,'caveman big brain',960,108,84,{sc:pop(t,58.56)});};

// ================= SHOT 16: chariot =================
S.s16=(ctx,t)=>{L.burst(ctx,900,600,'#FFD84D','#FFE57A',18,-t*.4);speedLines(ctx,t,'rgba(255,255,255,0.8)',18,3200);
  const s=[Math.sin(t*23)*3,Math.abs(Math.sin(t*11))*-6];ctx.save();L.cam(ctx,960+s[0],540+s[1],1.0);
  L.floor(ctx,930,'#E9B949');for(let i=0;i<8;i++){const x=((i*300-t*3000)%2400+2400)%2400-200;L.line(ctx,[[x,990],[x+140,990]],{lw:9});}
  // forces running
  const sp=t*14;const cav=[620,700];
  const hS=L.force(ctx,'S',1230,930+Math.abs(Math.sin(sp))*-14,.95,{legs:sp,lean:.15,armSide:-1,target:[800,600],lx:1,mouth:'grin'},t);
  const hQ=L.force(ctx,'Q',1560,935+Math.abs(Math.sin(sp+1))*-10,.95,{legs:sp+1,lean:.12,armSide:-1,target:[800,600],lx:1,mouth:'o'},t);
  // wheel cart
  const wx=620,wy=860;ctx.save();ctx.translate(wx,wy);ctx.rotate(t*9);L.ell(ctx,0,0,105,105,{fill:'#9A958C',lw:10});L.ell(ctx,0,0,26,26,{fill:'#5D564D',lw:7});for(let i=0;i<3;i++){ctx.rotate(Math.PI*2/3);L.line(ctx,[[0,34],[0,92]],{lw:7});}ctx.restore();
  L.rect(ctx,470,700,300,46,{fill:'#9B5B2A',lw:9});
  const p=Object.assign({},L.DEF,{x:620,y:705+Math.abs(Math.sin(t*11))*-6,s:1.05,face:.55,lx:.8,shades:1,mouth:'grin',brow:-.5,lean:.08,wL:1,wR:1,tL:[700,560],tR:[740,580],legL:[.3,0],legR:[.3,0],seed:20,band:0});
  L.cave(ctx,p,t);
  const hl=L.handWorld(p,t,'L'),hr=L.handWorld(p,t,'R');L.rope(ctx,hl,hS,10);L.rope(ctx,hr,hQ,14);
  ctx.restore();L.imp(ctx,'ADVANTAGE',960,120,150,{fill:'#7BE04A',sc:slam(t,60.85)});};

// ================= SHOT 17: force #1 START =================
S.s17=(ctx,t)=>{L.burst(ctx,1060,620,'#E4FFD2','#CDF5B4',20,t*.3);const k=E.inOut(seg(t,62.33,65.4));const z=1+.28*k;
  const s=sh(t,[[62.63,.3,12],[64.25,.3,10]]);ctx.save();L.cam(ctx,lerp(960,1000,k)+s[0],lerp(540,600,k)+s[1],z);
  L.floor(ctx,950,'#BFE8A3');
  // QUIT napping at the edge
  L.force(ctx,'Q',1780,950,.8,{armSide:-1,lx:-.6,mouth:'flat'},t);
  const jmp=tw(t,64.25,64.45,'out')-tw(t,64.6,64.85,'in');const b=Math.abs(Math.sin(t*7.5));
  L.force(ctx,'S',1080,950-b*40-jmp*120,1.75,{sq:1+(b<.25?-.1:.04),armSide:-1,wave:true,lx:-.5,mouth:'grin'},t);
  const p=Object.assign({},L.DEF,{x:470,y:955,s:1.15,face:.45,lx:.85,mouth:'grin',brow:-.6,wR:1,tR:[680,640],armL:[.4,.3],seed:21,sparkle:t>64.25?1:0});
  p.tR=[690,630+Math.sin(t*6)*6];L.cave(ctx,p,t);ctx.restore();
  L.cap(ctx,'FORCE #1',960,100,76,{sc:pop(t,63.32),rot:-.03});L.imp(ctx,'START',1080,320,230,{fill:'#7BE04A',sc:slam(t,62.63)});};

// ================= THUMB =================
S.thumb=(ctx)=>{L.setBoil(3);L.burst(ctx,640,560,'#FFD60A','#FFE347',18,.1);
  // couch behind
  L.rect(ctx,-100,700,1500,500,{fill:'#7E7A93',maxL:80});
  const p=Object.assign({},L.DEF,{x:620,y:1420,s:2.55,lid:.56,pup:.75,mouth:'flat',glow:.8,tired:1,brow:.15,ly:.12,lx:.1,face:.1,noBlink:1,wR:1,tR:[900,1010],armL:[.3,.2],seed:22,ht:.05});
  p.propR=(c,PP,tt,a)=>{c.rotate(-a);c.translate(0,-50);phoneBack(c,64,112);};
  L.cave(ctx,p,0);
  // crumpled banner
  ctx.save();ctx.translate(1170,960);ctx.rotate(-.35);L.rect(ctx,-200,-50,400,100,{fill:'#FFF6DC',lw:8});txt(ctx,'NEW ME',0,4,74,INK);L.line(ctx,[[-200,-50],[200,50]],{lw:14,ink:'#E3262B'});ctx.restore();
  L.imp(ctx,'WHY',1490,190,220,{fill:'#fff'});L.imp(ctx,'CAVEMAN',1490,420,200,{fill:'#fff'});L.imp(ctx,'QUIT',1490,700,330,{fill:'#FF2D2D'});};

S.list=[[0,'s0'],[3.0,'s1'],[5.85,'s2'],[8.35,'s3'],[9.65,'s4'],[13.0,'s5'],[15.82,'s6a'],[16.9,'s6b'],[18.22,'s6c'],[20.36,'s7a'],[21.9,'s7b'],[26.4,'s8'],[27.92,'s9a'],[30.14,'s9b'],[32.43,'s9c'],[36.3,'s10'],[38.37,'s11'],[42.82,'s12'],[44.9,'s13'],[49.71,'s14'],[51.5,'s15'],[60.4,'s16'],[62.33,'s17']];
})();
