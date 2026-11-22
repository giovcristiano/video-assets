/* live.js — the real app running live inside a scene, driven by the video clock; plus the chat column beside it. Needs kit.js + lib.js. */
const LIVE=[],AT=new WeakMap(),T3PM=Date.UTC(2026,10,20,4),T8AM=Date.UTC(2026,10,19,21);
const CURSVG='<svg viewBox="0 0 24 24" width="34" height="34"><path d="M4 2l15 9-6.5 1.5L10 19z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function liveApp(g,o){const sc=CUR,S=o.s||o.w/o.vw,vh=Math.round(o.h/S);
  const wrap=mk(g,'lv','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;border-radius:${o.r===undefined?'20px':o.r}`),ifr=document.createElement('iframe');
  ifr.setAttribute('scrolling','no');const ox=o.ox||0,oy=o.oy||0;ifr.style.cssText=`position:absolute;left:${-ox*S}px;top:${-oy*S}px;border:0;width:${o.vw}px;height:${Math.round(vh+oy)}px;transform:scale(${S});transform-origin:0 0;background:#0f231d`;wrap.appendChild(ifr);const fl=mk(wrap,'lvflash','');
  const L={wrap,ifr,o,S,ops:[],types:[],sizes:[],hls:[],marks:[],i:0,last:-1,loaded:false,a:sc.a,b:sc.b,store:PAGE+'_'+sc.id+'_'+LIVE.length,v:o.v||4};LIVE.push(L);
  const q=(sel,n=0)=>{if(typeof sel==='function')return sel(L.doc);const e=L.doc.querySelectorAll(sel);return e[n<0?e.length+n:n]};L.q=q;
  L.load=()=>new Promise(res=>{ifr.onload=async()=>{L.doc=ifr.contentDocument;ifr.contentWindow.confirm=()=>true;try{await L.doc.fonts.load('600 19px "Bricolage Grotesque"');await L.doc.fonts.load('700 56px "Bricolage Grotesque"');await L.doc.fonts.ready}catch(e){}L.loaded=true;res()};ifr.src=`../app/tally.html?v=${L.v}&film=1&clock=${o.clock||T3PM}&store=${L.store}&n=${L.n=(L.n||0)+1}`});
  const tag=t0=>{L.doc.documentElement.offsetHeight;L.doc.getAnimations().forEach(a=>{if(!AT.has(a))AT.set(a,t0)})};
  /* bring every animation inside the app to clock time t (also done before each replayed action, so a jump straight to a frame matches playing up to it) */
  const adv=t=>{L.doc.documentElement.offsetHeight;L.doc.getAnimations().forEach(a=>{if(!AT.has(a))AT.set(a,L.tagT===undefined?L.a:L.tagT);try{a.pause();a.currentTime=Math.max(0,(t-AT.get(a))*1000)}catch(e){}})};
  const seed=list=>list.forEach(([name,on])=>{q('#new').value=name;q('form button').click();if(on)q('.tick',-1).click()});
  L.exec=async p=>{
    if(p.k==='seed')seed(p.list);
    else if(p.k==='click'){const el=q(p.sel,p.nth);if(el){const r=el.getBoundingClientRect();p.pos=[r.left+r.width/2,r.top+r.height/2];el.click()}}
    else if(p.k==='reload'){await L.load();L.doc.documentElement.classList.add('intro')}
    else if(p.k==='ver'){L.v=p.v;await L.load();if(p.list)seed(p.list);L.doc.documentElement.classList.add('intro')}
    else if(p.k==='css'){const st=L.doc.createElement('style');st.textContent=p.css;st.dataset.k=p.id||'';L.doc.head.appendChild(st)}
    else if(p.k==='uncss')L.doc.querySelectorAll('style[data-k="'+p.id+'"]').forEach(e=>e.remove());
    else if(p.k==='fn')p.fn(L.doc,ifr.contentWindow);
    L.tagT=p.t;tag(p.t)};
  L.sync=async t=>{if(!L.sorted){L.ops.sort((x,y)=>x.t-y.t);L.sorted=1}
    if(!L.loaded||t<L.last-1e-6){try{localStorage.removeItem('tally.'+L.store);if(o.data)localStorage.setItem('tally.'+L.store,JSON.stringify(o.data))}catch(e){}L.v=o.v||4;await L.load();L.i=0;L.tagT=undefined}
    while(L.i<L.ops.length&&L.ops[L.i].t<=t+1e-6){const p=L.ops[L.i];for(const y of L.types){const el=q(y.sel);if(el&&p.t>=y.a&&p.t<=y.until+1e-6)el.value=typed(y.text,p.t,y.a,y.b)}adv(p.t);await L.exec(p);L.i++}
    L.doc.querySelectorAll('input.focus').forEach(e=>e.classList.remove('focus'));
    for(const y of L.types){const el=q(y.sel);if(el&&t>=y.a-.25&&t<y.until){const s=typed(y.text,t,y.a,y.b);if(el.value!==s)el.value=s;el.classList.add('focus')}}
    let vw=o.vw;for(const z of L.sizes)if(t>=z.a)vw=lerp(z.w0,z.w1,eio(prog(t,z.a,z.b)));if(vw!==L.vw){L.vw=vw;ifr.style.width=vw+'px';wrap.style.width=(vw*S)+'px';wrap.style.left=(o.x+(o.center?(o.w-vw*S)/2:0))+'px'}
    adv(t);
    let f=0;for(const p of L.ops)if(p.k==='reload'||p.k==='ver'){const u=t-p.t;if(u>=0&&u<.42)f=Math.max(f,u<.16?1:1-(u-.16)/.26)}fl.style.opacity=f;L.last=t};
  const cur=mk(g,'cur',CURSVG),rp=mk(g,'ringp','');cur.style.zIndex=rp.style.zIndex=30;cur.style.opacity=0;
  const X=px=>parseFloat(wrap.style.left)+(px-ox)*S,Y=py=>o.y+(py-oy)*S;L.X=X;L.Y=Y;
  L.rect=(sel,n)=>{const el=q(sel,n);if(!el)return null;const r=el.getBoundingClientRect();return [X(r.left),Y(r.top),r.width*S,r.height*S]};
  L.post=t=>{const C=L.ops.filter(p=>p.k==='click'&&!p.nocur);let pv=null,nx=null;for(const c of C){if(c.t<=t+1e-6)pv=c;else{nx=c;break}}
    let np=null;if(nx){const el=q(nx.sel,nx.nth);if(el){const r=el.getBoundingClientRect();if(r.width)np=[r.left+r.width/2,r.top+r.height/2]}}
    const pp=pv&&pv.pos?pv.pos:(np?[np[0]+(o.cx0===undefined?240:o.cx0),np[1]+(o.cy0===undefined?200:o.cy0)]:null);let P=pp;
    if(nx&&np&&pp){const t0=Math.max(pv?pv.t+.22:-1e9,nx.t-(nx.mv||.8));const u=eio(prog(t,t0,nx.t-.06));P=[lerp(pp[0],np[0],u),lerp(pp[1],np[1],u)]}
    let op=0;if(C.length&&P)op=prog(t,C[0].t-1.05,C[0].t-.8)*(1-prog(t,C[C.length-1].t+.55,C[C.length-1].t+.85));cur.style.opacity=op;
    if(P){cur.style.left=(X(P[0])-5)+'px';cur.style.top=(Y(P[1])-3)+'px';rp.style.left=(X(P[0])-35)+'px';rp.style.top=(Y(P[1])-35)+'px'}
    let ro=0,rs=.3;C.forEach(c=>{const u=prog(t,c.t,c.t+.45);if(u>0&&u<1){ro=1-u;rs=.3+u}});rp.style.opacity=ro;rp.style.transform=`scale(${rs})`;
    L.hls.forEach(h=>{let R=null;const els=h.all?[...L.doc.querySelectorAll(h.sel)]:[q(h.sel,h.nth)].filter(Boolean);els.forEach(el=>{const r=el.getBoundingClientRect();if(!r.width)return;R=R?[Math.min(R[0],r.left),Math.min(R[1],r.top),Math.max(R[2],r.right),Math.max(R[3],r.bottom)]:[r.left,r.top,r.right,r.bottom]});
      if(R){const pd=h.pad===undefined?6:h.pad;h.el.style.left=(X(R[0])-pd)+'px';h.el.style.top=(Y(R[1])-pd)+'px';h.el.style.width=((R[2]-R[0])*S+2*pd)+'px';h.el.style.height=((R[3]-R[1])*S+2*pd)+'px'}
      showHL(h.el,t,R?h.t0:1e9,h.t1===undefined?1e9:h.t1)});
    L.marks.forEach(m=>{const e=q(m.sel,m.nth);if(!e)return;const r=e.getBoundingClientRect();if(!r.width)return;m.el.style.left=(X(r.left+r.width*m.fx)+(m.dx||0))+'px';m.el.style.top=(Y(r.top+r.height*m.fy)+(m.dy||0))+'px'})};
  L.seed=(list,t=-1)=>(L.ops.push({t,k:'seed',list}),L);
  L.type=(sel,text,a,b,until)=>{L.types.push({sel,text,a,b,until:until===undefined?b+60:until});cue('type',a,b);return L};
  L.click=(sel,t,p={})=>{L.ops.push(Object.assign({t,k:'click',sel,nth:p.nth||0},p));if(!p.quiet)cue('tick',t);return L};
  L.add=(name,a,b,tc)=>L.type('#new',name,a,b,tc).click('form button',tc);
  L.tick=(n,t,p)=>L.click('.tick',t,Object.assign({nth:n},p||{}));L.del=(n,t)=>L.click('.del',t,{nth:n});
  L.reload=t=>(L.ops.push({t,k:'reload'}),L);L.ver=(t,v,list)=>(L.ops.push({t,k:'ver',v,list}),L);
  L.css=(t,css,id)=>(L.ops.push({t,k:'css',css,id}),L);L.uncss=(t,id)=>(L.ops.push({t,k:'uncss',id}),L);L.fn=(t,fn)=>(L.ops.push({t,k:'fn',fn}),L);
  L.hl=(sel,t0,t1,p={})=>{const el=mk(g,'hl','');el.style.zIndex=20;cue('tick',t0);L.hls.push(Object.assign({sel,t0,t1,el},p));return L};
  L.width=(a,b,w0,w1)=>(L.sizes.push({a,b,w0,w1}),L);
  L.mark=(sel,el,fx=.5,fy=.5,p={})=>{el.style.zIndex=el.style.zIndex||21;L.marks.push(Object.assign({sel,el,fx,fy},p));return L};
  return L}
