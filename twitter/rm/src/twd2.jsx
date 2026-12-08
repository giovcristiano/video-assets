// More devices only a film about Twitter would have (26 Nov, after Gio's note: "more SPECIFIC animations TO the company itself").
// All original drawings in the app's dark mode. No bird, no logo, no copied screen, no avatars: names are set in type, and every card says what it is.
//   poll      a poll card: the question, two bars that fill as the votes are counted, the total
//   feed      a timeline scrolling under a post counter until it hits the daily limit and stops
//   accounts  account cards changing state: taken over, suspended, let back, a paid check mark, a fake
//   deal      the deal as a track of dated stops, with a marker that moves along it and a flag for trouble
//   sign      the letters of the old sign coming off the wall one by one; then a flashing X on the roof with a complaints counter
//   plate     the chief executive's door plate, flipping from one name to the next, the earlier names struck through behind it
//   board     a stock board: rows of prices whose digits spin and settle
//   loans     the banks as vaults, each holding its share of the debt, locked, then emptied
//   blackout  the world map: one country switches off, and back on
//   lots      auction lots: a card per lot, the price counts up, a hammer falls, SOLD
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP} from './oad.jsx';
import WM from './wmap.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim, text: BP.text};
const col = (x, d = BP.text) => TONE[x] || x || d;
const Full = ({children, style}) => <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>;
const Kick = ({children, o = 1, c = BP.blue}) => <div style={{fontFamily: M, fontSize: 26, letterSpacing: '.1em', color: c, opacity: o, textTransform: 'uppercase'}}>{children}</div>;
const Note = ({children, o = 1, mt = 26}) => <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: mt, opacity: o}}>{children}</div>;
const Card = ({children, w, style}) => <div style={{width: w, background: BP.p1, borderRadius: 26, boxShadow: `inset 0 0 0 1px ${BP.line2}, 0 30px 80px rgba(0,0,0,.55)`, padding: '38px 46px', ...style}}>{children}</div>;
const Rows = ({t, c, rows = [], a0, s = 42, w = 700}) => <div style={{width: w}}>{rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * .6); const k = eo5(seg(t, ra, ra + .45));
  return <div key={i} style={{opacity: t < ra ? 0 : k, transform: `translateX(${(1 - k) * 24}px)`, fontFamily: F, fontWeight: r.big ? 600 : 500, fontSize: r.s || s, lineHeight: 1.22, color: col(r.tone), padding: '13px 0', borderBottom: i < rows.length - 1 ? `1px solid ${BP.line}` : 'none'}}>
    {r.k && <span style={{fontFamily: M, fontSize: 24, color: BP.dim, letterSpacing: '.06em', display: 'block', marginBottom: 4}}>{r.k}</span>}{r.text}</div>; })}</div>;
const Check = ({s = 44, on = 1, c = BP.blue}) => <svg width={s} height={s} viewBox="0 0 48 48"><path d="M24 2 l5.2 4.2 6.6-.8 2.6 6.1 6.1 2.6 -.8 6.6 L48 24 l-4.3 5.3 .8 6.6 -6.1 2.6 -2.6 6.1 -6.6-.8 L24 46 l-5.2-4.2 -6.6 .8 -2.6-6.1 -6.1-2.6 .8-6.6 L0 24 l4.3-5.3 -.8-6.6 6.1-2.6 2.6-6.1 6.6 .8 Z" fill={on > .5 ? c : '#4a5568'}/><path d="M14 24.5 l7 7 13-14" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

