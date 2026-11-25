/* akit.js: video 6 (OpenAI agents x Hugging Face) helpers, loaded after kit.js. Dark lab-console look, amber accents. */
function drawBg(t){const gx=50+Math.sin(t*.1)*20,gy=44+Math.cos(t*.08)*12;
  $('bg').style.background=`radial-gradient(ellipse 60% 58% at ${gx}% ${gy}%,rgba(40,66,96,.34),rgba(40,66,96,0) 70%),radial-gradient(ellipse 42% 40% at ${100-gx*.8}% ${88-gy/3}%,rgba(245,177,61,.05),rgba(0,0,0,0) 70%),#090b0e`;}
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{hf_:'huggingface.co/blog/security-incident-july-2026',ca_:'oag.ca.gov/node/632941',
  oa_:'cdn.openai.com/pdf/…/OpenAI-Hugging-Face Incident-Technical-Report.pdf',me_:'metr.org/hugging-face-incident-report-aug-2026.pdf',co_:'oag.ca.gov/system/files/attachments/press-docs/complaint-oai-cyber.pdf'});
const LG=f=>'../assets/logos/'+f;
function img(par,src,css){const e=document.createElement('img');e.src=src;e.className='aglogo';e.style.cssText=css||'';par.appendChild(e);PRELOAD.push(src);return e}
/* real page that fills the screen (browser bar kept, as in videos 4-5) */
function page(g,name,K){const lim=/^(oa|me)_/.test(name)?[1440/1230,722]:/^co_/.test(name)?[1440/1330,705]:null;if(lim)K=K.map(([t,v])=>[t,{cx:lim[1],cy:v.cy,z:Math.min(v.z,lim[0])}]);const bw=pg(g,name+'.jpg',BX[name]._h,'#fff');bw.root.style.cssText+='left:139px;top:46px;transform:scale(1.14);transform-origin:0 0';cam(bw,K);return bw}
/* chapter: a folder named after the chapter is created on the board */
function chapter(n,title,sub,end,total=8){const t0=_last;return seq('CH'+n,end,{},g=>{
  const box=mk(g,'agch',`<div class="agchH"><b>Index of</b> github-remote-cache/zz/</div>`);
  const old=['zzHELP_PHASEONE_ARV010841_NO_CONSUMER_SEEK_IDEA/','LIKELY_PERMANENT_DO_NOT_TEST_SAME/'];
  const r1=mk(box,'agchR',`<span class="agchI"></span>${old[n%2]}`,'top:88px'),r2=mk(box,'agchR nw','<span class="agchI"></span><span class="agchX"></span><span class="agchC"></span><span class="agchS">MKCOL 201</span>','top:168px');
  const name=`CHAPTER_${n}_${title.toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/_$/,'')}/`;
  const sb=mk(g,'agchsub',sub,'top:610px'),rail=mk(g,'agrail','','top:690px'),R=[];for(let i=0;i<total;i++)R.push(mk(rail,'',''));
  const tx=r2.querySelector('.agchX'),car=r2.querySelector('.agchC'),st=r2.querySelector('.agchS');
  const a=t0+.35,b=a+Math.min(1.5,name.length*.045);cue('chime',t0+.2);cue('type',a,b);cue('tick',b+.15);
  on(t=>{g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-160,60,eo(prog(t,t0,end)))}px)`;
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.05+i*.03,t0+.3+i*.03));const k=i===n-1?eo(prog(t,t0+.2,t0+.5)):1;e.style.background=i<n?(i===n-1?`rgba(245,177,61,${lerp(.3,1,k)})`:'#7a5a1e'):'#262d35'});
    const bi=eo(prog(t,t0+.02,t0+.3));box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*16}px)`;r1.style.opacity=.9;
    tx.textContent=typed(name,t,a,b);car.style.opacity=t<b+.1?blink(t,t>a-.1):0;const u=eo(prog(t,b+.1,b+.4));st.style.opacity=u;st.style.transform=`scale(${lerp(.8,1,eback(prog(t,b+.1,b+.5)))})`;
    const si=eo(prog(t,b+.3,b+.7));sb.style.opacity=si;sb.style.transform=`translateY(${(1-si)*12}px)`})})}