function finishLive(){finish();const st=window.setTime;window.setTime=async t=>{await st(t);for(const L of LIVE)if(t>=L.a-1e-6&&t<L.b-1e-6){await L.sync(t);L.post(t)}}}
/* the conversation: what gets typed, sent and answered */
function chat(g,o){const el=mk(g,'chatc'+(o.inwin?' inwin':''),'',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`),th=mk(el,'cthread',''),cp=mk(el,'ccomp',`<div class="ctx"><span class="cph"></span><span class="ctt"></span><span class="mcar"></span></div><div class="cft"><span class="plus">+</span><span class="msend">${ARROW}</span></div>`);
  const ph=cp.querySelector('.cph'),tt=cp.querySelector('.ctt'),car=cp.querySelector('.mcar'),sd=cp.querySelector('.msend'),T=[];ph.textContent='Write a message…';const RP=[],TH=[];PRELOAD.push('../real/claude_spark.png');if(o.fs)cp.querySelector('.ctx').style.fontSize=o.fs+'px';
  const item=(cls,html,at,dur=.3,out)=>{const w=mk(th,'citem',''),inn=mk(w,'cinn',''),b=mk(inn,cls,html);on(t=>{const u=eo(prog(t,at,at+dur))*(out===undefined?1:1-eo(prog(t,out,out+.2)));w.style.gridTemplateRows=u+'fr';w.style.opacity=u;w.style.marginTop=(u*16)+'px'});return b};
  const C={el,th,cp,sd,item,
    say(text,a,b,send,p={}){T.push([text,a,b,send]);if(!p.quiet){cue('type',a,b);cue('pop',send)}const e=item('cuser','',send,.28);e.textContent=p.shown||text;if(p.fs)e.style.fontSize=Math.max(22,p.fs)+'px';return C},
    sent(text,at=-9,p={}){const e=item('cuser','',at,.28);e.textContent=text;if(p.fs)e.style.fontSize=Math.max(22,p.fs)+'px';if(at>0&&!p.quiet)cue('pop',at);return C},
    think(t0,t1,label='Working…'){TH.push(t0);const e=item('cthink','<b class="spk"></b><span>'+label+'</span>',t0,.2,t1),sp=e.querySelector('.spk');on(t=>{sp.style.transform=`rotate(${(t*70)%360}deg) scale(${1+.1*Math.sin(t*6)})`});return C},
    reply(text,at,p={}){const e=item('cai','<span></span><b class="spk"></b>',at,.25),tx=e.firstChild,sp=e.lastChild,W=text.split(' '),d=p.dur||Math.min(1.6,W.length*.07);RP.push(at);on(t=>{tx.textContent=W.slice(0,Math.ceil(W.length*prog(t,at+.05,at+.05+d))).join(' ')||' ';const later=RP.some(x=>x>at&&t>=x)||TH.some(x=>x>at&&t>=x)||T.some(q=>q[3]>at&&t>=q[3]);sp.style.display=(t>=at+d&&!later)?'block':'none'});if(p.chip){const c=item('cchip',SV(IC.box,26,CL,1.8)+p.chip+'<small>artifact</small>',at+d+.1,.25);if(!p.quiet)cue('pop',at+d+.1)}return C},
    bad(text,at){const e=item('cbad',SV(IC.x,24,'#e0796c',2.6)+text,at,.22);return C}};
  on(t=>{th.scrollTop=th.scrollHeight;let s='',ty=false;for(const [text,a,b,send] of T)if(t>=a-.05&&t<send){s=typed(text,t,a,b);ty=t<b+.1}tt.textContent=s;ph.style.display=s?'none':'inline';car.style.opacity=(s||ty)?blink(t,ty):0;
    let pr=0;for(const [,,,send] of T)pr=Math.max(pr,Math.sin(Math.PI*prog(t,send-.12,send+.2)));sd.style.transform=`scale(${1-.16*pr})`;sd.style.filter=`brightness(${1+.35*pr})`});return C}
/* the panel the app opens in (a plain header: title, Comment, Share) */
function panel(g,o){const el=mk(g,'apanel','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`),hd=mk(el,'ahead',`<span class="atitle">${o.title||'Habit tracker'}</span><span class="acar"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6" fill="none" stroke="#8d8a80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="asp"></span><span class="abtn" data-k="comment">${SV(IC.chat,22,'#3d3c38',1.9)}<svg width="14" height="14" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6" fill="none" stroke="#6b6860" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="abtn pri" data-k="share">${SV(IC.lock,20,'#ffffff',2)}Share</span><span class="aexp"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="#3d3c38" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`);
  return {el,hd,btn:k=>hd.querySelector(`[data-k="${k}"]`),title:hd.querySelector('.atitle'),o}}
