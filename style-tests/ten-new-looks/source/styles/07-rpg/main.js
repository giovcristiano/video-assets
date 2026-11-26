(function(){
const R7=window.R7, S=R7.S, OL=R7.OL, TAU=Math.PI*2;
const SHOTS=[[0,S.S01],[5.87,S.S2],[8.37,S.S3],[9.67,S.S4],[13.06,S.S5],[15.84,S.S6a],[17.35,S.S6b],[18.74,S.S6c],[20.38,S.S7],[26.41,S.S8],[27.94,S.S9],[36.33,S.S10],[38.39,S.S11],[42.84,S.S12],[44.91,S.S13],[49.73,S.S14],[51.53,S.S15]];
let VIG=null, GRAIN=null;
function post(ctx,t){
  if(VIG) ctx.drawImage(VIG,0,0,1920,1080);
  if(GRAIN){ const o=Math.floor(t*30)%4; ctx.save(); ctx.globalAlpha=0.06; ctx.drawImage(GRAIN,-(o%2)*128,-Math.floor(o/2)*128,2176,1336); ctx.restore(); }
}
function hudAlpha(t){
  if(t>=26.41&&t<27.94) return 1-H.tw(t,26.41,26.6)+H.tw(t,27.8,27.94);
  if(t>=36.33&&t<38.39) return 1-H.tw(t,36.33,36.5);
  return 1;
}
window.STYLE={
  name:'Life Is An RPG',
  fonts:['400 40px "Lilita One"','400 40px "Russo One"'],
  setup(){
    VIG=H.canvas(1920,1080); const v=VIG.getContext('2d'); const g=v.createRadialGradient(960,540,500,960,540,1150); g.addColorStop(0,'rgba(10,5,30,0)'); g.addColorStop(1,'rgba(10,5,30,.45)'); v.fillStyle=g; v.fillRect(0,0,1920,1080);
    GRAIN=H.canvas(1088,668); const gc=GRAIN.getContext('2d'); const id=gc.createImageData(1088,668); const r=H.rng(7); for(let i=0;i<id.data.length;i+=4){ const c=r()*255; id.data[i]=id.data[i+1]=id.data[i+2]=c; id.data[i+3]=255; } gc.putImageData(id,0,0);
  },
  draw(ctx,t,H){
    let fn=SHOTS[0][1]; for(const [t0,f] of SHOTS) if(t>=t0) fn=f;
    ctx.save(); fn(ctx,t); ctx.restore();
    ctx.save(); R7.hud(ctx,t,{alpha:hudAlpha(t)}); ctx.restore();
    ctx.save(); R7.questLog(ctx,t); ctx.restore();
    R7.toast(ctx,t,19.55,20.9,'ACHIEVEMENT UNLOCKED','Unstoppable',{y:940});
    post(ctx,t);
    R7.wipe(ctx,t);
  },
  thumb(ctx,H){
    const t=37.6;
    ctx.save();
    ctx.translate(960,540); ctx.scale(1.12,1.12); ctx.translate(-960,-560);
    R7.arena(ctx,t);
    R7.boss(ctx,1330,R7.GY-80,1.12,t,{rage:1});
    const p=R7.pose({s:1.25,lean:-0.18,lF:[0.6,-0.9],lB:[-0.5,-0.3],aF:[1.6,1.7],aB:[1.2,1.8],eye:1.3,brow:-1,mouth:'yell',sweat:1,px:6,py:-4,blush:0,_t:0.3});
    p.x=420; R7.plant(p,R7.GY); R7.heroAt(ctx,p);
    ctx.restore();
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,0,1920,1080);
    const g=ctx.createLinearGradient(0,600,0,1080); g.addColorStop(0,'rgba(10,0,10,0)'); g.addColorStop(1,'rgba(10,0,10,.9)'); ctx.fillStyle=g; ctx.fillRect(0,600,1920,480);
    ctx.save(); ctx.translate(960,800); ctx.rotate(-0.03);
    R7.txt(ctx,"QUITTER'S DAY",0,0,{font:`250px ${R7.F1}`,sw:34,dd:18,grad:['#ffffff','#ffd0d6','#ff3b5c'],dropC:'#5a0a20'});
    ctx.restore();
    R7.bossBar(ctx,0,960,980,1500,1,'',{});
    // BOSS tag
    ctx.save(); ctx.translate(200,110); ctx.rotate(-0.06); R7.rr(ctx,-150,-60,300,120,24); ctx.fillStyle='#ff3b5c'; ctx.fill(); ctx.lineWidth=10; ctx.strokeStyle=OL; ctx.stroke(); R7.txt(ctx,'BOSS',0,4,{font:`96px ${R7.F1}`,sw:12,dd:5}); ctx.restore();
  },
  sfx:[[0.05,'riser'],[1.7,'click'],[1.75,'chime'],[2.17,'ding'],[3.36,'whoosh'],[4.72,'swish'],[4.95,'boing'],[5.32,'cash'],[5.45,'thud'],
 [5.85,'whoosh'],[6.95,'ding'],[7.95,'swish'],[8.35,'whoosh'],[8.45,'ding'],[8.86,'impact'],[9.3,'swish'],[9.65,'whoosh'],[10.3,'typekey'],[11.6,'buzz'],[12.15,'whoosh'],[12.7,'swish'],
 [13.04,'whoosh'],[13.1,'chime'],[13.74,'tick'],[14.22,'tick'],[14.7,'tick'],[15.18,'tick'],[15.0,'boing'],[15.82,'whoosh'],[15.9,'buzz'],[16.3,'boing'],[16.47,'cash'],[16.78,'thud'],
 [17.33,'whoosh'],[17.79,'pop'],[17.95,'cash'],[18.72,'whoosh'],[19.06,'riser'],[19.1,'chime'],[19.55,'ding'],[20.36,'whoosh'],[20.45,'glitch'],
 [22.41,'impact'],[22.5,'slidedown'],[23.35,'chime'],[23.8,'pop'],[24.0,'buzz'],[24.45,'glitch'],[24.6,'whoosh'],[25.37,'thud'],[25.45,'slidedown'],
 [26.5,'whoosh'],[26.95,'pop'],[27.92,'whoosh'],[28.0,'click'],[29.17,'pop'],[30.16,'typekey'],[31.57,'cash'],[32.45,'click'],[34.79,'slidedown'],[34.85,'impact'],
 [36.33,'buzz'],[36.45,'riser'],[37.14,'impact'],[37.4,'heartbeat'],[38.37,'whoosh'],[39.93,'scratch'],[41.15,'paper'],[41.47,'paper'],[41.85,'paper'],[42.15,'paper'],[42.45,'paper'],
 [42.82,'whoosh'],[42.99,'boing'],[44.89,'whoosh'],[45.49,'swish'],[46.01,'boing'],[47.05,'tick'],[47.42,'slidedown'],[47.86,'thud'],[48.0,'typekey'],[48.6,'ding'],[49.05,'ding'],
 [49.71,'whoosh'],[49.9,'riser'],[50.89,'impact'],[51.0,'glitch'],[51.51,'whoosh'],[52.49,'pop'],[52.73,'pop'],[53.62,'chime'],[54.04,'whoosh'],[55.18,'pop'],[55.3,'swish'],[55.83,'whoosh'],[56.97,'pop'],[57.05,'swish'],
 [58.06,'whoosh'],[58.56,'click'],[59.16,'ding'],[60.14,'swish'],[60.85,'chime'],[62.35,'riser'],[63.32,'impact'],[64.5,'ding']]
};
})();
