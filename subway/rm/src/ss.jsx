// ss.jsx: the Subway Surfers film's own devices. Original designs for the video in the language of the subway and of a bright mobile game:
// the in-run score readout, the station departure board, the metro line map, a graffiti tag sprayed on a wall, the store page on a phone, the top chart,
// the three lanes of track with the swipes, power-up timers, the split-screen video, the coin split, the metro ticket, the mission banner,
// the World Tour postcard and the platform sign that opens each chapter. No character is drawn: the game's own art appears only in its official
// screenshots and in gameplay recorded from the official web version.
import React from 'react';
import {AbsoluteFill, Img, staticFile, OffthreadVideo, Sequence} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
export const SC = {ink: '#1b1238', yellow: '#ffd21e', blue: '#27b4ff', pink: '#ff3d8b', green: '#5ee05a', orange: '#ff8a1e', white: '#ffffff', dim: '#c6c9d6', navy: '#101a3a', rail: '#8b8fa3'};
const LIL = 'Lilita One', NU = 'Nunito', MK = 'Permanent Marker', MONO = 'IBM Plex Mono';
const NOLIG = {fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "clig" 0'};
const Tx = ({children, s = 48, c = SC.white, f = NU, w = 900, ls = 0, lh = 1.12, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, letterSpacing: ls, lineHeight: lh, whiteSpace: 'pre', ...NOLIG, ...style}}>{children}</div>;
const outl = (w = 4, c = SC.ink, drop = 7) => ({textShadow: [`0 ${drop}px 0 ${c}`, ...Array.from({length: 16}, (_, i) => `${(Math.cos(i / 16 * 6.283) * w).toFixed(1)}px ${(Math.sin(i / 16 * 6.283) * w).toFixed(1)}px 0 ${c}`)].join(', ')});
const fin = (t, at, d = .3) => ({opacity: t < at ? 0 : seg(t, at, at + d)});
const pop = (t, at, d = .32) => { const k = eo5(seg(t, at, at + d)); const b = Math.sin(seg(t, at, at + d * 1.6) * Math.PI) * .06; return {opacity: t < at ? 0 : 1, transform: `scale(${lerp(.6, 1, k) + b})`}; };
const rise = (t, at, d = .4, dy = 30) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
const typed = (s, t, at, d) => s.slice(0, Math.floor(clamp((t - at) / Math.max(.05, d)) * s.length));
const fmt = (v, dec = 0) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0, dec = 0) => fmt(lerp(from, to, eo(seg(t, at, at + dur))), dec);    // whole digits only, never leading zeros
const fit = (txt, max, base, k = .56) => Math.min(base, Math.floor(max / Math.max(1, Math.max(...String(txt).split('\n').map(l => l.length)) * k)));
const Panel = ({x, y, w, h, c = SC.navy, r = 34, b = 6, style, children}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, background: c, border: `${b}px solid ${SC.ink}`, boxShadow: `0 ${b + 6}px 0 ${SC.ink}, 0 40px 90px rgba(0,0,0,.55)`, boxSizing: 'border-box', ...style}}>{children}</div>;
const Center = ({children, dy = 0, style}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${dy}px)`, ...style}}>{children}</AbsoluteFill>;
const Coin = ({x, y, s = 60, o = 1, rot = 0}) => <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: '50%', opacity: o, transform: `scaleX(${Math.abs(Math.cos(rot)) * .85 + .15})`,
  background: 'radial-gradient(circle at 35% 30%, #fff6b0 0%, #ffd21e 38%, #f0a800 72%, #b97400 100%)', border: `${Math.max(2, s / 18)}px solid #8a5200`, boxSizing: 'border-box', boxShadow: `inset 0 0 0 ${s * .12}px rgba(255,235,120,.55)`}}/>;

