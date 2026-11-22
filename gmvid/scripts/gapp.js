/* gapp.js: the Gemini web app, dark theme (illustration modelled on the real gemini.google.com, captured in real/), driven by the video clock.
   Needs kit.js + lib.js. Positions from A.at() are stage pixels (1920x1080), for the cursor. All classes start with "gm". */
const SPARK='../assets/logos/gemini_sparkle_aurora.svg';PRELOAD.push(SPARK);
const GI={plus:'<path d="M12 5v14M5 12h14"/>',tools:'<path d="M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9"/><circle cx="15" cy="7.5" r="2.2"/><circle cx="9" cy="16.5" r="2.2"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',chev:'<path d="M6 9.5l6 6 6-6"/>',
  edit:'<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M14 8l3 3"/>',img:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17.5l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',
  lib:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  custom:'<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7z"/>',sched:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  up:'<path d="M7 10.5V20H4.5V10.5zM7 10.5l4-7.5c1.7 0 2.6 1.2 2.2 2.8L12.4 9H19a1.8 1.8 0 0 1 1.8 2.1l-1.3 7.2A2 2 0 0 1 17.5 20H7"/>',
  down:'<path d="M7 13.5V4H4.5v9.5zM7 13.5l4 7.5c1.7 0 2.6-1.2 2.2-2.8L12.4 15H19a1.8 1.8 0 0 0 1.8-2.1l-1.3-7.2A2 2 0 0 0 17.5 4H7"/>',
  regen:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.5H15"/>',share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4M8.2 13.2l7.6 4"/>',
  copy:'<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  more:'<circle cx="12" cy="5.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="18.5" r="1.2"/>',doc:'<path d="M7 2.5h7l4 4V21a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/>',
  drive:'<path d="M8.5 4h7l5.5 9.5-3.5 6h-11L3 13.5z"/><path d="M8.5 4l5.5 9.5H21M3 13.5h11L10.5 19.5"/>',code:'<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5"/>',
  canvas:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M12.5 4.5v15"/>',research:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5h5M10.5 8v5"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3"/>',music:'<path d="M9 17.5V5.5l11-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="15.5" r="2.5"/>',
  temp:'<path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5z" stroke-dasharray="2.6 2.4"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  globe:IC.globe||'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',send:'<path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5"/>',
  task:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.8 2.8L16.5 9"/>',chat:'<path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.3A7.5 7.5 0 1 1 20 11.5z"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',link:IC.link,lock:IC.lock,brain:'<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.2A3 3 0 0 0 7 17.5a3 3 0 0 0 5 1.5V5.5a3 3 0 0 0-3-1z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.2 3 3 0 0 1-2.5 4.8 3 3 0 0 1-5 1.5"/>',
  plug:'<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21"/>',upload:'<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 15v4.5h14V15"/>',folder:'<path d="M3.5 7a2 2 0 0 1 2-2h4.2l2 2.2h6.8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  history:'<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4.5v4h4"/><path d="M12 8v4l3 2"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',cam:'<path d="M4 8.5a2 2 0 0 1 2-2h2l1.5-2h5L16 6.5h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.5"/>',
  screen:'<rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  pdf:IC.file,cart:'<path d="M3 4h2.5l2.2 11h10.6l2-8H6.3"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"/>',
  bolt:'<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',dl:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',star:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6L12 16.4l-5.4 3 1.3-6L3.4 9.3l6-.7z"/>'};
