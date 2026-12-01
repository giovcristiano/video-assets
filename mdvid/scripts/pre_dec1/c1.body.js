/* c1: how to read a model name */
const s=i=>S(PAGE,i);
chapter(1,s(2).a-.3);
/* A: a name has three parts */
seq('A',s(7).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a,t4=s(4).a,t5=s(5).a,t6=s(6).a;
  const nm=mk(g,'',`<span class="p0">Claude</span> <span class="p1">Opus</span> <span class="p2">5.5</span>`,'position:absolute;left:0;right:0;top:150px;text-align:center;font:700 120px "Inter Display",Inter;color:#eef1f5;letter-spacing:-.02em;white-space:nowrap');enter(nm,t2-.35,{dy:30});
  const P=[...nm.querySelectorAll('span')],tags=[['family',t3,'#6ea8ff'],['tier',t6,'#e08a66'],['version',t4,'#41d39a']];
  const T=tags.map(([w,a,c],i)=>{const e=lab(g,w,0,0,`font:600 26px JBM,monospace;color:${c};transform:translateX(-50%)`);return e});
  on(t=>{P.forEach((p,i)=>{const r=p.getBoundingClientRect?p.offsetLeft:0;const a=tags[i][1],u=eo(prog(t,a-.1,a+.3));p.style.color=u>.01?tags[i][2]:'#eef1f5';p.style.opacity=lerp(.9,1,u);
    T[i].style.left=(p.offsetLeft+p.offsetWidth/2)+'px';T[i].style.top='300px';T[i].style.opacity=u;p.style.textDecoration=u>.5?`underline ${tags[i][2]} 5px`:'none';p.style.textUnderlineOffset='18px'})});
  cue('tick',t3);cue('tick',t4);cue('tick',t6);
  /* families */
  const F=[['ant','Claude'],['oai','GPT'],['goo','Gemini'],['sxs','Grok']].map(([l,n],i)=>{const c=mk(g,'mdcard','',`left:${300+i*340}px;top:470px;width:300px;height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px`);
    logo(c,l,0,0,70).style.position='static';mk(c,'mdcH',n,'font-size:38px');const a=W('c1',3,n,-.1);enter(c,a,{dy:26,out:t4-.35});return c});
  /* versions */
  const V=[['5.5','ant'],['6.2','oai'],['4','goo']].map(([v,l],i)=>{const c=mk(g,'mdcard',`<div style="font:700 96px JBM,monospace;color:${LAB[l].c}">${v}</div>`,`left:${430+i*380}px;top:470px;width:300px;text-align:center`);const a=t4+.9+i*.55;enter(c,a,{dy:26,out:t5-.3});return c});
  /* bigger number, newer: Fable 5 -> 5.1 -> 5.2 */
  const svg=svgLayer(g);[['5','#5f6976'],['5.1','#9aa4b2'],['5.2','#e08a66']].forEach(([v,c],i)=>{const e=mk(g,'mdcard',`<div style="font:600 24px Inter;color:#9aa4b2">Claude Fable</div><div style="font:700 80px JBM,monospace;color:${c}">${v}</div>`,`left:${420+i*420}px;top:470px;width:300px;text-align:center`);enter(e,t5-.2+i*.35,{dy:22,out:t6-.3,snd:i?null:'pop'})});
  [0,1].forEach(i=>wire(svg,{x1:735+i*420,y1:580,x2:830+i*420,y2:580,a:t5+.1+i*.35,d0:.3,col:'#f2c14e',w:4,out:t6-.3}));
  const nw=lab(g,'newer →',1330,700,'font:600 26px JBM,monospace;color:#f2c14e');fade(nw,t5+.6,{out:t6-.3});
  /* tier: two more names split the same way */
  [['GPT','6.2','Astra','oai'],['Gemini','4','Carbon','goo']].forEach(([f,v,tr,l],i)=>{const e=mk(g,'',`<span style="color:#6ea8ff">${f}</span>${f==='GPT'?'<span style="color:#9aa4b2">-</span>':' '}<span style="color:#41d39a">${v}</span> <span style="color:#e08a66">${tr}</span>`,`position:absolute;left:0;right:0;top:${500+i*150}px;text-align:center;font:700 84px "Inter Display",Inter;white-space:nowrap`);enter(e,t6+.5+i*.6,{dy:24})});
  push(.03)});
/* B: tiers, small to large */
seq('B',s(10).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a,t9=s(9).a;
  const rows=[['ant',['hk','sn','op','fb'],t7,['Haiku','Sonnet','Opus','Fable']],['oai',['lu','te','so','as'],t8,['Luna','Terra','Sol','Astra']],['goo',['h','ne','ar','c'],t9,['Hydrogen','Neon','Argon','Carbon']]];
  rows.forEach(([l,ks,a,names],r)=>{const y=150+r*270;const lg=logo(g,l,300,y+50,64);fade(lg,a-.3);
    ks.forEach((k,i)=>{const e=tile(g,k,470+i*200,y,170,{f:''});const w=W('c1',r===0?7:r===1?8:9,names[i],-.05);enter(e,Math.max(a-.2,w-.15),{dy:24});lit(e,w,w+1.2)});
    if(r<2){const ar=mk(g,'',`<div style="width:150px;height:4px;background:linear-gradient(90deg,#252d39,${LAB[l].c});border-radius:2px"></div><div style="font:600 20px JBM,monospace;color:#9aa4b2;margin-top:12px">smaller → larger</div>`,`position:absolute;left:1300px;top:${y+80}px`);fade(ar,a+1.2)}
    else{const el=lab(g,'Gemini 4: element names',1300,y+70,'font:600 22px JBM,monospace;color:#6ea8ff');fade(el,W('c1',9,'elements'))}});
  push(.025)});
