// GRAFFITI WALL: scenes, camera, lighting, thumbnail
(function(){
const H=window.H,GF=window.GF,C=GF.C,INK=GF.INK,E=GF.EX;
const PI=Math.PI,TAU=PI*2;
const tw=H.tw,seg=H.seg,lerp=H.lerp,clamp=H.clamp,ease=H.ease;
const W=(i,w)=>H.wordAt(i,w);
const B=n=>GF.B[n];
const step=(t,f=12)=>Math.floor(t*f+1e-6)/f;

// ---------------- world layout ----------------
const X={s0:0,s1:2200,s2:4400,s3:6500,s4:8800,s5:11000,s6:13300,s6c:16900,s7:20000,s9:24400,s10:32000,s11:34100,s12:38800,s13:41000,s14:43300,s15:45700};
const SEGS=[
  {x0:-4000,x1:1100,mat:'brick'},{x0:1100,x1:3300,mat:'concrete'},{x0:3300,x1:5450,mat:'shutter'},{x0:5450,x1:7650,mat:'concrete'},
  {x0:7650,x1:9900,mat:'brick',top:300},{x0:9900,x1:12100,mat:'shutter'},{x0:12100,x1:15200,mat:'concrete'},{x0:15200,x1:18300,mat:'brick'},
  {x0:18300,x1:22400,mat:'shutter'},{x0:22400,x1:30700,mat:'concrete'},{x0:30700,x1:33300,mat:'brick'},{x0:33300,x1:37700,mat:'concrete'},
  {x0:37700,x1:39900,mat:'shutter'},{x0:39900,x1:42150,mat:'brick'},{x0:42150,x1:44500,mat:'concrete'},{x0:44500,x1:52000,mat:'brick'}];
const matAt=x=>{for(const s of SEGS)if(x>=s.x0&&x<s.x1)return s.mat;return 'concrete';};
const POSTS=[1100,3300,5450,7650,9900,12100,18300,22400,30700,37700,39900,42150,44500];

// ---------------- camera ----------------
const CK=[
  [0,{x:X.s0-60,y:540,z:1.07}],[2.86,{x:X.s0+40,y:540,z:1.13},'inOut'],
  [3.16,{x:X.s1+40,y:540,z:1.0},'inOut'],[4.7,{x:X.s1+80,y:530,z:1.04},'inOut'],[5.6,{x:X.s1+120,y:520,z:1.0},'inOut'],
  [5.95,{x:X.s2,y:540,z:1.02},'inOut'],[8.05,{x:X.s2+70,y:540,z:1.08},'inOut'],
  [8.38,{x:X.s3+30,y:540,z:1.06},'inOut'],[8.85,{x:X.s3+40,y:540,z:1.16},'out'],[9.5,{x:X.s3+40,y:540,z:1.12},'inOut'],
  [9.78,{x:X.s4,y:500,z:1.0},'inOut'],[11.55,{x:X.s4+40,y:510,z:1.06},'inOut'],[11.75,{x:X.s4+90,y:520,z:1.14},'out'],[12.8,{x:X.s4+120,y:500,z:1.08},'inOut'],
  [13.12,{x:X.s5,y:540,z:1.0},'inOut'],[15.55,{x:X.s5+90,y:540,z:1.06},'inOut'],
  [15.88,{x:X.s6+20,y:540,z:1.0},'inOut'],[16.6,{x:X.s6+60,y:540,z:1.0},'inOut'],
  [19.0,{x:16450,y:540,z:1.0},'lin'],[19.3,{x:X.s6c-40,y:520,z:.92},'out'],[20.35,{x:X.s6c-40,y:520,z:.94},'inOut'],
  [22.3,{x:X.s6c+40,y:500,z:1.0},'inOut'],[22.62,{x:X.s7,y:540,z:1.0},'inOut'],[26.3,{x:X.s7+60,y:540,z:1.08},'inOut'],
  [26.95,{x:X.s7,y:470,z:.45},'out'],[27.62,{x:X.s7,y:470,z:.43},'lin'],
  [28.0,{x:X.s9,y:540,z:1.0},'inOut'],[31.5,{x:X.s9+60,y:540,z:1.04},'inOut'],
];
const CK2=[
  [35.5,{x:29120,y:600,z:1.0}],[36.15,{x:29120,y:640,z:1.12},'inOut'],
  [36.42,{x:X.s10+60,y:520,z:.95},'inOut'],[37.12,{x:X.s10+60,y:520,z:.97},'inOut'],[38.25,{x:X.s10+60,y:520,z:1.0},'inOut'],
  [38.55,{x:X.s11,y:540,z:1.0},'inOut'],[40.25,{x:X.s11+60,y:540,z:1.0},'inOut'],
  [42.0,{x:36650,y:540,z:1.0},'inOut'],[42.4,{x:36700,y:540,z:1.0},'inOut'],
  [42.75,{x:X.s12,y:540,z:1.0},'inOut'],[44.55,{x:X.s12+40,y:540,z:1.08},'inOut'],
  [44.9,{x:X.s13,y:540,z:1.0},'inOut'],[46.9,{x:X.s13+40,y:540,z:1.02},'inOut'],[49.4,{x:X.s13+80,y:540,z:1.08},'inOut'],
  [49.72,{x:X.s14,y:540,z:1.0},'inOut'],[51.42,{x:X.s14+40,y:540,z:1.06},'inOut'],
  [51.7,{x:X.s15,y:540,z:1.0},'inOut'],[54.0,{x:X.s15,y:520,z:1.0},'inOut'],[57.8,{x:X.s15,y:540,z:.98},'inOut'],
  [61.5,{x:X.s15,y:540,z:1.0},'inOut'],[64.7,{x:X.s15-430,y:470,z:1.5},'inOut'],[65.4,{x:X.s15-440,y:468,z:1.52},'lin'],
];
const camTr=(()=>{const f=k=>{const o=[];let cur={};for(const q of k){cur={...cur,...q[1]};o.push([q[0],{...cur},q[2]||'inOut']);}return o;};return[f(CK),f(CK2)];})();
const atK=(tr,t)=>{if(t<=tr[0][0])return{...tr[0][1]};for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<b[0]){const e=ease[b[2]](seg(t,a[0],b[0]));return{x:lerp(a[1].x,b[1].x,e),y:lerp(a[1].y,b[1].y,e),z:lerp(a[1].z,b[1].z,e)};}}return{...tr[tr.length-1][1]};};
// chart line
const CH0=25500,CHD=29000,CH1=29900;
const lineY=x=>x<CHD?430+38*Math.sin(x*.0042)+18*Math.sin(x*.0117+1):(x<CHD+60?430+(x-CHD)/60*(830-430)+38*Math.sin(CHD*.0042)*(1-(x-CHD)/60):830+14*Math.sin(x*.01));
const headX=t=>t<31.6?CH0:t<34.75?lerp(CH0,CHD,seg(t,31.6,34.75)):t<34.95?lerp(CHD,CHD+60,seg(t,34.75,34.95)):lerp(CHD+60,CH1,ease.out(seg(t,34.95,35.6)));
const SHK=[];
const charX6=t=>X.s6-330+Math.max(0,(t-16.75))*1450+Math.max(0,Math.min(t,16.75)-16.65)*700;
const charX11=t=>t<40.3?X.s11-330:t<41.98?lerp(X.s11-330,36400,seg(t,40.3,41.98)):36400;
const FOLLOW=[[16.55,17.1,18.88,19.3,t=>charX6(Math.min(t,18.85))+330],[40.15,40.6,41.95,42.3,t=>charX11(t)+250]];
function camAt(t){
  let c;
  if(t<31.5)c=atK(camTr[0],t);
  else if(t<35.5){const a=atK(camTr[0],31.5);const tx=Math.min(29120,headX(t)-120);const k=tw(t,31.5,32.4);c={x:lerp(a.x,Math.max(a.x,tx),k),y:lerp(540,600,tw(t,34.6,35.3)),z:lerp(a.z,1,k)};}
  else c=atK(camTr[1],t);
  for(const f of FOLLOW){const w=tw(t,f[0],f[1])*(1-tw(t,f[2],f[3]));if(w>0)c.x=lerp(c.x,f[4](t),w);}
  let sx=0,sy=0;for(const[h,d,a] of SHK){const s=H.shake(t,h,d,a);sx+=s[0];sy+=s[1];}
  return{x:c.x,y:c.y,z:c.z,sx,sy};
}

// ---------------- lighting timeline ----------------
const NIGHT=[66,74,138],DEEP=[38,46,98],DAWN=[238,186,170],SUN=[255,214,166],DAY=[255,255,255],GREY=[196,200,214],DUSK=[226,176,214],GOLD=[255,232,196];
const AMB=[[0,NIGHT],[5.62,NIGHT],[5.92,DAY],[9.52,DAY],[9.76,DEEP],[12.85,DEEP],[13.12,DAWN],[15.5,[255,226,206]],[15.85,SUN],[17.2,DAY],[20.4,DAY],[22.3,[226,228,236]],[22.62,GREY],[27.7,GREY],[28.0,DAY],[36.2,DAY],[36.42,DUSK],[38.25,DUSK],[38.55,DAY],[61.4,DAY],[63.5,GOLD]];
const ambAt=t=>{for(let i=0;i<AMB.length-1;i++){if(t<AMB[i+1][0]){const k=seg(t,AMB[i][0],AMB[i+1][0]);return AMB[i][1].map((v,j)=>lerp(v,AMB[i+1][1][j],k));}}return AMB[AMB.length-1][1];};

// ---------------- character poses per shot ----------------
const T=GF.track,at=GF.at;
const breathe=(P,t,a=1)=>{P.hy+=Math.sin(t*3.2)*3*a;P.sq*=1+Math.sin(t*3.2)*.008*a;return P;};
function runAlong(P,x0,cyc){P.ph=(P.x-x0)/cyc*TAU;return GF.walk(P);}

const tr0=T([[0,{x:-400,f:1,...E.determined,aF1:2.0,aF2:.85,hF:1,aB1:.55,aB2:2.1,lean:-.02,lx:.4,ly:-.2}],
  [.5,{aF1:2.55,aF2:.15,lean:-.07,hd:-.08},'back'],[1.1,{hd:.02,lean:-.03}],[1.62,{hd:-.06}],[1.85,{hd:.14,lean:.04,...E.smug,lx:.8,ly:-.1},'back'],
  [2.3,{hd:.02,lean:0}],[2.95,{aF1:2.3,lean:.06,hd:-.04,...E.grin}]]);
const tr1=T([[3.0,{x:X.s1-420,f:1,...E.determined,aF1:.45,aF2:1.9,aB1:.3,aB2:1.9,lx:.5,ly:-.8,hd:-.12}],
  [3.5,{lx:.9,ly:-.7,hd:-.16}],[3.8,{aF1:.7,aF2:1.7}],[4.05,{...E.grin,lx:-.4,ly:-.8}],
  [4.45,{hy:38,sq:.9,lean:.18,aF1:-.4,aF2:1.4,aB1:-.6,aB2:1.4,lF1:.5,lF2:-1.1,lB1:.25,lB2:-.9,...E.determined,ly:-.3,lx:.6}],
  [4.78,{hy:-150,sq:1.06,lean:-.06,aF1:2.95,aF2:.1,aB1:.9,aB2:1.9,lF1:.9,lF2:-1.7,lB1:.2,lB2:-1.4,...E.shout,ly:-.9,lx:.3},'out'],
  [5.08,{hy:20,sq:.88,lean:.05,lF1:.2,lF2:-.5,lB1:-.1,lB2:-.4},'in'],[5.35,{hy:0,sq:1,lF1:.06,lF2:-.04,lB1:-.08,lB2:-.03,...E.grin,aF1:2.6,aF2:.3},'back']]);
const tr2=T([[5.6,{x:X.s2-470,f:1,pF:'dumbbell',aF1:.15,aF2:.35,aB1:-.75,aB2:2.1,...E.determined,lean:-.04,lx:.6}]]);
function pose2(t){const P=at(tr2,t);
  const reps=[6.05,6.65,7.19,7.75];let c=0;for(const r of reps){const k=seg(t,r-.22,r+.25);if(k>0&&k<1){c=Math.sin(k*PI);}}
  P.aF2=lerp(.35,.12,ease.inOut(c));P.aF1=lerp(.15,1.45,ease.inOut(c));P.lean=-.04-c*.1;P.hd=-c*.08;
  if(c>.45){Object.assign(P,E.strain);P.sweat=t>7?1:0;}else{Object.assign(P,E.determined);}
  if(t>7.85){Object.assign(P,E.grin);P.aB1=lerp(P.aB1,2.6,tw(t,7.85,8.05,'back'));P.aB2=lerp(P.aB2,.4,tw(t,7.85,8.05));P.hB=1;}
  return breathe(P,t);}
