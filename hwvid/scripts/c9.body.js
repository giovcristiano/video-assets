/* c9: hallucinations */
const s=i=>S(PAGE,i);
chapter(9,s(2).a-.3);
const WARN=`<svg viewBox="0 0 100 90" width="56" height="50"><path d="M50 6L95 84H5Z" fill="none" stroke="#f4a6a6" stroke-width="8" stroke-linejoin="round"/><path d="M50 34v24" stroke="#f4a6a6" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="70" r="5.5" fill="#f4a6a6"/></svg>`;
seq('A',s(8).a-.3,{},g=>{const C=[[s(3).a,'<div style="font:500 italic 32px Newsreader,serif;color:#eef1f5;line-height:1.4">“The secret to success is never to sleep.”</div><div style="font:500 24px Inter;color:#9aa4b2;margin-top:16px">— a quote nobody said</div>'],
  [s(4).a,'<div style="width:150px;height:210px;border-radius:8px;background:linear-gradient(160deg,#3b4a63,#1f2838);display:flex;align-items:flex-end;padding:14px;box-sizing:border-box;font:600 22px Newsreader,serif;color:#eef1f5">The Silent Orchard</div><div style="font:500 24px Inter;color:#9aa4b2;margin-top:16px">a book that doesn’t exist</div>'],
  [s(5).a,'<div style="font:600 44px JBM;color:#eef1f5">Founded in 1875</div><div style="font:500 24px Inter;color:#9aa4b2;margin-top:16px">a wrong date</div>']];
  C.forEach((c,i)=>{const b=mk(g,'hwBox',c[1],`left:${150+i*560}px;top:280px;width:500px;height:400px;padding:40px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center`);enter(b,c[0]-.2,{dy:30});
    const w=mk(b,'',WARN,'position:absolute;right:28px;top:24px');fade(w,c[0]+.4);cue('blip',c[0]+.4)});
  const lb=cap(g,'hallucination',960,760,'transform:translateX(-50%);font:600 34px Inter;color:#f4a6a6');fade(lb,s(6).a+.2);ILL(g,150,700);push(.03)});
seq('B',s(9).a-.3,{},g=>{const t8=s(8).a;toks(g,words('The author was born in'),0,220,{fs:64,at:t8-.3,split:t8-.3,ctr:true});
  probs(g,[{w:' 1947',p:.09},{w:' 1952',p:.08},{w:' 1949',p:.08},{w:' 1961',p:.07}],560,420,{at:t8+.3,pick:0,pickAt:W(PAGE,8,'always produces'),w:560,labW:200,max:.4});
  const c=cap(g,'no good option, but one still gets picked',560,760);fade(c,W(PAGE,8,'always produces')+.2);push(.03)});
RA('C',s(10).a-.3,'hw_tr_hall',[['basic',s(9).a+.6]],{x:380,up:200,w:820});
RA('D1',s(11).a-.3,'hw_hall',[['title',s(10).a],['stud',s(10).a+.8]],{x:10,up:110,w:1180});
seq('D2',s(13).a-.3,{},g=>{const t11=s(11).a,t12=s(12).a;const sh=mk(g,'hwBox','<div style="font:600 30px Inter;color:#eef1f5">Q7. In which year did ...?</div>','left:250px;top:200px;width:1420px;padding:36px 44px;box-sizing:border-box');enter(sh,t11-.3,{dy:30});
  const R=[['“I don’t know”','0 points','#9aa4b2'],['a guess','0 or 1 point','#7ee0c3']];R.forEach((r,i)=>{const n=node(g,`<span style="color:${r[2]}">${r[0]}</span>`,350,400+i*170,{at:W(PAGE,11,i?'guess':'saying')-.1,css:'font-size:36px'});
    const p=mk(g,'hwMono',r[1],`left:1100px;top:${420+i*170}px;font-size:40px;color:${r[2]}`);fade(p,W(PAGE,11,i?'might be right':'earns nothing'))});
  const win=node(g,'guessing wins',1100,750,{at:t12,cls:'on'});push(.03)});
