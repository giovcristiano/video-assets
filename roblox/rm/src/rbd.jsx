// The Roblox film's own devices: things that only make sense in a film about Roblox. Original drawings in the film's type and colours,
// not copies of Roblox's screens, and no avatar or character is drawn (they appear only in Roblox's own press-kit images and archived pages).
//   rb_online   a baseplate of studs lighting up, one per million people online, under a rolling count
//   rb_props    a Studio-style Properties window: the rows of one experience fill in
//   rb_board    the in-game leaderboard (player list with stats) holding the year's numbers
//   rb_cash     the creator earnings panel with its Cash Out button
//   rb_mail     the 2006 one-line email, typed, with five green "in game" dots
//   rb_lab      the 2D physics lab (Interactive Physics, redrawn simply): drawing shapes, a pendulum lesson, the car crash, the falling tower
//   rb_tiles    the lab multiplying across classrooms
//   rb_left     a player list where two players leave
//   rb_bricks   three studded bricks landing: build, share, play
//   rb_url      a browser address bar trying three names on the same empty page
//   rb_days     two rows of studs as the months of two years
//   RbChapter   the chapter card, set like Studio's Output window
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Tx = ({children, s = 40, w = 400, c = TH.text, f = TH.font, lh = 1.2, ls, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, lineHeight: lh, letterSpacing: ls, fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
const rich = (s, ac = TH.accent) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const fin = (t, at, d = .45) => ({opacity: seg(t, at, at + d)});
const up = (t, at, d = .55, dy = 16) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * dy}px)`}; };
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
const Center = ({children, dy = 0, style}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${dy}px)`, ...style}}>{children}</AbsoluteFill>;
const CARD = {background: TH.card, borderRadius: 18, boxShadow: '0 40px 110px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)'};
const BR = {red: '#d5342a', blue: '#2f6fd6', yellow: '#f2c230', green: '#3fa34d', grey: '#a3a6ab', black: '#1b1c1f'};
// one stud seen from above: a square plate with a round stud on it
const Stud = ({x, y, s = 56, on = 0, c = TH.green, base = '#2a2d33'}) => <div style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s * .12, background: on > 0 ? c : base, opacity: on > 0 ? lerp(.55, 1, on) : 1, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.35)'}}>
  <div style={{position: 'absolute', left: s * .2, top: s * .2, width: s * .6, height: s * .6, borderRadius: '50%', background: 'rgba(255,255,255,.13)', boxShadow: `inset 0 ${-s * .05}px 0 rgba(0,0,0,.28), 0 ${s * .03}px 0 rgba(255,255,255,.12)`}}/></div>;

// ---- a baseplate of studs, one per million; the count rolls above it
export const RbOnline = ({t, c, ...e}) => { const at = A(c, e.at, .2); if (t < at) return null; const ra = A(c, e.runAt, at + .4), dur = e.dur ?? 1.6; const k = eo(seg(t, ra, ra + dur)); const v = (e.to || 0) * k; const cols = e.cols ?? 15, n = e.n ?? 45, s = 58, g = 10;
  const W = cols * s + (cols - 1) * g; const rows = Math.ceil(n / cols); const x0 = (1920 - W) / 2, y0 = e.gy ?? 610;
  return <AbsoluteFill>
    <Center dy={-150} style={fin(t, at, .4)}>{e.top && <Tx s={34} c={TH.sub} style={{marginBottom: 6}}>{rich(e.top)}</Tx>}
      <Tx s={e.s ?? 230} w={800} lh={1.05} ls={-3}>{e.pre ?? ''}{num(v)}<span style={{color: TH.accent}}>{t >= ra + dur ? (e.plus ?? '') : ''}</span></Tx></Center>
    {Array.from({length: n}, (_, i) => { const on = seg(v / (e.per ?? 1e6), i, i + 1); return <div key={i} style={fin(t, at + .1 + i * .008, .3)}><Stud x={x0 + (i % cols) * (s + g)} y={y0 + Math.floor(i / cols) * (s + g)} s={s} on={on}/></div>; })}
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: y0 + rows * (s + g) + 34, textAlign: 'center', ...up(t, A(c, e.subAt, ra + dur + .2))}}><Tx s={36} c={TH.sub}>{rich(e.sub)}</Tx></div>}
    {e.note && <div style={{position: 'absolute', left: x0, top: y0 - 44, ...fin(t, at + .5, .5)}}><Tx s={22} c={TH.dim}>{e.note}</Tx></div>}
  </AbsoluteFill>; };

