/* gkit.js: Gemini-video overrides for kit.js (loaded after it). Navy background glow like the real gemini.google.com, Gemini-style chapter cards, Google Sans fonts. */
function drawBg(t){const gx=52+Math.sin(t*.11)*20,gy=48+Math.cos(t*.09)*12;
  $('bg').style.background=`radial-gradient(ellipse 58% 60% at ${gx}% ${gy}%,rgba(26,46,120,.42),rgba(26,46,120,0) 70%),radial-gradient(ellipse 40% 44% at ${100-gx*.8}% ${90-gy/3}%,rgba(110,70,170,.10),rgba(0,0,0,0) 70%),#0b0b0d`;}
/* chapter: the title is typed into the "Ask Gemini" box */
function chapter(n,title,sub,end,total=9){const t0=_last;return seq('CH'+n,end,{},g=>{
  const box=mk(g,'gmch',`${GSP(62)}<span class="gmph">Ask Gemini</span><span class="tx"></span><span class="gmcar" style="height:1.05em"></span>`);
  const sb=mk(g,'gmchsub',sub,'top:590px'),rail=mk(g,'gmrail','','top:676px');const R=[];for(let i=0;i<total;i++)R.push(mk(rail,'',''));
  const tx=box.querySelector('.tx'),ph=box.querySelector('.gmph'),car=box.querySelector('.gmcar'),img=box.querySelector('img');
  const a=t0+.3,b=t0+.9,c=t0+1.1,d=c+Math.min(1.5,title.length*.06);cue('chime',t0+.2);cue('type',a,b);cue('type',c,d);
  const GR=['#4f8df7','#6f7fe8','#8b76d6','#9b72cb','#b06cb0','#c4689a','#d96570','#e07a5f','#e8a33d'];
  on(t=>{g.style.transformOrigin='960px 540px';g.style.transform=`translateZ(${lerp(-160,60,eo(prog(t,t0,end)))}px)`;
    R.forEach((e,i)=>{e.style.opacity=eo(prog(t,t0+.05+i*.03,t0+.3+i*.03));const k=i===n-1?eo(prog(t,t0+.2,t0+.5)):1;e.style.background=i<n?GR[i%GR.length]:'#2c2e31';e.style.opacity*=i<n?(i===n-1?lerp(.3,1,k):.55):1});
    const bi=eo(prog(t,t0+.02,t0+.3));box.style.opacity=bi;box.style.transform=`translateY(${(1-bi)*16}px)`;img.style.transform=`rotate(${lerp(-90,0,eo(prog(t,t0,t0+.6)))}deg)`;
    const s=typed('Chapter '+n,t,a,b)+typed(': '+title,t,c,d);tx.textContent=s;ph.style.display=s?'none':'inline';car.style.opacity=blink(t,(t>a-.1&&t<b+.05)||(t>c-.05&&t<d+.05));
    const si=eo(prog(t,d+.2,d+.6));sb.style.opacity=si;sb.style.transform=`translateY(${(1-si)*12}px)`})})}
function finish(){if(Math.abs(_last-DUR)>1e-6)throw new Error('scenes end at '+_last+' but page lasts '+DUR);window.SCENES=SCN.map(s=>[s.id,s.a,s.b]);window.CUES=CUES;
  window.ready=document.fonts.ready.then(()=>Promise.all(['400 54px GSF','500 54px GSF','600 34px GSF','700 120px GSF','450 26px GSF','400 26px GSC','500 54px Inter','700 300px Inter'].map(f=>document.fonts.load(f).catch(()=>0)))).then(()=>preloadAll()).then(()=>true)}
/* browser-bar addresses for the real captures (real/<name>.jpg) */
for(const k in URLS)delete URLS[k];
Object.assign(URLS,{bl_billion:'blog.google/innovation-and-ai/products/gemini-app/one-billion-monthly-users',bl_hydro:'blog.google/…/introducing-gemini-4-hydrogen',bl_neon:'blog.google/…/introducing-gemini-4-neon',
  gm_models:'support.google.com/gemini/answer/18648722',gm_subs:'gemini.google/subscriptions',gm_limits:'support.google.com/gemini/answer/16275805',gm_web:'support.google.com/gemini/answer/13575153',
  gm_tasks:'support.google.com/gemini/answer/17094507',gm_hist:'support.google.com/gemini/answer/13278892',gm_import:'support.google.com/gemini/answer/16868299',gm_gems:'support.google.com/gemini/answer/18560919',
  gm_deep:'support.google.com/gemini/answer/15719111',gm_live:'support.google.com/gemini/answer/15274899',gm_share:'support.google.com/gemini/answer/13743730',gm_:'support.google.com/gemini'});
