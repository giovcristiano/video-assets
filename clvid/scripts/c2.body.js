const s=i=>S('c2',i),w=(i,x,d)=>W('c2',i,x,d);
chapter(2,'Your first conversation','Talking to Claude, and when to start fresh',s(1).a-.25,9);
const TOKYO='I’m going to Tokyo for five days in April with my partner. We love food and walking, and we’re not into museums. Plan our days.';
const PLAN=`Here’s a plan built around eating well and walking a lot, with no museums.
# {{d:Day 1}}: Shibuya and Harajuku
- {{w:Walk}} Cat Street, then {{f:gyoza}} in a tiny Shibuya counter bar
# {{d:Day 2}}: Asakusa and the river
- {{w:Riverside walk}} under the {{a:cherry blossoms}}, {{f:street snacks}} on Nakamise
# {{d:Day 3}}: Tsukiji and Ginza
- {{f:Breakfast sushi}} at the outer market, {{t:a table for two}} at an izakaya
# {{d:Day 4}}: Yanaka and Nezu
- Old-town {{w:walking loop}}, {{f:taiyaki}} and {{f:soba}}
# {{d:Day 5}}: Shimokitazawa
- {{w:Slow morning walk}}, {{f:curry}} and vintage shops. {{m:No museums.}}`;
/* A: the message box */
seq('A',s(4).a-.25,{light:1},g=>{push(.02);const t0=s(1).a-.25,k1=w(1,'message box')-.2,k3=s(3).a;
  const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,w(3,'enter'));
  on(t=>{const k=eo(prog(t,k1,k1+.4))*(1-prog(t,k3-.2,k3+.2));A.cp.style.boxShadow=`0 0 0 ${7*k}px rgba(217,119,87,.35),0 6px 24px rgba(0,0,0,.06)`});
  const dim=mk(A.win,'','','position:absolute;inset:0;background:rgba(20,19,17,.35);pointer-events:none;z-index:1');on(t=>{dim.style.opacity=eo(prog(t,k1,k1+.4))*(1-prog(t,k3-.3,k3+.2))});A.cp.style.zIndex=2;
  A.say('What can I cook tonight with eggs, spinach and feta?',k3-.1,w(3,'enter')-.1,w(3,'enter'));A.reply('A spinach and feta omelette. Wilt the spinach in butter first, then fold it in with the feta for the last minute.',w(3,'replies')-.1,{dur:1.2})});
/* B: Tokyo */
let U1;
seq('B',s(17).a-.25,{light:1},g=>{const t0=s(4).a-.25,ka=s(6).a,send=s(8).b+.1,rp=s(9).a+.1;push(.015);
  const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,send);
  const u=A.say(TOKYO,ka-.1,s(8).b-.1,send);u.innerHTML='I’m going to Tokyo for {{d}} in {{a}} with {{t}}. We love {{f}} and {{w}}, and {{m}}. Plan our days.'.replace('{{d}}','<mark data-k="d">five days</mark>').replace('{{a}}','<mark data-k="a">April</mark>').replace('{{t}}','<mark data-k="t">my partner</mark>').replace('{{f}}','<mark data-k="f">food</mark>').replace('{{w}}','<mark data-k="w">walking</mark>').replace('{{m}}','<mark data-k="m">we’re not into museums</mark>');
  A.think(send+.15,rp,'Thinking');const R=A.reply(PLAN,rp,{dur:3.2,fs:25});A.look(u,s(10).a-.3);
  const C1='rgba(217,119,87,.3)',C2='rgba(92,158,224,.28)',C3='rgba(88,176,124,.3)',C4='rgba(201,154,46,.32)',C5='rgba(160,110,200,.26)';
  [[u,'d',s(13).a,C1],[R,'d',s(13).a+.15,C1],[u,'a',s(14).a,C2],[R,'a',s(14).a+.15,C2],[u,'t',s(15).a,C3],[R,'t',s(15).a+.15,C3],[u,'f',s(16).a,C4],[R,'f',s(16).a+.15,C4],[u,'w',w(16,'walking'),C5],[R,'w',w(16,'walking')+.15,C5],[u,'m',w(16,'museums')-.2,C1],[R,'m',w(16,'museums')-.05,C1]].forEach(([e,k,a,c])=>A.mark(e,k,a,undefined,c));
  /* "it didn't just list the famous sights" */
  const fam=mk(g,'kcard','<div style="font:600 19px Inter;color:#8b887f;margin-bottom:10px">A generic list</div>'+['Tokyo Skytree','Senso-ji','The National Museum','Shibuya Crossing','teamLab'].map(x=>`<div style="font:400 23px/1.7 Inter;color:#6b6860;text-decoration:line-through;text-decoration-color:${CL}">${x}</div>`).join(''),'left:1440px;top:250px;width:380px;padding:24px 28px;z-index:6;box-shadow:0 30px 70px rgba(0,0,0,.25)');
  on(t=>{const v=eo(prog(t,s(11).a-.2,s(11).a+.2))*(1-prog(t,s(12).a+.1,s(12).a+.5));fam.style.opacity=v;fam.style.transform=`translateX(${(1-v)*40}px) rotate(2deg)`;fam.style.display=v>0?'block':'none'});cue('pop',s(11).a-.2);U1=u});
