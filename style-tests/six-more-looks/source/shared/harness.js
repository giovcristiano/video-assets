// The Rewrite style-test harness.
// A style page loads ../../shared/timeline.js, then this file, then defines:
//   window.STYLE = {
//     name: 'Rubber Hose 1930s',
//     fonts: ['700 40px "Fredoka"'],          // optional: font specs to wait for before drawing
//     setup: async (H) => {},                 // optional: pre-build offscreen canvases, textures, paths
//     draw: (ctx, t, H) => {},                // REQUIRED: draw frame at time t (seconds). Pure function of t.
//     thumb: (ctx, H) => {},                  // REQUIRED: draw the YouTube thumbnail (same 1920x1080 space)
//     sfx: [[t,'pop'], ...],                  // optional sound-effect cues (see SFX names in BRIEF.md)
//     fps: 30,                                // optional: e.g. 12 for stop-motion stepping (t is quantised)
//   };
// Design space is always 1920x1080; the harness scales it to the 2560x1440 canvas.
// Modes:  index.html            -> preview player with audio (space = play/pause, click bar to seek, arrows = ±1 s)
//         index.html?t=12.5     -> paused at 12.5 s
//         index.html?render=1   -> for the renderer: window.__draw(t), window.__ready
//         index.html?thumb=1    -> draws STYLE.thumb
(function(){
  const W=1920, HGT=1080;
  const q=new URLSearchParams(location.search);
  const CW=q.get('res')==='720'?1280:2560, CH=CW*9/16;   // ?res=720 renders 1280x720
  const RENDER=q.has('render'), THUMB=q.has('thumb');

  // ---------- helpers ----------
  const H={W, H:HGT};
  H.clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  H.lerp=(a,b,f)=>a+(b-a)*f;
  H.seg=(t,a,b)=>H.clamp((t-a)/(b-a));            // 0..1 progress of t through [a,b]
  H.ease={
    lin:x=>x,
    in:x=>x*x*x, out:x=>1-Math.pow(1-x,3), inOut:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
    back:x=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)},
    backIn:x=>{const c=1.70158;return (c+1)*x*x*x-c*x*x},
    elastic:x=>x===0?0:x===1?1:Math.pow(2,-10*x)*Math.sin((x*10-.75)*(2*Math.PI/3))+1,
    bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375},
  };
  H.tw=(t,a,b,e='inOut')=>H.ease[e](H.seg(t,a,b)); // eased progress
  // seeded RNG: H.rng(seed)() -> 0..1 (deterministic)
  H.rng=seed=>{let s=(seed>>>0)||1;return()=>{s|=0;s=s+0x6D2B79F5|0;let r=Math.imul(s^s>>>15,1|s);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}};
  H.hash=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
  // smooth 1-D value noise, -1..1
  H.noise=(x,seed=0)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return H.lerp(H.hash(i+seed*57.3)*2-1,H.hash(i+1+seed*57.3)*2-1,u)};
  // narration
  H.VO=window.VO; H.LINES=window.LINES; H.WORDS=window.WORDS; H.DUR=window.DUR;
  H.line=t=>{for(let i=H.VO.length-1;i>=0;i--) if(t>=H.VO[i][0]-0.05) return i; return -1}; // current/last line
  H.lp=(i,t)=>H.seg(t,H.VO[i][0],H.VO[i][1]);      // progress through line i
  H.ws=(i,k)=>H.WORDS[i][k][1];                     // start time of word k of line i
  H.wordAt=(i,word)=>{const w=H.WORDS[i].find(w=>w[0].toLowerCase().replace(/[^a-z0-9']/g,'').startsWith(word.toLowerCase()));return w?w[1]:H.VO[i][0]};
  H.amp=t=>{const a=window.AMP;const f=t*30;const i=Math.floor(f);if(i<0||i>=a.length-1)return 0;return H.lerp(a[i],a[i+1],f-i)};
  H.speaking=t=>H.VO.some(([a,b])=>t>=a&&t<=b);
  // pop-in scale with overshoot: 0 before t0, overshoot then settle at 1
  H.pop=(t,t0,d=.35)=>t<t0?0:H.ease.back(H.seg(t,t0,t0+d));
  // camera shake offset (deterministic)
  H.shake=(t,t0,d=.4,amp=12)=>{const k=H.seg(t,t0,t0+d);if(k<=0||k>=1)return[0,0];const f=(1-k)*amp;return[H.noise(t*40,1)*f,H.noise(t*40,2)*f]};
  H.blink=(t,seed=0)=>{const p=3.1+H.hash(seed)*1.7;const ph=((t+seed*1.3)%p);return ph<0.12?Math.sin(ph/0.12*Math.PI):0}; // 0 open .. 1 closed
  // text helpers
  H.text=(ctx,str,x,y,o={})=>{ctx.save();ctx.font=o.font||'700 64px sans-serif';ctx.textAlign=o.align||'center';ctx.textBaseline=o.base||'middle';
    if(o.stroke){ctx.lineJoin='round';ctx.lineWidth=o.strokeW||10;ctx.strokeStyle=o.stroke;ctx.strokeText(str,x,y)}
    ctx.fillStyle=o.fill||'#111';ctx.fillText(str,x,y);ctx.restore()};
  // typewriter: substring of str revealed over [a,b]
  H.type=(str,t,a,b)=>str.slice(0,Math.round(str.length*H.seg(t,a,b)));
  // offscreen canvas factory
  H.canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  window.H=H;

  // ---------- page ----------
  function init(){
  const cv=document.createElement('canvas'); cv.width=CW; cv.height=CH; cv.id='stage';
  const ctx=cv.getContext('2d');
  document.documentElement.style.background='#000';
  document.body.style.cssText='margin:0;background:#000;overflow:hidden';
  if(RENDER||THUMB){ cv.style.cssText=`display:block;width:${CW}px;height:${CH}px`; }
  else { cv.style.cssText='display:block;max-width:100vw;max-height:calc(100vh - 40px);margin:0 auto'; }
  document.body.appendChild(cv);

  function frame(t){
    const S=window.STYLE;
    const fps=S.fps||30; t=Math.floor(t*fps+1e-6)/fps;
    ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.filter='none';
    ctx.clearRect(0,0,CW,CH);
    ctx.setTransform(CW/W,0,0,CH/HGT,0,0);
    ctx.save(); S.draw(ctx,t,H); ctx.restore();
  }
  function thumb(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,CW,CH);ctx.setTransform(CW/W,0,0,CH/HGT,0,0);ctx.save();window.STYLE.thumb(ctx,H);ctx.restore();}

  async function ready(){
    await new Promise(r=>{ if(document.readyState==='complete') r(); else addEventListener('load',r); });
    const S=window.STYLE; if(!S) throw new Error('window.STYLE missing');
    for(const f of (S.fonts||[])){ try{ await document.fonts.load(f); }catch(e){} }
    await document.fonts.ready;
    if(S.setup) await S.setup(H);
  }
  window.__ready=ready().then(()=>{ window.__draw=frame; window.__thumb=thumb; return true; });

  if(RENDER) return;
  window.__ready.then(()=>{
    if(THUMB){ thumb(); return; }
    const bar=document.createElement('div');
    bar.style.cssText='height:40px;display:flex;align-items:center;gap:12px;padding:0 12px;color:#ddd;font:14px system-ui;background:#111';
    bar.innerHTML='<button id=pp>▶</button><div id=tr style="flex:1;height:8px;background:#333;cursor:pointer;position:relative"><div id=fi style="height:100%;width:0;background:#e33"></div></div><span id=tm>0.00</span><a href="?thumb=1" style="color:#9cf">thumb</a>';
    document.body.appendChild(bar);
    const au=new Audio('../../shared/audio.mp3'); let playing=false; let t=parseFloat(q.get('t')||'0');
    const pp=bar.querySelector('#pp'),tr=bar.querySelector('#tr'),fi=bar.querySelector('#fi'),tm=bar.querySelector('#tm');
    const toggle=()=>{playing=!playing; if(playing){au.currentTime=t;au.play()}else au.pause(); pp.textContent=playing?'❚❚':'▶'};
    pp.onclick=toggle; addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle()} if(e.code==='ArrowRight'){t=Math.min(H.DUR,t+1);au.currentTime=t} if(e.code==='ArrowLeft'){t=Math.max(0,t-1);au.currentTime=t}});
    tr.onclick=e=>{const r=tr.getBoundingClientRect();t=(e.clientX-r.left)/r.width*H.DUR;au.currentTime=t};
    (function loop(){ if(playing){t=au.currentTime; if(au.ended){playing=false;pp.textContent='▶'}} frame(t); fi.style.width=(t/H.DUR*100)+'%'; tm.textContent=t.toFixed(2)+' / line '+H.line(t); requestAnimationFrame(loop); })();
  });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
