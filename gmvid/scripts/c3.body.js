const s=i=>S('c3',i),w=(i,x,d)=>W('c3',i,x,d);
chapter(3,'Models, plans and limits','Which model, and what you get for free',s(2).a-.25);
/* B: Google's model page: three models, then Auto */
seq('B',s(8).a-.25,{light:1},g=>{const b=BX.gm_models,bw=pg(g,'gm_models.jpg',b._h);
  cam(bw,[[0,V(150,330,900)],[s(3).a,V(180,400,760)],[s(5).b,V(180,420,780)],[s(6).a,V(170,720,820)],[s(7).a,V(150,990,870)]]);
  hl(bw,b.hyd,s(3).a-.1);hl(bw,b.neon,s(4).a-.1);hl(bw,b.carb,s(5).a-.1);hl(bw,b.noplan,s(6).a);hl(bw,b.auto,w(7,'either')-.2)});
/* C: pick a model and a thinking level (paid) */
seq('C',s(13).a-.25,{},g=>{const t0=s(8).a-.2,k9=s(9).a,k10=s(10).a,k11=s(11).a,k12=s(12).a;
  const A=gapp(g,{recents:['Weekend in Lisbon','Fix my CV','Dinner ideas'],title:''});ggreet(A,'Where should we start?',t0);
  A.model('Neon',w(9,'pick one')+.2);
  gmenu(A,[['#','Model'],['bolt','Auto'],'-',['bolt','Hydrogen'],['brain','Neon','',GS('check',22,'#a8c7fa',2.4)],['star','Carbon']],k9-.1,w(9,'thinking')-.1,{right:4,w:400,sel:[[4,w(9,'pick one')]]});
  gmenu(A,[['#','Thinking level'],['','Low','Fast, concise answers'],['','Medium','Speed and depth balanced'],['','High','Reasons through complex prompts']],w(9,'thinking'),k12+1.6,{right:4,w:430,sel:[[1,w(10,'Low')-.1],[2,w(10,'Medium')-.1],[3,w(10,'High')-.1],[1,k12+.2]]});
  /* higher = more of your allowance */
  const m=mk(g,'gmcard','<div style="font:500 22px GSF;margin-bottom:16px">Usage per message</div>'+['Low','Medium','High'].map((l,i)=>`<div style="display:flex;align-items:center;gap:16px;margin:10px 0"><span style="width:110px;font:400 21px GSF;color:#c4c7c5">${l}</span><span style="flex:1;height:14px;border-radius:7px;background:#2c2e31;position:relative;overflow:hidden"><i class="gmbar" data-v="${[.22,.5,.92][i]}" style="position:absolute;left:0;top:0;bottom:0;border-radius:7px;background:linear-gradient(90deg,#4f8df7,#9b72cb);width:0"></i></span></div>`).join(''),'left:560px;top:110px;width:560px;padding:26px 30px;z-index:6');
  enter(m,k11-.1);on(t=>{m.querySelectorAll('.gmbar').forEach((b,i)=>{b.style.width=(100*b.dataset.v*eo(prog(t,k11+.1*i,k11+.6+.1*i)))+'%'});m.style.opacity*=1-prog(t,k12-.2,k12+.1)});
  const lo=mk(g,'gmcard',`${GS('check',28,'#81c995',2.4)}<span style="font:500 26px GSF">Not chosen? It's Low</span>`,'left:600px;top:170px;padding:22px 28px;display:flex;align-items:center;gap:14px;z-index:6');fade(lo,k12)});
/* D: the plans (US dollars) */
const PL=[['Free','$0','Auto','Standard','32k','15 GB'],['Google AI Plus','$4.99','+ Hydrogen','2x Free','128k','400 GB'],['Google AI Pro','$19.99','+ Neon','4x Free','1M','5 TB'],['Google AI Ultra','$99.99 / $199.99','+ Carbon','5x / 20x Pro','1M','20 TB+']];
seq('D',s(25).a-.25,{},g=>{const t0=s(13).a-.2,b=BX.gm_subs;
  /* the real page first, then the plans laid out */
  const bw=pg(g,'gm_subs.jpg',b._h);cam(bw,[[t0,V(40,40,1360)],[s(14).a,V(40,60,1360)]]);hl(bw,b.us,w(13,'US')-.2,s(14).a);
  const kT=s(14).a;on(t=>{const v=1-prog(t,kT-.1,kT+.25);bw.root.style.opacity=v;bw.root.style.display=v>0?'block':'none'});
  const RW=['Price a month','Models','Usage','Context window','Storage'],X0=330,CW=372,Y0=200;
  RW.forEach((r,i)=>{const e=mk(g,'',r,`position:absolute;left:70px;top:${Y0+140+i*120}px;width:240px;font:500 23px GSF;color:#a8abb0;line-height:60px`);fade(e,kT)});
  const KEYS=[[14,[15,'Auto'],[15,'fifteen'],[15,'thirty-two']],[17,[18,'Four'],[19,'Hydrogen'],[19,'double'],[19,'hundred and twenty'],[19,'four hundred']],[20,[21,'Nineteen'],[22,'Neon'],[22,'four times'],[22,'million'],[22,'terabytes']],[23,[24,'Ninety'],[23,'Carbon'],[24,'five times'],null,null]];
  PL.forEach((p,c)=>{const col=mk(g,'gmcard','',`left:${X0+c*(CW+18)}px;top:${Y0}px;width:${CW}px;height:${120+5*120}px`);const ks=KEYS[c],at0=s(ks[0]).a-.1;
    mk(col,'',p[0],'position:absolute;left:26px;top:34px;font:500 29px GSF');
    on(t=>{const u=eo(prog(t,at0,at0+.35));col.style.opacity=lerp(.18,1,u);col.style.borderColor=t>=at0&&t<(c<3?s(KEYS[c+1][0]).a-.1:s(25).a)?'#8ab4f8':'#2c2d30'});
    p.slice(1).forEach((v,i)=>{const e=mk(col,'',v,`position:absolute;left:26px;right:16px;top:${140+i*120}px;line-height:60px;font:${i===0?'500 38px':'400 28px'} GSF;color:${i===0?'#e8eaed':'#c4c7c5'}`);
      let at;if(c===0)at=i===0?s(14).a:(i===1?w(15,'Auto'):i===2?w(15,'thirty-two')+.3:i===3?w(15,'thirty-two'):w(15,'fifteen'));
      else{const order=[ks[1],ks[2],ks[3],ks[4],ks[5]];const o=order[i];at=o?w(o[0],o[1])-.1:s(ks[0]).a+.3}
      cue('pop',at,c);on(t=>{const u=eo(prog(t,at,at+.3));e.style.opacity=u;e.style.transform=`translateY(${(1-u)*14}px)`})})});
  const note=mk(g,'','Prices on gemini.google/subscriptions, set to United States. Ultra storage starts at 20 TB.',`position:absolute;left:0;right:0;top:980px;text-align:center;font:400 19px GSF;color:#7d8085`);fade(note,s(23).a)});
