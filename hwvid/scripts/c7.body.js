/* c7: the context window */
const s=i=>S(PAGE,i);
chapter(7,s(2).a-.3);
const CB=(lab,col,w,at)=>({lab,col,w,at});
seq('A',s(6).a-.3,{},g=>{const t3=s(3).a,t4=s(4).a,t5=s(5).a;const lb=cap(g,'context window',160,330,'font:600 30px Inter;color:#7ee0c3');fade(lb,t4);
  ctxwin(g,{x:160,y:380,w:1600,h:200,at:t4-.2,B:[CB('your message','#8fc2f5',300,W(PAGE,5,'messages')),CB('its reply','#9fd8a8',360,W(PAGE,5,'replies')),CB('a file','#f6c87a',380,W(PAGE,5,'files')),CB('your message','#8fc2f5',260,W(PAGE,5,'files')+.5),CB('writing…','#c5a8f5',280,W(PAGE,5,'files')+1)]});
  const n=node(g,'what it learned in training',160,720,{at:t5+1.6,css:'color:#8d97a5'});cap(g,'kept separate',620,742);push(.03)});
RA('B',s(7).a-.3,'hw_ctx',[['wm',s(6).a+.3]],{x:280,up:180,w:880});
seq('C',s(9).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a;const md=node(g,'<div style="font:600 34px Inter">model</div>',1480,440,{at:t7-.2,cls:'on'});const sv=svgLayer(g);
  const T=[t7+.3,t7+2.2,t7+4.1];T.forEach((tt,k)=>{for(let j=0;j<=k*2;j++){const b=mk(g,'','',`position:absolute;left:${240+(j%2)*120}px;top:${200+j*90}px;width:520px;height:66px;border-radius:16px;background:${j%2?'rgba(158,216,168,.18)':'rgba(143,194,245,.18)'};border:2px solid ${j%2?'#9fd8a8':'#8fc2f5'}`);
    on(t=>{const a=eo(prog(t,tt-.2+(j===k*2?0:-.2),tt));b.style.opacity=t<tt-.4?0:a;const u=eio(prog(t,tt+.6,tt+1.4));b.style.transform=`translate(${u*1000}px,${u*(240-j*90)}px) scale(${lerp(1,.25,u)})`;if(t>tt+1.4)b.style.opacity=0})}
    cue('whoosh',tt+.6)});cap(g,'the whole chat goes in, every time',240,900);push(.03)});
seq('D1',s(11).a-.3,{},g=>{const t9=s(9).a,t10=s(10).a;const B=[];for(let i=0;i<9;i++)B.push(CB(['msg','reply','file','msg','reply','msg','reply','msg','reply'][i],['#8fc2f5','#9fd8a8','#f6c87a'][i%3],176,t9+.1+i*.28));
  ctxwin(g,{x:160,y:400,w:1600,h:180,at:t9-.2,B});const lim=mk(g,'','','position:absolute;left:1762px;top:360px;width:6px;height:260px;border-radius:3px;background:#f4a6a6');fade(lim,t9+2.4);cap(g,'limit',1700,640,'color:#f4a6a6');
  const c=cap(g,'measured in tokens',160,640);fade(c,t9+.6);push(.03)});
RA('D2',s(13).a-.3,'hw_ctx',[['rot',s(11).a+.3]],{x:280,up:180,w:880});
seq('D3',s(14).a-.3,{},g=>{const t13=s(13).a;const B=[];for(let i=0;i<9;i++)B.push(CB(['msg','reply','file','msg','reply','msg','reply','msg','reply'][i],['#8fc2f5','#9fd8a8','#f6c87a'][i%3],176,t13-.4));
  ctxwin(g,{x:160,y:400,w:1600,h:180,B,rot:[t13+.6,t13+3]});cap(g,'details early on get harder to use',160,640);push(.04)});
seq('E1',s(17).a-.3,{},g=>{const t15=s(15).a,t16=s(16).a;const p=mk(g,'hwChat','','left:430px;top:80px;width:1060px;height:920px');const lst=mk(p,'','','position:absolute;left:40px;right:40px;top:0');
  const M=[['Always answer in Spanish.',1],['Claro. ¿En qué te ayudo?',0]];for(let k=0;k<12;k++)M.push([k%2?'Sure, here is the next part...':'Next question...',k%2?0:1]);
  const E=M.map((m,i)=>mk(lst,'',m[0],`position:absolute;${m[1]?'right:0':'left:0'};top:${40+i*92}px;padding:16px 24px;border-radius:20px;font:500 28px Inter;color:#eef1f5;background:${m[1]?'#1e2530':'transparent'};${i===0?'outline:3px solid #f6c87a':''}`));
  on(t=>{lst.style.transform=`translateY(${-eio(prog(t,t15,t16+1.5))*900}px)`});ILL(g,1360,1020);push(.02)});
seq('E2',s(18).a-.3,{},g=>{const t17=s(17).a;const b=node(g,'<div style="font:600 34px Inter">+ New chat</div>',330,330,{at:t17,cls:'on'});cue('tick',W(PAGE,17,'start a new chat'));
  const m=mk(g,'hwBox','<div style="font:600 26px Inter;color:#9aa4b2">your message</div><div style="font:500 32px Inter;color:#eef1f5;margin-top:14px;line-height:1.5"><span style="background:rgba(246,200,122,.25);border-radius:6px;padding:0 6px">Write in Spanish, keep it under 200 words.</span> Here is the email I need answered...</div>','left:830px;top:300px;width:760px;padding:34px 40px;box-sizing:border-box');enter(m,W(PAGE,17,'put the most'),{dy:30});ILL(g,1460,660);push(.03)});
seq('F',DUR,{},g=>{const t18=s(18).a,t19=s(19).a,t20=s(20).a;const n=mk(g,'hwBox','<div style="font:600 26px Inter;color:#f6c87a">saved notes</div><div style="font:500 28px Inter;color:#c6ced8;margin-top:12px;line-height:1.6">prefers short answers<br>lives in Melbourne</div>','left:220px;top:170px;width:520px;padding:30px 36px;box-sizing:border-box');enter(n,t18,{dy:30});
  ctxwin(g,{x:220,y:560,w:1480,h:170,at:t19-.3,B:[CB('saved notes','#f6c87a',300,t19+.6),CB('your message','#8fc2f5',360,t19+.2)]});
  const md=node(g,'<div style="font:600 32px Inter">model</div><small>unchanged</small>',1360,200,{at:t20-.2,cls:'on'});ILL(g,220,780);push(.03)});
finish();