// ss_score: the run's score readout, made big: a label, a number counting up in whole digits, its unit on its own line, one small line under it
const SsScore = ({t, c, at, label, to, from = 0, dur = 1.6, pre = '', unit = '', sub, subAt, mult, text, dec = 0, col = SC.yellow}) => { const a = A(c, at); if (t < a) return null; const ra = a + .35; const sa = A(c, subAt, ra + dur + .2);
  const num = text ?? `${pre}${roll(t, ra, dur, to, from, dec)}`; const full = text ?? `${pre}${fmt(to, dec)}`; const ns = fit(full, 1500, 230, .58);
  return <Center dy={-20}>
    {label && <div style={rise(t, a, .4)}><Tx s={fit(label, 1600, 66, .55)} f={NU} w={900} style={{textAlign: 'center', ...outl(4, SC.ink, 5)}}>{label}</Tx></div>}
    <div style={{display: 'flex', alignItems: 'center', gap: 34, marginTop: 6, ...pop(t, a + .15)}}>
      {mult && <div style={{padding: '6px 26px 12px', borderRadius: 26, background: SC.blue, border: `6px solid ${SC.ink}`, boxShadow: `0 8px 0 ${SC.ink}`}}><Tx s={96} f={LIL} w={400}>{mult}</Tx></div>}
      <Tx s={ns} f={LIL} w={400} c={col} lh={1.04} style={{...outl(7, SC.ink, 12), fontFeatureSettings: '"tnum" 1'}}>{num}</Tx></div>
    {unit && <div style={rise(t, ra + .3, .4)}><Tx s={fit(unit, 1600, 78, .5)} f={LIL} w={400} style={{marginTop: 4, textAlign: 'center', ...outl(5, SC.ink, 7)}}>{unit}</Tx></div>}
    {sub && <div style={rise(t, sa, .45)}><Tx s={44} w={800} c={SC.white} style={{marginTop: 22, textAlign: 'center', whiteSpace: 'pre-wrap', maxWidth: 1500, textShadow: '0 3px 18px rgba(0,0,0,.9)'}}>{sub}</Tx></div>}
  </Center>; };

// ss_board: a station departure board; each row's letters flip into place on its cue
const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const flap = (s, t, at, d = .5) => { if (t < at) return ''; const k = seg(t, at, at + d); const f = Math.floor(t * 30); return [...s].map((ch, i) => (ch === ' ' || k >= (i + 1) / s.length) ? ch : CH[Math.floor(rnd(i * 7 + f) * CH.length)]).join(''); };
const SsBoard = ({t, c, at, title = 'Departures', rows = []}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .45)); const W = 1560, rh = 118, H = 150 + rows.length * rh + 30;
  const tw = Math.max(...rows.map(r => (r.time || '').length), 4) * 31 + 60;
  return <AbsoluteFill style={{opacity: clamp(k * 1.5)}}><Panel x={(1920 - W) / 2} y={(1080 - H) / 2 + (1 - k) * 40} w={W} h={H} c={'#0b0f1d'} r={26}>
    <div style={{height: 120, borderRadius: '20px 20px 0 0', background: SC.yellow, display: 'flex', alignItems: 'center', padding: '0 44px', borderBottom: `6px solid ${SC.ink}`}}>
      <Tx s={64} f={LIL} w={400} c={SC.ink}>{title}</Tx></div>
    {rows.map((r, i) => { const ra = A(c, r.at, a + .3 + i * .3); return <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 140 + i * rh, height: rh - 14, borderRadius: 14, background: '#151b31', display: 'flex', alignItems: 'center', opacity: t < ra - .05 ? .25 : 1}}>
      <div style={{width: tw, paddingLeft: 26}}><Tx s={52} f={MONO} w={600} c={SC.yellow}>{flap(r.time || '', t, ra, .35)}</Tx></div>
      <div style={{flex: 1, overflow: 'hidden'}}><Tx s={fit(r.dest, W - tw - 140, 54, .6)} f={MONO} w={600} c={r.c || SC.white}>{flap((r.dest || '').toUpperCase(), t, ra + .1, .55)}</Tx>
        {r.note && <Tx s={30} f={NU} w={700} c={SC.dim} style={{marginTop: 2, ...fin(t, ra + .6, .3)}}>{r.note}</Tx>}</div></div>; })}
  </Panel></AbsoluteFill>; };

