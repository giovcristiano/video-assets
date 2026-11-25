/* c4: the fast way: Ollama */
const s=i=>S(PAGE,i);
chapter(4,s(2).a-.3);
seq('A',s(3).a-.3,{},g=>{const t2=s(2).a;const B=BX.ol_home;const bw=page(g,'ol_home',[[t2-.3,V(60,100,1000)],[s(3).a,V(80,120,960)]]);hl(bw,B.pop,t2+.4);hl(bw,B.inst,W('c4',2,'nine million',-.3))});
seq('A2',s(4).a-.3,{},g=>{const t3=s(3).a;const B=BX.ol_price;const bw=page(g,'ol_price',[[t3-.3,V(60,280,900)],[s(4).a,V(80,300,860)]]);hl(bw,B.local,W('c4',3,'free',-.2));hl(bw,B.nosub,W('c4',3,'subscription',-.3))});
seq('B',s(6).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a;const B=BX.ol_dl;const bw=page(g,'ol_dl',[[t4-.3,V(0,60,900)],[s(6).a,V(0,80,860)]]);hl(bw,B.mac,W('c4',4,'Mac',-.2));hl(bw,B.win,W('c4',4,'Windows',-.2));hl(bw,B.curl,W('c4',5,'one command',-.2))});
seq('C',s(8).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a;const B=BX.ol_quick;const bw=page(g,'ol_quick',[[t6-.3,V(380,250,760)],[s(8).a,V(390,260,720)]]);hl(bw,B.run,W('c4',7,'ollama run',-.3))});
seq('D',DUR,{},g=>{const t8=s(8).a,t9=s(9).a,t10=s(10).a,t11=s(11).a,t12=s(12).a;
  const a1=t8-.4;const r1=W('c4',10,'bye',-.4),r2=W('c4',11,'L S',-.5),r3=W('c4',12,'P S',-.5);
  const bar=u=>{const n=Math.round(u*28);return '<span style="color:#4fd1c5">'+'█'.repeat(n)+'</span><span style="color:#2a3436">'+'█'.repeat(28-n)+'</span>'};
  term(g,{x:250,y:170,w:1000,h:700,title:'terminal',fs:25,lines:[
    {at:a1,raw:'ollama run gemma4:e2b',pre:PR,ty:[a1,a1+.9]},
    {at:t8+.6,s:'<span style="color:#9aa4b2">pulling manifest</span>'},
    {at:t8+1.0,fn:t=>{const u=eio(prog(t,t8+1.0,t9-.2));return `<span style="color:#9aa4b2">pulling model</span>  ${bar(u)}  ${Math.round(u*100)}%`}},
    {at:t9-.1,s:'<span style="color:#9aa4b2">success</span>'},
    {at:t9+.3,s:'<span style="color:#4fd1c5">&gt;&gt;&gt;</span> <span style="color:#5f6976">type a message</span>'},
    {at:r1,raw:'/bye',pre:'<span style="color:#4fd1c5">&gt;&gt;&gt;</span> ',ty:[r1,r1+.4]},
    {at:r2,raw:'ollama ls',pre:PR,ty:[r2,r2+.5]},
    {at:r2+.7,s:'<span style="color:#9aa4b2">NAME          ID    SIZE      MODIFIED</span>'},
    {at:r2+.8,s:'gemma4:e2b    …     4.6 GB    just now'},
    {at:r3,raw:'ollama ps',pre:PR,ty:[r3,r3+.5]},
    {at:r3+.7,s:'<span style="color:#9aa4b2">NAME          ID    SIZE    PROCESSOR    UNTIL</span>'},
    {at:r3+.8,s:'gemma4:e2b    …     …       <span style="color:#4fd1c5">100% GPU</span>     4 minutes from now'}]});
  ILL(g,250,125);
  const ex=mk(g,'mdcard','','left:1290px;top:470px;width:400px');ex.innerHTML=`<div class="mdcS" style="margin:0 0 10px">PROCESSOR column, per Ollama's FAQ</div><div style="font:600 24px/1.6 JBM,monospace;color:#eef1f5">100% GPU <span style="color:#9aa4b2">graphics card</span><br>100% CPU <span style="color:#9aa4b2">system memory</span><br>48%/52% <span style="color:#9aa4b2">split across both</span></div>`;enter(ex,W('c4',12,'graphics',-.3),{dy:20});
  push(.02)});
finish();
