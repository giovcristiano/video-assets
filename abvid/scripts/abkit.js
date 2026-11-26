/* abkit.js: video 12, AI Agents for Beginners. Loaded after kit.js, lib.js, mkit.js.
   Look: an agent's run log. Every step is tagged Think (violet), Act (amber) or Check (green); tools plug into the model like cables. */
function drawBg(t){const gx=50+Math.sin(t*.07)*22,gy=38+Math.cos(t*.05)*14,o=(t*6)%48;
  $('bg').style.background=`radial-gradient(ellipse 55% 50% at ${gx}% ${gy}%,rgba(255,180,84,.075),rgba(0,0,0,0) 70%),radial-gradient(ellipse 45% 45% at ${100-gx}% ${90-gy/2}%,rgba(124,184,255,.07),rgba(0,0,0,0) 70%),repeating-linear-gradient(135deg,rgba(200,210,230,.028) 0 1px,transparent 1px 48px) ${o}px 0,#0b0c10`}
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{ab_bea_:'anthropic.com/engineering/building-effective-agents',ab_react:'arxiv.org/abs/2210.03629',ab_tool:'docs.claude.com/en/docs/agents-and-tools/tool-use/overview',ab_cu:'docs.claude.com/en/docs/agents-and-tools/tool-use/computer-use-tool',
  ab_mcp:'modelcontextprotocol.io/docs/getting-started/intro',ab_ctx:'docs.claude.com/en/docs/build-with-claude/context-windows',ab_ce_:'anthropic.com/engineering/effective-context-engineering-for-ai-agents',ab_mu_:'anthropic.com/engineering/multi-agent-research-system',
  ab_owasp:'genai.owasp.org/llmrisk/llm01-prompt-injection',ab_tri:'simonwillison.net/2025/Jun/16/the-lethal-trifecta',ab_gcloud:'cloud.google.com/discover/what-are-ai-agents',ab_oai_:'cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf'});
