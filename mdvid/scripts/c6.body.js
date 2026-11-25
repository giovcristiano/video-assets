/* c6: the open models */
const s=i=>S(PAGE,i);
chapter(6,s(2).a-.3);
/* A: open weights = a file you download; the strongest mostly come from China */
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;
  const f=mk(g,'mdcard',`${SV(IC.file,96,'#4fd1c5',1.4)}<div class="mdcH" style="font-size:28px;margin-top:8px">model weights</div><div class="mdcS">the trained model, as files</div>`,'left:300px;top:300px;width:400px;text-align:center');enter(f,t2-.2,{dy:26,out:t3-.4});
  const dl=mk(g,'',SV(IC.down,90,'#4fd1c5',1.6),'position:absolute;left:820px;top:380px');enter(dl,W('c6',2,'download',-.2),{dy:-20,out:t3-.4});
  const pc=mk(g,'mdcard',`${SV(IC.laptop,120,'#c6ced8',1.3)}<div class="mdcH" style="font-size:28px">your own hardware</div>`,'left:1060px;top:300px;width:460px;text-align:center');enter(pc,W('c6',2,'run',-.2),{dy:26,out:t3-.4});
  const L=[['Kimi K3.1 Pro','Moonshot','China',47],['GLM-5.3','Z.ai','China',32],['Inkling 2 Small','Thinking Machines','US',31],['MiMo-V2.6-Pro','Xiaomi','China',30],['Muse Spark Open','Meta','US',25]];
  const card=mk(g,'mdcard','','left:330px;top:210px;width:1260px');card.innerHTML=`<div class="mdcS" style="margin:0 0 10px">open-weight models, Artificial Analysis Intelligence Index, 25 Nov 2026</div>`+L.map(([n,o,c,v])=>`<div style="display:flex;align-items:center;gap:20px;height:96px;border-top:1px solid #222a35"><span style="width:300px;font:600 30px Inter;color:#eef1f5">${n}</span><span style="width:260px;font:500 24px Inter;color:#9aa4b2">${o}</span><span class="cty" style="width:120px;font:600 24px JBM,monospace;color:${c==='China'?'#4fd1c5':'#9aa4b2'}">${c}</span><span class="ob" data-v="${v}" style="height:30px;border-radius:7px;background:#4fd1c5;width:0"></span><span style="font:700 28px JBM,monospace;color:#eef1f5">${v}</span></div>`).join('');
  enter(card,t3-.3,{dy:26});const ob=[...card.querySelectorAll('.ob')];on(t=>ob.forEach((b,i)=>b.style.width=(380*b.dataset.v/47*eio(prog(t,t3+i*.12,t3+.6+i*.12)))+'px'));
  push(.03)});
/* B: DeepSeek V4 */
seq('B',s(6).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a;
  const lg=img(g,LG('deepseek.svg'),'left:330px;top:210px;height:70px');fade(lg,t4-.3);const dn=lab(g,'DeepSeek V4',440,214,'font:700 52px Inter;color:#eef1f5');fade(dn,t4-.2);
  const dt=chip(g,'April 2026',440,300,'');enter(dt,W('c6',4,'April',-.2),{dy:12});
  const P=[['dp','V4-Pro',1600,'1.6 trillion','49B active'],['df','V4-Flash',284,'284 billion','13B active']];
  P.forEach(([k,n,v,l,a],i)=>{const y=430+i*230;const e=tile(g,k,330,y,170,{f:'',n});const at=W('c6',5,i?'V4-Flash':'V4-Pro',-.2);enter(e,at,{dy:20});
    const b=mk(g,'','',`position:absolute;left:560px;top:${y+60}px;height:44px;border-radius:9px;background:#4fd1c5`);const tx=lab(g,`${l} parameters <span style="color:#5f6976;font-size:20px">${a}</span>`,560,y+120,'font:700 30px JBM,monospace;color:#eef1f5');
    on(t=>{b.style.width=(1000*v/1600*eio(prog(t,at+.2,at+1)))+'px';b.style.opacity=tx.style.opacity=eo(prog(t,at,at+.3))})});
  push(.03)});
/* C: Kimi K3.1 Pro: weights on Hugging Face since 4 Nov */
seq('C',s(8).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a;const B=BX.kimi_hf;
  const bw=page(g,'kimi_hf',[[t6-.3,V(150,60,1100)],[t7,V(150,60,1100)],[s(8).a,V(170,70,1060)]]);hl(bw,B.name,t6+.4);
  [['released','October 2026',W('c6',6,'October',-.2)],['weights','4 November',W('c6',6,'fourth',-.4)]].forEach(([a,b,at],i)=>{const c=chip(g,`<span style="color:#9aa4b2">${a}</span>${b}`,1360,560+i*70,'');c.style.background='#121720';enter(c,at,{dy:12})});
  const sc=mk(g,'mdcard',`<div class="mdcS" style="margin:0">top open-weight score, Artificial Analysis</div><div style="font:700 110px JBM,monospace;color:#4fd1c5">47</div>`,'left:1180px;top:720px;width:560px;text-align:center');enter(sc,W('c6',7,'highest',-.3),{dy:20})});