RA('D3',s(15).a-.3,'hw_hall',[['rew',s(13).a+.8],['test',s(14).a]],{x:10,up:150,w:1180});
RA('E1',s(17).a-.3,'hw_tr_hall',[['def',s(16).a+.3]],{x:380,up:320,w:820});
seq('E2',s(22).a-.3,{},g=>{const t17=s(17).a,t18=s(18).a,t19=s(19).a,t20=s(20).a,t21=s(21).a;
  const nm=mk(g,'hwBig','','left:960px;top:140px;transform:translateX(-50%);font-size:54px');
  const ke=node(g,'<div style="font:600 32px Inter">known entity</div><small>“I know this name”</small>',230,420,{at:t17-.2});
  const ca=node(g,'<div style="font:600 32px Inter">can’t answer</div><small>on by default</small>',820,420,{at:t17+.2});
  const out=mk(g,'hwBox','','left:1360px;top:400px;width:420px;height:150px;display:flex;align-items:center;justify-content:center;font:600 32px Inter;color:#eef1f5;text-align:center;padding:0 20px;box-sizing:border-box');enter(out,t17+.6,{dy:20});
  const sv=svgLayer(g);wire(sv,{x1:590,y1:470,x2:810,y2:470,a:t18-.3,col:'#f4a6a6',w:6});const bar=mk(g,'','','position:absolute;left:800px;top:440px;width:8px;height:64px;border-radius:4px;background:#f4a6a6');fade(bar,t18);
  wire(sv,{x1:1160,y1:470,x2:1350,y2:470,a:t17+.6,col:'#3d5163',w:5});
  const K=[[t17,'',0,1,'…'],[t18,'Michael Jordan',1,0,'basketball player'],[t19,'Michael Batkin',0,1,'I don’t know who that is.'],[t20,'a name it half-recognizes',.8,0,'a confident, invented answer']];
  on(t=>{let k=K[0];for(const x of K)if(t>=x[0])k=x;nm.textContent=k[1];ke.classList.toggle('on',k[2]>.5);ca.classList.toggle('warn',k[3]>.5);ca.style.opacity=k[3]>.5?1:.4;out.textContent=t<t18?'':k[4];
    out.style.color=t>=t21?'#f4a6a6':t>=t20?'#eef1f5':'#eef1f5';out.style.borderColor=t>=t21?'#f4a6a6':'#252d39';bar.style.background=k[2]>.5?'#f4a6a6':'#3d4a57'});
  [t18,t19,t20].forEach(x=>cue('pop',x));cue('blip',t21+.2);ILL(g,230,900);push(.02)});
RA('F1',s(27).a-.3,'hw_redhall',[['idk',s(24).a+.2],['quote',s(25).a+.2],['bon',s(26).a+.3]],{x:300,up:200,w:880});
seq('F2',s(28).a-.3,{},g=>{const t27=s(27).a;['names','numbers','quotes','dates'].forEach((c,i)=>node(g,c,420+i*290,470,{at:W(PAGE,27,c)-.2,cls:'warn',css:'font-size:36px'}));push(.04)});
seq('G',DUR,{},g=>{const t28=s(28).a,t29=s(29).a,t30=s(30).a;const sb=mk(g,'hwBox','','left:200px;top:120px;width:700px;height:80px;border-radius:40px;display:flex;align-items:center;padding:0 34px;box-sizing:border-box;font:500 30px Inter;color:#c6ced8');sb.textContent='Searching the web…';enter(sb,t28,{dy:24});
  ctxwin(g,{x:200,y:300,w:1520,h:170,at:t29-.3,B:[{lab:'result 1',col:'#8fc2f5',w:300,at:t29+.2},{lab:'result 2',col:'#8fc2f5',w:300,at:t29+.4},{lab:'result 3',col:'#8fc2f5',w:300,at:t29+.6},{lab:'your question',col:'#f6c87a',w:340,at:t29}]});
  const A=words('The museum opens at 9 a.m. on weekdays.');writer(g,200,560,A,steps(A.length,t29+2.2,t29+3.6),{w:1300,fs:44});
  const src=node(g,'source: the museum’s own site',200,680,{at:t30-.2,cls:'on',css:'font-size:28px'});ILL(g,1590,520);push(.03)});
finish();
