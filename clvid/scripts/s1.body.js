const s=i=>S('s1',i),w=(i,x,d)=>W('s1',i,x,d);
/* A: Claude used like a search bar */
seq('A',s(2).a-.2,{light:1},g=>{push(.025);const t1=s(0).a+1.55;
  const A=capp(g,{recents:['Grams in a cup of flour','Is it going to rain Saturday','Capital of Peru','Convert 30 C to F'],ph:'How can I help you today?'});
  kgreet(A,'Good evening, Gio',0,t1);A.say('how many grams in a cup of flour',s(0).a-.1,t1-.25,t1);
  A.reply('About **120 grams** for all-purpose flour, spooned into the cup and levelled.',w(1,'read')-.25,{dur:.7});
  const tc=w(1,'close')-.1;cue('whoosh',tc);on(t=>{const u=eio(prog(t,tc,tc+.55));A.win.style.transformOrigin='50% 100%';A.win.style.transform=`scale(${1-.3*u}) translateY(${u*140}px)`;A.win.style.opacity=1-u})});
/* B: one tile out of twenty */
seq('B',s(3).a-.25,{},g=>{push(.03);const CAP=[['search','Asking questions'],['doc','Documents'],['art','Slide decks'],['art','Designs'],['research','Charts'],['proj','Projects'],['brain','Memory'],['clip','Files'],['cam','Photos'],['globe','Web search'],
    ['research','Deep research'],['plug','Your apps'],['sched','Scheduled tasks'],['chats','Past chats'],['wave','Voice'],['gear','Instructions'],['sliders','Effort'],['mic','Dictation'],['share','Sharing'],['plus','Small tools']];
  const t0=s(2).a-.2,TW=318,TH=156,GX=24,GY=24,X0=(1920-5*TW-4*GX)/2,Y0=(1080-4*TH-3*GY)/2+10;
  CAP.forEach(([ic,l],i)=>{const r=Math.floor(i/5),c=i%5,lit=i===0,e=mk(g,'','',`position:absolute;left:${X0+c*(TW+GX)}px;top:${Y0+r*(TH+GY)}px;width:${TW}px;height:${TH}px;border-radius:20px;background:${lit?'#fbfaf8':'#262522'};border:1.5px solid ${lit?'#fbfaf8':'#3a3833'};display:flex;flex-direction:column;justify-content:space-between;padding:24px 24px 20px;font:600 25px Inter,sans-serif;color:${lit?'#1f1e1c':'#d9d5ca'}`);
    e.innerHTML=SV(KI[ic],40,lit?CL:'#8f8b80',1.7)+`<span>${l}</span>`;const at=t0+(lit?0:.25+((i*7)%19)*.025);
    on(t=>{const u=eo(prog(t,at,at+.35));e.style.opacity=lit?u:u*(.30+.12*Math.sin(t*1.3+i));e.style.transform=`translateY(${(1-u)*24}px) scale(${lit?1+.04*Math.sin(Math.PI*prog(t,t0+.4,t0+1.1)):1})`});if(lit)e.style.boxShadow='0 0 0 6px rgba(217,119,87,.35),0 30px 80px rgba(0,0,0,.5)'});
  cue('pop',t0)});
