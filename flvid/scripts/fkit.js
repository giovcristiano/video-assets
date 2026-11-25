/* fkit.js: video 10 (Google Flow course). Loaded after kit.js, lib.js, mkit.js, fart.js.
   The Flow app is an animated recreation built from Google's help center and flow.google.com/about. The film shots are original drawings (fart.js). */
function drawBg(t){const gx=50+Math.sin(t*.08)*20,gy=40+Math.cos(t*.06)*12;
  $('bg').style.background=`radial-gradient(ellipse 60% 55% at ${gx}% ${gy}%,rgba(64,104,190,.22),rgba(0,0,0,0) 70%),radial-gradient(ellipse 45% 40% at ${100-gx*.6}% ${88-gy*.3}%,rgba(246,180,83,.07),rgba(0,0,0,0) 70%),#0a0e17`;}
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{gs_:'support.google.com/flow/answer/16353333',wh_:'support.google.com/flow/answer/16353544',cr_:'support.google.com/flow/answer/16526234',md_:'support.google.com/flow/answer/16352836',
  im_:'support.google.com/flow/answer/16729550',vd_:'support.google.com/flow/answer/16353334',ed_:'support.google.com/flow/answer/16935718',pj_:'support.google.com/flow/answer/16935308',ag_:'support.google.com/flow/answer/17093911',
  av_:'support.google.com/flow/answer/17102997',dt_:'support.google.com/flow/answer/17025472',tk_:'support.google.com/flow/answer/17571126',tl_:'support.google.com/flow/answer/17104535',ky_:'support.google.com/flow/answer/17069754',
  ab_:'flow.google.com/about',bm_:'blog.google/innovation-and-ai/models-and-research/google-labs/flow-updates'});