const tr3=T([[8.2,{x:X.s3-400,f:1,...E.chew,lx:1,ly:.1,aF1:.4,aF2:.5,aB1:-.2,aB2:.4,lean:.12,hd:.1}],
  [8.62,{lean:.16,hd:.14,ms:.9,mo:.4}],
  [8.86,{...E.disgust,lean:-.14,hd:-.3,lx:-1,ly:0,aF1:1.35,aF2:1.15,hF:1,aB1:.6,aB2:1.4},'back'],
  [9.5,{lean:-.12,hd:-.26}]]);
const tr4=T([[9.5,{x:X.s4-430,f:1,fix:1,hipY:-168,legs:0,lean:-.2,hd:.32,...E.zombie,ly:.6,lx:.4,pF:'phone',aF1:.95,aF2:1.75,aB1:.75,aB2:1.9,glow:1}],
  [11.5,{hd:.34}],[11.62,{...E.shock,hd:-.05,lean:-.08,ly:0,lx:1},'out'],
  [11.95,{aF1:-.9,aF2:1.8,lean:-.24,hd:.05,...E.angry},'inOut'],
  [12.12,{aF1:2.7,aF2:.2,lean:.12,hd:-.12,pF:0,hF:1,glow:0},'out'],
  [12.45,{lean:.08,aF1:2.2}],[12.85,{lean:-.42,hd:-.1,...E.tired,lid:1,aF1:.4,aF2:.6,aB1:.3,aB2:.6},'inOut']]);
const tr5=T([[12.9,{x:X.s5-520,f:1,...E.grin,aF1:.4,aF2:2.2,aB1:-.3,aB2:2.1,lx:1,ly:-.3}]]);
function pose5(t){const P=at(tr5,t);
  P.ph=t*9;P.walk=.75;P.run=.35;GF.walk(P);P.flight=(P.flight||0)*.6;P.lean=.06;
  const ticks=[13.35,13.6,13.85,14.1,14.4,14.75,15.1];for(const k of ticks){const q=seg(t,k-.05,k+.22);if(q>0&&q<1){const s=Math.sin(q*PI);P.aF1=lerp(P.aF1,2.6,s);P.aF2=lerp(P.aF2,.3,s);P.ms=1;P.mo=.5*s;}}
  P.lx=.9;P.ly=-.4;return P;}
function pose6(t){
  if(t<16.65){const P=at(T([[15.6,{x:X.s6-330,f:1,...E.tired,lid:.9,aF1:2.7,aF2:.4,aB1:2.6,aB2:.4,lean:-.12,hd:-.2,mo:.9,ms:0,hF:1,hB:1}],
      [16.25,{lean:-.16}],[16.45,{...E.shock,lid:0,hd:.05,lean:0,aF1:2.0,aF2:.6,aB1:2.0,aB2:.6,hy:-20},'back'],[16.65,{...E.determined,aF1:.4,aF2:1.4,aB1:-.4,aB2:1.4,lean:.2,hy:10,lx:1}]]),t);return breathe(P,t);}
  if(t<18.85){const P={...GF.BASE,x:charX6(t),f:1,walk:1,run:1,...E.determined,lx:1};
    runAlong(P,0,640);
    if(t>17.2&&t<18.45){P.pF='fork';P.aF1=.85+Math.sin(t*20)*.08;P.aF2=2.05;Object.assign(P,E.chew);P.mo=.3+.3*Math.abs(Math.sin(t*14));}
    if(t>18.45){Object.assign(P,E.grin);}
    return P;}
  const xL=charX6(18.85)+70;
  const P=at(T([[18.85,{x:xL,f:1,...E.shout,hy:-160,lean:.1,aF1:2.6,aF2:.3,aB1:-1.2,aB2:.6,lF1:1.0,lF2:-1.9,lB1:-.4,lB2:-.6}],
    [19.12,{x:xL+180,hy:60,sq:.82,lean:.42,aF1:.15,aF2:-.2,aB1:-1.1,aB2:.5,lF1:1.2,lF2:-1.9,lB1:-.5,lB2:-1.6,...E.determined},'in'],
    [19.35,{hy:40,sq:.92}],
    [19.75,{hy:0,sq:1.05,lean:-.1,aF1:2.9,aF2:.1,aB1:-.6,aB2:2.2,lF1:.25,lF2:-.06,lB1:-.3,lB2:-.03,...E.grin,lx:.4,ly:-.4},'back'],
    [20.2,{sq:1,lean:-.08}],
    [20.75,{...E.worried,lx:.6,ly:-.9,hd:-.15,lean:0,aF1:1.6,aF2:.5,aB1:-.4,aB2:1.6}],
    [21.6,{...E.sad,hd:.2,lean:.14,aF1:.05,aF2:.1,aB1:-.05,aB2:.1,lx:.2,ly:.5,sq:.95}],
    [22.3,{hd:.3,lean:.2,sq:.93}]]),t);
  return breathe(P,t,.6);}
const tr7=T([[22.3,{x:X.s7-60,f:1,hy:-60,...E.sad,lean:.2,hd:.25,aF1:.3,aF2:.3,aB1:-.2,aB2:.3}],
  [22.7,{fix:1,hipY:-140,lF1:1.45,lF2:-1.45,lB1:1.35,lB2:-1.35,lean:-.22,hd:.15,sq:.9,aF1:.6,aF2:.6,aB1:-.4,aB2:1.2},'in'],
  [22.95,{sq:1.0,lean:-.18}],[23.4,{pF:'phone',aF1:.8,aF2:1.7,...E.zombie,ly:.6,lx:.3,hd:.3,glow:1}],
  [24.9,{hd:.34}],[25.05,{...E.worried,lx:1,ly:-.5,hd:-.05},'out'],[25.8,{...E.sad,lx:.6,ly:.2,hd:.2}],[26.3,{...E.zombie,ly:.6,hd:.3}]]);
function pose7(t){const P=at(tr7,t);if(t>23.4){P.aF2+=Math.sin(t*9)*.04;}return breathe(P,t,.5);}
const tr9=T([[27.7,{x:X.s9-120,f:1,...E.happy,lean:-.05,aB1:-.6,aB2:1.2,aF1:1.0,aF2:.6,hF:2,lx:.8,ly:-.5}],
  [29.1,{aF1:1.65,aF2:.3,lean:.02,...E.smug,lx:1,ly:-.6},'back'],[30.4,{...E.shock,aF1:1.9,aF2:.2,lx:1,ly:-.7,hd:-.1},'out'],[31.4,{...E.shock,ew:1.35}]]);
function pose9(t){
  if(t<31.6)return breathe(at(tr9,t),t);
  const hx=headX(t);
  if(t<34.95){const x=Math.max(25350,Math.min(CHD-30,hx-260));const P={...GF.BASE,x,f:1,s:.56,walk:1,run:.9,...E.grin,lx:1};runAlong(P,0,640*.56);P.y=lineY(x)+4;if(t>33.8)Object.assign(P,E.determined);if(x<25600){P.y=lerp(952,lineY(25600),seg(x,25350,25600));}
    if(t>34.75){Object.assign(P,E.shock);}return P;}
  const k=seg(t,34.95,35.42);
  if(k<1){const P={...GF.BASE,x:CHD-10+k*110,f:1,s:.56,...E.shock,ew:1.35,aF1:2.9,aF2:.3,aB1:2.6,aB2:.5,hF:1,hB:1,lF1:.6,lF2:-1.2,lB1:-.3,lB2:-.8,lean:-.2-k*.4,fix:1,hipY:-200};
    P.y=lineY(CHD-10)+(830-lineY(CHD-10))*ease.in(k)+4;P.rot=Math.sin(k*20)*.08-k*.4;return P;}
  const q=seg(t,35.42,35.6);
  const P={...GF.BASE,x:CHD+110,f:1,s:.56,...E.dizzy,stars:t>35.5?1:0,fix:1,hipY:-40,lF1:1.4,lF2:-.2,lB1:1.3,lB2:-.4,lean:-1.2,hd:.3,aF1:1.6,aF2:.3,aB1:-1.9,aB2:.2,hF:1,hB:1,shadowOff:1};
  P.y=834+(1-q)*-20;P.sq=1-.15*Math.sin(q*PI);return P;}
const tr10=T([[36.2,{x:X.s10-680,f:1,...E.dizzy,fix:1,hipY:-700,lF1:.4,lF2:-1.2,lB1:-.3,lB2:-.8,aF1:2.8,aF2:.3,aB1:2.6,aB2:.4,hF:1,hB:1,lean:.2,rot:.3}],
  [36.55,{hipY:-60,lF1:1.45,lF2:-.25,lB1:1.3,lB2:-.4,aF1:.8,aF2:.3,aB1:-.6,aB2:.4,lean:-.25,rot:0,sq:.8,stars:1},'in'],
  [36.75,{sq:1}],[37.1,{...E.dizzy,stars:1,hd:.2}],[37.18,{...E.shock,stars:0,hd:-.15,lx:1,ly:-.8,lean:-.32,aF1:1.6,aF2:1.4,hF:1},'out'],
  [37.9,{...E.sad,hd:.2,lx:.6,ly:-.5,lean:-.25,aF1:.7,aF2:.4}]]);
const tr11=T([[38.3,{x:X.s11-600,f:1,walk:1,run:0,...E.sad,lean:.08,hd:.2}],[39.4,{x:X.s11-330,walk:0,...E.sad,lx:.6,ly:-.7,hd:-.1},'out'],[40.0,{...E.smug,ms:-.2,lx:.8,ly:-.6}],[40.3,{lean:.12,aF1:-.3}]]);
function pose11(t){
  if(t<40.3){const P=at(tr11,t);if(P.walk>0)runAlong(P,0,340);return breathe(P,t);}
  const cal=[[40.65,34900],[41.15,35450],[41.55,36000],[41.98,36550]];
  const P={...GF.BASE,x:charX11(t),f:1,s:.9,walk:t<41.98?1:0,run:.7,...E.determined,lx:1,ly:-.6,pF:'can',canCol:C.red};
  runAlong(P,0,600*.9);
  for(const[ct] of cal){const k=seg(t,ct-.28,ct+.18);if(k>0&&k<1){const s=Math.sin(k*PI);P.flight=(P.flight||0)+s*190;P.aF1=lerp(P.aF1,2.55,Math.min(1,s*1.6));P.aF2=lerp(P.aF2,.15,Math.min(1,s*1.6));P.lF1=lerp(P.lF1,.7,s);P.lF2=lerp(P.lF2,-1.4,s);P.lB1=lerp(P.lB1,-.2,s);P.lB2=lerp(P.lB2,-1.1,s);Object.assign(P,E.grin);}}
  if(t>=41.98){P.aF1=lerp(2.5,.3,tw(t,42.05,42.35));P.aF2=.4;Object.assign(P,E.sad);P.walk=0;}
  return P;}
const tr12=T([[42.4,{x:X.s12-330,f:1,...E.confused,hd:.18,aB1:2.4,aB2:2.2,hB:0,aF1:.9,aF2:-1.1,hF:1,lean:-.04}],
  [43.05,{hd:-.14,lean:.04,aF1:.6,aF2:-1.3},'back'],[43.5,{hd:.2,lean:-.05,aF1:1.0,aF2:-1.2,...E.worried}],[43.9,{hd:-.18,lean:.05,...E.confused,lx:.8,ly:-.7}],[44.5,{hd:.1}]]);
function pose12(t){const P=at(tr12,t);P.aB2+=Math.sin(t*22)*.18;return breathe(P,t);}
const tr13=T([[44.75,{x:X.s13-700,f:1,...E.determined,lean:.55,hy:40,aF1:-.6,aF2:.9,aB1:.6,aB2:.5,lF1:.7,lF2:-1.5,lB1:-.5,lB2:-.4,lx:1}],[45.4,{hy:48,lean:.6}]]);
function pose13(t){
  if(t<45.49)return at(tr13,t);
  if(t<46.98){const x=X.s13-700+(t-45.49)*420;const P={...GF.BASE,x,f:1,walk:1,run:1,...E.shout,lx:1};runAlong(P,0,640);return P;}
  const x0=X.s13-700+(46.98-45.49)*420;
  const down=(k,P)=>Object.assign(P,{fix:1,hipY:lerp(-226,-60,ease.in(k)),rot:lerp(0,1.45,ease.in(k)),lF1:-.2,lF2:-.2,lB1:-.4,lB2:-.1,aF1:2.6,aF2:.3,aB1:2.4,aB2:.3,hF:1,hB:1});
  if(t<47.95){const k=seg(t,46.98,47.3);const P=down(k,{...GF.BASE,x:x0+40*ease.out(k),f:1,...E.shock});
    if(k>=1){Object.assign(P,E.tired,{lid:1});P.y=952+Math.sin((t-47.3)*30)*Math.max(0,1-(t-47.3)*4)*6;}return P;}
  const up=tw(t,47.95,48.4,'back');
  if(t<48.62)return{...GF.BASE,x:x0+40,f:1,...E.determined,rot:lerp(1.45,0,up),fix:1,hipY:lerp(-60,-226,up),lean:.25,aF1:lerp(2.6,-.5,up),aF2:1.2,aB1:lerp(2.4,.6,up),aB2:1.2};
  const k=seg(t,48.62,48.92);
  const P=down(k,{...GF.BASE,x:x0+40+60*ease.out(k),f:1,...(k<1?E.shock:E.tired)});P.lid=k<1?0:1;return P;}
