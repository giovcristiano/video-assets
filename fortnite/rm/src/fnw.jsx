// The Fortnite film's devices: the game's own world and screens, drawn as original designs for this video (no character or skin is drawn, nothing is copied pixel for pixel).
//   fn_map      the island map: the storm circle closing, the bus route as a timeline, pins, a players-remaining counter, a storm timer
//   fn_hud      the in-match screen over a real picture or the sky: players remaining, the feed, shield and health bars, materials, the hotbar
//   fn_build    walls stacked piece by piece as a bar chart (wood, brick, metal)
//   fn_pass     the battle pass tier track
//   fn_shop     the item shop grid with a price on every tile
//   fn_victory  the victory banner as a number reveal
//   fn_lobby    the lobby: tabs, party slots, the mode tile, the yellow button
//   fn_event    a live event in the sky: the rocket and the crack, the black hole, the concert stage
//   fn_bus      the bus crossing the sky, dropping years
//   fn_board    the tournament leaderboard
//   fn_phone    a phone: the two ways to pay, the store listing that disappears and returns
//   fn_bars     shield and health style meters, whole or in segments
//   fn_chest    a chest opening on a number
//   fn_tip      the loading screen tip: a quote typed over a real picture
//   fn_dos      era pieces: a 1991 text-mode screen, and the 2023 editor window
//   FnChapter   the chapter card: the map, the bus route with nine drops, the question typed
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const HF = 'Anton', BF = 'Barlow Condensed';
export const FN = {blue: '#1b6ff2', deep: '#0a2a8f', navy: '#071a55', sky: '#58c0ff', yellow: '#ffe93b', storm: '#8a3ff0', stormD: '#3a1380', hp: '#62dc3c', sh: '#39b8ff', white: '#ffffff', ink: '#0b1440'};
export const RAR = {c: ['#aab3bd', '#5c6670'], u: ['#8fe04a', '#2f7d16'], r: ['#56b9ff', '#1456b8'], e: ['#c77bff', '#5a1fa8'], l: ['#ffb45c', '#b3541a'], m: ['#ffe86b', '#b78a12'], x: ['#ff7b7b', '#a01c2c']};
const SH = '0 4px 0 rgba(6,16,60,.6), 0 12px 34px rgba(0,0,0,.4)';
const H = ({children, s = 120, c = '#fff', sk = -6, style, sh = SH}) => <div style={{fontFamily: HF, fontSize: s, color: c, lineHeight: 1.04, textTransform: 'uppercase', transform: `skewX(${sk}deg)`, textShadow: sh, letterSpacing: s > 80 ? 1 : .5, whiteSpace: 'pre-line', ...style}}>{children}</div>;
const B = ({children, s = 40, w = 600, c = '#fff', style, up: U}) => <div style={{fontFamily: BF, fontWeight: w, fontSize: s, color: c, lineHeight: 1.15, textTransform: U ? 'uppercase' : 'none', letterSpacing: U ? 1.5 : .2, textShadow: '0 2px 10px rgba(0,0,0,.45)', whiteSpace: 'pre-line', ...style}}>{children}</div>;
const fin = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
const up = (t, at, d = .5, dy = 26) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
const pop = (t, at, d = .32) => { const k = seg(t, at, at + d); const s = k <= 0 ? 0 : k < .7 ? lerp(.5, 1.08, eo(k / .7)) : lerp(1.08, 1, (k - .7) / .3); return {opacity: clamp(k * 3), transform: `scale(${s})`}; };
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
const rolled = (t, c, e, at) => { if (e.text != null) return e.text; const ra = A(c, e.runAt, at + .3), d = e.dur ?? 1.4; const k = eo(seg(t, ra, ra + d)); const v = lerp(e.from ?? 0, e.to ?? 0, k); return `${e.pre ?? ''}${num(v, e.dec || 0)}${e.unit ?? ''}`; };
// the lobby's blue: a deep gradient, a soft light, slanted streaks
export const Sky = ({t = 0, night, children, tone}) => <AbsoluteFill style={{background: night ? 'linear-gradient(180deg,#050a2a 0%,#141b63 55%,#3a2a8a 100%)' : tone === 'storm' ? 'linear-gradient(180deg,#1b0b4a 0%,#4a1f9c 55%,#7d48d8 100%)' : 'linear-gradient(180deg,#0b2fa8 0%,#1b6ff2 48%,#52b9ff 100%)', overflow: 'hidden'}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 60% at ${50 + Math.sin(t * .13) * 5}% 40%, rgba(255,255,255,.2) 0%, transparent 70%)`}}/>
  {[0, 1, 2, 3, 4].map(i => <div key={i} style={{position: 'absolute', left: -400 + i * 520 + ((t * 14) % 520), top: -200, width: 150 + i * 22, height: 1600, background: 'rgba(255,255,255,.045)', transform: 'rotate(24deg)'}}/>)}
  {children}</AbsoluteFill>;
const Photo = ({src, b = .5, t = 0, dur = 8, pos = '50% 50%', sat = 1}) => <AbsoluteFill style={{overflow: 'hidden', background: '#04081c'}}><Img src={staticFile(`a/photos/${src}.jpg`)} style={{width: 1920, height: 1080, objectFit: 'cover', objectPosition: pos, transform: `scale(${lerp(1.06, 1.0, clamp(t / Math.max(1, dur)))})`, filter: `brightness(${b}) saturate(${sat})`}}/></AbsoluteFill>;
const Back = ({bg, t, sd, b, night, tone}) => bg === 'none' ? null : bg && !['sky', 'night', 'storm'].includes(bg) ? <><Photo src={bg} b={b ?? .45} t={t} dur={sd}/><AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,30,120,.35), rgba(6,16,60,.55))'}}/></> : <Sky t={t} night={night || bg === 'night'} tone={tone || (bg === 'storm' ? 'storm' : undefined)}/>;
const Credit = ({children, t, at = .6}) => children ? <div style={{position: 'absolute', right: 30, bottom: 20, ...fin(t, at, .5)}}><B s={16} w={600} c={'rgba(255,255,255,.7)'}>{children}</B></div> : null;
const Slab = ({children, c = 'rgba(6,16,60,.78)', style, sk = -8, pad = '10px 26px'}) => <div style={{display: 'inline-block', background: c, transform: `skewX(${sk}deg)`, padding: pad, boxShadow: '0 8px 24px rgba(0,0,0,.35)', ...style}}><div style={{transform: `skewX(${-sk}deg)`}}>{children}</div></div>;
const Head = ({t, c, e, at, x = 110, y = 150, w = 800, align = 'left', s}) => <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align}}>
  {e.top && <div style={up(t, A(c, e.topAt, at + .1))}><Slab c={FN.yellow} pad={'6px 22px'}><B s={e.topS ?? 38} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}
  {(e.to != null || e.text != null) && <div style={{marginTop: 22, ...up(t, A(c, e.bigAt, e.to != null && e.runAt != null ? A(c, e.runAt) - .15 : at + .2))}}><H s={s ?? e.s ?? 200} c={e.c || '#fff'}>{rolled(t, c, e, at)}</H></div>}
  {e.sub && <div style={{marginTop: 20, ...up(t, A(c, e.subAt, at + .9))}}><B s={e.subS ?? 46} w={600}>{e.sub}</B></div>}
  {e.note && <div style={{marginTop: 14, ...up(t, A(c, e.noteAt, at + 1.6))}}><B s={32} w={600} c={'rgba(255,255,255,.82)'}>{e.note}</B></div>}</div>;

// ---- the island
const blob = (cx, cy, R, seed = 3, n = 72) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const r = R * (1 + .13 * Math.sin(a * 3 + seed) + .08 * Math.sin(a * 5 + seed * 2.3) + .05 * Math.sin(a * 9 + seed * 4.1) + .03 * Math.sin(a * 14 + seed)); p.push([cx + Math.cos(a) * r * 1.12, cy + Math.sin(a) * r * .92]); } return 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'; };
const Bus = ({x, y, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <line x1={0} y1={-34} x2={0} y2={-12} stroke="#fff" strokeWidth={3}/><ellipse cx={0} cy={-58} rx={30} ry={27} fill="#4fb4ff" stroke="#fff" strokeWidth={4}/><path d="M-30 -58 A30 27 0 0 1 30 -58" fill="#8fd2ff"/>
  <rect x={-36} y={-14} width={72} height={30} rx={7} fill="#1b55d8" stroke="#fff" strokeWidth={4}/><rect x={-28} y={-8} width={12} height={10} fill="#bfe4ff"/><rect x={-12} y={-8} width={12} height={10} fill="#bfe4ff"/><rect x={4} y={-8} width={12} height={10} fill="#bfe4ff"/><rect x={20} y={-8} width={9} height={10} fill="#ffe93b"/></g>;
export const Island = ({cx = 1240, cy = 540, R = 400, grid = true, seed = 3, o = 1}) => { const id = `isl${Math.round(cx)}${seed}`; return <g opacity={o}>
  <defs><clipPath id={id}><path d={blob(cx, cy, R, seed)}/></clipPath></defs>
  <path d={blob(cx, cy, R * 1.09, seed)} fill="rgba(120,215,255,.35)"/><path d={blob(cx, cy, R * 1.035, seed)} fill="#f0e2a6"/><path d={blob(cx, cy, R, seed)} fill="#58b947"/>
  <g clipPath={`url(#${id})`}>
    <ellipse cx={cx - R * .45} cy={cy - R * .4} rx={R * .42} ry={R * .3} fill="#eef6ff"/><ellipse cx={cx + R * .5} cy={cy + R * .42} rx={R * .46} ry={R * .34} fill="#e2c477"/>
    <ellipse cx={cx + R * .42} cy={cy - R * .38} rx={R * .36} ry={R * .28} fill="#2f8f3a"/><ellipse cx={cx - R * .38} cy={cy + R * .42} rx={R * .34} ry={R * .26} fill="#7fd05a"/>
    <path d={`M${cx - R * 1.2} ${cy - R * .1} C ${cx - R * .5} ${cy + R * .2}, ${cx - R * .1} ${cy - R * .3}, ${cx + R * .2} ${cy} S ${cx + R * .9} ${cy + R * .1}, ${cx + R * 1.3} ${cy - R * .2}`} fill="none" stroke="#3aa0f5" strokeWidth={R * .05} strokeLinecap="round"/>
    <ellipse cx={cx + R * .05} cy={cy - R * .02} rx={R * .13} ry={R * .1} fill="#3aa0f5"/>
    {[[-.2, -.55], [.1, .5], [-.62, .05], [.66, -.02], [.2, -.6], [-.1, .2]].map(([a, b2], i) => <rect key={i} x={cx + a * R - R * .05} y={cy + b2 * R - R * .04} width={R * .1} height={R * .08} fill="rgba(255,255,255,.55)" stroke="rgba(0,0,0,.25)" strokeWidth={2}/>)}
  </g>
  {grid && Array.from({length: 9}, (_, i) => <g key={i} opacity={.22}><line x1={cx - R * 1.2 + i * R * .3} y1={cy - R * 1.2} x2={cx - R * 1.2 + i * R * .3} y2={cy + R * 1.2} stroke="#fff" strokeWidth={2}/><line x1={cx - R * 1.2} y1={cy - R * 1.2 + i * R * .3} x2={cx + R * 1.2} y2={cy - R * 1.2 + i * R * .3} stroke="#fff" strokeWidth={2}/></g>)}
  {grid && 'ABCDEFGH'.split('').map((l, i) => <text key={l} x={cx - R * 1.2 + (i + .5) * R * .3} y={cy - R * 1.2 - 10} fill="rgba(255,255,255,.6)" fontFamily={BF} fontWeight={800} fontSize={24} textAnchor="middle">{l}</text>)}
  </g>; };
