/* akit.js: video 9 (advanced Claude Code course), loaded after mkit.js. Claude Code's own colours; the real program, replayed. */
function drawBg(t){const gx=50+Math.sin(t*.08)*18,gy=40+Math.cos(t*.06)*12,o=(t*3)%44;
  $('bg').style.background=`radial-gradient(ellipse 56% 50% at ${gx}% ${gy}%,rgba(217,119,87,.12),rgba(0,0,0,0) 70%),radial-gradient(circle at 1.5px 1.5px,rgba(233,230,220,.07) 1.3px,transparent 1.6px) ${o}px ${o/2}px/44px 44px,#0f0e0d`;}
for(const k in URLS)delete URLS[k];
const D9='code.claude.com/docs/en/';
Object.assign(URLS,{mc_:D9+'model-config',goal:D9+'goal',sk_:D9+'skills',sa_:D9+'sub-agents',hk_:D9+'hooks-guide',st_:D9+'settings',pm_:D9+'permissions',mcp_:D9+'mcp',ck_:D9+'checkpointing',cw_:D9+'context-window',
  hl_:D9+'headless',gha:D9+'github-actions',sched:D9+'scheduled-tasks',cm_:D9+'commands'});
const CLY='#e8835f';
const CHAP9=[['/models-and-effort','Models and effort'],['/write-a-skill','Write a real skill'],['/build-subagents','Build your own subagents'],['/hooks-101','Hooks'],
  ['/permissions-and-settings','Permissions and settings'],['/connect-mcp','Connect real tools with MCP'],['/control-context','Control the context'],['/run-headless','Run it with no one watching']];
/* chapter card: a prompt where the chapter's command is typed, over Claude Code's own slash menu */
function chapter(n,end){const t0=_last;return seq('CH'+n,end,{},g=>{
  const box=mk(g,'acch','','top:250px');const L=mk(box,'acchL'),hi=mk(L,'acchH');
  const R=CHAP9.map((c,i)=>mk(L,'acchR',`<span class="c">${c[0]}</span><span class="d">${c[1]}</span>`));
  const P=mk(box,'acchP',`<span style="color:#e9e6dc">❯</span><span class="tx"></span><span class="car"></span>`),tx=P.querySelector('.tx'),car=P.querySelector('.car');
  mk(box,'acchS',`chapter ${n} of 8 · Enter to run`);
  const cmd=CHAP9[n-1][0],a=t0+.3,b=a+Math.min(.75,cmd.length*.035),from=Math.max(0,n-2);cue('chime',t0+.2);cue('type',a,b-a);cue('tick',b+.25);
  on(t=>{const bi=eo(prog(t,t0+.02,t0+.32));box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*18}px) scale(${lerp(.97,1,bi)})`;
    const k=eio(prog(t,a,b));hi.style.top=(lerp(from,n-1,k)*52)+'px';
    R.forEach((r,i)=>{r.style.color=i===n-1?'#f2a283':(i<n-1?'#5d5a52':'#a8a396');r.style.opacity=eo(prog(t,t0+.05+i*.025,t0+.3+i*.025))});
    tx.textContent=typed(cmd,t,a,b);car.style.opacity=blink(t,t<b+.4);
    g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-140,50,eo(prog(t,t0,end)))}px)`})})}
