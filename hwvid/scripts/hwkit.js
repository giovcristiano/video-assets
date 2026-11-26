/* hwkit.js: video 11, How AI Actually Works. Loaded after kit.js, lib.js, mkit.js.
   Look: inside the machine. Text is tokens (coloured chips), predictions are probability bars, attention is arcs of light. */
function drawBg(t){const gx=50+Math.sin(t*.08)*20,gy=40+Math.cos(t*.06)*12,ox=(t*5)%40;
  $('bg').style.background=`radial-gradient(ellipse 55% 50% at ${gx}% ${gy}%,rgba(126,224,195,.085),rgba(0,0,0,0) 70%),radial-gradient(ellipse 45% 45% at ${100-gx}% ${92-gy/2}%,rgba(197,168,245,.07),rgba(0,0,0,0) 70%),radial-gradient(circle,rgba(190,205,230,.075) 1.3px,transparent 1.8px) ${ox}px ${ox*.5}px/40px 40px,#0a0b0f`}
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{hw_att:'arxiv.org/abs/1706.03762',hw_instr:'arxiv.org/abs/2203.02155',hw_gpt3:'arxiv.org/abs/2005.14165',hw_hall:'arxiv.org/abs/2509.04664',
  hw_gl_:'docs.claude.com/en/docs/about-claude/glossary',hw_ctx:'docs.claude.com/en/docs/build-with-claude/context-windows',hw_tr_:'anthropic.com/research/tracing-thoughts-language-model',
  hw_g_:'developers.google.com/machine-learning/crash-course/llm/transformers',hw_cloud:'cloud.google.com/ai/llms',hw_redhall:'docs.claude.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations'});
const HC=['#f4a6a6','#f6c87a','#9fd8a8','#8fc2f5','#c5a8f5','#f5a8d6'],TEAL='#7ee0c3',AMB='#f6c453';
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const kv=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lerp(K[i-1][1],K[i][1],eio(prog(t,K[i-1][0],K[i][0])));return K[K.length-1][1]};
const ka=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const u=eio(prog(t,K[i-1][0],K[i][0]));return K[i][1].map((v,j)=>lerp(K[i-1][1][j],v,u))}return K[K.length-1][1]};
/* tokens as chips. pieces keep their leading spaces. o {fs, at, split, stag, ids, idAt, col0, w (wrap width), ctr, show:[times per chip]} */
function toks(g,pieces,x,y,o={}){const fs=o.fs||56;const box=mk(g,'hwTk'+(o.ctr?' ctr':''),'',`left:${x}px;top:${y}px;font-size:${fs}px;${o.w?`width:${o.w}px;flex-wrap:wrap;row-gap:${fs*.9}px`:''}`);
  const C=pieces.map((p,i)=>{const col=HC[(i+(o.col0||0))%HC.length];const c=mk(box,'hwTc');const tx=mk(c,'hwTt',p);const id=o.ids?mk(c,'hwTi',String(o.ids[i])):null;return {c,tx,id,col}});
  const at=o.at===undefined?-1:o.at,sp=o.split===undefined?at:o.split;
  on(t=>{box.style.opacity=eo(prog(t,at,at+.4))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1);
    C.forEach((k,i)=>{const d=o.stag?i*o.stag:0,v=eio(prog(t,sp+d,sp+d+.45));k.c.style.marginRight=(v*fs*.14)+'px';k.c.style.background=rgba(k.col,.17*v);k.c.style.borderColor=rgba(k.col,.8*v);k.c.style.padding=`0 ${v*fs*.12}px`;
      if(o.show){const s=eo(prog(t,o.show[i],o.show[i]+.2));k.c.style.opacity=s;k.c.style.transform=`translateY(${(1-s)*18}px)`}
      if(k.id){const w0=(o.idAt===undefined?sp+.6:o.idAt)+i*.07,w=eo(prog(t,w0,w0+.3));k.id.style.opacity=w;k.id.style.transform=`translateY(${(1-w)*-12}px)`}})});
  if(o.show)o.show.forEach((s,i)=>cue('tick',s,i));else if(o.split!==undefined)cue('pop',sp);
  return {box,C}}