export const FnMap = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const wide = !!e.wide; const cx = e.cx ?? (wide ? 960 : 1300), cy = e.cy ?? 560, R = e.R ?? (wide ? 400 : 410);
  const st = e.storm; let sr = 9999, sx = cx, sy = cy; if (st) { const sa = A(c, st.at, at + .6); const k = eio(seg(t, sa, sa + (st.dur ?? 3))); sr = lerp((st.from ?? 1.5) * R, (st.to ?? .2) * R, k); sx = cx + (st.x ?? 0) * R * k; sy = cy + (st.y ?? 0) * R * k; }
  const bus = e.bus; let bp = null, P0, P1; if (bus) { P0 = bus.p0 || [cx - R * 1.9, cy + R * .75]; P1 = bus.p1 || [cx + R * 1.9, cy - R * .75]; const ss = bus.stops || []; const ba = A(c, bus.at, at + .3); const pts = [[ba, 0], ...ss.map((s, i) => [A(c, s.at, ba + 1 + i), s.f ?? (i + 1) / (ss.length + 1)])]; if (bus.endAt != null) pts.push([A(c, bus.endAt), 1]); let f = 0; for (let i = 0; i < pts.length - 1; i++) if (t >= pts[i][0]) f = lerp(pts[i][1], pts[i + 1][1], eio(seg(t, pts[i][0], pts[i + 1][0]))); if (pts.length === 1) f = seg(t, ba, ba + (bus.dur ?? 3)); bp = f; }
  const L = f => [lerp(P0[0], P1[0], f), lerp(P0[1], P1[1], f)]; const cnt = e.count, tm = e.timer;
  return <AbsoluteFill style={fin(t, at, .4)}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 90% at 60% 50%, #2f8df0 0%, #1556c4 60%, #0b2f8a 100%)'}}/>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, transform: `scale(${lerp(1.0, 1.035, clamp((t - at) / sd))})`}}>
      <Island cx={cx} cy={cy} R={R} seed={e.seed ?? 3} o={wide ? .55 : 1}/>
      {st && <><defs><mask id="stm"><rect width={1920} height={1080} fill="#fff"/><circle cx={sx} cy={sy} r={Math.max(0, sr)} fill="#000"/></mask></defs>
        <rect width={1920} height={1080} fill={FN.storm} opacity={.62 * seg(t, A(c, st.at, at + .6) - .5, A(c, st.at, at + .6))} mask="url(#stm)"/>
        <circle cx={sx} cy={sy} r={Math.max(0, sr)} fill="none" stroke="#fff" strokeWidth={6} opacity={seg(t, A(c, st.at, at + .6) - .5, A(c, st.at, at + .6))}/></>}
      {bus && <><line x1={P0[0]} y1={P0[1]} x2={P1[0]} y2={P1[1]} stroke="rgba(255,255,255,.35)" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round"/>
        <line x1={P0[0]} y1={P0[1]} x2={L(bp)[0]} y2={L(bp)[1]} stroke="#fff" strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round"/>
        {(bus.stops || []).map((s, i) => { const f = s.f ?? (i + 1) / (bus.stops.length + 1); const [x, y] = L(f); const sa = A(c, s.at, 0); const k = seg(t, sa - .05, sa + .25); return <circle key={i} cx={x} cy={y} r={lerp(8, 17, k)} fill={k > 0 ? FN.yellow : 'rgba(255,255,255,.5)'} stroke={FN.ink} strokeWidth={5}/>; })}
        <Bus x={L(bp)[0]} y={L(bp)[1] - 6} s={e.busS ?? 1.5}/></>}
      {(e.pins || []).map((p, i) => { const pa = A(c, p.at, at + .5 + i * .3); if (t < pa) return null; const x = cx + (p.x ?? 0) * R, y = cy + (p.y ?? 0) * R; const k = eo5(seg(t, pa, pa + .4)); return <g key={i} transform={`translate(${x} ${y - (1 - k) * 60})`} opacity={clamp(k * 2)}><path d="M0 0 L-16 -30 A22 22 0 1 1 16 -30 Z" fill={p.c || FN.yellow} stroke={FN.ink} strokeWidth={5}/><circle cx={0} cy={-42} r={8} fill={FN.ink}/></g>; })}
    </svg>
    {bus && (bus.stops || []).map((s, i) => { const f = s.f ?? (i + 1) / (bus.stops.length + 1); const [x, y] = L(f); const sa = A(c, s.at, 0); if (t < sa) return null; const below = s.below ?? (i % 2 === 1); return <div key={i} style={{position: 'absolute', left: x - 215, width: 430, top: below ? y + 34 : undefined, bottom: below ? undefined : 1080 - y + 74, textAlign: 'center', ...pop(t, sa)}}>
      <Slab pad={'8px 22px'} sk={-4}><H s={s.s ?? 64} c={FN.yellow} sk={0}>{s.label}</H>{s.sub && <B s={30} w={600} style={{marginTop: 4}}>{s.sub}</B>}</Slab></div>; })}
    {(e.pins || []).map((p, i) => { const pa = A(c, p.at, at + .5 + i * .3); if (t < pa || !p.label) return null; const x = cx + (p.x ?? 0) * R, y = cy + (p.y ?? 0) * R; return <div key={i} style={{position: 'absolute', left: x + (p.left ? -440 : 30), width: 410, top: y - 80, textAlign: p.left ? 'right' : 'left', ...up(t, pa + .15)}}><Slab><B s={p.s ?? 38} w={800} up>{p.label}</B>{p.sub && <B s={28} w={600} c={'rgba(255,255,255,.85)'}>{p.sub}</B>}</Slab></div>; })}
    <Head t={t} c={c} e={e} at={at} x={wide ? 260 : 100} y={e.hy ?? (wide ? 60 : 170)} w={wide ? 1400 : 760} align={wide ? 'center' : 'left'} s={e.s ?? (wide ? 110 : 180)}/>
    {cnt && <div style={{position: 'absolute', right: 70, top: 56, ...up(t, A(c, cnt.at, at + .3))}}><Slab pad={'10px 28px'}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><svg width={46} height={50}><circle cx={23} cy={13} r={11} fill="#fff"/><path d="M4 50 Q4 26 23 26 Q42 26 42 50 Z" fill="#fff"/></svg><H s={76} sk={0}>{num(lerp(cnt.from ?? 100, cnt.to ?? 1, eio(seg(t, A(c, cnt.runAt, A(c, cnt.at, at + .3) + .4), A(c, cnt.runAt, A(c, cnt.at, at + .3) + .4) + (cnt.dur ?? 2.5)))))}</H></div>{cnt.label && <B s={26} w={800} up c={'rgba(255,255,255,.85)'}>{cnt.label}</B>}</Slab></div>}
    {tm && <div style={{position: 'absolute', left: 0, width: 1920, top: e.ty ?? 52, textAlign: 'center', ...up(t, A(c, tm.at, at + .3))}}><Slab c={'rgba(58,19,128,.9)'} pad={'10px 34px'}>{tm.label && <B s={28} w={800} up c={'#d9c4ff'}>{tm.label}</B>}<H s={tm.s ?? 90} sk={0}>{tm.text != null ? tm.text : `${tm.pre ?? ''}${num(lerp(tm.from ?? 0, tm.to ?? 0, eo(seg(t, A(c, tm.runAt, A(c, tm.at, at + .3) + .3), A(c, tm.runAt, A(c, tm.at, at + .3) + .3) + (tm.dur ?? 2)))), tm.dec || 0)}${tm.unit ?? ''}`}</H></Slab></div>}
    <Credit t={t}>{e.credit}</Credit>
  </AbsoluteFill>; };

