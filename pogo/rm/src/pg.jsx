// pg.jsx: the Pokémon GO film's own devices, drawn for the video as original designs in the language of a location game: a bright tilted street map,
// stops on posts, a location dot with its reach circle, crowds as dots walking in, an odometer of kilometres walked, a raid lobby, a coin price,
// the 2014 pixel map, the Ingress-style portal network, the whaling ship buried under San Francisco, a phone scanning a real place, the world map.
// No Pokémon, no Poké Ball, no trainer and no logo is drawn: the game's own characters appear only in the publisher's footage and screenshots.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import WORLD from './pgworld.json';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const F = 'Lato';
export const G = {teal: '#22c9ad', tealD: '#0f8f86', ink: '#24333d', sub: '#5d7280', white: '#ffffff', land: '#9fe39a', land2: '#b8eeb0', park: '#7fd477', road: '#f4fbf7', road2: '#d9efe6',
  water: '#79d0f2', water2: '#a9e3f7', block: '#c9f2c2', blue: '#3d8bff', red: '#ff5a5f', gold: '#ffc83d', purple: '#8a6cff', nland: '#2f4f77', nroad: '#6f8fb8', nblock: '#3a5d8a', nwater: '#1d3352', npark: '#2f6b6b'};
const Tx = ({children, s = 44, c = G.ink, w = 700, style}) => <div style={{fontFamily: F, fontWeight: w, fontSize: s, color: c, lineHeight: 1.15, whiteSpace: 'pre-line', ...style}}>{children}</div>;
// white type with a soft dark edge, for labels standing on the map or a photograph
const Lab = ({children, s = 56, c = '#fff', w = 900, style}) => <div style={{fontFamily: F, fontWeight: w, fontSize: s, color: c, lineHeight: 1.1, whiteSpace: 'pre-line', textShadow: '0 3px 14px rgba(0,30,40,.55), 0 1px 2px rgba(0,0,0,.5)', ...style}}>{children}</div>;
const pop = (t, at, d = .3) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 2), transform: `scale(${lerp(.7, 1, k)})`}; };
const rise = (t, at, d = .45, dy = 30) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.6), transform: `translateY(${(1 - k) * dy}px)`}; };
const fmt = (v, dec = 0) => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
const roll = (t, at, dur, to, from = 0, dec = 0) => fmt(lerp(from, to, eo(seg(t, at, at + dur))), dec);

// ---- the procedural town: blocks between roads, a park, a river. Map space 2400 x 1600, drawn in SVG, tilted in 3D.
const town = (seed = 1) => { const R = i => rnd(seed * 97 + i); const xs = [0], ys = [0]; let x = 0, y = 0, i = 0;
  while (x < 2400) { x += 180 + R(i++) * 140; xs.push(Math.min(2400, x)); } while (y < 1600) { y += 170 + R(i++) * 130; ys.push(Math.min(1600, y)); }
  const blocks = []; for (let a = 0; a < xs.length - 1; a++) for (let b = 0; b < ys.length - 1; b++) blocks.push({x: xs[a] + 22, y: ys[b] + 22, w: xs[a + 1] - xs[a] - 44, h: ys[b + 1] - ys[b] - 44, k: R(a * 31 + b * 7)});
  const pa = Math.floor(xs.length * .55), pb = Math.floor(ys.length * .35);
  return {xs, ys, blocks, park: {x: xs[pa] + 22, y: ys[pb] + 22, w: xs[Math.min(xs.length - 1, pa + 2)] - xs[pa] - 44, h: ys[Math.min(ys.length - 1, pb + 2)] - ys[pb] - 44}, rv: R(99)}; };
const TownSVG = ({seed, night}) => { const T = town(seed); const c = night ? {land: G.nland, road: G.nroad, block: G.nblock, water: G.nwater, park: G.npark} : {land: G.land, road: G.road, block: G.block, water: G.water, park: G.park};
  const ry = 1600 * (.72 + T.rv * .12);
  return <svg width={2400} height={1600} viewBox="0 0 2400 1600" style={{position: 'absolute', left: 0, top: 0}}>
    <rect width={2400} height={1600} fill={c.road}/>
    {T.blocks.map((b, i) => <rect key={i} x={b.x} y={b.y} width={Math.max(10, b.w)} height={Math.max(10, b.h)} rx={18} fill={b.k > .82 ? c.park : c.block}/>)}
    <rect x={T.park.x} y={T.park.y} width={T.park.w} height={T.park.h} rx={40} fill={c.park}/>
    <path d={`M -50 ${ry} C 600 ${ry - 140}, 1100 ${ry + 160}, 1600 ${ry - 40} S 2300 ${ry + 60}, 2460 ${ry - 80} L 2460 1700 L -50 1700 Z`} fill={c.water}/>
    <path d={`M -50 ${ry} C 600 ${ry - 140}, 1100 ${ry + 160}, 1600 ${ry - 40} S 2300 ${ry + 60}, 2460 ${ry - 80}`} fill="none" stroke={night ? '#4f78a8' : G.water2} strokeWidth={14}/>
    <path d={`M 0 ${1600 * .2} L 2400 ${1600 * .62}`} stroke={c.road} strokeWidth={46} opacity={.95}/>
  </svg>; };
