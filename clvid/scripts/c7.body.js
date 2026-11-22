const s=i=>S('c7',i),w=(i,x,d)=>W('c7',i,x,d);
chapter(7,'Getting Claude to remember you','Memory, instructions and projects',s(1).a-.25,9);
const TRIO=[['brain','Memory'],['gear','Instructions'],['proj','Projects']];
/* A: explaining yourself, over and over */
seq('A',s(7).a-.25,{},g=>{push(.02);const t0=s(1).a-.2,K=[s(3).a,s(4).a,s(5).a],k6=s(6).a;
  const M=['{{j:I’m a nurse}}, {{s:keep it plain}}, and {{p:no bullet points}} please. Can you help me write a handover note?','As I said before, {{j:I work as a nurse}}. {{s:Plain English}}, {{p:no bullet points}}. Now a roster swap email.','Again: {{j:nurse}}, {{s:plain}}, {{p:no bullets}}. Can you help with my leave request?'];
  const B=M.map((m,i)=>{const e=mk(g,'kuser','',`position:absolute;left:${260+i*90}px;top:${170+i*190}px;width:1000px;font-size:28px;box-shadow:0 30px 80px rgba(0,0,0,.5);transform:rotate(${(i-1)*1.2}deg)`);
    e.innerHTML=m.replace(/\{\{(\w):([^}]*)\}\}/g,'<mark data-k="$1" style="background:none;border-radius:6px">$2</mark>');enter(e,t0+.1+i*.55,{dy:30,pre:`rotate(${(i-1)*1.2}deg) `,snd:i?null:'pop'});return e});
  const C=['217,119,87','92,158,224','88,176,124'];['j','s','p'].forEach((k,i)=>{cue('tick',K[i]);on(t=>{const u=eo(prog(t,K[i],K[i]+.3))*(1-prog(t,k6-.3,k6));B.forEach(e=>e.querySelectorAll(`mark[data-k="${k}"]`).forEach(m=>m.style.background=`rgba(${C[i]},${(.38*u).toFixed(3)})`))})});
  on(t=>{const u=eio(prog(t,k6-.2,k6+.4));B.forEach((e,i)=>{e.style.opacity=1-u})});
  TRIO.forEach(([ic,n],i)=>{const c=mk(g,'kchip',SV(KI[ic],30,CL,2)+n,`left:${470+i*360}px;top:480px;height:84px;font-size:32px;padding:0 34px;border-radius:42px`);enter(c,k6+.2+i*.2,{dy:24})})});
/* B: memory */
seq('B',s(11).a-.25,{light:1},g=>{push(.012);const t0=s(7).a-.2,k8=s(8).a,k9=s(9).a,n2=w(9,'next time')-.2,k10=s(10).a;
  const A=capp(g,{recents:['Report draft','Tokyo trip','Office move plan'],title:'Report draft'});
  A.sent('Can you tighten the intro of my quarterly report?',-1);A.reply('Here’s a tighter intro, about half the length.',-1,{dur:.1,quiet:1});
  A.say('Also, the deadline moved to Friday the 14th.',k8,k8+1.1,k8+1.25);A.reply('Noted. That gives you nine days.',k8+1.6,{dur:.4});
  const chip=(at,txt)=>{const c=mk(A.win,'kchip',SV(KI.brain,22,CL,2)+txt,'left:340px;top:90px;height:50px;font-size:20px;z-index:8;box-shadow:0 12px 30px rgba(0,0,0,.12)');enter(c,at,{dy:-12,out:at+2.2});return c};chip(k8+2.1,'Saved to memory: report deadline');
  /* a new chat, later */
  const A2=capp(g,{recents:['New chat','Report draft','Tokyo trip'],ph:'How can I help you today?'});kgreet(A2,'Good morning, Gio',0,n2+1.2);on(t=>{A2.win.style.display=t>=n2-.3?'block':'none';A2.win.style.opacity=eo(prog(t,n2-.3,n2))});
  A2.say('When is my report due?',n2-.1,n2+1,n2+1.2);A2.reply('Friday the 14th, since the deadline moved. Want a plan for the next nine days?',n2+1.5,{dur:.7});
  A2.say('Remember that I’m vegetarian.',k10,k10+1,k10+1.15);A2.reply('Got it. I’ll keep that in mind.',k10+1.45,{dur:.3});const c2=mk(A2.win,'kchip',SV(KI.brain,22,CL,2)+'Saved to memory','left:340px;top:90px;height:50px;font-size:20px;z-index:8');enter(c2,k10+1.6,{dy:-12})});
