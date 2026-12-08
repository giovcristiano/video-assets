// Devices only a film about FTX would have: original designs in the language of a crypto exchange's trading screen (dark navy panels, mono figures,
// green for up, red for down, the cyan of FTX's mark). Nothing here copies an FTX screen, and no FTX logo is drawn: the name is set in plain type.
//   ticker  one market on a price panel: the line draws itself to each point, the big price follows it and turns red as it falls
//   sheet   a balance sheet as one bar: the total, then the slices that are named, the rest left grey
//   wd      withdrawals: a counter of what has left, a queue of requests, and the moment the queue is paused
//   post    a public post (text copied from the source), typed out; it can be struck through as deleted
//   chat    the expense chat John Ray described: a request, and an approval by emoji (an illustration, labelled as one)
//   bars    a few quantities against each other as horizontal bars that grow on their words
//   pipe    where the money went: boxes, and dots that keep flowing along a link once it is named
//   liq     two traders whose bets go bad: one is sold out at the line, the other is let through it
//   cal     a run of days as small tiles with a day counter
//   mark    the name FTX in type, with a line under it
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, rnd} from './lib.jsx';
import {TH} from './edtheme.js';
import {BP, Icon} from './oad.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = TH.font, M = BP.mono;
const TONE = {blue: BP.blue, green: BP.green, red: BP.red, gold: BP.gold, dim: BP.dim, gov: BP.gov, text: BP.text};
const Center = ({children, style}) => <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', ...style}}>{children}</AbsoluteFill>;
const Panel = ({w, k = 1, children, style}) => <div style={{width: w, background: BP.p1, border: `1px solid ${BP.line}`, borderRadius: 18, boxShadow: '0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden', opacity: clamp(k * 1.5), transform: `translateY(${(1 - k) * 28}px)`, ...style}}>{children}</div>;
const money = (v, dp = 2) => '$' + v.toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});