const tr14=T([[49.45,{x:X.s14-430,f:1,...E.angry,aF1:.95,aF2:2.35,aB1:.85,aB2:2.3,lean:-.05,lx:1}],
  [49.95,{hd:-.1}],[50.1,{hd:.12}],[50.25,{hd:-.12}],[50.4,{hd:.06,...E.smug}],
  [50.6,{aF1:1.55,aF2:1.4,hF:2,lean:.04,hd:0,...E.determined},'back'],[50.95,{aF1:1.7,aF2:1.2,...E.grin,lx:.9,ly:-.3}],[51.4,{aF1:1.5}]]);
function pose14(t){const P=at(tr14,t);if(t>50.6)P.aF2+=Math.sin(t*26)*.16;return breathe(P,t);}
const tr15=T([[51.4,{x:X.s15,f:1,...E.confused,aF1:1.9,aF2:1.9,hF:2,aB1:-.2,aB2:.3,ly:-.9,lx:.2,hd:-.1}],
  [52.5,{...E.happy,ly:-.9}],[53.3,{hd:-.16}],[53.95,{aF1:.3,aF2:.4,hF:0,...E.grin}],
  [54.5,{lx:-1,ly:-.3,hd:-.05,...E.worried}],
  [55.18,{lean:-.34,x:X.s15-40,aB1:-1.55,aB2:.05,hB:0,aF1:.6,aF2:.5,...E.shock,lx:-1},'out'],
  [56.2,{lean:-.26,lx:1,ly:-.2}],
  [56.98,{lean:.34,x:X.s15+30,aF1:1.55,aF2:-.05,aB1:-1.5,aB2:.05,...E.strain},'out'],
  [57.4,{lean:-.2,x:X.s15-10},'inOut'],[57.8,{lean:.12,x:X.s15+10},'inOut'],
  [58.6,{lean:0,x:X.s15,aF1:1.62,aF2:0,aB1:-1.58,aB2:0,...E.determined,lx:.3,ly:0,lF1:.3,lF2:-.06,lB1:-.32,lB2:-.03},'back'],
  [59.9,{...E.smug}],
  [60.6,{aF1:2.4,aF2:.2,aB1:-2.4,aB2:-.2,hy:-10,...E.grin,ly:-.6},'back'],
  [61.45,{aF1:2.5,aB1:-2.5}],
  [61.8,{f:-1,aF1:1.75,aF2:.05,hF:2,aB1:-.3,aB2:.4,hB:0,...E.grin,lx:.6,ly:-.4,lean:.02,lF1:.06,lF2:-.04,lB1:-.08,lB2:-.03},'out'],
  [62.4,{lean:.08}],[63.0,{aF1:1.95,lean:.1,...E.shout},'back'],[64.0,{...E.grin}]]);
function pose15(t){const P=at(tr15,t);if(t>57&&t<57.8){P.hy=-Math.abs(Math.sin(t*9))*16;}return breathe(P,t);}

const SHOTS=[[0,3.0,t=>breathe(at(tr0,t),t)],[3.0,5.6,t=>breathe(at(tr1,t),t)],[5.6,8.2,pose2],[8.2,9.6,t=>breathe(at(tr3,t),t)],[9.6,12.95,t=>breathe(at(tr4,t),t,.6)],
  [12.95,15.72,pose5],[15.72,22.45,pose6],[22.45,27.8,pose7],[27.8,36.3,pose9],[36.3,38.4,t=>breathe(at(tr10,t),t,.4)],[38.4,42.58,pose11],
  [42.58,44.8,pose12],[44.8,49.55,pose13],[49.55,51.56,pose14],[51.56,66,pose15]];
function poseAt(t){for(const s of SHOTS)if(t>=s[0]&&t<s[1])return s[2](t);return SHOTS[SHOTS.length-1][2](t);}

// ---------------- content lists ----------------
const PC=[];const pc=o=>{PC.push(o);return o;};
const LIVE=[];const live=(x0,x1,fn,o={})=>LIVE.push({x0,x1,fn,...o});
const EMI=[];

function burst(c,t,t0,x,y,R,cols,seed){
  const k=seg(t,t0,t0+.75);if(k<=0)return;const ks=Math.floor(k*9)/9;const r=H.rng(seed);
  c.save();c.lineCap='round';
  const n=22;for(let i=0;i<n;i++){const a=i/n*TAU+r()*.12;const col=cols[i%cols.length];const r1=R*(.35+.65*ease.out(Math.min(1,ks*1.25)))*(.85+r()*.3),r0=r1*(.3+ks*.35);
    c.strokeStyle=INK;c.lineWidth=16;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke();
    c.strokeStyle=col;c.lineWidth=9;c.stroke();
    c.fillStyle=col;c.beginPath();c.arc(x+Math.cos(a)*(r1+16),y+Math.sin(a)*(r1+16),5,0,TAU);c.fill();
    if(k>=1&&i%3===0){const dl=lerp(0,30+r()*40,ease.out(seg(t,t0+.8,t0+2.5)));c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1+dl);c.stroke();}}
  if(k<.4){c.fillStyle='#fff';c.beginPath();c.arc(x,y,R*.25*(1-k/.4),0,TAU);c.fill();}
  GF.sparkle(c,x,y,22+8*Math.sin(t*9));
  c.restore();
}
function sprayStroke(c,pts,p,col,w,o={}){
  if(p<=0)return null;let tot=0;for(let i=1;i<pts.length;i++)tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  let want=tot*Math.min(1,p),acc=0;const out=[pts[0]];
  for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(l<1e-6)continue;if(acc+l>=want){const f=(want-acc)/l;out.push([lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f)]);break;}acc+=l;out.push(pts[i]);}
  c.save();c.lineCap='round';c.lineJoin='round';
  const path=()=>{c.beginPath();c.moveTo(...out[0]);for(const q of out)c.lineTo(...q);};
  if(o.ow!==0){path();c.strokeStyle=INK;c.lineWidth=w+(o.ow||10)*2;c.stroke();}
  path();c.shadowColor=col;c.shadowBlur=(o.soft||6)*GF.px(c);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.shadowBlur=0;
  if(o.hi!==false&&w>14){c.save();c.translate(-w*.18,-w*.22);path();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=w*.16;c.stroke();c.restore();}
  c.restore();return out[out.length-1];
}
function txt(c,s,x,y,size,col,font='Saira Stencil One',o={}){c.save();c.font=`400 ${size}px "${font}"`;c.textAlign=o.align||'center';c.textBaseline='middle';c.letterSpacing=(o.sp||0)+'px';
  if(o.ow){c.lineJoin='round';c.strokeStyle=o.oc||INK;c.lineWidth=o.ow*2;c.strokeText(s,x,y);}
  c.shadowColor=col;c.shadowBlur=(o.soft||2.5)*GF.px(c);c.fillStyle=col;c.fillText(s,x,y);c.restore();}

// ---------------- static bitmap builders ----------------
function wordEnts(x,str,size,cx,cy,o={}){x.font=`400 ${size}px "Bungee"`;x.letterSpacing='0px';const ws=[...str].map(ch=>x.measureText(ch).width*(o.k||.9));const tot=ws.reduce((a,b)=>a+b,0);let px=cx-tot/2;const r=H.rng(o.seed||3);
  return[...str].map((ch,i)=>{const e={s:ch,x:px+ws[i]/2,y:cy+(r()-.5)*(o.jy||0),size:size*(1+(r()-.5)*(o.js||0)),rot:(r()-.5)*(o.jr||0)};px+=ws[i];return e;});}
const arrowP=(L,w,bend)=>x=>{x.moveTo(0,-w/2);x.quadraticCurveTo(L*.5,-w/2+bend,L-w*1.3,-w/2);x.lineTo(L-w*1.3,-w*1.35);x.lineTo(L,0);x.lineTo(L-w*1.3,w*1.35);x.lineTo(L-w*1.3,w/2);x.quadraticCurveTo(L*.5,w/2+bend,0,w/2);x.closePath();};
function bubblesPat(col,n,seed,w,h){return a=>{const r=H.rng(seed);a.fillStyle=col;for(let i=0;i<n;i++){const X=(r()-.5)*w,Y=(r()-.5)*h,R=6+r()*20;a.globalAlpha=.55;a.beginPath();a.arc(X,Y,R,0,TAU);a.fill();a.globalAlpha=1;}};}
function stripePat(col,y0,y1){return a=>{a.fillStyle=col;a.globalAlpha=.5;a.fillRect(-3000,y0,6000,y1-y0);a.globalAlpha=1;};}

