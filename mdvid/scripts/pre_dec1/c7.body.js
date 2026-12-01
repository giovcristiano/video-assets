const ENV7={t0:36.5,fps:30,v:[0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.175, 0.599, 0.741, 0.709, 0.627, 0.411, 0.332, 0.261, 0.586, 0.846, 0.953, 0.758, 0.91, 0.521, 0.248, 0.278, 0.184, 0.091, 0.066, 0.039, 0.041, 0.081, 0.121, 0.154, 0.118, 0.112, 0.039, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.743, 0.781, 0.892, 0.968, 0.81, 0.654, 0.647, 0.53, 0.476, 0.567, 0.577, 0.625, 0.407, 0.663, 0.774, 0.581, 0.467, 0.507, 0.597, 0.585, 0.459, 0.558, 0.733, 0.6, 0.233, 0.212, 0.269, 0.578, 0.719, 0.685, 0.719, 0.48, 0.154, 0.192, 0.287, 0.535, 0.546, 0.457, 0.35, 0.232, 0.225, 0.55, 0.679, 0.608, 0.548, 0.365, 0.146, 0.359, 0.486, 0.474, 0.484, 0.484, 0.45, 0.422, 0.408, 0.375, 0.4, 0.398, 0.296, 0.124, 0.313, 0.502, 0.291, 0.237, 0.453, 0.45, 0.386, 0.112, 0.035, 0.281, 0.516, 0.547, 0.493, 0.501, 0.518, 0.478, 0.465, 0.443, 0.44, 0.424, 0.219, 0.059, 0.152, 0.164, 0.114, 0.093, 0.065, 0.041, 0.055, 0.164, 0.208, 0.182, 0.161, 0.108, 0.055, 0.013, 0.011, 0.01, 0.274, 0.513, 0.641, 0.677, 0.708, 0.532, 0.339, 0.396, 0.527, 0.181, 0.351, 0.431, 0.261, 0.278, 0.393, 0.488, 0.528, 0.403, 0.263, 0.509, 0.431, 0.321, 0.301, 0.321, 0.406, 0.428, 0.43, 0.362, 0.218, 0.116, 0.087, 0.059, 0.021, 0.018, 0.061, 0.125, 0.152, 0.128, 0.076, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.617, 0.96, 0.772, 0.502, 0.375, 0.445, 0.752, 0.669, 0.484, 0.41, 0.47, 0.382, 0.414, 0.514, 0.558, 0.363, 0.179, 0.139, 0.311, 0.488, 0.484, 0.501, 0.497, 0.464, 0.478, 0.476, 0.574, 0.579, 0.316, 0.249, 0.625, 1.0, 0.743, 0.45, 0.608, 0.502, 0.506, 0.515, 0.436, 0.417, 0.32, 0.07, 0.056, 0.039, 0.016, 0.021, 0.317, 0.298, 0.122, 0.252, 0.331, 0.32, 0.156, 0.098, 0.103, 0.088, 0.131, 0.305, 0.304, 0.211, 0.078, 0.057, 0.049, 0.292, 0.325, 0.138, 0.204, 0.197, 0.1, 0.009, 0.088, 0.162, 0.289, 0.329, 0.133, 0.375, 0.379, 0.307, 0.226, 0.106, 0.071, 0.043, 0.035, 0.019, 0.019, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]};
/* c7: beyond chat */
const s=i=>S(PAGE,i);
chapter(7,s(2).a-.3);
/* A: models that make pictures and video */
seq('A',s(3).a+1.6,{},g=>{const t2=s(2).a,t3=s(3).a;
  const groups=[['images',['nb','gi'],300],['video',['ve','om','gv'],980]];
  groups.forEach(([n,ks,x],gi)=>{const l=lab(g,n,x,250,'font:600 28px JBM,monospace;color:#f2c14e');fade(l,t2+gi*.3);
    ks.forEach((k,i)=>{const e=tile(g,k,x+i*220,310,190,{ns:.1});enter(e,t2+.1+gi*.3+i*.12,{dy:24,snd:i?null:'pop'})})});
  const ic1=mk(g,'',SV('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',60,'#9aa4b2',1.5),'position:absolute;left:300px;top:600px');fade(ic1,t2+.3);
  const ic2=mk(g,'',SV('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',60,'#9aa4b2',1.5),'position:absolute;left:980px;top:600px');fade(ic2,t2+.6);
  push(.03)});
seq('A2',s(4).a-.3,{},g=>{const t3=s(3).a;const B=BX.flow_plan;
  const bw=page(g,'flow_plan',[[t3+1.3,V(20,300,760)],[s(4).a,V(20,320,720)]]);
  hl(bw,B.nbp,W('c7',3,'Nano',-.2));hl(bw,B.veo,W('c7',3,'Veo',-.2));hl(bw,B.omni,W('c7',3,'Omni',-.2));});
/* B: Google Vids on Omni 1.2 Flash */
seq('B',s(6).a-.3,{},g=>{const t4=s(4).a,t5=s(5).a;const B=BX.vids;
  const bw=page(g,'vids',[[t4-.3,V(380,100,820)],[t5,V(380,300,720)]]);hl(bw,B.model,W('c7',4,'Omni',-.2));hl(bw,B.three,W('c7',5,'three',-.3));});
/* C: SpaceXSI's image and video models, priced per picture and per second */
seq('C',W('c7',6,'Grok Imagine Video',-.4),{},g=>{const t6=s(6).a;const B=BX.x_img;
  const bw=page(g,'x_img',[[t6-.3,V(380,120,760)],[W('c7',6,'four',0),V(380,120,760)]]);hl(bw,B.name,t6+.3);hl(bw,B.p,W('c7',6,'four cents',-.2))});
seq('C2',s(7).a-.3,{},(g,sc)=>{const B=BX.x_vid;
  const bw=page(g,'x_vid',[[sc.a,V(380,120,760)],[sc.b,V(400,130,720)]]);hl(bw,B.name,sc.a+.3);hl(bw,B.p,W('c7',6,'eight cents',-.2))});
/* D: voices: this narration is an AI voice */
seq('D',DUR,{},g=>{const t7=s(7).a,t8=s(8).a;
  const cv=document.createElement('canvas');cv.width=2800;cv.height=600;cv.style.cssText='position:absolute;left:260px;top:330px;width:1400px;height:300px';g.appendChild(cv);const x=cv.getContext('2d');
  const tag=mk(g,'mdcard','','left:660px;top:700px;width:600px;text-align:center');tag.innerHTML=`<div class="mdcS" style="margin:0 0 14px">this narration: an AI voice</div>`;img(tag,LG('elevenlabs_white.svg'),'position:static;height:30px;margin:0 auto');enter(tag,W('c7',8,'ElevenLabs',-.4),{dy:20});
  const lb=lab(g,'you are hearing it now',260,280,'font:600 22px JBM,monospace;color:#f2c14e');fade(lb,t8);
  on(t=>{x.clearRect(0,0,2800,600);const n=140;for(let i=0;i<n;i++){const tt=t-(n-1-i)/30;const k=Math.round((tt-ENV7.t0)*30);const v=k>=0&&k<ENV7.v.length?ENV7.v[k]:0;const h=Math.max(6,v*520);
      x.fillStyle=`rgba(242,193,78,${lerp(.25,1,i/n)})`;x.beginPath();x.roundRect(i*20,300-h/2,12,h,6);x.fill()}
    cv.style.opacity=eo(prog(t,t7-.2,t7+.3))});push(.03)});
finish();
