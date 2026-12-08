// fn.jsx: the Five Nights at Freddy's film's own devices. Everything here is drawn for the video as an original design in the language of the
// night guard's world: the security tablet and its camera feeds, the office's power and clock readout, the 12 AM / 6 AM night screens,
// the answering machine, the paycheck, the newspaper clippings, the building's camera map, the prize-ticket counter, the cinema marquee.
// No character, animatronic or sprite is drawn; the games' own art appears only in Scott Cawthon's and Steel Wool's published images and trailers.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const VT = 'VT323', MS = 'Montserrat', SER = 'Source Serif 4', MONO = 'IBM Plex Mono';
export const F = {white: '#f2f2ee', dim: '#a9b0a8', green: '#7dff9a', red: '#ff3b30', amber: '#ffcf3d', ink: '#1b1712', paper: '#ece3cf', paper2: '#d9ccb0', black: '#050505'};
const Tx = ({children, s = 48, c = F.white, f = VT, w = 400, ls = 0, lh = 1.1, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, letterSpacing: ls, lineHeight: lh, whiteSpace: 'pre', fontVariantLigatures: 'none', fontFeatureSettings: '"liga" 0, "clig" 0', ...style}}>{children}</div>;
const glow = c => `0 0 6px ${c}, 0 0 18px ${c}55`;
const fin = (t, at, d = .3) => ({opacity: t < at ? 0 : seg(t, at, at + d)});
const pop = (t, at, d = .28) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : 1, transform: `scale(${lerp(.86, 1, k)})`}; };
const rise = (t, at, d = .4, dy = 24) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
const typed = (s, t, at, d) => { const n = Math.floor(clamp((t - at) / Math.max(.05, d)) * s.length); return s.slice(0, n); };
const fmt = (v, dec = 0) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0, dec = 0) => fmt(lerp(from, to, eo(seg(t, at, at + dur))), dec);
// ---- film grain, scanlines, a rolling bar: the look of a cheap security monitor, laid over whatever is behind
const Noise = ({t, o = .12, seed = 0}) => { const f = Math.floor(t * 30); return <AbsoluteFill style={{opacity: o, mixBlendMode: 'screen', pointerEvents: 'none'}}>
  <Img src={staticFile(`grain/g${(f + seed) % 6}.png`)} style={{width: '100%', height: '100%', transform: `scale(${1.2 + (f % 3) * .1}) translate(${(f * 37) % 40 - 20}px, ${(f * 53) % 40 - 20}px)`}}/></AbsoluteFill>; };
const Scan = ({t, o = .22}) => <AbsoluteFill style={{pointerEvents: 'none'}}>
  <AbsoluteFill style={{opacity: o, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.55) 0 2px, rgba(0,0,0,0) 2px 5px)'}}/>
  <div style={{position: 'absolute', left: 0, width: 1920, height: 140, top: ((t * 160) % 1400) - 200, background: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.05), rgba(255,255,255,0))'}}/></AbsoluteFill>;
// a burst of full static (between camera feeds, or when something is cut)
export const Static = ({t, a = 0, d = .35, o = 1}) => { if (t < a || t > a + d) return null; const k = 1 - seg(t, a + d * .55, a + d); const f = Math.floor(t * 30);
  return <AbsoluteFill style={{opacity: o * k, background: '#777'}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%', filter: 'contrast(3.5) grayscale(1)', transform: `scale(${2 + (f % 2)})`}}/></AbsoluteFill>; };
// ---- the building's camera map (an original floor plan): rooms are rects in a 520 x 380 box, cams sit in them
const ROOMS = {
  '1A': [190, 10, 140, 70, 'Show Stage'], '1B': [150, 90, 220, 120, 'Dining Area'], '1C': [60, 120, 80, 70, 'Pirate Cove'], '5': [20, 30, 110, 70, 'Backstage'],
  '7': [400, 40, 100, 90, 'Restrooms'], '6': [400, 150, 100, 60, 'Kitchen'], '3': [40, 220, 90, 60, 'Supply Closet'], '2A': [160, 220, 50, 120, 'West Hall'],
  '2B': [215, 300, 40, 60, 'W. Hall Corner'], '4A': [310, 220, 50, 120, 'East Hall'], '4B': [265, 300, 40, 60, 'E. Hall Corner'], 'YOU': [215, 230, 90, 60, 'Office']};
const Map = ({t, x, y, s = 1, sel, at = 0, labels, lit = {}}) => <div style={{position: 'absolute', left: x, top: y, width: 520 * s, height: 380 * s, ...fin(t, at, .25)}}>
  <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: '0 0', width: 520, height: 380}}>
    {Object.entries(ROOMS).map(([k, [rx, ry, rw, rh]]) => { const on = k === sel || (lit[k] != null && t >= lit[k]); const blink = on && Math.floor(t * 2.2) % 2 === 0;
      return <div key={k} style={{position: 'absolute', left: rx, top: ry, width: rw, height: rh, border: '3px solid rgba(235,235,225,.85)', background: k === 'YOU' ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.25)', boxSizing: 'border-box'}}>
        {k !== 'YOU' && <div style={{position: 'absolute', left: rw / 2 - 26, top: rh / 2 - 17, width: 52, height: 34, background: on ? (blink ? '#8ee26b' : '#5aa83f') : 'rgba(40,40,40,.92)', border: '2px solid #ddd', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Tx s={22} c={on ? '#0b1a06' : '#eee'}>{k}</Tx></div>}
        {k === 'YOU' && <Tx s={24} c={'#fff'} style={{position: 'absolute', left: 22, top: 16}}>YOU</Tx>}
        {labels && labels[k] && <Tx s={20} c={'#fff'} style={{position: 'absolute', left: 4, top: rh + 2, textShadow: '0 0 6px #000'}}>{labels[k]}</Tx>}</div>; })}</div></div>;
// =====================================================================================================================================
// fn_cam: a security camera feed laid over the picture behind (CAM label, room name, REC, a time code, the map in the corner)
const FnCam = ({t, c, at, cam = '1A', room, stamp, map = true, rec = true, flips = [], tint = .5, note, noteAt}) => { const a = A(c, at); if (t < a - .3) return null;
  const fl = flips.map(f => ({at: A(c, f.at), cam: f.cam, room: f.room, stamp: f.stamp})); let cur = {cam, room: room ?? (ROOMS[cam] || [])[4], stamp};
  for (const f of fl) if (t >= f.at) cur = {cam: f.cam, room: f.room ?? (ROOMS[f.cam] || [])[4], stamp: f.stamp ?? cur.stamp};
  return <AbsoluteFill>
    <AbsoluteFill style={{background: `rgba(10,30,20,${.18 * tint})`, mixBlendMode: 'multiply'}}/>
    <Noise t={t} o={.16}/><Scan t={t} o={.3}/>
    <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,.85)'}}/>
    <div style={{position: 'absolute', left: 60, top: 50, right: 60, bottom: 50, border: '3px solid rgba(240,240,235,.55)', ...fin(t, a, .2)}}/>
    {rec && Math.floor(t * 1.6) % 2 === 0 && <div style={{position: 'absolute', left: 100, top: 90, display: 'flex', alignItems: 'center', gap: 14, ...fin(t, a, .2)}}><div style={{width: 30, height: 30, borderRadius: 15, background: F.red, boxShadow: glow(F.red)}}/><Tx s={46}>REC</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: 'linear-gradient(0deg, rgba(0,0,0,.82), rgba(0,0,0,.55) 55%, rgba(0,0,0,0))', ...fin(t, a, .2)}}/>
    <div style={{position: 'absolute', left: 100, bottom: 86, ...fin(t, a + .1, .2)}}><Tx s={64} style={{textShadow: '0 0 10px #000'}}>{`CAM ${cur.cam}`}</Tx>{cur.room && <Tx s={44} c={F.dim} style={{textShadow: '0 0 10px #000'}}>{cur.room}</Tx>}</div>
    {cur.stamp && <div style={{position: 'absolute', right: 100, top: 90, ...fin(t, a + .15, .2)}}><Tx s={46} style={{textShadow: '0 0 10px #000'}}>{cur.stamp}</Tx></div>}
    {map && <Map t={t} x={1920 - 100 - 520 * .78} y={1080 - 86 - 380 * .78} s={.78} sel={cur.cam} at={a + .1}/>}
    {note && <div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', ...rise(t, A(c, noteAt, a + .4))}}><div style={{background: 'rgba(0,0,0,.78)', padding: '14px 44px', borderRadius: 6, boxShadow: '0 0 60px 30px rgba(0,0,0,.55)'}}><Tx s={78} style={{textShadow: '0 0 20px #000', textAlign: 'center', whiteSpace: 'pre-wrap'}}>{note}</Tx></div></div>}
    {fl.map((f, i) => <Static key={i} t={t} a={f.at - .12} d={.3} o={.9}/>)}
    <Static t={t} a={a - .3} d={.42}/>
  </AbsoluteFill>; };
// fn_grid: four camera feeds at once (each a real picture), labelled; one by one or all together
const FnGrid = ({t, c, at, cells = []}) => { const a = A(c, at); if (t < a) return null; const W = 900, H = 506, gx = 40, gy = 34, x0 = (1920 - 2 * W - gx) / 2, y0 = (1080 - 2 * H - gy) / 2;
  return <AbsoluteFill style={{background: '#030303'}}>{cells.map((q, i) => { const ca = A(c, q.at, a + i * .25); const x = x0 + (i % 2) * (W + gx), y = y0 + Math.floor(i / 2) * (H + gy);
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: W, height: H, overflow: 'hidden', border: '3px solid rgba(240,240,235,.5)', boxSizing: 'border-box', background: '#111'}}>
      {t >= ca && <><Img src={staticFile(`a/photos/${q.src}.jpg`)} style={{width: W, height: H, objectFit: 'cover', objectPosition: q.pos || '50% 50%', transform: `scale(${lerp(1.02, 1.08, clamp((t - ca) / 8))})`, filter: 'saturate(.85) contrast(1.05)'}}/>
        <Noise t={t} o={.14} seed={i}/><Scan t={t + i} o={.3}/>
        <div style={{position: 'absolute', left: 24, bottom: 18}}><Tx s={40} style={{textShadow: '0 0 8px #000'}}>{q.cam || `CAM 0${i + 1}`}</Tx>{q.label && <Tx s={38} c={F.amber} style={{textShadow: '0 0 8px #000'}}>{q.label}</Tx>}</div></>}
      <Static t={t} a={ca - .05} d={.35}/></div>; })}</AbsoluteFill>; };