function build(){
  const mk=GF.mk,shp=GF.shp,hi=GF.hi;
  mk('jan',560,660,x=>{
    shp(x,c=>c.roundRect(-250,-280,500,580,26),'#fbfaf5',10,{soft:4});
    x.save();x.beginPath();x.roundRect(-250,-280,500,580,26);x.clip();x.fillStyle='#dfe3ea';x.fillRect(-250,220,500,90);x.fillStyle=C.red;x.fillRect(-250,-280,500,170);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-250,-125,500,16);x.restore();
    x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(-250,-110);x.lineTo(250,-110);x.stroke();x.beginPath();x.roundRect(-250,-280,500,580,26);x.stroke();
    for(const rx of[-150,150]){shp(x,c=>c.roundRect(rx-16,-320,32,80,14),'#cfd6de',7);hi(x,[rx-6,-310,rx-6,-262],4);}
    x.font='400 120px "Bungee"';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=14;x.strokeText('JAN',0,-190);x.fillStyle='#fff';x.fillText('JAN',0,-190);
    hi(x,[-230,-262,-230,-140],7);hi(x,[-232,-60,-232,180],7);GF.sparkle(x,200,-250,26);
  },{drips:6});
  mk('one',360,420,x=>GF.piece(x,[{s:'1',x:0,y:10,size:360}],{fill:[INK,'#2b2733'],d3:C.red,dep:[12,14],cw:0,ow:7,gh:160,w:300,h:380,speck:false,spark:[[-60,-120,22]]}),{drips:3});
  mk('thisyear',760,220,x=>GF.tag(x,'This Year',{size:150,col:C.cya,ow:5,rot:-.05}),{drips:5,dripL:.6});
  mk('diff',1250,330,x=>GF.piece(x,[{s:'DIFFERENT',x:0,y:0,size:150,sp:-4}],{fill:[C.yel,C.ora,C.mag],d3:C.pur,w:1200,h:300,pat:stripePat('rgba(255,255,255,.6)',-22,-10),spark:[[-490,-50,28],[90,-58,22],[430,-50,20]]}),{drips:12});
  mk('5days',800,240,x=>{GF.stencil(x,'5 DAYS',{size:210,col:'#17141c',hi:1});});
  mk('aweek',600,170,x=>{GF.stencil(x,'A WEEK',{size:140,col:C.mag});});
  mk('burger',480,400,x=>{
    shp(x,c=>{c.moveTo(-210,-20);c.quadraticCurveTo(-200,-180,0,-185);c.quadraticCurveTo(200,-180,210,-20);c.closePath();},'#f39a2c',10,{soft:4});
    x.fillStyle='#fff4c8';for(let i=0;i<9;i++){x.save();x.translate(-140+i*35,-120+Math.sin(i*1.7)*30);x.rotate(i);x.beginPath();x.ellipse(0,0,8,4.5,0,0,TAU);x.fill();x.restore();}
    hi(x,[-150,-110,-90,-165,0,-170],9);
    shp(x,c=>{c.moveTo(-230,-10);for(let i=0;i<=12;i++)c.lineTo(-230+i*38.3,i%2?20:-14);c.lineTo(230,30);c.lineTo(-230,30);c.closePath();},C.lime,9);
    shp(x,c=>{c.moveTo(-200,14);c.lineTo(200,14);c.lineTo(170,70);c.lineTo(120,40);c.lineTo(60,90);c.lineTo(0,40);c.lineTo(-80,80);c.lineTo(-140,40);c.lineTo(-200,60);c.closePath();},C.yel,9);
    shp(x,c=>c.roundRect(-215,40,430,70,34),'#6b3518',10);hi(x,[-170,58,-60,52],6);
    shp(x,c=>{c.moveTo(-205,110);c.lineTo(205,110);c.quadraticCurveTo(200,175,0,175);c.quadraticCurveTo(-200,175,-205,110);c.closePath();},'#e78a24',10);
    x.strokeStyle=C.lime;x.lineWidth=8;x.lineCap='round';for(const sx of[-120,0,120]){x.beginPath();x.moveTo(sx,-200);x.bezierCurveTo(sx+30,-230,sx-30,-260,sx,-290);x.stroke();}
  },{drips:5});
  mk('bed',1000,420,x=>{
    shp(x,c=>c.roundRect(-480,-180,70,370,20),'#7d3cf0',9,{soft:4});hi(x,[-462,-160,-462,140],6);
    shp(x,c=>c.roundRect(-430,40,900,90,20),'#fbfaf5',9);
    shp(x,c=>c.roundRect(-420,130,890,50,10),'#4c1fae',9);
    shp(x,c=>{c.rect(-420,175,20,40);c.rect(440,175,20,40);},'#2a2433',6);
    shp(x,c=>c.ellipse(-330,10,90,50,-.15,0,TAU),'#fbfaf5',9);hi(x,[-390,-5,-330,-30],6);
  },{drips:4});
  mk('blanket',820,240,x=>{
    const bp=c=>{c.moveTo(-380,-40);c.bezierCurveTo(-200,-90,0,-120,180,-80);c.bezierCurveTo(300,-60,380,-80,400,-40);c.lineTo(400,70);c.lineTo(-390,80);c.closePath();};
    shp(x,bp,C.cya,10,{soft:4});
    x.save();x.beginPath();bp(x);x.clip();
    x.fillStyle='#0d7fb5';for(let i=-6;i<8;i++){x.beginPath();x.arc(i*60,40+(i%2)*30,14,0,TAU);x.fill();}for(let i=-6;i<8;i++){GF.sparkle(x,i*60+30,-10+(i%2)*40,12);}x.restore();
    hi(x,[-340,-50,-150,-90,60,-100],8);
  },{drips:3});
  for(const[n,s] of[['clk159','1:59'],['clk200','2:00']])mk(n,480,240,x=>{
    shp(x,c=>c.roundRect(-220,-100,440,200,26),'#1a1822',10,{soft:4});x.strokeStyle='#3a3646';x.lineWidth=6;x.beginPath();x.roundRect(-200,-82,400,164,16);x.stroke();
    x.font='400 150px "Bungee"';x.textAlign='center';x.textBaseline='middle';x.shadowColor=C.red;x.shadowBlur=20*GF.R;x.fillStyle=n==='clk200'?'#ff3b3b':'#ff4d4d';x.fillText(s,0,8);x.shadowBlur=0;
    hi(x,[-190,-70,-190,60],6);},{drips:3});
  mk('cal',740,620,x=>GF.paper(x,720,600,11,x=>{
    x.fillStyle='#efe9db';x.fillRect(-360,-300,720,600);x.fillStyle=C.red;x.fillRect(-360,-300,720,110);
    x.font='400 82px "Bungee"';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('JANUARY',0,-243);
    x.strokeStyle='#2b2530';x.lineWidth=3;x.font='400 34px "Bungee"';x.fillStyle='#2b2530';
    for(let r=0;r<5;r++)for(let c=0;c<7;c++){const d=r*7+c+1;const X0=-340+c*97,Y0=-178+r*94;x.strokeRect(X0,Y0,94,90);if(d<=31)x.fillText(String(d),X0+28,Y0+26);}
  }),{drips:0});
  mk('week1',560,190,x=>GF.stencil(x,'WEEK 1',{size:160,col:'#17141c',hi:1}));
  mk('alarm',380,400,x=>{
    for(const s of[-1,1]){shp(x,c=>{c.save();c.translate(s*105,-140);c.rotate(s*.5);c.ellipse(0,0,62,42,0,PI,TAU);c.closePath();c.restore();},C.yel,9);}
    x.strokeStyle=INK;x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(-110,140);x.lineTo(-150,190);x.moveTo(110,140);x.lineTo(150,190);x.stroke();
    shp(x,c=>c.arc(0,10,160,0,TAU),C.red,10,{soft:4});shp(x,c=>c.arc(0,10,122,0,TAU),'#fbfaf5',8);
    x.strokeStyle=INK;x.lineWidth=8;x.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;x.beginPath();x.moveTo(Math.sin(a)*100,10-Math.cos(a)*100);x.lineTo(Math.sin(a)*112,10-Math.cos(a)*112);x.stroke();}
    x.lineWidth=12;x.beginPath();x.moveTo(0,10);x.lineTo(0,-75);x.moveTo(0,10);x.lineTo(60,40);x.stroke();
    hi(x,[-120,-60,-90,-110,-40,-135],9);GF.sparkle(x,110,-80,22);
  },{drips:4});
  mk('upearly',620,190,x=>GF.tag(x,'Up Early',{size:150,col:C.yel,ow:5,rot:-.06}),{drips:5,dripL:.6});
  mk('eatclean',740,190,x=>GF.stencil(x,'EAT CLEAN',{size:150,col:'#1e8f3a',hi:1}));
  mk('unstop',1560,330,x=>GF.piece(x,[{s:'UNSTOPPABLE',x:0,y:0,size:150,sp:-6}],{fill:[C.lime,C.cya,'#2a5cff'],d3:'#1a1f6e',w:1500,h:300,pat:bubblesPat('rgba(255,255,255,.55)',40,9,1400,140),spark:[[-640,-55,30],[-80,-60,22],[520,-55,26]]}),{drips:16,dripL:1.1});
  mk('couch',800,380,x=>{
    shp(x,c=>c.roundRect(-340,-150,680,200,50),'#a23fd1',10,{soft:4});
    shp(x,c=>c.roundRect(-370,10,740,130,30),'#8a2cbb',10);
    x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(0,-140);x.lineTo(0,40);x.stroke();
    hi(x,[-300,-120,-120,-140],8);hi(x,[-340,30,-200,24],7);
    shp(x,c=>{c.rect(-330,140,26,40);c.rect(304,140,26,40);},'#2a2433',6);
  },{drips:5});
  mk('couchArm',190,260,x=>{shp(x,c=>c.roundRect(-70,-100,140,200,40),'#a23fd1',10,{soft:4});hi(x,[-40,-80,-40,40],7);},{drips:2});
  mk('pizza',360,140,x=>{
    shp(x,c=>{c.moveTo(-170,40);c.lineTo(170,40);c.lineTo(150,-20);c.lineTo(-150,-20);c.closePath();},'#e8c58e',8);
    shp(x,c=>{c.moveTo(-150,-20);c.lineTo(150,-20);c.lineTo(180,-60);c.lineTo(-180,-60);c.closePath();},'#d6ad6c',8);
    shp(x,c=>{c.moveTo(-90,20);c.lineTo(10,20);c.lineTo(-40,-40);c.closePath();},C.yel,6);x.fillStyle=C.red;x.beginPath();x.arc(-40,4,8,0,TAU);x.fill();
    x.font='400 30px "Bungee"';x.textAlign='center';x.fillStyle=C.red;x.fillText('PIZZA',90,16);
  },{drips:2});
  mk('week2',560,190,x=>GF.stencil(x,'WEEK 2',{size:160,col:'#17141c',hi:1}));
  mk('newme',440,580,x=>GF.paper(x,420,560,23,x=>{
    x.fillStyle=C.yel;x.fillRect(-210,-280,420,560);x.fillStyle=INK;x.font='400 74px "Bungee"';x.textAlign='center';x.textBaseline='middle';
    x.fillText('NEW',0,-170);x.fillText('YEAR',0,-90);x.fillStyle=C.mag;x.fillText('NEW',0,20);x.fillText('ME',0,100);
    GF.sparkle(x,140,190,40,INK);GF.sparkle(x,-130,210,26,INK);
  },{peel:1}),{drips:0});
  mk('notalone',1300,330,x=>GF.tag(x,"Not Alone",{size:260,col:'#fbfaf5',ow:8,rot:-.04}),{drips:10,dripL:1.5});
  mk('strava',460,820,x=>{
    shp(x,c=>c.roundRect(-210,-390,420,780,50),'#1a1822',10,{soft:5});
    x.fillStyle='#fbfaf5';x.beginPath();x.roundRect(-185,-345,370,680,20);x.fill();
    x.fillStyle=C.ora;x.beginPath();x.roundRect(-185,-345,370,130,[20,20,0,0]);x.fill();
    x.font='400 70px "Bungee"';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('STRAVA',0,-280);
    x.strokeStyle=C.ora;x.lineWidth=10;x.lineCap='round';x.lineJoin='round';x.beginPath();for(let i=0;i<=14;i++){const X=-150+i*21.5,Y=-60-60*Math.abs(Math.sin(i*1.3))-i*4;i?x.lineTo(X,Y):x.moveTo(X,Y);}x.stroke();
    x.fillStyle='#e6e2d8';for(let i=0;i<4;i++){x.beginPath();x.roundRect(-150,40+i*70,300,46,12);x.fill();}
    x.fillStyle='#1a1822';x.beginPath();x.roundRect(-60,-375,120,18,9);x.fill();
    GF.hi(x,[-195,-330,-195,300],8);GF.sparkle(x,170,-360,26);
  },{drips:5});
  mk('workouts',980,240,x=>GF.piece(x,[{s:'WORKOUTS',x:0,y:0,size:118,sp:-4}],{fill:[C.yel,C.ora],d3:'#b0124d',w:940,h:200,spark:[[-380,-40,22]]}),{drips:10});
  const qEnts=x=>{const a=wordEnts(x,"QUITTER'S",200,-120,-120,{k:.86,jy:34,js:.12,jr:.2,seed:5});const b=wordEnts(x,'DAY',290,330,170,{k:.86,jy:20,js:.1,jr:.16,seed:8});
    const ar=[{p:arrowP(230,46,-40),x:-760,y:-40,rot:2.6},{p:arrowP(200,40,30),x:520,y:-210,rot:-.7},{p:arrowP(240,46,-30),x:610,y:200,rot:.15},{p:arrowP(160,34,20),x:-120,y:40,rot:2.2}];
    return[...ar,...a,...b];};
  const qBack=x=>{const r=H.rng(4);x.save();x.shadowColor=C.pur;x.shadowBlur=24*GF.R;x.fillStyle=C.pur;for(let i=0;i<26;i++){const X=-650+r()*1300,Y=-210+r()*400;x.beginPath();x.arc(X,Y,60+r()*90,0,TAU);x.fill();}x.restore();
    x.fillStyle='#9f62ff';for(let i=0;i<30;i++){const X=-680+r()*1360,Y=-240+r()*460;x.globalAlpha=.6;x.beginPath();x.arc(X,Y,10+r()*26,0,TAU);x.fill();}x.globalAlpha=1;
    for(let i=0;i<10;i++){GF.sparkle(x,-700+r()*1400,-280+r()*560,18+r()*22,C.yel);}};
  mk('quitters',1640,760,x=>GF.piece(x,qEnts(x),{back:qBack,fill:[C.yel,C.ora,C.red,C.mag],d3:'#2a0f55',dep:[16,20],ow:9,cw:16,gh:260,w:1500,h:640,
    pat:a=>{bubblesPat('rgba(255,255,255,.5)',70,12,1500,600)(a);a.fillStyle='rgba(255,255,255,.35)';a.fillRect(-2000,-150,4000,14);a.fillRect(-2000,120,4000,16);},spark:[[-640,-190,34],[-110,-200,26],[220,60,34],[560,80,26]]}),{drips:18,dripL:1.3});
  mk('quittersSk',1640,760,x=>{const ents=qEnts(x);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=5;x.lineJoin='round';for(const e of ents){x.save();x.translate(e.x,e.y);x.rotate(e.rot||0);if(e.s){x.font=`400 ${e.size}px "Bungee"`;x.textAlign='center';x.textBaseline='middle';x.strokeText(e.s,0,e.size*.04);}else{x.beginPath();e.p(x);x.stroke();}x.restore();}},{drips:0});
  mk('midjan',1250,300,x=>GF.piece(x,[{s:'MID-JANUARY',x:0,y:0,size:120,sp:-4}],{fill:[C.pink,C.mag,'#b0124d'],d3:'#3a0f2a',w:1200,h:260,spark:[[-500,-40,24],[300,-45,20]]}),{drips:12});
  for(const yr of[2021,2022,2023,2024])mk('cy'+yr,440,420,x=>GF.paper(x,420,400,yr,x=>{
    x.fillStyle='#efe9db';x.fillRect(-210,-200,420,400);x.fillStyle=INK;x.fillRect(-210,-200,420,86);
    x.font='400 56px "Bungee"';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('JAN '+yr,0,-155);
    x.font='400 28px "Bungee"';x.fillStyle='#2b2530';x.strokeStyle='#8c8478';x.lineWidth=2;
    for(let r=0;r<5;r++)for(let c=0;c<7;c++){const d=r*7+c+1-((yr-2020)%7);const X0=-196+c*56,Y0=-104+r*58;x.strokeRect(X0,Y0,54,56);if(d>=1&&d<=31)x.fillText(String(d),X0+27,Y0+29);}
  }),{drips:0});
  mk('qmark',460,520,x=>GF.piece(x,[{s:'?',x:0,y:0,size:440}],{fill:[C.cya,'#2a5cff',C.pur],d3:'#120a3a',w:360,h:440,dep:[14,16],spark:[[-80,-150,30]]}),{drips:6,dripL:1.4});
  mk('qsmall',240,280,x=>GF.piece(x,[{s:'?',x:0,y:0,size:220}],{fill:[C.yel,C.ora],d3:'#b0124d',w:180,h:220,dep:[8,10],ow:7,cw:10}),{drips:3});
  mk('clock',640,640,x=>{
    shp(x,c=>c.arc(0,0,290,0,TAU),'#fbfaf5',12,{soft:5});x.strokeStyle='#2a2433';x.lineWidth=26;x.beginPath();x.arc(0,0,276,0,TAU);x.stroke();
    x.fillStyle=C.red;x.globalAlpha=.85;x.beginPath();x.moveTo(0,0);x.arc(0,0,250,-PI/2+2.1,-PI/2+2.62);x.closePath();x.fill();x.globalAlpha=1;
    x.strokeStyle=INK;x.lineCap='round';for(let i=0;i<60;i++){const a=i/60*TAU;const L=i%5?16:36;x.lineWidth=i%5?5:12;x.beginPath();x.moveTo(Math.sin(a)*250,-Math.cos(a)*250);x.lineTo(Math.sin(a)*(250-L),-Math.cos(a)*(250-L));x.stroke();}
    GF.hi(x,[-230,-80,-190,-180,-100,-235],10);GF.sparkle(x,200,-200,26);
  },{drips:5});
  mk('tagStart',700,240,x=>GF.tag(x,'Start',{size:200,col:C.yel,ow:6,rot:-.08}),{drips:7,dripL:.8});
  mk('tagQuit',600,240,x=>GF.tag(x,'Quit',{size:200,col:C.pur,ow:6,rot:.06,sh:'#fff'}),{drips:7,dripL:.8});
  mk('lazy',900,380,x=>GF.piece(x,[{s:'LAZY',x:0,y:0,size:250,sp:-6}],{fill:['#d9f27a','#a6c93a','#6b8a1c'],d3:'#2f3d08',w:820,h:300,dep:[12,15],pat:bubblesPat('rgba(255,255,255,.35)',30,21,800,200),spark:[[-300,-80,26]]}),{drips:10,dripL:1.6});
  mk('brain',520,380,x=>{
    const br=c=>{c.moveTo(-200,40);c.bezierCurveTo(-250,-40,-200,-150,-110,-150);c.bezierCurveTo(-80,-200,20,-200,40,-160);c.bezierCurveTo(120,-200,220,-150,210,-60);c.bezierCurveTo(260,0,230,110,140,110);c.bezierCurveTo(100,150,10,150,-20,120);c.bezierCurveTo(-90,150,-200,130,-200,40);c.closePath();};
    shp(x,br,C.pink,11,{soft:6});
    x.save();x.beginPath();br(x);x.clip();x.fillStyle='#e05a9a';x.beginPath();x.ellipse(60,110,260,70,0,0,TAU);x.fill();x.restore();
    x.strokeStyle='#b0124d';x.lineWidth=9;x.lineCap='round';
    for(const s of[[-160,-60,-90,-110,-40,-60],[-130,40,-60,-10,0,50],[30,-120,90,-60,40,0],[80,40,150,-10,190,50],[-40,-150,-10,-110,20,-150],[-60,90,0,70,60,100]]){x.beginPath();x.moveTo(s[0],s[1]);x.quadraticCurveTo(s[2],s[3],s[4],s[5]);x.stroke();}
    x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.moveTo(10,-170);x.quadraticCurveTo(-10,-20,10,130);x.stroke();
    GF.hi(x,[-180,-40,-150,-120,-90,-140],9);GF.sparkle(x,170,-130,26);
  },{drips:6});
  mk('tStart',760,300,x=>{GF.tag(x,'Start',{size:230,col:C.yel,ow:7,rot:-.1,sh:C.ora});},{drips:8});
  mk('tQuit',640,300,x=>{GF.tag(x,'Quit',{size:230,col:'#9f62ff',ow:7,rot:.08,sh:'#2a0f55'});},{drips:8});
  mk('useboth',1000,260,x=>GF.piece(x,[{s:'USE BOTH',x:0,y:0,size:130,sp:-2}],{fill:[C.yel,C.ora,'#9f62ff'],d3:'#2a0f55',w:900,h:200,spark:[[-360,-45,24],[300,-45,20]]}),{drips:10});
  mk('startBig',1000,420,x=>GF.piece(x,[{s:'START',x:0,y:0,size:230,sp:-6}],{back:x=>{const r=H.rng(31);x.save();x.shadowColor=C.ora;x.shadowBlur=26*GF.R;x.fillStyle=C.ora;for(let i=0;i<14;i++){const X=-420+i*62,h=120+r()*120;x.beginPath();x.moveTo(X-50,60);x.quadraticCurveTo(X-30,-h*.5,X+5,-60-h);x.quadraticCurveTo(X+10,-h*.4,X+50,60);x.fill();}x.restore();
      for(let i=0;i<8;i++)GF.sparkle(x,-440+r()*880,-180+r()*340,16+r()*20,C.yel);},
    fill:['#fff6a8',C.yel,C.ora,C.red],d3:'#5a0f0f',w:860,h:300,dep:[13,16],pat:stripePat('rgba(255,255,255,.55)',-60,-48),spark:[[-320,-80,30],[60,-90,24],[300,-80,26]]}),{drips:10,res:1.5});
}

