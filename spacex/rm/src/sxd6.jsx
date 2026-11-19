// SpaceX devices 6: pieces built for one moment of the story each (chapters 6 to 11).
import React from 'react';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {SX, T, Mono, fadeIn, fadeUp} from './sxkit.jsx';
import {Vehicle} from './sxd1.jsx';
import {Logo} from './sxd3.jsx';

// a tank in cross-section with a small pressure bottle inside it. snapAt: the strut holding the bottle breaks. hotAt: the bottle itself goes.
export const Strut = ({t, at = 0, snapAt, hotAt, size = 560, outer = 'LIQUID OXYGEN TANK', inner = 'HELIUM BOTTLE'}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const R = size * .42, c0 = size / 2; const s = snapAt != null ? eo(seg(t, snapAt, snapAt + 1.4)) : 0; const hot = hotAt != null ? eo(seg(t, hotAt, hotAt + .8)) : 0; const bx = c0 + R * .34, by = c0 + R * .3 - s * R * .62; const bc = hot > 0 ? SX.red : s > 0 ? SX.red : SX.ice;
  return <div style={{width: size + 380, height: size, position: 'relative', opacity: clamp(k * 2)}}><svg width={size} height={size} style={{overflow: 'visible'}}>
    <circle cx={c0} cy={c0} r={R} fill={hexA(SX.blue, .07)} stroke="#fff" strokeWidth={3}/><circle cx={c0} cy={c0} r={R - 14} fill="none" stroke={hexA('#ffffff', .2)} strokeWidth={1.5} strokeDasharray="5 8"/>
    {s === 0 ? <path d={`M${bx + 36},${by + 20} L${c0 + R * .9},${c0 + R * .42}`} stroke={SX.ice} strokeWidth={5} strokeLinecap="round"/> : <><path d={`M${c0 + R * .9},${c0 + R * .42} l${-30 - s * 8},${-14 + s * 30}`} stroke={SX.red} strokeWidth={5} strokeLinecap="round"/><path d={`M${bx + 36},${by + 20} l${22 - s * 10},${10 + s * 16}`} stroke={SX.red} strokeWidth={5} strokeLinecap="round"/></>}
    <rect x={bx - 38} y={by - 58} width={76} height={116} rx={38} fill={hot > 0 ? hexA(SX.red, .25 + .3 * hot) : SX.bg} stroke={bc} strokeWidth={3.5}/>
    {hot > 0 && <circle cx={bx} cy={by} r={60 + 150 * hot} fill="none" stroke={SX.red} strokeWidth={3} opacity={1 - hot}/>}</svg>
    <div style={{position: 'absolute', left: size + 10, top: c0 - R * .8, ...fadeIn(t, at + .4, .4)}}><Mono s={20} w={700} c={SX.sub} ls={4}>{outer}</Mono><T s={24} c={SX.dim} style={{marginTop: 4}}>seen from above</T></div>
    <div style={{position: 'absolute', left: size + 10, top: c0 + R * .1, ...fadeIn(t, at + .6, .4)}}><Mono s={20} w={700} c={bc} ls={4}>{inner}</Mono><T s={24} c={SX.dim} style={{marginTop: 4}}>{hotAt != null ? 'sits inside the oxygen' : s > 0 ? 'breaks loose and shoots upward' : 'held down by a steel strut'}</T></div></div>; };