// ---- ticker: pair, pts [{v, at, x}], y0, dp, note. The price counts between points; red when under the first point
const Ticker = ({t, c, at, pair = 'FTT / USD', pts = [], w = 1500, h = 470, dp = 2, note, src, hi: hiV}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const ats = pts.map((p, i) => A(c, p.at, a0 + .5 + i * .6)); const vs = pts.map(p => p.v); const hi = (hiV ?? Math.max(...vs)) * 1.12, lo = 0; const X = i => 70 + (w - 200) * (pts.length > 1 ? i / (pts.length - 1) : .5); const Y = v => h - 50 - (h - 90) * (v - lo) / (hi - lo);
  let d = '', cur = pts[0]?.v ?? 0, cx = X(0), cy = Y(cur);
  pts.forEach((p, i) => { if (i === 0) { d = `M${X(0)},${Y(p.v)}`; return; } const kk = eo(seg(t, ats[i] - .7, ats[i])); if (kk <= 0) return;
    // a little market noise on the way, settling exactly on the point
    const steps = 14; for (let s = 1; s <= Math.round(steps * kk); s++) { const u = s / steps; const n = (rnd(i * 31 + s) - .5) * (1 - u) * Math.abs(p.v - pts[i - 1].v) * .22; const vv = lerp(pts[i - 1].v, p.v, u) + (s === steps ? 0 : n); const xx = lerp(X(i - 1), X(i), u), yy = Y(vv); d += ` L${xx},${yy}`; cur = vv; cx = xx; cy = yy; } });
  const down = cur < (pts[0]?.v ?? 0) - 1e-6; const col = down ? BP.red : BP.green; const chg = pts[0]?.v ? (cur / pts[0].v - 1) * 100 : 0;
  return <Center><Panel w={w + 80} k={k0}>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 26, padding: '26px 40px 0'}}>
      <div style={{fontFamily: M, fontWeight: 500, fontSize: 34, color: BP.sub}}>{pair}</div>
      <div style={{fontFamily: M, fontWeight: 500, fontSize: 92, color: col, letterSpacing: '-.02em', fontFeatureSettings: '"tnum" 1'}}>{pts[0]?.s0 && (pts.length < 2 || t < ats[1] - .7) ? pts[0].s0 : money(cur, dp)}</div>
      {Math.abs(chg) > .05 && <div style={{padding: '6px 16px', borderRadius: 8, background: col + '26', fontFamily: M, fontSize: 34, color: col}}>{chg > 0 ? '+' : ''}{chg.toFixed(0)}%</div>}
      {src && <div style={{marginLeft: 'auto', fontFamily: F, fontSize: 22, color: BP.dim}}>{src}</div>}
    </div>
    <svg width={w + 80} height={h} style={{display: 'block'}}>
      {[.25, .5, .75].map((g, i) => <line key={i} x1={40} x2={w + 40} y1={50 + (h - 100) * g} y2={50 + (h - 100) * g} stroke={BP.line} strokeWidth={1} strokeDasharray="4 8"/>)}
      <path d={d} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"/>
      <circle cx={cx} cy={cy} r={9} fill={col}/><circle cx={cx} cy={cy} r={9 + 14 * ((t * 1.2) % 1)} fill="none" stroke={col} strokeWidth={2} opacity={1 - ((t * 1.2) % 1)}/>
      {pts.map((p, i) => t >= ats[i] && p.x ? <text key={i} x={X(i) + (i === 0 ? -30 : i === pts.length - 1 ? 60 : 0)} y={h - 14} fill={BP.dim} fontFamily={M} fontSize={24} textAnchor={i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle'} opacity={seg(t, ats[i], ats[i] + .4)}>{p.x}</text> : null)}
      {pts.map((p, i) => t >= ats[i] && p.s ? <text key={'s' + i} x={X(i)} y={Y(p.v) - 26} fill={BP.text} fontFamily={M} fontWeight={500} fontSize={34} textAnchor="middle" opacity={seg(t, ats[i], ats[i] + .4)}>{p.s}</text> : null)}
    </svg>
    {note && <div style={{padding: '0 40px 22px', fontFamily: F, fontSize: 24, color: BP.dim}}>{note}</div>}
  </Panel></Center>; };

// ---- sheet: title, total {v, s}, parts [{label, v, s, tone, at}] (billions), note. The bar fills grey, then each named slice lights
const Sheet = ({t, c, at, title, total, parts = [], w = 1500, note, rest = 'everything else'}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const fill = eo(seg(t, a0 + .3, a0 + 1.3));
  let x = 0; const segs = parts.map(p => { const o = {...p, x, wd: p.v / total.v}; x += o.wd; return o; });
  return <Center><Panel w={w} k={k0} style={{padding: '30px 44px 34px'}}>
    <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
      <div style={{fontFamily: F, fontSize: 32, color: BP.sub}}>{title}</div>
      <div style={{fontFamily: M, fontWeight: 500, fontSize: 68, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>{total.s}</div></div>
    <div style={{position: 'relative', height: 120, marginTop: 26, borderRadius: 12, background: BP.p3, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: BP.line2}}/>
      {segs.map((p, i) => { const pa = A(c, p.at, a0 + 1.4 + i * .5); const pk = eo5(seg(t, pa, pa + .6)); if (t < pa) return null; const col = TONE[p.tone] || BP.blue;
        return <div key={i} style={{position: 'absolute', left: `${p.x * 100}%`, top: 0, bottom: 0, width: `${p.wd * pk * 100}%`, background: col, borderRight: `3px solid ${BP.p1}`}}/>; })}
    </div>
    <div style={{display: 'flex', gap: 44, marginTop: 26, flexWrap: 'wrap'}}>
      {segs.map((p, i) => { const pa = A(c, p.at, a0 + 1.4 + i * .5); const pk = eo5(seg(t, pa, pa + .5)); const col = TONE[p.tone] || BP.blue;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: t < pa ? 0 : pk, transform: `translateY(${(1 - pk) * 14}px)`}}>
          <div style={{width: 22, height: 22, borderRadius: 5, background: col}}/><div style={{fontFamily: F, fontSize: 32, color: BP.text}}>{p.label}</div>
          <div style={{fontFamily: M, fontWeight: 500, fontSize: 36, color: col}}>{p.s}</div></div>; })}
      <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: seg(t, a0 + 1.2, a0 + 1.7)}}><div style={{width: 22, height: 22, borderRadius: 5, background: BP.line2}}/><div style={{fontFamily: F, fontSize: 32, color: BP.dim}}>{rest}</div></div>
    </div>
    {note && <div style={{marginTop: 22, fontFamily: F, fontSize: 24, color: BP.dim}}>{note}</div>}
  </Panel></Center>; };

