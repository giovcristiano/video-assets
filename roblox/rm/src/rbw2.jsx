// The Roblox film's devices for chapters 2 to 9. Same rules as rbw.jsx: Roblox's own world and screens as original drawings, no avatar drawn.
//   rw_bars     brick towers as a chart (users by year, quarters, money)
//   rw_labels   named bricks landing on the baseplate (states that sued, features, names)
//   rw_outage   the baseplate's bricks go grey and the sky goes dark while an hour count runs; then the colour comes back
//   rb_disc     the grey "Disconnected" box, with the message changing on cue
//   rb_coin     a currency counter: a coin, a rolling amount, one line, an optional share bar
//   rb_card     the Builders Club card: a hard hat and three lines that arrive on their words
//   rb_age      the age check: a camera frame with a scan line (no face), then six age groups; neighbours can chat
//   rb_oof      a name tag and health bar draining to zero, a brick breaking apart, and the word in a chat bubble; the bubble can be removed and return
//   rb_logo     Roblox's real wordmark and Tilt (press-kit files) on the stage, with a line under them
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp} from './lib.jsx';
import {TH} from './edtheme.js';
import {World, Box, BR} from './rbw.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const Tx = ({children, s = 40, w = 400, c = TH.text, f = TH.font, lh = 1.2, ls, style}) => <div style={{fontFamily: f, fontWeight: w, fontSize: s, color: c, lineHeight: lh, letterSpacing: ls, fontFeatureSettings: '"tnum" 1', ...style}}>{children}</div>;
const rich = (s, ac = TH.accent) => String(s).split(/(\[\[.*?\]\])/).map((p, i) => p.startsWith('[[') ? <span key={i} style={{color: ac}}>{p.slice(2, -2)}</span> : p);
const fin = (t, at, d = .45) => ({opacity: seg(t, at, at + d)});
const up = (t, at, d = .55, dy = 16) => { const k = eo5(seg(t, at, at + d)); return {opacity: t < at ? 0 : clamp(k * 1.4), transform: `translateY(${(1 - k) * dy}px)`}; };
const num = (v, dec = 0) => dec ? v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) : Math.round(v).toLocaleString('en-US');
const HUDSH = '0 0 3px rgba(0,0,0,.9), 0 3px 0 rgba(0,0,0,.35), 0 8px 30px rgba(0,0,0,.55)';
const drop = (d, Y = 0, from = 900) => d <= 0 ? null : (d < .34 ? lerp(from, Y, (d / .34) ** 2) : Y + Math.abs(Math.sin((d - .34) * 13)) * 22 * Math.exp(-(d - .34) * 7));
const Head = ({t, at, e}) => <div style={{position: 'absolute', left: 0, width: 1920, top: e.ty ?? 70, textAlign: 'center'}}>
  {e.top && <div style={fin(t, at, .4)}><Tx s={38} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{e.top}</Tx></div>}
  {e.title && <div style={up(t, at + .05)}><Tx s={e.ts ?? 96} w={800} lh={1.1} c={'#fff'} style={{textShadow: HUDSH, whiteSpace: 'pre-line'}}>{e.title}</Tx></div>}
  {e.sub && <div style={up(t, A(e.c, e.subAt, at + 1))}><Tx s={42} w={600} c={'#fff'} style={{textShadow: HUDSH, marginTop: 6}}>{e.sub}</Tx></div>}</div>;