/* about-page captures are a 1440x900 viewport: show them without camera moves */
const last=(K,t,d)=>{let v=d;for(const k of K)if(t>=k[0])v=k[1];return v};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const FIP={back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',dots:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.9-1.1 1.6v.5"/><circle cx="12" cy="17" r=".6"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M6 17l4.5-5 3.5 4 2.5-2.5L19 17"/><circle cx="15.5" cy="9" r="1.5"/>',video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/>',
  person:'<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>',scene:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5l2 4M12 5l2 4M17 5l2 4"/>',folder:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
  apps:'<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><path d="M16 18h4M18 16v4"/>',
  spark:'<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>',sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  up:'<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".7"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  dl:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',share:'<circle cx="17.5" cy="5.5" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/><path d="M8.7 10.8l6.6-4M8.7 13.2l6.6 4"/>',hist:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/><path d="M12 8v4l3 2"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',expand:'<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash:'<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13"/>',link:'<path d="M10 14l4-4M8.5 16.5l-1 1a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0M15.5 7.5l1-1a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',frame:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4 4 3 3-2 6 4"/>',scissors:'<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.2 8.4L20 17M8.2 15.6L20 7"/>',
  yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9v6l5-3z"/>',wand:'<path d="M4 20L16 8M14 4v3M18 6h3M19 10v2M12 6h-2"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.8c0-1.2 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8-1 1.6-2.5 1.9-2.6.8-2.6 2 1.2 1.9 2.6 1.9 2.6-.6 2.6-1.8"/>',
  shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',
  laptop:'<rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2 19h20"/>',cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',wave:'<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2"/>',stack:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'};
function I(n,s=22,c='currentColor',w=1.8){return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${n==='play'?c:'none'}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block">${FIP[n]}</svg>`}
/* show element between [a,b] with a small rise; works on any element */
function showAt(e,a,b=1e9,dy=18){on(t=>{const u=eo(prog(t,a,a+.32)),v=1-prog(t,b,b+.25);e.style.opacity=u*v;e.style.transform=`translateY(${(1-u)*dy}px) scale(${lerp(.97,1,u)})`})}
/* an illustrated clip or image. o: at (appear), gen [a,b] (generating), t0 (clip clock), img, dur, cap/capAt, sel K, more K, still */
function ftile(par,kind,o={}){const e=mk(par,'ft','',o.css||'');const A=mk(e,'ftArt',art(kind));const svg=A.firstChild;
  if(!o.img&&kind!=='blank')mk(e,'ftPlay',I('play',13,'#fff',0));
  if(o.dur)mk(e,'ftDur',o.dur);
  const cap=o.cap?mk(e,'ftCap',esc(o.cap)):null,sel=mk(e,'ftSel',''),more=mk(e,'ftMore',I('dots',18,'#fff',2));
  let G=null;if(o.gen){G=mk(e,'ftGen',`<span>${o.genTxt||'Generating'}</span><div class="ftBar"><i></i></div>`)}
  if(o.gen&&o.at===undefined)o.at=o.gen[0]-.2;
  if(o.at!==undefined)cue('pop',o.at+.02,0);
  on(t=>{if(o.at!==undefined){const u=eo(prog(t,o.at,o.at+.35));e.style.opacity=u;e.style.transform=`scale(${lerp(.9,1,eback(prog(t,o.at,o.at+.45)))})`}
    if(G){const [a,b]=o.gen;G.style.opacity=1-prog(t,b,b+.35);G.querySelector('i').style.width=(eio(prog(t,a,b))*100)+'%';G.style.display=t>b+.4?'none':'flex'}
    if(!o.still)artTick(svg,Math.max(0,t-(o.t0===undefined?(o.gen?o.gen[1]:(o.at||0)):o.t0)));
    if(cap)cap.style.opacity=o.capAt!==undefined?eo(prog(t,o.capAt,o.capAt+.4)):1;
    sel.style.opacity=o.sel?last(o.sel,t,0):0;more.style.opacity=o.more?last(o.more,t,0):0});
  if(o.still)artTick(svg,o.st||1.5);
  return {el:e,svg}}
/* the Flow app. o: x y w h title cols tiles [{k,...tile opts}] agent rail(active idx) pb (prompt box opts) */
const RAIL=[['grid','All media'],['image','Images'],['video','Videos'],['person','Characters'],['scene','Scenes'],['folder','Uploads'],null,['apps','Tools']];
function fapp(g,o={}){const x=o.x??150,y=o.y??80,w=o.w??1620,h=o.h??920,agW=o.agent?(o.agW||470):0;
  const el=mk(g,'fa','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);
  const top=mk(el,'faTop',`<span style="color:#c4c7cc">${I('back',26)}</span><span class="faTitle">${o.title||'The Keeper'}</span><span style="color:#9aa0a6">${I('dots',22)}</span>`);
  const mainL=92,mainR=agW+28,mainW=w-mainL-mainR;
  const sw=Math.min(560,mainW-260),search=mk(el,'faSearch',`${I('search',22,'#9aa0a6')}<span class="ph">Search your assets</span><span class="q"></span>`,`left:${mainL+(mainW-sw)/2}px;width:${sw}px`);
  const rt=mk(el,'',`<span class="faIco" style="color:#c4c7cc">${I('filter',22)}</span><span class="faIco" style="color:#c4c7cc">${I('plus',24)}</span><span class="faIco" style="color:#c4c7cc">${I('help',22)}</span><span class="faIco gear" style="color:#c4c7cc">${I('gear',22)}</span><span class="faIco" style="color:#c4c7cc">${I('dots',22)}</span><span class="faAv">K</span>`,'position:absolute;right:20px;top:14px;display:flex;gap:4px;align-items:center');
  const rail=mk(el,'faRail'),R=RAIL.map((r,i)=>{if(!r)return mk(rail,'faRd');const e=mk(rail,'faRi'+(i===(o.rail??0)?' on':''),`<span style="color:#c4c7cc">${I(r[0],24)}</span><span class="faRl">${r[1]}</span>`);return e});
  const main=mk(el,'faMain','',`left:${mainL}px;width:${mainW}px`);
  const cols=o.cols||4,gap=14,tw=(mainW-(cols-1)*gap)/cols,th=tw*9/16;
  const tiles=(o.tiles||[]).map((tk,i)=>{const T=typeof tk==='string'?{k:tk}:tk,c=i%cols,r=Math.floor(i/cols);
    const ti=ftile(main,T.k,Object.assign({},T,{css:`position:absolute;left:${c*(tw+gap)}px;top:${r*(th+gap)}px;width:${tw}px;height:${th}px`}));
    ti.cx=x+mainL+c*(tw+gap)+tw/2;ti.cy=y+80+r*(th+gap)+th/2;return ti});
  const A={el,top,main,tiles,rail:R,railXY:i=>[x+38,y+80+24+i*58-(i>6?24:0)],search,x,y,w,h,mainL,mainW,tw,th,rt,
    gearXY:[x+w-20-38-42-22-44,y+34],avXY:[x+w-20-19,y+34]};
  if(o.pb!==false){const pw=Math.min(o.pbW||920,mainW-60);A.pb=fpb(el,Object.assign({x:mainL+(mainW-pw)/2,bottom:26,w:pw,ox:x,oy:y},o.pbo||{}))}
  if(o.agent)A.ag=fag(el,Object.assign({ox:x+w-470,oy:y+68,css:`left:auto;right:0;top:68px;width:${o.agW||470}px;bottom:0;background:#131316;border-left:1px solid #222327`},o.ago||{}));
  return A}
/* rail label flash: show label of rail item i between a and b, with the item lit */
function railHi(A,i,a,b){const e=A.rail[i],l=e.querySelector('.faRl');on(t=>{const u=eo(prog(t,a,a+.25))*(1-prog(t,b,b+.25));l.style.opacity=u;e.style.background=u>.02?`rgba(138,180,248,${.22*u})`:''})}
/* prompt box. o: x y w (relative to parent) ox oy (absolute offset of parent, for cursor maths) model agent */
function fpb(par,o){const el=mk(par,'fpb','',o.bottom!==undefined?`left:${o.x}px;bottom:${o.bottom}px;width:${o.w}px`:`left:${o.x}px;top:${o.y}px;width:${o.w}px`);
  const ref=mk(el,'fpbRef','');ref.style.display='none';
  const tx=mk(el,'fpbTx','<span class="ph">What do you want to create?</span><span class="ty"></span><span class="fpbCar"></span>');
  const bar=mk(el,'fpbBar','');
  const add=mk(bar,'fpbB ic',I('plus',22)),ag=mk(bar,'fpbB',`${I('spark',18)}Agent`),ins=mk(bar,'fpbB',`${I('edit',17)}Agent Instructions`),st=mk(bar,'fpbB ic',I('sliders',21));
  ins.style.display='none';mk(bar,'fpbSp','');
  const mdl=mk(bar,'fpbB',`<span class="ml">${o.model||'Nano Banana Pro'}</span><span style="color:#80868b">▾</span>`),go=mk(bar,'fpbGo',I('up',24,'#202124',2.4));
  const P={el,ref,tx,bar,add,ag,ins,st,mdl,go,segs:[],clears:[],agK:o.agK||[[0,!!o.agent]],mK:o.mK||[[0,o.model||'Nano Banana Pro']],presses:[],insK:o.insK||[[0,false]]};
  const ty=tx.querySelector('.ty'),ph=tx.querySelector('.ph'),car=tx.querySelector('.fpbCar'),ml=mdl.querySelector('.ml');
  P.type=(text,a,b)=>{P.segs.push({text,a,b});cue('type',a,b)};P.clear=t=>P.clears.push(t);
  P.press=t=>{P.presses.push(t);cue('tick',t)};
  const pos=(e)=>{const r=e.getBoundingClientRect?0:0;return r};
  on(t=>{let s=null;for(const q of P.segs)if(t>=q.a)s=q;for(const c of P.clears)if(s&&c>=s.a&&t>=c)s=null;
    const txt=s?typed(s.text,t,s.a,s.b):'';ty.innerHTML=esc(txt).replace(/@([A-Za-z]+)/g,'<span class="at">@$1</span>');ph.style.display=txt?'none':'inline';
    car.style.opacity=s&&t<s.b+.6?blink(t,true):0;
    const agOn=last(P.agK,t,false);ag.classList.toggle('agOn',agOn);ins.style.display=last(P.insK,t,false)?'flex':'none';
    ml.textContent=last(P.mK,t,'');
    let pr=0;for(const p of P.presses){const u=prog(t,p,p+.3);if(u>0&&u<1)pr=Math.sin(u*Math.PI)}go.style.transform=`scale(${1-pr*.14})`;go.style.background=pr>.05?'#8ab4f8':'#e8eaed'});
  /* absolute centre of a part, for the cursor (parts are laid out by flex, so measure lazily) */
  P.xy=(part)=>{const r=part.getBoundingClientRect(),q=par.getBoundingClientRect();return [o.ox+(r.left-q.left)/1+r.width/2,o.oy+(r.top-q.top)+r.height/2]};
  return P}
/* frame slots in the prompt box: K appear time, fills [[t,'cliff'],[t,'storm']] */
function fslots(P,show,fills){P.ref.style.display='flex';const S=['Add start frame','Add end frame'].map((l,i)=>{const s=mk(P.ref,'fslot',`${I('plus',18)}${l}<div class="fsArt">${art(fills[i][1])}</div>`);
    const fa=s.querySelector('.fsArt');artTick(fa.firstChild,1.5+i*3.2);cue('pop',fills[i][0]);on(t=>{const u=eo(prog(t,fills[i][0],fills[i][0]+.35));fa.style.opacity=u;fa.style.transform=`scale(${lerp(1.2,1,u)})`});return s});
  on(t=>{P.ref.style.opacity=eo(prog(t,show,show+.3));P.ref.style.display=t>=show?'flex':'none'});return S}
/* ingredient chips: items [[t,kind,'Name']] */
function fings(P,show,items){const C=items.map(it=>{const c=mk(P.ref,'fing',`<span class="fiA">${art(it[1])}</span>@${it[2]}`);artTick(c.querySelector('svg'),1.5);showAt(c,it[0],1e9,10);cue('pop',it[0]);return c});
  on(t=>{P.ref.style.display=t>=show?'flex':'none'});return C}
/* popover menu. rows: 'text' | {i,l,s} | '-' | {h}. o: show [a,b], hv [[t,idx]] */
function fpop(par,x,y,w,rows,o={}){const m=mk(par,'fpop','',`left:${x}px;top:${y}px;width:${w}px`);const R=[];
  rows.forEach(r=>{if(r==='-'){mk(m,'fpSep','');return}if(r.h){mk(m,'fpH',r.h);return}const q=typeof r==='string'?{l:r}:r;
    R.push(mk(m,'fpR',`${q.i?`<span style="color:#c4c7cc">${I(q.i,21)}</span>`:''}<span>${q.l}</span>${q.s?`<span class="s">${q.s}</span>`:''}`))});
  if(o.show){const [a,b]=o.show;cue('pop',a);on(t=>{const u=eo(prog(t,a,a+.22)),v=1-prog(t,b,b+.18);m.style.opacity=u*v;m.style.transform=`translateY(${(1-u)*(o.up?-10:10)}px) scale(${lerp(.96,1,u)})`;m.style.display=u*v>.01?'block':'none'})}
  if(o.hv)on(t=>{const k=last(o.hv,t,-1);R.forEach((r,i)=>r.classList.toggle('hv',i===k))});
  return {el:m,R}}
/* model menu: rows [{l,opts,K}] (K = [[t,idx]]), cost [[t,'8 credits']]. o.show [a,b] */
function fmm(par,x,y,rows,o={}){const m=mk(par,'fmm','',`left:${x}px;top:${y}px;width:${o.w||560}px`);const W=(o.w||560)-40;
  const RS=rows.map(r=>{const row=mk(m,'fmRow',`<div class="fmL">${r.l}</div>`),seg=mk(row,'fmSeg',''),k=mk(seg,'fmK','');const n=r.opts.length,ow=(W-8)/n;
    const O=r.opts.map(op=>mk(seg,'fmO',op));
    on(t=>{let ix=last(r.K,t,0),prev=0,t0=-9;for(const q of r.K){if(t>=q[0]){t0=q[0]}}for(let j=0;j<r.K.length;j++){if(r.K[j][0]===t0&&j>0)prev=r.K[j-1][1]}
      const u=eio(prog(t,t0,t0+.25)),pos=lerp(prev,ix,u);k.style.left=(4+pos*ow)+'px';k.style.width=ow+'px';O.forEach((e,j)=>e.style.color=j===ix?'#fff':'#bfc3c8')});
    r.K.slice(1).forEach(q=>cue('tick',q[0]));return {row,seg,O,ow}});
  let C=null;if(o.cost){C=mk(m,'fmCost',`<span>${o.costL||'Cost'}</span><b></b>`);on(t=>{C.querySelector('b').textContent=last(o.cost,t,'')})}
  if(o.show){const [a,b]=o.show;cue('pop',a);on(t=>{const u=eo(prog(t,a,a+.24)),v=1-prog(t,b,b+.2);m.style.opacity=u*v;m.style.transform=`translateY(${(1-u)*14}px) scale(${lerp(.96,1,u)})`;m.style.display=u*v>.01?'block':'none'})}
  /* absolute xy of option j in row i (needs absolute offset of par: o.ox,o.oy) */
  const xy=(i,j)=>{const top=18+i*(22+48+14)+22+24;return [(o.ox||0)+x+20+4+(j+.5)*RS[i].ow,(o.oy||0)+y+top]};
  return {el:m,RS,xy}}
/* agent side panel. o.title. API: user(text,at) agent(html,at) shots(list,at) think(at) */
function fag(par,o={}){const el=mk(par,'fag','',o.css||'');
  const H=mk(el,'fagH',`<span style="color:#c4c7cc">${I('menu',22)}</span><span>${o.title||'New session'}</span><span style="margin-left:auto;color:#9aa0a6">${I('edit',19)}</span><span style="color:#9aa0a6">${I('expand',19)}</span>`);
  const B=mk(el,'fagB','');let pb=null;
  if(o.pb){pb=mk(el,'fpb',`<div class="fpbTx" style="font-size:18px;min-height:50px;padding:14px 18px 4px"><span class="ph">What do you want to create?</span><span class="ty"></span></div><div class="fpbBar"><span class="fpbB ic">${I('plus',20)}</span><span class="fpbB agOn">${I('spark',16)}Agent</span><span class="fpbB ic">${I('sliders',19)}</span><span class="fpbSp"></span><span class="fpbGo" style="width:40px;height:40px">${I('up',21,'#202124',2.4)}</span></div>`,'left:14px;right:14px;bottom:14px;width:auto');B.style.paddingBottom='150px'}
  const A={el,H,B,pb,
    user:(text,at)=>{const e=mk(B,'fagU',esc(text).replace(/@([A-Za-z]+)/g,'<span style="color:#8ab4f8">@$1</span>'));showAt(e,at,1e9,12);cue('pop',at);return e},
    agent:(html,at,d=.6)=>{const e=mk(B,'fagA',html);on(t=>{const u=eo(prog(t,at,at+d));e.style.opacity=u;e.style.clipPath=`inset(0 0 ${(1-u)*100}% 0)`});return e},
    think:(at)=>{const e=mk(B,'fagT','Show thinking ›');showAt(e,at,1e9,6);return e},
    shots:(list,at,step=.22)=>list.map((s,i)=>{const e=mk(B,'fagS',`<span class="th">${art(s[0])}</span><span class="n">Shot ${i+1}</span><span>${s[1]}</span>`);artTick(e.querySelector('svg'),2+i);showAt(e,at+i*step,1e9,12);cue('pop',at+i*step,i);return e})};
  return A}
/* switches: rows [[label, K]] K=[[t,bool]] */
function ftogs(par,rows){return rows.map(r=>{const e=mk(par,'ftg',`<span>${r[0]}</span><span class="sw"><i></i></span>`),sw=e.querySelector('.sw'),k=sw.querySelector('i');
  (r[1]||[]).slice(1).forEach(q=>cue('tick',q[0]));
  on(t=>{const K=r[1]||[[0,false]];let v=last(K,t,false),t0=-9,pv=v;for(let j=0;j<K.length;j++)if(t>=K[j][0]){t0=K[j][0];pv=j?K[j-1][1]:K[j][1]}
    const u=eio(prog(t,t0,t0+.22)),p=lerp(pv?1:0,v?1:0,u);k.style.left=(4+p*22)+'px';k.style.background=p>.5?'#1a73e8':'#9aa0a6';sw.style.background=p>.5?'#8ab4f8':'#3c4043'});return e})}
/* our overlays */
function note(g,html,x,y,a,b=1e9,cls=''){const e=mk(g,'fnote '+cls,html,`left:${x}px;top:${y}px`);showAt(e,a,b,14);cue('pop',a+.02);return e}
function meter(g,x,y,K,o={}){const e=mk(g,'fmet',`<div class="fmT"><span>${o.l||'Free credits today'}</span><b>50</b></div><div class="fmB"><i></i></div><div class="fmD"></div>`,`left:${x}px;top:${y}px`);
  const b=e.querySelector('b'),f=e.querySelector('.fmB i'),d=e.querySelector('.fmD');const max=o.max||50;
  on(t=>{let v=K[0][1],pv=v,t0=-9;for(let j=0;j<K.length;j++)if(t>=K[j][0]){t0=K[j][0];pv=j?K[j-1][1]:K[j][1];v=K[j][1]}
    const u=eio(prog(t,t0,t0+.6)),cv=lerp(pv,v,u);b.textContent=Math.round(cv);f.style.width=(cv/max*100)+'%';
    const dv=v-pv,du=prog(t,t0,t0+.2)*(1-prog(t,t0+1.1,t0+1.5));d.textContent=dv?((dv>0?'+':'−')+Math.abs(dv)):'';d.style.opacity=dv?du:0;d.style.color=dv>0?'#81c995':'#ff9a8a'});
  K.slice(1).forEach(q=>cue('count',q[0],.5));return e}
/* chapter card: the Flow logo over a prompt box that types the chapter name; rail of 12 */
const CHAPF=['What Google Flow is','Credits and the free plan','The models','A tour of the app','Plan your film with the agent','Design your character','Your first clip','Frames and ingredients','Fix any shot','Build the scene','The free-plan budget','Before you post'];
function chapter(n,end){const t0=_last;return seq('CH'+n,end,{},g=>{
  const c=mk(g,'fch','');const lg=document.createElement('img');lg.src=LG('google_flow.svg');lg.className='fchL';c.appendChild(lg);PRELOAD.push(LG('google_flow.svg'));
  const box=mk(c,'fchBox',`<div class="fchTx"><span class="ph">What do you want to create?</span><span class="ty"></span><span class="fpbCar" style="display:inline-block;width:3px;height:42px;background:#eef1f5;vertical-align:-7px;margin-left:2px"></span></div>
    <div class="fchBar fpb" style="position:static;background:none;border:0;box-shadow:none"><span class="fpbB ic" style="color:#c4c7cc">${I('plus',22)}</span><span class="fpbB" style="color:#c4c7cc">${I('spark',18)}Agent</span><span class="fpbSp"></span><span class="fpbGo">${I('up',24,'#202124',2.4)}</span></div>`);
  const rail=mk(c,'fchRail',''),R=mkRail(rail,12);const ty=box.querySelector('.ty'),ph=box.querySelector('.ph'),car=box.querySelector('.fpbCar'),go=box.querySelector('.fpbGo');
  const a=t0+.35,b=a+.45,cc=b+.2,d=cc+Math.min(1.3,CHAPF[n-1].length*.045);cue('chime',t0+.2);cue('type',a,b);cue('type',cc,d);cue('tick',d+.35);
  on(t=>{const bi=eo(prog(t,t0+.02,t0+.35));c.style.opacity=bi;c.style.transform=`translateY(${(1-bi)*20}px)`;lg.style.opacity=eo(prog(t,t0+.1,t0+.5));
    const s=typed('Chapter '+n,t,a,b);const s2=typed(' · '+CHAPF[n-1],t,cc,d);ty.innerHTML=(s?`<span class="n">${s}</span>`:'')+esc(s2);ph.style.display=s?'none':'inline';car.style.opacity=t<d+.3?blink(t,true):0;
    const pr=Math.sin(clamp(prog(t,d+.35,d+.65),0,1)*Math.PI);go.style.transform=`scale(${1-pr*.14})`;go.style.background=pr>.05?'#8ab4f8':'#e8eaed';
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.1+i*.03,t0+.35+i*.03));const k=i===n-1?eo(prog(t,d+.4,d+.8)):1;e.style.background=i<n?`rgb(${lerp(42,246,k)},${lerp(49,180,k)},${lerp(66,83,k)})`:'#2a3142'});
    g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-120,50,eo(prog(t,t0,end)))}px)`})})}
/* real page shown as a still 1440x900 viewport (about page): fits the screen like page() */
function vpage(g,name,K){const bw=pg(g,name+'.jpg',900,'#000');bw.root.style.cssText+='left:139px;top:46px;transform:scale(1.14);transform-origin:0 0';cam(bw,K||[[0,V(0,0,1440)]]);return bw}
/* a small floating card with an illustrated picture */
function pic(g,kind,x,y,w,o={}){const e=mk(g,'ft','',`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w*9/16}px;box-shadow:0 40px 90px rgba(0,0,0,.6);border:1.5px solid #2b3245`);const A=mk(e,'ftArt',art(kind));
  on(t=>artTick(A.firstChild,Math.max(0,t-(o.t0||0))));if(o.at!==undefined)enter(e,o.at,{dy:o.dy||26,snd:o.snd});return e}
