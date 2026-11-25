/* c9: which one to use */
const s=i=>S(PAGE,i);
chapter(9,s(2).a-.3);
/* A: just an assistant: the app you like, free until you hit its limits */
seq('A',s(3).a-.3,{},g=>{const t2=s(2).a;
  ['ant','oai','goo','sxs'].forEach((l,i)=>{const c=mk(g,'mdcard','',`left:${420+i*290}px;top:230px;width:230px;height:200px;display:flex;align-items:center;justify-content:center`);logo(c,l,0,0,90).style.position='static';enter(c,t2-.2+i*.15,{dy:22,snd:i?null:'pop'})});
  const m=mk(g,'mdcard','','left:420px;top:520px;width:1100px');m.innerHTML=`<div class="mdcS" style="margin:0 0 18px">free plan, this month</div><div style="position:relative;height:30px;border-radius:15px;background:#19202b;overflow:hidden"><div class="f" style="position:absolute;left:0;top:0;bottom:0;border-radius:15px"></div></div><div class="l" style="font:600 26px JBM,monospace;margin-top:18px"></div>`;
  enter(m,W('c9',2,'pay',-.6),{dy:20});const f=m.querySelector('.f'),l=m.querySelector('.l');const a=W('c9',2,'pay',-.3);
  on(t=>{const u=eio(prog(t,a,a+2.2));f.style.width=(u*100)+'%';f.style.background=u>.98?'#f2c14e':'#4fd1c5';l.style.color=u>.98?'#f2c14e':'#9aa4b2';l.textContent=u>.98?'limit reached: now consider paying':'used '+Math.round(u*100)+'%'});
  ILL(g,420,190);push(.03)});
/* B: hard work: a big-three top model, at high effort */
seq('B',s(4).a-.3,{},g=>{const t3=s(3).a;
  const R=[['ant',['fb','op'],'Fable',['Fable','Opus']],['oai',['as'],'Astra',['Astra']],['goo',['ne','c'],'Neon',['Neon','Carbon']]];
  R.forEach(([l,ks,w0,ws],ri)=>{const x=300+ri*460;const lg=logo(g,l,x,170,60);fade(lg,W('c9',3,'big three',-.2)+ri*.2);
    ks.forEach((k,i)=>{const e=tile(g,k,x+i*200,280,180);const a=W('c9',3,ws[i],-.2);enter(e,a,{dy:24});lit(e,a+.1,a+1.5)})});
  const ef=mk(g,'mdcard','','left:300px;top:620px;width:1320px');ef.innerHTML=`<div class="mdcS" style="margin:0 0 16px">effort</div><div style="display:flex;gap:14px">${['low','medium','high','xhigh','max'].map(v=>`<span class="ev" style="flex:1;text-align:center;padding:14px 0;border-radius:10px;border:1.5px solid #252d39;font:600 26px JBM,monospace;color:#5f6976">${v}</span>`).join('')}</div>`;
  enter(ef,W('c9',3,'high effort',-.6),{dy:20});const E=[...ef.querySelectorAll('.ev')];const a=W('c9',3,'high effort',-.2);
  on(t=>{const k=prog(t,a,a+.4);E.forEach((e,i)=>{const on_=i>=2&&k>0;e.style.borderColor=on_?'#f2c14e':'#252d39';e.style.color=on_?'#f6d27a':'#5f6976';e.style.background=on_?'rgba(242,193,78,.1)':'transparent'})});
  push(.025)});
/* C: building on the API: start with the middle tiers */
seq('C',s(5).a-.3,{},g=>{const t4=s(4).a;
  const P=[['sn','Sonnet','Claude Sonnet 5.5'],['so','Sol','GPT-6.2 Sol'],['h','Hydrogen','Gemini 4 Hydrogen']];
  const ic=mk(g,'mdcard',`${SV('<path d="M8 6l-5 6 5 6M16 6l5 6-5 6M14 4l-4 16"/>',70,'#9aa4b2',1.6)}<div class="mdcS">building on the API</div>`,'left:860px;top:150px;width:200px;text-align:center;padding:20px');enter(ic,t4-.2,{dy:20});
  P.forEach(([k,w,n],i)=>{const x=330+i*440;const e=tile(g,k,x+60,400,260);const a=W('c9',4,w,-.2);enter(e,a,{dy:26});lit(e,a+.1,a+1.6);const nl=lab(g,n,x,720,'font:600 28px Inter;color:#eef1f5;width:380px;text-align:center');fade(nl,a)});
  push(.03)});
