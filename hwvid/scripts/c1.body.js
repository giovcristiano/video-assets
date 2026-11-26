/* c1: guess the next word */
const s=i=>S(PAGE,i);
chapter(1,s(2).a-.3);
seq('A1',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;
  [['oai',560],['ant',900],['goo',1240]].forEach(([l,x],i)=>{const e=logo(g,l,x,210,110);enter(e,t2+i*.2,{dy:24})});
  const en=node(g,'<div style="font:600 40px Inter;color:#eef1f5">large language model</div><small>the engine underneath</small>',0,600,{at:t3-.1,css:'left:960px;transform:translateX(-50%);padding:34px 56px;text-align:center'});en.classList.add('on');
  const sv=svgLayer(g);[615,955,1295].forEach((x,i)=>wire(sv,{x1:x,y1:345,x2:960,y2:590,c:-40,a:t2+.7+i*.12,col:'#3d5163',w:4,flow:'4 14',speed:50}));push(.04)});
seq('A2',s(5).a-.3,{},g=>{const t4=s(4).a;qcard(g,{x:300,y:170,w:1320,logo:'openai_blossom.svg',src:'help.openai.com',title:'How ChatGPT and our foundation models are developed',
  body:'During training, the model analyzes relationships within this data, such as how words typically appear together in context, and uses that understanding to <mark>predict the next most likely word when generating a response, one word at a time.</mark>',at:t4-.2,hls:[[0,W(PAGE,4,'predicts',-.1)]]});push(.03)});
seq('B1',s(7).a-.3,{},g=>{const t5=s(5).a;qcard(g,{x:300,y:250,w:1320,logo:'openai_blossom.svg',src:'help.openai.com',title:'How ChatGPT and our foundation models are developed',
  body:'For example, during the model’s learning process (known as “training”), the model might be tasked with completing a sentence like: <mark>“Instead of turning left, she turned ___.”</mark>',at:t5-.2,hls:[[0,t5+.9]]});push(.03)});
seq('B2',s(10).a-.3,{},g=>{const t6=s(7).a,t8=s(8).a;const P=['Instead',' of',' turning',' left',',',' she',' turned',' ___'];
  const T=toks(g,P,0,250,{fs:72,at:t6-.3,split:t6+.3,ctr:true});const last=T.C[7];
  probs(g,[{w:' right',p:.86},{w:' back',p:.05},{w:' around',p:.04},{w:' away',p:.02}],560,500,{at:t6+.6,pick:0,pickAt:t8-.05,w:560,labW:220});
  on(t=>{last.tx.textContent=t<t8?' ___':' right';last.c.style.opacity=t<t8?.35+.65*blink(t,false):1;last.c.style.borderColor=t<t8?'rgba(126,224,195,.25)':TEAL});cue('pop',t8);push(.03)});
RA('C1',s(12).a-.3,'hw_g_auto',[['auto',s(11).a+.2]],{x:330,up:220,w:1080});
seq('C2',s(13).a-.3,{},g=>{const t12=s(12).a;const ph=mk(g,'hwBox','','left:250px;top:150px;width:420px;height:800px;border-radius:56px');
  const fld=mk(ph,'','See you','position:absolute;left:34px;right:34px;top:420px;height:80px;border-radius:22px;background:#161b23;font:500 34px Inter;color:#eef1f5;display:flex;align-items:center;padding:0 24px');
  const bar=mk(ph,'','','position:absolute;left:18px;right:18px;top:540px;height:74px;border-radius:16px;background:#1b212b;display:flex;justify-content:space-around;align-items:center;font:500 28px Inter;color:#c6ced8');
  ['soon','tomorrow','later'].forEach(w=>mk(bar,'',w));for(let r=0;r<3;r++)mk(ph,'','',`position:absolute;left:24px;right:24px;top:${640+r*48}px;height:36px;border-radius:9px;background:repeating-linear-gradient(90deg,#1b212b 0 30px,transparent 30px 36px)`);
  enter(ph,t12-.2,{dy:40});const arr=mk(g,'hwBig','<svg width="160" height="60" viewBox="0 0 160 60"><path d="M6 30h140M120 8l26 22-26 22" fill="none" stroke="#7ee0c3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>','left:760px;top:520px');fade(arr,t12+1.4);
  probs(g,[{w:' soon',p:.38},{w:' tomorrow',p:.24},{w:' later',p:.17},{w:' there',p:.09},{w:' tonight',p:.06},{w:' then',p:.03}],1000,300,{at:t12+1.9,w:420,labW:240,gap:72});push(.04)});
seq('D',s(19).a-.3,{},g=>{const t15=s(15).a,P=words('Black holes form when massive stars run out of fuel and collapse under their own gravity.'),T=steps(P.length,s(15).a+.6,s(18).a+.4);
  const bx=mk(g,'hwBox','','left:150px;top:200px;width:980px;height:560px');cap(g,'the answer so far',190,160);
  writer(g,200,250,P,T,{w:880,fs:50});
  const md=node(g,'<div style="font:600 34px Inter">model</div><small>scores every next token</small>',1310,250,{at:s(14).a});md.classList.add('on');
  const bars=[];for(let k=0;k<4;k++)bars.push(mk(g,'','',`position:absolute;left:1320px;top:${420+k*44}px;height:26px;border-radius:7px;background:${k?'#f6c453':'#7ee0c3'}`));
  const sv=svgLayer(g);wire(sv,{d:'M1130 480 C1220 480 1220 330 1300 330',a:s(15).a,col:'#3d5163',w:4,flow:'4 14',speed:60});wire(sv,{d:'M1430 620 C1430 860 900 860 760 780',a:s(15).a+.4,col:'#7ee0c3',w:4,flow:'4 14',speed:60});
  on(t=>{let k=0;for(let i=0;i<T.length;i++)if(t>=T[i])k=i;const ph=(t-T[k])/((T[1]-T[0])||1);bars.forEach((b,j)=>{const base=[.8,.35,.22,.12][j];const wv=200*base*(1+.25*Math.sin(k*1.7+j*2.1));b.style.width=(t<s(15).a?0:wv)+'px';b.style.opacity=t<s(14).a?0:1})});push(.03)});
seq('E',DUR,{},g=>{const t19=s(19).a;chatwin(g,{x:330,y:70,w:1260,h:940,q:'Explain black holes',qa:t19-.2,qb:t19+.6,qs:t19+.9,
  ans:'A black hole is a region of space where gravity is so strong that nothing, not even light, can escape. Most form when a massive star runs out of fuel and its core collapses.',aa:t19+1.5,ab:DUR-1.2,ansY:200,afs:40});ILL(g,1450,1030);push(.04)});
finish();