/* a real page scene: starts on region box=[x,y,w] at sc.a, drifts to box2 (default: 6% closer) by end. hls [[key,t,(t1)]] */
function RP(id,end,name,box,hls=[],o={}){return seq(id,end,o,g=>{const a=_last-.3,b2=o.box2||[box[0]+box[2]*.03,box[1]+box[2]*.015,box[2]*.94];
  const bw=page(g,name,[[a,V(...box)],[end,V(...b2)]]);hls.forEach(h=>{const r=Array.isArray(h[0])?h[0]:BX[name][h[0]];if(!r)throw new Error('no box '+name+'.'+h[0]);hl(bw,r,h[1],h[2])});if(o.fn)o.fn(g,bw)})}
/* real help page, framed automatically on its first highlight: column x 140..990 */
function RA(id,end,name,hls,o={}){const B=BX[name],k0=hls[0][0],r=(Array.isArray(k0)?k0:B[k0])[0],w=o.w||850,vh=810*w/1440;
  const y=clamp(r[1]-(o.up===undefined?190:o.up),0,Math.max(0,B._h-vh));return RP(id,end,name,[o.x===undefined?140:o.x,y,w],hls,o)}
/* horizontal bars: items [{n,v,at,col,sub,fmt}] o {x,y,w,max,gap,labW,unit} */
function fbars(g,items,o){const gap=o.gap||120,labW=o.labW||430;return items.map((it,i)=>{const y=o.y+i*gap;
  const l=mk(g,'','',`position:absolute;left:${o.x}px;top:${y}px;width:${labW}px;font:600 30px Inter;color:#eef1f5;white-space:nowrap`);l.innerHTML=it.n+(it.sub?`<div style="font:500 20px Inter;color:#9fb0cc;margin-top:4px">${it.sub}</div>`:'');
  const tr=mk(g,'','',`position:absolute;left:${o.x+labW}px;top:${y+6}px;width:${o.w}px;height:44px;border-radius:10px;background:#162033`),f=mk(tr,'','',`position:absolute;left:0;top:0;bottom:0;border-radius:10px;background:${it.col||'#f6b453'};width:0`);
  const v=mk(g,'','',`position:absolute;top:${y+2}px;font:700 40px 'Inter Display','Inter';color:#eef1f5;white-space:nowrap`);cue('pop',it.at,i);
  on(t=>{const a=eo(prog(t,it.at-.05,it.at+.25)),u=eio(prog(t,it.at,it.at+.8));[l,tr,v].forEach(e=>e.style.opacity=a);const wv=o.w*it.v/o.max*u;f.style.width=wv+'px';v.style.left=(o.x+labW+wv+20)+'px';v.textContent=(it.fmt||(x=>Math.round(x)))(it.v*u)+(o.unit||'')});return {l,tr,v}})}