/* C: it only sees your message */
seq('C',s(21).a-.25,{},g=>{push(.03);const t0=s(17).a-.2,k1=s(19).a,k2=s(20).a;
  const m=mk(g,'kuser','',`position:absolute;left:560px;top:420px;width:800px;font-size:30px;padding:26px 32px;border-radius:26px;box-shadow:0 40px 100px rgba(0,0,0,.5);background:#f0eee6`);m.textContent=TOKYO;enter(m,t0,{dy:30,snd:null});
  const L=[['Your budget',300,200,-4],['You hate crowds',1360,170,3],['Your partner is vegetarian',140,700,2],['You’ve been to Tokyo before',1300,760,-3],['You fly in at 6 am',820,180,-2],['A bad knee',860,880,4]];
  L.forEach(([txt,x,y,r],i)=>{const c=mk(g,'','',`position:absolute;left:${x}px;top:${y}px;padding:18px 26px;border-radius:16px;border:2px dashed #5a564e;font:500 27px Inter;color:#b9b4a8;transform:rotate(${r}deg)`);c.textContent=txt;const at=k1-.2+i*.12;
    on(t=>{const u=eo(prog(t,at,at+.35));c.style.opacity=u*(1-.75*prog(t,k2,k2+.5));c.style.filter=`blur(${3*prog(t,k2,k2+.5)}px)`})});
  on(t=>{const k=Math.sin(Math.PI*prog(t,k2,k2+1.2));m.style.boxShadow=`0 40px 100px rgba(0,0,0,.5),0 0 0 ${10*eo(prog(t,k2,k2+.4))}px rgba(217,119,87,${.35*eo(prog(t,k2,k2+.4))})`});cue('tick',k2)});
/* D: keep replying */
seq('D',s(30).a-.25,{light:1},g=>{const t0=s(21).a-.2;push(.015);const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan'],title:'Tokyo trip'});
  const u0=A.sent(TOKYO,-1);A.reply(PLAN.replace(/\{\{\w:([^}]*)\}\}/g,'$1'),-1,{dur:.1,quiet:1,fs:25});
  const m1=s(24).a,m2=s(25).a,m3=s(26).a;
  A.say('Make day three cheaper.',m1-.1,m1+.6,m1+.75);A.reply('# Day 3, cheaper\n- Breakfast at a standing sushi counter instead: about ¥1,500 each\n- Dinner: a yakitori stand under the train tracks in Yurakucho',m1+1.05,{dur:.8,fs:25});
  A.say('Swap the sushi place for somewhere the locals go.',m2-.1,m2+1.1,m2+1.25);A.reply('Swapped. Try the counter inside the Tsukiji outer market that opens at 6 am. Mostly market workers, no English menu, and no queue before 7.',m2+1.5,{dur:1,fs:25});
  A.say('Turn the whole thing into a packing checklist.',m3-.1,m3+1.1,m3+1.25);A.reply('# Packing for Tokyo in April\n- Comfortable walking shoes, already broken in\n- A light rain jacket\n- Some cash: many small food places don’t take cards\n- A small bag for snacks and rubbish',m3+1.5,{dur:1.3,fs:25});
  /* it remembers everything earlier in this chat */
  const k=s(27).a;A.look(u0,k+.1,s(29).a-.2);const br=mk(A.win,'','',`position:absolute;left:${A.SW+70}px;top:90px;width:6px;border-radius:3px;background:${CL};z-index:4`);on(t=>{const u=eio(prog(t,k+.3,k+1.4))*(1-prog(t,s(29).a-.3,s(29).a));br.style.height=(760*u)+'px';br.style.opacity=u>0?1:0});cue('whoosh',k+.1)});
/* E: say so */
seq('E',s(36).a-.25,{light:1},g=>{const t0=s(30).a-.2;push(.015);const A=capp(g,{recents:['Tokyo trip','Lease questions','Office move plan'],title:'Toast for Sam'});
  A.sent('Write a one-minute toast for my friend Sam’s 30th. He loves bad puns and his dog, Biscuit.',-1);
  A.reply('Friends, family, and of course Biscuit, who I’m told RSVP’d first. We’re here to celebrate Sam, a man who has spent thirty years perfecting two things: loyalty and the worst puns known to science. Sam, you’re one of the good ones.',-1,{dur:.1,quiet:1});
  const a1=s(31).a,a2=s(32).a,a3=s(33).a;
  A.say('Too long.',a1-.15,a1+.25,a1+.35);A.reply('Sam: thirty years of loyalty, terrible puns, and a dog with better manners than all of us. To Sam!',a1+.6,{dur:.6});
  A.say('More casual.',a2-.15,a2+.3,a2+.4);A.reply('Sam! Thirty, still making the worst puns in the room, still Biscuit’s favourite human. Love you, mate. Cheers!',a2+.65,{dur:.6});
  A.say('Try a completely different angle.',a3-.15,a3+.6,a3+.75);A.reply('Biscuit asked me to say a few words. Woof. That’s it. He says you’re the best, and he’d know. To Sam!',a3+1,{dur:.7})});
