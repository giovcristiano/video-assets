const s=i=>S('c6',i),w=(i,x,d)=>W('c6',i,x,d);
chapter(6,'Images, video and music','Making pictures, and what needs a paid plan',s(2).a-.25);
const RC=['Lighthouse painting','Living room ideas','Family EV comparison'];
let _pid=0;
/* original drawings (made here, not generated): a watercolour lighthouse, and a simple room */
function paintL(o={}){const id='wc'+(++_pid),n=o.night,sky=n?['#1b2340','#3a3f6e']:['#f2b38a','#8fa9d6'],sea=n?'#24324f':'#4f7fa8';
  return `<svg viewBox="0 0 600 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><defs><filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="${o.seed||4}"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient><filter id="${id}p"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  0 0 0 .08 0"/></filter></defs>
    <rect width="600" height="400" fill="#f6efe2"/><g filter="url(#${id})"><rect x="-10" y="-10" width="620" height="290" fill="url(#${id}s)" opacity=".9"/>
    <path d="M-10 250 Q80 225 160 248 T340 244 T520 250 T620 246 V420 H-10Z" fill="${sea}" opacity=".85"/><path d="M-10 300 Q90 280 200 302 T420 296 T620 300 V420 H-10Z" fill="${n?'#1a2540':'#3d6c94'}" opacity=".8"/>
    <path d="M330 420 L360 250 Q420 220 470 245 L520 260 L600 300 V420Z" fill="${n?'#2b2a33':'#6e5a4b'}" opacity=".95"/>
    <rect x="404" y="120" width="34" height="128" fill="#f4ede0"/><rect x="404" y="150" width="34" height="18" fill="#c8483c"/><rect x="404" y="196" width="34" height="18" fill="#c8483c"/><rect x="398" y="104" width="46" height="18" fill="#2f2f38"/><path d="M398 104 L421 84 L444 104Z" fill="#c8483c"/>
    <path d="M421 112 L80 60 L80 150Z" fill="#ffe7a3" opacity="${n?.55:.22}"/></g><rect width="600" height="400" filter="url(#${id}p)"/></svg>`}
function room(o={}){const wl=o.green?'#9caf88':'#e9e3d8';return `<svg viewBox="0 0 600 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><rect width="600" height="400" fill="${wl}"/><rect y="300" width="600" height="100" fill="#a07c5b"/>
  <rect x="380" y="90" width="150" height="150" fill="#cfe3ef" stroke="#fff" stroke-width="10"/><path d="M455 90V240M380 165H530" stroke="#fff" stroke-width="6"/><rect x="70" y="220" width="250" height="90" rx="18" fill="#5d6b7a"/><rect x="60" y="250" width="270" height="70" rx="16" fill="#6c7b8b"/><rect x="90" y="200" width="70" height="50" rx="10" fill="#e3b04b"/><circle cx="520" cy="300" r="1" fill="#000"/><rect x="545" y="230" width="14" height="80" fill="#6b4f36"/><circle cx="552" cy="215" r="34" fill="#4f7a4a"/></svg>`}