// ---- a Studio-style Properties window: a header naming the object, rows that fill in on their cues
export const RbProps = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const w = e.w ?? 1180;
  return <Center dy={(1 - k) * 22 - 6} style={{opacity: clamp(k * 1.4)}}>
    <div style={{width: w, ...CARD, overflow: 'hidden'}}>
      <div style={{padding: '20px 34px', background: 'rgba(255,255,255,.05)', display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 20, height: 20, background: TH.accent, transform: 'rotate(15deg)', borderRadius: 3}}/><Tx s={28} w={600} c={TH.sub}>{e.title || 'Properties'}</Tx></div>
      {(e.rows || []).map((r, i) => { const a = A(c, r.at, at + .3 + i * .3); const on = t >= a; let val = r.v;
        if (r.type) val = typed(r.v, t, a, r.type); if (r.to != null) val = num(lerp(0, r.to, eo(seg(t, a, a + (r.dur ?? 1.3)))));
        return <div key={i} style={{display: 'flex', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,.07)', padding: `${r.big ? 30 : 22}px 34px`, opacity: on ? 1 : .3}}>
          <Tx s={30} c={TH.sub} f={TH.mono} style={{width: 420}}>{r.k}</Tx>
          <Tx s={r.big ? 96 : 44} w={r.big ? 800 : 600} c={r.ac ? TH.accent : TH.text} lh={1.05} style={{flex: 1, opacity: on ? 1 : 0, whiteSpace: 'pre'}}>{val}</Tx></div>; })}
    </div>
    {e.sub && <div style={up(t, A(c, e.subAt, at + 1.2))}><Tx s={34} c={TH.sub} style={{marginTop: 36}}>{rich(e.sub)}</Tx></div>}
  </Center>; };

// ---- the in-game leaderboard: a small panel, a header row, one row per stat; values roll in on their cues
export const RbBoard = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const w = e.w ?? 1240;
  return <Center dy={(1 - k) * 20 - 10} style={{opacity: clamp(k * 1.4)}}>
    <div style={{width: w, background: 'rgba(24,26,31,.92)', borderRadius: 16, boxShadow: '0 40px 110px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.09)', overflow: 'hidden'}}>
      <div style={{display: 'flex', padding: '18px 40px', background: 'rgba(255,255,255,.06)'}}><Tx s={28} w={700} c={TH.sub} style={{flex: 1}}>{e.head?.[0] || 'Leaderboard'}</Tx><Tx s={28} w={700} c={TH.sub}>{e.head?.[1] || ''}</Tx></div>
      {(e.rows || []).map((r, i) => { const a = A(c, r.at, at + .4 + i * .5); const on = t >= a; const v = r.to != null ? lerp(0, r.to, eo(seg(t, a, a + (r.dur ?? 1.2)))) : null;
        return <div key={i} style={{display: 'flex', alignItems: 'center', padding: '26px 40px', borderTop: '1px solid rgba(255,255,255,.07)', opacity: on ? 1 : .22, background: r.hot && on ? 'rgba(91,140,255,.10)' : 'transparent'}}>
          <div style={{width: 46, height: 46, borderRadius: 8, background: r.c || BR.blue, marginRight: 28, transform: `scale(${on ? lerp(1.4, 1, eo5(seg(t, a, a + .4))) : 1})`}}/>
          <Tx s={50} w={600} style={{flex: 1}}>{r.name}</Tx>
          <Tx s={r.s ?? 104} w={800} lh={1} ls={-1.5} style={{opacity: on ? 1 : 0, whiteSpace: 'pre'}}>{r.pre ?? ''}{v != null ? num(v, r.dec || 0) : r.v}<span style={{color: TH.accent}}>{r.unit ?? ''}</span></Tx></div>; })}
    </div>
    {e.sub && <div style={up(t, A(c, e.subAt, at + 1.5))}><Tx s={34} c={TH.sub} style={{marginTop: 36}}>{rich(e.sub)}</Tx></div>}
  </Center>; };

// ---- creator earnings: a balance that rolls up, and the Cash Out button that is pressed
export const RbCash = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const ra = A(c, e.runAt, at + .4), dur = e.dur ?? 1.6; const v = lerp(0, e.to, eo(seg(t, ra, ra + dur)));
  const pa = A(c, e.pressAt, ra + dur + .3); const pr = seg(t, pa, pa + .12) * (1 - seg(t, pa + .12, pa + .3));
  return <Center dy={(1 - k) * 20 - 8} style={{opacity: clamp(k * 1.4)}}>
    <div style={{width: 1220, ...CARD, padding: '44px 56px 50px'}}>
      <div style={{display: 'flex', alignItems: 'center'}}><Tx s={30} c={TH.sub} style={{flex: 1}}>{e.top}</Tx>
        <div style={{padding: '16px 34px', borderRadius: 12, background: t >= pa ? TH.green : TH.accent, transform: `scale(${1 - pr * .06})`, boxShadow: `0 ${8 - pr * 6}px 24px rgba(0,0,0,.4)`}}><Tx s={30} w={700} c={'#fff'}>{t >= pa + .15 ? (e.done || 'Paid') : 'Cash Out'}</Tx></div></div>
      <Tx s={e.s ?? 190} w={800} lh={1.1} ls={-3} style={{marginTop: 20, whiteSpace: 'pre'}}>{e.pre ?? '$'}{num(v, e.dec ?? 0)}<span style={{color: TH.accent}}>{e.unit ?? ''}</span></Tx>
      {e.sub && <div style={fin(t, A(c, e.subAt, ra + dur), .5)}><Tx s={34} c={TH.sub} style={{marginTop: 10}}>{rich(e.sub)}</Tx></div>}
    </div></Center>; };

