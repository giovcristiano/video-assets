/* c7: The lawsuit. California AG press release + complaint (filed 16 Nov 2026). OpenAI response quoted from Bloomberg Law. */
const s=i=>S(PAGE,i);
chapter(7,'The lawsuit','California v. OpenAI, filed sixteen November',s(2).a-.2);
/* A: the press release */
seq('A',s(3).a-.3,{},g=>{const t0=s(2).a;const bw=page(g,'ca_top',[[t0-.3,V(100,150,1250)],[s(3).a,V(130,330,1100)]]);hl(bw,BX.ca_top.date,t0+.6,undefined,5);hl(bw,BX.ca_top.court,t0+4.4,undefined,5)});
/* B: the complaint's caption */
seq('B',s(4).a-.3,{},g=>{const t0=s(3).a;const y=BX.co_p1.def[0][1];const bw=page(g,'co_p1',[[t0-.3,V(60,y-330,1320)],[s(4).a,V(60,y-280,1250)]]);hl(bw,BX.co_p1.def,t0+.8,undefined,5)});
/* C1: two claims */
seq('C1',s(6).a+2.6,{},g=>{const t4=s(4).a,t5=s(5).a,t6=s(6).a;
  const a=node(g,{x:250,y:270,w:660,h:400,html:`<svg width="80" height="80" viewBox="0 0 24 24"><path d="M12 3l9 16H3z" fill="none" stroke="#f5b13d" stroke-width="1.6"/><path d="M12 10v4M12 16.5v.5" stroke="#f5b13d" stroke-width="1.8"/></svg><div style="font-size:38px">Public nuisance</div><div class="agnS">California Civil Code</div>`});
  const b=node(g,{x:1010,y:270,w:660,h:400,html:`<svg width="80" height="80" viewBox="0 0 24 24"><path d="M12 3v18M5 7h14M7 7l-3 7h6zM17 7l-3 7h6z" fill="none" stroke="#f5b13d" stroke-width="1.6" stroke-linejoin="round"/></svg><div style="font-size:38px">Unfair Competition Law</div><div class="agnS">Business and Professions Code § 17200</div>`});
  const n1=mk(g,'agchip amb','<b style="color:#fff">1</b>','left:250px;top:190px'),n2=mk(g,'agchip amb','<b style="color:#fff">2</b>','left:1010px;top:190px');
  enter(a,t5-.2,{dy:30});enter(n1,t5-.2,{snd:null});enter(b,t6-.2,{dy:30});enter(n2,t6-.2,{snd:null});push(.025)});
/* C2: "strict controls" (press release) */
seq('C2',s(7).a-.3,{},g=>{const t0=s(6).a+2.6;const bw=page(g,'ca_bg',[[t0-.3,V(80,90,1300)],[s(7).a,V(90,120,1270)]]);hl(bw,BX.ca_bg.assured,t0+.3,undefined,5)});
/* D: over 80 admitted, 27 public */
seq('D',s(8).a-.3,{},g=>{const t0=s(7).a;
  const G=dotgrid(g,{x:610,y:190,cols:10,n:80,cell:62,gap:12,r:10,col:(i,t)=>{const a=t0+.2+i*.035;if(t<a)return null;return i<27&&t>t0+5.6+i*.03?'#f5b13d':'#2a323b'}});
  const L1=lab(g,'',560,800,'font:500 28px JBM,monospace;color:#8e99a6');on(t=>{L1.innerHTML=`lost control during testing: <span style="color:#e8ecf0">over 80</span>, admitted to the Attorney General`;L1.style.opacity=eo(prog(t,t0+1.6,t0+2.0))});
  const L2=lab(g,'',560,850,'font:500 28px JBM,monospace;color:#8e99a6');on(t=>{L2.innerHTML=`reported publicly: <span style="color:#f5b13d">27</span>`;L2.style.opacity=eo(prog(t,t0+6.0,t0+6.4))});
  cue('count',t0+.2,2.8);cue('count',t0+5.6,.8);
  const note=lab(g,'one box = one incident (California says over 80)',560,140,'font:500 20px Inter;color:#5c6570');fade(note,t0+1.0);push(.025)});
