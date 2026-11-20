// Nvidia's own kinds of pictures, as board elements: real photos, a GPU status table, a neural network, the export limit, a letter, the diner booth.
// All original designs in the film's palette. Nothing here is a copy of a real screen or logo.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {NV, T, Mono, fadeUp, fadeIn} from './nvkit.jsx';

// a real photograph on a card, slowly pushing in; the credit sits under it
export const Photo = ({t, at = 0, src, w = 900, h = 600, credit, cap, capS = 30, zoom = [1.09, 1.0], pos = '50% 50%', ext = 'jpg', bg = '#101210', fit = 'cover', radius = 12, credW}) => { if (t < at) return null;
  const k = eo5(seg(t, at, at + .55)); const z = lerp(zoom[0], zoom[1], clamp((t - at) / 9));
  return <div style={{width: w, opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 40}px)`}}>
    <div style={{width: w, height: h, borderRadius: radius, overflow: 'hidden', background: bg, boxShadow: '0 50px 120px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.14)'}}>
      <Img src={staticFile(`a/photos/${src}.${ext}`)} style={{width: w, height: h, objectFit: fit, objectPosition: pos, transform: `scale(${z})`, display: 'block'}}/></div>
    {(cap || credit) && <div style={{marginTop: 14, width: w, ...fadeIn(t, at + .35)}}>
      {cap && <T s={capS} c={NV.sub} w={600}>{cap}</T>}{credit && <Mono s={17} c={'#6f756a'} style={credW ? {width: credW, whiteSpace: 'normal', lineHeight: 1.45, marginTop: cap ? 6 : 0} : {whiteSpace: 'nowrap', marginTop: cap ? 6 : 0}}>{credit}</Mono>}</div>}
  </div>; };

// GPU status table: one row per card, a load bar that never sits still
export const Smi = ({t, at = 0, w = 1300, s = 34, title = 'GPU STATUS', tag, rows = []}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .45));
  return <div style={{width: w, background: '#0b0d0b', border: `1px solid ${NV.line}`, borderRadius: 12, boxShadow: '0 40px 110px rgba(0,0,0,.7)', overflow: 'hidden', opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 26}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', padding: `${s * .42}px ${s * .8}px`, background: NV.panel2, borderBottom: `1px solid ${NV.line}`}}><Mono s={s * .62} c={NV.dim} w={600} ls={2}>{title}</Mono>{tag && <Mono s={s * .62} c={NV.green} w={700}>{tag}</Mono>}</div>
    <div style={{display: 'flex', padding: `${s * .34}px ${s * .8}px`, borderBottom: `1px solid ${NV.line}`}}>
      <Mono s={s * .52} c={NV.dim} style={{width: s * 2.4}}>GPU</Mono><Mono s={s * .52} c={NV.dim} style={{width: w * .26}}>NAME</Mono><Mono s={s * .52} c={NV.dim} style={{flex: 1}}>JOB</Mono><Mono s={s * .52} c={NV.dim} style={{width: w * .3, textAlign: 'right'}}>LOAD</Mono></div>
    {rows.map((r, i) => { if (t < r.at) return null; const kk = eo5(seg(t, r.at, r.at + .35)); const off = r.off != null && t >= r.off; const run = r.run != null ? t >= r.run : true;
      const u = off || !run ? (off ? 0 : lerp(0, 3, .5 + .5 * Math.sin(t * 3 + i))) : (r.util ?? 100) - 4 * (.5 + .5 * Math.sin(t * (5 + i * 1.3) + i * 2)) * eo(seg(t, r.run ?? r.at, (r.run ?? r.at) + .6)) - (r.util ?? 100) * (1 - eo(seg(t, r.run ?? r.at, (r.run ?? r.at) + .6)));
      const cc = off ? NV.red : (r.c || NV.green);
      return <div key={i} style={{display: 'flex', alignItems: 'center', padding: `${s * .4}px ${s * .8}px`, borderTop: i ? `1px solid ${NV.line}` : 'none', opacity: kk, transform: `translateX(${(1 - kk) * 16}px)`}}>
        <Mono s={s * .8} c={NV.dim} style={{width: s * 2.4}}>{i}</Mono><Mono s={s} w={700} c={off ? NV.dim : NV.text} style={{width: w * .26}}>{r.name}</Mono><Mono s={s * .78} c={off ? NV.red : NV.sub} style={{flex: 1}}>{off ? (r.offText || 'stopped') : (run ? r.job : (r.idle || 'idle'))}</Mono>
        <div style={{width: w * .3, display: 'flex', alignItems: 'center', gap: s * .4}}><div style={{flex: 1, height: s * .5, background: NV.panel2}}><div style={{width: `${clamp(u / 100) * 100}%`, height: s * .5, background: cc}}/></div><Mono s={s * .78} w={700} c={NV.text} style={{width: s * 2.3, textAlign: 'right'}}>{Math.round(Math.max(0, u))}%</Mono></div>
      </div>; })}
  </div>; };

// a neural network: layers of nodes, signals running left to right; from `learn` the connections that matter brighten
export const Net = ({t, at = 0, w = 900, h = 560, layers = [4, 6, 6, 3], learn, outs, hit = 0, hitAt, ins}) => { if (t < at) return null; const L = layers.length; const X = l => 30 + l * (w - 60) / (L - 1), Y = (l, i) => h / 2 + (i - (layers[l] - 1) / 2) * Math.min(86, (h - 60) / Math.max(...layers));
  const lk = learn != null ? eo(seg(t, learn, learn + 2.4)) : 0; const ph = (t - at) * 1.15; const hk = hitAt != null ? eo(seg(t, hitAt, hitAt + .4)) : 0;
  return <div style={{width: w, height: h, position: 'relative', ...fadeIn(t, at, .4)}}>
    <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
      {layers.slice(0, -1).map((n, l) => Array.from({length: n}, (_, i) => Array.from({length: layers[l + 1]}, (_, j) => { const strong = rnd(l * 97 + i * 13 + j * 7) > .62; const wave = clamp(1 - Math.abs(((ph - l * .45) % 2.4) - .3) * 2.2); const base = .1 + (strong ? .5 : -.05) * lk;
        return <line key={`${l}-${i}-${j}`} x1={X(l)} y1={Y(l, i)} x2={X(l + 1)} y2={Y(l + 1, j)} stroke={strong && lk > .3 ? NV.green : '#cfd4c8'} strokeWidth={strong ? 1.5 + 2 * lk : 1.2} opacity={clamp(base + wave * (strong ? .55 : .22))}/>; })))}
      {layers.map((n, l) => Array.from({length: n}, (_, i) => { const wave = clamp(1 - Math.abs(((ph - l * .45) % 2.4) - .15) * 2.6); const isHit = l === L - 1 && i === hit && hk > 0;
        return <circle key={`${l}-${i}`} cx={X(l)} cy={Y(l, i)} r={isHit ? 20 : 15} fill={isHit ? NV.green : hexA('#e9ece4', .25 + .7 * wave)} stroke={isHit ? NV.green : '#8a9086'} strokeWidth={2}/>; }))}
    </svg>
    {ins && <div style={{position: 'absolute', left: -ins.w - 50, top: h / 2 - ins.w / 2, width: ins.w, height: ins.w, borderRadius: 10, border: `2px solid ${NV.line}`, background: NV.panel, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', padding: 8, gap: 3}}>
      {Array.from({length: 36}, (_, i) => <div key={i} style={{background: hexA('#cfd4c8', .12 + .6 * rnd(i * 3 + Math.floor(t * 1.2) * 0 + (ins.seed || 1)))}}/>)}</div>}
    {outs && outs.map((o, i) => <div key={i} style={{position: 'absolute', left: w + 26, top: Y(L - 1, i) - 24, opacity: i === hit ? lerp(.45, 1, hk) : lerp(.45, .25, hk)}}><T s={38} w={i === hit && hk > .5 ? 800 : 500} c={i === hit && hk > .5 ? NV.green : NV.sub}>{o}</T></div>)}
  </div>; };

// a sheet of test pictures: `bad` of them come back wrong
export const Tiles = ({t, at = 0, n = 100, per = 10, d = 40, g = 8, bad = 15, markAt, seed = 1, label, sub}) => { if (t < at) return null; const order = Array.from({length: n}, (_, i) => [rnd(i * 5 + seed * 31), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const badSet = new Set(order.slice(0, bad));
  const mk = markAt != null ? markAt : at + .8;
  return <div style={{width: per * (d + g)}}>
    <div style={{width: per * (d + g), height: Math.ceil(n / per) * (d + g), position: 'relative'}}>{Array.from({length: n}, (_, i) => { const a = at + (i / n) * .7; const k = eo5(seg(t, a, a + .25)); const isBad = badSet.has(i); const bk = isBad ? eo(seg(t, mk + rnd(i) * .6, mk + rnd(i) * .6 + .25)) : 0; const ok = !isBad ? eo(seg(t, mk + rnd(i) * .6, mk + rnd(i) * .6 + .25)) : 0;
      return <div key={i} style={{position: 'absolute', left: (i % per) * (d + g), top: Math.floor(i / per) * (d + g), width: d, height: d, borderRadius: 5, background: bk > 0 ? hexA(NV.red, .25 + .7 * bk) : hexA('#cfd4c8', .16 + .1 * rnd(i * 9) + .3 * ok), opacity: k}}/>; })}</div>
    {label && <div style={{marginTop: 22, ...fadeIn(t, mk + .5)}}><T s={54} w={800}>{label}</T>{sub && <T s={28} c={NV.sub} style={{marginTop: 4}}>{sub}</T>}</div>}
  </div>; };

// the export limit: chips ranked by performance, and a line the regulator moves. keys: [[time, level 0..1], ...]
export const Limit = ({t, at = 0, w = 1300, h = 560, keys = [[0, .6]], chips = [], lineLabel = 'EXPORT LIMIT', axis = 'PERFORMANCE'}) => { if (t < at) return null; let lv = keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { if (t >= keys[i + 1][0]) lv = keys[i + 1][1]; else if (t > keys[i + 1][0] - .7) lv = lerp(keys[i][1], keys[i + 1][1], eio(seg(t, keys[i + 1][0] - .7, keys[i + 1][0]))); }
  const lk = eo(seg(t, keys[0][0], keys[0][0] + .6)); const cw = Math.min(210, (w - 140) / chips.length - 26);
  return <div style={{width: w, height: h + 70, position: 'relative', ...fadeIn(t, at, .35)}}>
    <div style={{position: 'absolute', left: 60, top: 0, width: 2, height: h, background: NV.line}}/><div style={{position: 'absolute', left: 60, top: h, width: w - 60, height: 2, background: NV.line}}/>
    <div style={{position: 'absolute', left: -h / 2 + 10, top: h / 2 - 14, width: h, textAlign: 'center', transform: 'rotate(-90deg)'}}><Mono s={22} c={NV.dim} ls={3}>{axis} →</Mono></div>
    {chips.map((c, i) => { if (t < c.at) return null; const k = eo5(seg(t, c.at, c.at + .5)); const blocked = c.v > lv + .005; const bh = h * c.v * k; const x = 110 + i * (cw + 26);
      return <div key={i} style={{position: 'absolute', left: x, top: h - bh, width: cw}}>
        <div style={{position: 'absolute', left: 0, top: -74, width: cw, textAlign: 'center', ...fadeIn(t, c.at + .3)}}><T s={40} w={800} c={blocked ? NV.red : NV.text}>{c.name}</T>{c.sub && <T s={21} c={NV.dim}>{c.sub}</T>}</div>
        <div style={{width: cw, height: bh, background: blocked ? hexA(NV.red, .8) : (c.dim ? '#3a3f37' : NV.green), borderRadius: '6px 6px 0 0'}}/>
        <div style={{position: 'absolute', left: 0, top: bh + 14, width: cw, textAlign: 'center', ...fadeIn(t, c.at + .4)}}><Mono s={21} w={700} c={blocked ? NV.red : NV.green}>{blocked ? 'BLOCKED' : 'ALLOWED'}</Mono></div></div>; })}
    {t >= keys[0][0] && <div style={{position: 'absolute', left: 60, top: h * (1 - lv) - 2, width: (w - 60) * lk, height: 0, borderTop: `4px dashed ${NV.red}`}}/>}
    {t >= keys[0][0] && <div style={{position: 'absolute', right: 0, top: h * (1 - lv) - 46, ...fadeIn(t, keys[0][0] + .3)}}><Mono s={24} w={700} c={NV.red} ls={2}>{lineLabel}</Mono></div>}
  </div>; };

// an envelope that opens; the sheet inside carries only what is known about the letter (who wrote to whom)
export const Letter = ({t, at = 0, open, w = 760, lines = [], stamp}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const ok = open != null ? eo(seg(t, open, open + .7)) : 0; const h = w * .62;
  return <div style={{width: w, height: h + 320, position: 'relative', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 50}px) rotate(${lerp(-5, -1.5, k)}deg)`}}>
    <svg width={w} height={h * .6} style={{position: 'absolute', left: 0, top: 320 - h * .6 * ok + (ok > 0 ? 0 : 0), overflow: 'visible', opacity: ok > 0 ? 1 : 0}}><path d={`M0,${h * .6} L${w / 2},${h * .6 * (1 - ok) + 6} L${w},${h * .6} Z`} fill="#d8d1bb" stroke="#c9c1a8" strokeWidth={2}/></svg>
    <div style={{position: 'absolute', left: w * .07, top: 320 - 300 * ok, width: w * .86, height: h * .95, background: '#f4f0e2', borderRadius: 4, boxShadow: '0 20px 50px rgba(0,0,0,.5)', padding: '34px 40px', boxSizing: 'border-box', opacity: ok > .02 ? 1 : 0}}>
      {lines.map((l, i) => <div key={i} style={{fontFamily: 'JBMono', fontSize: l.s || 27, fontWeight: l.b ? 700 : 500, color: l.dim ? '#8a8272' : '#1b1a14', marginTop: i ? (l.gap ?? 12) : 0, opacity: seg(t, (open ?? at) + .5 + i * .18, (open ?? at) + .8 + i * .18)}}>{l.text}</div>)}
      {[0, 1, 2, 3].map(i => <div key={i} style={{height: 10, width: `${[92, 88, 95, 60][i]}%`, background: '#d9d3c0', borderRadius: 5, marginTop: i ? 16 : 34}}/>)}</div>
    <div style={{position: 'absolute', left: 0, top: 320, width: w, height: h, background: '#e7e1cf', borderRadius: 8, boxShadow: '0 40px 100px rgba(0,0,0,.65)', overflow: 'hidden'}}>
      <svg width={w} height={h}><path d={`M0,${h} L${w / 2},${h * .42} L${w},${h}`} fill="#ded7c2" stroke="#c9c1a8" strokeWidth={2}/><path d={`M0,0 L${w / 2},${h * .52} L${w},0`} fill="none" stroke="#c9c1a8" strokeWidth={2}/></svg>
      {stamp && <div style={{position: 'absolute', right: 34, bottom: 30, textAlign: 'right'}}><div style={{fontFamily: 'JBMono', fontSize: 22, color: '#6b6453'}}>{stamp}</div></div>}</div>
  </div>; };

