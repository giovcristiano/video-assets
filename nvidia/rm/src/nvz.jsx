// Fourth pass (20 Nov, night): one animation per sentence. Every kind here is drawn for a single scene of the film and fills the frame;
// nothing is a layout to refill. All original drawings in the film's palette; real photos, captures and logos stay separate board elements.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import {NV, T, Mono, fadeUp, fadeIn} from './nvkit.jsx';
import MAP from './map.json';
import {Logo} from './nvy.jsx';

const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
const F = ({children, style}) => <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, ...style}}>{children}</div>;
const P = (x, y, o) => ({position: 'absolute', left: x, top: y, ...o});
const INK = '#0b0d0a';
const cnt = (t, a, d, from, to) => lerp(from, to, eo(seg(t, a, a + d)));
const face = src => staticFile(`a/photos/${src}.jpg`);

// ---------- chapter 1
// forty thousand dollars as one brick; later, five hundred of them
const Bricks = ({t, c, e}) => { const at = A(c, e.at), n = e.n || 1, cols = e.cols || 25, s = e.size || 26, g = e.gap || 6, d = e.d || 1.6;
  return <F><div style={P(e.x ?? 150, e.y ?? 220, {width: cols * (s + g)})}>
    {Array.from({length: n}, (_, i) => { const a = n > 1 && i ? at + .4 + d * Math.pow(i / n, .8) : at; const k = eo5(seg(t, a, a + .3)); const first = i === 0;
      return <div key={i} style={P((i % cols) * (s + g), Math.floor(i / cols) * (s + g), {width: s, height: s, borderRadius: s * .14, background: first ? NV.text : NV.green, opacity: first ? k : k * (.45 + .55 * rnd(i)), transform: `scale(${k})`})}/>; })}
    {e.tag && t >= at && <div style={P(-6, -54, fadeIn(t, at + .2))}><Mono s={24} c={NV.sub}>{e.tag}</Mono></div>}
  </div></F>; };

// Primal Graphics: the name takes its letters from two founders and none from the third
const Primal = ({t, c, e = {}}) => { const a = A(c, 'primal'), p = A(c, 'pr'), m = A(c, 'mal'), n = A(c, 'no'); const S = 190;
  const under = (on, x, w) => <div style={P(x, 478, {width: w * eo5(seg(t, on, on + .4)), height: 8, borderRadius: 4, background: NV.green})}/>;
  return <F><div style={P(170, 250, fadeUp(t, a, .5, 40))}><T s={S} w={850} st={108}><span style={{color: t >= p ? NV.green : NV.text}}>Pri</span><span style={{color: t >= m ? NV.green : NV.text}}>mal</span><span style={{color: NV.dim}}> Graphics</span></T></div>
    {under(p, 176, 270)}{under(m, 468, 330)}
    {t >= p && <div style={P(176, 500, fadeUp(t, p, .4, -24))}><div style={{width: 4, height: 60, background: NV.green, marginLeft: 40}}/><T s={76} w={750}><span style={{color: NV.green}}>Pri</span>em</T></div>}
    {t >= m && <div style={P(468, 500, fadeUp(t, m, .4, -24))}><div style={{width: 4, height: 190, background: NV.green, marginLeft: 40}}/><T s={76} w={750}><span style={{color: NV.green}}>Mal</span>achowsky</T></div>}
    {e.stamp !== false && t >= n && <div style={P(1240, 610, {...fadeUp(t, n, .4, 20), transform: `rotate(-3deg) scale(${lerp(1.25, 1, eo5(seg(t, n, n + .35)))})`})}><div style={{border: `4px dashed ${NV.red}`, borderRadius: 14, padding: '6px 40px 12px'}}><T s={84} w={800} c={NV.red}>Huang ?</T></div></div>}
  </F>; };

// Nvidia, from invidia: the same word with one letter in front
const Invidia = ({t, c, e}) => { const a = A(c, 'settle'), i = A(c, 'inv'), v = A(c, 'envy'); const S = 168, x = e.x ?? 1010, k = eo5(seg(t, i, i + .5));
  return <F><div style={P(x, 250, fadeUp(t, a, .5, 30))}><T s={S} w={850} st={108}><span style={{opacity: 0}}>I</span>NVIDIA</T></div>
    {t >= i && <div style={P(x, 250 + 190 * k, {opacity: k})}><T s={S} w={850} st={108} c={'#4a5046'}><span style={{color: NV.green}}>I</span>NVIDIA</T></div>}
    {t >= v && <div style={P(x + 8, 660, fadeUp(t, v, .4))}><T s={38} c={NV.dim} it>invidia · Latin</T><T s={120} w={800} c={NV.green} style={{marginTop: 2}}>envy</T></div>}
  </F>; };

// ---------- chapter 2
// Sega's five million goes across; years later it comes back as fifteen
const Lifeline = ({t, c, e}) => { const a = A(c, e.go), b = A(c, e.back), l = A(c, e.land); const x0 = e.x0 ?? 700, x1 = e.x1 ?? 1380, y = e.y ?? 470;
  const k1 = eio(seg(t, a, a + 1.2)), k2 = eio(seg(t, b, b + 1.3)); const x = t < b ? lerp(x0, x1, k1) : lerp(x1, x0, k2); const v = Math.round(cnt(t, l, .9, 5, 15)); const big = t >= b ? lerp(1, 1.35, k2) : 1;
  return <F><div style={P(x0, y + 62, {width: x1 - x0, height: 4, background: NV.line})}/>
    <div style={P(x0, y + 62, {width: (t < b ? k1 : 1 - k2) * (x1 - x0), height: 4, background: NV.green})}/>
    <div style={P(x1 + 150, y + 10, fadeIn(t, .2))}><T s={100} w={850} st={108}>Nvidia</T></div>
    {t >= a - .15 && <div style={P(x - 120, y - 2, {width: 240, height: 132, borderRadius: 66, background: t >= b ? NV.text : NV.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${big * eo5(seg(t, a - .15, a + .2))})`, boxShadow: '0 24px 70px rgba(0,0,0,.65)'})}><T s={72} w={850} c={INK}>${v}M</T></div>}
    <div style={P(x0 - 20, y + 190, {width: x1 - x0 + 40, textAlign: 'center'})}><T s={40} c={NV.sub} style={fadeIn(t, t >= b ? b + .2 : a + .3)}>{t >= b ? 'Sega later sells the stake' : t >= a ? 'Sega invests anyway' : ''}</T></div>
  </F>; };

// about a million units in four months: a hundred crates, four pages off the calendar
const Crates = ({t, c, e}) => { const a = A(c, e.at), m4 = A(c, e.months), x = e.x ?? 900, y = e.y ?? 250, s = 46, g = 10, d = e.d || 1.0;
  return <F><div style={P(x, y, {width: 10 * (s + g)})}>{Array.from({length: 100}, (_, i) => { const k = eo5(seg(t, a + d * i / 100, a + d * i / 100 + .25));
      return <div key={i} style={P((i % 10) * (s + g), (9 - Math.floor(i / 10)) * (s + g), {width: s, height: s, borderRadius: 5, background: hexA(NV.green, .3), border: `2px solid ${NV.green}`, boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * -40}px)`})}><div style={P(s / 2 - 2, 0, {width: 2, height: s - 4, background: hexA(NV.green, .55)})}/></div>; })}</div>
    {[0, 1, 2, 3].map(i => { const on = m4 + i * .22; const k = eo5(seg(t, on, on + .3)); return t >= on && <div key={i} style={P(x + 640 + i * 86, y + 400, {width: 72, height: 84, borderRadius: 8, background: NV.paper, overflow: 'hidden', opacity: k, transform: `rotate(${(i - 1.5) * 3}deg) translateY(${(1 - k) * 30}px)`, boxShadow: '0 10px 30px rgba(0,0,0,.5)'})}><div style={{height: 20, background: NV.red}}/><T s={44} w={850} c={INK} style={{textAlign: 'center', lineHeight: '62px'}}>{i + 1}</T></div>; })}
    {t >= m4 && <div style={P(x + 644, y + 500, fadeIn(t, m4 + .5))}><T s={40} c={NV.sub}>months</T></div>}
  </F>; };

