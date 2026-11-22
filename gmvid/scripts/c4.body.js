const s=i=>S('c4',i),w=(i,x,d)=>W('c4',i,x,d);
chapter(4,'Files and Canvas','Give Gemini your files, then build something together',s(2).a-.25);
const RC=['Dog walking plan','Spending tracker','Weekend in Lisbon'];
/* B: almost anything goes in */
seq('B',s(4).a-.25,{},g=>{const t0=s(2).a-.2;
  const A=gapp(g,{recents:RC});ggreet(A,'Where should we start?',t0);
  const F=[['Lease agreement','PDF','3.2 MB'],['Budget 2026','XLSX','Spreadsheet'],['Kitchen photo','JPG','Photo'],['Product demo','MP4','Video'],['Voice memo','MP3','Audio'],['app.py','CODE','Code']];
  const KW=['Documents','spreadsheets','photos','video','audio','code'];
  F.forEach(([n,k,sub],i)=>{const e=mk(g,'',A.file(n,k,sub),`position:absolute;left:0;top:0;z-index:6`);const at=w(3,KW[i])-.15,x0=470+(i%3)*400,y0=140+Math.floor(i/3)*130;cue('pop',at);
    on(t=>{const u=eo(prog(t,at,at+.35)),fly=eio(prog(t,s(3).b+.2,s(3).b+.9));e.style.opacity=u*(1-fly*.9);e.style.transform=`translate(${lerp(x0,820+i*14,fly)}px,${lerp(y0,700,fly)}px) scale(${lerp(1,.5,fly)}) rotate(${(i%2?2:-2)*(1-fly)}deg)`})});
  cue('whoosh',s(3).b+.2)});
/* C: the limits */
seq('C',s(8).a-.25,{},g=>{const t0=s(4).a-.2,k4=s(4).a,k5=s(5).a,k6=s(6).a,k7=s(7).a;
  const slots=[];for(let i=0;i<10;i++){const e=mk(g,'gmcard',GS('doc',34,'#a8c7fa',1.7),`left:${300+i*134}px;top:150px;width:112px;height:112px;display:flex;align-items:center;justify-content:center`);slots.push(e)}
  const cnt=mk(g,'gmbig','','left:300px;top:290px;font-size:40px;color:#c4c7c5');
  on(t=>{const n=Math.round(10*eio(prog(t,k4,k4+1.4)));slots.forEach((e,i)=>{e.style.opacity=i<n?1:.18;e.style.borderColor=i<n?'#8ab4f8':'#2c2d30'});cnt.textContent=n?n+' files in one message':'';cnt.style.opacity=eo(prog(t,k4,k4+.3))});cue('count',k4,1.4);
  const sz=[['doc','Each file','100 MB',w(5,'hundred')-.1],['video','Each video','2 GB',w(5,'two gigabytes')-.1]];
  sz.forEach(([ic,l,v,at],i)=>{const e=mk(g,'gmcard',`${GS(ic,32,'#a8c7fa',1.8)}<span style="font:400 24px GSF;color:#c4c7c5">${l}</span><span style="margin-left:auto;font:500 34px GSF">${v}</span>`,`left:${1100+i*0}px;top:${300+i*0}px;width:520px;height:90px;display:flex;align-items:center;gap:16px;padding:0 28px`);e.style.top=(290+i*104)+'px';enter(e,at)});
  /* total length: free vs Pro / Ultra */
  const BR=[['Video','5 minutes',5,'1 hour',60],['Audio','10 minutes',10,'3 hours',180]],MX=180,BW=1100;
  BR.forEach(([l,f,fv,p,pv],i)=>{const y=560+i*210;const lab=mk(g,'',`${GS(i?'music':'video',30,'#a8c7fa',1.8)}<span>${l} in total</span>`,`position:absolute;left:300px;top:${y}px;display:flex;align-items:center;gap:12px;font:500 26px GSF;color:#e3e3e3`);fade(lab,k6-.2);
    const b1=mk(g,'','',`position:absolute;left:300px;top:${y+52}px;height:40px;border-radius:20px;background:#5f6368`),t1=mk(g,'',`Free: ${f}`,`position:absolute;top:${y+52}px;line-height:40px;font:500 22px GSF;color:#c4c7c5`);
    const b2=mk(g,'','',`position:absolute;left:300px;top:${y+104}px;height:40px;border-radius:20px;background:linear-gradient(90deg,#4f8df7,#9b72cb)`),t2=mk(g,'',`Pro and Ultra: ${p}`,`position:absolute;top:${y+104}px;line-height:40px;font:500 22px GSF;color:#e3e3e3`);
    const a1=w(6,i?'audio':'videos')-.1,a2=w(7,i?'three hours':'an hour')-.1;cue('pop',a1);cue('pop',a2);
    on(t=>{const u1=eio(prog(t,a1,a1+.5)),u2=eio(prog(t,a2,a2+.9));const w1=Math.max(40,BW*fv/MX*u1),w2=Math.max(40,BW*pv/MX*u2);b1.style.width=w1+'px';b1.style.opacity=prog(t,a1,a1+.1);t1.style.left=(300+w1+18)+'px';t1.style.opacity=u1;
      b2.style.width=w2+'px';b2.style.opacity=prog(t,a2,a2+.1);t2.style.left=(300+w2+18)+'px';t2.style.opacity=u2})})});