// ---- wd: to (billions), unit, label, from/until for the counter, pause (time the queue stops), rows of requests (generic, no names)
const Wd = ({t, c, at, to = 6, label = 'withdrawn in 72 hours', dur = 2.6, pause, pauseText = 'WITHDRAWALS PAUSED', src, n = 6}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6));
  const v = to * eo(seg(t, a0 + .3, a0 + .3 + dur)); const pa = pause != null ? A(c, pause) : null; const paused = pa != null && t >= pa; const pk = paused ? eo5(seg(t, pa, pa + .5)) : 0;
  const run = paused ? pa - a0 : t - a0; const rows = Array.from({length: n}, (_, i) => { const ph = (run * 1.25 + i * .37) % 2.2; const amt = [12400, 3180, 250000, 780, 46900, 1200000, 5600, 91000][(i + Math.floor((run * 1.25 + i * .37) / 2.2)) % 8]; return {ph, amt}; });
  return <Center><Panel w={1380} k={k0}>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 26, padding: '28px 44px 8px'}}>
      <div style={{fontFamily: M, fontWeight: 500, fontSize: 110, color: BP.red, letterSpacing: '-.02em', fontFeatureSettings: '"tnum" 1'}}>${v >= to && Number.isInteger(to) ? to : v.toFixed(1)}<span style={{color: BP.red}}>B</span></div>
      <div style={{fontFamily: F, fontSize: 38, color: BP.sub}}>{label}</div>
      {src && <div style={{marginLeft: 'auto', fontFamily: F, fontSize: 22, color: BP.dim}}>{src}</div>}
    </div>
    <div style={{padding: '8px 30px 26px', position: 'relative'}}>
      {rows.map((r, i) => { const done = r.ph > 1.5 && !paused; return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '13px 14px', borderTop: `1px solid ${BP.line}`, opacity: paused ? .45 : 1}}>
        <div style={{width: 250, fontFamily: M, fontSize: 28, color: BP.dim}}>withdrawal</div>
        <div style={{width: 300, fontFamily: M, fontSize: 30, color: BP.text, fontFeatureSettings: '"tnum" 1'}}>${r.amt.toLocaleString('en-US')}</div>
        <div style={{flex: 1, height: 8, borderRadius: 4, background: BP.p3, overflow: 'hidden'}}><div style={{width: `${clamp(r.ph / 1.5) * 100}%`, height: '100%', background: paused ? BP.line2 : done ? BP.green : BP.blue}}/></div>
        <div style={{width: 190, textAlign: 'right', fontFamily: M, fontSize: 26, color: paused ? BP.red : done ? BP.green : BP.sub}}>{paused ? 'paused' : done ? 'sent' : 'processing'}</div></div>; })}
      <div style={{padding: '10px 14px 0', fontFamily: F, fontSize: 21, color: BP.dim}}>the queue is an illustration; the total is the reported figure</div>
      {paused && <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `rgba(9,12,18,${.55 * pk})`}}>
        <div style={{padding: '18px 44px', border: `4px solid ${BP.red}`, borderRadius: 12, fontFamily: M, fontWeight: 500, fontSize: 60, letterSpacing: '.04em', color: BP.red, background: 'rgba(240,80,110,.12)', transform: `scale(${1.25 - .25 * pk}) rotate(-3deg)`, opacity: pk}}>{pauseText}</div></div>}
    </div></Panel></Center>; };

