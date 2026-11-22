const s=i=>S('s1',i),w=(i,x,d)=>W('s1',i,x,d);
/* A: Google's own post: a billion monthly users */
seq('A',s(2).a-.25,{light:1},g=>{const b=BX.bl_billion,bw=pg(g,'bl_billion.jpg',b._h);
  cam(bw,[[0,V(330,60,860)],[s(0).b,V(380,170,700)],[s(1).a+.3,V(390,250,660)],[s(2).a,V(390,260,640)]]);
  hl(bw,b.surp,w(0,'billion')-.1);hl(bw,b.fast,w(1,'fastest')-.1)});
/* B: two new models in two weeks (Google's posts), then the model menu */
seq('B',s(4).a-.25,{},g=>{push(.03);const t0=s(2).a-.2,k2=t0+.15,k3=Math.min(w(2,'Hydrogen')+.2,t0+2.4),km=s(3).a-.1;
  const H=crop(g,'bl_hydro.jpg',270,130,900,190,1.05,120,260),N=crop(g,'bl_neon.jpg',270,130,900,190,1.05,880,560);
  [[H,k2,-2.5],[N,k3,2]].forEach(([c,at,r])=>{const box=c.el;cue('pop',at);
    on(t=>{const u=eo(prog(t,at,at+.4))*(1-eo(prog(t,km-.1,km+.3)));box.style.opacity=u;box.style.transform=`translateY(${(1-u)*40}px) rotate(${r}deg)`})});
  hlc(H,BX.bl_hydro.date,w(2,'Hydrogen')-.2,km);hlc(N,BX.bl_neon.date,w(2,'Neon')-.2,km);
  /* the model menu in the app */
  const A=gapp(g,{x:290,y:140,w:1340,h:800,side:false,mode:false,ph:'Ask Gemini',model:'Auto'});A.win.style.zIndex=3;ggreet(A,'Where should we start?',km);
  on(t=>{const u=eo(prog(t,km,km+.45));A.win.style.opacity=u;A.win.style.transform=`translateY(${(1-u)*60}px) scale(${lerp(.94,1,u)})`});
  gmenu(A,[['#','Model'],['bolt','Auto','Picks the model for you',GS('check',22,'#a8c7fa',2.4)],'-',['bolt','Hydrogen','Fast, everyday help'],['brain','Neon','Deeper analysis'],['star','Carbon','Advanced coding, hardest problems']],km+.45,undefined,
    {right:60,w:470,sel:[[4,w(2,'Hydrogen')>km?km+.7:km+.8],[5,km+1.1],[6,w(3,'Carbon')-.2]]})});
/* C: used like a search box, then closed */
seq('C',s(5).a-.25,{},g=>{push(.025);const t0=s(4).a-.2,ty=w(4,'typed')-.4,cl=w(4,'closed')-.1;
  const A=gapp(g,{recents:['Weekend in Lisbon','Fix my CV','Dinner ideas'],title:''});ggreet(A,'Where should we start?',t0,ty+.6);
  A.say('how long to boil an egg',ty-.3,ty+.4,ty+.55);A.reply('About **9 to 12 minutes** for a hard-boiled egg, starting from boiling water.',ty+.9,{dur:.6,acts:false});
  cue('whoosh',cl);on(t=>{const u=eio(prog(t,cl,cl+.6));A.win.style.transformOrigin='50% 100%';A.win.style.transform=`scale(${1-.25*u}) translateY(${u*160}px)`;A.win.style.opacity=1-u});
  /* "barely scratched it": the rest of the app shows up under it */
  const k=w(4,'barely')-.1,IT=[['img','Images'],['research','Deep Research'],['canvas','Canvas'],['task','Tasks'],['plug','Connected Apps'],['brain','Memory'],['mic','Gemini Live'],['video','Video'],['music','Music'],['sched','Schedules'],['custom','Skills'],['doc','Files']];
  IT.forEach(([ic,l],i)=>{const r=Math.floor(i/4),c=i%4,e=mk(g,'gmcard',`${GS(ic,40,'#a8c7fa',1.7)}<span style="font:500 26px GSF">${l}</span>`,`left:${300+c*340}px;top:${250+r*200}px;width:300px;height:160px;padding:24px;display:flex;flex-direction:column;justify-content:space-between`);
    const at=k+.05*((i*5)%12);on(t=>{const u=eo(prog(t,at,at+.4));e.style.opacity=u*(.55+.45*Math.sin(Math.PI*prog(t,at,at+1.4)));e.style.transform=`translateY(${(1-u)*30}px)`})});cue('pop',k)});
/* D: what this video covers */
seq('D',s(13).a-.25,{},g=>{push(.02);const t0=s(5).a-.2;const ROAD=[[6,'globe','Where to get it'],[7,'edit','Every button'],[8,'bolt','Models & plans'],[9,'canvas','Files, Canvas, research'],[10,'brain','Memory & switching'],[11,'task','Tasks'],[12,'shield','Privacy']];
  const A=gapp(g,{x:120,y:120,w:880,h:840,side:false,mode:false,ph:'Ask Gemini'});ggreet(A,'Where should we start?',t0,s(13).a);A.typeIn('What can Gemini actually do?',t0+.5,t0+1.6);
  on(t=>{const u=eo(prog(t,t0,t0+.4));A.win.style.opacity=u});
  ROAD.forEach(([si,ic,l],i)=>{const at=s(si).a-.1,e=mk(g,'gmcard',`${GS(ic,34,'#a8c7fa',1.8)}<span style="font:500 28px GSF">${l}</span><span style="margin-left:auto;font:500 20px GSF;color:#7d8085">${i+1<=7?'':''}</span>`,`left:1060px;top:${130+i*118}px;width:740px;height:100px;display:flex;align-items:center;gap:22px;padding:0 28px`);
    cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.35)),hot=prog(t,at,at+.3)*(1-prog(t,(ROAD[i+1]?s(ROAD[i+1][0]).a:s(13).a)-.2,(ROAD[i+1]?s(ROAD[i+1][0]).a:s(13).a)+.1));
      e.style.opacity=lerp(.25,1,u);e.style.transform=`translateX(${(1-u)*30}px)`;e.style.borderColor=hot>0?`rgba(138,180,248,${.9*hot})`:'#2c2d30';e.style.boxShadow=hot>0?`0 0 0 ${5*hot}px rgba(66,133,244,.18)`:'none'})})});
/* E: every fact from Google's own pages */
seq('E',DUR,{},g=>{push(.03);const t0=s(13).a-.2,ex=s(15).a;const P=['gm_models','gm_limits','gm_subs','gm_tasks','gm_hist','bl_billion'];
  P.forEach((n,i)=>{const c=crop(g,n+'.jpg',150,0,1140,640,.62,0,0),box=c.el,at=t0+i*.16,x=250+i*230,y=210+((i*37)%3)*70,r=(i%2?3:-3)+i*.4;
    on(t=>{const u=eo(prog(t,at,at+.45)),z=eio(prog(t,ex,ex+.6));box.style.opacity=u*(1-z);box.style.transform=`translate(${x+(1-u)*60}px,${y}px) rotate(${r}deg) scale(${1-.1*z})`;box.style.boxShadow='0 30px 80px rgba(0,0,0,.6)'})});
  cue('pop',t0);const sp=mk(g,'',GSP(220),'position:absolute;left:850px;top:430px;width:220px;height:220px');cue('whoosh',ex);
  on(t=>{const u=eio(prog(t,ex,ex+.8));sp.style.opacity=u;sp.style.transform=`rotate(${lerp(-120,0,u)}deg) scale(${lerp(.2,1,u)})`})});
finish();
