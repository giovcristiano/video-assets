const s=i=>S('c2',i),w=(i,x,d)=>W('c2',i,x,d);
chapter(2,'Pick a one-screen idea','Small enough to finish this week.',s(1).a-.35,8);
/* the idea is too big */
seq('A',s(4).a-.3,{},g=>{push(.02);const a0=s(1).a-.15,T1=[a0+.5,a0+1.7],T2=[a0+2.35,a0+3.5],t3=s(2).a-.15;
  const pb=pbox(g,330,110,1260,'What do you want to build?',48);enter(pb.el,a0,{dy:18});const tx=pb.el.querySelector('.tx'),ph=pb.el.querySelector('.ph'),car=pb.el.querySelector('.ccar');
  const ID=[['A social network for dog owners',T1[0],T1[1],T2[0]-.25],['A marketplace like Airbnb',T2[0],T2[1],t3-.2],['An app like Uber',t3,t3+.8,1e9]];ID.forEach(d=>cue('type',d[1],d[2]));
  on(t=>{let v='',ty=false;for(const [text,a,b,out] of ID){if(t>=a-.02&&t<out){v=typed(text,t,a,b);ty=t<b+.1}else if(t>=out&&t<out+.2&&out<1e8){const k=1-prog(t,out,out+.18);v=text.slice(0,Math.round(text.length*k));ty=true}}tx.textContent=v;ph.style.display=v?'none':'inline';car.style.opacity=blink(t,ty)});
  const mv=s(3).a-.75;on(t=>{pb.el.style.top=lerp(330,110,eio(prog(t,mv,mv+.6)))+'px'});const big=mk(g,'tag','too big for a first app','left:336px;top:262px;color:#e0796c;font-size:26px');on(t=>{big.style.top=(lerp(330,110,eio(prog(t,mv,mv+.6)))+152)+'px';big.style.opacity=prog(t,w(1,'too big')-.2,w(1,'too big')+.1)});
  ID.slice(0,2).forEach(([text,a,b,out],i)=>{const e=mk(g,'t',text,`left:346px;top:${560+i*64}px;font-size:36px;color:#77736a;text-decoration:line-through;text-decoration-color:#e0796c`);on(t=>{const u=eo(prog(t,out+.1,out+.4))*(1-prog(t,mv,mv+.3));e.style.opacity=u;e.style.transform=`translateY(${(1-eo(prog(t,out+.1,out+.4)))*-40}px)`})});
  [['maps',SK.pin,['GPS','routes','traffic'],'maps'],['payments',SK.card,['cards','refunds','receipts'],'payments'],['accounts',SK.user,['passwords','email','profiles'],'accounts'],['two kinds of user',SK.two,['riders','drivers'],'two different']].forEach(([n,sk,sub,key],i)=>{
    const x=130+i*424,at=w(3,key)-.3,nt=note(g,x,300,330,[-3,2,-2,3][i],sk,n,at+.1,at+.9,{fs:28});stickIn(nt,at,{f:i});
    sub.forEach((q,j)=>{const e=note(g,x-24+j*128,668+((i+j)%2)*30,146,[4,-5,3][j],[],q,0,0,{col:['#e8c9a0','#cfe0b4','#e6b8b0'][j],fs:24});stickIn(e,at+.45+j*.14,{dy:18,snd:j?null:'pop',f:j})})})});
/* the sticky-note test */
seq('B',s(9).a-.3,{},g=>{push(.03);
  const note=mk(g,'','','position:absolute;left:290px;top:210px;width:620px;height:620px;background:#ecdfa3;border-radius:6px 6px 44px 6px;box-shadow:0 40px 90px rgba(0,0,0,.55)');enter(note,s(4).a-.2,{pre:'rotate(-3deg) '});
  const P=[['M170 70h280a26 26 0 0 1 26 26v428a26 26 0 0 1-26 26H170a26 26 0 0 1-26-26V96a26 26 0 0 1 26-26z',0,.5],['M184 128h120',.5,.62]];
  [0,1,2].forEach(i=>{const y=206+i*96,a=.62+i*.12;P.push([`M214 ${y}m-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0`,a,a+.05],[`M256 ${y}h${120-i*18}`,a+.05,a+.09],[`M416 ${y-14}v28`,a+.09,a+.12])});P.push(['M188 478h170',.98,1.04],['M392 462h56v32h-56z',1.04,1.1]);
  note.innerHTML='<svg viewBox="0 0 620 620" width="620" height="620">'+P.map(p=>`<path d="${p[0]}" pathLength="1" fill="none" stroke="#3b3524" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')+'</svg>';
  const paths=[...note.querySelectorAll('path')],d0=s(5).a-.1,d1=s(5).b+.35;[0,.3,.55,.72,.9].forEach(k=>cue('tick',lerp(d0,d1,k)));on(t=>{const u=prog(t,d0,d1)*1.1;paths.forEach((e,i)=>{e.style.strokeDashoffset=1-prog(u,P[i][1],P[i][2])})});
  ['one screen','one job','no login'].forEach((n,i)=>{const at=s(6+i).a-.12,r=mk(g,'','',`position:absolute;left:1050px;top:${318+i*140}px;display:flex;align-items:center;gap:26px;font:650 54px 'Inter Display',Inter,sans-serif;color:#f4f4f4;white-space:pre`);
    r.innerHTML=`<span style="width:66px;height:66px;border-radius:50%;background:${CL};display:flex;align-items:center;justify-content:center">${SV(IC.check,38,'#fff',3)}</span>${n}`;enter(r,at,{f:i,dy:22})})});
