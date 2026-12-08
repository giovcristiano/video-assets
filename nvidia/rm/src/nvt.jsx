// The board: one data-driven scene. Everything on screen is an element with a place and a cue (see h1/build.py, B(...)).
// Times are a number (seconds into the scene), a cue name, or [cue name, offset].
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {NV, T, Mono, abs, fadeUp, fadeIn, Stage, Cam3, Shot, Num, Cal, Avatar, Term, Hud, Ladder, Rule, WorldMap, MP} from './nvkit.jsx';
import SHOTS from './shots.json';
import {Mesh3D, Card3D, Chip3D, Racks3D} from './nv3d.jsx';
import {Photo, Smi, Net, Tiles, Limit, Letter, Booth, Ring, HudNum, Phone} from './nvx.jsx';
import {KIND_Y, Logo} from './nvy.jsx';
import {KIND_Z} from './nvz.jsx';
import {ED, EdChapter} from './ed.jsx';

const COL = {green: NV.green, red: NV.red, dim: NV.dim, sub: NV.sub, text: NV.text, amber: NV.amber, blue: NV.blue, line: NV.line, panel: NV.panel2};
const col = (v, d) => v ? (COL[v] || v) : d;
export const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
// "plain [[accent]] plain" -> the accent in green
const rich = (s, ac = NV.green) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const PAPER = '#efe9d6';

const Rows = ({t, c, e}) => { const s = e.s || 34; const at = A(c, e.at);
  return <div style={{width: e.w || 760, background: NV.panel, border: `1px solid ${NV.line}`, borderRadius: 12, boxShadow: '0 40px 100px rgba(0,0,0,.6)', overflow: 'hidden', ...fadeUp(t, at)}}>
    {e.title && <div style={{padding: `${s * .5}px ${s * .8}px`, background: NV.panel2, borderBottom: `1px solid ${NV.line}`, display: 'flex', justifyContent: 'space-between'}}><Mono s={s * .6} c={NV.dim} w={600} ls={1.5}>{e.title}</Mono>{e.tag && <Mono s={s * .6} c={NV.green} w={700}>{e.tag}</Mono>}</div>}
    {e.rows.map((r, i) => { const ra = r.at != null ? A(c, r.at) : at + .15 + i * .12; const k = eo5(seg(t, ra, ra + .35));
      return <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 30, padding: `${s * .46}px ${s * .8}px`, borderTop: i ? `1px solid ${NV.line}` : 'none', opacity: k, transform: `translateX(${(1 - k) * 18}px)`}}>
        <T s={s * .8} c={NV.sub} w={500}>{r.k}</T><T s={s} w={700} c={r.hi ? NV.green : col(r.c, NV.text)} style={{textAlign: 'right', fontFeatureSettings: '"tnum" 1'}}>{rich(r.v)}</T></div>; })}</div>; };

const Tickets = ({t, c, e}) => { const w = e.w || 1500; const n = e.items.length; const tw = e.tw || Math.min(380, (w - 60) / n - 30);
  return <div style={{width: w, position: 'relative', height: (e.th || 300) + 60}}>
    <div style={{position: 'absolute', left: 0, top: 18, width: w, height: 10, borderRadius: 5, background: 'linear-gradient(#8a8f86, #4a4f47)', boxShadow: '0 6px 18px rgba(0,0,0,.6)', ...fadeIn(t, A(c, e.at), .3)}}/>
    {e.items.map((it, i) => { const a = A(c, it.at); if (t < a) return null; const k = eo5(seg(t, a, a + .45)); const rot = (rnd(i + (e.seed || 1)) - .5) * 5; const x = (w - n * (tw + 30) + 30) / 2 + i * (tw + 30);
      return <div key={i} style={{position: 'absolute', left: x, top: 22, width: tw, minHeight: e.th || 260, background: PAPER, borderRadius: '2px 2px 6px 6px', padding: '34px 26px 26px', boxShadow: '0 30px 60px rgba(0,0,0,.55)', transformOrigin: '50% 0%', transform: `translateY(${(1 - k) * -40}px) rotate(${rot * (1 + (1 - k) * 3)}deg)`, opacity: clamp(k * 2)}}>
        <div style={{position: 'absolute', left: tw / 2 - 26, top: -10, width: 52, height: 22, borderRadius: 4, background: '#2a2d29'}}/>
        {it.no && <div style={{fontFamily: 'JBMono', fontSize: 20, color: '#8a8272', marginBottom: 8}}>{it.no}</div>}
        <div style={{fontFamily: 'JBMono', fontWeight: 700, fontSize: e.s || 34, color: '#16150f', lineHeight: 1.2}}>{it.t}</div>
        {it.sub && <div style={{fontFamily: 'JBMono', fontSize: (e.s || 34) * .62, color: '#5c5648', marginTop: 12, lineHeight: 1.3, whiteSpace: 'pre-wrap'}}>{it.sub}</div>}
      </div>; })}</div>; };