// public posts, as text: who, when, and the words. Not a picture of any app.
export const Posts = ({t, items = [], w = 1040, s = 42, note = 'TEXT OF PUBLIC POSTS'}) => <div style={{width: w}}>
  {items.map((p, i) => { if (t < p.at) return null; const k = eo5(seg(t, p.at, p.at + .4)); const n = Math.floor(clamp((t - p.at - .15) / Math.max(.7, p.text.length * .022)) * p.text.length); const c = p.c === 'red' ? SX.red : p.c === 'amber' ? SX.amber : SX.blue;
    return <div key={i} style={{marginTop: i ? 22 : 0, marginLeft: p.reply ? 70 : 0, background: SX.panel, border: `1px solid ${SX.line}`, borderLeft: `5px solid ${c}`, padding: `${s * .5}px ${s * .7}px`, opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 22}px)`, boxShadow: '0 24px 60px rgba(0,0,0,.5)'}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}><T s={s * .7} w={700}>{p.who}</T>{p.role && <T s={s * .5} c={SX.sub}>{p.role}</T>}<div style={{flex: 1}}/><Mono s={s * .4} c={SX.dim} ls={2}>{p.when}</Mono></div>
      <T s={s} lh={1.25} style={{marginTop: s * .25, whiteSpace: 'normal', minHeight: s * 1.25 * (p.rows || 1)}}>{p.text.slice(0, n)}</T></div>; })}
  {note && <div style={{marginTop: 14, ...fadeIn(t, (items[0] || {}).at + .6, .4)}}><Mono s={16} c={SX.dim} ls={4}>{note}</Mono></div>}</div>;

// name plates for people the film does not name; at outAt they flip, one after another
export const Roster = ({t, at = 0, n = 7, outAt, label = 'SENIOR MANAGER', out = 'OUT', w = 250, cols = 4}) => { if (t < at) return null;
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 22}}>{Array.from({length: n}, (_, i) => { const k = eo5(seg(t, at + i * .09, at + i * .09 + .35)); const ot = outAt != null ? outAt + i * .16 : null; const f = ot != null ? eo5(seg(t, ot, ot + .3)) : 0; const flipped = f > .5;
    return <div key={i} style={{height: 92, opacity: clamp(k * 2), transform: `rotateX(${f * 180}deg)`, border: `2px solid ${flipped ? SX.red : hexA('#ffffff', .5)}`, background: flipped ? hexA(SX.red, .14) : SX.panel, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: flipped ? 'rotateX(180deg)' : 'none'}}><Mono s={flipped ? 30 : 17} w={700} c={flipped ? SX.red : SX.sub} ls={flipped ? 8 : 3}>{flipped ? out : label}</Mono></div></div>; })}</div>; };

// flat satellites stacked in two columns inside a nose cone
export const Stack = ({t, at = 0, n = 60, fillAt, d = 2.2, h = 700, c = SX.blue, count = true, label}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const g = eo(seg(t, fillAt ?? at + .4, (fillAt ?? at + .4) + d)); const shown = Math.round(n * g); const W = h * .34; const rows = Math.ceil(n / 2); const top = h * .3, bot = h - 20; const rh = (bot - top) / rows;
  return <div style={{width: W + 300, height: h, position: 'relative', opacity: clamp(k * 2)}}><svg width={W} height={h} style={{overflow: 'visible'}}>
    <path d={`M${W / 2},6 C${W * .86},${h * .12} ${W - 4},${h * .24} ${W - 4},${top} L${W - 4},${bot + 12} L4,${bot + 12} L4,${top} C4,${h * .24} ${W * .14},${h * .12} ${W / 2},6 Z`} fill={hexA('#ffffff', .03)} stroke={hexA('#ffffff', .8)} strokeWidth={3}/>
    <path d={`M${W / 2},${top - 10} L${W / 2},${bot + 6}`} stroke={hexA('#ffffff', .3)} strokeWidth={2}/>
    {Array.from({length: shown}, (_, i) => { const r = Math.floor(i / 2), side = i % 2; return <rect key={i} x={side ? W / 2 + 5 : 14} y={bot - (r + 1) * rh + 2} width={W / 2 - 19} height={Math.max(2, rh - 4)} fill={hexA(c, .55)} stroke={c} strokeWidth={1}/>; })}</svg>
    {count && <div style={{position: 'absolute', left: W + 40, top: h * .3}}><T s={170} w={700} f="c" lh={1}>{shown}</T>{label && <Mono s={20} w={700} c={SX.sub} ls={4} style={{marginTop: 8, whiteSpace: 'pre'}}>{label}</Mono>}</div>}</div>; };

// an ordinary phone finding a satellite. onAt: the bars light.
export const Phone = ({t, at = 0, onAt, h = 560}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const W = h * .5; const on = onAt != null ? (t - onAt) : -1; const bars = on < 0 ? 0 : Math.min(4, Math.floor(on / .22) + 1); const bm = (t * 1.4) % 1;
  return <div style={{width: W + 360, height: h + 140, position: 'relative', opacity: clamp(k * 2)}}><svg width={W + 360} height={h + 140} style={{overflow: 'visible'}}>
    <g transform={`translate(${W + 200},40)`} stroke={SX.ice} strokeWidth={3} fill={SX.bg}><rect x={-30} y={-16} width={60} height={32}/><rect x={-120} y={-11} width={80} height={22}/><rect x={40} y={-11} width={80} height={22}/></g>
    {on >= 0 && [0, 1, 2].map(i => <path key={i} d={`M${W + 200},60 L${W * .5 + (i - 1) * 40},${150 + i * 2}`} stroke={hexA(SX.blue, .5)} strokeWidth={2} strokeDasharray="6 12" strokeDashoffset={-bm * 18}/>)}
    <rect x={0} y={140} width={W} height={h} rx={38} fill={SX.panel} stroke="#fff" strokeWidth={3.5}/><rect x={W * .34} y={156} width={W * .32} height={16} rx={8} fill={SX.bg}/>
    {[0, 1, 2, 3].map(i => <rect key={i} x={W * .2 + i * W * .16} y={140 + h * .5 - i * 26} width={W * .11} height={30 + i * 26} fill={i < bars ? SX.green : hexA('#ffffff', .14)}/>)}</svg>
    <div style={{position: 'absolute', left: 0, top: 140 + h * .62, width: W, textAlign: 'center'}}><Mono s={22} w={700} c={bars > 0 ? SX.green : SX.dim} ls={5}>{bars > 0 ? 'SATELLITE' : 'NO SERVICE'}</Mono></div>
    <div style={{position: 'absolute', left: W + 90, top: 86, ...fadeIn(t, at + .4, .4)}}><Mono s={18} w={700} c={SX.dim} ls={4}>NO DISH · NO SPECIAL PHONE</Mono></div></div>; };

// two tanks joined by a line; flowAt: propellant moves from one to the other
export const Refuel = ({t, at = 0, flowAt, d = 3.5, h = 560, a = 'TANKER', b = 'MOON LANDER'}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const g = flowAt != null ? eio(seg(t, flowAt, flowAt + d)) : 0; const W = 150, gap = 300; const lv = [lerp(.9, .14, g), lerp(.08, .84, g)]; const fl = flowAt != null && t >= flowAt && g < 1;
  return <div style={{width: W * 2 + gap, height: h + 70, position: 'relative', opacity: clamp(k * 2)}}><svg width={W * 2 + gap} height={h} style={{overflow: 'visible'}}>
    {[0, 1].map(i => { const x = i * (W + gap); const top = 70, bot = h - 16; const fh = (bot - top) * lv[i]; return <g key={i}><clipPath id={`rf${i}`}><path d={`M${x + 4},${top} C${x + 4},20 ${x + W - 4},20 ${x + W - 4},${top} L${x + W - 4},${bot} L${x + 4},${bot} Z`}/></clipPath>
      <rect x={x} y={bot - fh} width={W} height={fh} fill={hexA(SX.blue, .55)} clipPath={`url(#rf${i})`}/><path d={`M${x + 4},${top} C${x + 4},20 ${x + W - 4},20 ${x + W - 4},${top} L${x + W - 4},${bot} L${x + 4},${bot} Z`} fill="none" stroke="#fff" strokeWidth={3}/></g>; })}
    <path d={`M${W},${h * .62} L${W + gap},${h * .62}`} stroke={hexA('#ffffff', .6)} strokeWidth={10}/>{fl && <path d={`M${W},${h * .62} L${W + gap},${h * .62}`} stroke={SX.blue} strokeWidth={6} strokeDasharray="16 16" strokeDashoffset={-t * 90}/>}</svg>
    {[a, b].map((n, i) => <div key={i} style={{position: 'absolute', left: i * (W + gap) - 60, top: h + 10, width: W + 120, textAlign: 'center'}}><Mono s={20} w={700} c={SX.sub} ls={4}>{n}</Mono></div>)}
    <div style={{position: 'absolute', left: W, top: h * .62 - 54, width: gap, textAlign: 'center', ...fadeIn(t, at + .5, .4)}}><Mono s={17} w={700} c={fl ? SX.blue : SX.dim} ls={3}>{'PROPELLANT · IN ORBIT'}</Mono></div></div>; };

// a strip of flights, one chip each, lit with how it ended. items: [{n, label, at, c: red|amber|green}]
export const Flights = ({t, items = [], w = 1700, s = 1}) => { const cw = (w - (items.length - 1) * 14) / items.length;
  return <div style={{display: 'flex', gap: 14, width: w}}>{items.map((f, i) => { const on = f.at != null && t >= f.at; const k = on ? eo5(seg(t, f.at, f.at + .35)) : 0; const c = f.c === 'green' ? SX.green : f.c === 'amber' ? SX.amber : f.c === 'dim' ? SX.dim : SX.red;
    return <div key={i} style={{width: cw, boxSizing: 'border-box', border: `2px solid ${on ? c : SX.line}`, background: on ? hexA(c, .12) : 'transparent', padding: `${14 * s}px ${8 * s}px`, textAlign: 'center', transform: `translateY(${on ? (1 - k) * -14 : 0}px)`}}>
      <Mono s={15 * s} w={700} c={on ? SX.sub : SX.dim} ls={2}>FLIGHT</Mono><T s={58 * s} w={700} f="c" c={on ? '#fff' : SX.dim} lh={1.05}>{f.n}</T><div style={{height: 3, background: on ? c : SX.line, margin: `${8 * s}px ${10 * s}px`}}/><Mono s={13.5 * s} w={700} c={on ? c : 'transparent'} ls={1} style={{whiteSpace: 'pre', minHeight: 40 * s, lineHeight: 1.3}}>{f.label}</Mono></div>; })}</div>; };

// launch windows on a time line: rows of ticks, each row appearing at its own time. rows: [{label, every (months), at, note}]
export const Windows = ({t, at = 0, rows = [], months = 60, w = 1400}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5));
  return <div style={{width: w, opacity: clamp(k * 2)}}>{rows.map((r, i) => { if (t < r.at) return <div key={i} style={{height: 170}}/>; const g = eo(seg(t, r.at, r.at + 1.4)); const n = Math.floor(months / r.every) + 1; const c = r.c === 'green' ? SX.green : r.c === 'flame' ? SX.flame : SX.blue;
    return <div key={i} style={{height: 170, position: 'relative'}}><div style={{display: 'flex', alignItems: 'baseline', gap: 20}}><T s={44} w={700} f="x" up ls={5}>{r.label}</T><T s={30} c={SX.sub}>{r.note}</T></div>
      <div style={{position: 'relative', height: 70, marginTop: 14, borderBottom: `2px solid ${hexA('#ffffff', .35)}`}}>{Array.from({length: n}, (_, j) => j / (n - 1 || 1) <= g ? <div key={j} style={{position: 'absolute', left: (w - 4) * (j * r.every / months), bottom: 0, width: n > 40 ? 2 : 5, height: n > 40 ? 44 : 64, background: c}}/> : null)}</div></div>; })}
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 4, ...fadeIn(t, at + .3, .4)}}><Mono s={18} c={SX.dim} ls={3}>TODAY</Mono><Mono s={18} c={SX.dim} ls={3}>{`${months / 12} YEARS`}</Mono></div></div>; };