// ---- the one-line email: a plain message window, the line typed, then five green dots: everyone who was in the game
export const RbMail = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const ta = A(c, e.typeAt, at + .5); const body = typed(e.text, t, ta, e.type ?? 1.6); const da = A(c, e.dotsAt, ta + (e.type ?? 1.6) + .2);
  return <Center dy={(1 - k) * 20 - 8} style={{opacity: clamp(k * 1.4)}}>
    <div style={{width: 1320, background: '#f4f3ef', borderRadius: 14, boxShadow: '0 50px 120px rgba(0,0,0,.7)', overflow: 'hidden'}}>
      <div style={{padding: '22px 44px', background: '#dedcd5', display: 'flex', gap: 40}}>{(e.head || []).map((h, i) => <Tx key={i} s={26} c={'#55575c'} f={TH.mono}>{h}</Tx>)}</div>
      <div style={{padding: '50px 54px 58px', minHeight: 210}}><Tx s={e.s ?? 74} w={600} c={'#15161a'} lh={1.2} style={{whiteSpace: 'pre-wrap'}}>{body}<span style={{opacity: 0}}>{String(e.text).slice(body.length)}</span></Tx>
        {e.sign && <div style={fin(t, ta + (e.type ?? 1.6) + .1, .4)}><Tx s={40} c={'#55575c'} style={{marginTop: 26}}>{e.sign}</Tx></div>}</div></div>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 44, height: 50}}>{Array.from({length: e.dots ?? 5}, (_, i) => { const kk = eo5(seg(t, da + i * .14, da + i * .14 + .35));
      return <div key={i} style={{width: 34, height: 34, borderRadius: 17, background: TH.green, transform: `scale(${kk})`}}/>; })}
      {e.sub && <div style={fin(t, da + .8, .5)}><Tx s={34} c={TH.sub} style={{marginLeft: 16}}>{e.sub}</Tx></div>}</div>
  </Center>; };