// ---------------- the shot content ----------------
function defineContent(){
  // S0 promise
  pc({b:'jan',x:X.s0+330,y:440,t0:-9,t1:-8});
  pc({b:'one',x:X.s0+330,y:500,t0:-.3,t1:.95,rows:3,can:C.red});
  // S1 different + fireworks (emissive)
  pc({b:'thisyear',x:X.s1+360,y:300,t0:3.08,t1:3.6,mode:'wipe',can:C.cya});
  pc({b:'diff',x:X.s1+380,y:560,t0:4.05,t1:4.78,rows:2,can:C.ora});
  EMI.push((c,t)=>{if(t>6.2)return;const BS=[[3.12,X.s1-560,170,C.mag],[3.75,X.s1+760,150,C.cya],[4.3,X.s1+80,120,C.yel],[4.78,X.s1-180,200,'#ffffff']];c.save();c.globalCompositeOperation='lighter';
    for(const[b0,bx,by,cc] of BS){const k=seg(t,b0,b0+1.2);if(k<=0||k>=1)continue;const g=c.createRadialGradient(bx,by,0,bx,by,320);const a=GF.hex2(cc);g.addColorStop(0,GF.rgb(a,.35*(1-k)));g.addColorStop(1,GF.rgb(a,0));c.fillStyle=g;c.fillRect(bx-320,by-320,640,640);}c.restore();
    burst(c,t,3.12,X.s1-560,170,180,[C.mag,C.yel],1);burst(c,t,3.75,X.s1+760,150,210,[C.cya,C.lime],2);burst(c,t,4.3,X.s1+80,120,150,[C.yel,C.ora],3);burst(c,t,4.78,X.s1-180,200,240,[C.mag,C.cya,C.yel],4);});
  // S2
  pc({b:'5days',x:X.s2+360,y:320,t0:7.05,t1:7.42,mode:'wipe',can:INK});
  pc({b:'aweek',x:X.s2+360,y:500,t0:7.55,t1:7.95,mode:'wipe',can:C.mag});
  live(X.s2-200,X.s2+900,(c,t)=>{const x0=X.s2+190,y0=650;for(let i=0;i<5;i++){const t0=7.19+i*.12;const pts=i<4?[[x0+i*62,y0],[x0+i*62+6,y0+170]]:[[x0-30,y0+150],[x0+250,y0+20]];const e=sprayStroke(c,pts,seg(t,t0,t0+.1),i<4?'#fbfaf5':C.mag,20,{ow:8});if(e&&t<t0+.1)GF.cans.push({x:e[0],y:e[1],col:'#fbfaf5'});}});
  // S3
  pc({b:'burger',x:X.s3+300,y:560,t0:-9,t1:-8});
  live(X.s3-200,X.s3+800,(c,t)=>{const a=[[X.s3+90,360],[X.s3+510,770]],b=[[X.s3+510,360],[X.s3+90,770]];
    const e1=sprayStroke(c,a,seg(t,8.8,8.97),C.red,46,{ow:10});const e2=sprayStroke(c,b,seg(t,9.0,9.17),C.red,46,{ow:10});
    if(e1&&t<8.97)GF.cans.push({x:e1[0],y:e1[1],col:C.red});if(e2&&t<9.17)GF.cans.push({x:e2[0],y:e2[1],col:C.red});
    if(t>9.17){c.save();c.strokeStyle=C.red;c.lineWidth=7;c.lineCap='round';for(const[dx,L] of[[150,60],[330,90],[420,40]]){const l=L*ease.out(seg(t,9.2,10.6));c.beginPath();c.moveTo(X.s3+dx,700);c.lineTo(X.s3+dx,700+l);c.stroke();}c.restore();}});
  // S4
  pc({b:'bed',x:X.s4-120,y:770,t0:-9,t1:-8});
  pc({b:'blanket',x:X.s4-60,y:820,t0:-9,t1:-8,front:1});
  live(X.s4-200,X.s4+1100,(c,t)=>{GF.put(c,t<W(4,'two')?B('clk159'):B('clk200'),X.s4+430,520);});
  EMI.push((c,t)=>{if(t<9.4||t>13.1)return;const b=t<W(4,'two')?B('clk159'):B('clk200');c.save();c.globalAlpha=.85;GF.put(c,b,X.s4+430,520);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(X.s4+430,520,40,X.s4+430,520,360);g.addColorStop(0,'rgba(255,60,60,.28)');g.addColorStop(1,'rgba(255,60,60,0)');c.fillStyle=g;c.fillRect(X.s4,160,860,720);c.restore();});
  live(X.s4-600,X.s4+1400,(c,t)=>{const k=seg(t,12.12,12.75);if(k<=0||k>=1)return;const ks=Math.floor(k*8)/8;
    for(let g=2;g>=0;g--){const kk=Math.max(0,ks-g*.06);const x=X.s4-300+kk*1100,y=480-Math.sin(kk*PI*.9)*420+kk*kk*200;c.save();c.translate(x,y);c.rotate(kk*9);
      if(g>0){c.fillStyle=GF.BUFF.brick;c.beginPath();c.roundRect(-30,-55,60,110,12);c.fill();}else{c.fillStyle=INK;c.beginPath();c.roundRect(-34,-60,68,120,14);c.fill();c.fillStyle='#bff4ff';c.beginPath();c.roundRect(-24,-48,48,92,6);c.fill();}c.restore();}});
  live(X.s4-800,X.s4+200,(c,t)=>{if(t<12.6||t>13.2)return;for(let i=0;i<3;i++){const k=seg(t,12.6+i*.12,12.9+i*.12);if(k<=0)continue;txt(c,'Z',X.s4-360+i*70,520-i*80-k*20,70+i*20,'#fbfaf5','Bungee',{ow:6});}});
  // S5
  pc({b:'cal',x:X.s5+270,y:520,t0:-9,t1:-8});
  pc({b:'week1',x:X.s5-430,y:170,t0:13.6,t1:14.1,mode:'wipe',can:INK});
  live(X.s5-200,X.s5+900,(c,t)=>{const ticks=[13.35,13.6,13.85,14.1,14.4,14.75,15.1];ticks.forEach((tk,i)=>{const X0=X.s5+270-340+i*97,Y0=520-178;const p=seg(t,tk-.12,tk);
    const e=sprayStroke(c,[[X0+18,Y0+52],[X0+40,Y0+76],[X0+84,Y0+14]],p,C.lime,16,{ow:6});if(e&&p<1)GF.cans.push({x:e[0],y:e[1],col:C.lime});});});
  // S6
  pc({b:'alarm',x:X.s6+360,y:500,t0:15.6,t1:15.84,mode:'wipe',can:C.red,shakeT:[15.84,16.6]});
  pc({b:'upearly',x:X.s6+360,y:170,t0:16.2,t1:16.6,mode:'wipe',can:C.yel});
  live(X.s6-500,X.s6+1600,(c,t)=>{
    const k=tw(t,15.7,16.8,'out');const sx=X.s6+900,sy=lerp(820,420,k);c.save();c.beginPath();c.rect(sx-400,-400,800,1240);c.clip();
    c.strokeStyle=INK;c.lineWidth=14;c.fillStyle=C.ora;c.beginPath();c.arc(sx,sy,170,0,TAU);c.stroke();c.fill();c.fillStyle=C.yel;c.beginPath();c.arc(sx-20,sy-20,120,0,TAU);c.fill();
    c.lineCap='round';for(let i=0;i<14;i++){const a=i/14*TAU+t*.4;c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.moveTo(sx+Math.cos(a)*200,sy+Math.sin(a)*200);c.lineTo(sx+Math.cos(a)*260,sy+Math.sin(a)*260);c.stroke();c.strokeStyle=C.yel;c.lineWidth=12;c.stroke();}
    c.restore();
    if(t>15.84&&t<16.7){const s=step(t);for(let i=0;i<3;i++){const a=-.9+i*.25+Math.sin(s*40)*.05;c.strokeStyle=INK;c.lineWidth=12;c.lineCap='round';for(const sd of[-1,1]){c.beginPath();c.moveTo(X.s6+360+sd*(210+i*40)*Math.cos(a),330-(i*40)+Math.sin(s*50+i)*6);c.lineTo(X.s6+360+sd*(250+i*46)*Math.cos(a),300-(i*46));c.stroke();}}}},{behind:1});
  pc({b:'eatclean',x:14800,y:190,t0:17.3,t1:17.8,mode:'wipe',can:'#1e8f3a'});
  pc({b:'unstop',x:X.s6c+170,y:250,t0:18.45,t1:19.08,rows:2,can:C.cya,melt:[20.4,23]});
  // S7
  pc({b:'week2',x:X.s7-520,y:170,t0:22.5,t1:22.95,mode:'wipe',can:INK});
  pc({b:'couch',x:X.s7-10,y:800,t0:-9,t1:-8});
  pc({b:'pizza',x:X.s7+380,y:900,t0:-9,t1:-8});
  pc({b:'couchArm',x:X.s7+330,y:840,t0:-9,t1:-8,front:1});
  live(X.s7-300,X.s7+900,(c,t)=>{const k=seg(t,24.98,25.8);const b=B('newme');const px=X.s7+560,py=420;
    drawDumbbell(c,X.s7+520,880);
    if(k<=0){GF.put(c,b,px,py);return;}
    c.save();c.fillStyle='rgba(230,222,205,.6)';c.fillRect(px-200,py-270,30,24);c.fillRect(px+150,py-268,40,20);c.restore();
    const ks=Math.floor(k*12)/12;const ang=lerp(0,-.55,ease.in(ks))+Math.sin(ks*9)*.08;const y=py+ease.in(ks)*420;c.save();c.translate(px-200,y-280);c.rotate(ang);c.translate(200,280);GF.put(c,b,0,0);c.restore();});
  // S8 crowd of couch potatoes
  const crowd=[[-2000,1,26.45],[-1000,2,26.58],[1000,3,26.7],[2000,4,26.82]];
  for(const[dx,pal,t0] of crowd){
    live(X.s7+dx-500,X.s7+dx+500,(c,t)=>{if(t<t0)return;const s=Math.min(1,H.pop(t,t0,.25));const k=step(t);
      GF.put(c,B('couch'),X.s7+dx,800);
      const P={...GF.BASE,x:X.s7+dx-60,f:pal%2?1:-1,pal,fix:1,hipY:-140,lF1:1.45,lF2:-1.45,lB1:1.35,lB2:-1.35,lean:-.2,hd:.3,...E.zombie,ly:.6,lx:.3,pF:'phone',aF1:.8,aF2:1.7+Math.sin(k*7+dx)*.05,glow:1};
      if(s<1){c.save();c.translate(P.x,800);c.scale(s,s);c.translate(-P.x,-800);GF.char(c,P,t,'full',pal);c.restore();}else GF.char(c,P,t,'full',pal);
      GF.put(c,B('couchArm'),X.s7+dx+330,840);});
  }
  pc({b:'notalone',x:X.s7,y:-80,t0:26.6,t1:27.1,mode:'wipe',can:'#fbfaf5'});
  // S9
  pc({b:'strava',x:X.s9-560,y:500,t0:-9,t1:-8});
  live(X.s9-200,X.s9+1300,(c,t)=>{
    const t0=W(9,'thirty'),t1=W(9,'workouts');if(t<t0-.3)return;const k=ease.out(seg(t,t0-.3,t1));const v=Math.round(31000000*k);let s=v.toLocaleString('en-US');if(k>=1)s+='+';
    const sc=t>t1?1+.12*Math.max(0,1-(t-t1)*4):1;c.save();c.translate(X.s9+420,320);c.scale(sc,sc);
    c.globalAlpha=.12;c.fillStyle=C.ora;c.fillRect(-470,-80,940,160);c.globalAlpha=1;txt(c,s,0,0,138,'#17141c','Saira Stencil One',{sp:2});c.restore();});
  pc({b:'workouts',x:X.s9+420,y:540,t0:W(9,'workouts')-.12,t1:W(9,'workouts')+.45,rows:2,can:C.ora});
  live(CH0-200,CH1+400,(c,t)=>{
    if(t<31)return;
    c.save();c.strokeStyle='rgba(23,20,28,.75)';c.lineWidth=6;c.setLineDash([18,16]);c.beginPath();c.moveTo(CH0,900);c.lineTo(CH1+200,900);c.stroke();c.setLineDash([]);
    for(let d=1;d<=31;d+=1){const x=CH0+(d-1)/30*(CH1+150-CH0);c.fillStyle='#17141c';c.fillRect(x-2,888,4,24);if(d%5===1||d===31)txt(c,String(d),x,940,44,'#17141c','Saira Stencil One');}
    c.restore();
    txt(c,'JANUARY',CH0+170,120,96,'#17141c','Saira Stencil One',{sp:6});
    const hx=headX(t);const pts=[];for(let x=CH0;x<hx;x+=20)pts.push([x,lineY(x)]);pts.push([hx,lineY(hx)]);
    if(pts.length>1){const e=sprayStroke(c,pts,1,C.lime,34,{ow:10});if(e&&t<35.6)GF.cans.push({x:e[0],y:e[1],col:C.lime});}
    if(t>W(9,'drops')){const k=H.pop(t,W(9,'drops'),.3);c.save();c.translate(CHD+20,640);c.scale(k,k);c.strokeStyle=C.red;c.lineWidth=12;c.beginPath();c.ellipse(0,0,120,250,0,0,TAU);c.stroke();c.restore();}
  });
  // S10
  pc({b:'quittersSk',x:X.s10+330,y:430,t0:36.33,t1:36.6,mode:'wipe',can:'#fbfaf5',until:37.2});
  pc({b:'quitters',x:X.s10+330,y:430,t0:36.58,t1:W(10,"quitter's")+.02,rows:4,can:C.ora});
  // S11
  pc({b:'midjan',x:X.s11+120,y:230,t0:38.6,t1:39.95,rows:2,can:C.mag});
  const cals=[[2021,34900,40.65],[2022,35450,41.15],[2023,36000,41.55],[2024,36550,41.98]];
  for(const[yr,cx,ct] of cals){pc({b:'cy'+yr,x:cx,y:300,t0:-9,t1:-8});
    live(cx-300,cx+300,(c,t)=>{const p=seg(t,ct-.12,ct+.1);if(p<=0)return;const pts=[];for(let i=0;i<=24;i++){const a=-PI*.6+i/24*TAU*1.05;pts.push([cx-196+3*56+27+Math.cos(a)*48,300-104+2*58+29+Math.sin(a)*40]);}
      sprayStroke(c,pts,p,C.red,12,{ow:0,hi:false});});}
  // S12
  pc({b:'qmark',x:X.s12+330,y:430,t0:W(12,'why')+.05,t1:W(12,'why')+.4,mode:'pop'});
  pc({b:'qsmall',x:X.s12+680,y:220,t0:43.45,t1:43.7,mode:'pop'});
  pc({b:'qsmall',x:X.s12-40,y:160,t0:43.9,t1:44.15,mode:'pop',rot:-.3});
  // S13
  pc({b:'clock',x:X.s13+430,y:560,t0:-9,t1:-8});
  live(X.s13,X.s13+900,(c,t)=>{const th=(135+(t-47.0)*225)*PI/180;const cx=X.s13+430,cy=560;
    const hit=Math.max(1-Math.abs(t-47.0)*5,1-Math.abs(t-48.62)*5,0);if(hit>0){c.save();c.globalAlpha=hit*.6;c.fillStyle=C.red;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,260,-PI/2+2.1,-PI/2+2.62);c.closePath();c.fill();c.restore();}
    c.save();c.translate(cx,cy);c.rotate(th);c.lineCap='round';c.strokeStyle=INK;c.lineWidth=30;c.beginPath();c.moveTo(0,40);c.lineTo(0,-215);c.stroke();c.strokeStyle=C.red;c.lineWidth=14;c.stroke();c.restore();
    c.save();c.translate(cx,cy);c.rotate(th/12+1);c.strokeStyle=INK;c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-140);c.stroke();c.restore();
    c.fillStyle=INK;c.beginPath();c.arc(cx,cy,26,0,TAU);c.fill();});
  pc({b:'tagStart',x:X.s13-380,y:190,t0:W(13,'start')-.1,t1:W(13,'start')+.35,mode:'wipe',can:C.yel});
  pc({b:'tagQuit',x:X.s13+430,y:150,t0:W(13,'quit')-.08,t1:W(13,'quit')+.3,mode:'wipe',can:C.pur});
  // S14
  pc({b:'lazy',x:X.s14+330,y:440,t0:49.75,t1:50.3,rows:2,can:'#a6c93a'});
  live(X.s14-100,X.s14+900,(c,t)=>{const t0=W(14,'lazy')-.05;const a=[[X.s14-80,260],[X.s14+760,640]],b=[[X.s14+760,250],[X.s14-80,650]];
    const e1=sprayStroke(c,a,seg(t,t0,t0+.16),C.red,52,{ow:11});const e2=sprayStroke(c,b,seg(t,t0+.18,t0+.34),C.red,52,{ow:11});
    if(e1&&t<t0+.16)GF.cans.push({x:e1[0],y:e1[1],col:C.red});if(e2&&t<t0+.34)GF.cans.push({x:e2[0],y:e2[1],col:C.red});});
  // S15-17
  pc({b:'brain',x:X.s15+90,y:135,t0:W(15,'brain')-.3,t1:W(15,'brain')+.15,mode:'pop',buffT:[57.85,58.4]});
  live(X.s15-700,X.s15+700,(c,t)=>{
    const a=seg(t,W(15,'brain')-.2,W(15,'brain')+.1);if(a<=0||t>57.85)return;const P=poseAt(t);const hd=GF.headW(P);
    for(let i=0;i<3;i++){if(a<(i+1)/3)continue;const x=lerp(hd[0]+30,X.s15+40,(i+1)/4),y=lerp(hd[1]-130,300,(i+1)/4);c.fillStyle='#fbfaf5';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(x,y,10+i*6,0,TAU);c.fill();c.stroke();}
    const g1=seg(t,W(15,'start')-.9,W(15,'start')-.5),g2=seg(t,W(15,'quit')-.9,W(15,'quit')-.5);
    if(g1>0){c.save();c.globalAlpha=.55*g1;c.fillStyle=C.yel;c.beginPath();c.ellipse(X.s15-10,135,130,120,0,0,TAU);c.fill();c.restore();}
    if(g2>0){c.save();c.globalAlpha=.55*g2;c.fillStyle='#9f62ff';c.beginPath();c.ellipse(X.s15+200,135,130,120,0,0,TAU);c.fill();c.restore();}
  });
  pc({b:'tStart',x:X.s15-600,y:420,t0:W(15,'start')-.55,t1:W(15,'start')+.05,mode:'wipe',can:C.yel});
  pc({b:'tQuit',x:X.s15+620,y:420,t0:W(15,'quit')-.55,t1:W(15,'quit')+.05,mode:'wipe',can:'#9f62ff'});
  live(X.s15-1000,X.s15+1000,(c,t)=>{const P=poseAt(t);if(t<W(15,'start'))return;
    const rope=(x0,y0,hand,col,t0,seed)=>{const k=seg(t,t0,t0+.25);if(k<=0)return;const pts=[];const n=16;
      for(let i=0;i<=n;i++){const f=i/n;const x=lerp(x0,hand[0],f),y=lerp(y0,hand[1],f)+Math.sin(f*PI)*(30+20*Math.sin(t*6+seed))+Math.sin(f*PI*3+t*10+seed)*8*(1-f);pts.push([x,y]);}
      sprayStroke(c,pts,k,col,18,{ow:7});};
    const hb=GF.handW(P,P.f>0?'B':'F'),hf=GF.handW(P,P.f>0?'F':'B');
    if(t<61.7){rope(X.s15-420,450,hb,C.yel,W(15,'start'),1);rope(X.s15+460,450,hf,'#9f62ff',W(15,'quit'),2);}
  });
  pc({b:'useboth',x:X.s15+20,y:160,t0:W(16,'use')-.15,t1:W(16,'use')+.4,rows:2,can:C.ora,buffT:[61.9,62.5]});
  pc({b:'startBig',x:X.s15-560,y:420,t0:62.45,t1:63.15,rows:3,can:C.ora});
}
function drawDumbbell(c,x,y){c.save();c.translate(x,y);c.rotate(.08);const pth=q=>{q.rect(-90,-10,180,20);for(const s of[-1,1]){q.roundRect(s*80-18,-56,36,112,8);}};
  c.beginPath();pth(c);c.strokeStyle=INK;c.lineWidth=16;c.lineJoin='round';c.stroke();c.fillStyle='#3a3a48';c.fill();c.fillStyle=C.mag;for(const s of[-1,1]){c.beginPath();c.roundRect(s*80-18,-56,36,112,8);c.fill();}
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-120+i*10,-70);c.lineTo(-60,-10-i*8);c.stroke();}c.restore();}

