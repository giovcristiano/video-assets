/* c5: which model to pick */
const s=i=>S(PAGE,i);
chapter(5,s(2).a-.3);
seq('A',s(7).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a,t4=s(4).a,t5=s(5).a,t6=s(6).a;
  const cols=[['8 GB',['e2'],t3],['16 GB',['g12'],t5],['24 to 32 GB',['gl','g26','g31'],t6]];
  cols.forEach(([h,ks,a],ci)=>{const x=[300,720,1140][ci];const hd=mk(g,'mdcard',`<div style="font:700 44px JBM,monospace;color:#4fd1c5">${h}</div><div class="mdcS">of memory</div>`,`left:${x}px;top:170px;width:${ci===2?480:360}px;text-align:center;padding:22px`);enter(hd,a-.3,{dy:20});
    ks.forEach((k,i)=>{const e=tile(g,k,x+(ci===2?i*160:110),330,ci===2?150:150,{});enter(e,a+.2+i*.25,{dy:24,snd:i?null:'pop'})})});
  const ph=chip(g,`${SV(IC.phone,26,'#9aa4b2',1.8)}for phones and small devices`,300,620,'');enter(ph,W('c5',4,'phones',-.2),{dy:14});
  const lp=chip(g,`${SV(IC.laptop,26,'#9aa4b2',1.8)}made for laptops`,760,680,'');enter(lp,W('c5',5,'laptops',-.2),{dy:14});
  const gc=chip(g,'big graphics card or bigger Mac',1140,620,'');enter(gc,W('c5',6,'graphics',-.2),{dy:14});
  const st=lab(g,'start from your memory',300,110,'font:600 26px JBM,monospace;color:#9aa4b2');fade(st,t2-.2);push(.025)});
seq('B',DUR,{},g=>{const t7=s(7).a,t8=s(8).a,t9=s(9).a;
  const c=mk(g,'mdcard','','left:300px;top:250px;width:1320px');c.innerHTML=`<div class="mdcS" style="margin:0 0 18px">memory needed</div>`+[['Gemma 4 12B, on a laptop',16,'16 GB'],['Muse Spark Open, compressed',700,'≈700 GB']].map(([n,v,l])=>`<div style="display:flex;align-items:center;gap:20px;margin:20px 0"><span style="width:420px;font:600 28px Inter;color:#eef1f5">${n}</span><span class="b" data-v="${v}" style="height:44px;border-radius:9px;background:${v>100?'#f2c14e':'#4fd1c5'};width:0"></span><span style="font:700 30px JBM,monospace;color:#eef1f5">${l}</span></div>`).join('');
  enter(c,t7-.2,{dy:26});const B=[...c.querySelectorAll('.b')];on(t=>B.forEach((b,i)=>b.style.width=Math.max(8,640*b.dataset.v/700*eio(prog(t,i?W('c5',8,'seven',-.2):t7+.4,(i?W('c5',8,'seven',-.2):t7+.4)+.9)))+'px'));
  const sv=chip(g,'server territory',300,560,'gold');sv.style.fontSize='30px';sv.style.height='70px';enter(sv,t9-.1,{dy:14});
  const nt=lab(g,'as reported at its release, 15 Oct 2026',300,660,'font:500 20px Inter;color:#5f6976');fade(nt,t8+.5);push(.03)});
finish();