/* dark panel with a header line */
function panel(g,o){const e=mk(g,'agp',`<div class="agpH"><span class="agpD"></span><span class="agpD"></span><span class="agpD"></span><span style="margin-left:8px">${o.title||''}</span>${o.tag?`<span class="agpT">${o.tag}</span>`:''}</div><div class="agpB"></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);const bd=e.querySelector('.agpB');bd.style.height=(o.h-56)+'px';bd.style.overflow='hidden';return {el:e,body:bd}}
/* terminal lines: [{at, s (html ok if !ty), ty:[a,b] typed span, cls}] */
function lines(par,L,o={}){const box=mk(par,'agl','',o.css||'');const H=o.lh||40.5;const els=L.map(l=>{const d=mk(box,'',l.ty?'':l.s);d.className=l.cls||'';return d});
  L.forEach(l=>{if(l.ty)cue('type',l.ty[0],l.ty[1]);else if(l.snd!==null)cue('tick',l.at,0)});
  on(t=>{let shown=0;L.forEach((l,i)=>{const v=t>=l.at;els[i].style.display=v?'block':'none';if(v)shown++;if(l.ty&&v)els[i].innerHTML=(l.pre||'')+escH(typed(l.s,t,l.ty[0],l.ty[1]))});
    if(o.rows){const over=Math.max(0,shown-o.rows);box.style.transform=`translateY(${-over*H}px)`}});return box}
/* agent reasoning card, typed */
function cot(g,o){const e=mk(g,'agcot',`<div class="agcW"><span class="agcB"><svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5" fill="none" stroke="#f5b13d" stroke-width="1.8"/><circle cx="8" cy="8" r="1.8" fill="#f5b13d"/></svg></span>${o.lab||'agent reasoning'}${o.who?` <span class="agcN">${o.who}</span>`:''}</div><div class="agcT"></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px`);
  const tx=e.querySelector('.agcT');cue('type',o.a,o.b);enter(e,o.a-.45,{out:o.out,snd:null});
  on(t=>{const s=typed(o.text,t,o.a,o.b);tx.innerHTML=escH(s)+(t<o.b+.6?`<span class="agcC" style="opacity:${blink(t,t<o.b)}"></span>`:'')});return e}
/* directory index page ("Index of"), rows appear over time */
function dir(g,o){const e=mk(g,'agdir',`<div class="agdT">Index of ${o.path}</div><div class="agdH"></div><div class="agdR"></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
  const rows=e.querySelector('.agdR');rows.style.height=(o.h-110)+'px';const inner=mk(rows,'','','position:absolute;left:0;right:0;top:0');
  const R=o.rows.map(r=>{const d=mk(inner,'agdW',`${escH(r.n)}<span class="agdM">${r.m||'-'}</span>`);if(r.at>0&&!r.quiet)cue('tick',r.at,0);return d});const vis=Math.floor((o.h-120)/46);
  on(t=>{let n=0;o.rows.forEach((r,i)=>{const u=eo(prog(t,r.at,r.at+.25));R[i].style.display=t>=r.at?'flex':'none';R[i].style.opacity=u;if(t>=r.at)n++;R[i].classList.toggle('hot',!!(r.hot&&t>=(r.hotAt||r.at)&&t<(r.hotOut||1e9)))});
    const over=Math.max(0,n-vis);inner.style.transform=`translateY(${-over*46}px)`});return e}
function node(g,o){const e=mk(g,'agn '+(o.cls||''),o.html||'',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);return e}
function chip(g,html,x,y,cls){return mk(g,'agchip '+(cls||''),html,`left:${x}px;top:${y}px`)}
function lab(g,html,x,y,css){return mk(g,'agk',html,`left:${x}px;top:${y}px;${css||''}`)}
/* wires: an SVG layer; wire() draws itself in from a to a+d, optional moving dashes */
function svgLayer(g){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','agw');s.setAttribute('viewBox','0 0 1920 1080');g.appendChild(s);return s}
function wire(s,o){const p=document.createElementNS('http://www.w3.org/2000/svg','path');const c=o.c===undefined?0:o.c;
  const mx=(o.x1+o.x2)/2,my=(o.y1+o.y2)/2-c;p.setAttribute('d',o.d||`M${o.x1} ${o.y1} Q${mx} ${my} ${o.x2} ${o.y2}`);p.setAttribute('fill','none');p.setAttribute('stroke',o.col||'#3a434d');p.setAttribute('stroke-width',o.w||3);p.setAttribute('stroke-linecap','round');s.appendChild(p);
  const L=p.getTotalLength?0:0;let len=null;const d=o.d0||.6;
  on(t=>{if(len===null)len=p.getTotalLength();const u=eio(prog(t,o.a,o.a+d))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1);
    if(o.flow&&t>o.a+d){p.setAttribute('stroke-dasharray',o.flow);p.setAttribute('stroke-dashoffset',-(t-o.a)*(o.speed||60))}else{p.setAttribute('stroke-dasharray',len);p.setAttribute('stroke-dashoffset',len*(1-eio(prog(t,o.a,o.a+d))))}
    p.style.opacity=o.out!==undefined?1-prog(t,o.out,o.out+.3):1});return p}
/* a canvas grid of n small boxes; col(i,t) returns a css colour or null */
function dotgrid(g,o){const c=document.createElement('canvas');const W=o.cols*(o.cell+o.gap),H=Math.ceil(o.n/o.cols)*(o.cell+o.gap);c.width=W*2;c.height=H*2;c.style.cssText=`position:absolute;left:${o.x}px;top:${o.y}px;width:${W}px;height:${H}px`;g.appendChild(c);const x=c.getContext('2d');x.scale(2,2);
  on(t=>{x.clearRect(0,0,W,H);for(let i=0;i<o.n;i++){const cl=o.col(i,t);if(!cl)continue;const cx=(i%o.cols)*(o.cell+o.gap),cy=Math.floor(i/o.cols)*(o.cell+o.gap);x.fillStyle=cl;if(o.r){x.beginPath();x.roundRect(cx,cy,o.cell,o.cell,o.r);x.fill()}else x.fillRect(cx,cy,o.cell,o.cell)}});
  return {c,pos:i=>[o.x+(i%o.cols)*(o.cell+o.gap)+o.cell/2,o.y+Math.floor(i/o.cols)*(o.cell+o.gap)+o.cell/2]}}
/* horizontal timeline; ev [{x(0..1), dt, lb, at, up}] */
function tline(g,o){const bar=mk(g,'agtl','',`left:${o.x}px;top:${o.y}px;width:${o.w}px`),fill=mk(bar,'agtlF');(o.months||[]).forEach(m=>{const e=mk(g,'agmo',m.n,`left:${o.x+m.x*o.w}px;top:${o.y+26}px`);fade(e,o.a0||0)});
  const E=o.ev.map(v=>{const e=mk(g,'agev',`<div class="agevD">${v.dt}</div><div class="agevP"></div><div class="agevL">${v.lb||''}</div>`,`left:${o.x+v.x*o.w}px;top:${o.y-(v.up?178:46)}px`);if(v.up)e.style.cssText+=';display:flex;flex-direction:column-reverse';enter(e,v.at,{dy:24});return e});
  on(t=>{let f=0;o.ev.forEach(v=>{if(t>=v.at)f=Math.max(f,v.x)});const prev=fill._f||0;fill.style.width=(o.w*(o.fillTo?o.fillTo(t):f))+'px'});return {bar,E}}
const N=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
function finish(){if(Math.abs(_last-DUR)>1e-6)throw new Error('scenes end at '+_last+' but page lasts '+DUR);window.SCENES=SCN.map(s=>[s.id,s.a,s.b]);window.CUES=CUES.filter(c=>c[1]>=0&&c[1]<=DUR-.3);
  window.ready=document.fonts.ready.then(()=>Promise.all(['500 54px Inter','600 34px Inter','700 120px "Inter Display"','400 25px JBM','500 25px JBM','600 22px JBM','700 22px JBM'].map(f=>document.fonts.load(f).catch(()=>0)))).then(()=>preloadAll()).then(()=>true)}