/* C: settings: see, edit, delete */
seq('C',s(14).a-.25,{light:1},g=>{push(.012);const t0=s(11).a-.2,k12=s(12).a,del=w(12,'delete')-.1,k13=s(13).a;
  const A=capp(g,{recents:['New chat','Report draft','Tokyo trip'],title:''});const P=kpage(A,t0);
  P.innerHTML=`<div style="position:absolute;left:90px;top:64px;right:90px"><h2>Settings</h2><div style="display:flex;gap:30px;margin:26px 0 30px;font:600 21px Inter;color:#8b887f"><span>General</span><span style="color:#1f1e1c;border-bottom:3px solid #1f1e1c;padding-bottom:8px">Your Claude</span><span>Usage</span><span>Connectors</span></div>
   <div style="font:600 25px Inter;margin-bottom:14px">Memory</div><div class="ml"></div>
   <div class="sens" style="display:flex;align-items:center;gap:16px;margin-top:26px;padding:20px 22px;border:1.5px solid #e2dfd5;border-radius:14px;background:#fff"><span style="flex:1"><b style="font:600 22px Inter">Include sensitive topics in memory</b><div style="font:400 18px Inter;color:#8b887f;margin-top:4px">Like health or beliefs. Off unless you turn it on.</div></span><span class="ktog"><i></i></span></div></div>`;
  const L=P.querySelector('.ml'),T=['Works as a nurse in Melbourne','Report deadline moved to Friday the 14th','Vegetarian','Planning a Tokyo trip with their partner in April','Prefers short, plain answers'];
  const R=T.map((x,i)=>{const r=mk(L,'',`<span style="flex:1">${x}</span>${SV(IC.pen,24,'#8b887f',1.8)}${SV('<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',24,'#8b887f',1.8)}`,'display:flex;align-items:center;gap:18px;height:62px;padding:0 20px;border-bottom:1.5px solid #eceade;font:500 22px Inter;color:#1f1e1c;background:#fff;overflow:hidden');fade(r,t0+.3+i*.1);return r});
  const gone=R[3];on(t=>{const u=eio(prog(t,del+.4,del+.8));gone.style.height=(62*(1-u))+'px';gone.style.opacity=1-u;gone.style.background=t>=del&&t<del+.5?'#fbe9e4':'#fff'});
  cursor(g,[[k12,1100,800],[del-.4,A.x+A.w-90-20-36,A.y+64+46+26+70+30+3*62+31],[del+1,1300,820],[k13+.3,A.x+A.w-150,A.y+640]],[del]);
  const sn=P.querySelector('.sens');on(t=>{const k=Math.sin(Math.PI*prog(t,k13+.2,k13+1.4));sn.style.boxShadow=`0 0 0 ${6*k}px rgba(217,119,87,.3)`});cue('tick',k13+.2)});