// a stop: a slim post with a turning disc on top (an original design), blue, or purple once visited
const Stop = ({t, at, x, y, c = G.blue, s = 1, spin = true, done}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .45)); const used = done != null && t >= done; const col = used ? G.purple : c;
  return <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `scale(${s * k})`, transformStyle: 'preserve-3d'}}>
    <div style={{position: 'absolute', left: -46, top: -18, width: 92, height: 36, borderRadius: '50%', background: 'rgba(0,40,60,.18)'}}/>
    <div style={{position: 'absolute', left: -48, top: -48, width: 96, height: 96, borderRadius: '50%', border: `6px solid ${col}`, opacity: .35 + .25 * Math.sin(t * 3 + x)}}/>
    <div style={{position: 'absolute', left: 0, top: 0, transform: 'rotateX(-62deg)', transformOrigin: '0 0', transformStyle: 'preserve-3d'}}>
      <div style={{position: 'absolute', left: -7, top: -150, width: 14, height: 150, borderRadius: 7, background: `linear-gradient(90deg, ${col}, #fff 60%, ${col})`}}/>
      <div style={{position: 'absolute', left: -44, top: -214, width: 88, height: 88, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #fff 0 18%, ${col} 19% 64%, #fff 65% 72%, ${col} 73%)`, transform: `rotateY(${spin ? t * 140 + x : 0}deg)`, boxShadow: '0 6px 18px rgba(0,0,0,.25)'}}/>
    </div></div>; };
// a gym: a stepped tower on the map with a coloured top (team colours are plain red, blue and yellow)
const Gym = ({t, at, x, y, c = G.red}) => { if (t < at) return null; const k = eo5(seg(t, at, at + .5));
  return <div style={{position: 'absolute', left: x, top: y, transform: `scale(${k})`}}><div style={{position: 'absolute', left: 0, top: 0, transform: 'rotateX(-62deg)', transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: -60, top: -40, width: 120, height: 40, background: '#e8eef2', borderRadius: 8}}/><div style={{position: 'absolute', left: -44, top: -150, width: 88, height: 112, background: 'linear-gradient(90deg,#cfd8de,#fff,#cfd8de)', borderRadius: 10}}/>
    <div style={{position: 'absolute', left: -56, top: -190, width: 112, height: 48, background: c, borderRadius: 14, boxShadow: '0 4px 12px rgba(0,0,0,.25)'}}/></div></div>; };
// a portal (the 2012 game): a glowing node; links and fields between them
const PCOL = {g: '#35e07a', b: '#2fa8ff', n: '#c9d3dc'};
export const PgMap = ({t, c, at = 0, seed = 3, night, tilt = 56, zoom = [1.0, 1.08], pan = [0, 0, 0, 0], rot = [-8, 4], title, label, sub, labelAt, pins = [], gyms = [], me, radius, crowd, walk, towers = [], nodes, links = [], fields = [], odo, note, cx = 1200, cy = 800, lx = 120, ly = 860}) => {
  const a = A(c, at, 0); const k = clamp((t - a) / 14); const z = lerp(zoom[0], zoom[1], eio(k)); const rz = lerp(rot[0], rot[1], k);
  const px = lerp(pan[0], pan[2], eio(k)), py = lerp(pan[1], pan[3], eio(k)); const ing = !!nodes; const nt = night || ing;
  const N = (nodes || []).map(n => ({...n, a: A(c, n.at, a + .2)}));
  const R = radius ? (() => { const segs = Array.isArray(radius) ? radius : [radius]; let v = segs[0].from ?? 40; for (const r of segs) { const ra = A(c, r.at, a + .4); v = t < ra ? v : lerp(r.from ?? v, r.to, eo(seg(t, ra, ra + (r.dur ?? 1.2)))); } return v; })() : null;
  const rlab = radius && (Array.isArray(radius) ? radius : [radius]).some(r => r.show !== false);
  const cr = crowd ? (() => { const ca = A(c, crowd.at, a + .3), d = crowd.dur ?? 3, n = crowd.n ?? 120; const out = []; const la = crowd.leave ? A(c, crowd.leave.at, 999) : 999;
    for (let i = 0; i < n; i++) { const ang = rnd(i * 3.1 + seed) * Math.PI * 2, rr = 700 + rnd(i * 7.7) * 600; const sx = (crowd.x ?? cx) + Math.cos(ang) * rr, sy = (crowd.y ?? cy) + Math.sin(ang) * rr * .8;
      const ex = (crowd.x ?? cx) + Math.cos(ang * 1.7) * (crowd.spread ?? 150) * Math.sqrt(rnd(i * 5.3)), ey = (crowd.y ?? cy) + Math.sin(ang * 1.3) * (crowd.spread ?? 150) * .8 * Math.sqrt(rnd(i * 2.9));
      const st = ca + rnd(i * 1.9) * d * .6; const kk = eio(seg(t, st, st + d * .5 + rnd(i) * .6)); const gone = crowd.leave && i < n * crowd.leave.frac ? seg(t, la + rnd(i * 4.4) * 1.6, la + rnd(i * 4.4) * 1.6 + .5) : 0;
      if (t >= st) out.push({x: lerp(sx, ex, kk), y: lerp(sy, ey, kk), o: 1 - gone, g: gone > 0}); } return out; })() : [];
  const wk = walk ? (() => { const wa = A(c, walk.at, a + .3); const p = walk.pts; let L = 0; const ls = []; for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); ls.push(l); L += l; }
    let rem = L * eio(seg(t, wa, wa + (walk.dur ?? 4))); const out = [p[0]]; for (let i = 1; i < p.length && rem > 0; i++) { const f = Math.min(1, rem / ls[i - 1]); out.push([lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]); rem -= ls[i - 1]; } return out; })() : null;
  const mp = me ? {x: me.x ?? cx, y: me.y ?? cy} : wk ? {x: wk[wk.length - 1][0], y: wk[wk.length - 1][1]} : null; const ma = me ? A(c, me.at, a + .2) : a;
  return <AbsoluteFill style={{background: nt ? '#13233a' : '#7fcf86', overflow: 'hidden'}}>
    <AbsoluteFill style={{perspective: 1500}}>
      <div style={{position: 'absolute', left: 960 - cx, top: 640 - cy, width: 2400, height: 1600, transformOrigin: `${cx}px ${cy}px`, transformStyle: 'preserve-3d',
        transform: `translate(${px}px, ${py}px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z})`}}>
        <TownSVG seed={seed} night={nt}/>
        {ing && <svg width={2400} height={1600} style={{position: 'absolute', left: 0, top: 0}}>
          {fields.map((f, i) => { const fa = A(c, f.at, a + 1); if (t < fa) return null; const p = f.n.map(j => N[j]); const col = PCOL[f.f || p[0].f];
            return <polygon key={i} points={p.map(q => `${q.x},${q.y}`).join(' ')} fill={col} opacity={.32 * eo(seg(t, fa, fa + .8))}/>; })}
          {links.map((l, i) => { const la = A(c, l.at, a + .8); if (t < la) return null; const p = N[l.n[0]], q = N[l.n[1]]; const kk = eo(seg(t, la, la + .5));
            return <line key={i} x1={p.x} y1={p.y} x2={lerp(p.x, q.x, kk)} y2={lerp(p.y, q.y, kk)} stroke={PCOL[l.f || p.f]} strokeWidth={9} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${PCOL[l.f || p.f]})`}}/>; })}
          {N.map((n, i) => t < n.a ? null : <g key={i} opacity={eo(seg(t, n.a, n.a + .3))}><circle cx={n.x} cy={n.y} r={52 + 8 * Math.sin(t * 4 + i)} fill={PCOL[n.f || 'n']} opacity={.22}/><circle cx={n.x} cy={n.y} r={26} fill={PCOL[n.f || 'n']}/><circle cx={n.x} cy={n.y} r={11} fill="#fff"/></g>)}
        </svg>}
        {R != null && mp && <div style={{position: 'absolute', left: mp.x - R * 4, top: mp.y - R * 4, width: R * 8, height: R * 8, borderRadius: '50%', background: 'rgba(255,255,255,.18)', border: '8px solid rgba(255,255,255,.85)', boxSizing: 'border-box', opacity: seg(t, ma, ma + .4)}}/>}
        {wk && <svg width={2400} height={1600} style={{position: 'absolute', left: 0, top: 0}}><polyline points={wk.map(p => p.join(',')).join(' ')} fill="none" stroke={G.teal} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 34"/></svg>}
        {cr.map((d, i) => <div key={i} style={{position: 'absolute', left: d.x - 13, top: d.y - 13, width: 26, height: 26, borderRadius: 13, background: d.g ? '#9aa7b0' : (i % 3 ? '#ffffff' : G.gold), boxShadow: '0 0 0 5px rgba(20,60,80,.35)', opacity: d.o}}/>)}
        {towers.map((tw, i) => { const ta = A(c, tw.at, a + .5); if (t < ta) return null; const h = Math.max(2, (tw.v ?? 1) * (tw.scale ?? 3.2) * eo(seg(t, ta, ta + (tw.dur ?? 1)))); const w = tw.w ?? 130, d = 40; const col = tw.c || G.teal;
          return <div key={i} style={{position: 'absolute', left: tw.x, top: tw.y, transformStyle: 'preserve-3d'}}><div style={{position: 'absolute', left: 0, top: 0, transform: 'rotateX(-90deg)', transformOrigin: '0 0'}}>
            <div style={{position: 'absolute', left: -w / 2, top: -h, width: w, height: h, background: `linear-gradient(180deg, #7ff0dc, ${col})`}}/>
            <div style={{position: 'absolute', left: w / 2, top: -h, width: d, height: h, background: G.tealD, transformOrigin: '0 100%', transform: 'skewY(-45deg)'}}/>
            <div style={{position: 'absolute', left: -w / 2, top: -h - d, width: w, height: d, background: '#c8fff3', transformOrigin: '0 100%', transform: 'skewX(-45deg)'}}/>
            {tw.txt && <div style={{position: 'absolute', left: -200, width: 400, top: -h - d - (tw.hot ? 162 : 142), textAlign: 'center', ...rise(t, ta + .6)}}><Lab s={tw.hot ? 72 : 58} w={900}>{tw.txt}</Lab><Lab s={34} w={700} style={{marginTop: 8}}>{tw.label}</Lab></div>}</div></div>; })}
        {gyms.map((g, i) => <Gym key={'g' + i} t={t} at={A(c, g.at, a + .3)} x={g.x} y={g.y} c={g.c}/>)}
        {pins.map((p, i) => <Stop key={i} t={t} at={A(c, p.at, a + .3)} x={p.x} y={p.y} c={p.c} s={p.s || 1} done={p.done != null ? A(c, p.done) : null}/>)}
        {mp && t >= ma && <div style={{position: 'absolute', left: mp.x, top: mp.y}}>
          <div style={{position: 'absolute', left: -60, top: -60, width: 120, height: 120, borderRadius: 60, background: 'rgba(34,201,173,.25)', transform: `scale(${1 + .35 * ((t * .8) % 1)})`, opacity: 1 - ((t * .8) % 1)}}/>
          <div style={{position: 'absolute', left: -26, top: -26, width: 52, height: 52, borderRadius: 26, background: G.teal, border: '9px solid #fff', boxSizing: 'border-box', boxShadow: '0 4px 14px rgba(0,0,0,.3)'}}/></div>}
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{background: nt ? 'linear-gradient(180deg, rgba(10,20,40,.9) 0%, rgba(10,20,40,0) 34%)' : 'linear-gradient(180deg, rgba(130,215,245,.95) 0%, rgba(160,225,245,.5) 18%, rgba(160,225,245,0) 34%)'}}/>
    {!night && (title || towers.length || (crowd && crowd.count)) && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 300, background: 'linear-gradient(rgba(6,28,42,.42), rgba(6,28,42,0))'}}/>}
    {title && <div style={{position: 'absolute', left: 90, top: 70, ...rise(t, a + .2)}}><Lab s={46} w={700}>{title}</Lab></div>}
    {rlab && R != null && <div style={{position: 'absolute', right: 110, top: 80, textAlign: 'right', ...rise(t, ma + .2)}}><Lab s={130} w={900}>{Math.round(R)}<span style={{fontSize: 70}}> m</span></Lab><Lab s={34} w={700}>{radius.label || (Array.isArray(radius) ? radius[0].label : null) || 'reach'}</Lab></div>}
    {walk && walk.km && (() => { const wa = A(c, walk.at, a + .3); return <div style={{position: 'absolute', right: 110, top: 80, textAlign: 'right', ...rise(t, wa)}}><Lab s={120} w={900}>{(walk.km.pre || '') + roll(t, wa, walk.dur ?? 4, walk.km.to, 0, walk.km.dec || 0)}<span style={{fontSize: 60}}>{walk.km.suf ?? ' km'}</span></Lab>{walk.km.label && <Lab s={34} w={700}>{walk.km.label}</Lab>}</div>; })()}
    {crowd && crowd.count && (() => { const ca = A(c, crowd.count.at ?? crowd.at, a + .3); const la = crowd.leave ? A(c, crowd.leave.at, 999) : 999; const cnt = crowd.count;
      const v = t < la ? lerp(0, cnt.to, eo(seg(t, ca, ca + (cnt.dur ?? 1.6)))) : lerp(cnt.to, cnt.to2 ?? cnt.to, eo(seg(t, la, la + 1.8)));
      return <div style={{position: 'absolute', right: 110, top: 80, textAlign: 'right', ...rise(t, ca)}}><Lab s={120} w={900}>{(cnt.pre || '') + fmt(v, cnt.dec || 0) + (cnt.suf || '')}</Lab>{cnt.label && <Lab s={34} w={700}>{cnt.label}</Lab>}</div>; })()}
    {!night && label && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 460, background: 'linear-gradient(rgba(6,28,42,0), rgba(6,28,42,.62))', opacity: clamp((t - A(c, labelAt, a + .5)) / .4)}}/>}
    {label && <div style={{position: 'absolute', left: lx, bottom: 1080 - ly - 120, maxWidth: 1640, ...rise(t, A(c, labelAt, a + .5))}}><Lab s={64}>{label}</Lab>{sub && <Lab s={36} w={700} style={{marginTop: 10}}>{sub}</Lab>}</div>}
    {note && <div style={{position: 'absolute', right: 40, bottom: 26, opacity: .8}}><Lab s={20} w={400}>{note}</Lab></div>}
  </AbsoluteFill>; };