/* D: Qwen */
seq('D',s(10).a-.3,{},g=>{const t8=s(8).a,t9=s(9).a;
  const p=mk(g,'mdlp','','left:330px;top:220px;height:110px;padding:0 34px');img(p,LG('qwen.png'),'position:static;height:56px');fade(p,t8-.3);
  const al=lab(g,'by Alibaba',330,350,'font:600 26px Inter;color:#9aa4b2');fade(al,t8);
  const dl=mk(g,'mdcard',`${SV(IC.down,60,'#4fd1c5',1.6)}<div class="mdcH" style="font-size:30px;margin-top:6px">most downloaded open model family</div><div class="mdcS">Alibaba's claim</div>`,'left:330px;top:440px;width:620px;text-align:center');enter(dl,W('c6',8,'downloaded',-.4),{dy:22});
  const q=tile(g,'qw',1180,250,300,{f:''});enter(q,t9-.2,{dy:26});
  const lk=chip(g,`${SV(IC.lock,26,'#f6d27a',1.8)}API only, for now`,1180,620,'gold');enter(lk,W('c6',9,'API',-.2),{dy:14});
  const d=chip(g,'16 November 2026',1180,700,'');enter(d,W('c6',9,'November',-.3),{dy:14});push(.03)});
/* E: GLM (Z.ai) and Inkling 2 Small (Thinking Machines) */
seq('E',s(11).a-.3,{},g=>{const t10=s(10).a;
  const t=tile(g,'gm',760,250,320,{f:''});enter(t,t10-.2,{dy:26});const z=lab(g,'by Z.ai',760,640,'font:600 28px Inter;color:#9aa4b2;width:320px;text-align:center');fade(z,t10);
  const w=chip(g,'weights on Hugging Face since August',640,720,'');enter(w,t10+.6,{dy:14});push(.03)});
seq('E2',s(12).a-.3,{},g=>{const t11=s(11).a;const B=BX.tml_hf;
  const bw=page(g,'tml_hf',[[t11-.3,V(180,60,1100)],[s(12).a,V(200,70,1060)]]);hl(bw,B.name,t11+.3);hl(bw,B.lic,W('c6',11,'weights',-.2));
  [['released','5 November',W('c6',11,'fifth',-.4)],['weights online','12 November',W('c6',11,'week later',-.4)]].forEach(([a,b,at],i)=>{const c=chip(g,`<span style="color:#9aa4b2">${a}</span>${b}`,1300,600+i*70,'');c.style.background='#121720';enter(c,at,{dy:12})})});
/* F: the gap */
seq('F',s(13).a-.3,{},g=>{const t12=s(12).a;
  const R=hbars(g,{x:330,y:380,w:820,max:65,gap:150,labW:360,items:[{n:'Claude Fable 5.2',v:65,lab:'ant',at:W('c6',12,'best open',-.6),tag:'closed'},{n:'Kimi K3.1 Pro',v:47,lab:'opn',at:W('c6',12,'best open',-.1),tag:'open weights'}]});
  const svg=svgLayer(g);const a=W('c6',12,'eighteen',-.2);const x1=330+360+820*47/65,x2=330+360+820;
  wire(svg,{d:`M${x1} 600 L${x1} 640 L${x2} 640 L${x2} 600`,a,d0:.5,col:'#f2c14e',w:3});
  const gp=lab(g,'18 points',(x1+x2)/2-90,660,'font:700 40px JBM,monospace;color:#f2c14e;width:180px;text-align:center');fade(gp,a+.3);
  const h=lab(g,'Artificial Analysis Intelligence Index, 25 Nov 2026',330,300,'font:500 22px Inter;color:#9aa4b2');fade(h,t12);push(.03)});
/* G: big open models need big hardware; next video */
seq('G',DUR,{},g=>{const t13=s(13).a,t14=s(14).a;
  const c=mk(g,'mdcard','','left:300px;top:260px;width:720px');c.innerHTML=`<div class="mdcS" style="margin:0">Muse Spark Open, compressed (NVFP4)</div><div style="font:700 92px JBM,monospace;color:#eef1f5;margin:6px 0">≈700 GB</div><div class="mdcS">of memory to run it. Meta shows it on two Mac Studios.</div>`;enter(c,t13-.2,{dy:26});
  const nx=mk(g,'mdcard',`<div class="mdcS" style="margin:0;color:#f2c14e">next video</div><div style="display:flex;align-items:center;gap:22px;margin-top:14px">${SV(IC.laptop,96,'#eef1f5',1.3)}<div class="mdcH" style="font-size:36px;line-height:1.2">How to Run AI on<br>Your Own Computer</div></div>`,'left:1100px;top:300px;width:560px');enter(nx,t14-.2,{dy:26});push(.03)});
finish();