// the same sentence while the years roll by behind it
const Years = ({t, c, e}) => { const a = A(c, e.at), d = e.d || 3; const y = Math.round(cnt(t, a, d, e.from, e.to)); if (t < a) return null;
  return <F><div style={P(e.x ?? 700, e.y ?? 560, fadeIn(t, a, .5))}><T s={e.s || 420} w={900} st={112} c={'#161a15'} style={{fontVariantNumeric: 'tabular-nums', WebkitTextStroke: `2px ${'#2c332a'}`}}>{y}</T></div></F>; };

// G, P, U: each letter opens into its word
const Acronym = ({t, c, e}) => { const a = A(c, e.at), o = A(c, e.open); const W = e.words; const s = e.s || 150;
  return <F><div style={P(e.x ?? 1130, e.y ?? 430)}>{W.map((w, i) => { const k = eo5(seg(t, a + i * .16, a + i * .16 + .35)), ko = eo5(seg(t, o + i * .28, o + i * .28 + .45));
    return <div key={i} style={{display: 'flex', alignItems: 'baseline', height: s * 1.02, opacity: k, transform: `translateX(${(1 - k) * 40}px)`}}><T s={s} w={900} st={112} c={NV.green}>{w[0]}</T><div style={{overflow: 'hidden', width: ko * (e.ww || 560), opacity: ko}}><T s={s * .58} w={650} c={NV.text} style={{whiteSpace: 'nowrap', marginLeft: 3}}>{w.slice(1)}</T></div></div>; })}</div></F>; };

// a green frame closes around what is being bought
const Frame = ({t, c, e}) => { const a = A(c, e.at), k = eio(seg(t, a, a + (e.d || 1.1))); const {x, y, w, h} = e; const per = 2 * (w + h);
  return <F><svg width={1920} height={1080} style={P(0, 0)}><rect x={x} y={y} width={w} height={h} rx={18} fill="none" stroke={NV.green} strokeWidth={7} strokeDasharray={`${per * k} ${per}`}/></svg>
    {e.tab && k >= 1 && <div style={P(x + 30, y - 30, fadeUp(t, a + (e.d || 1.1), .35, 14))}><div style={{background: NV.green, borderRadius: 8, padding: '6px 20px'}}><T s={34} w={800} c={INK}>{e.tab}</T></div></div>}</F>; };

// ---------- chapter 3
// one lane is open, for graphics; everything else stops at a wall
const Lanes = ({t, c, e}) => { const a = A(c, e.at), b = A(c, e.block), x = e.x ?? 1010, y = e.y ?? 250, w = e.w ?? 780;
  return <F>{[0, 1, 2, 3].map(i => { const ok = i === 0, on = ok ? a : b + (i - 1) * .18; if (t < on) return null; const k = eo5(seg(t, on, on + .5)); const yy = y + i * 150, len = ok ? w : w * .56;
    return <div key={i} style={P(x, yy, {opacity: k})}><T s={ok ? 60 : 40} w={ok ? 800 : 500} c={ok ? NV.green : NV.sub}>{ok ? e.ok : e.no}</T>
      <div style={P(0, ok ? 84 : 60, {width: len * k, height: ok ? 14 : 8, borderRadius: 7, background: ok ? hexA(NV.green, .25) : '#2a2f29', overflow: 'hidden'})}>
        {Array.from({length: 7}, (_, j) => { const u = (t * (ok ? .5 : .3) + j / 7) % 1; return <div key={j} style={P(u * len - 30, 0, {width: 60, height: 14, background: ok ? NV.green : '#565c52', opacity: ok ? 1 : 1 - seg(u, .7, 1)})}/>; })}</div>
      {!ok && <div style={P(len + 6, 24, {width: 12, height: 80, borderRadius: 4, background: NV.red, transform: `scaleY(${k})`})}/>}
      {ok && <div style={P(w + 12, 64, {width: 0, height: 0, borderTop: '27px solid transparent', borderBottom: '27px solid transparent', borderLeft: `36px solid ${NV.green}`})}/>}</div>; })}</F>; };

const FONT5 = {C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'], U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001']};
// the word, spelled out of cores switching on
const Dots = ({t, c, e}) => { const a = A(c, e.at), s = e.size || 34, g = e.gap || 10; let col0 = 0; const out = [];
  e.word.split('').forEach(ch => { FONT5[ch].forEach((row, r) => row.split('').forEach((b, cc) => { const i = out.length, on = b === '1', ta = a + (col0 + cc) * .03 + rnd(i) * .2, k = eo5(seg(t, ta, ta + .3));
      out.push(<div key={i} style={P((col0 + cc) * (s + g), r * (s + g), {width: s, height: s, borderRadius: s * .2, background: on && k > 0 ? NV.green : '#1a1e19', opacity: on && k > 0 ? .3 + .7 * k : 1})}/>); })); col0 += 6; });
  return <F><div style={P(e.x ?? 140, e.y ?? 380, fadeIn(t, a - .7, .4))}>{out}</div></F>; };

// a tray of chips; some of them go bad
const Chips = ({t, c, e}) => { const a = A(c, e.at), f = A(c, e.fail), cols = e.cols || 12, n = e.n || 48, s = 56, g = 14; const bad = new Set(e.bad || []);
  return <F><div style={P(e.x ?? 900, e.y ?? 540)}>{Array.from({length: n}, (_, i) => { const k = eo5(seg(t, a + i * .012, a + i * .012 + .3)); const b = bad.has(i), kb = b ? seg(t, f + rnd(i) * .9, f + rnd(i) * .9 + .25) : 0; const blink = b && kb >= 1 ? .65 + .35 * Math.sin(t * 9 + i) : 1;
    return <div key={i} style={P((i % cols) * (s + g), Math.floor(i / cols) * (s + g), {width: s, height: s, borderRadius: 8, background: kb > 0 ? hexA(NV.red, .25 + .5 * kb * blink) : '#161a15', border: `2px solid ${kb > 0 ? NV.red : '#3a4138'}`, boxSizing: 'border-box', opacity: k})}><div style={P(14, 14, {width: s - 32, height: s - 32, borderRadius: 3, background: kb > 0 ? NV.red : '#2c332a', opacity: kb > 0 ? blink : 1})}/></div>; })}</div></F>; };

// years along a line; the total adds up as the line fills
const Span = ({t, c, e}) => { const a = A(c, e.at), d = e.d || 2, k = eo(seg(t, a, a + d)); const x = e.x ?? 200, y = e.y ?? 640, w = e.w ?? 1520, n = e.to - e.from + 1; if (t < a - .5) return null;
  return <F style={fadeIn(t, a - .5, .4)}><div style={P(x, y, {width: w, height: 26, borderRadius: 13, background: '#1a1e19'})}/><div style={P(x, y, {width: w * k, height: 26, borderRadius: 13, background: NV.green})}/>
    {Array.from({length: n}, (_, i) => { const xx = x + w * (i + .5) / n, on = k >= (i + .5) / n; return <div key={i} style={P(xx - 50, y + 44, {width: 100, textAlign: 'center'})}><Mono s={26} c={on ? NV.text : NV.dim} w={on ? 700 : 400}>{e.from + i}</Mono></div>; })}</F>; };

