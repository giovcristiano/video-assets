const s=i=>S('c4',i),w=(i,x,d)=>W('c4',i,x,d);
const M2=['One: show the last seven days as dots under each habit.','Two: put a line at the top with how many I’ve done today.','Three: let me delete a habit.'];
const pinEl=(par,n,x,y)=>mk(par,'','',`position:absolute;left:${x-23}px;top:${y-23}px;width:46px;height:46px;border-radius:50%;background:${CL};color:#fff;font:700 25px/46px Inter,sans-serif;text-align:center;box-shadow:0 0 0 6px rgba(217,119,87,.25)`,).appendChild(document.createTextNode(n)).parentNode;
const worse=(m,t,a)=>{const k=eo(prog(t,a,a+.5));m.el.style.borderColor=`rgb(${lerp(44,224,k)},${lerp(51,108,k)},${lerp(62,95,k)})`;m.R.forEach((r,i)=>{r.r.style.transform=`translate(${k*[30,-22,38][i%3]}px,${k*[-8,16,-26][i%3]}px) rotate(${k*[-5,3,7][i%3]}deg)`;r.num.style.background=k>.5?'#e06c5f':'#8a929c';r.bar.style.background=k>.5&&i%2?'#e06c5f':'#59626e'})};
chapter(4,'Make it better','A few numbered changes at a time.',s(1).a-.35,8);
/* a draft to react to */
seq('A',s(3).a-.3,{src:'left: the real app after message 1'},g=>{push(.03);
  const c=crop(g,'f_v1_9.jpg',350,20,740,490,.9,130,300);c.el.style.borderColor='#2a2f3a';c.el.style.backgroundColor='#0e1116';enter(c.el,s(1).a-.25);const tg=mk(g,'tag','draft 1','left:134px;top:254px');fade(tg,s(1).a);
  [[560,214],[720,62],[1046,384]].forEach(([x,y],i)=>{const P=c.pt(x,y),e=pinEl(c.el,i+1,P[0],P[1]);enter(e,s(2).a+.15+i*.28,{dy:-26,f:i})});
  ['draft 2','draft 3','final'].forEach((n,i)=>{const x=900+i*320,at=w(1,'never')-.3+i*.22,f=mk(g,'','',`position:absolute;left:${x}px;top:${428}px;width:270px;height:180px;border-radius:20px;border:2.5px dashed #56544e`),l=mk(g,'sub',n,`left:${x}px;width:270px;top:626px;text-align:center`),ar=mk(g,'','',`position:absolute;left:${x-44}px;top:500px`);ar.innerHTML=SV('<path d="M4 12h15M13 6l6 6-6 6"/>',36,'#77736a',2);
    [f,l,ar].forEach(e=>fade(e,at));if(!i)cue('pop',at)})});
/* a few numbered changes */
seq('B',s(11).a-.3,{src:'left: the real app after message 1'},g=>{push(.025);
  const c=crop(g,'f_v1_9.jpg',350,20,740,490,.98,100,290);c.el.style.borderColor='#2a2f3a';c.el.style.backgroundColor='#0e1116';enter(c.el,s(3).a-.2);
  const M=msgCard(g,990,280,840,470,{fs:38}),sh=w(4,'a few')-.45;
  [[560,214],[720,62],[1046,384]].forEach(([x,y],i)=>{const P=c.pt(x,y),e=pinEl(c.el,i+1,P[0],P[1]),at=s(5+i).a+.3;enter(e,at,{dy:-26,f:i});
    M.line(M2[i],s(5+i).a,s(5+i).b,{note:`<b style="margin:0">${i+1}</b>`,noteAt:w(4,'a few')-.3+i*.16,show:sh});
    on(t=>{const k=Math.sin(Math.PI*prog(t,s(9).a-.05+i*.12,s(9).a+.55+i*.12));e.style.boxShadow=`0 0 0 ${6+16*k}px rgba(217,119,87,${.25+.2*k})`})});
  [...M.body.querySelectorAll('.mnote b')].forEach((b,i)=>on(t=>{const k=Math.sin(Math.PI*prog(t,s(8).a-.05+i*.1,s(8).a+.5+i*.1));b.style.transform=`scale(${1+.45*k})`}));cue('tick',s(8).a);cue('tick',s(9).a);
  const ch=mk(g,'chip',SV(IC.eye,40,CL)+'<span style="margin-left:16px">check each one when it comes back</span>'+[1,2,3].map(n=>`<span style="margin-left:18px;width:40px;height:40px;border-radius:10px;border:2.5px solid #77736a;display:inline-flex;align-items:center;justify-content:center;font-size:22px;color:#aaa69c">${n}</span>`).join(''),'left:990px;top:800px;display:flex;align-items:center;font-size:30px;padding:15px 24px');enter(ch,s(10).a,{dy:16})});