// ---- the in-match screen
const MAT = {wood: ['#c98d4b', '#7a4a22'], brick: ['#b5553c', '#6e2f20'], metal: ['#9aa7b4', '#55606b']};
const Piece = ({mat = 'wood', s = 120, ghost = 0}) => { const [a, b2] = MAT[mat] || MAT.wood; const pat = mat === 'wood' ? `linear-gradient(45deg, transparent 45%, rgba(90,50,20,.5) 45% 55%, transparent 55%), repeating-linear-gradient(0deg, rgba(0,0,0,.14) 0 3px, transparent 3px ${s / 4}px)` : mat === 'brick' ? `repeating-linear-gradient(0deg, rgba(255,235,220,.5) 0 3px, transparent 3px ${s / 5}px), repeating-linear-gradient(90deg, rgba(255,235,220,.35) 0 3px, transparent 3px ${s / 2.5}px)` : `linear-gradient(135deg, rgba(255,255,255,.4) 0 18%, transparent 18% 60%, rgba(255,255,255,.2) 60% 70%, transparent 70%), radial-gradient(circle at 12% 12%, rgba(0,0,0,.4) 0 4px, transparent 5px), radial-gradient(circle at 88% 88%, rgba(0,0,0,.4) 0 4px, transparent 5px)`;
  return <div style={{width: s, height: s, boxSizing: 'border-box', border: `${Math.max(4, s * .05)}px solid ${ghost ? 'rgba(255,255,255,.9)' : b2}`, background: ghost ? 'rgba(80,170,255,.35)' : `${pat}, ${a}`, boxShadow: ghost ? 'none' : 'inset 0 -8px 0 rgba(0,0,0,.15)'}}/>; };
