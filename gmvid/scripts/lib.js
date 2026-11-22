/* Shared pieces for the chapter pages. Needs kit.js (+ film.js for FM). */
const CL='#d97757',GRN='#f7d354';
const ARROW='<svg viewBox="0 0 24 24" width="44" height="44"><path d="M12 19V6M12 6l-5.5 5.5M12 6l5.5 5.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SV=(d,sz=54,col='#e6e2d8',sw=1.5)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
const IC={phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',laptop:'<rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2 19h20"/>',tablet:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
  eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',file:'<path d="M7 2.5h7l4 4V21a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5z"/><path d="M14 2.5v4h4"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/>',check:'<path d="M4.5 12.5l5 5 10-11"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',down:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 3.5v5h-5"/>',user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.800 0 18M12 3c-3 3.2-3 14.800 0 18"/>',pen:'<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z"/><path d="M14 6.500l3.500 3.500"/>',search:'<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  megaphone:'<path d="M4 10v4l3 .5L16 19V5L7 9.500z"/><path d="M19 9.500c1 .8 1 4.200 0 5"/><path d="M7.500 14.500l1 5"/>',pin:'<path d="M12 21s6.500-6.200 6.500-11A6.500 6.500 0 0 0 5.500 10c0 4.800 6.500 11 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
  copy:'<rect x="8.500" y="8.500" width="12" height="12" rx="2"/><path d="M5.500 15.500h-1a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',box:'<rect x="4" y="4" width="16" height="16" rx="3"/>',home:'<path d="M4 11l8-7 8 7v9h-5.500v-5.500h-5v5.500H4z"/>',card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',bell:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15z"/><path d="M10 20.500h4"/>',users:'<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19.500c.7-3.200 2.800-4.500 5.500-4.500s4.800 1.300 5.500 4.500"/><circle cx="17" cy="9.500" r="2.300"/><path d="M16.500 15c2.200.2 3.600 1.500 4 4"/>',
  timer:'<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 3h5"/>',list:'<path d="M9 6.500h11M9 12h11M9 17.500h11"/><path d="M4 6l1 1 1.800-2M4 11.500l1 1 1.800-2M4 17l1 1 1.800-2"/>',cards:'<rect x="4" y="6.500" width="13" height="13" rx="2"/><path d="M8 3.500h10a2 2 0 0 1 2 2v10"/>',split:'<path d="M12 3v18M4 8h5M4 16h5M15 8h5M15 16h5"/>',tick:'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5.500-6.500"/>'};
const CODE=["const key = d => d.getFullYear() + '-' +","  String(d.getMonth() + 1).padStart(2, '0') + '-' +","  String(d.getDate()).padStart(2, '0');","const daysAgo = n => { const d = new Date();","  d.setDate(d.getDate() - n); return key(d); };","","function streak(h) {","  let n = 0, i = h.done[daysAgo(0)] ? 0 : 1;","  while (h.done[daysAgo(i)]) { n++; i++; }","  return n;","}","function render() {","  const today = daysAgo(0),","    doneToday = habits.filter(h => h.done[today]).length;","  document.getElementById('count').textContent =","    doneToday + ' / ' + habits.length;","  const list = document.getElementById('list');","  habits.forEach(h => {","    const s = streak(h), row = document.createElement('div');","    row.className = 'habit' + (h.done[today] ? ' done' : '');","    let dots = '';","    for (let i = 6; i >= 0; i--) dots += dot(h, i);","    row.querySelector('.name').textContent = h.name;","    list.appendChild(row);","  });","}"].join('\n');
function cursor(g,K,clicks=[]){const c=mk(g,'cur','<svg viewBox="0 0 24 24" width="34" height="34"><path d="M4 2l15 9-6.5 1.5L10 19z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'),r=mk(g,'ringp','');clicks.forEach(t=>cue('tick',t));
  on(t=>{let x=K[0][1],y=K[0][2];for(let i=0;i<K.length-1;i++){if(t>=K[i][0]){const u=eio(prog(t,K[i][0],K[i+1][0]));x=lerp(K[i][1],K[i+1][1],u);y=lerp(K[i][2],K[i+1][2],u)}}
    const T0=K[0][0],T1=K[K.length-1][0];c.style.left=(x-5)+'px';c.style.top=(y-3)+'px';c.style.opacity=prog(t,T0,T0+.2)*(1-prog(t,T1+.3,T1+.6));
    let ro=0,rs=.3;clicks.forEach(ct=>{const u=prog(t,ct,ct+.45);if(u>0&&u<1){ro=1-u;rs=.3+u}});r.style.opacity=ro;r.style.left=(x-35)+'px';r.style.top=(y-35)+'px';r.style.transform=`scale(${rs})`})}
