/* mkit.js: video 7 (Every AI model explained) helpers, loaded after kit.js. A field guide: every model is an element tile coloured by its lab. */
function drawBg(t){const ox=(t*6)%60,oy=(t*3.5)%60,gx=50+Math.sin(t*.09)*18,gy=42+Math.cos(t*.07)*12;
  $('bg').style.background=`radial-gradient(ellipse 58% 55% at ${gx}% ${gy}%,rgba(70,96,140,.20),rgba(0,0,0,0) 70%),linear-gradient(rgba(150,170,200,.045) 1px,transparent 1px) ${ox}px ${oy}px/60px 60px,linear-gradient(90deg,rgba(150,170,200,.045) 1px,transparent 1px) ${ox}px ${oy}px/60px 60px,#0b0e13`;}
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{ant_:'platform.claude.com/docs/en/models/overview',oai_:'developers.openai.com/api/docs/pricing',g_carbon:'ai.google.dev/gemini-api/docs/pricing',g_neon:'ai.google.dev/gemini-api/docs/pricing',g_hyd:'ai.google.dev/gemini-api/docs/pricing',
  g_app:'support.google.com/gemini/answer/18648722',x_grok:'docs.x.ai/developers/models',x_img:'docs.x.ai/developers/models/grok-imagine-image-2.0',x_vid:'docs.x.ai/developers/models/grok-imagine-video-1.5',
  meta_wonder:'about.fb.com/news/2026/10/introducing-muse-wonder-models',meta_spark:'about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs',spark_open:'research.meta.ai/blog/muse-spark-open',
  kimi_hf:'huggingface.co/moonshotai/Kimi-K3.1-Pro',tml_hf:'huggingface.co/thinkingmachines/Inkling-2-Small',aa_lb:'artificialanalysis.ai/leaderboards/models',aa_home:'artificialanalysis.ai',aa_opus:'artificialanalysis.ai/models/claude-opus-5-5',
  aa_carbon:'artificialanalysis.ai/articles/gemini-4-carbon-new-number-1',vids:'blog.google/products-and-platforms/products/workspace/omni-1-2-flash-google-vids',flow_:'flow.google.com/about'});
const LG=f=>'../assets/logos/'+f;
const LAB={ant:{c:'#e08a66',n:'Anthropic',lg:'claude_spark.png'},oai:{c:'#41d39a',n:'OpenAI',lg:'openai_blossom_white.svg'},goo:{c:'#6ea8ff',n:'Google',lg:'gemini_sparkle.svg'},
  sxs:{c:'#c3cad4',n:'SpaceXSI',lg:'spacex_x_white.svg'},met:{c:'#b18cff',n:'Meta',lg:'meta.svg',plate:1},opn:{c:'#4fd1c5',n:'Open weights'},med:{c:'#f2c14e',n:'Images and video'}};