const GS=(k,sz=24,col='#e3e3e3',sw=1.8)=>SV(GI[k]||k,sz,col,sw);
const GSP=(sz=30)=>`<img src="${SPARK}" style="width:${sz}px;height:${sz}px;display:block;flex:none">`;
const GESC=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* rich reply text (same markup as the Claude engine): "# head", "- bullet", "1. num", **bold**, {{k:marked}}, [src:Name|#col] */
function gRich(src){const B=[];for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;let c='rp',t=l,n='';
    if(l.startsWith('# ')){c='rh';t=l.slice(2)}else if(l.startsWith('- ')){c='rli';t=l.slice(2)}else{const m=l.match(/^(\d+)\. (.*)$/);if(m){c='rnum';n=m[1];t=m[2]}}
    const W=[];let bold=false,mark='';for(let w of t.split(' ')){if(!w)continue;let glue=0;
      if(w.startsWith('[src:')){const m=w.match(/^\[src:([^|\]]+)\|?([^\]]*)\](.*)$/);W.push({src:m[1].replace(/_/g,' '),col:m[2]||'#8ab4f8'});if(m[3])W.push({w:m[3],b:bold,m:mark});continue}
      let b0=bold,mk0=mark,close=false,bclose=false;if(w.startsWith('{{')){const k=w.indexOf(':');mk0=mark=w.slice(2,k);w=w.slice(k+1)}
      if(w.endsWith('}}')){w=w.slice(0,-2);close=true}else if(w.includes('}}')){const i=w.indexOf('}}');W.push({w:w.slice(0,i),b:bold,m:mark});w=w.slice(i+2);mark='';mk0='';glue=1}
      if(w.startsWith('**')){w=w.slice(2);b0=bold=true}if(w.endsWith('**')){w=w.slice(0,-2);bclose=true}else if(w.includes('**')){const i=w.indexOf('**');W.push({w:w.slice(0,i),b:true,m:mk0});w=w.slice(i+2);bold=false;b0=false;glue=1}
      W.push({w,b:b0,m:mk0,g:glue});if(close)mark='';if(bclose)bold=false}
    B.push({c,n,W})}
  const N=B.reduce((s,b)=>s+b.W.length,0);
  const render=k=>{let out='',left=k;for(const b of B){if(left<=0)break;const ws=b.W.slice(0,left);left-=ws.length;let h='',run=null,txt='';
      const flush=()=>{if(run===null)return;let s=GESC(txt);if(run.b)s='<b>'+s+'</b>';if(run.m)s=`<mark data-k="${run.m}">${s}</mark>`;h+=s;run=null;txt=''};
      ws.forEach(w=>{if(w.src){flush();h+=(h?' ':'')+`<span class="gmsrc"><i style="background:${w.col}"></i>${GESC(w.src)}</span>`;return}
        if(run&&(run.b!==w.b||run.m!==w.m)){flush();if(!w.g)h+=' '}else if(run){if(!w.g)txt+=' '}else if(h&&!w.g)h+=' ';if(!run){run={b:w.b,m:w.m};txt=''}txt+=w.w});flush();
      out+=`<div class="${b.c}">${b.c==='rnum'?'<i>'+b.n+'.</i>':''}${h}</div>`}return out};
  return {N,render}}