// ---------------- decor: old tags, buff patches, stickers ----------------
const DECOR=[];
function mkDecor(){const r=H.rng(909);const names=['KORE','ZEPH','RIOT','DUSK','MOTH','JAX','OMEN','VEX','NOVA','KILO','RUNE','BOLT','SKEW','FIZZ','HAZE','OKAY'];
  const cols=['#e0457b','#2a9fd6','#f0a020','#3aa05a','#7d3cf0','#ffffff','#141118','#d24a2a'];
  for(let x=-2500;x<50000;x+=260+r()*520){const k=r();const y=lerp(80,860,r());
    if(k<.45)DECOR.push({k:'tag',x,y,s:names[Math.floor(r()*names.length)],col:cols[Math.floor(r()*cols.length)],size:60+r()*90,rot:(r()-.5)*.3,a:.22+r()*.2});
    else if(k<.72)DECOR.push({k:'buff',x,y,w:160+r()*380,h:90+r()*200,sh:r()});
    else if(k<.86)DECOR.push({k:'stk',x,y,w:90+r()*60,h:60+r()*30,col:['#fbfaf5','#ffd21f','#ff8fc2','#1ec8f0'][Math.floor(r()*4)],rot:(r()-.5)*.4,s:names[Math.floor(r()*names.length)]});
    else DECOR.push({k:'drip',x,y,col:cols[Math.floor(r()*cols.length)],n:3+Math.floor(r()*4),a:.3});}
}
function drawDecor(c,x0,x1){
  for(const d of DECOR){if(d.x<x0-400||d.x>x1+400)continue;const mat=matAt(d.x);
    if(d.k==='tag'){c.save();c.globalAlpha=d.a;c.translate(d.x,d.y);c.rotate(d.rot);c.font=`400 ${d.size}px "Sedgwick Ave Display"`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=d.col;c.fillText(d.s,0,0);c.restore();}
    else if(d.k==='buff'){c.save();c.fillStyle=d.sh<.5?GF.BUFF[mat]:GF.BUFF2[mat];c.globalAlpha=.75;c.fillRect(d.x-d.w/2,d.y-d.h/2,d.w,d.h);c.restore();}
    else if(d.k==='stk'){c.save();c.translate(d.x,d.y);c.rotate(d.rot);c.globalAlpha=.8;c.fillStyle=d.col;c.fillRect(-d.w/2,-d.h/2,d.w,d.h);c.fillStyle='#141118';c.font=`400 ${d.h*.42}px "Bungee"`;c.textAlign='center';c.textBaseline='middle';c.fillText(d.s,0,2);c.restore();}
    else{c.save();c.globalAlpha=d.a;c.strokeStyle=d.col;c.lineWidth=5;c.lineCap='round';for(let i=0;i<d.n;i++){c.beginPath();c.moveTo(d.x+i*14,d.y);c.lineTo(d.x+i*14,d.y+40+((i*37)%60));c.stroke();}c.restore();}}
}