// who owns what: one name on top, the companies below. joinAt: the boxes close up into one.
export const Org = ({t, at = 0, joinAt, top = 'ELON MUSK', items = [], w = 1300, note, rel = 'CONTROLS'}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const j = joinAt != null ? eio(seg(t, joinAt, joinAt + 1.1)) : 0; const n = items.length; const bw = 360, spread = lerp((w - bw) / Math.max(1, n - 1), bw + 6, j); const x0 = (w - (spread * (n - 1) + bw)) / 2;
  return <div style={{width: w, height: 560, position: 'relative', opacity: clamp(k * 2)}}>
    <div style={{position: 'absolute', left: w / 2 - 200, top: 0, width: 400, textAlign: 'center'}}><div style={{display: 'inline-block', border: '3px solid #fff', padding: '16px 34px', background: SX.bg, whiteSpace: 'nowrap', transform: 'translateX(-50%)', marginLeft: '50%'}}><T s={40} w={700} f="x" up ls={5} style={{whiteSpace: 'nowrap'}}>{top}</T></div><Mono s={18} c={SX.dim} ls={4} style={{marginTop: 10}}>{rel}</Mono></div>
    <svg width={w} height={560} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{items.map((it, i) => t >= it.at ? <path key={i} d={`M${w / 2},128 L${w / 2},190 L${x0 + i * spread + bw / 2},190 L${x0 + i * spread + bw / 2},250`} fill="none" stroke={hexA('#ffffff', .6)} strokeWidth={3} pathLength={1} strokeDasharray={`${eo(seg(t, it.at, it.at + .5))} 1`}/> : null)}
      {j > 0 && <rect x={x0 - 16} y={234} width={spread * (n - 1) + bw + 32} height={236} fill="none" stroke={SX.blue} strokeWidth={3} opacity={seg(j, .7, 1)}/>}</svg>
    {items.map((it, i) => t < it.at ? null : <div key={i} style={{position: 'absolute', left: x0 + i * spread, top: 250, width: bw, height: 204, boxSizing: 'border-box', border: `2px solid ${hexA('#ffffff', .5)}`, background: SX.panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, ...fadeUp(t, it.at, .4, 16)}}>
      {it.logo ? <Logo name={it.logo} h={84} shadow={false}/> : <T s={54} w={700} f="x">{it.name}</T>}{it.sub && <Mono s={17} w={700} c={SX.sub} ls={3} style={{textAlign: 'center', whiteSpace: 'pre'}}>{it.sub}</Mono>}</div>)}
    {note && j >= 1 && <div style={{position: 'absolute', left: 0, top: 490, width: w, textAlign: 'center', ...fadeIn(t, joinAt + 1.1, .4)}}><Mono s={22} w={700} c={SX.blue} ls={6}>{note}</Mono></div>}</div>; };