/* the app window. o: x,y,w,h, side (false = no sidebar), sw, recents, title, ph, model, mode ('Chat'|'Task'|false), cw (column width), initial */
function gapp(g,o={}){const x=o.x===undefined?70:o.x,y=o.y===undefined?56:o.y,w=o.w||1780,h=o.h||968,SW=o.side===false?0:(o.sw||310);
  const win=mk(g,'gmapp','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);const A={win,x,y,w,h,SW,items:{},rec:[]};
  if(SW){const s=mk(win,'gms','',`width:${SW}px`);A.side=s;mk(s,'gmslogo',GSP(30)+'<span>Gemini</span>');
    const SI=(o.sideItems||[['new','edit','New chat'],['img','img','Images'],['lib','lib','Library'],['custom','custom','Customize'],['sched','sched','Scheduled']]);
    SI.forEach(([k,ic,l],i)=>{const e=mk(s,'gmsi',GS(ic,25,'#e3e3e3',1.8)+`<span>${l}</span><span class="gmhl"></span>`);A.items[k]={el:e,i,cx:x+14+80,cy:y+20+68+i*50+25}});
    mk(s,'gmsh','Recent');(o.recents||[]).forEach((r,i)=>{const e=mk(s,'gmsr',GESC(r)+'<span class="gmhl"></span>');A.rec.push({el:e,cx:x+14+100,cy:y+20+68+SI.length*50+58+i*44+22})});
    const ft=mk(s,'gmsfoot','');const st=mk(ft,'gmsi',GS('gear',25)+'<span>Settings</span><span class="gmhl"></span>');A.items.settings={el:st,cx:x+14+80,cy:y+h-18-25}}
  const m=mk(win,'gmm','',`left:${SW}px`);A.main=m;mk(m,'gmglow','');
  const top=mk(m,'gmtop',`<span class="gmtt">${o.title?GESC(o.title):''}</span><span class="gmav">${o.initial||'G'}</span>`);A.top=top;
  const th=mk(m,'gmth','');A.th=th;if(o.cw)th.style.width=`min(${o.cw}px,calc(100% - 110px))`;
  const cp=mk(m,'gmcomp',`<div class="gmatt"></div><div class="gmtx"><span class="gmph">${o.ph||'Ask Gemini'}</span><span class="gmt"></span><span class="gmcar"></span></div>
    <div class="gmft"><span class="gmbtn" data-k="plus">${GS('plus',28,'#e3e3e3',2)}</span><span class="gmbtn" data-k="tools">${GS('tools',24,'#e3e3e3',1.9)}<span>Tools</span></span>
    <span class="gmmodel" data-k="model"><span class="gmmn">${o.model||'Auto'}</span>${GS('chev',20,'#b8bbb9',2.2)}</span><span class="gmsend" data-k="send">${GS('mic',26,'#e3e3e3',1.9)}<span class="gmsa">${GS('send',26,'#041e49',2.6)}</span></span></div>`);
  if(o.cw)cp.style.width=`min(${o.cw}px,calc(100% - 110px))`;
  A.cp=cp;const att=cp.querySelector('.gmatt'),kt=cp.querySelector('.gmt'),kph=cp.querySelector('.gmph'),car=cp.querySelector('.gmcar'),send=cp.querySelector('.gmsend'),sa=cp.querySelector('.gmsa'),mn=cp.querySelector('.gmmn');
  A.btn=k=>cp.querySelector(`[data-k="${k}"]`);if(o.fs)cp.querySelector('.gmtx').style.fontSize=o.fs+'px';
  /* Chat | Task switch under the box */
  let MODE=[];if(o.mode!==false){const md=mk(m,'gmmode','<span data-k="Chat"><i></i>Chat</span><span data-k="Task"><i></i>Task</span>');A.modeEl=md;MODE=[[o.mode||'Chat',-99]];
    A.setMode=(k,at)=>{MODE.push([k,at]);cue('tick',at)};
    on(t=>{let cur=MODE[0][0],ch=-99;for(const [k,at] of MODE)if(t>=at){cur=k;ch=at}md.querySelectorAll('span').forEach(s=>{const on_=s.dataset.k===cur;s.classList.toggle('on',on_);s.querySelector('i').style.opacity=on_?eo(prog(t,ch,ch+.25)):0})})}
  else cp.style.bottom='34px';
  const CB=o.mode===false?34:84;A.cb=CB;
  A.at=(k,t)=>{const mw=w-SW-A.pwAt(t),cw=Math.min(o.cw||980,mw-110),cl=x+SW+(mw-cw)/2,fy=y+h-parseFloat(cp.style.bottom||CB)-14-24;
    if(k==='plus')return [cl+22+24,fy];if(k==='tools')return [cl+22+48+10+50,fy];if(k==='send'||k==='mic')return [cl+cw-22-24,fy];if(k==='model')return [cl+cw-22-48-10-58,fy];
    if(k==='box')return [cl+cw*.4,y+h-parseFloat(cp.style.bottom||CB)-cp.offsetHeight+40];if(k==='Task'||k==='Chat'){const e=A.modeEl.querySelector(`[data-k="${k}"]`),r=e.getBoundingClientRect(),wr=win.getBoundingClientRect();return [x+(r.left-wr.left)/((wr.width/w)||1)+e.offsetWidth/2,y+h-24-25]}
    if(A.items[k])return [A.items[k].cx,A.items[k].cy];if(k==='title')return [x+SW+mw/2,y+38];return [x+w/2,y+h/2]};
  /* Canvas / side panel */
  A.pwAt=t=>A.P?A.P.w*eo(prog(t,A.P.a,A.P.a+.6))*(A.P.out===undefined?1:1-eo(prog(t,A.P.out,A.P.out+.5))):0;
  A.panel=p=>{const pw=p.w||Math.round((w-SW)*.55),el=mk(win,'gmpanel','',`width:${pw-28}px`);
    const hd=mk(el,'gmphead',`<span>${GESC(p.title||'Untitled')}</span><span class="gmpb">${(p.btns||[['Create','plus'],['Share & export','share']]).map(([l,ic],i)=>`<span class="gmpbtn${i===0&&p.blueFirst?' blue':''}" data-k="${l}">${GS(ic,20,i===0&&p.blueFirst?'#041e49':'#e3e3e3',2)}${l}</span>`).join('')}</span>`);
    const body=mk(el,'gmpbody','');A.P={w:pw,a:p.at,out:p.out,el,hd,body,btn:k=>hd.querySelector(`[data-k="${k}"]`)};cue('whoosh',p.at,1);if(p.out!==undefined)cue('whoosh',p.out,1);
    on(t=>{const u=eo(prog(t,p.at,p.at+.6))*(p.out===undefined?1:1-eo(prog(t,p.out,p.out+.5)));el.style.transform=`translateX(${(1-u)*(pw+40)}px)`;el.style.opacity=prog(u,0,.3)});return A.P};
  const RP=[],TH=[],T=[];
  const item=(cls,html,at,dur=.3,out)=>{const wr=mk(th,'gmitem',''),inn=mk(wr,'gminn',''),b=mk(inn,cls,html);on(t=>{const u=eo(prog(t,at,at+dur))*(out===undefined?1:1-eo(prog(t,out,out+.25)));wr.style.gridTemplateRows=u+'fr';wr.style.opacity=u;wr.style.marginTop=(u*16)+'px'});return b};
  A.item=item;
  const KIND={PDF:'#e5534b',DOC:'#4c8bf5',SHEET:'#1e8e3e',XLSX:'#1e8e3e',CSV:'#1e8e3e',PPT:'#e8710a',PPTX:'#e8710a',ZIP:'#7d8085',MP4:'#a142f4',MP3:'#a142f4',PNG:'#12b5cb',JPG:'#12b5cb',CODE:'#5f6368'};
  A.file=(name,kind,sub)=>`<div class="gmfile"><i style="background:${KIND[kind]||'#5f6368'}">${kind}</i>${GESC(name)}${sub?`<small>${sub}</small>`:''}</div>`;
  A.say=(text,a,b,sendAt,p={})=>{T.push([text,a,b,sendAt,p]);if(!p.quiet){cue('type',a,b);cue('pop',sendAt)}
    if(p.files){item('gmfiles',p.files.join(''),sendAt,.28);if(p.filesAt!==undefined){const fa=p.filesAt;const c=mk(att,'',p.files.join(''),'display:flex;gap:12px');cue('pop',fa);on(t=>{c.style.display=(t>=fa&&t<sendAt)?'flex':'none';c.style.opacity=eo(prog(t,fa,fa+.25))})}}
    if(text){const e=item('gmuser','',sendAt,.28);e.textContent=p.shown||text;if(p.ufs)e.style.fontSize=p.ufs+'px';return e}};
  A.sent=(text,at=-9,p={})=>{if(p.files)item('gmfiles',p.files.join(''),at,.28);const e=item('gmuser','',at,.28);e.textContent=text;if(p.ufs)e.style.fontSize=p.ufs+'px';if(at>0&&!p.quiet)cue('pop',at);return e};
  A.think=(t0,t1,label='Thinking',p={})=>{TH.push(t0);const e=item('gmthink','<span class="gmspk"></span><span class="gmlab"></span>',t0,.2,t1),sp=e.firstChild,lb=e.lastChild;
    on(t=>{sp.style.transform=`rotate(${(t*120)%360}deg) scale(${1+.1*Math.sin(t*6)})`;let s=label;if(p.steps)for(const [st,tt] of p.steps)if(t>=tt)s=st;lb.textContent=s;lb.style.opacity=.65+.35*Math.sin(t*5)});return e};
  /* reply: p.acts (true = action row), p.src ([colours] -> Sources button) */
  A.reply=(src,at,p={})=>{const R=gRich(src),e=item('gmai','<span class="gmavs"></span><div class="gmbody"></div>',at,.25,p.out),bd=e.lastChild,d=p.dur||Math.min(4,R.N*.05);if(p.fs)e.style.fontSize=p.fs+'px';RP.push(at);let last=-1;
    let row=null;if(p.acts!==false){row=mk(e,'gmacts',['up','down','regen','share','copy','more'].map(k=>`<span data-k="${k}">${GS(k,24,'#a8abb0',1.8)}</span>`).join('')+(p.src?`<span class="gmsrcbtn" data-k="src">${p.src.map(c=>`<i class="gmfav" style="background:${c}"></i>`).join('')}Sources</span>`:''));}
    e.acts=row;on(t=>{const k=Math.max(1,Math.ceil(R.N*prog(t,at+.05,at+.05+d)));if(k!==last){bd.innerHTML=R.render(k);last=k}if(row)row.style.opacity=eo(prog(t,at+d,at+d+.3))});return e};
  A.mark=(e,k,t0,t1,col='rgba(138,180,248,.3)')=>{cue('tick',t0);on(t=>{const u=eo(prog(t,t0,t0+.3))*(t1===undefined?1:1-prog(t,t1,t1+.3));e.querySelectorAll(`mark[data-k="${k}"]`).forEach(m=>{const a=(+col.match(/[\d.]+\)$/)[0].slice(0,-1))*u;m.style.background=u>0?col.replace(/[\d.]+\)$/,a.toFixed(3)+')'):'none';m.style.boxShadow=u>0?`0 0 0 ${3*u}px ${col.replace(/[\d.]+\)$/,a.toFixed(3)+')')}`:'none'})})};
  const LOOK=[];A.look=(e,t0,t1,off=8)=>LOOK.push([e,t0,t1,off]);
  A.model=(name,at)=>{on(t=>{mn.textContent=t>=at?name:(mn.dataset.base||(mn.dataset.base=mn.textContent))})};
  A.typeIn=(text,a,b,until)=>{T.push([text,a,b,until===undefined?1e9:until,{noSend:1}]);cue('type',a,b)};
  on(t=>{const bt=cp.offsetHeight+parseFloat(cp.style.bottom||CB)+18;th.style.bottom=bt+'px';
    let base=th.scrollHeight-th.clientHeight,st=base;for(const [e,t0,t1,off] of LOOK){if(t>=t0&&(t1===undefined||t<t1+.6)){
        const tgt=clamp(e.getBoundingClientRect().top-th.getBoundingClientRect().top+th.scrollTop-off,0,base);const u=eio(prog(t,t0,t0+.7))*(t1===undefined?1:1-eio(prog(t,t1,t1+.6)));st=lerp(base,tgt,u)}}
    th.scrollTop=st;
    let s='',ty=false;for(const [text,a,b,sd,q] of T){if(text&&t>=a-.05&&t<sd){s=typed(text,t,a,b);ty=t<b+.1}}kt.textContent=s;kph.style.display=s?'none':'inline';car.style.opacity=(s||ty)?blink(t,ty):0;
    let pr=0;for(const q of T)if(!q[4].noSend)pr=Math.max(pr,Math.sin(Math.PI*prog(t,q[3]-.12,q[3]+.2)));sa.style.opacity=(s||pr>.02)?1:0;send.style.transform=`scale(${1-.16*pr})`;
    m.style.right=A.pwAt(t)+'px'});
  return A}

