/* GPT-6.2 video, v2 look: product-specific pieces (ChatGPT-style chat, coding-agent terminal, pricing table, real logos). Needs kit.js. */
const GR='#19c37d',esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const UPA='<svg viewBox="0 0 24 24"><path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* real logos, cropped from each company's own page header (scripts/logos.py) */
const LOGO={anthropic:[642,180,'#faf9f5'],gemini:[336,144,'#fff'],deepmind:[492,144,'#9bc0e8'],github:[132,132,'#000'],aa:[564,156,'#fff'],arc:[216,126,'#0e0c0c'],vals:[246,132,'#fff'],wharton:[414,138,'#fff'],decrypt:[672,204,'#fff'],oaic:[324,132,'#f5f5f5'],every:[1200,384,'#000'],t3:[450,222,'#050505']};
const LOGW=(n,h)=>h*LOGO[n][0]/LOGO[n][1];
function logo(g,name,x,y,h,o={}){const [w0,h0,bg]=LOGO[name],w=h*w0/h0,py=o.pad===undefined?Math.round(h*.16):o.pad,px=o.padx===undefined?Math.round(py*1.25):o.padx;
  const e=mk(g,'lg',`<img src="../logos/c/${name}.png" style="height:${h}px;width:${w}px">`,`left:${x}px;top:${y}px;padding:${py}px ${px}px;background:${bg};border-radius:${o.r===undefined?Math.round(h*.3):o.r}px`+(bg[1]=='0'||bg=='#000'?';border:1.5px solid #333':''));e._w=w+2*px;e._h=h+2*py;return e}