// ---- the 2D physics lab. A workspace with a ground line; what happens in it depends on the mode.
const LabFrame = ({t, at, title, children, note}) => { const k = eo5(seg(t, at, at + .55)); const X = 150, Y = 96, W = 1620, H = 888; const F = 'Arial, Helvetica, sans-serif';
  const tool = (i) => <div key={i} style={{width: 44, height: 44, background: '#dcdcdc', boxShadow: 'inset 2px 2px 0 #fff, inset -2px -2px 0 #808080', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    {i === 0 ? <div style={{width: 22, height: 22, borderRadius: 11, border: '3px solid #222'}}/> : i === 1 ? <div style={{width: 22, height: 18, border: '3px solid #222'}}/> : i === 2 ? <div style={{width: 3, height: 26, background: '#222', transform: 'rotate(35deg)'}}/> : i === 3 ? <svg width="26" height="26"><polyline points="13,1 20,6 6,11 20,16 6,21 13,25" fill="none" stroke="#222" strokeWidth="2.5"/></svg> : i === 4 ? <div style={{width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: '18px solid #222'}}/> : <div style={{width: 20, height: 3, background: '#222'}}/>}</div>;
  return <AbsoluteFill style={{opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 22}px)`}}>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, overflow: 'hidden', background: '#c0c0c0', boxShadow: '0 50px 120px rgba(0,0,0,.7), inset 2px 2px 0 #fff, 0 0 0 2px #000'}}>
      <div style={{height: 46, background: '#000080', display: 'flex', alignItems: 'center', padding: '0 14px'}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 24, color: '#fff', flex: 1}}>{title}</div>
        {['_', '□', '×'].map(q => <div key={q} style={{width: 32, height: 30, marginLeft: 4, background: '#c0c0c0', boxShadow: 'inset 2px 2px 0 #fff, inset -2px -2px 0 #808080', fontFamily: F, fontWeight: 700, fontSize: 20, textAlign: 'center', lineHeight: '28px', color: '#000'}}>{q}</div>)}</div>
      <div style={{height: 38, display: 'flex', alignItems: 'center', gap: 28, padding: '0 14px'}}>{['File', 'Edit', 'World', 'View', 'Object', 'Define', 'Measure', 'Window', 'Help'].map(m => <div key={m} style={{fontFamily: F, fontSize: 21, color: '#000'}}>{m}</div>)}
        <div style={{flex: 1}}/>{['Run ▶', 'Reset'].map(m => <div key={m} style={{padding: '3px 16px', background: '#c0c0c0', boxShadow: 'inset 2px 2px 0 #fff, inset -2px -2px 0 #808080', fontFamily: F, fontWeight: 700, fontSize: 20, color: '#000'}}>{m}</div>)}</div>
      <div style={{position: 'absolute', left: 8, top: 92, width: 96, display: 'grid', gridTemplateColumns: '44px 44px', gap: 4}}>{[0, 1, 2, 3, 4, 5, 1, 0].map((q, i) => tool(i < 6 ? q : q))}</div>
      <div style={{position: 'absolute', left: 112, top: 88, width: 1500, height: 706, background: '#f4f6f0', boxShadow: 'inset 2px 2px 0 #808080'}}>
      <svg width={1500} height={706} viewBox={`0 0 1500 706`} style={{display: 'block'}}>
        <defs><pattern id="labgrid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="rgba(40,60,90,.09)" strokeWidth="1"/></pattern></defs>
        <rect width={1500} height={706} fill="url(#labgrid)"/>{children}</svg></div>
      <div style={{position: 'absolute', left: 112, right: 8, bottom: 8, height: 78, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{fontFamily: F, fontSize: 22, color: '#000'}}>Time</div><div style={{flex: 1, height: 22, background: '#fff', boxShadow: 'inset 2px 2px 0 #808080', position: 'relative'}}><div style={{position: 'absolute', left: `${((t - at) * 9) % 96}%`, top: 2, width: 26, height: 18, background: '#000080'}}/></div>
        {note && <div style={{fontFamily: F, fontSize: 16, color: '#404040'}}>{note}</div>}</div>
    </div>
  </AbsoluteFill>; };
const GY = 600;   // the ground line inside the lab's drawing area (1500 x 706)
const Ground = () => <><rect x={0} y={GY} width={1500} height={110} fill="#b9c2a8"/><line x1={0} y1={GY} x2={1500} y2={GY} stroke="#5d6b4c" strokeWidth={3}/></>;
const Car = ({x, col, dir = 1, rot = 0, y = 0, w = 250}) => <g transform={`translate(${x}, ${GY - 34 + y}) rotate(${rot})`}>
  <rect x={-w / 2} y={-64} width={w} height={54} rx={8} fill={col}/><rect x={dir > 0 ? -w / 2 + 30 : -w / 2 + 70} y={-108} width={w - 100} height={48} rx={8} fill={col} opacity={.86}/>
  {[-w / 2 + 52, w / 2 - 52].map((q, i) => <g key={i}><circle cx={q} cy={0} r={34} fill="#22252b"/><circle cx={q} cy={0} r={13} fill="#c9ccd1"/></g>)}</g>;
const LabLabel = ({x, y, s, o = 1}) => <text x={x} y={y} fontFamily={TH.font} fontSize={26} fontWeight={600} fill="#3c4047" opacity={o}>{s}</text>;
export const RbLab = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const m = e.mode; let body = null;
  if (m === 'tease') {            // two cars close on each other and the picture holds just before they meet
    const k = eio(seg(t, at + .3, A(c, e.stopAt, sd - .1))); const xl = lerp(170, 590, k), xr = lerp(1330, 910, k);
    body = <><Ground/><Car x={xl} col={BR.red}/><Car x={xr} col={BR.blue} dir={-1}/><LabLabel x={xl - 70} y={GY - 170} s="5 m/s" o={seg(t, at + .8, at + 1.2)}/><LabLabel x={xr - 40} y={GY - 170} s="5 m/s" o={seg(t, at + .8, at + 1.2)}/></>; }
  if (m === 'draw') {             // a circle and a block are drawn, a rope and a spring hang them, gravity is switched and they move
    const ci = A(c, e.circle), bl = A(c, e.block), ro = A(c, e.rope), sp = A(c, e.spring), gr = A(c, e.grav), go = A(c, e.go);
    const dr = (a, len) => ({strokeDasharray: len, strokeDashoffset: len * (1 - eo(seg(t, a, a + .6)))});
    const sw = t >= go ? Math.sin((t - go) * 2.3) * .5 * Math.exp(-(t - go) * .12) : 0; const L = 330; const px = 420 + Math.sin(sw) * L, py = 60 + Math.cos(sw) * L;
    const bob = t >= go ? 60 * (1 - Math.cos((t - go) * 4.2)) * Math.exp(-(t - go) * .18) : 0; const by = 300 + bob; const zig = Array.from({length: 13}, (_, i) => `${1020 + (i === 0 || i === 12 ? 0 : (i % 2 ? 26 : -26))},${60 + (by - 60) * i / 12}`).join(' ');
    body = <><Ground/><rect x={250} y={48} width={940} height={12} fill="#5b6069"/>
      {t >= ro && <line x1={420} y1={60} x2={px} y2={py} stroke="#7a4a21" strokeWidth={5} style={dr(ro, 400)}/>}
      {t >= sp && <polyline points={zig} fill="none" stroke="#3c4047" strokeWidth={4} style={dr(sp, 900)}/>}
      {t >= ci && <circle cx={px} cy={py} r={62} fill={seg(t, ci + .5, ci + .8) > 0 ? BR.red : 'none'} fillOpacity={seg(t, ci + .5, ci + .9)} stroke={BR.red} strokeWidth={6} style={dr(ci, 400)}/>}
      {t >= bl && <rect x={940} y={by} width={160} height={120} fill={BR.blue} fillOpacity={seg(t, bl + .5, bl + .9)} stroke={BR.blue} strokeWidth={6} style={dr(bl, 580)}/>}
      {t >= gr && <g opacity={seg(t, gr, gr + .3)}><line x1={1310} y1={150} x2={1310} y2={150 + 190 * eo(seg(t, gr, gr + .5))} stroke="#15161a" strokeWidth={7}/><path d={`M1290 ${130 + 190 * eo(seg(t, gr, gr + .5))} l20 34 l20 -34 z`} fill="#15161a"/><LabLabel x={1338} y={250} s="Gravity"/></g>}
      <LabLabel x={520} y={420} s="Circle" o={seg(t, ci + .3, ci + .6)}/><LabLabel x={1126} y={372} s="Block" o={seg(t, bl + .3, bl + .6)}/><LabLabel x={300} y={190} s="Rope" o={seg(t, ro + .3, ro + .6)}/><LabLabel x={830} y={190} s="Spring" o={seg(t, sp + .3, sp + .6)}/></>; }
  if (m === 'chaos') {            // the lesson (a pendulum) is swept away: two cars crash, then a tower of blocks comes down
    const cr = A(c, e.crash), hit = cr + (e.run ?? .75), fa = A(c, e.fall), fh = fa + .55; const lesson = 1 - seg(t, cr - .5, cr - .15);
    const a0 = Math.sin((t - at) * 2.4) * .45; const pre = eio(seg(t, cr, hit)); const post = t - hit;
    const xl = t < hit ? lerp(-160, 560, pre * pre) : 560 - 150 * (1 - Math.exp(-post * 3)), xr = t < hit ? lerp(1660, 830, pre * pre) : 830 + 130 * (1 - Math.exp(-post * 3));
    const rl = t < hit ? 0 : -9 * Math.exp(-post * 1.2) * Math.abs(Math.cos(post * 5)), rr = t < hit ? 0 : 11 * Math.exp(-post * 1.2) * Math.abs(Math.cos(post * 5));
    const carsOut = 1 - seg(t, fa - .5, fa - .1);
    const tower = Array.from({length: 9}, (_, i) => { const col = i % 3, row = Math.floor(i / 3); const bx = 660 + col * 64, by0 = GY - 64 - row * 64; const q = t - fh - row * .03; const dirn = (col - 1) * 1.0 + (row - 1) * .5 + .7; let x = bx, y = by0, r = 0;
      if (q > 0) { x = bx + dirn * 210 * (1 - Math.exp(-q * 1.6)); const vy = -260 * (row + 1) * .35, g = 1500; y = by0 + vy * q + .5 * g * q * q; r = dirn * 160 * (1 - Math.exp(-q * 1.3)); const fl = GY - 64 + 0; if (y > fl) { y = fl; r = Math.round(dirn * 160 / 90) * 90; } }
      return <rect key={i} x={x} y={y} width={60} height={60} rx={5} fill={[BR.yellow, BR.green, BR.red][(i + row) % 3]} stroke="rgba(0,0,0,.25)" strokeWidth={2} transform={`rotate(${r} ${x + 30} ${y + 30})`}/>; });
    const bx = t < fh ? lerp(-140, 620, eio(seg(t, fa, fh)) ** 2) : 620 + 520 * (1 - Math.exp(-(t - fh) * 1.4));
    body = <><Ground/>
      {lesson > 0 && <g opacity={lesson}><rect x={520} y={48} width={460} height={12} fill="#5b6069"/><line x1={750} y1={60} x2={750 + Math.sin(a0) * 330} y2={60 + Math.cos(a0) * 330} stroke="#7a4a21" strokeWidth={5}/><circle cx={750 + Math.sin(a0) * 330} cy={60 + Math.cos(a0) * 330} r={54} fill={BR.red}/><LabLabel x={1010} y={120} s={e.lesson || 'The lesson'}/></g>}
      {t >= cr && carsOut > 0 && <g opacity={carsOut}><Car x={xl} col={BR.red} rot={rl}/><Car x={xr} col={BR.blue} dir={-1} rot={rr}/>
        {post > 0 && post < .5 && Array.from({length: 9}, (_, i) => { const an = -Math.PI * (i + .5) / 9, d = 40 + post * 420; return <rect key={i} x={695 + Math.cos(an) * d} y={GY - 90 + Math.sin(an) * d + post * post * 600} width={14} height={14} fill="#f2c230" opacity={1 - post * 2}/>; })}</g>}
      {t >= fa - .1 && <g opacity={seg(t, fa - .1, fa + .2)}>{tower}<circle cx={bx} cy={GY - 70} r={56} fill="#22252b"/></g>}
      {(e.labels || []).map((l, i) => <LabLabel key={i} x={l.x} y={l.y} s={l.s} o={seg(t, A(c, l.at), A(c, l.at) + .3) * (l.out != null ? 1 - seg(t, A(c, l.out), A(c, l.out) + .3) : 1)}/>)}</>; }
  return <LabFrame t={t} at={at} title={e.title || 'Physics lab'} note={e.note ?? 'Illustration, not the original software'}>{body}</LabFrame>; };

// ---- the lab multiplying: one small window, then a wall of them, each with its own ball bouncing
export const RbTiles = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const cols = 8, rows = 4, w = 196, h = 150, g = 22; const X0 = (1920 - cols * w - (cols - 1) * g) / 2, Y0 = 150; const ga = A(c, e.growAt, at + .6);
  const order = Array.from({length: cols * rows}, (_, i) => i).sort((a, b) => (Math.hypot((a % cols) - 3.5, Math.floor(a / cols) - 1.5)) - (Math.hypot((b % cols) - 3.5, Math.floor(b / cols) - 1.5)));
  return <AbsoluteFill>
    {order.map((i, o) => { const a = o === 0 ? at : ga + o * .045; const k = eo5(seg(t, a, a + .4)); if (k <= 0) return null; const x = X0 + (i % cols) * (w + g), y = Y0 + Math.floor(i / cols) * (h + g); const ph = (t + i * .37) * (2.2 + (i % 5) * .25); const by = Math.abs(Math.sin(ph)) * 70;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 8, background: '#eef0ea', overflow: 'hidden', opacity: clamp(k * 1.4), transform: `scale(${lerp(.8, 1, k)})`, boxShadow: '0 12px 30px rgba(0,0,0,.5)'}}>
        <div style={{height: 18, background: '#000080'}}/><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 22, background: '#b9c2a8'}}/>
        <div style={{position: 'absolute', left: 30 + ((i * 53) % 110), bottom: 22 + by, width: 26, height: 26, borderRadius: i % 3 ? 13 : 3, background: [BR.red, BR.blue, BR.yellow, BR.green][i % 4]}}/></div>; })}
    <div style={{position: 'absolute', left: 0, width: 1920, top: Y0 + rows * (h + g) + 30, textAlign: 'center', ...up(t, A(c, e.labAt, ga + .8))}}><Tx s={64} w={700}>{rich(e.label)}</Tx>
      {e.sub && <Tx s={30} c={TH.sub} style={{marginTop: 12}}>{e.sub}</Tx>}</div>
  </AbsoluteFill>; };

// ---- a player list: two players in a server, and then they leave
export const RbLeft = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const la = A(c, e.leaveAt, at + 2);
  return <Center dy={(1 - k) * 20 - 20} style={{opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 20 - 20}px) scale(1.3)`}}>
    <div style={{width: 1060, background: 'rgba(24,26,31,.92)', borderRadius: 16, boxShadow: '0 40px 110px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.09)', overflow: 'hidden'}}>
      <div style={{display: 'flex', padding: '18px 40px', background: 'rgba(255,255,255,.06)'}}><Tx s={28} w={700} c={TH.sub} style={{flex: 1}}>{e.title}</Tx><Tx s={28} w={700} c={TH.sub}>{e.col || ''}</Tx></div>
      {(e.rows || []).map((r, i) => { const a = A(c, r.at, at + .3 + i * .4); const gone = seg(t, la + i * .35, la + i * .35 + .4);
        return <div key={i} style={{display: 'flex', alignItems: 'center', padding: '30px 40px', borderTop: '1px solid rgba(255,255,255,.07)', opacity: seg(t, a, a + .3) * lerp(1, .18, gone)}}>
          <div style={{width: 20, height: 20, borderRadius: 10, background: gone > .5 ? '#5a5d64' : TH.green, marginRight: 26}}/><Tx s={52} w={600} style={{flex: 1, textDecoration: gone > .5 ? 'line-through' : 'none'}}>{r.name}</Tx><Tx s={34} c={TH.sub}>{r.v}</Tx></div>; })}
    </div>
    <div style={{width: 1060, marginTop: 30, minHeight: 100}}>{(e.rows || []).map((r, i) => <div key={i} style={up(t, la + i * .35 + .15, .4, 10)}><Tx s={32} c={TH.sub} f={TH.mono} style={{marginTop: 8}}>{r.name} {e.msg || 'left.'}</Tx></div>)}</div>
  </Center>; };