// profit and loss as steps: each bar starts where the last one ended. items: [{label, v, at}] in $ billions
export const Waterfall = ({t, items = [], w = 1200, h = 520, max = 7, unit = 'B', total}) => { let run = 0; const zero = h * .42; const sc = (h * .42 - 30) / max; const bw = Math.min(210, (w - 120) / (items.length + (total ? 1 : 0)) - 50); const step = (w - 120) / (items.length + (total ? 1 : 0));
  const cells = items.map(it => { const a = run; run += it.v; return {...it, a, b: run}; }); if (total) cells.push({...total, a: 0, b: run, tot: true, v: run});
  return <div style={{width: w, height: h, position: 'relative'}}><div style={{position: 'absolute', left: 0, top: zero, width: w, height: 2, background: hexA('#ffffff', .45)}}/><div style={{position: 'absolute', left: 0, top: zero - 34}}><Mono s={18} c={SX.dim} ls={3}>$0</Mono></div>
    {cells.map((c, i) => { if (c.at == null || t < c.at) return null; const g = eo(seg(t, c.at, c.at + .8)); const y0 = zero - c.a * sc, y1 = zero - lerp(c.a, c.b, g) * sc; const col = c.v >= 0 ? SX.green : SX.red; const x = 90 + i * step;
      return <div key={i}><div style={{position: 'absolute', left: x, top: Math.min(y0, y1), width: bw, height: Math.max(2, Math.abs(y1 - y0)), background: hexA(col, c.tot ? .5 : .32), border: `2.5px solid ${col}`, boxSizing: 'border-box'}}/>
        <div style={{position: 'absolute', left: x - 40, width: bw + 80, top: c.v >= 0 ? Math.min(y0, y1) - 76 : Math.max(y0, y1) + 12, textAlign: 'center'}}><T s={54} w={700} f="c" c={col}>{(c.v >= 0 ? '+' : '−') + '$' + Math.abs(lerp(0, c.v, g)).toFixed(1)}<span style={{color: '#fff'}}>{unit}</span></T></div>
        <div style={{position: 'absolute', left: x - 60, width: bw + 120, top: h - 62, textAlign: 'center'}}><Mono s={19} w={700} c={SX.sub} ls={3} style={{whiteSpace: 'pre'}}>{c.label}</Mono></div></div>; })}</div>; };