/* every model in the video: s symbol, n name, v version, l lab, f footer */
const MD={hk:{s:'Hk',n:'Haiku',v:'5.5',l:'ant',f:'from $0.10'},sn:{s:'Sn',n:'Sonnet',v:'5.5',l:'ant',f:'$2 / $10'},op:{s:'Op',n:'Opus',v:'5.5',l:'ant',f:'$4 / $20'},fb:{s:'Fb',n:'Fable',v:'5.2',l:'ant',f:'$8 / $40'},my:{s:'My',n:'Mythos',v:'5.2',l:'ant',f:'vetted orgs'},
  lu:{s:'Lu',n:'Luna',v:'6',l:'oai',f:'low cost'},te:{s:'Te',n:'Terra',v:'6.1',l:'oai',f:'balanced'},so:{s:'So',n:'Sol',v:'6.2',l:'oai',f:'$2 / $10'},as:{s:'As',n:'Astra',v:'6.2',l:'oai',f:'$8 / $40'},
  h:{s:'H',n:'Hydrogen',v:'4',l:'goo',f:'$1.50 / $7.50'},ne:{s:'Ne',n:'Neon',v:'4',l:'goo',f:'$3 / $15'},ar:{s:'Ar',n:'Argon',v:'4',l:'goo',f:'13 Oct'},c:{s:'C',n:'Carbon',v:'4',l:'goo',f:'$2 / $10 for now'},
  gk:{s:'Gk',n:'Grok',v:'4.7',l:'sxs',f:'$2 / $6'},gi:{s:'Gi',n:'Imagine Image',v:'2.0',l:'sxs',f:'from 4¢ an image'},gv:{s:'Gv',n:'Imagine Video',v:'1.5',l:'sxs',f:'from 8¢ a second'},
  sp:{s:'Sp',n:'Muse Spark',v:'',l:'met',f:'April'},wo:{s:'Wo',n:'Muse Wonder',v:'',l:'met',f:'$4 / $20'},wf:{s:'Wf',n:'Wonder Full',v:'',l:'met',f:'Muse Code only'},spo:{s:'Op',n:'Spark Open',v:'',l:'met',f:'open weights'},gl:{s:'Gl',n:'Muse Glimmer',v:'',l:'met',f:'open weights'},
  dp:{s:'Ds',n:'DeepSeek V4-Pro',v:'V4',l:'opn',f:'1.6T params'},df:{s:'Df',n:'DeepSeek V4-Flash',v:'V4',l:'opn',f:'284B params'},ki:{s:'Ki',n:'Kimi K3.1 Pro',v:'K3.1',l:'opn',f:'weights 4 Nov'},qw:{s:'Qw',n:'Qwen4-Max',v:'4',l:'opn',f:'API only'},gm:{s:'Gm',n:'GLM-5.3',v:'5.3',l:'opn',f:'Z.ai'},ik:{s:'In',n:'Inkling 2 Small',v:'2',l:'opn',f:'Apache 2.0'},
  nb:{s:'Nb',n:'Nano Banana Pro',v:'',l:'med',f:'images'},ve:{s:'Ve',n:'Veo',v:'3.1',l:'med',f:'video'},om:{s:'Om',n:'Omni Flash',v:'1.2',l:'med',f:'video'}};
function img(par,src,css){const e=document.createElement('img');e.src=src;e.className='mdlogo';e.style.cssText=css||'';par.appendChild(e);PRELOAD.push(src);return e}
/* a lab's logo at (x,y) with height h; logos drawn dark go on a light plate */
function logo(g,lab,x,y,h){const L=typeof lab==='string'?LAB[lab]:lab;if(L.plate){const p=mk(g,'mdlp','',`left:${x}px;top:${y}px;height:${h}px;padding:0 ${h*.28}px`);const i=img(p,LG(L.lg),`position:static;height:${h*.48}px`);return p}
  return img(g,LG(L.lg),`left:${x}px;top:${y}px;height:${h}px`)}
/* element tile. o.f overrides the footer, o.n the name */
function tile(g,key,x,y,s,o={}){const m=MD[key],L=LAB[m.l],h=Math.round(s*1.12);
  const e=mk(g,'mdt',`<div class="mdtB" style="background:${L.c}"></div><div class="mdtV" style="left:${s*.1}px;top:${s*.11}px;font-size:${Math.max(13,s*.12)}px">${m.v}</div><div class="mdtS" style="top:${s*.25}px;font-size:${s*.42}px;color:${L.c}">${m.s}</div><div class="mdtM" style="top:${s*.71}px;font-size:${Math.max(13,s*(o.ns||.115))}px">${o.n||m.n}</div><div class="mdtF" style="top:${s*.9}px;font-size:${Math.max(12,s*.095)}px">${o.f===undefined?m.f:o.f}</div>`,`left:${x}px;top:${y}px;width:${s}px;height:${h}px;color:${L.c}`);
  return e}
