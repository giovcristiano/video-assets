/* c5: attention */
const s=i=>S(PAGE,i);
chapter(5,s(2).a-.3);
const AN=words('The animal didn’t cross the street because it was too tired'),AW=words('The animal didn’t cross the street because it was too wide');
const FOC=7;
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a;attn(g,AN,0,560,{fs:58,at:t2-.2,ctr:true,focus:FOC,arcAt:t2+1.6,K:[[0,AN.map(()=>.35)]]});push(.04)});
RA('B1',s(6).a-.3,'hw_att',[['title',s(4).a+.4],['date',W(PAGE,4,'seventeen')],['tf',s(5).a+.2]],{x:20,up:110,w:1060});
seq('B2',s(7).a-.3,{},g=>{const t6=s(6).a;const L=[['G','enerative'],['P','re-trained'],['T','ransformer']];
  L.forEach((l,i)=>{const e=mk(g,'hwBig',`<span style="color:${i===2?'#7ee0c3':'#eef1f5'}">${l[0]}</span><span class="r" style="font-size:.5em;color:#9aa4b2">${l[1]}</span>`,`left:560px;top:${250+i*190}px;font-size:150px`);enter(e,t6-.2+i*.12,{dy:20});const r=e.querySelector('.r');on(t=>{r.style.opacity=eo(prog(t,t6+.5+i*.15,t6+.8+i*.15))})});push(.04)});
RP('B3',s(8).a-.3,'hw_cloud',[610,150,500],[['tf',s(7).a+.4]],{box2:[620,160,480]});
seq('C',s(10).a-.3,{},g=>{const t8=s(8).a,t9=s(9).a;attn(g,AN,0,600,{fs:58,at:t8-.2,ctr:true,focus:FOC,arcAt:t9,K:[[0,AN.map(()=>.4)],[t9+1.5,AN.map((_,i)=>.25+.2*Math.sin(i*2.3)**2)]]});
  const q=cap(g,'how much does each other token matter to this one?',960,880,'transform:translateX(-50%);font-size:30px;color:#9aa4b2');fade(q,t9+.3);push(.04)});
RA('D1',s(12).a-.3,'hw_g_attn',[['tired',s(11).a]],{x:300,up:330,w:880});
seq('D2',s(15).a-.3,{},g=>{const t12=s(12).a,t14=s(14).a;const base=AN.map(()=>.3),focus=AN.map((_,i)=>i===1?1:i===5?.3:.06);
  attn(g,AN,0,600,{fs:58,at:t12-.2,ctr:true,focus:FOC,arcAt:t12+.3,K:[[0,base],[t14,base],[t14+1.2,focus]]});push(.04)});
RA('E1',s(17).a-.3,'hw_g_wide',[['wide',s(16).a]],{x:300,up:150,w:880});
seq('E2',s(19).a-.3,{},g=>{const t17=s(17).a;const f1=AW.map((_,i)=>i===1?1:i===5?.3:.06),f2=AW.map((_,i)=>i===5?1:i===1?.25:.06);
  attn(g,AW,0,600,{fs:58,at:t17-.3,ctr:true,focus:FOC,arcAt:t17-.2,K:[[0,f1],[t17+.4,f1],[t17+1.6,f2]]});cue('whoosh',t17+.4);push(.04)});
seq('F1',s(21).a-.3,{},g=>{const t19=s(19).a,t20=s(20).a;const S3=words('she poured the tea and it spilled');
  [[0,'who did it?',[.1,.2,.1,.9,.1,.2,.1]],[1,'which words go together?',[.2,.3,.2,.1,.6,.9,.3]],[2,'what came just before?',[.05,.05,.1,.1,.2,.95,.1]]].forEach(([k,lb,w],i)=>{
    const y=200+k*270;const box=mk(g,'hwBox','',`left:250px;top:${y-40}px;width:1420px;height:230px`);enter(box,t20+k*.35-.2,{dy:30,snd:null});
    attn(g,S3,330,y+110,{fs:44,at:t20+k*.35,focus:5,arcAt:t20+.4+k*.35,K:[[0,w]]});const c=cap(g,lb,1240,y+40,'font-size:26px');fade(c,t20+.6+k*.35)});push(.03)});
RA('F2',s(22).a-.3,'hw_g_layers',[['lay',s(21).a+.3]],{x:300,up:220,w:880});
seq('G',DUR,{},g=>{const t22=s(22).a,t23=s(23).a;layers(g,420,800,7,{at:t22-.3,w:900,gap:84,flowAt:t22+.2,lab:{0:'earlier layers',6:'deeper layers'},dots:8});
  const nx=toks(g,words('...because it was too'),600,40,{fs:40,at:t23-.2,split:t23-.2});probs(g,[{w:' tired',p:.41},{w:' busy',p:.12},{w:' scared',p:.09}],620,120,{at:t23+.2,w:380,labW:170,gap:58,ill:false});push(.03)});
finish();
