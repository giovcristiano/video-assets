// 06-midcentury: poster thumbnail
(function(){
const H=window.H,M=window.MC,P=M.P;
window.THUMB=function(ctx){
  const {F,jtext,man,starP,rays,blobP,ground,dotsGrid}=Object.assign({},M,window.__SC);
  ctx.save();M.cam(ctx,960,540,1);M.bg(ctx,P.teal);
  ctx.save();ctx.globalAlpha=0.35;rays(ctx,1380,560,1700,20,0.1,P.tealD);ctx.restore();
  F(ctx,blobP(1360,520,430,3,0.01),P.mustard,0);
  M.dotsGrid(ctx,1000,90,300,200,30,5,'rgba(243,233,210,0.4)');
  window.__SC.calTear(ctx,1620,360,0.78,0.12,'15',{ns:250});
  // coral circle on the date
  M.brush(ctx,M.ellPts(1625,395,170,140,-2.4,1.12,40,-0.1),26,P.coral,1,5,11);
  window.__SC.ground(ctx,930,P.char,3);
  const p=Object.assign({},M.BASE,{x:1230,y:1040,s:1.6,lean:0.22,sq:0.08,head:0.28,nx:150,ny:-300,nB:-1,fx:-70,fy:-6,lx:-0.9,ly:0.2,
    brow:-0.85,browH:0.6,lid:0.42,smile:-0.75,open:0.22,mw:0.7,sweat:1.3,hatDown:0.15,hatR:0.1,blush:0.2,propN:window.__SC.flagProp(0.3)});
  man(ctx,p,1.0,3);
  ctx.restore();
  // poster type
  jtext(ctx,"QUITTER'S",560,290,175,{fam:'Shrikhand',fill:P.cream,plate:P.char,po:0.035,j:0.06,seed:2,rot:-0.05});
  jtext(ctx,'DAY',500,600,330,{fam:'Shrikhand',fill:P.coral,plate:P.char,stroke:P.cream,sw:20,po:0.035,j:0.06,seed:8,rot:-0.05});
  ctx.save();ctx.translate(500,850);ctx.rotate(-0.05);F(ctx,M.rrect(-330,-62,660,124,4,3),P.mustard,0);jtext(ctx,'WHY YOU QUIT',0,0,82,{fill:P.char,j:0.03,sp:0.04});ctx.restore();
  // poster border
  ctx.strokeStyle=P.cream;ctx.lineWidth=16;ctx.strokeRect(26,26,1868,1028);ctx.strokeStyle=P.char;ctx.lineWidth=4;ctx.strokeRect(44,44,1832,992);
  M.post(ctx,0.5);
};
})();