/* the real app, full screen: frames=[[name,t],...] (real/f_<name>.jpg) cross-cut at each t; K = camera keys */
function appv(g,frames,K,o={}){const dy=o.dy||0;mk(g,'','','position:absolute;inset:0;background:#0f231d');
  const B=frames.map(f=>pg(g,'f_'+f[0]+'.jpg',810,'#0f231d')),ov=pg(g,'f_'+frames[0][0]+'.jpg',810,'transparent');ov.page.style.backgroundImage='none';
  [...B,ov].forEach(b=>{b.root.style.marginTop=dy+'px';cam(b,K)});on(t=>B.forEach((b,i)=>{if(i)b.root.style.opacity=prog(t,frames[i][1],frames[i][1]+.18)}));
  const xy=(px,py,t)=>{const c=kf(t===undefined?K[0][0]:t,K),z=c.z,sx=clamp(c.cx-720/z,0,1440-1440/z),sy=clamp(c.cy-405/z,0,Math.max(0,810-810/z));return [(px-sx)*z*1.33334,(py-sy)*z*1.33334+dy]};
  return {B,ov,xy,mid:(r,t)=>xy(r[0]+r[2]/2,r[1]+r[3]/2,t),hl:(r,t0,t1,pad)=>hl(ov,Array.isArray(r[0])?r:[r],t0,t1,pad)}}