// ---- brick towers: each item is a column of bricks whose height stands for its value; the value sits on top
export const RwBars = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const mx = e.max ?? Math.max(...its.map(i => i.v)); const n = its.length; const W = e.bw ?? 190, G = e.gap ?? 90, BH = 64; const rows = e.rows ?? 9; const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-13} ry={lerp(-22, -12, kk)} cy={e.cy ?? 960} s={e.sc ?? .92}>
      {its.map((it, i) => { const a = A(c, it.at, at + .5 + i * .5); const h = Math.max(1, Math.round(it.v / mx * rows)); const x = (i - (n - 1) / 2) * (W + G);
        return <React.Fragment key={i}>{Array.from({length: h}, (_, j) => { const y = drop(t - a - j * (it.per ?? .09), j * BH, j * BH + 800); return y == null ? null : <Box key={j} x={x} y={y} z={0} w={W} h={BH} d={W} c={it.c || [BR.blue, BR.red, BR.yellow, BR.green][i % 4]} u={W / 2}/>; })}
          {t >= a && <div style={{position: 'absolute', left: 0, top: 0, width: 520, transformOrigin: '0 0', transform: `translate3d(${x - 260}px, ${-(h * BH + 250)}px, 0px)`, textAlign: 'center', opacity: seg(t, a + h * (it.per ?? .09), a + h * (it.per ?? .09) + .3)}}>
            <Tx s={e.vs ?? 92} w={800} lh={1} c={'#fff'} style={{textShadow: HUDSH, whiteSpace: 'nowrap'}}>{it.text ?? num(it.v, it.dec || 0)}{it.unit ?? e.unit ?? ''}</Tx><Tx s={e.ls ?? 44} w={700} c={'#fff'} style={{textShadow: HUDSH, whiteSpace: 'nowrap', marginTop: 8}}>{it.label}</Tx></div>}
          </React.Fragment>; })}
    </World><Head t={t} at={at} e={{...e, c}}/>
    {e.note && <div style={{position: 'absolute', right: 34, bottom: 22}}><Tx s={18} c={'rgba(255,255,255,.9)'} style={{textShadow: '0 1px 6px rgba(0,0,0,.8)'}}>{e.note}</Tx></div>}
  </AbsoluteFill>; };

// ---- named bricks landing in rows on the baseplate
export const RwLabels = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const cols = e.cols ?? 4; const W = e.bw ?? 400, D = 170, H = 120, GX = 30, GZ = 60; const rows = Math.ceil(its.length / cols); const kk = clamp((t - at) / sd); const pal = [BR.red, BR.blue, BR.yellow, BR.green];
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-40} ry={lerp(-12, -5, kk)} cy={e.cy ?? 760} s={e.sc ?? .74} dim={e.dim ?? 0}>
      {its.map((it, i) => { const col = i % cols, row = Math.floor(i / cols); const y = drop(t - A(c, it.at, at + .4 + i * .18), 0, 1000); if (y == null) return null; const cc = it.c || pal[(col + row) % 4];
        return <Box key={i} x={(col - (cols - 1) / 2) * (W + GX)} z={(row - (rows - 1) / 2) * (D + GZ)} y={y} w={W} h={H} d={D} c={cc} u={D / 2}
          top={<div style={{width: W, height: D, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'scaleY(-1)', background: cc}}><Tx s={e.fs ?? 52} w={800} c={cc === BR.yellow || cc === '#e8e8ea' ? '#1b1c1f' : '#fff'} style={{whiteSpace: 'nowrap'}}>{it.label}</Tx></div>}/>; })}
    </World><Head t={t} at={at} e={{...e, c}}/></AbsoluteFill>; };

// ---- the outage: a field of bricks (the servers) goes grey in a wave, the sky darkens, an hour count runs; then it all comes back
export const RwOutage = ({t, c, sd = 10, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const da = A(c, e.downAt, at + 1), ua = A(c, e.upAt, 1e9); const dark = seg(t, da, da + 1.2) * (1 - seg(t, ua, ua + 1.0)); const cols = 9, n = 36, W = 150, G = 16; const pal = [BR.red, BR.yellow, BR.blue, BR.green, '#e8e8ea'];
  const ha = A(c, e.hoursAt, da + 1.4), hd = e.hoursDur ?? 2.2; const hv = lerp(0, e.hours ?? 73, eo(seg(t, ha, ha + hd))); const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={lerp(-27, -23, kk)} ry={lerp(-30, -22, kk)} cy={840} s={.95} dim={dark * .72}>
      {Array.from({length: n}, (_, i) => { const col = i % cols, row = Math.floor(i / cols); const g = seg(t, da + (col + row) * .07, da + (col + row) * .07 + .3) * (1 - seg(t, ua + (col + row) * .05, ua + (col + row) * .05 + .3));
        return <Box key={i} x={(col - 4) * (W + G)} z={(row - 1.5) * (W + G) - 60} y={0} w={W} h={90} d={W} c={g > .5 ? '#5d6067' : pal[(col + row * 2) % 5]} u={75}/>; })}
    </World>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 70, textAlign: 'center'}}>
      {e.top && <Tx s={40} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{t >= ua && e.topUp ? e.topUp : e.top}</Tx>}
      {t >= ha && <div style={fin(t, ha, .3)}><Tx s={230} w={800} lh={1.05} ls={-3} c={t >= ua ? '#7dffb2' : '#fff'} style={{textShadow: HUDSH}}>{num(hv)}<span style={{fontSize: 90, letterSpacing: 0}}> hours</span></Tx></div>}
      {e.sub && <div style={up(t, A(c, e.subAt, ha + hd))}><Tx s={44} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{e.sub}</Tx></div>}</div>
    {e.note && <div style={{position: 'absolute', right: 34, bottom: 22}}><Tx s={18} c={'rgba(255,255,255,.9)'} style={{textShadow: '0 1px 6px rgba(0,0,0,.8)'}}>{e.note}</Tx></div>}
  </AbsoluteFill>; };