/* what came back */
seq('C',s(15).a-.3,{src:'the real app after message 2'},g=>{const t0=s(11).a-.3,k1=w(13,'fills')-.15,dl=w(14,'straight away')-.15;
  const A=appv(g,[['v2_0',0],['v2_1',k1],['v2_2',dl]],[[t0,V(140,0,1160)],[s(15).a-.3,V(150,0,1140)]],{dy:150});
  A.hl([673,97,196,16],s(12).a-.1,s(12).b+.45,7);A.hl(FM.v2_0.ring,s(13).a-.05,k1+1.1,10);A.hl(FM.v2_1.dels[2],w(14,'delete button')-.25,dl,6);
  const a=A.mid(FM.v2_0.ticks[1],k1),d=A.mid(FM.v2_1.dels[2],dl);cursor(g,[[t0+.5,1380,960],[k1,a[0],a[1]],[k1+.8,a[0],a[1]],[dl,d[0],d[1]],[dl+.8,d[0]+50,d[1]+70]],[k1,dl])});
/* "make it better" */
seq('D',s(17).a-.3,{},g=>{push(.03);
  const pb=pbox(g,330,140,1260,'',48).type('make it better',s(15).a+.55,s(15).a+1.45);enter(pb.el,s(15).a-.2,{dy:18});
  const m=mini(g,330,400,620,{n:3,on:[0]});enter(m.el,s(15).a+.9,{f:1});mk(g,'tag','illustration','left:334px;top:356px;color:#77736a');
  const a0=s(16).a+.3,a1=w(16,'at once')+.2;let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let i=0;i<20;i++){const e=mk(m.el,'','',`position:absolute;left:${20+rnd()*(m.w-70)}px;top:${14+rnd()*(m.h-62)}px;width:34px;height:34px;border-radius:50%;background:${CL};box-shadow:0 0 0 5px rgba(217,119,87,.25)`),at=lerp(a0,a1,i/19);if(i%4==0)cue('tick',at);on(t=>{const u=eo(prog(t,at,at+.2));e.style.opacity=u;e.style.transform=`scale(${lerp(2,1,u)})`})}
  const n=mk(g,'bn','','left:1090px;top:470px;font-size:200px');count(n,a0,a1+.1,0,20,v=>Math.round(v)+'<span style="font-size:.26em;font-weight:500;color:#9a968c;letter-spacing:0">  changes at once</span>');fade(n,a0-.1);
  const q=mk(g,'t','which one did you like?','left:1098px;top:700px;font-size:38px;color:#cfcbc0');fade(q,w(16,'which one')-.2)});
/* the feeling, then the detail */
seq('E',s(20).a-.3,{},g=>{push(.025);const M=msgCard(g,120,170,1040,330,{fs:38,side:'r'});
  M.line('It feels cramped.',s(18).a,s(18).b,{note:'<b>1</b>the feeling',noteAt:w(17,'the feeling')-.35,show:s(17).a-.2});
  M.line('Give each habit more room, and make the streak number the biggest thing on the row.',s(19).a,s(19).b,{note:'<b>2</b>the detail',noteAt:w(17,'the detail')-.35,show:s(17).a-.2});
  const bx=mk(g,'minia','','left:560px;top:580px;width:800px;height:380px'),tg=mk(g,'tag','illustration','left:564px;top:538px;color:#77736a'),R=[0,1,2].map(i=>{const r=mk(bx,'mrow','','left:36px;right:36px');return {r,ck:mk(r,'mck','',''),bar:mk(r,'mbar','',''),n:mk(r,'','',`position:absolute;right:26px;font:700 20px 'Inter Display',Inter,sans-serif;color:#f4f4f4`)}});
  enter(bx,s(17).a+.1,{f:1});fade(tg,s(17).a+.3);const g0=w(19,'more room')-.2,g1=w(19,'biggest')-.2;cue('pop',g0);cue('pop',g1);
  on(t=>{const u=eio(prog(t,g0,g0+.9)),v=eio(prog(t,g1,g1+.8)),h=lerp(50,92,u),gp=lerp(6,22,u),top=(380-(3*h+2*gp))/2;R.forEach((o,i)=>{o.r.style.top=(top+i*(h+gp))+'px';o.r.style.height=h+'px';o.ck.style.cssText+=`;width:${h*.5}px;height:${h*.5}px;left:${h*.25}px;top:${h*.25}px`;o.bar.style.cssText+=`;left:${h*1.05}px;top:${h*.4}px;height:${h*.2}px;width:${32+i*9}%`;const fs=lerp(22,lerp(34,62,u),v);o.n.style.fontSize=fs+'px';o.n.style.top=((h-fs*1.2)/2)+'px';o.n.style.color=v>.5?CL:'#f4f4f4';o.n.textContent=[13,6,3][i]})})});