/* three verbs */
seq('C',s(12).a-.3,{src:'the real app, running live'},g=>{push(.02);
  const L=liveApp(g,{x:110,y:230,w:920,h:600,vw:780,v:1});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';enter(L.wrap,s(9).a-.2,{snd:null});const ta=w(10,'Add')+.05,tk=w(10,'tick')+.12,tc=w(10,'count')+.05;
  L.seed([['Walk 20 minutes',1],['Read 10 pages',0]]).add('Stretch',s(9).a+.7,s(9).b-.1,ta).tick(2,tk).hl('.habit:last-child .streak',tc,tc+1.6,{pad:8});
  [0,1,2].forEach(i=>{const sl=mk(g,'','',`position:absolute;left:1120px;top:${250+i*150}px;width:${[190,170,236][i]}px;height:108px;border-radius:22px;border:2.5px dashed #47453f`);fade(sl,s(9).a+.5+i*.14)});
  [['add',ta],['tick',tk],['count',tc]].forEach(([n,at],i)=>{const e=mk(g,'chip',n,`left:1120px;top:${250+i*150}px;font:700 62px 'Inter Display',Inter,sans-serif;padding:16px 40px;border-radius:22px`);enter(e,at-.15,{f:i});on(t=>{const k=prog(t,at,at+.3)*(1-prog(t,at+.9,at+1.3));e.style.borderColor=k>.3?CL:'#3b3b3c'})});
  ['share','pay','log in','chat','search','rate','notify'].forEach((n,i)=>{const e=note(g,1420+(i%2)*190,236+Math.floor(i/2)*124+(i%2)*40,118,[4,-3,5,-4,3,-5,2][i],[],n,0,0,{fs:23,col:['#e8c9a0','#cfe0b4','#e6b8b0','#ecdfa3'][i%4]});stickIn(e,s(11).a-.05+i*.13,{dy:14,f:i})});
  const ten=mk(g,'t','10 verbs  =  10 apps','left:1120px;top:770px;font-size:40px;font-weight:650;color:#f4f4f4');fade(ten,w(11,'ten apps')-.3)});
/* good first apps */
seq('D',s(18).a-.3,{},g=>{push(.025);
  [['Habit tracker',TRACKER,'add · tick · count'],['Bill splitter',SK.split,'enter · split · total'],['Workout timer',SK.timer,'set · start · rest'],['Packing list',SK.pack,'add · pack · reset'],['Flashcard quiz',SK.cards,'flip · answer · score']].forEach(([n,sk,v],i)=>{const x=92+i*350,at=s(13+i).a-.2;
    const sl=mk(g,'','',`position:absolute;left:${x+10}px;top:300px;width:300px;height:300px;border-radius:6px;border:2.5px dashed #47453f`);fade(sl,s(12).a-.25+i*.1,{out:at});
    const nt=note(g,x,292,320,[-3,2,-2,3,-1][i],sk,n,at+.1,at+1.2,{fs:27});stickIn(nt,at,{f:i});const l=mk(g,'sub',v,`left:${x}px;width:320px;top:650px;text-align:center;font-size:27px`);fade(l,at+.5)})});
