// The Angry Birds film's own devices: the game's world and screens, drawn as original designs. No bird and no pig is drawn anywhere: the shot is a plain ball.
//   World      blue sky, hills, grass and dirt, the wooden slingshot on the left (four moods: day, dusk, night, storm)
//   ab_tower   a structure of pillars and labelled planks (wood, glass, stone) built level by level; shots fly on a dotted arc and knock levels off; score top right
//   ab_bars    a bar chart made of stacked blocks; a bar can be cut down
//   ab_pile    blocks dropping into a wall, one per thing counted; a gold one on top; some can be knocked away
//   ab_arc     a dotted flight path as a chart: labelled points along the arc, the ball travelling it, an optional crash
//   ab_stars   the level result screen: title, three stars, a rolling score, rows
//   ab_map     the level select screen: numbered wooden buttons with stars and padlocks
//   ab_chart   a 2010 phone showing the Top Paid chart, one row climbing
//   ab_store   a phone showing store search results: rows appear, vanish, get renamed
//   ab_tag     a cardboard price tag on a string: prices replace one another
//   ab_sketch  a sheet of paper with a pencil sketch of blocks and notes
//   AbChapter  the chapter card: a wooden level sign, three stars, the question
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const G = 880;                // top of the dirt; the grass sits on it
const FLOOR = G - 12;
const INK = '#3a2410';
const MAT = {w: ['#e3ad62', '#8a5424', '#c98d43'], g: ['rgba(176,230,250,.86)', '#4d9fc4', 'rgba(255,255,255,.75)'], s: ['#adb2b8', '#5d6268', '#8f949a'], gold: ['#ffd23e', '#a86a00', '#fff0a0'], r: ['#e2574c', '#8c1f18', '#f08a80'], k: ['#676c73', '#2c2f33', '#7d838a'], gr: ['#8fd14f', '#3f7a22', '#b7e884']};
const CYC = ['w', 'g', 's'];
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
const pop = (t, at, d = .4) => { const k = seg(t, at, at + d); const s = k < .6 ? lerp(.3, 1.14, eo(k / .6)) : lerp(1.14, 1, (k - .6) / .4); return {opacity: t < at ? 0 : clamp(k * 3), transform: `scale(${s})`}; };
const fin = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
// chunky white lettering with a dark outline (the game's sign-painting look), drawn twice so the outline never eats the letter
export const Ch = ({children, s = 80, c = '#fff', o = INK, ow, al = 'center', wrap, style}) => { const st = {fontFamily: TH.game, fontSize: s, lineHeight: 1.1, whiteSpace: wrap ? 'normal' : 'pre', textAlign: al, letterSpacing: s * .012, fontFeatureSettings: '"tnum" 1'};
  return <div style={{position: 'relative', filter: 'drop-shadow(0 5px 0 rgba(0,0,0,.28))', ...style}}><div style={{...st, color: o, WebkitTextStroke: `${ow ?? Math.max(5, s * .17)}px ${o}`}}>{children}</div><div style={{...st, color: c, position: 'absolute', left: 0, top: 0, width: '100%'}}>{children}</div></div>; };
const MOOD = {day: ['#4fb6ee', '#c6edf9', '#8fd14f', '#5aa630', '#3f8f6a'], dusk: ['#e9794a', '#fbdca6', '#86b24c', '#4f8a2c', '#7a6a4a'], night: ['#131f3a', '#3d5f8c', '#3f7a3a', '#2b5a28', '#1f3f4a'], storm: ['#5f6d7c', '#b4bfc9', '#6f9a4c', '#4a7a30', '#56707a']};
const Cloud = ({x, y, s = 1, o = .9}) => <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={0} rx={90} ry={38} fill="#fff"/><ellipse cx={-60} cy={12} rx={60} ry={28} fill="#fff"/><ellipse cx={64} cy={14} rx={66} ry={28} fill="#fff"/><ellipse cx={10} cy={-24} rx={52} ry={32} fill="#fff"/></g>;
const Sling = ({x = 330, pouch}) => { const tl = [x - 36, G - 212], tr = [x + 36, G - 212]; const p = pouch || [x, G - 198]; const band = (a, w, c) => <line x1={a[0]} y1={a[1]} x2={p[0]} y2={p[1]} stroke={c} strokeWidth={w} strokeLinecap="round"/>;
  const fork = (w, c) => <g fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={`M ${x} ${G - 6} L ${x} ${G - 120} L ${tl[0]} ${tl[1]}`}/><path d={`M ${x} ${G - 120} L ${tr[0]} ${tr[1]}`}/></g>;
  return <g>{band(tr, 11, '#2b1a0c')}{fork(38, '#4a2a10')}{fork(24, '#b9783a')}<path d={`M ${x - 4} ${G - 20} L ${x - 4} ${G - 112}`} stroke="#d9a060" strokeWidth={5} strokeLinecap="round"/>{band(tl, 11, '#2b1a0c')}
    {pouch && <rect x={p[0] - 16} y={p[1] - 12} width={32} height={24} rx={8} fill="#2b1a0c"/>}</g>; };
const Ball = ({x, y, r = 30, label, c = '#e23b2e'}) => <g transform={`translate(${x},${y})`}><circle r={r} fill={c} stroke="#6e120e" strokeWidth={6}/><ellipse cx={-r * .32} cy={-r * .38} rx={r * .3} ry={r * .18} fill="rgba(255,255,255,.55)" transform="rotate(-28)"/>
  {label && <text textAnchor="middle" y={r * .34} fontFamily={TH.game} fontSize={r * .95} fill="#fff" stroke="#6e120e" strokeWidth={5} paintOrder="stroke">{label}</text>}</g>;