/* light a tile up between a and b (glow ring in its lab colour) */
function lit(e,a,b=1e9){on(t=>{const u=eo(prog(t,a,a+.3))*(1-prog(t,b,b+.3));e.style.boxShadow=`0 0 0 ${u*5}px ${e.style.color.replace('rgb','rgba').replace(')',`,${.28*u})`)},0 24px 60px rgba(0,0,0,.45)`;e.style.borderColor=u>.02?e.style.color:'#262f3c'})}
const CHAP=['How to read a model name','Claude, from Anthropic','GPT, from OpenAI','Gemini, from Google','Grok and Meta','The open models','Beyond chat','Who\'s best right now','Which one to use'];
/* chapter card: a model picker; the highlight moves to this chapter and it is ticked */
function chapter(n,end){const t0=_last;return seq('CH'+n,end,{},g=>{
  const box=mk(g,'mdch','','top:190px');const bt=mk(box,'mdchB',`<span class="mdchN">${String(n).padStart(2,'0')}</span><span class="mdchT"></span><span class="mdchV"></span>`);
  const list=mk(box,'mdchL'),hi=mk(list,'mdchH');const R=CHAP.map((c,i)=>mk(list,'mdchR',`<span class="mdchI">${i+1}</span>${c}<span class="mdchC">${CK(30,'#f2c14e')}</span>`));
  const tt=bt.querySelector('.mdchT'),ck=R[n-1].querySelector('.mdchC'),from=Math.max(0,n-2);
  const a=t0+.25,b=a+.55,c=b+.3;cue('chime',t0+.2);cue('tick',b);cue('pop',c);
  on(t=>{const bi=eo(prog(t,t0+.02,t0+.32));box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*18}px) scale(${lerp(.97,1,bi)})`;
    const k=eio(prog(t,a,b));hi.style.top=(10+lerp(from,n-1,k)*66+4)+'px';
    R.forEach((r,i)=>{r.style.color=i===n-1?'#eef1f5':(i<n-1?'#5f6976':'#9aa4b2');r.style.opacity=eo(prog(t,t0+.05+i*.025,t0+.3+i*.025))});
    ck.style.opacity=eo(prog(t,c,c+.2));ck.style.transform=`scale(${lerp(.6,1,eback(prog(t,c,c+.35)))})`;
    tt.textContent=typed(CHAP[n-1],t,c+.1,c+.1+Math.min(1,CHAP[n-1].length*.03));
    g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-140,50,eo(prog(t,t0,end)))}px)`})})}