/* greeting before the first message */
function ggreet(A,html,t0,t1){const gr=mk(A.main,'gmgreet',html,`top:${A.h*.34}px`);
  on(t=>{const u=t1===undefined?1:1-eo(prog(t,t1,t1+.3));gr.style.opacity=u*eo(prog(t,t0,t0+.4));gr.style.transform=`translateY(${(1-u)*-30}px)`});
  on(t=>{const lo=A.cb;if(t1===undefined||t<t1+.4){const u=t1===undefined?0:eio(prog(t,t1,t1+.45)),hi=A.h-(A.h*.34+110)-A.cp.offsetHeight;A.cp.style.bottom=lerp(Math.max(lo,hi),lo,u)+'px'}else A.cp.style.bottom=lo+'px'});return gr}

/* popover menu: rows [[icon,label,sub,right],'-',['#','Heading']]; anchored over the composer (left or right), or at o.pos=[left,top] inside the window */
function gmenu(A,rows,at,out,o={}){const p=mk(A.win,'gmpop','',`width:${o.w||430}px`);const R=rows.map(r=>{if(r==='-')return mk(p,'gmsep','');if(r[0]==='#')return mk(p,'gmhd',r[1]);
    const e=mk(p,'gmr'+(r[2]?' tall':''),(r[0]?GS(r[0],26,'#e3e3e3',1.8):'')+`<span>${r[1]}${r[2]?'<small>'+r[2]+'</small>':''}</span>`+(r[3]?`<span class="gmok">${r[3]}</span>`:'')+'<span class="gmhl"></span>');return e});
  cue('pop',at);(o.sel||[]).forEach(s=>cue('tick',s[1]));
  on(t=>{if(o.pos){p.style.left=o.pos[0]+'px';if(o.up)p.style.top=(o.pos[1]-p.offsetHeight)+'px';else p.style.top=o.pos[1]+'px'}else{const mw=A.w-A.SW-A.pwAt(t),cw=Math.min(980,mw-110),cl=A.SW+(mw-cw)/2;const cpTop=A.h-A.cp.offsetHeight-parseFloat(A.cp.style.bottom||A.cb);
      p.style.left=(o.right?cl+cw-(o.w||430)-o.right:cl+(o.left||8))+'px';p.style.top=(cpTop-p.offsetHeight-12)+'px'}
    const u=eo(prog(t,at,at+.22))*(out===undefined?1:1-prog(t,out,out+.2));p.style.opacity=u;p.style.display=u>0?'block':'none';p.style.transform=`translateY(${(1-u)*14}px) scale(${lerp(.97,1,u)})`;
    let cur=-1;for(const [i,tt] of (o.sel||[]))if(t>=tt-.25)cur=i;R.forEach((e,i)=>{const hl=e.querySelector&&e.querySelector('.gmhl');if(hl)hl.style.opacity=i===cur?1:0})});
  return {el:p,R}}

