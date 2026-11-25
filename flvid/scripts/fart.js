/* fart.js: the illustrated short film "The Keeper" (original drawings, 480x270 viewBox). art(kind,o) -> svg markup; artTick(svg,t) moves it. */
let _aid=0;
const PAL={sky1:'#1c2a52',sky2:'#3b4e86',dusk:'#e9a15e',sea1:'#1d3a66',sea2:'#0f2446',rock:'#1a2036',rock2:'#262e4a',white:'#eef0f4',band:'#2c3a62',lamp:'#ffd27a',brass:'#d29a46',brass2:'#9c6a2a',night1:'#0b1226',night2:'#18223e'};
/* Pip, a small brass robot. origin at the feet, ~110 units tall at s=1 */
function pipG(x,y,s,o={}){const id=o.id,eye=o.eye||1,open=o.open?1:0,lk=o.look||0;
  return `<g transform="translate(${x} ${y}) scale(${s*(o.flip?-1:1)} ${s})" ${o.attr||''}>
  <ellipse cx="0" cy="1" rx="30" ry="5" fill="#000" opacity=".28"/>
  <rect x="-15" y="-20" width="10" height="19" rx="4" fill="${PAL.brass2}"/><rect x="5" y="-20" width="10" height="19" rx="4" fill="${PAL.brass2}"/>
  <ellipse cx="-10" cy="-1" rx="9" ry="4.5" fill="#6f4a1d"/><ellipse cx="10" cy="-1" rx="9" ry="4.5" fill="#6f4a1d"/>
  <g ${o.armL||''}><path d="M-25 -54 Q-38 -44 -36 -30" fill="none" stroke="${PAL.brass2}" stroke-width="8" stroke-linecap="round"/><circle cx="-36" cy="-28" r="5.5" fill="#7a5222"/></g>
  <g ${o.armR||''}><path d="${o.wave?'M25 -54 Q40 -62 42 -80':'M25 -54 Q38 -44 36 -30'}" fill="none" stroke="${PAL.brass2}" stroke-width="8" stroke-linecap="round"/><circle cx="${o.wave?42:36}" cy="${o.wave?-82:-28}" r="5.5" fill="#7a5222"/>${o.cloth?'<path d="M31 -30 l12 -4 l3 10 l-12 3z" fill="#e9e2d0"/>':''}</g>
  <rect x="-27" y="-64" width="54" height="47" rx="13" fill="url(#br${id})"/>
  <rect x="-27" y="-64" width="54" height="47" rx="13" fill="none" stroke="#7a5222" stroke-width="2"/>
  <rect x="-12" y="-52" width="24" height="21" rx="4" fill="#5c3d17"/>
  <rect x="-10" y="-50" width="20" height="17" rx="3" fill="${PAL.lamp}" opacity="${open?1:.18}" data-a="${open?'glow':''}"/>
  ${open?`<circle cx="0" cy="-41" r="30" fill="url(#gl${id})" opacity=".9" data-a="glow"/>`:''}
  <circle cx="-20" cy="-57" r="1.8" fill="#7a5222"/><circle cx="20" cy="-57" r="1.8" fill="#7a5222"/><circle cx="-20" cy="-24" r="1.8" fill="#7a5222"/><circle cx="20" cy="-24" r="1.8" fill="#7a5222"/>
  <rect x="-5" y="-70" width="10" height="8" rx="2" fill="#7a5222"/>
  <rect x="-23" y="-101" width="46" height="34" rx="15" fill="url(#br${id})" stroke="#7a5222" stroke-width="2"/>
  <line x1="0" y1="-101" x2="0" y2="-111" stroke="#7a5222" stroke-width="2.5"/><circle cx="0" cy="-113" r="3.6" fill="${PAL.lamp}"/>
  <circle cx="0" cy="-84" r="${11*eye+2}" fill="#f3e7c9"/><circle cx="0" cy="-84" r="${11*eye}" fill="url(#ey${id})"/><circle cx="${1.5*eye+lk}" cy="-84" r="${4.6*eye}" fill="#0d1726"/><circle cx="${-3.5*eye+lk}" cy="${-88-1*eye}" r="${2.4*eye}" fill="#fff"/>
  <circle cx="-19" cy="-84" r="2.4" fill="#7a5222"/><circle cx="19" cy="-84" r="2.4" fill="#7a5222"/></g>`}