/* D: cost per task vs score (Artificial Analysis) */
seq('D',s(8).a-.3,{},g=>{const t5=s(5).a,t6=s(6).a,t7=s(7).a;
  const X0=360,Y0=860,WD=1220,HT=560,cx=v=>X0+WD*v/28,cy=v=>Y0-HT*(v-50)/16;
  const ax=svgLayer(g);wire(ax,{d:`M${X0} ${Y0-HT-20} L${X0} ${Y0} L${X0+WD+20} ${Y0}`,a:t5-.2,d0:.6,col:'#3a4554',w:2});
  [0,5,10,15,20,25].forEach(v=>{const l=lab(g,'$'+v,cx(v)-20,Y0+16,'font:500 20px JBM,monospace;color:#5f6976');fade(l,t5)});[50,55,60,65].forEach(v=>{const l=lab(g,v,X0-50,cy(v)-12,'font:500 20px JBM,monospace;color:#5f6976');fade(l,t5)});
  const xl=lab(g,'cost per task, USD',X0+WD-230,Y0+52,'font:600 22px Inter;color:#9aa4b2'),yl=lab(g,'score',X0-60,Y0-HT-60,'font:600 22px Inter;color:#9aa4b2');fade(xl,t5);fade(yl,t5);
  const src=lab(g,'Artificial Analysis, 25 Nov 2026',X0,150,'font:500 20px Inter;color:#5f6976');fade(src,t5);
  const D=[['Fable 5.2',65,26.54,'ant'],['Astra',62,4.00,'oai'],['Neon',62,6.44,'goo'],['Carbon',60,7.76,'goo'],['Opus 5.5',59,10.04,'ant'],['Sol',57,1.01,'oai'],['Sonnet 5.5',55,10.02,'ant'],['Hydrogen',54,3.16,'goo']];
  D.forEach(([n,v,c,l],i)=>{const d=mk(g,'','',`position:absolute;left:${cx(c)-13}px;top:${cy(v)-13}px;width:26px;height:26px;border-radius:50%;background:${LAB[l].c};box-shadow:0 0 0 6px rgba(0,0,0,.35)`);enter(d,t5+.3+i*.1,{dy:0,snd:i?null:'pop'});
    const big=n==='Sol'||n==='Opus 5.5';const nl=lab(g,n,cx(c)+22,cy(v)-16,`font:600 ${big?26:20}px Inter;color:${big?'#eef1f5':'#9aa4b2'}`);fade(nl,t5+.4+i*.1);
    if(big){const a=n==='Sol'?t6:t7;on(t=>{const u=eo(prog(t,a,a+.3));d.style.boxShadow=`0 0 0 ${6+u*10}px ${l==='oai'?'rgba(65,211,154,.25)':'rgba(224,138,102,.25)'}`});
      const tg=chip(g,n==='Sol'?'57 for about $1':'59 for about $10',cx(c)+20,cy(v)+18,n==='Sol'?'grn':'');enter(tg,a+.2,{dy:10})}});
  push(.02)});
/* E: privacy, no monthly fees: open models; next video */
seq('E',s(10).a-.3,{},g=>{const t8=s(8).a,t9=s(9).a;
  const lk=mk(g,'',SV(IC.lock,110,'#4fd1c5',1.4),'position:absolute;left:330px;top:300px');enter(lk,W('c9',8,'privacy',-.2),{dy:20});
  ['ki','gm','ik'].forEach((k,i)=>{const e=tile(g,k,520+i*200,280,170);enter(e,W('c9',8,'open',-.2)+i*.12,{dy:24,snd:i?null:'pop'})});
  const nx=mk(g,'mdcard',`<div class="mdcS" style="margin:0;color:#f2c14e">next video</div><div style="display:flex;align-items:center;gap:22px;margin-top:14px">${SV(IC.laptop,96,'#eef1f5',1.3)}<div class="mdcH" style="font-size:36px;line-height:1.2">How to Run AI on<br>Your Own Computer</div></div>`,'left:1160px;top:300px;width:560px');enter(nx,t9-.2,{dy:26});
  push(.03)});
/* F: end card */
seq('F',DUR,{},g=>{const t10=s(10).a,t11=s(11).a,t12=s(12).a;
  const tk=mk(g,'mdcard','','left:300px;top:240px;width:640px');tk.innerHTML=`<div class="mdcS" style="margin:0 0 14px">your own test</div>`+['a real task from your work','same prompt, two or three models','compare the answers and the bill'].map(v=>`<div style="display:flex;gap:16px;align-items:center;font:600 28px Inter;color:#eef1f5;padding:14px 0;border-top:1px solid #222a35"><span class="c" style="width:32px"></span>${v}</div>`).join('');
  enter(tk,t10-.2,{dy:24,out:t11-.3});const C=[...tk.querySelectorAll('.c')];on(t=>C.forEach((c,i)=>c.innerHTML=t>t10+.6+i*.5?CK(28,'#f2c14e'):''));cue('tick',t10+.6);cue('tick',t10+1.1);cue('tick',t10+1.6);
  const th=mk(g,'mdthumb','',`left:250px;top:250px;width:800px;height:450px;background-image:url('../assets/own/thumb_gpt.jpg')`);PRELOAD.push('../assets/own/thumb_gpt.jpg');enter(th,t11-.1,{dy:40});
  const tl=lab(g,'GPT-6.2 Explained',250,730,'font:600 30px Inter;color:#eef1f5');fade(tl,t11+.2);
  const bt=mk(g,'','','position:absolute;left:1230px;top:250px;width:440px;text-align:center');bt.innerHTML=`<img src="../assets/own/boat.png" style="width:220px;height:220px;border-radius:50%;display:block;margin:0 auto">`;PRELOAD.push('../assets/own/boat.png');enter(bt,t11,{dy:30});
  const nm=lab(g,'TheAIShipper',1230,500,'width:440px;text-align:center;font:700 40px Inter;color:#eef1f5');fade(nm,t12-.3);
  const sb=mk(g,'','Subscribe','position:absolute;left:1340px;top:580px;width:220px;height:62px;border-radius:31px;background:#eef1f5;color:#0b0e13;font:600 26px/62px Inter;text-align:center');enter(sb,t11+.2,{dy:20})});
finish();
