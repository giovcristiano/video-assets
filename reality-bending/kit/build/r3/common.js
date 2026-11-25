export const W=1920,H=1080,TAU=Math.PI*2;
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u;
export const EZ={o:x=>1-Math.pow(1-x,3),o5:x=>1-Math.pow(1-x,5),io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,i:x=>x*x*x,back:x=>{const k=1.70158;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2)},lin:x=>x};
export const uu=(t,s,d,e=EZ.o)=>e(cl((t-s)/d));
export function rng(s){let a=s*2654435761>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const DUR=7.4, CUE={lowest:.54,here:3.64,minus:4.42,celsius:6.3};
// temperature readout that lands exactly on -89.2 as the narrator finishes the number
export const tempAt=t=>lerp(-20,-89.2,uu(t,.6,5.2,EZ.io));
export const fmtT=v=>'\u2212'+Math.abs(v).toFixed(1);
export function stage(sc){const cv=document.getElementById('out');cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);const c=cv.getContext('2d');return{cv,c,sc}}
export async function fonts(list){await Promise.all(list.map(f=>document.fonts.load(`700 40px "${f}"`)))}
export function expose(st,draw){window.frame=(i,q=.97)=>{st.c.setTransform(st.sc,0,0,st.sc,0,0);st.c.globalAlpha=1;st.c.globalCompositeOperation='source-over';st.c.filter='none';draw(i/30,i);return st.cv.toDataURL('image/jpeg',q)};window.ready=true}
export function txt(c,s,x,y,o={}){if(window.TXTC&&c!==window.TXTC){const tc=window.TXTC;tc.save();{const m=c.getTransform(),k=window.TXTSC||1;tc.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k,m.f*k)}tc.globalAlpha=c.globalAlpha;const r=txt(tc,s,x,y,o);tc.restore();return r}const{size=40,font='Nunito',w=700,col='#fff',align='center',sp=0,a=1,glow=0,glowCol,sh,stroke}=o;if(a<=.003)return 0;c.save();c.globalAlpha*=a;c.font=`${w} ${size}px "${font}"`;c.letterSpacing=sp+'px';c.textAlign=align;c.textBaseline='alphabetic';if(sh){c.shadowColor=sh[2];c.shadowOffsetX=sh[0];c.shadowOffsetY=sh[1];c.shadowBlur=sh[3]||0}if(glow){c.shadowColor=glowCol||col;c.shadowBlur=glow}if(stroke){c.lineJoin='round';c.strokeStyle=stroke[0];c.lineWidth=stroke[1];c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y);const m=c.measureText(s).width;c.restore();return m}