const DOT=(c=GR,o=1)=>`<span style="display:inline-block;width:.62em;height:.62em;border-radius:50%;background:${c};opacity:${o};margin-right:.6em"></span>`,SQ=(c,n)=>`<span style="display:inline-block;width:.72em;height:.72em;border-radius:3px;background:${c};margin-right:.22em;vertical-align:-.04em"></span>`.repeat(n),p2=n=>String(n).padStart(2,'0');
const POST=[];const post=f=>{const sc=CUR;POST.push(t=>{if(t>=sc.a&&t<sc.b)f(t)})};
/* ChatGPT-style chat panel (an illustration; no real session) */
function gchat(g,o){const el=mk(g,'gc','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;--fs:${o.fs||28}px`);
  const hd=mk(el,'gch',`<span class="gcm">${o.model||'GPT-6.2 Astra'}</span><span class="gcv">▾</span>`+(o.tag?`<span class="gct2">${o.tag}</span>`:''));
  const th=mk(el,'gcth',''),cp=mk(el,'gcc',`<span class="plus">+</span><span class="gph"></span><span class="gtt"></span><span class="ccar"></span><span class="gsend">${UPA}</span>`);
  const ph=cp.querySelector('.gph'),tt=cp.querySelector('.gtt'),car=cp.querySelector('.ccar'),sd=cp.querySelector('.gsend'),T=[];ph.textContent=o.ph||'Ask anything';
  const item=(cls,html,at,dur=.3,out)=>{const w=mk(th,'gitem',''),inn=mk(w,'ginn',''),b=mk(inn,cls,html);on(t=>{const u=eo(prog(t,at,at+dur))*(out===undefined?1:1-eo(prog(t,out,out+.2)));w.style.gridTemplateRows=u+'fr';w.style.opacity=u;w.style.marginTop=(u*18)+'px'});return b};
  const C={el,th,cp,sd,hd,item,
    say(text,a,b,send,p={}){T.push([text,a,b,send]);if(!p.quiet){cue('type',a,b);cue('pop',send)}const e=item('guser','',send,.28);e.textContent=p.shown||text;return C},
    sent(text,at=-9,p={}){const e=item('guser','',at,.28);e.textContent=text;if(at>0&&!p.quiet)cue('pop',at);return C},
    think(t0,t1,p={}){const e=item('gthink','',t0,.2,p.after?undefined:t1);on(t=>{if(t<t1){const k=(t*1.1)%1;e.innerHTML=[...(p.label||'Thinking')].map((c,i,A)=>`<span style="color:rgba(30,30,30,${.38+.55*Math.max(0,1-Math.abs(i/A.length-k)*3.2)})">${c}</span>`).join('')+(p.clock?`<span style="margin-left:.8em">${p.clock(t)}</span>`:'')}else e.textContent=p.after||''});return C},
    reply(text,at,p={}){const e=item('gai','',at,.25),Wd=text.split(' '),d=p.dur||Math.min(1.8,Wd.length*.07);on(t=>{let s=esc(Wd.slice(0,Math.ceil(Wd.length*prog(t,at+.05,at+.05+d))).join(' '))||' ';if(p.mark&&s.includes(esc(p.mark)))s=s.replace(esc(p.mark),`<b style="color:${p.col||'#0b8f58'}">${esc(p.mark)}</b>`);e.innerHTML=s});return C},
    skel(ws,at,d,p={}){const e=item('gsk',ws.map(w=>typeof w=='string'?`<em>${w}</em>`:`<i style="width:${w}%"></i>`).join(''),at,.15,p.out),K=[...e.children];on(t=>K.forEach((k,i)=>{const a=at+d*i/K.length;k.style.display=t>=a?'block':'none';k.style.clipPath=`inset(0 ${100-100*prog(t,a,a+d/K.length)}% 0 0)`}));return C},
    note(html,at,col='#c93b30',out){const e=item('gnote',html,at,.22,out);e.style.color=col;return C},
    model(name,at){const m=hd.querySelector('.gcm'),n0=m.textContent;on(t=>{m.textContent=t>=at?name:n0});return C}};
  on(t=>{th.scrollTop=th.scrollHeight;let s='',ty=false;for(const [text,a,b,send] of T)if(t>=a-.05&&t<send){s=typed(text,t,a,b);ty=t<b+.1}tt.textContent=s;ph.style.display=s?'none':'inline';car.style.opacity=(s||ty)?blink(t,ty):0;
    let pr=0;for(const [,,,send] of T)pr=Math.max(pr,Math.sin(Math.PI*prog(t,send-.12,send+.2)));sd.style.transform=`scale(${1-.16*pr})`});return C}
/* model picker menu */
function gmenu(g,x,y,w,items,o={}){const m=mk(g,'gmenu','',`left:${x}px;top:${y}px;width:${w}px`),R=items.map(([n,d])=>mk(m,'gmi'+(o.big?' xl':''),`<b>${n}</b><span>${d}</span><i>✓</i>`));
  m.sel=K=>on(t=>{let k=-1;for(const [at,i] of K)if(t>=at)k=i;R.forEach((r,i)=>r.classList.toggle('sel',i===k))});m.rows=R;return m}
/* coding-agent terminal (an illustration; no real session) */
function gterm(g,o){const el=mk(g,'tm','',`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;--fs:${o.fs||26}px`);const hd=o.title?mk(el,'tmh',o.title):null,bd=mk(el,'tmb',''),inn=mk(bd,'tmi','');
  const line=(cls,at,out)=>{const e=mk(inn,'tml '+(cls||''),'');on(t=>{e.style.display=(t>=at&&(out===undefined||t<out))?'block':'none'});return e};
  const T={el,bd,hd,
    p(text,a,b,p={}){const e=line('tmp',a-.15,p.out);if(!p.quiet)cue('type',a,b);on(t=>{e.innerHTML=`<span class="pr">${p.pr||'›'}</span>`+esc(typed(text,t,a,b))+(t<b+.3?`<span class="tcar" style="opacity:${blink(t,t<b+.05)}"></span>`:'')});return T},
    o(html,at,p={}){const e=line(p.cls,at,p.out);e.innerHTML=html||'&nbsp;';if(p.snd)cue(p.snd,at);return T},
    live(fn,at,p={}){const e=line(p.cls,at,p.out);on(t=>{if(t>=at)e.innerHTML=fn(t)});return T},
    spin(t0,t1,label='Working',clock){return T.live(t=>DOT(GR,.45+.55*Math.abs(Math.sin(t*5)))+`<span class="dim">${label}${clock?'   '+clock(t):''}</span>`,t0,{out:t1})}};
  post(()=>{const over=Math.max(0,inn.offsetHeight-bd.clientHeight+36);inn.style.transform=`translateY(${-over}px)`});return T}
/* pricing table: rows [{m,sub,i,o,at,dim,strike}] */
function ptable(g,x,y,w,title,rows){const el=mk(g,'pt','',`left:${x}px;top:${y}px;width:${w}px`);mk(el,'ptr hd',`<span class="m" style="font:500 26px Inter,sans-serif;color:#8d8d90">${title}</span><span class="c">Input</span><span class="c">Output</span>`);
  const $c=v=>`<span class="u">$</span>${v}`;el.R=rows.map((r,i)=>{const e=mk(el,'ptr',`<span class="m">${r.m}${r.sub?`<small>${r.sub}</small>`:''}</span><span class="c">${$c(r.i)}</span><span class="c">${$c(r.o)}</span>`);if(r.at!==undefined){cue('pop',r.at,i);on(t=>{const u=eo(prog(t,r.at,r.at+.35));e.style.opacity=u*(r.dim!==undefined?lerp(1,.42,prog(t,r.dim,r.dim+.4)):1);e.style.transform=`translateY(${(1-u)*18}px)`})}
    if(r.strike!==undefined){const st=mk(e,'st','');cue('tick',r.strike);on(t=>{st.style.transform=`scaleX(${eo(prog(t,r.strike,r.strike+.4))})`})}return e});return el}
/* row glow for a table row / any element */
const glow=(e,...R)=>on(t=>{let u=0;for(const [t0,t1] of R)u=Math.max(u,eo(prog(t,t0,t0+.3))*(t1===undefined?1:1-prog(t,t1,t1+.3)));e.style.background=`rgba(25,195,125,${.11*u})`;e.style.boxShadow=`inset 5px 0 0 rgba(25,195,125,${u})`});
const curs=(g,K)=>{const c=mk(g,'','<svg viewBox="0 0 24 24" width="44" height="44"><path d="M5 3l14 8-6 1.6L10.4 19z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>','position:absolute;left:0;top:0;z-index:40;filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))');on(t=>{const p=kf(t,K.map(([tt,x,y,o])=>[tt,{x,y,o:o===undefined?1:o}]));c.style.transform=`translate(${p.x}px,${p.y}px)`;c.style.opacity=p.o});return c};
function finishX(){finish();const st=window.setTime;window.setTime=async t=>{await st(t);for(const f of POST)f(t);return true};
  window.ready=window.ready.then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))).then(()=>true)}
const blogo=(g,o,i,name,at,h=34)=>{const hh=o.h||62,top=o.y+i*(hh+(o.gap||24)),l=logo(g,name,o.x,0,h,{pad:Math.round(h*.42)});l.style.top=(top+(hh-l._h)/2)+'px';fade(l,at);return l};