const AK={think:['#b9a2ff','Think'],act:['#ffb454','Act'],check:['#6fe3a1','Check'],done:['#7cb8ff','Done'],ask:['#ff7a6b','Ask you']},AMB2='#ffb454',AGR='#6fe3a1',VIO='#b9a2ff',RED='#ff7a6b',BLU='#7cb8ff';
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const kv=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lerp(K[i-1][1],K[i][1],eio(prog(t,K[i-1][0],K[i][0])));return K[K.length-1][1]};
const steps=(n,a,b)=>Array.from({length:n},(_,i)=>a+(b-a)*i/Math.max(1,n-1));
const words=s=>s.match(/\s*\S+/g);
const SVGNS='http://www.w3.org/2000/svg';
/* small line icons */
function ICO(n,sz=40,c='#c6ced8',sw=2){const P={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 7 8.5-7"/>',
  web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.6h.01M9 6.6h.01"/>',cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3 3 3 0 0 0 3-2 3 3 0 0 0 3 2 3 3 0 0 0 3-3 3 3 0 0 0 2-5 3 3 0 0 0-2-5 3 3 0 0 0-3-3 3 3 0 0 0-3 2 3 3 0 0 0-3-2z"/><path d="M12 6v14"/>',
  hand:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A6 6 0 0 1 5 18l-2.2-3.8a1.5 1.5 0 0 1 2.6-1.5L8 15"/>',note:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',plug:'<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  check:'<path d="M4.5 12.5l5 5 10-11"/>',cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h9a1.5 1.5 0 0 0 1.4-1.1L22 7H6"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/>',card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/>'};
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`}
function writer(g,x,y,pieces,times,o={}){const box=mk(g,'abWr','',`left:${x}px;top:${y}px;width:${o.w||1200}px;font-size:${o.fs||44}px;${o.css||''}`);
  const sp=pieces.map(p=>mk(box,'abWs',p));const car=mk(box,'abCar');if(o.snd!==false)times.forEach((tt,i)=>{if(i%2===0)cue('tick',tt,i)});
  on(t=>{sp.forEach((s,i)=>{s.style.display=t>=times[i]?'inline':'none'});car.style.opacity=o.car===false?0:blink(t,t<times[times.length-1]+.3)*(o.carOut!==undefined?1-prog(t,o.carOut,o.carOut+.2):1)});return {box,sp}}
function node(g,html,x,y,o={}){const e=mk(g,'abNode '+(o.cls||''),html,`left:${x}px;top:${y}px;${o.css||''}`);const pre=/translateX\(-50%\)/.test(o.css||'')?'translateX(-50%) ':'';if(o.at!==undefined)enter(e,o.at,{dy:24,snd:o.snd,pre,out:o.out});return e}
const cap=(g,html,x,y,css)=>mk(g,'abCap',html,`left:${x}px;top:${y}px;${css||''}`);
/* the run log: rows [{k:'think'|'act'|'check'|'done'|'ask', txt, at}] */
function runlog(g,o){const p=mk(g,'abRun',`<div class="abRunH"><span class="abDot"></span><span class="abRunTi">${o.title||'Agent run'}</span><span class="abRunS"></span></div><div class="abRunV"><div class="abRunB"></div></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
  const body=p.querySelector('.abRunB'),st=p.querySelector('.abRunS'),dot=p.querySelector('.abDot');const rowH=o.rowH||78;
  const R=o.rows.map((r,i)=>{const e=mk(body,'abRow',`<span class="abTag" style="color:${AK[r.k][0]};border-color:${rgba(AK[r.k][0],.6)};background:${rgba(AK[r.k][0],.1)}">${AK[r.k][1]}</span><span class="abRowT">${r.txt}</span>`,`height:${rowH-14}px;font-size:${o.fs||28}px`);if(r.snd!==null)cue(r.k==='act'?'pop':'tick',r.at,i);return e});
  on(t=>{let n=0,fill=0;R.forEach((e,i)=>{const at=o.rows[i].at,a=eo(prog(t,at,at+.3));e.style.opacity=a;e.style.transform=`translateY(${(1-a)*16}px)`;if(t>=at)n=i+1;fill+=eio(prog(t,at,at+.4))});
    const over=Math.max(0,fill*rowH-(o.h-96));body.style.transform=`translateY(${-over}px)`;const last=n?o.rows[n-1].k:'';const fin=last==='done';
    st.textContent=n?(fin?'finished':`step ${n}`):'';st.style.color=fin?AGR:'#8d97a5';dot.style.background=fin?AGR:(n?AMB2:'#3d4a57');dot.style.opacity=fin?1:.55+.45*Math.sin(t*6)**2;p.style.opacity=eo(prog(t,o.at===undefined?-1:o.at,(o.at===undefined?-1:o.at)+.4))});return {p,R}}
/* think, act, check on a ring with a dot travelling between them. K: [[t,step index]] (0 think,1 act,2 check, keeps counting) */
function loopd(g,cx,cy,r,o={}){const N=[['think','Think',VIO],['act','Act',AMB2],['check','Check',AGR]],ang=k=>-90+k*120;const sv=svgLayer(g);
  const ring=document.createElementNS(SVGNS,'circle');ring.setAttribute('cx',cx);ring.setAttribute('cy',cy);ring.setAttribute('r',r);ring.setAttribute('fill','none');ring.setAttribute('stroke','#2b3442');ring.setAttribute('stroke-width',6);ring.setAttribute('stroke-dasharray','2 16');ring.setAttribute('stroke-linecap','round');sv.appendChild(ring);
  const D=N.map((n,i)=>{const a=ang(i)*Math.PI/180;const e=mk(g,'abLp',`${ICO(['brain','hand','eye'][i],o.isz||46,n[2],2)}<div>${n[1]}</div>`,`left:${cx+r*Math.cos(a)}px;top:${cy+r*Math.sin(a)}px;color:${n[2]};border-color:${rgba(n[2],.5)};font-size:${o.fs||30}px`);return e});
  const dot=mk(g,'abOrb','',`background:${AMB2}`);const K=o.K||[[0,0]];const AK2=[];K.forEach(([t,k],i)=>{AK2.push([t,ang(k)]);AK2.push([t+.55,ang(k)])});
  if(o.K)o.K.forEach(([t,k],i)=>{if(i)cue('tick',t,i)});
  on(t=>{const a0=eo(prog(t,o.at||0,(o.at||0)+.5));ring.style.opacity=a0;let a=AK2.length>1?kv(t,AK2):ang(0);if(o.spin&&t>o.spin[0]&&t<o.spin[1])a=ang(K[K.length-1][1])+(t-o.spin[0])*o.spin[2];const rad=a*Math.PI/180;
    dot.style.left=(cx+r*Math.cos(rad)-11)+'px';dot.style.top=(cy+r*Math.sin(rad)-11)+'px';dot.style.opacity=a0;let cur=-1;for(const [tt,k] of K)if(t>=tt+.5)cur=k%3;if(o.spin&&t>o.spin[0]&&t<o.spin[1])cur=Math.floor(((a+90)%360+360)%360/120+.5)%3;
    D.forEach((e,i)=>{e.style.opacity=a0;const on1=i===cur;e.style.boxShadow=on1?`0 0 0 8px ${rgba(N[i][2],.18)}`:'none';e.style.background=on1?rgba(N[i][2],.12):'#10131a'})});return {D,dot}}
