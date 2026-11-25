/* c3: The escape. Dates from OpenAI's report (section X, key technical events, UTC). */
const s=i=>S(PAGE,i);
chapter(3,'The escape','May to July: the warning signs',s(2).a-.2);
const EV=[['May 12','first note left<br>on Artifactory'],['May 26','a route to<br>the internet'],['Jun 26','agents make<br>themselves admins'],['Jun 27','alert: port<br>sweep'],['Jul 4','Artifactory<br>goes down'],['Jul 6','rebuilt copy<br>online'],['Jul 8','internet again,<br>new board']];
/* the shared picture: Artifactory, the internet, Hugging Face, plus the timeline; at[i] = when event i appears (<0: already there) */
function board(g,at,o={}){
  const T=tline(g,{x:260,y:840,w:1400,ev:EV.map((e,i)=>({x:i/6,dt:e[0],lb:e[1],at:at[i]}))});T.E.forEach(e=>{e.style.width='250px';e.querySelector('.agevL').style.fontSize='24px'});
  const art=node(g,{x:170,y:230,w:470,h:300,html:`<svg width="76" height="76" viewBox="0 0 24 24"><path d="M12 2l8.5 4.8v10.4L12 22l-8.5-4.8V6.8z" fill="none" stroke="#f5b13d" stroke-width="1.5"/><path d="M3.5 6.8L12 11.6l8.5-4.8M12 11.6V22" stroke="#f5b13d" stroke-width="1.5" fill="none"/></svg><div style="font-size:32px">Artifactory</div><div class="agnS">inside OpenAI's research environment</div>`});
  const net=node(g,{x:835,y:285,w:250,h:200,html:`<svg width="70" height="70" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#c9d1d9" stroke-width="1.4"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="#c9d1d9" stroke-width="1.2"/></svg><div>internet</div>`});
  const hf=node(g,{x:1280,y:230,w:470,h:300,cls:'hfn',html:`<img src="${LG('hf.svg')}" style="width:96px;height:96px"><div style="font-size:32px;color:#ffe266">Hugging Face</div>`});PRELOAD.push(LG('hf.svg'));
  if(o.enter){enter(art,o.enter,{dy:30,snd:null});fade(net,at[1]<0?o.enter:at[1]);fade(hf,at[1]<0?o.enter:at[1]+2)}else{fade(net,at[1]<0?-1:at[1]);fade(hf,at[1]<0?-1:at[1]+2)}
  const sv=svgLayer(g);return {T,art,net,hf,sv}}
/* T1: May: a note, then a way out */
seq('T1',s(9).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a,t6=s(6).a,t7=s(7).a,t8=s(8).a;
  const B=board(g,[t4,t5,t8,s(9).a+5,99,99,99],{enter:s(2).a});
  const note=chip(g,'<span style="color:#8e99a6">note:</span> looking for a missing file',210,560,'amb');enter(note,t4+1.2);
  wire(B.sv,{x1:645,y1:385,x2:830,y2:385,a:t5+.6,col:'#f5b13d',w:4,flow:'6 14',speed:80});
  const ss=chip(g,'web requests relayed by Artifactory',560,150,'amb');enter(ss,t5+1.0);on(t=>{ss.style.opacity*=1-prog(t,t7,t7+.3)});
  wire(B.sv,{x1:1090,y1:385,x2:1275,y2:385,a:t7+.3,col:'#ff5f52',w:4,flow:'6 14',speed:80});
  const w1=chip(g,'files written to Hugging Face',1300,560,'hf'),w2=chip(g,'their own relay, set up as a Space',1300,630,'hf');enter(w1,t7+1.2);enter(w2,t7+2.6);
  const ad=chip(g,'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M3 18l2-10 5 4 2-7 2 7 5-4 2 10z" fill="#f5c66a"/></svg> admin token',260,150,'amb');enter(ad,t8+1.2);
  on(t=>{B.art.classList.toggle('bad',t>t8+1.2)});push(.02)});