function defs(id){return `<defs>
  <linearGradient id="br${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7b45e"/><stop offset=".55" stop-color="${PAL.brass}"/><stop offset="1" stop-color="${PAL.brass2}"/></linearGradient>
  <radialGradient id="ey${id}" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#c6ecff"/><stop offset=".6" stop-color="#5fb3e8"/><stop offset="1" stop-color="#2a5f93"/></radialGradient>
  <radialGradient id="gl${id}"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".4" stop-color="#ffc35c" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
  <linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.sky1}"/><stop offset=".62" stop-color="${PAL.sky2}"/><stop offset=".92" stop-color="${PAL.dusk}"/></linearGradient>
  <linearGradient id="st${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0f1e"/><stop offset="1" stop-color="#26304e"/></linearGradient>
  <linearGradient id="se${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PAL.sea1}"/><stop offset="1" stop-color="${PAL.sea2}"/></linearGradient>
  <linearGradient id="bm${id}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>
  <linearGradient id="bmr${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></linearGradient>
  <linearGradient id="fg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb0cc" stop-opacity="0"/><stop offset=".5" stop-color="#9fb0cc" stop-opacity=".38"/><stop offset="1" stop-color="#9fb0cc" stop-opacity=".1"/></linearGradient>
  <radialGradient id="ln${id}"><stop offset="0" stop-color="#fff4cf"/><stop offset=".45" stop-color="#ffd27a"/><stop offset="1" stop-color="#c77f2a"/></radialGradient>
  <clipPath id="cp${id}"><rect width="480" height="270"/></clipPath></defs>`}