/* D: a spreadsheet becomes a chart */
seq('D',s(10).a-.25,{},g=>{const t0=s(8).a-.2,k9=s(9).a;
  const A=gapp(g,{recents:RC,title:'Spending tracker'});A.say('Chart my spending by month',t0+.2,t0+1,t0+1.2,{files:[A.file('Spending 2026','XLSX','Spreadsheet')],filesAt:t0+.1});
  const R=A.reply('Here’s your spending by month. October was the highest, mostly because of travel.',t0+1.6,{dur:.8});
  const V0=[62,58,71,66,80,74,69,77,83,96,72,0],ML='JFMAMJJASOND';
  const ch=mk(R,'','',`position:relative;height:330px;margin:10px 0 4px;border-radius:18px;background:#1e1f20;border:1.5px solid #2c2d30;padding:24px 30px 50px`);
  const svg=mk(ch,'','<svg width="760" height="250" viewBox="0 0 760 250"><polyline fill="none" stroke="#8ab4f8" stroke-width="4" stroke-linejoin="round" points=""/></svg>','position:absolute;left:30px;top:24px');const pl=svg.querySelector('polyline');
  const bars=V0.slice(0,11).map((v,i)=>{const b=mk(ch,'','',`position:absolute;bottom:50px;left:${36+i*68}px;width:44px;border-radius:8px 8px 0 0;background:${i===9?'#8ab4f8':'#4f6fae'}`);mk(ch,'',ML[i],`position:absolute;bottom:14px;left:${36+i*68}px;width:44px;text-align:center;font:400 17px GSF;color:#9aa0a6`);return b});
  const ed=mk(R,'',`<span class="gmpbtn">${GS('edit',20,'#e3e3e3',1.9)}Edit</span>`,'display:flex;margin:10px 0');
  const cm=mk(g,'gmcard',`<div style="font:500 22px GSF;margin-bottom:12px">Chart type</div><div style="display:flex;gap:10px"><span class="gmpbtn ct1">Bar</span><span class="gmpbtn ct2">Line</span></div><div style="font:500 22px GSF;margin:18px 0 10px">Labels</div><div style="font:400 20px GSF;color:#c4c7c5">Monthly spending, 2026</div>`,'left:1350px;top:420px;width:360px;padding:24px 26px;z-index:6');
  const sw=w(9,'type')+.1;cue('tick',sw);
  on(t=>{const u=eio(prog(t,t0+2.2,t0+3)),ln=eo(prog(t,sw,sw+.4));bars.forEach((b,i)=>{b.style.height=(V0[i]*2.2*u)+'px';b.style.opacity=1-ln});
    pl.setAttribute('points',V0.slice(0,11).map((v,i)=>`${30+i*68},${250-v*2.2}`).join(' '));pl.style.opacity=ln;
    const e=eo(prog(t,k9-.2,k9+.2));cm.style.opacity=e;cm.style.transform=`translateY(${(1-e)*20}px)`;ed.firstChild.style.boxShadow=`0 0 0 ${4*Math.sin(Math.PI*prog(t,k9-.3,k9+.5))}px rgba(138,180,248,.7)`;
    cm.querySelector('.ct1').className='gmpbtn ct1'+(ln>.5?'':' blue');cm.querySelector('.ct2').className='gmpbtn ct2'+(ln>.5?' blue':'')});
  A.look(R,s(8).b-.2)});