// ---- the grey "Disconnected" box; the message changes on cue (one box per place or date)
export const RbDisc = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const steps = e.steps || [{title: e.title, msg: e.msg, at: e.at}]; const cur = steps.reduce((m, s, i) => t >= A(c, s.at, at) ? i : m, 0); const s = steps[cur]; const a = A(c, s.at, at); const k = eo5(seg(t, a, a + .35));
  return <AbsoluteFill style={{background: `rgba(6,7,10,${(e.veil ?? .55) * seg(t, at, at + .4)})`}}><AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.5), transform: `scale(${lerp(.94, 1, k)}) translateY(${e.dy ?? 0}px)`}}>
    <div style={{width: e.w ?? 1100, borderRadius: 22, background: '#393b3d', boxShadow: '0 50px 130px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.1)', overflow: 'hidden'}}>
      <div style={{padding: '30px 48px', borderBottom: '1px solid rgba(255,255,255,.14)', textAlign: 'center'}}><Tx s={50} w={700}>{s.title || 'Disconnected'}</Tx></div>
      <div style={{padding: '46px 60px 34px', textAlign: 'center', minHeight: 200}}>{s.big && <Tx s={e.bs ?? 110} w={800} lh={1.1} style={{marginBottom: 10}}>{s.big}</Tx>}<Tx s={e.ms ?? 46} c={'#d6d7d9'} lh={1.35} style={{whiteSpace: 'pre-line'}}>{s.msg}</Tx>
        {s.code && <Tx s={34} c={'#a9abae'} style={{marginTop: 18}}>{s.code}</Tx>}</div>
      <div style={{padding: '14px 48px 44px', display: 'flex', justifyContent: 'center'}}><div style={{width: 420, height: 92, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Tx s={40} w={700} c={'#15161a'}>{s.btn || 'Leave'}</Tx></div></div>
    </div></AbsoluteFill>
    {steps.length > 1 && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 70, display: 'flex', justifyContent: 'center', gap: 16}}>{steps.map((q, i) => <div key={i} style={{width: 46, height: 10, borderRadius: 5, background: i <= cur ? '#fff' : 'rgba(255,255,255,.25)'}}/>)}</div>}
  </AbsoluteFill>; };

// ---- a currency counter: a coin, a rolling amount, one line under it; optionally a bar showing a share
const Coin = ({s = 150, c = '#f2c230'}) => <div style={{width: s, height: s, position: 'relative', flexShrink: 0}}>
  <div style={{position: 'absolute', inset: 0, background: c, clipPath: 'polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,.5))'}}/>
  <div style={{position: 'absolute', inset: s * .16, background: '#1b1c1f', clipPath: 'polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)'}}/>
  <div style={{position: 'absolute', left: s * .38, top: s * .38, width: s * .24, height: s * .24, background: c}}/></div>;
