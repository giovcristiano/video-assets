/* capp.js: the Claude app (illustration modelled on Anthropic's own pictures of the app), driven by the video clock.
   Needs kit.js + lib.js. Positions returned by A.at() are stage pixels (1920x1080), for the cursor. */
PRELOAD.push('../assets/logos/claude_light.png','../real/claude_spark.png');
const KI={plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',chats:'<path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5z"/>',
  proj:'<path d="M3.5 7a2 2 0 0 1 2-2h4.2l2 2.2h6.8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',art:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="3.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5l3.5 6.5h-7z"/>',
  sched:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  sliders:'<path d="M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9"/><circle cx="15" cy="7.5" r="2.2"/><circle cx="9" cy="16.5" r="2.2"/>',wave:'<path d="M5 10v4M8.5 7.5v9M12 4.5v15M15.5 7.5v9M19 10v4"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',chev:'<path d="M6 9.5l6 6 6-6"/>',clip:'<path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.8 17a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',
  cam:'<path d="M4 8.5a2 2 0 0 1 2-2h2l1.5-2h5L16 6.5h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.5"/>',globe:IC.globe,check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  brain:'<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.2A3 3 0 0 0 7 17.5a3 3 0 0 0 5 1.5V5.5a3 3 0 0 0-3-1z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.2 3 3 0 0 1-2.5 4.8 3 3 0 0 1-5 1.5"/>',
  plug:'<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',research:'<path d="M4 19.5V5.5M4 19.5h16"/><path d="M7.5 15l3.5-4 3 2.5 5-6"/>',doc:IC.file,
  share:'<path d="M12 15V3.5M7.5 8L12 3.5 16.5 8"/><path d="M5 12v7.5h14V12"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>'};
const KS=(k,sz=24,col='#3d3c38',sw=1.8)=>SV(KI[k]||k,sz,col,sw);
const KUP='<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ESC=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* rich reply text: "# head", "- bullet", "1. numbered", plain paragraphs; **bold**, {{k:marked words}}, [src:Name|#colour] chips */
function richText(src){const B=[];for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;let c='rp',t=l,n='';
    if(l.startsWith('# ')){c='rh';t=l.slice(2)}else if(l.startsWith('- ')){c='rli';t=l.slice(2)}else{const m=l.match(/^(\d+)\. (.*)$/);if(m){c='rnum';n=m[1];t=m[2]}}
    const W=[];let bold=false,mark='';for(let w of t.split(' ')){if(!w)continue;
      if(w.startsWith('[src:')){const m=w.match(/^\[src:([^|\]]+)\|?([^\]]*)\](.*)$/);W.push({src:m[1].replace(/_/g,' '),col:m[2]||'#8b887f'});if(m[3])W.push({w:m[3],b:bold,m:mark});continue}
      let b0=bold,mk0=mark,close=false,bclose=false;if(w.startsWith('{{')){const k=w.indexOf(':');mk0=mark=w.slice(2,k);w=w.slice(k+1)}if(w.endsWith('}}')){w=w.slice(0,-2);close=true}else if(w.includes('}}')){const i=w.indexOf('}}');W.push({w:w.slice(0,i),b:bold,m:mark});w=w.slice(i+2);mark='';mk0='';var glue=1}
      if(w.startsWith('**')){w=w.slice(2);b0=bold=true}if(w.endsWith('**')){w=w.slice(0,-2);bclose=true}else if(w.includes('**')){const i=w.indexOf('**');W.push({w:w.slice(0,i),b:true,m:mk0});w=w.slice(i+2);bold=false;b0=false;var glue=1}
      W.push({w,b:b0,m:mk0,g:typeof glue!=='undefined'&&glue?1:0});glue=0;if(close)mark='';if(bclose)bold=false}
    B.push({c,n,W})}
  const N=B.reduce((s,b)=>s+b.W.length,0);
  const render=k=>{let out='',left=k;for(const b of B){if(left<=0)break;const ws=b.W.slice(0,left);left-=ws.length;let h='',run=null,txt='';
      const flush=()=>{if(run===null)return;let s=ESC(txt);if(run.b)s='<b>'+s+'</b>';if(run.m)s=`<mark data-k="${run.m}">${s}</mark>`;h+=s;run=null;txt=''};
      ws.forEach((w,i)=>{if(w.src){flush();h+=(h?' ':'')+`<span class="ksrc"><i style="background:${w.col}"></i>${ESC(w.src)}</span>`;return}
        if(run&&(run.b!==w.b||run.m!==w.m)){flush();if(!w.g)h+=' '}else if(run){if(!w.g)txt+=' '}else if(h&&!w.g)h+=' ';if(!run){run={b:w.b,m:w.m};txt=''}txt+=w.w});flush();
      out+=`<div class="${b.c}">${b.c==='rnum'?'<i>'+b.n+'.</i>':''}${h}</div>`}return out};
  return {N,render}}

