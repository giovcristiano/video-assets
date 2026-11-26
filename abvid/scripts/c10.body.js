/* c10: recap */
const s=i=>S(PAGE,i);
chapter(10,s(2).a-.3);
seq('A',s(4).a-.3,{},g=>{const t3=s(3).a;node(g,`${ICO('chat',70,'#8d97a5',1.6)}<div style="margin-top:14px">talks</div>`,560,330,{at:t3,css:'text-align:center;padding:40px 60px;font-size:32px;color:#8d97a5'});node(g,`${ICO('hand',70,AMB2,1.6)}<div style="margin-top:14px">does the work</div>`,1060,330,{at:t3+.5,cls:'on',css:'text-align:center;padding:40px 60px;font-size:32px'});push(.04)});
seq('B',s(5).a-.3,{},g=>{const t4=s(4).a;[['brain','model',W(PAGE,4,'model')],['hand','tools',W(PAGE,4,'tools')],['note','instructions',W(PAGE,4,'instructions')],['list','memory',W(PAGE,4,'memory')]].forEach((p,i)=>node(g,`${ICO(p[0],64,AMB2,1.6)}<div style="margin-top:14px">${p[1]}</div>`,190+i*400,360,{at:p[2]-.2,css:'text-align:center;width:330px;padding:38px 10px;box-sizing:border-box;font-size:30px'}));push(.04)});
seq('C',s(7).a-.3,{},g=>{const t5=s(5).a,t6=s(6).a;loopd(g,820,540,260,{at:t5-.3,K:[[t6,0],[W(PAGE,6,'act'),1],[W(PAGE,6,'check'),2]],spin:[W(PAGE,6,'repeat'),s(7).a,300],fs:26,isz:40});
  node(g,'until done, or a limit',1290,500,{at:W(PAGE,6,'until'),css:'font-size:28px'});push(.02)});
seq('D',s(10).a-.3,{},g=>{const t7=s(7).a,t8=s(8).a,t9=s(9).a;code(g,260,220,['{ <span class="k">"tool"</span>: <span class="s">"search_web"</span>, <span class="k">"input"</span>: { ... } }'],[t8],{w:900,title:'the model asks'});
  const app=node(g,'the app runs it',1240,226,{at:t8+.6,cls:'on',css:'font-size:28px'});const pill=mk(g,'','','position:absolute;left:960px;top:560px;width:560px;height:104px;border-radius:52px;background:#0f1218;border:2px solid #ffb454;transform:translateX(-50%);opacity:0');
  const mcp=img(g,LG('mcp_wordmark_dark.svg'),'left:960px;top:586px;height:52px;transform:translateX(-50%);opacity:0');on(t=>{const u=eo(prog(t,t9,t9+.4));mcp.style.opacity=u;pill.style.opacity=u});cue('pop',t9);push(.03)});
seq('E',s(11).a-.3,{},g=>{const t10=s(10).a;const B=[];for(let i=0;i<8;i++)B.push({lab:['result','file','step'][i%3],col:[BLU,AMB2,VIO][i%3],w:190,at:t10+i*.2});ctxwin(g,{x:160,y:200,w:1600,h:150,B});
  [['note','summarizes',W(PAGE,10,'summarizes')],['list','takes notes',W(PAGE,10,'takes notes')],['user','splits the work',W(PAGE,10,'splits')]].forEach((c,i)=>node(g,`${ICO(c[0],44,AGR,2)}<div style="margin-top:8px">${c[1]}</div>`,300+i*480,520,{at:c[2]-.2,cls:'grn',css:'text-align:center;width:340px;box-sizing:border-box;font-size:28px'}));push(.02)});
seq('F',s(14).a-.3,{},g=>{const R=[['check','Many steps, and a result you can check',s(11).a],['list','Brief it: objective, output, sources, boundaries',s(12).a],['warn','Never all three without a human: private data, untrusted content, sending out',s(13).a]];
  R.forEach((r,i)=>node(g,`<div style="display:flex;align-items:center;gap:22px">${ICO(r[0],46,i===2?RED:AMB2,2)}<span style="white-space:normal">${r[1]}</span></div>`,260,230+i*210,{at:r[2]-.2,cls:i===2?'warn':'',css:'font-size:30px;width:1400px;box-sizing:border-box'}));push(.02)});
seq('G',DUR,{},g=>{const t14=s(14).a,t15=s(15).a;const c=mk(g,'abCh',`<div class="abChTop"><span class="abChN">Video complete</span><span class="abChSt"></span></div><div class="abChT"><span class="tx"></span></div><div class="abChBar"></div>`,'');
  const tx=c.querySelector('.tx'),st=c.querySelector('.abChSt'),R=mkRail(c.querySelector('.abChBar'),10);cue('type',t15,t15+.8);cue('chime',t15+1.2);
  on(t=>{const a=eo(prog(t,t14,t14+.4));c.style.opacity=a;c.style.transform=`translate(-50%,-50%) translateY(${(1-a)*20}px)`;tx.textContent=typed('TheAIShipper',t,t15,t15+.8);st.innerHTML=t>t15+1.2?`<span style="color:${AGR}">●</span> finished`:'';
    R.forEach((e,i)=>{e.style.background=t>t14+.3+i*.08?AMB2:'#1c222c'})});push(.03)});
finish();