// ---- the 2014 joke: a pixel map (an original 8-bit town) with markers that turn up as you scroll, and a count of how much room there is to fill
const PxMap = ({t, c, at = 0, marks = [], count, swap, title, foot, footAt}) => { const a = A(c, at, 0); const sc = 24; const W = 120, H = 70; const ox = lerp(0, -260, eio(clamp((t - a) / 12)));
  const cells = []; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { const r = rnd(i * 13 + j * 71); const road = i % 9 === 0 || j % 7 === 0; const water = j > 52 + Math.sin(i / 7) * 3; cells.push([i, j, water ? (r > .5 ? '#4aa8e8' : '#3f9be0') : road ? '#f6f0dc' : r > .9 ? '#5cb85c' : r > .78 ? '#e7d7a8' : '#8fd17c']); }
  return <AbsoluteFill style={{background: '#8fd17c', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: ox - 200, top: -120, width: W * sc, height: H * sc, transform: 'rotate(-4deg) scale(1.15)', transformOrigin: '50% 50%'}}>
      <svg width={W * sc} height={H * sc} shapeRendering="crispEdges">{cells.map(([i, j, f], k) => <rect key={k} x={i * sc} y={j * sc} width={sc} height={sc} fill={f}/>)}</svg>
      {marks.map((m, i) => { const ma = A(c, m.at, a + .5); if (t < ma) return null; const b = Math.abs(Math.sin((t - ma) * 5)) * 14 * (1 - seg(t, ma, ma + 1.2));
        return <div key={i} style={{position: 'absolute', left: m.x * sc, top: m.y * sc - b, ...pop(t, ma)}}><svg width={96} height={120} viewBox="0 0 8 10" shapeRendering="crispEdges">
          <rect x={1} y={0} width={6} height={1} fill="#222"/><rect x={0} y={1} width={8} height={5} fill="#222"/><rect x={1} y={1} width={6} height={4} fill={m.c || '#ffd23a'}/><rect x={2} y={6} width={4} height={1} fill="#222"/><rect x={3} y={7} width={2} height={2} fill="#222"/>
          <rect x={3} y={2} width={2} height={1} fill="#222"/><rect x={4} y={3} width={1} height={1} fill="#222"/><rect x={3} y={4} width={1} height={1} fill="#222"/></svg>{m.l && <div style={{fontFamily: 'Pixelify Sans', fontSize: 30, color: '#fff', textShadow: '3px 3px 0 #222', whiteSpace: 'nowrap', marginTop: 4}}>{m.l}</div>}</div>; })}
    </div>
    {title && <div style={{position: 'absolute', left: 90, top: 70, ...rise(t, a + .2)}}><div style={{fontFamily: 'Pixelify Sans', fontWeight: 700, fontSize: 64, color: '#fff', textShadow: '5px 5px 0 #222', background: 'rgba(34,34,34,.82)', padding: '10px 26px 16px', boxShadow: '8px 8px 0 rgba(0,0,0,.35)'}}>{title}</div></div>}
    {count && (() => { const ca = A(c, count.at, a + .5); return <div style={{position: 'absolute', right: 90, top: 70, textAlign: 'right', ...rise(t, ca)}}><div style={{fontFamily: F, fontWeight: 900, fontSize: 110, color: '#fff', textShadow: '6px 6px 0 #222'}}>{roll(t, ca + .2, count.dur ?? 1.2, count.v ?? 0, count.from ?? 0)} / {count.of}</div><div style={{fontFamily: 'Pixelify Sans', fontSize: 38, color: '#fff', textShadow: '3px 3px 0 #222'}}>{count.label}</div></div>; })()}
    {foot && <div style={{position: 'absolute', left: 0, right: 0, bottom: 80, textAlign: 'center', ...rise(t, A(c, footAt, a + 1))}}><div style={{display: 'inline-block', fontFamily: 'Pixelify Sans', fontWeight: 700, fontSize: 56, color: '#fff', textShadow: '5px 5px 0 #222'}}>{foot}</div></div>}
  </AbsoluteFill>; };