function capp(g,o={}){const x=o.x===undefined?80:o.x,y=o.y===undefined?66:o.y,w=o.w||1760,h=o.h||948,SW=o.side===false?0:(o.sw||300);
  const win=mk(g,'kapp','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);if(o.dark)win.classList.add('kdark');
  const A={win,x,y,w,h,SW,items:{},rec:[]};
  /* sidebar */
  if(SW){const s=mk(win,'ks','',`width:${SW}px`);A.side=s;mk(s,'kslogo','');
    const SI=[['new','New chat'],['search','Search'],['chats','Chats'],['proj','Projects'],['art','Artifacts'],['sched','Scheduled']].concat(o.extraSide||[]);
    SI.forEach(([k,l],i)=>{const e=mk(s,'ksi'+(k==='new'?' knew':''),(k==='new'?`<span class="kplusc">${KS('plus',20,'#fff',2.6)}</span>`:KS(k,26,'#3d3c38',1.8))+`<span>${l}</span><span class="khl"></span>`);A.items[k]={el:e,i,cx:x+16+70,cy:y+22+66+i*50+25}});
    mk(s,'ksh','Recents');(o.recents||[]).forEach((r,i)=>{const e=mk(s,'ksr',ESC(r)+'<span class="khl"></span>');A.rec.push({el:e,cx:x+16+90,cy:y+22+66+SI.length*50+50+i*42+21})});
    mk(s,'ksu',`<span class="kav">${o.initial||'G'}</span><span><b>${o.user||'Gio'}</b><small>${o.plan||'Free plan'}</small></span>`)}
  /* main */
  const m=mk(win,'km','',`left:${SW}px`);A.main=m;const top=mk(m,'ktop',o.title?ESC(o.title)+KS('chev',20,'#8b887f',2):'');A.top=top;
  const th=mk(m,'kth','');A.th=th;
  const cp=mk(m,'kcomp',`<div class="katt"></div><div class="ktx"><span class="kph">${o.ph||'Reply to Claude…'}</span><span class="kt"></span><span class="kcar"></span></div>
    <div class="kft"><span class="kbtn" data-k="plus">${KS('plus',24,'#3d3c38',2)}</span><span class="kbtn" data-k="tools">${KS('sliders',24,'#3d3c38',1.8)}</span>
    <span class="kmodel" data-k="model"><span class="kmn">${o.model||'Sonnet'}</span>${KS('chev',18,'#6b6860',2.2)}</span><span class="kbtn" data-k="wave" style="border:0;background:#f0eee6">${KS('wave',24,'#3d3c38',2)}</span><span class="ksend">${KUP}</span></div>`);
  A.cp=cp;const att=cp.querySelector('.katt'),kt=cp.querySelector('.kt'),kph=cp.querySelector('.kph'),car=cp.querySelector('.kcar'),send=cp.querySelector('.ksend'),mn=cp.querySelector('.kmn');A.btn=k=>cp.querySelector(`[data-k="${k}"]`);A.send=send;
  if(o.fs){cp.querySelector('.ktx').style.fontSize=o.fs+'px'}
  /* layout numbers for the cursor (stage px) */
  const CW=()=>Math.min(o.cw||900,(w-SW-(A.pw||0))-96);
  A.at=(k,t)=>{const mw=w-SW-A.pwAt(t),cw=Math.min(o.cw||900,mw-96),cl=x+SW+(mw-cw)/2,fy=y+h-30-14-23;
    if(k==='plus')return [cl+22+22,fy];if(k==='tools')return [cl+22+44+12+22,fy];if(k==='send')return [cl+cw-22-23,fy];if(k==='wave')return [cl+cw-22-46-12-22,fy];if(k==='model')return [cl+cw-22-46-12-44-12-60,fy];
    if(k==='box')return [cl+cw*.4,y+h-30-100];if(A.items[k])return [A.items[k].cx,A.items[k].cy];if(k==='title')return [x+SW+mw/2,y+35];return [x+w/2,y+h/2]};
  /* artifact panel (opens beside the chat) */
  A.pwAt=t=>A.P?A.P.w*eo(prog(t,A.P.a,A.P.a+.6))*(A.P.out===undefined?1:1-eo(prog(t,A.P.out,A.P.out+.5))):0;
  A.panel=(p)=>{const pw=p.w||Math.round((w-SW)*.56),el=mk(win,'kpanel','',`width:${pw-28}px`);const P=panel(el,{x:0,y:0,w:pw-28,h:h-28,title:p.title});P.el.style.cssText+=';position:absolute;inset:0;border:0;box-shadow:none;border-radius:0';
    el.appendChild(P.el);const body=mk(P.el,'kpbody','');A.P={w:pw,a:p.at,out:p.out,el,body,P};cue('whoosh',p.at,1);if(p.out!==undefined)cue('whoosh',p.out,1);
    on(t=>{const u=eo(prog(t,p.at,p.at+.6))*(p.out===undefined?1:1-eo(prog(t,p.out,p.out+.5)));el.style.transform=`translateX(${(1-u)*(pw+40)}px)`;el.style.opacity=prog(u,0,.3)});return A.P};
  /* thread items */
  const RP=[],TH=[],T=[];
  const item=(cls,html,at,dur=.3,out)=>{const wr=mk(th,'kitem',''),inn=mk(wr,'kinn',''),b=mk(inn,cls,html);on(t=>{const u=eo(prog(t,at,at+dur))*(out===undefined?1:1-eo(prog(t,out,out+.25)));wr.style.gridTemplateRows=u+'fr';wr.style.opacity=u;wr.style.marginTop=(u*18)+'px'});return b};
  A.item=item;
  A.file=(name,kind,o2={})=>{if(typeof o2==='string')o2={sub:o2};return `<div class="kfile${o2.img?' img':''}">${o2.img?o2.img:ESC(name)+(o2.sub?`<div style="font:400 16px Inter;color:#8b887f;margin-top:4px">${o2.sub}</div>`:'')+`<small>${kind}</small>`}</div>`};
  A.say=(text,a,b,sendAt,p={})=>{T.push([text,a,b,sendAt,p]);if(!p.quiet){cue('type',a,b);cue('pop',sendAt)}
    if(p.files){const f=item('kfiles',p.files.join(''),sendAt,.28);if(p.filesAt!==undefined){const fa=p.filesAt;const c=mk(att,'',p.files.join(''),'display:flex;gap:12px');cue('pop',fa);on(t=>{c.style.display=(t>=fa&&t<sendAt)?'flex':'none';c.style.opacity=eo(prog(t,fa,fa+.25))})}}
    if(text){const e=item('kuser','',sendAt,.28);e.textContent=p.shown||text;if(p.ufs)e.style.fontSize=p.ufs+'px';return e}};
  A.sent=(text,at=-9,p={})=>{if(p.files)item('kfiles',p.files.join(''),at,.28);const e=item('kuser','',at,.28);e.textContent=text;if(p.ufs)e.style.fontSize=p.ufs+'px';if(at>0&&!p.quiet)cue('pop',at);return e};
  A.think=(t0,t1,label='Thinking',p={})=>{TH.push(t0);const e=item('kthink','<span class="kspk"></span><span class="klab"></span>',t0,.2,t1),sp=e.firstChild,lb=e.lastChild;
    on(t=>{sp.style.transform=`rotate(${(t*80)%360}deg) scale(${1+.08*Math.sin(t*6)})`;let s=label;if(p.steps)for(const [st,tt] of p.steps)if(t>=tt)s=st;lb.textContent=s+(p.count?'  ·  '+Math.round(lerp(p.count[0],p.count[1],prog(t,t0,t1)))+' sources':'')});return e};
  A.reply=(src,at,p={})=>{const R=richText(src),e=item('kai','<div class="kbody"></div><span class="kspk"></span>',at,.25,p.out),bd=e.firstChild,sp=e.lastChild,d=p.dur||Math.min(4,R.N*.05);if(p.fs)e.style.fontSize=p.fs+'px';RP.push(at);let last=-1;
    on(t=>{const k=Math.max(1,Math.ceil(R.N*prog(t,at+.05,at+.05+d)));if(k!==last){bd.innerHTML=R.render(k);last=k}
      const later=RP.some(q=>q>at&&t>=q)||TH.some(q=>q>at&&t>=q)||T.some(q=>q[3]>at&&t>=q[3]);sp.style.display=(t>=at+d&&!later&&!p.nospark)?'block':'none'});return e};
  /* light up {{k:...}} words in a reply */
  A.mark=(e,k,t0,t1,col='rgba(217,119,87,.28)')=>{cue('tick',t0);on(t=>{const u=eo(prog(t,t0,t0+.3))*(t1===undefined?1:1-prog(t,t1,t1+.3));e.querySelectorAll(`mark[data-k="${k}"]`).forEach(m=>{m.style.background=u>0?col.replace(/[\d.]+\)$/,(+col.match(/[\d.]+\)$/)[0].slice(0,-1)*u).toFixed(3)+')'):'none';m.style.boxShadow=u>0?`0 0 0 ${3*u}px ${col.replace(/[\d.]+\)$/,(.28*u).toFixed(3)+')')}`:'none'})})};
  /* scroll so an item's top sits at the top of the thread (from t0, eased); back to the bottom at t1 */
  const LOOK=[];A.look=(e,t0,t1,off=8)=>LOOK.push([e,t0,t1,off]);
  A.model=(name,at)=>{on(t=>{mn.textContent=t>=at?name:(mn.dataset.base||(mn.dataset.base=mn.textContent))})};
  A.typeIn=(text,a,b,until)=>{T.push([text,a,b,until===undefined?1e9:until,{noSend:1}]);cue('type',a,b)};
  on(t=>{const bt=cp.offsetHeight+38;th.style.bottom=bt+'px';th.style.height='auto';
    let base=th.scrollHeight-th.clientHeight,st=base;for(const [e,t0,t1,off] of LOOK){if(t>=t0&&(t1===undefined||t<t1+.6)){let el=e,oy=0;while(el&&el!==th){oy+=el.offsetTop;el=el.offsetParent===th?null:el.offsetParent}
        const tgt=clamp(e.getBoundingClientRect().top-th.getBoundingClientRect().top+th.scrollTop-off,0,base);const u=eio(prog(t,t0,t0+.7))*(t1===undefined?1:1-eio(prog(t,t1,t1+.6)));st=lerp(base,tgt,u)}}
    th.scrollTop=st;
    let s='',ty=false,any=false;for(const [text,a,b,sd,q] of T){if(text&&t>=a-.05&&t<sd){s=typed(text,t,a,b);ty=t<b+.1}if(!q.noSend&&t>=sd)any=true}kt.textContent=s;kph.style.display=s?'none':'inline';if(any&&!o.keepPh)kph.textContent='Reply to Claude…';else kph.textContent=o.ph||'Reply to Claude…';car.style.opacity=(s||ty)?blink(t,ty):0;
    let pr=0;for(const q of T)if(!q[4].noSend)pr=Math.max(pr,Math.sin(Math.PI*prog(t,q[3]-.12,q[3]+.2)));send.style.transform=`scale(${1-.16*pr})`;send.style.opacity=(s||pr>0)?1:.45;
    m.style.right=A.pwAt(t)+'px'});
  return A}