// fn_hud: the office readout: the night and the hour top right, "Power left" (or any figure) and the usage bars bottom left; numbers roll
const FnHud = ({t, c, at, night, clock, rows = [], usage, big}) => { const a = A(c, at); if (t < a) return null;
  let hr = null; if (clock) { if (typeof clock === 'string') hr = clock; else { const ca = A(c, clock.at, a); const k = seg(t, ca, ca + (clock.dur || 3)); const seq = clock.seq || ['12 AM', '1 AM', '2 AM', '3 AM', '4 AM', '5 AM', '6 AM'];
    const i0 = seq.indexOf(clock.from ?? seq[0]), i1 = seq.indexOf(clock.to ?? seq[seq.length - 1]); hr = seq[Math.round(lerp(i0, i1, k))]; } }
  return <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 70% at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,.62) 100%)'}}/>
    {(rows.length > 0 || usage) && <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 0% 100%, rgba(0,0,0,.9) 0%, rgba(0,0,0,.78) 55%, rgba(0,0,0,0) 100%)', ...fin(t, a, .3)}}/>}
    {hr && <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 36% at 100% 0%, rgba(0,0,0,.85) 0%, rgba(0,0,0,.6) 55%, rgba(0,0,0,0) 100%)', ...fin(t, a, .3)}}/>}
    {big && <AbsoluteFill style={{background: 'radial-gradient(ellipse 42% 34% at 50% 50%, rgba(0,0,0,.8) 0%, rgba(0,0,0,.55) 60%, rgba(0,0,0,0) 100%)', ...fin(t, A(c, big.at, a + .3), .3)}}/>}
    {hr && <div style={{position: 'absolute', right: 110, top: 70, textAlign: 'right', ...fin(t, a, .3)}}><Tx s={110} style={{textShadow: glow('#fff8')}}>{hr}</Tx>{night && <Tx s={56} c={F.dim} style={{textAlign: 'right'}}>{night}</Tx>}</div>}
    <div style={{position: 'absolute', left: 110, bottom: 90}}>
      {rows.map((r, i) => { const ra = A(c, r.at, a + .2 + i * .4); const v = r.to != null ? roll(t, ra, r.dur ?? 1.4, r.to, r.from ?? 0, r.dec ?? 0) : r.text;
        return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 10, ...rise(t, ra, .3, 14)}}><Tx s={r.s ?? 66} c={F.white}>{r.label}</Tx>
          <Tx s={(r.s ?? 66) * 1.25} c={r.c || F.white} style={{textShadow: glow((r.c || '#fff') + '66')}}>{`${r.pre ?? ''}${v}${r.unit ?? ''}`}</Tx></div>; })}
      {usage && (() => { const ua = A(c, usage.at, a + .3); const n = Math.round(lerp(usage.from ?? 1, usage.to ?? 4, seg(t, ua, ua + (usage.dur ?? 1.5))));
        return <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, ...fin(t, ua, .3)}}><Tx s={60}>{usage.label || 'Usage:'}</Tx>
          {Array.from({length: 5}, (_, i) => <div key={i} style={{width: 34, height: 54, background: i >= n ? 'transparent' : i < 2 ? '#56d34b' : i < 3 ? '#e9d240' : '#e03b30', border: i >= n ? 'none' : '3px solid rgba(0,0,0,.4)'}}/>)}</div>; })()}
    </div>
    {big && <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, A(c, big.at, a + .3))}}>
      {big.top && <Tx s={56} c={F.dim}>{big.top}</Tx>}
      <Tx s={big.s ?? 190} style={{textShadow: glow('#fff6')}}>{big.to != null ? `${big.pre ?? ''}${roll(t, A(c, big.at, a + .3), big.dur ?? 1.5, big.to, big.from ?? 0, big.dec ?? 0)}${big.unit ?? ''}` : big.text}</Tx>
      {big.sub && <div style={fin(t, A(c, big.subAt, A(c, big.at, a) + .8), .4)}><Tx s={56} c={F.dim} style={{textAlign: 'center'}}>{big.sub}</Tx></div>}</div>}
  </AbsoluteFill>; };
