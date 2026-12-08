// The Roblox film's second device set: Roblox's own world and screens, drawn as original designs (no avatar is drawn).
// Gio, 26 Nov 2026: the first set leaned on dark rounded cards with rows ("generic templates used on every video"). These replace them.
//   World      a studded baseplate under a blue sky, in real 3D (CSS), with studded bricks (Box)
//   rw_stack   bricks drop onto the baseplate, one per million people, under a rolling count
//   rw_obby    the story's years as checkpoint platforms in the sky; the camera travels to the newest one
//   rw_words   three big bricks land with a word on each, a quote typed above
//   rw_wall    a wall built brick by brick: the months of two years
//   rw_hud     the in-game screen furniture over a real Roblox image or the baseplate: leaderboard top right, chat top left, a counter top centre
//   rb_page    an experience's page: title, maker, the active count, the green Play button
//   rb_prompt  the purchase prompt: an item, a price, Buy
//   rb_ie      a 2004 browser window trying three addresses
//   rb_mail6   a 2006 mail window with one line typed
//   RwChapter  the chapter card: the baseplate, the title, the question typed into the chat bar
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Tx = ({children, s = 40, w = 400, c = TH.text, f = TH.font, lh = 1.2, ls, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, lineHeight: lh, letterSpacing: ls, fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
const rich = (s, ac = TH.accent) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const fin = (t, at, d = .45) => ({opacity: seg(t, at, at + d)});
const up = (t, at, d = .55, dy = 16) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * dy}px)`}; };
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const typed = (txt, t, at, dur) => String(txt).slice(0, Math.floor(clamp((t - at) / Math.max(.01, dur)) * String(txt).length));
const HUDSH = '0 0 3px rgba(0,0,0,.9), 0 3px 0 rgba(0,0,0,.35), 0 8px 30px rgba(0,0,0,.55)';
export const BR = {red: '#d5342a', blue: '#2f6fd6', yellow: '#f2c230', green: '#3fa34d', grey: '#a3a6ab', dark: '#3b3e45', base: '#4c9a45', play: '#00b06f'};
const studs = (u, o = .26) => ({backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${o}) 0 28%, rgba(0,0,0,.16) 29% 35%, transparent 36%)`, backgroundSize: `${u}px ${u}px`});