/* E: how limits work (Google's page) */
seq('E',s(31).a-.25,{light:1},g=>{const t0=s(25).a-.2,b=BX.gm_limits,bw=pg(g,'gm_limits.jpg',b._h);
  cam(bw,[[t0,V(160,100,860)],[s(27).a,V(160,120,820)],[s(28).a,V(200,1880,760)],[s(29).a-.3,V(160,120,860)],[s(30).a,V(150,140,900)]]);
  hl(bw,b.compute,s(26).a-.1,s(28).a);hl(bw,b.video,w(28,'video')-.2,s(29).a-.3);hl(bw,b.five,s(29).a);
  /* paid plan at the limit: keeps going on the fast model */
  const k30=s(30).a,c=mk(g,'gmcard',`<div style="font:500 22px GSF;color:#a8abb0">Paid plan, limit reached</div><div style="display:flex;align-items:center;gap:14px;margin-top:14px;font:500 28px GSF"><span class="gmmn1">Neon</span>${GS('<path d="M5 12h13M13 6l6 6-6 6"/>',28,'#a8c7fa',2.2)}<span style="color:#a8c7fa">fast, lightweight model</span></div>`,'left:1180px;top:700px;padding:26px 30px;z-index:6');enter(c,k30)});
/* F: the tip: new topic, new chat */
seq('F',DUR,{},g=>{const t0=s(31).a-.2,k32=s(32).a,k33=s(33).a;
  const L=gapp(g,{x:90,y:110,w:880,h:860,side:false,mode:false,title:'Weekend in Lisbon'}),R=gapp(g,{x:1010,y:110,w:820,h:860,side:false,mode:false,title:''});
  const MS=['Plan a cheap weekend in Lisbon for two','Make day two cheaper','Where should we eat near Alfama?','What about a rainy day?','Now help me fix my CV'];
  MS.forEach((m,i)=>{L.sent(m);L.reply(['Here is a two-day plan built around walking and cheap set menus.','Swapped the paid viewpoints for free ones.','Try a tasca with a lunch set menu.','The tile museum and a long café lunch.','Sure. Paste it in.'][i],-1,{dur:.1,quiet:1,acts:false})});
  const scan=mk(L.main,'','','position:absolute;left:30px;right:30px;height:90px;border-radius:14px;background:linear-gradient(180deg,rgba(138,180,248,0),rgba(138,180,248,.28),rgba(138,180,248,0));z-index:3;pointer-events:none');
  on(t=>{const r=prog(t,k33,k33+2.2),y=lerp(80,700,(r*2)%1);scan.style.top=y+'px';scan.style.opacity=t>=k33?1:0});
  ggreet(R,'Where should we start?',k32+.2);R.say('Help me fix my CV',k32+.6,k32+1.3,k32+1.5);
  on(t=>{const u=eo(prog(t,k32,k32+.4));R.win.style.opacity=u;R.win.style.transform=`translateX(${(1-u)*40}px)`;L.win.style.opacity=lerp(1,.85,u)});
  const nc=mk(g,'gmchip',`${GS('edit',24,'#e3e3e3',1.9)}New chat`,'left:1320px;top:52px;height:54px;font-size:22px;z-index:7');on(t=>{const v=eo(prog(t,t0+.4,t0+.7));nc.style.opacity=v;nc.style.boxShadow=`0 0 0 ${6*Math.sin(Math.PI*prog(t,k32-.2,k32+.4))}px rgba(138,180,248,.6)`});cue('tick',k32)});
finish();