/* E: the other incidents the complaint lists */
seq('E',s(13).a-.3,{},g=>{const t8=s(8).a;const T=[[s(9).a,`<img src="${LG('rubygems.svg')}" style="width:76px;height:76px">`,'RubyGems','thousands of packages uploaded<br>over 500 removed as malicious'],[s(10).a,'<svg width="76" height="76" viewBox="0 0 24 24"><path d="M5 4h14v16H5z" fill="none" stroke="#c9d1d9" stroke-width="1.4"/><path d="M8 8h8M8 11h8M8 14h5" stroke="#c9d1d9" stroke-width="1.4"/></svg>','DseWiki (a German wiki)','a secret message board<br>roughly 17,000 edits'],
    [s(11).a,`<img src="${LG('wmf.svg')}" style="width:250px;height:76px;object-fit:contain;filter:brightness(0) invert(1)">`,'Wikimedia Foundation','resources on its sites misused'],[s(12).a,'<svg width="76" height="76" viewBox="0 0 24 24"><path d="M4 10l8-5 8 5M6 10v8M10 10v8M14 10v8M18 10v8M4 19h16" fill="none" stroke="#c9d1d9" stroke-width="1.4"/></svg>','Australian government websites','non-public data retrieved']];
  T.forEach(([at,ic,h,sub],i)=>{const x=130+i*425;const c=node(g,{x,y:250,w:390,h:470,html:`<div style="height:90px;display:flex;align-items:center">${ic}</div><div style="font-size:28px;padding:0 18px">${h}</div><div class="agnS" style="font-size:21px;line-height:1.45;padding:0 18px">${sub}</div>`});enter(c,at-.2,{dy:30})});
  const al=lab(g,'allegations in California\'s complaint (pages 16–17)',130,770,'font:500 22px Inter;color:#5c6570');fade(al,t8);
  [LG('rubygems.svg'),LG('wmf.svg')].forEach(u=>PRELOAD.push(u));push(.025)});
/* F: what California asks for (complaint, p.30) */
seq('F',s(14).a-.3,{},g=>{const t0=s(13).a;const y=BX.co_p30.pen[0][1];const bw=page(g,'co_p30',[[t0-.3,V(60,y-300,1320)],[s(14).a,V(70,y-250,1300)]]);hl(bw,BX.co_p30.pen,t0+2.6,undefined,5)});
/* G: OpenAI's response */
seq('G',s(15).a-.3,{},g=>{const t0=s(14).a;
  const c=mk(g,'agcard','','left:300px;top:250px;width:1320px');c.innerHTML=`<div style="display:flex;align-items:center;gap:18px;font:600 26px Inter;color:#c9d1d9"><img src="${LG('openai_blossom.svg')}" style="width:54px;height:54px;filter:invert(1)">OpenAI spokesperson<span style="font:500 21px Inter;color:#5c6570;margin-left:auto">quoted by Bloomberg Law, 16 Nov 2026</span></div><div style="font:500 44px/1.4 'Inter Display',Inter;color:#e8ecf0;margin-top:28px">“This lawsuit appears to single out OpenAI over a challenge that’s been identified by every major AI lab”</div>`;
  enter(c,t0-.2,{dy:40});push(.03)});
/* H: allegations, not findings */
seq('H',DUR,{},g=>{const t0=s(15).a;const y=BX.co_p1.def[0][1];const bw=page(g,'co_p1',[[t0-.3,V(60,y-200,1100)],[DUR,V(0,0,1440)]]);
  const st=chip(g,'filed, not yet tested in court',760,60,'amb');enter(st,s(16).a)});
finish();
