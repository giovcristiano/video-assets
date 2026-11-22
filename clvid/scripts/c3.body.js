const s=i=>S('c3',i),w=(i,x,d)=>W('c3',i,x,d);
chapter(3,'How to ask','Four things that change every answer',s(1).a-.25,9);
const GOOD='Write a short email to my landlord, Mark.\nThe heater in the bedroom has been broken for two weeks.\nI reported it on the third and heard nothing back.\nI need it fixed this week.\nFirm but friendly, we get on well.\nUnder 120 words.';
const BLAND='Dear Landlord,\n{{g:I hope this message finds you well.}} I am writing to bring to your attention {{g:an issue with the heater}} in the property. {{g:At your earliest convenience}}, could you please look into this matter?\nThank you for your time and consideration.\nKind regards,\n[Your name]';
const SHARP='Hi Mark,\nThe bedroom heater has been broken for two weeks now. I reported it on the 3rd but haven’t heard back, and the nights are getting cold.\nCould you get someone out to fix it this week? Happy to be home to let them in.\nThanks, I appreciate it.\nGio';
/* A: a typical message */
seq('A',s(6).a-.25,{light:1},g=>{push(.015);const t0=s(1).a-.25,k3=s(3).a,send=s(3).b+.1;
  const A=capp(g,{recents:['Tokyo trip','Toast for Sam','Office move plan'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  A.say('Write an email to my landlord about the heater.',k3-.1,s(3).b-.1,send);const R=A.reply(BLAND,s(4).a,{dur:1.6});A.mark(R,'g',w(5,'generic')-.2,undefined,'rgba(140,135,125,.3)')});
/* B: the same request, done properly */
seq('B',s(13).a-.25,{light:1},g=>{push(.015);const t0=s(6).a-.25,send=s(12).b+.15;const A=capp(g,{recents:['Heater email','Tokyo trip','Toast for Sam'],ph:'How can I help you today?',fs:28});
  const L=GOOD.split('\n'),T=[7,8,9,10,11,12].map(i=>[s(i).a-.05,s(i).b-.05]);let acc='';const parts=[];L.forEach((l,i)=>{acc+=(i?'\n':'')+l;parts.push(acc)});
  /* type line by line in time with the narration */
  parts.forEach((p,i)=>{const prev=i?parts[i-1]+'\n':'';A.typeIn(p,T[i][0],T[i][1],i<5?T[i+1][0]-.05:send);});
  /* ...typeIn types from empty each time, so show the earlier lines as already there */
  const kt=A.cp.querySelector('.kt');on(t=>{for(let i=parts.length-1;i>=0;i--){if(t>=T[i][0]-.05&&t<(i<5?T[i+1][0]-.05:send)){const prev=i?parts[i-1]+'\n':'';kt.textContent=prev+typed(L[i],t,T[i][0],T[i][1]);break}}});
  kgreet(A,'Good evening, Gio',0,send);A.say('',0,0,send,{quiet:1});const u=A.sent(GOOD,send);cue('pop',send);A.reply(SHARP,send+.4,{dur:1.6})});
/* C: same task, different email */
seq('C',s(16).a-.25,{},g=>{push(.025);const t0=s(13).a-.2,k2=s(14).a,k3=w(15,'fifteen')-.3;
  const card=(x,title,src,at,dim)=>{const c=mk(g,'kcard','',`left:${x}px;top:170px;width:760px;height:700px;padding:34px 40px;background:#fbfaf8;overflow:hidden`);mk(c,'',title,'font:600 21px Inter;color:#8b887f;margin-bottom:18px');
    const b=mk(c,'kai','','padding:0;font-size:27px');b.innerHTML=richText(src.replace(/\{\{g:([^}]*)\}\}/g,'$1')).render(999);enter(c,at,{dy:30});if(dim)on(t=>{c.style.opacity=lerp(1,.62,prog(t,k2,k2+.5))*eo(prog(t,at,at+.3))});return c};
  card(150,'“Write an email to my landlord about the heater.”',BLAND,t0,1);const c2=card(1010,'The same request, done properly',SHARP,t0+.25);
  on(t=>{const k=Math.sin(Math.PI*prog(t,k2,k2+.8));c2.style.boxShadow=`0 0 0 ${8*k}px rgba(217,119,87,.35)`});
  const sw=mk(g,'kchip',SV(KI.sched,30,CL,2.2)+'<b style="font:700 30px Inter">+0:15</b>','left:1260px;top:900px;height:72px;padding:0 28px;border-radius:36px');enter(sw,k3,{dy:20});count(sw.querySelector('b'),k3,k3+.8,0,15,v=>'+0:'+String(Math.round(v)).padStart(2,'0'))});
/* D: goal, context, tone, format */
seq('D',s(32).a-.25,{},g=>{push(.012);const t0=s(16).a-.2,K=[s(18).a,s(21).a,s(24).a,s(27).a],all=s(29).a,miss=s(31).a;
  const C=[CL,'#5c9ee0','#58b07c','#c99a2e'],N=['Goal','Context','Tone','Format'];
  const card=mk(g,'kuser','',`position:absolute;left:300px;top:200px;width:1320px;font-size:34px;line-height:1.75;padding:40px 48px;border-radius:28px;background:#f0eee6;box-shadow:0 40px 100px rgba(0,0,0,.5)`);enter(card,t0,{dy:30,snd:null});
  const seg=[['Write a short email to my landlord, Mark. ',[3,0]],['The heater in the bedroom has been broken for two weeks. I reported it on the third and heard nothing back. ',[1]],['I need it fixed this week. ',[0]],['Firm but friendly, we get on well. ',[2]],['Under 120 words.',[3]]];
  card.innerHTML=seg.map(([x],i)=>`<span data-i="${i}" style="border-radius:8px;padding:2px 0">${x}</span>`).join('');const SP=[...card.querySelectorAll('span')];
  /* which part lights for which idea: goal = "fixed this week", context = the facts, tone = Mark + firm but friendly, format = short + under 120 words */
  const lit=(i,t)=>{let c=null;const on_=(k)=>t>=K[k]-.05;if(i===2&&on_(0))c=0;if(i===1&&on_(1))c=1;if(i===3&&on_(2))c=2;if(i===0&&on_(2))c=2;if(i===4&&on_(3))c=3;if(i===0&&on_(3)&&t<all)c=3;return c};
  K.forEach(k=>cue('tick',k+.1));
  on(t=>{SP.forEach((e,i)=>{const c=lit(i,t);e.style.background=c===null?'transparent':C[c]+'44';e.style.boxShadow=c===null?'none':`0 3px 0 ${C[c]}`;e.style.opacity=c===null&&t>K[0]?.55:1})});
  const pills=N.map((n,i)=>{const p=mk(g,'kchip',`<i style="width:14px;height:14px;border-radius:50%;background:${C[i]};display:block"></i>${n}`,`left:${300+i*250}px;top:620px;height:64px;font-size:27px;padding:0 26px;border-radius:32px`);
    on(t=>{const u=eo(prog(t,K[i]-.1,K[i]+.3));p.style.opacity=u*(i===2&&t>=miss?lerp(1,.25,prog(t,miss,miss+.4)):1);p.style.transform=`translateY(${(1-u)*20}px) scale(${1+.08*Math.sin(Math.PI*prog(t,all+i*.15,all+i*.15+.4))})`;p.style.borderStyle=i===2&&t>=miss?'dashed':'solid'});return p});
  cue('pop',all);cue('tick',miss)});
/* E: show an example */
seq('E',s(36).a-.25,{light:1},g=>{push(.015);const t0=s(32).a-.2,k1=w(34,'paste')-.2,k2=w(34,'match')-.2,send=s(34).b+.2;
  const A=capp(g,{recents:['Heater email','Tokyo trip'],title:'Newsletter intro'});A.sent('Write the intro for this month’s newsletter. We’re opening on Sundays from June.',-1);A.reply('We are delighted to announce that, starting in June, our store will be open on Sundays.',-1,{dur:.1,quiet:1});
  const ex=mk(A.cp.querySelector('.katt'),'','<div style="font:600 16px Inter;color:#8b887f;margin-bottom:6px">PASTED · last month’s intro</div>Right, so. The coffee machine finally died. We gave it a proper send-off (cake was involved) and the new one arrives Tuesday. Same beans, less drama.','width:100%;border:1.5px solid #dcd9cf;border-radius:14px;padding:14px 18px;font:400 20px/1.5 Inter;color:#3d3c38;background:#faf9f5');
  on(t=>{ex.style.display=(t>=k1&&t<send)?'block':'none';ex.style.opacity=eo(prog(t,k1,k1+.3))});cue('pop',k1);
  A.say('Match this.',k2,k2+.5,send,{files:[`<div class="kfile" style="width:300px;height:96px">Last month’s intro<small>PASTED</small></div>`]});
  A.reply('Right, so. We’re opening on Sundays. From June, the doors are open seven days a week (yes, the coffee machine is coping). Same people, more mornings.',send+.5,{dur:1.2})});
/* F: let Claude ask the questions */
seq('F',s(39).a-.25,{light:1},g=>{push(.015);const t0=s(36).a-.2,k1=w(37,'Ask me')-.1,send=s(37).b+.15;
  const A=capp(g,{recents:['Newsletter intro','Heater email'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  const msg='Help me plan a birthday dinner for my mum. Ask me any questions you need before you start.';A.say(msg,t0+.3,s(37).b-.1,send);
  A.reply('Happy to. A few questions first:\n1. How many people, and is it a surprise?\n2. Roughly what budget per person?\n3. Any foods she loves, or can’t eat?\n4. At a restaurant, or at home?',s(38).a,{dur:1.6});
  A.say('Eight of us, not a surprise, about $60 each. She loves Italian. Restaurant.',w(38,'answers')-.6,s(38).b-.4,s(38).b-.25)});
/* G: say exactly what */
seq('G',s(42).a-.25,{},g=>{push(.025);const t0=s(39).a-.2,k1=s(40).a,k2=s(41).a;
  const a=mk(g,'kuser','',`position:absolute;left:290px;top:300px;font-size:34px;padding:24px 34px;border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.5)`);a.textContent='Make it better.';
  const b=mk(g,'kuser','',`position:absolute;left:290px;top:560px;width:1100px;font-size:34px;padding:24px 34px;border-radius:26px;box-shadow:0 30px 80px rgba(0,0,0,.5)`);b.textContent='The second paragraph is too formal, and cut the part about the deposit.';
  enter(a,k1-.1,{dy:24});enter(b,k2-.1,{dy:24});const x=mk(g,'',XX(64,'#e0796c'),'position:absolute;left:640px;top:306px');const c=mk(g,'',CK(64,'#8cc084'),'position:absolute;left:1420px;top:592px');enter(x,k1+.6,{dy:0,snd:null});enter(c,k2+1.4,{dy:0,snd:null});cue('tick',k1+.6);cue('tick',k2+1.4);
  on(t=>{a.style.opacity=eo(prog(t,k1-.1,k1+.3))*lerp(1,.45,prog(t,k2,k2+.4))})});
/* H: Claude can be wrong */
seq('H',DUR,{light:1},g=>{push(.015);const t0=s(42).a-.2,k1=s(43).a,k2=w(44,'sound')-.2,k3=w(45,'ask where')-.3,send=k3+1.1;
  const A=capp(g,{recents:['Birthday dinner','Newsletter intro','Heater email'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,t0+1.2);
  A.say('When did the Sydney Opera House open?',t0,t0+1,t0+1.2);const R=A.reply('The Sydney Opera House opened in {{x:1975}}.',t0+1.5,{dur:.6});
  A.mark(R,'x',k2,undefined,'rgba(224,121,108,.35)');const fl=mk(A.win,'kcard',XX(26,'#e0796c')+'<span>Wrong. It opened in 1973.</span>','display:flex;align-items:center;gap:10px;padding:12px 18px;font:600 20px Inter;color:#b8483a;z-index:5;right:420px;top:150px');enter(fl,k2+.5,{dy:12,out:k3-.2});
  A.say('Where did that come from? Check it.',k3,k3+.9,send);A.think(send+.2,send+1.4,'Searching the web');
  A.reply('I had that wrong, sorry. The Sydney Opera House opened on **20 October 1973**. [src:sydneyoperahouse.com|#d97757] [src:britannica.com|#5c9ee0]',send+1.5,{dur:.9});
  const sp=mk(g,'','','position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none')});
finish();