function gside(A,k,t0,t1){const it=typeof k==='number'?A.rec[k]:A.items[k],hl=it.el.querySelector('.gmhl');cue('tick',t0);on(t=>{hl.style.opacity=eo(prog(t,t0,t0+.2))*(t1===undefined?1:1-prog(t,t1,t1+.3))})}
/* a page over the main area (Settings, Customize...) */
function gpage(A,t0,t1){const e=mk(A.main,'gmpage','');e.style.zIndex=4;on(t=>{const u=eo(prog(t,t0,t0+.35))*(t1===undefined?1:1-prog(t,t1,t1+.3));e.style.opacity=u;e.style.display=u>0?'block':'none';e.style.transform=`translateY(${(1-u)*16}px)`});return e}
/* a settings-style row with a toggle: returns the row; toggle flips at `flip` */
function gtoggle(par,x,y,w,label,sub,on0,flip){const r=mk(par,'gmcard',`<div style="font:500 23px GSF">${label}</div>${sub?`<div style="font:400 18px/1.4 GSF;color:#a8abb0;margin-top:6px;max-width:${w-150}px">${sub}</div>`:''}<span class="gmtog" style="position:absolute;right:26px;top:50%;margin-top:-16px"><i></i></span>`,`left:${x}px;top:${y}px;width:${w}px;padding:22px 26px`);
  const tg=r.querySelector('.gmtog'),k=tg.firstChild;if(flip!==undefined)cue('tick',flip);
  on(t=>{let v=on0?1:0;if(flip!==undefined){const u=eo(prog(t,flip,flip+.25));v=on0?1-u:u}tg.style.background=v>.5?'#a8c7fa':'#3c4043';tg.style.borderColor=v>.5?'#a8c7fa':'#8e918f';k.style.background=v>.5?'#062e6f':'#8e918f';k.style.left=(5+20*v)+'px';k.style.width=k.style.height=(18+6*v)+'px';k.style.top=(5-3*v)+'px'});return r}