/* C: number one on the App Store */
seq('C',s(4).a-.25,{},g=>{push(.03);const t0=s(3).a-.15,ta=t0+.4,tb=s(3).b-.2,RH=104,X=560,WD=800,Y=190;
  const box=mk(g,'','',`position:absolute;left:${X}px;top:${Y-96}px;width:${WD}px;height:${RH*7+120}px;border-radius:28px;background:#fbfaf8;box-shadow:0 50px 120px rgba(0,0,0,.6);overflow:hidden`);
  mk(box,'','<b style="font:700 34px Inter,sans-serif;color:#1f1e1c">Top Free Apps</b><span style="font:500 21px Inter,sans-serif;color:#8b887f;margin-left:16px">iPhone  ·  United States</span>','position:absolute;left:36px;top:30px;display:flex;align-items:baseline');
  const list=mk(box,'','','position:absolute;left:0;right:0;top:100px;bottom:0;overflow:hidden');const rows=[];
  for(let p=-1;p<8;p++){const r=mk(list,'','',`position:absolute;left:36px;right:36px;height:${RH-14}px;display:flex;align-items:center;gap:24px`);
    r.innerHTML=`<span class="rk" style="width:70px;font:600 30px Inter,sans-serif;color:#8b887f;text-align:right"></span><span class="ic" style="width:76px;height:76px;border-radius:18px;flex:none"></span><span style="flex:1"><span class="b1" style="display:block;height:20px;border-radius:6px;background:#d6d3c9"></span><span class="b2" style="display:block;height:15px;border-radius:5px;background:#e6e3da;margin-top:12px"></span></span>`;rows.push([p,r,r.querySelector('.rk'),r.querySelector('.ic'),r.querySelector('.b1'),r.querySelector('.b2')])}
  const me=mk(list,'','',`position:absolute;left:24px;right:24px;height:${RH-14}px;display:flex;align-items:center;gap:24px;background:#fff;border-radius:18px;box-shadow:0 10px 40px rgba(0,0,0,.14);padding:0 12px;z-index:2`);
  me.innerHTML=`<span class="rk" style="width:70px;font:700 34px Inter,sans-serif;color:${CL};text-align:right"></span><span style="width:76px;height:76px;border-radius:18px;background:#fff;border:1.5px solid #e2dfd5;display:flex;align-items:center;justify-content:center;flex:none"><i style="width:50px;height:50px;background:url(../real/claude_spark.png) center/contain no-repeat;display:block"></i></span><span style="flex:1"><b style="display:block;font:700 30px Inter,sans-serif;color:#1f1e1c">Claude</b><span style="font:500 20px Inter,sans-serif;color:#8b887f">Anthropic</span></span>`;
  const rk=me.querySelector('.rk'),cap=mk(g,'','US App Store  ·  28 February 2026',`position:absolute;left:${X}px;width:${WD}px;top:${Y+RH*7+50}px;text-align:center;font:500 22px Inter,sans-serif;color:#8f8b80`);fade(cap,tb);cue('count',ta,tb-ta);cue('chime',tb);
  on(t=>{const u=eo(prog(t,t0,t0+.45));box.style.opacity=u;box.style.transform=`translateY(${(1-u)*40}px)`;const k=eio(prog(t,ta,tb)),rf=Math.pow(131,1-k),rank=Math.max(1,Math.round(rf)),cy=Math.min(3,rf-1)*RH;
    rk.textContent=rank;me.style.top=(cy+6)+'px';
    rows.forEach(([p,r,lb,ic,b1,b2],i)=>{const q=((i-rf)%9+9)%9-1,y=q*RH,n=Math.round(rf+(y-cy)/RH);r.style.top=(y+6)+'px';r.style.opacity=(Math.abs(y-cy)<RH*.62||n<1)?0:1;lb.textContent=n;
      ic.style.background=`hsl(${(n*47)%360},14%,${74-(n%3)*6}%)`;b1.style.width=(170+(n*53)%170)+'px';b2.style.width=(100+(n*31)%100)+'px'});
    me.style.boxShadow=`0 10px 40px rgba(0,0,0,.14),0 0 0 ${6*Math.sin(Math.PI*prog(t,tb,tb+.6))}px rgba(217,119,87,.4)`})});
