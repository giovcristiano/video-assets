/* c9: recap and end card */
const s=i=>S(PAGE,i);
seq('A',s(9).a-.3,{},g=>{const t0=s(0).a;
  const box=mk(g,'acch','','top:200px');const L=mk(box,'acchL'),hi=mk(L,'acchH');
  const R=CHAP9.map((c,i)=>mk(L,'acchR',`<span class="c">${c[0]}</span><span class="d">${c[1]}</span><span class="k" style="margin-left:auto"></span>`));mk(box,'acchS','the advanced toolkit');enter(box,t0-.2,{dy:30});
  const map=[[1,W('c9',1,'Skills',-.2)],[2,W('c9',2,'Subagents',-.2)],[3,W('c9',3,'Hooks',-.2)],[4,W('c9',4,'Permissions',-.2)],[5,W('c9',5,'M C P',-.2)],[7,W('c9',6,'dash P',-.2)]];
  map.forEach(([i,a])=>cue('tick',a,i));const pick=W('c9',8,'one',-.2);cue('pop',pick);
  on(t=>{let cur=-1;map.forEach(([i,a])=>{if(t>=a)cur=i});
    const hk=t>=pick?3:cur;hi.style.opacity=hk<0?0:1;hi.style.top=(Math.max(0,hk)*52)+'px';
    R.forEach((r,i)=>{const done=map.some(([j,a])=>j===i&&t>=a);r.style.color=i===hk?'#f2a283':(done?'#d9d4c6':'#6b675e');r.querySelector('.k').innerHTML=done?CK(26,'#8fc27d'):''})});push(.025)});
seq('B',DUR,{nodrift:0},g=>{const t9=s(9).a;
  const th=mk(g,'mdthumb','',`left:300px;top:250px;width:800px;height:450px;background-image:url('../assets/own/thumb_cc.jpg')`);PRELOAD.push('../assets/own/thumb_cc.jpg');enter(th,t9-.2,{dy:30});
  const lb=lab(g,'The Ultimate Claude Code Tutorial',300,730,'font:600 30px Inter;color:#efece4');fade(lb,t9+.1);
  const bt=img(g,'../assets/own/boat.png','left:1300px;top:300px;height:200px;border-radius:24px');enter(bt,s(11).a-.2,{dy:30});
  const nm=lab(g,'TheAIShipper',1270,530,'font:700 40px Inter;color:#efece4;width:260px;text-align:center');fade(nm,s(11).a);
  const sb=mk(g,'','Subscribe','position:absolute;left:1310px;top:600px;width:180px;height:56px;border-radius:28px;background:#efece4;color:#141413;font:700 24px Inter;display:flex;align-items:center;justify-content:center');enter(sb,s(11).a+.2,{dy:16});push(.03)});
finish();