function gphone(g,x,y,h){const w=Math.round(h*.48),f=mk(g,'gmphone','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`),s=mk(f,'gmphs','');mk(s,'gmnotch','');return {f,s,w,h}}
function gbrowser(g,x,y,w,h,url){const r=mk(g,'gmbr','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);mk(r,'gmbrt',`<span class="gmdots"><i></i><i></i><i></i></span><span class="gmurl">${SV(IC.lock,18,'#9aa0a6',2)}<span>${url}</span></span>`);const b=mk(r,'gmbrb','');return {r,b}}
function gtype(el,text,a,b,o={}){if(!o.quiet)cue('type',a,b);const tx=document.createElement('span'),cr=document.createElement('span');cr.className='gmcar';el.appendChild(tx);el.appendChild(cr);
  on(t=>{tx.textContent=typed(text,t,a,b);cr.style.opacity=(t>=a-.1&&t<(o.hold||b+.6))?blink(t,t<b+.05):0})}
/* scaled-down app inside any box */
function gmini(par,left,top,W,H,sc,o={}){const wr=mk(par,'','',`position:absolute;left:${left}px;top:${top}px;width:${W*sc}px;height:${H*sc}px;overflow:hidden;border-radius:${o.r===undefined?0:o.r}px`),inn=mk(wr,'','',`position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform:scale(${sc});transform-origin:0 0`);
  const A=gapp(inn,Object.assign({x:0,y:0,w:W,h:H},o));A.win.style.borderRadius='0';A.win.style.border='0';A.win.style.boxShadow='none';A.wrap=wr;return A}
/* the phone app: simple thread */
function gmobile(P,o={}){const s=P.s,sc=P.w/430;mk(s,'',`${GSP(30*sc)}<span style="font:450 ${28*sc}px GSF">Gemini</span>`,`position:absolute;left:${24*sc}px;top:${66*sc}px;display:flex;align-items:center;gap:${10*sc}px`);
  const th=mk(s,'','',`position:absolute;left:${20*sc}px;right:${20*sc}px;top:${130*sc}px;bottom:${170*sc}px;display:flex;flex-direction:column;gap:${14*sc}px;overflow:hidden`);
  const cp=mk(s,'',`<span style="color:#9aa0a6">Ask Gemini</span>`,`position:absolute;left:${14*sc}px;right:${14*sc}px;bottom:${44*sc}px;height:${104*sc}px;border-radius:${32*sc}px;background:#1e1f20;font:400 ${23*sc}px GSF;padding:${18*sc}px ${24*sc}px;box-sizing:border-box`);
  const live=mk(cp,'',SV(GI.mic,24*sc,'#062e6f',2.2)+`<span style="font:600 ${19*sc}px GSF;color:#062e6f">Live</span>`,`position:absolute;right:${12*sc}px;bottom:${12*sc}px;height:${50*sc}px;padding:0 ${16*sc}px;border-radius:${25*sc}px;background:#a8c7fa;display:flex;align-items:center;gap:${6*sc}px`);
  mk(cp,'',GS('plus',26*sc,'#e3e3e3',2),`position:absolute;left:${18*sc}px;bottom:${22*sc}px`);
  const add=(html,at,u)=>{const e=mk(th,'',html,u?`align-self:flex-end;max-width:82%;background:#282a2c;border-radius:${20*sc}px ${5*sc}px ${20*sc}px ${20*sc}px;padding:${12*sc}px ${18*sc}px;font:400 ${22*sc}px/1.45 GSF`:`font:400 ${23*sc}px/1.5 GSF;color:#e3e3e3`);fade(e,at,{d:.3});return e};
  return {s,th,cp,live,sc,user:(t,at)=>add(GESC(t),at,1),ai:(t,at)=>add(t,at,0)}}
