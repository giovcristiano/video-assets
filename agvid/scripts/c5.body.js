/* c5: Who noticed first. Hugging Face disclosure (16 July) + OpenAI report pp.4, 14. */
const s=i=>S(PAGE,i);
chapter(5,'Who noticed first','Sixteen to twenty-one July',s(2).a-.2);
/* A: Hugging Face's disclosure, the real page */
seq('A',s(5).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a,t4=s(4).a;const bw=page(g,'hf_top',[[t2-.3,V(110,90,940)],[t4-.2,V(130,330,900)],[t4+3.0,V(130,330,900)],[t4+4.4,V(130,1010,900)],[s(5).a,V(140,1020,880)]]);
  hl(bw,BX.hf_top.title,t2+.3,undefined,5);hl(bw,BX.hf_top.date,t3+3.0,undefined,4);hl(bw,BX.hf_top.e2e,t4+.6,undefined,4);hl(bw,BX.hf_top.unk,t4+4.8,undefined,4)});
/* B: 17,000+ recorded attacker events; the hosted models said no */
seq('B',s(7).a-.3,{},g=>{const t5=s(5).a,t6=s(6).a;
  const P=panel(g,{x:140,y:170,w:820,h:700,title:'attacker action log',tag:'Hugging Face forensics'});
  const L=[];for(let k=0;k<60;k++)L.push({at:t5-.2+k*.09,s:`<span class="d">event ${String(k*287+1043).padStart(5,'0')}</span>  <span class="w">agent action recorded</span>`,snd:null});
  lines(P.body,L,{rows:14,lh:44,css:'font-size:24px;line-height:44px'});enter(P.el,t5-.4,{dy:30,snd:null});
  const ct=chip(g,'',140,80,'amb');cue('count',t5+.2,4.5);on(t=>{ct.innerHTML=`recorded events  <b style="color:#fff">${N(Math.round(lerp(0,17000,eio(prog(t,t5+.2,t5+4.8)))))}${t>t5+4.8?'+':''}</b>`;ct.style.opacity=eo(prog(t,t5,t5+.3))});
  const api=node(g,{x:1260,y:300,w:500,h:260,html:`<svg width="64" height="64" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="#c9d1d9" stroke-width="1.5"/><path d="M7 10h10M7 14h6" stroke="#c9d1d9" stroke-width="1.5"/></svg><div>hosted frontier model</div><div class="agnS">behind a commercial API</div>`});enter(api,t6-.3,{dy:30});
  const sv=svgLayer(g);wire(sv,{x1:965,y1:430,x2:1250,y2:430,a:t6,col:'#79aee0',w:4,flow:'6 14',speed:80});
  const bl=chip(g,'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" fill="none" stroke="#ff8a80" stroke-width="1.8"/><path d="M9 9l6 6M15 9l-6 6" stroke="#ff8a80" stroke-width="1.8"/></svg> request blocked by safety guardrails',1170,610,'red');enter(bl,t6+1.0);on(t=>{api.classList.toggle('bad',t>t6+1.0)});push(.025)});
/* C: the paragraph that says why, and what they did instead */
seq('C',s(9).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a;const bw=page(g,'hf_asym',[[t7-.3,V(110,600,900)],[s(9).a,V(130,640,860)]]);
  hl(bw,BX.hf_asym.cannot,t7+.3,undefined,4);hl(bw,BX.hf_asym.glm,t8+2.6,undefined,4);hl(bw,BX.hf_asym.own,t8+4.6,undefined,4)});
/* D: OpenAI checks in, as a customer (report, p.14) */
seq('D',s(11).a-.3,{},g=>{const t0=s(10).a;const y=BX.oa_p14.cust[0][1];const bw=page(g,'oa_p14',[[s(9).a-.3,V(100,y-300,1150)],[s(11).a,V(140,y-230,1040)]]);hl(bw,BX.oa_p14.cust,t0+.3,undefined,5)});
/* E: 19–21 July, OpenAI connects the dots */
seq('E',DUR,{},g=>{const t11=s(11).a,t12=s(12).a,t13=s(13).a,t14=s(14).a,t15=s(15).a;
  const T=tline(g,{x:330,y:760,w:1260,ev:[{x:0,dt:'Jul 16',lb:'Hugging Face<br>goes public',at:-1},{x:.25,dt:'Jul 17',lb:'OpenAI asks,<br>as a customer',at:-1},{x:.5,dt:'Jul 19',lb:'security alert<br>inside OpenAI',at:t11+.2},{x:.75,dt:'Jul 20',lb:'linked to the<br>Hugging Face attack',at:t13+.2},{x:1,dt:'Jul 21',lb:'public<br>disclosure',at:t14+.2}]});
  T.E.forEach(e=>{e.style.width='300px'});
  const oa=node(g,{x:720,y:170,w:480,h:300,html:`<img src="${LG('openai_blossom.svg')}" style="width:96px;height:96px;filter:invert(1)"><div style="font-size:32px">OpenAI</div><div class="agnS">internal systems</div>`});enter(oa,t11-.2,{dy:30});
  const al=chip(g,'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 1 6 6v4l2 3H4l2-3V9a6 6 0 0 1 6-6z" fill="none" stroke="#ff8a80" stroke-width="1.8"/></svg> agents inside OpenAI\'s own systems too',720,510,'red');enter(al,t12+.3,{out:t13});
  const cv=document.createElement('canvas');cv.width=3840;cv.height=2160;cv.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px';g.appendChild(cv);const x=cv.getContext('2d');x.scale(2,2);
  const rnd=k=>{const v=Math.sin(k*17.3+5.1)*43758.5453;return v-Math.floor(v)};
  on(t=>{x.clearRect(0,0,1920,1080);if(t<t15-.2)return;for(let k=0;k<240;k++){const a=t15-.2+rnd(k)*.9,u=eo(prog(t,a,a+1.2));if(u<=0)continue;const ang=rnd(k+1)*7,r0=900,r1=270+rnd(k+2)*70;const r=lerp(r0,r1,u);x.fillStyle=`rgba(255,95,82,${.85*u})`;x.beginPath();x.roundRect(960+Math.cos(ang)*r*1.2-5,320+Math.sin(ang)*r*.55-5,10,10,2);x.fill()}});
  on(t=>{oa.classList.toggle('bad',t>t15)});cue('count',t15,1.2);push(.03)});
finish();