// one bar cut into parts. parts: [{label, v, at, c}] ; `of` = what the whole bar stands for
export const Split = ({t, at = 0, parts = [], of, w = 1400, h = 120, unit = 'B', pre = '$', title, dec = 1}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const tot = of ?? parts.reduce((a, p) => a + p.v, 0); let x = 0;
  return <div style={{width: w, opacity: clamp(k * 2)}}>{title && <Mono s={22} w={700} c={SX.sub} ls={4} style={{marginBottom: 16}}>{title}</Mono>}
    <div style={{width: w, height: h, position: 'relative', background: hexA('#ffffff', .07), outline: `2px solid ${hexA('#ffffff', .35)}`}}>{parts.map((p, i) => { const x0 = x; const pw = w * p.v / tot; x += pw; if (t < p.at) return null; const g = eo(seg(t, p.at, p.at + .9)); const c = p.c === 'green' ? SX.green : p.c === 'red' ? SX.red : p.c === 'ice' ? SX.ice : p.c === 'amber' ? SX.amber : SX.blue;
      return <div key={i} style={{position: 'absolute', left: x0, top: 0, width: pw * g, height: h, background: hexA(c, .5), borderRight: `3px solid ${c}`, boxSizing: 'border-box'}}/>; })}</div>
    <div style={{position: 'relative', height: 150, width: w}}>{(() => { let xx = 0, end = -1e9; return parts.map((p, i) => { const pw = w * p.v / tot; const est = Math.max(250, p.label.split('\n').reduce((a, l) => Math.max(a, l.length), 0) * 15.5); const x0 = Math.min(Math.max(xx, end + 36), Math.max(0, w - est)); xx += pw; end = x0 + est; if (t < p.at) return null; const c = p.c === 'green' ? SX.green : p.c === 'red' ? SX.red : p.c === 'ice' ? SX.ice : p.c === 'amber' ? SX.amber : SX.blue; const g = eo(seg(t, p.at, p.at + .9));
      return <div key={i} style={{position: 'absolute', left: x0, top: 18, whiteSpace: 'nowrap', ...fadeIn(t, p.at, .3)}}><T s={76} w={700} f="c" lh={1}>{pre}{(p.v * g).toFixed(p.dec ?? dec)}<span style={{color: c}}>{unit}</span></T><Mono s={19} w={700} c={c} ls={3} style={{marginTop: 6, whiteSpace: 'pre'}}>{p.label}</Mono></div>; }); })()}</div></div>; };

