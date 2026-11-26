// Single-stroke vector font for the oscilloscope beam (hand-defined, Hershey-like).
// Glyph grid: cap height 6, baseline 0, y up. Strokes separated by '|'.
// Tokens: "x,y" = point, "(cx,cy,rx,ry,a0,a1)" = arc points from a0 to a1 degrees (y up, ccw positive).
(function(){
  const G = {
    'A':"0,0 2,6 4,0|0.7,2.1 3.3,2.1",
    'B':"0,3 2.7,3 (2.7,1.5,1.45,1.5,90,-90) 0,0 0,6 2.5,6 (2.5,4.5,1.3,1.5,90,-90) 0,3",
    'C':"(2.2,3,2.1,3,40,320)",
    'D':"0,0 0,6 1.4,6 (1.4,3,2.6,3,90,-90) 0,0",
    'E':"4,6 0,6 0,0 4,0|0,3 3,3",
    'F':"4,6 0,6 0,0|0,3 3,3",
    'G':"(2.2,3,2.1,3,40,360) 2.6,3",
    'H':"0,0 0,6|4,0 4,6|0,3 4,3",
    'I':"1.5,0 1.5,6|0.2,6 2.8,6|0.2,0 2.8,0",
    'J':"3.6,6 3.6,1.6 (2,1.6,1.6,1.6,0,-180)",
    'K':"0,0 0,6|4,6 0,1.9|1.4,3.2 4,0",
    'L':"0,6 0,0 4,0",
    'M':"0,0 0,6 2.25,2.2 4.5,6 4.5,0",
    'N':"0,0 0,6 4,0 4,6",
    'O':"(2.2,3,2.2,3,90,450)",
    'P':"0,0 0,6 2.6,6 (2.6,4.5,1.4,1.5,90,-90) 0,3",
    'Q':"(2.2,3,2.2,3,90,450)|2.8,1.2 4.6,-0.6",
    'R':"0,0 0,6 2.6,6 (2.6,4.5,1.4,1.5,90,-90) 0,3|2.2,3 4,0",
    'S':"(2,4.5,1.8,1.5,25,270) (2,1.5,1.95,1.5,90,-155)",
    'T':"0,6 4.4,6|2.2,6 2.2,0",
    'U':"0,6 0,2 (2,2,2,2,180,360) 4,6",
    'V':"0,6 2.1,0 4.2,6",
    'W':"0,6 1.2,0 2.5,4.4 3.8,0 5,6",
    'X':"0,0 4,6|0,6 4,0",
    'Y':"0,6 2.1,3 4.2,6|2.1,3 2.1,0",
    'Z':"0,6 4,6 0,0 4,0",
    '0':"(2,3,2,3,90,450)",
    '1':"0.6,4.6 2,6 2,0|0.6,0 3.4,0",
    '2':"(2,4.2,1.9,1.8,160,-25) 0,0 4,0",
    '3':"(2,4.55,1.75,1.45,150,-90) (2,1.55,2,1.55,90,-150)",
    '4':"3,0 3,6 0,1.8 4.2,1.8",
    '5':"3.8,6 0.6,6 0.35,3.3 (2,1.95,2,1.95,128,-150)",
    '6':"3.4,6 0.9,3.2|(2.1,1.95,1.95,1.95,0,360)",
    '7':"0,6 4,6 1.4,0",
    '8':"(2,4.55,1.65,1.45,0,360)|(2,1.55,2,1.55,0,360)",
    '9':"(2,4.05,1.95,1.95,0,360)|3.9,3.4 1.4,0",
    ':':"(0.5,1.1,0.32,0.32,0,360)|(0.5,4.1,0.32,0.32,0,360)",
    ',':"0.6,0.3 0,-1.2",
    '.':"0.5,0 0.5,0.06",
    '+':"0,3 4,3|2,1 2,5",
    '-':"0.3,3 3,3",
    "'":"0.5,6 0.5,4.4",
    '/':"0,-0.4 3.4,6.4",
    '?':"(2,4.4,1.9,1.6,160,-70) 2.1,2 2.1,1.6|2.1,0 2.1,0.06",
    '!':"0.6,6 0.6,1.8|0.6,0 0.6,0.06",
    '1x':"",
  };
  function parse(src){
    const strokes=[];
    for(const part of src.split('|')){
      const pts=[]; const re=/\(([^)]*)\)|(-?[\d.]+),(-?[\d.]+)/g; let m;
      while((m=re.exec(part))){
        if(m[1]){ const [cx,cy,rx,ry,a0,a1]=m[1].split(',').map(Number); const n=Math.max(6,Math.round(Math.abs(a1-a0)/12));
          for(let i=0;i<=n;i++){ const a=(a0+(a1-a0)*i/n)*Math.PI/180; pts.push([cx+rx*Math.cos(a), cy+ry*Math.sin(a)]); } }
        else pts.push([+m[2],+m[3]]);
      }
      if(pts.length) strokes.push(pts);
    }
    return strokes;
  }
  const GL={};
  for(const k in G){ if(!G[k]) continue; const s=parse(G[k]); let mx=0,mn=1e9; s.forEach(p=>p.forEach(q=>{mx=Math.max(mx,q[0]);mn=Math.min(mn,q[0]);})); GL[k]={s, w:mx}; }
  GL[' ']={s:[],w:1.6};
  const GAP=1.5;
  const VF={};
  VF.width=(str,h)=>{ const k=h/6; let w=0; for(const ch of str){ const g=GL[ch]||GL[' ']; w+=(g.w+GAP)*k; } return w-GAP*k; };
  // strokes in scope space (y up). opt: align 'c'|'l'|'r', slant, reveal 0..1 (fraction of total length), jit seed
  VF.text=(str,x,y,h,opt={})=>{
    const k=h/6, sl=opt.slant||0; const W=VF.width(str,h);
    let ox = opt.align==='l'?x: opt.align==='r'? x-W : x-W/2;
    const out=[];
    for(const ch of str){ const g=GL[ch]||GL[' '];
      for(const st of g.s){ out.push(st.map(([gx,gy])=>[ox+gx*k+gy*k*sl, y+gy*k])); }
      ox+=(g.w+GAP)*k; }
    return out;
  };
  VF.GL=GL;
  window.VF=VF;
})();