// fn_clock: the night screen: an hour in huge type that ticks over, years or events under each hour; the 6 AM chime turns it gold
const FnClock = ({t, c, at, steps = [], night, sixAt, dark = .5}) => { const a = A(c, at); if (t < a) return null; let i = -1; steps.forEach((s, k) => { if (t >= A(c, s.at, a)) i = k; });
  const cur = steps[Math.max(0, i)] || {}; const ca = A(c, cur.at, a); const six = sixAt != null && t >= A(c, sixAt); const k = eo5(seg(t, ca, ca + .35));
  return <AbsoluteFill style={{background: `rgba(0,0,0,${dark})`}}>
    {night && <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', ...fin(t, a, .4)}}><Tx s={60} c={F.dim} style={{textAlign: 'center'}}>{night}</Tx></div>}
    <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - k) * 40}px)`, opacity: clamp(k * 1.4)}}>
      <Tx s={300} c={six ? F.amber : F.white} style={{textShadow: six ? glow(F.amber) : glow('#fff5')}}>{cur.h || ''}</Tx></div>
    {cur.label && <div style={{position: 'absolute', left: 0, right: 0, top: 680, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, ca + .15, .4)}}>
      <Tx s={74} f={MS} w={700} style={{textAlign: 'center'}}>{cur.label}</Tx>{cur.sub && <Tx s={44} f={MS} c={F.dim} style={{marginTop: 14, textAlign: 'center'}}>{cur.sub}</Tx>}</div>}
    <Noise t={t} o={.1}/></AbsoluteFill>; };
// fn_phone: the answering machine on the office desk: "message N", a waveform that moves while it plays, the words typed out as they are said
const FnPhone = ({t, c, at, title = 'Message 1', from, lines = [], photo, pos}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5));
  const playing = lines.some(l => { const la = A(c, l.at, a); return t >= la && t < la + (l.type ?? 2.4) + .3; });
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.55)'}}><div style={{position: 'absolute', left: 260, top: 170, width: 1400, height: 740, borderRadius: 26, background: 'linear-gradient(180deg, #2a2a2c, #151516)', boxShadow: '0 40px 120px rgba(0,0,0,.8), inset 0 2px 0 rgba(255,255,255,.08)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 40}px)`}}>
    <div style={{position: 'absolute', left: 50, top: 40, right: 50, height: 120, borderRadius: 12, background: '#0d1a0f', boxShadow: 'inset 0 0 30px rgba(0,0,0,.9)', display: 'flex', alignItems: 'center', padding: '0 34px', boxSizing: 'border-box', gap: 30}}>
      <div style={{width: 26, height: 26, borderRadius: 13, background: playing ? F.green : '#234a2c', boxShadow: playing ? glow(F.green) : 'none'}}/>
      <Tx s={64} c={F.green} style={{textShadow: glow(F.green + '88')}}>{title}</Tx>
      <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end', height: 80}}>{Array.from({length: 34}, (_, i) => <div key={i} style={{width: 8, height: 8 + (playing ? Math.abs(Math.sin(t * 9 + i * 1.7) * Math.sin(t * 3.1 + i)) * 64 : 2), background: F.green, opacity: .85}}/>)}</div></div>
    {photo && <div style={{position: 'absolute', left: 50, top: 200, width: 300, height: 380, borderRadius: 10, overflow: 'hidden', boxShadow: '0 0 0 3px rgba(255,255,255,.15)'}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: 300, height: 380, objectFit: 'cover', objectPosition: pos || '50% 25%', filter: 'grayscale(.2)'}}/></div>}
    <div style={{position: 'absolute', left: photo ? 400 : 60, right: 60, top: 210}}>{lines.map((l, i) => { const la = A(c, l.at, a + .4 + i * 2); if (t < la) return null;
      return <Tx key={i} s={l.s ?? 50} f={MS} w={600} lh={1.3} c={l.c || F.white} style={{whiteSpace: 'pre-wrap', marginBottom: 22}}>{typed(l.t, t, la, l.type ?? 2.4)}</Tx>; })}</div>
    {from && <div style={{position: 'absolute', left: photo ? 400 : 60, bottom: 44, ...fin(t, a + .4, .4)}}><Tx s={40} f={MS} w={500} c={F.dim}>{from}</Tx></div>}
    {[0, 1, 2].map(i => <div key={i} style={{position: 'absolute', right: 60 + i * 110, bottom: 40, width: 86, height: 50, borderRadius: 8, background: '#3a3a3d', boxShadow: 'inset 0 -4px 0 rgba(0,0,0,.4)'}}/>)}
  </div></AbsoluteFill>; };
// fn_check: a paycheck from the pizzeria's owner company (an original design), the amount rolling, a memo line
const FnCheck = ({t, c, at, payee = 'Night Guard', amount, to, pre = '$', dec = 2, amtAt, dur = 1.4, memo, memoAt, words, date}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const ra = A(c, amtAt, a + .4);
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.5)'}}><div style={{position: 'absolute', left: 240, top: 270, width: 1440, height: 560, background: 'linear-gradient(135deg, #e9f0e2, #d6e2cf)', borderRadius: 8, boxShadow: '0 40px 120px rgba(0,0,0,.75)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 40}px) rotate(-1.2deg)`, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(45deg, rgba(60,110,70,.06) 0 6px, transparent 6px 14px)'}}/>
    <Tx s={44} f={SER} w={700} c={'#22402a'} style={{position: 'absolute', left: 60, top: 44}}>{'Pay Office'}</Tx>
    <Tx s={34} f={MONO} c={'#22402a'} style={{position: 'absolute', right: 60, top: 52}}>{date || ''}</Tx>
    <Tx s={34} f={SER} c={'#22402a'} style={{position: 'absolute', left: 60, top: 190}}>PAY TO THE ORDER OF</Tx>
    <Tx s={58} f={MS} w={600} c={F.ink} style={{position: 'absolute', left: 470, top: 172}}>{payee}</Tx>
    <div style={{position: 'absolute', left: 460, top: 244, width: 640, height: 3, background: '#22402a'}}/>
    <div style={{position: 'absolute', right: 70, top: 160, width: 330, height: 100, border: '4px solid #22402a', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,.4)'}}>
      <Tx s={70} f={MONO} w={600} c={F.ink}>{to != null ? `${pre}${roll(t, ra, dur, to, 0, dec)}` : amount}</Tx></div>
    {words && <Tx s={40} f={SER} c={F.ink} style={{position: 'absolute', left: 60, top: 300, ...fin(t, ra + dur, .4)}}>{words}</Tx>}
    {memo && <><Tx s={32} f={SER} c={'#22402a'} style={{position: 'absolute', left: 60, top: 440}}>MEMO</Tx><Tx s={memo.length > 34 ? 36 : 46} f={MS} w={600} c={F.ink} lh={1.2} style={{position: 'absolute', left: 200, top: 430, width: 820, whiteSpace: 'pre-wrap', ...fin(t, A(c, memoAt, ra + dur + .2), .3)}}>{memo}</Tx></>}
    <div style={{position: 'absolute', right: 70, top: 500, width: 300, height: 3, background: '#22402a'}}/><Tx s={24} f={SER} c={'#22402a'} style={{position: 'absolute', right: 70, top: 508, width: 300, textAlign: 'center'}}>SIGNATURE</Tx>
  </div></AbsoluteFill>; };
// fn_news: a clipping pinned to the office wall: the paper's own masthead (invented), a date, a headline typed in, an optional real picture
const FnNews = ({t, c, at, paper = 'The Daily Courier', date, head, headAt, sub, subAt, photo, pos, rot = -1.5, w = 1180}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const ha = A(c, headAt, a + .3);
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.45)'}}><div style={{position: 'absolute', left: (1920 - w) / 2, top: 110, width: w, minHeight: 820, padding: '44px 60px', boxSizing: 'border-box', background: `linear-gradient(180deg, ${F.paper}, ${F.paper2})`, boxShadow: '0 40px 120px rgba(0,0,0,.8)', transform: `rotate(${rot}deg) translateY(${(1 - k) * 40}px)`, opacity: clamp(k * 1.4)}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 20%, rgba(120,90,40,0) 50%, rgba(120,90,40,.25) 100%)'}}/>
    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: `4px double ${F.ink}`, paddingBottom: 10}}><Tx s={66} f={SER} w={800} c={F.ink}>{paper}</Tx><Tx s={30} f={SER} c={F.ink} style={{alignSelf: 'flex-end'}}>{date || ''}</Tx></div>
    <Tx s={head && head.length > 40 ? 66 : 84} f={SER} w={800} c={F.ink} lh={1.05} style={{whiteSpace: 'pre-wrap', marginTop: 26}}>{typed(head || '', t, ha, Math.min(1.6, (head || '').length * .035))}</Tx>
    {sub && <Tx s={38} f={SER} c={'#3a3127'} lh={1.3} style={{whiteSpace: 'pre-wrap', marginTop: 18, ...fin(t, A(c, subAt, ha + 1.2), .4)}}>{sub}</Tx>}
    {photo && <div style={{marginTop: 26, height: 400, overflow: 'hidden', position: 'relative', ...fin(t, a + .3, .4)}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', left: -30, top: -30, width: 'calc(100% + 60px)', height: 460, objectFit: 'cover', filter: 'blur(18px) grayscale(.7) sepia(.3) brightness(.85)'}}/><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'relative', width: '100%', height: 400, objectFit: 'contain', objectPosition: '50% 50%', filter: 'grayscale(.5) contrast(1.1) sepia(.25)', transform: `scale(${lerp(1, 1.06, clamp((t - a) / 10))})`}}/></div>}
  </div></AbsoluteFill>; };
// fn_map: the camera map, large, with each room given a label (a game, a year, a step) that lights on its cue
const FnMap = ({t, c, at, items = [], title}) => { const a = A(c, at); if (t < a) return null; const lit = {}, labels = {}; items.forEach(q => { lit[q.cam] = A(c, q.at, a); labels[q.cam] = t >= A(c, q.at, a) ? q.label : null; });
  let last = null; items.forEach(q => { if (t >= A(c, q.at, a)) last = q; });
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.7)'}}><Noise t={t} o={.08}/>
    {title && <div style={{position: 'absolute', left: 120, top: 90, ...fin(t, a, .3)}}><Tx s={70}>{title}</Tx></div>}
    <Map t={t} x={150} y={230} s={1.65} at={a} lit={lit} sel={last ? last.cam : null}/>
    {last && <div key={last.cam} style={{position: 'absolute', left: 1080, top: 360, width: 720, ...rise(t, A(c, last.at, a), .35)}}><Tx s={60} c={F.dim}>{`CAM ${last.cam}`}</Tx><Tx s={72} f={MS} w={800} lh={1.1} style={{whiteSpace: 'pre-wrap', marginTop: 10}}>{last.label}</Tx>{last.sub && <Tx s={42} f={MS} c={F.dim} style={{whiteSpace: 'pre-wrap', marginTop: 14}}>{last.sub}</Tx>}</div>}
  </AbsoluteFill>; };