/* a model card */
function mcard(g,ic,name,sub,x,y,w,col='#8ab4f8',z=1){return mk(g,'fcard',`<div style="display:flex;align-items:center;gap:18px">${I(ic,44,col,1.8)}<div><div class="fcH">${name}</div><div class="fcS">${sub}</div></div></div>`,`left:${x/z}px;top:${y/z}px;width:${w/z}px;zoom:${z}`)}
function key(g,txt,x,y,at,o={}){const e=mk(g,'fkey',txt,`left:${x}px;top:${y}px`);enter(e,at,{dy:20,snd:null});
  (o.press||[]).forEach(p=>cue('tick',p));on(t=>{let pr=0;for(const p of o.press||[]){const u=prog(t,p,p+.35);if(u>0&&u<1)pr=Math.max(pr,Math.sin(u*Math.PI))}
    const lit=(o.lit||[]).some(q=>t>=q[0]&&t<q[1]);e.style.boxShadow=`0 ${lerp(12,3,pr)}px 0 #0b0f19,0 30px 60px rgba(0,0,0,.45)`;e.style.marginTop=(pr*9)+'px';e.style.borderColor=lit||pr>.05?'#f6b453':'#34405a';e.style.color=lit||pr>.05?'#ffe2b0':'#eef1f5'});return e}