// ---------------- wall / sky / street ----------------
function segTop(s){return s.top==null?GF.TOP:s.top;}
function drawWall(c,x0,x1,which){
  for(const s of SEGS){const a=Math.max(x0,s.x0),b=Math.min(x1,s.x1);if(a>=b)continue;const Tl=GF.TILES[s.mat][which];const top=segTop(s);
    for(let i=Math.floor(a/GF.TW);i*GF.TW<b;i++){const ta=Math.max(a,i*GF.TW),tb=Math.min(b,(i+1)*GF.TW);const sx=(ta-i*GF.TW)*GF.SC,sw=(tb-ta)*GF.SC,sy=(top-GF.TOP)*GF.SC;
      c.drawImage(Tl,sx,sy,Math.max(1,sw),GF.THd-sy,ta,top,tb-ta+.6,GF.TOP+GF.THd/GF.SC-top);}}
}
function drawWallTop(c,x0,x1){for(const s of SEGS){const a=Math.max(x0,s.x0),b=Math.min(x1,s.x1);if(a>=b)continue;const top=segTop(s);
  c.fillStyle='#57524d';c.fillRect(a,top-26,b-a,34);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(a,top-26,b-a,6);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(a,top+8,b-a,10);}}
function drawPillars(c,x0,x1){for(const s of SEGS){const px=s.x0;if(px<x0-120||px>x1+120)continue;
  const prev=SEGS.find(q=>q.x1===px);const top=Math.min(segTop(s),prev?segTop(prev):segTop(s));
  c.fillStyle='#6f6a63';c.fillRect(px-50,top-40,100,1010-top);c.fillStyle='#86817a';c.fillRect(px-50,top-40,22,1010-top);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(px+38,top-40,12,1010-top);
  c.fillStyle='#3d4247';c.fillRect(px+60,top-30,30,1000-top);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(px+64,top-30,6,1000-top);for(let y=top+60;y<960;y+=260){c.fillStyle='#2a2e33';c.fillRect(px+54,y,42,14);}}}
function drawStreet(c,x0,x1){
  const g=c.createLinearGradient(0,955,0,1060);g.addColorStop(0,'#5c5853');g.addColorStop(.08,'#8a857d');g.addColorStop(1,'#6e6a63');c.fillStyle=g;c.fillRect(x0,955,x1-x0,110);
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x0,955,x1-x0,6);
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;c.beginPath();for(let x=Math.floor(x0/300)*300;x<x1;x+=300){c.moveTo(x,962);c.lineTo(x-40,1062);}c.stroke();
  c.fillStyle='#9d978e';c.fillRect(x0,1060,x1-x0,22);c.fillStyle='#2c2b2e';c.fillRect(x0,1082,x1-x0,900);
  c.fillStyle='rgba(255,255,255,.5)';for(let x=Math.floor(x0/600)*600;x<x1;x+=600)c.fillRect(x,1400,300,18);
}
function drawSky(c,t,cam){
  const am=ambAt(t);const n=1-am[1]/255;
  const g=c.createLinearGradient(0,0,0,1080);
  if(n>.4){g.addColorStop(0,'#0b0f2a');g.addColorStop(1,'#2b2456');}else{g.addColorStop(0,'#7cc6f0');g.addColorStop(1,'#d8eef5');}
  c.fillStyle=g;c.fillRect(0,0,1920,1080);
  const r=H.rng(55);
  if(n>.4){c.fillStyle='#fff';for(let i=0;i<120;i++){const x=r()*1920,y=r()*700;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));c.fillRect(x,y,2+r()*2,2+r()*2);}c.globalAlpha=1;
    c.fillStyle='#fff8d8';c.beginPath();c.arc(1560,190,70,0,TAU);c.fill();c.fillStyle='#0b0f2a';c.beginPath();c.arc(1590,170,64,0,TAU);c.fill();}
  const off=-cam.x*.35*cam.z;
  for(let layer=0;layer<2;layer++){const rr=H.rng(70+layer);const col=n>.4?(layer?'#151633':'#1e1f45'):(layer?'#8ea7b8':'#a9bccb');
    for(let i=0;i<80;i++){const bw=90+rr()*160,bh=120+rr()*360+layer*80;const bx=((i*170+off*(layer?1.2:1))%(1920+600)+2520)%(2520)-300;
      const by=(540+(300-cam.y)*cam.z)-bh*cam.z*(layer?1:.8);c.fillStyle=col;c.fillRect(bx,by,bw,2000);
      if(n>.4){c.fillStyle='rgba(255,214,120,.8)';for(let wy=by+18;wy<by+bh*.9;wy+=34)for(let wx=bx+12;wx<bx+bw-14;wx+=28)if(rr()<.16)c.fillRect(wx,wy,12,16);}}}
}

// ---------------- lighting ----------------
function lightsAt(t){const L=[];
  if(t<5.9){L.push({x:X.s0-250,y:300,r:950,c:[255,190,110],a:.62});L.push({x:X.s1-400,y:420,r:850,c:[255,190,110],a:.55});
    for(const[b,bx,by,cc] of[[3.12,X.s1-560,170,[255,80,170]],[3.75,X.s1+760,150,[80,220,255]],[4.3,X.s1+80,120,[255,220,80]],[4.78,X.s1-180,200,[255,255,255]]]){const k=1-seg(t,b,b+.9);if(t>b&&k>0)L.push({x:bx,y:by,r:800,c:cc,a:k*.7});}}
  if(t>9.4&&t<13.2){L.push({x:X.s4-120,y:330,r:1050,c:[255,190,120],a:.95});L.push({x:X.s4+430,y:520,r:500,c:[255,70,70],a:.6});
    if(t<12.15){const P=poseAt(t);const h=GF.headW(P);L.push({x:h[0]+40,y:h[1]+40,r:420,c:[120,230,255],a:1});}}
  if(t>12.9&&t<16.9){L.push({x:X.s6+900,y:500,r:1400,c:[255,200,140],a:.7*tw(t,15.7,16.4)});}
  if(t>22.4&&t<27.8){for(const dx of[0,-1000,-2000,1000,2000]){const on=dx===0?t>23.4:t>26.5;if(on)L.push({x:X.s7+dx-20,y:600,r:360,c:[120,230,255],a:.8});}}
  if(t>36.2&&t<38.4){L.push({x:X.s10+300,y:300,r:1300,c:[255,230,200],a:.9});}
  return L;}
function applyLight(F,t,cam){
  const am=ambAt(t);const Ls=lightsAt(t);if(am[0]>=254&&am[1]>=254&&am[2]>=254&&!Ls.length)return;
  const L=GF.L;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.fillStyle=GF.rgb(am);L.fillRect(0,0,320,180);
  L.globalCompositeOperation='lighter';
  for(const l of Ls){const sx=((l.x-cam.x)*cam.z+960)/6,sy=((l.y-cam.y)*cam.z+540)/6,r=l.r*cam.z/6;const g=L.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,GF.rgb(l.c,l.a));g.addColorStop(.55,GF.rgb(l.c,l.a*.4));g.addColorStop(1,GF.rgb(l.c,0));L.fillStyle=g;L.fillRect(sx-r,sy-r,r*2,r*2);}
  F.save();F.setTransform(1,0,0,1,0,0);F.globalCompositeOperation='multiply';F.drawImage(GF.LM,0,0,GF.FB.width,GF.FB.height);F.restore();
}
function drawPosts(c,t,cam){
  for(const px of POSTS){const sx=(px-cam.x)*1.35*cam.z+960;if(sx<-200||sx>2120)continue;const z=cam.z*1.35;
    c.save();c.translate(sx,0);c.fillStyle='#1d1c22';c.fillRect(-22*z,-100,44*z,1400);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-16*z,-100,8*z,1400);
    c.fillStyle='#1d1c22';c.fillRect(-36*z,700,72*z,40);c.restore();}
}