/* centre of chip i, in the group's coordinates */
const tc=(T,i)=>{const c=T.C[i].c,b=T.box;return [b.offsetLeft+c.offsetLeft+c.offsetWidth/2,b.offsetTop+c.offsetTop,c.offsetWidth]};
/* next-token probabilities. items [{w,p}] ; o {at, pick, pickAt, w, labW, gap, fs, temp:[[t,T]...], max, ill} */
function probs(g,items,x,y,o={}){const W=o.w||520,gap=o.gap||76,fs=o.fs||34;
  const R=items.map((it,i)=>{const r=mk(g,'hwPr','',`left:${x}px;top:${y+i*gap}px`);const w=mk(r,'hwPw',it.w,`width:${o.labW||210}px;font-size:${fs}px`);const tr=mk(r,'hwPt','',`width:${W}px`);const f=mk(tr,'hwPf');const v=mk(r,'hwPv','');return {r,w,f,v}});
  cue('pop',o.at);if(o.pickAt!==undefined)cue('tick',o.pickAt);if(o.ill!==false)ILL(g,x+(o.labW||210)+22,y+items.length*gap+4);
  on(t=>{let P=items.map(it=>it.p);if(o.temp){const T=Math.max(.06,kv(t,o.temp));const L=P.map(p=>Math.pow(p,1/T)),s=L.reduce((a,b)=>a+b,0);P=L.map(l=>l/s)}
    R.forEach((k,i)=>{const a=eo(prog(t,o.at+i*.07,o.at+i*.07+.3))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1);k.r.style.opacity=a;const u=eio(prog(t,o.at+.1+i*.07,o.at+.8+i*.07));
      k.f.style.width=(W*Math.min(1,P[i]/(o.max||1))*u)+'px';k.v.textContent=(P[i]*u*100<1&&P[i]>0?'<1':Math.round(P[i]*u*100))+'%';
      const pk=o.pick===i&&o.pickAt!==undefined&&t>=o.pickAt;k.f.style.background=pk?TEAL:AMB;k.w.style.color=pk?TEAL:'#eef1f5';k.r.style.transform=pk?`scale(${lerp(1.06,1,prog(t,o.pickAt,o.pickAt+.4))})`:''})});return R}
/* text written piece by piece at the given times; the newest piece flashes in its token colour */
function writer(g,x,y,pieces,times,o={}){const box=mk(g,'hwWr','',`left:${x}px;top:${y}px;width:${o.w||1200}px;font-size:${o.fs||44}px;${o.css||''}`);
  const sp=pieces.map(p=>mk(box,'hwWs',p));const car=mk(box,'hwCar');if(o.snd!==false)times.forEach((tt,i)=>{if(i%2===0)cue('tick',tt,i)});
  on(t=>{sp.forEach((s,i)=>{const a=t>=times[i];s.style.display=a?'inline':'none';const f=1-prog(t,times[i],times[i]+.7);s.style.background=a&&f>0&&o.flash!==false?rgba(HC[i%6],.32*f):'transparent'});
    car.style.opacity=o.car===false?0:blink(t,t<times[times.length-1]+.3)*(o.carOut!==undefined?1-prog(t,o.carOut,o.carOut+.2):1)});return {box,sp}}
