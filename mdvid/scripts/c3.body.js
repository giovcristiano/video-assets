/* c3: GPT, from OpenAI */
const s=i=>S(PAGE,i);
chapter(3,s(2).a-.3);
/* A: 17 November: GPT-6.2 Astra and Sol */
seq('A',s(3).a-.3,{},g=>{const t2=s(2).a;
  const lg=logo(g,'oai',300,250,96);fade(lg,t2-.3);const wm=img(g,LG('openai_white.png'),'left:300px;top:380px;height:46px');fade(wm,t2-.2);
  const cal=mk(g,'mdcard',`<div style="font:600 26px JBM,monospace;color:#41d39a">NOV 2026</div><div style="font:700 150px/1 'Inter Display',Inter;color:#eef1f5;margin-top:6px">17</div>`,'left:300px;top:500px;width:300px;text-align:center');enter(cal,W('c3',2,'November',-.3),{dy:24});
  const A=tile(g,'as',820,260,300,{f:'GPT-6.2 Astra',n:''}),B=tile(g,'so',1240,260,300,{f:'GPT-6.2 Sol',n:''});
  enter(A,W('c3',2,'Astra',-.15),{dy:30});enter(B,W('c3',2,'Sol',-.15),{dy:30});lit(A,W('c3',2,'Astra'),W('c3',2,'Astra')+1.2);lit(B,W('c3',2,'Sol'),W('c3',2,'Sol')+1.2);
  push(.03)});
/* B: OpenAI's own price list */
seq('B',s(6).a-.3,{},g=>{const t3=s(3).a,t4=s(4).a,t5=s(5).a;const B=BX.oai_price;
  const bw=page(g,'oai_price',[[t3-.3,V(250,250,620)],[t4,V(250,250,620)],[t5,V(230,220,700)]]);
  hl(bw,B.astra,t3+.3,t5);hl(bw,B.a_in,W('c3',3,'eight',-.1),t5);hl(bw,B.a_out,W('c3',3,'forty',-.1),t5);
  hl(bw,B.sol,t4,1e9);hl(bw,B.s_in,W('c3',4,'two',-.1));hl(bw,B.s_out,W('c3',4,'ten',-.1));
  const q=mk(g,'mdcard','','left:1080px;top:600px;width:620px');q.innerHTML=`<div class="mdcS" style="margin:0 0 14px">input price, per million tokens</div>`+[['Astra',8],['Sol',2]].map(([n,v])=>`<div style="display:flex;align-items:center;gap:18px;margin:12px 0"><span style="width:90px;font:600 28px Inter;color:#eef1f5">${n}</span><span class="qb" data-v="${v}" style="height:34px;border-radius:7px;background:#41d39a;width:0"></span><span style="font:700 30px JBM,monospace;color:#eef1f5">$${v}</span></div>`).join('');
  enter(q,t5-.2,{dy:24});const qb=[...q.querySelectorAll('.qb')];on(t=>qb.forEach(b=>b.style.width=(380*b.dataset.v/8*eio(prog(t,t5,t5+.6)))+'px'))});
/* C: Terra and Luna have no 6.2 yet */
seq('C',s(8).a-.3,{},g=>{const t6=s(6).a,t7=s(7).a;
  const K=[['lu','Luna','GPT-6 Luna'],['te','Terra','GPT-6.1 Terra'],['so','Sol','GPT-6.2 Sol'],['as','Astra','GPT-6.2 Astra']];
  K.forEach(([k,w,full],i)=>{const e=tile(g,k,330+i*330,250,250,{f:''});const a=i<2?W('c3',6,w,-.15):t6-.3;enter(e,a,{dy:26,snd:i<2?'pop':null});if(i>=2){e.style.opacity=.5}
    const c=chip(g,full,330+i*330,560,i<2?'gold':'');c.style.width='250px';c.style.justifyContent='center';c.style.fontSize='20px';enter(c,t7-.2+(i<2?0:.3),{dy:14,snd:i?null:'tick'})});
  ['balances cost','cheap, high volume'].forEach((w,i)=>{const l=lab(g,w,330+(1-i)*330,660,'font:600 22px Inter;color:#9aa4b2;width:250px;text-align:center');fade(l,W('c3',6,i?'Luna':'balances'))});
  const nt=lab(g,'latest version today',330,740,'font:600 22px JBM,monospace;color:#f6d27a');fade(nt,t7+.2);
  push(.03)});