// ten years, one block at a time
const Ticks = ({t, c, e}) => { const a = A(c, e.at), n = e.n || 10, d = e.d || 2.4, s = e.size || 64, g = e.gap || 18;
  return <F><div style={P(e.x ?? 300, e.y ?? 760, {display: 'flex', gap: g})}>{Array.from({length: n}, (_, i) => { const k = eo5(seg(t, a + d * i / n, a + d * i / n + .3)); return <div key={i} style={{width: s, height: s, borderRadius: 10, border: `3px solid ${k > 0 ? NV.green : NV.line}`, background: hexA(NV.green, .85 * k), boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mono s={s * .4} w={700} c={k > .5 ? INK : NV.dim}>{i + 1}</Mono></div>; })}</div></F>; };

// ---------- chapter 4
// the same chip twice: two cards, each with its price
const Pair = ({t, c, e}) => { const a = A(c, e.at), p = A(c, e.price); const w = e.w || 700, h = e.h || 460;
  return <F>{[0, 1].map(i => { const on = a + i * .35, k = eo5(seg(t, on, on + .5)); if (t < on) return null; const x = (e.x ?? 180) + i * (w + 80), y = e.y ?? 150;
    return <div key={i} style={P(x, y, {opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 50}px) rotate(${(i ? 1 : -1) * 1.2}deg)`})}>
      <div style={{width: w, height: h, borderRadius: 14, overflow: 'hidden', boxShadow: '0 50px 120px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.14)'}}><Img src={face(e.src)} style={{width: w, height: h, objectFit: 'cover'}}/></div>
      <div style={P(26, 22, {background: NV.green, borderRadius: 10, padding: '2px 22px'})}><T s={64} w={900} c={INK}>{i + 1}</T></div>
      {t >= p + i * .25 && <div style={P(w - 250, h - 46, {opacity: eo5(seg(t, p + i * .25, p + i * .25 + .3)), transform: `rotate(${i ? -4 : 5}deg)`})}><div style={{background: NV.paper, borderRadius: 10, padding: '6px 26px', boxShadow: '0 14px 40px rgba(0,0,0,.6)'}}><T s={70} w={850} c={INK}>{e.tag}</T></div></div>}</div>; })}</F>; };

// every lab that follows needs the same two things
const Hub = ({t, c, e}) => { const a = A(c, e.at), A1 = A(c, e.one), A2 = A(c, e.two); const n = e.n || 9; const tx = e.tx ?? 1010, ty = [e.y1 ?? 330, e.y2 ?? 640];
  const labs = Array.from({length: n}, (_, i) => [200 + (i % 3) * 190 + rnd(i) * 60, 260 + Math.floor(i / 3) * 220 + rnd(i + 9) * 70]);
  return <F><svg width={1920} height={1080} style={P(0, 0)}>{labs.map(([x, y], i) => [A1, A2].map((on, j) => { const k = eo(seg(t, on + i * .07, on + i * .07 + .6)); return k > 0 && <line key={i + '-' + j} x1={x + 26} y1={y + 26} x2={lerp(x + 26, tx, k)} y2={lerp(y + 26, ty[j] + 50, k)} stroke={NV.green} strokeWidth={2.5} opacity={.55}/>; }))}</svg>
    {labs.map(([x, y], i) => { const k = eo5(seg(t, a + i * .1, a + i * .1 + .35)); return <div key={i} style={P(x, y, {width: 52, height: 52, borderRadius: 26, background: '#1a1e19', border: `3px solid ${NV.sub}`, boxSizing: 'border-box', transform: `scale(${k})`})}/>; })}
    {[[A1, e.l1], [A2, e.l2]].map(([on, l], j) => t >= on && <div key={j} style={P(tx, ty[j], {opacity: eo5(seg(t, on, on + .4))})}><div style={{background: NV.green, borderRadius: 14, padding: '14px 40px', minWidth: 380, boxSizing: 'border-box'}}><T s={64} w={850} c={INK}>{l}</T></div></div>)}
    {t >= a && <div style={P(196, 160, fadeIn(t, a))}><T s={40} c={NV.sub}>{e.lab}</T></div>}</F>; };

// chips wired together until they are one machine
const Wire = ({t, c, e}) => { const a = A(c, e.at), w0 = A(c, e.wire); const cols = e.cols || 12, rows = e.rows || 4, s = 46, g = 30, W = cols * (s + g) - g, H = rows * (s + g) - g; const kb = eo5(seg(t, w0 + 1.3, w0 + 1.8));
  return <F><div style={P(e.x ?? 160, e.y ?? 610)}>
    <svg width={W} height={H} style={P(0, 0, {overflow: 'visible'})}>{Array.from({length: rows}, (_, r) => { const k = eo(seg(t, w0 + r * .12, w0 + r * .12 + .7)); return <line key={'h' + r} x1={s / 2} y1={r * (s + g) + s / 2} x2={s / 2 + (W - s) * k} y2={r * (s + g) + s / 2} stroke={NV.green} strokeWidth={4}/>; })}
      {Array.from({length: cols}, (_, q) => { const k = eo(seg(t, w0 + .5 + q * .04, w0 + .5 + q * .04 + .6)); return <line key={'v' + q} x1={q * (s + g) + s / 2} y1={s / 2} x2={q * (s + g) + s / 2} y2={s / 2 + (H - s) * k} stroke={NV.green} strokeWidth={4}/>; })}
      <rect x={-22} y={-22} width={W + 44} height={H + 44} rx={20} fill="none" stroke={NV.text} strokeWidth={4} opacity={kb}/></svg>
    {Array.from({length: cols * rows}, (_, i) => { const k = eo5(seg(t, a + i * .015, a + i * .015 + .3)); return <div key={i} style={P((i % cols) * (s + g), Math.floor(i / cols) * (s + g), {width: s, height: s, borderRadius: 7, background: '#141813', border: `2px solid ${NV.green}`, boxSizing: 'border-box', opacity: k})}/>; })}
    {e.tab && kb > 0 && <div style={P(0, H + 40, {opacity: kb, whiteSpace: 'nowrap'})}><T s={40} c={NV.sub}>{e.tab}</T></div>}</div></F>; };

// ---------- chapter 5
// a shop shelf of gaming cards, cleared out card by card
const Shelf = ({t, c, e}) => { const a = A(c, e.at), b = A(c, e.buy); const cols = 5, w = 124, h = 150, g = 18; const x = e.x ?? 1130, y = e.y ?? 380;
  return <F><div style={P(x, y, fadeIn(t, a, .4))}>{[0, 1, 2].map(r => <div key={r} style={P(-16, r * (h + g + 14) + h + 4, {width: cols * (w + g) + 14, height: 8, borderRadius: 4, background: '#30362e'})}/>)}
    {Array.from({length: 15}, (_, i) => { const gone = b + .25 + rnd(i * 3 + 1) * 2.2, k = eo(seg(t, gone, gone + .35));
      return <div key={i} style={P((i % cols) * (w + g), Math.floor(i / cols) * (h + g + 14))}>
        <div style={{width: w, height: h, borderRadius: 10, border: '2px dashed #3a4138', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k}}>{e.sold !== false && <Mono s={19} c={NV.red} w={700}>SOLD</Mono>}</div>
        <div style={P(0, 0, {width: w, height: h, borderRadius: 10, background: '#161a15', border: `2px solid ${NV.green}`, boxSizing: 'border-box', opacity: 1 - k, transform: `translateY(${-k * 60}px) scale(${1 - .2 * k})`})}>
          <div style={P(w / 2 - 34, 22, {width: 68, height: 68, borderRadius: 34, border: `3px solid ${NV.green}`, boxSizing: 'border-box'})}><div style={P(24, 24, {width: 14, height: 14, borderRadius: 7, background: NV.green})}/></div>
          <div style={P(18, h - 40, {width: w - 36, height: 6, background: hexA(NV.green, .5)})}/><div style={P(18, h - 26, {width: w - 60, height: 6, background: hexA(NV.green, .3)})}/></div></div>; })}</div></F>; };

// five hundred companies; one of them drops to the very last place
const Last = ({t, c, e}) => { const a = A(c, e.at), d0 = A(c, e.drop); const cols = 25, n = 500, s = 14, g = 6, x = e.x ?? 1280, y = e.y ?? 430; const k = eio(seg(t, d0, d0 + 1.4));
  const pos = i => [(i % cols) * (s + g), Math.floor(i / cols) * (s + g)]; const [fx, fy] = pos(137), [tx2, ty2] = pos(n - 1);
  return <F><div style={P(x, y, fadeIn(t, a, .5))}>{Array.from({length: n - 1}, (_, i) => { const [px, py] = pos(i); return <div key={i} style={P(px, py, {width: s, height: s, borderRadius: 3, background: '#2b312a'})}/>; })}
    <div style={P(lerp(fx, tx2, k) - 5, lerp(fy, ty2, k) - 5, {width: s + 10, height: s + 10, borderRadius: 5, background: k > .5 ? NV.red : NV.green})}/>
    {k >= 1 && <div style={P(tx2 - 150, ty2 + 34, {...fadeIn(t, d0 + 1.4), whiteSpace: 'nowrap', width: 170, textAlign: 'right'})}><Mono s={24} c={NV.red} w={700}>last of 500</Mono></div>}</div></F>; };

// two purchases side by side: the earlier one, and this one
const Tower = ({t, c, e}) => { const x = e.x ?? 200, base = e.base ?? 930, H = e.h ?? 430, bw = e.bw ?? 200;
  return <F><div style={P(x - 30, base, {width: e.items.length * (bw + 110) - 50, height: 4, background: NV.line})}/>
    {e.items.map((it, i) => { const a = A(c, it.at), k = eo(seg(t, a, a + (it.d || 1))); const hh = H * it.v / e.max * k; if (t < a) return null;
      return <div key={i} style={P(x + i * (bw + 110), base - hh, {width: bw})}><div style={{width: bw, height: hh, borderRadius: '10px 10px 0 0', background: it.dim ? '#3a4138' : NV.green}}/>
        <div style={P(-40, -76, {width: bw + 80, textAlign: 'center', whiteSpace: 'nowrap'})}><T s={56} w={800} c={it.dim ? NV.sub : NV.text}>{it.val}</T></div>
        <div style={P(-40, hh + 14, {width: bw + 80, textAlign: 'center'})}><T s={30} c={NV.sub}>{it.label}</T></div></div>; })}</F>; };

// no entry: the route is closed
const Block = ({t, c, e}) => { const a = A(c, e.at), k = eo5(seg(t, a, a + .4)); if (t < a) return null; const r = e.r || 62;
  return <F><div style={P(e.x - r, e.y - r, {width: 2 * r, height: 2 * r, borderRadius: r, background: NV.red, transform: `scale(${lerp(1.6, 1, k)})`, opacity: k, boxShadow: '0 16px 50px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center'})}><div style={{width: r * 1.2, height: r * .3, borderRadius: 4, background: NV.paper}}/></div>
    {e.label && <div style={P(e.x - 400, e.y + r + 18, {width: 800, textAlign: 'center', ...fadeIn(t, a + .3)})}><T s={38} w={650} style={{display: 'inline-block', background: 'rgba(6,7,6,.8)', padding: '2px 16px', borderRadius: 8}}>{e.label}</T></div>}</F>; };

// the value at its peak, and what is left of it
const Drop = ({t, c, e}) => { const a = A(c, e.at), d0 = A(c, e.drop), k = eio(seg(t, d0, d0 + 1.2)); const x = e.x ?? 240, base = e.base ?? 900, H = e.h ?? 620, w = e.w ?? 260; const left = lerp(1, e.to, k); if (t < a) return null;
  return <F style={fadeIn(t, a, .4)}><div style={P(x, base - H, {width: w, height: H, borderRadius: 12, border: '3px dashed #3a4138', boxSizing: 'border-box'})}/>
    <div style={P(x, base - H * left, {width: w, height: H * left, borderRadius: 12, background: NV.green, overflow: 'hidden'})}><div style={{width: w, height: H, background: NV.red, opacity: k * .9}}/></div>
    <div style={P(x - 40, base - H / 2, {width: w + 80, height: 0, borderTop: `3px dashed ${NV.sub}`})}/><div style={P(x + w + 54, base - H / 2 - 20)}><Mono s={26} c={NV.sub}>half</Mono></div>
    <div style={P(x, base - H - 48, {width: w, textAlign: 'center'})}><Mono s={26} c={NV.dim}>the peak</Mono></div></F>; };

// ---------- chapter 6
// this quarter, then the forecast: more than half again, in ninety days
const Step = ({t, c, e}) => { const a = A(c, e.at), b = A(c, e.next), d9 = A(c, e.days); const x = e.x ?? 200, base = e.base ?? 880, H = e.h ?? 400, bw = 230; const r = e.v1 / e.v2, k1 = eo(seg(t, a, a + .7)), k2 = eo(seg(t, b, b + 1.0)); const h1 = H * r * k1, h2 = H * (r + (1 - r) * k2);
  return <F>{t >= a && <div style={P(x, base - h1, {width: bw, height: h1, borderRadius: '10px 10px 0 0', background: '#3a4138'})}><div style={P(0, -62, {width: bw, textAlign: 'center'})}><T s={46} w={750} c={NV.sub}>{e.l1}</T></div></div>}
    {t >= b && <div style={P(x + bw + 70, base - h2, {width: bw, height: h2, borderRadius: '10px 10px 0 0', background: NV.green, opacity: clamp(k2 * 3)})}/>}
    <div style={P(x - 30, base, {width: 2 * bw + 130, height: 4, background: NV.line})}/>
    {t >= a && <div style={P(x, base + 16, {width: bw, textAlign: 'center', ...fadeIn(t, a)})}><T s={28} c={NV.dim}>{e.c1}</T></div>}{t >= b && <div style={P(x + bw + 70, base + 16, {width: bw, textAlign: 'center', ...fadeIn(t, b)})}><T s={28} c={NV.sub}>{e.c2}</T></div>}
    {t >= d9 && <div style={P(x + 2 * bw + 150, base - 44, {width: 640, display: 'flex', gap: 3})}>{Array.from({length: 90}, (_, i) => <div key={i} style={{width: 4, height: 38, borderRadius: 2, flexShrink: 0, background: t >= d9 + i * .012 ? NV.green : '#2b312a'}}/>)}</div>}</F>; };

// the company's value as a track to a trillion: one day's jump, then the line
const Odo = ({t, c, e}) => { const a = A(c, e.at), j = A(c, e.jump), f = A(c, e.fin); const x = e.x ?? 160, y = e.y ?? 700, w = e.w ?? 1600, T0 = e.t0, J = e.j; const kj = eo(seg(t, j, j + 1.0)), kf = eo(seg(t, f, f + .8)); const v = T0 + J * kj + (1000 - T0 - J) * kf; if (t < a) return null;
  return <F style={fadeIn(t, a, .4)}><div style={P(x, y, {width: w, height: 54, borderRadius: 27, background: '#1a1e19'})}/>
    <div style={P(x, y, {width: w * T0 / 1000, height: 54, borderRadius: '27px 0 0 27px', background: '#4b5a2a'})}/>
    <div style={P(x + w * T0 / 1000, y, {width: w * (v - T0) / 1000, height: 54, background: NV.green, borderRadius: v >= 999 ? '0 27px 27px 0' : 0})}/>
    {kj > 0 && <div style={P(x + w * (T0 + J / 2) / 1000 - 300, y - 74, {width: 600, textAlign: 'center', whiteSpace: 'nowrap', opacity: kj})}><T s={44} w={800} c={NV.green}>{e.jl}</T></div>}
    <div style={P(x + w - 4, y - 40, {width: 4, height: 134, background: kf >= 1 ? NV.text : NV.dim})}/>
    {[0, 250, 500, 750].map(m => <div key={m} style={P(x + w * m / 1000 - 60, y + 70, {width: 120, textAlign: 'center'})}><Mono s={22} c={NV.dim}>{m ? `$${m}B` : '$0'}</Mono></div>)}</F>; };

// the share price as two columns, the profit as blocks: one, then six
const Mult = ({t, c, e}) => { const a = A(c, e.at), u = A(c, e.up), s6 = A(c, e.six); const base = 900, x = e.x ?? 190, x2 = e.x2 ?? 1180; const k = eo(seg(t, u, u + 1.2)); const H = 560, r = 1 / (1 + e.pct / 100);
  return <F>{t >= a && <div style={fadeIn(t, a)}><div style={P(x, base - H * r, {width: 150, height: H * r, borderRadius: '8px 8px 0 0', background: '#3a4138'})}/>
      <div style={P(x + 200, base - H * lerp(r, 1, k), {width: 150, height: H * lerp(r, 1, k), borderRadius: '8px 8px 0 0', background: NV.green, opacity: seg(t, u - .2, u)})}/>
      <div style={P(x - 20, base, {width: 400, height: 4, background: NV.line})}/><div style={P(x - 25, base + 14, {width: 200, textAlign: 'center'})}><Mono s={22} c={NV.dim}>{e.y0}</Mono></div><div style={P(x + 175, base + 14, {width: 200, textAlign: 'center', opacity: seg(t, u - .2, u)})}><Mono s={22} c={NV.sub}>{e.y1}</Mono></div></div>}
    {t >= s6 - .8 && <div style={P(x2, base - 6 * 84, fadeIn(t, s6 - .8))}>
      <div style={P(0, 5 * 84, {width: 170, height: 76, borderRadius: 8, background: '#3a4138'})}/>
      {Array.from({length: 6}, (_, i) => { const on = s6 - .3 + i * .13, kk = eo5(seg(t, on, on + .3)); return <div key={i} style={P(230, (5 - i) * 84, {width: 170, height: 76, borderRadius: 8, background: NV.green, opacity: kk, transform: `translateY(${(1 - kk) * -30}px)`})}/>; })}
      <div style={P(-20, 6 * 84, {width: 440, height: 4, background: NV.line})}/><div style={P(-15, 6 * 84 + 14, {width: 200, textAlign: 'center'})}><Mono s={22} c={NV.dim}>{e.p0}</Mono></div><div style={P(215, 6 * 84 + 14, {width: 200, textAlign: 'center'})}><Mono s={22} c={NV.sub}>{e.p1}</Mono></div></div>}</F>; };

// two years of revenue; inside the second, the part that was profit
const FyBars = ({t, c, e}) => { const a1 = A(c, e.a1), a2 = A(c, e.a2), ap = A(c, e.ap); const x = e.x ?? 180, y = e.y ?? 560, W = e.w ?? 1500, rh = 96; const k1 = eo(seg(t, a1, a1 + 1)), k2 = eo(seg(t, a2, a2 + 1.1)), kp = eo(seg(t, ap, ap + .9));
  const row = (i, k, v, col, lab, val) => <div style={P(x, y + i * (rh + 70))}><div style={P(0, -40, {whiteSpace: 'nowrap'})}><Mono s={26} c={NV.sub}>{lab}</Mono></div><div style={{width: W * v / e.max * k, height: rh, borderRadius: 10, background: col}}/><div style={P(W * v / e.max * k + 22, 12, {whiteSpace: 'nowrap'})}><T s={60} w={800}>{val}</T></div></div>;
  return <F>{t >= a1 && row(0, k1, e.v1, '#4b5a2a', e.l1, e.s1)}{t >= a2 && row(1, k2, e.v2, NV.green, e.l2, e.s2)}
    {t >= ap && <div style={P(x, y + rh + 70, {width: W * e.vp / e.max * kp, height: rh, borderRadius: 10, background: NV.text, overflow: 'hidden'})}><div style={{padding: '18px 30px', whiteSpace: 'nowrap'}}><T s={48} w={850} c={INK}>{e.lp}</T></div></div>}</F>; };

// ---------- chapter 7: one web of deals that grows from scene to scene
const WEB = {nv: [960, 760], openai: [400, 620], anthropic: [1520, 620], intel: [330, 930], xai: [760, 985], coreweave: [1180, 985], nebius: [1600, 930]};
const Web = ({t, c, e}) => { const cv = (a, b, bend) => { const [x0, y0] = WEB[a], [x1, y1] = WEB[b]; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bend; return [`M${x0},${y0} Q${mx},${my} ${x1},${y1}`, u => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1]]; };
  return <F><svg width={1920} height={1080} style={P(0, 0)}>{e.links.map((l, i) => { const on = A(c, l.at); if (t < on) return null; const k = eo(seg(t, on, on + .8)); const [d, at2] = cv(l.a, l.b, l.bend || 0); const col = l.back ? NV.text : NV.green;
      return <g key={i} opacity={l.old ? .32 : 1}><path d={d} fill="none" stroke={col} strokeWidth={l.old ? 3 : 5} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`}/>
        {k >= 1 && !l.old && [0, 1, 2].map(q => { const u = ((t - on) * .35 + q / 3) % 1; const [px, py] = at2(u); return <rect key={q} x={px - 8} y={py - 8} width={16} height={16} fill={col} stroke="#060706" strokeWidth={2} opacity={Math.min(1, Math.sin(u * Math.PI) * 3)}/>; })}</g>; })}</svg>
    {e.links.map((l, i) => { if (!l.label || l.old) return null; const on = A(c, l.at); if (t < on + .5) return null; const [, at2] = cv(l.a, l.b, l.bend || 0); const [px, py] = at2(.5);
      return <div key={i} style={P(px - 260 + (l.lx || 0), py + (l.ly ?? -62), {width: 520, textAlign: 'center', ...fadeIn(t, on + .5)})}><T s={l.s || 36} w={700} c={l.back ? NV.text : NV.green} style={{display: 'inline-block', background: 'rgba(6,7,6,.85)', padding: '2px 14px', borderRadius: 8, whiteSpace: 'nowrap'}}>{l.label}</T></div>; })}
    {e.nodes.map((n, i) => { const on = A(c, n.at); if (t < on) return null; const k = eo5(seg(t, on, on + .4)); const [x, y] = WEB[n.id]; const h = n.h || 84;
      return <div key={i} style={P(x - 300, y - h / 2, {width: 600, display: 'flex', justifyContent: 'center', transform: `scale(${lerp(.7, 1, k)})`, opacity: k})}><Logo name={n.logo} h={h}/></div>; })}</F>; };

// orders stacking up, slip on slip, in two piles
const Slips = ({t, c, e}) => { const a = A(c, e.at), n = e.n || 12; const x = e.x ?? 700, y = e.y ?? 820;
  return <F>{[0, 1].map(p => Array.from({length: n}, (_, i) => { const on = a + (i * 2 + p) * .07, k = eo5(seg(t, on, on + .3)); if (t < on) return null;
    return <div key={p + '-' + i} style={P(x + p * 330 + rnd(i * 7 + p) * 16, y - i * 26 - (1 - k) * 80, {width: 280, height: 40, borderRadius: 6, background: i % 2 ? '#e9e6d8' : NV.paper, boxShadow: '0 6px 14px rgba(0,0,0,.45)', opacity: k, transform: `rotate(${(rnd(i * 3 + p * 11) - .5) * 5}deg)`})}><div style={P(16, 13, {width: 120, height: 5, background: '#b9b6a8'})}/><div style={P(16, 24, {width: 70, height: 5, background: '#cfccbf'})}/><div style={P(220, 10, {width: 40, height: 20, borderRadius: 4, background: NV.green})}/></div>; }))}</F>; };

// ---------- chapter 8
// sixty people around one problem: everyone in the same room
const Room = ({t, c, e}) => { const a = A(c, e.at), h = A(c, e.hit); const cx = e.cx ?? 1420, cy = e.cy ?? 560, R = e.r ?? 300, n = e.n || 60; if (t < a) return null;
  return <F><svg width={1920} height={1080} style={P(0, 0)}>{Array.from({length: n}, (_, i) => { const an = i / n * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R; const k = eo5(seg(t, a + i * .02, a + i * .02 + .3)), kh = eo(seg(t, h + rnd(i) * .5, h + rnd(i) * .5 + .5));
      return <g key={i}>{kh > 0 && <line x1={x} y1={y} x2={lerp(x, cx, kh * .8)} y2={lerp(y, cy, kh * .8)} stroke={NV.green} strokeWidth={2} opacity={.5}/>}<circle cx={x} cy={y} r={11 * k} fill={kh > 0 ? NV.green : '#4a5146'}/></g>; })}</svg>
    <div style={P(cx - 74, cy - 74, {width: 148, height: 148, borderRadius: 74, background: NV.panel2, border: `4px solid ${t >= h ? NV.red : NV.line}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...fadeIn(t, a)})}><T s={30} w={700} c={t >= h ? NV.text : NV.dim} style={{textAlign: 'center', lineHeight: 1.05}}>{e.mid}</T></div></F>; };

// the layers of an organisation, and a line from the top that goes down through them
const Layers = ({t, c, e}) => { const a = A(c, e.at), r = A(c, e.reach); const x = e.x ?? 170, y = e.y ?? 260, w = e.w ?? 560, n = 5, gap = 112; const k = eo(seg(t, r, r + 1.4)); const L = gap * (n - 1) - 31; if (t < a) return null;
  return <F style={fadeIn(t, a, .4)}>{Array.from({length: n}, (_, i) => { const ww = w * (.24 + .19 * i), cnt = 1 + i * 2, hit = i === 0 || k * L >= gap * i - 62; return <div key={i} style={P(x + (w - ww) / 2, y + i * gap, {width: ww, height: 62, borderRadius: 10, background: i === 0 ? hexA(NV.green, .2) : '#151915', border: `2px solid ${hit ? NV.green : '#343a32'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly'})}>
      {Array.from({length: cnt}, (_, j) => <div key={j} style={{width: 18, height: 18, borderRadius: 9, background: i === 0 ? NV.green : '#4a5146'}}/>)}</div>; })}
    <div style={P(x + w / 2 - 4, y + 62, {width: 8, height: L * k, borderRadius: 4, background: NV.green})}/>
    {k > .02 && <div style={P(x + w / 2 - 15, y + 62 + L * k - 8, {width: 30, height: 30, borderRadius: 15, background: NV.green})}/>}</F>; };

// the family as a tree: the couple, their two children, and a cousin on the other side of the industry
const Circ = ({src, x, y, d = 190, c = NV.green, name, sub, k = 1}) => <div style={P(x - d / 2, y - d / 2, {width: d, opacity: k, transform: `scale(${lerp(.85, 1, k)})`})}><div style={{width: d, height: d, borderRadius: '50%', overflow: 'hidden', border: `4px solid ${c}`, boxSizing: 'border-box'}}><Img src={face(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}}/></div>
  <div style={P(-150, d + 12, {width: d + 300, textAlign: 'center'})}><T s={40} w={750}>{name}</T>{sub && <T s={25} c={NV.dim} style={{marginTop: 2}}>{sub}</T>}</div></div>;
const Tree = ({t, c, e}) => { const w = A(c, 'wife'), kd = A(c, 'kids'), am = A(c, 'amd'), su = A(c, 'su'), co = A(c, 'cousin'); const J = [400, 380], L = [820, 380], S = [1500, 380]; const kl = eo(seg(t, w, w + .5)), kk = eo(seg(t, kd, kd + .7)), kc = eo(seg(t, co - .3, co + .6));
  return <F><svg width={1920} height={1080} style={P(0, 0)}>
      {t >= w && <line x1={J[0] + 100} y1={J[1]} x2={lerp(J[0] + 100, L[0] - 100, kl)} y2={J[1]} stroke={NV.green} strokeWidth={5}/>}
      {kk > 0 && <g><line x1={610} y1={J[1]} x2={610} y2={J[1] + 330 * kk} stroke={NV.green} strokeWidth={5}/>{kk >= 1 && [470, 750].map(x => <line key={x} x1={610} y1={710} x2={lerp(610, x, eo(seg(t, kd + .7, kd + 1.1)))} y2={710} stroke={NV.green} strokeWidth={5}/>)}</g>}
      {kc > 0 && <path d={`M${J[0]},${J[1] - 105} Q${(J[0] + S[0]) / 2},${J[1] - 330} ${S[0]},${S[1] - 105}`} fill="none" stroke={NV.amber} strokeWidth={5} strokeDasharray="14 12" opacity={kc}/>}</svg>
    <Circ src="jensen1_av" x={J[0]} y={J[1]} name="Jensen Huang" k={eo5(seg(t, .1, .5))}/>
    {t >= w && <Circ src={e.lori} x={L[0]} y={L[1]} name="Lori Huang" sub="his lab partner · married 1985" k={eo5(seg(t, w, w + .4))}/>}
    {[470, 750].map((x, i) => { const on = kd + 1.0 + i * .15, k = eo5(seg(t, on, on + .35)); return t >= on && <div key={i} style={P(x - 125, 712, {width: 250, opacity: k, transform: `translateY(${(1 - k) * 20}px)`})}><div style={{border: `2px solid ${NV.green}`, borderRadius: 12, padding: '14px 0', textAlign: 'center', background: '#121512'}}><T s={28} c={NV.sub}>{i ? 'their second child' : 'their first child'}</T><T s={30} w={700} c={NV.green} style={{marginTop: 2}}>works at Nvidia</T></div></div>; })}
    {t >= su && <Circ src={e.su} x={S[0]} y={S[1]} c={NV.amber} name="Lisa Su" sub="chief executive of AMD" k={eo5(seg(t, su, su + .4))}/>}
    {t >= am && <div style={P(S[0] - 300, S[1] + 250, {width: 600, display: 'flex', justifyContent: 'center', ...fadeIn(t, am)})}><Logo name="amd" h={84}/></div>}
    {kc >= 1 && <div style={P((J[0] + S[0]) / 2 - 200, J[1] - 300, {width: 400, textAlign: 'center', ...fadeIn(t, co + .6)})}><T s={56} w={800} c={NV.amber}>his cousin</T></div>}</F>; };

// one island: Taiwan's own outline, from the same map as the rest of the film
const TW = MAP.countries.find(x => x.n === 'Taiwan');
const Island = ({t, c, e}) => { const a = A(c, e.at), k = eo5(seg(t, a, a + .7)); if (t < a) return null; const s = e.s || 560;
  return <F><svg width={s} height={s} viewBox="629.5 499.5 22 22" style={P(e.x ?? 1080, e.y ?? 200, {opacity: k, transform: `scale(${lerp(.9, 1, k)})`})}><path d={TW.d} fill={hexA(NV.green, .3)} stroke={NV.green} strokeWidth={.12}/></svg></F>; };

// ---------- chapter 9
// six factories, going up one by one
const Fabs = ({t, c, e}) => { const a = A(c, e.at), n = e.n || 6; const x = e.x ?? 140, base = e.base ?? 860, w = 96, g = 22, h = 150;
  return <F>{t >= a - .3 && <div style={P(x - 20, base, {width: n * (w + g) + 20, height: 4, background: NV.line})}/>}
    {Array.from({length: n}, (_, i) => { const on = a + i * .2, k = eo(seg(t, on, on + .6)); if (t < on) return null;
      return <div key={i} style={P(x + i * (w + g), base - h * k, {width: w, height: h * k, overflow: 'hidden'})}><div style={{width: w, height: h, position: 'relative'}}>
        <div style={P(0, 40, {width: w, height: h - 40, background: '#1b201a', border: `2px solid ${NV.green}`, boxSizing: 'border-box'})}/>
        <div style={P(0, 0, {width: 0, height: 0, borderLeft: `${w / 2}px solid transparent`, borderRight: `${w / 2}px solid transparent`, borderBottom: `40px solid ${NV.green}`})}/>
        {[0, 1, 2].map(j => <div key={j} style={P(17 + j * 24, 62, {width: 14, height: 22, background: hexA(NV.green, .6)})}/>)}<div style={P(0, h - 40, {width: w, textAlign: 'center'})}><Mono s={22} w={700} c={NV.text}>{i + 1}</Mono></div></div></div>; })}</F>; };

// ---------- chapter 10
// what China used to be worth in a year, next to what the deal brought in
const Sliver = ({t, c, e}) => { const a = A(c, e.at), b = A(c, e.b); const x = e.x ?? 160, y = e.y ?? 640, W = e.w ?? 760; const k = eo(seg(t, a, a + .9)), kb = eo5(seg(t, b, b + .4)); const sw = Math.max(5, W * e.v2 / e.v1);
  return <F>{t >= a && <div style={P(x, y)}><div style={P(0, -40, {whiteSpace: 'nowrap'})}><Mono s={24} c={NV.sub}>{e.l1}</Mono></div><div style={{width: W * k, height: 70, borderRadius: 8, background: '#3a4138'}}/></div>}
    {t >= b && <div style={P(x, y + 150)}><div style={P(0, -40, {whiteSpace: 'nowrap'})}><Mono s={24} c={NV.text}>{e.l2}</Mono></div><div style={{width: sw, height: 70, borderRadius: 2, background: NV.green, transform: `scaleY(${kb})`}}/>
      <div style={P(sw + 18, 14, {whiteSpace: 'nowrap', opacity: kb})}><T s={34} c={NV.sub}>← the whole bar, at the same scale</T></div></div>}</F>; };

// a hundred dollars of sales: the government's share grows from fifteen to twenty-five
const Hundred = ({t, c, e}) => { const a = A(c, e.at), b = A(c, e.b); const s = e.size || 38, g = 7, x = e.x ?? 150, y = e.y ?? 560; if (t < a) return null;
  return <F style={fadeIn(t, a, .4)}><div style={P(x, y)}>{Array.from({length: 100}, (_, i) => { const first = i < e.n1, second = i >= e.n1 && i < e.n2; const k = second ? eo5(seg(t, b + (i - e.n1) * .07, b + (i - e.n1) * .07 + .3)) : 0;
    return <div key={i} style={P((i % 20) * (s + g), Math.floor(i / 20) * (s + g), {width: s, height: s, borderRadius: 6, background: first ? '#5d6f33' : k > 0 ? NV.green : '#1b1f1a', transform: second && k > 0 ? `scale(${lerp(.6, 1, k)})` : undefined})}/>; })}</div></F>; };

// ---------- chapter 11
// three titles, struck out one after another
const Titles = ({t, c, e}) => { const a0 = A(c, e.at);
  return <F><div style={P(0, e.y ?? 880, {width: 1920, display: 'flex', justifyContent: 'center', gap: 40})}>{e.items.map((it, i) => { const a = A(c, it.at), k = eo(seg(t, a, a + .35)); const k0 = eo5(seg(t, a0 + i * .1, a0 + i * .1 + .3));
    return <div key={i} style={{position: 'relative', padding: '10px 34px', borderRadius: 12, border: `2px solid ${k > 0 ? NV.red : NV.line}`, background: '#121512', opacity: k0}}><T s={50} w={750} c={k > 0 ? NV.dim : NV.text} style={{whiteSpace: 'nowrap'}}>{it.label}</T>
      <div style={{position: 'absolute', left: 18, top: '50%', width: `calc(${k * 100}% - ${36 * k}px)`, height: 6, borderRadius: 3, background: NV.red}}/></div>; })}</div></F>; };

// the top of the company: one seat changes hands, and another exists for the first time
const Seats = ({t, c, e}) => { const k1 = A(c, e.ceo), k2 = A(c, e.chair), j = A(c, e.name2); const out = eo(seg(t, k1 - .5, k1)), inn = eo5(seg(t, k1, k1 + .5)), kc = eo5(seg(t, k2, k2 + .5)), kj = eo5(seg(t, j, j + .5)); const x = e.x ?? 200, y = e.y ?? 440;
  const box = (xx, title, solid, op, kids) => <div style={P(xx, y, {width: 700, height: 260, borderRadius: 18, border: `3px ${solid ? 'solid' : 'dashed'} ${solid ? NV.green : '#5a6156'}`, background: solid ? '#121512' : 'transparent', boxSizing: 'border-box', padding: '22px 34px', overflow: 'hidden', opacity: op})}><Mono s={24} c={NV.sub} ls={2}>{title}</Mono>{kids}</div>;
  return <F>{box(x, 'CHIEF EXECUTIVE', true, 1, <><div style={P(34, 84, {opacity: 1 - out, transform: `translateX(${-out * 80}px)`})}><T s={66} w={800} c={NV.dim}>{e.n0}</T></div>{t >= k1 && <div style={P(34, 76, {opacity: inn, transform: `translateX(${(1 - inn) * 80}px)`})}><T s={66} w={800}>{e.n1}</T><T s={28} c={NV.sub} style={{marginTop: 4}}>{e.s1}</T></div>}</>)}
    {t >= k2 && box(x + 800, 'CHAIRMAN OF THE BOARD', kj > 0, kc, <>{t < j && <T s={38} c={NV.dim} style={{marginTop: 60}}>{e.none}</T>}{t >= j && <div style={{marginTop: 30, opacity: kj, transform: `translateX(${(1 - kj) * 60}px)`}}><T s={66} w={800}>{e.n2}</T><T s={28} c={NV.sub} style={{marginTop: 4}}>{e.s2}</T></div>}</>)}</F>; };

// the close, the open, and the drop between them
const Gap = ({t, c, e}) => { const a = A(c, e.a), b = A(c, e.b); const x = e.x ?? 760, base = e.base ?? 640, H = e.h ?? 380; const y1 = base - H, y2 = base - H * (e.v2 - e.lo) / (e.v1 - e.lo); const kb = eo(seg(t, b - .3, b + .5)); const yy = lerp(y1, y2, kb);
  return <F>{t >= a && <div style={fadeIn(t, a)}><div style={P(x - 16, y1 - 16, {width: 32, height: 32, borderRadius: 16, background: NV.text})}/><div style={P(x - 560, y1 - 84, {width: 500, textAlign: 'right'})}><T s={150} w={850}>{e.s1}</T></div><div style={P(x - 660, y1 + 104, {width: 600, textAlign: 'right'})}><T s={32} c={NV.sub}>{e.l1}</T></div></div>}
    {t >= b - .3 && <><svg width={1920} height={1080} style={P(0, 0)}><line x1={x} y1={y1} x2={x + 340} y2={yy} stroke={NV.red} strokeWidth={6} strokeDasharray="14 12"/></svg><div style={P(x + 324, yy - 16, {width: 32, height: 32, borderRadius: 16, background: NV.red})}/>
      <div style={P(x + 400, y2 - 84, fadeIn(t, b))}><T s={150} w={850} c={NV.red}>{e.s2}</T></div><div style={P(x + 406, y2 + 104, {whiteSpace: 'nowrap', ...fadeIn(t, b)})}><T s={32} c={NV.sub}>{e.l2}</T></div></>}</F>; };

// blocks of ten billion dollars, falling away
const Crumble = ({t, c, e}) => { const a = A(c, e.at), n = e.n || 41, cols = 10, s = 74, g = 10, x = e.x ?? 140, y = e.y ?? 250;
  return <F><div style={P(x, y)}>{Array.from({length: n}, (_, i) => { const on = a + (n - 1 - i) * .035 + rnd(i) * .2, k = seg(t, on, on + .9);
    return <div key={i} style={P((i % cols) * (s + g), Math.floor(i / cols) * (s + g) + k * k * 520, {width: s, height: s, borderRadius: 8, background: k > 0 ? NV.red : '#3a4138', opacity: 1 - k, transform: `rotate(${k * (rnd(i + 5) - .5) * 80}deg)`})}/>; })}</div></F>; };

// one block for the same quarter a year earlier; now two
const Double = ({t, c, e}) => { const a = A(c, e.at), d = A(c, e.dbl); const x = e.x ?? 180, y = e.y ?? 760, w = 300, h = 150; const k = eo5(seg(t, a, a + .4)), kd = eio(seg(t, d, d + .7)); if (t < a) return null;
  return <F><div style={P(x + (w + 24) * kd, y, {width: w, height: h, borderRadius: 12, background: NV.green, opacity: kd > 0 ? k : 0})}/>
    <div style={P(x, y, {width: w, height: h, borderRadius: 12, background: kd > 0 ? NV.green : '#3a4138', opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center'})}><T s={32} w={600} c={NV.sub} style={{opacity: 1 - kd}}>{e.l0}</T></div>
    {kd >= 1 && <div style={P(x, y + h + 14, {width: 2 * w + 24, textAlign: 'center', ...fadeIn(t, d + .7)})}><T s={34} c={NV.sub}>{e.l1}</T></div>}</F>; };

// gaming revenue, with a part of it that came from miners: how big a part, investors were not told
const Hidden = ({t, c, e}) => { const a = A(c, e.at), f = A(c, e.reveal); const x = e.x ?? 130, y = e.y ?? 800, W = e.w ?? 1000; const k = eo(seg(t, a, a + .7)), kf = eo(seg(t, f, f + .6)); const part = .38 + .14 * Math.sin((t - f) * 1.6); if (t < a) return null;
  return <F><div style={P(x, y - 44, fadeIn(t, a))}><Mono s={24} c={NV.sub}>{e.l0}</Mono></div><div style={P(x, y, {width: W * k, height: 84, borderRadius: 10, background: NV.green, overflow: 'hidden'})}>
      {kf > 0 && <div style={P(W * (1 - part * kf), 0, {width: W * part * kf + 4, height: 84, background: NV.amber, display: 'flex', alignItems: 'center', justifyContent: 'center'})}><T s={56} w={900} c={INK}>?</T></div>}</div>
    {kf > 0 && <div style={P(x, y + 100, {width: W, textAlign: 'right', opacity: kf})}><T s={34} c={NV.amber}>{e.l1}</T></div>}</F>; };

// what the money buys: two things cross over to Nvidia
const Into = ({t, c, e}) => { const x0 = e.x0 ?? 160, x1 = e.x1 ?? 940, y = e.y ?? 740;
  return <F><div style={P(x1 + 560, y + 14, fadeIn(t, A(c, e.at)))}><Logo name="nvidia" h={110}/></div>
    {e.items.map((it, i) => { const a = A(c, it.at), k = eio(seg(t, a, a + 1.0)); if (t < a) return null;
      return <div key={i} style={P(lerp(x0, x1, k), y + i * 86, {opacity: clamp(seg(t, a, a + .2)), whiteSpace: 'nowrap'})}><div style={{display: 'inline-block', border: `2px solid ${NV.green}`, background: '#121512', borderRadius: 12, padding: '10px 28px'}}><T s={40} w={650}>{it.label}</T></div></div>; })}</F>; };

// crates of chips that can no longer leave without a licence
const Crated = ({t, c, e}) => { const a = A(c, e.at), l = A(c, e.lic); const x = e.x ?? 200, y = e.y ?? 560, w = 112, h = 84, g = 12; const kl = eo5(seg(t, l, l + .45));
  return <F><div style={P(x, y)}>{Array.from({length: 18}, (_, i) => { const k = eo5(seg(t, a + i * .03, a + i * .03 + .3)); return <div key={i} style={P((i % 6) * (w + g), Math.floor(i / 6) * (h + g), {width: w, height: h, borderRadius: 8, background: '#171b16', border: `2px solid ${kl > 0 ? '#6b3a35' : '#4a5146'}`, boxSizing: 'border-box', opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center'})}><Mono s={24} w={700} c={kl > 0 ? NV.dim : NV.sub}>{e.label}</Mono></div>; })}
    {kl > 0 && <div style={P(-30, 96, {width: 6 * (w + g) + 48, transform: `rotate(-7deg) scale(${lerp(1.3, 1, kl)})`, opacity: kl})}><div style={{background: NV.red, borderRadius: 8, padding: '10px 0', textAlign: 'center', boxShadow: '0 14px 40px rgba(0,0,0,.6)'}}><T s={54} w={850} c={NV.paper} up>{e.stamp}</T></div></div>}</div></F>; };

// a floor of offices with names on the doors, and one person who never sits in the same one
const Rooms = ({t, c, e}) => { const a = A(c, e.at); const x = e.x ?? 140, y = e.y ?? 170, w = 230, h = 190, cols = 4, rows = 3; if (t < a) return null; const order = [0, 5, 2, 7, 8, 1, 10, 3, 6, 11, 4, 9]; const u = (t - a) / 1.1, i0 = Math.floor(u) % 12, i1 = (i0 + 1) % 12, k = eio(clamp((u % 1) * 1.6)); const ctr = i => [x + (order[i] % cols) * w + w / 2 - 7, y + Math.floor(order[i] / cols) * h + h / 2]; const [x0, y0] = ctr(i0), [x1, y1] = ctr(i1);
  return <F style={fadeIn(t, a, .5)}>{Array.from({length: cols * rows}, (_, i) => <div key={i} style={P(x + (i % cols) * w, y + Math.floor(i / cols) * h, {width: w - 14, height: h - 14, border: '2px solid #353b33', borderRadius: 10, boxSizing: 'border-box'})}><div style={P(16, 14, {width: 70 + rnd(i) * 60, height: 10, borderRadius: 5, background: '#3a4138'})}/></div>)}
    <div style={P(lerp(x0, x1, k) - 22, lerp(y0, y1, k) - 22, {width: 44, height: 44, borderRadius: 22, background: NV.green, boxShadow: '0 8px 24px rgba(0,0,0,.6)'})}/></F>; };

// two businesses as two discs, drawn to area: the one that built the company, and the one that carries it now
const Discs = ({t, c, e}) => { const y = e.y ?? 770, R = e.r ?? 215;
  return <F>{e.items.map((it, i) => { const a = A(c, it.at), k = eo(seg(t, a, a + (it.d || .9))); if (t < a) return null; const r = R * Math.sqrt(it.v / e.max) * k;
    return <div key={i}><div style={P(it.x - r, y - r, {width: 2 * r, height: 2 * r, borderRadius: '50%', background: it.dim ? '#4b5a2a' : NV.green})}/>
      <div style={P(it.x + (it.lx ?? 0) - 300, y + (it.ly ?? 0), {width: 600, textAlign: 'center', ...fadeIn(t, a + .3)})}><T s={it.s || 64} w={850} c={it.ink ? INK : NV.text}>{it.val}</T><T s={30} c={it.ink ? '#1d2a08' : NV.sub} w={it.ink ? 650 : 500}>{it.label}</T></div></div>; })}</F>; };

export const KIND_Z = {zbricks: Bricks, zprimal: Primal, zinvidia: Invidia, zlifeline: Lifeline, zcrates: Crates, zyears: Years, zacronym: Acronym, zframe: Frame,
  zlanes: Lanes, zdots: Dots, zchips: Chips, zspan: Span, zticks: Ticks, zpair: Pair, zhub: Hub, zwire: Wire,
  zshelf: Shelf, zlast: Last, ztower: Tower, zblock: Block, zdrop: Drop, zstep: Step, zodo: Odo, zmult: Mult, zfybars: FyBars, zweb: Web, zslips: Slips,
  zroom: Room, zlayers: Layers, ztree: Tree, zisland: Island, zfabs: Fabs,
  zsliver: Sliver, zhundred: Hundred, ztitles: Titles, zseats: Seats, zgap: Gap, zcrumble: Crumble, zdouble: Double, zhidden: Hidden, zinto: Into, zcrated: Crated, zrooms: Rooms, zdiscs: Discs};