// ---------------- main draw ----------------
function camApply(c,cam){c.translate(960+cam.sx,540+cam.sy);c.scale(cam.z,cam.z);c.translate(-cam.x,-cam.y);}
function drawPiece(c,p,t){
  if(t<p.t0)return;if(p.until&&t>p.until)return;
  const b=B(p.b);let x=p.x,y=p.y;
  if(p.shakeT&&t>p.shakeT[0]&&t<p.shakeT[1]){const s=step(t);x+=Math.sin(s*90)*8;y+=Math.cos(s*70)*5;}
  if(p.buffT&&t>p.buffT[0]){ // rolled over with buff paint
    const k=seg(t,p.buffT[0],p.buffT[1]);GF.put(c,b,x,y);GF.drips(c,b,x,y,t-p.t1);const mat=matAt(x);c.save();c.fillStyle=GF.BUFF2[mat];const ww=b.w*1.05,hh=b.h*1.25;c.beginPath();
    for(let i=0;i<4;i++){const yy=y-b.h*.52+i*hh/4;const L=clamp(k*4-i)*ww;c.rect(x-ww/2,yy-4,L,hh/4+8);}c.fill();
    if(k<1){const i=Math.min(3,Math.floor(k*4));const yy=y-b.h*.52+i*hh/4+hh/8;const xx=x-ww/2+clamp(k*4-i)*ww;c.fillStyle='#2b2a30';c.fillRect(xx-8,yy-hh/8-6,16,hh/4+12);c.strokeStyle='#2b2a30';c.lineWidth=10;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+80,yy+500);c.stroke();}
    c.restore();return;}
  if(p.mode==='pop'){GF.put(c,b,x,y,{sc:t>=p.t1?1:Math.max(.01,ease.back(Math.floor(seg(t,p.t0,p.t1)*6)/6)),rot:p.rot||0});}
  else if(t<p.t1){GF.reveal(c,b,x,y,seg(t,p.t0,p.t1),{rows:p.rows,mode:p.mode,can:p.can});}
  else GF.put(c,b,x,y,{rot:p.rot||0});
  if(t>=p.t1){let mul=1;if(p.melt)mul=1+5*ease.inOut(seg(t,p.melt[0],p.melt[1]));GF.drips(c,b,x,y,t-p.t1,mul);}
}
function scene(F,t,cam){
  const vx0=cam.x-(960+60)/cam.z,vx1=cam.x+(960+60)/cam.z;
  drawSky(F,t,cam);
  F.save();camApply(F,cam);
  drawWall(F,vx0,vx1,'col');
  drawDecor(F,vx0,vx1);
  GF.cans=[];
  for(const l of LIVE)if(l.behind&&l.x1>vx0&&l.x0<vx1)l.fn(F,t);
  for(const p of PC)if(!p.front&&p.x+B(p.b).w/2>vx0&&p.x-B(p.b).w/2<vx1)drawPiece(F,p,t);
  for(const l of LIVE)if(!l.behind&&l.x1>vx0&&l.x0<vx1)l.fn(F,t);
  // the character: freshly painted frame (12 fps) + buffed ghosts of the previous frames
  {const tc=step(t,12);const P=poseAt(tc);
    for(let k=3;k>=1;k--){const tg=tc-k/12;const G=poseAt(tg);if(Math.abs(G.x-P.x)<2&&Math.abs((G.hy||0)-(P.hy||0))<2&&Math.abs(G.aF1-P.aF1)<.05&&Math.abs((G.rot||0)-(P.rot||0))<.02)continue;
      const mat=matAt(G.x);G.buff=k===1?GF.BUFF2[mat]:GF.BUFF[mat];G.buffO=`rgba(40,34,34,${.3-k*.07})`;GF.char(F,G,tg,'ghost',0);}
    GF.char(F,P,t,'full',0);}
  for(const p of PC)if(p.front&&p.x+B(p.b).w/2>vx0&&p.x-B(p.b).w/2<vx1)drawPiece(F,p,t);
  F.save();F.globalCompositeOperation='multiply';drawWall(F,vx0,vx1,'rel');F.restore();
  drawWallTop(F,vx0,vx1);drawPillars(F,vx0,vx1);drawStreet(F,vx0,vx1);
  for(const cn of GF.cans)GF.drawCan(F,cn.x,cn.y,cn.col,t);
  F.restore();
  applyLight(F,t,cam);
  F.save();camApply(F,cam);
  for(const e of EMI)e(F,t,cam);
  {const P=poseAt(step(t,12));if(P.glow>0&&(ambAt(t)[1]<230)){const h=GF.headW(P);F.save();F.globalCompositeOperation='screen';const g=F.createRadialGradient(h[0]+30,h[1]+60,10,h[0]+30,h[1]+60,260*P.s);g.addColorStop(0,'rgba(120,230,255,.45)');g.addColorStop(1,'rgba(120,230,255,0)');F.fillStyle=g;F.fillRect(h[0]-300,h[1]-300,600,700);F.restore();}}
  F.restore();
  drawPosts(F,t,cam);
}
function post(F,t){
  F.save();F.globalCompositeOperation='overlay';F.globalAlpha=.1;const s=step(t,12);const ox=Math.floor(H.hash(s*7.1)*512),oy=Math.floor(H.hash(s*3.3)*512);
  for(let x=-ox;x<1920;x+=512)for(let y=-oy;y<1080;y+=512)F.drawImage(GF.GRAIN,x,y);F.restore();
  F.save();F.globalAlpha=.8;F.drawImage(GF.VIG,0,0,1920,1080);F.restore();
}
const FLASH=[];
function flash(F,t){for(const[h,d,a] of FLASH){const k=seg(t,h,h+d);if(t>=h&&k<1){F.save();F.globalAlpha=(1-k)*a;F.fillStyle='#fff';F.fillRect(0,0,1920,1080);F.restore();}}}

window.STYLE={name:'Graffiti Wall',fps:30,
  fonts:['400 80px "Bungee"','400 80px "Sedgwick Ave Display"','400 80px "Saira Stencil One"'],
  setup:async(h)=>{GF.setup(h);build();defineContent();mkDecor();
    SHK.push([4.78,.45,18],[7.19,.3,8],[8.8,.3,10],[11.6,.4,12],[19.12,.5,22],[22.62,.2,4],[25.0,.3,6],[34.95,.4,10],[35.45,.5,16],[36.55,.35,14],[W(10,"quitter's"),.55,26],[40.65,.2,5],[41.15,.2,5],[41.55,.2,5],[41.98,.2,5],[43.0,.3,8],[47.0,.4,14],[48.62,.4,14],[W(14,'lazy')-.05,.4,14],[55.18,.35,12],[56.98,.35,12],[63.15,.45,16]);
    FLASH.push([4.78,.25,.35],[W(10,"quitter's")+.02,.3,.6],[11.62,.2,.3],[63.15,.3,.35]);},
  draw:(ctx,t)=>{
    const F=GF.F,FB=GF.FB,S=FB.width/1920;
    F.setTransform(1,0,0,1,0,0);F.globalCompositeOperation='source-over';F.globalAlpha=1;F.clearRect(0,0,FB.width,FB.height);F.setTransform(S,0,0,S,0,0);
    const cam=camAt(t);scene(F,t,cam);flash(F,t);post(F,t);
    // whip-pan motion blur (only on fast pans)
    const c0=camAt(t-1/30);const v=(cam.x-c0.x)*cam.z;
    ctx.save();ctx.setTransform(1,0,0,1,0,0);
    if(Math.abs(v)>70){const n=Math.min(6,Math.ceil(Math.abs(v)/30));for(let k=0;k<n;k++){ctx.globalAlpha=1/(k+1);ctx.drawImage(FB,(k/(n-1||1)-.5)*v*S*.9,0);}}
    else ctx.drawImage(FB,0,0);
    ctx.restore();
  },
  thumb:(ctx)=>thumb(ctx),
  sfx:[[0.12,'swish'],[1.75,'tick'],[2.95,'whoosh'],[3.12,'pop'],[4.3,'pop'],[4.78,'impact'],
    [5.65,'whoosh'],[6.05,'thud'],[7.19,'thud'],[7.6,'swish'],[8.15,'whoosh'],[8.8,'scratch'],
    [9.55,'whoosh'],[11.6,'buzz'],[12.15,'swish'],[12.9,'whoosh'],[13.35,'tick'],[14.1,'tick'],[14.75,'tick'],
    [15.6,'whoosh'],[15.86,'buzz'],[16.7,'whoosh'],[17.35,'click'],[19.12,'impact'],
    [20.6,'slidedown'],[22.35,'whoosh'],[22.72,'thud'],[25.0,'paper'],[26.4,'whoosh'],[26.62,'pop'],
    [27.75,'whoosh'],[29.17,'click'],[31.57,'cash'],[32.2,'swish'],[34.79,'slidedown'],[35.45,'thud'],
    [36.2,'whoosh'],[36.55,'thud'],[37.14,'impact'],[38.3,'whoosh'],[39.2,'swish'],[40.65,'swish'],[41.55,'swish'],
    [42.45,'whoosh'],[43.0,'boing'],[44.75,'whoosh'],[45.5,'swish'],[47.0,'thud'],[48.62,'thud'],
    [49.5,'whoosh'],[50.85,'scratch'],[51.45,'whoosh'],[53.75,'pop'],[55.18,'swish'],[56.98,'swish'],
    [57.9,'paper'],[59.95,'swish'],[60.85,'chime'],[61.9,'paper'],[62.4,'riser'],[63.15,'impact']]
};

// ---------------- thumbnail ----------------
function thumb(ctx){
  const F=GF.F,FB=GF.FB,S=FB.width/1920;
  F.setTransform(1,0,0,1,0,0);F.clearRect(0,0,FB.width,FB.height);F.setTransform(S,0,0,S,0,0);
  const cam={x:X.s10+60,y:540,z:1,sx:0,sy:0};
  F.save();camApply(F,cam);const vx0=cam.x-1000,vx1=cam.x+1000;
  drawWall(F,vx0,vx1,'col');
  if(!GF.B.th1){GF.mk('th1',1500,330,x=>GF.piece(x,[{s:"QUITTER'S",x:0,y:0,size:205,sp:-8}],{fill:[C.yel,C.ora,C.red],d3:'#2a0f55',dep:[14,18],ow:10,cw:18,w:1400,h:300,pat:stripePat('rgba(255,255,255,.55)',-40,-26),spark:[[-560,-70,34],[200,-80,26]]}),{drips:14,dripL:1.4});
    GF.mk('th2',900,380,x=>GF.piece(x,[{s:'DAY',x:0,y:0,size:290,sp:-8}],{fill:[C.cya,'#2a5cff',C.pur],d3:'#120a3a',dep:[16,20],ow:11,cw:20,w:760,h:330,spark:[[-260,-100,34]]}),{drips:10,dripL:1.6});}
  const bx=cam.x-280;
  F.save();const r=H.rng(4);F.fillStyle=C.pur;F.shadowColor=C.pur;F.shadowBlur=30*GF.px(F);for(let i=0;i<20;i++){F.beginPath();F.arc(bx-600+r()*1200,330+r()*420,70+r()*110,0,TAU);F.fill();}F.restore();
  for(let i=0;i<10;i++)GF.sparkle(F,bx-700+H.hash(i)*1300,180+H.hash(i+9)*640,20+H.hash(i+3)*20,C.yel);
  GF.put(F,GF.B.th1,bx,330,{rot:-.05});GF.drips(F,GF.B.th1,bx,330,4);
  GF.put(F,GF.B.th2,bx+150,690,{rot:-.03});GF.drips(F,GF.B.th2,bx+150,690,4);
  const P={...GF.BASE,x:cam.x+690,y:1150,s:1.6,f:-1,...E.shock,ew:1.34,lx:-.2,ly:0,hd:.06,lean:-.08,aF1:1.62,aF2:.15,pF:'can',canCol:C.ora,aB1:.3,aB2:2.3,hB:1,sweat:1,armFront:1};
  GF.char(F,P,0.5,'full',0);
  {const h=GF.handW(P,'F');const mx=h[0]-230,my=h[1]-6;const g=F.createRadialGradient(mx,my,0,mx,my,110);g.addColorStop(0,'rgba(255,122,26,.55)');g.addColorStop(1,'rgba(255,122,26,0)');F.fillStyle=g;F.fillRect(mx-120,my-120,240,240);
   const q=H.rng(3);F.fillStyle=C.ora;for(let i=0;i<60;i++){const a=q()*TAU,d=q()*90;F.globalAlpha=.3+q()*.6;F.beginPath();F.arc(mx+Math.cos(a)*d,my+Math.sin(a)*d,1.5+q()*3,0,TAU);F.fill();}F.globalAlpha=1;}
  F.save();F.globalCompositeOperation='multiply';drawWall(F,vx0,vx1,'rel');F.restore();
  drawStreet(F,vx0,vx1);
  F.restore();
  const L=GF.L;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.fillStyle='rgb(80,74,140)';L.fillRect(0,0,320,180);L.globalCompositeOperation='lighter';
  for(const[x,y,rr,cc] of[[110,80,170,[255,215,160]],[260,90,120,[255,200,150]]]){const g=L.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,GF.rgb(cc,1));g.addColorStop(1,GF.rgb(cc,0));L.fillStyle=g;L.fillRect(0,0,320,180);}
  F.save();F.setTransform(1,0,0,1,0,0);F.globalCompositeOperation='multiply';F.drawImage(GF.LM,0,0,FB.width,FB.height);F.restore();
  F.save();F.globalAlpha=.7;F.drawImage(GF.VIG,0,0,1920,1080);F.restore();
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(FB,0,0);ctx.restore();
}
})();
