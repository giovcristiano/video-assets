const $=id=>document.getElementById(id);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,u)=>a+(b-a)*u;
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const eo=u=>1-Math.pow(1-u,3);
const eio=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
const eback=u=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)};
const typed=(s,t,a,b)=>s.slice(0,Math.round(s.length*prog(t,a,b)));
const blink=(t,solid)=>solid?1:((t%1.06)<0.58?1:0);
const CK=(sz,col)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const XX=(sz,col)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/></svg>`;

/* film grain (static, seeded) to keep dark gradients from banding */
(function(){const c=$('grain'),x=c.getContext('2d'),im=x.createImageData(480,270);let s=1234567;
for(let i=0;i<im.data.length;i+=4){s=(s*1664525+1013904223)>>>0;const v=(s>>>24);im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0)})();

/* generic tool-line lists */
function mkLines(host,data,fs,lh,toolW){
  return data.map(d=>{
    const el=document.createElement('div');let dot=null;
    if(d.k==='tl'){el.className='tl';el.style.cssText=`font-size:${fs}px;height:${lh}px`;
      const ds=Math.round(fs*.5);
      el.innerHTML=`<span class="dot" style="width:${ds}px;height:${ds}px;margin-right:${Math.round(fs*.62)}px"></span><b style="width:${toolW}px">${d.tool}</b><span class="arg">${d.arg}</span>`+(d.meta?`<span class="meta">${d.meta.replace(/(−\d+)/,'<span class="neg">$1</span>')}</span>`:'');
      dot=el.querySelector('.dot');
    }else{el.className='res '+(d.k==='ok'?'ok':'bad');el.style.cssText=`font-size:${fs}px;height:${lh}px;padding-left:${Math.round(fs*1.12)+toolW}px`;
      el.innerHTML=(d.k==='ok'?CK(Math.round(fs*.9),'#8cc084'):XX(Math.round(fs*.8),'#e2726a'))+d.txt;}
    host.appendChild(el);return {...d,el,dot};
  });
}
function drawLines(L,t,fs){
  for(const l of L){const u=eo(prog(t,l.a,l.a+.22));l.el.style.opacity=u;l.el.style.transform=`translateY(${(1-u)*10}px)`;
    if(l.dot){const bw=Math.max(3,Math.round(fs*.11));
      if(t<l.d){l.dot.style.background='transparent';l.dot.style.border=`${bw}px solid #4a4741`;l.dot.style.borderTopColor='#d97757';l.dot.style.transform=`rotate(${t*900}deg)`}
      else{const k=eo(prog(t,l.d,l.d+.18));l.dot.style.border='0';l.dot.style.background='#8cc084';l.dot.style.transform=`scale(${lerp(1.5,1,k)})`}}}
}


/* warm drifting light + dip-to-background at cuts */
function drawBg(t){const gx=50+Math.sin(t*.11)*22, gy=38+Math.cos(t*.09)*14;
  $('bg').style.background=`radial-gradient(ellipse 60% 55% at ${gx}% ${gy}%,rgba(217,119,87,.09),rgba(217,119,87,0) 70%),radial-gradient(ellipse 50% 50% at ${100-gx}% ${95-gy/2}%,rgba(150,140,120,.05),rgba(0,0,0,0) 70%),#191817`;}
function dips(t,cuts,a=.3,b=.32){let f=0;for(const c of cuts){f=Math.max(f,prog(t,c-a,c)*(t<c?1:0),(1-prog(t,c,c+b))*(t>=c?1:0));}return f;}

/* keyframes: K=[[t,{cx,cy,z}],...] eased between neighbours */
function kf(t,K){const n=K.length;if(t<=K[0][0])return {...K[0][1]};if(t>=K[n-1][0])return {...K[n-1][1]};
  let i=0;while(t>K[i+1][0])i++;const [ta,A]=K[i],[tb,B]=K[i+1],u=eio(prog(t,ta,tb)),o={};for(const k in A)o[k]=lerp(A[k],B[k],u);return o}
