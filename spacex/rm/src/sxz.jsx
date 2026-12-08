// SpaceX, fourth pass (20 Nov 2026): one-off animations. Each kind here belongs to exactly one sentence of the film and is drawn full-frame (1920 x 1080).
// Nothing in this file is a logo or a document: brand marks come from real files (Logo), everything else is an original drawing.
import React from 'react';
import {clamp, seg, eo, eo5, lerp, hexA} from './lib.jsx';
import {SX, T, fadeIn, fadeUp} from './sxkit.jsx';
import {Vehicle, vw} from './sxd1.jsx';
import {Logo} from './sxd3.jsx';

const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? (c[v[0]] ?? 0) + v[1] : (c[v] ?? 0);
const P = (x, y, o = {}) => ({position: 'absolute', left: x, top: y, ...o});
const pop = (t, at, d = .4) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `scale(${lerp(.86, 1, k)})`}; };
const drop = (t, at, d = .45, from = -90) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 2), transform: `translateY(${(1 - k) * from}px)`}; };
const PAPER = '#f4f1ea', INK = '#141a21';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// an event marker, as on the webcast timeline: ring + name in tracked capitals. kind: ok | fail | wait
const Mark = ({t, at, kind = 'ok', s = 44, children, c}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .35)); const col = c || (kind === 'fail' ? SX.red : kind === 'wait' ? SX.amber : '#fff'); const d = s * .74;
  return <div style={{display: 'inline-flex', alignItems: 'center', gap: s * .36, opacity: clamp(k * 2)}}><svg width={d} height={d} viewBox="0 0 28 28" style={{transform: `scale(${lerp(1.9, 1, k)})`, flexShrink: 0, overflow: 'visible'}}><circle cx={14} cy={14} r={11.5} fill="none" stroke={col} strokeWidth={3} strokeDasharray={kind === 'wait' ? '5 5' : undefined}/>
      {kind === 'fail' ? <path d="M9,9 L19,19 M19,9 L9,19" stroke={col} strokeWidth={3} strokeLinecap="round"/> : kind === 'ok' ? <circle cx={14} cy={14} r={6.5} fill={col}/> : null}</svg>
    <T s={s * .72} w={700} up ls={s * .085} c="#fff" style={{whiteSpace: 'nowrap'}}>{children}</T></div>; };
export {Mark};
const Cap = ({children, s = 30, c = SX.sub}) => <T s={s} c={c} w={500} style={{whiteSpace: 'pre'}}>{children}</T>;

// 1:reply  "Young boy... no."  The line lands word by word; then a doorway of light narrows shut as Musk walks out.
const ZReply = ({t, cues: c, young, no, walks}) => { const a = A(c, young), b = A(c, no), w = A(c, walks); const dim = lerp(1, .32, seg(t, w - .1, w + .5));
  return <><div style={{...P(210, 190), ...fadeIn(t, .2, .5)}}><Cap>The reply, as his biographer tells it</Cap></div>
    <div style={{...P(200, 330), opacity: dim, display: 'flex', gap: 50, alignItems: 'baseline'}}>
      <div style={drop(t, a, .35, 60)}><T s={200} w={700} f="c" lh={1}>“Young boy.</T></div>
      <div style={drop(t, b, .3, 60)}><T s={200} w={700} f="c" lh={1} c={SX.red}>No.”</T></div></div>
    <div style={{...P(210, 640), ...fadeUp(t, w - .1, .4)}}><T s={84} w={700} up ls={8}>Musk walks out.</T></div>
    <div style={{...P(210, 760), width: 1500 * eo(seg(t, w, w + 2.2)), height: 4, background: '#fff'}}/></>; };