// fn_nights: the night-select list: one row per game (or night), a star when it is beaten
const FnNights = ({t, c, at, title, rows = []}) => { const a = A(c, at); if (t < a) return null;
  return <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,.88) 0%, rgba(0,0,0,.7) 50%, rgba(0,0,0,.3) 100%)'}}><Noise t={t} o={.1}/>
    {title && <div style={{position: 'absolute', left: 200, top: 120, ...fin(t, a, .3)}}><Tx s={80}>{title}</Tx></div>}
    <div style={{position: 'absolute', left: 200, top: title ? 260 : 200}}>{rows.map((r, i) => { const ra = A(c, r.at, a + .3 + i * .5); const sa = r.star != null ? A(c, r.star) : null;
      return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 40, marginBottom: 34, ...rise(t, ra, .3, 12)}}><Tx s={44} c={F.dim} style={{width: 60}}>{t >= ra && Math.floor(t * 2) % 2 === 0 && i === rows.filter(q => t >= A(c, q.at, a + .3)).length - 1 ? '>>' : ''}</Tx>
        <Tx s={78} c={r.c || F.white}>{r.t}</Tx><Tx s={52} c={F.dim}>{r.sub || ''}</Tx>{sa != null && t >= sa && <Tx s={70} c={F.amber} style={{textShadow: glow(F.amber), ...pop(t, sa)}}>{'★'}</Tx>}</div>; })}</div></AbsoluteFill>; };
