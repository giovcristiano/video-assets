/* Scene kit for the GPT-6.2 video. Needs common.js, tl.js, boxes.js. The page sets PAGE (and optionally GOFF, END_FADE) first. */
const P=TL[PAGE], DUR=P.dur;
const S=(seg,i)=>{const x=P.segs[seg]&&P.segs[seg].s[i];if(!x)throw new Error('no sentence '+seg+'.'+i);return {a:x[0],b:x[1],t:x[2]}};
const W=(seg,i,word,d=0)=>{const s=S(seg,i),k=s.t.toLowerCase().indexOf(word.toLowerCase());if(k<0)throw new Error('no "'+word+'" in '+seg+'.'+i);return s.a+(s.b-s.a)*(k/s.t.length)+d};
const fr=x=>Math.round(x*30)/30;
const V=(x,y,w)=>({cx:x+w/2,cy:y+w*.28125,z:1440/w});          // camera by the page region it shows: left, top, width
const SCN=[],CUES=[];let CUR=null,_n=0,_last=0;
const cue=(k,t,p)=>CUES.push([k,+(+t).toFixed(3),p===undefined?0:p]);
const on=f=>CUR.fx.push(f);
const mk=(par,cls,html,css)=>{const e=document.createElement('div');if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(css)e.style.cssText=css;par.appendChild(e);return e};
function drawBg(t){const gx=50+Math.sin(t*.11)*22, gy=38+Math.cos(t*.09)*14;
  $('bg').style.background=`radial-gradient(ellipse 60% 55% at ${gx}% ${gy}%,rgba(217,119,87,.075),rgba(217,119,87,0) 70%),radial-gradient(ellipse 50% 50% at ${100-gx}% ${95-gy/2}%,rgba(190,170,140,.05),rgba(0,0,0,0) 70%),#1a1917`;}
/* a scene runs from the end of the previous one to `end` */
function seq(id,end,o,build){const el=mk($('stage'),'scene');el.id=id;const g=mk(el,'grp');g.id=id+'g';
  const sc={id,a:fr(_last),b:fr(end),o:o||{},el,g,fx:[]};_last=sc.b;CUR=sc;build(g,sc);CUR=null;SCN.push(sc);if(sc.a>0.01&&!sc.o.nocut)cue('whoosh',sc.a-.25);return sc}
const pinT=(e,t,a,dy=44)=>{const u=eo(prog(t,a,a+.5));e.style.opacity=prog(t,a,a+.2);return `translateY(${(1-u)*dy}px) scale(${lerp(.95,1,eback(prog(t,a,a+.5)))})`};
/* element comes in at `at` (and optionally leaves at `out`) */
function enter(e,at,o={}){if(o.snd!==null)cue(o.snd||'pop',at+.02,o.f||0);const pre=o.pre||'';on(t=>{e.style.transform=pre+pinT(e,t,at,o.dy===undefined?44:o.dy);if(o.out!==undefined)e.style.opacity=e.style.opacity*(1-prog(t,o.out,o.out+.3))})}
function fade(e,at,o={}){on(t=>{e.style.opacity=eo(prog(t,at,at+(o.d||.4)))*(o.out!==undefined?1-prog(t,o.out,o.out+.3):1)*(o.to===undefined?1:o.to)})}
function push(k=.04,base=1){const sc=CUR;on(t=>{sc.g.style.transformOrigin='960px 540px';sc.g.style.transform=`scale(${base*lerp(1,1+k,prog(t,sc.a,sc.b))})`})}
/* full-screen real page */
const URLS={pr_:'claude.com/pricing',cl_art2:'support.claude.com/en/articles/17153992-what-are-artifacts',cl_web:'support.claude.com/en/articles/10684626-enable-and-use-web-search',cl_mem:'support.claude.com/en/articles/11817273-chat-search-and-memory',cl_proj:'support.claude.com/en/articles/9517075-what-are-projects',cl_pers:'support.claude.com/en/articles/10185728-personalization',cl_voice:'support.claude.com/en/articles/11101966-use-voice-mode',cl_sched:'support.claude.com/en/articles/13854387-schedule-recurring-tasks',cl_chrome:'support.claude.com/en/articles/12012173-claude-in-chrome',cl_:'support.claude.com'};
const urlOf=img=>{let b='';for(const k in URLS)if(img.startsWith(k)&&k.length>b.length)b=k;return URLS[b]||''};
function pg(g,img,H,bgc){const d=mk(g,'bw');d.id='bw'+(++_n);const bw=mkBrowser(d.id,urlOf(img),img,H);if(bgc){bw.root.style.background=bgc;bw.root.querySelector('.bwview').style.background=bgc}return bw}
function cam(bw,K){on(t=>camPage(bw,kf(t,K)))}
function hl(bw,rects,t0,t1,pad=4){if(!rects)throw new Error('missing box');const els=rects.map(r=>bw.hl(r[0]-pad,r[1]-pad,r[2]+2*pad,r[3]+2*pad));cue('tick',t0);const end=t1===undefined?1e9:t1;on(t=>els.forEach(e=>showHL(e,t,t0,end)));return els}
/* a piece of a real page as a card */
function crop(g,img,x0,y0,w,h,Z,left,top){const d=mk(g,'','',`left:${left}px;top:${top}px`);d.id='cr'+(++_n);return mkCrop(d.id,img,x0,y0,w,h,Z)}
function hlc(c,rects,t0,t1,pad=3){if(!rects)throw new Error('missing box');const els=rects.map(r=>c.hl(r[0],r[1],r[2],r[3],pad));cue('tick',t0);const end=t1===undefined?1e9:t1;on(t=>els.forEach(e=>showHL(e,t,t0,end)));return els}
function count(el,a,b,from,to,fmt){cue('count',a,b-a);on(t=>{el.innerHTML=fmt(lerp(from,to,eio(prog(t,a,b))))})}
/* horizontal bars: items [{n,v,at,cls}] */
function bars(g,o){const h=o.h||62,gap=o.gap||24,labW=o.labW||420,fmt=o.fmt||(v=>Math.round(v));
  o.items.forEach((it,i)=>{const top=o.y+i*(h+gap);
    const lab=mk(g,'blab',it.n,`left:${o.x}px;top:${top}px;width:${labW}px;height:${h}px;line-height:${h}px`);
    const track=mk(g,'btrack','',`left:${o.x+labW+26}px;top:${top}px;width:${o.w}px;height:${h}px`);const bar=mk(track,'bbar '+(it.cls||''));
    const val=mk(g,'bval '+(it.cls==='hi'?'hi':''),'',`top:${top}px;height:${h}px;line-height:${h}px`);
    cue('pop',it.at,i);on(t=>{const u=eio(prog(t,it.at,it.at+.8)),a=eo(prog(t,it.at-.05,it.at+.25))*(it.dimAt?lerp(1,.45,prog(t,it.dimAt,it.dimAt+.4)):1);lab.style.opacity=a;track.style.opacity=a;val.style.opacity=a;
      const wv=o.w*it.v/o.max*u;bar.style.width=wv+'px';val.style.left=(o.x+labW+26+wv+18)+'px';val.innerHTML=fmt(it.v*u)+(it.sub?`<span class="dim" style="font-size:.68em;font-weight:500">   ${it.sub}</span>`:'')})})}