// 2:late  The slip, month by month: November 2003 was the plan, March 2006 is when it flew. 28 calendar tiles get crossed off.
const ZCal = ({t, cues: c, two, sched}) => { const a = A(c, two) - .7; const cells = []; let y = 2003, m = 10; for (let i = 0; i < 29; i++) { cells.push([y, m]); m++; if (m > 11) { m = 0; y++; } }
  const n = clamp((t - a) / 2.0) * 28; const cnt = Math.round(n); const TW = 118, TH = 104, G = 14, X0 = 250, Y0 = 250;
  return <><div style={{...P(250, 110), ...fadeIn(t, .2, .4)}}><Cap>Musk's target for the first launch</Cap></div>
    {[2003, 2004, 2005, 2006].map((yr, r) => <div key={yr} style={{...P(110, Y0 + r * (TH + 44) + 26), ...fadeIn(t, .1 + r * .08, .4)}}><T s={44} w={700} f="c" c={SX.dim}>{yr}</T></div>)}
    {cells.map(([yr, mo], i) => { const r = yr - 2003, x = X0 + mo * (TW + G), yy = Y0 + r * (TH + 44); const first = i === 0, last = i === 28; const crossed = i > 0 && i <= n && !last; const landed = last && n >= 27.5;
      return <div key={i} style={{...P(x, yy), width: TW, height: TH, ...pop(t, .15 + i * .018, .3)}}>
        <div style={{width: TW, height: TH, background: first ? SX.blue : landed ? '#fff' : crossed ? '#1d1f22' : '#17191c', border: `2px solid ${first ? SX.blue : landed ? '#fff' : '#34383e'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: landed ? `scale(${lerp(1.25, 1, eo5(seg(t, a + 2.0, a + 2.4)))})` : undefined}}>
          <T s={40} w={700} f="c" c={first ? '#fff' : landed ? INK : crossed ? '#63686f' : '#a3a8ae'} up ls={2}>{MON[mo]}</T></div>
        {crossed && <svg width={TW} height={TH} style={{position: 'absolute', left: 0, top: 0}}><line x1={14} y1={TH - 14} x2={14 + (TW - 28) * clamp((n - i + 1))} y2={TH - 14 - (TH - 28) * clamp((n - i + 1))} stroke={SX.red} strokeWidth={6} strokeLinecap="round"/></svg>}</div>; })}
    <div style={{...P(X0 + 10 * (TW + G) - 300, Y0 + 22), width: 270, textAlign: 'right', ...fadeIn(t, .5, .4)}}><T s={44} w={700} f="c" c={SX.blue}>the plan →</T></div>
    <div style={{...P(X0 + 3 * (TW + G) + 10, Y0 + 3 * (TH + 44) + 22), ...fadeUp(t, a + 2.0, .4)}}><T s={44} w={700} f="c">March 2006: it flies</T></div>
    {t >= a && <div style={{...P(1180, 88)}}><T s={150} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}><span style={{color: SX.red}}>+{cnt}</span> months</T></div>}</>; };

// 2:y2008  The year rolls round like an odometer: 2006, 2007, and it stops on 2008.
const ZYear = ({t, cues: c, yr}) => { const a = A(c, yr) - .9; const k = eo(seg(t, a, a + .9)); const pos = lerp(0, 2, k); const S = 560, H = S * 1.02;
  return <><div style={{...P(0, 250), width: 1920, display: 'flex', justifyContent: 'center', ...fadeIn(t, 0, .4)}}>
      <T s={S} w={700} f="c" lh={1.02} style={{fontFeatureSettings: '"tnum" 1'}}>200</T>
      <div style={{height: H, overflow: 'hidden'}}><div style={{transform: `translateY(${-pos * H}px)`}}>{[6, 7, 8].map(d => <T key={d} s={S} w={700} f="c" lh={1.02} c={d === 8 ? '#fff' : SX.sub} style={{fontFeatureSettings: '"tnum" 1', filter: k > .02 && k < .98 ? 'blur(3px)' : 'none'}}>{d}</T>)}</div></div></div>
    <div style={{...P(960 - 430 * eo5(seg(t, a + .9, a + 1.6)), 850), width: 860 * eo5(seg(t, a + .9, a + 1.6)), height: 6, background: SX.red}}/></>; };

// 2:three  Three rockets standing in a row; each one goes over and is gone.
const ZThree = ({t, cues: c, r, f}) => { const a = A(c, r), b = A(c, f); const L = [['Flight 1', 'March 2006'], ['Flight 2', 'March 2007'], ['Flight 3', 'August 2008']]; const H = 400, W = vw('falcon1', H);
  return <><div style={{...P(240, 800), width: 1500, height: 4, background: hexA('#ffffff', .4), ...fadeIn(t, 0, .4)}}/>
    {L.map(([n, d], i) => { const cx = 380 + i * 480; const at = a - .15 + i * .32; const fall = b - .1 + i * .28; const k = eo(seg(t, fall, fall + .9)); const dir = 1;
      return <React.Fragment key={i}><div style={{...P(cx - W / 2, 800 - H), transformOrigin: '50% 100%', transform: `rotate(${dir * (k * 88 + (k >= 1 ? 0 : Math.sin(k * 9) * 2 * (1 - k)))}deg)`, opacity: t < at ? 0 : clamp(eo5(seg(t, at, at + .4)) * 1.6) * lerp(1, .55, seg(t, fall + .5, fall + .9))}}><Vehicle kind="falcon1" h={H}/></div>
        <div style={{...P(cx - 20, 830), width: 400, ...fadeIn(t, at + .1, .3)}}><T s={54} w={700} f="c">{n}</T><T s={32} c={SX.sub}>{d}</T></div>
        {t >= fall + .45 && <svg width={150} height={150} style={{...P(cx + 120, 520), ...pop(t, fall + .45, .3)}}><path d="M22,22 L128,128 M128,22 L22,128" stroke={SX.red} strokeWidth={20} strokeLinecap="round"/></svg>}</React.Fragment>; })}</>; };

// 3:ratsat  The nose cone opens. No satellite inside: a block of aluminium the shape of a hexagon, 165 kilos of it.
const ZRatsat = ({t, cues: c, cust, kg, rat}) => { const a = A(c, cust), b = A(c, kg), r = A(c, rat); const op = eo(seg(t, a - .3, a + .9)); const n = Math.round(lerp(0, 165, eo(seg(t, b - .4, b + .5))));
  const half = (dir) => <svg width={220} height={560} viewBox="0 0 220 560" style={{position: 'absolute', left: dir < 0 ? 0 : 220, top: 0, transformOrigin: dir < 0 ? '0% 100%' : '100% 100%', transform: `rotate(${dir * op * 17}deg) translateX(${dir * op * 30}px)`}}>
    <defs><linearGradient id={`rsg${dir}`} x1="0" x2="1"><stop offset="0%" stopColor={dir < 0 ? '#8d97a2' : '#e9edf1'}/><stop offset="100%" stopColor={dir < 0 ? '#f7f9fb' : '#7f8994'}/></linearGradient></defs>
    <path d={dir < 0 ? 'M220,0 C90,60 14,230 10,560 L220,560 Z' : 'M0,0 C130,60 206,230 210,560 L0,560 Z'} fill={`url(#rsg${dir})`} stroke="#0b1016" strokeWidth={3}/></svg>;
  return <><div style={{...P(250, 170), width: 440, height: 560, ...fadeIn(t, 0, .5)}}>
      <div style={{position: 'absolute', left: 135, top: 250, width: 170, height: 250, opacity: seg(t, a - .1, a + .4)}}><svg width={170} height={250}><defs><linearGradient id="hexg" x1="0" x2="1"><stop offset="0%" stopColor="#6c7681"/><stop offset="33%" stopColor="#cfd6dd"/><stop offset="66%" stopColor="#9aa4af"/><stop offset="100%" stopColor="#59636e"/></linearGradient></defs>
        <rect x={0} y={0} width={170} height={250} fill="url(#hexg)" stroke="#0b1016" strokeWidth={3}/><line x1={46} y1={0} x2={46} y2={250} stroke="#39424d" strokeWidth={2}/><line x1={124} y1={0} x2={124} y2={250} stroke="#39424d" strokeWidth={2}/></svg>
        <div style={{position: 'absolute', left: 0, top: 96, width: 170, textAlign: 'center'}}><T s={30} w={700} f="c" c="#1b232c" up ls={3}>Ratsat</T></div></div>
      {half(-1)}{half(1)}
      <div style={{position: 'absolute', left: 60, top: 560, width: 320, height: 150, background: 'linear-gradient(90deg, #8e98a3, #ffffff 34%, #e3e8ed 60%, #7c8691)', border: '3px solid #0b1016'}}/></div>
    <div style={{...P(860, 220), ...fadeUp(t, a, .4)}}><T s={78} w={700} f="c">customers on board: <span style={{color: SX.blue}}>0</span></T></div>
    {t >= b - .4 && <div style={P(852, 350)}><T s={280} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>{n}<span style={{color: SX.blue}}> kg</span></T></div>}
    <div style={{...P(862, 680), ...fadeUp(t, r - .5, .4)}}><T s={58} c={SX.sub}>of dead weight, nicknamed <span style={{color: SX.blue}}>Ratsat</span></T></div></>; };

// 4:back  The tape runs backwards under a fixed playhead: from December 2008 to August 2006.
const ZRewind = ({t, cues: c, back}) => { const a = A(c, back) - .15; const k = eo(seg(t, a, a + 1.5)); const M0 = 2008 * 12 + 11, M1 = 2006 * 12 + 7; const mo = lerp(M0, M1, k); const PX = 62; const yr = Math.floor(Math.round(mo) / 12), mi = Math.round(mo) % 12;
  const ticks = []; for (let m = M1 - 22; m <= M0 + 22; m++) ticks.push(m); const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return <><div style={{...P(0, 170), width: 1920, textAlign: 'center'}}><T s={360} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1', filter: k > .03 && k < .97 ? 'blur(2.5px)' : 'none'}}>{yr}</T></div>
    <div style={{...P(0, 560), width: 1920, textAlign: 'center'}}><T s={60} w={700} c={SX.sub}>{FULL[mi]}</T></div>
    <div style={{...P(0, 700), width: 1920, height: 190, overflow: 'hidden', ...fadeIn(t, 0, .4)}}><div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 190, background: '#0e0f11', borderTop: '3px solid #34383e', borderBottom: '3px solid #34383e'}}/>
      {ticks.map(m => { const x = 960 + (m - mo) * PX; if (x < -80 || x > 2000) return null; const jan = m % 12 === 0;
        return <div key={m} style={{position: 'absolute', left: x, top: 0}}><div style={{position: 'absolute', left: -1.5, top: 0, width: jan ? 5 : 3, height: jan ? 190 : 56, background: jan ? '#fff' : '#555a61'}}/>
          {jan && <div style={{position: 'absolute', left: 16, top: 104}}><T s={58} w={700} f="c">{m / 12}</T></div>}{!jan && <div style={{position: 'absolute', left: -22, top: 64, width: 44, textAlign: 'center'}}><T s={22} w={700} c="#7b8087" up>{MON[m % 12]}</T></div>}</div>; })}</div>
    <div style={{...P(956, 672), width: 8, height: 246, background: SX.blue, borderRadius: 4}}/>
    <svg width={160} height={90} style={{...P(300, 300), opacity: k > 0 && k < 1 ? .55 + .45 * (Math.floor(t * 6) % 2) : .25}}><path d="M70,8 L10,45 L70,82 Z M150,8 L90,45 L150,82 Z" fill="#fff"/></svg></>; };

// 6:strut  One steel strut, drawn across the whole frame. It lets go in the middle; then six months with no Falcon 9 on the pad.
const ZStrut = ({t, cues: c, strut, six}) => { const a = A(c, strut) - .1, b = A(c, six) - .3; const k = eo5(seg(t, a, a + .5)); const sh = t >= a && t < a + .35 ? Math.sin(t * 90) * 5 : 0;
  const rod = (x0, x1, dir) => <g transform={`translate(${dir * k * 34 + sh},${k * (dir < 0 ? 22 : 46)}) rotate(${dir * k * (dir < 0 ? 5 : 8)} ${dir < 0 ? x0 : x1} 300)`}>
    <rect x={x0} y={262} width={x1 - x0} height={76} fill="url(#stg)" stroke="#0b1016" strokeWidth={3}/>
    <circle cx={dir < 0 ? x0 : x1} cy={300} r={78} fill="url(#stg)" stroke="#0b1016" strokeWidth={3}/><circle cx={dir < 0 ? x0 : x1} cy={300} r={30} fill="#05080c" stroke="#0b1016" strokeWidth={3}/></g>;
  return <><div style={{...P(210, 110), ...fadeIn(t, .2, .4)}}><Cap>One steel strut, holding a helium bottle inside the second-stage oxygen tank</Cap></div>
    <svg width={1920} height={600} style={{...P(0, 90), ...fadeIn(t, .1, .5)}}><defs><linearGradient id="stg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7d8792"/><stop offset="35%" stopColor="#f2f5f8"/><stop offset="70%" stopColor="#a9b3bd"/><stop offset="100%" stopColor="#59636e"/></linearGradient></defs>
      {rod(260, 962, -1)}{rod(968, 1660, 1)}
      {t >= a && [0, 1, 2, 3, 4, 5].map(i => { const kk = eo(seg(t, a, a + .7)); const ang = -2.4 + i * .95; return <rect key={i} x={962 + Math.cos(ang) * kk * (90 + i * 22)} y={296 + Math.sin(ang) * kk * (70 + i * 16) + kk * kk * 60} width={10 + i * 2} height={7} fill="#cfd6dd" opacity={1 - kk} transform={`rotate(${i * 50 + kk * 200} ${962 + Math.cos(ang) * kk * 90} 300)`}/>; })}
      {t >= a && <g opacity={seg(t, a, a + .15) * (1 - seg(t, a + .5, a + 1.0))}>{[-1, 1].map(d => <path key={d} d={`M965,${300 + d * 40} l${d * 26},${d * 46} l-22,6 l${d * 30},${d * 50}`} fill="none" stroke={SX.amber} strokeWidth={6} strokeLinecap="round"/>)}</g>}</svg>
    <div style={P(700, 520)}><Mark t={t} at={a + .3} kind="fail" s={62}>The likely cause</Mark></div>
    {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => { const at = b + i * .13; return <div key={m} style={{...P(250 + i * 168, 660), width: 150, height: 150, ...pop(t, at, .3)}}>
      <div style={{width: 150, height: 150, background: '#0e0f11', border: '2px solid #4a4e54', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}><T s={50} w={700} f="c" c="#989da4" up>{m}</T><T s={24} c={SX.dim}>2015</T></div>
      <svg width={150} height={150} style={{position: 'absolute', left: 0, top: 0}}><line x1={22} y1={128} x2={22 + 106 * seg(t, at + .12, at + .3)} y2={128 - 106 * seg(t, at + .12, at + .3)} stroke="#fff" strokeWidth={8} strokeLinecap="round"/></svg></div>; })}
    <div style={{...P(1300, 640), ...fadeUp(t, b + .3, .4)}}><T s={170} w={700} f="c" lh={1}>6 months</T><T s={40} c={SX.sub} style={{marginTop: 6}}>before a Falcon 9 flies again</T></div></>; };

// 8:deadline  The instruction set in the site's own capitals over a real launch; under it a webcast-style timeline of the twelve months they were given.
const ZDeadline = ({t, cues: c, one, mid}) => { const a = A(c, one) - .2, b = A(c, mid) - .5; const k = eo(seg(t, b, b + 1.6)); const cells = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']; const X0 = 170, W = 1580, st = W / 11;
  return <><div style={{...P(170, 250), ...fadeIn(t, a, .4)}}><T s={34} up ls={6} w={700} c="#dfe3e8">One instruction</T></div>
    <div style={{...P(164, 310), ...fadeUp(t, b + .1, .45)}}><T s={150} w={700} up ls={10} lh={1.05} style={{textShadow: '0 10px 50px rgba(0,0,0,.85)', whiteSpace: 'pre'}}>Launch by mid-2019</T></div>
    <div style={{...P(X0, 700), width: W, height: 4, background: hexA('#ffffff', .3), ...fadeIn(t, a, .4)}}/><div style={{...P(X0, 699), width: W * k, height: 6, background: '#fff'}}/>
    {cells.map((m, i) => { const on = k * 11 >= i - .01; return <React.Fragment key={i}><div style={{...P(X0 + i * st - 11, 691), width: 22, height: 22, borderRadius: 11, background: on ? '#fff' : '#060607', border: `3px solid ${on ? '#fff' : hexA('#ffffff', .55)}`, boxSizing: 'border-box', ...fadeIn(t, a + i * .03, .3)}}/>
      <div style={{...P(X0 + i * st - 60, 730), width: 120, textAlign: 'center', ...fadeIn(t, a + i * .03, .3)}}><T s={24} w={700} up ls={3} c={on ? '#fff' : SX.dim}>{m}</T><T s={18} c={SX.dim}>{i < 6 ? 2018 : 2019}</T></div></React.Fragment>; })}
    <div style={{...P(X0 + W - 110, 640), width: 220, textAlign: 'center', ...fadeIn(t, b + 1.5, .3)}}><T s={26} w={700} up ls={4}>Launch</T></div></>; };

// 9:six  Injuries per hundred workers, as a hundred workers: 0.8 of one dot for the industry, 4.8 at the Starship site.
const ZPer100 = ({t, cues: c, rate, six}) => { const a = A(c, rate) - .3, b = A(c, six) - .5; const grid = (x0, v, at, col, title, big) => { const k = eo(seg(t, at + .2, at + 1.2)) * v;
    return <><div style={{...P(x0, 190), ...fadeIn(t, at - .1, .4)}}><T s={40} w={700}>{title}</T></div>
      <svg width={520} height={520} style={{...P(x0, 270), ...fadeIn(t, at - .1, .4)}}>{Array.from({length: 100}, (_, i) => { const cx = 26 + (i % 10) * 52, cy = 26 + Math.floor(i / 10) * 52; const f = clamp(k - i);
        return <g key={i}><circle cx={cx} cy={cy} r={19} fill="#2a2d31"/>{f > 0 && <path d={f >= 1 ? `M${cx - 19},${cy} a19,19 0 1,0 38,0 a19,19 0 1,0 -38,0` : `M${cx},${cy} L${cx},${cy - 19} A19,19 0 ${f > .5 ? 1 : 0},1 ${cx + 19 * Math.sin(f * 2 * Math.PI)},${cy - 19 * Math.cos(f * 2 * Math.PI)} Z`} fill={col}/>}</g>; })}</svg>
      {t >= at && <div style={{...P(x0 + 560, 420)}}><T s={big} w={700} f="c" lh={1} c={col} style={{fontFeatureSettings: '"tnum" 1'}}>{k.toFixed(1)}</T></div>}</>; };
  return <><div style={{...P(190, 100), ...fadeIn(t, .2, .4)}}><Cap>injuries per 100 workers, 2022</Cap></div>
    {grid(190, .8, a, '#aeb8c4', 'The space industry average', 150)}{grid(1010, 4.8, b, SX.red, "SpaceX's Starship site, Brownsville", 210)}
    <div style={{...P(1010, 830), ...fadeUp(t, b + 1.1, .4)}}><T s={64} w={700} f="c">about <span style={{color: SX.red}}>six times</span> the average</T></div></>; };

// 9:prove  Two halves of one machine: the booster, already caught; the ship, still an outline.
const ZHalves = ({t, cues: c, ship, diff}) => { const s = A(c, ship) - .3, d = A(c, diff); const o = lerp(1, .0, seg(t, d + .2, d + 1.6)); const BH = 620, SH = 440; const dash = (t * 18) % 28;
  return <div style={{opacity: o}}><div style={{...P(300, 820), width: 1320, height: 4, background: hexA('#ffffff', .4)}}/>
    <div style={{...P(560 - vw('booster', BH) / 2, 820 - BH), ...fadeIn(t, .2, .5)}}><Vehicle kind="booster" h={BH}/></div>
    <div style={P(700, 400)}><Mark t={t} at={.6} kind="ok" s={70}>Booster</Mark></div><div style={{...P(766, 480), ...fadeIn(t, .8, .4)}}><T s={38} c={SX.sub}>caught by the tower, October 2024</T></div>
    <div style={{...P(1280 - vw('ship', SH) / 2, 820 - SH), ...fadeIn(t, s, .5)}}><Vehicle kind="ship" h={SH} c="#dfe6ee" sw={3} dash={`14 ${14}`} /></div>
    <div style={P(1400, 400)}><Mark t={t} at={s + .2} kind="wait" s={70}>Ship</Mark></div><div style={{...P(1466, 480), ...fadeIn(t, s + .4, .4)}}><T s={38} c={SX.amber}>not yet</T></div></div>; };

// 11:osov  What the funds asked for, set in type, and struck through. What SpaceX kept, underneath.
const ZOsov = ({t, cues: c, ask, no}) => { const a = A(c, ask), b = A(c, no) - .25; const k = eo5(seg(t, b, b + .45));
  return <><div style={{...P(0, 150), width: 1920, textAlign: 'center', ...fadeIn(t, a - .2, .4)}}><Cap s={36}>what the funds asked for</Cap></div>
    <div style={{...P(0, 210), width: 1920, display: 'flex', justifyContent: 'center', ...fadeUp(t, a, .45)}}><div style={{position: 'relative'}}><T s={220} w={700} f="c" lh={1.05} c={k > .5 ? '#7c8794' : '#fff'}>1 share = 1 vote</T>
      <div style={{position: 'absolute', left: -30, top: 128, width: `calc((100% + 60px) * ${k})`, height: 18, background: SX.red, borderRadius: 9, transform: 'rotate(-1deg)', transformOrigin: '50% 50%'}}/></div></div>
    <div style={{...P(0, 560), width: 1920, textAlign: 'center', ...fadeIn(t, b + .5, .4)}}><Cap s={36}>what SpaceX kept</Cap></div>
    <div style={{...P(0, 620), width: 1920, display: 'flex', justifyContent: 'center', gap: 90, ...fadeUp(t, b + .6, .45)}}>
      <T s={110} w={700} f="c" c={SX.sub}>Class A: 1 vote</T><T s={110} w={700} f="c">Class B: <span style={{color: SX.blue}}>10 votes</span></T></div></>; };

// 11:cash  Two piles, a billion dollars a block: fifty-one of cash, thirty-nine of debt.
const ZPiles = ({t, cues: c, cash, debt}) => { const a = A(c, cash) - .6, b = A(c, debt) - .6; const BW = 70, BH = 60, G = 8;
  const pile = (x0, n, at, col) => Array.from({length: n}, (_, i) => { const r = Math.floor(i / 10), cI = i % 10; const st = at + i * (1.2 / n); return <div key={i} style={{...P(x0 + cI * (BW + G), 760 - (r + 1) * (BH + G)), width: BW, height: BH, background: col, boxShadow: 'inset 0 -8px 0 rgba(0,0,0,.2), inset 0 3px 0 rgba(255,255,255,.2)', ...drop(t, st, .25, -120)}}/>; });
  return <><div style={{...P(190, 100), ...fadeIn(t, .2, .4)}}><Cap>30 September 2026 · one block is a billion dollars</Cap></div>
    <div style={{...P(150, 764), width: 1620, height: 4, background: hexA('#ffffff', .4)}}/>
    {pile(170, 51, a, SX.green)}{pile(1000, 39, b, SX.red)}
    {t >= a && <div style={{...P(164, 790)}}><T s={130} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1'}}>${lerp(0, 51.3, eo(seg(t, a, a + 1.2))).toFixed(1)}<span style={{color: SX.green}}>B</span><span style={{fontSize: 46, fontWeight: 500, color: SX.sub}}>  cash</span></T></div>}
    {t >= b && <div style={{...P(994, 790)}}><T s={130} w={700} f="c" lh={1} style={{fontFeatureSettings: '"tnum" 1'}}>${lerp(0, 38.8, eo(seg(t, b, b + 1.2))).toFixed(1)}<span style={{color: SX.red}}>B</span><span style={{fontSize: 46, fontWeight: 500, color: SX.sub}}>  debt and leases</span></T></div>}</>; };

// 2:boat  The commute: the island where the engineers sleep, the island with the rocket on it, and the boat between them. A sketch, not a chart.
const ZBoat = ({t, cues: c, army, live, boat}) => { const a = A(c, army), l = A(c, live) - .3, b = A(c, boat) - .4; const ph = t < b ? 0 : ((t - b) / 3.2) % 2; const u = ph < 1 ? eo(ph) : 1 - eo(ph - 1); const bx = lerp(250, 640, u), by = lerp(770, 330, u) - Math.sin(u * Math.PI) * 60;
  return <div style={{...P(0, 0), width: 860, height: 1080}}><svg width={860} height={1080} style={P(0, 0)}>
      <defs><radialGradient id="seaG" cx="50%" cy="50%" r="60%"><stop offset="0%" stopColor="#0d2a44"/><stop offset="100%" stopColor="#061321" stopOpacity="0"/></radialGradient></defs>
      <rect x={60} y={150} width={780} height={800} fill="url(#seaG)"/>
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${120 + i * 40},${260 + i * 150} q40,-18 80,0 t80,0 t80,0`} fill="none" stroke={hexA('#7fb6e6', .22)} strokeWidth={3} transform={`translate(${Math.sin(t * .6 + i) * 14},0)`}/>)}
      <g opacity={seg(t, l, l + .5)}><path d="M150,830 C150,770 230,740 300,756 C370,772 400,820 372,860 C344,900 250,910 196,892 C166,882 150,860 150,830 Z" fill="#c9b88a" stroke="#0b1016" strokeWidth={3}/><path d="M190,826 C196,790 250,776 300,786 C340,794 356,822 340,846 C316,880 204,880 190,826 Z" fill="#5d8a55"/></g>
      <g opacity={seg(t, .2, .7)}><path d="M610,290 C612,262 650,250 682,258 C714,266 724,292 708,312 C690,334 630,334 616,316 C611,309 609,300 610,290 Z" fill="#c9b88a" stroke="#0b1016" strokeWidth={3}/><path d="M632,292 C634,276 656,270 676,274 C694,278 700,292 690,304 C678,316 640,314 632,292 Z" fill="#5d8a55"/></g>
      <path d="M270,760 Q380,470 640,330" fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="3 16" strokeLinecap="round" opacity={seg(t, b - .2, b + .4) * .8}/>
      {t >= b && <g transform={`translate(${bx},${by})`}><path d="M-26,0 L26,0 L18,14 L-18,14 Z" fill="#fff" stroke="#0b1016" strokeWidth={3}/><rect x={-8} y={-12} width={16} height={12} fill="#fff" stroke="#0b1016" strokeWidth={3}/><path d={`M-34,10 q-14,6 -30,2`} fill="none" stroke="#fff" strokeWidth={3} opacity={.6}/></g>}</svg>
    <div style={{...P(650 - vw('falcon1', 150) / 2, 135), ...fadeIn(t, .3, .5)}}><Vehicle kind="falcon1" h={150}/></div>
    <div style={{...P(480, 356), ...fadeIn(t, .5, .4)}}><T s={46} w={700} f="c">Omelek</T><T s={28} c={SX.sub}>the launch pad</T></div>
    <div style={{...P(150, 930), ...fadeIn(t, l + .2, .4)}}><T s={46} w={700} f="c">Kwajalein</T><T s={28} c={SX.sub}>where the engineers live</T></div>
    <div style={{...P(150, 100), ...fadeIn(t, a - .2, .4)}}><Cap>Reagan Test Site, US Army</Cap></div></div>; };

export const KINDZ = {zreply: p => <ZReply {...p}/>, zcal: p => <ZCal {...p}/>, zyear: p => <ZYear {...p}/>, zthree: p => <ZThree {...p}/>, zratsat: p => <ZRatsat {...p}/>, zrewind: p => <ZRewind {...p}/>,
  zstrut: p => <ZStrut {...p}/>, zdeadline: p => <ZDeadline {...p}/>, zper100: p => <ZPer100 {...p}/>, zhalves: p => <ZHalves {...p}/>, zosov: p => <ZOsov {...p}/>, zpiles: p => <ZPiles {...p}/>, zboat: p => <ZBoat {...p}/>};