/* chat on the left, the live app on the right */
function workspace(g,o={}){const cw=o.cw||600,x0=o.x===undefined?70:o.x,y=o.y===undefined?96:o.y,h=o.h||888,px=x0+cw+24,pw=1920-x0-px;
  const win=mk(g,'cwin','',`left:${(o.nochat?px:x0)-20}px;top:${y-20}px;width:${1920-x0-(o.nochat?px:x0)+40}px;height:${h+40}px`);
  const C=o.nochat?null:chat(g,{x:x0,y,w:cw,h,ph:o.ph,fs:o.fs,inwin:1}),P=panel(g,{x:px,y,w:pw,h,title:o.title}),L=liveApp(g,Object.assign({x:px+1.5,y:y+63,w:pw-3,h:h-64.5,vw:o.vw||930,v:o.v,clock:o.clock,r:'0 0 22px 22px'},o.app||{}));L.wrap.style.boxShadow='none';return {C,P,L,px,pw,y,h,win}}
function keys(g,labels,x,y,t,o={}){let xx=x;return labels.map((l,i)=>{const k=mk(g,'kcp',l,`left:${xx}px;top:${y}px`);xx+=(o.w||(l.length>2?150:84))+14;if(l.length>2)k.style.minWidth=(o.w||136)+'px';const at=o.at===undefined?t-.9:o.at;
  on(tt=>{const u=eo(prog(tt,at+i*.08,at+.3+i*.08))*(o.out===undefined?1:1-prog(tt,o.out,o.out+.3)),p=Math.sin(Math.PI*prog(tt,t-.04,t+.3));k.style.opacity=u;k.style.transform=`translateY(${(1-u)*14+p*5}px)`;k.style.borderBottomWidth=(6-4*p)+'px';k.style.background=p>.2?'#3a3733':'#2b2a27'});if(!i)cue('tick',t);return k})}