// fn_tickets: a prize counter: tickets stream out of a slot while the count rolls (views, sales, dollars)
const FnTickets = ({t, c, at, to, from = 0, dur = 2.2, label, sub, pre = '', unit = '', dec = 0}) => { const a = A(c, at); if (t < a) return null; const ra = a + .3; const k = seg(t, ra, ra + dur);
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.6)'}}>
    <div style={{position: 'absolute', left: 260, top: 250, width: 360, height: 210, borderRadius: 20, background: 'linear-gradient(180deg, #c52525, #7d1010)', boxShadow: '0 30px 80px rgba(0,0,0,.8)'}}>
      <div style={{position: 'absolute', left: 40, top: 30, right: 40, height: 80, borderRadius: 8, background: '#100', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={64} c={F.red} style={{textShadow: glow(F.red)}}>TICKETS</Tx></div>
      <div style={{position: 'absolute', left: 80, bottom: 30, width: 200, height: 18, borderRadius: 9, background: '#200'}}/></div>
    {Array.from({length: 26}, (_, i) => { const y = 470 + i * 40 - (k * 900) % 40; const on = k > 0 && i < k * 40; if (!on || y > 1100) return null;
      return <div key={i} style={{position: 'absolute', left: 370 + Math.sin(i * .5 + t) * 14, top: y, width: 140, height: 36, background: '#f2c84b', border: '2px dashed #a2781a', boxSizing: 'border-box', transform: `rotate(${Math.sin(i * .9) * 6}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={22} f={MS} w={800} c={'#7a5208'}>ADMIT ONE</Tx></div>; })}
    <div style={{position: 'absolute', left: 760, top: 300, width: 1060}}>{label && <Tx s={60} f={MS} w={600} c={F.dim} style={{whiteSpace: 'pre-wrap', ...fin(t, a, .3)}}>{label}</Tx>}
      <Tx s={170} c={F.amber} style={{textShadow: glow(F.amber), marginTop: 10}}>{`${pre}${roll(t, ra, dur, to, from, dec)}${unit}`}</Tx>
      {sub && <Tx s={52} f={MS} w={600} c={F.white} style={{whiteSpace: 'pre-wrap', marginTop: 16, ...fin(t, ra + dur, .4)}}>{sub}</Tx>}</div></AbsoluteFill>; };
// fn_marquee: a cinema marquee letter board with chasing bulbs: the title, then a figure
const FnMarquee = ({t, c, at, lines = [], top}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const W = 1500, H = 520;
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.6)'}}><div style={{position: 'absolute', left: (1920 - W) / 2, top: 260, width: W, height: H, background: '#151214', borderRadius: 10, boxShadow: '0 0 0 22px #2b2025, 0 40px 120px rgba(0,0,0,.9)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px)`}}>
    {Array.from({length: 46}, (_, i) => { const per = 2 * (W + H) / 46; let p = i * per, x, y; if (p < W) { x = p; y = -16; } else if ((p -= W) < H) { x = W + 16; y = p; } else if ((p -= H) < W) { x = W - p; y = H + 16; } else { p -= W; x = -16; y = H - p; }
      const on = (i + Math.floor(t * 8)) % 3 === 0; return <div key={i} style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, background: on ? '#ffe9a0' : '#6b5a2a', boxShadow: on ? '0 0 14px #ffd46a' : 'none'}}/>; })}
    {top && <Tx s={42} f={MS} w={700} c={'#c9b98a'} style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center'}}>{top}</Tx>}
    <div style={{position: 'absolute', left: 50, right: 50, top: top ? 110 : 70, display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center'}}>{lines.map((l, i) => { const la = A(c, l.at, a + .3 + i * .6);
      return <div key={i} style={{display: 'flex', gap: 8, ...fin(t, la, .1)}}>{l.t.split('').map((ch, j) => <div key={j} style={{minWidth: ch === ' ' ? 26 : (l.s ?? 86) * .78, height: (l.s ?? 86) * 1.18, background: ch === ' ' ? 'transparent' : '#f4f1e6', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: t >= la + j * .03 ? 1 : 0, boxShadow: ch === ' ' ? 'none' : 'inset 0 -4px 0 rgba(0,0,0,.15)'}}>
        <Tx s={l.s ?? 86} f={MS} w={800} c={l.c || '#111'}>{ch}</Tx></div>)}</div>; })}</div></div></AbsoluteFill>; };
// fn_site: a plain black web page in the style of the creator's own site: an image (a real teaser or picture) and lines of text typed under it
const FnSite = ({t, c, at, url = 'scottgames.com', img, imgW = 900, lines = [], date, brighten}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .4)); const ba = brighten ? A(c, brighten.at) : null; const br = ba != null ? lerp(brighten.from ?? .25, brighten.to ?? 1.6, eo(seg(t, ba, ba + (brighten.dur ?? 1.6)))) : 1;
  return <AbsoluteFill style={{background: '#000', opacity: clamp(k * 1.5)}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: '#1e1f22', display: 'flex', alignItems: 'center', gap: 16, padding: '0 30px', boxSizing: 'border-box'}}>{['#ff5f57', '#febc2e', '#28c840'].map(cc => <div key={cc} style={{width: 18, height: 18, borderRadius: 9, background: cc}}/>)}
      <div style={{marginLeft: 30, flex: 1, height: 38, borderRadius: 19, background: '#2d2e32', display: 'flex', alignItems: 'center', padding: '0 24px'}}><Tx s={26} f={MS} c={'#c8c8cc'}>{url}</Tx></div>{date && <Tx s={24} f={MS} c={'#8a8a90'}>{date}</Tx>}</div>
    {img && <div style={{position: 'absolute', left: (1920 - imgW) / 2, top: lines.length ? 120 : 150, width: imgW, height: imgW * (lines.length ? .5 : .85), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(`a/photos/${img}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: `brightness(${br}) contrast(${ba != null ? lerp(1, 1.3, seg(t, ba, ba + 1.6)) : 1})`, transform: `scale(${lerp(.96, 1.05, clamp((t - a) / 14))})`, boxShadow: '0 20px 70px rgba(255,255,255,.06)'}}/></div>}
    <div style={{position: 'absolute', left: 360, right: 360, top: img ? 120 + imgW * .5 + 40 : 220}}>{lines.map((l, i) => { const la = A(c, l.at, a + .3 + i * 1.5); if (t < la) return null;
      return <Tx key={i} s={l.s ?? 40} f={l.f || 'Times New Roman'} c={l.c || '#e8e8e8'} lh={1.35} style={{whiteSpace: 'pre-wrap', marginBottom: 20, textAlign: l.center ? 'center' : 'left'}}>{l.type === 0 ? l.t : typed(l.t, t, la, l.type ?? 2.2)}</Tx>; })}</div>
  </AbsoluteFill>; };
// fn_store: a 2013-2014 game store page (grey, flat, small type), in the era's dress: the capsule image, the title, a date and a price, a vote bar or buttons
const FnStore = ({t, c, at, store = 'Store', title, img, date, price, vote, comments = [], btn}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .4));
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.6)'}}><div style={{position: 'absolute', left: 200, top: 110, width: 1520, height: 860, background: 'linear-gradient(180deg, #2a3f5a, #1b2838)', borderRadius: 6, boxShadow: '0 40px 120px rgba(0,0,0,.85)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px)`, overflow: 'hidden'}}>
    <div style={{height: 70, background: '#171a21', display: 'flex', alignItems: 'center', padding: '0 34px'}}><Tx s={34} f={MS} w={800} c={'#c6d4df'} ls={3}>{store.toUpperCase()}</Tx></div>
    <Tx s={56} f={MS} w={700} c={'#fff'} style={{position: 'absolute', left: 40, top: 100}}>{title}</Tx>
    {img && <div style={{position: 'absolute', left: 40, top: 190, width: 880, height: 495, background: '#000', overflow: 'hidden'}}><Img src={staticFile(`a/photos/${img}.jpg`)} style={{width: 880, height: 495, objectFit: 'cover'}}/></div>}
    <div style={{position: 'absolute', left: 960, top: 190, width: 520, overflow: 'hidden'}}>
      {date && <div style={fin(t, A(c, date.at, a + .3), .3)}><Tx s={28} f={MS} c={'#8f98a0'}>RELEASE DATE</Tx><Tx s={44} f={MS} w={600} c={'#c6d4df'} style={{whiteSpace: 'pre-wrap'}}>{date.t}</Tx></div>}
      {price && <div style={{marginTop: 40, display: 'flex', alignItems: 'center', gap: 20, ...pop(t, A(c, price.at, a + .6))}}><div style={{background: '#000', padding: '10px 20px', maxWidth: 260}}><Tx s={price.t.length > 8 ? 34 : 48} f={MS} w={600} c={'#c6d4df'} style={{whiteSpace: 'pre-wrap'}}>{price.t}</Tx></div>
        <div style={{background: 'linear-gradient(90deg, #75b022, #588a1b)', padding: '12px 26px', borderRadius: 3}}><Tx s={(price.btn || '').length > 12 ? 28 : 38} f={MS} w={600} c={'#fff'} style={{whiteSpace: 'pre-wrap'}}>{price.btn || 'Add to Cart'}</Tx></div></div>}
      {vote && (() => { const va = A(c, vote.at, a + .5); return <div style={{marginTop: 30, ...fin(t, va, .3)}}><Tx s={30} f={MS} c={'#c6d4df'} style={{whiteSpace: 'pre-wrap'}}>{vote.q}</Tx>
        <div style={{display: 'flex', gap: 20, marginTop: 20}}>{['Yes', 'No'].map((b, i) => { const sel = vote.pick === b && t >= A(c, vote.pickAt, va + 1);
          return <div key={b} style={{padding: '14px 40px', borderRadius: 3, background: sel ? (b === 'Yes' ? '#75b022' : '#b52d2d') : '#3d4450', transform: sel ? `scale(${lerp(1.15, 1, eo5(seg(t, A(c, vote.pickAt, va + 1), A(c, vote.pickAt, va + 1) + .3)))})` : 'none'}}><Tx s={40} f={MS} w={700} c={'#fff'}>{b}</Tx></div>; })}</div></div>; })()}
    </div>
    {comments.length > 0 && <div style={{position: 'absolute', left: 40, top: img ? 710 : 200, right: 40}}>{comments.map((q, i) => { const qa = A(c, q.at, a + .6 + i); return t < qa ? null :
      <div key={i} style={{display: 'flex', gap: 18, marginBottom: 14, ...rise(t, qa, .3, 10)}}><div style={{width: 44, height: 44, background: '#4c5866', flexShrink: 0}}/><div><Tx s={22} f={MS} w={700} c={'#66c0f4'}>{q.who || 'player'}</Tx><Tx s={30} f={MS} c={'#c6d4df'} style={{whiteSpace: 'pre-wrap', maxWidth: 1380}}>{q.t}</Tx></div></div>; })}</div>}
  </div></AbsoluteFill>; };
// fn_video: a 2014 video page: the player (a real picture in it), the title, the channel, a view counter that rolls
const FnVideo = ({t, c, at, img, pos, title, chan, views, date}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .4)); const va = views ? A(c, views.at, a + .6) : 0;
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.55)'}}><div style={{position: 'absolute', left: 230, top: 80, width: 1460, height: 920, background: '#f1f1f1', boxShadow: '0 40px 120px rgba(0,0,0,.85)', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1460, height: 680, background: '#000', overflow: 'hidden'}}>{img && <Img src={staticFile(`a/photos/${img}.jpg`)} style={{width: 1460, height: 680, objectFit: pos === 'cover' ? 'cover' : 'contain', objectPosition: '50% 50%'}}/>}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: 'linear-gradient(0deg, rgba(0,0,0,.8), rgba(0,0,0,0))'}}><div style={{position: 'absolute', left: 20, right: 20, bottom: 18, height: 6, background: 'rgba(255,255,255,.3)'}}><div style={{width: `${clamp((t - a) / 20) * 100}%`, height: 6, background: '#e52d27'}}/></div></div></div>
    <Tx s={44} f={MS} w={600} c={'#222'} style={{position: 'absolute', left: 30, top: 700, right: 30, whiteSpace: 'nowrap', overflow: 'hidden'}}>{title}</Tx>
    <div style={{position: 'absolute', left: 30, top: 775, display: 'flex', alignItems: 'center', gap: 16}}><div style={{width: 60, height: 60, borderRadius: 4, background: '#bbb'}}/><Tx s={34} f={MS} w={700} c={'#333'}>{chan}</Tx>
      <div style={{background: '#e52d27', padding: '6px 16px', borderRadius: 2, marginLeft: 10}}><Tx s={26} f={MS} w={700} c={'#fff'}>Subscribe</Tx></div></div>
    {views && <div style={{position: 'absolute', right: 40, top: 770, textAlign: 'right'}}><Tx s={64} f={MS} w={500} c={'#222'}>{roll(t, va, views.dur ?? 2.4, views.to, views.from ?? 0)}</Tx><Tx s={26} f={MS} c={'#777'}>{views.label || 'views'}</Tx></div>}
    {date && <Tx s={28} f={MS} c={'#777'} style={{position: 'absolute', left: 30, top: 860}}>{date}</Tx>}
  </div></AbsoluteFill>; };