/* real page that fills the screen */
function page(g,name,K){const bw=pg(g,name+'.jpg',BX[name]._h,'#fff');bw.root.style.cssText+='left:139px;top:46px;transform:scale(1.14);transform-origin:0 0';cam(bw,K);return bw}
function panel(g,o){const e=mk(g,'mdp',`<div class="mdpH">${o.title||''}</div><div class="mdpB"></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);const bd=e.querySelector('.mdpB');bd.style.height=(o.h-58)+'px';return {el:e,body:bd}}
function chip(g,html,x,y,cls){return mk(g,'mdchip '+(cls||''),html,`left:${x}px;top:${y}px`)}
function lab(g,html,x,y,css){return mk(g,'mdk',html,`left:${x}px;top:${y}px;${css||''}`)}
function svgLayer(g){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','mdw');s.setAttribute('viewBox','0 0 1920 1080');g.appendChild(s);return s}
function wire(s,o){const p=document.createElementNS('http://www.w3.org/2000/svg','path');const c=o.c===undefined?0:o.c;
  const mx=(o.x1+o.x2)/2,my=(o.y1+o.y2)/2-c;p.setAttribute('d',o.d||`M${o.x1} ${o.y1} Q${mx} ${my} ${o.x2} ${o.y2}`);p.setAttribute('fill','none');p.setAttribute('stroke',o.col||'#3a4554');p.setAttribute('stroke-width',o.w||3);p.setAttribute('stroke-linecap','round');s.appendChild(p);
  let len=null;const d=o.d0||.6;
  on(t=>{if(len===null)len=p.getTotalLength();if(o.flow&&t>o.a+d){p.setAttribute('stroke-dasharray',o.flow);p.setAttribute('stroke-dashoffset',-(t-o.a)*(o.speed||60))}else{p.setAttribute('stroke-dasharray',len);p.setAttribute('stroke-dashoffset',len*(1-eio(prog(t,o.a,o.a+d))))}
    p.style.opacity=o.out!==undefined?1-prog(t,o.out,o.out+.3):1});return p}
/* horizontal bars: items [{n, v, lab, at, tag, key}] ; o {x,y,w,max,gap,labW,fmt} */
function hbars(g,o){const gap=o.gap||74,labW=o.labW||430,fmt=o.fmt||(v=>Math.round(v));const R=[];
  o.items.forEach((it,i)=>{const top=o.y+i*gap,L=LAB[it.lab];
    const r=mk(g,'mdbr','',`left:${o.x}px;top:${top}px;width:${labW+o.w+200}px`);
    const lb=mk(r,'mdbrL',`<span style="width:12px;height:12px;border-radius:3px;background:${L.c}"></span>${it.n}`,`width:${labW}px`),tr=mk(r,'mdbrT','',`left:${labW}px;width:${o.w}px`),f=mk(tr,'mdbrF','',`background:${L.c}`),v=mk(r,'mdbrV','');
    cue('pop',it.at,i);on(t=>{const u=eio(prog(t,it.at,it.at+.7)),a=eo(prog(t,it.at-.05,it.at+.25))*(it.dimAt?lerp(1,.35,prog(t,it.dimAt,it.dimAt+.4)):1)*(it.dimAt2?lerp(1,1/.35,prog(t,it.dimAt2,it.dimAt2+.4)):1);r.style.opacity=Math.min(1,a);
      const wv=o.w*it.v/o.max*u;f.style.width=wv+'px';v.style.left=(labW+wv+18)+'px';v.innerHTML=fmt(it.v*u)+(it.tag&&t>(it.tagAt||0)?`<span class="mdbrE" style="opacity:${eo(prog(t,it.tagAt||it.at,(it.tagAt||it.at)+.3))}">${it.tag}</span>`:'')});R.push(r)});return R}
/* horizontal timeline; ev [{x(0..1), dt, lb, at, up}] */
function tline(g,o){const bar=mk(g,'mdtl','',`left:${o.x}px;top:${o.y}px;width:${o.w}px`),fill=mk(bar,'mdtlF');
  const E=o.ev.map(v=>{const e=mk(g,'mdev',`<div class="mdevD">${v.dt}</div><div class="mdevP"></div><div class="mdevL">${v.lb||''}</div>`,`left:${o.x+v.x*o.w}px;top:${o.y-(v.up?178:46)}px`);if(v.up)e.style.cssText+=';display:flex;flex-direction:column-reverse';enter(e,v.at,{dy:24});return e});
  on(t=>{let f=0;o.ev.forEach(v=>{if(t>=v.at)f=Math.max(f,v.x)});fill.style.width=(o.w*f)+'px'});return {bar,E}}
/* a menu like an app's model picker (illustration) */
function menu(g,rows,x,y,o={}){const m=mk(g,'mdmenu','',`left:${x}px;top:${y}px;width:${o.w||560}px`);return rows.map(r=>mk(m,'mdmR',r)).concat([m])}
const N=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const ILL=(g,x,y)=>lab(g,'illustration',x,y,'font:500 19px Inter;color:#5f6976');
function finish(){if(Math.abs(_last-DUR)>1e-6)throw new Error('scenes end at '+_last+' but page lasts '+DUR);window.SCENES=SCN.map(s=>[s.id,s.a,s.b]);window.CUES=CUES.filter(c=>c[1]>=0&&c[1]<=DUR-.3);
  window.ready=document.fonts.ready.then(()=>Promise.all(['500 54px Inter','600 34px Inter','700 34px Inter','700 120px "Inter Display"','400 25px JBM','500 25px JBM','600 22px JBM','700 22px JBM'].map(f=>document.fonts.load(f).catch(()=>0)))).then(()=>preloadAll()).then(()=>true)}