/* greeting shown before the first message (an empty chat) */
function kgreet(A,text,t0,t1){const gr=mk(A.main,'kgreet','<i></i><span></span>',`top:${A.h*.30}px`);gr.lastChild.textContent=text;
  on(t=>{const u=t1===undefined?1:1-eo(prog(t,t1,t1+.3));gr.style.opacity=u;gr.style.transform=`translateY(${(1-u)*-30}px)`});
  /* the composer sits under the greeting until the first message goes */
  on(t=>{if(t1===undefined||t<t1+.4){const u=t1===undefined?0:eio(prog(t,t1,t1+.45)),hi=Math.min(A.h*.5-110,A.h-(A.h*.30+110)-A.cp.offsetHeight);A.cp.style.bottom=lerp(hi,30,u)+'px'}else A.cp.style.bottom='30px'});return gr}

/* a popover menu over the composer: rows [[icon,label,sub,right],...]; sel = [[rowIndex,time],...] */
function kmenu(A,rows,at,out,o={}){const p=mk(A.win,'kpop','',`width:${o.w||430}px`);const R=rows.map(r=>{if(r==='-')return mk(p,'ksep','');const e=mk(p,'kr'+(r[2]?' tall':''),(r[0]?KS(r[0],26,'#3d3c38',1.8):'')+`<span>${r[1]}${r[2]?'<small>'+r[2]+'</small>':''}</span>`+(r[3]?`<span class="kok">${r[3]}</span>`:'')+'<span class="khl"></span>');return e});
  cue('pop',at);(o.sel||[]).forEach(s=>cue('tick',s[1]));
  on(t=>{const mw=A.w-A.SW-A.pwAt(t),cw=Math.min(900,mw-96),cl=A.SW+(mw-cw)/2;const cpTop=A.h-A.cp.offsetHeight-parseFloat(A.cp.style.bottom||30);
    p.style.left=(o.right?cl+cw-(o.w||430)-o.right:cl+(o.left||8))+'px';p.style.top=(cpTop-p.offsetHeight-12)+'px';
    const u=eo(prog(t,at,at+.22))*(out===undefined?1:1-prog(t,out,out+.2));p.style.opacity=u;p.style.transform=`translateY(${(1-u)*14}px) scale(${lerp(.97,1,u)})`;
    let cur=-1;for(const [i,tt] of (o.sel||[]))if(t>=tt-.25)cur=i;R.forEach((e,i)=>{const hl=e.querySelector&&e.querySelector('.khl');if(hl)hl.style.opacity=i===cur?1:0})});
  return {el:p,R}}