// ---- three studded bricks drop into a row, each with one word
const Brick = ({x, y, w = 380, h = 150, col, label, o = 1}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o}}>
  {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 22 + i * (w - 44) / 4 + 8, top: -24, width: (w - 44) / 4 - 16, height: 26, borderRadius: '8px 8px 0 0', background: col, filter: 'brightness(1.12)'}}/>)}
  <div style={{position: 'absolute', inset: 0, borderRadius: 10, background: col, boxShadow: 'inset 0 -14px 0 rgba(0,0,0,.2), inset 0 6px 0 rgba(255,255,255,.16), 0 30px 60px rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={64} w={800} c={'#fff'} style={{textShadow: '0 3px 0 rgba(0,0,0,.25)'}}>{label}</Tx></div></div>;
export const RbBricks = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const ta = A(c, e.typeAt, at + .2); const cols = [BR.red, BR.yellow, BR.blue]; const w = 380, g = 50, X0 = (1920 - 3 * w - 2 * g) / 2, Y = e.bY ?? 640;
  const q = typed(e.text, t, ta, e.type ?? 2.6);
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: 160, width: 1600, top: 190, textAlign: 'center'}}>{e.top && <div style={fin(t, at, .5)}><Tx s={30} c={TH.dim} style={{marginBottom: 26}}>{e.top}</Tx></div>}
      <Tx s={e.s ?? 66} w={600} lh={1.25} style={{whiteSpace: 'pre-line'}}>{q}<span style={{opacity: 0}}>{String(e.text).slice(q.length)}</span></Tx>
      {e.by && <div style={fin(t, A(c, e.byAt, ta + 2.8), .5)}><Tx s={28} c={TH.sub} style={{marginTop: 26}}>{e.by}</Tx></div>}</div>
    {(e.items || []).map((b, i) => { const a = A(c, b.at); if (t < a) return null; const d = t - a; const fall = Math.min(1, d / .32); const yy = lerp(-260, Y, fall * fall) - (d > .32 ? Math.abs(Math.sin((d - .32) * 14)) * 26 * Math.exp(-(d - .32) * 7) : 0);
      return <Brick key={i} x={X0 + i * (w + g)} y={yy} col={cols[i % 3]} label={b.label}/>; })}
    <div style={{position: 'absolute', left: X0 - 40, top: Y + 150, width: 3 * w + 2 * g + 80, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.14)', ...fin(t, at + .3, .5)}}/>
  </AbsoluteFill>; };