/* D: search past chats (paid plans) */
seq('D',s(17).a-.25,{light:1},g=>{push(.012);const t0=s(14).a-.2,k15=s(15).a,send=w(15,'hotel')+.2,k16=s(16).a;
  const A=capp(g,{recents:['New chat','Report draft','Tokyo trip','Lease'],ph:'How can I help you today?',plan:'Pro plan'});kgreet(A,'Good evening, Gio',0,send);
  const tg=mk(A.win,'kchip','Paid plans','left:340px;top:90px;height:48px;font-size:20px;z-index:8');enter(tg,t0+.3,{dy:-12});
  A.say('What did we decide about the Tokyo hotel?',k15-.1,send-.1,send);A.think(send+.15,send+1.5,'Searching your chats');
  A.reply('In your **Tokyo trip** chat, you picked the small hotel in Asakusa: walkable to the river, and breakfast included. You booked four nights from the 6th.',send+1.55,{dur:1});
  const sw=mk(A.win,'kcard',`<span style="flex:1"><b style="font:600 21px Inter">Search and reference chats</b><div style="font:400 17px Inter;color:#8b887f;margin-top:3px">Settings › Your Claude</div></span><span class="ktog st"><i></i></span>`,'left:50%;bottom:200px;transform:translateX(-50%);width:600px;display:flex;align-items:center;gap:14px;padding:18px 22px;z-index:7;box-shadow:0 20px 50px rgba(0,0,0,.14)');enter(sw,k16-.1,{dy:16});
  const st=sw.querySelector('.st');on(t=>{const on_=!(t>=k16+1&&t<k16+2.2);st.style.background=on_?CL:'#d6d3c9';st.firstChild.style.left=(on_?21:3)+'px'});cue('tick',k16+1)});
/* E: instructions */
seq('E',s(23).a-.25,{light:1},g=>{push(.012);const t0=s(17).a-.2,k18=s(18).a,L=[[19,'I’m a nurse in Melbourne.'],[20,'Use Australian spelling.'],[21,'Keep answers short unless I ask for detail.']],k22=s(22).a;
  const A=capp(g,{recents:['New chat','Report draft','Tokyo trip'],title:''});const P=kpage(A,t0);
  P.innerHTML=`<div style="position:absolute;left:90px;top:64px;right:90px"><h2>Settings</h2><div style="display:flex;gap:30px;margin:26px 0 30px;font:600 21px Inter;color:#8b887f"><span>General</span><span style="color:#1f1e1c;border-bottom:3px solid #1f1e1c;padding-bottom:8px">Your Claude</span><span>Usage</span><span>Connectors</span></div>
   <div style="font:600 25px Inter">Instructions for Claude</div><div style="font:400 19px Inter;color:#8b887f;margin:6px 0 18px">What should Claude know about you, and how should it answer? This applies to every chat.</div><div class="ta" style="height:250px;border:1.5px solid #dcd9cf;border-radius:16px;background:#fff;padding:22px 26px;font:400 25px/1.7 Inter;color:#1f1e1c;white-space:pre-wrap"></div>
   <div class="sv" style="margin-top:20px;display:inline-block;height:56px;padding:0 28px;border-radius:12px;background:#1f1e1c;color:#fff;font:600 22px/56px Inter">Save</div></div>`;
  const ta=P.querySelector('.ta');let full='';L.forEach(([i,x],j)=>{const a=s(i).a,b=Math.min(s(i).b,a+x.length*.05);cue('type',a,b)});
  on(t=>{let out='';L.forEach(([i,x],j)=>{const a=s(i).a,b=Math.min(s(i).b,a+x.length*.05);if(t>=a)out+=(j?'\n':'')+typed(x,t,a,b)});ta.textContent=out;const k=Math.sin(Math.PI*prog(t,k18,k18+.9));ta.style.boxShadow=`0 0 0 ${5*k}px rgba(217,119,87,.3)`});
  const sv=P.querySelector('.sv');btnPulse(sv,k22);const ok=mk(A.win,'kchip',SV(KI.check,22,'#58b07c',2.6)+'Saved. This applies to every new chat.','left:50%;bottom:40px;transform:translateX(-50%);z-index:8');enter(ok,k22+.3,{dy:14})});
