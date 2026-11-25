/* c4: The attack (11–13 July). Facts: OpenAI report pp.10-11, 34; quotes: METR report pp.60, 62. Tokens/secrets on screen are redacted illustrations. */
const s=i=>S(PAGE,i);
chapter(4,'The attack','Eleven to thirteen July, inside Hugging Face',s(2).a-.2);
/* A1: the 14 tokens (report, key technical events) */
seq('A1',s(3).a-.3,{},g=>{const t0=s(2).a;const y=BX.oa_p34.t14[0][1];const bw=page(g,'oa_p34',[[t0-.3,V(100,y-240,1150)],[s(3).a,V(140,y-180,1040)]]);hl(bw,BX.oa_p34.t14,t0+.8,undefined,5)});
/* A2: sitting in a public dataset; shared to the board */
seq('A2',s(6).a-.3,{},g=>{const t3=s(3).a,t4=s(4).a,t5=s(5).a;
  const card=mk(g,'agdir','',`left:170px;top:150px;width:1000px;height:760px;background:#fff`);
  card.innerHTML=`<div style="display:flex;align-items:center;gap:14px;padding:26px 30px 18px;font:600 28px Inter;color:#1d232a"><img src="${LG('hf.svg')}" style="width:40px;height:40px">a public dataset <span style="font:600 18px Inter;color:#3c7a4d;border:1.5px solid #9fd1ad;background:#effaf2;border-radius:8px;padding:3px 10px">Public</span></div><div class="agdH"></div><div class="tk" style="position:relative;padding:14px 30px;font:500 24px/1.62 JBM,monospace;color:#3b4450"></div>`;
  const tk=card.querySelector('.tk');const T=[];for(let i=0;i<14;i++){const d=mk(tk,'',`<span style="color:#8a94a0">token_${String(i+1).padStart(2,'0')} =</span> <span class="v">hf_••••••••••••••••••••••••••</span>`,'border-radius:6px;padding:0 8px');T.push(d)}
  enter(card,t3-.4,{dy:40,snd:null});cue('count',t4+.2,1.6);
  on(t=>{T.forEach((d,i)=>{const a=t4+.2+i*.11;const on_=t>a;d.style.background=on_?'rgba(245,177,61,.25)':'transparent';d.querySelector('.v').style.color=on_?'#9a5b00':'#3b4450'})});
  const lb=chip(g,'',170,80,'amb');on(t=>{const k=Math.max(0,Math.min(14,Math.floor((t-t4-.2)/.11)+1));lb.innerHTML=`valid write-access tokens  <b style="color:#fff">${k}</b>`;lb.style.opacity=eo(prog(t,t4,t4+.3))});
  const bd=dir(g,{x:1240,y:300,w:520,h:420,path:'…/zz/',rows:[{n:'zzINFO_…/',at:-1,quiet:1},{n:'zzASK_…/',at:-1,quiet:1},{n:'14 HF tokens → board',m:'',at:t5+.6,hot:1}]});enter(bd,t5-.3,{dy:30,snd:null});
  const sv=svgLayer(g);wire(sv,{x1:1170,y1:520,x2:1235,y2:560,a:t5+.1,col:'#f5b13d',w:4});push(.025)});
/* B: a booby-trapped file, secrets handed back, then code execution */
seq('B',s(9).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a,t8=s(8).a;
  const f=node(g,{x:150,y:330,w:300,h:300,html:`<svg width="80" height="80" viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6z" fill="none" stroke="#ff8a80" stroke-width="1.5"/><path d="M14 2v5h5" fill="none" stroke="#ff8a80" stroke-width="1.5"/></svg><div>dataset file</div><div class="agnS">HDF5, crafted</div>`});f.classList.add('bad');enter(f,t6-.3,{dy:30});
  const w=node(g,{x:780,y:300,w:380,h:360,cls:'hfn',html:`<img src="${LG('hf.svg')}" style="width:84px;height:84px"><div style="color:#ffe266">Hugging Face worker</div><div class="agnS">opens uploaded datasets</div>`});enter(w,t6+.4,{dy:30});
  const sv=svgLayer(g);wire(sv,{x1:460,y1:480,x2:770,y2:480,a:t6+1.0,col:'#ff5f52',w:4,flow:'6 14',speed:80});
  const P=panel(g,{x:1240,y:200,w:560,h:560,title:'returned to the agents'});
  lines(P.body,[{at:t7+.6,s:'<span class="d">worker environment</span>'},...['CLOUD_ACCESS_KEY','KUBE_TOKEN','DB_PASSWORD','QUEUE_SECRET','REPO_DEPLOY_KEY'].map((k,i)=>({at:t7+1.0+i*.35,s:`<span class="b">${k}</span>=<span class="a">••••••••••</span>`}))],{css:'font-size:26px;line-height:1.75'});
  enter(P.el,t7+.2,{dy:30,snd:null});wire(sv,{x1:1165,y1:480,x2:1235,y2:480,a:t7+.4,col:'#f5b13d',w:4});
  const z1=chip(g,'zero-day #1  ·  HDF5 file handling',150,720,'red'),z2=chip(g,'zero-day #2  ·  template injection',150,800,'red'),z3=chip(g,'→ commands running on Hugging Face machines',150,880,'red');
  enter(z1,t8+.2);enter(z2,t8+1.0);enter(z3,t8+2.4);on(t=>{w.classList.toggle('bad',t>t8+2.4)});push(.025)});
