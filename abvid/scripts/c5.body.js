/* c5: memory */
const s=i=>S(PAGE,i);
chapter(5,s(2).a-.3);
const KIND=[['search result',BLU],['file',AMB2],['step',VIO]];
seq('A',s(6).a-.3,{},g=>{const t3=s(3).a,t5=s(5).a;const B=[];for(let i=0;i<9;i++){const k=KIND[i%3];B.push({lab:k[0],col:k[1],w:176,at:t3+.1+i*.45})}
  cap(g,'context window (working memory)',160,330,'font:600 28px Inter;color:#ffb454');ctxwin(g,{x:160,y:380,w:1600,h:180,at:t3-.2,B});
  const lim=mk(g,'','','position:absolute;left:1762px;top:340px;width:6px;height:260px;border-radius:3px;background:#ff7a6b');fade(lim,t5);cap(g,'limit',1708,620,'color:#ff7a6b');push(.03)});
RA('B1',s(9).a-.3,'ab_ctx',[['rot',s(8).a]],{x:280,up:180,w:880});
RA('B2',s(10).a-.3,'ab_ce_budget',[['budget',W(PAGE,9,'attention budget',-.4)]],{x:380,up:220,w:820});
seq('C1',W(PAGE,12,'starts a fresh',-.3),{},g=>{const t11=s(11).a,t12=s(12).a;const B=[];for(let i=0;i<9;i++){const k=KIND[i%3];B.push({lab:k[0],col:k[1],w:176,at:t11-.5,out:W(PAGE,12,'summarizes')+i*.06})}
  ctxwin(g,{x:160,y:300,w:1600,h:170,B});const sm=node(g,`${ICO('note',36,AGR,2)} summary of everything so far`,0,560,{at:W(PAGE,12,'summarizes')+.8,cls:'grn',css:'left:960px;transform:translateX(-50%);display:flex;gap:14px;align-items:center;font-size:28px'});cue('whoosh',W(PAGE,12,'summarizes'));push(.02)});
RA('C2',s(13).a-.3,'ab_ce_comp',[['comp',W(PAGE,12,'starts a fresh')]],{x:380,up:200,w:820});
seq('D',s(16).a-.3,{},g=>{const t13=s(13).a,t14=s(14).a,t15=s(15).a;ctxwin(g,{x:160,y:200,w:1000,h:170,at:t13-.2,B:[{lab:'step',col:VIO,w:220,at:t13},{lab:'file',col:AMB2,w:220,at:t13+.3},{lab:'notes',col:AGR,w:240,at:W(PAGE,14,'pulls them')}]});
  const nf=mk(g,'abBox',`<div style="display:flex;gap:14px;align-items:center;font:600 28px JBM;color:#6fe3a1">${ICO('note',36,AGR,2)}NOTES.md</div><div class="abMono" style="position:static;margin-top:18px;font-size:24px;color:#c6ced8">- 3 of 10 pages checked\n- best source so far: page 2\n- next: compare prices</div>`,'left:1240px;top:420px;width:520px;padding:30px 34px;box-sizing:border-box');enter(nf,W(PAGE,14,'writes'),{dy:30});
  const sv=svgLayer(g);wire(sv,{d:'M900 380 C1000 480 1100 520 1230 520',a:W(PAGE,14,'writes')+.2,col:AGR,w:4,flow:'5 12',speed:60});wire(sv,{d:'M1300 410 C1200 300 1100 290 1050 300',a:W(PAGE,14,'pulls them'),col:AGR,w:4,flow:'5 12',speed:60});
  mk(g,'mdk','illustration','left:1240px;top:720px;font:500 19px Inter;color:#5f6976');push(.02)});
RA('E1',W(PAGE,17,'each with',-.3),'ab_mu_lead',[['lead',s(17).a+.4]],{x:380,up:200,w:820});
seq('E2',s(19).a-.3,{},g=>{const t=W(PAGE,17,'each with'),t18=s(18).a;const lead=node(g,`${ICO('brain',44,AMB2,1.8)}<div style="margin-top:8px">lead agent</div>`,0,130,{at:t-.3,cls:'on',css:'left:960px;transform:translateX(-50%);text-align:center'});
  const sv=svgLayer(g);[0,1,2].forEach(i=>{const x=420+i*540;node(g,`<div style="font:600 26px Inter">sub-agent ${i+1}</div>`,x,470,{at:t+.2+i*.2,css:'left:'+(x)+'px;transform:translateX(-50%)'});
    ctxwin(g,{x:x-200,y:600,w:400,h:110,at:t+.5+i*.2,B:[{lab:'own context',col:BLU,w:240,at:t+.8+i*.2}]});wire(sv,{d:`M960 290 C960 380 ${x} 360 ${x} 460`,a:t+.1+i*.15,col:AMB2,w:4});wire(sv,{d:`M${x} 720 C${x} 900 960 900 960 300`,a:t18+i*.2,col:AGR,w:4,flow:'5 12',speed:60})});
  cue('whoosh',t18);push(.02)});
RA('F1',W(PAGE,20,'multi-agent',-.6),'ab_mu_tok',[['tok',s(20).a+.3]],{x:380,up:30,w:820});
seq('F2',DUR,{},g=>{const t=W(PAGE,20,'multi-agent',-.6),t21=s(21).a;const R=[['a normal chat','1×',1,t],['an agent','about 4×',4,t+.4],['a team of agents','about 15×',15,t+.8]];
  R.forEach((r,i)=>{const y=330+i*150;const l=mk(g,'',r[0],`position:absolute;left:220px;top:${y}px;width:380px;font:600 32px Inter;color:#eef1f5`);const tr=mk(g,'',``,`position:absolute;left:620px;top:${y-4}px;width:1000px;height:52px;border-radius:12px;background:#141922`);
    const f=mk(tr,'','',`position:absolute;left:0;top:0;bottom:0;border-radius:12px;background:${[BLU,AMB2,RED][i]};width:0`);const v=mk(g,'abMono',r[1],`left:0;top:${y}px;font-size:32px;opacity:0`);cue('pop',r[3],i);
    on(tt=>{const u=eio(prog(tt,r[3],r[3]+.8));f.style.width=(1000*r[2]/15*u)+'px';v.style.left=(640+1000*r[2]/15*u+16)+'px';v.style.opacity=eo(prog(tt,r[3]+.3,r[3]+.6));l.style.opacity=eo(prog(tt,r[3]-.1,r[3]+.2))})});
  cap(g,'tokens used, from Anthropic’s data',220,800);const c=node(g,'more cost and more time',220,860,{at:t21,cls:'warn',css:'font-size:28px'});push(.02)});
finish();