// fn_editor: a 2010s game-maker window (an original design): a frame editor with the picture in it and an event list being written line by line
const FnEditor = ({t, c, at, title = 'Untitled.mfa', img, rows = []}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .4));
  return <AbsoluteFill style={{background: 'rgba(0,0,0,.55)'}}><div style={{position: 'absolute', left: 160, top: 110, width: 1600, height: 860, background: '#ece9d8', boxShadow: '0 40px 120px rgba(0,0,0,.85)', borderRadius: 6, overflow: 'hidden', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{height: 44, background: 'linear-gradient(180deg, #2b5ec9, #1d43a0)', display: 'flex', alignItems: 'center', padding: '0 16px'}}><Tx s={26} f={MS} w={700} c={'#fff'}>{title}</Tx></div>
    <div style={{height: 34, borderBottom: '1px solid #aaa', display: 'flex', gap: 26, alignItems: 'center', padding: '0 16px'}}>{['File', 'Edit', 'View', 'Insert', 'Run', 'Window', 'Help'].map(m => <Tx key={m} s={22} f={MS} c={'#222'}>{m}</Tx>)}</div>
    <div style={{position: 'absolute', left: 20, top: 100, width: 840, height: 740, background: '#000', border: '2px solid #888', overflow: 'hidden'}}>{img && <Img src={staticFile(`a/photos/${img}.jpg`)} style={{width: 840, height: 740, objectFit: 'cover'}}/>}</div>
    <div style={{position: 'absolute', left: 880, top: 100, right: 20, bottom: 20, background: '#fff', border: '2px solid #888'}}>
      <div style={{height: 36, background: '#d4d0c8', borderBottom: '1px solid #888', display: 'flex', alignItems: 'center', padding: '0 12px'}}><Tx s={22} f={MS} w={700} c={'#222'}>Event editor</Tx></div>
      {rows.map((r, i) => { const ra = A(c, r.at, a + .4 + i * .7); return <div key={i} style={{display: 'flex', gap: 12, padding: '12px 14px', borderBottom: '1px solid #ddd', ...fin(t, ra, .2)}}><Tx s={24} f={MONO} c={'#888'}>{String(i + 1).padStart(2, '0')}</Tx>
        <Tx s={26} f={MONO} c={'#123'} style={{whiteSpace: 'pre-wrap'}}>{typed(r.t, t, ra, r.type ?? .9)}</Tx></div>; })}</div>
  </div></AbsoluteFill>; };
// fn_room: an original eight-bit party room (tables, party hats, balloons, a stage curtain), drawn in big pixels; a line of blocky text at the top
const P8 = 12;
const FnRoom = ({t, c, at, text, textAt, sub, tint = '#3b1f5c', year}) => { const a = A(c, at); if (t < a) return null; const ta = A(c, textAt, a + .3);
  const px = (x, y, w, h, col, k) => <div key={k} style={{position: 'absolute', left: x * P8, top: y * P8, width: w * P8, height: h * P8, background: col}}/>;
  const els = []; let n = 0;
  for (let i = 0; i < 160; i++) els.push(px(i, 60, 1, 30, (i % 2) ? '#2a2a2a' : '#1a1a1a', n++));                                     // floor
  for (let i = 0; i < 160; i += 4) for (let j = 60; j < 90; j += 4) if (((i + j) / 4) % 2 === 0) els.push(px(i, j, 4, 4, '#ece9e0', n++)); // checker tiles
  els.push(px(0, 0, 160, 60, tint, n++));
  for (let i = 0; i < 160; i += 10) els.push(px(i, 0, 5, 22, '#8c1d2a', n++), px(i + 5, 0, 5, 22, '#a8283a', n++));                       // stage curtain
  [[20, 55], [55, 58], [95, 55], [128, 58]].forEach(([x, y], k) => { els.push(px(x, y, 22, 4, '#dcdcdc', n++), px(x + 2, y + 4, 2, 6, '#888', n++), px(x + 18, y + 4, 2, 6, '#888', n++));
    [0, 7, 14].forEach(dx => els.push(px(x + 2 + dx, y - 5, 3, 5, ['#f2c94c', '#56ccf2', '#eb5757'][(k + dx) % 3], n++), px(x + 3 + dx, y - 6, 1, 1, '#fff', n++))); });      // party hats on tables
  [[12, 30, '#eb5757'], [40, 26, '#56ccf2'], [118, 28, '#f2c94c'], [146, 32, '#6fcf97']].forEach(([x, y, col], k) => { const b = Math.round(Math.sin(t * 1.4 + k) * 1.5);
    els.push(px(x, y + b, 6, 7, col, n++), px(x + 2, y + 7 + b, 2, 12, '#ddd', n++)); });
  return <AbsoluteFill style={{background: '#000', imageRendering: 'pixelated'}}><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>{els}</div>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 3px, rgba(0,0,0,0) 3px 6px)'}}/>
    {year && <div style={{position: 'absolute', right: 80, top: 300}}><Tx s={110} c={'#fff'} style={{textShadow: '6px 6px 0 #000'}}>{year}</Tx></div>}
    {text && <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', ...fin(t, ta, .05)}}><Tx s={96} c={'#fff'} style={{textShadow: '6px 6px 0 #000', textAlign: 'center'}}>{typed(text, t, ta, text.length * .05)}</Tx>
      {sub && <Tx s={60} c={F.amber} style={{textShadow: '5px 5px 0 #000', marginTop: 20, textAlign: 'center', ...fin(t, ta + text.length * .05 + .2, .1)}}>{sub}</Tx>}</div>}</AbsoluteFill>; };