/* a sticky note with a pen sketch drawn stroke by stroke: paths=[[d,from,to],...] with from/to as fractions of t0..t1 */
function sticky(g,x,y,sz,rot,paths,t0,t1,o={}){const n=mk(g,'sticky','',`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;transform:rotate(${rot}deg)`);if(o.col)n.style.background=o.col;
  n.innerHTML=`<svg viewBox="0 0 300 300" width="${sz}" height="${sz}">`+paths.map(p=>`<path d="${p[0]}" pathLength="1" fill="none" stroke="#3b3524" stroke-width="${o.sw||3.2}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')+'</svg>'+(o.cap?`<div class="scap">${o.cap}</div>`:'');
  const P=[...n.querySelectorAll('path')];on(t=>{const u=prog(t,t0,t1);P.forEach((e,i)=>{e.style.strokeDashoffset=1-prog(u,paths[i][1],paths[i][2])})});n.dataset.rot=rot;return n}
const stickIn=(n,at,o={})=>enter(n,at,Object.assign({pre:`rotate(${n.dataset.rot}deg) `},o));
/* demo data with history (for the finished app): day keys are Melbourne calendar dates around Fri 20 Nov 2026 */
const dkey=n=>new Date(Date.UTC(2026,10,20-n)).toISOString().slice(0,10),drange=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),dh=(name,days)=>({id:name,name,done:Object.fromEntries(days.map(n=>[dkey(n),true]))});
const DEMO=[dh('Walk 20 minutes',drange(1,12)),dh('Read 10 pages',drange(0,5)),dh('No phone before 9am',[0,1,2,4,5]),dh('Stretch',drange(0,30)),dh('Write one page',drange(1,3))];
/* the Share menu as the help centre describes it: "Who has access" -> "Only you" / "Anyone with the link" */
function sharePop(g,x,y,t0,sel,t1,o={}){const p=mk(g,'pop','<div class="ph">Who has access</div><div class="pi"><span class="rd"></span>Only you</div><div class="pi"><span class="rd"></span>Anyone with the link</div>'+(o.copy!==undefined?'<div class="pi" style="margin-top:6px;border:1.5px solid #4b4a46;justify-content:center">'+SV(IC.link,24,'#f1efe8',2)+'Copy link</div>':''),`left:${x}px;top:${y}px;width:${o.w||370}px`);cue('pop',t0);if(sel!==undefined)cue('tick',sel);if(o.copy!==undefined)cue('tick',o.copy);
  on(t=>{const u=eo(prog(t,t0,t0+.25))*(t1===undefined?1:1-prog(t,t1,t1+.25));p.style.opacity=u;p.style.transform=`translateY(${(1-u)*-12}px)`;let k=sel!==undefined&&t>=sel;if(o.rev)k=!k;p.children[1].classList.toggle('sel',!k);p.children[1].classList.toggle('on',!k&&!!o.rev);p.children[2].classList.toggle('sel',k);p.children[2].classList.toggle('on',k);
    if(o.copy!==undefined){const c=Math.sin(Math.PI*prog(t,o.copy-.05,o.copy+.4));p.children[3].style.background=c>.1?'#d97757':'transparent';p.children[3].style.borderColor=c>.1?'#d97757':'#4b4a46'}});return p}
const btnPulse=(el,t)=>{cue('tick',t);on(tt=>{const k=Math.sin(Math.PI*prog(tt,t-.05,t+.4));el.style.transform=`scale(${1+.16*k})`;el.style.boxShadow=`0 0 0 ${9*k}px rgba(217,119,87,.4)`})};
const TRACKER=[['M96 40h108a14 14 0 0 1 14 14v170a14 14 0 0 1-14 14H96a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14z',0,.42],['M100 68h52',.42,.5],['M108 104m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0',.5,.56],['M128 104h46',.56,.6],['M194 98v12',.6,.63],['M108 142m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0',.63,.69],['M128 142h38',.69,.73],['M194 136v12',.73,.76],['M108 180m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0',.76,.82],['M128 180h50',.82,.86],['M194 174v12',.86,.89],['M100 214h66',.9,.95],['M180 206h22v16h-22z',.95,1]];
const auto=(ds,a=0,b=1)=>ds.map((d,i)=>[d,a+(b-a)*i/ds.length,a+(b-a)*(i+1)/ds.length]);
const SK={split:auto(['M100 50h100v188l-12-10-13 10-12-10-13 10-12-10-13 10-12-10-13 10z','M116 84h68','M116 110h68','M116 136h44','M128 184h44','M150 170m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0','M150 198m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0']),
  timer:auto(['M150 164m-62 0a62 62 0 1 0 124 0a62 62 0 1 0-124 0','M138 86h24M150 86v14','M198 110l12-12','M150 164V122','M150 164l26 16']),
  pack:auto(['M92 64h116v176H92z','M128 52h44v22h-44z','M108 114l8 8 14-16','M142 116h50','M108 154l8 8 14-16','M142 156h40','M108 188h18v18h-18z','M142 198h46']),
  cards:auto(['M112 70h110v130H112z','M80 100h110v130H80z','M120 142c0-18 30-18 30 0c0 12-15 12-15 26','M135 188m-2.500 0a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0']),
  pin:auto(['M150 236s-56-58-56-104a56 56 0 0 1 112 0c0 46-56 104-56 104z','M150 132m-20 0a20 20 0 1 0 40 0a20 20 0 1 0-40 0']),
  card:auto(['M70 100h160v104H70z','M70 130h160','M88 172h40']),
  user:auto(['M150 116m-30 0a30 30 0 1 0 60 0a30 30 0 1 0-60 0','M92 226c8-46 34-62 58-62s50 16 58 62']),
  two:auto(['M112 124m-24 0a24 24 0 1 0 48 0a24 24 0 1 0-48 0','M66 218c6-38 26-50 46-50s40 12 46 50','M196 124m-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0','M170 168c8-3 16-4 26-4c20 0 36 12 42 50']),
  lock:auto(['M96 138h108v92H96z','M118 138v-26a32 32 0 0 1 64 0v26','M150 174v22']),
  bell:auto(['M98 204v-52a52 52 0 0 1 104 0v52l14 18H84z','M134 238h32'])};
/* a note with a caption: the sketch sits in the upper part */
function note(g,x,y,sz,rot,paths,cap,t0,t1,o={}){const n=sticky(g,x,y,sz,rot,paths,t0,t1,Object.assign({cap},o));const sv=n.querySelector('svg');if(cap&&paths.length){sv.style.transform='scale(.82)';sv.style.transformOrigin='50% 6%'}if(!paths.length){const c=n.querySelector('.scap');c.style.cssText+=`;bottom:auto;top:50%;transform:translateY(-50%);font-size:${o.fs||Math.round(sz*.17)}px;line-height:1.15;padding:0 8px`}else if(o.fs)n.querySelector('.scap').style.fontSize=o.fs+'px';return n}
const pinDot=(g,n,sz=46)=>{const e=mk(g,'','',`position:absolute;width:${sz}px;height:${sz}px;margin:${-sz/2}px 0 0 ${-sz/2}px;border-radius:50%;background:${CL};color:#fff;font:700 ${Math.round(sz*.54)}px/${sz}px Inter,sans-serif;text-align:center;box-shadow:0 0 0 6px rgba(217,119,87,.25)`);e.textContent=n;return e};
const MSG2='One: show the last seven days as dots under each habit.\nTwo: put a line at the top with how many I’ve done today.\nThree: let me delete a habit.';
const SEED3=[['Walk 20 minutes',1],['Read 10 pages',0],['Become a morning person, somehow',0]];
const WORSE='.habit{border-radius:2px!important;padding:6px 10px!important;transform:rotate(-1.2deg)}.habit:nth-child(2){transform:rotate(2deg) translateX(18px)}.name{font-size:13px!important;color:#f472b6}.streak b{font-size:54px!important;color:#5ef2ff}.dots i{height:16px!important;border-radius:0!important}.tick{border-radius:6px!important}h1{font-size:54px!important;color:#5ef2ff}.ring{transform:scale(.7) rotate(8deg)}';
/* the title menu, as the tutorial describes it (Duplicate / Export) */
function titlePop(g,x,y,t0,sel,t1){const p=mk(g,'pop','<div class="pi">Rename</div><div class="pi">Duplicate</div><div class="pi">Export</div>',`left:${x}px;top:${y}px;width:260px`);cue('pop',t0);if(sel!==undefined)cue('tick',sel);
  on(t=>{const u=eo(prog(t,t0,t0+.25))*(t1===undefined?1:1-prog(t,t1,t1+.25));p.style.opacity=u;p.style.transform=`translateY(${(1-u)*-12}px)`;p.children[1].classList.toggle('on',sel!==undefined&&t>=sel-.25)});return p}
const clockChip=(g,x,y,at)=>{const k=mk(g,'kcap',SV(IC.clock,30,'#e9b44c',2)+'8:00 am   ·   Friday 20 Nov   ·   Melbourne',`left:${x}px;top:${y}px`);enter(k,at,{dy:-14});return k};
const W3=[['Walk 20 minutes',0],['Read 10 pages',0],['Stretch',0]],W3T=[['Walk 20 minutes',1],['Read 10 pages',1],['Stretch',0]];
const frame=L=>{L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';return L};