/* F: projects: a book */
seq('F',s(29).a-.25,{light:1},g=>{push(.012);const t0=s(23).a-.2,k24=s(24).a,k25=s(25).a,k26=s(26).a,ed=w(26,'editor')-.6,k28=s(28).a;
  const A=capp(g,{recents:['New chat','Report draft','Tokyo trip'],title:''});kside(A,'proj',t0+.1);const P=kpage(A,t0+.2);
  P.innerHTML=`<div style="position:absolute;left:80px;top:56px;right:80px"><div style="font:500 18px Inter;color:#8b887f">Projects  ›</div><h2 style="margin-top:6px">My novel</h2><div style="font:400 20px Inter;color:#8b887f;margin-top:6px">A mystery set in 1950s Hobart</div></div>
   <div class="kcard pch" style="left:80px;top:220px;width:820px;height:640px;padding:24px 28px"><div style="font:600 22px Inter;margin-bottom:14px">Chats</div><div class="cl"></div><div class="kcin" style="position:absolute;left:24px;right:24px;bottom:24px;height:120px;border:1.5px solid #dcd9cf;border-radius:18px;padding:18px 22px;font:400 23px Inter;color:#97948b">New chat in My novel…</div></div>
   <div class="kcard" style="left:940px;top:220px;width:520px;height:300px;padding:24px 28px"><div style="font:600 22px Inter;margin-bottom:14px">Instructions</div><div class="ins" style="font:400 22px/1.5 Inter;color:#1f1e1c"></div></div>
   <div class="kcard" style="left:940px;top:550px;width:520px;height:310px;padding:24px 28px"><div style="font:600 22px Inter;margin-bottom:14px">Files</div><div class="fl" style="display:flex;flex-wrap:wrap;gap:12px"></div></div>`;
  const fl=P.querySelector('.fl');[['Outline','DOCX'],['Chapter 1','DOCX'],['Chapter 2','DOCX'],['Chapter 3','DOCX']].forEach(([n,k],i)=>{const e=mk(fl,'','',`display:inline-block`);e.innerHTML=`<div class="kfile" style="width:216px;height:100px">${n}<small>${k}</small></div>`;const at=w(26,'upload')-.1+i*.18;on(t=>{e.style.opacity=eo(prog(t,at,at+.3));e.style.transform=`translateY(${(1-eo(prog(t,at,at+.3)))*16}px)`});if(!i)cue('pop',at)});
  ktype(P.querySelector('.ins'),'You’re my editor. Be honest.',ed,ed+1.4,{hold:k28});
  const cl=P.querySelector('.cl');[['Is chapter three too slow?',k28+.9],['Does Mara’s motive hold up?',-1],['Better title ideas',-1]].forEach(([x,at],i)=>{const r=mk(cl,'',SV(KI.chats,22,'#8b887f',1.8)+x,'display:flex;align-items:center;gap:12px;height:56px;border-bottom:1.5px solid #eceade;font:500 21px Inter');if(at>0)fade(r,at);else fade(r,ed+1.6+i*.1)});
  /* every chat in the project already knows the book */
  const ans=mk(P,'kcard','','left:80px;top:220px;width:820px;height:640px;padding:28px 32px;z-index:3');ans.innerHTML='<div class="kuser" style="float:right;font-size:23px">Is chapter three too slow?</div><div style="clear:both"></div><div class="kai" style="font-size:25px;margin-top:16px">Honestly, yes. Mara doesn’t find the letter until page 14, and your outline needs it by page 6. Cut the market scene, or move it to chapter four.</div>';
  on(t=>{const u=eo(prog(t,k28+.3,k28+.7));ans.style.opacity=u;ans.style.transform=`translateY(${(1-u)*20}px)`});cue('pop',k28+.3);
  const ws=mk(g,'kchip','Its own files, instructions and chats','left:1290px;top:110px;height:56px;font-size:21px;z-index:9;box-shadow:0 14px 34px rgba(0,0,0,.2)');enter(ws,w(24,'own files')-.3,{dy:12,out:k25})});