// ---- a browser window: three addresses are tried, each one loads the same empty page; the third stays
export const RbUrl = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const its = e.items || []; const cur = its.reduce((m, x, i) => t >= A(c, x.at) ? i : m, -1);
  const it = cur >= 0 ? its[cur] : null; const a = it ? A(c, it.at) : 0; const txt = it ? typed(it.url, t, a, it.type ?? .7) : ''; const loaded = it ? seg(t, a + (it.type ?? .7) + .1, a + (it.type ?? .7) + .5) : 0; const ka = A(c, e.keepAt, 1e9);
  return <Center dy={(1 - k) * 20 - 10} style={{opacity: clamp(k * 1.4)}}>
    <div style={{width: 1400, height: 720, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.7)'}}>
      <div style={{height: 96, background: '#d9dbd5', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22}}>
        {['#d5342a', '#f2c230', '#3fa34d'].map(q => <div key={q} style={{width: 16, height: 16, borderRadius: 8, background: q}}/>)}
        <div style={{flex: 1, height: 58, borderRadius: 8, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 22px', boxShadow: `inset 0 0 0 2px ${t >= ka ? TH.accent : 'rgba(0,0,0,.12)'}`}}>
          <Tx s={36} w={500} c={'#15161a'} f={TH.mono}><span style={{color: '#8a8d93'}}>http://www.</span>{txt}{it && txt.length < it.url.length || Math.floor(t * 2.4) % 2 === 0 ? <span style={{color: TH.accent}}>|</span> : null}</Tx></div></div>
      <div style={{position: 'relative', height: 624, background: '#fff'}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 5, width: `${(it ? seg(t, a + (it.type ?? .7), a + (it.type ?? .7) + .35) * (1 - loaded) : 0) * 100}%`, background: TH.accent}}/>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: loaded * .9}}><Tx s={30} c={'#a7aab0'}>{e.blank || 'Empty page'}</Tx></div>
        <div style={{position: 'absolute', left: 40, bottom: 34, display: 'flex', gap: 16}}>{its.map((x, i) => <div key={i} style={{padding: '10px 20px', borderRadius: 8, background: i === cur ? '#15161a' : '#eceee9', opacity: i <= cur ? 1 : 0}}><Tx s={24} w={600} f={TH.mono} c={i === cur ? '#fff' : '#70747b'}>{x.url}</Tx></div>)}</div>
      </div></div>
    {e.sub && <div style={up(t, A(c, e.subAt, at + 1))}><Tx s={30} c={TH.sub} style={{marginTop: 30}}>{e.sub}</Tx></div>}
  </Center>; };

