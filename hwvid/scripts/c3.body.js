/* c3: training */
const s=i=>S(PAGE,i);
chapter(3,s(2).a-.3);
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;wgrid(g,250,150,12,16,{cw:110,at:t2-.2,nudge:[t3,t3+.6,t3+1.2],seed:11});push(.05)});
seq('B',s(5).a-.3,{},g=>{const t4=s(4).a;qcard(g,{x:250,y:190,w:1420,logo:'openai_blossom.svg',src:'help.openai.com',title:'How ChatGPT and our foundation models are developed',
  body:'OpenAI’s foundation models, including the models that power ChatGPT, are developed using three primary sources of information: (1) <mark>information that is publicly available on the internet</mark>, (2) <mark>information that we partner with third parties to access</mark>, and (3) <mark>information that our users, human trainers, and researchers provide or generate</mark>.',
  at:t4-.2,hls:[[0,W(PAGE,4,'publicly')],[1,W(PAGE,4,'partners')],[2,W(PAGE,4,'users')]]});push(.03)});
seq('C1',s(6).a-.3,{},g=>{const t5=s(5).a;wgrid(g,180,170,9,13,{cw:112,at:t5-.2,nudge:[t5+2,t5+3.2],seed:5});
  node(g,'<div style="font:600 34px Inter">weights</div><small>also called parameters</small>',1300,330,{at:W(PAGE,5,'weights')}).classList.add('on');
  node(g,'<div style="font:600 34px Inter">+ code that uses them</div>',1300,560,{at:W(PAGE,5,'plus')});push(.04)});
RA('C2',s(7).a-.3,'hw_gpt3',[['title',s(6).a],['p175',W(PAGE,6,'hundred')]],{x:10,up:150,w:1180});
seq('D',s(14).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a,t9=s(9).a,t10=s(10).a,t13=s(13).a;
  const P=['The',' cat',' sat',' on',' the',' ___'];const T=toks(g,P,170,230,{fs:66,at:t7,split:t7+.3});const last=T.C[5];
  const G=[' purple',' seven',' when',' floor',' mat',' mat'],GT=[t9,t9+1.6,t10+1.2,s(11).a,s(12).a,t13];
  const bar=mk(g,'','','position:absolute;left:170px;top:520px;width:760px;height:44px;border-radius:12px;background:#141a23'),fill=mk(bar,'','','position:absolute;left:0;top:0;bottom:0;border-radius:12px;background:#7ee0c3;width:0');
  cap(g,'chance it gives the right word',170,470);ILL(g,170,580);
  wgrid(g,1240,330,5,11,{cw:104,at:t8,nudge:GT.slice(1),seed:3});const cnt=mk(g,'hwMono','','left:170px;top:700px;font-size:34px;color:#9aa4b2');
  on(t=>{let k=-1;GT.forEach((x,i)=>{if(t>=x)k=i});last.tx.textContent=k<0?' ___':G[k];last.c.style.borderColor=k>=4?TEAL:(k<0?'rgba(126,224,195,.3)':'#f4a6a6');
    const pr=[.02,.05,.12,.31,.58,.9][Math.max(0,k)];fill.style.width=(760*(k<0?0:pr))+'px';
    const n=t<t9?0:t<t13?Math.max(1,k+1):Math.floor(6+Math.pow(Math.max(0,t-t13),3)*9000);cnt.textContent=t<t9?'':'sentences seen: '+N(n)});push(.03)});
seq('E1',s(15).a-.3,{},g=>{const t14=s(14).a;const ed=mk(g,'hwBox','','left:420px;top:240px;width:1080px;height:520px');
  const L=['grammar_rules = ...','facts = ...','logic = ...'];L.forEach((l,i)=>{const e=mk(ed,'hwMono',l,`left:60px;top:${80+i*130}px;font-size:44px;color:#c6ced8`);const st=mk(ed,'','',`position:absolute;left:50px;top:${108+i*130}px;height:6px;border-radius:3px;background:#f4a6a6`);
    on(t=>{e.style.opacity=eo(prog(t,t14+.1+i*.4,t14+.4+i*.4));st.style.width=(eio(prog(t,t14+1.4+i*.3,t14+1.8+i*.3))*(l.length*26.5+20))+'px'})});cue('blip',t14+1.4);cap(g,'nobody writes these',420,800);push(.04)});
RA('E2',s(18).a-.3,'hw_tr_intro',[['prog',s(15).a+.2],['strat',s(16).a+.3],['dont',s(17).a+.3]],{x:380,up:200,w:820});
seq('F1',s(20).a-.3,{},g=>{const t19=s(19).a;qcard(g,{x:250,y:220,w:1420,logo:'openai_blossom.svg',src:'help.openai.com',title:'How ChatGPT and our foundation models are developed',
  body:'Machine learning models consist of large sets of numbers, known as “weights” or “parameters,” along with code that interprets and uses those numbers. <mark>These models do not store or retain copies of the data they are trained on.</mark>',at:s(18).a-.2,hls:[[0,t19+.2]]});push(.03)});
seq('F2',s(22).a-.3,{},g=>{const t20=s(20).a,t21=s(21).a;wgrid(g,980,200,6,11,{cw:104,at:t20-.3,nudge:[t20+.6,t20+1.4],seed:9});
  const doc=mk(g,'hwBox','','left:320px;top:290px;width:400px;height:500px;background:#eceae4');for(let k=0;k<9;k++)mk(doc,'','',`position:absolute;left:40px;top:${50+k*48}px;width:${300-(k*37)%110}px;height:16px;border-radius:8px;background:#b9b5ab`);
  const sv=svgLayer(g);wire(sv,{d:'M740 540 C840 540 860 540 960 540',a:t20+.2,col:'#7ee0c3',w:5,flow:'5 14',speed:60});
  on(t=>{const u=eio(prog(t,t21,t21+1));doc.style.opacity=(1-u)*eo(prog(t,t20-.3,t20));doc.style.transform=`scale(${lerp(1,.6,u)}) translateX(${u*120}px)`;doc.style.filter=`blur(${u*8}px)`});cap(g,'the numbers change',1180,920);cue('whoosh',t21);push(.03)});
seq('F3',DUR,{},g=>{const t22=s(22).a;qcard(g,{x:250,y:200,w:1420,logo:'openai_blossom.svg',src:'help.openai.com',title:'How ChatGPT and our foundation models are developed',
  body:'ChatGPT does not “copy and paste” from its training data, similar to how <mark>a teacher, after extensive study, can explain concepts by understanding the relationships between ideas without memorizing or reproducing the original materials verbatim.</mark>',at:t22-.3,hls:[[0,t22+.6]]});push(.03)});
finish();