// a wafer of dies: n of them light up, then all but `keep` go dark
const Wafer = ({t, c, e}) => { const size = e.size || 640, g = e.grid || 11, cell = size / g; const at = A(c, e.at), dur = e.dur || 1.6, kill = e.killAt != null ? A(c, e.killAt) : 1e9; const dies = [];
  for (let y = 0; y < g; y++) for (let x = 0; x < g; x++) { const dx = (x + .5) / g - .5, dy = (y + .5) / g - .5; if (Math.hypot(dx, dy) < .47) dies.push([x, y]); }
  const order = dies.map((d, i) => [rnd(i * 7 + 3), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const lit = new Map(order.slice(0, e.n).map((di, j) => [di, j])); const keep = (e.keep || []).map(j => order[j]);
  return <div style={{width: size, height: size, position: 'relative', ...fadeIn(t, at - .3, .4)}}>
    <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#0e100e', border: `2px solid ${NV.line}`, boxShadow: '0 40px 120px rgba(0,0,0,.7)'}}/>
    {dies.map(([x, y], i) => { const j = lit.get(i); const on = j != null ? eo(seg(t, at + j / e.n * dur, at + j / e.n * dur + .25)) : 0; const kept = keep.includes(i); const kk = kept ? 0 : eo(seg(t, kill + rnd(i) * .7, kill + rnd(i) * .7 + .3)); const ki = keep.indexOf(i);
      const bg = kept && t >= kill ? (ki === 0 ? NV.green : '#e9ece4') : hexA('#dfe3d8', .1 + .62 * on * (1 - kk * .93));
      return <div key={i} style={{position: 'absolute', left: x * cell + 3, top: y * cell + 3, width: cell - 6, height: cell - 6, borderRadius: 3, background: bg, border: `1px solid ${hexA('#ffffff', .07)}`}}/>; })}
  </div>; };

// one boss, n direct reports
const Org = ({t, c, e}) => { const w = e.w || 1300, n = e.n, per = e.per || Math.ceil(n / (e.lines || 2)); const at = A(c, e.at); const d = e.d || 44; const gap = (w - per * d) / (per - 1);
  return <div style={{width: w, position: 'relative', height: 150 + Math.ceil(n / per) * (d + 26)}}>
    <div style={{position: 'absolute', left: w / 2 - 45, top: 0, width: 90, height: 90, borderRadius: '50%', border: `3px solid ${NV.green}`, background: NV.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fadeIn(t, at - .2)}}><T s={32} w={800}>{e.ini || 'CEO'}</T></div>
    <div style={{position: 'absolute', left: w / 2 - 1, top: 90, width: 2, height: 36 * eo(seg(t, at, at + .3)), background: NV.line}}/>
    <div style={{position: 'absolute', left: (w - w * eo(seg(t, at + .2, at + .7))) / 2, top: 126, width: w * eo(seg(t, at + .2, at + .7)), height: 2, background: NV.line}}/>
    {Array.from({length: n}, (_, i) => { const r = Math.floor(i / per), q = i % per; const a = at + .5 + i * ((e.dur || 1.6) / n); const k = eo5(seg(t, a, a + .3));
      return <div key={i} style={{position: 'absolute', left: q * (d + gap), top: 150 + r * (d + 26), width: d, height: d, borderRadius: '50%', background: i < (e.hi || 0) ? NV.green : '#3a3f37', opacity: k, transform: `scale(${lerp(.4, 1, k)})`}}/>; })}
  </div>; };

// boxes and arrows (who pays whom)
const Flow = ({t, c, e}) => { const N = Object.fromEntries(e.nodes.map(n => [n.id, n])); const bw = e.bw || 330, bh = e.bh || 130;
  return <div style={{width: 1920, height: 1080, position: 'absolute', left: 0, top: 0}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><defs>{['green', 'red', 'sub'].map(k => <marker key={k} id={`ah_${k}`} markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill={COL[k]}/></marker>)}</defs>
      {e.arrows.map((a, i) => { const at = A(c, a.at); if (t < at) return null; const k = eo(seg(t, at, at + (a.d || .7))); const p = N[a.a], q = N[a.b]; const x0 = p.x + bw / 2, y0 = p.y + bh / 2, x1 = q.x + bw / 2, y1 = q.y + bh / 2; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); const ux = dx / L, uy = dy / L;
        const pad = Math.min(Math.abs(bw / 2 / (ux || 1e-6)), Math.abs(bh / 2 / (uy || 1e-6))) + 14; const sx = x0 + ux * pad, sy = y0 + uy * pad, ex = x1 - ux * pad, ey = y1 - uy * pad; const b = a.bend || 0; const mx = (sx + ex) / 2 - uy * b, my = (sy + ey) / 2 + ux * b; const cn = a.c || 'green';
        return <g key={i}><path d={`M${sx},${sy} Q${mx},${my} ${ex},${ey}`} fill="none" stroke={COL[cn]} strokeWidth={5} pathLength={1} strokeDasharray={`${k} 1`} markerEnd={k > .97 ? `url(#ah_${cn})` : undefined} strokeLinecap="round"/>
          {a.pulse && k >= 1 && [0, 1, 2].map(j => { const u = ((t - at) * (a.pv || .55) + j / 3) % 1; const px = (1 - u) * (1 - u) * sx + 2 * (1 - u) * u * mx + u * u * ex, py = (1 - u) * (1 - u) * sy + 2 * (1 - u) * u * my + u * u * ey;
            return <g key={j} opacity={Math.sin(u * Math.PI)}><circle cx={px} cy={py} r={17} fill={NV.bg} stroke={COL[cn]} strokeWidth={3}/><text x={px} y={py + 8} textAnchor="middle" fontFamily="Archivo" fontWeight={800} fontSize={22} fill={COL[cn]}>$</text></g>; })}</g>; })}</svg>
    {e.arrows.map((a, i) => { if (!a.label) return null; const at = A(c, a.at); const p = N[a.a], q = N[a.b]; const b = a.bend || 0; const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1; const mx = (p.x + q.x) / 2 + bw / 2 + dy / L * b * .62, my = (p.y + q.y) / 2 + bh / 2 - dx / L * b * .62;
      return <div key={i} style={{position: 'absolute', left: mx - 200 + (a.lx || 0), top: my - 22 + (a.ly || 0), width: 400, textAlign: 'center', ...fadeIn(t, at + .35)}}><span style={{background: NV.bg, padding: '4px 12px', fontFamily: 'Archivo', fontWeight: 700, fontSize: a.s || 30, color: col(a.c, NV.green)}}>{a.label}</span></div>; })}
    {e.nodes.map((n, i) => { const at = A(c, n.at); if (t < at) return null; const k = eo5(seg(t, at, at + .4));
      return <div key={i} style={{position: 'absolute', left: n.x, top: n.y, width: bw, height: bh, borderRadius: 14, background: NV.panel, border: `2px solid ${col(n.c, NV.line)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: k, transform: `scale(${lerp(.92, 1, k)})`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        {n.logo ? <Logo name={n.logo} h={n.lh || bh * .58} shadow={false}/> : <T s={n.s || 40} w={750} st={104}>{n.label}</T>}{n.sub && <T s={24} c={NV.dim} style={{marginTop: 8}}>{n.sub}</T>}</div>; })}
  </div>; };

// a kitchen of cooks: 'one' = a single cook works through the orders, 'all' = every cook fires at once
const Grid = ({t, c, e}) => { const cols = e.cols || 20, rows = e.rows || 8, cell = e.cell || 34; const at = A(c, e.at); const n = cols * rows; const sp = e.speed || 7;
  return <div style={{width: cols * cell, height: rows * cell, position: 'relative', ...fadeIn(t, at - .2, .3)}}>{Array.from({length: n}, (_, i) => { let on = 0;
    if (e.mode === 'one') { const pos = (t - at) * sp; on = t >= at ? clamp(1 - Math.abs(pos - i) * .9) + (i < pos - 1 ? .28 : 0) : 0; }
    else { const ph = ((t - at) * 1.1) % 1; on = t >= at ? .3 + .7 * Math.pow(1 - ph, 2) : 0; }
    return <div key={i} style={{position: 'absolute', left: (i % cols) * cell + 3, top: Math.floor(i / cols) * cell + 3, width: cell - 6, height: cell - 6, borderRadius: e.round ? '50%' : 4, background: on > 0 ? hexA(NV.green, clamp(on)) : '#1c1f1c', border: '1px solid #262a26'}}/>; })}</div>; };

const Quote = ({t, c, e}) => { const at = A(c, e.at); const s = e.s || 62; if (t < at) return null;
  return <div style={{width: e.w || 1300, display: 'flex', gap: 34, ...fadeUp(t, at, .5)}}><div style={{width: 8, background: e.para ? NV.dim : NV.green, borderRadius: 4, flexShrink: 0}}/>
    <div><T s={s} w={600} lh={1.22} st={100}>{e.para ? rich(e.text) : <>“{rich(e.text)}”</>}</T>
      <div style={{marginTop: s * .5, display: 'flex', gap: 18, alignItems: 'center', ...fadeIn(t, at + .4)}}>
        {e.photo && <div style={{width: s * 1.3, height: s * 1.3, borderRadius: '50%', overflow: 'hidden', border: `3px solid ${NV.green}`, flexShrink: 0}}><Img src={staticFile(`a/photos/${e.photo}.jpg`)} style={{width: s * 1.3, height: s * 1.3, objectFit: 'cover', objectPosition: '50% 30%'}}/></div>}
        <T s={s * .5} c={NV.sub} w={600}>{e.who}</T>{e.where && <T s={s * .42} c={NV.dim}>· {e.where}</T>}{e.para && <Mono s={s * .34} c={NV.dim} style={{border: `1px solid ${NV.line}`, padding: '3px 10px', borderRadius: 6}}>paraphrased</Mono>}</div></div></div>; };

// a line that draws itself. pts: [[x, v], ...] in data units. head: {pre, unit, dec} puts the running value at the tip
const Chart = ({t, c, e}) => { const w = e.w || 1200, h = e.h || 460; const at = A(c, e.at); const k = eo(seg(t, at, at + (e.dur || 1.8))); const xs = e.pts.map(p => p[0]), vs = e.pts.map(p => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), v0 = e.min ?? Math.min(...vs), v1 = e.max ?? Math.max(...vs);
  const X = x => (x - x0) / (x1 - x0) * w, Y = v => h - (v - v0) / (v1 - v0) * h; const d = e.pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '); const cc = col(e.c, NV.green); const id = `cl${Math.round(w + h + e.pts.length * 7 + (e.x || 0))}`;
  const hx = x0 + (x1 - x0) * k; let hv = vs[0]; for (let i = 0; i < e.pts.length - 1; i++) if (hx >= e.pts[i][0]) hv = lerp(e.pts[i][1], e.pts[i + 1][1], clamp((hx - e.pts[i][0]) / Math.max(1e-6, e.pts[i + 1][0] - e.pts[i][0])));
  return <div style={{width: w, height: h, position: 'relative', ...fadeIn(t, at - .2, .3)}}>
    <svg width={w} height={h} style={{overflow: 'visible'}}><defs><clipPath id={id}><rect x={-10} y={-40} width={w * k + 10} height={h + 80}/></clipPath><linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cc} stopOpacity=".3"/><stop offset="1" stopColor={cc} stopOpacity="0"/></linearGradient></defs>
      <line x1={0} y1={h} x2={w} y2={h} stroke={NV.line} strokeWidth={2}/>
      <g clipPath={`url(#${id})`}>{e.area && <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#${id}g)`}/>}<path d={d} fill="none" stroke={cc} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"/></g>
      {e.head && t >= at && <circle cx={X(hx)} cy={Y(hv)} r={10} fill={cc}/>}</svg>
    {e.head && t >= at && <div style={{position: 'absolute', left: X(hx) + (e.head.dx ?? 20), top: Y(hv) + (e.head.dy ?? -70)}}><T s={e.head.s || 50} w={800} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 2px 20px #000'}}>{e.head.pre ?? '$'}{e.head.dec ? hv.toFixed(e.head.dec) : Math.round(hv)}<span style={{color: cc}}>{e.head.unit ?? 'B'}</span></T></div>}
    {(e.marks || []).map((m, i) => { const p = e.pts[m.i]; const ma = m.at != null ? A(c, m.at) : at + (X(p[0]) / w) * (e.dur || 1.8);
      return <div key={i} style={{position: 'absolute', left: X(p[0]) + (m.dx ?? -150), top: Y(p[1]) + (m.dy ?? -78), width: 300, textAlign: 'center', ...fadeIn(t, ma)}}><T s={m.s || 34} w={750} c={col(m.c, NV.text)}>{rich(m.label)}</T>{m.sub && <T s={22} c={NV.dim}>{m.sub}</T>}</div>; })}
  </div>; };

const Bars = ({t, c, e}) => { const w = e.w || 1300, h = e.h || 56, lw = e.lw || 360; const max = e.max || Math.max(...e.items.map(i => i.v));
  return <div style={{width: w}}>{e.items.map((it, i) => { const at = A(c, it.at); const k = eo5(seg(t, at, at + .7));
    return <div key={i} style={{display: 'flex', alignItems: 'center', marginTop: i ? (e.gap ?? 26) : 0, opacity: t < at ? 0 : 1}}>
      <div style={{width: lw}}><T s={h * .58} w={600} c={NV.sub}>{it.label}</T>{it.sub && <T s={h * .36} c={NV.dim}>{it.sub}</T>}</div>
      <div style={{flex: 1, height: h, position: 'relative'}}><div style={{width: `${it.v / max * 100 * k}%`, height: h, background: col(it.c, '#3a3f37'), borderRadius: '0 6px 6px 0', minWidth: 3}}/></div>
      <div style={{width: e.vw || 240, textAlign: 'right', ...fadeIn(t, at + .3)}}><T s={h * .8} w={800} style={{fontFeatureSettings: '"tnum" 1'}}>{rich(it.val)}</T></div></div>; })}</div>; };

// a flat shape drawn from points in the unit square (a triangle, a four-sided patch)
const Poly = ({t, c, e}) => { const w = e.w || 400, h = e.h || 400; const at = A(c, e.at); const k = eo(seg(t, at, at + .7)); const d = e.pts.map((p, i) => `${i ? 'L' : 'M'}${p[0] * w},${p[1] * h}`).join(' ') + ' Z'; const cc = col(e.c, NV.green);
  return <svg width={w} height={h} style={{overflow: 'visible', opacity: t < at ? 0 : 1}}><path d={d} fill={hexA(cc.startsWith('#') ? cc : NV.green, .12 * k)} stroke={cc} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`}/>
    {k > .9 && e.pts.map((p, i) => <circle key={i} cx={p[0] * w} cy={p[1] * h} r={9} fill={cc}/>)}</svg>; };
// a crowd of dots; from killAt only `keep` of them stay lit
const People = ({t, c, e}) => { const n = e.n, per = e.per || 20, d = e.d || 34, g = e.g || 14; const at = A(c, e.at), kill = e.killAt != null ? A(c, e.killAt) : 1e9;
  return <div style={{width: per * (d + g), height: Math.ceil(n / per) * (d + g), position: 'relative'}}>{Array.from({length: n}, (_, i) => { const a = at + i * ((e.dur || .8) / n); const k = eo5(seg(t, a, a + .25)); const gone = i >= e.keep ? eo(seg(t, kill + (i - e.keep) * (.9 / (n - e.keep)), kill + (i - e.keep) * (.9 / (n - e.keep)) + .3)) : 0;
    return <div key={i} style={{position: 'absolute', left: (i % per) * (d + g), top: Math.floor(i / per) * (d + g), width: d, height: d, borderRadius: '50%', background: i < e.keep ? (t >= kill ? NV.green : '#cfd4c8') : hexA('#cfd4c8', 1 - gone * .88), opacity: k}}/>; })}</div>; };
// a line of dated events
const Timeline = ({t, c, e}) => { const w = e.w || 1500, n = e.items.length; const at = A(c, e.at); const k = eo(seg(t, at, at + .8));
  return <div style={{width: w, height: 340, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: 102, width: w * k, height: 4, background: NV.line}}/>
    {e.items.map((it, i) => { const a = A(c, it.at); if (t < a) return null; const kk = eo5(seg(t, a, a + .4)); const x = (i + .5) / n * w;
      return <div key={i} style={{position: 'absolute', left: x - 200, top: 0, width: 400, textAlign: 'center', opacity: kk}}>
        <T s={60} w={800} c={it.hi ? NV.green : NV.text} style={{fontFeatureSettings: '"tnum" 1'}}>{it.y}</T>
        <div style={{width: 24, height: 24, borderRadius: '50%', background: it.hi ? NV.green : '#cfd4c8', margin: '20px auto 0', transform: `scale(${lerp(.3, 1, kk)})`}}/>
        <T s={42} w={700} style={{marginTop: 26}}>{it.label}</T>{it.sub && <T s={28} c={NV.sub} style={{marginTop: 8}}>{it.sub}</T>}</div>; })}</div>; };

const KIND = {
  shot: ({t, c, e}) => { const [iw, ih, dk] = SHOTS[e.src] || [1568, 300, 0]; return <Shot dark={!!dk} src={e.src} iw={iw} ih={ih} w={e.w || 1500} crop={e.crop} top={e.top} t={t} at={A(c, e.at, -1)} cap={e.cap} hl={(e.hl || []).map(h => ({x: h.b[0], y: h.b[1], w: h.b[2], h: h.b[3], at: A(c, h.at), d: h.d}))}/>; },
  num: ({t, c, e}) => { const at = A(c, e.at); return <Num t={t} at={at} land={at + (e.dur ?? 1.3)} from={e.from ?? 0} to={e.to} dec={e.dec || 0} pre={e.pre ?? '$'} unit={e.unit ?? 'B'} s={e.s || 300} uc={col(e.uc, NV.green)} c={col(e.c, NV.text)} sep={e.sep !== false}/>; },
  t: ({t, c, e}) => <div style={{width: e.w, textAlign: e.align || (e.cx ? 'center' : 'left'), ...fadeUp(t, A(c, e.at), .45, e.dy ?? 18)}}><T s={e.s || 40} w={e.wt || 600} c={col(e.c, NV.text)} up={e.up} st={e.st || 100} lh={e.lh || 1.2} it={e.it}>{rich(e.text)}</T></div>,
  m: ({t, c, e}) => <div style={{width: e.w, textAlign: e.align || (e.cx ? 'center' : 'left'), ...fadeIn(t, A(c, e.at), .3)}}><Mono s={e.s || 30} w={e.wt || 500} c={col(e.c, NV.dim)} ls={e.ls ?? 1} style={{whiteSpace: 'pre-wrap'}}>{rich(e.text)}</Mono></div>,
  avatar: ({t, c, e}) => <div style={{width: e.w, display: 'flex', justifyContent: 'center'}}><Avatar t={t} at={A(c, e.at)} ini={e.ini} name={e.name} role={e.role} size={e.size || 200} row={e.row} c={col(e.c, NV.green)} photo={e.photo} pos={e.pos}/></div>,
  bar: ({t, c, e}) => { const at = A(c, e.at); const k = lerp(e.from ?? 0, e.to ?? 1, eo(seg(t, at, at + (e.dur || 1)))); return <div style={{width: e.w, height: e.h || 12, background: NV.panel2, borderRadius: (e.h || 12) / 2, ...fadeIn(t, at - .2, .2)}}><div style={{width: `${k * 100}%`, height: e.h || 12, background: col(e.c, NV.green), borderRadius: (e.h || 12) / 2}}/></div>; },
  rule: ({t, c, e}) => <Rule t={t} at={A(c, e.at)} w={e.w} h={e.h || 6} c={col(e.c, NV.green)}/>,
  cal: ({t, c, e}) => <Cal t={t} title={e.title} days={e.days} first={e.first} w={e.w || 760} at={A(c, e.at, -1)} hop={(e.hop || []).map(([d, a]) => [d, A(c, a)])} marks={Object.fromEntries(Object.entries(e.marks || {}).map(([d, m]) => [d, typeof m === 'object' && !Array.isArray(m) ? {...m, at: A(c, m.at), c: col(m.c, undefined)} : {at: A(c, m)}]))}/>,
  term: ({t, c, e}) => <Term t={t} w={e.w || 1300} s={e.s || 34} title={e.title || 'nvidia'} minH={e.minH} at={A(c, e.at, -1)} lines={e.lines.map(l => ({...l, at: A(c, l.at), c: col(l.c, undefined)}))}/>,
  ladder: ({t, c, e}) => <Ladder t={t} w={e.w || 1000} h={e.h || 470} max={e.max} items={e.items.map(i => ({...i, at: A(c, i.at)}))}/>,
  hud: ({t, c, e}) => <Hud t={t} at={A(c, e.at)} label={e.label} value={e.value} unit={e.unit} s={e.s || 150} sub={e.sub} c={col(e.c, NV.green)}/>,
  chip: ({t, c, e}) => <div style={{display: 'inline-block', border: `2px solid ${col(e.c, NV.line)}`, borderRadius: 999, padding: '8px 22px', ...fadeUp(t, A(c, e.at), .35, 10)}}><T s={e.s || 28} w={650} c={col(e.tc || e.c, NV.sub)}>{e.text}</T></div>,
  poly: Poly, people: People, timeline: Timeline,
  mesh3d: ({t, c, e}) => { const fix = it => ({...it, wire: A(c, it.wire), flat: it.flat != null ? A(c, it.flat) : 1e9, smooth: it.smooth != null ? A(c, it.smooth) : 1e9, out: it.out != null ? A(c, it.out) : 1e9, color: col(it.c, NV.green)});
    return e.items ? <Mesh3D t={t} items={e.items.map(fix)} cam={e.cam} look={e.look} fov={e.fov}/> : <Mesh3D t={t} {...fix(e)} out={1e9} cam={e.cam} look={e.look} fov={e.fov}/>; },
  card3d: ({t, c, e}) => <Card3D t={t} n={e.n} layout={e.layout} at={(e.ats || []).map(a => A(c, a))} speed={e.speed} cam={e.cam} look={e.look} fov={e.fov} sway={e.sway} tilt={e.tilt} pos={e.pos} scale={e.scale}/>,
  chip3d: ({t, c, e}) => <Chip3D t={t} n={e.n} at={(e.ats || []).map(a => A(c, a))} cam={e.cam} look={e.look} fov={e.fov} pos={e.pos} scale={e.scale} dead={e.dead} deadAt={e.deadAt != null ? A(c, e.deadAt) : 1e9} cols={e.cols} box={e.box} boxAt={A(c, e.boxAt)} spin={e.spin}/>,
  racks3d: ({t, c, e}) => { const a = A(c, e.at), b = e.full != null ? A(c, e.full) : a + 3; return <Racks3D t={t} k={clamp((t - a) / Math.max(.1, b - a))} rows={e.rows} per={e.per} dolly={e.dolly} cam={e.cam}/>; },
  photo: ({t, c, e}) => <Photo t={t} at={A(c, e.at, -1)} src={e.src} w={e.w} h={e.h} credit={e.credit} credW={e.credW} cap={e.cap} capS={e.capS} zoom={e.zoom} pos={e.pos} ext={e.ext} fit={e.fit} bg={e.bg}/>,
  smi: ({t, c, e}) => <Smi t={t} at={A(c, e.at, -1)} w={e.w} s={e.s} title={e.title} tag={e.tag} rows={e.rows.map(r => ({...r, at: A(c, r.at, -1), run: r.run != null ? A(c, r.run) : undefined, off: r.off != null ? A(c, r.off) : undefined, c: col(r.c, undefined)}))}/>,
  net: ({t, c, e}) => <Net t={t} at={A(c, e.at)} w={e.w} h={e.h} layers={e.layers} learn={e.learn != null ? A(c, e.learn) : undefined} outs={e.outs} hit={e.hit} hitAt={e.hitAt != null ? A(c, e.hitAt) : undefined} ins={e.ins}/>,
  tiles: ({t, c, e}) => <Tiles t={t} at={A(c, e.at)} n={e.n} per={e.per} d={e.d} g={e.g} bad={e.bad} markAt={e.markAt != null ? A(c, e.markAt) : undefined} seed={e.seed} label={e.label} sub={e.sub}/>,
  limit: ({t, c, e}) => <Limit t={t} at={A(c, e.at)} w={e.w} h={e.h} keys={e.keys.map(([a, v]) => [A(c, a), v])} chips={e.chips.map(x => ({...x, at: A(c, x.at)}))} lineLabel={e.lineLabel} axis={e.axis}/>,
  letter: ({t, c, e}) => <Letter t={t} at={A(c, e.at)} open={e.open != null ? A(c, e.open) : undefined} w={e.w} lines={e.lines} stamp={e.stamp}/>,
  booth: ({t, c, e}) => <Booth t={t} at={A(c, e.at)} w={e.w} seats={(e.seats || []).map(x => ({...x, at: A(c, x.at)}))} cups={(e.cups || []).map(x => ({...x, at: x.at != null ? A(c, x.at) : undefined}))} note={e.note} noteAt={A(c, e.noteAt)}/>,
  ring: ({t, c, e}) => <Ring t={t} at={A(c, e.at)} pct={e.pct} d={e.d} th={e.th} label={e.label} sub={e.sub} dur={e.dur} dec={e.dec} c={col(e.c, NV.green)} pre={e.pre} unit={e.unit} from={e.from}/>,
  hudnum: ({t, c, e}) => <HudNum t={t} at={A(c, e.at)} label={e.label} from={e.from} to={e.to} dur={e.dur} unit={e.unit} s={e.s} c={col(e.c, NV.green)} dec={e.dec} sub={e.sub} pre={e.pre} sep={e.sep}/>,
  phone: ({t, c, e}) => <Phone t={t} at={A(c, e.at)} pick={e.pick != null ? A(c, e.pick) : undefined} from={e.from} to={e.to} s={e.s}/>,
  rows: Rows, tickets: Tickets, wafer: Wafer, org: Org, flow: Flow, grid: Grid, quote: Quote, chart: Chart, bars: Bars,
  ...KIND_Y, ...KIND_Z,
};
const CAMS = [{z: [-40, 60], rx: [2, .5], ry: [-2.5, 1.5]}, {z: [30, 110], rx: [1, 0], ry: [2, -1.5]}, {z: [60, -20], rx: [.5, 2.5], ry: [2, -2]}, {z: [-20, 80], rx: [2.5, 1], ry: [1.5, -2.5]}, {z: [0, 90], rx: [1.5, 0], ry: [-1.5, 2]}, {z: [-50, 30], rx: [1, 2], ry: [-2, 2.5]}];
const mapProps = (c, m) => ({keys: m.keys.map(([a, x, y, z]) => [A(c, a), x, y, z]), states: m.states,
  hl: Object.fromEntries(Object.entries(m.hl || {}).map(([n, v]) => [n, typeof v === 'object' && !Array.isArray(v) ? {...v, at: A(c, v.at), c: col(v.c, undefined)} : {at: A(c, v)}])),
  pins: (m.pins || []).map(p => { const [x, y] = typeof p.p === 'string' ? MP[p.p] : p.p; return {...p, x, y, at: A(c, p.at), c: col(p.c, undefined)}; }),
  routes: (m.routes || []).map(r => ({...r, from: typeof r.a === 'string' ? MP[r.a] : r.a, to: typeof r.b === 'string' ? MP[r.b] : r.b, at: A(c, r.at), c: col(r.c, undefined)}))});

export const Board = ({t, dur, c, els = [], cam, seed = 0, light, map, src, flat, fit}) => { const cm = flat ? {} : cam || CAMS[seed % CAMS.length];
  // fit = [scale, dx, dy, ox, oy]: the drawn elements (the film's own animations) are scaled as one layer about (ox, oy); the editorial kinds are left alone
  const F6 = (k, i, node) => fit && !ED[k] ? <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${fit[3]}px ${fit[4]}px`, transform: `translate(${fit[1]}px, ${fit[2]}px) scale(${fit[0]})`}}>{node}</div> : node;
  return <Stage t={t} light={col(light, NV.green)} k={map ? .03 : .05}>
    {map && <WorldMap t={t} {...mapProps(c, map)}/>}
    <Cam3 t={t} dur={dur} {...cm}>
      {els.map((e, i) => { const K = KIND[e.k]; if (!K) return null; const out = e.out != null ? 1 - seg(t, A(c, e.out), A(c, e.out) + .3) : 1; if (out <= 0) return null; const body = <K t={t} c={c} e={e} sd={dur}/>;
        if (e.k === 'flow' || e.k.endsWith('3d') || e.k[0] === 'z') return F6(e.k, i, <div key={i} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: out}}>{body}</div>);
        return F6(e.k, i, e.cx ? <div key={i} style={{position: 'absolute', left: 0, top: e.y || 0, width: 1920, display: 'flex', justifyContent: 'center', opacity: out, transform: e.rot ? `rotate(${e.rot}deg)` : undefined}}>{body}</div>
          : <div key={i} style={{position: 'absolute', left: e.x || 0, top: e.y || 0, opacity: out, transform: e.rot ? `rotate(${e.rot}deg)` : undefined}}>{body}</div>); })}
    </Cam3>
    {src && <div style={{position: 'absolute', left: 60, bottom: 40, ...fadeIn(t, .6, .5)}}><T s={22} c={'#757b70'}>{src}</T></div>}
  </Stage>; };
Object.assign(KIND, ED);      // the editorial kinds (rm/src/ed.jsx): one real thing per frame
const Chap = ({t, ...p}) => <Stage t={t} k={.045}><EdChapter t={t} {...p}/></Stage>;
export const NVT = {t: Board, nv_chapter: Chap};