// ---- the 3D world. x to the right, y up, z towards the viewer; units are pixels before perspective.
const Face = ({w, h, tf, bg, br = 1, style, children}) => <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: tf, background: bg, filter: `brightness(${br})`, ...style}}>{children}</div>;
export const Box = ({x = 0, y = 0, z = 0, w = 100, h = 60, d = 100, c = BR.red, u = 50, o = 1, front, top}) => o <= 0 ? null : <>
  <Face w={w} h={h} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z + d / 2}px)`} bg={c} style={{opacity: o, boxShadow: 'inset 0 -8px 0 rgba(0,0,0,.14), inset 0 0 0 1px rgba(0,0,0,.18)'}}>{front}</Face>
  <Face w={w} h={d} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z + d / 2}px) rotateX(-90deg)`} bg={c} br={1.16} style={{opacity: o, ...studs(u), boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.14)'}}>{top}</Face>
  <Face w={d} h={h} tf={`translate3d(${x + w / 2}px, ${-(y + h)}px, ${z + d / 2}px) rotateY(90deg)`} bg={c} br={.74} style={{opacity: o}}/>
  <Face w={d} h={h} tf={`translate3d(${x - w / 2}px, ${-(y + h)}px, ${z - d / 2}px) rotateY(-90deg)`} bg={c} br={.82} style={{opacity: o}}/></>;
const CLOUDS = [[180, 150, 420], [760, 90, 300], [1280, 190, 480], [1650, 110, 260], [460, 300, 240]];
export const World = ({t = 0, rx = -24, ry = -26, cx = 960, cy = 760, s = 1, ground = true, dim = 0, gz = 0, gd = 3900, children}) => <AbsoluteFill style={{background: 'linear-gradient(180deg, #4f9bef 0%, #86bdf6 46%, #cfe6fb 78%, #e4f0fb 100%)', overflow: 'hidden'}}>
  {CLOUDS.map(([x, y, w], i) => <div key={i} style={{position: 'absolute', left: ((x + t * (6 + i * 2)) % 2300) - 200, top: y, width: w, height: w * .26, borderRadius: w, background: 'rgba(255,255,255,.82)', filter: 'blur(6px)'}}/>)}
  <div style={{position: 'absolute', inset: 0, perspective: 2400, perspectiveOrigin: '50% 36%'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `translate3d(${cx}px, ${cy}px, 0px) scale3d(${s}, ${s}, ${s}) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
      {ground && <Face w={9000} h={gd} tf={`translate3d(-4500px, 0px, ${1500 + gz}px) rotateX(-90deg)`} bg={BR.base} style={{...studs(100, .2)}}/>}
      {children}</div></div>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(210,232,251,0) 30%, rgba(210,232,251,.5) 44%, rgba(210,232,251,0) 56%)', pointerEvents: 'none'}}/>
  {dim > 0 && <AbsoluteFill style={{background: `rgba(8,10,18,${dim})`}}/>}
</AbsoluteFill>;
const drop = (d, Y = 0, from = 900) => d <= 0 ? null : (d < .34 ? lerp(from, Y, (d / .34) ** 2) : Y + Math.abs(Math.sin((d - .34) * 13)) * 26 * Math.exp(-(d - .34) * 7));

// ---- bricks drop onto the baseplate, one per million; the count rolls above them
export const RwStack = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ra = A(c, e.runAt, at + .4), dur = e.dur ?? 1.8; const k = eo(seg(t, ra, ra + dur)); const v = (e.to || 0) * k; const cols = e.cols ?? 9, n = e.n ?? 45, per = e.per ?? 1e6;
  const cols5 = [BR.red, BR.yellow, BR.blue, BR.green, '#e8e8ea']; const W = 150, D = 150, H = 90, G = 16; const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={lerp(-27, -23, kk)} ry={lerp(-33, -24, kk)} cy={e.cy ?? 820} s={(e.sc ?? 1) * lerp(.92, 1, kk)}>
      {Array.from({length: n}, (_, i) => { const col = i % cols, row = Math.floor(i / cols); const need = (i + .5) * per; const kq = (e.to || 0) > 0 ? need / e.to : 0; const tq = ra + dur * (1 - Math.cbrt(1 - Math.min(.999, kq)));   // when the count passes this brick
        let y = drop(t - tq + .34); if (y == null) return null; if (e.floatAt != null) { const fk = seg(t, A(c, e.floatAt), A(c, e.floatAt) + .8); y += fk * (70 + 34 * Math.sin((t + i * .7) * 1.6)); }
        return <Box key={i} x={(col - (cols - 1) / 2) * (W + G)} z={(row - (Math.ceil(n / cols) - 1) / 2) * (D + G) - 80} y={y} w={W} h={H} d={D} c={e.hi != null ? (i < e.hi ? '#f2c230' : '#8d9199') : cols5[(col + row * 2) % 5]} u={75}/>; })}
    </World>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 70, textAlign: 'center'}}>
      {e.top && <Tx s={38} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{e.top}</Tx>}
      <Tx s={e.s ?? 220} w={800} lh={1.05} ls={-3} c={'#fff'} style={{textShadow: HUDSH}}>{e.text != null ? e.text : <>{e.pre ?? ''}{e.div ? num(v / e.div, e.dec || 0) : num(v)}{e.unit ?? ''}{t >= ra + dur ? (e.plus ?? '') : ''}</>}</Tx>
      {e.sub && <div style={up(t, A(c, e.subAt, ra + dur + .2))}><Tx s={44} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{e.sub}</Tx></div>}</div>
    {e.note && <div style={{position: 'absolute', right: 34, bottom: 22, ...fin(t, at + .8, .5)}}><Tx s={18} c={'rgba(255,255,255,.9)'} style={{textShadow: '0 1px 6px rgba(0,0,0,.8)'}}>{e.note}</Tx></div>}
  </AbsoluteFill>; };

// ---- the years as checkpoint platforms; the camera travels from the one before to the newest
export const RwObby = ({t, c, sd = 6, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const cur = e.cur ?? its.length - 1; const ga = A(c, e.goAt, at + .25); const k = eio(seg(t, ga, ga + (e.travel ?? 1.1)));
  const SX = 640, SY = 110; const px = i => i * SX, py = i => i * SY; const fx = lerp(px(Math.max(0, cur - 1)), px(cur), k), fy = lerp(py(Math.max(0, cur - 1)), py(cur), k); const lit = seg(t, ga + (e.travel ?? 1.1) - .15, ga + (e.travel ?? 1.1) + .2);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-17} ry={-24} cx={960} cy={720} ground={false}>
      {its.map((it, i) => { const on = i < cur ? 1 : i === cur ? lit : 0; return <React.Fragment key={i}>
        <Box x={px(i) - fx} y={py(i) - fy} z={0} w={340} h={54} d={340} c={on > .5 ? (it.c || BR.green) : '#aab2bd'} u={85}/>
        <Face w={420} h={230} tf={`translate3d(${px(i) - fx - 210}px, ${-(py(i) - fy + 54 + 250)}px, 0px)`} bg={'transparent'} style={{opacity: i <= cur ? lerp(.55, 1, on) : .5}}>
          <Tx s={130} w={800} lh={1} c={'#fff'} style={{textAlign: 'center', textShadow: HUDSH}}>{it.label}</Tx>
          <Tx s={36} w={600} c={'#fff'} style={{textAlign: 'center', marginTop: 10, textShadow: HUDSH, whiteSpace: 'nowrap', opacity: i <= cur ? 1 : 0}}>{it.sub}</Tx></Face></React.Fragment>; })}
    </World></AbsoluteFill>; };

// ---- three big bricks land with a word on each; a quote is typed above them
export const RwWords = ({t, c, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ta = A(c, e.typeAt, at + .2); const q = e.text ? typed(e.text, t, ta, e.type ?? 4) : ''; const cols = [BR.red, BR.yellow, BR.blue]; const W = 470, G = 60;
  const ha = A(c, e.headOut, 1e9);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-20} ry={-12} cy={760} s={.78}>
      {(e.items || []).map((b, i) => { const y = drop(t - A(c, b.at) , 0, 1100); if (y == null) return null;
        return <Box key={i} x={(i - 1) * (W + G)} y={y} z={0} w={W} h={200} d={240} c={cols[i % 3]} u={117.5}
          front={<div style={{width: W, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={96} w={800} c={'#fff'} style={{textShadow: '0 4px 0 rgba(0,0,0,.25)'}}>{b.label}</Tx></div>}/>; })}
    </World>
    <div style={{position: 'absolute', left: 110, width: 1700, top: 90, textAlign: 'center'}}>
      {e.head && <div style={{...up(t, at + .1), opacity: (t < at + .1 ? 0 : 1) * (1 - seg(t, ha, ha + .3))}}><Tx s={e.hs ?? 92} w={800} c={'#fff'} lh={1.15} style={{textShadow: HUDSH, whiteSpace: 'pre-line'}}>{e.head}</Tx></div>}
      {e.text && t >= ta && <div style={{position: 'absolute', left: 0, width: 1700, top: 0}}><Tx s={e.s ?? 58} w={700} c={'#fff'} lh={1.25} style={{textShadow: HUDSH, whiteSpace: 'pre-line'}}>{q}<span style={{opacity: 0}}>{String(e.text).slice(q.length)}</span></Tx>
        {e.by && <div style={fin(t, A(c, e.byAt, ta + 4.4), .5)}><Tx s={30} w={600} c={'#fff'} style={{marginTop: 18, textShadow: HUDSH}}>{e.by}</Tx></div>}</div>}</div>
  </AbsoluteFill>; };

// ---- a wall built brick by brick: two courses of twelve, the months of two years
export const RwWall = ({t, c, sd = 7, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const fa = A(c, e.fillAt, at + .4), per = e.per ?? .085; const W = 150, G = 6, H = 110; const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-19} ry={lerp(-22, -12, kk)} cy={800} s={.68}>
      {[0, 1].map(r => Array.from({length: 12}, (_, i) => { const y = drop(t - (fa + (r * 12 + i) * per), r * H, r * H + 700); if (y == null) return null;
        return <Box key={r + '_' + i} x={(i - 5.5) * (W + G) + (r ? 0 : 0)} y={y} z={0} w={W} h={H} d={150} c={r ? BR.blue : BR.red} u={75}/>; }))}
      {(e.years || ['2004', '2005']).map((yv, r) => <Face key={r} w={260} h={110} tf={`translate3d(${-6.2 * (W + G) - 280}px, ${-(r * H + H)}px, 76px)`} bg={'transparent'} style={fin(t, fa + r * 12 * per, .4)}><Tx s={78} w={800} c={'#fff'} style={{textShadow: HUDSH, textAlign: 'right'}}>{yv}</Tx></Face>)}
    </World>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 84, textAlign: 'center'}}><Tx s={104} w={800} c={'#fff'} style={{textShadow: HUDSH}}>{e.title}</Tx>
      <div style={{display: 'flex', justifyContent: 'center', gap: 60, marginTop: 26}}>{(e.words || []).map((w, i) => <div key={i} style={up(t, A(c, w.at), .45, 12)}><Tx s={62} w={700} c={'#fff'} style={{textShadow: HUDSH}}>{w.s}</Tx></div>)}</div></div>
  </AbsoluteFill>; };

// ---- the in-game screen furniture: leaderboard top right, chat top left, a counter top centre. Over a real Roblox image, the baseplate, or nothing (bg: null).
const HP = {background: 'rgba(18,20,26,.62)', borderRadius: 12, backdropFilter: 'blur(6px)'};
export const RwHud = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + .45); const b = e.board, ch = e.chat || [], big = e.big; const kk = clamp((t - at) / Math.max(3, sd - at));
  return <AbsoluteFill style={{opacity: o}}>
    {e.bg === 'world' ? <World t={t} dim={e.dim ?? .28} rx={-20} ry={lerp(-26, -16, kk)} cy={860}>{(e.pads || []).map((p, i) => { const g = seg(t, A(c, p.outAt, 1e9), A(c, p.outAt, 1e9) + .7); const y0 = drop(t - A(c, p.at, at) , 0, 900); return y0 == null ? null : <Box key={i} x={p.x} z={p.z || 0} y={y0 + g * g * 900} w={p.w || 240} h={p.h || 300} d={p.w || 240} c={p.c || BR.red} u={(p.w || 240) / 2} o={1 - g}/>; })}</World>
      : e.bg ? <><Img src={staticFile(`a/photos/${e.bg}.jpg`)} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', transform: `scale(${lerp(1.04, 1.12, kk)})`, filter: `brightness(${e.b ?? .62}) blur(${e.blur ?? 0}px)`}}/>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 48%, rgba(6,6,7,0) 45%, rgba(6,6,7,.5) 100%)'}}/></> : null}
    {/* the top bar: menu and chat buttons, as on every Roblox screen */}
    {e.bar !== false && <div style={{position: 'absolute', left: 36, top: 30, display: 'flex', gap: 14}}>{[0, 1].map(i => <div key={i} style={{width: 64, height: 64, borderRadius: 16, ...HP, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {i === 0 ? <div style={{width: 28, height: 28, background: '#fff', transform: 'rotate(15deg)', borderRadius: 3, position: 'relative'}}><div style={{position: 'absolute', left: 10, top: 10, width: 8, height: 8, background: '#22252b'}}/></div> : <div style={{width: 30, height: 22, borderRadius: 7, border: '3px solid #fff'}}/>}</div>)}</div>}
    {ch.length > 0 && t >= Math.min(...ch.map(m => A(c, m.at, at + .5))) && <div style={{position: 'absolute', left: 36, top: 116, width: e.chatW ?? 900, padding: '18px 24px', ...HP}}>{ch.map((m, i) => { const a = A(c, m.at, at + .5 + i * .6); return <div key={i} style={{...up(t, a, .35, 10), display: t >= a || m.keep ? 'block' : 'none'}}>
      <Tx s={e.chatS ?? 38} w={600} c={'#fff'} lh={1.5} style={{textShadow: '0 1px 3px rgba(0,0,0,.6)'}}>{m.name && <span style={{color: m.c || '#7ad3ff'}}>{m.name}: </span>}{m.type ? typed(m.text, t, a + .1, m.type) : m.text}</Tx></div>; })}</div>}
    {b && <div style={{position: 'absolute', right: 36, top: 30, width: b.w ?? 720, ...HP, overflow: 'hidden', ...fin(t, A(c, b.at, at), .4)}}>
      <div style={{display: 'flex', padding: '16px 26px', background: 'rgba(255,255,255,.08)'}}><Tx s={32} w={700} c={'#fff'} style={{flex: 1}}>{b.title}</Tx><Tx s={32} w={700} c={'#fff'}>{b.col || ''}</Tx></div>
      {(b.rows || []).map((r, i) => { const a = A(c, r.at, at + .4 + i * .4); const on = t >= a; const gone = r.outAt != null ? seg(t, A(c, r.outAt), A(c, r.outAt) + .4) : 0; const v = r.to != null ? lerp(0, r.to, eo(seg(t, a, a + (r.dur ?? 1.2)))) : null;
        return <div key={i} style={{display: 'flex', alignItems: 'center', padding: `${b.pad ?? 18}px 26px`, borderTop: '1px solid rgba(255,255,255,.08)', opacity: (on ? 1 : .0) * lerp(1, .25, gone), background: r.hot && on ? 'rgba(0,176,111,.22)' : 'transparent'}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: gone > .5 ? '#6a6e76' : (r.c || BR.play), marginRight: 18}}/>
          <Tx s={b.s ?? 40} w={600} c={'#fff'} style={{flex: 1, textDecoration: gone > .5 ? 'line-through' : 'none', whiteSpace: 'nowrap'}}>{r.name}</Tx>
          <Tx s={r.s ?? (b.vs ?? 52)} w={800} c={'#fff'} lh={1} style={{whiteSpace: 'pre'}}>{r.pre ?? ''}{v != null ? num(v, r.dec || 0) : (r.v ?? '')}{r.unit ?? ''}</Tx></div>; })}</div>}
    {big && t >= A(c, big.at, at) && (() => { const a = A(c, big.at, at), ra = A(c, big.runAt, a + .3), d = big.dur ?? 1.6; const v = lerp(0, big.to || 0, eo(seg(t, ra, ra + d))); const land = t >= ra + d ? lerp(1.04, 1, eo5(seg(t, ra + d, ra + d + .4))) : 1;
      return <div style={{position: 'absolute', left: 0, width: 1920, top: big.y ?? 400, textAlign: 'center', ...fin(t, a, .35)}}>
        {big.top && <Tx s={44} w={700} c={'#fff'} style={{textShadow: HUDSH, marginBottom: 6}}>{big.top}</Tx>}
        <div style={{transform: `scale(${land})`}}><Tx s={big.s ?? 230} w={800} lh={1.05} ls={-3} c={big.c || '#7dffb2'} style={{textShadow: HUDSH, whiteSpace: 'pre'}}>{big.text != null ? big.text : <>{big.pre ?? ''}{num(v, big.dec || 0)}{big.unit ?? ''}</>}</Tx></div>
        {big.sub && <div style={up(t, A(c, big.subAt, ra + d + .1))}><Tx s={44} w={600} c={'#fff'} style={{textShadow: HUDSH, marginTop: 4}}>{big.sub}</Tx></div>}</div>; })()}
    {e.credit && <div style={{position: 'absolute', right: 30, bottom: 20}}><Tx s={15} c={'rgba(255,255,255,.7)'} style={{textShadow: '0 1px 8px rgba(0,0,0,.95)'}}>{e.credit}</Tx></div>}
  </AbsoluteFill>; };

// ---- an experience's page: a studded thumbnail, the title typed, who made it, the active count, the green Play button
export const RbPage = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .55)); const ta = A(c, e.titleAt, at + .3); const na = A(c, e.numAt, at + 2), d = e.dur ?? 1.4; const v = lerp(0, e.to || 0, eo(seg(t, na, na + d)));
  const pulse = 1 + .03 * Math.sin((t - at) * 5) * (t >= na ? 1 : 0); const title = typed(e.title, t, ta, e.type ?? .9);
  return <AbsoluteFill style={{opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 22}px)`}}>
    <div style={{position: 'absolute', left: 150, top: 200, width: 760, height: 428, borderRadius: 20, overflow: 'hidden', background: BR.base, ...studs(95, .22), boxShadow: '0 40px 100px rgba(0,0,0,.6)'}}>
      {[[70, 250, BR.red], [260, 190, BR.yellow], [450, 250, BR.blue], [545, 155, '#e8e8ea']].map(([x, y, col], i) => <div key={i} style={{position: 'absolute', left: x, top: y + (1 - eo5(seg(t, at + .3 + i * .12, at + .7 + i * .12))) * -300, width: 190, height: 95, borderRadius: 8, background: col, ...studs(47.5, .3), boxShadow: '0 14px 0 rgba(0,0,0,.25)'}}/>)}
      <div style={{position: 'absolute', right: 14, bottom: 10}}><Tx s={15} c={'rgba(255,255,255,.85)'}>{e.thumbNote || 'Illustration, not the game’s artwork'}</Tx></div></div>
    <div style={{position: 'absolute', left: 980, top: 196, width: 820}}>
      <Tx s={e.ts ?? 92} w={800} lh={1.05} style={{whiteSpace: 'pre', minHeight: 100}}>{title}</Tx>
      {e.by && <div style={fin(t, A(c, e.byAt, ta + 1), .4)}><Tx s={38} c={TH.sub} style={{marginTop: 14}}>By <span style={{color: '#fff', fontWeight: 600}}>{e.by}</span></Tx></div>}
      <div style={{display: 'flex', gap: 60, marginTop: 44}}>
        {e.to != null && <div style={fin(t, na - .2, .3)}><Tx s={30} c={TH.sub}>{e.numLabel || 'Active'}</Tx><Tx s={e.ns ?? 110} w={800} lh={1.1} ls={-2}>{num(v)}</Tx></div>}</div>
      <div style={{display: 'flex', gap: 40, marginTop: 6}}>{(e.stats || []).map((s, i) => <div key={i} style={fin(t, A(c, s.at, at + 1), .4)}><Tx s={28} c={TH.sub}>{s.k}</Tx><Tx s={46} w={700}>{s.v}</Tx></div>)}</div>
    </div>
    <div style={{position: 'absolute', left: 150, top: 668, width: 1650, height: 132, borderRadius: 22, background: BR.play, transform: `scale(${pulse})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 24px 60px rgba(0,176,111,.35)', ...fin(t, at + .4, .4)}}>
      <div style={{width: 0, height: 0, borderLeft: '62px solid #fff', borderTop: '38px solid transparent', borderBottom: '38px solid transparent'}}/></div>
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, top: 846, textAlign: 'center', ...up(t, A(c, e.subAt, na + d + .2))}}><Tx s={36} c={TH.sub}>{rich(e.sub)}</Tx></div>}
  </AbsoluteFill>; };

// ---- the purchase prompt: what is being bought, the price, Cancel and Buy; Buy is pressed and the prompt says it went through
export const RbPrompt = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .4)); const pa = A(c, e.pressAt, at + 2.4); const pr = seg(t, pa, pa + .12) * (1 - seg(t, pa + .12, pa + .3)); const done = t >= pa + .2; const ra = A(c, e.runAt, at + .3); const v = e.to != null ? lerp(0, e.to, eo(seg(t, ra, ra + (e.dur ?? 1.1)))) : null;
  return <AbsoluteFill style={{background: `rgba(6,7,10,${.55 * clamp(k * 1.4)})`}}><AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `scale(${lerp(.92, 1, k)})`}}>
    <div style={{width: 1180, borderRadius: 26, background: '#2b2d33', boxShadow: '0 50px 130px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)', overflow: 'hidden'}}>
      <div style={{padding: '30px 48px', borderBottom: '1px solid rgba(255,255,255,.1)', textAlign: 'center'}}><Tx s={44} w={700}>{done ? (e.doneTitle || 'Purchase completed') : (e.title || 'Buy item')}</Tx></div>
      <div style={{padding: '44px 56px 30px', textAlign: 'center'}}>
        <Tx s={44} c={TH.sub} lh={1.35}>{e.q1 ?? 'Would you like to buy'} <span style={{color: '#fff', fontWeight: 700}}>{e.item}</span> {e.q2 ?? 'for'}</Tx>
        {(v != null || e.price) ? <Tx s={e.s ?? 190} w={800} lh={1.15} ls={-3} style={{whiteSpace: 'pre'}}>{e.pre ?? '$'}{v != null ? num(v, e.dec || 0) : e.price}<span style={{color: TH.accent}}>{e.unit ?? ''}</span></Tx> : <div style={{height: 24}}/>}
        {e.note && <div style={fin(t, A(c, e.noteAt, at + 1.4), .4)}><Tx s={32} c={TH.sub}>{e.note}</Tx></div>}</div>
      <div style={{display: 'flex', gap: 24, padding: '20px 48px 46px'}}>
        <div style={{flex: 1, height: 100, borderRadius: 16, border: '2px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: done ? .3 : 1}}><Tx s={42} w={700}>Cancel</Tx></div>
        <div style={{flex: 1, height: 100, borderRadius: 16, background: done ? BR.play : '#fff', transform: `scale(${1 - pr * .06})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={42} w={700} c={done ? '#fff' : '#15161a'}>{done ? (e.done || 'Sold') : 'Buy'}</Tx></div></div>
    </div></AbsoluteFill></AbsoluteFill>; };

// ---- a 2004 browser window: the address is typed, the page that loads is empty; three addresses, the third stays
export const RbIe = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const its = e.items || []; const cur = its.reduce((m, x, i) => t >= A(c, x.at) ? i : m, -1);
  const it = cur >= 0 ? its[cur] : null; const a = it ? A(c, it.at) : 0; const ty = it ? (it.type ?? .7) : .7; const txt = it ? typed(it.url, t, a, ty) : ''; const loaded = it ? seg(t, a + ty + .1, a + ty + .5) : 0; const ka = A(c, e.keepAt, 1e9);
  const btn = (s, w = 30) => <div style={{width: w, height: 30, borderRadius: 5, background: 'linear-gradient(180deg, #3c8cf0, #1a5fd0)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={18} w={800} c={'#fff'}>{s}</Tx></div>;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 20 - 10}px)`}}>
    <div style={{width: 1500, height: 780, borderRadius: '12px 12px 4px 4px', overflow: 'hidden', background: '#ece9d8', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 3px #0a3fb0'}}>
      <div style={{height: 52, background: 'linear-gradient(180deg, #2a7bf0 0%, #0a50d8 55%, #0a46c0 100%)', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10}}>
        <Tx s={25} w={700} c={'#fff'} f={'Arial, Helvetica, sans-serif'} style={{flex: 1, textShadow: '1px 1px 0 rgba(0,0,0,.4)'}}>{it && loaded > .5 ? it.url + ' ' : ''}Microsoft Internet Explorer</Tx>{btn('_')}{btn('□')}<div style={{width: 30, height: 30, borderRadius: 5, background: 'linear-gradient(180deg, #f08060, #d03818)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={18} w={800} c={'#fff'}>×</Tx></div></div>
      <div style={{height: 40, display: 'flex', alignItems: 'center', gap: 30, padding: '0 16px', borderBottom: '1px solid #c5c2b0'}}>{['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'].map(m => <Tx key={m} s={22} c={'#111'} f={'Arial, Helvetica, sans-serif'}>{m}</Tx>)}</div>
      <div style={{height: 62, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', borderBottom: '1px solid #c5c2b0'}}><Tx s={22} c={'#555'} f={'Arial, Helvetica, sans-serif'}>Address</Tx>
        <div style={{flex: 1, height: 42, background: '#fff', border: `2px solid ${t >= ka ? '#1a5fd0' : '#7f9db9'}`, display: 'flex', alignItems: 'center', padding: '0 12px'}}><Tx s={28} c={'#111'} f={'Arial, Helvetica, sans-serif'}>http://www.{txt}{it && txt.length < it.url.length ? '|' : ''}</Tx></div>
        <div style={{padding: '6px 18px', border: '1px solid #9a9784', background: '#f5f4ea'}}><Tx s={22} c={'#111'} f={'Arial, Helvetica, sans-serif'}>Go</Tx></div></div>
      <div style={{position: 'relative', height: 590, background: '#fff'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: loaded}}><Tx s={34} c={'#b0b0b0'} f={'Arial, Helvetica, sans-serif'}>{e.blank || '(an empty page)'}</Tx></div>
        <div style={{position: 'absolute', left: 30, top: 26, display: 'flex', flexDirection: 'column', gap: 12}}>{its.map((x, i) => i < cur || (i === cur && loaded > .5) ? <div key={i} style={{display: 'flex', gap: 16, alignItems: 'center'}}>
          <div style={{width: 16, height: 16, borderRadius: 8, background: i === cur && t >= ka ? BR.play : '#b8b8b8'}}/><Tx s={30} w={i === cur && t >= ka ? 700 : 400} c={i === cur && t >= ka ? '#111' : '#888'} f={'Arial, Helvetica, sans-serif'}>{x.url}</Tx></div> : null)}</div>
      </div>
      <div style={{height: 36, background: '#ece9d8', borderTop: '1px solid #c5c2b0', display: 'flex', alignItems: 'center', padding: '0 14px'}}><Tx s={20} c={'#333'} f={'Arial, Helvetica, sans-serif'}>{it && loaded < 1 ? 'Opening page http://www.' + txt : 'Done'}</Tx></div>
    </div>
    {e.sub && <div style={up(t, A(c, e.subAt, at + 1))}><Tx s={30} c={TH.sub} style={{marginTop: 26}}>{e.sub}</Tx></div>}
  </AbsoluteFill>; };

// ---- a 2006 mail window: sender, date, one line typed
export const RbMail6 = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const ta = A(c, e.typeAt, at + .5), ty = e.type ?? 1.6; const body = typed(e.text, t, ta, ty); const F = 'Arial, Helvetica, sans-serif';
  return <AbsoluteFill style={{display: 'flex', alignItems: e.left ? 'flex-start' : 'center', justifyContent: 'center', flexDirection: 'column', paddingLeft: e.left ? 110 : 0, opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 20 + (e.dy || 0)}px)`}}>
    <div style={{width: e.w ?? 1240, borderRadius: '12px 12px 4px 4px', overflow: 'hidden', background: '#fff', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 3px #0a3fb0'}}>
      <div style={{height: 52, background: 'linear-gradient(180deg, #2a7bf0 0%, #0a50d8 55%, #0a46c0 100%)', display: 'flex', alignItems: 'center', padding: '0 16px'}}><Tx s={25} w={700} c={'#fff'} f={F} style={{textShadow: '1px 1px 0 rgba(0,0,0,.4)'}}>{e.win || 'Message'}</Tx></div>
      <div style={{background: '#ece9d8', padding: '16px 26px', borderBottom: '1px solid #c5c2b0'}}>{(e.head || []).map((h, i) => <div key={i} style={{display: 'flex', gap: 16}}><Tx s={26} w={700} c={'#444'} f={F} style={{width: 110}}>{h[0]}</Tx><Tx s={26} c={'#111'} f={F}>{h[1]}</Tx></div>)}</div>
      <div style={{padding: '44px 40px 54px', minHeight: 170}}><Tx s={e.s ?? 64} w={700} c={'#111'} f={F} lh={1.25} style={{whiteSpace: 'pre-wrap'}}>{body}<span style={{opacity: 0}}>{String(e.text).slice(body.length)}</span></Tx>
        {e.sign && <div style={fin(t, ta + ty + .1, .4)}><Tx s={38} c={'#444'} f={F} style={{marginTop: 22}}>{e.sign}</Tx></div>}</div></div>
  </AbsoluteFill>; };

export const RWK = {rw_stack: RwStack, rw_obby: RwObby, rw_words: RwWords, rw_wall: RwWall, rw_hud: RwHud, rb_page: RbPage, rb_prompt: RbPrompt, rb_ie: RbIe, rb_mail6: RbMail6};

// ---- the chapter card: the baseplate and a spawn pad, "Chapter N", the title typed large, the chapter's question typed into the chat bar
export const RwChapter = ({t, n, title, q}) => { const T0 = 1.1, per = .07; const ty = Math.floor(clamp((t - T0) / (title.length * per)) * title.length); const done = T0 + title.length * per; const cur = t > T0 - .2 && t < done + .9 && Math.floor(t * 2.4) % 2 === 0; const qa = done + .5;
  const plain = q.replace(/\[\[|\]\]/g, ''); const qn = Math.floor(clamp((t - qa) / (plain.length * .04)) * plain.length); const k = clamp(t / 8);
  return <AbsoluteFill style={{opacity: seg(t, 0, .5)}}>
    <World t={t} rx={lerp(-20, -16, k)} ry={lerp(-34, -22, k)} cy={900} dim={.12}>
      <Box x={0} y={0} z={0} w={420} h={30} d={420} c={'#8a8f98'} u={105} top={<div style={{width: 420, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 250, height: 250, borderRadius: '50%', border: '26px solid rgba(255,255,255,.75)'}}/></div>}/>
      {Array.from({length: n}, (_, i) => { const y = drop(t - .5 - i * .15, 30 + i * 80, 900); return y == null ? null : <Box key={i} x={0} y={y} z={0} w={170} h={80} d={170} c={[BR.red, BR.yellow, BR.blue][i % 3]} u={85}/>; })}
    </World>
    <div style={{position: 'absolute', left: 130, top: 150}}>
      <div style={fin(t, .5, .5)}><Tx s={46} w={700} c={'#fff'} style={{textShadow: HUDSH, marginBottom: 10}}>Chapter {n}</Tx></div>
      <Tx s={170} w={800} lh={1.04} ls={-3} c={'#fff'} style={{whiteSpace: 'pre', textShadow: HUDSH}}>{title.slice(0, ty)}<span style={{display: 'inline-block', width: 9, height: 128, marginLeft: 8, marginRight: -17, background: cur ? '#fff' : 'transparent'}}/><span style={{opacity: 0}}>{title.slice(ty)}</span></Tx></div>
    <div style={{position: 'absolute', left: 130, bottom: 110, width: 1660, height: 96, borderRadius: 16, ...HP, background: 'rgba(18,20,26,.72)', display: 'flex', alignItems: 'center', padding: '0 34px', ...fin(t, done + .1, .4)}}>
      <Tx s={46} w={600} c={qn > 0 ? '#fff' : 'rgba(255,255,255,.55)'} style={{whiteSpace: 'pre'}}>{qn > 0 ? plain.slice(0, qn) : 'To chat click here or press / key'}{qn > 0 && qn < plain.length ? '|' : ''}</Tx></div>
  </AbsoluteFill>; };