/* E: Canvas */
const DOG='# Paws & Pavements: one-page plan\n- **What:** Group dog walks, 1 hour, up to 4 dogs\n- **Who:** Busy owners within 2 km of the park\n- **Price:** Weekly packages, first walk free\n- **Marketing:** Flyers at vets and cafés, a simple booking page\n- **First month goal:** 10 regular clients';
const DOGH='<h1 style="font:500 34px GSF;margin:0 0 22px">Paws & Pavements: one-page plan</h1>'+[['What','Group dog walks, one hour, up to four dogs.'],['Who','Busy owners within 2 km of the park.'],['Price','Weekly packages. The first walk is free.'],['Marketing','Flyers at vets and cafés, and a simple booking page.'],['First month','Ten regular clients.']].map(([a,b],i)=>`<p class="gmp${i}" style="font:400 23px/1.6 GSF;margin:0 0 16px;color:#e3e3e3;border-radius:8px"><b style="font-weight:650">${a}:</b> ${b}</p>`).join('');
seq('E',s(18).a-.25,{},g=>{const t0=s(10).a-.2,k11=s(11).a,k13=s(13).a,k14=s(14).a,k15=s(15).a,k16=s(16).a,k17=s(17).a;
  const A=gapp(g,{recents:RC});ggreet(A,'Where should we start?',t0,k14+1.6);
  const ex=['doc','canvas','code','task'].map((ic,i)=>{const e=mk(g,'gmcard',GS(ic,46,'#a8c7fa',1.6)+`<div style="font:500 24px GSF;margin-top:14px">${['A document','Slides','Code','A working app'][i]}</div>`,`left:${360+i*320}px;top:200px;width:280px;height:170px;padding:26px;z-index:6`);return e});
  ex.forEach((e,i)=>{const at=w(12,['document','slides','code','app'][i])-.15;cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.3))*(1-prog(t,k13-.2,k13));e.style.opacity=u;e.style.display=u>0?'block':'none';e.style.transform=`translateY(${(1-u)*20}px)`})});
  const ring=A.btn('plus');on(t=>{const u=Math.sin(Math.PI*prog(t,k13-.1,k13+.9));ring.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(138,180,248,${.8*u})`:'none'});
  gmenu(A,[['upload','Upload files'],['drive','Add from Drive'],'-',['canvas','Canvas'],['research','Deep Research'],['img','Images']],k13+.2,w(13,'describe'),{w:400,left:4,sel:[[3,w(13,'Canvas')]]});
  const chip=mk(A.cp.querySelector('.gmft'),'',`${GS('canvas',20,'#c2e7ff',1.9)}Canvas`,'display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:20px;background:#004a77;color:#c2e7ff;font:500 18px GSF');fade(chip,w(13,'describe'));A.btn('tools').after(chip);
  A.say('Write a one-page plan for a dog walking business.',k14-.1,k14+1.3,k14+1.5);A.reply('Here’s a one-page plan. You can edit it on the right.',k14+2,{dur:.5,acts:false});
  const P=A.panel({at:k15-.1,title:'Dog walking plan',w:900,btns:[['Create','plus'],['Share & export','share']]});const doc=mk(P.body,'',DOGH,'position:absolute;left:44px;right:44px;top:34px');
  [...doc.querySelectorAll('p')].forEach((p,i)=>{const at=k15+.3+i*.15;on(t=>{p.style.opacity=eo(prog(t,at,at+.3))})});
  /* you type, or select and ask */
  const p1=doc.querySelector('.gmp2'),ty=mk(p1,'','','display:inline');const add=' Ten per cent off for two dogs.';on(t=>{ty.textContent=typed(add,t,w(16,'Type')-.1,w(16,'yourself')+.4)});cue('type',w(16,'Type')-.1,w(16,'yourself')+.4);
  const p3=doc.querySelector('.gmp3'),hs=w(16,'highlight')-.1;on(t=>{const u=eo(prog(t,hs,hs+.3));p3.style.background=u>0?`rgba(66,133,244,${.35*u})`:'none'});cue('tick',hs);
  const ask=mk(P.body,'gmcard',`<span style="color:#9aa0a6;font:400 20px GSF">Ask Gemini</span>`,'left:120px;top:420px;width:560px;padding:16px 20px;background:#282a2c;z-index:3');const at2=mk(ask,'','','font:400 20px GSF;color:#e3e3e3;margin-top:6px');
  on(t=>{const u=eo(prog(t,hs+.3,hs+.6))*(1-prog(t,k17-.1,k17+.2));ask.style.opacity=u;ask.style.display=u>0?'block':'none';at2.textContent=typed('Make this part more specific',t,hs+.6,hs+1.6)});
  on(t=>{if(t>=k17-.1)p3.innerHTML='<b style="font-weight:650">Marketing:</b> 50 flyers at two vets and three cafés near the park, and a one-page booking site.';p3.style.background=t>=k17-.1?`rgba(66,133,244,${.35*(1-prog(t,k17,k17+.6))})`:p3.style.background});
  const sv=mk(P.hd,'',`${GS('check',20,'#81c995',2.4)}Saved`,'display:flex;align-items:center;gap:6px;font:400 18px GSF;color:#81c995;margin-left:16px');P.hd.firstChild.after(sv);fade(sv,k17)});
/* F: Create turns it into something else */
seq('F',DUR,{},g=>{const t0=s(18).a-.2,k18=s(18).a,k23=s(23).a,k24=s(24).a;
  const A=gapp(g,{recents:RC,title:'Dog walking plan'});A.sent('Write a one-page plan for a dog walking business.');A.reply('Here’s a one-page plan. You can edit it on the right.',-1,{dur:.1,quiet:1,acts:false});
  const P=A.panel({at:-1,title:'Dog walking plan',w:900});mk(P.body,'',DOGH,'position:absolute;left:44px;right:44px;top:34px');
  const cb=P.btn('Create');on(t=>{const u=Math.sin(Math.PI*prog(t,k18-.1,k18+1.2));cb.style.boxShadow=u>0?`0 0 0 ${5*u}px rgba(138,180,248,${.8*u})`:'none'});
  gmenu(A,[['mic','Audio Overview'],['check','Quiz'],['img','Infographic'],['globe','Web page'],'-',['edit','Describe something else…']],w(18,'Create')+.3,k24-.3,{pos:[A.w-430,90],w:400,sel:[[0,s(19).a],[1,s(20).a],[2,s(21).a],[3,s(22).a],[5,k23]]});
  /* what each one looks like */
  const OUT=[['mic','Audio Overview','<div style="display:flex;align-items:center;gap:4px;height:70px">'+Array.from({length:34},(_,i)=>`<i style="width:7px;border-radius:4px;background:#8ab4f8;height:${12+Math.abs(Math.sin(i*1.7))*52}px;display:block"></i>`).join('')+'</div>'],
    ['check','Quiz','<div style="font:500 21px GSF">How many dogs per walk?</div><div style="display:flex;gap:10px;margin-top:12px"><span class="gmpbtn">2</span><span class="gmpbtn blue">4</span><span class="gmpbtn">6</span></div>'],
    ['img','Infographic','<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+['#4f8df7','#9b72cb','#d96570','#e8a33d'].map(c=>`<i style="height:44px;border-radius:10px;background:${c};opacity:.75;display:block"></i>`).join('')+'</div>'],
    ['globe','Web page','<div style="height:20px;border-radius:6px;background:#3c4043;width:60%"></div><div style="height:64px;border-radius:10px;background:linear-gradient(90deg,#4f8df7,#9b72cb);margin-top:10px;opacity:.7"></div>'],
    ['canvas','Slide show','<div style="display:flex;gap:10px">'+[0,1,2].map(i=>`<i style="width:110px;height:64px;border-radius:8px;background:#2c2e31;border:2px solid ${i?'#3c4043':'#8ab4f8'};display:block"></i>`).join('')+'</div>']];
  OUT.forEach(([ic,l,body],i)=>{const at=i<4?s(19+i).a:w(23,'slide'),e=mk(g,'gmcard',`<div style="display:flex;align-items:center;gap:12px;font:500 24px GSF;margin-bottom:16px">${GS(ic,28,'#a8c7fa',1.8)}${l}</div>${body}`,`left:${110+(i%3)*0}px;top:0;width:420px;padding:24px 26px;z-index:7;background:#1e1f20;box-shadow:0 30px 70px rgba(0,0,0,.6)`);
    const nx=i<4?(i<3?s(20+i).a:w(23,'slide')):k24;cue('pop',at);on(t=>{const u=eo(prog(t,at,at+.35))*(1-prog(t,nx-.15,nx+.1));e.style.opacity=u;e.style.display=u>0?'block':'none';e.style.transform=`translate(${430+(1-u)*-40}px,300px) rotate(${i%2?1.2:-1.2}deg) scale(1.15)`})});
  gmenu(A,[['share','Share'],['copy','Copy contents'],['doc','Export to Docs']],k24,undefined,{pos:[A.w-330,90],w:320,sel:[[0,w(24,'share')],[1,w(24,'copy')],[2,w(24,'export')]]})});
finish();
