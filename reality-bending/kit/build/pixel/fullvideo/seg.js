const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const LTL=eval('('+src.slice(src.indexOf('{'),src.lastIndexOf('}')+1)+')');
const out=[];const kinds={};
for(const it of LTL.items){kinds[it.kind]=(kinds[it.kind]||0)+1;
 if(it.kind!=='scene'){out.push({kind:it.kind,ch:it.ch,t0:it.t0,dur:it.dur,id:it.id});continue;}
 // sentences
 const W=it.words.map(w=>({...w,a:it.t0+w.t0,b:it.t0+w.t1}));let sents=[],cur=[];
 for(const w of W){cur.push(w);if(/[.?!]["”']?$/.test(w.d)){sents.push(cur);cur=[];}} if(cur.length)sents.push(cur);
 let sc=[];let start=null;
 for(const s of sents){if(!sc.length)start=s[0].a;sc.push(...s);const len=s[s.length-1].b-start;
  if(len>=7.5){out.push({kind:'scene',ch:it.ch,para:it.para,t0:+start.toFixed(2),t1:+sc[sc.length-1].b.toFixed(2),text:sc.map(w=>w.d).join(' ')});sc=[];}}
 if(sc.length){const prev=out[out.length-1];const len=sc[sc.length-1].b-start;
  if(len<4&&prev&&prev.kind==='scene'&&prev.para===it.para){prev.t1=+sc[sc.length-1].b.toFixed(2);prev.text+=' '+sc.map(w=>w.d).join(' ');}
  else out.push({kind:'scene',ch:it.ch,para:it.para,t0:+start.toFixed(2),t1:+sc[sc.length-1].b.toFixed(2),text:sc.map(w=>w.d).join(' ')});}
}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
const s=out.filter(o=>o.kind==='scene');const d=s.map(o=>o.t1-o.t0);
console.log(kinds,'scenes',s.length,'avg',(d.reduce((a,b)=>a+b)/d.length).toFixed(1),'max',Math.max(...d).toFixed(1),'min',Math.min(...d).toFixed(1));
console.log([...new Set(out.map(o=>o.ch))].join(' '));
