/* c3: the easy way: LM Studio */
const s=i=>S(PAGE,i);
chapter(3,s(2).a-.3);
seq('A',s(3).a-.3,{},g=>{const t2=s(2).a;
  const l=img(g,LG('lmstudio.png'),'left:860px;top:220px;height:200px;border-radius:44px');enter(l,t2-.3,{dy:24});const n=lab(g,'LM Studio',760,450,'font:700 60px Inter;color:#eef1f5;width:400px;text-align:center');fade(n,t2);
  const nt=chip(g,`${SV('<path d="M4 17l6-6-6-6M12 19h8"/>',28,'#9aa4b2',1.8)}no terminal needed`,800,560,'');enter(nt,W('c3',2,'terminal',-.2),{dy:14});push(.03)});
seq('A2',s(4).a-.3,{},g=>{const t3=s(3).a;const B=BX.lms_price;const bw=page(g,'lms_price',[[t3-.3,V(120,180,900)],[s(4).a,V(140,200,860)]]);hl(bw,B.free,W('c3',3,'free',-.2))});
seq('B',s(5).a-.3,{},g=>{const t4=s(4).a;const B=BX.lms_home;const bw=page(g,'lms_home',[[t4-.3,V(160,40,1120)],[s(5).a,V(180,60,1080)]]);hl(bw,B.bionic,W('c3',4,'Bionic',-.2))});
seq('B2',s(6).a-.3,{},g=>{const t5=s(5).a;const B=BX.lms_dl;const bw=page(g,'lms_dl',[[t5-.3,V(160,140,960)],[s(6).a,V(170,300,900)]]);hl(bw,B.classic,W('c3',5,'classic',-.2));hl(bw,B.exp,W('c3',5,'still',-.2))});
seq('C',s(7).a-.3,{},g=>{const t6=s(6).a;
  const St=[[SV(IC.search,70,'#8b7bff',1.6),'search','find a model'],[SV(IC.down,70,'#8b7bff',1.6),'download','one click'],[SV(IC.chat,70,'#8b7bff',1.6),'chat','like any AI chat app']];
  St.forEach(([ic,h,sub],i)=>{const c=mk(g,'mdcard',`${ic}<div class="mdcH" style="margin-top:12px">${h}</div><div class="mdcS">${sub}</div>`,`left:${300+i*460}px;top:320px;width:400px;text-align:center;padding:40px 30px`);enter(c,W('c3',6,h,-.3),{dy:26})});
  ILL(g,300,270);push(.03)});
seq('D',s(9).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a;const B=BX.lms_gemma4;const bw=page(g,'lms_gemma4',[[t7-.3,V(100,200,1240)],[t8,V(150,300,1000)],[s(9).a,V(150,300,1000)]]);hl(bw,B.mem,W('c3',8,'four',-.3))});
seq('D2',DUR,{},g=>{const t9=s(9).a;const B=BX.lms_glimmer;const bw=page(g,'lms_glimmer',[[t9-.3,V(100,120,1100)],[DUR,V(120,130,1060)]]);hl(bw,B.mem,W('c3',9,'twenty',-.3))});
finish();
