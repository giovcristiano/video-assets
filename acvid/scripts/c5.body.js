/* c5: permissions and settings */
const s=i=>S(PAGE,i);
chapter(5,s(2).a-.3);
seq('A',s(7).a-.3,{},g=>{const t2=s(2).a;
  const L=levels(g,[{n:'Managed settings',p:'set by your organization',at:W('c5',6,'very top',-.2)},{n:'Command line',p:'flags when you start claude',at:W('c5',6,'command line',-.2)},
    {n:'Project local',p:'.claude/settings.local.json',at:W('c5',5,'local',-.3)},{n:'Shared project',p:'.claude/settings.json',at:W('c5',4,'Dot claude',-.2)},{n:'User',p:'~/.claude/settings.json',at:W('c5',3,'Settings',-.2)}],420,170,1080,140);
  litc(L[4],W('c5',3,'all your',-.2),s(4).a);litc(L[3],W('c5',4,'team',-.2),s(5).a);litc(L[2],W('c5',5,'just for you',-.2),s(6).a);
  const hd=lab(g,'higher wins',420,100,'font:600 24px JBM,monospace;color:#8a857a');fade(hd,t2+.2);
  const ar=mk(g,'',SV('<path d="M12 20V5M12 5l-6 6M12 5l6 6"/>',64,'#e8835f',2),'position:absolute;left:1530px;top:300px');fade(ar,W('c5',6,'very top',.2));push(.02)});
seq('A2',s(8).a-.3,{},g=>{const t7=s(7).a;const B=BX.st_prec;const bw=page(g,'st_prec',[[t7-.3,V(330,120,900)],[s(8).a,V(340,140,880)]]);hl(bw,B.win,t7+.2)});
seq('B',s(9).a-.3,{},g=>{const t8=s(8).a;
  const T=TW(g,'ui_c5',[[t8-.3,26.71],[W('c5',8,'allow',-.2),26.72],[W('c5',8,'ask',-.2),27.95],[W('c5',8,'ask',.1),28.1],[W('c5',8,'deny',-.2),29.25],[W('c5',8,'deny',.1),29.4]],{r0:17,rows:13,fs:30,w:1780});enter(T.el,t8-.2,{dy:30});
  T.hl('Allow',W('c5',8,'allow',-.1),W('c5',8,'ask',-.2));T.hl('Ask ',W('c5',8,'ask',-.1),W('c5',8,'deny',-.2),{cols:3});T.hl('Deny',W('c5',8,'deny',-.1),s(9).a);push(.02)});
seq('C',s(13).a-.3,{},g=>{const t9=s(9).a;const B=BX.pm_rules;const bw=page(g,'pm_rules',[[t9-.3,V(330,60,900)],[s(13).a,V(340,90,860)]]);
  hl(bw,B.b,W('c5',10,'Bash',-.2),s(11).a);hl(bw,B.r,W('c5',11,'Read',-.2),s(12).a);hl(bw,B.w,W('c5',12,'web fetch',-.2))});
seq('D',s(14).a-.3,{},g=>{const t13=s(13).a;
  const T=TW(g,'ui_c5',[[t13-.3,29.4],[DUR,29.4]],{r0:17,rows:13,fs:30,w:1780});enter(T.el,t13-.2,{dy:30});T.hl('Read(./.env)',t13+.4,s(14).a);T.hl('Claude Code will always reject',t13+.9,s(14).a,{cols:62});push(.02)});
seq('E',s(15).a-.3,{},g=>{const t14=s(14).a;const B=BX.pm_deny;const bw=page(g,'pm_deny',[[t14-.3,V(330,120,900)],[s(15).a,V(340,140,870)]]);hl(bw,B.d,t14+.2)});
seq('F',s(16).a-.3,{},g=>{const t15=s(15).a;const bw=page(g,'pm_local',[[t15-.3,V(330,90,900)],[s(16).a,V(340,110,870)]]);
  hl(bw,[[395,201,638,20],[395,228,623,20],[395,256,175,20]],W('c5',15,'approve',-.2))});
seq('G',DUR,{},g=>{const t16=s(16).a,ty=W('c5',16,'slash permissions',-.2);
  const T=TW(g,'ui_c5',[[t16-.3,23.05],[ty,23.11],[ty+.6,24.08],[ty+.9,24.6],[ty+1.2,26.7]],{r0:17,rows:13,fs:30,w:1780});enter(T.el,t16-.2,{dy:30});push(.02)});
finish();