/* a browser window showing a real captured page (image is 2x, 1440 css px wide) */
const PRELOAD=[];const preloadAll=()=>Promise.all(PRELOAD.map(u=>{const i=new Image();i.src=u;(window._keep=window._keep||[]).push(i);return i.decode().catch(()=>0)}));
function mkBrowser(id,url,img,pageH){const r=$(id);PRELOAD.push('../real/'+img);
  r.innerHTML=`<div class="bwbar"><i></i><i></i><i></i><span class="url"><svg width="13" height="15" viewBox="0 0 13 15"><rect x="1" y="6.5" width="11" height="7.5" rx="2" fill="#8a857a"/><path d="M3.5 6.5V4.5a3 3 0 0 1 6 0v2" fill="none" stroke="#8a857a" stroke-width="1.6"/></svg>${url}</span></div><div class="bwview"><div class="bwpage" style="height:${pageH}px;background-image:url('../real/${img}')"></div></div>`;
  const page=r.querySelector('.bwpage');
  return {root:r,page,pageH,hl:(x,y,w,h,cls='hl')=>{const e=document.createElement('div');e.className=cls;e.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;page.appendChild(e);return e}}}
function camPage(bw,c){const z=c.z,sx=clamp(c.cx-720/z,0,1440-1440/z),sy=clamp(c.cy-405/z,0,Math.max(0,bw.pageH-810/z));bw.page.style.transform=`translate(${-sx*z}px,${-sy*z}px) scale(${z})`}
function showHL(el,t,a,b){const u=eo(prog(t,a,a+.28)),v=1-prog(t,b,b+.25);el.style.opacity=u*v;el.style.transform=`scale(${lerp(1.07,1,u)})`}
function pressKey(el,t,down,up){const p=prog(t,down,down+.07)*(1-prog(t,up,up+.14));el.style.transform=`translateY(${p*9}px)`;el.style.boxShadow=`0 ${lerp(11,2,p)}px 0 #141413,0 ${lerp(26,8,p)}px 40px rgba(0,0,0,.5)`;el.style.borderColor=`rgba(${lerp(79,217,p)},${lerp(75,119,p)},${lerp(69,87,p)},1)`}
function mkRail(host,n){const a=[];for(let i=0;i<n;i++){const e=document.createElement('div');host.appendChild(e);a.push(e)}return a}
/* a real recorded terminal session, replayed in a terminal emulator */
const b64u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function mkRealTerm(host,cast,fontSize=23){
  const term=new Terminal({cols:cast.cols,rows:cast.rows,fontFamily:'JBM, monospace',fontSize,lineHeight:1,scrollback:0,cursorBlink:false,cursorInactiveStyle:'block',allowProposedApi:true,
    theme:{background:'#141413',foreground:'#e9e6dc',cursor:'#e9e6dc',cursorAccent:'#141413',black:'#262624',red:'#e06c5f',green:'#8fc27d',yellow:'#e5c07b',blue:'#7aa2d6',magenta:'#c58fd0',cyan:'#6fc1c7',white:'#d9d5c9',brightBlack:'#77736a',brightRed:'#ee8577',brightGreen:'#a5d394',brightYellow:'#f0d493',brightBlue:'#95b8e6',brightMagenta:'#d6a8e0',brightCyan:'#8ed6db',brightWhite:'#faf9f5'}});
  term.open(host);let idx=0;
  const o={term,cell:()=>{const d=term._core._renderService.dimensions.css.cell;return {w:d.width,h:d.height}},
    find:(needle)=>{const b=term.buffer.active;for(let i=0;i<term.rows;i++){const s=b.getLine(i).translateToString();const c=s.indexOf(needle);if(c>=0)return {row:i,col:c}}return null},
    seek:(ct)=>new Promise(res=>{let j=0;while(j<cast.events.length&&cast.events[j][0]<=ct)j++;
      if(j<idx){term.reset();idx=0}
      if(j===idx)return requestAnimationFrame(()=>res(true));
      const parts=[];let tot=0;for(let k=idx;k<j;k++){const p=b64u(cast.events[k][1]);parts.push(p);tot+=p.length}
      idx=j;const buf=new Uint8Array(tot);let n=0;for(const p of parts){buf.set(p,n);n+=p.length}term.write(buf,()=>{term.refresh(0,term.rows-1);requestAnimationFrame(()=>requestAnimationFrame(()=>res(true)))})})};
  return o}
