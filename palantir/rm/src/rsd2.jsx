// More devices only a film about Rockstar would have. Original designs in the film's own type (Jost) and colours, after the way
// GTA's own screens work, nothing copied from them: the mission banner (passed or failed), the busted screen, a phone showing a real
// message, the character-switch wheel, and the pause menu's stats page.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp} from './lib.jsx';
import {RS, T, fadeIn, fadeUp} from './rskit.jsx';
const A = (c, v, d = 0) => v == null ? d : typeof v === 'number' ? v : Array.isArray(v) ? ((c || {})[v[0]] ?? 0) + v[1] : ((c || {})[v] ?? 0);
const OUTLINE = (w, c = 'rgba(0,0,0,.92)') => [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1.3], [0, 1.3], [-1.3, 0], [1.3, 0]].map(([x, y]) => `${x * w}px ${y * w}px 0 ${c}`).join(', ');
const GOLD = '#f2c14e';
const Ctr = ({children, dy = 0}) => <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${dy}px)`}}>{children}</AbsoluteFill>;

// MISSION PASSED / MISSION FAILED: a dark band opens across the frame, the words land in heavy capitals, one plain line under them
export const Mission = ({t, c, at: at0 = .3, fail, title, sub, subAt, out}) => { const at = A(c, at0); if (t < at - .15) return null;
  const o = out != null ? 1 - seg(t, A(c, out), A(c, out) + .4) : 1; if (o <= 0) return null;
  const k = eo5(seg(t, at, at + .5)); const band = eo(seg(t, at - .15, at + .3)); const col = fail ? RS.red : GOLD;
  return <AbsoluteFill style={{opacity: o}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 540 - 165 * band, height: 330 * band, background: 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(4,4,6,.78) 16%, rgba(4,4,6,.78) 84%, rgba(0,0,0,0) 100%)'}}/>
    <Ctr dy={-6}>
      <div style={{transform: `scale(${lerp(1.16, 1, k)})`, opacity: t < at ? 0 : clamp(k * 1.6)}}>
        <T s={128} w={700} c={col} ls={5} lh={1} style={{textTransform: 'uppercase', fontStyle: 'italic', whiteSpace: 'nowrap', textShadow: OUTLINE(4.5) + ', 0 12px 44px rgba(0,0,0,.6)'}}>{title || (fail ? 'Mission failed' : 'Mission passed')}</T></div>
      {sub && <div style={fadeUp(t, A(c, subAt, at + .55), .45, 10)}><T s={46} w={500} c="#fff" style={{marginTop: 18, whiteSpace: 'pre', textAlign: 'center', textShadow: OUTLINE(2.5)}}>{sub}</T></div>}
    </Ctr></AbsoluteFill>; };

// BUSTED: the frame behind is turned grey by the board (rst.jsx), the word lands, a police light washes the edges red, then blue
export const Busted = ({t, c, at: at0 = .3, word = 'Busted', sub, subAt}) => { const at = A(c, at0); if (t < at - .2) return null;
  const k = eo5(seg(t, at, at + .45)); const g = seg(t, at - .2, at + .3); const red = Math.floor(t * 3.2) % 2 === 0;
  return <AbsoluteFill>
    <AbsoluteFill style={{opacity: g * .9, background: `radial-gradient(ellipse 55% 95% at ${red ? 0 : 100}% 50%, ${red ? 'rgba(239,77,77,.26)' : 'rgba(79,143,230,.26)'} 0%, transparent 62%)`}}/>
    <Ctr dy={-10}>
      <div style={{transform: `scale(${lerp(1.35, 1, k)})`, opacity: t < at ? 0 : clamp(k * 1.8)}}>
        <T s={200} w={700} c="#fff" ls={14} lh={1} style={{textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: OUTLINE(5.5) + ', 0 14px 60px rgba(0,0,0,.75)'}}>{word}</T></div>
      {sub && <div style={fadeUp(t, A(c, subAt, at + .6), .45, 10)}><T s={42} w={500} c="#fff" style={{marginTop: 22, whiteSpace: 'pre', textAlign: 'center', textShadow: OUTLINE(2.5)}}>{sub}</T></div>}
    </Ctr></AbsoluteFill>; };

// a phone the way GTA draws one: dark screen, an app header, one real message typed in, its source and date underneath.
// Only verified, quoted text goes on it (a post, a statement); `src` says where it is from.
export const Phone = ({t, c, at: at0 = .2, app = 'Rockstar Games', handle = '@RockstarGames', text, typeAt, typeDur, date, src, logo, x = 960, tilt = -3}) => { const at = A(c, at0); if (t < at) return null;
  const k = eo5(seg(t, at, at + .7)); const ta = A(c, typeAt, at + .6); const td = typeDur ?? Math.min(2.6, text.length * .03); const n = Math.floor(clamp((t - ta) / td) * text.length);
  const cur = t > ta - .3 && t < ta + td + .6 && Math.floor(t * 2.6) % 2 === 0;
  return <AbsoluteFill>
    <div style={{position: 'absolute', left: x - 290, top: 70, width: 580, height: 1060, transform: `translateY(${(1 - k) * 760}px) rotate(${tilt * (1 - k * .4)}deg)`, borderRadius: 64, background: '#0c0c0e', boxShadow: '0 60px 140px rgba(0,0,0,.7), 0 0 0 3px #2a2a30, inset 0 0 0 2px #000', padding: 18}}>
      <div style={{width: '100%', height: '100%', borderRadius: 48, overflow: 'hidden', background: 'linear-gradient(180deg, #17181d 0%, #0f1014 100%)', position: 'relative'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '22px 34px 0', color: '#cfd2d8', fontFamily: 'Jost', fontSize: 24}}><span>9:41</span><span>●●●</span></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '34px 30px 26px', borderBottom: '1px solid rgba(255,255,255,.08)'}}>
          <div style={{width: 74, height: 74, borderRadius: 16, background: RS.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
            {logo && <svg viewBox="0 0 24 24" width={56} height={56}><path d={logo} fill="#000"/></svg>}</div>
          <div><T s={34} w={600}>{app}</T><T s={24} c={RS.dim}>{handle}</T></div></div>
        <div style={{padding: '34px 28px'}}>
          <div style={{background: '#23262f', borderRadius: 30, borderTopLeftRadius: 8, padding: '28px 30px', minHeight: 120}}>
            <T s={38} lh={1.32} style={{whiteSpace: 'pre-wrap'}}>{text.slice(0, n)}{cur && <span style={{display: 'inline-block', width: 4, height: 38, marginLeft: 3, background: RS.yellow, verticalAlign: 'middle'}}/>}</T></div>
          {date && <div style={fadeIn(t, ta + td + .2, .5)}><T s={24} c={RS.dim} style={{marginTop: 16, marginLeft: 8}}>{date}</T></div>}</div>
      </div></div>
    {src && <div style={{position: 'absolute', right: 30, bottom: 20, ...fadeIn(t, at + 1, .5)}}><T s={15} c={'rgba(255,255,255,.62)'}>{src}</T></div>}
  </AbsoluteFill>; };

// the character-switch wheel: up to four round portraits on a ring (top, right, bottom, left), the selected one ringed in yellow and lifted;
// `sel` = [[cue, index], ...] moves the selection as each name is said. Someone without a photograph is a name in the slot.
const SLOT = {3: [[-330, 40], [0, -250], [330, 40]], 4: [[0, -270], [330, 0], [0, 270], [-330, 0]], 2: [[-260, 0], [260, 0]]};
export const Wheel = ({t, c, at: at0 = .2, items = [], sel = [], size = 230, dy = 0, cap, capAt}) => { const at = A(c, at0); if (t < at) return null;
  const k = eo5(seg(t, at, at + .6)); const S = SLOT[items.length] || SLOT[3]; let cur = -1, ca = at; for (const [cue, i] of sel) { const a = A(c, cue); if (t >= a) { cur = i; ca = a; } }
  return <AbsoluteFill style={{transform: `translateY(${dy}px)`}}>
    <div style={{position: 'absolute', left: 960 - 470, top: 540 - 470, width: 940, height: 940, borderRadius: '50%', border: '2px solid rgba(255,255,255,.10)', background: 'radial-gradient(circle, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 60%, transparent 72%)', opacity: k, transform: `scale(${lerp(.9, 1, k)})`}}/>
    {items.map((it, i) => { const [dx, dyy] = S[i]; const a = A(c, it.at, at + .15 * i); const kk = eo5(seg(t, a, a + .5)); const on = i === cur; const ko = on ? eo5(seg(t, ca, ca + .35)) : 0;
      const s = size * (on ? lerp(1, 1.12, ko) : 1);
      return <div key={i} style={{position: 'absolute', left: 960 + dx - s / 2, top: 540 + dyy - s / 2, width: s, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t < a ? 0 : clamp(kk * 1.4) * (cur >= 0 && !on ? .45 : 1)}}>
        <div style={{width: s, height: s, borderRadius: '50%', overflow: 'hidden', background: '#1b1c20', boxShadow: on ? `0 0 0 ${6 + 2 * ko}px ${RS.yellow}, 0 30px 80px rgba(0,0,0,.6)` : '0 0 0 3px rgba(255,255,255,.18), 0 30px 80px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {it.photo ? <Img src={staticFile(`a/photos/${it.photo}.jpg`)} style={{width: s, height: s, objectFit: 'cover', objectPosition: it.pos || '50% 30%'}}/> : <T s={40} w={600} style={{textAlign: 'center', padding: 20}}>{it.name}</T>}</div>
        {it.photo && <T s={36} w={on ? 600 : 400} c={on ? '#fff' : RS.sub} style={{marginTop: 18, whiteSpace: 'nowrap', textShadow: '0 2px 14px rgba(0,0,0,.9)'}}>{it.name}</T>}
        {it.role && <T s={24} c={RS.sub} style={{marginTop: 4, whiteSpace: 'nowrap', textShadow: '0 2px 12px rgba(0,0,0,.9)'}}>{it.role}</T>}
      </div>; })}
    {cap && <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center', ...fadeIn(t, A(c, capAt, at + .5), .5)}}><T s={30} c={RS.sub}>{cap}</T></div>}
  </AbsoluteFill>; };

// the pause menu's stats page: a tab bar with Stats selected, then rows that arrive on their words; the row being spoken is lit
export const Stats = ({t, c, at: at0 = .2, rows = [], tabs = ['Map', 'Brief', 'Stats', 'Game', 'Settings'], tab = 2, w = 1320, title, src}) => { const at = A(c, at0); if (t < at) return null;
  const k = eo5(seg(t, at, at + .5)); let cur = -1; rows.forEach((r, i) => { if (t >= A(c, r.at, at + .4 + .4 * i)) cur = i; });
  return <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{width: w, opacity: clamp(k * 1.4), transform: `translateY(${(1 - k) * 24}px)`}}>
      {title && <T s={30} c={RS.sub} style={{marginBottom: 14}}>{title}</T>}
      <div style={{display: 'flex', gap: 6, marginBottom: 10}}>{tabs.map((tb, i) => <div key={i} style={{flex: 1, padding: '14px 0', textAlign: 'center', background: i === tab ? '#f4f4f4' : 'rgba(0,0,0,.72)', borderBottom: i === tab ? `5px solid ${RS.yellow}` : '5px solid transparent'}}>
        <T s={28} w={600} c={i === tab ? '#111' : RS.sub} style={{textTransform: 'uppercase', letterSpacing: 2}}>{tb}</T></div>)}</div>
      <div style={{background: 'rgba(0,0,0,.72)', padding: '8px 0'}}>{rows.map((r, i) => { const a = A(c, r.at, at + .4 + .4 * i); const on = t >= a; const lit = i === cur; const kk = eo5(seg(t, a, a + .35));
        return <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 34px', margin: '2px 8px', background: lit ? 'rgba(244,244,244,.96)' : 'transparent', opacity: on ? clamp(kk * 1.5) : .0, transform: `translateX(${(1 - kk) * -16}px)`}}>
          <T s={38} w={lit ? 600 : 400} c={lit ? '#111' : '#eee'}>{r.label}</T><T s={44} w={600} c={lit ? '#111' : RS.yellow} style={{whiteSpace: 'nowrap', marginLeft: 30}}>{r.value}</T></div>; })}</div>
      {src && <T s={18} c={RS.dim} style={{marginTop: 14, textAlign: 'right'}}>{src}</T>}
    </div></AbsoluteFill>; };

export const RSK2 = {mission: Mission, busted: Busted, phone: Phone, wheel: Wheel, stats: Stats};