export const RbCoin = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const ra = A(c, e.runAt, at + .4), d = e.dur ?? 1.5; const v = e.to != null ? lerp(0, e.to, eo(seg(t, ra, ra + d))) : null; const sh = e.share; const sa = sh ? A(c, sh.at, ra + d + .3) : 0;
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 20 + (e.dy ?? 0)}px)`}}>
    {e.top && <Tx s={42} w={600} c={'#fff'} style={{textShadow: HUDSH, marginBottom: 14}}>{e.top}</Tx>}
    <div style={{display: 'flex', alignItems: 'center', gap: 40}}><Coin s={e.cs ?? 190} c={e.cc}/><Tx s={e.s ?? 230} w={800} lh={1.05} ls={-3} c={'#fff'} style={{textShadow: HUDSH, whiteSpace: 'pre'}}>{e.pre ?? ''}{v != null ? num(v, e.dec || 0) : e.text}{e.unit ?? ''}</Tx></div>
    {e.sub && <div style={up(t, A(c, e.subAt, ra + d))}><Tx s={46} w={600} c={'#fff'} style={{textShadow: HUDSH, marginTop: 14}}>{e.sub}</Tx></div>}
    {sh && <div style={{width: 1200, marginTop: 44, ...fin(t, sa, .4)}}><div style={{width: 1200, height: 46, borderRadius: 10, background: 'rgba(255,255,255,.25)', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}><div style={{width: 1200 * sh.frac * eo(seg(t, sa + .2, sa + 1.1)), height: 46, background: e.cc || '#f2c230'}}/></div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14}}><Tx s={38} w={700} c={'#fff'} style={{textShadow: HUDSH}}>{sh.label}</Tx><Tx s={38} w={600} c={'#fff'} style={{textShadow: HUDSH}}>{sh.rest}</Tx></div></div>}
  </AbsoluteFill>; };

// ---- the Builders Club card: a yellow hard hat and three lines that arrive on their words
export const RbCard = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const rows = e.rows || [];
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 22}px)`}}>
    <div style={{width: 1380, height: 640, borderRadius: 34, background: 'linear-gradient(135deg, #2b5fc9 0%, #1d3f8f 100%)', boxShadow: '0 50px 130px rgba(0,0,0,.6), inset 0 0 0 6px rgba(255,255,255,.18)', display: 'flex', alignItems: 'center', padding: '0 70px', gap: 70}}>
      {e.hat === false ? <div style={{width: 420, height: 420, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: seg(t, at + .2, at + .6)}}><Img src={staticFile('a/logos/Roblox_Tilt_White.png')} style={{width: 300, height: 300}}/></div> :
      <div style={{width: 420, height: 420, position: 'relative', flexShrink: 0, transform: `translateY(${-(1 - eo5(seg(t, at + .2, at + .9))) * 300}px) rotate(${lerp(-18, -6, eo5(seg(t, at + .2, at + .9)))}deg)`, opacity: seg(t, at + .2, at + .5)}}>
        <div style={{position: 'absolute', left: 50, top: 60, width: 320, height: 230, borderRadius: '160px 160px 26px 26px', background: 'linear-gradient(180deg, #ffd84a, #f0b90b)', boxShadow: 'inset -24px -10px 0 rgba(0,0,0,.12)'}}/>
        <div style={{position: 'absolute', left: 186, top: 44, width: 48, height: 250, borderRadius: 20, background: '#f7c61c', boxShadow: 'inset -8px 0 0 rgba(0,0,0,.1)'}}/>
        <div style={{position: 'absolute', left: 0, top: 270, width: 420, height: 46, borderRadius: 23, background: '#e0a800', boxShadow: '0 16px 30px rgba(0,0,0,.35)'}}/></div>}
      <div style={{flex: 1}}><Tx s={92} w={800} lh={1.05}>{e.title}</Tx>
        {rows.map((r, i) => { const a = A(c, r.at, at + .8 + i * .5); return <div key={i} style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: i ? 20 : 40, ...up(t, a, .4, 12)}}><Tx s={r.s ?? 84} w={800} c={'#ffd84a'} lh={1.05}>{r.v}</Tx><Tx s={42} w={600} c={'rgba(255,255,255,.9)'}>{r.k}</Tx></div>; })}</div>
    </div></AbsoluteFill>; };