// ---- poll: who, q, opts [{label, pct, win}], votes {to, unit, label}, count (cue the bars start), final (cue), note
const Poll = ({t, c, at, who = 'a poll, posted by Elon Musk', date, q, opts = [], votes, count, dur = 2.4, final, finalText = 'final results', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5));
  const c0 = A(c, count, a0 + 1); const k = eo(seg(t, c0, c0 + dur)); const fa = final != null ? A(c, final) : c0 + dur; const done = t >= fa;
  return <Full style={{opacity: k0}}><Card w={1240} style={{transform: `translateY(${(1 - k0) * 30}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><Kick>{who}</Kick>{date && <div style={{fontFamily: M, fontSize: 24, color: BP.dim}}>{date}</div>}</div>
    <div style={{fontFamily: F, fontWeight: 600, fontSize: 58, lineHeight: 1.2, color: BP.text, margin: '18px 0 30px'}}>{q}</div>
    {opts.map((o, i) => { const p = o.pct * k; const win = done && o.win; return <div key={i} style={{position: 'relative', height: 92, marginBottom: 16, borderRadius: 14, overflow: 'hidden', background: BP.p2, boxShadow: `inset 0 0 0 1px ${BP.line}`}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p}%`, background: win ? BP.blue : t >= c0 ? 'rgba(29,155,240,.38)' : 'transparent', borderRadius: 14}}/>
      <div style={{position: 'absolute', left: 30, top: 0, lineHeight: '92px', fontFamily: F, fontWeight: win ? 700 : 500, fontSize: 44, color: '#fff'}}>{o.label}</div>
      <div style={{position: 'absolute', right: 30, top: 0, lineHeight: '92px', fontFamily: F, fontWeight: 700, fontSize: 46, color: '#fff', fontFeatureSettings: '"tnum" 1', opacity: t >= c0 ? 1 : 0}}>{p.toFixed(1)}%</div></div>; })}
    <div style={{display: 'flex', gap: 22, alignItems: 'baseline', marginTop: 22, fontFamily: F, fontSize: 32, color: BP.sub}}>
      {votes && <span style={{opacity: t >= c0 ? 1 : 0}}>{votes.pre}<b style={{color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{votes.dec ? (votes.to * k).toFixed(votes.dec) : Math.round(votes.to * k)}{votes.unit}</b> {votes.label}</span>}
      <span style={{opacity: seg(t, fa, fa + .4), color: BP.blue}}>· {finalText}</span></div>
    <div style={{fontFamily: F, fontSize: 22, color: BP.dim, marginTop: 14}}>{note || 'figures as reported; an original card, not a capture of the poll'}</div></Card></Full>; };

// ---- feed: limit, hit (cue the counter reaches the limit), label, wall, rows
const Feed = ({t, c, at, limit = 600, hit, label = 'posts read today', wall = 'rate limit exceeded', sub, rows, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const h0 = A(c, hit, a0 + 3); const k = seg(t, a0 + .3, h0); const kk = 1 - (1 - k) * (1 - k);
  const n = Math.round(limit * kk); const scroll = kk * 2600; const stop = t >= h0; const sh = stop ? Math.sin((t - h0) * 40) * 8 * Math.max(0, 1 - (t - h0) * 3) : 0;
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: 150, top: 110, width: 720, height: 860, borderRadius: 34, background: BP.p1, boxShadow: `inset 0 0 0 2px ${BP.line2}, 0 30px 80px rgba(0,0,0,.55)`, overflow: 'hidden', transform: `translateY(${sh}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: -(scroll % 190)}}>{Array.from({length: 7}, (_, i) => { const j = Math.floor(scroll / 190) + i; return <div key={i} style={{height: 190, padding: '26px 34px', borderBottom: `1px solid ${BP.line}`, boxSizing: 'border-box'}}>
        <div style={{width: 180 + rnd(j * 3.3) * 160, height: 18, borderRadius: 9, background: '#3a4760'}}/><div style={{width: 560 - rnd(j * 1.7) * 120, height: 16, borderRadius: 8, background: '#2a3447', marginTop: 22}}/><div style={{width: 420 + rnd(j * 5.1) * 180, height: 16, borderRadius: 8, background: '#2a3447', marginTop: 14}}/>
        <div style={{width: 260 + rnd(j * 7.7) * 200, height: 16, borderRadius: 8, background: '#2a3447', marginTop: 14}}/></div>; })}</div>
      {stop && <div style={{position: 'absolute', inset: 0, background: 'rgba(8,11,18,.86)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', opacity: seg(t, h0, h0 + .25)}}>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 54, color: BP.text}}>{wall}</div><div style={{fontFamily: F, fontSize: 30, color: BP.sub, marginTop: 12}}>{sub || 'the feed stops'}</div></div>}</div>
    <div style={{position: 'absolute', left: 980, top: 230, width: 820}}><Kick>{label}</Kick>
      <div style={{fontFamily: F, fontWeight: 700, fontSize: 300, lineHeight: 1, color: stop ? BP.red : BP.text, fontFeatureSettings: '"tnum" 1'}}>{n}<span style={{fontSize: 80, color: BP.dim, fontWeight: 500}}> / {limit}</span></div>
      {rows && <div style={{marginTop: 20}}><Rows t={t} c={c} rows={rows} a0={a0} w={800}/></div>}{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></AbsoluteFill>; };

// ---- accounts: items [{name, sub, at, check ('blue' | 'grey' | cue list), state: {text, tone, at}, state2: {...}, off (cue the check mark goes grey)}], title, cols, rows (text under), note
const Accounts = ({t, c, at, items = [], title, cols = 3, w = 530, foot, note, big}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5));
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    {big && <div style={{fontFamily: F, fontWeight: 600, fontSize: 60, color: BP.text, marginTop: 12, opacity: seg(t, A(c, big.at, a0), A(c, big.at, a0) + .4)}}>{big.text}</div>}
    <div style={{display: 'grid', gridTemplateColumns: `repeat(${Math.min(cols, items.length)}, ${w}px)`, gap: 26, marginTop: 34}}>{items.map((it, i) => { const ia = A(c, it.at, a0 + .2 + i * .2); const k = eo5(seg(t, ia, ia + .45));
      const st = [it.state, it.state2].filter(Boolean).map(s => ({...s, a: A(c, s.at)})).filter(s => t >= s.a).pop(); const sk = st ? eo5(seg(t, st.a, st.a + .35)) : 0; const tc = st ? col(st.tone, BP.red) : BP.line2;
      const flash = st && st.tone !== 'green' && st.tone !== 'blue' ? Math.max(0, 1 - (t - st.a) * 2.5) : 0; const off = it.off != null && t >= A(c, it.off);
      return <div key={i} style={{opacity: t < ia ? 0 : k, transform: `translateY(${(1 - k) * 24}px) translateX(${flash * Math.sin(t * 60) * 6}px)`, background: BP.p1, borderRadius: 22, padding: '26px 30px', boxShadow: `inset 0 0 0 ${st ? 3 : 1}px ${st ? tc : BP.line2}, 0 20px 50px rgba(0,0,0,.45)`, minHeight: 150, boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><div style={{fontFamily: F, fontWeight: 700, fontSize: (it.s || 38) * 1.15, color: st && st.dimName ? BP.dim : BP.text, lineHeight: 1.15}}>{it.name}</div>{it.check && <div style={{opacity: it.checkAt != null ? seg(t, A(c, it.checkAt), A(c, it.checkAt) + .3) : 1, transform: `scale(${it.checkAt != null ? .6 + .4 * eo5(seg(t, A(c, it.checkAt), A(c, it.checkAt) + .4)) : 1})`}}><Check s={40} on={off ? 0 : 1}/></div>}</div>
        {it.sub && <div style={{fontFamily: F, fontSize: 29, color: BP.sub, marginTop: 6}}>{it.sub}</div>}
        <div style={{marginTop: 14, height: 50}}>{st && <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: F, fontWeight: 700, fontSize: 32, color: tc, opacity: sk, transform: `translateX(${(1 - sk) * -14}px)`}}><span style={{width: 14, height: 14, borderRadius: '50%', background: tc}}/>{st.text}</span>}</div></div>; })}</div>
    {foot && <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: col(foot.tone), marginTop: 34, opacity: seg(t, A(c, foot.at), A(c, foot.at) + .4)}}>{foot.text}</div>}
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- deal: stops [{d, label, tone}], start (index the marker opens on), moves [{to, at}], flag {text, at, tone}, title
const Deal = ({t, c, at, stops = [], start = 0, moves = [], flag, title, big, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const W = 1720, n = stops.length; const x = i => 60 + (W - 120) * i / (n - 1);
  let pos = start; moves.forEach(m => { const z = eo(seg(t, A(c, m.at), A(c, m.at) + (m.dur || .9))); pos = lerp(pos, m.to, z); }); const fa = flag ? A(c, flag.at) : null; const draw = eo(seg(t, a0, a0 + 1));
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    {big && <div style={{fontFamily: F, fontWeight: 600, fontSize: 76, lineHeight: 1.15, color: BP.text, margin: '14px 0 10px', textAlign: 'center', whiteSpace: 'pre-line', opacity: seg(t, A(c, big.at, a0), A(c, big.at, a0) + .4)}}>{big.text}</div>}
    <div style={{position: 'relative', width: W, height: 330, marginTop: 30}}>
      <div style={{position: 'absolute', left: 60, top: 150, width: (W - 120) * draw, height: 8, borderRadius: 4, background: BP.line2}}/><div style={{position: 'absolute', left: 60, top: 150, width: Math.max(0, x(pos) - 60) * draw, height: 8, borderRadius: 4, background: BP.blue}}/>
      {stops.map((s, i) => { const k = eo5(seg(t, a0 + .2 + i * .1, a0 + .6 + i * .1)); const done = pos >= i - .02; const cur = Math.abs(pos - i) < .05; return <div key={i} style={{position: 'absolute', left: x(i) - 130, top: 0, width: 260, textAlign: 'center', opacity: k}}>
        <div style={{fontFamily: M, fontSize: 28, color: done ? BP.sub : BP.dim, height: 38, marginTop: 80}}>{s.d}</div>
        <div style={{width: cur ? 34 : 24, height: cur ? 34 : 24, borderRadius: '50%', margin: `${cur ? 9 : 14}px auto 0`, background: done ? col(s.tone, BP.blue) : BP.p2, boxShadow: `0 0 0 3px ${done ? col(s.tone, BP.blue) : BP.line2}${cur ? `, 0 0 0 ${10 + 5 * Math.sin(t * 5)}px rgba(29,155,240,.22)` : ''}`}}/>
        <div style={{fontFamily: F, fontWeight: cur ? 700 : 500, fontSize: 35, lineHeight: 1.2, color: done ? col(s.tone, BP.text) : BP.dim, marginTop: 22}}>{s.label}</div></div>; })}
      {flag && t >= fa && (() => { const k = eo5(seg(t, fa, fa + .4)); return <div style={{position: 'absolute', left: x(pos) - 450, top: 6, width: 900, textAlign: 'center', whiteSpace: 'nowrap', opacity: k, transform: `translateY(${(1 - k) * 14}px)`}}><span style={{display: 'inline-block', fontFamily: F, fontWeight: 700, fontSize: 32, color: '#fff', background: col(flag.tone, BP.red), borderRadius: 12, padding: '8px 20px'}}>{flag.text}</span></div>; })()}
    </div>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)} mt={0}>{note}</Note>}</Full>; };

// ---- sign: word, drop (cue the letters start coming off), gap, kept (letters left up), x (cue the X lights), down (cue it comes down), counter {to, at, label}, rows
const Sign = ({t, c, at, word = 'TWITTER', drop, gap = .32, kept = 0, x, down, counter, rows, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const d0 = drop != null ? A(c, drop) : null; const xa = x != null ? A(c, x) : null; const da = down != null ? A(c, down) : null;
  const L = word.split(''); const lw = 118; const dk = da != null ? eo(seg(t, da, da + 1.2)) : 0; const xk = xa != null ? eo5(seg(t, xa, xa + .5)) : 0; const pulse = xa != null && t >= xa && dk < .1 ? (.55 + .45 * Math.abs(Math.sin((t - xa) * 7))) : 1;
  return <AbsoluteFill style={{opacity: k0}}>
    <div style={{position: 'absolute', left: 110, top: 0, width: 900, height: 1080}}>
      <div style={{position: 'absolute', left: 60, top: 380, width: 780, height: 560, background: '#141b29', boxShadow: `inset 0 0 0 2px ${BP.line2}`, borderRadius: '6px 6px 0 0'}}>{Array.from({length: 15}, (_, i) => <div key={i} style={{position: 'absolute', left: 50 + (i % 5) * 148, top: 170 + Math.floor(i / 5) * 128, width: 88, height: 86, borderRadius: 4, background: rnd(i * 4.1) > .45 ? '#232e44' : '#1b2334'}}/>)}</div>
      <div style={{position: 'absolute', left: 30, top: 940, width: 840, height: 5, background: BP.line2}}/>
      {xa == null && <div style={{position: 'absolute', left: 60, top: 400, width: 780, display: 'flex', justifyContent: 'center'}}>{L.map((ch, i) => { const la = d0 != null && i < L.length - kept ? d0 + i * gap : null; const f = la != null ? seg(t, la, la + .9) : 0; const g = f * f;
        return <div key={i} style={{width: lw - 14, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 130, lineHeight: '140px', color: BP.text, opacity: 1 - seg(f, .7, 1), transform: `translateY(${g * 520}px) rotate(${g * (i % 2 ? 26 : -22)}deg)`, textShadow: '0 0 30px rgba(29,155,240,.35)'}}>{ch}</div>; })}</div>}
      {xa != null && <div style={{position: 'absolute', left: 300, top: 110 + dk * 560, width: 300, height: 270, opacity: xk * (1 - seg(dk, .8, 1)), transform: `rotate(${dk * 18}deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: `rgba(255,255,255,${.1 * pulse})`, boxShadow: `0 0 ${90 * pulse}px ${30 * pulse}px rgba(255,255,255,${.35 * pulse})`}}/>
        <div style={{position: 'absolute', inset: 0, textAlign: 'center', fontFamily: F, fontWeight: 300, fontSize: 290, lineHeight: '270px', color: `rgba(255,255,255,${.5 + .5 * pulse})`}}>X</div>
        <div style={{position: 'absolute', left: 60, bottom: -22, width: 14, height: 30, background: '#55627a'}}/><div style={{position: 'absolute', right: 60, bottom: -22, width: 14, height: 30, background: '#55627a'}}/></div>}
    </div>
    <div style={{position: 'absolute', left: 1060, top: 250, width: 780}}>{title && <Kick>{title}</Kick>}
      {counter && (() => { const ca = A(c, counter.at); const k = eo(seg(t, ca, ca + (counter.dur || .9))); return <div style={{opacity: t < ca ? 0 : 1, marginTop: 6}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 260, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.round(counter.to * k)}</div><div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.sub}}>{counter.label}</div></div>; })()}
      {rows && <div style={{marginTop: 18}}><Rows t={t} c={c} rows={rows} a0={a0} w={760}/></div>}{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></AbsoluteFill>; };

