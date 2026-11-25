/* c2: write a real skill */
const s=i=>S(PAGE,i);
chapter(2,s(2).a-.3);
seq('A',s(5).a-.3,{},g=>{const t2=s(2).a;const B=BX.sk_where;const bw=page(g,'sk_where',[[t2-.3,V(330,250,1000)],[s(3).a,V(340,330,880)],[s(5).a,V(345,340,860)]]);
  hl(bw,B.proj,W('c2',3,'dot claude',-.2));hl(bw,B.pers,W('c2',4,'home',-.2))});
seq('B',s(11).a-.3,{},g=>{const t5=s(5).a;
  const T=TW(g,'ui_c2',[[t5-.3,1.15],[t5+.3,1.2],[t5+1.4,3.47],[t5+1.6,3.82],[t5+1.9,5.43]],{r0:0,rows:15,fs:30,w:1500});enter(T.el,t5-.2,{dy:30});
  T.hl('---',t5+2.0,s(6).a,{cols:34,rows:5});T.hl('name: fix-issue',W('c2',6,'name',-.2),s(7).a);T.hl('description: Fix a GitHub issue',W('c2',7,'description',-.2),s(8).a);
  T.hl('disable-model-invocation: true',W('c2',9,'Disable',-.2),s(11).a);push(.02)});
seq('C',s(13).a-.3,{},g=>{const t11=s(11).a;
  const T=TW(g,'ui_c2',[[t11-.3,5.43],[t11+.2,5.5],[t11+1.0,7.76],[t11+1.2,8.11],[t11+1.5,9.72]],{r0:6,rows:17,fs:28,w:1500});enter(T.el,t11-.2,{dy:30});
  T.hl('allowed-tools: Bash(gh *)',W('c2',11,'Allowed',-.2),s(12).a);T.hl('context: fork',W('c2',12,'context',-.2),s(13).a);push(.02)});
seq('D',s(16).a-.3,{},g=>{const t13=s(13).a;const B=BX.sk_args;const bw=page(g,'sk_args',[[t13-.3,V(330,90,920)],[s(15).a-.2,V(340,110,900)],[s(15).a+.3,V(330,330,900)],[s(16).a,V(340,350,880)]]);
  hl(bw,B.ph,W('c2',14,'Dollar',-.2),s(15).a-.2);hl(bw,B.ex,W('c2',15,'fix issue',-.2))});
seq('E',DUR,{},g=>{const t16=s(16).a;const B=BX.sk_dyn;const bw=page(g,'sk_dyn',[[t16-.3,V(330,60,920)],[s(17).a,V(340,120,880)],[DUR,V(345,140,860)]]);
  hl(bw,B.run,W('c2',16,'runs',-.3));hl(bw,B.diff,W('c2',17,'diff',-.3))});
finish();