// ---- the whaling ship Niantic: a line drawing of the hull, then the city is built over it and it sinks under the street grid
const PgShip = ({t, c, at = 0, buryAt, label, sub, labelAt, year, yearAt}) => { const a = A(c, at, 0), b = A(c, buryAt, a + 3); const draw = eo(seg(t, a, a + 2.2)); const bury = eio(seg(t, b, b + 2.4));
  const hull = 'M 380 520 Q 420 640 600 660 L 1320 660 Q 1500 640 1560 500 L 1480 520 L 460 520 Z'; const L = 3200;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1d3550 0%, #0e1b2b 70%)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${bury * 230}px)`}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <g fill="none" stroke="#e9f6ff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - draw)}>
          <path d={hull}/><path d="M 470 560 L 1510 560 M 520 600 L 1460 600"/>
          {[640, 960, 1260].map((x, i) => <g key={i}><path d={`M ${x} 520 L ${x} ${150 + i * 20}`}/><path d={`M ${x - 140} ${250 + i * 20} L ${x + 140} ${250 + i * 20} M ${x - 120} ${350 + i * 20} L ${x + 120} ${350 + i * 20} M ${x - 100} ${440 + i * 20} L ${x + 100} ${440 + i * 20}`}/></g>)}
          <path d="M 1560 500 L 1760 380 M 380 520 L 300 470"/>
          {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${560 + i * 50} 528 l 18 0`}/>)}
        </g></svg></div>
    <div style={{position: 'absolute', left: 0, top: lerp(1080, 560, bury), width: 1920, height: 600, background: 'linear-gradient(180deg, #5b4430 0%, #3c2c1f 40%, #2a1f16 100%)', opacity: seg(t, b, b + .3)}}>
      <svg width={1920} height={70} style={{position: 'absolute', top: -60}}>{Array.from({length: 16}, (_, i) => <rect key={i} x={i * 130 + 10} y={70 - (40 + rnd(i) * 200) * bury} width={100} height={(40 + rnd(i) * 200) * bury} fill="#7c95ad" opacity={.85}/>)}</svg>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 14, background: '#d7dde2'}}/></div>
    {year && <div style={{position: 'absolute', left: 120, top: 90, ...rise(t, A(c, yearAt, a + .3))}}><Lab s={90} w={900}>{year}</Lab></div>}
    {label && <div style={{position: 'absolute', left: 120, bottom: 110, ...rise(t, A(c, labelAt, a + .8))}}><Lab s={58}>{label}</Lab>{sub && <Lab s={34} w={700} style={{marginTop: 10}}>{sub}</Lab>}</div>}
    <div style={{position: 'absolute', right: 40, bottom: 26, opacity: .7}}><Lab s={20} w={400}>Illustration</Lab></div>
  </AbsoluteFill>; };

// ---- an odometer of distance (or time): rolling drum digits over footprints walking across the frame; it sits over a real picture
const Drum = ({v, n, s, dec = 0}) => {      // whole digits only (no half-turned drums), and no leading zeros: the number grows tile by tile
  const vv = dec ? Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec) : Math.floor(v + 1e-9);
  const chars = (dec ? vv.toFixed(dec) : vv >= 10000 ? vv.toLocaleString('en-US') : String(vv)).split('');
  return <div style={{display: 'flex', gap: 8, alignItems: 'flex-end'}}>{chars.map((d, i) => { if (!/\d/.test(d)) return <div key={i} style={{fontFamily: F, fontWeight: 900, fontSize: s * .82, color: '#fff', textShadow: '0 3px 14px rgba(0,30,40,.55)', lineHeight: 1}}>{d}</div>;
    return <div key={i} style={{width: s * .66, height: s * 1.05, background: 'linear-gradient(180deg,#e9f1f4,#fff 40%,#fff 60%,#e3ecef)', borderRadius: 12, boxShadow: 'inset 0 0 0 3px rgba(0,0,0,.08), 0 8px 24px rgba(0,0,0,.25)', textAlign: 'center',
      lineHeight: `${s * 1.05}px`, fontFamily: F, fontWeight: 900, fontSize: s * .82, color: G.ink}}>{d}</div>; })}</div>; };
const PgOdo = ({t, c, at = 0, to, from = 0, dur = 2, digits, dec = 0, pfx: pre, suf, label, sub, runAt, y = 380, steps = true}) => { const a = A(c, at, 0), ra = A(c, runAt, a + .4); const v = lerp(from, to, eo(seg(t, ra, ra + dur)));
  const n = digits || (dec ? to.toFixed(dec).length : String(Math.floor(to)).length); const s = n > 6 ? 110 : n > 4 ? 130 : 150;
  return <AbsoluteFill>
    {steps && Array.from({length: 14}, (_, i) => { const st = a + i * .22; if (t < st) return null; return <div key={i} style={{position: 'absolute', left: 140 + i * 125, top: 860 + (i % 2) * 46, width: 34, height: 54, borderRadius: '50% 50% 45% 45%', background: 'rgba(255,255,255,.85)', transform: 'rotate(80deg)', opacity: clamp(1 - (t - st) / 6) * .9}}/>; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', flexDirection: 'column', alignItems: 'center', ...pop(t, a)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>{pre && <Lab s={pre.length > 2 ? s * .5 : s * .8} w={900}>{pre}</Lab>}<Drum v={v} n={n} s={s} dec={dec}/>{suf && <Lab s={s * .55} w={900}>{suf}</Lab>}</div>
      {label && <Lab s={52} style={{marginTop: 34, ...rise(t, ra + dur * .6)}}>{label}</Lab>}{sub && <Lab s={34} w={700} style={{marginTop: 10, ...rise(t, ra + dur * .8)}}>{sub}</Lab>}</div>
  </AbsoluteFill>; };

// ---- a raid lobby: the timer ring and up to twenty places filling; remote players fly in from the edges
const PgRaid = ({t, c, at = 0, n = 20, fill = 20, fillAt, dur = 3, remote, timer = '3:00', label, sub, labelAt, x = 960, y = 470}) => { const a = A(c, at, 0), fa = A(c, fillAt, a + .6);
  const got = Math.floor(fill * eo(seg(t, fa, fa + dur))); const ring = 1 - clamp((t - a) / 30);
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: x - 190, top: y - 330, width: 380, height: 380, ...pop(t, a)}}><svg width={380} height={380}><circle cx={190} cy={190} r={160} fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.5)" strokeWidth={18}/>
      <circle cx={190} cy={190} r={160} fill="none" stroke="#ff9f3d" strokeWidth={18} strokeLinecap="round" strokeDasharray={1005} strokeDashoffset={1005 * (1 - ring)} transform="rotate(-90 190 190)"/></svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Lab s={96} w={900}>{timer}</Lab></div></div>
    <div style={{position: 'absolute', left: x - 560, top: y + 90, width: 1120, display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center'}}>{Array.from({length: n}, (_, i) => { const on = i < got; const fly = remote && on;
      const ka = fa + (i / Math.max(1, fill)) * dur; const kk = eo(seg(t, ka - .3, ka + .2)); const ang = rnd(i * 4.1) * Math.PI * 2;
      return <div key={i} style={{width: 92, height: 92, borderRadius: 46, background: on ? (remote ? G.purple : G.teal) : 'rgba(255,255,255,.22)', border: '6px solid #fff', boxSizing: 'border-box', boxShadow: '0 6px 16px rgba(0,0,0,.25)',
        transform: fly ? `translate(${(1 - kk) * Math.cos(ang) * 900}px, ${(1 - kk) * Math.sin(ang) * 600}px) scale(${lerp(.4, 1, kk)})` : on ? `scale(${lerp(.6, 1, kk)})` : 'none'}}/>; })}</div>
    <div style={{position: 'absolute', ...(n > 20 ? {left: x + 600, top: y + 90 + Math.ceil(n / 10) * 55 - 50, textAlign: 'left'} : {left: 0, right: 0, top: y + 360, textAlign: 'center'}), ...rise(t, fa + .2)}}><Lab s={64} w={900}>{got} / {n}</Lab></div>
    {label && <div style={{position: 'absolute', left: 120, top: 90, ...rise(t, A(c, labelAt, a + .4))}}><Lab s={56}>{label}</Lab>{sub && <Lab s={34} w={700} style={{marginTop: 8}}>{sub}</Lab>}</div>}
  </AbsoluteFill>; };

// ---- coins: an original plain gold coin, the old price struck and the new one rolling up; then the day's remote passes as five slots
const Coin = ({s = 160}) => <div style={{width: s, height: s, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #fff3b0 0 12%, #ffd23a 13% 58%, #e9a800 59% 66%, #ffd23a 67%)', boxShadow: '0 10px 26px rgba(0,0,0,.3), inset 0 0 0 6px #c98a00'}}/>;
const PgCoins = ({t, c, at = 0, from = 100, to = 195, runAt, strikeAt, dur = 1.2, label, sub, limit, x = 960, y = 400}) => { const a = A(c, at, 0), ra = A(c, runAt, a + 1), sa = A(c, strikeAt, ra - .2);
  return <AbsoluteFill><div style={{position: 'absolute', left: 0, right: 0, top: y - 120, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, ...pop(t, a)}}>
    <Coin/><div style={{position: 'relative'}}><Lab s={170} w={900} c={t >= sa ? 'rgba(255,255,255,.55)' : '#fff'}>{from}</Lab>{t >= sa && <div style={{position: 'absolute', left: -10, top: 100, height: 14, background: G.red, borderRadius: 7, width: `${110 * eo(seg(t, sa, sa + .3))}%`}}/>}</div>
    {t >= ra && <Lab s={190} w={900} c={'#fff'} style={{...pop(t, ra)}}>{roll(t, ra, dur, to, from)}</Lab>}</div>
    {label && <div style={{position: 'absolute', left: 0, right: 0, top: y + 140, textAlign: 'center', ...rise(t, ra + dur)}}><Lab s={52}>{label}</Lab>{sub && <Lab s={34} w={700} style={{marginTop: 8}}>{sub}</Lab>}</div>}
    {limit && (() => { const la = A(c, limit.at, ra + 2); return <div style={{position: 'absolute', left: 0, right: 0, top: y + 300, display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center'}}>
      {Array.from({length: limit.n}, (_, i) => <div key={i} style={{width: 96, height: 96, borderRadius: 22, background: G.purple, border: '6px solid #fff', boxSizing: 'border-box', ...pop(t, la + i * .18)}}/>)}
      <Lab s={52} style={{marginLeft: 20, ...rise(t, la + limit.n * .18)}}>{limit.label || 'a day, at most'}</Lab></div>; })()}
  </AbsoluteFill>; };

// ---- a phone (an original rounded handset) over a real photograph: scanning a place, losing the signal, or notifications arriving
const PgPhone = ({t, c, at = 0, mode = 'scan', src, items = [], label, sub, labelAt, x = 1260, bars}) => { const a = A(c, at, 0); const W = 520, H = 980, X = x - W / 2, Y = 50 + (1 - eo5(seg(t, a, a + .6))) * 600;
  const sweep = ((t - a - .6) / 2.4) % 1;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, borderRadius: 70, background: '#11161b', boxShadow: '0 30px 80px rgba(0,0,0,.5), inset 0 0 0 4px #3a434c', padding: 22, boxSizing: 'border-box'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: '#0b1016'}}>
        {src && <Img src={staticFile(`a/photos/${src}.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: mode === 'signal' ? 'brightness(.55)' : 'none'}}/>}
        {mode === 'scan' && t > a + .6 && <>
          <svg width={476} height={936} style={{position: 'absolute', inset: 0}}>{Array.from({length: 14}, (_, i) => <line key={'h' + i} x1={0} x2={476} y1={i * 70 + (t * 8) % 70} y2={i * 70 + (t * 8) % 70} stroke={G.teal} strokeOpacity={.35} strokeWidth={2}/>)}
            {Array.from({length: 8}, (_, i) => <line key={'v' + i} y1={0} y2={936} x1={i * 68} x2={i * 68 + 30} stroke={G.teal} strokeOpacity={.35} strokeWidth={2}/>)}
            {Array.from({length: 40}, (_, i) => <circle key={'p' + i} cx={rnd(i * 3.3) * 476} cy={rnd(i * 7.1) * 936} r={5} fill="#fff" opacity={seg(t, a + .8 + rnd(i) * 3, a + 1.2 + rnd(i) * 3)}/>)}</svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: `${sweep * 100}%`, height: 6, background: G.teal, boxShadow: `0 0 30px 10px ${G.teal}`}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center'}}><Tx s={30} c="#fff" w={700}>Scanning</Tx></div></>}
        {mode === 'signal' && (() => { const nb = bars ? Math.round(lerp(bars.from ?? 4, bars.to ?? 0, seg(t, A(c, bars.at, a + 1), A(c, bars.at, a + 1) + (bars.dur ?? 2)))) : 0;
          return <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>{[0, 1, 2, 3].map(i => <div key={i} style={{width: 40, height: 50 + i * 40, borderRadius: 8, background: i < nb ? '#fff' : 'rgba(255,255,255,.22)'}}/>)}</div>
            <div style={{width: 90, height: 90, borderRadius: 45, border: '10px solid rgba(255,255,255,.25)', borderTopColor: '#fff', transform: `rotate(${t * 400}deg)`}}/></div>; })()}
        {/* 4 Dec, Rachel (11:40): notifications were placed every 170 px, so a two-line one was covered by the next. They now stack by their real height. */}
        {mode === 'notif' && <div style={{position: 'absolute', left: 18, right: 18, top: 70, display: 'flex', flexDirection: 'column', gap: 16}}>{items.map((it, i) => { const ia = A(c, it.at, a + .8 + i * .8); if (t < ia) return null; return <div key={i} style={{position: 'relative', borderRadius: 30, background: '#fbfcfe', boxShadow: '0 10px 30px rgba(0,0,0,.35)', padding: '22px 26px', ...rise(t, ia, .4, -40)}}>
          <Tx s={22} c={G.sub} w={700}>{it.app || ''}</Tx><Tx s={30} w={900} style={{marginTop: 6}}>{it.t}</Tx>{it.s && <Tx s={24} c={G.sub} w={400} style={{marginTop: 4}}>{it.s}</Tx>}</div>; })}</div>}
      </div></div>
    {label && <div style={{position: 'absolute', left: 120, top: 300, width: x - W / 2 - 180, ...rise(t, A(c, labelAt, a + .8))}}><Lab s={62}>{label}</Lab>{sub && <Lab s={36} w={700} style={{marginTop: 14}}>{sub}</Lab>}</div>}
  </AbsoluteFill>; };