/* model hub with tools plugged in around it. tools [{n,ic,ang,at,col}] */
function hub(g,cx,cy,o){const sv=svgLayer(g);const md=mk(g,'abHub',`${ICO('brain',64,AMB2,1.8)}<div>${o.lab||'model'}</div>`,`left:${cx}px;top:${cy}px`);enter(md,o.at,{dy:20,pre:'translate(-50%,-50%) '});
  const T=(o.tools||[]).map((tl,i)=>{const a=tl.ang*Math.PI/180,x=cx+o.r*Math.cos(a),y=cy+o.r*Math.sin(a);const e=mk(g,'abTool',`${ICO(tl.ic,40,tl.col||'#c6ced8',2)}<span>${tl.n}</span>`,`left:${x}px;top:${y}px`);enter(e,tl.at,{dy:20,pre:'translate(-50%,-50%) ',snd:'pop'});
    wire(sv,{x1:cx+120*Math.cos(a),y1:cy+120*Math.sin(a),x2:x-70*Math.cos(a),y2:y-46*Math.sin(a),c:0,a:tl.at+.1,col:'#3a4554',w:4,flow:'5 12',speed:40});return e});return {md,T}}
/* code block typed line by line at times T */
function code(g,x,y,lines,T,o={}){const e=mk(g,'abCode','',`left:${x}px;top:${y}px;width:${o.w||820}px;${o.css||''}`);if(o.title)mk(e,'abCodeH',o.title);const L=lines.map(l=>mk(e,'abCodeL',l));
  T.forEach((tt,i)=>cue('tick',tt,i));on(t=>{L.forEach((l,i)=>{l.style.opacity=t>=T[i]?1:0});e.style.opacity=eo(prog(t,(o.at===undefined?T[0]-.3:o.at),(o.at===undefined?T[0]-.3:o.at)+.3))});return e}
/* context window bar (same idea as video 11, agent colours) */
function ctxwin(g,o){const fr=mk(g,'abCw','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);let acc=14;
  const B=o.B.map((b,i)=>{const e=mk(fr,'abCb',b.lab,`left:${acc}px;width:${b.w-12}px;background:${rgba(b.col,.15)};border-color:${rgba(b.col,.7)};color:${b.col}`);acc+=b.w;if(b.at!==undefined)cue('pop',b.at,i);return {e,b}});
  on(t=>{fr.style.opacity=eo(prog(t,o.at||0,(o.at||0)+.4))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1);B.forEach((k,i)=>{const a=eo(prog(t,k.b.at,k.b.at+.35));let r=0;if(o.rot)r=prog(t,o.rot[0],o.rot[1])*Math.max(0,1-i/(B.length*.7));
    const gone=k.b.out!==undefined?eio(prog(t,k.b.out,k.b.out+.5)):0;k.e.style.opacity=a*(1-.6*r)*(1-gone);k.e.style.transform=`translateY(${(1-a)*-34+gone*40}px)`;k.e.style.filter=r>.01?`blur(${r*2.6}px)`:'none'})});return {fr,B}}
