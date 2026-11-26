/* s1: intro */
const s=i=>S(PAGE,i);
const chatbox=(g,x,y,w,h,q,ans,qa,aa,ab)=>{const c=mk(g,'abBox','',`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);const qq=mk(c,'',q,'position:absolute;right:36px;top:36px;max-width:70%;background:#1e2530;border-radius:22px;padding:16px 24px;font:500 30px Inter;color:#eef1f5');
  on(t=>{qq.style.opacity=eo(prog(t,qa,qa+.3))});const W=words(ans);writer(c,40,150,W,steps(W.length,aa,ab),{w:w-80,fs:32,css:'color:#dfe4ea'});return c};
seq('A1',s(1).a-.3,{},g=>{const t0=0;const c=chatbox(g,360,140,1200,760,'Find me a cheaper phone plan','Here are some tips: compare prepaid plans, check how much data you really use, and ask your provider about loyalty discounts.',.3,1.2,s(1).a-.8);
  const lb=cap(g,'chatbot',360,90,'font:600 28px Inter;color:#8d97a5');mk(g,'mdk','illustration','left:1440px;top:920px;font:500 19px Inter;color:#5f6976');push(.04)});
seq('A2',s(2).a-.3,{},g=>{const t1=s(1).a,d=(s(2).a-t1-1)/6;const R=[['think','Find plans, then compare price and data'],['act','Open three providers’ websites'],['check','Read each plan’s price and data'],['act','Put them in a table'],['check','Cheapest plan that fits: found'],['ask','Sign you up? Waiting for your OK']];
  runlog(g,{x:150,y:140,w:960,h:760,title:'Agent run · cheaper phone plan',rows:R.map((r,i)=>({k:r[0],txt:r[1],at:t1+.3+i*d})),fs:27});
  const tb=mk(g,'abBox','','left:1180px;top:260px;width:590px;padding:28px 30px;box-sizing:border-box');const rows=[['Plan','Data','Price'],['A','20 GB','$$'],['B','40 GB','$$$'],['C','25 GB','$']];
  rows.forEach((r,i)=>{const e=mk(tb,'',r.map(c=>`<span style="flex:1">${c}</span>`).join(''),`display:flex;padding:14px 8px;font:${i?500:600} 28px Inter;color:${i?'#dfe4ea':'#8d97a5'};border-bottom:1px solid #222a35;${i===3?'background:rgba(111,227,161,.12);border-radius:10px;color:#6fe3a1':''}`);fade(e,t1+.3+3*d+i*.15)});
  cap(g,'agent',150,90,'font:600 28px Inter;color:#ffb454');mk(g,'mdk','illustration','left:1640px;top:920px;font:500 19px Inter;color:#5f6976');push(.03)});
seq('B',s(5).a-.3,{},g=>{const t3=s(3).a,t4=s(4).a;const L=node(g,`${ICO('chat',80,'#c6ced8',1.6)}<div style="margin-top:16px">answers</div>`,560,300,{at:t3-.2,css:'text-align:center;padding:40px 60px;font-size:34px'});
  const R=node(g,`${ICO('hand',80,AMB2,1.6)}<div style="margin-top:16px">does</div>`,1110,300,{at:t4-.2,cls:'on',css:'text-align:center;padding:40px 60px;font-size:34px'});cap(g,'chatbot',620,620);cap(g,'agent',1180,620);push(.05)});
seq('C',s(7).a-.3,{},g=>{const t6=s(6).a;const I=[['what an agent actually is','agent actually is'],['the parts every agent is built from','the parts'],['how it works under the hood','under the hood'],['how to give one a job','give one a job'],['the one security risk to understand','security risk']];
  runlog(g,{x:420,y:150,w:1080,h:700,title:'In this video',rows:I.map((r,i)=>({k:'check',txt:r[0],at:W(PAGE,6,r[1])-.2})),fs:30,rowH:96});push(.03)});
seq('D',DUR,{},g=>{const t7=s(7).a;const C=[['ab_oai_p7.jpg',0,0,1440,1100,.42,220,250,-5],['ab_bea_def.jpg',380,150,700,520,.85,680,230,2],['ab_mcp.jpg',300,120,800,520,.78,1150,300,5]];
  C.forEach((c,i)=>{const cr=crop(g,c[0],c[1],c[2],c[3],c[4],c[5],c[6],c[7]);enter(cr.el,t7+.2+i*.45,{dy:50,pre:`rotate(${c[8]}deg) `})});push(.05)});
finish();