// ---- a quote typed into a soft speech panel at the foot of the frame, with the speaker's photograph in a round frame (only when a photograph exists)
const PgQuote = ({t, c, at = 0, lines = [], name, role, photo, px = 50, py = 30, y = 690}) => { const a = A(c, at, 0);
  return <AbsoluteFill><div style={{position: 'absolute', left: 150, right: 150, top: y, minHeight: 260, borderRadius: 40, background: 'rgba(255,255,255,.96)', boxShadow: '0 20px 60px rgba(0,0,0,.35)', padding: '40px 60px 40px ' + (photo ? 300 : 60) + 'px', boxSizing: 'border-box', ...rise(t, a)}}>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, borderRadius: '0 0 40px 40px', background: G.teal}}/>
    {photo && <div style={{position: 'absolute', left: 50, top: -60, width: 220, height: 220, borderRadius: 110, overflow: 'hidden', border: '10px solid #fff', boxShadow: '0 10px 30px rgba(0,0,0,.3)'}}><Img src={staticFile(`a/photos/${photo}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${px}% ${py}%`}}/></div>}
    {lines.map((l, i) => { const la = A(c, l.at, a + .3); const n = Math.floor(l.t.length * seg(t, la, la + (l.type ?? 2))); return <Tx key={i} s={l.s || 48} w={700} c={l.c || G.ink} style={{marginTop: i ? 14 : 0}}>{l.t.slice(0, n)}<span style={{opacity: 0}}>{l.t.slice(n)}</span></Tx>; })}
    {name && <Tx s={28} c={G.tealD} w={900} style={{marginTop: 18}}>{name}{role ? <span style={{color: G.sub, fontWeight: 400}}>{'  ' + role}</span> : null}</Tx>}
  </div></AbsoluteFill>; };