/* highlight a sidebar row (and optionally a recent chat) */
function kside(A,k,t0,t1){const it=typeof k==='number'?A.rec[k]:A.items[k],hl=it.el.querySelector('.khl');cue('tick',t0);on(t=>{hl.style.opacity=eo(prog(t,t0,t0+.2))*(t1===undefined?1:1-prog(t,t1,t1+.3))})}

/* a full page in the main area (Settings, Projects, Scheduled...) shown from t0 to t1 */
function kpage(A,t0,t1,o={}){const pgE=mk(A.main,'kpage','');pgE.style.zIndex=3;on(t=>{const u=eo(prog(t,t0,t0+.35))*(t1===undefined?1:1-prog(t,t1,t1+.3));pgE.style.opacity=u;pgE.style.display=u>0?'block':'none';pgE.style.transform=`translateY(${(1-u)*16}px)`});return pgE}

/* phone with the Claude app */
function kphone(g,x,y,h,o={}){const w=Math.round(h*.48),f=mk(g,'kphone','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`),s=mk(f,'kphs','');mk(s,'knotch','');if(o.dark)s.style.background='#262624';return {f,s,w,h}}

/* a browser window: content goes in .b */
function kbrowser(g,x,y,w,h,url){const r=mk(g,'kbr','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);mk(r,'kbrt',`<span class="kdots"><i></i><i></i><i></i></span><span class="kurl">${SV(IC.lock,18,'#6b6860',2)}<span>${url}</span></span>`);const b=mk(r,'kbrb','');return {r,b}}

/* typing into any element */
function ktype(el,text,a,b,o={}){if(!o.quiet)cue('type',a,b);const tx=document.createElement('span'),cr=document.createElement('span');cr.className='kcar';el.appendChild(tx);el.appendChild(cr);
  on(t=>{tx.textContent=typed(text,t,a,b);cr.style.opacity=(t>=a-.1&&t<(o.hold||b+.6))?blink(t,t<b+.05):0})}

/* a scaled-down Claude window inside any box (for device frames): returns the capp */
function kmini(par,left,top,W,H,sc,o={}){const wr=mk(par,'','',`position:absolute;left:${left}px;top:${top}px;width:${W*sc}px;height:${H*sc}px;overflow:hidden;border-radius:${o.r===undefined?0:o.r}px`),inn=mk(wr,'','',`position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform:scale(${sc});transform-origin:0 0`);
  const A=capp(inn,Object.assign({x:0,y:0,w:W,h:H},o));A.win.style.borderRadius='0';A.win.style.border='0';A.win.style.boxShadow='none';A.wrap=wr;return A}
/* the Claude phone app: a simple thread; items appear at their times */
function kmobile(P,o={}){const s=P.s,sc=P.w/430;const top=mk(s,'',`<span style="font:600 ${30*sc}px Inter">${o.title||'Claude'}</span>`,`position:absolute;left:0;right:0;top:${70*sc}px;text-align:center;color:#1f1e1c`);
  const th=mk(s,'','',`position:absolute;left:${22*sc}px;right:${22*sc}px;top:${130*sc}px;bottom:${150*sc}px;display:flex;flex-direction:column;gap:${14*sc}px;overflow:hidden`);
  const cp=mk(s,'',`<span style="color:#97948b">Reply to Claude</span>`,`position:absolute;left:${16*sc}px;right:${16*sc}px;bottom:${40*sc}px;height:${92*sc}px;border-radius:${30*sc}px;background:#fff;border:1.5px solid #dcd9cf;font:400 ${24*sc}px Inter;padding:${16*sc}px ${22*sc}px;box-sizing:border-box`);
  const wv=mk(cp,'',KS('wave',26*sc,'#fff',2.2),`position:absolute;right:${12*sc}px;bottom:${10*sc}px;width:${52*sc}px;height:${52*sc}px;border-radius:50%;background:#1f1e1c;display:flex;align-items:center;justify-content:center`);
  mk(cp,'',KS('mic',26*sc,'#3d3c38',2),`position:absolute;right:${78*sc}px;bottom:${22*sc}px`);mk(cp,'',KS('plus',26*sc,'#3d3c38',2),`position:absolute;left:${20*sc}px;bottom:${20*sc}px`);
  const add=(html,at,u)=>{const e=mk(th,'',html,u?`align-self:flex-end;max-width:82%;background:#f0eee6;border-radius:${20*sc}px;padding:${12*sc}px ${18*sc}px;font:400 ${23*sc}px/1.4 Inter;color:#1f1e1c`:`font:400 ${25*sc}px/1.45 Newsreader,serif;color:#1f1e1c`);fade(e,at,{d:.3});return e};
  return {s,th,cp,wv,top,sc,user:(t,at)=>add(ESC(t),at,1),ai:(t,at)=>add(t,at,0)}}