const MatIcon = ({k = 'wood', s = 64}) => <div style={{width: s, height: s, transform: 'rotate(-6deg)'}}><Piece mat={k} s={s}/></div>;
export const FnHud = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const cnt = e.count;
  return <AbsoluteFill style={fin(t, at, .4)}>
    <Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b} night={e.night}/>
    {e.bg && e.dim ? <AbsoluteFill style={{background: `rgba(4,10,40,${e.dim})`}}/> : null}
    {(e.to != null || e.text != null || e.top) && <Head t={t} c={c} e={e} at={at} x={160} y={e.hy ?? 250} w={1600} align={'center'} s={e.s ?? 230}/>}
    {cnt && <div style={{position: 'absolute', right: 70, top: 56, ...up(t, A(c, cnt.at, at + .2))}}><Slab pad={'10px 28px'}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><svg width={46} height={50}><circle cx={23} cy={13} r={11} fill="#fff"/><path d="M4 50 Q4 26 23 26 Q42 26 42 50 Z" fill="#fff"/></svg><H s={cnt.s ?? 84} sk={0}>{cnt.text != null ? cnt.text : num(lerp(cnt.from ?? 100, cnt.to ?? 1, eio(seg(t, A(c, cnt.runAt, at + .6), A(c, cnt.runAt, at + .6) + (cnt.dur ?? 2.5)))))}</H></div>{cnt.label && <B s={26} w={800} up c={'rgba(255,255,255,.85)'}>{cnt.label}</B>}</Slab></div>}
    {e.feed && <div style={{position: 'absolute', left: 90, top: e.feedY ?? 60, width: e.feedW ?? 900, transform: 'scale(1.15)', transformOrigin: '0 0'}}>{e.feed.map((r, i) => { const ra = A(c, r.at, at + .5 + i * .6); if (t < ra) return null; const k = eo5(seg(t, ra, ra + .35)); return <div key={i} style={{marginBottom: 12, opacity: clamp(k * 2), transform: `translateX(${(1 - k) * -60}px)`}}><Slab pad={'8px 22px'} c={r.hot ? 'rgba(138,63,240,.9)' : 'rgba(6,16,60,.78)'}><B s={e.feedS ?? 38} w={600}><span style={{color: r.c || FN.yellow, fontWeight: 800}}>{r.who}</span>{r.who ? ' ' : ''}{r.text}</B></Slab></div>; })}</div>}
    {e.bars && <div style={{position: 'absolute', left: 70, bottom: 70, width: e.barW ?? 760}}>{e.bars.map((r, i) => { const ra = A(c, r.at, at + .4 + i * .3); const k = eo(seg(t, ra, ra + (r.dur ?? 1.2))); return <div key={i} style={{marginTop: 16, ...fin(t, ra - .2, .3)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}><B s={32} w={800} up>{r.label}</B><H s={50} sk={0}>{r.text != null ? r.text : `${r.pre ?? ''}${num((r.to ?? 0) * k, r.dec || 0)}${r.unit ?? ''}`}</H></div>
      <div style={{height: 34, background: 'rgba(4,10,40,.7)', border: '3px solid rgba(255,255,255,.85)', transform: 'skewX(-12deg)', marginTop: 4}}><div style={{height: '100%', width: `${clamp((r.v ?? 1) * k) * 100}%`, background: r.c || (i === 0 ? FN.sh : FN.hp)}}/></div></div>; })}</div>}
    {e.mats && <div style={e.bars ? {position: 'absolute', right: 70, bottom: 70, display: 'flex', gap: 34} : {position: 'absolute', left: 0, width: 1920, top: e.matY ?? 420, display: 'flex', justifyContent: 'center', gap: e.matGap ?? 150}}>{e.mats.map((m, i) => { const ma = A(c, m.at, at + .5 + i * .4); const k = eo(seg(t, ma, ma + (m.dur ?? 1.1))); return <div key={i} style={{textAlign: 'center', ...up(t, ma - .15)}}><div style={{display: 'flex', justifyContent: 'center'}}><MatIcon k={m.k} s={m.is ?? 96}/></div><H s={m.s ?? 70} sk={0} style={{marginTop: 12}}>{m.text != null ? m.text : `${m.pre ?? ''}${num((m.to ?? 0) * k, m.dec || 0)}${m.unit ?? ''}`}</H>{m.label && <B s={28} w={800} up c={'rgba(255,255,255,.9)'}>{m.label}</B>}</div>; })}</div>}
    {e.slots && <div style={{position: 'absolute', left: 0, width: 1920, bottom: e.slotY ?? 70, display: 'flex', justifyContent: 'center', gap: 16}}>{e.slots.map((s, i) => { const sa = A(c, s.at, at + .5 + i * .35); const [a, b2] = RAR[s.rar || 'r']; const on = t >= sa; return <div key={i} style={{width: e.slotW ?? 250, height: e.slotH ?? 200, boxSizing: 'border-box', border: `5px solid ${on ? '#fff' : 'rgba(255,255,255,.35)'}`, background: on ? `linear-gradient(180deg, ${a}, ${b2})` : 'rgba(4,10,40,.55)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 10, ...(on ? pop(t, sa) : {})}}>{on && <><H s={s.s ?? 58} sk={0} style={{textAlign: 'center'}}>{s.label}</H>{s.sub && <B s={28} w={800} up style={{textAlign: 'center', marginTop: 6}}>{s.sub}</B>}</>}</div>; })}</div>}
    <Credit t={t}>{e.credit}</Credit>
  </AbsoluteFill>; };

// ---- walls stacked as a bar chart
export const FnBuild = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const mx = Math.max(...its.map(i => i.n || 1)); const P = e.p ?? Math.min(150, Math.floor(600 / mx)); const gap = e.gap ?? Math.min(300, 1500 / its.length); const x0 = 960 - gap * (its.length - 1) / 2;
  return <AbsoluteFill style={fin(t, at, .4)}><Sky t={t}/>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(180deg,#63c94d,#2f8f3a)', borderTop: '10px solid #8be06a'}}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 50, textAlign: 'center'}}>{e.title && <div style={up(t, at + .1)}><Slab c={FN.yellow} pad={'6px 24px'}><B s={40} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.title}</B></Slab></div>}</div>
    {its.map((it, j) => { const ia = A(c, it.at, at + .6 + j * .8); const x = x0 + j * gap; const n = it.n || 1; const per = it.per ?? Math.min(.14, 1.1 / n); const done = ia + n * per;
      return <React.Fragment key={j}>
        {Array.from({length: n}, (_, i) => { const pa = ia + i * per; const g = t < pa; const d = t - pa; const y = g ? 0 : (d < .18 ? lerp(-90, 0, (d / .18) ** 2) : 0); return <div key={i} style={{position: 'absolute', left: x - P / 2, top: 880 - (i + 1) * P + y, opacity: g ? .5 * seg(t, at + .2, at + .6) : 1}}><Piece mat={it.mat || e.mat || 'wood'} s={P} ghost={g ? 1 : 0}/></div>; })}
        <div style={{position: 'absolute', left: x - gap / 2, width: gap, top: 880 - n * P - (it.vs ?? e.vs ?? 96) - 26, textAlign: 'center', ...pop(t, done)}}><H s={it.vs ?? e.vs ?? 96}>{it.text}</H></div>
        <div style={{position: 'absolute', left: x - gap / 2, width: gap, top: 906, textAlign: 'center', ...up(t, ia - .3)}}><B s={e.ls ?? 44} w={800} up>{it.label}</B>{it.sub && <B s={28} w={600} c={'rgba(255,255,255,.9)'}>{it.sub}</B>}</div></React.Fragment>; })}
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: 130, textAlign: 'center', ...up(t, A(c, e.subAt, at + .5))}}><B s={40} w={600}>{e.sub}</B></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the battle pass track
const Lock = ({s = 50}) => <svg width={s} height={s} viewBox="0 0 50 50"><rect x={9} y={22} width={32} height={24} rx={4} fill="rgba(255,255,255,.4)"/><path d="M16 22 V15 a9 9 0 0 1 18 0 V22" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth={5}/></svg>;
export const FnPass = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ts = e.tiers || []; const n = ts.length; const W = e.w ?? Math.min(330, Math.floor(1720 / n) - 18); const Ht = (e.h ?? 340) * 1.25; const tot = n * (W + 18) - 18; const x0 = 960 - tot / 2; const ats = ts.map((x, i) => A(c, x.at, at + .8 + i * .8)); let f = 0; ts.forEach((x, i) => { f = Math.max(f, (i + eo(seg(t, ats[i] - .35, ats[i]))) / n * (t >= ats[i] - .35 ? 1 : 0)); });
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${e.zk ?? Math.min(1.25, 1760 / tot)})`, transformOrigin: '50% 50%'}}>
    <div style={{position: 'absolute', left: x0, top: e.ty ?? 150, ...up(t, at + .1)}}><H s={e.ts ?? 110}>{e.title}</H>{e.sub && <B s={40} w={600} style={{marginTop: 8}}>{e.sub}</B>}</div>
    {ts.map((x, i) => { const on = t >= ats[i]; const [a, b2] = RAR[x.rar || ['u', 'r', 'e', 'l', 'm'][i % 5]]; return <div key={i} style={{position: 'absolute', left: x0 + i * (W + 18), top: e.y ?? 450, width: W, height: Ht}}>
      <div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', border: `5px solid ${on ? '#fff' : 'rgba(255,255,255,.3)'}`, background: on ? `linear-gradient(180deg, ${a}, ${b2})` : 'rgba(4,10,40,.6)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 14, ...(on ? pop(t, ats[i]) : {})}}>
        {on ? <><H s={x.s ?? e.s ?? 74} sk={0} style={{textAlign: 'center'}}>{x.label}</H>{x.sub && <B s={e.ss ?? 32} w={800} style={{textAlign: 'center', marginTop: 10}}>{x.sub}</B>}</> : <Lock s={70}/>}</div>
      <div style={{position: 'absolute', left: -5, top: -44, background: on ? FN.yellow : 'rgba(255,255,255,.25)', padding: '2px 16px', transform: 'skewX(-10deg)'}}><B s={30} w={800} c={on ? FN.ink : '#fff'} up style={{textShadow: 'none'}}>{x.n ?? i + 1}</B></div></div>; })}
    <div style={{position: 'absolute', left: x0, top: (e.y ?? 450) + Ht + 34, width: tot, height: 26, background: 'rgba(4,10,40,.7)', border: '3px solid rgba(255,255,255,.8)', transform: 'skewX(-12deg)'}}><div style={{height: '100%', width: `${clamp(f) * 100}%`, background: FN.yellow}}/></div>
    {e.note && <div style={{position: 'absolute', left: x0, top: (e.y ?? 450) + Ht + 84, ...up(t, A(c, e.noteAt, ats[n - 1] + .6))}}><B s={38} w={600}>{e.note}</B></div>}</div>
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the item shop
const Coin = ({s = 40}) => <svg width={s} height={s} viewBox="0 0 40 40"><circle cx={20} cy={20} r={18} fill="#bfe6ff" stroke="#fff" strokeWidth={3}/><path d="M11 12 L20 30 L29 12" fill="none" stroke="#1456b8" strokeWidth={5} strokeLinejoin="round"/></svg>;
export const FnShop = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const cols = e.cols ?? its.length; const W = e.w ?? Math.min(420, Math.floor(1720 / cols) - 22); const Ht = e.h ?? 430; const rows = Math.ceil(its.length / cols); const tot = cols * (W + 22) - 22; const x0 = 960 - tot / 2; const y0 = e.y ?? (rows > 1 ? 250 : 410);
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${e.zk ?? Math.min(1.3, 1760 / tot)})`, transformOrigin: '50% 48%'}}>
    <div style={{position: 'absolute', left: x0, right: 1920 - x0 - tot, top: e.ty ?? 190, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', ...up(t, at + .1)}}><div><H s={e.ts ?? 96}>{e.title}</H>{e.sub && <B s={38} w={600} style={{marginTop: 6}}>{e.sub}</B>}</div>
      {e.bal && <Slab pad={'8px 22px'}><div style={{display: 'flex', alignItems: 'center', gap: 12}}><Coin s={44}/><H s={52} sk={0}>{e.bal}</H></div></Slab>}</div>
    {its.map((it, i) => { const ia = A(c, it.at, at + .6 + i * .6); if (t < ia) return null; const [a, b2] = RAR[it.rar || 'r']; const out = it.outAt != null ? seg(t, A(c, it.outAt), A(c, it.outAt) + .4) : 0; return <div key={i} style={{position: 'absolute', left: x0 + (i % cols) * (W + 22), top: y0 + Math.floor(i / cols) * (Ht + 22), width: W, height: Ht, ...pop(t, ia), filter: out ? `grayscale(${out}) brightness(${1 - out * .5})` : undefined}}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 90% 70% at 50% 35%, ${a}, ${b2})`, border: '5px solid #fff', boxSizing: 'border-box', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -40, top: -60, width: 120, height: 700, background: 'rgba(255,255,255,.12)', transform: 'rotate(24deg)'}}/>
        <div style={{position: 'absolute', left: 16, right: 16, top: 28, textAlign: 'center'}}><H s={it.s ?? e.s ?? 84} sk={0}>{it.to != null ? rolled(t, c, it, ia) : it.name}</H>{it.sub && <B s={e.ss ?? 34} w={800} style={{marginTop: 12}}>{it.sub}</B>}</div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(4,10,40,.82)', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>{it.coin !== false && e.coin !== false && <Coin s={40}/>}<H s={e.ps ?? 50} sk={0} c={it.pc || '#fff'}>{it.price}</H></div></div>
      {it.tag && <div style={{position: 'absolute', left: -8, top: -22, background: it.tagC || FN.yellow, padding: '2px 16px', transform: 'skewX(-10deg) rotate(-3deg)'}}><B s={30} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{it.tag}</B></div>}</div>; })}</div>
    {e.note && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 56, textAlign: 'center', ...up(t, A(c, e.noteAt, at + 3))}}><B s={44} w={600}>{e.note}</B></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the victory banner
export const FnVictory = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const k = eo5(seg(t, at, at + .5));
  return <AbsoluteFill style={fin(t, at, .3)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b ?? .4} night={e.night}/>
    <AbsoluteFill style={{background: `repeating-conic-gradient(from ${t * 5}deg at 50% 46%, rgba(255,255,255,.09) 0 6deg, transparent 6deg 14deg)`, opacity: e.rays ?? 1}}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: e.y ?? 220, textAlign: 'center', transform: `scale(${lerp(1.5, 1, k)})`}}>
      {e.top && <div><Slab c={FN.yellow} pad={'6px 28px'}><B s={e.topS ?? 46} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}
      <div style={{marginTop: 24, ...(e.to != null && e.runAt != null ? fin(t, A(c, e.runAt) - .15, .2) : {})}}><H s={e.s ?? 300} c={e.c || '#fff'} sh={'0 8px 0 rgba(6,16,60,.7), 0 20px 50px rgba(0,0,0,.45)'}>{rolled(t, c, e, at)}</H></div>
      {e.sub && <div style={{marginTop: 22, ...up(t, A(c, e.subAt, at + 1.2))}}><H s={e.subS ?? 70} c={FN.yellow}>{e.sub}</H></div>}
      {e.note && <div style={{marginTop: 18, ...up(t, A(c, e.noteAt, at + 2))}}><B s={40} w={600}>{e.note}</B></div>}</div>
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the lobby
export const FnLobby = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const tabs = e.tabs || ['Play', 'Battle Pass', 'Locker', 'Item Shop']; const pa = e.pressAt != null ? A(c, e.pressAt) : null; const pk = pa != null ? seg(t, pa, pa + .12) - seg(t, pa + .12, pa + .3) : 0; const fa = e.flipAt != null ? A(c, e.flipAt) : null; const fl = fa != null && t >= fa;
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <div style={{position: 'absolute', left: 70, top: 40, display: 'flex', gap: 46}}>{tabs.map((x, i) => <div key={i} style={{borderBottom: i === (e.tab ?? 0) ? `6px solid ${FN.yellow}` : '6px solid transparent', paddingBottom: 6}}><B s={36} w={800} up c={i === (e.tab ?? 0) ? '#fff' : 'rgba(255,255,255,.6)'}>{x}</B></div>)}</div>
    {e.slots && <div style={{position: 'absolute', left: 70, top: 190}}>{e.slots.map((s, i) => { const sa = A(c, s.at, at + .4 + i * .3); const on = t >= sa; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18, opacity: on ? 1 : .45}}>
      <div style={{width: 84, height: 84, boxSizing: 'border-box', border: '4px solid #fff', background: on ? (s.c || FN.yellow) : 'rgba(4,10,40,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'skewX(-8deg)'}}><H s={50} sk={0} c={on ? FN.ink : '#fff'} sh={'none'}>{on ? (s.n ?? i + 1) : '+'}</H></div>
      {on && <div style={up(t, sa)}><B s={s.s ?? 42} w={800} up>{s.label}</B>{s.sub && <B s={28} w={600} c={'rgba(255,255,255,.85)'}>{s.sub}</B>}</div>}</div>; })}</div>}
    <div style={{position: 'absolute', left: e.slots ? 760 : 360, right: e.slots ? 110 : 360, top: e.my ?? 210, textAlign: e.slots ? 'left' : 'center'}}>
      {e.top && <div style={up(t, at + .15)}><Slab c={FN.yellow} pad={'6px 22px'}><B s={38} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}
      <div style={{marginTop: 20, ...up(t, A(c, e.titleAt, at + .3))}}><H s={e.s ?? 150}>{e.title}</H></div>
      {e.sub && <div style={{marginTop: 16, ...up(t, A(c, e.subAt, at + .8))}}><B s={46} w={600}>{e.sub}</B></div>}
      {e.price && <div style={{marginTop: 30, ...up(t, A(c, e.priceAt, at + 1.2))}}><Slab pad={'10px 30px'} c={fl ? (e.flipC || FN.hp) : 'rgba(6,16,60,.82)'}><H s={e.priceS ?? 110} sk={0} c={fl ? FN.ink : '#fff'} sh={fl ? 'none' : SH} style={fl ? pop(t, fa) : {}}>{fl ? e.price2 : e.price}</H>{(fl ? e.priceSub2 : e.priceSub) && <B s={30} w={800} up c={fl ? FN.ink : 'rgba(255,255,255,.85)'} style={{textShadow: 'none'}}>{fl ? e.priceSub2 : e.priceSub}</B>}</Slab></div>}</div>
    <div style={{position: 'absolute', right: 70, bottom: 64, textAlign: 'right'}}>
      {e.mode && <div style={{marginBottom: 12, ...up(t, at + .3)}}><Slab pad={'8px 24px'}><B s={34} w={800} up>{e.mode}</B></Slab></div>}
      <div style={{display: 'inline-block', background: pk > 0 ? '#fff6a8' : FN.yellow, padding: '14px 70px', transform: `skewX(-8deg) scale(${1 - pk * .06})`, boxShadow: '0 8px 0 #b79a12, 0 18px 40px rgba(0,0,0,.4)'}}><H s={84} sk={0} c={FN.ink} sh={'none'}>{pa != null && t > pa + .3 && e.btn2 ? e.btn2 : (e.btn || 'Play')}</H></div></div>
    {e.news && <div style={{position: 'absolute', left: 70, bottom: 64, width: e.newsW ?? 900, ...up(t, A(c, e.newsAt, at + 1.5))}}><Slab pad={'12px 26px'}><B s={26} w={800} up c={FN.yellow}>{e.newsTop || 'News'}</B><B s={e.newsS ?? 40} w={600}>{e.news}</B></Slab></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- a live event in the sky
export const FnEvent = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const mode = e.mode || 'rocket'; const ga = A(c, e.goAt, at + 2); const hud = <Head t={t} c={c} e={e} at={at} x={160} y={e.hy ?? 110} w={1600} align={'center'} s={e.s ?? 170}/>;
  const stars = Array.from({length: 70}, (_, i) => <div key={i} style={{position: 'absolute', left: rnd(i) * 1920, top: rnd(i + 99) * 760, width: 3 + rnd(i + 5) * 3, height: 3 + rnd(i + 5) * 3, borderRadius: 9, background: '#fff', opacity: .3 + .5 * Math.abs(Math.sin(t * (1 + rnd(i)) + i))}}/>);
  if (mode === 'hole') { const ha = A(c, e.holeAt, at + .2); const k = eo(seg(t, ha, ha + 1.2)); return <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{opacity: 1 - k}}><Sky t={t} night/>{stars}</AbsoluteFill>
    <div style={{position: 'absolute', left: 960 - 90, top: 470 - 90, width: 180, height: 180, borderRadius: 999, background: '#000', boxShadow: `0 0 ${50 + 14 * Math.sin(t * 2)}px ${14 + 4 * Math.sin(t * 2)}px rgba(90,170,255,.85), inset 0 0 30px rgba(120,190,255,.5)`, transform: `scale(${lerp(4, 1, k)})`, opacity: seg(t, ha, ha + .4)}}/>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 690, textAlign: 'center', ...up(t, A(c, e.bigAt, ha + 1.4))}}><H s={e.s ?? 130}>{rolled(t, c, e, ha + 1.2)}</H>{e.sub && <B s={44} w={600} style={{marginTop: 14}}>{e.sub}</B>}</div>
    {e.top && <div style={{position: 'absolute', left: 0, width: 1920, top: 110, textAlign: 'center', ...up(t, at + .2)}}><Slab c={FN.yellow} pad={'6px 22px'}><B s={40} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}</AbsoluteFill>; }
  if (mode === 'stage') { const beams = [-50, -28, -10, 10, 28, 50]; return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'night'} t={t - at} sd={sd} b={e.b ?? .3} night/>{!e.bg && stars}
    {beams.map((a, i) => <div key={i} style={{position: 'absolute', left: 960 - 60, top: 1010, width: 120, height: 1300, transformOrigin: '50% 0%', transform: `rotate(${180 + a + 8 * Math.sin(t * 1.3 + i)}deg)`, background: `linear-gradient(180deg, ${['#ff5ea8', '#58c0ff', '#ffe93b', '#8a3ff0', '#62dc3c', '#ff9a3b'][i]}aa, transparent 85%)`, clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)', mixBlendMode: 'screen'}}/>)}
    <div style={{position: 'absolute', left: 560, bottom: 0, width: 800, height: 90, background: 'linear-gradient(180deg,#1a1f5a,#070a26)', borderTop: '8px solid #ff5ea8', transform: 'perspective(600px) rotateX(30deg)'}}/>
    {hud}<Credit t={t}>{e.credit}</Credit></AbsoluteFill>; }
  const rk = eio(seg(t, ga, ga + 1.6)); const ck = eo(seg(t, ga + 1.5, ga + 2.3)); const cd = Math.max(0, Math.ceil((ga - t)));
  return <AbsoluteFill style={fin(t, at, .4)}>{!e.bare && <Sky t={t} night/>}{stars}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{!e.bare && <Island cx={960} cy={1240} R={520} grid={false} seed={5}/>}
      {t >= ga && <><path d={`M1180 ${1000} Q 1150 ${lerp(1000, 500, rk)} ${lerp(1180, 1010, rk)} ${lerp(1000, 250, rk)}`} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth={10} strokeLinecap="round" opacity={1 - ck * .6}/>
        <g transform={`translate(${lerp(1180, 1010, rk)} ${lerp(1000, 250, rk)}) rotate(${lerp(0, -22, rk)})`} opacity={1 - ck}><path d="M0 -44 Q18 -14 14 30 L-14 30 Q-18 -14 0 -44Z" fill="#e9eef7" stroke="#0b1440" strokeWidth={4}/><path d="M-14 12 L-30 34 L-14 30Z M14 12 L30 34 L14 30Z" fill="#e0483a" stroke="#0b1440" strokeWidth={4}/><path d="M-9 30 Q0 70 9 30Z" fill="#ffb13b"/></g></>}
      {ck > 0 && <g opacity={ck}><path d={`M1010 250 l-40 -60 l30 -50 l-50 -70 M1010 250 l50 40 l-20 60 l60 50 M1010 250 l-70 30 l-40 70 M1010 250 l80 -40 l60 10`} fill="none" stroke="#bfe9ff" strokeWidth={lerp(4, 12, ck)} strokeLinejoin="bevel" style={{filter: 'drop-shadow(0 0 18px #58c0ff)'}}/></g>}</svg>
    {e.countdown !== false && t < ga && <div style={{position: 'absolute', left: 0, width: 1920, top: 130, textAlign: 'center'}}><H s={220} sk={0}>{`0:${String(cd).padStart(2, '0')}`}</H></div>}
    {hud}<Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the bus crossing the sky, dropping years
export const FnBus = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const n = its.length; const ats = its.map((x, i) => A(c, x.at, at + .8 + i * 1.1)); const xs = its.map((x, i) => 220 + (i + .5) * (1480 / n)); let bx = 60; const pts = [[at, 60], ...ats.map((a, i) => [a, xs[i]])]; for (let i = 0; i < pts.length - 1; i++) if (t >= pts[i][0]) bx = lerp(pts[i][1], pts[i + 1][1], eio(seg(t, pts[i][0], pts[i + 1][0]))); if (e.endAt != null && t >= A(c, e.endAt)) bx = lerp(xs[n - 1], 2100, eio(seg(t, A(c, e.endAt), A(c, e.endAt) + 1.2)));
  return <AbsoluteFill style={fin(t, at, .4)}><Sky t={t}/>
    {[[200, 700, 380], [900, 800, 460], [1500, 690, 320], [520, 880, 300]].map(([x, y, w], i) => <div key={i} style={{position: 'absolute', left: ((x - t * (10 + i * 4)) % 2300 + 2300) % 2300 - 200, top: y, width: w, height: w * .28, borderRadius: w, background: 'rgba(255,255,255,.8)', filter: 'blur(5px)'}}/>)}
    <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={60} y1={330} x2={1860} y2={330} stroke="rgba(255,255,255,.35)" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round"/><line x1={60} y1={330} x2={Math.min(1860, bx)} y2={330} stroke="#fff" strokeWidth={7} strokeDasharray="22 14"/>
      {its.map((x, i) => t >= ats[i] ? <line key={i} x1={xs[i]} y1={340} x2={xs[i]} y2={lerp(340, 470, eo(seg(t, ats[i], ats[i] + .4)))} stroke={FN.yellow} strokeWidth={6}/> : null)}
      <Bus x={bx} y={320 + Math.sin(t * 2.2) * 6} s={2.4}/></svg>
    {e.title && <div style={{position: 'absolute', left: 0, width: 1920, top: 50, textAlign: 'center', ...up(t, at + .1)}}><Slab c={FN.yellow} pad={'6px 24px'}><B s={40} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.title}</B></Slab></div>}
    {its.map((x, i) => t >= ats[i] ? <div key={i} style={{position: 'absolute', left: xs[i] - 740 / n, width: 1480 / n, top: 480, textAlign: 'center', ...pop(t, ats[i] + .25)}}><H s={x.s ?? e.s ?? 110} c={x.hot ? FN.yellow : '#fff'}>{x.label}</H>{x.sub && <B s={e.ss ?? 36} w={600} style={{marginTop: 10, padding: '0 10px'}}>{x.sub}</B>}</div> : null)}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the tournament board
export const FnBoard = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const rows = e.rows || []; const W = e.w ?? 1300; const x0 = e.x ?? (960 - W / 2);
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${e.zk ?? 1.2})`, transformOrigin: '50% 46%'}}>
    <div style={{position: 'absolute', left: x0, top: e.ty ?? 170, width: W, ...up(t, at + .1)}}><H s={e.ts ?? 110}>{e.title}</H>{e.sub && <B s={38} w={600} style={{marginTop: 6}}>{e.sub}</B>}</div>
    <div style={{position: 'absolute', left: x0, top: e.y ?? 400, width: W}}>{rows.map((r, i) => { const ra = A(c, r.at, at + .6 + i * .5); if (t < ra) return null; const k = eo5(seg(t, ra, ra + .4)); const [a] = RAR[r.rar || (r.hot ? 'm' : 'r')]; return <div key={i} style={{display: 'flex', alignItems: 'center', height: e.rh ?? 104, marginBottom: 14, background: r.hot ? 'rgba(255,233,59,.95)' : 'rgba(6,16,60,.8)', borderLeft: `14px solid ${a}`, transform: `skewX(-6deg) translateX(${(1 - k) * 80}px)`, opacity: clamp(k * 2), padding: '0 30px'}}>
      {r.rank != null && <div style={{width: 110}}><H s={64} sk={0} c={r.hot ? FN.ink : FN.yellow} sh={'none'}>{r.rank}</H></div>}
      <div style={{flex: 1}}><B s={r.s ?? e.s ?? 48} w={800} up c={r.hot ? FN.ink : '#fff'} style={{textShadow: 'none'}}>{r.name}</B>{r.sub && <B s={28} w={600} c={r.hot ? FN.ink : 'rgba(255,255,255,.8)'} style={{textShadow: 'none'}}>{r.sub}</B>}</div>
      <H s={e.vs ?? 66} sk={0} c={r.hot ? FN.ink : '#fff'} sh={'none'}>{r.to != null ? rolled(t, c, r, ra) : r.v}</H></div>; })}</div></div>
    {e.note && <div style={{position: 'absolute', left: x0, width: W, bottom: 50, ...up(t, A(c, e.noteAt, at + 3))}}><B s={36} w={600}>{e.note}</B></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- a phone: two ways to pay, or a store listing that disappears and comes back
const PhoneFrame = ({children, x, y = 110, w = 440, h = 860}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 54, background: '#0a0d18', border: '8px solid #2c3242', boxShadow: '0 30px 80px rgba(0,0,0,.55)', overflow: 'hidden'}}><div style={{position: 'absolute', left: w / 2 - 60, top: 10, width: 120, height: 26, borderRadius: 20, background: '#000', zIndex: 3}}/>{children}</div>;
const AppIcon = ({s = 120}) => <div style={{width: s, height: s, borderRadius: s * .22, background: 'linear-gradient(160deg,#58c0ff,#1b55d8 60%,#8a3ff0)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{transform: 'rotate(-8deg)'}}><Piece mat={'wood'} s={s * .5}/></div></div>;
export const FnPhone = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null;
  if (e.mode === 'pay') { const o = e.opts || []; const sel = e.selAt != null && t >= A(c, e.selAt); return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <PhoneFrame x={e.px ?? 300}><AbsoluteFill style={{background: 'linear-gradient(180deg,#0b2fa8,#1b6ff2)'}}/>
      <div style={{position: 'absolute', left: 24, right: 24, top: 70, textAlign: 'center'}}><B s={30} w={800} up c={FN.yellow}>{e.head || 'Select payment method'}</B><H s={56} sk={0} style={{marginTop: 10}}>{e.item}</H></div>
      {o.map((x, i) => { const oa = A(c, x.at, at + .8 + i * .8); if (t < oa) return null; const hot = sel && i === (e.sel ?? o.length - 1); return <div key={i} style={{position: 'absolute', left: 24, right: 24, top: 280 + i * 250, height: 220, boxSizing: 'border-box', border: `5px solid ${hot ? FN.yellow : '#fff'}`, background: hot ? 'rgba(255,233,59,.22)' : 'rgba(4,10,40,.6)', padding: 18, textAlign: 'center', ...pop(t, oa)}}>
        <B s={34} w={800} up>{x.name}</B><H s={84} sk={0} c={x.c || '#fff'} style={{marginTop: 4}}>{x.price}</H>{x.sub && <B s={26} w={800} c={FN.yellow} up>{x.sub}</B>}</div>; })}</PhoneFrame>
    <Head t={t} c={c} e={e} at={at} x={e.hx ?? 860} y={e.hy ?? 250} w={940} s={e.s ?? 150}/><Credit t={t}>{e.credit}</Credit></AbsoluteFill>; }
  const ps = e.phones || [{}]; const n = ps.length; return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b} tone={e.tone}/>
    {ps.map((p, i) => { const pa = A(c, p.at, at + .2 + i * .3); if (t < pa) return null; const ga = p.goneAt != null ? A(c, p.goneAt) : null; const ba = p.backAt != null ? A(c, p.backAt) : null; const gone = ga != null && t >= ga && !(ba != null && t >= ba); const back = ba != null && t >= ba; const x = (e.px ?? 200) + i * 500;
      return <div key={i} style={up(t, pa, .5, 60)}><PhoneFrame x={x}><AbsoluteFill style={{background: '#f4f5f8'}}/>
        <div style={{position: 'absolute', left: 28, right: 28, top: 64}}><B s={26} w={800} c={'#1b6ff2'} up style={{textShadow: 'none'}}>{p.store}</B></div>
        <div style={{position: 'absolute', left: 28, top: 130, filter: gone ? 'grayscale(1) opacity(.45)' : 'none'}}><AppIcon s={150}/></div>
        <div style={{position: 'absolute', left: 200, right: 20, top: 136}}><B s={44} w={800} c={'#0b1440'} style={{textShadow: 'none'}}>{p.name || 'Fortnite'}</B><B s={26} w={600} c={'#5a6072'} style={{textShadow: 'none'}}>{p.by || 'Epic Games'}</B></div>
        <div style={{position: 'absolute', left: 28, right: 28, top: 320, height: 84, borderRadius: 42, background: gone ? '#c9ccd6' : '#1b6ff2', display: 'flex', alignItems: 'center', justifyContent: 'center', ...(gone ? pop(t, ga) : back ? pop(t, ba) : {})}}><B s={38} w={800} up c={gone ? '#5a6072' : '#fff'} style={{textShadow: 'none'}}>{gone ? (p.goneText || 'Not available') : (p.btn || 'Get')}</B></div>
        {[0, 1, 2].map(j => <div key={j} style={{position: 'absolute', left: 28 + j * 130, top: 450, width: 116, height: 220, borderRadius: 14, background: gone ? '#dcdfe6' : ['#58c0ff', '#8a3ff0', '#62dc3c'][j], opacity: gone ? .6 : .85}}/>)}
        {p.note && t >= A(c, p.noteAt, pa + 1) && <div style={{position: 'absolute', left: 28, right: 28, top: 700, ...up(t, A(c, p.noteAt, pa + 1))}}><B s={34} w={800} c={'#0b1440'} style={{textShadow: 'none'}}>{p.note}</B></div>}</PhoneFrame></div>; })}
    <Head t={t} c={c} e={e} at={at} x={e.hx ?? (200 + n * 500 + 40)} y={e.hy ?? 250} w={e.hw ?? (1920 - (200 + n * 500 + 40) - 80)} s={e.s ?? 150}/><Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- shield and health style meters
export const FnBars = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const rows = e.rows || []; const W = e.w ?? 1400; const x0 = 960 - W / 2;
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b} tone={e.tone}/>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${e.zk ?? 1.2})`, transformOrigin: '50% 46%'}}>
    <div style={{position: 'absolute', left: x0, top: e.ty ?? 150, width: W, ...up(t, at + .1)}}>{e.top && <Slab c={FN.yellow} pad={'6px 22px'}><B s={38} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab>}<H s={e.ts ?? 100} style={{marginTop: 14}}>{e.title}</H></div>
    <div style={{position: 'absolute', left: x0, top: e.y ?? 440, width: W}}>{rows.map((r, i) => { const ra = A(c, r.at, at + .6 + i * .7); const k = eo(seg(t, ra, ra + (r.dur ?? 1.3))); const col = r.c || (i === 0 ? FN.sh : FN.hp); return <div key={i} style={{marginBottom: e.gap ?? 44, ...fin(t, ra - .25, .3)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}><B s={e.ls ?? 46} w={800} up>{r.label}</B><H s={e.vs ?? 90} sk={0} c={r.vc || '#fff'}>{r.text != null ? (t >= ra ? r.text : '') : `${r.pre ?? ''}${num((r.to ?? 0) * k, r.dec || 0)}${r.unit ?? ''}`}</H></div>
      {r.segs ? <div style={{display: 'flex', gap: 10, marginTop: 8, transform: 'skewX(-12deg)'}}>{Array.from({length: r.segs}, (_, j) => { const on = t >= ra + j * (r.per ?? .12); return <div key={j} style={{flex: 1, height: e.bh ?? 64, border: '4px solid rgba(255,255,255,.9)', background: on ? (j < (r.n ?? r.segs) ? col : (r.c2 || 'rgba(4,10,40,.7)')) : 'rgba(4,10,40,.7)'}}/>; })}</div>
        : <div style={{height: e.bh ?? 64, background: 'rgba(4,10,40,.7)', border: '4px solid rgba(255,255,255,.9)', transform: 'skewX(-12deg)', marginTop: 8, position: 'relative'}}><div style={{height: '100%', width: `${clamp((r.v ?? 1) * k) * 100}%`, background: col}}/>{r.v2 != null && <div style={{position: 'absolute', left: `${clamp(r.v * k) * 100}%`, top: 0, height: '100%', width: `${clamp(r.v2 * eo(seg(t, A(c, r.at2, ra + 1.4), A(c, r.at2, ra + 1.4) + 1))) * 100}%`, background: r.c2 || FN.yellow}}/>}</div>}
      {r.sub && <B s={32} w={600} c={'rgba(255,255,255,.88)'} style={{marginTop: 10}}>{r.sub}</B>}</div>; })}</div></div>
    {e.note && <div style={{position: 'absolute', left: 120, right: 120, bottom: 70, ...up(t, A(c, e.noteAt, at + 3))}}><B s={44} w={600}>{e.note}</B></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- a chest opening on a number
export const FnChest = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const oa = A(c, e.openAt, at + .8); const k = eo(seg(t, oa, oa + .5)); const [a] = RAR[e.rar || 'm'];
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b}/>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 50% at 50% 74%, ${a}${k > 0 ? 'cc' : '00'} 0%, transparent 70%)`, opacity: k}}/>
    <div style={{position: 'absolute', left: 960 - 190, top: 700, width: 380, height: 230, display: e.bare3 ? 'none' : 'block'}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150, background: 'linear-gradient(180deg,#b8742c,#7a4315)', border: '8px solid #ffd23b', boxSizing: 'border-box'}}><div style={{position: 'absolute', left: '50%', top: -8, width: 46, height: 60, marginLeft: -23, background: '#ffd23b', border: '5px solid #7a4315', boxSizing: 'border-box'}}/></div>
      <div style={{position: 'absolute', left: -6, right: -6, bottom: 142, height: 90, background: 'linear-gradient(180deg,#d08a38,#9a5a1e)', border: '8px solid #ffd23b', boxSizing: 'border-box', borderRadius: '60px 60px 0 0', transformOrigin: '50% 100%', transform: `perspective(700px) rotateX(${k * 70}deg) translateY(${-k * 26}px)`}}/></div>
    <div style={{position: 'absolute', left: 0, width: 1920, top: e.y ?? 150, textAlign: 'center'}}>
      {e.top && <div style={up(t, at + .1)}><Slab c={FN.yellow} pad={'6px 24px'}><B s={42} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}
      <div style={{marginTop: 20, opacity: k, transform: `translateY(${(1 - k) * 300}px) scale(${lerp(.4, 1, k)})`}}><H s={e.s ?? 260} c={e.c || '#fff'}>{rolled(t, c, {...e, runAt: e.runAt ?? oa}, oa)}</H></div>
      {e.sub && <div style={{marginTop: 16, ...up(t, A(c, e.subAt, oa + 1.2))}}><B s={48} w={600}>{e.sub}</B></div>}</div>
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the loading screen tip: a quote typed over a real picture
export const FnTip = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ta = A(c, e.typeAt, at + .4); const d = e.type ?? 3; const pk = clamp((t - at) / Math.max(1, sd - .5));
  return <AbsoluteFill style={fin(t, at, .4)}><Back bg={e.bg || 'sky'} t={t - at} sd={sd} b={e.b ?? .6}/>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,10,40,0) 30%, rgba(4,10,40,.9) 78%)'}}/>
    <div style={{position: 'absolute', left: 110, right: 110, bottom: 150}}>
      {e.top && <div style={up(t, at + .15)}><Slab c={FN.yellow} pad={'6px 22px'}><B s={36} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}
      <div style={{marginTop: 20, minHeight: e.mh ?? 150}}><H s={e.s ?? 78} sk={-4} style={{textTransform: 'none', lineHeight: 1.16}}>{typed(e.text, t, ta, d)}</H></div>
      {e.by && <div style={{marginTop: 14, ...up(t, A(c, e.byAt, ta + d + .2))}}><B s={38} w={800} c={FN.yellow} up>{e.by}</B></div>}</div>
    <div style={{position: 'absolute', left: 110, right: 110, bottom: 84, height: 18, background: 'rgba(255,255,255,.22)', transform: 'skewX(-14deg)'}}><div style={{height: '100%', width: `${pk * 100}%`, background: FN.yellow}}/></div>
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- era pieces: a 1991 text-mode screen (the first game, made of text characters), and a 2023 editor window with the island in its viewport
const MF = 'IBM Plex Mono';
export const FnDos = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ta = A(c, e.titleAt, at + .3); const cur = Math.floor(t * 2.5) % 2 === 0;
  if (e.mode === 'editor') return <AbsoluteFill style={{background: e.bare ? 'transparent' : '#1b1d23', ...fin(t, at, .4)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 58, background: '#2a2d36', borderBottom: '2px solid #0e0f13', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 30}}><div style={{fontFamily: MF, fontWeight: 600, fontSize: 26, color: '#e8eaf0'}}>{typed(e.title, t, ta, .9)}</div>{['File', 'Edit', 'Window', 'Tools', 'Build', 'Verse'].map(x => <div key={x} style={{fontFamily: MF, fontSize: 22, color: '#9aa1b3'}}>{x}</div>)}</div>
    <div style={{position: 'absolute', left: 0, top: 60, width: 330, bottom: 300, background: '#23252d', borderRight: '2px solid #0e0f13', padding: 20}}><div style={{fontFamily: MF, fontSize: 20, color: '#7f879b', marginBottom: 14}}>OUTLINER</div>{['Island', 'Terrain', 'Player spawner', 'Item granter', 'Timer device', 'Score manager', 'Storm controller', 'End game device'].map((x, i) => <div key={x} style={{fontFamily: MF, fontSize: 22, color: i === 0 ? '#ffe93b' : '#c9cede', padding: '7px 0 7px ' + (i ? 22 : 0) + 'px', ...fin(t, at + .3 + i * .12, .2)}}>{i ? '▸ ' : '▾ '}{x}</div>)}</div>
    <div style={{position: 'absolute', left: 332, right: 372, top: 60, bottom: 300, overflow: 'hidden', background: e.bare ? 'transparent' : 'radial-gradient(ellipse 90% 90% at 50% 50%, #2f8df0 0%, #1556c4 60%, #0b2f8a 100%)'}}><svg width={1920} height={1080} style={{position: 'absolute', left: -352, top: -190, transform: `scale(${lerp(.92, 1, clamp((t - at) / sd))})`}}>{!e.bare && <Island cx={960} cy={540} R={300} seed={21}/>}<rect x={770} y={400} width={170} height={130} fill="none" stroke="#ffe93b" strokeWidth={4} strokeDasharray="12 8"/><circle cx={770} cy={400} r={8} fill="#ffe93b"/><circle cx={940} cy={530} r={8} fill="#ffe93b"/></svg>
      {e.top && <div style={{position: 'absolute', left: 24, top: 20}}><Slab c={FN.yellow} pad={'6px 22px'}><B s={36} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.top}</B></Slab></div>}</div>
    <div style={{position: 'absolute', right: 0, top: 60, width: 370, bottom: 300, background: '#23252d', borderLeft: '2px solid #0e0f13', padding: 20}}><div style={{fontFamily: MF, fontSize: 20, color: '#7f879b', marginBottom: 14}}>DETAILS</div>{[['Location', '0, 0, 0'], ['Scale', '1.0'], ['Mobility', 'Static'], ['Max players', '100'], ['Teams', 'Free for all'], ['Respawn', 'Off']].map(([a, b2], i) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MF, fontSize: 21, color: '#c9cede', padding: '8px 0', borderBottom: '1px solid #33363f'}}><span style={{color: '#8e96aa'}}>{a}</span><span>{b2}</span></div>)}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 298, background: '#15171c', borderTop: '2px solid #0e0f13', padding: '18px 28px'}}><div style={{fontFamily: MF, fontSize: 20, color: '#7f879b', marginBottom: 12}}>OUTPUT LOG</div>
      {(e.lines || []).map((l, i) => { const la = A(c, l.at, at + 1 + i); return t >= la ? <div key={i} style={{fontFamily: MF, fontWeight: 600, fontSize: e.s ?? 44, color: i ? '#8fe04a' : '#e8eaf0', marginBottom: 14}}>{'> '}{typed(l.text, t, la, l.type ?? 1.4)}{t < la + (l.type ?? 1.4) + .6 && cur ? '_' : ''}</div> : null; })}</div>
  </AbsoluteFill>;
  return <AbsoluteFill style={{background: '#0000a8', ...fin(t, at, .3)}}>
    <div style={{position: 'absolute', inset: 44, border: '6px double #55ffff'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 44, background: '#aaaaaa', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 60}}>{['File', 'World', 'Play', 'Help'].map(x => <div key={x} style={{fontFamily: MF, fontWeight: 600, fontSize: 26, color: '#000'}}>{x}</div>)}</div>
    <div style={{position: 'absolute', left: 130, top: 150}}>
      <div style={{fontFamily: MF, fontWeight: 600, fontSize: 34, color: '#55ffff'}}>{'C:\\GAMES> '}{typed('zzt.exe', t, at + .1, .5)}</div>
      <div style={{fontFamily: MF, fontWeight: 600, fontSize: e.ts ?? 300, color: '#ffff55', lineHeight: 1.05, letterSpacing: 30, marginTop: 30, textShadow: '10px 10px 0 #000'}}>{typed(e.title, t, ta, .5)}</div>
      <div style={{fontFamily: MF, fontSize: 40, color: '#55ff55', letterSpacing: 8, marginTop: 6}}>{t > ta + .6 ? '☺ ♦ ♣ ♠ • ◘ ○ ♥ ☻ ♦ ♣ ♠ • ◘ ○' : ''}</div>
      {(e.lines || []).map((l, i) => { const la = A(c, l.at, at + 1.5 + i); return t >= la ? <div key={i} style={{fontFamily: MF, fontWeight: 600, fontSize: e.s ?? 54, color: '#ffffff', marginTop: 34}}>{typed(l.text, t, la, l.type ?? 1.3)}{t < la + (l.type ?? 1.3) + .5 && cur ? '█' : ''}</div> : null; })}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: '#aaaaaa', display: 'flex', alignItems: 'center', padding: '0 30px'}}><div style={{fontFamily: MF, fontWeight: 600, fontSize: 24, color: '#000'}}>{e.foot || 'Potomac Computer Systems  1991'}</div></div>
  </AbsoluteFill>; };