// ---- two rows of studs: the months of two years, filling; three words under them
export const RbDays = ({t, c, ...e}) => { const at = A(c, e.at, .15); if (t < at) return null; const fa = A(c, e.fillAt, at + .4), per = e.per ?? .09; const s = 74, g = 12, X0 = (1920 - 12 * s - 11 * g) / 2, Y0 = 400;
  return <AbsoluteFill style={fin(t, at, .4)}>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 190, textAlign: 'center'}}><Tx s={88} w={800}>{rich(e.title)}</Tx></div>
    {(e.years || ['2004', '2005']).map((y, r) => <React.Fragment key={r}><div style={{position: 'absolute', left: X0 - 150, top: Y0 + r * (s + g) + 18}}><Tx s={34} w={600} c={TH.sub}>{y}</Tx></div>
      {Array.from({length: 12}, (_, i) => <Stud key={i} x={X0 + i * (s + g)} y={Y0 + r * (s + g)} s={s} on={seg(t, fa + (r * 12 + i) * per, fa + (r * 12 + i) * per + .25)} c={r ? BR.blue : BR.red}/>)}</React.Fragment>)}
    <div style={{position: 'absolute', left: 0, width: 1920, top: Y0 + 2 * (s + g) + 60, display: 'flex', justifyContent: 'center', gap: 70}}>{(e.words || []).map((w, i) => <div key={i} style={up(t, A(c, w.at), .45, 12)}><Tx s={58} w={600}>{w.s}</Tx></div>)}</div>
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: Y0 + 2 * (s + g) + 170, textAlign: 'center', ...fin(t, A(c, e.subAt, at + 2), .5)}}><Tx s={30} c={TH.sub}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