// ---- the age check: a camera frame with a scan line (no face is drawn), then six age groups; a group can chat with its neighbours
export const RbAge = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .5)); const ga = A(c, e.groupsAt, at + 2.2); const gs = e.groups || ['Under 9', '9-12', '13-15', '16-17', '18-20', '21+']; const ca = A(c, e.chatAt, 1e9); const sel = e.sel ?? 2; const scan = ((t - at) * .55) % 1; const done = seg(t, ga - .3, ga);
  return <AbsoluteFill style={{opacity: clamp(k * 1.4)}}>
    <div style={{position: 'absolute', left: 660 - done * 430, top: 150, width: 600, height: 780, borderRadius: 50, background: '#1d1f24', boxShadow: '0 50px 130px rgba(0,0,0,.6), 0 0 0 6px #3a3d44', overflow: 'hidden'}}>
      <div style={{padding: '36px 0 0', textAlign: 'center'}}><Tx s={40} w={700}>{e.title || 'Age check'}</Tx><Tx s={26} c={TH.sub} style={{marginTop: 6}}>{done > .5 ? (e.doneMsg || 'Check complete') : (e.msg || 'Position your face in the frame')}</Tx></div>
      <div style={{position: 'absolute', left: 130, top: 200, width: 340, height: 440, borderRadius: '50%', border: `8px ${done > .5 ? 'solid' : 'dashed'} ${done > .5 ? BR.play : '#fff'}`}}/>
      {done < .5 && <div style={{position: 'absolute', left: 110, top: 200 + scan * 440, width: 380, height: 5, background: TH.accent, boxShadow: `0 0 24px ${TH.accent}`}}/>}
      {done > .5 && <div style={{position: 'absolute', left: 250, top: 370, width: 100, height: 50, borderLeft: `14px solid ${BR.play}`, borderBottom: `14px solid ${BR.play}`, transform: 'rotate(-45deg)'}}/>}
      <div style={{position: 'absolute', left: 0, width: 600, bottom: 36, textAlign: 'center'}}><Tx s={22} c={TH.dim}>{e.foot || 'No face is drawn or stored in this illustration'}</Tx></div></div>
    <div style={{position: 'absolute', left: 900, top: 200, width: 900}}>{gs.map((g, i) => { const a = ga + i * .16; const near = t >= ca && Math.abs(i - sel) <= 1; const me = t >= ca && i === sel;
      return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginBottom: 22, ...up(t, a, .35, 12)}}>
        <div style={{width: 520, height: 92, borderRadius: 18, background: me ? BR.play : near ? 'rgba(0,176,111,.3)' : '#2b2d33', boxShadow: `0 0 0 2px ${near ? BR.play : 'rgba(255,255,255,.12)'}`, display: 'flex', alignItems: 'center', padding: '0 34px'}}><Tx s={48} w={700}>{g}</Tx></div>
        {t >= ca && <div style={fin(t, ca + .2, .3)}><Tx s={36} w={600} c={near ? '#7dffb2' : TH.dim}>{me ? 'You' : near ? 'Can chat' : 'No chat'}</Tx></div>}</div>; })}</div>
    {e.sub && <div style={{position: 'absolute', left: 0, width: 1920, bottom: 60, textAlign: 'center', ...up(t, A(c, e.subAt, ga + 1.4))}}><Tx s={38} c={TH.sub}>{rich(e.sub)}</Tx></div>}
  </AbsoluteFill>; };