/* a generic web page (illustration), with an optional hidden line that gets revealed */
function webpage(g,o){const e=mk(g,'abWeb',`<div class="abWebB"><i></i><i></i><i></i><span>${o.url||'example-page.com'}</span></div><div class="abWebV"></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);const v=e.querySelector('.abWebV');
  mk(v,'abWebT',o.title||'Ten tips for a cheaper phone plan');for(let k=0;k<(o.lines||7);k++)mk(v,'abWebL','',`width:${88-(k*13)%30}%`);let hid=null;
  if(o.hidden){hid=mk(v,'abWebH',o.hidden);on(t=>{const u=eo(prog(t,o.reveal,o.reveal+.5));hid.style.color=`rgba(${Math.round(lerp(250,255,u))},${Math.round(lerp(250,122,u))},${Math.round(lerp(250,107,u))},1)`;hid.style.background=rgba(RED,.14*u);hid.style.outline=u>.05?`2px solid ${rgba(RED,u)}`:'none'})}
  if(o.at!==undefined)enter(e,o.at,{dy:40});return {e,v,hid}}
/* real page helpers */
function RP(id,end,name,box,hls=[],o={}){return seq(id,end,o,g=>{const a=_last-.3,b2=o.box2||[box[0]+box[2]*.03,box[1]+box[2]*.015,box[2]*.94];
  const bw=page(g,name,[[a,V(...box)],[end,V(...b2)]]);hls.forEach(h=>{const r=Array.isArray(h[0])?h[0]:BX[name][h[0]];if(!r)throw new Error('no box '+name+'.'+h[0]);hl(bw,r,h[1],h[2])});if(o.fn)o.fn(g,bw)})}
function RA(id,end,name,hls,o={}){const B=BX[name],k0=hls[0][0],r=(Array.isArray(k0)?k0:B[k0])[0],w=o.w||850,vh=810*w/1440;
  const y=clamp(r[1]-(o.up===undefined?190:o.up),0,Math.max(0,B._h-vh));return RP(id,end,name,[o.x===undefined?140:o.x,y,w],hls,o)}
const CHA=['What an agent actually is','What an agent is made of','The loop','How an AI uses tools','How agents remember','The agents you’ll actually meet','When to use one, and when not to','How to give an agent a job','The risk every beginner should know','Recap'];
/* chapter card: a task card. The title is typed in as the task, the run starts, and the chapter's step in a 10-step bar is ticked */
function chapter(n,end){const t0=_last;return seq('CH'+n,end,{},g=>{const title=CHA[n-1];
  const c=mk(g,'abCh',`<div class="abChTop"><span class="abChN">Task ${n} of 10</span><span class="abChSt"></span></div><div class="abChT"><span class="tx"></span><span class="abCar"></span></div><div class="abChBar"></div>`,'');
  const tx=c.querySelector('.tx'),car=c.querySelector('.abCar'),st=c.querySelector('.abChSt'),bar=c.querySelector('.abChBar'),R=mkRail(bar,10);
  const a=t0+.35,b=a+Math.min(1.3,title.length*.045);cue('chime',t0+.2);cue('type',a,b);cue('tick',b+.4);
  on(t=>{const bi=eo(prog(t,t0+.02,t0+.35));c.style.opacity=bi;c.style.transform=`translate(-50%,-50%) translateY(${(1-bi)*20}px)`;tx.textContent=typed(title,t,a,b);car.style.opacity=blink(t,t>a-.1&&t<b+.05);
    const run=t>b+.4;st.innerHTML=run?`<span style="color:${AGR}">●</span> running`:'';
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.1+i*.03,t0+.35+i*.03));const k=i===n-1?eo(prog(t,b+.4,b+.7)):1;e.style.background=i<n-1?'#3d4a57':(i===n-1?rgba(AMB2,.25+.75*k):'#1c222c')});
    g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-140,50,eo(prog(t,t0,end)))}px)`})})}