/* F: one sheet of paper */
seq('F',s(42).a-.25,{},g=>{push(.025);const t0=s(36).a-.2,k1=s(37).a,k2=s(38).a,k3=s(40).a,k4=s(41).a;
  const nc=mk(g,'kchip',`<span class="kplusc" style="width:34px;height:34px;border-radius:50%;background:${CL};display:flex;align-items:center;justify-content:center">${KS('plus',22,'#fff',2.6)}</span>New chat`,'left:820px;top:440px;height:80px;font-size:32px;padding:0 34px 0 22px;border-radius:40px');
  on(t=>{const u=eo(prog(t,t0,t0+.4))*(1-prog(t,k2-.3,k2));nc.style.opacity=u;nc.style.transform=`scale(${1+.08*Math.sin(Math.PI*prog(t,k1,k1+.5))})`});cue('tick',k1);
  const P=mk(g,'','','position:absolute;left:610px;top:110px;width:700px;height:870px;background:#fbfaf6;border-radius:6px;box-shadow:0 40px 100px rgba(0,0,0,.6);overflow:hidden;padding:56px 60px');
  const TOK=['Day 1: Shibuya and Harajuku','Day 2: Asakusa and the river','Day 3: Tsukiji, cheaper','Packing: shoes, rain jacket, cash'],TAX=['Can I claim my home office?','What about my phone bill?','Deadline is 31 October'],WRK=['Reply to Priya about the launch','Make it shorter','Now more formal'];
  const lines=[];[[TOK,'#1f1e1c',0],[TAX,'#2f5f8f',1],[WRK,'#7a3f2a',2]].forEach(([arr,col,grp])=>arr.forEach((x,i)=>lines.push([x,col,grp,i])));
  const order=[0,1,2,3,4,5,6,7,8,9];const ys=[0,58,116,174, 250,308,366, 442,500,558];
  lines.forEach(([x,col,grp,i],n)=>{const e=mk(P,'',x,`position:absolute;left:60px;right:40px;top:${56+ys[n]}px;font:400 30px Newsreader,serif;color:${col}`);const at=grp===0?k2+.1+i*.1:k3+(grp===1?.0:.8)+i*.12;
    const jx=((n*37)%11-5)*7,jy=((n*53)%13-6)*14;on(t=>{e.style.opacity=eo(prog(t,at,at+.3));const mud=prog(t,k3+1.4,k3+2.6);e.style.transform=`translate(${jx*mud}px,${jy*mud}px) rotate(${((n%5)-2)*1.5*mud}deg)`;e.style.filter=`blur(${1.6*mud}px)`})});
  on(t=>{const u=eo(prog(t,k2-.2,k2+.3))*(1-eio(prog(t,k4-.1,k4+.4)));P.style.opacity=u;P.style.transform=`translateY(${(1-u)*40}px) rotate(-1.5deg)`});
  /* new topic, new chat: three clean sheets */
  [[TOK,'Tokyo trip',-6,330],[TAX,'Tax questions',0,860],[WRK,'Launch email',5,1390]].forEach(([arr,title,r,cx],i)=>{const q=mk(g,'','',`position:absolute;left:${cx-230}px;top:200px;width:460px;height:640px;background:#fbfaf6;border-radius:6px;box-shadow:0 30px 80px rgba(0,0,0,.55);padding:44px 40px`);
    q.innerHTML=`<div style="font:600 22px Inter;color:#8b887f;margin-bottom:26px">${title}</div>`+arr.map(x=>`<div style="font:400 27px/1.5 Newsreader,serif;color:#1f1e1c;margin-bottom:14px">${x}</div>`).join('');const at=k4+.1+i*.15;cue('pop',at,i);
    on(t=>{const u=eo(prog(t,at,at+.45));q.style.opacity=u;q.style.transform=`translateY(${(1-u)*60}px) rotate(${r*u}deg)`})})});
/* G: old chats live in the sidebar */
seq('G',DUR,{light:1},g=>{push(.02);const t0=s(42).a-.2;const R=['Tokyo trip','Tax questions','Launch email','Toast for Sam','Lease questions','Office move plan','Bake sale poster'];
  const A=capp(g,{recents:R,ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);R.forEach((r,i)=>kside(A,i,t0+.5+i*.15,t0+.9+i*.15));const a=A.rec[0];cursor(g,[[t0+.2,900,700],[t0+1.6,a.cx,a.cy],[DUR,a.cx,A.rec[6].cy]],[t0+1.7])});
finish();