// a cycle: each stage feeds the next. items: [{label, sub, at, dash}] placed round a circle, arrows light in turn
export const Loop = ({t, at = 0, items = [], size = 700}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const n = items.length; const R = size * .34, c0 = size / 2; const P = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [c0 + Math.cos(a) * R, c0 + Math.sin(a) * R, a]; };
  return <div style={{width: size, height: size, position: 'relative', opacity: clamp(k * 2)}}><svg width={size} height={size} style={{overflow: 'visible'}}><defs><marker id="lpa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill={SX.blue}/></marker></defs>
    {items.map((it, i) => { const nx = items[(i + 1) % n]; if (nx.at == null || t < nx.at - .5) return null; const a0 = P(i)[2] + .42, a1 = P(i + 1)[2] - .42 + (i === n - 1 ? 0 : 0); const g = eo(seg(t, nx.at - .5, nx.at + .2)); const ae = lerp(a0, a0 + ((2 * Math.PI / n) - .84), g);
      return <path key={i} d={`M${c0 + Math.cos(a0) * R},${c0 + Math.sin(a0) * R} A${R},${R} 0 0 1 ${c0 + Math.cos(ae) * R},${c0 + Math.sin(ae) * R}`} fill="none" stroke={SX.blue} strokeWidth={4} strokeDasharray={nx.dash ? '10 10' : 'none'} markerEnd={g > .95 ? 'url(#lpa)' : undefined}/>; })}</svg>
    {items.map((it, i) => { if (t < it.at) return null; const [x, y] = P(i); return <div key={i} style={{position: 'absolute', left: x - 170, top: y - 52, width: 340, textAlign: 'center', ...fadeUp(t, it.at, .4, 14)}}><div style={{display: 'inline-block', background: SX.bg, border: `2.5px ${it.dash ? 'dashed' : 'solid'} ${it.dash ? SX.sub : '#fff'}`, padding: '12px 22px'}}><T s={38} w={700} f="x" up ls={4}>{it.label}</T></div>{it.sub && <T s={24} c={SX.sub} style={{marginTop: 8}}>{it.sub}</T>}</div>; })}</div>; };

