let GRAIN=null;
function wipe(ctx,t,tm,cols){
  const n=cols.length;
  for(let i=0;i<n;i++){
    const ki=H.tw(t,tm-.36+.06*i,tm-.06+.06*i-(i===n-1?0:0),'inOut');
    const ko=H.tw(t,tm+.06*(n-1-i),tm+.32+.06*(n-1-i),'inOut');
    const lead=-500+2900*ki, trail=-500+2900*ko; if(lead<=trail) continue;
    ctx.fillStyle=cols[i]; ctx.beginPath(); ctx.moveTo(trail,-20); ctx.lineTo(lead+380,-20); ctx.lineTo(lead,1100); ctx.lineTo(trail-380,1100); ctx.closePath(); ctx.fill();
  }
}
function iris(ctx,t,a,b,x,y,from,to,ring){
  const k=H.tw(t,a,b,'in'); from(ctx,t); if(k<=0) return;
  const r=k*2300; ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.clip(); to(ctx,t); ctx.restore();
  if(ring){ctx.strokeStyle=ring; ctx.lineWidth=26; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.stroke();}
}
const S=n=>window[n]||((ctx,t)=>{ctx.fillStyle='#333';ctx.fillRect(0,0,1920,1080);txt(ctx,n+' '+t.toFixed(2),960,540,80,'#fff')});
function frameDraw(ctx,t){
  if(t<9.67){ S('sceneA')(ctx,t); if(t>9.3) wipe(ctx,t,9.67,['#7B5CFF','#2B1E7A','#120F3E']); return; }
  if(t<9.98){ S('sceneB')(ctx,t); wipe(ctx,t,9.67,['#7B5CFF','#2B1E7A','#120F3E']); return; }
  if(t<12.9){ S('sceneB')(ctx,t); return; }
  if(t<13.4){ iris(ctx,t,12.9,13.4,1500,250,S('sceneB'),S('sceneD')); return; }
  if(t<23.99){ S('sceneD')(ctx,t); return; }
  if(t<27.94){ S('sceneE')(ctx,t); if(t>27.55) wipe(ctx,t,27.94,['#FF7A2F','#3A1F8F','#141045']); return; }
  if(t<28.3){ S('sceneF')(ctx,t); wipe(ctx,t,27.94,['#FF7A2F','#3A1F8F','#141045']); return; }
  if(t<38.25){ S('sceneF')(ctx,t); return; }
  if(t<38.8){ const m=window.F_MARK||{x:960,y:540}; iris(ctx,t,38.25,38.8,m.x,m.y,S('sceneF'),S('sceneG'),'#FF2E4D'); return; }
  if(t<42.84){ S('sceneG')(ctx,t); if(t>42.45) wipe(ctx,t,42.84,['#FFD24A','#8A6BFF','#2D2660']); return; }
  if(t<44.91){ S('sceneQ')(ctx,t); if(t<43.2) wipe(ctx,t,42.84,['#FFD24A','#8A6BFF','#2D2660']); return; }
  if(t<49.73){ S('sceneI')(ctx,t); if(t>49.35) wipe(ctx,t,49.73,['#FF4D6D','#6A2A8A','#2A1446']); return; }
  if(t<51.53){ S('sceneJ')(ctx,t); if(t<50.1) wipe(ctx,t,49.73,['#FF4D6D','#6A2A8A','#2A1446']); return; }
  S('sceneK')(ctx,t);
}
window.STYLE={
  name:'Premium Flat Vector',
  fonts:['900 100px "Outfit"','800 100px "Outfit"','600 100px "Outfit"'],
  async setup(H){
    const c=H.canvas(512,512),g=c.getContext('2d'),im=g.createImageData(512,512),r=H.rng(9);
    for(let i=0;i<im.data.length;i+=4){const v=r()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(r()*22)}
    g.putImageData(im,0,0); GRAIN=c; window.prepCity&&window.prepCity();
  },
  draw(ctx,t,H){
    frameDraw(ctx,t);
    // vignette + grain
    const v=ctx.createRadialGradient(960,540,500,960,540,1250); v.addColorStop(0,'rgba(10,0,40,0)'); v.addColorStop(1,'rgba(10,0,40,.32)'); ctx.fillStyle=v; ctx.fillRect(0,0,1920,1080);
    if(GRAIN&&!window.NOGRAIN){ctx.save();const f=Math.floor(t*30);const ox=-Math.floor(H.hash(f)*512),oy=-Math.floor(H.hash(f+.5)*512);for(let x=ox;x<1920;x+=512)for(let y=oy;y<1080;y+=512)ctx.drawImage(GRAIN,x,y);ctx.restore();}
  },
  thumb(ctx,H){ (window.thumbDraw||((c)=>{c.fillStyle='#222';c.fillRect(0,0,1920,1080)}))(ctx,H); },
  sfx:[[1.75,'pop'],[3.4,'swish'],[4.76,'impact'],[5.62,'whoosh'],[7.19,'pop'],[8.4,'swish'],[8.84,'boing'],[9.4,'whoosh'],[10.22,'click'],[11.6,'tick'],[12.18,'swish'],[12.95,'chime'],
[13.74,'tick'],[14.41,'tick'],[15.09,'ding'],[15.84,'buzz'],[16.45,'pop'],[17.72,'click'],[18.22,'click'],[19.04,'whoosh'],[20.38,'slidedown'],[22.41,'thud'],[23.99,'paper'],[24.98,'pop'],[25.6,'slidedown'],
[26.41,'whoosh'],[26.89,'pop'],[27.6,'swish'],[29.17,'click'],[30.16,'riser'],[31.57,'ding'],[32.15,'whoosh'],[34.6,'scratch'],[35.33,'thud'],[37.14,'impact'],[37.68,'thud'],[38.25,'whoosh'],
[39.8,'swish'],[41.15,'paper'],[41.47,'paper'],[41.85,'paper'],[42.5,'whoosh'],[42.99,'pop'],[43.91,'boing'],[45.49,'typekey'],[46.01,'ding'],[46.99,'slidedown'],[48.55,'ding'],[49.4,'whoosh'],
[50.89,'impact'],[51.14,'swish'],[51.4,'pop'],[52.49,'chime'],[53.95,'whoosh'],[55.18,'swish'],[56.97,'buzz'],[59.16,'thud'],[59.92,'chime'],[62.4,'riser'],[63.32,'impact']],
};