// ---- post: who, role, date, lines [{text, at}] each typed when reached, del (time it is struck as deleted), src
const Post = ({t, c, at, who, role, date, lines = [], del, src, w = 1300, init, photo, pos}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .55)); const da = del != null ? A(c, del) : null; const dk = da != null ? eo5(seg(t, da, da + .6)) : 0;
  const ini = init || String(who).split(/\s+/).map(x => x[0]).slice(0, 2).join('');
  return <Center><Panel w={w} k={k0} style={{padding: '34px 44px 36px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: 84, height: 84, borderRadius: '50%', background: BP.p3, border: `2px solid ${BP.line2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 600, fontSize: 32, color: BP.text, overflow: 'hidden', flexShrink: 0}}>{photo ? <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: 84, height: 84, objectFit: 'cover', objectPosition: pos || '50% 20%'}}/> : ini}</div>
      <div><div style={{fontFamily: F, fontWeight: 600, fontSize: 38, color: BP.text}}>{who}</div><div style={{fontFamily: F, fontSize: 26, color: BP.dim}}>{role}</div></div>
      <div style={{marginLeft: 'auto', fontFamily: M, fontSize: 26, color: BP.dim}}>{date}</div></div>
    <div style={{marginTop: 26, position: 'relative', opacity: 1 - .5 * dk}}>
      {lines.map((l, i) => { const la = A(c, l.at, a0 + .5 + i * 1.2); if (t < la) return <div key={i} style={{fontFamily: F, fontSize: 54, lineHeight: 1.3, opacity: 0}}>{l.text}</div>; const n = Math.floor(clamp((t - la) / Math.min(1.5, l.text.length * .03)) * l.text.length);
        return <div key={i} style={{fontFamily: F, fontWeight: 500, fontSize: l.s || 54, lineHeight: 1.3, color: BP.text, marginTop: i ? 14 : 0, textDecoration: dk > .5 ? 'line-through' : 'none', textDecorationColor: BP.red}}>{l.text.slice(0, n)}<span style={{opacity: 0}}>{l.text.slice(n)}</span></div>; })}
    </div>
    <div style={{display: 'flex', alignItems: 'center', marginTop: 26, minHeight: 44}}>
      {src && <div style={{fontFamily: F, fontSize: 23, color: BP.dim}}>{src}</div>}
      {da != null && t >= da && <div style={{marginLeft: 'auto', padding: '8px 20px', borderRadius: 8, background: 'rgba(240,80,110,.16)', color: BP.red, fontFamily: M, fontWeight: 500, fontSize: 28, opacity: dk, transform: `scale(${1.2 - .2 * dk})`}}>later deleted</div>}
    </div></Panel></Center>; };

// ---- chat: an illustration of approvals by emoji. rows [{text, at, ok}] : a request appears, then a reaction lands on it
const Smile = ({s = 40}) => <svg width={s} height={s} viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.6" fill="#f2c94c"/><circle cx="7" cy="8" r="1.2" fill="#3b2f0b"/><circle cx="13" cy="8" r="1.2" fill="#3b2f0b"/><path d="M6.2 11.4c1 2 2.4 2.8 3.8 2.8s2.8-.8 3.8-2.8" fill="none" stroke="#3b2f0b" strokeWidth="1.4" strokeLinecap="round"/></svg>;
const Thumb = ({s = 40}) => <svg width={s} height={s} viewBox="0 0 20 20"><path d="M3 9h3v8H3Zm4 8V9l3.4-6.2c1.4 0 2.1 1 1.8 2.3L11.6 8H16c1 0 1.7.9 1.5 1.9l-1.2 5.6c-.2.9-.9 1.5-1.8 1.5Z" fill="#f2c94c"/></svg>;
const Chat = ({t, c, at, title = 'payments', rows = [], cap}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .55));
  return <Center><Panel w={1200} k={k0}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 34px', borderBottom: `1px solid ${BP.line}`}}><Icon n="chat" s={30} c={BP.blue}/><div style={{fontFamily: M, fontSize: 30, color: BP.sub}}># {title}</div></div>
    <div style={{padding: '14px 34px 26px'}}>
      {rows.map((r, i) => { const ra = A(c, r.at, a0 + .5 + i * 1.1); if (t < ra) return null; const rk = eo5(seg(t, ra, ra + .4)); const oa = A(c, r.ok, ra + .7); const ok = eo5(seg(t, oa, oa + .35));
        return <div key={i} style={{padding: '16px 0', opacity: rk, transform: `translateY(${(1 - rk) * 16}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{width: 54, height: 54, borderRadius: 12, background: BP.p3}}/><div>
            <div style={{fontFamily: F, fontSize: 24, color: BP.dim}}>{r.who || 'employee'}</div><div style={{fontFamily: F, fontSize: 40, color: BP.text}}>{r.text}</div></div></div>
          {t >= oa && <div style={{marginLeft: 72, marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 16px', borderRadius: 999, background: 'rgba(25,184,209,.16)', border: `1px solid ${BP.blue}`, transform: `scale(${.5 + .5 * ok + .25 * Math.sin(Math.PI * ok)})`, transformOrigin: 'left center'}}>
            {r.emoji === 'thumb' ? <Thumb/> : <Smile/>}<div style={{fontFamily: M, fontSize: 26, color: BP.blue}}>1</div><div style={{fontFamily: F, fontSize: 24, color: BP.sub, marginLeft: 6}}>approved</div></div>}
        </div>; })}
    </div></Panel>
    {cap && <div style={{marginTop: 26, fontFamily: F, fontSize: 26, color: BP.dim, opacity: seg(t, a0 + .8, a0 + 1.3)}}>{cap}</div>}</Center>; };

// ---- bars: title, max, items [{label, v, s, tone, at, sub}], note
const Bars = ({t, c, at, title, max, items = [], w = 1500, note, lw = 430}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const mx = (max ?? Math.max(...items.map(i => i.v))) / .66;
  return <Center style={{opacity: k0}}>
    {title && <div style={{fontFamily: F, fontSize: 36, color: BP.sub, marginBottom: 34}}>{title}</div>}
    <div style={{width: w}}>
      {items.map((it, i) => { const ia = A(c, it.at, a0 + .4 + i * .6); if (t < ia) return <div key={i} style={{height: 108}}/>; const ik = eo(seg(t, ia, ia + .9)); const col = TONE[it.tone] || BP.blue; const lo = it.v0 != null ? it.v0 / mx : 0;
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 28, height: 108}}>
          <div style={{width: lw, flexShrink: 0, textAlign: 'right', opacity: seg(t, ia, ia + .3)}}><div style={{fontFamily: F, fontSize: 34, color: BP.text, lineHeight: 1.15}}>{it.label}</div>{it.sub && <div style={{fontFamily: F, fontSize: 22, color: BP.dim}}>{it.sub}</div>}</div>
          <div style={{flex: 1, position: 'relative', height: 58}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 26, height: 6, borderRadius: 3, background: BP.p2}}/>
            <div style={{position: 'absolute', left: `${lo * 100 * ik}%`, top: 6, height: 46, width: `${Math.max(.6, (it.v / mx - lo) * ik * 100)}%`, borderRadius: 8, background: col, boxShadow: `0 0 30px ${col}44`}}/>
            <div style={{position: 'absolute', left: `calc(${(it.v / mx) * ik * 100}% + 20px)`, top: 0, fontFamily: M, fontWeight: 500, fontSize: 44, lineHeight: '58px', color: col, whiteSpace: 'nowrap', opacity: seg(t, ia + .3, ia + .7)}}>{it.s}</div>
          </div></div>; })}
    </div>
    {note && <div style={{fontFamily: F, fontSize: 24, color: BP.dim, marginTop: 26, opacity: seg(t, a0 + 1, a0 + 1.5)}}>{note}</div>}</Center>; };

// ---- pipe: boxes [{id, label, sub, x, y, at, tone, w}], links [{a, b, at, tone, label, dash, bend}] with dots that keep flowing once drawn
const Pipe = ({t, c, nodes = [], links = []}) => { const N = Object.fromEntries(nodes.map(n => [n.id, n]));
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {links.map((l, i) => { const a = N[l.a], b = N[l.b]; if (!a || !b) return null; const at = A(c, l.at, Math.max(A(c, a.at), A(c, b.at)) + .2); const k = eo(seg(t, at, at + .8)); if (k <= 0) return null; const col = TONE[l.tone] || BP.blue;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + (l.bend || 0); const P = u => [(1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * mx + u * u * b.x, (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * my + u * u * b.y];
        let d = `M${a.x},${a.y}`; for (let s = 1; s <= 24; s++) { const u = k * s / 24; const [x, y] = P(u); d += ` L${x},${y}`; }
        const off = l.until != null && t >= A(c, l.until); const dots = k >= 1 && !off ? [0, 1, 2, 3].map(j => ((t - at) * (l.speed || .45) + j / 4) % 1) : [];
        const [lx, ly] = P(.5);
        return <g key={i} opacity={off ? .3 : 1}><path d={d} fill="none" stroke={col} strokeWidth={4} strokeDasharray={l.dash ? '10 10' : undefined} strokeLinecap="round" opacity={.55}/>
          {dots.map((u, j) => { const [x, y] = P(u); return <circle key={j} cx={x} cy={y} r={9} fill={col} opacity={Math.sin(Math.PI * u)}/>; })}
          {l.label && k > .9 && <g opacity={seg(t, at + .6, at + 1)}><rect x={lx - (l.label.length * 8.6 + 20)} y={ly - 58 + (l.ly || 0)} width={l.label.length * 17.2 + 40} height={44} rx={8} fill={BP.bg} stroke={BP.line}/>
            <text x={lx} y={ly - 27 + (l.ly || 0)} fill={col} fontFamily={M} fontSize={28} textAnchor="middle">{l.label}</text></g>}</g>; })}
    </svg>
    {nodes.map((n, i) => { const at = A(c, n.at); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const col = TONE[n.tone] || BP.line2; const w = n.w || 360;
      return <div key={i} style={{position: 'absolute', left: n.x - w / 2, top: n.y - 72, width: w, minHeight: 144, boxSizing: 'border-box', padding: '18px 16px', borderRadius: 16, background: BP.p1, border: `2px solid ${col}`, boxShadow: '0 20px 50px rgba(0,0,0,.6)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `scale(${.8 + .2 * k})`}}>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: n.s || 46, color: BP.text, textAlign: 'center', lineHeight: 1.15}}>{n.label}</div>
        {n.sub && <div style={{marginTop: 8, fontFamily: M, fontSize: 27, color: n.tone ? col : BP.sub, textAlign: 'center'}}>{n.sub}</div>}</div>; })}
  </AbsoluteFill>; };

// ---- liq: two lanes. A balance falls toward the liquidation line; lane 1 is sold out there, lane 2 goes through it
const Liq = ({t, c, at, a = {label: 'any other trader'}, b = {label: 'Alameda'}, fall, hit, pass, src}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .6)); const fa = A(c, fall, a0 + .8), ha = A(c, hit, fa + 1.4), pa = A(c, pass, ha + 1.2);
  const W = 720, H = 330, LY = 215; const Lane = ({o, alameda, x}) => { const prog = alameda ? clamp((t - pa) / 2.2) : clamp((t - fa) / (ha - fa)); const st = alameda ? pa : fa; const depth = alameda ? 1.5 : 1; let d = ''; const steps = 30; let ex = 40, ey = 70;
      for (let s = 0; s <= Math.round(steps * prog); s++) { const u = s / steps; const xx = 40 + (W - 80) * u * (alameda ? 1 : .72); const yy = 70 + (LY - 70) * depth * u + (rnd(s * 7 + (alameda ? 3 : 1)) - .5) * 14 * (s === steps ? 0 : 1); d += (s ? ' L' : 'M') + xx + ',' + Math.min(H - 14, yy); ex = xx; ey = Math.min(H - 14, yy); }
      const stopped = !alameda && t >= ha; const sk = stopped ? eo5(seg(t, ha, ha + .4)) : 0; const through = alameda && prog > .68; const tk = through ? eo5(seg(t, pa + 2.2 * .68, pa + 2.2 * .68 + .5)) : 0;
      return <div style={{position: 'absolute', left: x, top: 0, width: W}}>
        <div style={{fontFamily: F, fontWeight: 600, fontSize: 40, color: alameda ? BP.gold : BP.text, marginBottom: 12, textAlign: 'center'}}>{o.label}</div>
        <div style={{position: 'relative', width: W, height: H, background: BP.p1, border: `1px solid ${alameda ? BP.gold : BP.line}`, borderRadius: 16, overflow: 'hidden'}}>
          <svg width={W} height={H}><line x1={0} x2={W} y1={LY} y2={LY} stroke={BP.red} strokeWidth={3} strokeDasharray="12 10" opacity={alameda ? .35 + .65 * (1 - tk) : 1}/>
            <text x={18} y={LY - 12} fill={BP.red} fontFamily={M} fontSize={22} opacity={alameda ? 1 - .6 * tk : 1}>liquidation line</text>
            {t >= st && <path d={d} fill="none" stroke={alameda ? BP.gold : stopped ? BP.red : BP.green} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"/>}
            {t >= st && <circle cx={ex} cy={ey} r={9} fill={alameda ? BP.gold : stopped ? BP.red : BP.green}/>}</svg>
          {stopped && <div style={{position: 'absolute', right: 26, top: 40, padding: '10px 22px', border: `3px solid ${BP.red}`, borderRadius: 10, color: BP.red, fontFamily: M, fontWeight: 500, fontSize: 36, background: 'rgba(240,80,110,.12)', opacity: sk, transform: `scale(${1.3 - .3 * sk}) rotate(-4deg)`}}>SOLD OUT</div>}
          {through && <div style={{position: 'absolute', right: 26, top: 40, padding: '10px 22px', border: `3px solid ${BP.gold}`, borderRadius: 10, color: BP.gold, fontFamily: M, fontWeight: 500, fontSize: 36, background: 'rgba(226,179,75,.12)', opacity: tk, transform: `scale(${1.3 - .3 * tk})`}}>EXEMPT</div>}
        </div>
        <div style={{marginTop: 12, fontFamily: F, fontSize: 26, color: BP.dim, textAlign: 'center', minHeight: 34}}>{alameda ? (through ? 'the position stays open' : '') : (stopped ? 'the position is closed automatically' : '')}</div>
      </div>; };
  return <AbsoluteFill style={{opacity: k0}}><div style={{position: 'absolute', left: 190, top: 300, width: 1540, height: 480}}>
    <Lane o={a} x={0}/><Lane o={b} alameda x={820}/></div>
    {src && <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: F, fontSize: 25, color: BP.dim, opacity: seg(t, a0 + .8, a0 + 1.3)}}>{src}</div>}</AbsoluteFill>; };

// ---- cal: month, items [{d, n, ev, at}], count (show "day k of N" under the tiles)
const Cal = ({t, c, at, month, items = [], count, w = 1720}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k0 = eo5(seg(t, a0, a0 + .5)); const ats = items.map((d, i) => A(c, d.at, a0 + .4 + i * .4)); let cur = -1; ats.forEach((a, i) => { if (t >= a) cur = i; });
  const n = items.length; const gap = 14; const tw = (w - gap * (n - 1)) / n;
  return <Center style={{opacity: k0}}>
    {month && <div style={{fontFamily: F, fontSize: 34, color: BP.sub, marginBottom: 34}}>{month}</div>}
    <div style={{display: 'flex', gap}}>
      {items.map((d, i) => { const lit = t >= ats[i]; const lk = eo5(seg(t, ats[i], ats[i] + .4)); const now = i === cur; const col = d.tone ? TONE[d.tone] : BP.blue;
        return <div key={i} style={{width: tw, boxSizing: 'border-box', borderRadius: 16, padding: '18px 8px 16px', background: now || (lit && d.tone) ? col + '26' : BP.p1, border: `2px solid ${now || (lit && d.tone) ? col : lit ? BP.line2 : BP.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${now ? -12 * lk : 0}px)`}}>
          <div style={{fontFamily: M, fontSize: 22, color: lit ? BP.sub : BP.dim}}>{d.d}</div>
          <div style={{fontFamily: F, fontWeight: 600, fontSize: 68, lineHeight: 1.1, color: lit ? (now ? BP.text : BP.sub) : BP.line2}}>{d.n}</div>
          <div style={{marginTop: 6, minHeight: 56, fontFamily: F, fontSize: 22, lineHeight: 1.2, color: now ? BP.text : BP.sub, textAlign: 'center', opacity: lit ? lk : 0}}>{d.ev}</div></div>; })}
    </div>
    {count && cur >= 0 && <div style={{marginTop: 34, fontFamily: M, fontSize: 40, color: BP.text}}>day <span style={{color: BP.blue, fontWeight: 500}}>{Math.min(count, cur + 1)}</span> of {count}</div>}
  </Center>; };

// ---- mark: the name in type
const Mark = ({t, c, at, name = 'FTX', sub, s = 250}) => { const a0 = A(c, at, .2); if (t < a0) return null; const k = eo5(seg(t, a0, a0 + 1));
  return <Center><div style={{fontFamily: F, fontWeight: 700, fontSize: s, letterSpacing: '.04em', color: BP.text, opacity: k, transform: `scale(${.92 + .08 * k})`}}>{name}</div>
    <div style={{width: 260 * k, height: 8, borderRadius: 4, background: BP.blue, marginTop: 6}}/>
    {sub && <div style={{marginTop: 30, fontFamily: F, fontSize: 38, color: BP.sub, opacity: seg(t, a0 + .7, a0 + 1.3)}}>{sub}</div>}</Center>; };

export const FTK = {ticker: Ticker, sheet: Sheet, wd: Wd, post: Post, chat: Chat, bars: Bars, pipe: Pipe, liq: Liq, cal: Cal, mark: Mark};