/* the real Claude Code, replayed from a recording. o: {cast,x,y,w,h,fs,title,K:[[pageT,castT],...],r0 (first row shown),zoom:[[t,{s,dx,dy}]]} */
function tw(g,o){const cast=CASTS[o.cast];const w=mk(g,'acw',`<div class="acwH"><i></i><i></i><i></i><span style="margin-left:12px">${o.title||'~/my-first-app'}</span></div><div class="acwV"><div class="acwI"></div></div>`,`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`);
  const V=w.querySelector('.acwV'),I=w.querySelector('.acwI');V.style.top='52px';
  const T={el:w,term:null,idx:0,cast,hls:[]};(window._TW=window._TW||[]).push(T);
  T.init=()=>{if(T.term)return;const term=new Terminal({cols:cast.cols,rows:cast.rows,fontFamily:'JBM, monospace',fontSize:o.fs||22,lineHeight:1,scrollback:0,cursorBlink:false,cursorInactiveStyle:'block',allowProposedApi:true,
      theme:{background:'#141413',foreground:'#e9e6dc',cursor:'#e9e6dc',cursorAccent:'#141413',black:'#262624',red:'#e06c5f',green:'#8fc27d',yellow:'#e5c07b',blue:'#7aa2d6',magenta:'#c58fd0',cyan:'#6fc1c7',white:'#d9d5c9',brightBlack:'#77736a',brightRed:'#ee8577',brightGreen:'#a5d394',brightYellow:'#f0d493',brightBlue:'#95b8e6',brightMagenta:'#d6a8e0',brightCyan:'#8ed6db',brightWhite:'#faf9f5'}});
    term.open(I);T.term=term};
  T.cell=()=>{const d=T.term._core._renderService.dimensions.css.cell;return {w:d.width,h:d.height}};
  T.find=(needle,from=0)=>{const b=T.term.buffer.active;for(let i=from;i<T.term.rows;i++){const s=b.getLine(i).translateToString();const c=s.indexOf(needle);if(c>=0)return {row:i,col:c}}return null};
  T.seek=ct=>new Promise(res=>{let j=0;const ev=cast.events;while(j<ev.length&&ev[j][0]<=ct)j++;if(j<T.idx){T.term.reset();T.idx=0}
    if(j===T.idx)return requestAnimationFrame(()=>res(true));const parts=[];let tot=0;for(let k=T.idx;k<j;k++){const p=b64u(ev[k][1]);parts.push(p);tot+=p.length}
    T.idx=j;const buf=new Uint8Array(tot);let n=0;for(const p of parts){buf.set(p,n);n+=p.length}T.term.write(buf,()=>{T.term.refresh(0,T.term.rows-1);requestAnimationFrame(()=>requestAnimationFrame(()=>res(true)))})});
  /* highlight: {needle, a, b, dc, cols, rows, from} found in the live screen */
  T.hl=(needle,a,b,x={})=>{const e=mk(I,'achl');T.hls.push({e,needle,a,b,x});cue('pop',a+.02,0);return e};
  on(async t=>{T.init();const ct=warpT(t,o.K);await T.seek(ct);const cl=T.cell(),r0=typeof o.r0==='function'?o.r0(t):(o.r0||0);if(o.rows){const H=52+o.rows*cl.h+22;w.style.height=H+'px';w.style.top=(o.cy-H/2)+'px'}
    const z=o.zoom?kf(t,o.zoom):{s:1,dx:0,dy:0};I.style.transform=`translate(${(o.px||18)+z.dx}px,${-r0*cl.h+10+z.dy}px) scale(${z.s})`;
    for(const h of T.hls){const f=t>=h.a-.05&&t<=h.b+.3?T.find(h.needle,h.x.from||0):null;if(!f){h.e.style.opacity=0;continue}
      const dc=h.x.dc||0,cols=h.x.cols||h.needle.length,rows=h.x.rows||1;h.e.style.left=((f.col+dc)*cl.w-8)+'px';h.e.style.top=(f.row*cl.h-5)+'px';h.e.style.width=(cols*cl.w+16)+'px';h.e.style.height=(rows*cl.h+10)+'px';showHL(h.e,t,h.a,h.b)}});
  return T}
/* stacked levels (settings precedence) */
function levels(g,items,x,y,w,gap=108){return items.map((it,i)=>{const e=mk(g,'aclv',`<div class="n">${i+1}</div><b>${it.n}</b><span>${it.p||''}</span>`,`left:${x}px;top:${y+i*gap}px;width:${w}px`);enter(e,it.at,{dy:26});return e})}
function litc(e,a,b=1e9,col=CLY){on(t=>{const u=eo(prog(t,a,a+.3))*(1-prog(t,b,b+.3));e.style.borderColor=u>.02?col:'#34322d';e.style.boxShadow=`0 0 0 ${u*5}px rgba(232,131,95,${.2*u}),0 24px 60px rgba(0,0,0,.45)`})}
const ILL9=(g,x,y)=>lab(g,'illustration',x,y,'font:500 19px Inter;color:#6b675e');
/* a terminal window sized for `rows` visible rows from row r0, centred */
function TW(g,cast,K,o={}){const fs=o.fs||26,ch=Math.round(fs*1.2),rows=o.rows||14,h=o.h||(52+rows*ch+24),w=o.w||1560,x=o.x===undefined?(1920-w)/2:o.x,y=o.y===undefined?(1080-h)/2:o.y;
  return tw(g,Object.assign({cast,K,fs,x,y,w,h},o,{x,y,w,h,rows,cy:o.cy||(o.y===undefined?540:o.y+h/2)}))}
/* a file shown in an editor panel; lines can be lit: returns line elements */
function filePanel(g,title,lines,x,y,w,fs=26){const p=mk(g,'acw',`<div class="acwH"><i></i><i></i><i></i><span style="margin-left:12px">${title}</span></div>`,`left:${x}px;top:${y}px;width:${w}px`);
  const b=mk(p,'',null,`position:relative;padding:20px 28px 26px;font:400 ${fs}px/1.5 JBM,monospace;color:#e9e6dc;white-space:pre`);
  const L=lines.map(l=>{const d=mk(b,'',l,'position:relative;border-radius:6px');return d});return {el:p,L}}
function litLine(e,a,b=1e9){on(t=>{const u=eo(prog(t,a,a+.28))*(1-prog(t,b,b+.25));e.style.background=`rgba(232,131,95,${.16*u})`;e.style.boxShadow=u>.02?`inset 0 0 0 2px rgba(232,131,95,${u})`:'none'});cue('tick',a)}
const JK=s=>`<span style="color:#95b8e6">${s}</span>`,JS=s=>`<span style="color:#a5d394">${s}</span>`;
