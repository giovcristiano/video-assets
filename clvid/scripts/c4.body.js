const s=i=>S('c4',i),w=(i,x,d)=>W('c4',i,x,d);
chapter(4,'Picking a model','Which Claude to use, and when',s(1).a-.25,9);
const MROWS=[[null,'Opus','Thinks hardest, for difficult work'],[null,'Sonnet','Smart and fast, for everyday work','<span style="color:#d97757">'+KS('check',24,'#d97757',2.4)+'</span>'],[null,'Haiku','Fastest, for quick simple jobs'],'-',[null,'Fable<span class="ktag">Paid plans</span>','The most capable Claude']];
/* A: the model menu */
seq('A',s(2).a-.25,{light:1},g=>{push(.02);const t0=s(1).a-.25,k1=w(1,'menu')-.3;
  const A=capp(g,{recents:['Birthday dinner','Heater email','Tokyo trip'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0);
  const m=A.at('model',k1);cursor(g,[[t0+.2,900,600],[k1-.1,m[0],m[1]],[s(1).b+.4,m[0]-40,m[1]-200]],[k1]);kmenu(A,MROWS,k1+.15,undefined,{right:60,w:520,sel:[[1,k1+.9]]})});
/* B: sizes, like coffee */
function cup(g,x,base,sz,label,o={}){const W=sz,H=sz*1.15,el=mk(g,'','',`position:absolute;left:${x-W/2}px;top:${base-H}px;width:${W}px;height:${H}px`);
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 100 115"><path d="M14 22h72l-8 86a6 6 0 0 1-6 5H28a6 6 0 0 1-6-5z" fill="#2b2a27" stroke="#e9e4d8" stroke-width="3.2" stroke-linejoin="round"/><path d="M10 14h80v8H10z" fill="#e9e4d8"/><path class="klv" d="M19 60h62l-4 46a5 5 0 0 1-5 4H28a5 5 0 0 1-5-4z" fill="${o.col||CL}" opacity=".9"/><path d="M28 74h44" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-linecap="round"/></svg>`;
  const lb=mk(g,'',label,`position:absolute;left:${x-200}px;width:400px;top:${base+26}px;text-align:center;font:600 40px Inter,sans-serif;color:#f1efe8`);return {el,lb}}
seq('B',s(13).a-.25,{},g=>{push(.02);const t0=s(2).a-.2,K=[s(3).a,s(5).a,s(7).a],BASE=640,X=[560,960,1360],SZ=[190,250,320];
  const C=K.map((k,i)=>{const c=cup(g,X[i],BASE,SZ[i],['Haiku','Sonnet','Opus'][i]);enter(c.el,t0+.2+i*.18,{dy:40});fade(c.lb,t0+.4+i*.18);return c});
  on(t=>{const cur=t>=K[2]?2:t>=K[1]?1:t>=K[0]?0:-1;C.forEach((c,i)=>{const lit=cur===-1||cur===i;c.el.style.filter=`brightness(${lit?1:.55})`;c.lb.style.color=lit?'#f1efe8':'#6b6860'})});
  /* speed and limit, per size */
  const bars=[['Speed',[.95,.7,.38]],['Uses your limit',[.2,.45,.85]]].map(([n,v],j)=>{const y=820+j*70,lb=mk(g,'',n,`position:absolute;left:470px;width:280px;top:${y}px;font:500 26px Inter;color:#b9b4a8`),tr=mk(g,'kmeter','',`position:absolute;left:770px;top:${y+8}px;width:680px;height:16px;background:#33312c`),f=mk(tr,'','','position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:#e9e4d8');
    on(t=>{let val=0,a=0;K.forEach((k,i)=>{if(t>=k+.3){val=v[i];a=k+.3}});const prev=K.reduce((p,k,i)=>t>=k+.3&&i>0?v[i-1]:p,0);f.style.width=(100*lerp(prev,val,eio(prog(t,a,a+.5))))+'%';const vis=eo(prog(t,K[0]+.2,K[0]+.6));lb.style.opacity=vis;tr.style.opacity=vis;f.style.background=j&&t>=K[2]+.3?CL:'#e9e4d8'});return f});
  const tasks=['A long report','A tricky decision','A big piece of writing'];tasks.forEach((x,i)=>{const c=mk(g,'kchip',SV(KI.doc,24,CL,2)+x,`left:${1560}px;top:${300+i*84}px;height:62px;font-size:24px`);enter(c,s(10+i).a-.1,{dy:16})})});
/* C: Fable */
seq('C',s(15).a-.25,{},g=>{push(.025);const t0=s(13).a-.2,k2=s(14).a;
  [[560,190,'Haiku'],[860,250,'Sonnet'],[1170,320,'Opus']].forEach(([x,sz,l],i)=>{const c=cup(g,x,640,sz*.8,l);c.lb.style.fontSize='30px';c.lb.style.color='#8f8b80';c.el.style.filter='brightness(.6)';fade(c.el,t0);fade(c.lb,t0)});
  const f=cup(g,1520,640,330,'Fable',{col:'#e9b44c'});enter(f.el,t0+.3,{dy:50});fade(f.lb,t0+.5);const tg=mk(g,'kchip','Paid plans','left:1440px;top:250px;height:52px;font-size:22px');enter(tg,t0+.7,{dy:14});
  on(t=>{const k=.5+.5*Math.sin(t*2.2);f.el.style.filter=`drop-shadow(0 0 ${18+14*k}px rgba(233,180,76,.45))`});
  const tr=mk(g,'kmeter','','position:absolute;left:1340px;top:820px;width:360px;height:16px;background:#33312c'),fl=mk(tr,'','','position:absolute;left:0;top:0;bottom:0;border-radius:8px;background:'+CL);const lb=mk(g,'','Uses your limit','position:absolute;left:1340px;top:770px;font:500 24px Inter;color:#b9b4a8');
  on(t=>{const v=eo(prog(t,k2,k2+.5));tr.style.opacity=v;lb.style.opacity=v;fl.style.width=(100*eio(prog(t,k2+.2,k2+1.2)))+'%'})});
seq('C2',s(16).a-.25,{light:1},g=>{const t0=s(15).a-.2,k2=w(15,'on Max')-.2;const bw=pg(g,'pr_top.jpg',1500);const B=BX.pr_top;
  cam(bw,[[t0-.2,V(380,470,760)],[s(15).b+.3,V(380,480,760)]]);hl(bw,B.fablepro,w(15,'usage credits')-.6);hl(bw,B.fable,k2+.2)});
/* D: start with Sonnet, then Opus */
seq('D',s(20).a-.25,{light:1},g=>{push(.015);const t0=s(16).a-.2,k1=s(17).a,k2=s(18).a,sw=w(18,'Opus')-.6;
  const A=capp(g,{recents:['Birthday dinner','Heater email','Tokyo trip'],ph:'How can I help you today?'});kgreet(A,'Good evening, Gio',0,k1+1.1);
  const Q='Should I take the job offer in Brisbane? Here are the details.';A.say(Q,k1-.1,k1+.95,k1+1.1,{files:[A.file('Offer letter','PDF','2 pages')]});
  A.reply('It depends on what matters most to you. The salary is higher, but you’d also be moving away from your support network, so weigh both.',k1+1.4,{dur:1});
  const m=A.at('model',sw);kmenu(A,MROWS,sw,sw+1.1,{right:60,w:520,sel:[[0,sw+.55]]});A.model('Opus',sw+.7);cursor(g,[[k2-.3,1200,700],[sw-.1,m[0],m[1]],[sw+.55,m[0]-60,m[1]-470],[sw+1.6,A.at('send',sw+1.6)[0],A.at('send',sw+1.6)[1]]],[sw,sw+.55]);
  A.say(Q,sw+1.15,sw+1.8,sw+2.0,{files:[A.file('Offer letter','PDF','2 pages')]});A.think(sw+2.2,sw+3.3,'Thinking');
  A.reply('Three things decide this.\n1. **Money:** after Brisbane rent, you keep about $9,000 more a year, not the $22,000 the offer suggests.\n2. **Growth:** the role leads a team; your current one doesn’t.\n3. **People:** list who you’d see less, and how often.\nIf 2 matters more than 3, take it.',sw+3.35,{dur:2.2})});
/* E: effort */
seq('E',s(23).a-.25,{light:1},g=>{push(.015);const t0=s(20).a-.2,k1=s(21).a,k2=s(22).a;
  const A=capp(g,{recents:['Job offer','Birthday dinner','Heater email'],title:'Job offer',model:'Opus'});A.sent('Should I take the job offer in Brisbane? Here are the details.',-1,{files:[A.file('Offer letter','PDF','2 pages')]});A.reply('Three things decide this.\n1. **Money:** after Brisbane rent, you keep about $9,000 more a year.\n2. **Growth:** the role leads a team; your current one doesn’t.\n3. **People:** list who you’d see less, and how often.',-1,{dur:.1,quiet:1});
  const pop=mk(A.win,'kpop','<div style="font:600 22px Inter;padding:10px 14px 4px">Effort</div><div style="font:400 18px Inter;color:#8b887f;padding:0 14px 16px">How much Claude thinks before it answers</div><div class="seg" style="display:flex;gap:6px;background:#f0eee6;border-radius:14px;padding:6px;margin:0 10px 10px"></div>','width:520px');
  const seg=pop.querySelector('.seg'),L=['Low','Medium','High'].map(x=>mk(seg,'',x,'flex:1;height:52px;border-radius:10px;font:600 21px/52px Inter;text-align:center;color:#6b6860'));
  const tb=A.at('tools',t0);cursor(g,[[t0+.1,1100,760],[t0+.8,tb[0],tb[1]],[k1+.2,tb[0]+330,tb[1]-110],[k2+.2,tb[0]+30,tb[1]-110]],[t0+.9,k1+.3,k2+.3]);
  on(t=>{const u=eo(prog(t,t0+.95,t0+1.2));pop.style.opacity=u;const top=A.h-parseFloat(A.cp.style.bottom||30)-A.cp.offsetHeight-pop.offsetHeight-12;pop.style.left=(tb[0]-A.x-40)+'px';pop.style.top=top+'px';pop.style.transform=`translateY(${(1-u)*12}px)`;
    const sel=t>=k2+.3?0:t>=k1+.3?2:1;L.forEach((e,i)=>{e.style.background=i===sel?'#fff':'transparent';e.style.color=i===sel?'#1f1e1c':'#8b887f';e.style.boxShadow=i===sel?'0 1px 4px rgba(0,0,0,.12)':'none'})});cue('pop',t0+.95);
  /* what more effort looks like: a longer think */
  const th=mk(g,'kcard','','left:1240px;top:180px;width:520px;padding:22px 26px;font:500 21px/1.6 Inter;color:#6b6860;z-index:6');th.innerHTML=['Checking the maths','Trying another way','Comparing both answers'].map(x=>`<div style="display:flex;align-items:center;gap:10px">${SV(KI.check,22,'#58b07c',2.4)}${x}</div>`).join('');
  on(t=>{const u=eo(prog(t,k1+.6,k1+1))*(1-prog(t,k2,k2+.3));th.style.opacity=u;th.style.transform=`translateY(${(1-u)*16}px)`;[...th.children].forEach((e,i)=>e.style.opacity=prog(t,k1+.8+i*.5,k1+1+i*.5))})});
/* F: names change, sizes stay */
seq('F',DUR,{},g=>{push(.025);const t0=s(23).a-.2,k2=s(24).a,X=[560,960,1360],SZ=[190,250,320],N=['Haiku','Sonnet','Opus'],V=[['3','3.5','4.5',''],['3.5','3.7','4','4.5',''],['3','4','4.1','4.5','']];
  N.forEach((n,i)=>{const c=cup(g,X[i],640,SZ[i],n);fade(c.el,t0);fade(c.lb,t0);const vs=V[i];
    on(t=>{const p=prog(t,t0+.3,k2-.2),k=Math.min(vs.length-1,Math.floor(p*vs.length));c.lb.textContent=n+(vs[k]?' '+vs[k]:'');const j=Math.sin(Math.PI*((p*vs.length)%1));c.lb.style.transform=`translateY(${-6*j}px)`;
      c.el.style.transform=`scale(${1+.04*Math.sin(Math.PI*prog(t,k2,k2+.6))})`})});cue('count',t0+.3,k2-t0-.5)});
finish();