/* D: they know where things are, and how to ask */
seq('D',s(6).a-.25,{light:1},g=>{push(.02);const t0=s(4).a-.2,k1=w(5,'where'),k2=w(5,'how to ask');
  const A=capp(g,{recents:['Office move plan','Lease questions','Tokyo trip','Weekly inbox summary','Bake sale poster'],title:'New chat',ph:'How can I help you today?'});
  kgreet(A,'Back at it, Gio',0);kside(A,'proj',k1-.2,k1+.5);kside(A,'art',k1+.35,k1+1.05);kside(A,'sched',k1+.9,k1+1.6);
  kmenu(A,[['clip','Add files or photos'],['cam','Take a screenshot'],['proj','Add to project'],'-',['globe','Web search',0,'<span class="ktog" style="background:#d97757"><i style="left:21px"></i></span>'],['research','Research']],k1+1.55,k2-.15,{sel:[[0,k1+1.9]]});
  const p=A.at('proj'),a=A.at('art'),sc=A.at('sched'),pl=A.at('plus');cursor(g,[[t0+.3,980,640],[k1-.3,p[0]+20,p[1]],[k1+.3,a[0]+20,a[1]],[k1+.85,sc[0]+20,sc[1]],[k1+1.45,pl[0],pl[1]],[k2,pl[0]+300,pl[1]-40]],[k1+1.45]);
  A.typeIn('Plan three days of food in Tokyo for two of us in April. We walk everywhere. Keep it short, with prices.',k2+.05,s(5).b+.5)});
