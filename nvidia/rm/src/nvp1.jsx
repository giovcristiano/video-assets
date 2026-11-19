// Part 1: the cold open (12 November 2026) and chapter 1, "The Booth".
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {NV, T, Mono, abs, fadeUp, fadeIn, P, Stage, Cam3, Shot, Num, Cal, Avatar, Term, Chapter, Hud, Ladder, Rule, WorldMap, MP as J} from './nvkit.jsx';

const NOV = {title: 'November 2026', days: 30, first: 6};   // 1 November 2026 is a Sunday

const DateS = ({t, dur, c}) => { const a = c.L_co1; const hop = Array.from({length: 12}, (_, i) => [i + 1, a - .55 + i * .11]);
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-60, 50]} rx={[3, 1]} ry={[-3, 2]}>
    <div style={abs(510, 170)}><Cal t={t} {...NOV} w={900} at={.15} hop={hop} marks={{12: {at: a + .8}}}/></div>
  </Cam3></Stage>; };

const Statement = ({t, dur, c}) => { const land = c.five + .55; const mv = eio(seg(t, c.stmt - .3, c.stmt + .5));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-30, 60]} rx={[1.5, 0]} ry={[2, -2]}>
    <div style={{...abs(0, lerp(230, 70, mv)), width: 1920, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(1, .62, mv)})`, transformOrigin: '50% 0%'}}>
      <T s={30} c={NV.dim} up w={600} style={fadeIn(t, .15)}>Nvidia · market value</T>
      <Num t={t} at={c.first} land={land} from={1} to={5} unit="T" s={400} style={{marginTop: 18}}/>
      <T s={34} c={NV.sub} style={{marginTop: 30, ...fadeIn(t, land + .15)}}>The first company ever to reach it · 29 October 2025</T>
    </div>
    <div style={abs(210, 590)}><Shot src="pr_ceo" iw={1568} ih={330} crop={212} w={1500} t={t} at={c.stmt - .15} cap="Nvidia press release · 12 November 2026"/></div>
  </Cam3></Stage>; };

const Resigned = ({t, dur, c}) => { const k = eo(seg(t, c.booth, c.years + .9)); const yr = Math.round(lerp(1993, 2026, k));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[0, 110]} rx={[2, .5]} ry={[-2, 1]} origin="50% 40%">
    <div style={abs(180, 100)}><Shot src="pr_ceo" iw={1568} ih={330} w={1560} t={t} at={-1} hl={[{x: 26, y: 279, w: 157, h: 24, at: .2, d: .35}, {x: 193, y: 279, w: 138, h: 24, at: c.res, d: .4}]}/></div>
    <div style={{...abs(330, 560), width: 1260, ...fadeIn(t, c.booth - .25, .35)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T s={42} w={700} c={NV.sub} style={{fontFeatureSettings: '"tnum" 1'}}>1993</T><T s={42} w={700} c={k >= 1 ? NV.text : NV.sub} style={{fontFeatureSettings: '"tnum" 1'}}>{yr}</T></div>
      <div style={{height: 10, background: NV.panel2, marginTop: 14, borderRadius: 5}}><div style={{width: `${k * 100}%`, height: 10, background: NV.green, borderRadius: 5}}/></div>
    </div>
    <div style={{...abs(0, 700), width: 1920, display: 'flex', justifyContent: 'center'}}><Num t={t} at={c.years - .1} land={c.years + .9} from={0} to={33} pre="" unit=" years" s={190}/></div>
  </Cam3></Stage>; };

const Effective = ({t, dur, c}) => <Stage t={t}><Cam3 t={t} dur={dur} z={[40, 180]} rx={[1, 0]} ry={[2.5, -1]} origin="45% 50%">
  <div style={abs(110, 360)}><Shot src="k8_item" iw={1568} ih={201} crop={160} w={1700} t={t} at={-1} hl={[{x: 635, y: 129, w: 211, h: 21, at: c.L_co4 + .05, d: .5}]} cap="Form 8-K, Item 5.02 · filed with the U.S. Securities and Exchange Commission"/></div>
</Cam3></Stage>;

const NoWhy = ({t, dur, c}) => <Stage t={t}><Cam3 t={t} dur={dur} z={[70, -30]} rx={[3, 1.5]} ry={[-4, -1]}>
  <div style={{...abs(150, 130), transform: 'rotate(-1.2deg)'}}><Shot src="k8_cover" iw={1568} ih={475} w={1000} t={t} at={-1}/></div>
  <div style={{...abs(760, 520), transform: 'rotate(.8deg)'}}><Shot src="k8_item" iw={1568} ih={201} crop={160} w={1040} t={t} at={.1}/></div>
  <div style={{...abs(760, 730), display: 'flex', gap: 26, alignItems: 'baseline', ...fadeUp(t, c.why - .1)}}><Mono s={32} c={NV.dim} ls={2}>REASON GIVEN</Mono><Mono s={32} c={NV.text} w={700}>none</Mono></div>
</Cam3></Stage>;

const Open = ({t, dur, c}) => { const d = eo(seg(t, c.opens - .15, c.opens + .5)); const y0 = 350, y1 = 700; const tn = {fontFeatureSettings: '"tnum" 1'};
  return <Stage t={t} light={NV.red} k={.04} cx={62}><Cam3 t={t} dur={dur} z={[-30, 60]} rx={[1.5, .5]} ry={[2, -2]}>
    <div style={{...abs(150, 150), display: 'flex', gap: 22, alignItems: 'baseline', ...fadeIn(t, .1)}}><Mono s={46} w={800}>NVDA</Mono><T s={30} c={NV.dim}>Nvidia share price</T></div>
    <div style={{...abs(150, y0), width: 560, ...fadeIn(t, .2)}}><div style={{height: 4, background: NV.text}}/><T s={26} c={NV.dim} up w={600} style={{marginTop: 16}}>Close · Wed 11 Nov</T><T s={100} w={800} style={{marginTop: 4, ...tn}}>$173.73</T></div>
    <div style={{...abs(708, y0 + 4), width: 4, height: (y1 - y0 - 4) * d, background: `repeating-linear-gradient(${NV.red} 0 12px, transparent 12px 22px)`}}/>
    {t >= c.opens - .15 && <div style={{...abs(710, y1), width: 560, opacity: d}}><div style={{height: 4, background: NV.red}}/><T s={26} c={NV.dim} up w={600} style={{marginTop: 16}}>Open · Thu 12 Nov</T><T s={100} w={800} style={{marginTop: 4, ...tn}}>$151.00</T></div>}
    <div style={abs(1150, 410)}><Num t={t} at={c.pct - .05} land={c.pct + .7} from={0} to={13} pre="−" unit="%" uc={NV.red} s={210}/></div>
  </Cam3></Stage>; };

const Strange = ({t, dur, c}) => { const a = c.L_co7 + .2; const hop = [13, 14, 15, 16, 17].map((d, i) => [d, a + i * .32]);
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[50, -20]} rx={[1, 3]} ry={[2, -2]}>
    <div style={abs(510, 170)}><Cal t={t} {...NOV} w={900} at={-1} hop={hop} marks={{12: {at: -1}, 17: {at: a + 5 * .32}}}/></div></Cam3></Stage>; };

const Quarter = ({t, dur, c}) => { const out = eo(seg(t, c.rep - .7, c.rep - .2));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-20, 90]} rx={[2, 0]} ry={[-1.5, 1.5]}>
    {out < 1 && <div style={{...abs(510, 170), opacity: 1 - out, transform: `scale(${lerp(1, .9, out)})`}}><Cal t={t} {...NOV} w={900} at={-1} marks={{12: {at: -1}, 17: {at: -1}}}/></div>}
    <div style={abs(210, 80)}><Shot src="q3_head" iw={1568} ih={330} crop={222} w={1500} t={t} at={c.rep - .35} hl={[{x: 291, y: 16, w: 985, h: 25, at: c.rep + .1, d: .7}, {x: 107, y: 86, w: 565, h: 25, at: c.num - .15, d: .6}]} cap="Nvidia results for the quarter to 25 October · published 17 November 2026"/></div>
    {t < c.num + .1 && <div style={{...abs(210, 400), opacity: 1 - seg(t, c.num - .35, c.num)}}><Shot src="q3_table" iw={1568} ih={351} crop={325} w={1500} t={t} at={c.rep + .55} hl={[{x: 29, y: 138, w: 634, h: 20, at: c.big - .05, d: .6}]}/></div>}
    <div style={{...abs(0, 470), width: 1920, display: 'flex', justifyContent: 'center'}}><Num t={t} at={c.num} land={c.num + 1.7} from={57} to={115.8} dec={1} s={330}/></div>
    <div style={{...abs(0, 850), width: 1920, textAlign: 'center', ...fadeUp(t, c.three)}}><T s={36} c={NV.sub}>revenue in one quarter · the same quarter a year earlier: <span style={{color: NV.text, fontWeight: 700}}>$57.0B</span></T></div>
  </Cam3></Stage>; };

const Title = ({t, dur, c}) => <Stage t={t} k={.07}><Cam3 t={t} dur={dur} z={[-80, 70]}>
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
    <T s={44} c={NV.sub} up w={600} ls={10} style={fadeIn(t, c.L_co9 + .1, .5)}>The story of</T>
    <T s={300} w={900} st={118} ls={-4} lh={1} style={{marginTop: 14, ...fadeUp(t, c.nv - .1, .6, 30)}}>NVIDIA</T>
    <div style={{marginTop: 34, height: 10}}><Rule t={t} at={c.nv + .25} w={1000} h={10}/></div>
  </AbsoluteFill></Cam3></Stage>;

const Thirty = ({t, dur, c}) => { const dr = eo(seg(t, c.thirty + .2, c.out + .7)); const items = [[1, '$1T', 'May 2023'], [2, '$2T', 'Mar 2024'], [3.3, '$3.3T', 'Jun 2024'], [4, '$4T', 'Jul 2025'], [5, '$5T', 'Oct 2025']];
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 60]} rx={[2, .5]} ry={[3, -2]}>
    <div style={abs(150, 300)}><Hud t={t} at={c.thirty - .15} label="CASH RUNWAY" value="30" unit="DAYS" s={230}/>
      {t >= c.thirty - .15 && <div style={{width: 520, height: 12, background: NV.panel2, marginTop: 30}}><div style={{width: `${lerp(100, 7, dr)}%`, height: 12, background: dr > .7 ? NV.red : NV.green}}/></div>}
      <Mono s={28} c={NV.dim} style={{marginTop: 22, ...fadeIn(t, c.out)}}>from going out of business</Mono></div>
    <div style={abs(820, 190)}>
      <T s={30} c={NV.dim} up w={600} style={fadeIn(t, c.became - .1)}>Market value</T>
      <div style={{marginTop: 20}}><Ladder t={t} w={960} h={470} max={5} items={items.map(([v, label, sub], i) => ({v, label, sub, at: c.became + i * .28, hi: i === 4}))}/></div>
      <div style={{marginTop: 26, display: 'flex', gap: 16, alignItems: 'center', ...fadeUp(t, c.most)}}><div style={{width: 16, height: 16, background: NV.green}}/><T s={32} c={NV.text} w={600}>The most valuable company in the world, from June 2024</T></div>
    </div>
  </Cam3></Stage>; };

const Black = () => <AbsoluteFill style={{background: '#000'}}/>;
const ChapterS = ({t, q, n, title}) => <Chapter t={t} q={q} n={n} title={title}/>;

const Who = ({t, dur, c}) => { const mv = eio(seg(t, c.jh - .6, c.jh - .05));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 70]} ry={[-3, 2]}>
    <div style={{...abs(0, lerp(430, 120, mv)), width: 1920, textAlign: 'center', opacity: lerp(1, .0, mv), ...{}}}><T s={170} w={900} st={118} lh={1}>NVIDIA</T></div>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}><Avatar t={t} at={c.jh - .35} ini="JH" name="Jensen Huang" role="Co-founder of Nvidia · chief executive from 1993 to 2026" size={300}/></AbsoluteFill></Cam3></Stage>; };

// one map for his whole journey; each line is a step that starts where the last one ended
const STEPS = [
  c => ({keys: [[0, J.taipei[0] + 26, J.taipei[1] + 8, 5.0], [Math.max(.2, c.thai - .5), J.taipei[0] + 22, J.taipei[1] + 8, 5.5], [c.thai + 1.3, 600, 540, 4.3], [60, 588, 546, 4.7]],
    hl: {Taiwan: {at: c.taipei - .25}, Thailand: {at: c.thai + .2}},
    pins: [{x: J.taipei[0], y: J.taipei[1], at: c.taipei, label: 'Taipei, Taiwan', sub: 'born 1963'}, {x: J.bangkok[0], y: J.bangkok[1], at: c.thai + .95, label: 'Thailand', sub: 'age 5', side: 'left'}],
    routes: [{from: J.taipei, to: J.bangkok, at: c.thai - .1, d: 1.1, lift: .22}]}),
  c => ({keys: [[0, 594, 545, 4.5], [c.us + 1.0, 930, 455, 2.05], [c.uncle + .7, 1215, 380, 4.3], [60, 1232, 372, 4.8]],
    hl: {Taiwan: {at: -1}, Thailand: {at: -1}, 'United States of America': {at: c.us - .1}},
    pins: [{x: J.taipei[0], y: J.taipei[1], at: -1}, {x: J.bangkok[0], y: J.bangkok[1], at: -1}, {x: J.tacoma[0], y: J.tacoma[1], at: c.uncle - .15, label: 'Tacoma, Washington', sub: 'age 9 · sent to live with an uncle'}],
    routes: [{from: J.taipei, to: J.bangkok, at: -2, lift: .22}, {from: J.bangkok, to: J.tacoma, at: c.nine + .3, d: 2.0, lift: .1}]}),
];
const Journey = ({t, dur, c, step = 0}) => { const s = STEPS[step](c); return <Stage t={t} k={.03}><WorldMap t={t} states={step > 0} {...s}/></Stage>; };

export const NVP1 = {nv_date: DateS, nv_statement: Statement, nv_resigned: Resigned, nv_effective: Effective, nv_nowhy: NoWhy, nv_open: Open, nv_strange: Strange, nv_quarter: Quarter, nv_title: Title, nv_thirty: Thirty,
  nv_black: Black, nv_chapter: ChapterS, nv_who: Who, nv_journey: Journey};