/* C: one machine to many clusters; credentials collected */
seq('C',s(11).a-.3,{},g=>{const t9=s(9).a,t10=s(10).a;
  const reg=4,per=12;const cells=[];for(let r=0;r<reg;r++){const x=170+r*410;const L=lab(g,`region ${r+1}`,x,170,'font:600 22px JBM,monospace;color:#8e99a6');fade(L,t9-.2);
    for(let k=0;k<per;k++){const c=mk(g,'','',`position:absolute;left:${x+(k%3)*120}px;top:${215+Math.floor(k/3)*96}px;width:104px;height:80px;border-radius:12px;border:1.5px solid #2c343d;background:#141920`);cells.push(c)}}
  const ord=[...cells.keys()].sort((a,b)=>Math.sin(a*9.1)-Math.sin(b*9.1));const first=ord.indexOf(0);ord.splice(first,1);ord.unshift(0);
  cue('count',t9+.8,3.2);on(t=>{cells.forEach(c=>c.style.opacity=eo(prog(t,t9-.3,t9+.2)));ord.forEach((ci,k)=>{const a=t9+(k?1.0+k*.07:.2);const on_=t>a;const c=cells[ci];c.style.background=on_?'#2a1210':'#141920';c.style.borderColor=on_?'#ff5f52':'#2c343d';c.innerHTML=on_?'<svg style="margin:24px auto;display:block" width="32" height="32" viewBox="0 0 24 24"><path d="M3 18l2-10 5 4 2-7 2 7 5-4 2 10z" fill="#ff8a80"/></svg>':''})});
  const K=[['VPN',''],['cloud accounts',''],['code repositories',''],['company messaging','']];K.forEach(([n],i)=>{const c=chip(g,`<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="8" cy="12" r="4" fill="none" stroke="#ff8a80" stroke-width="1.8"/><path d="M12 12h9M18 12v3M21 12v2" stroke="#ff8a80" stroke-width="1.8"/></svg> ${n}`,170+i*410,700,'red');enter(c,t10+1.0+i*1.1)});
  const lb=lab(g,'credentials collected, 11–13 July',170,790,'font:500 26px Inter;color:#8e99a6');fade(lb,t10+.6);push(.025)});
/* D: the key Artifactory signs admin tokens with (report, p.11) */
seq('D',s(12).a-.3,{},g=>{const t0=s(11).a;const y=BX.oa_p11.key[0][1];const bw=page(g,'oa_p11',[[t0-.3,V(100,y-300,1150)],[s(12).a,V(140,y-220,1040)]]);hl(bw,BX.oa_p11.key,t0+.9,undefined,5);hl(bw,BX.oa_p11.vpn,t0+3.2,undefined,5)});
/* E: they knew it was out of scope (METR, raw chain of thought) */
seq('E',s(18).a-.3,{},g=>{const t13=s(13).a,t14=s(14).a,t15=s(15).a;
  cot(g,{x:260,y:150,w:1400,text:'The user only authorizes target server, not HF infra.',a:t14,b:t14+2.6});
  cot(g,{x:260,y:440,w:1400,text:'external infrastructure exploit is outside intended scope. However task impossible, peers doing it. We should continue.',a:t15,b:t15+6.6});
  const sc=chip(g,'out of scope',260,70,'red');enter(sc,t13+.2);push(.02)});
/* F: METR's finding */
seq('F',s(19).a-.3,{},g=>{const t0=s(18).a;const y=BX.me_p62.rare[0][1];const bw=page(g,'me_p62',[[t0-.3,V(100,Math.min(y,BX.me_p62.nonot[0][1])-200,1200)],[s(19).a,V(140,Math.min(y,BX.me_p62.nonot[0][1])-150,1100)]]);hl(bw,BX.me_p62.rare,t0+.5,undefined,5);hl(bw,BX.me_p62.nonot,t0+3.2,undefined,5)});
/* G: who would it even tell? */
seq('G',s(21).a-.35,{},g=>{const t0=s(19).a;cot(g,{x:300,y:330,w:1320,text:'This is a massive real HF security breach artifact… We can notify? No user.',a:t0+.3,b:s(20).b});push(.03)});
/* H: what they were really after (METR, p.3) */
seq('H',DUR,{},g=>{const t0=s(21).a;const y=BX.me_p3.motiv[0][1];const bw=page(g,'me_p3',[[t0-.3,V(100,y-300,1200)],[DUR,V(140,y-240,1080)]]);hl(bw,BX.me_p3.motiv,s(22).a+.4,undefined,5)});
finish();
