// Nvidia kit: real captures plus Nvidia's own kinds of screens (terminal, performance overlay, keynote slide, wafer map). Clean black stage, one green.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA, rnd} from './lib.jsx';
import MAP from './map.json';

export const NV = {bg: '#060706', panel: '#121412', panel2: '#1a1d1a', line: '#2b302b', text: '#f1f3ee', sub: '#b7bcb0', dim: '#7f8579', green: '#76b900', red: '#e5594d', amber: '#e6b13a', blue: '#6ea8ff', paper: '#ffffff'};
export const T = ({children, s = 40, w = 500, c = NV.text, f = 'Archivo', st = 100, ls, lh = 1.2, up, it, style}) =>
  <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, fontStretch: `${st}%`, fontStyle: it ? 'italic' : 'normal', letterSpacing: ls ?? (up ? s * .06 : -s * .012), lineHeight: lh, textTransform: up ? 'uppercase' : 'none', ...style}}>{children}</div>;
export const Mono = ({children, s = 30, w = 500, c = NV.text, style, ls = 0}) => <div style={{fontFamily: 'JBMono', fontWeight: w, fontSize: s, color: c, letterSpacing: ls, lineHeight: 1.35, whiteSpace: 'pre', ...style}}>{children}</div>;
export const abs = (x = 0, y = 0, o = {}) => ({position: 'absolute', left: x, top: y, ...o});
export const fadeUp = (t, at, d = .45, dy = 22) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.5), transform: `translateY(${(1 - k) * dy}px)`}; };
export const fadeIn = (t, at, d = .4) => ({opacity: seg(t, at, at + d)});
export const P = ({x = 0, y = 0, w, t, at = 0, d = .45, dy = 22, children, style, plain}) => <div style={{position: 'absolute', left: x, top: y, width: w, ...style}}><div style={plain ? undefined : fadeUp(t, at, d, dy)}>{children}</div></div>;

// clean dark stage with one soft light that drifts
export const Stage = ({t = 0, children, light = NV.green, k = .05, cx = 50, cy = 40, bg = '#0a0b0a'}) => <AbsoluteFill style={{background: bg}}>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 72% 62% at ${cx + Math.sin(t * .11) * 4}% ${cy + Math.cos(t * .09) * 3}%, rgba(226,232,214,${k * 1.05}) 0%, transparent 72%)`}}/>
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 78% at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,.5) 100%)'}}/>{children}</AbsoluteFill>;

// camera that never stops: perspective tilt and dolly, linear over the scene
export const Cam3 = ({t, dur, rx = [0, 0], ry = [0, 0], z = [0, 0], x = [0, 0], y = [0, 0], s = [1, 1], persp = 2400, origin = '50% 50%', children, style}) => { const k = clamp(t / Math.max(.01, dur)); const L = a => lerp(a[0], a[1], k);
  return <AbsoluteFill style={{perspective: persp, perspectiveOrigin: origin, ...style}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `translate3d(${L(x)}px, ${L(y)}px, ${L(z)}px) rotateX(${L(rx)}deg) rotateY(${L(ry)}deg) scale(${L(s)})`}}>{children}</AbsoluteFill></AbsoluteFill>; };

// a real capture (page, filing, post) as a card; marker highlights are given in the image's own pixels and sweep left to right
export const Shot = ({src, iw, ih, w, t = 0, hl = [], radius = 12, cap, capAt = 0, style, ext = 'png', crop, top = 0, at = 0, dark}) => { const sc = w / iw; const vh = (crop || ih - top) * sc; const k = eo5(seg(t, at, at + .5));
  if (t < at) return null;
  return <div style={{width: w, opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 46}px)`, ...style}}>
    <div style={{width: w, height: vh, position: 'relative', borderRadius: radius, overflow: 'hidden', background: dark ? '#14161b' : '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.12)'}}>
      <Img src={staticFile(`a/shots/${src}.${ext}`)} style={{width: w, height: ih * sc, display: 'block', marginTop: -top * sc}}/>
      {hl.map((q, i) => { const kk = eo(seg(t, q.at, q.at + (q.d || .45)));
        return kk > 0 ? <div key={i} style={{position: 'absolute', left: q.x * sc - 5, top: (q.y - top) * sc - 3, width: (q.w * sc + 10) * kk, height: q.h * sc + 6, background: q.c || (dark ? 'rgba(118,185,0,.42)' : 'rgba(118,185,0,.46)'), mixBlendMode: dark ? 'screen' : 'multiply', borderRadius: 3}}/> : null; })}
    </div>
    {cap && <div style={{marginTop: 18, ...fadeIn(t, Math.max(at + .3, capAt))}}><T s={26} c={'#9ba194'} w={500}>{cap}</T></div>}
  </div>; };