/* a message being written: lines typed in time with the narration, optional margin notes */
function msgCard(g,x,y,w,h,o={}){const c=mk(g,'mcd','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`),body=mk(c,'mbody','');if(o.fs)body.style.fontSize=o.fs+'px';
  mk(c,'mfoot',`<span class="plus">+</span><span class="msend">${ARROW}</span>`);
  return {el:c,body,send:c.querySelector('.msend'),line(text,a,b,p={}){const r=mk(body,'mline','');if(p.gap!==undefined)r.style.marginBottom=p.gap+'px';
    if(p.note){const nt=mk(r,'mnote '+(o.side==='r'?'r':'l'),p.note),na=p.noteAt===undefined?a-.5:p.noteAt;if(!p.quiet)cue('pop',na);on(t=>{const u=eo(prog(t,na,na+.35));nt.style.opacity=u*(p.noteDim!==undefined?lerp(1,.38,prog(t,p.noteDim,p.noteDim+.4)):1);nt.style.transform=`translateX(${(1-u)*(o.side==='r'?18:-18)}px)`})}
    if(p.tag){const tg=mk(r,'mtag',p.tag);}
    const tx=document.createElement('span'),car=document.createElement('span');car.className='mcar';if(p.col)tx.style.color=p.col;r.appendChild(tx);r.appendChild(car);if(!p.quiet)cue('type',a,b);
    on(t=>{tx.textContent=typed(text,t,a,b);car.style.opacity=(t>=a-.15&&t<b+.3)?blink(t,t<b+.05):0;r.style.display=(t>=(p.show===undefined?a-.2:p.show))?'block':'none'});return r}}}
/* a one-line prompt box that can be placed anywhere */
function pbox(g,x,y,w,ph,fs=44){const box=mk(g,'cbox',`<span class="plus">+</span><span class="ph">${ph||''}</span><span class="tx"></span><span class="ccar"></span><span class="send">${ARROW}</span>`);
  box.style.cssText+=`;left:${x}px;top:${y}px;width:${w}px;margin:0;font-size:${fs}px;height:${Math.round(fs*2.9)}px`;const sd=box.querySelector('.send');sd.style.width=sd.style.height=Math.round(fs*1.85)+'px';
  const tx=box.querySelector('.tx'),phe=box.querySelector('.ph'),car=box.querySelector('.ccar'),T=[];
  on(t=>{let s2='',ty=false;T.forEach(([text,a,b])=>{if(t>=a-.05){s2=typed(text,t,a,b);ty=t<b+.1}});tx.textContent=s2;phe.style.display=s2?'none':'inline';car.style.opacity=blink(t,ty)});
  return {el:box,send:sd,type(text,a,b){cue('type',a,b);T.push([text,a,b]);return this}}}
/* rows cut from a real help-centre table, stacked into one card: parts=[[y,h],...] in page px */
function rows(g,img,x,y,Z,parts,x0=324,w=811){const c=mk(g,'rowc','',`left:${x}px;top:${y}px;width:${w*Z}px`);let yy=0;
  parts.forEach(([py,ph])=>{const d=mk(c,'','',`position:absolute;left:0;top:${yy}px`);d.id='cr'+(++_n);const cr=mkCrop(d.id,img,x0,py,w,ph,Z);cr.el.style.border='0';cr.el.style.borderRadius='0';cr.el.style.boxShadow='none';yy+=ph*Z});
  c.style.height=yy+'px';return {el:c,h:yy,Z,x0,
    ring(px,ly,r,t0){const e=mk(c,'ringh','',`left:${(px-x0)*Z-r}px;top:${ly*Z-r}px;width:${2*r}px;height:${2*r}px`);cue('tick',t0);on(t=>{const u=eo(prog(t,t0,t0+.3));e.style.opacity=u;e.style.transform=`scale(${lerp(1.5,1,u)})`});return e},
    col(px,pw,t0){const e=mk(c,'colh','',`left:${(px-x0)*Z}px;top:3px;width:${pw*Z}px;height:${yy-9}px`);on(t=>{e.style.opacity=eo(prog(t,t0,t0+.35))});return e},
    box(px,ly,pw,ph,t0){const e=mk(c,'hl','',`left:${(px-x0)*Z}px;top:${ly*Z}px;width:${pw*Z}px;height:${ph*Z}px`);cue('tick',t0);on(t=>showHL(e,t,t0,1e9));return e}}}
/* the two real plan tables: what needs a paid plan */
function planCards(g,o){const Z=1.9,x=(1920-811*Z)/2,A=rows(g,'cl_art.jpg',x,o.y1,Z,o.create?[[743,31],[774,61],[1305,61.5]]:[[743,31],[1305,61.5]]),B=rows(g,'cl_share.jpg',x,o.y2,Z,[[394,92.5]]),k=o.create?61:0;
  enter(A.el,o.a,{dy:26});enter(B.el,o.b,{dy:26,f:1});A.col(460,112,o.a+.5);A.ring(516,31+k+30.5,34,o.store);B.col(521,102,o.b+.4);B.ring(572,31+30.5,34,o.share);if(o.create&&o.createAt!==undefined)A.box(327,34,243,55,o.createAt);return {A,B}}
function phone(g,img,x,y,h){PRELOAD.push('../real/'+img);return mk(g,'phone','',`left:${x}px;top:${y}px;width:${Math.round(h*390/844)}px;height:${h}px;background-image:url(../real/${img})`)}
/* a small drawn stand-in for an app (illustration, not the real one) */
function mini(g,x,y,w,o={}){const n=o.n===undefined?3:o.n,rh=o.rh||w*.15,gap=w*.035,top=o.head===false?w*.07:w*.17,h=o.h||(top+n*(rh+gap)+w*.04),c=mk(g,'minia','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);
  if(o.head!==false)mk(c,'','',`position:absolute;left:${w*.07}px;top:${w*.07}px;width:${w*.26}px;height:${w*.045}px;border-radius:4px;background:#6a6862`);const R=[];
  for(let i=0;i<n;i++){const r=mk(c,'mrow','',`left:${w*.07}px;right:${w*.07}px;top:${top+i*(rh+gap)}px;height:${rh}px`);
    R.push({r,ck:mk(r,'mck'+(o.on&&o.on.includes(i)?' on':''),'',`width:${rh*.56}px;height:${rh*.56}px;left:${rh*.22}px;top:${rh*.2}px`),bar:mk(r,'mbar','',`left:${rh*1.05}px;top:${rh*.4}px;width:${30+((i*37)%32)}%;height:${rh*.2}px`),num:mk(r,'mnum','',`right:${rh*.26}px;top:${rh*.28}px;width:${rh*.3}px;height:${rh*.44}px`)})}
  return {el:c,R,w,h}}
const BRIEF='Just me, on my phone and my laptop. I can add a habit. I can tick it off for today. I can see my streak for each one. Clean and calm. Dark. Big buttons I can hit with my thumb. No accounts. No sign-up. No ads. Build this as an artifact.';