/* point at it */
seq('F1',s(21).a-.3,{},g=>{push(.03);const m=mini(g,470,250,600,{n:3,on:[0,1]});enter(m.el,s(20).a-.2);mk(g,'tag','illustration','left:474px;top:206px;color:#77736a');
  const px=470+600*.07+(600*.86)-600*.15*.26-600*.15*.15,py=250+600*.17+(600*.15+600*.035)+600*.075,at=w(20,'point at it')-.5,pn=mk(g,'','',`position:absolute;left:${px-36}px;top:${py-70}px`);pn.innerHTML=SV(IC.pin,72,CL,1.8);cue('pop',at+.3);
  on(t=>{const u=prog(t,at,at+.35);pn.style.opacity=prog(t,at,at+.1);pn.style.transform=`translateY(${(1-eo(u))*-160}px)`});
  const b=mk(g,'bub','',`left:${px+70}px;top:${py-66}px;font-size:34px`);cue('type',at+.5,at+1.3);on(t=>{b.style.opacity=prog(t,at+.4,at+.55);b.textContent=typed('make this number bigger',t,at+.5,at+1.3)||' '})});
seq('F2',s(22).a-.3,{src:'academy.claude.com  ·  Build custom artifacts with Claude',light:1},g=>{const bw=pg(g,'ac_change.jpg',900,'#f9f9f7');cam(bw,[[s(21).a-.3,V(138,152,812)],[s(22).a-.3,V(134,150,820)]]);hl(bw,BX.ac_change.comment,w(21,'press Comment')-.25)});
/* undo */
seq('G',s(25).a-.3,{},g=>{push(.03);const A=mini(g,300,220,520,{n:3,on:[0]}),B=mini(g,1100,220,520,{n:3,on:[0]}),la=mk(g,'sub','before','left:300px;width:520px;top:640px;text-align:center'),lb=mk(g,'sub','after the last change','left:1100px;width:520px;top:640px;text-align:center'),ar=mk(g,'','','position:absolute;left:908px;top:366px');ar.innerHTML=SV('<path d="M3 12h17M14 6l6 6-6 6"/>',104,'#77736a',1.6);
  const tb=w(22,'worse')-.5,un=s(23).b+.25;enter(A.el,s(22).a-.2);fade(la,s(22).a);enter(B.el,tb,{f:1});fade(lb,tb+.1,{out:un});fade(ar,tb-.1,{out:un});cue('whoosh',un);
  on(t=>{worse(B,t,tb+.35);const k=eio(prog(t,un,un+.7));B.el.style.opacity=B.el.style.opacity*(1-k);A.el.style.left=lerp(300,700,k)+'px';la.style.left=lerp(300,700,k)+'px';A.el.style.boxShadow=`0 0 0 ${8*k}px rgba(52,211,153,.22)`;A.el.style.borderColor=k>.5?GRN:'#2c333e'});
  const po=mk(g,'t','Sorry to bother you, but could you maybe possibly…','left:470px;top:742px;font-size:31px;color:#8d8a80'),st=mk(po,'','','position:absolute;left:-6px;top:22px;height:3px;width:0;background:#e06c5f;border-radius:2px');fade(po,s(24).a-.1);cue('tick',s(24).a+.45);on(t=>{st.style.width=(prog(t,s(24).a+.45,s(24).a+.9)*102)+'%'});
  const pb=pbox(g,460,804,1000,'',46).type('Undo the last change.',s(23).a,s(23).b-.1);enter(pb.el,s(22).b-.2,{dy:18})});
/* make a copy first */
seq('H',DUR,{src:'academy.claude.com  ·  Build custom artifacts with Claude'},g=>{push(.03);
  const A=mini(g,700,320,520,{n:3,on:[0,1]}),B=mini(g,700,320,520,{n:3,on:[0,1]}),la=mk(g,'sub','your copy','left:300px;width:520px;top:742px;text-align:center'),lb=mk(g,'sub','the big change','left:1100px;width:520px;top:742px;text-align:center');
  const sp=w(25,'make a copy')-.3,wr=w(27,'worse')-.35,ok=w(27,'still there')-.4;enter(A.el,s(25).a-.2);cue('whoosh',sp);fade(la,sp+.5);fade(lb,sp+.5);cue('tick',ok);
  on(t=>{const k=eio(prog(t,sp,sp+.7));B.el.style.opacity=prog(t,sp,sp+.1);A.el.style.left=lerp(700,300,k)+'px';B.el.style.left=lerp(700,1100,k)+'px';worse(B,t,wr);const q=eo(prog(t,ok,ok+.5));A.el.style.boxShadow=`0 0 0 ${9*q}px rgba(52,211,153,.22)`;A.el.style.borderColor=q>.5?GRN:'#2c333e'});
  const cr=crop(g,'ac_change.jpg',160,484,790,62,1.5,367,150);enter(cr.el,s(26).a-.2,{dy:-20,f:1});hlc(cr,BX.ac_change.dup,w(26,'Duplicate')-.2)});
finish();