/* E: what the video covers */
seq('E',s(13).a-.25,{},g=>{push(.02);const t0=s(6).a-.15,K=[7,8,9,10,11,12].map(i=>s(i).a),TW=560,TH=372,GX=34,GY=34,X0=(1920-3*TW-2*GX)/2,Y0=(1080-2*TH-GY)/2+26;
  const rail=mk(g,'','',`position:absolute;left:${X0}px;top:${Y0-58}px;width:${3*TW+2*GX}px;height:8px;border-radius:4px;background:#2e2d29`),fill=mk(rail,'','','position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:'+CL);
  on(t=>{rail.style.opacity=eo(prog(t,t0,t0+.4));fill.style.width=(100*eio(prog(t,t0+.2,s(12).b)))+'%'});
  const T=K.map((at,i)=>{const r=Math.floor(i/3),c=i%3,e=mk(g,'kcard','',`left:${X0+c*(TW+GX)}px;top:${Y0+r*(TH+GY)}px;width:${TW}px;height:${TH}px;overflow:hidden;background:#fbfaf8;box-shadow:0 40px 100px rgba(0,0,0,.5)`);const ea=t0+.3+i*.14;on(t=>{const u=eo(prog(t,ea,ea+.4));e.style.opacity=u*(t<at-.15?.32:lerp(.32,1,eo(prog(t,at-.15,at+.15))));e.style.transform=`translateY(${(1-u)*30}px) scale(${1+.035*Math.sin(Math.PI*prog(t,at-.15,at+.45))})`});cue('tick',at-.1);return e});
  const lab=(e,n)=>mk(e,'',n,'position:absolute;left:28px;bottom:22px;font:600 23px Inter,sans-serif;color:#6b6860');
  /* 1 plans */ {crop(T[0],'pr_top.jpg',60,178,660,165,.8,16,18);
    const m=mk(T[0],'','','position:absolute;left:30px;top:200px;right:30px');m.innerHTML='<div style="font:500 19px Inter;color:#6b6860;margin-bottom:12px">Usage this week</div><div class="kmeter"><i style="width:0"></i></div>';const bar=m.querySelector('i');on(t=>{bar.style.width=(78*eio(prog(t,K[0]+.2,K[0]+1.4)))+'%'});lab(T[0],'Plans and limits')}
  /* 2 asking */ {const m=mk(T[1],'','','position:absolute;left:30px;top:30px;right:30px;font:400 22px/1.55 Inter,sans-serif;color:#1f1e1c;background:#f0eee6;border-radius:18px;padding:16px 20px');
    const parts=[['Write a short email to my landlord, Mark,',CL],[' the heater has been broken two weeks,','#5c9ee0'],[' firm but friendly,','#58b07c'],[' under 120 words.','#c99a2e']];m.innerHTML=parts.map(([p,c])=>`<span style="background-image:linear-gradient(${c},${c});background-size:0% 3px;background-repeat:no-repeat;background-position:0 100%">${p}</span>`).join('');
    const sp=m.querySelectorAll('span');on(t=>sp.forEach((e,i)=>{e.style.backgroundSize=(100*eo(prog(t,K[1]+.3+i*.3,K[1]+.6+i*.3)))+'% 3px'}));lab(T[1],'How to ask')}
  /* 3 files and web */ {const f=mk(T[2],'','','position:absolute;left:30px;top:30px;display:flex;gap:14px');f.innerHTML=A0file('Lease agreement','PDF','40 pages')+A0file('Electricity bill','PHOTO','');
    const s2=mk(T[2],'','','position:absolute;left:30px;top:178px;right:24px');s2.innerHTML='<span class="ksrc"><i style="background:#5c9ee0"></i>consumer.gov</span><span class="ksrc"><i style="background:#58b07c"></i>fairtrading.vic.gov.au</span><span class="ksrc"><i style="background:#c99a2e"></i>choice.com.au</span>';
    s2.querySelectorAll('.ksrc').forEach((e,i)=>fade(e,K[2]+.5+i*.2));lab(T[2],'Files, photos and the web')}
  /* 4 make things */ {const d=mk(T[3],'','','position:absolute;left:30px;top:26px;right:30px;height:250px;border:1.5px solid #e2dfd5;border-radius:14px;background:#fff;padding:22px 24px');
    d.innerHTML='<div style="font:400 30px Newsreader,serif;color:#1f1e1c">Office move: one-page plan</div>'+[86,70,92,58].map((wd,i)=>`<div style="height:12px;width:${wd}%;border-radius:6px;background:#e6e3da;margin-top:${i?14:20}px"></div>`).join('')+'<div style="position:absolute;right:16px;top:14px;height:38px;padding:0 14px;border-radius:10px;background:#141413;color:#fff;font:600 18px Inter;display:flex;align-items:center">Share</div>';lab(T[3],'Things you keep')}
  /* 5 memory */ {const L=mk(T[4],'','','position:absolute;left:30px;top:28px;right:30px');['Works as a nurse in Melbourne','Prefers short answers','Writing a mystery novel','Deadline moved to the 14th'].forEach((x,i)=>{const r=mk(L,'',SV(KI.brain,24,'#8b887f',1.8)+`<span>${x}</span>`,'display:flex;align-items:center;gap:12px;height:52px;border-bottom:1.5px solid #ecead f;font:500 21px Inter;color:#1f1e1c'.replace('#ecead f','#eceade'));fade(r,K[4]+.2+i*.22)});lab(T[4],'Remembering you')}
  /* 6 hand-offs */ {const L=mk(T[5],'','','position:absolute;left:30px;top:28px;right:30px');[['Inbox summary','Every Monday, 8:00'],['Flight prices to Bali','Running now'],['Weekly sales numbers','Fridays, 17:00']].forEach(([a,b],i)=>{const r=mk(L,'',SV(KI.sched,26,CL,1.9)+`<span style="flex:1"><b style="display:block;font:600 21px Inter">${a}</b><small style="font:400 17px Inter;color:#8b887f">${b}</small></span><span class="ktog" style="background:${CL}"><i style="left:21px"></i></span>`,'display:flex;align-items:center;gap:14px;height:72px;border-bottom:1.5px solid #eceade');fade(r,K[5]+.2+i*.22)});lab(T[5],'Whole jobs, on a schedule')}});
function A0file(n,k,sub){return `<div class="kfile" style="width:220px;height:124px">${n}<div style="font:400 16px Inter;color:#8b887f;margin-top:4px">${sub}</div><small>${k}</small></div>`}
/* F: if you can type a message */
seq('F',DUR,{light:1},g=>{push(.03);const t0=s(13).a-.15,a=w(14,'type'),send=s(14).b-.2;
  const A=capp(g,{side:false,x:260,y:170,w:1400,h:740,ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);
  A.typeIn('Help me plan my week',a-.2,a+1,send);btnPulse(A.send,send);on(t=>{const u=eo(prog(t,t0,t0+.5));A.win.style.opacity=u;A.win.style.transform=`translateY(${(1-u)*30}px)`})});
finish();