// two classes of share, and how many votes each one carries
export const Classes = ({t, at = 0, on, items = [{name: 'CLASS A', who: 'the public', votes: 1}, {name: 'CLASS B', who: 'Elon Musk', votes: 10}]}) => { if (t < at) return null;
  return <div style={{display: 'flex', gap: 60}}>{items.map((it, i) => { const a = i === 0 ? at : (on ?? at + .8); if (t < a) return <div key={i} style={{width: 620}}/>; const k = eo5(seg(t, a, a + .5)); const c = i ? SX.blue : SX.ice;
    return <div key={i} style={{width: 620, boxSizing: 'border-box', border: `3px solid ${c}`, background: hexA(c, .07), padding: '34px 40px', opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 24}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T s={56} w={700} f="x" ls={4}>{it.name}</T><Mono s={20} c={SX.sub} w={700} ls={3}>HELD BY</Mono></div><T s={36} c={SX.sub} style={{textAlign: 'right'}}>{it.who}</T>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30, minHeight: 130, alignContent: 'flex-start'}}>{Array.from({length: it.votes}, (_, j) => { const kk = eo5(seg(t, a + .35 + j * .07, a + .6 + j * .07)); return <div key={j} style={{width: 44, height: 56, border: `2.5px solid ${c}`, background: hexA(c, .3), opacity: kk, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round"><path d="M4,13 L10,19 L20,6"/></svg></div>; })}</div>
      <T s={84} w={700} f="c" lh={1}>{it.votes}<span style={{color: c}}>{it.votes === 1 ? ' vote' : ' votes'}</span></T><Mono s={18} c={SX.dim} w={700} ls={3} style={{marginTop: 6}}>PER SHARE</Mono></div>; })}</div>; };

// a dashed link between two things that are only talking
export const Dash = ({t, at = 0, w = 400, label, c = SX.sub}) => t < at ? null : <div style={{width: w, textAlign: 'center', ...fadeIn(t, at, .4)}}><svg width={w} height={12}><path d={`M0,6 L${w},6`} stroke={c} strokeWidth={3} strokeDasharray="14 12" strokeDashoffset={-t * 26}/></svg>{label && <Mono s={18} w={700} c={c} ls={4} style={{marginTop: 12, whiteSpace: 'pre'}}>{label}</Mono>}</div>;

// a day counter: the days run up, with the two dates under the bar
export const Stay = ({t, at = 0, goAt, days = 286, d = 3, w = 1300, a: from, b: to, unit = 'days'}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const g = goAt != null ? eo(seg(t, goAt, goAt + d)) : 0; const n = Math.round(days * g);
  return <div style={{width: w, opacity: clamp(k * 2)}}><div style={{display: 'flex', alignItems: 'baseline', gap: 24}}><T s={260} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1'}}>{n}</T><T s={80} w={700} f="c" c={SX.blue}>{unit}</T></div>
    <div style={{position: 'relative', height: 30, marginTop: 26, background: hexA('#ffffff', .07), outline: `2px solid ${hexA('#ffffff', .3)}`}}><div style={{position: 'absolute', left: 0, top: 0, height: 30, width: w * g, background: SX.blue}}/></div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14}}><Mono s={20} w={700} c={SX.sub} ls={3}>{from}</Mono><Mono s={20} w={700} c={g >= 1 ? SX.sub : 'transparent'} ls={3}>{to}</Mono></div></div>; };

// a small satellite: a body and two panels, with a name under it
export const Sat = ({t, at = 0, w = 300, label, sub, c = SX.ice}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const bob = Math.sin((t - at) * 1.3) * 6;
  return <div style={{width: w, textAlign: 'center', opacity: clamp(k * 2), transform: `translateY(${(1 - k) * 30 + bob}px)`}}><svg width={w} height={w * .34} viewBox="0 0 300 100"><g fill={SX.bg} stroke={c} strokeWidth={3}><rect x={120} y={22} width={60} height={56}/><rect x={10} y={32} width={96} height={36}/><rect x={194} y={32} width={96} height={36}/><path d="M106,50 L120,50 M180,50 L194,50 M42,32 L42,68 M74,32 L74,68 M226,32 L226,68 M258,32 L258,68"/></g></svg>
    {label && <T s={w * .13} w={700} up ls={4} style={{marginTop: 14}}>{label}</T>}{sub && <Mono s={w * .06} c={SX.dim} ls={3} style={{marginTop: 6}}>{sub}</Mono>}</div>; };

export const KIND6 = {strut: p => <Strut {...p}/>, posts: p => <Posts {...p}/>, roster: p => <Roster {...p}/>, stack: p => <Stack {...p}/>, phone: p => <Phone {...p}/>, refuel: p => <Refuel {...p}/>, flights: p => <Flights {...p}/>, windows: p => <Windows {...p}/>,
  org: p => <Org {...p}/>, waterfall: p => <Waterfall {...p}/>, split: p => <Split {...p}/>, loop: p => <Loop {...p}/>, classes: p => <Classes {...p}/>, dash: p => <Dash {...p}/>, stay: p => <Stay {...p}/>, sat: p => <Sat {...p} c={p.c === 'blue' ? SX.blue : SX.ice}/>};