/* D: same price per token, not the same bill */
seq('D',s(10).a-.3,{},g=>{const t8=s(8).a,t9=s(9).a;
  const th=mk(g,'mdthumb','',`left:660px;top:260px;width:600px;height:338px;background-image:url('../assets/own/thumb_gpt.jpg')`);PRELOAD.push('../assets/own/thumb_gpt.jpg');enter(th,t8-.2,{dy:30,out:t9-.3});
  const tl=lab(g,'my GPT-6.2 video',660,620,'font:600 26px Inter;color:#9aa4b2');fade(tl,t8+.2,{out:t9-.3});
  const A=tile(g,'as',380,250,300,{f:''}),F=tile(g,'fb',1240,250,300,{f:''});enter(A,t9-.1,{dy:26});enter(F,t9+.15,{dy:26});
  [380,1240].forEach((x,i)=>{const n=lab(g,i?'Claude Fable 5.2':'GPT-6.2 Astra',x-20,600,'font:600 30px Inter;color:#eef1f5;width:340px;text-align:center');fade(n,t9+.2*i);
    const p=chip(g,'$8 / $40 per million tokens',x-40,670,'');enter(p,t9+.5+i*.15,{dy:14})});
  const eq=lab(g,'=',915,330,'font:700 120px JBM,monospace;color:#5f6976');fade(eq,t9+.8);push(.025)});
seq('E',s(11).a-.3,{},(g,sc)=>{const a=sc.a,t10=s(10).a;const B=BX.aa_lb;
  const bw=page(g,'aa_lb',[[a,V(20,640,840)],[sc.b,V(20,650,800)]]);hl(bw,[[63,697,108,18]],W('c3',10,'Claude Fable',-.2));hl(bw,[[63,745.5,90,18]],W('c3',10,'Astra',-.2));
  hl(bw,B.fcost,W('c3',10,'both',-.1));hl(bw,B.acost,W('c3',10,'both',.2))});
seq('F',DUR,{},g=>{const t11=s(11).a;
  ['as','fb'].forEach((k,i)=>{const e=tile(g,k,i?1240:380,200,200,{f:''});enter(e,t11-.3+i*.1,{dy:20,snd:i?null:'pop'})});
  const bill=(x,v,col,a,d)=>{const c=mk(g,'mdcard','',`left:${x}px;top:500px;width:460px;text-align:center`);c.innerHTML=`<div class="mdcS" style="margin:0">cost per task on their test</div><div class="v" style="font:700 88px JBM,monospace;color:${col}"></div>`;enter(c,a-.2,{dy:20});count(c.querySelector('.v'),a,a+d,0,v,x=>'$'+x.toFixed(2));return c};
  bill(250,4.00,'#41d39a',W('c3',11,'four',-.1),.8);bill(1110,26.54,'#e08a66',W('c3',11,'twenty',-.1),1.6);
  const src=lab(g,'Artificial Analysis Intelligence Index, cost per task, 25 Nov 2026',560,800,'font:500 20px Inter;color:#5f6976;width:800px;text-align:center');fade(src,W('c3',11,'four'));
  const tk=lab(g,'Fable uses far more tokens',1110,760,'font:600 22px JBM,monospace;color:#e08a66;width:460px;text-align:center');fade(tk,W('c3',11,'tokens',-.3));push(.025)});
finish();