// number: $115.8B, the unit letter in green, same font and size. Counts from `from` to `to` between `at` and `land`
export const Num = ({t, at, land, from = 0, to, dec = 0, pre = '$', unit = 'B', s = 300, c = NV.text, uc = NV.green, style, sep = true, w = 800, st = 100}) => {
  if (t < at) return null; const k = eo(seg(t, at, land)); const v = lerp(from, to, k); const done = t >= land;
  const txt = dec ? v.toFixed(dec) : sep ? Math.round(v).toLocaleString('en-US') : String(Math.round(v));
  return <div style={{fontFamily: 'Archivo', fontWeight: w, fontStretch: `${st}%`, fontSize: s, letterSpacing: -s * .03, lineHeight: 1, color: c, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap', textShadow: '0 10px 60px rgba(0,0,0,.6)',
    transform: `scale(${done ? lerp(1.035, 1, eo5(seg(t, land, land + .35))) : 1})`, opacity: seg(t, at, at + .2), ...style}}>{pre}{txt}<span style={{color: uc}}>{unit}</span></div>; };

// calendar month. marks: {day: {at, ring, fill, c}}; hop: [[day, at], ...] moves an outline from day to day
export const Cal = ({t, title, days = 30, first = 0, marks = {}, hop = [], w = 760, at = 0}) => { const cw = w / 7, ch = cw * .74; const rows = Math.ceil((first + days) / 7);
  let hd = null; for (const [d, a] of hop) if (t >= a) hd = d;
  return <div style={{width: w, ...fadeIn(t, at, .5)}}>
    <T s={w * .07} w={700} st={110}>{title}</T>
    <div style={{display: 'flex', marginTop: w * .035}}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <div key={d} style={{width: cw}}><T s={w * .027} c={NV.dim} up w={600} style={{textAlign: 'center'}}>{d}</T></div>)}</div>
    <div style={{display: 'flex', flexWrap: 'wrap', marginTop: w * .014}}>{Array.from({length: rows * 7}, (_, i) => { const day = i - first + 1; const m = marks[day]; const k = m ? eo5(seg(t, m.at, m.at + .3)) : 0; const col = (m && m.c) || NV.green; const isHop = hd === day && !(m && k > .5);
      return <div key={i} style={{width: cw, height: ch, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        {day >= 1 && day <= days && <>
          {isHop && <div style={{position: 'absolute', width: ch * .84, height: ch * .84, borderRadius: 10, border: `${Math.max(2, w * .004)}px solid ${hexA(col, .9)}`}}/>}
          {m && k > 0 && <div style={{position: 'absolute', width: ch * .84, height: ch * .84, borderRadius: 10, background: m.fill === false ? 'transparent' : hexA(col, k), border: `${Math.max(2, w * .004)}px solid ${hexA(col, k)}`, transform: `scale(${lerp(1.4, 1, k)})`}}/>}
          <T s={w * .043} w={m && k > .5 ? 800 : 500} c={m && m.fill !== false && k > .5 ? '#0a0c08' : NV.text} style={{position: 'relative', opacity: m || isHop ? 1 : .62, fontFeatureSettings: '"tnum" 1'}}>{day}</T></>}
      </div>; })}</div></div>; };

// a person without a photo: initials in a ring (photos are supplied by the channel owner, never fetched)
export const Avatar = ({t = 0, at = 0, ini, name, role, size = 220, c = NV.green, row, photo, pos = '50% 30%'}) => { const k = eo5(seg(t, at, at + .5)); if (t < at) return null;
  if (!photo) { const words = String(name || ini || '').split(' '); const fs = Math.min(size * .3, size * 1.6 / (Math.max(...words.map(x => x.length)) * .62));   // no photograph supplied: a name plate, never an empty portrait
    return <div style={{display: 'flex', flexDirection: 'column', alignItems: row ? 'flex-start' : 'center', justifyContent: 'center', minHeight: size * 1.5, opacity: clamp(k * 1.5), transform: `scale(${lerp(.92, 1, k)})`}}>
      <div style={{width: size * .3, height: 4, background: c, marginBottom: size * .1}}/>
      {words.map((x, i) => <T key={i} s={fs} w={800} st={106} lh={1.06}>{x}</T>)}
      {role && <T s={size * .115} c={NV.dim} w={500} style={{marginTop: size * .07, textAlign: row ? 'left' : 'center', maxWidth: size * 2.3}}>{role}</T>}
    </div>; }
  return <div style={{display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: 'center', gap: row ? size * .2 : size * .14, opacity: clamp(k * 1.5), transform: `scale(${lerp(.92, 1, k)})`}}>
    <div style={{width: size, height: size, borderRadius: '50%', background: NV.panel2, border: `${Math.max(2, size * .018)}px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 30px 80px rgba(0,0,0,.6)', overflow: 'hidden', flexShrink: 0}}>
      {photo ? <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: size, height: size, objectFit: 'cover', objectPosition: pos}}/> : <T s={size * .36} w={800} st={112} c={NV.text}>{ini}</T>}</div>
    {(name || role) && <div style={{textAlign: row ? 'left' : 'center'}}>{name && <T s={row ? size * .34 : size * .24} w={750} st={106}>{name}</T>}{role && <T s={row ? size * .19 : size * .115} c={NV.dim} w={500} style={{marginTop: size * .05}}>{role}</T>}</div>}
  </div>; };

// terminal window. lines: [{at, text, typed (seconds), c, prompt, s}] ; a typed line shows a block cursor while typing
export const Term = ({t, w = 1300, lines = [], title = 'nvidia', s = 34, pad = 44, minH, at = 0, children}) => { const k = eo5(seg(t, at, at + .5)); if (t < at) return null; let last = -1; lines.forEach((l, i) => { if (t >= l.at) last = i; });
  return <div style={{width: w, minHeight: minH, borderRadius: 14, background: '#0b0d0b', border: `1px solid ${NV.line}`, boxShadow: '0 50px 130px rgba(0,0,0,.8)', overflow: 'hidden', opacity: clamp(k * 1.6), transform: `translateY(${(1 - k) * 30}px)`}}>
    <div style={{height: 52, background: NV.panel2, borderBottom: `1px solid ${NV.line}`, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 10}}>
      {[0, 1, 2].map(i => <div key={i} style={{width: 13, height: 13, borderRadius: 7, background: '#3a3f3a'}}/>)}<Mono s={20} c={NV.dim} style={{marginLeft: 16}}>{title}</Mono></div>
    <div style={{padding: pad}}>
      {lines.map((l, i) => { if (t < l.at) return null; const n = l.typed ? Math.floor(clamp((t - l.at) / l.typed) * l.text.length) : l.text.length; const typing = l.typed && n < l.text.length; const cur = (typing || (i === last && l.cursor !== false && l.prompt)) && (typing || Math.floor(t * 2.2) % 2 === 0);
        return <div key={i} style={{display: 'flex', marginTop: i ? (l.gap ?? 6) : 0}}>{l.prompt && <Mono s={l.s || s} c={NV.green} w={700}>{l.prompt}&nbsp;</Mono>}<Mono s={l.s || s} c={l.c || NV.text} w={l.w || 500} style={{whiteSpace: 'pre-wrap'}}>{l.text.slice(0, n)}{cur && <span style={{background: NV.green, color: NV.green}}>▌</span>}</Mono></div>; })}
      {children}
    </div></div>; };

// chapter card: the chapter's question typed at a prompt; the answer prints like a status table, with a load bar for how far through the film we are
export const Chapter = ({t, q, n, title, total = 11}) => { const sendAt = 3.05, hit = sendAt + 1.05; const shown = Math.floor(clamp((t - hit) / .75) * title.length); const bar = eo(seg(t, hit + .5, hit + 1.6)) * n / total;
  return <Stage t={t} k={.045}><Cam3 t={t} dur={10} z={[-40, 60]} rx={[2.2, .6]} ry={[-2.5, 1.5]}>
    <div style={{...abs(310, 250), width: 1300}}>
      <Term t={t} w={1300} at={.15} s={36} minH={520} lines={[{at: .7, prompt: 'nvidia:~$', text: q, typed: 1.9, cursor: t < sendAt}]}>
        {t >= sendAt + .25 && <div style={{marginTop: 38, border: `2px solid ${NV.line}`, ...fadeIn(t, sendAt + .25, .3)}}>
          <div style={{display: 'flex', borderBottom: `2px solid ${NV.line}`}}>
            <div style={{padding: '14px 26px', borderRight: `2px solid ${NV.line}`}}><Mono s={24} c={NV.dim}>CHAPTER</Mono></div>
            <div style={{padding: '14px 26px', borderRight: `2px solid ${NV.line}`}}><Mono s={24} c={NV.green} w={700}>{String(n).padStart(2, '0')} / {total}</Mono></div>
            <div style={{flex: 1, padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 16}}><div style={{flex: 1, height: 14, background: NV.panel2}}><div style={{width: `${bar * 100}%`, height: 14, background: NV.green}}/></div><Mono s={24} c={NV.dim}>{Math.round(bar * 100)}%</Mono></div>
          </div>
          <div style={{padding: '34px 30px 40px', minHeight: 150}}>{t >= hit && <T s={118} w={850} st={112} lh={1}>{title.slice(0, shown)}</T>}</div>
        </div>}
      </Term></div></Cam3></Stage>; };

// performance-overlay style read-out (the corner counter gamers know): small label, big figure
export const Hud = ({t, at = 0, label, value, unit, c = NV.green, s = 150, sub}) => { if (t < at) return null;
  return <div style={fadeIn(t, at, .25)}><Mono s={s * .17} c={NV.dim} w={600} ls={s * .012}>{label}</Mono>
    <div style={{display: 'flex', alignItems: 'baseline', gap: s * .12, marginTop: s * .04}}><Mono s={s} c={NV.text} w={800} style={{lineHeight: 1}}>{value}</Mono>{unit && <Mono s={s * .34} c={c} w={700}>{unit}</Mono>}</div>
    {sub && <Mono s={s * .15} c={NV.dim} style={{marginTop: s * .08}}>{sub}</Mono>}</div>; };

// rising columns with a value on top and a date underneath
export const Ladder = ({t, items, w = 1000, h = 520, max, bw = .62}) => { const cw = w / items.length;
  return <div style={{width: w, height: h + 90, position: 'relative'}}>{items.map((it, i) => { const k = eo5(seg(t, it.at, it.at + .7)); const bh = h * it.v / max * k;
    return <div key={i} style={{position: 'absolute', left: i * cw, bottom: 0, width: cw, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < it.at ? 0 : 1}}>
      <T s={46} w={800} st={104} style={{marginBottom: 12, opacity: seg(t, it.at + .25, it.at + .6), fontFeatureSettings: '"tnum" 1'}}>{it.label.slice(0, -1)}<span style={{color: NV.green}}>{it.label.slice(-1)}</span></T>
      <div style={{width: cw * bw, height: bh, background: it.hi ? NV.green : '#3a3f37', borderRadius: '6px 6px 0 0'}}/>
      <div style={{height: 2, width: cw, background: NV.line}}/>
      <T s={24} c={NV.dim} w={500} style={{marginTop: 14, height: 34}}>{it.sub}</T></div>; })}</div>; };

export const Rule = ({t, at, w, c = NV.green, h = 6, d = .6}) => <div style={{width: w * eo5(seg(t, at, at + d)), height: h, background: c}}/>;

// ---- world map (Pacific-centred, so Taiwan and the US west coast share one sheet). keys: [[time, x, y, zoom], ...] in map units
export const MP = MAP.P;
const camAt = (keys, t) => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [ta, xa, ya, za] = keys[i], [tb, xb, yb, zb] = keys[Math.min(i + 1, keys.length - 1)]; const k = tb > ta ? eio(seg(t, ta, tb)) : 1; return [lerp(xa, xb, k), lerp(ya, yb, k), Math.exp(lerp(Math.log(za), Math.log(zb), k))]; };
export const WorldMap = ({t, keys, pins = [], routes = [], hl = {}, states = false}) => { const [x, y, z] = camAt(keys, t); const S = (px, py) => [960 + (px - x) * z, 540 + (py - y) * z];
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${960 - x * z},${540 - y * z}) scale(${z})`}>
        {MAP.countries.map(c => { const h = hl[c.n]; const hk = h ? eo(seg(t, h.at, h.at + .5)) : 0;
          return <path key={c.id + c.n} d={c.d} fill={hk > 0 ? hexA(h.c || NV.green, (.07 + .2 * hk) * (h.o ?? 1)) : '#161815'} stroke={hk > 0 ? hexA(h.c || NV.green, .9 * (h.o ?? 1)) : '#31342f'} strokeWidth={hk > 0 ? 1.4 : .8} vectorEffect="non-scaling-stroke"/>; })}
        {states && MAP.states.map(s => <path key={s.id} d={s.d} fill="none" stroke="#262924" strokeWidth={.6} vectorEffect="non-scaling-stroke"/>)}
        {routes.map((r, j) => { if (t < r.at) return null; const k = eo(seg(t, r.at, r.at + (r.d || 1.2))); const [x0, y0] = r.from, [x1, y1] = r.to; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - Math.hypot(x1 - x0, y1 - y0) * (r.lift ?? .18);
          return <g key={j}><path d={`M${x0},${y0} Q${mx},${my} ${x1},${y1}`} fill="none" stroke={r.c || NV.green} strokeWidth={3.2 / z} strokeLinecap="round" pathLength={1} strokeDasharray={r.dash ? undefined : `${k} 1`} opacity={r.dash ? .9 * k : .9}/>
            {r.pulse && k >= 1 && Array.from({length: r.pulse}, (_, q) => { const u = ((t - r.at) * (r.pv || .33) + q / r.pulse) % 1; const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1; const sz = 13 / z;
              return <rect key={q} x={px - sz / 2} y={py - sz / 2} width={sz} height={sz} fill={r.c || NV.green} stroke="#060706" strokeWidth={2 / z} opacity={Math.min(1, Math.sin(u * Math.PI) * 3)}/>; })}</g>; })}
        {pins.map((p, j) => { if (t < p.at) return null; const r = ((t - p.at) % 1.6) / 1.6; const kk = eo5(seg(t, p.at, p.at + .35));
          return <g key={j}><circle cx={p.x} cy={p.y} r={(6 + r * 30) / z} fill="none" stroke={p.c || NV.green} strokeWidth={2} vectorEffect="non-scaling-stroke" opacity={(1 - r) * .7}/><circle cx={p.x} cy={p.y} r={8 / z * kk} fill={p.c || NV.green}/></g>; })}
      </g></svg>
    {pins.map((p, j) => { if (!p.label || t < p.at) return null; const [sx, sy] = S(p.x, p.y); const left = p.side === 'left';
      return <div key={j} style={{position: 'absolute', left: left ? undefined : sx + 28, right: left ? 1920 - sx + 28 : undefined, top: sy - 30 + (p.dy || 0), textAlign: left ? 'right' : 'left', ...fadeIn(t, p.at + .1, .35)}}>
        <T s={46} w={500} style={{textShadow: '0 2px 20px #000, 0 0 6px #000'}}>{p.label}</T>{p.sub && <T s={27} c={NV.sub} w={500} style={{marginTop: 4, textShadow: '0 2px 16px #000, 0 0 5px #000'}}>{p.sub}</T>}</div>; })}
  </AbsoluteFill>; };