const waves=(y,col,op,s,amp=4,per=60)=>{let d=`M-60 ${y}`;for(let x=-60;x<=540;x+=per)d+=` q${per/4} ${-amp} ${per/2} 0 t${per/2} 0`;return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" opacity="${op}" data-a="wave" data-s="${s}" data-w="${per}"/>`};
const gull=(x,y,s,sp)=>`<g data-a="gull" data-s="${sp}" data-x="${x}" data-y="${y}"><path d="M-7 0 q3.5 -4 7 0 q3.5 -4 7 0" fill="none" stroke="#1b2340" stroke-width="1.8" stroke-linecap="round" transform="scale(${s})"/></g>`;
function tower(o){const lit=o.lit,c=o.c||PAL.white;return `<g>
  <path d="M318 196 L325 98 L345 98 L352 196 Z" fill="${c}"/><path d="M321.8 150 L348.2 150 L349 162 L321 162 Z" fill="${PAL.band}"/><path d="M324 112 L346 112 L346.7 124 L323.3 124 Z" fill="${PAL.band}"/>
  <rect x="320" y="93" width="30" height="6" rx="1.5" fill="#39466e"/><rect x="326" y="72" width="18" height="21" rx="2" fill="${lit?PAL.lamp:'#33405f'}" ${lit?'data-a="glow"':''} ${o.flick?'data-a="flick"':''}/>
  <path d="M323 72 L335 58 L347 72 Z" fill="#39466e"/><circle cx="335" cy="56" r="2.6" fill="#39466e"/>
  ${lit?`<circle cx="335" cy="82" r="26" fill="url(#gl${o.id})" data-a="glow"/>`:''}
  <rect x="331" y="170" width="8" height="14" rx="4" fill="#39466e"/></g>`}
const beam=(id)=>`<g data-a="beam" data-cx="335" data-cy="82"><path d="M335 78 L-40 40 L-40 124 L335 86 Z" fill="url(#bm${id})"/><path d="M335 78 L560 50 L560 112 L335 86 Z" fill="url(#bmr${id})"/></g>`;
const cliff=`<path d="M265 270 L270 214 Q282 196 300 192 L380 188 Q410 186 430 200 L480 206 L480 270 Z" fill="${PAL.rock}"/><path d="M300 192 L380 188 Q395 188 405 194 L360 200 Q320 202 300 192Z" fill="${PAL.rock2}"/>`;
const stars=n=>{let s='';for(let i=0;i<n;i++){const x=(i*97.3)%480,y=(i*53.7)%110;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i%3)*.4+.6}" fill="#fff" opacity="${.25+(i%4)*.12}" data-a="tw" data-p="${i}"/>`}return s};
const rain=(n,col='#a9bddf')=>{let s='<g data-a="rain" data-s="260">';for(let i=0;i<n;i++){const x=(i*37.1)%520-20,y=(i*71.3)%270-270;s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x-6).toFixed(1)}" y2="${(y+16).toFixed(1)}" stroke="${col}" stroke-width="1.3" opacity=".55"/><line x1="${x.toFixed(1)}" y1="${(y+270).toFixed(1)}" x2="${(x-6).toFixed(1)}" y2="${(y+286).toFixed(1)}" stroke="${col}" stroke-width="1.3" opacity=".55"/>`}return s+'</g>'};
const clouds=(op,col)=>`<g data-a="drift" data-s="6" opacity="${op}"><ellipse cx="80" cy="40" rx="120" ry="34" fill="${col}"/><ellipse cx="220" cy="28" rx="140" ry="38" fill="${col}"/><ellipse cx="400" cy="44" rx="130" ry="36" fill="${col}"/><ellipse cx="560" cy="30" rx="120" ry="34" fill="${col}"/></g>`;
const ship=(x,y,s,lights)=>`<g transform="translate(${x} ${y}) scale(${s})" data-a="${lights==='turn'?'shipturn':'bobs'}"><path d="M-40 0 L40 0 L30 12 L-34 12 Z" fill="#141a2e"/><rect x="-22" y="-14" width="30" height="14" fill="#141a2e"/><rect x="-6" y="-34" width="3" height="22" fill="#141a2e"/><rect x="14" y="-26" width="3" height="16" fill="#141a2e"/>
  <circle cx="-16" cy="-7" r="2" fill="#ffd27a"/><circle cx="-8" cy="-7" r="2" fill="#ffd27a"/><circle cx="0" cy="-7" r="2" fill="#ffd27a"/><circle cx="-4.5" cy="-36" r="2.2" fill="#ff6a5a" data-a="glow"/></g>`;
/* kinds: cliff lamp storm ship stairs relight pip pip2 pip3 title  ;  o.still = no motion */
function art(kind,o={}){const id=++_aid,P=[];let b='';
  if(kind==='storm2')kind='storm',o.heavy=1;
  if(kind==='cliff'||kind==='storm'||kind==='relight'){const st=kind!=='cliff';
    b+=`<rect width="480" height="270" fill="url(#${st?'st':'sk'}${id})"/>`+(st?'':stars(26))+(st?clouds(.95,'#1a2238')+clouds(.7,'#242e4c').replace('data-s="6"','data-s="11"'):'');
    if(kind==='cliff')b+=`<circle cx="120" cy="196" r="34" fill="#ffcf8a" opacity=".55"/>`;
    b+=`<rect y="196" width="480" height="74" fill="url(#se${id})"/>`+waves(206,'#5f7fb6',.55,14)+waves(222,'#4d6ba2',.6,22,5,70)+waves(242,'#3d5a8f',.7,30,6,80);
    if(kind!=='storm')b+=beam(id);
    b+=cliff+tower({lit:kind!=='storm',id,flick:kind==='storm'});
    if(kind==='cliff')b+=gull(60,70,1,16)+gull(150,52,.8,12)+gull(230,84,.9,19);
    if(kind==='relight')b+=pipG(335,92,.16,{id,open:1})+ship(110,214,.9,'turn');
    if(st)b+=rain(o.heavy?150:kind==='storm'?70:40)+(o.heavy?rain(90,'#c9d8f2').replace('data-s="260"','data-s="340"'):'')+`<rect width="480" height="270" fill="#cfe0ff" opacity="0" data-a="flash"/>`}
  else if(kind==='ship'){b+=`<rect width="480" height="270" fill="url(#st${id})"/><rect y="168" width="480" height="102" fill="url(#se${id})"/>`+waves(178,'#4d6ba2',.5,12,4,70)+waves(200,'#3d5a8f',.6,20,5,80)+waves(230,'#2e4a7c',.7,28,6,90)+ship(250,170,1.25)+`<rect x="-20" y="100" width="720" height="140" fill="url(#fg${id})" data-a="drift" data-s="5"/>`+rain(30)}
  else if(kind==='lamp'){b+=`<rect width="480" height="270" fill="#10182e"/>`;for(let i=0;i<4;i++)b+=`<rect x="${20+i*120}" y="20" width="100" height="130" rx="4" fill="#1d2b55"/><rect x="${20+i*120}" y="20" width="100" height="130" rx="4" fill="none" stroke="#2b3456" stroke-width="5"/>`;
    b+=stars(14).replace(/cy="(\d+(\.\d+)?)"/g,(m,v)=>`cy="${(+v*0.9+28).toFixed(1)}"`)+`<rect y="150" width="480" height="120" fill="#1a1f33"/><rect y="150" width="480" height="6" fill="#2b3456"/>`;
    b+=`<circle cx="230" cy="120" r="86" fill="url(#gl${id})" data-a="glow"/><ellipse cx="230" cy="120" rx="58" ry="70" fill="url(#ln${id})"/>`;for(let r=14;r<70;r+=11)b+=`<ellipse cx="230" cy="120" rx="${r*.83}" ry="${r}" fill="none" stroke="#fff3cf" stroke-width="1.6" opacity=".55"/>`;
    b+=`<rect x="200" y="186" width="60" height="22" rx="3" fill="#2b3456"/>`+pipG(330,236,.95,{id,cloth:1,armR:'data-a="polish"'})}
  else if(kind==='stairs'){b+=`<rect width="480" height="270" fill="#141c34"/><rect x="190" width="100" height="270" fill="#1b2442"/>`;
    for(let i=0;i<11;i++){const y=268-i*26,x=i%2?150:250;b+=`<path d="M${i%2?290:190} ${y} L${x+(i%2?0:80)} ${y-8} L${x+(i%2?0:80)} ${y} Z" fill="#2c3760"/><rect x="${i%2?150:250}" y="${y-8}" width="80" height="8" fill="#3a4877"/>`}
    b+=`<rect x="236" width="8" height="270" fill="#2c3760"/>`+`<g data-a="climb">`+pipG(0,0,.62,{id,open:1})+`</g>`}
  else if(kind==='window'){b+=`<rect width="480" height="270" fill="#0f1529"/><rect x="40" y="26" width="250" height="170" rx="10" fill="url(#st${id})"/><rect x="40" y="130" width="250" height="66" fill="url(#se${id})"/>`+`<g clip-path="url(#wc${id})">`+waves(140,'#4d6ba2',.5,12,4,70)+waves(165,'#3d5a8f',.6,20,5,80)+ship(150,128,.8)+`<rect x="-20" y="80" width="720" height="110" fill="url(#fg${id})" data-a="drift" data-s="5"/>`+rain(26)+`</g>`+
    `<rect x="40" y="26" width="250" height="170" rx="10" fill="none" stroke="#2b3456" stroke-width="9"/><line x1="165" y1="26" x2="165" y2="196" stroke="#2b3456" stroke-width="7"/><line x1="40" y1="110" x2="290" y2="110" stroke="#2b3456" stroke-width="7"/>`+
    `<rect y="200" width="480" height="70" fill="#1a1f33"/><rect y="200" width="480" height="5" fill="#2b3456"/>`+pipG(370,246,.95,{id,look:-4,open:1})+`<defs><clipPath id="wc${id}"><rect x="40" y="26" width="250" height="170" rx="10"/></clipPath></defs>`}
  else if(kind==='pip'||kind==='pip2'||kind==='pip3'){b+=`<rect width="480" height="270" fill="#d6d9df"/><ellipse cx="240" cy="236" rx="120" ry="10" fill="#bfc3cb"/>`+pipG(240,232,1.75,{id,eye:kind==='pip3'?1.3:1,look:kind==='pip2'?4:0,wave:kind==='pip2',attr:'data-a="breathe"'})}
  else if(kind==='title'){b+=`<rect width="480" height="270" fill="#0a0f1e"/>`+stars(30)+`<text x="240" y="146" text-anchor="middle" font-family="Newsreader,Georgia,serif" font-size="44" font-weight="500" fill="#f3e3bf" letter-spacing="3">The Keeper</text>`}
  else if(kind==='blank'){b+=`<rect width="480" height="270" fill="#1b1c20"/>`}
  return `<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">${defs(id)}<g clip-path="url(#cp${id})">${b}</g></svg>`}
/* move everything tagged data-a. t = seconds since the clip started playing */
function artTick(root,t){const L=root._al||(root._al=[...root.querySelectorAll('[data-a]')].filter(e=>e.getAttribute('data-a')));
  for(const e of L){const a=e.getAttribute('data-a'),s=+(e.getAttribute('data-s')||1);
    if(a==='wave'){const w=+e.getAttribute('data-w');e.setAttribute('transform',`translate(${-((t*s)%w)} 0)`)}
    else if(a==='beam'){const k=Math.cos(t*1.1);e.setAttribute('transform',`translate(335 82) scale(${k.toFixed(3)} 1) translate(-335 -82)`);e.setAttribute('opacity',(.35+.65*Math.abs(k)).toFixed(3))}
    else if(a==='gull'){const x0=+e.getAttribute('data-x'),y0=+e.getAttribute('data-y'),x=((x0+t*s)%560)-40,f=1+.35*Math.sin(t*7+x0);e.setAttribute('transform',`translate(${x.toFixed(1)} ${(y0+Math.sin(t*1.3+x0)*3).toFixed(1)}) scale(1 ${f.toFixed(2)})`)}
    else if(a==='rain'){e.setAttribute('transform',`translate(${((t*s*.25)%40).toFixed(1)} ${((t*s)%270).toFixed(1)})`)}
    else if(a==='drift'){e.setAttribute('transform',`translate(${(-(t*s)%160).toFixed(1)} 0)`)}
    else if(a==='glow'){e.setAttribute('opacity',(.82+.18*Math.sin(t*3.1)).toFixed(3))}
    else if(a==='flick'){const v=t<1.2?(Math.sin(t*40)>0?1:.2):0;e.setAttribute('fill',v>.5?PAL.lamp:'#33405f')}
    else if(a==='flash'){const p=(t%5.3);e.setAttribute('opacity',(p>4.6&&p<4.75?.2:p>4.85&&p<4.95?.12:0).toFixed(2))}
    else if(a==='tw'){const p=+e.getAttribute('data-p');e.setAttribute('opacity',(.3+.3*Math.sin(t*1.7+p)).toFixed(2))}
    else if(a==='polish'){e.setAttribute('transform',`rotate(${(Math.sin(t*5)*14).toFixed(2)} 25 -54)`)}
    else if(a==='climb'){const u=(t*.09)%1,i=Math.floor(u*8),f=u*8-i,x=i%2?lerp(270,190,f):lerp(190,270,f);e.setAttribute('transform',`translate(${x.toFixed(1)} ${(250-u*190-Math.abs(Math.sin(t*6))*3).toFixed(1)}) scale(${i%2?-1:1} 1)`)}
    else if(a==='breathe'){e.setAttribute('transform',e.getAttribute('transform').replace(/translate\([^)]*\)/,`translate(240 ${(232-Math.abs(Math.sin(t*1.4))*2.5).toFixed(2)})`))}
    else if(a==='bobs'){e.setAttribute('transform',e.getAttribute('transform').replace(/rotate\([^)]*\)|$/,` rotate(${(Math.sin(t*1.2)*2).toFixed(2)})`))}
    else if(a==='shipturn'){const b=e._b||(e._b=e.getAttribute('transform'));e.setAttribute('transform',b+` rotate(${(Math.sin(t*1.1)*2).toFixed(2)}) scale(${lerp(1,-1,eio(clamp((t-2)/3,0,1))).toFixed(3)} 1)`)}}}