/* B: the Images page */
seq('B',s(4).a-.25,{},g=>{const t0=s(2).a-.2,k3=s(3).a;
  const A=gapp(g,{recents:RC,title:''});gside(A,'img',w(3,'Images')-.1,s(3).b);
  const P=gpage(A,w(3,'sidebar')+.1);mk(P,'',`${GSP(34)}<span>Images</span><span style="font:400 20px GSF;color:#a8abb0;margin-left:16px">made with Nano Banana</span>`,'position:absolute;left:80px;top:90px;display:flex;align-items:center;gap:14px;font:400 40px GSF');
  ['Watercolor','Sticker','Photo','Comic','Pixel art','Clay'].forEach((l,i)=>{const e=mk(P,'gmcard',`<div style="height:130px;border-radius:14px;margin-bottom:12px;background:${['linear-gradient(135deg,#f2b38a,#8fa9d6)','linear-gradient(135deg,#ffd36e,#ff8a65)','linear-gradient(135deg,#5d6b7a,#a07c5b)','linear-gradient(135deg,#9b72cb,#4f8df7)','repeating-linear-gradient(90deg,#81c995 0 16px,#4f8df7 16px 32px)','linear-gradient(135deg,#d96570,#e8a33d)'][i]}"></div><div style="font:500 21px GSF">${l}</div>`,`left:${80+i*215}px;top:200px;width:195px;padding:14px`);
    const at=w(3,'template')-.1+i*.07;on(t=>{e.style.opacity=eo(prog(t,at,at+.3))})});cue('pop',w(3,'template')-.1);
  const nb=mk(g,'gmcard',`${GSP(36)}<span style="font:500 28px GSF">Nano Banana</span><span style="font:400 20px GSF;color:#a8abb0">Google's image models</span>`,'left:690px;top:160px;padding:22px 30px;display:flex;align-items:center;gap:16px;z-index:6');
  on(t=>{const u=eo(prog(t,t0+.3,t0+.7))*(1-prog(t,k3,k3+.3));nb.style.opacity=u;nb.style.display=u>0?'flex':'none'});cue('pop',t0+.3)});
/* C: Google's tips, built into one prompt */
seq('C',s(9).a-.25,{},g=>{const t0=s(4).a-.2,k5=s(5).a,k6=s(6).a,k7=s(7).a;
  const parts=[['Create','#4f8df7',k5,'Start with create or generate'],[' a watercolor painting','#9b72cb',k6,'Name the style'],[' of a lighthouse','#d96570',w(7,'subject')-.1,'The subject'],[' shining its light','#e8a33d',w(7,'doing')-.1,'What it’s doing'],[' over a stormy sea at dusk','#81c995',w(7,'setting')-.1,'The setting']];
  const box=mk(g,'gmch','','top:300px;left:160px;width:1600px;height:auto;min-height:130px;font-size:40px;padding:30px 44px;white-space:normal;display:block;line-height:1.5');
  const sp=parts.map(([tx,c])=>{const e=document.createElement('span');e.style.cssText=`border-bottom:5px solid ${c};padding-bottom:2px`;box.appendChild(e);return e});
  parts.forEach(([tx,c,at,lab],i)=>{cue('type',at,at+.5);const L=mk(g,'',lab,`position:absolute;left:${180+i*320}px;top:520px;width:300px;font:500 22px GSF;color:${c}`);on(t=>{sp[i].textContent=typed(tx,t,at,at+.5);L.style.opacity=eo(prog(t,at,at+.3))})});
  fade(box,t0);const tip=mk(g,'',`${GS('globe',22,'#9aa0a6',1.8)}Tips from Google's image help page`,'position:absolute;left:160px;top:220px;display:flex;align-items:center;gap:10px;font:400 22px GSF;color:#9aa0a6');fade(tip,s(4).a);
  /* the result */
  const img=mk(g,'','',`position:absolute;left:660px;top:600px;width:600px;height:400px;border-radius:24px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6)`);img.innerHTML=paintL();
  const ra=w(7,'setting')+.4;cue('whoosh',ra);on(t=>{const u=eo(prog(t,ra,ra+.6));img.style.opacity=u;img.style.transform=`translateY(${(1-u)*40}px) scale(${lerp(.92,1,u)})`;img.style.filter=`blur(${(1-u)*18}px)`})});