/* even time steps from a to b for n pieces */
const steps=(n,a,b)=>Array.from({length:n},(_,i)=>a+(b-a)*i/Math.max(1,n-1));
/* split text into word pieces (spaces stay with the next word), like tokens */
const words=s=>s.match(/\s*\S+/g);
/* a generic chat window (illustration): composer types q, sends at qs, answer streams */
function chatwin(g,o){const e=mk(g,'hwChat','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
  const comp=mk(e,'hwComp','<span class="ph">Ask anything</span><span class="tx"></span><span class="hwCar" style="height:38px"></span><span class="go"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5" fill="none" stroke="#0a0b0f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
  const tx=comp.querySelector('.tx'),ph=comp.querySelector('.ph'),car=comp.querySelector('.hwCar');const q=mk(e,'hwQ',o.q);
  cue('type',o.qa,o.qb);cue('pop',o.qs);
  on(t=>{const s=t<o.qs?typed(o.q,t,o.qa,o.qb):'';tx.textContent=s;ph.style.display=s?'none':'inline';car.style.opacity=t<o.qs?blink(t,t>o.qa&&t<o.qb):0;
    const u=eo(prog(t,o.qs,o.qs+.35));q.style.opacity=u;q.style.transform=`translateY(${(1-u)*30}px)`});
  let W=null;if(o.ans){const P=words(o.ans),T=steps(P.length,o.aa,o.ab);W=writer(e,48,o.ansY||190,P,T,{w:o.w-96,fs:o.afs||36,css:'color:#dfe4ea',flash:o.flash,carOut:o.ab+.6})}
  return {e,W}}
/* a lab logo with its name underneath */
function brand(g,lab,name,x,y,h,at){const w=mk(g,'hwBr','',`left:${x}px;top:${y}px;width:${h*3}px`);const L=LAB[lab];const i=img(w,LG(L.lg),`position:static;height:${h}px;margin:0 auto`);mk(w,'hwBrN',name);enter(w,at,{dy:30});return w}
/* weights: a grid of small numbers that get nudged (flash) at the given times */
function wgrid(g,x,y,cols,rows,o={}){const e=mk(g,'hwWg','',`left:${x}px;top:${y}px;grid-template-columns:repeat(${cols},${o.cw||104}px)`);let sd=o.seed||7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const C=[];for(let i=0;i<cols*rows;i++)C.push({e:mk(e,'hwWc',''),v:rnd()*1.8-.9,ph:rnd()*6.28});const N=o.nudge||[];N.forEach((n,i)=>cue('tick',n,i));
  on(t=>{e.style.opacity=eo(prog(t,o.at||0,(o.at||0)+.5))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1);
    C.forEach((c,i)=>{let v=c.v,fl=0;const d=(i%cols)*.03+Math.floor(i/cols)*.02;for(const n of N){v+=eio(prog(t,n+d,n+d+.4))*.07*Math.sin(c.ph+n*2.3);if(t>=n+d)fl=Math.max(fl,1-prog(t,n+d,n+d+.7))}
      c.e.textContent=(v<0?'−':'+')+Math.abs(v).toFixed(3);c.e.style.color=fl>.02?rgba(TEAL,.45+.55*fl):'#6f7a88'})});return e}
/* answers being ranked: cards [{txt, rank}] ; they move into rank order at sortAt */
function rankcards(g,cards,x,y,o={}){const H=o.h||112,gap=o.gap||22,W=o.w||800;
  const R=cards.map((c,i)=>{const e=mk(g,'hwRk',`<div class="hwRkN"></div><div class="hwRkT">${c.txt}</div>`,`left:${x}px;width:${W}px;height:${H}px`);enter(e,o.at+i*.15,{dy:30});return {e,n:e.querySelector('.hwRkN'),c,i}});
  cue('whoosh',o.sortAt);cue('chime',o.sortAt+.8);
  on(t=>{const u=eio(prog(t,o.sortAt,o.sortAt+.8)),m=eo(prog(t,o.sortAt+.6,o.sortAt+.9));R.forEach(k=>{k.e.style.top=lerp(y+k.i*(H+gap),y+(k.c.rank-1)*(H+gap),u)+'px';
    k.n.textContent=['1st','2nd','3rd','4th'][k.c.rank-1];k.n.style.opacity=m;k.e.classList.toggle('top',m>.5&&k.c.rank===1);k.e.classList.toggle('low',m>.5&&k.c.rank===cards.length)})});return R}
/* attention: chips with arcs from token `focus` to every other token; K [[t,[weights...]]] */
function attn(g,pieces,x,y,o={}){const T=toks(g,pieces,x,y,{fs:o.fs||50,at:o.at,split:o.at,col0:o.col0,ctr:o.ctr});const s=svgLayer(g);
  const P=pieces.map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('fill','none');p.setAttribute('stroke',TEAL);p.setAttribute('stroke-linecap','round');s.appendChild(p);return p});
  on(t=>{const W=ka(t,o.K),a=eo(prog(t,o.arcAt,o.arcAt+.6))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1),[fx,fy]=tc(T,o.focus);
    P.forEach((p,i)=>{if(i===o.focus){p.setAttribute('d','');return}const [cx,cy]=tc(T,i),dx=Math.abs(cx-fx),hgt=Math.min(330,60+dx*.42),w=W[i]||0;
      p.setAttribute('d',`M${fx} ${fy-10} Q${(fx+cx)/2} ${fy-10-hgt} ${cx} ${cy-10}`);p.setAttribute('stroke-width',(2+16*w)*a);p.style.opacity=(.12+.88*w)*a;
      T.C[i].c.style.boxShadow=w>.3?`0 0 0 ${6*w*a}px ${rgba(TEAL,.25*w*a)}`:'none'});
    T.C[o.focus].c.style.boxShadow=`0 0 0 ${7*a}px ${rgba(TEAL,.35*a)}`;T.C[o.focus].c.style.borderColor=rgba(TEAL,a)});if(o.arcAt)cue('whoosh',o.arcAt);return T}