// the booth, seen from above: two benches, one table, coffee, and whoever sits down
export const Booth = ({t, at = 0, w = 1100, seats = [], cups = [], note, noteAt}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .6)); const h = w * .52; const bench = '#5a1f1c', benchHi = '#7a2c27';
  const SP = [[.25, .13], [.75, .13], [.5, .87], [.25, .87], [.75, .87]];
  return <div style={{width: w, height: h, position: 'relative', opacity: clamp(k * 1.5), transform: `scale(${lerp(.95, 1, k)})`}}>
    {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: w * .06, top: i ? h * .74 : 0, width: w * .88, height: h * .26, borderRadius: 22, background: `linear-gradient(${i ? 0 : 180}deg, ${benchHi}, ${bench})`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
      {[1, 2, 3].map(j => <div key={j} style={{position: 'absolute', left: `${j * 25}%`, top: 8, bottom: 8, width: 2, background: 'rgba(0,0,0,.25)'}}/>)}</div>)}
    <div style={{position: 'absolute', left: w * .1, top: h * .3, width: w * .8, height: h * .4, borderRadius: 12, background: 'linear-gradient(#e9e3d2, #d6cfba)', boxShadow: '0 20px 60px rgba(0,0,0,.55), inset 0 0 0 5px #b9b19b'}}/>
    {cups.map((c, i) => { const a = c.at ?? at + .3 + i * .15; if (t < a) return null; const kk = eo5(seg(t, a, a + .3)); const [px, py] = c.p;
      return <div key={i} style={{position: 'absolute', left: w * px - 34, top: h * py - 34, width: 68, height: 68, borderRadius: '50%', background: '#f6f3ea', boxShadow: '0 6px 14px rgba(0,0,0,.35)', transform: `scale(${kk})`}}><div style={{position: 'absolute', inset: 9, borderRadius: '50%', background: '#3a2416'}}/><div style={{position: 'absolute', right: -16, top: 24, width: 22, height: 20, border: '5px solid #f6f3ea', borderLeft: 'none', borderRadius: '0 10px 10px 0'}}/></div>; })}
    {note && t >= noteAt && <div style={{position: 'absolute', left: w * .39, top: h * .37, width: w * .22, height: h * .26, background: '#fffdf6', boxShadow: '0 6px 16px rgba(0,0,0,.3)', transform: `rotate(${lerp(8, -3, eo5(seg(t, noteAt, noteAt + .4)))}deg) scale(${eo5(seg(t, noteAt, noteAt + .4))})`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10, boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'JBMono', fontWeight: 700, fontSize: w * .024, color: '#1b1a14', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-wrap'}}>{note}</div></div>}
    {seats.map((s, i) => { if (t < s.at) return null; const kk = eo5(seg(t, s.at, s.at + .4)); const [px, py] = SP[s.seat ?? i]; const top = py < .5; const d = w * .1;
      return <div key={i} style={{position: 'absolute', left: w * px - d / 2, top: h * py - d / 2, width: d, height: d, borderRadius: '50%', background: NV.panel2, border: `4px solid ${s.c || NV.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${lerp(.4, 1, kk)})`, opacity: kk, boxShadow: '0 10px 30px rgba(0,0,0,.6)'}}>
        {s.photo ? <Img src={staticFile(`a/photos/${s.photo}.jpg`)} style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', objectPosition: s.pos || '50% 30%'}}/> : <T s={d * .36} w={800}>{s.ini}</T>}
        <div style={{position: 'absolute', left: -200 + d / 2, width: 400, textAlign: 'center', top: top ? -d * 1.02 : d * 1.12}}><T s={34} w={750}>{s.name}</T>{s.role && <T s={22} c={NV.dim} style={{marginTop: 2}}>{s.role}</T>}</div></div>; })}
  </div>; };

// a ring that fills to a share, with the figure in the middle
export const Ring = ({t, at = 0, pct, d = 420, th = 46, label, sub, dur = 1.2, dec = 0, c = NV.green, pre = '', unit = '%', from = 0}) => { if (t < at) return null; const k = eo(seg(t, at, at + dur)); const v = lerp(from, pct, k); const r = (d - th) / 2, C = 2 * Math.PI * r;
  return <div style={{width: d, ...fadeIn(t, at, .25)}}><div style={{width: d, height: d, position: 'relative'}}>
    <svg width={d} height={d} style={{transform: 'rotate(-90deg)'}}><circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke={NV.panel2} strokeWidth={th}/><circle cx={d / 2} cy={d / 2} r={r} fill="none" stroke={c} strokeWidth={th} strokeDasharray={`${C * v / 100} ${C}`}/></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={d * .25} w={850} style={{fontFeatureSettings: '"tnum" 1'}}>{pre}{dec ? v.toFixed(dec) : Math.round(v)}<span style={{color: c}}>{unit}</span></T></div></div>
    {label && <div style={{textAlign: 'center', marginTop: 22, ...fadeIn(t, at + dur * .6)}}><T s={36} w={700}>{label}</T>{sub && <T s={24} c={NV.dim} style={{marginTop: 4}}>{sub}</T>}</div>}</div>; };

// corner read-out whose figure runs (frames per second, days left, shipments)
export const HudNum = ({t, at = 0, label, from = 0, to, dur = 1.2, unit, s = 150, c = NV.green, dec = 0, sub, pre = '', sep = true}) => { if (t < at) return null; const v = lerp(from, to, eo(seg(t, at, at + dur))); const txt = dec ? v.toFixed(dec) : sep ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
  return <div style={fadeIn(t, at, .25)}><Mono s={s * .17} c={NV.dim} w={600} ls={s * .012}>{label}</Mono>
    <div style={{display: 'flex', alignItems: 'baseline', gap: s * .12, marginTop: s * .04}}><Mono s={s} c={NV.text} w={800} style={{lineHeight: 1, fontFeatureSettings: '"tnum" 1'}}>{pre}{txt}</Mono>{unit && <Mono s={s * .34} c={c} w={700}>{unit}</Mono>}</div>
    {sub && <Mono s={s * .15} c={NV.dim} style={{marginTop: s * .08}}>{sub}</Mono>}</div>; };

// a phone that rings, then connects (the call back)
export const Phone = ({t, at = 0, pick, from = 'Taiwan', to = 'San Jose', s = 1}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const on = pick != null && t >= pick; const ring = !on ? Math.sin((t - at) * 38) * 3 * (Math.floor((t - at) * 1.3) % 2 === 0 ? 1 : 0) : 0;
  return <div style={{width: 520 * s, opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 30}px) rotate(${ring}deg)`}}>
    <div style={{width: 520 * s, borderRadius: 26 * s, background: NV.panel, border: `2px solid ${on ? NV.green : NV.line}`, padding: 34 * s, boxSizing: 'border-box', boxShadow: '0 40px 110px rgba(0,0,0,.7)'}}>
      <Mono s={22 * s} c={NV.dim} ls={2}>{on ? 'CONNECTED' : 'INCOMING CALL'}</Mono>
      <T s={58 * s} w={800} style={{marginTop: 10 * s}}>{from}</T><T s={28 * s} c={NV.sub} style={{marginTop: 4 * s}}>calling {to}</T>
      <div style={{display: 'flex', gap: 8 * s, marginTop: 26 * s, height: 46 * s, alignItems: 'center'}}>{Array.from({length: 22}, (_, i) => <div key={i} style={{width: 10 * s, borderRadius: 4, background: on ? NV.green : '#3a3f37', height: (on ? 8 + 38 * Math.abs(Math.sin(t * (6 + (i % 5)) + i * 1.7)) : 6) * s}}/>)}</div>
    </div></div>; };