// ---- the chapter card: the map, the route with nine drops, the question typed
export const FnChapter = ({t, dur = 7, n = 1, title, q, of = 9}) => { const L = f => [lerp(140, 1780, f), lerp(900, 760, f)]; const f = (n - .5) / of * eio(seg(t, .3, 1.8));
  return <AbsoluteFill><AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 90% at 50% 50%, #2f8df0 0%, #1556c4 60%, #0b2f8a 100%)'}}/>
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: .5, transform: `scale(${lerp(1.08, 1, clamp(t / dur))})`}}><Island cx={960} cy={520} R={470} seed={n + 2}/></svg>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,30,120,.55), rgba(6,16,60,.75))'}}/>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={140} y1={900} x2={1780} y2={760} stroke="rgba(255,255,255,.4)" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round"/><line x1={140} y1={900} x2={L(f)[0]} y2={L(f)[1]} stroke="#fff" strokeWidth={7} strokeDasharray="22 14"/>
      {Array.from({length: of}, (_, i) => { const [x, y] = L((i + .5) / of); const on = i < n - 1 || (i === n - 1 && t > 1.7); return <circle key={i} cx={x} cy={y} r={i === n - 1 && on ? 20 : 12} fill={on ? FN.yellow : 'rgba(255,255,255,.5)'} stroke={FN.ink} strokeWidth={5}/>; })}
      <Bus x={L(f)[0]} y={L(f)[1] - 8} s={1.9}/></svg>
    <div style={{position: 'absolute', left: 140, top: 200}}>
      <div style={up(t, .3)}><Slab c={FN.yellow} pad={'6px 26px'}><B s={48} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{`Chapter ${n}`}</B></Slab></div>
      <div style={{marginTop: 26, ...up(t, .7, .6, 40)}}><H s={title.length > 16 ? 170 : 210}>{title}</H></div>
      <div style={{marginTop: 30, ...fin(t, 2.2, .3)}}><Slab pad={'12px 30px'}><B s={50} w={600}>{typed(q, t, 2.4, 1.6)}</B></Slab></div></div>
  </AbsoluteFill>; };
export const FNK = {fn_map: FnMap, fn_hud: FnHud, fn_build: FnBuild, fn_pass: FnPass, fn_shop: FnShop, fn_victory: FnVictory, fn_lobby: FnLobby, fn_event: FnEvent, fn_bus: FnBus, fn_board: FnBoard, fn_phone: FnPhone, fn_bars: FnBars, fn_chest: FnChest, fn_tip: FnTip, fn_dos: FnDos};
export {A, Head, Slab, H, B, Credit, fin, up, pop, num, typed, FNK as FNK2D};