// ---- "oof": a name tag and health bar draining, a brick breaking into pieces, the word in a chat bubble. The bubble is crossed out at goneAt and returns at backAt.
export const RbOof = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const ha = A(c, e.hitAt, at + 1.2); const hp = 1 - eo(seg(t, ha - .9, ha)); const br = Math.max(0, t - ha); const ga = A(c, e.goneAt, 1e9), ba = A(c, e.backAt, 1e9); const gone = seg(t, ga, ga + .4) * (1 - seg(t, ba, ba + .4)); const kk = clamp((t - at) / sd);
  return <AbsoluteFill style={fin(t, at, .4)}>
    <World t={t} rx={-18} ry={lerp(-24, -16, kk)} cy={880} dim={gone * .35}>
      {br <= 0 ? <Box x={0} y={0} z={0} w={220} h={330} d={220} c={BR.red} u={110}/> : Array.from({length: 8}, (_, i) => { const dx = ((i % 2) * 2 - 1) * (120 + (i >> 1) * 60), dz = (((i >> 1) % 2) * 2 - 1) * 90; const p = 1 - Math.exp(-br * 2.2); const y0 = (i >> 1) * 82; const y = Math.max(0, y0 + 260 * br - 900 * br * br);
        return <Box key={i} x={dx * p} y={y} z={dz * p} w={108} h={80} d={108} c={BR.red} u={54}/>; })}
    </World>
    <div style={{position: 'absolute', left: 660, top: 250, width: 600, textAlign: 'center', opacity: 1 - seg(t, ha + .5, ha + 1)}}><Tx s={44} w={700} c={'#fff'} style={{textShadow: HUDSH}}>{e.name || 'Player'}</Tx>
      <div style={{width: 420, height: 26, margin: '12px auto 0', borderRadius: 13, background: 'rgba(0,0,0,.5)', overflow: 'hidden', boxShadow: '0 0 0 3px rgba(255,255,255,.6)'}}><div style={{width: 420 * hp, height: 26, background: hp > .5 ? '#3fd16a' : hp > .2 ? '#f2c230' : '#e0403a'}}/></div></div>
    {t >= ha && <div style={{position: 'absolute', left: 1060, top: 300, opacity: seg(t, ha, ha + .15), transform: `scale(${lerp(.6, 1, eo5(seg(t, ha, ha + .3)))})`, transformOrigin: '0 100%'}}>
      <div style={{padding: '26px 60px', borderRadius: 40, background: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,.4)', position: 'relative'}}><Tx s={150} w={800} c={'#15161a'} lh={1} style={{opacity: lerp(1, .3, gone)}}>{e.word || 'oof'}</Tx>
        {gone > 0 && <div style={{position: 'absolute', left: 30, top: '50%', height: 14, width: `calc(${gone * 100}% - 60px)`, background: '#e0403a', borderRadius: 7}}/>}
        <div style={{position: 'absolute', left: 50, bottom: -30, width: 0, height: 0, borderLeft: '0 solid transparent', borderRight: '50px solid transparent', borderTop: '34px solid #fff'}}/></div></div>}
    <div style={{position: 'absolute', left: 0, width: 1920, top: 70, textAlign: 'center'}}>{(e.heads || []).map((h, i) => { const a = A(c, h.at), o = h.out != null ? A(c, h.out) : 1e9; return t >= a && t < o + .3 ? <div key={i} style={{position: 'absolute', left: 0, width: 1920, ...up(t, a), opacity: (t < a ? 0 : 1) * (1 - seg(t, o, o + .3))}}><Tx s={h.s ?? 84} w={800} c={'#fff'} style={{textShadow: HUDSH}}>{h.text}</Tx>{h.sub && <Tx s={42} w={600} c={'#fff'} style={{textShadow: HUDSH, marginTop: 6}}>{h.sub}</Tx>}</div> : null; })}</div>
  </AbsoluteFill>; };

// ---- Roblox's real wordmark and Tilt (press-kit files, never redrawn) on the stage, with one line under them
export const RbLogo = ({t, c, ...e}) => { const at = A(c, e.at, .1); if (t < at) return null; const k = eo5(seg(t, at, at + .7)); const words = e.words || [];
  return <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: clamp(k * 1.3)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 90, transform: `scale(${lerp(.96, 1, k)})`}}>
      {e.tilt !== false && <Img src={staticFile('a/logos/Roblox_Tilt_White.png')} style={{width: 230, height: 230}}/>}
      <Img src={staticFile('a/logos/Roblox_Wordmark_White.png')} style={{width: e.ww ?? 640}}/></div>
    <div style={{display: 'flex', gap: 70, marginTop: 80}}>{words.map((w, i) => <div key={i} style={up(t, A(c, w.at, at + 1 + i * .4), .45, 12)}><Tx s={60} w={700}>{w.s}</Tx></div>)}</div>
    {e.sub && <div style={up(t, A(c, e.subAt, at + 1.2))}><Tx s={34} c={TH.sub} style={{marginTop: 40}}>{e.sub}</Tx></div>}
    <div style={{position: 'absolute', right: 30, bottom: 20}}><Tx s={15} c={'rgba(255,255,255,.62)'}>Logo: Roblox press kit</Tx></div>
  </AbsoluteFill>; };

export const RWK2 = {rw_bars: RwBars, rw_labels: RwLabels, rw_outage: RwOutage, rb_disc: RbDisc, rb_coin: RbCoin, rb_card: RbCard, rb_age: RbAge, rb_oof: RbOof, rb_logo: RbLogo};