// ss_line: a metro line map; a train runs to each station as it is named
const SsLine = ({t, c, at, stops = [], col = SC.pink, title}) => { const a = A(c, at); if (t < a) return null; const n = stops.length; const x0 = 200, x1 = 1720, y = 560; const X = i => n < 2 ? 960 : lerp(x0, x1, i / (n - 1));
  const ats = stops.map((s, i) => A(c, s.at, a + .3 + i * .8)); let pos = 0; ats.forEach((sa, i) => { if (t >= sa) pos = i; });
  const pi = ats.findIndex((sa, i) => i > 0 && t >= sa && t < sa + .9); const tx = pi > 0 ? lerp(X(pi - 1), X(pi), eo(seg(t, ats[pi], ats[pi] + .9))) : X(pos);
  const k = eo5(seg(t, a, a + .6));
  return <AbsoluteFill>
    {title && <div style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center', ...rise(t, a, .4)}}><Tx s={60} f={LIL} w={400} style={outl(4, SC.ink, 6)}>{title}</Tx></div>}
    <div style={{position: 'absolute', left: x0 - 40, top: y - 16, width: (x1 - x0 + 80) * k, height: 32, borderRadius: 16, background: col, border: `5px solid ${SC.ink}`, boxShadow: `0 7px 0 ${SC.ink}`}}/>
    {stops.map((s, i) => { const sa = ats[i]; const on = t >= sa; const up = i % 2 === 0;
      return <React.Fragment key={i}><div style={{position: 'absolute', left: X(i) - 34, top: y - 34, width: 68, height: 68, borderRadius: '50%', background: on ? SC.white : '#5a5f78', border: `8px solid ${SC.ink}`, boxSizing: 'border-box', ...fin(t, a + .2 + i * .08, .3)}}/>
        <div style={{position: 'absolute', left: X(i) - 210, width: 420, top: up ? y - 210 : y + 70, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, sa, .4, up ? 20 : -20)}}>
          <Tx s={fit(s.name, 400, 50, .58)} w={900} style={{textAlign: 'center', ...outl(3, SC.ink, 4)}}>{s.name}</Tx>
          {s.sub && <Tx s={32} w={800} c={SC.yellow} style={{marginTop: 6, textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,.9)'}}>{s.sub}</Tx>}</div></React.Fragment>; })}
    {n > 0 && <div style={{position: 'absolute', left: tx - 70, top: y - 62, width: 140, height: 70, borderRadius: '30px 30px 14px 14px', background: SC.yellow, border: `6px solid ${SC.ink}`, boxShadow: `0 8px 0 ${SC.ink}`, ...fin(t, ats[0], .3)}}>
      <div style={{position: 'absolute', left: 16, top: 12, width: 44, height: 22, borderRadius: 8, background: '#7fd3ff', border: `4px solid ${SC.ink}`}}/><div style={{position: 'absolute', right: 16, top: 12, width: 44, height: 22, borderRadius: 8, background: '#7fd3ff', border: `4px solid ${SC.ink}`}}/></div>}
  </AbsoluteFill>; };

// ss_tag: a word sprayed on a wall: the paint goes on left to right, the mist settles, a few drips run
const SsTag = ({t, c, at, text, sub, subAt, col = SC.pink, dur = 1.3, wall = true}) => { const a = A(c, at); if (t < a) return null; const lines = String(text).split('\n'); const s = fit(text, 1500, 250, .66); const k = seg(t, a + .15, a + .15 + dur);
  return <AbsoluteFill>
    {wall && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(40,42,52,.55), rgba(20,20,28,.7))', ...fin(t, a, .3)}}/>}
    <Center dy={sub ? -50 : 0}><div style={{position: 'relative', transform: 'rotate(-3deg)'}}>
      <div style={{clipPath: `inset(-40px ${(1 - k) * 100}% -120px -40px)`}}>
        <Tx s={s} f={MK} w={400} c={col} lh={1.05} style={{textAlign: 'center', filter: 'drop-shadow(0 0 14px rgba(255,255,255,.12))', textShadow: `0 0 26px ${col}66, 6px 8px 0 ${SC.ink}`}}>{text}</Tx>
        {Array.from({length: 7}, (_, i) => { const x = rnd(i + 3) * .9 + .05; const da = a + .15 + dur * x; const L = 40 + rnd(i + 9) * 120;
          return <div key={i} style={{position: 'absolute', left: `${x * 100}%`, top: `${(lines.length * s * 1.05) * (.7 + rnd(i) * .2)}px`, width: 7, borderRadius: 4, background: col, height: L * eo(seg(t, da + .2, da + 1.6)), opacity: .85}}/>; })}</div></div>
      {sub && <div style={rise(t, A(c, subAt, a + dur + .3), .45)}><Tx s={46} w={800} style={{marginTop: 40, textAlign: 'center', whiteSpace: 'pre-wrap', maxWidth: 1500, textShadow: '0 3px 18px rgba(0,0,0,.95)'}}>{sub}</Tx></div>}</Center>
  </AbsoluteFill>; };

// ss_store: the game's page in a store, on a phone; a rank badge, a rating, a counter
const Phone = ({x, y, w = 470, h = 940, children, k = 1}) => <div style={{position: 'absolute', left: x, top: y + (1 - k) * 60, width: w, height: h, borderRadius: 64, background: '#0c0d12', border: `10px solid #2a2c36`, boxShadow: '0 40px 100px rgba(0,0,0,.7)', overflow: 'hidden', opacity: clamp(k * 1.5)}}>
  <div style={{position: 'absolute', left: w / 2 - 70, top: 14, width: 140, height: 30, borderRadius: 16, background: '#000', zIndex: 5}}/>{children}</div>;
const SsStore = ({t, c, at, icon, title = 'Subway Surfers', dev = 'Kiloo', price = 'GET', badge, badgeAt, rating, ratingAt, shot, big, bigAt, bigSub}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const ba = A(c, badgeAt, a + .9); const ra = A(c, ratingAt, a + 1.3); const ga = A(c, bigAt, a + 1.5);
  const px = big ? 300 : 725;
  return <AbsoluteFill>
    <Phone x={px} y={70} k={k}><div style={{position: 'absolute', inset: 0, background: '#f5f6fa'}}>
      <div style={{position: 'absolute', left: 34, top: 90, display: 'flex', gap: 24, alignItems: 'center'}}>
        {icon && <Img src={staticFile(`a/photos/${icon}.jpg`)} style={{width: 150, height: 150, borderRadius: 34, boxShadow: '0 6px 18px rgba(0,0,0,.25)'}}/>}
        <div><Tx s={fit(title, 230, 36, .55)} c={'#111'} w={900} style={{whiteSpace: 'pre-wrap', width: 240}}>{title}</Tx><Tx s={24} c={'#777'} w={700} style={{marginTop: 4}}>{dev}</Tx>
          <div style={{marginTop: 14, width: 110, height: 46, borderRadius: 23, background: '#1f7cf2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={24} w={900}>{price}</Tx></div></div></div>
      {rating && <div style={{position: 'absolute', left: 34, right: 34, top: 290, display: 'flex', justifyContent: 'space-between', ...fin(t, ra, .3)}}><Tx s={26} c={'#555'} w={800}>{rating[0]}</Tx><Tx s={26} c={'#111'} w={900}>{rating[1]}</Tx></div>}
      {shot && <Img src={staticFile(`a/photos/${shot}.jpg`)} style={{position: 'absolute', left: 34, top: 350, width: 382, height: 520, objectFit: 'cover', borderRadius: 22}}/>}
      {badge && <div style={{position: 'absolute', left: 60, top: 300, ...pop(t, ba)}}><div style={{padding: '10px 26px', borderRadius: 20, background: SC.yellow, border: `5px solid ${SC.ink}`, boxShadow: `0 6px 0 ${SC.ink}`}}><Tx s={40} f={LIL} w={400} c={SC.ink}>{badge}</Tx></div></div>}
    </div></Phone>
    {big && <div style={{position: 'absolute', left: 880, top: 300, width: 960}}>
      <div style={pop(t, ga)}><Tx s={fit(big, 940, 170, .55)} f={LIL} w={400} c={SC.yellow} style={outl(6, SC.ink, 10)}>{big}</Tx></div>
      {bigSub && <div style={rise(t, ga + .4, .4)}><Tx s={46} w={800} style={{marginTop: 20, whiteSpace: 'pre-wrap', maxWidth: 940, textShadow: '0 3px 16px rgba(0,0,0,.9)'}}>{bigSub}</Tx></div>}</div>}
  </AbsoluteFill>; };

// ss_chart: a top chart, one row lighting up
const SsChart = ({t, c, at, title, rows = [], note}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const W = 1240, rh = 112, H = 140 + rows.length * rh + (note ? 70 : 20);
  return <AbsoluteFill style={{opacity: clamp(k * 1.5)}}><Panel x={(1920 - W) / 2} y={(1080 - H) / 2 + (1 - k) * 40} w={W} h={H} c={'#f4f5fa'} r={36}>
    <div style={{padding: '30px 50px 10px'}}><Tx s={fit(title, W - 100, 54, .55)} c={SC.ink} w={900}>{title}</Tx></div>
    {rows.map((r, i) => { const ra = A(c, r.at, a + .4 + i * .25); const hl = r.hl && t >= A(c, r.hlAt ?? r.at, ra);
      return <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 120 + i * rh, height: rh - 16, borderRadius: 22, background: hl ? SC.yellow : '#e6e8f0', border: hl ? `5px solid ${SC.ink}` : '5px solid transparent', display: 'flex', alignItems: 'center', gap: 30, padding: '0 30px', boxSizing: 'border-box', ...rise(t, ra, .35, 20)}}>
        <Tx s={50} f={LIL} w={400} c={r.rank ? SC.ink : 'rgba(0,0,0,0)'} style={{width: 70, textAlign: 'center'}}>{r.rank || '·'}</Tx>
        <Tx s={fit(r.name, W - 330, 50, .55)} c={SC.ink} w={900}>{r.name}</Tx>{r.val && <Tx s={36} c={'#444'} w={800} style={{marginLeft: 'auto'}}>{r.val}</Tx>}</div>; })}
    {note && <div style={{position: 'absolute', left: 50, bottom: 22}}><Tx s={28} c={'#666'} w={700}>{note}</Tx></div>}
  </Panel></AbsoluteFill>; };

// ss_lanes: the three lanes of track, seen from behind the runner; swipes light up on their cues, trains come down the lanes
const Arrow = ({dir, s = 150}) => { const r = {left: 180, right: 0, up: -90, down: 90}[dir] ?? 0;
  return <div style={{width: s, height: s, borderRadius: s * .28, background: SC.yellow, border: `7px solid ${SC.ink}`, boxShadow: `0 9px 0 ${SC.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <svg width={s * .62} height={s * .62} viewBox="0 0 100 100" style={{transform: `rotate(${r}deg)`}}><path d="M15 40 H55 V18 L90 50 L55 82 V60 H15 Z" fill={SC.ink}/></svg></div>; };
const SsLanes = ({t, c, at, swipes = [], trains = [], speed = 1, title, plain}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .6)); const off = ((t - a) * 900 * speed) % 200;
  return <AbsoluteFill style={{opacity: clamp(k * 1.4)}}>
    {!plain && <AbsoluteFill style={{background: 'linear-gradient(180deg, #5fc8ff 0%, #9be3ff 38%, #3b3550 38.2%, #2a2540 100%)'}}/>}
    {!plain && <div style={{position: 'absolute', left: 960 - 900, top: 400, width: 1800, height: 1400, transformOrigin: '50% 0%', transform: 'perspective(900px) rotateX(64deg)'}}>
      <div style={{position: 'absolute', inset: 0, background: '#4a4458'}}/>
      {[0, 1, 2].map(l => <React.Fragment key={l}>
        <div style={{position: 'absolute', left: 150 + l * 520, top: 0, width: 460, height: 1400, background: `repeating-linear-gradient(180deg, #6b5a48 0 40px, transparent 40px 200px)`, backgroundPositionY: off}}/>
        {[0, 1].map(r => <div key={r} style={{position: 'absolute', left: 150 + l * 520 + (r ? 400 : 40), top: 0, width: 20, height: 1400, background: SC.rail, boxShadow: '0 0 0 3px #2b2838'}}/>)}</React.Fragment>)}
      {trains.map((tr, i) => { const ta = A(c, tr.at, a); if (t < ta) return null; const z = lerp(-1300, 1600, seg(t, ta, ta + (tr.d ?? 2.2)));
        return <div key={i} style={{position: 'absolute', left: 150 + tr.lane * 520 + 20, top: 0, width: 420, height: 600, transform: `translateY(${-z + 300}px)`, borderRadius: 30, background: tr.col || '#e8eef8', border: `10px solid ${SC.ink}`, boxShadow: `inset 0 -80px 0 ${tr.col2 || '#ff5a5a'}`}}/>; })}
    </div>}
    {title && <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', ...rise(t, a + .2, .4)}}><Tx s={62} f={LIL} w={400} style={outl(5, SC.ink, 7)}>{title}</Tx></div>}
    {swipes.map((s, i) => { const sa = A(c, s.at, a + .5 + i); const nx = swipes[i + 1] ? A(c, swipes[i + 1].at, sa + 1.5) : 1e9; if (t < sa || t > nx) return null;
      return <Center key={i} dy={-120}><div style={pop(t, sa)}><Arrow dir={s.dir}/></div>
        <div style={rise(t, sa + .15, .3)}><Tx s={fit(s.label, 1500, 66, .55)} f={LIL} w={400} style={{marginTop: 26, textAlign: 'center', ...outl(5, SC.ink, 7)}}>{s.label}</Tx></div></Center>; })}
  </AbsoluteFill>; };

// ss_power: power-up timers, one pill per item, each bar filling on its cue (or draining, for the hoverboard)
const SsPower = ({t, c, at, title, rows = []}) => { const a = A(c, at); if (t < a) return null; const W = 1200, rh = 132, y0 = (1080 - rows.length * rh) / 2 + (title ? 40 : 0);
  return <AbsoluteFill>
    {title && <div style={{position: 'absolute', left: 0, right: 0, top: y0 - 120, display: 'flex', justifyContent: 'center', ...rise(t, a, .4)}}><Tx s={60} f={LIL} w={400} style={outl(4, SC.ink, 6)}>{title}</Tx></div>}
    {rows.map((r, i) => { const ra = A(c, r.at, a + .3 + i * .4); const col = r.c || [SC.blue, SC.green, SC.pink, SC.orange, SC.yellow][i % 5]; const fill = r.drain ? 1 - seg(t, ra + .4, ra + .4 + (r.dur ?? 3)) : eo(seg(t, ra + .2, ra + .2 + (r.dur ?? .9)));
      return <div key={i} style={{position: 'absolute', left: (1920 - W) / 2, top: y0 + i * rh, width: W, height: rh - 26, ...rise(t, ra, .35)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 54, background: '#141a33', border: `6px solid ${SC.ink}`, boxShadow: `0 8px 0 ${SC.ink}`}}/>
        <div style={{position: 'absolute', left: 6, top: 6, bottom: 6, width: `calc(${fill * 100}% - 12px)`, borderRadius: 48, background: col, opacity: .9}}/>
        <div style={{position: 'absolute', left: 44, top: 0, bottom: 0, right: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <Tx s={fit(r.name, 640, 54, .55)} f={LIL} w={400} style={outl(4, SC.ink, 5)}>{r.name}</Tx>{r.sub && <Tx s={fit(r.sub, 440, 38, .55)} w={900} style={outl(3, SC.ink, 3)}>{r.sub}</Tx>}</div></div>; })}
  </AbsoluteFill>; };

// ss_split: a vertical video with the game playing in its bottom half
const SsSplit = ({t, c, at, vid, frm = 0, clips, img, top = 'someone telling a story', likes, likesAt, len = 12}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const W = 540, H = 960, x = 690, y = 60; const la = A(c, likesAt, a + 1.2);
  return <AbsoluteFill>
    <Phone x={x} y={y} w={W} h={H} k={k}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W - 20, height: (H - 20) / 2, background: 'linear-gradient(180deg, #2b2f45, #1b1d2c)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{display: 'flex', gap: 10, alignItems: 'center', height: 150}}>{Array.from({length: 17}, (_, i) => <div key={i} style={{width: 14, borderRadius: 7, background: SC.white, opacity: .85, height: 20 + Math.abs(Math.sin(t * 7 + i * 1.3) * Math.sin(t * 2.3 + i)) * 120}}/>)}</div>
        <Tx s={30} w={800} c={SC.dim} style={{marginTop: 20}}>{top}</Tx></div>
      <div style={{position: 'absolute', left: 0, top: (H - 20) / 2, width: W - 20, height: (H - 20) / 2, overflow: 'hidden', background: '#000'}}>
        {clips ? (() => { let acc = a; return clips.map(([src, f0, L], i) => { const st = acc; acc += L; return <Sequence key={i} from={Math.round(st * 30)} durationInFrames={Math.max(1, Math.round(L * 30))} layout="none"><OffthreadVideo src={staticFile(`a/vid/${src}.mp4`)} muted startFrom={Math.round(f0 * 30)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/></Sequence>; }); })()
          : vid ? <Sequence from={Math.round(a * 30)} durationInFrames={Math.round(len * 30)} layout="none"><OffthreadVideo src={staticFile(`a/vid/${vid}.mp4`)} muted startFrom={Math.round(frm * 30)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></Sequence>
          : img ? <Img src={staticFile(`a/photos/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/> : null}</div>
    </Phone>
    {likes != null && <div style={{position: 'absolute', left: x + W + 60, top: 520, ...pop(t, la)}}><Tx s={100} f={LIL} w={400} c={SC.pink} style={outl(5, SC.ink, 7)}>{'♥'}</Tx><Tx s={60} f={LIL} w={400} style={outl(4, SC.ink, 6)}>{likes}</Tx></div>}
  </AbsoluteFill>; };

// ss_coins: a pile of coins that splits into two equal stacks
const SsCoins = ({t, c, at, left = 'Kiloo', right = 'SYBO', splitAt, label, pct = '50%'}) => { const a = A(c, at); if (t < a) return null; const sa = A(c, splitAt, a + 1.2); const k = eo5(seg(t, sa, sa + .8));
  const coins = Array.from({length: 22}, (_, i) => { const side = i % 2 ? 1 : -1; const lvl = Math.floor(i / 2); const fx = 960 + side * k * 330; const fy = 720 - lvl * 26; const sx = 960 + (rnd(i) - .5) * 360; const sy = 720 - rnd(i + 5) * 140;
    const ia = a + .1 + i * .04; const drop = eo5(seg(t, ia, ia + .4)); return {x: lerp(sx, fx, k), y: lerp(sy, fy, k) - (1 - drop) * 500, o: t < ia ? 0 : 1}; });
  return <AbsoluteFill>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: 130, display: 'flex', justifyContent: 'center', ...rise(t, a, .4)}}><Tx s={fit(label, 1600, 62, .55)} f={LIL} w={400} style={outl(4, SC.ink, 6)}>{label}</Tx></div>}
    {coins.map((q, i) => <Coin key={i} x={q.x} y={q.y} s={120} o={q.o} rot={0}/>)}
    {[[-1, left], [1, right]].map(([sd, nm]) => <div key={nm} style={{position: 'absolute', left: 960 + sd * 330 - 260, width: 520, top: 800, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, sa + .7, .4)}}>
      <Tx s={90} f={LIL} w={400} c={SC.yellow} style={outl(5, SC.ink, 8)}>{pct}</Tx><Tx s={52} w={900} style={outl(3, SC.ink, 4)}>{nm}</Tx></div>)}
  </AbsoluteFill>; };

// ss_ticket: a metro ticket printed for one moment of the story
const SsTicket = ({t, c, at, top, title, rows = [], stamp, stampAt, col = SC.blue}) => { const a = A(c, at); if (t < a) return null; const kw = rows.some(r => r.k) ? Math.min(560, Math.max(200, Math.max(...rows.map(r => (r.k || '').length)) * 21 + 30)) : 0; const k = eo5(seg(t, a, a + .5)); const W = 1340, H = 300 + rows.length * 84; const sa = A(c, stampAt, a + 1.4);
  return <AbsoluteFill style={{opacity: clamp(k * 1.5)}}><div style={{position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2 + (1 - k) * 50, width: W, height: H, borderRadius: 30, background: '#fbf7ec', boxShadow: '0 40px 100px rgba(0,0,0,.6)', overflow: 'hidden'}}>
    <div style={{height: 120, background: col, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px'}}><Tx s={fit(top, W - 300, 52, .55)} f={LIL} w={400} style={outl(3, SC.ink, 4)}>{top}</Tx><Tx s={40} f={LIL} w={400} c={SC.ink}>{'● ● ●'}</Tx></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 0, borderTop: '6px dashed rgba(0,0,0,.18)'}}/>
    <div style={{padding: '34px 50px 0'}}><Tx s={fit(title, W - 120, 70, .56)} c={SC.ink} w={900}>{title}</Tx>
      {rows.map((r, i) => { const ra = A(c, r.at, a + .6 + i * .35); return <div key={i} style={{display: 'flex', gap: 30, marginTop: 20, ...rise(t, ra, .35, 14)}}>
        <Tx s={36} c={'#7a7466'} w={800} style={{width: kw, flexShrink: 0}}>{r.k}</Tx><Tx s={fit(r.v, W - 160 - kw, 42, .55)} c={SC.ink} w={900}>{r.v}</Tx></div>; })}</div>
    {stamp && <div style={{position: 'absolute', right: 60, bottom: 40, transform: `rotate(-9deg) scale(${lerp(1.6, 1, eo5(seg(t, sa, sa + .25)))})`, opacity: t < sa ? 0 : .9, border: `8px solid ${SC.pink}`, borderRadius: 18, padding: '6px 26px'}}><Tx s={54} f={LIL} w={400} c={SC.pink}>{stamp}</Tx></div>}
  </div></AbsoluteFill>; };

// ss_toast: a mission banner dropping in from the top, coins bursting
const SsToast = ({t, c, at, title = 'Mission complete!', text, sub, subAt}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const W = 1500;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: (1920 - W) / 2, top: lerp(-300, 250, k), width: W}}>
      <div style={{margin: '0 auto', width: 760, height: 96, borderRadius: '30px 30px 0 0', background: SC.green, border: `6px solid ${SC.ink}`, borderBottom: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={56} f={LIL} w={400} style={outl(4, SC.ink, 5)}>{title}</Tx></div>
      <div style={{borderRadius: 40, background: SC.navy, border: `6px solid ${SC.ink}`, boxShadow: `0 12px 0 ${SC.ink}, 0 40px 90px rgba(0,0,0,.6)`, padding: '40px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Tx s={fit(text, W - 140, 96, .55)} f={LIL} w={400} c={SC.yellow} style={{textAlign: 'center', ...outl(5, SC.ink, 8)}}>{text}</Tx>
        {sub && <div style={rise(t, A(c, subAt, a + .7), .4)}><Tx s={44} w={800} style={{marginTop: 16, textAlign: 'center', whiteSpace: 'pre-wrap', maxWidth: W - 140}}>{sub}</Tx></div>}</div></div>
    {Array.from({length: 14}, (_, i) => { const ang = rnd(i) * 6.283; const d = 300 + rnd(i + 4) * 500; const kk = eo(seg(t, a + .4, a + 1.4)); return <Coin key={i} x={960 + Math.cos(ang) * d * kk} y={470 + Math.sin(ang) * d * kk * .6 + kk * kk * 200} s={64} o={(1 - seg(t, a + 1.1, a + 1.6)) * (t > a + .4 ? 1 : 0)} rot={t * 6 + i}/>; })}
  </AbsoluteFill>; };

// ss_post: a World Tour postcard: a real photograph of the city, its name, a stamp
const SsPost = ({t, c, at, src, city, top = 'World Tour', stamp, sub, pos}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .55)); const W = 1420, H = 900;
  return <AbsoluteFill style={{opacity: clamp(k * 1.5)}}><div style={{position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2 + (1 - k) * 60, width: W, height: H, background: '#fdfaf2', borderRadius: 14, boxShadow: '0 40px 110px rgba(0,0,0,.7)', transform: `rotate(${lerp(-2.5, -1.2, k)}deg)`}}>
    <div style={{position: 'absolute', left: 30, top: 30, right: 30, bottom: 150, overflow: 'hidden', borderRadius: 6}}><Img src={staticFile(`a/photos/${src}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos || '50% 50%', transform: `scale(${lerp(1.02, 1.08, clamp((t - a) / 8))})`}}/></div>
    <div style={{position: 'absolute', left: 50, bottom: 34}}><Tx s={30} c={'#8a8273'} w={800}>{top}</Tx><Tx s={fit(city, 1000, 76, .55)} f={LIL} w={400} c={SC.ink}>{city}</Tx></div>
    {sub && <div style={{position: 'absolute', right: 230, bottom: 52, ...fin(t, a + .8, .4)}}><Tx s={36} c={'#6d6658'} w={800}>{sub}</Tx></div>}
    {stamp && <div style={{position: 'absolute', right: 40, bottom: 26, width: 150, height: 110, border: `6px dashed ${SC.pink}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(6deg)', ...pop(t, a + .9)}}><Tx s={34} f={LIL} w={400} c={SC.pink} style={{textAlign: 'center'}}>{stamp}</Tx></div>}
  </div></AbsoluteFill>; };

export const SSK = {ss_score: SsScore, ss_board: SsBoard, ss_line: SsLine, ss_tag: SsTag, ss_store: SsStore, ss_chart: SsChart, ss_lanes: SsLanes, ss_power: SsPower, ss_split: SsSplit, ss_coins: SsCoins, ss_ticket: SsTicket, ss_toast: SsToast, ss_post: SsPost};

// the chapter card: a platform sign. The line bullet with the chapter number, the station name (the chapter), its years, then the question, over the run blurred behind
export const SsChapter = ({t, n, title, q, years = [], photo, vid, frm = 0}) => { const k1 = eo5(seg(t, .2, .8)), out = 1 - seg(t, 7.3, 7.85); const qa = 2.6; const qs = typed(q || '', t, qa, Math.min(1.6, (q || '').length * .03));
  const cols = [SC.pink, SC.blue, SC.green, SC.orange, SC.yellow, SC.pink, SC.blue, SC.green, SC.orange];
  return <AbsoluteFill style={{background: '#070812'}}>
    {photo && <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(18px) brightness(.38) saturate(1.1)', opacity: out}}/>}
    {vid && <AbsoluteFill style={{opacity: out}}><OffthreadVideo src={staticFile(`a/vid/${vid}.mp4`)} muted startFrom={Math.round(frm * 30)} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(18px) brightness(.38) saturate(1.1)'}}/></AbsoluteFill>}
    <div style={{position: 'absolute', left: 210, top: 300, width: 1500, height: 300, borderRadius: 30, background: SC.navy, border: `8px solid ${SC.ink}`, boxShadow: `0 14px 0 ${SC.ink}, 0 50px 120px rgba(0,0,0,.7)`, transform: `translateY(${(1 - k1) * -80}px)`, opacity: clamp(k1 * 1.6) * out, display: 'flex', alignItems: 'center', gap: 50, padding: '0 60px', boxSizing: 'border-box'}}>
      <div style={{width: 190, height: 190, borderRadius: '50%', background: cols[(n - 1) % 9], border: `8px solid ${SC.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Tx s={120} f={LIL} w={400} style={outl(5, SC.ink, 6)}>{n}</Tx></div>
      <div><Tx s={38} w={800} c={SC.dim}>{`Chapter ${n}${years[n - 1] ? '  ·  ' + years[n - 1] : ''}`}</Tx>
        <Tx s={fit(title, 1100, 120, .52)} f={LIL} w={400} style={{marginTop: 8}}>{title}</Tx></div></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 680, display: 'flex', justifyContent: 'center', opacity: out}}><Tx s={fit(q || '', 1600, 62, .52)} w={800} c={SC.white} style={{textAlign: 'center', minHeight: 80, textShadow: '0 3px 18px rgba(0,0,0,.9)'}}>{qs}</Tx></div>
  </AbsoluteFill>; };