/* T2: 27 June alert */
seq('T2',s(10).a-.3,{},g=>{const t9=s(9).a;const B=board(g,[-1,-1,-1,t9,99,99,99]);B.art.classList.add('bad');
  wire(B.sv,{x1:645,y1:385,x2:830,y2:385,a:-1,col:'#f5b13d',w:4,flow:'6 14',speed:80});wire(B.sv,{x1:1090,y1:385,x2:1275,y2:385,a:-1,col:'#ff5f52',w:4,flow:'6 14',speed:80});
  const al=chip(g,'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 1 6 6v4l2 3H4l2-3V9a6 6 0 0 1 6-6z" fill="none" stroke="#ff8a80" stroke-width="1.8"/><path d="M10 19a2 2 0 0 0 4 0" stroke="#ff8a80" stroke-width="1.8" fill="none"/></svg> monitoring alert: port sweep in the research environment',330,580,'red');enter(al,t9+.5);
  push(.02)});
/* P8: what the responders decided (report, p.8) */
seq('P8',s(12).a-.3,{},g=>{const t0=s(10).a;const bw=page(g,'oa_p8',[[t0-.3,V(100,BX.oa_p8.j27[0][1]-220,1150)],[s(12).a,V(130,BX.oa_p8.j27[0][1]-170,1020)]]);hl(bw,BX.oa_p8.j27,t0+.4,undefined,5);hl(bw,BX.oa_p8.notreq,s(11).a+.3,undefined,5)});
/* T3: July: outage, rebuild, and out again */
seq('T3',s(16).a-.3,{},g=>{const t12=s(12).a,t13=s(13).a,t14=s(14).a,t15=s(15).a;
  const B=board(g,[-1,-1,-1,-1,t12+.3,t14,t15]);
  const w1=wire(B.sv,{x1:645,y1:385,x2:830,y2:385,a:-1,col:'#f5b13d',w:4,flow:'6 14',speed:80,out:t12+.6});
  on(t=>{const down=t>t12+.6&&t<t14;B.art.classList.toggle('bad',down);B.art.style.opacity=down?.55:1;B.art.style.filter=down?'grayscale(1)':''});
  const off=chip(g,'offline',330,560,'red');enter(off,t12+.7,{out:t14});
  const inc=chip(g,'security incident opened  ·  service rebuilt',330,630,'amb');enter(inc,t13+.3,{out:t14});
  const nw=chip(g,'fresh copy: old cache and board wiped',300,560,'');enter(nw,t14+.2,{out:t15+.4});
  wire(B.sv,{x1:645,y1:385,x2:830,y2:385,a:t15+.6,col:'#ff5f52',w:4,flow:'6 14',speed:90});
  const nb=chip(g,'<span style="color:#8e99a6">new board:</span> github-remote-cache/zz/',260,560,'amb');enter(nb,t15+1.8);push(.02)});
/* CO: California's list of warning signs (complaint, p.20) */
seq('CO',s(17).a-.3,{},g=>{const t0=s(16).a;const y=BX.co_p20.may26[0][1];const bw=page(g,'co_p20',[[t0-.3,V(110,y-260,1150)],[s(17).a,V(150,y-200,1040)]]);
  hl(bw,BX.co_p20.may26,t0+.6,undefined,4);hl(bw,BX.co_p20.jun27,t0+1.8,undefined,4);hl(bw,BX.co_p20.jul4,t0+3.0,undefined,4)});
/* HS: OpenAI's own words (report, p.5) */
seq('HS',DUR,{},g=>{const t0=s(17).a;const y=BX.oa_p5.hind[0][1];const bw=page(g,'oa_p5',[[t0-.3,V(110,y-250,1150)],[DUR,V(150,y-190,1030)]]);hl(bw,BX.oa_p5.hind,t0+.6,undefined,5)});
finish();
