/* c7: when to use one */
const s=i=>S(PAGE,i);
chapter(7,s(2).a-.3);
RA('A',s(4).a-.3,'ab_bea_simple',[['simple',s(3).a+.3],['not',W(PAGE,3,'might mean')]],{x:380,up:200,w:820});
RA('B',s(5).a-.3,'ab_bea_simple',[['trade',s(4).a+.2]],{x:380,up:200,w:820});
seq('C1',s(6).a-.3,{},g=>{const t5=s(5).a;const sv=svgLayer(g);for(let i=0;i<5;i++){const x=240+i*360;node(g,`step ${i+1}`,x,420,{at:t5-.1+i*.15,css:'font-size:28px;transform:translateX(-50%)'});if(i)wire(sv,{x1:x-280,y1:460,x2:x-80,y2:460,a:t5+i*.15,col:'#3a4554',w:4});
    const e=mk(g,'','',`position:absolute;left:${x}px;top:${560}px;width:${16+i*16}px;height:${16+i*16}px;margin-left:${-(8+i*8)}px;border-radius:50%;background:#ff7a6b;opacity:0`);fade(e,t5+.8+i*.35);if(i===0)cue('blip',t5+.8)}
  cap(g,'a small mistake early on grows at every step',960,760,'transform:translateX(-50%)');push(.03)});
RA('C2',s(7).a-.3,'ab_bea_when',[['comp',s(6).a+.2]],{x:380,up:200,w:820});
RA('D1',s(9).a-.3,'ab_bea_when',[['open',s(8).a+.3]],{x:380,up:200,w:820});
RA('D2',s(10).a-.3,'ab_bea_apps',[['crit',s(9).a+.3]],{x:380,up:200,w:820});
seq('E',DUR,{},g=>{const Q=[['A single question?','Just ask a chatbot',s(11).a,s(12).a,'chat'],['The same routine every time?','A simple automation',s(13).a,s(14).a,'list'],['Lots of steps that depend on what it finds, and a result you can check?','Use an agent',s(15).a,s(16).a,'brain']];
  const sv=svgLayer(g);Q.forEach((q,i)=>{const y=200+i*240;node(g,q[0],140,y,{at:q[2]-.2,css:'font-size:28px;white-space:normal;width:820px;box-sizing:border-box'});
    const a=node(g,`${ICO(q[4],36,i===2?AMB2:'#c6ced8',2)}<span style="margin-left:14px">${q[1]}</span>`,1220,y,{at:q[3]-.1,cls:i===2?'on':'',css:'font-size:30px;display:flex;align-items:center'});wire(sv,{x1:980,y1:y+40,x2:1200,y2:y+40,a:q[3]-.3,col:i===2?AMB2:'#3a4554',w:4})});push(.02)});
finish();
