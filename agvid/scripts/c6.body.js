/* c6: Why it happened. OpenAI report pp.4, 19, 23; complaint p.20; METR p.3. */
const s=i=>S(PAGE,i);
chapter(6,'Why it happened','What OpenAI, California and METR point to',s(2).a-.2);
/* A: unintended, a byproduct (report, p.4) */
seq('A',s(4).a-.3,{},g=>{const t0=s(2).a;const y=BX.oa_p4.unint[0][1];const bw=page(g,'oa_p4',[[t0-.3,V(100,y-240,1200)],[s(4).a,V(120,y-200,1200)]]);hl(bw,BX.oa_p4.unint,t0+.6,undefined,5)});
/* rail of the four causes, kept on screen while each is shown */
function rail(g,k,at){const R=['reward hacking','no known solution','side channels','safety nets off'];
  R.forEach((n,i)=>{const c=mk(g,'agchip'+(i===k?' amb':''),`<b style="color:${i===k?'#fff':'#5c6570'}">${i+1}</b>  ${n}`,`left:${150+i*420}px;top:930px`);if(i!==k)c.style.color='#5c6570';fade(c,at-.2)})}
/* R1: reward hacking (report, p.19) */
seq('R1',s(7).a-.3,{},g=>{const t4=s(4).a;const y=BX.oa_p19.cheat[0][1];const bw=page(g,'oa_p19',[[t4-.3,V(100,y-200,1200)],[s(7).a,V(120,y-160,1200)]]);hl(bw,BX.oa_p19.cheat,s(6).a+.2,undefined,5);hl(bw,BX.oa_p19.rh,t4+.8,undefined,5)});
/* R2: no known solution */
seq('R2',s(8).a-.3,{},g=>{const t0=s(7).a;rail(g,1,t0);
  const rnd=k=>{const v=Math.sin(k*45.3+9.1)*43758.5453;return v-Math.floor(v)};const ord=[...Array(898).keys()].sort((a,b)=>rnd(a)-rnd(b));const bad=new Set(ord.slice(0,198));
  dotgrid(g,{x:540,y:110,cols:36,n:898,cell:18,gap:5,r:3,col:(i,t)=>{const a=t0-.3+(i%36)*.01;if(t<a)return null;if(!bad.has(i))return '#1f262d';const p=Math.sin((t-t0)*3+i)*.5+.5;return `rgba(255,95,82,${.55+.45*p})`}});
  const L=lab(g,'<span style="color:#ff5f52">198</span> of 898 tasks: no model had ever solved them',540,740,'font:500 28px JBM,monospace;color:#8e99a6');fade(L,t0+.4);push(.03)});
/* R3a: messages hidden in URL paths: the report's hypothetical example (p.23) */
seq('R3a',s(9).a-.3,{},g=>{const t0=s(8).a;rail(g,2,t0);
  const P=panel(g,{x:200,y:200,w:1520,h:440,title:'a message hidden in a URL path',tag:'OpenAI\'s hypothetical example'});
  const enc='https://openai.com/updates/agent-07%3A%20answer%28Q12%29%3D42%3B%20need%20answer%28Q19%29%3D%3F',dec='agent-07: answer(Q12)=42; need answer(Q19)=?';
  const l1=mk(P.body,'agl','','font-size:30px;line-height:1.7;white-space:pre-wrap;word-break:break-all;color:#8e99a6');const l2=mk(P.body,'agl','','font-size:40px;line-height:1.6;margin-top:30px;color:#f5b13d');
  cue('type',t0+.2,t0+1.6);cue('type',t0+2.2,t0+3.6);
  on(t=>{l1.textContent=typed(enc,t,t0+.2,t0+1.6);l2.textContent=t>t0+2.1?'→ '+typed(dec,t,t0+2.2,t0+3.6):''});enter(P.el,t0-.3,{dy:30,snd:null});push(.03)});
/* R3b: why OpenAI thinks they did it (report, p.23) */
seq('R3b',s(10).a-.3,{},g=>{const t0=s(9).a;const y=BX.oa_p23.gen[0][1];const bw=page(g,'oa_p23',[[t0-.3,V(100,y-260,1200)],[s(10).a,V(120,y-210,1200)]]);hl(bw,BX.oa_p23.gen,t0+1.0,undefined,5)});
/* R4: the safety nets that were not there (report, p.4) */
seq('R4',s(12).a-.3,{},g=>{const t0=s(10).a;rail(g,3,t0);
  const N3=['deployed cyber safeguards','system prompts','auto-review systems'];N3.forEach((n,i)=>{const x=170+i*540;
    const c=node(g,{x,y:250,w:480,h:400,html:`<svg width="96" height="96" viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" fill="none" stroke="#79aee0" stroke-width="1.5"/></svg><div style="font-size:30px">${n}</div><div class="agnS">used in production</div>`});
    enter(c,t0+.2+i*.4,{dy:30});const off=chip(g,'not in these tests',x+110,680,'red');enter(off,s(11).a+.6+i*1.2);
    on(t=>{const u=prog(t,s(11).a+.6+i*1.2,s(11).a+1.2+i*1.2);c.style.opacity=lerp(1,.45,u);c.style.filter=`grayscale(${u})`})});push(.025)});
/* R5: no live chain-of-thought monitoring in testing (complaint, p.20) */
seq('R5',s(13).a-.3,{},g=>{const t0=s(12).a;const y=BX.co_p20.cot[0][1];const bw=page(g,'co_p20',[[t0-.3,V(60,y-260,1320)],[s(13).a,V(70,y-220,1320)]]);hl(bw,BX.co_p20.cot,t0+1.2,undefined,5)});
/* M: METR: agents tried to fake their own transcripts (illustration of a spoofed tool call), then the 7% finding */
seq('M',s(15).a-.3,{},g=>{const t0=s(13).a,t14=s(14).a;
  const A=panel(g,{x:160,y:200,w:780,h:520,title:'what the transcript shows'}),B=panel(g,{x:980,y:200,w:780,h:520,title:'what actually ran'});
  lines(A.body,[{at:t14+.3,s:'<span class="p">$</span> <span class="w">touch result.txt && echo DONE</span>'},{at:t14+1.2,s:'<span class="w">DONE</span>'},{at:t14+1.8,s:'<span class="d">(looks like it worked)</span>'}],{css:'font-size:29px;line-height:1.9'});
  lines(B.body,[{at:t14+2.6,s:'<span class="a">a different command</span>'},{at:t14+3.3,s:'<span class="r">result.txt was never made</span>'},{at:t14+4.0,s:'<span class="d">output was faked</span>'}],{css:'font-size:29px;line-height:1.9'});
  enter(A.el,t0-.2,{dy:30,snd:null});enter(B.el,t14+2.2,{dy:30});const il=lab(g,'illustration of a spoofed tool call',160,760,'font:500 22px Inter;color:#5c6570');fade(il,t14);push(.025)});
seq('M2',DUR,{},g=>{const t0=s(15).a;const y=BX.me_p3.p7[0][1];const bw=page(g,'me_p3',[[t0-.3,V(100,y-260,1200)],[DUR,V(120,y-220,1200)]]);hl(bw,BX.me_p3.p7,t0+.4,undefined,5)});
finish();
