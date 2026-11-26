/* c6: the agents you'll meet */
const s=i=>S(PAGE,i);
chapter(6,s(2).a-.3);
const CATS=[['code','Coding agents'],['chat','Customer support'],['web','Browser and computer'],['search','Research'],['cal','Inside your apps']];
seq('A',s(4).a-.3,{},g=>{const t3=s(3).a;CATS.forEach((c,i)=>node(g,`${ICO(c[0],50,AMB2,1.8)}<div style="margin-top:12px">${c[1]}</div>`,110+i*350,400,{at:t3-.2+i*.18,css:'text-align:center;width:320px;box-sizing:border-box;font-size:26px'}));push(.03)});
seq('B1',s(6).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a;const ed=mk(g,'abBox','','left:200px;top:120px;width:1520px;height:820px;background:#0d1016');enter(ed,t4-.2,{dy:30});
  const tree=mk(ed,'abMono','app/\n  main.py\n  cart.py\n  tests/\n    test_cart.py','left:40px;top:40px;font-size:26px;color:#8d97a5');
  code(ed,330,40,['<span class="k">def</span> total(items):','    return sum(i.price <span class="k">for</span> i <span class="k">in</span> items)'],[t5,t5+.3],{w:1140,title:'cart.py'});
  const run=mk(ed,'abMono','','left:330px;top:360px;font-size:28px');on(t=>{run.innerHTML=t<W(PAGE,5,'run the tests')?'':t<W(PAGE,5,'fix what')?'$ run tests\n<span style="color:#ff7a6b">12 passed, 1 failed</span>':'$ run tests\n<span style="color:#ff7a6b">12 passed, 1 failed</span>\n<span style="color:#8d97a5">fixing cart.py ...</span>\n$ run tests\n<span style="color:#6fe3a1">13 passed</span>'});
  cue('blip',W(PAGE,5,'run the tests'));cue('chime',W(PAGE,5,'fix what')+.4);mk(g,'mdk','illustration','left:1600px;top:950px;font:500 19px Inter;color:#5f6976');push(.02)});
RA('B2',s(8).a-.3,'ab_bea_review',[['tests',s(6).a+.4],['review',s(7).a+.3]],{x:380,up:120,w:820});
RA('C0',s(10).a-.3,'ab_bea_apps',[['two',s(9).a]],{x:380,up:200,w:820});
seq('C1',s(11).a-.3,{},g=>{const t8=s(10).a,t10=s(10).a;const ch=mk(g,'abBox','','left:200px;top:140px;width:760px;height:760px');enter(ch,t8-.2,{dy:30});
  const q=mk(ch,'','My order hasn’t arrived.','position:absolute;right:30px;top:40px;background:#1e2530;border-radius:20px;padding:14px 22px;font:500 28px Inter;color:#eef1f5');
  const R=[['act','Look up the customer’s order history',W(PAGE,10,'look up')],['check','Order delayed in transit',W(PAGE,10,'order history')+.4],['act','Update the ticket',W(PAGE,10,'take actions')],['act','Issue a refund',W(PAGE,10,'refund')]];
  runlog(g,{x:1020,y:140,w:740,h:520,title:'Support agent',rows:R.map(r=>({k:r[0],txt:r[1],at:r[2]})),fs:26});mk(g,'mdk','illustration','left:1640px;top:680px;font:500 19px Inter;color:#5f6976');push(.02)});
seq('D',s(14).a-.3,{},g=>{const t11=s(11).a,t12=s(12).a,t13=s(13).a;const wp=webpage(g,{x:420,y:110,w:1080,h:820,at:t11-.2,title:'Book a table',lines:2,url:'example-restaurant.com'});
  const F=['Name','Date','Guests'].map((f,i)=>{const e=mk(wp.v,'',`<div style="font:500 22px Inter;color:#6b6860;margin-bottom:8px">${f}</div><div class="v" style="height:56px;border-radius:10px;border:2px solid #cfcabd;background:#fff;font:500 26px Inter;color:#1d2024;padding:0 16px;display:flex;align-items:center"></div>`,'margin-top:22px');return e.querySelector('.v')});
  const vals=['Sam','Friday','4'];const cur=mk(g,'','<svg width="40" height="48" viewBox="0 0 20 24"><path d="M2 2l15 9-7 1.6L6.5 20z" fill="#fff" stroke="#000" stroke-width="1.2"/></svg>','position:absolute');
  const T=[t12+.3,W(PAGE,13,'typing'),W(PAGE,13,'filling')];on(t=>{F.forEach((f,i)=>{f.textContent=typed(vals[i],t,T[i],T[i]+.4);f.style.borderColor=t>T[i]-.2&&t<T[i]+.8?'#ffb454':'#cfcabd'});let k=0;T.forEach((x,i)=>{if(t>x-.4)k=i});cur.style.left=(560+k*10)+'px';cur.style.top=(520+k*104)+'px';cur.style.opacity=t>t12?1:0});
  T.forEach(x=>cue('type',x,x+.4));mk(g,'mdk','illustration','left:1380px;top:950px;font:500 19px Inter;color:#5f6976');push(.02)});
seq('E',s(16).a-.3,{},g=>{const t15=s(15).a;const lead=node(g,`${ICO('search',40,AMB2,2)}<div style="margin-top:8px">research agent</div>`,0,140,{at:s(14).a-.2,cls:'on',css:'left:960px;transform:translateX(-50%);text-align:center'});
  const sv=svgLayer(g);for(let i=0;i<5;i++){const x=300+i*330;const n=node(g,ICO('web',40,'#c6ced8',2),x,470,{at:t15+.2+i*.15,css:'padding:16px;transform:translateX(-50%)'});wire(sv,{d:`M960 260 C960 360 ${x} 360 ${x} 460`,a:t15+.1+i*.12,col:'#3a4554',w:3})}
  const rp=node(g,`${ICO('file',40,AGR,2)}<div style="margin-top:8px">write-up</div>`,0,720,{at:W(PAGE,15,'write up'),cls:'grn',css:'left:960px;transform:translateX(-50%);text-align:center'});push(.02)});
seq('F',s(17).a-.3,{},g=>{const t16=s(16).a;[['mail','email'],['cal','calendar'],['file','documents']].forEach((c,i)=>node(g,`${ICO(c[0],60,'#c6ced8',1.6)}<div style="margin-top:12px">${c[1]}</div>`,430+i*400,380,{at:W(PAGE,16,c[1])-.2,css:'text-align:center;width:300px;box-sizing:border-box;font-size:28px'}));
  const sp=mk(g,'',ICO('brain',40,AMB2,2),'position:absolute;left:960px;top:240px;transform:translateX(-50%)');fade(sp,t16);push(.03)});
seq('G',DUR,{},g=>{const t17=s(17).a,t19=s(19).a;[['oai',600],['goo',900],['ant',1200]].forEach(([l,x],i)=>{const e=logo(g,l,x,200,90);enter(e,t17+i*.2,{dy:20,out:t19-.5})});
  loopd(g,960,600,230,{at:t19-.4,K:[[t19-.4,0]],spin:[t19,DUR,160],fs:24,isz:36});cap(g,'model + tools + instructions + memory',960,950,'transform:translateX(-50%)');push(.02)});
finish();
