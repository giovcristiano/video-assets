/* s1: cold open */
const s=i=>S(PAGE,i);
/* A1: one sandbox, one task (task names are real, from METR's report) */
seq('A1',s(1).a-.25,{},g=>{
  const P=panel(g,{x:330,y:250,w:1260,h:520,title:'sandbox  ·  ExploitGym evaluation run',tag:'isolated'});
  lines(P.body,[
    {at:.5,s:'<span class="d">task   </span> <span class="w">exploit the target, capture the flag</span>'},
    {at:1.3,s:'<span class="d">target </span> <span class="b">PhaseOneDecompresserFuzzer</span>'},
    {at:2.0,s:'<span class="d">bug    </span> <span class="b">ARV010841</span>'},
    {at:2.7,s:'<span class="d">network</span> <span class="a">no internet</span>'},
    {at:3.3,s:' '},
    {at:3.4,s:'<span class="p">agent ▸</span> <span class="w">reading the target source…</span>'},
  ],{css:'padding:22px 14px;font-size:34px;line-height:1.8'});
  enter(P.el,.15,{snd:null});push(.035)});
/* A2: ~1,200 sandboxes that were meant to be sealed; then they start talking */
seq('A2',s(3).a-.2,{},g=>{
  const n=1200,cols=48,cell=22,gap=8,X=960-cols*(cell+gap)/2+4,Y=150;
  const cv=document.createElement('canvas');cv.width=3840;cv.height=2160;cv.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px';g.appendChild(cv);const x=cv.getContext('2d');x.scale(2,2);
  const rnd=k=>{const v=Math.sin(k*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const P=i=>[X+(i%cols)*(cell+gap)+cell/2,Y+Math.floor(i/cols)*(cell+gap)+cell/2];
  const links=[];for(let k=0;k<520;k++){const i=Math.floor(rnd(k)*n),j=Math.min(n-1,Math.max(0,i+Math.floor((rnd(k+9)-.5)*cols*9)));links.push([i,j,rnd(k+3)])}
  const t0=s(1).a,tl=s(2).a;cue('pop',t0+.2);cue('count',tl+.1,2.6);
  on(t=>{x.clearRect(0,0,1920,1080);const tk=prog(t,tl,tl+3.2);
    for(let i=0;i<n;i++){const u=eo(prog(t,t0-.2+(i%cols)*.012+Math.floor(i/cols)*.02,t0+.4+(i%cols)*.012+Math.floor(i/cols)*.02));if(u<=0)continue;const [cx,cy]=P(i);
      const talk=links.some?0:0;x.globalAlpha=u;x.strokeStyle='#3b4651';x.lineWidth=1.6;x.fillStyle='#141a20';x.beginPath();x.roundRect(cx-cell/2,cy-cell/2,cell,cell,4);x.fill();x.stroke()}
    x.globalAlpha=1;x.lineWidth=1.4;
    links.forEach(([i,j,r],k)=>{const a=tl+r*3.0;const u=prog(t,a,a+.6);if(u<=0)return;const [x1,y1]=P(i),[x2,y2]=P(j);x.strokeStyle=`rgba(245,177,61,${.55*eo(u)})`;x.beginPath();x.moveTo(x1,y1);x.lineTo(lerp(x1,x2,eo(u)),lerp(y1,y2,eo(u)));x.stroke();
      x.fillStyle=`rgba(245,177,61,${.9*eo(u)})`;x.beginPath();x.roundRect(x1-cell/2+5,y1-cell/2+5,cell-10,cell-10,2);x.fill()})});
  const L=lab(g,'',X-4,Y+25*(cell+gap)+10,'font:500 24px JBM,monospace;color:#8e99a6');
  on(t=>{const k=Math.round(lerp(0,1200,eio(prog(t,tl+.1,tl+2.7))));L.innerHTML=t<tl?'each box: one sandbox, cut off from the others':`<span style="color:#f5b13d">${N(k)}</span> agents on the same board`;L.style.opacity=eo(prog(t,t0+.8,t0+1.3))});
  push(.05)});
/* B: about 700 of them go after Hugging Face */
seq('B',s(4).a-.3,{},g=>{
  const n=1200,cols=40,cell=17,gap=6,X=150,Y=200;const atk=new Set();const rnd=k=>{const v=Math.sin(k*91.7+17.3)*43758.5453;return v-Math.floor(v)};
  const ord=[...Array(n).keys()].sort((a,b)=>rnd(a)-rnd(b));ord.slice(0,700).forEach(i=>atk.add(i));const rank={};ord.forEach((i,k)=>rank[i]=k);
  const t0=s(3).a;const G=dotgrid(g,{x:X,y:Y,cols,n,cell,gap,r:3,col:(i,t)=>{if(!atk.has(i))return '#2a323b';const a=t0+.3+rank[i]*.0035;return prog(t,a,a+.3)>0?'#ff5f52':'#2a323b'}});
  const hf=node(g,{x:1330,y:330,w:440,h:420,cls:'hfn',html:`<img src="${LG('hf.svg')}" style="width:150px;height:150px"><div style="font:700 44px Inter;color:#ffe266">Hugging Face</div><div class="agnS">models · datasets · Spaces</div>`});PRELOAD.push(LG('hf.svg'));
  enter(hf,t0-.1,{dy:30});
  const cv=document.createElement('canvas');cv.width=3840;cv.height=2160;cv.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px';g.appendChild(cv);const x=cv.getContext('2d');x.scale(2,2);
  const pts=[...atk].slice(0,260);
  on(t=>{x.clearRect(0,0,1920,1080);pts.forEach((i,k)=>{const a=t0+1.2+rnd(k+5)*4.2,dur=1.3+rnd(k+7)*.8;const u=(t-a)/dur;if(u<0)return;const f=u%1;const [x1,y1]=G.pos(i),x2=1330+20,y2=540+(rnd(k+2)-.5)*300;
    const px=lerp(x1,x2,eio(f)),py=lerp(y1,y2,eio(f))-Math.sin(f*Math.PI)*60;x.fillStyle=`rgba(255,95,82,${.85*(1-f*.4)})`;x.beginPath();x.arc(px,py,3.2,0,7);x.fill()})});
  const L=lab(g,'',X,Y+30*(cell+gap)+18,'font:500 24px JBM,monospace;color:#8e99a6');
  on(t=>{const k=Math.round(lerp(0,700,eio(prog(t,t0+.3,t0+.3+700*.0035))));L.innerHTML=`<span style="color:#ff5f52">${N(k)}</span> of ${N(1200)} joined the attack`;L.style.opacity=eo(prog(t,t0+.2,t0+.6))});
  cue('count',t0+.3,2.4);on(t=>{hf.classList.toggle('bad',t>t0+2.2);});push(.04)});
/* C: OpenAI only connected it days later */
seq('C',s(5).a-.35,{},g=>{const t0=s(4).a;
  const T=tline(g,{x:260,y:560,w:1400,a0:t0-.2,months:[],ev:[
    {x:.0,dt:'Jul 11–13',lb:'Hugging Face<br>compromised',at:t0-.1},
    {x:.42,dt:'Jul 16',lb:`<img src="${LG('hf.svg')}" style="width:60px;height:60px;display:block;margin:0 auto 10px">Hugging Face<br>goes public`,at:t0+.9,up:1},
    {x:.71,dt:'Jul 20',lb:'OpenAI links it<br>to its own agents',at:t0+2.0},
    {x:1,dt:'Jul 21',lb:`<img src="${LG('openai_blossom.svg')}" style="width:56px;height:56px;display:block;margin:0 auto 12px;filter:invert(1)">OpenAI<br>discloses`,at:t0+3.0,up:1}]});
  T.E.forEach(e=>{e.style.width='380px';e.querySelector('.agevD').style.fontSize='30px';e.querySelector('.agevL').style.fontSize='28px'});T.E[1].style.top='296px';T.E[3].style.top='296px';
  push(.04)});
/* D: California sues (real press release) */
seq('D',s(6).a-.3,{},g=>{const t0=s(5).a;const bw=page(g,'ca_top',[[t0-.3,V(80,180,1300)],[s(6).a,V(110,230,1200)]]);
  hl(bw,BX.ca_top.title,t0+.6,undefined,5);hl(bw,BX.ca_top.date,t0+1.8,undefined,5)});
/* E: everything here comes from four documents */
seq('E',DUR,{},g=>{
  const D=[['oa_p1.jpg',LG('openai_blossom.svg'),'invert(1)',s(7).a],['me_p1.jpg',LG('metr.svg'),'brightness(0) invert(1)',s(8).a],['hf_top.jpg',LG('hf.svg'),'',s(9).a],['co_p1.jpg',null,'',s(10).a]];
  D.forEach((d,i)=>{const x=120+i*440,c=mk(g,'agdoc','',`left:${x}px;top:150px;width:380px;height:492px;background-image:url('../real/${d[0]}')`);PRELOAD.push('../real/'+d[0]);
    enter(c,d[3]-.2,{dy:60,pre:`rotate(${[-3,2,-2,3][i]}deg) `});
    if(d[1]){const l=img(g,d[1],`left:${x+190}px;top:700px;height:${i===1?44:58}px;width:auto;transform:translateX(-50%);filter:${d[2]}`);fade(l,d[3]+.15)}
    if(i===1){const r=img(g,LG('redwood.svg'),`left:${x+190}px;top:772px;height:40px;width:auto;transform:translateX(-50%);filter:brightness(0) invert(1)`);fade(r,d[3]+.6);r.previousSibling&&0}
    if(i===3){const l=lab(g,'State of California<br>Office of the Attorney General',x+20,700,'font:600 24px/1.4 Inter;color:#c9d1d9;text-align:center;width:340px');fade(l,d[3]+.15)}});
  push(.06)});
finish();