/* chapter title typed into a Claude-coloured prompt box; works anywhere in a page */
function chapter(n,title,sub,end,total=8){const t0=_last;return seq('CH'+n,end,{},g=>{
  const box=mk(g,'cbox','<span class="plus">+</span><span class="ph">How can I help you today?</span><span class="tx"></span><span class="ccar"></span><span class="send"><svg viewBox="0 0 24 24" width="44" height="44"><path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
  const sb=mk(g,'chsub',sub,'top:588px'),rail=mk(g,'rail','','top:672px'),R=mkRail(rail,total),tx=box.querySelector('.tx'),ph=box.querySelector('.ph'),car=box.querySelector('.ccar');
  const a=t0+.3,b=t0+.9,c=t0+1.1,d=c+Math.min(1.5,title.length*.06);cue('chime',t0+.2);cue('type',a,b);cue('type',c,d);
  on(t=>{g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-160,60,eo(prog(t,t0,end)))}px)`;
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.05+i*.03,t0+.3+i*.03));const k=i===n-1?eo(prog(t,t0+.2,t0+.5)):1;e.style.background=i<n?`rgb(${lerp(58,217,k)},${lerp(58,119,k)},${lerp(58,87,k)})`:'#3a3a3a'});
    const bi=eo(prog(t,t0+.02,t0+.3));box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*16}px)`;
    const s=typed('Chapter '+n,t,a,b)+typed(': '+title,t,c,d);tx.textContent=s;ph.style.display=s?'none':'inline';car.style.opacity=blink(t,(t>a-.1&&t<b+.05)||(t>c-.05&&t<d+.05));
    const si=eo(prog(t,d+.2,d+.6));sb.style.opacity=si;sb.style.transform=`translateY(${(1-si)*12}px)`})})}
/* master clock */
window.setTime=async function(t){let cur=null;const W8=[];for(const sc of SCN){const act=t>=sc.a&&t<sc.b;sc.el.style.display=act?'block':'none';if(act){cur=sc;for(const f of sc.fx){const r=f(t);if(r&&r.then)W8.push(r)}}}if(W8.length)await Promise.all(W8);
  drawBg(t+(window.GOFF||0));
  /* the whole scene drifts slowly in 3D, like the Claude Code video, so nothing ever sits flat and still */
  if(cur&&!cur.o.nodrift){const k=SCN.indexOf(cur)%2?-1:1,ry=k*lerp(1.6,-1.2,prog(t,cur.a,cur.b))+Math.sin((t+(window.GOFF||0))*.33)*.3,rx=1.1+Math.sin((t+(window.GOFF||0))*.4)*.22;cur.el.style.transformOrigin='960px 540px';cur.el.style.transform=`scale(.955) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`}
  const cuts=SCN.filter(s=>s.a>0.01&&!s.o.nocut).map(s=>s.a),ef=window.END_FADE||.22;
  const fd=Math.max(dips(t,cuts,.22,.24),1-prog(t,0,.24),eio(prog(t,DUR-ef,DUR-.02)));$('fade').style.opacity=fd;
  const sr=$('src'),tx=cur&&cur.o.src;sr.textContent=tx||'';sr.style.opacity=tx?(1-fd)*eo(prog(t,cur.a+.5,cur.a+.9)):0;
  $('vig').style.opacity=cur&&cur.o.light?.3:1;return true};
function finish(){if(Math.abs(_last-DUR)>1e-6)throw new Error('scenes end at '+_last+' but page lasts '+DUR);window.SCENES=SCN.map(s=>[s.id,s.a,s.b]);window.CUES=CUES;
  window.ready=document.fonts.ready.then(()=>Promise.all(['500 54px Inter','400 54px Inter','700 300px Inter','600 34px Inter','650 46px Inter','500 30px Inter','500 40px Newsreader','500 30px JBM'].map(f=>document.fonts.load(f).catch(()=>0)))).then(()=>preloadAll()).then(()=>true)}