/* D: edit a photo; combine photos */
seq('D',s(11).a-.25,{},g=>{const t0=s(8).a-.2,k9=s(9).a,k10=s(10).a;
  const A=gapp(g,{recents:RC,title:'Living room ideas'});
  const ph=`<div class="gmfile img" style="width:220px;height:146px">${room()}</div>`;
  A.say('Paint the walls sage green',k9-.1,k9+.9,k9+1.1,{files:[ph],filesAt:k9-.3});
  const R=A.reply('Here’s your room with sage green walls.',k9+1.5,{dur:.4,acts:false});const im=mk(R,'',room({green:1}),'width:450px;height:300px;border-radius:20px;overflow:hidden;margin:8px 0');fade(im,k9+1.7);
  const cmb=w(9,'combine')-.4;A.say('Put the lighthouse painting on the wall above the sofa',cmb-.4,cmb+.8,cmb+1,{files:[ph,`<div class="gmfile img" style="width:220px;height:146px">${paintL({seed:7})}</div>`]});
  A.think(cmb+1.15,cmb+1.8,'Combining your images');A.reply('Done. I hung the painting above the sofa.',cmb+1.8,{dur:.4,acts:false});
  const ag=mk(g,'gmcard',`${GS('person',28,'#a8c7fa',1.8)}<span style="font:500 24px GSF">Editing: 18 and over</span>`,'left:1460px;top:120px;padding:20px 26px;display:flex;align-items:center;gap:12px;z-index:6');enter(ag,k10-.1)});