// ---- the world: countries lighting up, routes drawn between cities, a count
const PgWorld = ({t, c, at = 0, lit = [], arcs = [], pins = [], count, title, label, sub, labelAt, zoom = [1, 1.06], focus}) => { const a = A(c, at, 0); const k = clamp((t - a) / 12); const z = lerp(zoom[0], zoom[1], k); const P = WORLD.P;
  // 4 Dec, Rachel: zooming about the middle of the frame pushed the places being talked about (the Americas, Japan) against the edge and cut them,
  // and labels ran into each other, the title and the edge. Now the zoom pans toward the places in the scene, and labels are placed on the
  // screen (constant size, kept inside the frame, moved clear of each other and of the title, count and caption), each on a dark backing.
  const fp = [...pins.map(p => P[p.p]), ...arcs.flatMap(r => [P[r.from], P[r.to]])].filter(Boolean);
  const f = focus || (fp.length ? [fp.reduce((s, q) => s + q[0], 0) / fp.length, fp.reduce((s, q) => s + q[1], 0) / fp.length] : [960, 540]);
  const zk = zoom[1] > zoom[0] ? eio(k) : 0; const sx = lerp(f[0], lerp(f[0], 960, .7), zk), sy = lerp(f[1], lerp(f[1], 560, .7), zk);
  const S = q => [(q[0] - f[0]) * z + sx, (q[1] - f[1]) * z + sy];
  const col = {}; lit.forEach(l => { const la = A(c, l.at, a + .3); if (t >= la) (l.n || []).forEach(n => { col[n] = {c: l.c || G.teal, k: eo(seg(t, la, la + .5))}; }); });
  const busy = []; if (title) busy.push([60, 50, 90 + title.length * 26 + 40, 140]); if (count) busy.push([1920 - 110 - 620, 50, 1860, 260]); if (label) busy.push([80, 880, 110 + Math.max(label.length * 34, (sub || '').length * 19) + 40, 1040]);
  const hit = (r, q) => r[0] < q[2] && q[0] < r[2] && r[1] < q[3] && q[1] < r[3];
  const pinsS = pins.map(p => ({...p, q: S(P[p.p])})); pinsS.forEach(p => busy.push([p.q[0] - 16, p.q[1] - 16, p.q[0] + 16, p.q[1] + 16]));
  const labs = pinsS.map(p => { if (!p.l) return null; const w = p.l.length * 34 * .56 + 28, h = 50; const [x, y] = p.q;
    const cands = []; for (const dy of [-25, 18, -68, 61, -111, 104]) { cands.push([x + 26, y + dy]); cands.push([x - 26 - w, y + dy]); }
    if (p.dx != null) cands.unshift([x + p.dx, y + (p.dy ?? -24)]);
    let best = null; for (const [lx, ly] of cands) { const L = Math.min(Math.max(lx, 50), 1870 - w), T = Math.min(Math.max(ly, 60), 1030 - h); const r = [L, T, L + w, T + h];
      if (!busy.some(q => hit(r, q))) { best = r; break; } if (!best) best = r; }
    busy.push(best); return best; });
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1d4a6a 0%, #0d2236 75%)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${sx - f[0] * z}px, ${sy - f[1] * z}px) scale(${z})`, transformOrigin: '0 0'}}><svg width={1920} height={1080} style={{overflow: 'visible'}}>
      {WORLD.countries.map((k, i) => <path key={i} d={k.d} fill={col[k.n] ? col[k.n].c : '#3c6688'} fillOpacity={col[k.n] ? lerp(.6, 1, col[k.n].k) : .8} stroke="#0d2236" strokeWidth={1.2 / z}/>)}
      {arcs.map((r, i) => { const ra = A(c, r.at, a + .5); if (t < ra) return null; const p = P[r.from], q = P[r.to]; const mx = (p[0] + q[0]) / 2, my = Math.min(p[1], q[1]) - Math.abs(p[0] - q[0]) * .25; const kk = eo(seg(t, ra, ra + (r.dur ?? 1.2)));
        return <path key={i} d={`M ${p[0]} ${p[1]} Q ${mx} ${my} ${q[0]} ${q[1]}`} fill="none" stroke={r.c || '#fff'} strokeWidth={6 / z} strokeLinecap="round" strokeDasharray={3000} strokeDashoffset={3000 - 3000 * kk * .55}/>; })}
      {pins.map((p, i) => { const pa = A(c, p.at, a + .3); if (t < pa) return null; const q = P[p.p]; return <g key={i}><circle cx={q[0]} cy={q[1]} r={(22 + 10 * Math.sin(t * 4)) / z} fill={p.c || G.gold} opacity={.3}/><circle cx={q[0]} cy={q[1]} r={12 / z} fill={p.c || G.gold} stroke="#fff" strokeWidth={4 / z}/></g>; })}
    </svg></div>
    {(title || count) && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 280, background: 'linear-gradient(rgba(8,20,34,.75), rgba(8,20,34,0))'}}/>}
    {pinsS.map((p, i) => { const pa = A(c, p.at, a + .3); const r = labs[i]; if (t < pa || !r) return null; return <div key={i} style={{position: 'absolute', left: r[0], top: r[1], height: 50, padding: '0 14px', borderRadius: 12, background: 'rgba(8,22,36,.72)', display: 'flex', alignItems: 'center', boxSizing: 'border-box', ...rise(t, pa + .1)}}><Lab s={34} w={900} style={{whiteSpace: 'nowrap'}}>{p.l}</Lab></div>; })}
    {title && <div style={{position: 'absolute', left: 90, top: 70, ...rise(t, a + .2)}}><Lab s={46} w={700}>{title}</Lab></div>}
    {count && (() => { const ca = A(c, count.at, a + .5); return <div style={{position: 'absolute', right: 110, top: 70, textAlign: 'right', ...rise(t, ca)}}><Lab s={120} w={900}>{(count.pre || '') + roll(t, ca, count.dur ?? 1.4, count.to, count.from ?? 0, count.dec || 0) + (count.suf || '')}</Lab><Lab s={34} w={700}>{count.label}</Lab></div>; })()}
    {label && <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, background: 'linear-gradient(rgba(8,20,34,0), rgba(8,20,34,.8))', opacity: clamp((t - A(c, labelAt, a + .5)) / .4)}}/>}
    {label && <div style={{position: 'absolute', left: 110, bottom: 100, ...rise(t, A(c, labelAt, a + .5))}}><Lab s={60}>{label}</Lab>{sub && <Lab s={34} w={700} style={{marginTop: 8}}>{sub}</Lab>}</div>}
  </AbsoluteFill>; };