/* profile menu (illustration) */
function profile(par,x,y,o={}){const p=mk(par,'fpop',`<div style="display:flex;align-items:center;gap:14px;padding:10px 12px 14px"><span class="faAv" style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#f6b453,#d97a3a);display:flex;align-items:center;justify-content:center;font:600 24px Inter;color:#1a1206">K</span><div><div style="font:500 20px Inter;color:#e8eaed">Your Google Account</div><div style="font:400 16px Inter;color:#9aa0a6;margin-top:3px">Google Flow credits <b class="cr" style="color:#ffe2b0">50</b></div></div></div><div class="fpSep"></div>`,`left:${x}px;top:${y}px;width:${o.w||440}px`);
  const rows=o.rows||[{i:'person',l:'Create avatar'},{i:'eye',l:'Visible watermarking'}];const R=rows.map(r=>mk(p,'fpR',`<span style="color:#c4c7cc">${I(r.i,21)}</span><span>${r.l}</span>`));
  if(o.tog){const sw=mk(R[o.tog.row],'sw','<i></i>','margin-left:auto;width:46px;height:26px;border-radius:13px;background:#3c4043;position:relative');const k=sw.firstChild;k.style.cssText='position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#9aa0a6';
    on(t=>{const v=last(o.tog.K,t,false);k.style.left=v?'23px':'3px';k.style.background=v?'#1a73e8':'#9aa0a6';sw.style.background=v?'#8ab4f8':'#3c4043'})}
  if(o.show){const [a,b]=o.show;cue('pop',a);on(t=>{const u=eo(prog(t,a,a+.22))*(1-prog(t,b,b+.2));p.style.opacity=u;p.style.transform=`translateY(${(1-u)*-10}px)`;p.style.display=u>.01?'block':'none'})}
  if(o.hv)on(t=>{const k=last(o.hv,t,-1);R.forEach((r,i)=>r.classList.toggle('hv',i===k))});return {el:p,R}}
