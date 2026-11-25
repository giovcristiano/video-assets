/* c6: use it from your other apps */
const s=i=>S(PAGE,i);
chapter(6,s(2).a-.3);
seq('A',s(4).a-.3,{},g=>{const t2=s(2).a,t3=s(3).a;const svg=svgLayer(g);
  const apps=[[IC.pen,'an editor'],[IC.chat,'a chat app'],['<path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/>','your own script']];
  apps.forEach(([ic,n],i)=>{const c=mk(g,'mdcard',`${SV(ic,60,'#9aa4b2',1.5)}<div class="mdcS">${n}</div>`,`left:300px;top:${200+i*230}px;width:300px;text-align:center;padding:20px`);enter(c,t2+.3+i*.2,{dy:20});
    wire(svg,{x1:610,y1:290+i*230,x2:880,y2:520,c:0,a:t2+.8+i*.2,d0:.6,col:'#2b7f78',w:4,flow:'10 12'})});
  const srv=mk(g,'mdcard',`<div class="mdcS" style="margin:0">local server</div><div class="ad" style="font:700 40px JBM,monospace;color:#4fd1c5;margin-top:10px;min-height:50px"></div>`,'left:890px;top:440px;width:500px;text-align:center');enter(srv,t2+.5,{dy:20});
  const ad=srv.querySelector('.ad');const a=W('c6',3,'localhost',-.3);cue('type',a,a+1);on(t=>{ad.textContent=typed('localhost:11434',t,a,a+1)});
  wire(svg,{x1:1400,y1:520,x2:1500,y2:520,a:t2+1.2,d0:.4,col:'#2b7f78',w:4});const tl=tile(g,'e2',1510,440,150,{f:''});enter(tl,t2+1,{dy:20});
  const ow=lab(g,'Ollama, on your own machine',890,580,'font:600 22px Inter;color:#9aa4b2;width:500px;text-align:center');fade(ow,t3);push(.025)});
seq('B',s(6).a-.3,{},g=>{const t4=s(4).a;const B=BX.ol_cc;const bw=page(g,'ol_cc',[[t4-.3,V(250,0,900)],[s(6).a,V(260,180,860)]]);hl(bw,B.launch,W('c6',5,'ollama launch',-.3))});
seq('B2',s(7).a-.3,{},g=>{const t6=s(6).a;const B=BX.ol_cc2;const bw=page(g,'ol_cc2',[[t6-.3,V(380,200,800)],[s(7).a,V(390,210,780)]]);hl(bw,B.ctx,W('c6',6,'sixty-four',-.3))});
seq('C',DUR,{},g=>{const t7=s(7).a;
  const th=mk(g,'mdthumb','',`left:560px;top:230px;width:800px;height:450px;background-image:url('../assets/own/thumb_cc.jpg')`);PRELOAD.push('../assets/own/thumb_cc.jpg');enter(th,t7-.2,{dy:30});
  const nx=lab(g,'next: the advanced Claude Code course',560,710,'font:600 30px Inter;color:#eef1f5');fade(nx,t7+.2);push(.03)});
finish();