/* G: more projects */
seq('G',s(32).a-.25,{light:1},g=>{push(.012);const t0=s(29).a-.2,K=[29,30,31].map(i=>s(i).a);
  const A=capp(g,{recents:['Is chapter three too slow?','Report draft','Tokyo trip'],title:''});kside(A,'proj',t0);const P=kpage(A,t0);P.innerHTML='<div style="position:absolute;left:80px;top:64px"><h2>Projects</h2></div>';
  const C=[['My novel','A mystery set in 1950s Hobart',[['Outline','DOCX'],['Chapter 1','DOCX']],-1],['The bakery','Prices, orders and customer questions',[['Price list','PDF'],['Common questions','DOCX']],K[0]],['Uni: nursing year 2','Course notes and assignments',[['Week 1–6 notes','PDF'],['Assignment brief','PDF']],K[1]],['House renovation','Quotes, plans and the budget',[['Builder quotes','PDF'],['Floor plan','PNG']],K[2]]];
  C.forEach(([n,d,f,at],i)=>{const r=Math.floor(i/2),c=i%2,e=mk(P,'kcard',`<div style="display:flex;align-items:center;gap:12px">${SV(KI.proj,30,CL,1.9)}<b style="font:600 26px Inter">${n}</b></div><div style="font:400 19px Inter;color:#8b887f;margin:8px 0 18px">${d}</div><div style="display:flex;gap:12px">${f.map(([a,b])=>`<div class="kfile" style="width:220px;height:92px">${a}<small>${b}</small></div>`).join('')}</div>`,`left:${80+c*690}px;top:${170+r*330}px;width:660px;height:290px;padding:26px 30px`);if(at<0)fade(e,t0+.2);else enter(e,at-.15,{dy:24})})});
/* H: the fine print */
seq('H',s(34).a-.25,{light:1},g=>{const t0=s(32).a-.2,k33=s(33).a;const bw=pg(g,'cl_proj.jpg',1300);cam(bw,[[t0-.2,V(260,180,900)],[k33-.3,V(260,200,900)]]);hl(bw,BX.cl_proj.all,t0+.4,k33-.2);hl(bw,BX.cl_proj.five,w(32,'five')-.3,k33-.2);
  const b2=pg(g,'cl_pers.jpg',700);b2.root.style.opacity=0;on(t=>{b2.root.style.opacity=eo(prog(t,k33-.25,k33+.15))});cam(b2,[[k33-.3,V(270,300,920)],[DUR,V(270,310,920)]]);hl(b2,BX.cl_pers.paid,k33+.4)});
/* I: so */
seq('I',DUR,{},g=>{push(.025);const t0=s(34).a-.2,K=[s(34).a,s(35).a,s(36).a],k37=s(37).a,SUB=['The things about you','How you like your answers','Each big piece of work'];
  TRIO.forEach(([ic,n],i)=>{const c=mk(g,'kcard',`<div style="width:84px;height:84px;border-radius:24px;background:#f6e3da;display:flex;align-items:center;justify-content:center">${SV(KI[ic],46,CL,2)}</div><div style="font:600 36px Inter;margin-top:28px">${n}</div><div style="font:400 24px Inter;color:#6b6860;margin-top:10px">${SUB[i]}</div>`,`left:${190+i*530}px;top:300px;width:480px;height:360px;padding:40px 40px;background:#fbfaf8;box-shadow:0 40px 100px rgba(0,0,0,.5)`);enter(c,K[i]-.15,{dy:40})});
  const lk=mk(g,'','','position:absolute;left:190px;top:700px;width:1540px;height:6px;border-radius:3px;background:'+CL);on(t=>{lk.style.transform=`scaleX(${eio(prog(t,k37,k37+1.2))})`;lk.style.transformOrigin='0 50%'})});
finish();