/* edit view (illustration): kind on the player, history [[kind,label]], o.on index of current, o.title */
function fedit(g,o){const el=mk(g,'fa','',`left:${o.x??160}px;top:${o.y??80}px;width:${o.w??1600}px;height:${o.h??920}px`);const W0=o.w??1600,H0=o.h??920;
  const ev=mk(el,'fev','');mk(ev,'fevTop',`<span style="color:#c4c7cc">${I('back',24)}</span><span>${o.title||'Shot'}</span><span style="margin-left:auto;display:flex;gap:16px;color:#c4c7cc">${I('info',22)}${I('heart',22)}${I('dl',22)}${I('share',22)}${I('dots',22)}</span><span class="fbtn o" style="height:40px;font-size:17px">${I('hist',19)}History</span><span class="fbtn" style="height:40px;font-size:17px">Done</span>`);
  const pw=W0-330-80,ph=pw*9/16>H0-260?(H0-260):pw*9/16,pW=ph*16/9;const P=mk(ev,'fevP','',`left:${40+(pw-pW)/2}px;top:90px;width:${pW}px;height:${ph}px`);
  const layers=(o.player||[[0,o.kind]]).map(q=>{const d=mk(P,'',art(q[1]),'position:absolute;inset:0');return [q[0],d]});
  const scr=mk(ev,'fevScr','',`left:${40+(pw-pW)/2}px;top:${90+ph+22}px;width:${pW}px`);const si=mk(scr,'','');
  const H=mk(ev,'fevH','');mk(H,'',`<div style="font:500 17px Inter;color:#9aa0a6;margin-bottom:14px">History</div>`);
  const V=(o.hist||[]).map((q,i)=>{const v=mk(H,'fevV','',`${q[2]!==undefined?'opacity:0':''}`);mk(v,'ftArt',art(q[0]));artTick(v.querySelector('svg'),1.5);const l=mk(H,'fevVl',esc(q[1]));if(q[2]!==undefined){showAt(v,q[2],1e9,10);showAt(l,q[2],1e9,10);cue('pop',q[2])}return v});
  on(t=>{let cur=layers[0][1];layers.forEach(([a,d])=>{if(t>=a)cur=d});layers.forEach(([a,d],i)=>{const vis=d===cur;d.style.opacity=vis?1:0;if(vis)artTick(d.firstChild,t-a)});
    const k=last(o.onK||[[0,0]],t,0);V.forEach((v,i)=>v.classList.toggle('on',i===k));si.style.width=((((t-(o.t0||0))%8)/8)*100)+'%'});
  return {el,ev,P,scr,H,V,pX:(o.x??160)+40+(pw-pW)/2,pY:(o.y??80)+90,pW,ph}}