// fn_power: the power runs out: the readout counts down to 0%, the room goes dark, a single line in the dark
const FnPower = ({t, c, at, from = 12, to = 0, dur = 2.5, label = 'Power left:', otxt: out, outAt, line, lineAt}) => { const a = A(c, at); if (t < a) return null; const oa = A(c, outAt, a + dur + .3); const dk = seg(t, oa, oa + .25);
  return <AbsoluteFill><AbsoluteFill style={{background: `rgba(0,0,0,${.35 + .63 * dk})`}}/>
    <div style={{position: 'absolute', left: 80, bottom: 70, padding: '10px 30px', background: 'rgba(0,0,0,.6)', borderRadius: 6, opacity: 1 - dk}}><div style={{display: 'flex', alignItems: 'baseline', gap: 24}}><Tx s={70}>{label}</Tx><Tx s={90} c={F.white}>{`${roll(t, a + .2, dur, to, from)}%`}</Tx></div></div>
    {out && <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...fin(t, oa + .4, .6)}}><Tx s={64} c={'#888'} style={{textAlign: 'center'}}>{out}</Tx></div>}
    {line && <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', ...fin(t, A(c, lineAt, oa + 1), .6)}}><Tx s={70} f={MS} w={700} c={F.white} style={{textAlign: 'center', whiteSpace: 'pre-wrap'}}>{line}</Tx></div>}
    {dk > .9 && <Noise t={t} o={.06}/>}</AbsoluteFill>; };
// fn_doors: the office's two door panels, each with a DOOR and a LIGHT button; a button lights on its cue and its label is the fact
const FnDoors = ({t, c, at, left, right, mid}) => { const a = A(c, at); if (t < a) return null; const L = [];
  if (left && left.label) L.push({t: left.label, at: A(c, left.at, a + .3), s: 80});
  if (right && right.label) L.push({t: right.label, at: A(c, right.at, a + .3), s: 80});
  if (mid) { L.push({t: mid.t, at: A(c, mid.at, a + .4), s: mid.s ?? 96, c: F.amber}); if (mid.sub) L.push({t: mid.sub, at: A(c, mid.at, a + .4) + .3, s: 48, w: 500, c: F.dim}); }
  L.sort((x, y) => x.at - y.at); return <FnSay t={t} c={c} at={a} y="mid" lines={L}/>; };
// fn_teaser: a dark teaser picture (a real one), brightened as fans did until the hidden line shows
const fitIn = (w, h, mw = 1700, mh = 940) => { const k = Math.min(1, mw / w, mh / h); return [Math.round(w * k), Math.round(h * k)]; };   // never larger than the picture itself
const FnTeaser = ({t, c, at, src, w = 1920, h = 1080, hidden, hidAt, dur = 1.8, cap}) => { const a = A(c, at); if (t < a) return null; const ha = A(c, hidAt, a + 1); const k = eo(seg(t, ha, ha + dur)); const [W, H] = fitIn(w, h, 1800, 1000);
  return <AbsoluteFill style={{background: '#000'}}><Img src={staticFile(`a/photos/${src}.jpg`)} style={{position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2, width: W, height: H, filter: `brightness(${lerp(.6, 2.2, k)}) contrast(${lerp(1, 1.4, k)})`, transform: `scale(${lerp(1, 1.04, clamp((t - a) / 8))})`}}/>
    <div style={{position: 'absolute', left: 80, top: 70, ...fin(t, ha, .3)}}><Tx s={40} f={MONO} c={F.green}>{`brightness +${Math.round(k * 120)}%`}</Tx></div>
    {hidden && <div style={{position: 'absolute', left: 0, right: 0, bottom: 120, display: 'flex', justifyContent: 'center', opacity: k}}><Tx s={64} f={MS} w={700} style={{textShadow: '0 0 20px #000', textAlign: 'center'}}>{hidden}</Tx></div>}
    {cap && <Tx s={26} f={MS} c={'rgba(255,255,255,.65)'} style={{position: 'absolute', right: 30, bottom: 20}}>{cap}</Tx>}<Noise t={t} o={.08}/></AbsoluteFill>; };
// fn_card: a real picture smaller than the frame, shown at its own size (never enlarged) on a blurred, darkened copy of itself; an optional label under it
const FnCard = ({t, c, at, src, w = 1280, h = 720, label, sub, labAt, labOut, rot = 0, bgsrc, len = 8, up = 1, i = 0}) => { const a = A(c, at); if (t < a) return null; const k = eo5(seg(t, a, a + .5)); const [W, H] = fitIn(w * up, h * up, 1600, label ? 800 : 920); const dir = i % 2 ? -1 : 1; const mk = clamp((t - a) / len); const la = A(c, labAt, a + .4);
  return <AbsoluteFill style={{opacity: clamp(k * 1.6)}}><AbsoluteFill style={{background: '#050505'}}/>
    <Img src={staticFile(`a/photos/${bgsrc || src}.jpg`)} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(34px) brightness(.3) saturate(.9)'}}/>
    <div style={{position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2 - (label ? 60 : 0), width: W, height: H, boxShadow: '0 40px 120px rgba(0,0,0,.8)', transform: `rotate(${rot + dir * lerp(-.6, .6, mk)}deg) translate(${(1 - k) * 90 * dir + lerp(-20, 20, mk) * dir}px, ${(1 - k) * 30}px) scale(${lerp(.94, 1, k) * lerp(1, 1.07, mk)})`}}>
      <Img src={staticFile(`a/photos/${src}.jpg`)} style={{width: W, height: H, display: 'block'}}/></div>
    {label && (labOut == null || t < A(c, labOut) + .4) && <div style={{position: 'absolute', left: 0, right: 0, top: (1080 + H) / 2 - 30, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, la, .4), ...(labOut != null && t > A(c, labOut) ? {opacity: 1 - seg(t, A(c, labOut), A(c, labOut) + .35)} : {})}}><Tx s={58} f={MS} w={700} style={{textAlign: 'center', textShadow: '0 3px 20px #000'}}>{label}</Tx>
      {sub && <Tx s={38} f={MS} c={F.dim} style={{marginTop: 8, textAlign: 'center'}}>{sub}</Tx>}</div>}
  </AbsoluteFill>; };