/* stacked layers seen at an angle; dots of meaning rise through them while on */
function layers(g,x,y,n,o={}){const S=[];const gap=o.gap||74,w=o.w||820;
  for(let i=0;i<n;i++){const wr=mk(g,'hwLyW','',`left:${x}px;top:${y-i*gap}px;width:${w}px`);const sl=mk(wr,'hwLy');const lb=o.lab&&o.lab[i]?mk(wr,'hwLyL',o.lab[i]):null;S.push({wr,sl});enter(wr,o.at+i*.1,{dy:30,snd:i%3?null:'pop'})}
  const dots=[];for(let k=0;k<(o.dots||7);k++)dots.push(mk(g,'hwDot','',`left:${x+w*(.15+.7*k/((o.dots||7)-1))}px`));
  on(t=>{const a=prog(t,o.flowAt||o.at+1,(o.flowAt||o.at+1)+.5);dots.forEach((d,k)=>{const ph=((t*.55+k*.37)%1);d.style.top=(y+30-ph*(n-1)*gap)+'px';d.style.opacity=a*Math.sin(ph*Math.PI)*.95;d.style.background=HC[k%6]})});return S}
/* the context window: blocks fill a frame. B [{w,lab,col,at}] ; o {x,y,w,h,rot:[t0,t1]} */
function ctxwin(g,o){const fr=mk(g,'hwCw','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);let acc=14;
  const B=o.B.map((b,i)=>{const e=mk(fr,'hwCb',b.lab,`left:${acc}px;width:${b.w-12}px;background:${rgba(b.col,.16)};border-color:${rgba(b.col,.75)};color:${b.col}`);acc+=b.w;cue('pop',b.at,i);return {e,b}});
  on(t=>{fr.style.opacity=eo(prog(t,o.at||0,(o.at||0)+.4));B.forEach((k,i)=>{const a=eo(prog(t,k.b.at,k.b.at+.35));let r=0;if(o.rot)r=prog(t,o.rot[0],o.rot[1])*Math.max(0,1-i/(B.length*.7));
    k.e.style.opacity=a*(1-.6*r);k.e.style.transform=`translateY(${(1-a)*-34}px)`;k.e.style.filter=r>.01?`blur(${r*2.6}px)`:'none'})});return {fr,B}}
/* temperature slider; K [[t,v 0..1]] */
function tslider(g,x,y,w,K){const e=mk(g,'hwTs',`<div class="hwTsL">Temperature</div><div class="hwTsT"><div class="hwTsF"></div><div class="hwTsK"></div></div><div class="hwTsE"><span>more predictable</span><span>more varied</span></div>`,`left:${x}px;top:${y}px;width:${w}px`);
  const f=e.querySelector('.hwTsF'),k=e.querySelector('.hwTsK');on(t=>{const v=kv(t,K);f.style.width=(v*100)+'%';k.style.left=`calc(${v*100}% - 20px)`});return e}
/* a pill node for diagrams */
function node(g,html,x,y,o={}){const e=mk(g,'hwNode '+(o.cls||''),html,`left:${x}px;top:${y}px;${o.css||''}`);const pre=/translateX\(-50%\)/.test(o.css||'')?'translateX(-50%) ':'';if(o.at!==undefined)enter(e,o.at,{dy:24,snd:o.snd,pre});return e}
/* a quote card for a page that cannot be filmed: real words, the source named on top. marks animate in at hls [[i,t]] */
function qcard(g,o){const e=mk(g,'hwQc',`<div class="hwQcH"><img src="${LG(o.logo)}"><span>${o.src}</span></div><div class="hwQcT">${o.title}</div><div class="hwQcB">${o.body}</div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px`);PRELOAD.push(LG(o.logo));
  const M=[...e.querySelectorAll('mark')];(o.hls||[]).forEach(([i,tt])=>{cue('tick',tt);on(t=>{M[i].style.backgroundSize=`${eio(prog(t,tt,tt+.5))*100}% 100%`})});if(o.at!==undefined)enter(e,o.at,{dy:40});return e}
/* a tokenizer panel built on OpenAI's open-source tokenizer output */
function tokpanel(g,o){const p=mk(g,'hwTp',`<div class="hwTpH"><span class="hwTpD"></span>${o.label}<span class="hwTpN"></span></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
  const T=toks(p,o.pieces,44,o.ty||150,{fs:o.fs||54,at:o.at,split:o.split,ids:o.ids,idAt:o.idAt,w:o.w-88,col0:o.col0});const n=p.querySelector('.hwTpN');
  on(t=>{n.textContent=t>o.split+.3?`${o.pieces.length} tokens`:'';p.style.opacity=eo(prog(t,o.at-.2,o.at+.2))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1)});return {p,T}}
const CHH=['Guess the next word','It doesn’t read words','Where the knowledge comes from','From autocomplete to assistant','How it understands context','Is it just autocomplete?','Its working memory','Why it never answers the same way twice','Why it makes things up','The whole journey'];
/* chapter card: the title is generated token by token, each with a flicker of rival guesses */
function chapter(n,end){const t0=_last;return seq('CH'+n,end,{},g=>{const title=CHH[n-1],P=words(title);
  const lb=mk(g,'hwChN',`Chapter ${n}`,'top:330px');const T0=t0+.55,dt=Math.min(.22,1.6/P.length),show=P.map((_,i)=>T0+i*dt);
  const T=toks(g,P,0,430,{fs:104,at:t0+.3,split:t0+.3,ctr:true,show,col0:n});const rail=mk(g,'hwRail','','top:720px'),R=mkRail(rail,10);cue('chime',t0+.2);
  on(t=>{const a=eo(prog(t,t0+.05,t0+.4));lb.style.opacity=a;lb.style.transform=`translateY(${(1-a)*16}px)`;
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.1+i*.03,t0+.35+i*.03));const k=i===n-1?eo(prog(t,show[show.length-1],show[show.length-1]+.3)):1;e.style.background=i<n?(i===n-1?rgba(TEAL,.3+.7*k):'#3d4a57'):'#1f2630'});
    g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-140,50,eo(prog(t,t0,end)))}px)`})})}
/* real page, framed on a box */
function RP(id,end,name,box,hls=[],o={}){return seq(id,end,o,g=>{const a=_last-.3,b2=o.box2||[box[0]+box[2]*.03,box[1]+box[2]*.015,box[2]*.94];
  const bw=page(g,name,[[a,V(...box)],[end,V(...b2)]]);hls.forEach(h=>{const r=Array.isArray(h[0])?h[0]:BX[name][h[0]];if(!r)throw new Error('no box '+name+'.'+h[0]);hl(bw,r,h[1],h[2])});if(o.fn)o.fn(g,bw)})}
/* real page framed automatically on its first highlight */
function RA(id,end,name,hls,o={}){const B=BX[name],k0=hls[0][0],r=(Array.isArray(k0)?k0:B[k0])[0],w=o.w||850,vh=810*w/1440;
  const y=clamp(r[1]-(o.up===undefined?190:o.up),0,Math.max(0,B._h-vh));return RP(id,end,name,[o.x===undefined?140:o.x,y,w],hls,o)}
/* small caption under a visual */
const cap=(g,html,x,y,css)=>mk(g,'hwCap',html,`left:${x}px;top:${y}px;${css||''}`);