export const RBK = {rb_online: RbOnline, rb_props: RbProps, rb_board: RbBoard, rb_cash: RbCash, rb_mail: RbMail, rb_lab: RbLab, rb_tiles: RbTiles, rb_left: RbLeft, rb_bricks: RbBricks, rb_url: RbUrl, rb_days: RbDays};

// ---- the chapter card, set like Studio's Output window: a few log lines print, then the chapter's title is typed large, then its question
export const RbChapter = ({t, n, title, q, log = []}) => { const T0 = 1.5, per = .07; const ty = Math.floor(clamp((t - T0) / (title.length * per)) * title.length); const done = T0 + title.length * per; const cur = t > T0 - .2 && t < done + .9 && Math.floor(t * 2.4) % 2 === 0; const qa = done + .6;
  const qn = Math.floor(clamp((t - qa) / (q.replace(/\[\[|\]\]/g, '').length * .035)) * q.replace(/\[\[|\]\]/g, '').length); let left = qn;
  const qel = q.split(/(\[\[.*?\]\])/).map((p, i) => { const ac = p.startsWith('[['); const s = ac ? p.slice(2, -2) : p; const show = s.slice(0, Math.max(0, left)); left -= s.length; return <span key={i} style={ac ? {color: TH.accent} : undefined}>{show}</span>; });
  return <AbsoluteFill style={{background: '#0c0d10'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(70,110,255,.10) 0%, transparent 70%)'}}/>
    <div style={{position: 'absolute', left: 190, top: 230, width: 1540, height: 600, borderRadius: 16, background: 'rgba(22,24,29,.9)', boxShadow: '0 0 0 1px rgba(255,255,255,.08), 0 50px 120px rgba(0,0,0,.6)', overflow: 'hidden', ...fin(t, .1, .5)}}>
      <div style={{padding: '18px 34px', background: 'rgba(255,255,255,.05)'}}><Tx s={26} w={600} c={TH.sub}>Output</Tx></div>
      <div style={{padding: '34px 44px'}}>
        {[...log, `Chapter ${n} loaded`].map((l, i) => <div key={i} style={fin(t, .35 + i * .28, .15)}><Tx s={28} c={i === log.length ? TH.green : TH.dim} f={TH.mono} lh={1.7}>{l}</Tx></div>)}
        <div style={{marginTop: 44}}><Tx s={150} w={800} lh={1.04} ls={-2} style={{whiteSpace: 'pre'}}>{title.slice(0, ty)}<span style={{display: 'inline-block', width: 8, height: 112, marginLeft: 8, marginRight: -16, background: cur ? TH.accent : 'transparent'}}/><span style={{opacity: 0}}>{title.slice(ty)}</span></Tx></div>
        <div style={{marginTop: 46, height: 60}}><Tx s={44} c={TH.sub} f={TH.mono} style={{whiteSpace: 'pre'}}>{t >= qa ? '> ' : ''}{qel}</Tx></div>
      </div></div>
  </AbsoluteFill>; };
