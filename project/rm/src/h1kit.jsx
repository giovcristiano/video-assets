import React from 'react';
import {AbsoluteFill, Img, staticFile, random} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, sp, hexA} from './lib.jsx';
import {K, FILL, Overlay, Clip, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Roll, glowTS} from './v6kit.jsx';

export const AMB = '#ffc24a';
export const Center = ({children, style}) => <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>;
const gr = (b, sat, blur) => `brightness(${b}) contrast(1.2) saturate(${sat})${blur ? ` blur(${blur}px)` : ''}`;

// full-frame photo / illustration / clip: graded dark, always drifting, vignetted
export const Bg = ({t, dur, src, vid, from = 1.06, to = 1.17, x, y, b = .55, sat = .75, blur = 0, wash, washA = .55, vfrom = 0, origin, op = 1, vig = .72}) =>
  <AbsoluteFill style={{opacity: op, background: '#000'}}>
    <Cam t={t} dur={dur} from={from} to={to} x={x} y={y} origin={origin}>
      {vid ? <Clip src={`a/video/${vid}.mp4`} from={vfrom} filter={gr(Math.max(b, .5), Math.max(sat, .9), blur)}/> : /a\/ill\//.test(src || '') ? <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 45%, #1b1815 0%, #0b0a09 75%)'}}/>   /* v7: AI illustrations removed */
        : <Img src={staticFile(src)} style={{...FILL, objectFit: 'cover', filter: gr(Math.max(b, .5), Math.max(sat, .9), blur)}}/>}
    </Cam>
    {wash && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.12), rgba(0,0,0,.55))'}}/>}   {/* v7: no colour washes, real colour */}
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 32%, rgba(0,0,0,${vig}) 100%)`}}/>
  </AbsoluteFill>;
export const ill = n => `a/ill/${n}.jpg`;
export const ph = n => `a/photos/${n}.jpg`;

// small tracked label (place, date, source)
export const Tag = ({t, at = 0, children, c = K.clay, s = 34, style}) => <div style={{...rise(t, at, .4, 14), ...style}}><Tx s={s * .86} w={600} ls={s * .1} c={c} style={{marginRight: -s * .1}}>{children}</Tx></div>;

export const Chip = ({children, c = K.ivory, s = 34, strike = 0, fill, icon, style}) =>
  <div style={{border: `1.5px solid ${hexA(c, .55)}`, borderRadius: s * .38, padding: `${s * .4}px ${s * .7}px`, background: fill || 'rgba(22,20,18,.92)', position: 'relative', display: 'flex', alignItems: 'center', gap: s * .42, ...style}}>
    {icon && <Mask name={icon} size={s * 1.05} c={c}/>}
    <Tx s={s * .9} w={700} ls={s * .03} c={strike ? hexA(c, .45) : c}>{children}</Tx>
    {strike > 0 && <div style={{position: 'absolute', left: '5%', top: '50%', height: 3, width: `${90 * strike}%`, background: K.red}}/>}
  </div>;

// rolling money / number that lands with a hit
const UNIT = {BILLION: 'B', MILLION: 'M', TRILLION: 'T'};
export const Money = ({t, at, land, from = 0, to, dec = 0, unit, small, s = 300, c = K.clay, g = K.clayD, pre = '$', suf = ''}) => {
  if (t < at) return null;
  const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const landed = t >= land; const u = UNIT[unit];
  const txt = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
  return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${landed ? lerp(1.04, 1, eo5(seg(t, land, land + .35))) : 1})`}}>
    {small && <div style={{opacity: .8 * seg(t, at, at + .3), marginBottom: s * .05}}>{small}</div>}
    <div style={{display: 'flex', alignItems: 'baseline', gap: s * .1, fontFamily: 'Inter', fontWeight: 740, fontSize: s * .94, letterSpacing: -s * .032, lineHeight: 1, color: K.ivory, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 50px rgba(0,0,0,.6)'}}>
      <span>{pre.replace('−', '−')}{txt}{suf}{u && <span style={{color: K.clayD}}>{u}</span>}</span>
      {unit && !u && <span style={{fontSize: s * .34, color: K.clayD, letterSpacing: 0, fontWeight: 650}}>{unit.toLowerCase()}</span>}
    </div>
  </div>;
};

// month over a big rolling number, underline draws when it lands
export const DateCard = ({t, top, v, from, a = .2, b = 1.0, c = K.clay, s = 300, sub, pad = 0}) => {
  const k = eo(seg(t, a, b)); const val = from === undefined ? v : Math.round(lerp(from, v, k)); const landed = t >= b;
  return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    {top && <div style={rise(t, a - .1, .5, 24)}><Tx s={s * .2} w={700} ls={s * .09} c={hexA(K.ivory, .8)} style={{marginRight: -s * .09}}>{top}</Tx></div>}
    <div style={{transform: `scale(${landed ? lerp(1.08, 1, eo5(seg(t, b, b + .35))) : 1})`, marginTop: s * .06}}>
      <Roll v={pad ? String(val).padStart(pad, '0') : val} moving={!landed && from !== undefined} s={s} style={{textShadow: landed ? glowTS(c, s * .5) : 'none'}}/></div>
    <div style={{width: s * 1.7 * eo5(seg(t, b, b + .5)), height: 5, background: c, boxShadow: `0 0 20px ${c}`, marginTop: s * .05}}/>
    {sub && <div style={{marginTop: s * .09, ...rise(t, b + .2, .4, 16)}}><Tx s={s * .15} w={700} ls={s * .05} c={c} style={{marginRight: -s * .05}}>{sub}</Tx></div>}
  </div>;
};

// paper document on the dark stage, optional stamp
export const Paper = ({t, title, date, name, rows = [86, 92, 70, 80], stamp, stampAt = 99, w = 1040, h = 600, rot = -3, sc = K.red, children, inAt = 0}) =>
  <div style={{width: w, height: h, background: 'linear-gradient(180deg,#ece5d8,#d9d0c0)', borderRadius: 6, transform: `rotateX(16deg) rotateZ(${rot}deg) translateY(${(1 - eo5(seg(t, inAt, inAt + .5))) * 800}px)`,
    boxShadow: '0 50px 110px rgba(0,0,0,.8)', padding: '46px 62px', position: 'relative', color: '#191613'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid #191613', paddingBottom: 14}}>
      <Tx s={24} w={800} ls={3} c="#191613" style={{textShadow: 'none'}}>{title}</Tx><Tx s={24} w={600} ls={2} c="#191613" style={{textShadow: 'none'}}>{date}</Tx></div>
    {name && <Tx s={58} w={800} ls={-1} c="#191613" font="Fraunces" style={{textShadow: 'none', marginTop: 38}}>{name}</Tx>}
    {rows.map((r, i) => <div key={i} style={{height: 15, background: '#c4baa8', marginTop: i ? 22 : 40, width: `${r}%`}}/>)}
    {children}
    {stamp && t >= stampAt && <div style={{position: 'absolute', left: '50%', top: '60%', transform: `translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.6, 1, eo5(seg(t, stampAt, stampAt + .14)))})`,
      border: `11px solid ${sc}`, outline: `3px solid ${sc}`, outlineOffset: 8, padding: '12px 30px', WebkitMaskImage: `url(${staticFile('grunge.png')})`, maskImage: `url(${staticFile('grunge.png')})`, WebkitMaskSize: 'cover', maskSize: 'cover'}}>
      <Tx s={Math.min(92, 1500 / stamp.length)} w={900} c={sc} ls={2} style={{textShadow: 'none'}}>{stamp}</Tx></div>}
  </div>;

// row of people seen from behind, rising one by one
export const SilRow = ({t, at, n = 7, step = .16, c = K.clay, h = 470, y = -30, xs, spread = 11}) => <>{Array.from({length: n}, (_, i) => {
  const x = xs ? xs[i] : 50 + (i - (n - 1) / 2) * spread; const k = eo5(seg(t, at + i * step, at + i * step + .45));
  return <div key={i} style={{position: 'absolute', left: `${x}%`, bottom: y - (1 - k) * 260, height: h * (1 + .12 * Math.sin(i * 2.3)), transform: `translateX(-50%) scaleX(${i % 2 ? -1 : 1})`, opacity: clamp(k * 2),
    filter: `drop-shadow(0 -4px 16px ${hexA(c, .55)})`}}><Img src={staticFile('a/sil/behind.png')} style={{height: '100%', filter: 'brightness(.22)'}}/></div>; })}</>;

// race track: dots running right; pos(t) in 0..1
export const Track = ({t, runners, y = 620, x0 = 220, x1 = 1700, label, labelAt = 0}) => <>
  <div style={{...abs(x0, y - 3), width: x1 - x0, height: 6, background: '#6b5f55', borderRadius: 3}}/>
  {Array.from({length: 17}, (_, i) => <div key={i} style={{...abs(x0 + i * (x1 - x0) / 16, y - 16), width: 3, height: 32, background: '#4a4038'}}/>)}
  {label && <div style={{...abs(x1, y - 150), transform: 'translateX(-100%)', opacity: seg(t, labelAt, labelAt + .4), display: 'flex', alignItems: 'center', gap: 14}}><Tx s={40} w={800} ls={8} c={K.ivory}>{label}</Tx><Tx s={54} w={900} c={K.ivory}>→</Tx></div>}
  {runners.map((r, i) => { const x = lerp(x0, x1, clamp(r.pos));
    return <div key={i} style={{...abs(x, y + (r.dy || 0)), transform: 'translate(-50%,-50%)'}}>
      <div style={{position: 'absolute', right: '50%', top: '50%', width: 220 * (r.v || .5), height: 6, marginTop: -3, background: `linear-gradient(90deg, transparent, ${hexA(r.c, .7)})`}}/>
      {r.icon ? <GIcon name={r.icon} size={r.s || 84} c={r.c}/> : <div style={{width: r.s || 34, height: r.s || 34, borderRadius: '50%', background: r.c, boxShadow: `0 0 26px ${r.c}`}}/>}
      {r.name && <div style={{position: 'absolute', left: '50%', top: -70, transform: 'translateX(-50%)'}}><Tx s={36} w={900} ls={4} c={r.c}>{r.name}</Tx></div>}
    </div>; })}
</>;

// boxed node for diagrams
export const Node = ({x, y, w = 420, children, c = K.ivory, fx, sub, icon, s = 34}) => <P x={x} y={y} c fx={fx}>
  <div style={{width: w, border: `2.5px solid ${hexA(c, .85)}`, borderRadius: 16, padding: '22px 18px', background: 'rgba(12,10,9,.9)', boxShadow: `0 0 40px ${hexA(c, .28)}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
    {icon && <Mask name={icon} size={54} c={c}/>}
    <Tx s={s} w={800} ls={3} c={c}>{children}</Tx>{sub && <Tx s={22} w={600} ls={2} c={K.grey}>{sub}</Tx>}</div></P>;
export const Line = ({x1, y1, x2, y2, k = 1, c = K.ivory, w = 3, dash, cut = 0}) => <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
  <line x1={x1} y1={y1} x2={lerp(x1, x2, k * (1 - cut))} y2={lerp(y1, y2, k * (1 - cut))} stroke={cut > 0 ? K.red : c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" style={{filter: `drop-shadow(0 0 6px ${cut > 0 ? K.red : c})`}}/></svg>;

// two-pan balance drawn as a beam that tilts (deg > 0 = right side down)
export const Balance = ({t, deg = 0, left, right, x = 960, y = 470, w = 900}) => <div style={{...abs(x, y), width: 0, height: 0}}>
  <div style={{position: 'absolute', left: -5, top: 0, width: 10, height: 330, background: '#6b5f55', borderRadius: 5}}/>
  <div style={{position: 'absolute', left: -110, top: 322, width: 220, height: 12, background: '#6b5f55', borderRadius: 6}}/>
  <div style={{position: 'absolute', left: -w / 2, top: -6, width: w, height: 12, background: K.ivory, borderRadius: 6, transform: `rotate(${deg}deg)`, boxShadow: '0 0 20px rgba(255,255,255,.3)'}}/>
  {[[-1, left], [1, right]].map(([sgn, el], i) => { const dy = Math.sin(deg * Math.PI / 180) * (w / 2) * sgn; const dx = Math.cos(deg * Math.PI / 180) * (w / 2) * sgn;
    return <div key={i} style={{position: 'absolute', left: dx, top: dy, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: 3, height: 110, background: '#8d8378'}}/>{el}</div>; })}
</div>;

// big line of text with one accent (children of Tx), placed by y
export const Say = ({t, at, y = 540, s = 110, children, glow, c, d = .3, x = 960, w = 900, font, it}) => <P x={x} y={y} c fx={pop(t, at, d)}><Tx s={s} w={w} c={c} glow={glow} font={font} it={it}>{children}</Tx></P>;
export const A = ({c = K.clay, children}) => <span style={{color: c}}>{children}</span>;

// vertical bars with value labels
export const Bars = ({t, items, base = 820, maxH = 520, w = 190, gap = 120, x = 960, max}) => { const m = max || Math.max(...items.map(i => i.v)); const tw = items.length * w + (items.length - 1) * gap;
  return <>{items.map((it, i) => { const k = eo(seg(t, it.at, it.at + .9)); const h = Math.max(6, maxH * it.v / m) * k; const bx = x - tw / 2 + i * (w + gap);
    return <div key={i} style={{opacity: t < it.at ? 0 : 1}}>
      <div style={{...abs(bx, base - h), width: w, height: h, background: `linear-gradient(180deg, ${it.c}, ${hexA(it.c, .35)})`, borderRadius: '8px 8px 0 0', boxShadow: `0 0 40px ${hexA(it.c, .45)}`}}/>
      <div style={{...abs(bx + w / 2, base + 26), transform: 'translateX(-50%)'}}><Tx s={40} w={800} ls={4} c={K.ivory}>{it.label}</Tx></div>
      <div style={{...abs(bx + w / 2, base - h - 96), transform: 'translateX(-50%)', opacity: seg(t, (it.tat ?? it.at + .5), (it.tat ?? it.at + .5) + .4)}}><Tx s={70} w={900} c={it.c} glow={it.c}>{it.text}</Tx></div>
    </div>; })}
    <div style={{...abs(x - tw / 2 - 60, base), width: tw + 120, height: 3, background: '#4a4038'}}/></>; };

// month calendar with marked days
export const Calendar = ({t, at = 0, month, days = 30, first = 2, marks = [], x = 960, y = 560, cell = 104}) => { const rows = Math.ceil((days + first) / 7);
  return <div style={{...abs(x - cell * 3.5, y - rows * cell / 2), width: cell * 7, opacity: seg(t, at, at + .4)}}>
    <div style={{position: 'absolute', left: 0, top: -74}}><Tx s={44} w={800} ls={10} c={K.ivory}>{month}</Tx></div>
    {Array.from({length: days}, (_, i) => { const d = i + 1, p = i + first; const m = marks.find(q => q.d === d); const on = m && t >= m.at; const k = m ? eo5(seg(t, m.at, m.at + .3)) : 0;
      const ap = seg(t, at + i * .012, at + i * .012 + .2);
      return <div key={d} style={{position: 'absolute', left: (p % 7) * cell, top: Math.floor(p / 7) * cell, width: cell - 10, height: cell - 10, borderRadius: 10, border: `1.5px solid ${on ? m.c : '#3a322b'}`, background: on ? hexA(m.c, .22) : 'rgba(18,15,13,.8)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ap, boxShadow: on ? `0 0 ${30 * k}px ${m.c}` : 'none', transform: `scale(${on ? lerp(1.5, 1.12, k) : 1})`, zIndex: on ? 2 : 1}}>
        <Tx s={34} w={on ? 900 : 600} c={on ? '#fff' : '#8d8378'} ls={0}>{d}</Tx></div>; })}
  </div>; };

// chat window (the product UI as a storytelling device). rows: {who:'u'|'a', at, w:[..bar widths %], icon}
export const Chat = ({t, at = 0, rows = [], w = 1000, h = 620, c = K.clay, title = 'Claude', icon = 'claude', lock = 0, glow = .25, children}) =>
  <div style={{width: w, height: h, background: '#1f1d1b', border: '1.5px solid #4c4843', borderRadius: 26, boxShadow: `0 40px 100px rgba(0,0,0,.7), 0 0 80px ${hexA(c, glow)}`, position: 'relative', overflow: 'hidden', ...pop(t, at, .4, .9)}}>
    <div style={{height: 70, borderBottom: '1px solid #3a3632', display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px'}}><Mask name={icon} size={34} c={c}/><Tx s={30} w={600} ls={0} font="Fraunces" c={K.ivory}>{title}</Tx></div>
    <div style={{padding: '26px 30px', display: 'flex', flexDirection: 'column', gap: 22, filter: lock > 0 ? `blur(${lock * 7}px) brightness(${1 - lock * .5})` : 'none'}}>
      {rows.map((r, i) => t < r.at ? null : <div key={i} style={{alignSelf: r.who === 'u' ? 'flex-end' : 'flex-start', width: r.who === 'u' ? '52%' : '78%', background: r.who === 'u' ? '#35322e' : 'transparent', borderRadius: 18, padding: r.who === 'u' ? '18px 22px' : '4px 0', ...rise(t, r.at, .3, 14), display: 'flex', gap: 16, alignItems: 'flex-start'}}>
        {r.who === 'a' && <Mask name={icon} size={30} c={c} style={{marginTop: 2, flexShrink: 0}}/>}
        <div style={{flex: 1}}>{(r.w || [90, 70]).map((bw, j) => <div key={j} style={{height: 15, borderRadius: 8, background: r.who === 'u' ? '#8d8378' : hexA(K.ivory, .55), marginTop: j ? 13 : 4, width: `${bw * eo5(seg(t, r.at + .1 + j * .14, r.at + .5 + j * .14))}%`}}/>)}
          {r.icon && <div style={{marginTop: 14, opacity: seg(t, r.at + .4, r.at + .7)}}><Mask name={r.icon} size={46} c={r.ic || c}/></div>}{r.img && <Img src={staticFile(r.img)} style={{width: 150, height: 84, objectFit: 'cover', borderRadius: 10, marginTop: 14, opacity: seg(t, r.at + .4, r.at + .7), filter: 'saturate(1.2) contrast(1.1)'}}/>}</div></div>)}
    </div>
    {children}
  </div>;

// labelled neural map: a field of nodes, some of which light up with a word
export const Brain = ({t, at = 0, n = 150, seed = 'br', w = 1500, h = 780, c = K.teal, marks = [], grow = 1.6, dim = .5}) => {
  const pts = Array.from({length: n}, (_, i) => [(random(seed + 'x' + i) - .5) * w * (.55 + .45 * random(seed + 'r' + i)), (random(seed + 'y' + i) - .5) * h * (.55 + .45 * random(seed + 'q' + i))]);
  const edges = []; pts.forEach((p, i) => { pts.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).filter(e => e[1] > i).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([d, j]) => edges.push([i, j])); });
  const k = seg(t, at, at + grow);
  return <AbsoluteFill><svg width={1920} height={1080} style={{position: 'absolute', filter: `drop-shadow(0 0 10px ${hexA(c, .6)})`}}><g transform="translate(960,540)">
    {edges.map(([i, j], e) => clamp(k * edges.length - e) <= 0 ? null : <line key={e} x1={pts[i][0]} y1={pts[i][1]} x2={pts[j][0]} y2={pts[j][1]} stroke={c} strokeWidth={1.4} opacity={dim * (.35 + .2 * Math.sin(t * 2 + e))}/>)}
    {pts.map((p, i) => clamp(k * n - i) <= 0 ? null : <circle key={i} cx={p[0]} cy={p[1]} r={3.5 + 2.5 * random(seed + 's' + i)} fill={c} opacity={dim * (.7 + .3 * Math.sin(t * 2.2 + i))}/>)}
  </g></svg>
    {marks.map((m, j) => { if (t < m.at) return null; const p = m.i !== undefined ? pts[m.i] : pts.reduce((b, q) => Math.hypot(q[0] - m.px * w / 2, q[1] - m.py * h / 2) < Math.hypot(b[0] - m.px * w / 2, b[1] - m.py * h / 2) ? q : b, pts[0]); const kk = eo5(seg(t, m.at, m.at + .35)); const col = m.c || '#fff'; const r = ((t - m.at) % 1.4) / 1.4;
      return <div key={j} style={{...abs(960 + p[0], 540 + p[1])}}>
        <div style={{position: 'absolute', left: -(16 + r * 60), top: -(16 + r * 60), width: 32 + r * 120, height: 32 + r * 120, borderRadius: '50%', border: `2px solid ${col}`, opacity: 1 - r}}/>
        <div style={{position: 'absolute', left: -13, top: -13, width: 26, height: 26, borderRadius: '50%', background: col, boxShadow: `0 0 30px ${col}, 0 0 80px ${col}`, transform: `scale(${lerp(2.4, 1, kk)})`}}/>
        {m.label && <div style={{position: 'absolute', left: m.left ? undefined : 34, right: m.left ? 34 : undefined, top: -30, opacity: clamp(kk * 2), whiteSpace: 'nowrap'}}><Tx s={m.s || 54} w={900} c={col} glow={m.c ? col : undefined}>{m.label}</Tx></div>}
      </div>; })}
  </AbsoluteFill>; };

// typed line (prompt, title) with cursor
export const Typed = ({t, at, text, dur = 1, s = 60, c = K.ivory, font = 'Mont', w = 700, cursor = K.clay, ls, it, glow}) => { const n = Math.floor(clamp((t - at) / dur) * text.length);
  return <Tx s={s} w={w} c={c} font={font} ls={ls} it={it} glow={glow} style={{minHeight: s}}>{t < at ? '' : text.slice(0, n)}{cursor && t >= at && n < text.length && <span style={{display: 'inline-block', width: s * .06, height: s * .9, background: cursor, marginLeft: 4, verticalAlign: -s * .1}}/>}</Tx>; };

// terminal window (Claude Code's home)
export const Term = ({t, at = 0, w = 1100, h = 620, title = 'claude', lines = [], c = K.clay, children}) => <div style={{width: w, height: h, background: '#0b0a09', border: '1.5px solid #3a3632', borderRadius: 16, boxShadow: `0 40px 100px rgba(0,0,0,.75), 0 0 70px ${hexA(c, .2)}`, overflow: 'hidden', ...pop(t, at, .4, .92)}}>
  <div style={{height: 54, background: '#171513', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>{['#ff5f57', '#febc2e', '#28c840'].map(x => <div key={x} style={{width: 14, height: 14, borderRadius: '50%', background: x, opacity: .8}}/>)}<Tx s={22} w={500} font="Plex Mono" c={K.grey} ls={0} style={{marginLeft: 14}}>{title}</Tx></div>
  <div style={{padding: '24px 30px', display: 'flex', flexDirection: 'column', gap: 16}}>
    {lines.map((l, i) => t < l.at ? null : <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: seg(t, l.at, l.at + .15)}}>
      <Tx s={26} w={600} font="Plex Mono" c={l.c || c} ls={0}>{l.p || '>'}</Tx>
      {l.text ? <Tx s={26} w={500} font="Plex Mono" c={l.tc || K.ivory} ls={0}>{l.text.slice(0, Math.ceil(clamp((t - l.at) / (l.d || .6)) * l.text.length))}</Tx> : <div style={{height: 14, borderRadius: 7, background: l.bc || '#5a5048', width: `${(l.w || 50) * eo5(seg(t, l.at, l.at + .4))}%`}}/>}</div>)}
    {children}</div></div>;

// grid of dots or icons, the first `on` lit
export const Dots = ({n = 100, cols = 20, on = 0, c = K.red, s = 30, gap = 12, icon, off = '#2a2420'}) => <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${s}px)`, gap}}>{Array.from({length: n}, (_, i) => { const lit = i < on;
  return icon ? <Mask key={i} name={icon} size={s} c={lit ? c : '#6b6258'}/> : <div key={i} style={{width: s, height: s, borderRadius: '50%', background: lit ? c : off, boxShadow: lit ? `0 0 12px ${c}` : 'none'}}/>; })}</div>;

// stamp box
export const Stamp = ({children, c = K.red, s = 190, rot = -7}) => <div style={{border: `${Math.max(6, s * .065)}px solid ${c}`, outline: `3px solid ${c}`, outlineOffset: 8, padding: `${s * .05}px ${s * .23}px`, transform: `rotate(${rot}deg)`, background: 'rgba(6,4,3,.55)'}}><Tx s={s} w={900} c={c}>{children}</Tx></div>;