/* E: Redo with Pro (paid) */
seq('E',s(14).a-.25,{},g=>{const t0=s(11).a-.2,k11=s(11).a,k12=s(12).a,k13=s(13).a;
  const A=gapp(g,{recents:RC,title:'Garden infographic'});A.sent('Make an infographic: how to plant tomatoes, in five steps');
  const R=A.reply('Here’s your infographic.',-1,{dur:.1,quiet:1,acts:false});
  const IG=o=>`<div style="width:520px;height:330px;border-radius:20px;background:${o.pro?'#f4efe6':'#efeae2'};padding:22px 26px;color:#2b2b2b;font-family:GSF"><div style="font:700 26px GSF;color:#2e6b3a">How to plant tomatoes</div>${['Pick a sunny spot','Dig a deep hole','Plant up to the leaves','Water at the base','Stake as it grows'].map((x,i)=>`<div style="display:flex;align-items:center;gap:12px;margin-top:12px">${o.pro?`<i style="width:30px;height:30px;border-radius:50%;background:#e05a47;color:#fff;font:700 16px/30px GSF;text-align:center;font-style:normal">${i+1}</i>`:`<i style="font:600 18px GSF;font-style:normal;width:22px">${i+1}.</i>`}<span style="font:500 19px GSF">${x}</span>${o.pro?`<span style="margin-left:auto;width:${40+i*12}px;height:10px;border-radius:5px;background:#9bc48a"></span>`:''}</div>`).join('')}</div>`;
  const a=mk(R,'',IG({}),'margin:8px 0;position:relative'),b=mk(a,'',IG({pro:1}),'position:absolute;left:0;top:0');
  const more=mk(a,'',GS('more',26,'#3c4043',2),'position:absolute;right:16px;bottom:14px;width:46px;height:46px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center');
  on(t=>{const u=Math.sin(Math.PI*prog(t,w(11,'More')-.3,w(11,'More')+.7));more.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(66,133,244,.8)`:'none'});
  const M=mk(g,'gmpop',`<div class="gmr" style="color:#e3e3e3">${GS('dl',24)}<span>Download</span></div><div class="gmr gmrp">${GS('regen',24,'#c2e7ff',1.8)}<span style="color:#c2e7ff">Redo with Pro</span><span class="gmok"><span class="gmlock">Google AI plan</span></span></div>`,'left:760px;top:560px;width:430px;z-index:8');
  on(t=>{const u=eo(prog(t,w(11,'Redo')-.2,w(11,'Redo')+.1))*(1-prog(t,k12+.2,k12+.4));M.style.opacity=u;M.style.display=u>0?'block':'none'});cue('pop',w(11,'Redo')-.2);
  on(t=>{const u=eo(prog(t,k12+.3,k12+1.1));b.style.clipPath=`inset(0 ${100-100*u}% 0 0)`});cue('whoosh',k12+.3);
  const tag=mk(g,'gmcard',`${GSP(28)}<span style="font:500 24px GSF">Nano Banana Pro: more detail, cleaner text</span>`,'left:440px;top:120px;padding:20px 26px;display:flex;align-items:center;gap:12px;z-index:6');enter(tag,k13-.1)});
/* F: video and music */
seq('F',s(16).a-.25,{},g=>{const t0=s(14).a-.2,k14=s(14).a,k15=s(15).a;
  const H=['Free','Plus','Pro','Ultra'],X0=640,CW=270;H.forEach((h,i)=>{const e=mk(g,'',h,`position:absolute;left:${X0+i*CW}px;top:240px;width:${CW}px;text-align:center;font:500 28px GSF;color:#c4c7c5`);fade(e,t0)});
  [['video','Video generation',[0,1,1,1],k14,'18 and over'],['music','Music generation',[1,1,1,1],k15,'']].forEach(([ic,l,v,at,sub],r)=>{const y=330+r*200;
    const lab=mk(g,'',`${GS(ic,40,'#a8c7fa',1.7)}<div><div style="font:500 30px GSF">${l}</div>${sub?`<div style="font:400 20px GSF;color:#a8abb0;margin-top:4px">${sub}</div>`:''}</div>`,`position:absolute;left:140px;top:${y}px;width:480px;height:150px;display:flex;align-items:center;gap:20px`);fade(lab,at-.1);
    v.forEach((ok,i)=>{const c=mk(g,'gmcard',ok?GS('check',54,'#81c995',2.6):GS('<path d="M7 7l10 10M17 7L7 17"/>',50,'#e5534b',2.6),`left:${X0+i*CW+20}px;top:${y}px;width:${CW-40}px;height:150px;display:flex;align-items:center;justify-content:center`);
      const a=at+.15+i*.12;cue('pop',a,i);on(t=>{const u=eo(prog(t,a,a+.3));c.style.opacity=u;c.style.transform=`scale(${lerp(.8,1,u)})`;c.style.borderColor=ok?'#2c2d30':'#5c2b29'})})})});
/* G: Library */
seq('G',DUR,{},g=>{const t0=s(16).a-.2,k17=s(17).a;
  const A=gapp(g,{recents:RC,title:''});gside(A,'lib',t0+.2,s(17).b);const P=gpage(A,t0+.3);mk(P,'','<h2>Library</h2>','position:absolute;left:80px;top:90px');
  const IM=[paintL(),room({green:1}),paintL({night:1,seed:9}),room(),paintL({seed:2}),room({green:1})];
  IM.forEach((h,i)=>{const e=mk(P,'',h,`position:absolute;left:${80+(i%3)*400}px;top:${190+Math.floor(i/3)*290}px;width:380px;height:260px;border-radius:18px;overflow:hidden`);const at=t0+.4+i*.08;on(t=>{e.style.opacity=eo(prog(t,at,at+.3))})});
  const ov=mk(P,'',`<span class="gmpbtn" style="background:#1e1f20">${GS('dl',22,'#e3e3e3',2)}Download full size</span><span class="gmpbtn" style="background:#1e1f20"><img src="../assets/logos/g_docs.svg" style="width:22px;height:22px">Export to Docs</span>`,'position:absolute;left:100px;top:400px;display:flex;flex-direction:column;gap:10px;z-index:3');PRELOAD.push('../assets/logos/g_docs.svg');
  on(t=>{const u=eo(prog(t,k17-.1,k17+.3));ov.style.opacity=u;ov.children[0].style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,w(17,'Download')-.1,w(17,'Download')+.7))}px rgba(138,180,248,.8)`;ov.children[1].style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,w(17,'export')-.1,w(17,'export')+.8))}px rgba(138,180,248,.8)`})});
finish();