/* ---------- recreated Claude Code session (illustration) ---------- */
const escH=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
function mkSession(host,items,o={}){
  host.classList.add('ses');
  host.innerHTML='<div class="bar"></div><div class="body"><div class="flow"></div></div><div class="work"></div><div class="pb"><span style="color:#aaa598">❯ </span><span class="pt"></span><span class="cur"></span></div><div class="st"></div>';
  const q=s=>host.querySelector(s),body=q('.body'),flow=q('.flow'),work=q('.work'),pt=q('.pt'),cur=q('.cur'),st=q('.st'),rows=[];
  const add=(at,it)=>{const d=document.createElement('div');d.className='row';flow.appendChild(d);rows.push({at,el:d,it})};
  for(const it of items){add(it.at,it);if(it.k==='tool'&&it.res!==undefined)add(it.done!==undefined?it.done:it.stop,{k:'res',text:it.res,color:it.resColor})}
  const SP=['·','✢','✳','✶','✻','✽','✻','✶','✳','✢'];let bh=0;
  return {host,st,draw(t){
    let n=0;if(!bh)bh=body.clientHeight;
    for(const r of rows){const u=eo(prog(t,r.at,r.at+.16));n+=u;r.el.style.opacity=u;r.el.style.height=(40*u)+'px';const it=r.it;if(u<=0)continue;
      if(it.k==='user'){const qd=it.queuedUntil!==undefined&&t<it.queuedUntil;r.el.innerHTML=`<span class="usr" style="opacity:${qd?.6:1}"><span style="color:#aaa598">❯ </span>${escH(it.text)}</span>${qd?'<span class="tag">QUEUED</span>':''}`}
      else if(it.k==='say'){const s=typed(it.text,t,it.at+.05,it.at+.05+(it.dur||Math.min(.9,it.text.length*.014)));r.el.innerHTML=`<span style="color:#f3f0e7">● </span>${escH(s)}`}
      else if(it.k==='tool'){const done=it.done!==undefined&&t>=it.done,stop=it.stop!==undefined&&t>=it.stop;const c=stop?'#e2726a':(done?'#8cc084':(Math.floor(t*2.5)%2?'#f3f0e7':'#5d5a52'));
        r.el.innerHTML=`<span style="color:${c}">● </span><b style="font-weight:700">${escH(it.name)}</b><span style="color:#aaa598">(${escH(it.arg)})</span>`}
      else if(it.k==='res'){r.el.innerHTML=`<span style="color:#77736a">  ⎿  </span><span style="color:${it.color||'#8a857a'}">${escH(it.text)}</span>`}
      else r.el.innerHTML='';}
    flow.style.transform=`translateY(${-Math.max(0,n*40-bh)}px)`;
    const ty=(o.typing||[]).find(x=>t>=x.t0&&t<x.at);pt.textContent=ty?typed(ty.text,t,ty.t0,ty.t1):'';cur.style.opacity=blink(t,!!ty&&t<ty.t1+.12);
    const busy=(o.busy||[]).some(([a,b])=>t>=a&&t<b);work.style.opacity=busy?1:0;
    if(busy)work.innerHTML=`${SP[Math.floor(t*7)%SP.length]} ${o.verb||'Working'}… <span style="color:#77736a">(esc to interrupt)</span>`;
    st.innerHTML=o.status||'<span style="color:#e8b93e">⏵⏵ auto mode on</span> (shift+tab to cycle)';
  }};
}
/* a piece of a real page capture shown as a card; hl() takes page coordinates */
function mkCrop(id,img,x0,y0,w,h,Z){const el=$(id);PRELOAD.push('../real/'+img);el.classList.add('crop');el.style.width=(w*Z)+'px';el.style.height=(h*Z)+'px';
  el.style.backgroundImage=`url('../real/${img}')`;el.style.backgroundSize=`${1440*Z}px auto`;el.style.backgroundPosition=`${-x0*Z}px ${-y0*Z}px`;
  return {el,Z,x0,y0,hl:(x,y,ww,hh,pad=4)=>{const d=document.createElement('div');d.className='hl';d.style.cssText=`left:${(x-x0-pad)*Z}px;top:${(y-y0-pad)*Z}px;width:${(ww+2*pad)*Z}px;height:${(hh+2*pad)*Z}px`;el.appendChild(d);return d},
    pt:(x,y)=>[(x-x0)*Z,(y-y0)*Z]}}
function warpT(t,W){if(t<=W[0][0])return W[0][1];for(let i=0;i<W.length-1;i++){if(t<=W[i+1][0]){const [a,b]=W[i],[c,d]=W[i+1];return lerp(b,d,(t-a)/(c-a))}}return W[W.length-1][1]}