// fn_cut: CAMERA DISABLED / AUDIO ONLY over static: for something that cannot be shown
const FnCut = ({t, c, at, text = 'CAMERA DISABLED', sub = '', d = 99}) => { const a = A(c, at); if (t < a) return null;
  return <AbsoluteFill style={{background: 'rgba(10,10,10,.45)'}}><Img src={staticFile(`grain/g${Math.floor(t * 30) % 6}.png`)} style={{width: '100%', height: '100%', filter: 'contrast(2.4) grayscale(1) brightness(.5)', transform: 'scale(2)', opacity: .35}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 400, padding: '30px 0', background: 'rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Tx s={110} style={{textShadow: '0 0 12px #000'}}>{text}</Tx>{sub && <Tx s={64} c={F.white} style={{marginTop: 10, whiteSpace: 'pre-wrap', textAlign: 'center', textShadow: '0 0 12px #000'}}>{sub}</Tx>}</div></AbsoluteFill>; };
// fn_wall: real pictures flying onto a wall one after another, big, while the whole wall drifts; an optional caption plate at the bottom
const FnWall = ({t, c, at, pics = [], label, sub, labAt, sd = 10, cols, bot: bot0}) => { const a = A(c, at); if (t < a) return null; const n = pics.length; const C = cols || (n <= 2 ? n : n <= 4 ? 2 : 3); const R = Math.ceil(n / C);
  const g = 28, top = label ? 60 : 50, bot = bot0 ?? (label ? 260 : 50), TW = (1820 - (C - 1) * g) / C, TH_ = (1080 - top - bot - (R - 1) * g) / R; const wk = clamp((t - a) / Math.max(3, sd - a));
  return <AbsoluteFill style={{background: '#050505'}}>
    <Img src={staticFile(`a/photos/${pics[0].src}.jpg`)} style={{position: 'absolute', left: -60, top: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(34px) brightness(.28)'}}/>
    <AbsoluteFill style={{transform: `scale(${lerp(1, 1.05, wk)}) translate(${lerp(-14, 14, wk)}px, 0px)`}}>{pics.map((p, i) => { const pa = A(c, p.at, a + i * .55); if (t < pa) return null; const k = eo5(seg(t, pa, pa + .55));
      const col = i % C, row = Math.floor(i / C), inRow = Math.min(C, n - row * C); const x0 = 50 + (C - inRow) * (TW + g) / 2 + col * (TW + g), y0 = top + row * (TH_ + g);
      const s = Math.min(TW / p.w, TH_ / p.h), W = p.w * s, H = p.h * s; const r0 = (rnd(i * 7.3) - .5) * 8, r1 = (rnd(i * 3.1) - .5) * 2.4; const dr = Math.sin((t - pa) * .6 + i) * .4;
      return <div key={i} style={{position: 'absolute', left: x0 + (TW - W) / 2, top: y0 + (TH_ - H) / 2, width: W, height: H, boxShadow: '0 30px 80px rgba(0,0,0,.85)', border: '6px solid #f2efe6', boxSizing: 'content-box', background: '#000',
        opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 140}px) scale(${lerp(1.25, 1, k)}) rotate(${lerp(r0, r1, k) + dr}deg)`}}>
        <Img src={staticFile(`a/photos/${p.src}.jpg`)} style={{width: W, height: H, display: 'block', transform: `scale(${lerp(1, 1.06, clamp((t - pa) / 8))})`}}/></div>; })}</AbsoluteFill>
    {label && <><AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,0) 26%)'}}/><div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', ...rise(t, A(c, labAt, a + .6), .45)}}>
      <Tx s={66} f={MS} w={700} style={{textAlign: 'center', textShadow: '0 3px 20px #000'}}>{label}</Tx>{sub && <Tx s={40} f={MS} c={F.dim} style={{marginTop: 8}}>{sub}</Tx>}</div></>}</AbsoluteFill>; };
// fn_say: a few big lines that land one by one on a dark band over the picture behind (no boxes, no panels)
const FnSay = ({t, c, at, lines = [], y = 'low'}) => { const a = A(c, at); if (t < a) return null; const shown = lines.filter((l, i) => t >= A(c, l.at, a + i));
  if (!shown.length) return null; const fa = A(c, lines[0].at, a);
  return <AbsoluteFill><AbsoluteFill style={{background: y === 'mid' ? 'radial-gradient(ellipse 70% 45% at 50% 50%, rgba(0,0,0,.72), rgba(0,0,0,.25))' : 'linear-gradient(0deg, rgba(0,0,0,.88) 0%, rgba(0,0,0,.55) 30%, rgba(0,0,0,0) 58%)', opacity: seg(t, fa - .1, fa + .4)}}/>
    <div style={{position: 'absolute', left: 120, right: 120, ...(y === 'mid' ? {top: 0, bottom: 0, justifyContent: 'center'} : {bottom: 110}), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      {lines.map((l, i) => { const la = A(c, l.at, a + i); if (t < la) return null; const k = eo5(seg(t, la, la + .45));
        return <div key={i} style={{opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 30}px) scale(${lerp(1.06, 1, k)})`}}><Tx s={l.s ?? 84} f={MS} w={l.w ?? 800} c={l.c || F.white} style={{textAlign: 'center', whiteSpace: 'pre-wrap', textShadow: '0 4px 30px rgba(0,0,0,.9)'}}>{l.t}</Tx></div>; })}</div></AbsoluteFill>; };
export const FNK = {fn_cam: FnCam, fn_grid: FnGrid, fn_hud: FnHud, fn_clock: FnClock, fn_phone: FnPhone, fn_check: FnCheck, fn_news: FnNews, fn_map: FnMap, fn_nights: FnNights, fn_tickets: FnTickets,
  fn_marquee: FnMarquee, fn_site: FnSite, fn_store: FnStore, fn_video: FnVideo, fn_editor: FnEditor, fn_room: FnRoom, fn_power: FnPower, fn_doors: FnDoors, fn_teaser: FnTeaser, fn_cut: FnCut, fn_card: FnCard, fn_wall: FnWall, fn_say: FnSay};
// the chapter card: the night screen. "12:00 AM" and the night in the game's own manner (typed for the film), then the chapter's name and its question, over static
export const FnChapter = ({t, n, title, q, all = [], years = [], photo}) => { const k1 = seg(t, .25, .9) * (1 - seg(t, 2.4, 2.58)), k2 = seg(t, 2.75, 3.2), out = 1 - seg(t, 6.3, 6.9); const f = Math.floor(t * 30);
  const qa = 3.3; const qs = typed(q || '', t, qa, Math.min(1.3, (q || '').length * .025));
  return <AbsoluteFill style={{background: '#000'}}>
    {photo && <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', opacity: .32 * k2 * out, filter: 'grayscale(.6) contrast(1.1)', transform: `scale(${lerp(1, 1.1, clamp(t / 7))})`}}/>}
    <AbsoluteFill style={{opacity: .09}}><Img src={staticFile(`grain/g${f % 6}.png`)} style={{width: '100%', height: '100%', transform: 'scale(1.6)'}}/></AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k1}}><Tx s={150}>12:00 AM</Tx><Tx s={96} c={F.white} style={{marginTop: 10}}>{`Night ${n}`}</Tx></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k2 * out}}>
      <Tx s={54} c={F.dim}>{`NIGHT ${n}${years[n - 1] ? '  ·  ' + years[n - 1] : ''}`}</Tx>
      <Tx s={128} f={MS} w={800} style={{marginTop: 20, textAlign: 'center'}}>{title}</Tx>
      <Tx s={54} f={MS} w={500} c={F.dim} style={{marginTop: 34, textAlign: 'center', minHeight: 70}}>{qs}</Tx></div>
    <Static t={t} a={2.45} d={.3}/><Static t={t} a={0} d={.3}/>
  </AbsoluteFill>; };