/* four things for later */
seq('E',s(21).a-.3,{},g=>{push(.025);
  const first=note(g,170,290,400,-3,TRACKER,'first app',s(18).a,s(18).a+1.2,{fs:32});stickIn(first,s(18).a-.2);
  const board=mk(g,'','','position:absolute;left:1090px;top:170px;width:700px;height:740px;border-radius:26px;border:3px dashed #56544e;background:rgba(255,255,255,.015)'),tl=mk(board,'tag','later','left:34px;top:24px;color:#aaa69c'),t2=mk(board,'tag','version two','left:34px;top:24px');fade(board,s(18).a);
  [['logins',SK.lock,'logins'],['payments',SK.card,'payments'],['notifications',SK.bell,'notifications'],['two people at once',SK.two,'two people']].forEach(([n,sk,key],i)=>{const at=w(18,key)-.3,e=note(g,0,0,250,[3,-4,2,-3][i],sk,n,at+.05,at+.6,{fs:23,col:['#e8c9a0','#cfe0b4','#e6b8b0','#c9d6ea'][i]}),dot=mk(e,'','',`position:absolute;right:-10px;top:-10px;width:44px;height:44px;border-radius:50%;background:${GRN};display:flex;align-items:center;justify-content:center`);dot.innerHTML=SV(IC.check,26,'#1d2a0f',3.2);
    cue('pop',at,i);cue('whoosh',at+.6);const X1=1140+(i%2)*330,Y1=250+Math.floor(i/2)*320;on(t=>{const u=eo(prog(t,at,at+.3)),v=eio(prog(t,at+.65,at+1.25));e.style.opacity=u;e.style.left=lerp(700,X1,v)+'px';e.style.top=lerp(410,Y1,v)+'px';e.style.transform=`rotate(${e.dataset.rot}deg) scale(${lerp(.85,1,u)})`;dot.style.opacity=eo(prog(t,s(19).a+i*.1,s(19).a+.25+i*.1))})});cue('tick',s(19).a);
  on(t=>{const k=eo(prog(t,s(20).a,s(20).a+.5));tl.style.opacity=1-k;t2.style.opacity=k;first.style.boxShadow=`0 0 0 ${10*k}px rgba(217,119,87,.5),0 30px 70px rgba(0,0,0,.5)`})});
/* something you'd use this week */
seq('F',s(24).a-.3,{src:'the seven-day dots are the app’s own'},g=>{push(.025);const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],used=[0,1,2,4,5];
  const row=mk(g,'','','position:absolute;left:210px;top:330px;width:1500px;height:330px;border-radius:30px;background:#18342b;border:1.5px solid #24453a');enter(row,s(21).a-.2,{dy:20});mk(row,'t','Your new app','left:54px;top:40px;font-size:40px;font-weight:650;color:#f3eee2');mk(row,'sub','this week','left:56px;top:96px;font-size:27px;color:#8fa89d');
  D.forEach((d,i)=>{const x=54+i*200,b=mk(row,'','',`position:absolute;left:${x}px;top:176px;width:176px;height:44px;border-radius:22px;background:#2f5246`),l=mk(row,'sub',d,`left:${x}px;width:176px;top:236px;text-align:center;font-size:26px;color:#8fa89d`);
    const k=used.indexOf(i);if(k>=0){const at=w(22,'use this week')-.35+k*.16,tt=w(23,'test properly')-.2+k*.14,ok=mk(row,'','',`position:absolute;left:${x}px;width:176px;top:278px;text-align:center;font:600 24px Inter,sans-serif;color:${GRN}`);ok.textContent='tested';cue('tick',at);
      on(t=>{const u=eo(prog(t,at,at+.3));b.style.background=`rgb(${lerp(47,247,u)},${lerp(82,211,u)},${lerp(70,84,u)})`;b.style.transform=`scaleX(${1+.12*Math.sin(Math.PI*prog(t,at,at+.35))})`;ok.style.opacity=eo(prog(t,tt,tt+.3))})}});
  const you=mk(g,'chip',SV(IC.search,40,CL)+'<span style="margin-left:16px">the tester: you</span>','left:210px;top:720px;display:flex;align-items:center;font-size:38px;padding:19px 30px');enter(you,s(23).a-.1,{dy:18})});
/* we're building the habit tracker */
seq('G',DUR,{src:'the real app, running live'},g=>{push(.02);const n=note(g,150,300,440,-3,TRACKER,'Habit tracker',s(24).a-.5,s(24).a-.4,{fs:34});stickIn(n,s(24).a-.2);
  const L=liveApp(g,{x:720,y:200,w:1090,h:680,vw:930,v:4,data:DEMO});L.wrap.style.boxShadow='0 0 0 10px #fbfaf8,0 0 0 11.5px #d9d6cc,0 50px 120px rgba(0,0,0,.6)';enter(L.wrap,s(24).a+.15,{f:1});L.tick(0,s(24).a+1.0)});
finishLive();