/* C: effort */
seq('C',s(15).a-.3,{},g=>{const t10=s(10).a,t11=s(11).a,t12=s(12).a;
  const sl=mk(g,'mdcard','',`left:160px;top:250px;width:560px;height:520px`);sl.innerHTML=`<div class="mdcS" style="margin:0 0 30px">effort</div>`;enter(sl,t10-.3,{dy:30});
  const lv=['low','medium','high','xhigh','max'];const rail=mk(sl,'','','position:absolute;left:60px;top:130px;width:6px;height:320px;background:#252d39;border-radius:3px');
  const knob=mk(sl,'','','position:absolute;left:47px;width:32px;height:32px;border-radius:50%;background:#f2c14e;box-shadow:0 0 0 8px rgba(242,193,78,.18)');
  const L=lv.map((v,i)=>mk(sl,'',v,`position:absolute;left:110px;top:${436-i*80-17}px;font:600 30px JBM,monospace;color:#5f6976`));
  const th=mk(sl,'',SV(IC.clock,40,'#9aa4b2',1.8),'position:absolute;left:380px;top:120px');const thl=lab(sl,'',300,170,'font:600 22px JBM,monospace;color:#9aa4b2;position:absolute');
  cue('count',t11,2.5);
  on(t=>{const k=eio(prog(t,t11+.2,t11+3.2));knob.style.top=(436-k*320-16)+'px';const idx=Math.round(k*4);L.forEach((e,i)=>e.style.color=i===idx?'#f2c14e':'#5f6976');thl.textContent='thinks '+['briefly','a bit','longer','much longer','longest'][idx];thl.style.opacity=eo(prog(t,t11,t11+.4))});
  const vals=[35,48,52,58,59],a35=W('c1',12,'thirty-five',-.1),a59=W('c1',12,'fifty-nine',-.1);
  const ch=mk(g,'mdcard','',`left:800px;top:250px;width:960px;height:520px`);ch.innerHTML=`<div class="mdcS" style="margin:0">Claude Opus 5.5, Artificial Analysis Intelligence Index</div>`;enter(ch,t12-.4,{dy:30});
  vals.forEach((v,i)=>{const at=i===0?a35:i===4?a59:lerp(a35,a59,i/4);const y=90+i*82;mk(ch,'',lv[i],`position:absolute;left:34px;top:${y+10}px;font:600 24px JBM,monospace;color:#9aa4b2`);
    const b=mk(ch,'','',`position:absolute;left:170px;top:${y}px;height:52px;border-radius:8px;background:${i===0||i===4?'#e08a66':'#7a4d3b'}`),n=mk(ch,'','',`position:absolute;top:${y}px;height:52px;line-height:52px;font:700 34px JBM,monospace;color:#eef1f5`);cue('pop',at,i);
    on(t=>{const u=eio(prog(t,at,at+.6));b.style.width=(640*v/65*u)+'px';n.style.left=(170+640*v/65*u+16)+'px';n.textContent=u>0?Math.round(v*u):'';b.style.opacity=n.style.opacity=eo(prog(t,at-.05,at+.2))})});
  const src=lab(ch,'25 Nov 2026',34,470,'font:500 19px Inter;color:#5f6976;position:absolute');fade(src,t12+1);
  const sm=mk(g,'',`<span style="color:#e08a66">35</span> → <span style="color:#e08a66">59</span>`,'position:absolute;left:800px;top:800px;width:960px;text-align:center;font:700 64px JBM,monospace;color:#9aa4b2');enter(sm,s(13).a-.1,{dy:20});
  push(.03)});
/* D: closed vs open weights */
seq('D',DUR,{},g=>{const t15=s(15).a,t16=s(16).a,t17=s(17).a;
  const A=panel(g,{x:160,y:200,w:760,h:640,title:'closed'}),B=panel(g,{x:1000,y:200,w:760,h:640,title:'open weights'});enter(A.el,t15-.2,{dy:30});enter(B.el,t17-.4,{dy:30});
  const ta=tile(A.body,'op',260,40,180,{f:''});const lk=mk(A.body,'',SV(IC.lock,46,'#9aa4b2',1.8),'position:absolute;left:470px;top:40px');fade(lk,t16);
  const svg=svgLayer(g);
  [['the company\'s app',IC.chat,160],['its API',IC.link,440]].forEach(([n,ic,x],i)=>{const c=chip(A.body,`${SV(ic,28,'#c6ced8',1.8)}${n}`,x-130+i*0,330);c.style.cssText+=`;left:${60+i*330}px`;enter(c,t16+.4+i*.5,{dy:18})});
  wire(svg,{x1:540,y1:500,x2:390,y2:560,a:t16+.3,d0:.4,col:'#3a4554'});wire(svg,{x1:540,y1:500,x2:720,y2:560,a:t16+.8,d0:.4,col:'#3a4554'});
  const tb=tile(B.body,'ki',260,40,180,{f:''});
  const dl=mk(B.body,'',SV(IC.down,70,'#4fd1c5',1.8),'position:absolute;left:315px;top:270px');
  const pc=mk(B.body,'',`${SV(IC.laptop,120,'#c6ced8',1.4)}<div style="font:600 24px Inter;color:#9aa4b2;text-align:center;margin-top:-6px">your own hardware</div>`,'position:absolute;left:240px;top:370px;width:240px;text-align:center');
  enter(dl,t17+.6,{dy:-20});enter(pc,t17+1.1,{dy:20});on(t=>{dl.style.transform+=` translateY(${Math.sin(t*4)*4}px)`});
  push(.025)});
finish();