// ---- plate: holders [{name, sub, at, out: {text, at}}] in order; the door plate shows the current one, the earlier ones are listed struck through
const Plate = ({t, c, at, holders = [], title = 'chief executive', note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const H = holders.map(h => ({...h, a: A(c, h.at, a0 + .3)})); let cur = -1; H.forEach((h, i) => { if (t >= h.a) cur = i; });
  const flip = cur >= 0 ? seg(t, H[cur].a, H[cur].a + .45) : 1; const ang = (1 - eo5(flip)) * 90; const h = cur >= 0 ? H[cur] : null; const oa = h && h.out ? A(c, h.out.at) : null;
  return <Full style={{opacity: k0, flexDirection: 'row', gap: 90}}>
    <div style={{width: 760, perspective: 1400}}><div style={{fontFamily: M, fontSize: 26, letterSpacing: '.1em', color: BP.blue, textTransform: 'uppercase', marginBottom: 18, textAlign: 'center'}}>{title}</div>
      <div style={{height: 300, borderRadius: 18, background: 'linear-gradient(180deg, #2a3650, #1a2233)', boxShadow: `inset 0 0 0 2px #46587c, 0 30px 70px rgba(0,0,0,.55)`, transform: `rotateX(${ang}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        {[[22, 22], [718, 22], [22, 258], [718, 258]].map((p, i) => <div key={i} style={{position: 'absolute', left: p[0], top: p[1], width: 20, height: 20, borderRadius: '50%', background: '#55678c', boxShadow: 'inset 0 -2px 0 rgba(0,0,0,.4)'}}/>)}
        {h && <><div style={{fontFamily: F, fontWeight: 700, fontSize: 76, color: oa != null && t >= oa ? BP.dim : BP.text, textDecoration: oa != null && t >= oa ? 'line-through' : 'none'}}>{h.name}</div><div style={{fontFamily: F, fontSize: 32, color: BP.sub, marginTop: 8}}>{h.sub}</div></>}</div>
      <div style={{height: 60, marginTop: 20, textAlign: 'center'}}>{h && h.out && t >= oa && <span style={{display: 'inline-block', fontFamily: F, fontWeight: 700, fontSize: 30, color: '#fff', background: BP.red, borderRadius: 10, padding: '6px 18px', opacity: seg(t, oa, oa + .3)}}>{h.out.text}</span>}</div></div>
    <div style={{width: 560}}>{H.map((x, i) => i <= cur ? <div key={i} style={{fontFamily: F, fontWeight: i === cur ? 600 : 400, fontSize: 38, color: i === cur ? BP.text : BP.dim, textDecoration: i < cur ? 'line-through' : 'none', padding: '12px 0', borderBottom: `1px solid ${BP.line}`, opacity: seg(t, x.a, x.a + .4)}}>
      <span style={{fontFamily: M, fontSize: 24, color: BP.dim, marginRight: 18, textDecoration: 'none', display: 'inline-block', width: 150}}>{x.y}</span>{x.name}</div> : null)}{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></Full>; };

// ---- board: rows [{label, value, at, tone, sub}]: each value's digits spin and settle, left to right
const Board = ({t, c, at, rows = [], title, note, s = 150}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5));
  return <Full style={{opacity: k0}}><div style={{background: '#0b0f18', borderRadius: 24, padding: '36px 50px 30px', boxShadow: `inset 0 0 0 2px ${BP.line2}, 0 30px 80px rgba(0,0,0,.6)`, minWidth: 1100}}>
    {title && <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 18}}><Kick>{title}</Kick><div style={{width: 16, height: 16, borderRadius: '50%', background: BP.green, opacity: .5 + .5 * Math.sin(t * 5), marginTop: 6}}/></div>}
    {rows.map((r, i) => { const ra = A(c, r.at, a0 + .4 + i); const on = t >= ra; const k = seg(t, ra, ra + (r.dur || 1.1)); const chars = String(r.value).split('');
      return <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60, padding: '16px 0', borderTop: i ? `1px solid ${BP.line}` : 'none', opacity: on ? 1 : .25}}>
        <div><div style={{fontFamily: F, fontWeight: 500, fontSize: 40, color: BP.text}}>{r.label}</div>{r.sub && <div style={{fontFamily: F, fontSize: 26, color: BP.dim, marginTop: 2}}>{r.sub}</div>}</div>
        <div style={{display: 'flex', gap: 6}}>{chars.map((ch, j) => { const settle = k >= (j + 1) / chars.length; const isD = /\d/.test(ch); const shown = !on ? (isD ? '0' : ch) : settle || !isD ? ch : String(Math.floor(rnd(j * 7.3 + Math.floor(t * 24) * 1.7) * 10));
          return <div key={j} style={{minWidth: isD ? s * .56 : s * .3, height: s * 1.05, lineHeight: `${s * 1.05}px`, textAlign: 'center', fontFamily: M, fontWeight: 700, fontSize: s * .82, color: on && settle ? col(r.tone) : BP.sub, background: isD ? '#161d2b' : 'transparent', borderRadius: 8, boxShadow: isD ? 'inset 0 -3px 0 rgba(0,0,0,.5), inset 0 0 0 1px #263149' : 'none'}}>{shown}</div>; })}</div></div>; })}
  </div>{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- loans: n vaults, first (label of the first), total, lock (cue), held {text, at}, sell (cue they start to empty), last {text, at}
const Loans = ({t, c, at, n = 7, first = 'Morgan Stanley', others = 'six other banks', total, lock, held, sell, gap = .22, last, title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const la = lock != null ? A(c, lock) : null; const sa = sell != null ? A(c, sell) : null; const ta = total ? A(c, total.at, a0 + .3) : null;
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    {total && <div style={{fontFamily: F, fontWeight: 700, fontSize: 170, lineHeight: 1.05, color: BP.text, opacity: t < ta ? 0 : seg(t, ta, ta + .4)}}>{total.text}<span style={{fontSize: 46, fontWeight: 500, color: BP.sub, marginLeft: 24}}>{total.label}</span></div>}
    <div style={{display: 'flex', gap: 22, marginTop: 30}}>{Array.from({length: n}, (_, i) => { const k = eo5(seg(t, a0 + .3 + i * .1, a0 + .7 + i * .1)); const out = sa != null ? eo(seg(t, sa + i * gap, sa + i * gap + .7)) : 0; const locked = la != null && t >= la && out < .05; const lk = la != null ? eo5(seg(t, la, la + .4)) : 0;
      return <div key={i} style={{width: 200, opacity: k, transform: `translateY(${(1 - k) * 24}px)`}}>
        <div style={{position: 'relative', height: 250, borderRadius: 14, background: '#121927', boxShadow: `inset 0 0 0 3px ${locked ? BP.red : BP.line2}`, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, height: 150, borderRadius: 8, background: BP.blue, opacity: (1 - out) * .9, transform: `translateY(${-out * 260}px)`}}/>
          {out > .95 && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 700, fontSize: 30, color: BP.green}}>sold</div>}
          {locked && <svg width={54} height={62} style={{position: 'absolute', left: 73, top: 16, opacity: lk}} viewBox="0 0 54 62"><path d="M12 28 V18 a15 15 0 0 1 30 0 V28" fill="none" stroke={BP.red} strokeWidth="6"/><rect x="4" y="27" width="46" height="32" rx="6" fill={BP.red}/></svg>}</div>
        <div style={{fontFamily: F, fontWeight: i ? 400 : 600, fontSize: 26, color: i ? BP.dim : BP.text, textAlign: 'center', marginTop: 12, height: 34}}>{i ? '' : first}</div></div>; })}</div>
    <div style={{fontFamily: F, fontSize: 28, color: BP.dim, marginTop: -30, alignSelf: 'center', marginLeft: 260}}>{others}</div>
    <div style={{minHeight: 70, marginTop: 26, textAlign: 'center'}}>{held && t >= A(c, held.at) && !(last && t >= A(c, last.at)) && <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: BP.red, opacity: seg(t, A(c, held.at), A(c, held.at) + .4)}}>{held.text}</div>}
      {last && t >= A(c, last.at) && <div style={{fontFamily: F, fontWeight: 600, fontSize: 46, color: BP.text, opacity: seg(t, A(c, last.at), A(c, last.at) + .4)}}>{last.text}</div>}</div>
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)} mt={6}>{note}</Note>}</Full>; };

// ---- blackout: country, k, off (cue), on (cue), label, big {to, unit, label, at}, rows
const CEN = Object.fromEntries(WM.countries.map(x => [x.n, x.c]));
const Blackout = ({t, c, at, country = 'Brazil', zoom = 2.6, off, on, startOff, big, rows, title, state, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .7)); const [fx, fy] = CEN[country]; const oa = off != null ? A(c, off) : null, na = on != null ? A(c, on) : null;
  let lit = startOff ? 0 : 1; if (oa != null) lit = lerp(lit, 0, seg(t, oa, oa + .5)); if (na != null) lit = lerp(lit, 1, seg(t, na, na + .6)); const flick = oa != null && t >= oa && t < oa + .5 ? (Math.sin(t * 70) > 0 ? 1 : .3) : 1;
  return <AbsoluteFill style={{opacity: k0}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform={`translate(1300 560) scale(${zoom}) translate(${-fx} ${-fy})`}>
      {WM.countries.map((x, i) => x.n === country ? <path key={i} d={x.d} fill={BP.blue} fillOpacity={(.12 + .8 * lit) * flick} stroke={lit > .5 ? '#bfe3ff' : BP.red} strokeWidth={2.4 / zoom}/> : <path key={i} d={x.d} fill="#151c2b" fillOpacity={.94} stroke="#2e3a52" strokeWidth={1.1 / zoom}/>)}
      <text x={fx} y={fy + 6 / zoom} textAnchor="middle" fill="#fff" fontFamily={F} fontWeight={700} fontSize={34 / zoom} style={{paintOrder: 'stroke', stroke: 'rgba(8,11,18,.8)', strokeWidth: 6 / zoom}}>{state ? (lit > .5 ? state[0] : state[1]) : country}</text></g></svg>
    <div style={{position: 'absolute', left: 120, top: 190, width: 700}}>{title && <Kick>{title}</Kick>}
      {big && (() => { const ba = A(c, big.at, a0 + .4); const kb = eo(seg(t, ba, ba + (big.dur || .9))); return <div style={{opacity: t < ba ? 0 : 1, marginTop: 10}}><div style={{fontFamily: F, fontWeight: 700, fontSize: 230, lineHeight: 1, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{Math.round(big.to * kb)}<span style={{color: BP.blue}}>{big.unit}</span></div><div style={{fontFamily: F, fontSize: 38, color: BP.sub}}>{big.label}</div></div>; })()}
      {rows && <div style={{marginTop: 20}}><Rows t={t} c={c} rows={rows} a0={a0} w={680}/></div>}{note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</div></AbsoluteFill>; };

// ---- lots: items [{label, price (number), at}], title: the price counts up, the hammer falls, SOLD
const Lots = ({t, c, at, items = [], title, note}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5));
  return <Full style={{opacity: k0}}>{title && <Kick>{title}</Kick>}
    <div style={{display: 'flex', gap: 34, marginTop: 34}}>{items.map((it, i) => { const ia = A(c, it.at, a0 + .4 + i * 1.5); const k = eo5(seg(t, ia - .5, ia)); const p = eo(seg(t, ia, ia + .8)); const sold = seg(t, ia + .8, ia + 1.0); const ham = seg(t, ia + .55, ia + .85); const sw = ham < 1 ? -50 + 50 * ham * ham : 0;
      return <div key={i} style={{width: 500, opacity: t < ia - .5 ? 0 : k, transform: `translateY(${(1 - k) * 30}px)`, background: BP.p1, borderRadius: 22, padding: '30px 34px 34px', boxShadow: `inset 0 0 0 ${sold > 0 ? 3 : 1}px ${sold > 0 ? BP.blue : BP.line2}, 0 24px 60px rgba(0,0,0,.5)`, position: 'relative'}}>
        <div style={{fontFamily: M, fontSize: 24, letterSpacing: '.1em', color: BP.dim}}>LOT</div><div style={{fontFamily: F, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: BP.text, marginTop: 8, minHeight: 100}}>{it.label}</div>
        <div style={{fontFamily: F, fontWeight: 700, fontSize: 88, color: sold > 0 ? BP.blue : BP.text, fontFeatureSettings: '"tnum" 1'}}>${(p >= 1 ? it.price : Math.round(it.price * p / 100) * 100).toLocaleString('en-US')}</div>
        <div style={{position: 'absolute', right: 26, top: 22, opacity: sold, transform: `rotate(-8deg) scale(${1.4 - .4 * sold})`, fontFamily: F, fontWeight: 800, fontSize: 34, color: BP.blue, border: `3px solid ${BP.blue}`, borderRadius: 8, padding: '2px 12px'}}>SOLD</div></div>; })}</div>
    {note && <Note o={seg(t, a0 + 1, a0 + 1.5)}>{note}</Note>}</Full>; };

// ---- badge: the check mark itself, large, with the words Twitter used for the paid one
const Badge = ({t, c, at, text, textAt, by, kicker = 'the paid check mark'}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + .7)); const ta = A(c, textAt, a0 + .6);
  return <Full><div style={{opacity: clamp(k * 1.5), transform: `scale(${.5 + .5 * k}) rotate(${(1 - k) * -40}deg)`}}><Check s={230}/></div><div style={{marginTop: 18, opacity: k}}><Kick>{kicker}</Kick></div>
    <div style={{fontFamily: F, fontWeight: 500, fontSize: 58, lineHeight: 1.25, color: BP.text, textAlign: 'center', maxWidth: 1400, marginTop: 26, opacity: seg(t, ta, ta + .5)}}>{text}</div>
    {by && <div style={{fontFamily: F, fontSize: 28, color: BP.dim, marginTop: 20, opacity: seg(t, ta + .4, ta + .9)}}>{by}</div>}</Full>; };
// (deal, plate, board, loans and lots are kept above but not offered: a dated track, a door plate, a price board, vaults and auction cards could sit in any company's film, which the playbook's rule 1 forbids)
export const TWK2 = {poll: Poll, feed: Feed, accounts: Accounts, sign: Sign, blackout: Blackout, badge: Badge};