export const World = ({t = 0, mood = 'day', sling = true, sx = 330, pouch, under, children}) => { const m = MOOD[mood] || MOOD.day; const dr = t * 6;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${m[0]} 0%, ${m[1]} 80%)`, overflow: 'hidden'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {mood !== 'night' && <><Cloud x={(260 + dr) % 2300 - 190} y={170} s={1.25} o={mood === 'storm' ? .5 : .9}/><Cloud x={(1150 + dr * .7) % 2300 - 190} y={110} s={.9} o={mood === 'storm' ? .45 : .8}/><Cloud x={(1700 + dr * .5) % 2300 - 190} y={250} s={1.05} o={mood === 'storm' ? .4 : .72}/></>}
      {mood === 'night' && Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 50) * 560} r={1.5 + rnd(i + 9) * 2} fill="#fff" opacity={.35 + .5 * rnd(i + 3)}/>)}
      <ellipse cx={380} cy={G + 70} rx={700} ry={250} fill={m[4]} opacity={.5}/><ellipse cx={1500} cy={G + 90} rx={820} ry={300} fill={m[4]} opacity={.38}/>
      <ellipse cx={960} cy={G + 150} rx={1300} ry={230} fill={m[3]} opacity={.75}/>
      <rect x={0} y={G} width={1920} height={220} fill="#7a4a22"/><rect x={0} y={G + 58} width={1920} height={150} fill="#5e3716"/>
      {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={40 + i * 76 + rnd(i) * 30} cy={G + 78 + rnd(i + 7) * 90} rx={10 + rnd(i + 2) * 14} ry={5 + rnd(i + 4) * 5} fill="#4c2c10" opacity={.6}/>)}
      <rect x={0} y={G - 16} width={1920} height={46} fill={m[2]}/><rect x={0} y={G + 22} width={1920} height={12} fill={m[3]}/>
      {Array.from({length: 49}, (_, i) => <path key={i} d={`M ${i * 40} ${G - 14} q 10 -16 20 0 q 10 -12 20 0`} fill={m[2]}/>)}
      {under}{sling && <Sling x={sx} pouch={pouch}/>}
    </svg>{children}</AbsoluteFill>; };
// ---- blocks: {x, y (centre), w, h, m, label, ls, born, hit, vx, vy, sp}
const blkPose = (b, t) => { let x = b.x, y = b.y, r = 0, o = 1;
  if (b.born != null) { if (t < b.born) return null; const k = seg(t, b.born, b.born + .32); y = b.y - (1 - k * k) * 520; o = clamp(k * 4); }
  if (b.hit != null && t >= b.hit) { const tau = t - b.hit, g = 2600; const fl0 = FLOOR - b.h / 2 - (b.rest || 0); const tl0 = (-b.vy + Math.sqrt(Math.max(0, b.vy * b.vy - 2 * g * (b.y - fl0)))) / g; const flat = b.w >= b.h; const q0 = Math.round(b.sp * tl0 / 90); const q = b.label ? Math.round(b.sp * tl0 / 360) * 4 : (Math.abs(q0) % 2 === (flat ? 0 : 1) ? q0 : q0 + 1);
    const fl = FLOOR - (Math.abs(q) % 2 ? b.w : b.h) / 2 - (b.rest || 0); const tl = (-b.vy + Math.sqrt(Math.max(0, b.vy * b.vy - 2 * g * (b.y - fl)))) / g; const tc = Math.min(tau, tl);
    x = b.x + b.vx * tc; y = Math.min(fl, b.y + b.vy * tc + .5 * g * tc * tc); r = tau < tl ? b.sp * tau : lerp(b.sp * tl, q * 90, eo(seg(tau, tl, tl + .18))); }
  return {x, y, r, o}; };
const Blk = ({b, t}) => { const p = blkPose(b, t); if (!p) return null; const [f, s, d] = MAT[b.m] || MAT.w; const w = b.w, h = b.h;
  return <g transform={`translate(${p.x},${p.y}) rotate(${p.r})`} opacity={p.o}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={f} stroke={s} strokeWidth={5}/>
    {b.m === 'g' ? <path d={`M ${-w / 2 + 10} ${h / 2 - 8} L ${-w / 2 + Math.min(w, h) * .5 + 10} ${-h / 2 + 8}`} stroke={d} strokeWidth={6} strokeLinecap="round"/> : w > 44 && h > 20 ? <><path d={`M ${-w / 2 + 12} ${-h * .18} H ${w / 2 - 14}`} stroke={d} strokeWidth={3} strokeLinecap="round" opacity={.8}/><path d={`M ${-w / 2 + 20} ${h * .22} H ${w / 2 - 26}`} stroke={d} strokeWidth={3} strokeLinecap="round" opacity={.6}/></> : null}
    {b.label && <text textAnchor="middle" y={(b.ls || 34) * .36} fontFamily={TH.game} fontSize={b.ls || 34} fill="#fff" stroke={INK} strokeWidth={(b.ls || 34) * .2} paintOrder="stroke" strokeLinejoin="round">{b.label}</text>}</g>; };
const knock = (b, th, i, dir = 1) => ({...b, hit: th + rnd(i + 3) * .12, vx: dir * (90 + rnd(i) * 330), vy: -(380 + rnd(i + 11) * 620), sp: (rnd(i + 5) - .35) * 620, rest: rnd(i + 8) * 60});
// ---- shots: the pull, the dotted arc, the ball
const shotState = (t, sh, sx) => { const p0 = [sx, G - 198], pull = [sx - 118, G - 138], a = sh.at, fly = sh.fly ?? .85; if (t < a - 1.1) return null;
  if (t < a) { const k = eo(seg(t, a - 1.1, a - .3)); return {x: lerp(p0[0], pull[0], k), y: lerp(p0[1], pull[1], k), u: 0, pulled: true}; }
  const u = clamp((t - a) / fly); const pt = v => [lerp(pull[0], sh.tx, v), lerp(pull[1], sh.ty, v) - 4 * (sh.h ?? 300) * v * (1 - v)]; const [x, y] = pt(u); return {x, y, u, pt, done: u >= 1}; };
const Shots = ({t, shots = [], sx, ball}) => { let live = null; const els = [];
  shots.forEach((sh, i) => { const s = shotState(t, sh, sx); if (!s) return; const nx = shots[i + 1]; if (nx && t >= nx.at - 1.1 && s.done) { /* keep the old trace */ }
    if (s.pt) { const fade = nx ? 1 - seg(t, nx.at, nx.at + .5) * .55 : 1; for (let j = 1; j <= 26; j++) { const v = j / 27; if (v > s.u) break; const [x, y] = s.pt(v); els.push(<circle key={`${i}_${j}`} cx={x} cy={y} r={j % 2 ? 5 : 7.5} fill="#fff" opacity={.92 * fade}/>); } }
    if (!s.done) live = s; });
  return <>{els}{live && <Ball x={live.x} y={live.y} label={ball}/>}</>; };
const livePouch = (t, shots, sx) => { for (const sh of shots || []) { const s = shotState(t, sh, sx); if (s && s.pulled) return [s.x, s.y]; } return null; };
const Puff = ({t, at, x, y}) => { if (t < at || t > at + .7) return null; const k = seg(t, at, at + .7); return <g opacity={1 - k}>{[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={x + Math.cos(i * 1.05) * (30 + 90 * eo(k))} cy={y + Math.sin(i * 1.05) * (20 + 70 * eo(k))} r={26 - 12 * k} fill="#fff" opacity={.85}/>)}</g>; };
// ---- the screen furniture: headline top centre, score top right, pop-ups
const Hud = ({t, c, head, headAt, headS = 76, sub, subAt, score, pops = [], hx = 960, hy = 46}) => { const ha = A(c, headAt, .2);
  let sc = null; if (score) { const at = A(c, score.at, .4); let v = score.from ?? 0, shown = t >= at; const steps = score.steps || [{at: score.runAt ?? score.at, to: score.to, dur: score.dur}];
      steps.forEach(st => { const a = A(c, st.at, at), d = st.dur ?? 1.2; if (t >= a) v = lerp(v, st.to, eo(seg(t, a, a + d))); });
      sc = shown && <div style={{position: 'absolute', right: 70, top: 44, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', ...fin(t, at, .3)}}><Ch s={34} c="#ffe14d" al="right">{score.label}</Ch>
        <Ch s={score.s ?? 96} al="right" style={{marginTop: 2}}>{score.text ?? `${score.pre ?? ''}${num(v, score.dec)}${score.unit ?? ''}`}</Ch>{score.sub && <Ch s={28} al="right" style={{marginTop: 4, ...fin(t, A(c, score.subAt, at + 1), .4)}}>{score.sub}</Ch>}</div>; }
  return <>{head && <div style={{position: 'absolute', left: hx - 900, width: 1800, top: hy, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={pop(t, ha)}><Ch s={headS}>{head}</Ch></div>
      {sub && <div style={{marginTop: 10, ...pop(t, A(c, subAt, ha + .5))}}><Ch s={40} c="#ffe14d">{sub}</Ch></div>}</div>}
    {sc}{pops.map((p, i) => { const a = A(c, p.at, 1); if (t < a || t > a + (p.hold ?? 2.2)) return null; const k = seg(t, a, a + (p.hold ?? 2.2));
      return <div key={i} style={{position: 'absolute', left: p.x - 400, width: 800, top: p.y - 40 - 70 * eo(k), display: 'flex', justifyContent: 'center', opacity: k > .8 ? (1 - k) * 5 : 1}}><div style={pop(t, a, .3)}><Ch s={p.s ?? 64} c={p.c || '#fff'}>{p.text}</Ch></div></div>; })}</>; };
// ---- ab_tower
const AbTower = ({t, c, mood, x = 1290, lw = 560, levels = [], shots = [], ball, sx = 330, ...hud}) => { const n = levels.length; const ph = clamp(700 / Math.max(1, n) - 64, 34, 96), lh = ph + 64; const bl = []; const hitOf = lvl => { let th = null; shots.forEach(s => { if (!s.miss && (s.lvl ?? 0) <= lvl) { const a = A(c, s.at, 2) + (s.fly ?? .85); if (th == null || a < th) th = a; } }); return th; };
  levels.forEach((L, k0) => { const k = L.slot ?? k0; const base = FLOOR - k * lh, born = L.at != null ? A(c, L.at, 0) : null, th = hitOf(k), m = L.mat || CYC[k % 3], w = L.w ?? lw; const add = (b, i) => bl.push(th != null && (born == null || born < th) ? knock(b, th, k * 7 + i) : b);
    const np = w > 640 ? 3 : 2; for (let i = 0; i < np; i++) add({x: x - w / 2 + 34 + i * (w - 68) / (np - 1), y: base - ph / 2, w: 34, h: ph, m: L.pm || CYC[(k + 1) % 3], born}, i);
    add({x, y: base - ph - 32, w, h: 64, m, label: L.label, ls: L.ls ?? 36, born: born != null ? born + .1 : null}, 5); });
  const sh = shots.map(s => { const lvl = s.lvl ?? 0; return s.miss ? {at: A(c, s.at, 2), tx: s.tx ?? x - lw / 2 - 170, ty: FLOOR - 26, h: s.h ?? 330, fly: s.fly} : {at: A(c, s.at, 2), tx: x - lw / 2 + 20, ty: FLOOR - lvl * lh - ph - 32, h: s.h ?? 330, fly: s.fly}; });
  return <World t={t} mood={mood} sx={sx} pouch={livePouch(t, sh, sx)} under={<>{bl.map((b, i) => <Blk key={i} b={b} t={t}/>)}<Shots t={t} shots={sh} sx={sx} ball={ball}/>{sh.map((s, i) => <Puff key={i} t={t} at={s.at + (s.fly ?? .85)} x={s.tx} y={s.ty}/>)}</>}>
    <Hud t={t} c={c} {...hud} pops={[...(hud.pops || []), ...shots.filter(s => s.pop).map(s => ({at: [0, 0] && A(c, s.at, 2) + (s.fly ?? .85), x: x, y: FLOOR - (s.lvl ?? 0) * lh - ph - 120, text: s.pop, c: s.popC, s: s.popS}))]}/></World>; };
// ---- ab_bars
const AbBars = ({t, c, mood, bars = [], bw = 170, bs, x0 = 600, x1 = 1800, sling = true, sx = 300, unit, ...hud}) => { const mx = Math.max(...bars.map(b => b.n)); const s = bs ?? clamp(620 / mx, 14, 92); const gap = (x1 - x0) / bars.length; const bl = []; const lab = [];
  bars.forEach((B, i) => { const cx = x0 + gap * (i + .5), at = A(c, B.at, .4 + i * .5), full = Math.floor(B.n + 1e-6), frac = B.n - full, per = Math.min(.09, .8 / Math.max(1, B.n)); const cut = B.cut ? A(c, B.cut.at, 3) : null;
    for (let j = 0; j < full + (frac > .04 ? 1 : 0); j++) { const h = j < full ? s : s * frac; let b = {x: cx, y: FLOOR - j * s - h / 2, w: B.w ?? bw, h, m: B.mat || CYC[i % 3], born: at + j * per};
      if (cut != null && j >= B.cut.n) b = knock(b, cut, i * 31 + j, B.cut.dir ?? 1); bl.push(b); }
    const built = at + (full + 1) * per; const top = FLOOR - (cut != null && t >= cut ? B.cut.n : B.n) * s; lab.push(<div key={i} style={{position: 'absolute', left: cx - 300, width: 600, top: top - (B.vs ?? 64) * 1.25 - 16, display: 'flex', justifyContent: 'center', ...pop(t, cut != null && t >= cut ? cut + .5 : built)}}><Ch s={B.vs ?? 64} c={cut != null && t >= cut ? (B.cut.c || '#ff8a7a') : (B.c || '#fff')}>{cut != null && t >= cut ? B.cut.val : B.val}</Ch></div>);
    lab.push(<div key={'l' + i} style={{position: 'absolute', left: cx - 300, width: 600, top: G + 44, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, at, .3)}}><Ch s={B.lbs ?? 40}>{B.label}</Ch>{B.sub && <Ch s={26} c="#ffe14d" style={{marginTop: 2}}>{B.sub}</Ch>}</div>); });
  return <World t={t} mood={mood} sling={sling} sx={sx} under={bl.map((b, i) => <Blk key={i} b={b} t={t}/>)}>{lab}<Hud t={t} c={c} {...hud}/></World>; };
// ---- ab_pile
const AbPile = ({t, c, mood, n = 51, cols = 10, bs = 62, cx = 1180, at = .4, per = .06, gold, knockOut, labels, sling = true, sx = 300, mats, ...hud}) => { const a0 = A(c, at, .4); const bl = []; const x0 = cx - cols * bs / 2 + bs / 2; const ka = knockOut ? A(c, knockOut.at, 3) : null;
  for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), q = i % cols; let b = {x: x0 + q * bs, y: FLOOR - r * bs - bs / 2, w: bs - 4, h: bs - 4, m: (mats || CYC)[(q + r * 2) % (mats || CYC).length], born: a0 + i * per, label: labels ? labels[i] : null, ls: bs * .42};
    if (ka != null && i >= knockOut.keep) b = knock(b, ka, i); bl.push(b); }
  if (gold) { const i = n, r = Math.floor(i / cols), q = i % cols; bl.push({x: x0 + q * bs, y: FLOOR - r * bs - bs / 2, w: bs - 4, h: bs - 4, m: 'gold', born: A(c, gold.at, 3), label: gold.label, ls: bs * .42}); }
  return <World t={t} mood={mood} sling={sling} sx={sx} under={bl.map((b, i) => <Blk key={i} b={b} t={t}/>)}><Hud t={t} c={c} {...hud}/></World>; };
// ---- ab_arc: a flight path as a chart
const AbArc = ({t, c, mood, pts = [], crash, sx = 250, ball, x0 = 300, xw = 1380, yh = 470, ...hud}) => { const P = pts.map(p => ({...p, X: x0 + p.x * xw, Y: G - 70 - p.y * yh, T: A(c, p.at, 1)}));
  const start = {X: sx - 118, Y: G - 138, T: P.length ? P[0].T - .8 : 0}; const all = [start, ...P]; if (crash) all.push({X: x0 + crash.x * xw, Y: FLOOR - 30, T: A(c, crash.at, 9), end: true});
  const at = (tt) => { if (tt <= all[0].T) return [all[0].X, all[0].Y, 0]; for (let i = 1; i < all.length; i++) { if (tt <= all[i].T) { const a = all[i - 1], b = all[i], k = (tt - a.T) / Math.max(.01, b.T - a.T); const bow = Math.abs(b.X - a.X) * .1 * (b.end ? -1 : 1); return [lerp(a.X, b.X, k), lerp(a.Y, b.Y, b.end ? k * k : k) - bow * 4 * k * (1 - k) * (b.Y < a.Y || b.end ? 1 : .4), i - 1 + k]; } } const z = all[all.length - 1]; return [z.X, z.Y, all.length - 1]; };
  const dots = []; const tEnd = all[all.length - 1].T; const N = 70; for (let j = 1; j <= N; j++) { const tt = lerp(all[0].T, tEnd, j / N); if (tt > t) break; const [x, y] = at(tt); dots.push(<circle key={j} cx={x} cy={y} r={j % 2 ? 5 : 7.5} fill="#fff" opacity={.92}/>); }
  const [bx, by] = at(t); const pulled = t < start.T; const pk = eo(seg(t, start.T - 1.0, start.T - .25)); const pouch = pulled ? [lerp(sx, start.X, pk), lerp(G - 198, start.Y, pk)] : null; const crashed = crash && t >= all[all.length - 1].T;
  return <World t={t} mood={mood} sx={sx} pouch={pouch} under={<>{dots}{P.map((p, i) => t >= p.T && <g key={i}><line x1={p.X} y1={p.Y + 16} x2={p.X} y2={FLOOR} stroke="rgba(255,255,255,.5)" strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round"/><circle cx={p.X} cy={p.Y} r={15} fill={p.c || '#ffe14d'} stroke={INK} strokeWidth={5}/></g>)}
      {!crashed && <Ball x={pulled ? pouch[0] : bx} y={pulled ? pouch[1] : by} label={ball}/>}{crash && <Puff t={t} at={all[all.length - 1].T} x={all[all.length - 1].X} y={FLOOR - 20}/>}{crashed && <Ball x={all[all.length - 1].X} y={FLOOR - 28} label={ball}/>}</>}>
    {P.map((p, i) => <div key={i} style={{position: 'absolute', left: p.X - 400 + (p.dx || 0), width: 800, top: p.Y - (p.below ? -34 : 118 + (p.sub ? 34 : 0)) + (p.dy || 0), display: 'flex', flexDirection: 'column', alignItems: 'center', ...pop(t, p.T)}}><Ch s={p.s ?? 58} c={p.tc || '#fff'}>{p.label}</Ch>{p.sub && <Ch s={28} c="#ffe14d" style={{marginTop: 2}}>{p.sub}</Ch>}</div>)}
    {crash && crash.label && <div style={{position: 'absolute', left: x0 + crash.x * xw - 400, width: 800, top: FLOOR - 190, display: 'flex', flexDirection: 'column', alignItems: 'center', ...pop(t, A(c, crash.at, 9) + .15)}}><Ch s={crash.s ?? 64} c="#ff8a7a">{crash.label}</Ch>{crash.sub && <Ch s={28} style={{marginTop: 2}}>{crash.sub}</Ch>}</div>}
    <Hud t={t} c={c} {...hud}/></World>; };
// ---- ab_stars: the level result screen
const Star = ({x, y, r = 80, on, k = 1, rot = 0}) => { const pts = Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .46 : r; return `${Math.cos(a) * rr},${Math.sin(a) * rr}`; }).join(' ');
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><polygon points={pts} fill={on ? '#ffd23e' : 'rgba(20,30,45,.55)'} stroke={on ? '#a86a00' : 'rgba(255,255,255,.35)'} strokeWidth={on ? 9 : 6} strokeLinejoin="round"/>{on && <polygon points={pts} fill="none" stroke="#fff3b0" strokeWidth={3} strokeLinejoin="round" transform="scale(.72)" opacity={.8}/>}</g>; };
const AbStars = ({t, c, mood, at = 0, title = 'Level Cleared!', fail, stars = 3, starAts, score, rows = [], sub, subAt, over, sling = true, dy = 110}) => { const a = A(c, at, 0); if (t < a) return null; const sa = (i) => A(c, starAts ? starAts[i] : null, a + .7 + i * .35);
  let sv = null; if (score) { const ra = A(c, score.at, a + .6), d = score.dur ?? 1.4; const v = lerp(score.from ?? 0, score.to ?? 0, eo(seg(t, ra, ra + d))); sv = t >= ra - .2 && <div style={{marginTop: 6, ...fin(t, ra - .2, .3)}}><Ch s={score.s ?? 150}>{score.text ?? `${score.pre ?? ''}${num(v, score.dec)}${score.unit ?? ''}`}</Ch></div>; }
  return <World t={t} mood={mood} sling={sling}><AbsoluteFill style={{background: `rgba(10,18,32,${.62 * seg(t, a, a + .4)})`}}/>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: dy}}>{[0, 1, 2].map(i => { const on = !fail && i < stars && t >= sa(i); const k = on ? pop(t, sa(i), .45) : null; const sc = on ? (seg(t, sa(i), sa(i) + .45) < .6 ? lerp(.3, 1.2, eo(seg(t, sa(i), sa(i) + .27))) : lerp(1.2, 1, seg(t, sa(i) + .27, sa(i) + .45))) : 1;
      return <g key={i} opacity={seg(t, a + .2, a + .5)}><Star x={960 + (i - 1) * 210} y={i === 1 ? 300 : 330} r={i === 1 ? 104 : 86} on={on} k={sc} rot={(i - 1) * 12}/></g>; })}</svg>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 64 + dy, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {over && <div style={fin(t, a + .1, .4)}><Ch s={38} c="#ffe14d">{over}</Ch></div>}<div style={pop(t, a + .15)}><Ch s={92} c={fail ? '#ff8a7a' : '#fff'}>{title}</Ch></div></div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 450 + dy, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {score && score.label && <div style={fin(t, A(c, score.at, a + .6) - .2, .3)}><Ch s={40} c="#ffe14d">{score.label}</Ch></div>}{sv}
      {sub && <div style={{marginTop: 10, ...pop(t, A(c, subAt, a + 2.2))}}><Ch s={46}>{sub}</Ch></div>}
      <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center'}}>{rows.map((r, i) => <div key={i} style={{display: 'flex', gap: 28, alignItems: 'baseline', ...pop(t, A(c, r.at, a + 2 + i * .5))}}><Ch s={r.s ?? 48} c="#ffe14d">{r.k}</Ch><Ch s={r.s ?? 48} c={r.c || '#fff'}>{r.v}</Ch></div>)}</div></div></World>; };
// ---- ab_map: the level select screen
const AbMap = ({t, c, mood = 'day', title, sub, items = [], cols = 5, bw = 230, bh = 190, top = 250, at = 0}) => { const a = A(c, at, 0); const rowsN = Math.ceil(items.length / cols); const gx = bw + 44, gy = bh + 54;
  return <World t={t} mood={mood} sling={false}><AbsoluteFill style={{background: 'rgba(10,30,60,.28)'}}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 50, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={pop(t, a + .1)}><Ch s={84}>{title}</Ch></div>{sub && <div style={{marginTop: 6, ...fin(t, a + .4, .4)}}><Ch s={38} c="#ffe14d">{sub}</Ch></div>}</div>
    {items.map((it, i) => { const r = Math.floor(i / cols), q = i % cols; const inRow = Math.min(cols, items.length - r * cols); const x = 960 - inRow * gx / 2 + q * gx + 22, y = top + r * gy; const ia = A(c, it.at, a + .5 + i * .15); const lock = it.lock && !(it.unlockAt != null && t >= A(c, it.unlockAt)); const hot = it.hot && (it.hotAt == null || t >= A(c, it.hotAt));
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: bw, height: bh, ...pop(t, ia, .35)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: lock ? 'linear-gradient(180deg,#8d9aa6,#6b7782)' : hot ? 'linear-gradient(180deg,#ffe36a,#f5b82a)' : 'linear-gradient(180deg,#f4cf8c,#dba659)', border: `8px solid ${lock ? '#3d4650' : hot ? '#a86a00' : '#8a5424'}`, boxShadow: '0 10px 0 rgba(0,0,0,.28), inset 0 6px 0 rgba(255,255,255,.35)'}}/>
        <div style={{position: 'absolute', left: 0, width: bw, top: it.sub ? 18 : 30, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{lock ? <svg width={70} height={84} style={{marginTop: 20}}><path d="M 17 38 V 26 a 18 18 0 0 1 36 0 V 38" fill="none" stroke="#2c333a" strokeWidth={10}/><rect x={6} y={36} width={58} height={44} rx={8} fill="#2c333a"/></svg> : <Ch s={it.s ?? 68}>{it.n}</Ch>}
          {it.sub && !lock && <Ch s={it.ss ?? 26} style={{marginTop: 0}}>{it.sub}</Ch>}</div>
        {!lock && it.stars != null && <svg width={bw} height={60} style={{position: 'absolute', left: 0, top: bh - 34}}>{[0, 1, 2].map(k => <Star key={k} x={bw / 2 + (k - 1) * 52} y={30} r={k === 1 ? 26 : 22} on={k < it.stars && t >= ia + .3 + k * .12}/>)}</svg>}
        {it.label && <div style={{position: 'absolute', left: -18, width: bw + 36, top: bh + 10}}><Ch s={it.lbs ?? 28} wrap style={{width: '100%'}}>{it.label}</Ch></div>}</div>; })}</World>; };
// ---- the 2010 phone
const Phone = ({x = 250, y = 30, k = 1, children}) => <div style={{position: 'absolute', left: x, top: y, width: 520, height: 1020, transformOrigin: '0 0', transform: `scale(${k})`}}>
  <div style={{position: 'absolute', inset: 0, borderRadius: 78, background: 'linear-gradient(160deg,#2b2b2e,#0b0b0c)', boxShadow: '0 30px 70px rgba(0,0,0,.45), inset 0 0 0 5px #5d6066, inset 0 0 0 9px #17181a'}}/>
  <div style={{position: 'absolute', left: 215, top: 52, width: 90, height: 12, borderRadius: 6, background: '#2f3136'}}/><div style={{position: 'absolute', left: 222, top: 918, width: 76, height: 76, borderRadius: 38, border: '4px solid #3a3c41'}}/>
  <div style={{position: 'absolute', left: 34, top: 112, width: 452, height: 780, background: '#fff', overflow: 'hidden'}}>{children}</div></div>;
const AppIcon = ({s = 64, c1 = '#7fd0f5', c2 = '#3d9ed6', ours}) => <div style={{width: s, height: s, borderRadius: s * .22, background: `linear-gradient(180deg, ${c1}, ${c2})`, position: 'relative', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.4)', flex: 'none'}}>
  {ours && <svg width={s} height={s} viewBox="0 0 64 64" style={{position: 'absolute'}}><rect y={48} width={64} height={16} fill="#6fbf3a"/><g fill="none" stroke="#5a3210" strokeWidth={7} strokeLinecap="round"><path d="M32 52 V34 L22 16"/><path d="M32 34 L42 16"/></g><circle cx={46} cy={12} r={6} fill="#e23b2e"/></svg>}
  <div style={{position: 'absolute', left: -s * .2, top: -s * .7, width: s * 1.4, height: s * 1.1, borderRadius: '50%', background: 'rgba(255,255,255,.28)'}}/></div>;
const ICOL = [['#f6a04d', '#d9622b'], ['#9ad36a', '#4f9a3a'], ['#c59af0', '#7a4fc9'], ['#f27d9b', '#c83b63'], ['#6fd3d0', '#2e8f96'], ['#f2d45e', '#c99a1e'], ['#9aa7b8', '#566273'], ['#f08f6a', '#b8472a']];
const AbChart = ({t, c, mood, country = 'United Kingdom', from_ = 9, to = 1, climbAt, dur = 2.2, price, lines = [], head, big, bigAt, tab = 'Top Paid', name = 'Angry Birds', at = 0}) => { const ca = A(c, climbAt, 1.2); const p = lerp(from_, to, eio(seg(t, ca, ca + dur))); const rp = Math.round(p); const RH = 92; const off = Math.max(0, (p - 4.2)) * RH; const rows = [];
  for (let r = Math.max(1, rp - 8); r <= rp + 9; r++) { if (r === rp) continue; const sh = r > p ? 0 : 0; const ic = ICOL[r % ICOL.length]; rows.push(<div key={r} style={{position: 'absolute', left: 0, top: (r - 1) * RH - off + (r < rp ? 0 : 0), width: 452, height: RH, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', boxSizing: 'border-box', borderBottom: '1px solid #d9dbe0', background: r % 2 ? '#fff' : '#f3f4f7'}}>
      <div style={{width: 44, fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 26, color: '#8a8f99', textAlign: 'right'}}>{r}</div><AppIcon c1={ic[0]} c2={ic[1]}/><div style={{flex: 1}}><div style={{width: 150 + (r * 37) % 90, height: 16, borderRadius: 8, background: '#c9ccd3'}}/><div style={{width: 90 + (r * 23) % 60, height: 11, borderRadius: 6, background: '#dfe1e6', marginTop: 10}}/></div><div style={{width: 62, height: 28, borderRadius: 6, border: '1.5px solid #9fb4d6'}}/></div>); }
  const moving = t > ca && t < ca + dur;
  return <World t={t} mood={mood} sling={false}><Phone x={230} y={30}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 452, height: 26, background: '#1c1d21', color: '#fff', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 15, fontWeight: 700, textAlign: 'center', lineHeight: '26px'}}>9:41</div>
      <div style={{position: 'absolute', left: 0, top: 26, width: 452, height: 58, background: 'linear-gradient(180deg,#b5c2d6,#6f87ab)', borderBottom: '1px solid #3d4f6e', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0}}>{['Top Paid', 'Top Free', 'Top Grossing'].map((x, i) => <div key={i} style={{padding: '7px 13px', fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 16, color: '#fff', background: x === tab ? 'linear-gradient(180deg,#4a6a9e,#2f4f86)' : 'linear-gradient(180deg,#8fa3c2,#6f87ab)', border: '1px solid #33486e', borderRadius: i === 0 ? '7px 0 0 7px' : i === 2 ? '0 7px 7px 0' : 0, textShadow: '0 -1px 0 rgba(0,0,0,.4)'}}>{x}</div>)}</div>
      <div style={{position: 'absolute', left: 0, top: 85, width: 452, height: 695, overflow: 'hidden'}}>{rows}
        <div style={{position: 'absolute', left: 0, top: (p - 1) * RH - off, width: 452, height: RH, display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', boxSizing: 'border-box', background: '#fff7c9', boxShadow: moving ? '0 8px 22px rgba(0,0,0,.35)' : '0 0 0 2px #e8c84a inset', zIndex: 3}}>
          <div style={{width: 44, fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 26, color: '#444', textAlign: 'right'}}>{t >= ca + dur ? to : ''}</div><AppIcon ours/><div style={{flex: 1}}><div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 24, color: '#111'}}>{name}</div><div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 16, color: '#777', marginTop: 4}}>Games</div></div>
          {price && <div style={{padding: '4px 9px', borderRadius: 6, border: '1.5px solid #6f8fc4', color: '#3d64a8', fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 16}}>{price}</div>}</div></div>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: 452, height: 54, background: 'linear-gradient(180deg,#3a3a3d,#0d0d0e)', display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 34, height: 26, borderRadius: 6, background: i === 2 ? '#6fa6ee' : '#6a6c72'}}/>)}</div></Phone>
    <div style={{position: 'absolute', left: 820, width: 1040, top: 110, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={pop(t, A(c, at, 0) + .2)}><Ch s={40} c="#ffe14d">{country}</Ch></div>{head && <div style={{marginTop: 6, ...pop(t, A(c, at, 0) + .35)}}><Ch s={70}>{head}</Ch></div>}
      <div style={{marginTop: 20, ...pop(t, ca + dur, .4)}}><Ch s={300} c={to === 1 ? '#ffd23e' : '#fff'}>{'#' + to}</Ch></div>
      {lines.map((l, i) => <div key={i} style={{marginTop: 10, ...pop(t, A(c, l.at, 3 + i))}}><Ch s={l.s ?? 50} c={l.c || '#fff'}>{l.text}</Ch></div>)}</div></World>; };
// ---- ab_store: search results on a phone
const AbStore = ({t, c, mood, store = 'Google Play', query = 'angry birds', typeAt = .3, rows = [], head, lines = [], dark, at = 0}) => { const ta = A(c, typeAt, .3); const q = typed(query, t, ta, .8); const android = store === 'Google Play'; let y = 0;
  return <World t={t} mood={mood} sling={false}><Phone x={230} y={30}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 452, height: 26, background: android ? '#0f7a5a' : '#f2f2f4', color: android ? '#fff' : '#111', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 15, fontWeight: 700, textAlign: 'center', lineHeight: '26px'}}>9:41</div>
      <div style={{position: 'absolute', left: 0, top: 26, width: 452, height: 44, background: android ? '#12936c' : '#f2f2f4', color: android ? '#fff' : '#111', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 20, fontWeight: 700, lineHeight: '44px', paddingLeft: 16, boxSizing: 'border-box'}}>{store}</div>
      <div style={{position: 'absolute', left: 14, top: 82, width: 424, height: 48, borderRadius: 24, background: '#eceef2', border: '1px solid #d2d6dd', fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 22, color: '#222', lineHeight: '48px', paddingLeft: 22, boxSizing: 'border-box'}}>{q}{t > ta && t < ta + 1.4 && Math.floor(t * 3) % 2 === 0 ? '|' : ''}</div>
      <div style={{position: 'absolute', left: 0, top: 146, width: 452, height: 634}}>{rows.map((r, i) => { const ra = A(c, r.at, ta + 1 + i * .25); if (t < ra) return null; const gone = r.goneAt != null ? seg(t, A(c, r.goneAt), A(c, r.goneAt) + .5) : 0; const h = 104 * (1 - eo(gone)); const top = y; y += h; const rn = r.rename && t >= A(c, r.rename.at); const ttl = rn ? typed(r.rename.to, t, A(c, r.rename.at), .9) : r.title; const ic = ICOL[(i * 3 + 1) % ICOL.length];
        return <div key={i} style={{position: 'absolute', left: 0, top, width: 452, height: 104, opacity: (1 - gone) * seg(t, ra, ra + .3), transform: `translateX(${gone * 460}px)`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box', borderBottom: '1px solid #e3e5ea', background: r.hot ? '#fff7c9' : '#fff'}}>
          <AppIcon s={72} ours={r.ours} c1={r.ours ? undefined : ic[0]} c2={r.ours ? undefined : ic[1]}/><div style={{flex: 1, minWidth: 0}}><div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: r.ts ?? 21, color: '#111', whiteSpace: 'nowrap'}}>{ttl}</div><div style={{fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 15, color: '#777', marginTop: 5}}>{r.sub}</div></div>
          <div style={{padding: '6px 12px', borderRadius: 16, background: r.free ? '#e8f1ff' : '#12936c', color: r.free ? '#2a62c9' : '#fff', fontFamily: 'Helvetica, Arial, sans-serif', fontWeight: 700, fontSize: 16, flex: 'none'}}>{r.price}</div></div>; })}</div></Phone>
    <div style={{position: 'absolute', left: 820, width: 1040, top: 150, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>{head && <div style={pop(t, A(c, at, 0) + .2)}><Ch s={76}>{head}</Ch></div>}
      {lines.map((l, i) => <div key={i} style={{marginTop: l.mt ?? 22, ...pop(t, A(c, l.at, 2 + i))}}><Ch s={l.s ?? 54} c={l.c || '#fff'}>{l.text}</Ch></div>)}</div></World>; };
// ---- ab_tag: a cardboard price tag on a string
const AbTag = ({t, c, mood, prices = [], head, headAt, sub, subAt, x = 960, note, noteAt, at = 0, sling = false, w = 760}) => { const a = A(c, at, 0); const sw = Math.sin((t - a) * 1.7) * 5 * Math.exp(-(t - a) * .35) + Math.sin(t * .9) * 1.2; let cur = -1; prices.forEach((p, i) => { if (t >= A(c, p.at, .4 + i * 2)) cur = i; }); const drop = eo5(seg(t, a, a + .7));
  return <World t={t} mood={mood} sling={sling}><div style={{position: 'absolute', left: x, top: -40, width: 0, height: 0, transformOrigin: '0 0', transform: `translateY(${(drop - 1) * 900}px) rotate(${sw}deg)`}}>
      <div style={{position: 'absolute', left: -3, top: 0, width: 6, height: 300, background: '#f3ead8', boxShadow: '0 0 0 1.5px rgba(0,0,0,.25)'}}/>
      <div style={{position: 'absolute', left: -w / 2, top: 270, width: w, height: 470, background: 'linear-gradient(180deg,#e9c58a,#d7a961)', border: '9px solid #8a5424', borderRadius: 34, clipPath: 'polygon(18% 0, 82% 0, 100% 22%, 100% 100%, 0 100%, 0 22%)', boxShadow: 'inset 0 8px 0 rgba(255,255,255,.3)'}}/>
      <div style={{position: 'absolute', left: -26, top: 300, width: 52, height: 52, borderRadius: 26, background: '#4fb6ee', border: '8px solid #8a5424', boxSizing: 'border-box'}}/>
      <div style={{position: 'absolute', left: -w / 2, top: 372, width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {prices.map((p, i) => i < cur && i >= cur - 1 ? <div key={i} style={{position: 'relative', opacity: .9}}><Ch s={54} c="#f3dfc0">{p.text}</Ch><div style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 9, background: '#c0392b', borderRadius: 5, transform: 'rotate(-6deg)'}}/></div> : null)}
        {cur >= 0 && <div style={pop(t, A(c, prices[cur].at, .4 + cur * 2), .35)}><Ch s={prices[cur].s ?? 170} c={prices[cur].c || '#fff'}>{prices[cur].text}</Ch></div>}
        {cur >= 0 && prices[cur].sub && <div style={fin(t, A(c, prices[cur].at, 1) + .3, .3)}><Ch s={40} c="#ffe14d">{prices[cur].sub}</Ch></div>}</div></div>
    {head && <div style={{position: 'absolute', left: 0, width: 1920, top: 790, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><div style={pop(t, A(c, headAt, a + .6))}><Ch s={66}>{head}</Ch></div>{sub && <div style={{marginTop: 6, ...pop(t, A(c, subAt, a + 1.2))}}><Ch s={40} c="#ffe14d">{sub}</Ch></div>}</div>}</World>; };
// ---- ab_sketch: a sheet of paper, a pencil sketch of the idea (blocks only: the characters are not drawn)
const AbSketch = ({t, c, title, notes = [], at = 0, mood}) => { const a = A(c, at, 0); const dr = (i, d = .5) => { const k = seg(t, a + .5 + i * .28, a + .5 + i * .28 + d); return {strokeDasharray: 1400, strokeDashoffset: 1400 * (1 - k)}; }; const P = {fill: 'none', stroke: '#3b3f46', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round'};
  return <World t={t} mood={mood} sling={false}><AbsoluteFill style={{background: 'rgba(10,18,32,.35)'}}/><div style={{position: 'absolute', left: 300, top: 70, width: 1320, height: 900, background: '#fbf7ec', borderRadius: 6, boxShadow: '0 30px 80px rgba(0,0,0,.45)', transform: `rotate(${-1.6 + seg(t, a, a + 8) * .8}deg) scale(${lerp(.96, 1.01, seg(t, a, a + 9))})`, opacity: seg(t, a, a + .4), backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 43px, rgba(60,120,200,.12) 43px 45px)'}}>
      <svg width={1320} height={900} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 700 760 H 1240" {...P} style={dr(0)}/><path d="M 780 760 V 560 H 830 V 760 M 1010 760 V 560 H 1060 V 760 M 750 560 H 1090 V 510 H 750 Z" {...P} style={dr(1, .9)}/><path d="M 820 510 V 350 H 860 V 510 M 980 510 V 350 H 1020 V 510 M 790 350 H 1050 V 305 H 790 Z M 880 305 L 920 230 L 960 305" {...P} style={dr(3, .9)}/>
        <path d="M 1120 760 V 640 H 1210 V 760 M 1100 640 H 1230" {...P} style={dr(5, .6)}/>
        {[0, 1, 2].map(i => <circle key={i} cx={170 + i * 150} cy={690 - (i % 2) * 30} r={52} fill="none" stroke="#3b3f46" strokeWidth={5} strokeDasharray="14 12" opacity={seg(t, a + 2 + i * .2, a + 2.4 + i * .2)}/>)}
        <path d="M 560 520 q 70 -60 150 -20 m -34 -22 l 36 22 l -40 18" {...P} style={dr(7, .5)}/></svg>
      <div style={{position: 'absolute', left: 70, top: 44, fontFamily: TH.hand, fontSize: 62, color: '#2b2f36', transform: 'rotate(-2deg)'}}>{typed(title || '', t, a + .3, .8)}</div>
      {notes.map((n, i) => <div key={i} style={{position: 'absolute', left: n.x ?? 80, top: n.y ?? 200 + i * 80, fontFamily: TH.hand, fontSize: n.s ?? 44, color: n.c || '#2b2f36', transform: `rotate(${n.r ?? -1}deg)`, whiteSpace: 'pre'}}>{typed(n.text, t, A(c, n.at, a + 1.5 + i), n.type ?? .7)}</div>)}</div></World>; };
// ---- the chapter card: a wooden level sign
export const AbChapter = ({t, n, title, q, mood}) => { const md = mood || ['day', 'day', 'day', 'day', 'day', 'day', 'storm', 'dusk', 'night', 'dusk'][n] || 'day'; const T0 = 1.0, per = .06; const ty = typed(title, t, T0, title.length * per); const done = T0 + title.length * per; const drop = eo5(seg(t, .15, .9));
  const sh = [{at: done + 1.3, tx: 2100, ty: 300, h: 420, fly: 1.3}];
  return <World t={t} mood={md} sx={300} pouch={livePouch(t, sh, 300)} under={<Shots t={t} shots={sh} sx={300} ball={String(n)}/>}>
    <div style={{position: 'absolute', left: 520, top: 150, width: 1100, height: 560, transform: `translateY(${(drop - 1) * 800}px)`}}>
      <svg width={1100} height={760} style={{position: 'absolute', left: 0, top: 0}}><rect x={150} y={380} width={44} height={350} fill="#b9783a" stroke="#4a2a10" strokeWidth={8}/><rect x={906} y={380} width={44} height={350} fill="#b9783a" stroke="#4a2a10" strokeWidth={8}/>
        <rect x={10} y={10} width={1080} height={430} rx={30} fill="#e3ad62" stroke="#6b3d16" strokeWidth={12}/>{[110, 220, 330].map(y => <path key={y} d={`M 40 ${y} H 1060`} stroke="#c98d43" strokeWidth={5} strokeLinecap="round"/>)}
        {[[46, 46], [1054, 46], [46, 404], [1054, 404]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#6b3d16"/>)}
        {[0, 1, 2].map(i => <Star key={i} x={550 + (i - 1) * 120} y={356} r={i === 1 ? 50 : 42} on={t >= done + .4 + i * .22} k={t >= done + .4 + i * .22 ? lerp(1.3, 1, eo(seg(t, done + .4 + i * .22, done + .7 + i * .22))) : 1} rot={(i - 1) * 10}/>)}</svg>
      <div style={{position: 'absolute', left: 0, width: 1100, top: 44, display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Ch s={46} c="#ffe14d">{`Chapter ${n}`}</Ch><div style={{marginTop: 14, minHeight: 130}}><Ch s={title.length > 16 ? 92 : 116}>{ty || ' '}</Ch></div></div></div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 930, display: 'flex', justifyContent: 'center'}}><Ch s={50}>{typed(q || '', t, done + 1.1, 1.6)}</Ch></div></World>; };
export const ABK = {ab_tower: AbTower, ab_bars: AbBars, ab_pile: AbPile, ab_arc: AbArc, ab_stars: AbStars, ab_map: AbMap, ab_chart: AbChart, ab_store: AbStore, ab_tag: AbTag, ab_sketch: AbSketch};