// ---- a line over time (share price, players a day): drawn point by point on the picture, each point landing on its cue
const PgLine = ({t, c, at = 0, pts = [], min = 0, max = 100, title, unit = '', note, y0 = 860, y1 = 300, x0 = 200, x1 = 1720}) => { const a = A(c, at, 0);
  const P = pts.map((p, i) => ({...p, x: lerp(x0, x1, i / Math.max(1, pts.length - 1)), y: lerp(y0, y1, (p.v - min) / (max - min)), a: A(c, p.at, a + .4 + i * .6)}));
  const vis = P.filter(p => t >= p.a); const last = vis[vis.length - 1]; let d = ''; P.forEach((p, i) => { if (t < p.a) return; const prev = P[i - 1]; const k = eo(seg(t, p.a, p.a + .5)); const x = prev ? lerp(prev.x, p.x, k) : p.x, y = prev ? lerp(prev.y, p.y, k) : p.y; d += (d ? ' L ' : 'M ') + x + ' ' + y; });
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><path d={d} fill="none" stroke="#fff" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" style={{filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.45))'}}/>
      {P.map((p, i) => t < p.a + .45 ? null : <circle key={i} cx={p.x} cy={p.y} r={16} fill={p.c || G.teal} stroke="#fff" strokeWidth={6}/>)}</svg>
    {P.map((p, i) => t < p.a + .4 ? null : <div key={i} style={{position: 'absolute', left: p.x - 200, width: 400, top: p.y + (p.below ? 30 : -128), textAlign: 'center', ...rise(t, p.a + .4)}}><Lab s={p.big ? 64 : 48} w={900} c={p.c && p.c !== G.teal ? p.c : '#fff'}>{p.txt}</Lab><Lab s={28} w={700}>{p.d}</Lab></div>)}
    {title && <div style={{position: 'absolute', left: 90, top: 70, ...rise(t, a + .2)}}><Lab s={46} w={700}>{title}</Lab></div>}
    {note && <div style={{position: 'absolute', right: 40, bottom: 26, opacity: .8}}><Lab s={20} w={400}>{note}</Lab></div>}
  </AbsoluteFill>; };

