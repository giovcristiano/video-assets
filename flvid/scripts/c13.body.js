/* c13: Tools, recap and the end */
const s=i=>S(PAGE,i);
seq('A',s(2).a-.3,{},g=>{const A=fapp(g,{x:160,y:80,w:1600,h:920,cols:3,pb:false,rail:7,tiles:[]});railHi(A,7,.3,s(2).a);
  const T=[['Type Overlays','Add animated text to your videos'],['Video Resizer','Resize your videos into any aspect ratio'],['Image Editor','Transform objects, add text, and adjust image sizing'],['Storyboard Studio','Write a script, create the cast, and visualize a storyboard'],['Shader Effects','Apply customizable visual filters'],['Mockup','Comp your image into different environments']];
  T.forEach((q,i)=>{const c=mk(A.main,'fcard',`<div style="display:flex;align-items:center;gap:16px">${I('apps',34,'#8ab4f8',1.8)}<div><div class="fcH" style="font-size:24px">${q[0]}</div><div class="fcS" style="font-size:17px">${q[1]}</div></div></div><div style="font:500 14px Inter;color:#5f6f8c;margin-top:12px">Created by Google</div>`,`left:${(i%2)*700}px;top:${20+Math.floor(i/2)*200}px;width:660px;padding:22px 24px`);showAt(c,s(1).a+.1+i*.1,1e9,14)});push(.03)});
seq('B',s(4).a-.3,{},g=>{const t2=s(2).a;const bw=vpage(g,'ab_t1',[[t2-.3,V(330,260,1100)],[s(4).a,V(360,270,1040)]]);hl(bw,BX.ab_t1.sb,W(PAGE,2,'Storyboard',-.2));hl(bw,BX.ab_t1.vr,W(PAGE,3,'Video Resizer',-.2))});
RA('C',s(8).a-.3,'tl_avail',[['use',s(4).a+.1],['sub',s(5).a+.1],['warn',s(6).a+.3]],{up:200});
seq('D',s(15).a-.3,{},g=>{const t8=s(8).a;const R=[['pip2','Plan with the agent',9],['pip','Characters as images',10],['cliff','360p tests, 720p keepers',11],['storm','Frames lock the shot',12],['lamp','Ingredients keep Pip',13],['relight','Edit, save frames, Scenebuilder',14]];
  R.forEach((r,i)=>{const x=170+(i%3)*540,y=170+Math.floor(i/3)*380;const p=pic(g,r[0],x,y,500,{at:t8+.1+i*.08,t0:t8});const l=lab(g,r[1],x,y+296,'font:600 25px Inter;color:#eef1f5');fade(l,t8+.2+i*.08);
    const ring=mk(g,'','',`position:absolute;left:${x-7}px;top:${y-7}px;width:514px;height:295px;border-radius:18px;border:3.5px solid #f6b453;box-shadow:0 0 0 7px rgba(246,180,83,.18)`);showAt(ring,s(r[2]).a,1e9,0);cue('tick',s(r[2]).a)});push(.02)});
seq('E',DUR,{},g=>{const t15=s(15).a;const fr=mk(g,'','','position:absolute;left:360px;top:110px;width:1200px;height:675px;border-radius:22px;overflow:hidden;box-shadow:0 60px 150px rgba(0,0,0,.7);border:1.5px solid #2b3245');enter(fr,t15-.2,{dy:30});
  const K=['title','cliff','lamp','storm2','ship','window','relight'],L=K.map(k=>mk(fr,'',art(k),'position:absolute;inset:0'));
  on(t=>{const p=Math.max(0,t-t15),i=Math.min(K.length-1,Math.floor(p/1.7));L.forEach((d,j)=>{d.style.opacity=j===i?1:0;if(j===i)artTick(d.firstChild,p-i*1.7+2)})});
  const pb=fpb(g,{x:560,y:840,w:800});showAt(pb.el,s(16).a,1e9,16);push(.02)});
finish();