/* Scenebuilder (illustration). clips [kind...], order K [[t,[idx...]]], trim [[t,i,from,to]] (fraction of clip trimmed at start), play [a,b] playhead sweep */
function fsb(g,o){const x=o.x??160,y=o.y??80,w=o.w??1600,h=o.h??920;const el=mk(g,'fsb','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);
  mk(el,'',`<span style="color:#c4c7cc">${I('back',24)}</span><span style="font:500 21px Inter;color:#e8eaed">Scene · The Keeper</span><span style="margin-left:auto;display:flex;gap:12px;align-items:center"><span class="fbtn o sbdl" style="height:42px;font-size:17px;position:relative">${I('dl',19)}Download</span></span>`,'position:absolute;left:22px;right:22px;top:14px;height:44px;display:flex;align-items:center;gap:14px');
  const pw=880,ph=495,P=mk(el,'','',`position:absolute;left:${(w-pw)/2}px;top:84px;width:${pw}px;height:${ph}px;border-radius:14px;overflow:hidden;background:#000`);
  const L=o.clips.map(k=>{const d=mk(P,'',art(k),'position:absolute;inset:0;opacity:0');return d});
  const tr=mk(el,'fsbTr','',`left:40px;right:40px;top:${h-170}px`);const TW=w-80-16,cw=TW/o.clips.length;
  const C=o.clips.map((k,i)=>{const c=mk(tr,'fsbC','',`left:${8+i*cw}px;width:${cw-8}px`);mk(c,'ftArt',art(k));artTick(c.querySelector('svg'),2+i);const h1=mk(c,'hd','','left:0;border-radius:8px 0 0 8px'),h2=mk(c,'hd','','right:0;border-radius:0 8px 8px 0');return {c,h1,h2}});
  const ph_=mk(tr,'fsbPh','','left:8px');
  on(t=>{let ord=o.clips.map((_,i)=>i),pv=ord,t0=-9;for(const q of o.order||[])if(t>=q[0]){pv=ord;ord=q[1];t0=q[0]}
    const u=eio(prog(t,t0,t0+.6));let tw=[];o.clips.forEach((_,i)=>{let f=0;for(const q of o.trim||[])if(q[1]===i){f=lerp(q[2],q[3],eio(prog(t,q[0],q[0]+.5)))}tw[i]=f});
    o.clips.forEach((_,i)=>{const a=pv.indexOf(i),b=ord.indexOf(i);const pos=lerp(a,b,u);C[i].c.style.left=(8+pos*cw)+'px';C[i].c.style.zIndex=a!==b?3:1;C[i].c.style.transform=a!==b?`translateY(${-Math.sin(u*Math.PI)*24}px)`:'';
      C[i].c.style.clipPath=`inset(0 0 0 ${tw[i]*100}%)`;const hs=(o.hand||[]).some(q=>q[1]===i&&t>=q[0]&&t<q[2]);C[i].h1.style.opacity=hs?1:0;C[i].h2.style.opacity=hs?1:0;C[i].h1.style.left=(tw[i]*(cw-8))+'px'});
    let p=0;if(o.play)p=prog(t,o.play[0],o.play[1]);ph_.style.left=(8+p*TW)+'px';const k=Math.min(o.clips.length-1,Math.floor(p*o.clips.length));const ci=ord[k];
    L.forEach((d,i)=>{d.style.opacity=i===ci?1:0;if(i===ci)artTick(d.firstChild,(p*o.clips.length-k)*8)})});
  return {el,C,tr,cw,dl:el.querySelector('.sbdl'),x,y,w,h}}
