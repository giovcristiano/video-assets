// YouTube thumbnail: the hero has quit, slumped beside his cracked JAN 1 stele, phone at 2:00
(function(){
const G=window.G,V=window.GVS;
window.THUMB=(ctx,H)=>{
  const fn=(c,t,cu)=>{
    c.save();G.pcam(c,960,560,1.0);
    V.rays(c,520,560,150,1500,28,.12,.5);
    G.ground(c,940,-300,2300);
    V.stele(c,250,940,360,560,'JAN','1',{s1:104,s2:250,y1:136,y2:340,crack:1});
    c.save();c.translate(640,940);c.rotate(-.04);c.fillStyle=G.BLK;c.fillRect(-150,-214,300,214);G.inc(c,3);c.strokeRect(-130,-194,260,174);c.restore();
    const P=Object.assign({},G.DEF,{x:590,y:700,s:1.45,ik:0,tor:.3,head:.38,lF:[1.5,-.05],lB:[1.4,-.15],
      tF:[150,-70],hF:'fist',aB:[.25,.45],lid:.45,brow:-1,smile:-.8,tired:1,py:.6,px:.6});
    const J=G.fig(c,P,0);
    c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(J.wF[0]+20,J.wF[1]-60,10,J.wF[0]+20,J.wF[1]-60,260);g.addColorStop(0,'rgba(255,235,200,.45)');g.addColorStop(1,'rgba(255,200,150,0)');c.fillStyle=g;c.fillRect(J.wF[0]-300,J.wF[1]-360,600,600);c.restore();
    V.tablet(c,J.wF[0]+30,J.wF[1]-50,-.45,1.5,0,'clock');
    c.restore();
    G.cap(c,'WHY YOU',1450,290,190,9,0,{st:0,d:.01,jit:0});
    G.cap(c,'QUIT',1450,570,340,9,0,{st:0,d:.01,col:G.RED,shc:G.BLK,jit:0});
  };
  G.present(ctx,0,2000,{z:1,cx:960,cy:540},[{u0:0,u1:4000,uc:2000,fn}]);
};
})();