// ---- the chapter card: the town map from above at dusk, the chapter's number and name, its question typed into the search bar
export const PgChapter = ({t, dur, n, title, q, photo, all = [], years = []}) => { const qa = 1.6; const qn = Math.floor(q.length * seg(t, qa, qa + Math.min(2.6, q.length * .05)));
  return <AbsoluteFill style={{background: '#13233a'}}>
    {photo && <Img src={staticFile(`a/photos/${photo}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', transform: `scale(${lerp(1.12, 1.02, eo(clamp(t / dur)))})`, filter: 'brightness(.42) saturate(.9)'}}/>}
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,25,40,.85) 0%, rgba(10,25,40,.2) 70%)'}}/>
    <div style={{position: 'absolute', left: 140, top: 230, ...rise(t, .2)}}><Lab s={40} w={700} c={G.teal}>{`Chapter ${n}`}{years[n - 1] ? <span style={{color: '#fff', opacity: .7, fontWeight: 400}}>{'   ' + years[n - 1]}</span> : null}</Lab></div>
    <div style={{position: 'absolute', left: 140, top: 300, ...rise(t, .45)}}><Lab s={130} w={900}>{title}</Lab></div>
    {/* 4 Dec, Rachel: the question ran out of the bar at 8:32. The bar now sizes itself to the whole question (laid out invisibly
        underneath, so it doesn't grow while typing), and a long question gets a smaller type size so it always fits on the frame. */}
    <div style={{position: 'absolute', left: 140, top: 520, minWidth: 1000, maxWidth: 1680, height: 120, borderRadius: 60, background: 'rgba(255,255,255,.96)', boxShadow: '0 16px 50px rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', padding: '0 60px 0 50px', boxSizing: 'border-box', ...rise(t, 1.1)}}>
      <svg width={48} height={48} viewBox="0 0 24 24" style={{marginRight: 26, flexShrink: 0}}><circle cx={10} cy={10} r={7} fill="none" stroke={G.tealD} strokeWidth={3}/><line x1={15} y1={15} x2={21} y2={21} stroke={G.tealD} strokeWidth={3} strokeLinecap="round"/></svg>
      <div style={{position: 'relative'}}><Tx s={Math.min(46, 46 * 60 / q.length)} w={700} style={{whiteSpace: 'pre', visibility: 'hidden'}}>{q}<span style={{display: 'inline-block', width: 8}}/></Tx>
        <Tx s={Math.min(46, 46 * 60 / q.length)} w={700} style={{whiteSpace: 'pre', position: 'absolute', left: 0, top: 0}}>{q.slice(0, qn)}<span style={{display: 'inline-block', width: 4, height: 50, background: G.teal, marginLeft: 4, verticalAlign: 'middle', opacity: Math.floor(t * 2.5) % 2 ? 1 : 0}}/></Tx></div></div>
    <div style={{position: 'absolute', left: 140, bottom: 90, display: 'flex', gap: 18}}>{all.map((nm, i) => <div key={i} style={{width: 70, height: 10, borderRadius: 5, background: i + 1 < n ? G.teal : i + 1 === n ? '#fff' : 'rgba(255,255,255,.25)', ...rise(t, .3 + i * .05)}}/>)}</div>
  </AbsoluteFill>; };

export const PGK = {pg_map: PgMap, pg_px: PxMap, pg_ship: PgShip, pg_odo: PgOdo, pg_raid: PgRaid, pg_coins: PgCoins, pg_phone: PgPhone, pg_quote: PgQuote, pg_world: PgWorld, pg_line: PgLine};
