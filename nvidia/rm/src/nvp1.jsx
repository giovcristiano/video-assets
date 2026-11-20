// Part 1: the cold open (12 November 2026) and chapter 1, "The Booth".
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {NV, T, Mono, abs, fadeUp, fadeIn, P, Stage, Cam3, Shot, Num, Cal, Avatar, Term, Chapter, Hud, Ladder, Rule, WorldMap, MP as J} from './nvkit.jsx';
import {Photo, HudNum} from './nvx.jsx';
import {Logo} from './nvy.jsx';
import {Card3D} from './nv3d.jsx';
import PHJ from './photos.json';
import CAPS from './caps.json';

const NOV = {title: 'November 2026', days: 30, first: 6};   // 1 November 2026 is a Sunday
const cr = n => '';   // fourth pass: photo credits are in the description, not under every picture
const LAD = [[1, '$1T', 'May 2023'], [2, '$2T', 'Mar 2024'], [3.3, '$3.3T', 'Jun 2024'], [4, '$4T', 'Jul 2025'], [5, '$5T', 'Oct 2025']];
const tn = {fontFeatureSettings: '"tnum" 1'};

// a capture from the second pass, with the marker on measured words: marks = [[key, time, dur], ...]
const Cap = ({n, t, at = 0, w, marks = [], cap, top, crop}) => { const c = CAPS[n];
  return <Shot src={n} iw={c.w} ih={c.h} w={w} t={t} at={at} cap={cap} top={top} crop={crop} dark={!!c.dark} hl={marks.flatMap(([k, a, d]) => c.hl[k].map((b, i) => ({x: b[0], y: b[1], w: b[2], h: b[3], at: a + i * .28, d})))}/>; };

// co1: the man, and the 1999 prospectus that already lists him as chief executive
const Same = ({t, dur, c}) => { const k = eo(seg(t, c.years - .1, c.years + 1.7)); const yr = Math.round(lerp(1993, 2026, k));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 40]} rx={[1.5, .5]} ry={[2, -1]}>
      <div style={abs(150, 130)}><Photo t={t} at={.05} src="jensen2" w={560} h={730} pos="50% 22%" credit={cr('jensen2')} cap="Jensen Huang"/></div>
      <div style={abs(830, 170)}><Mono s={28} c={NV.dim} ls={3} style={fadeIn(t, .3)}>NVIDIA · CHIEF EXECUTIVE</Mono>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 14}}><T s={128} w={850} st={108} c={NV.sub} style={{...tn, ...fadeIn(t, .4)}}>1993</T><T s={76} w={500} c={NV.dim} style={fadeIn(t, c.years - .1)}>→</T><T s={128} w={850} st={108} style={{...tn, ...fadeIn(t, c.years - .1)}}>{yr}</T></div>
        <div style={{width: 760, height: 10, background: NV.panel2, marginTop: 24, borderRadius: 5, ...fadeIn(t, .4)}}><div style={{width: `${k * 100}%`, height: 10, background: NV.green, borderRadius: 5}}/></div></div>
      <div style={abs(830, 530)}><Cap n="s1_officers" t={t} at={c.man - .35} w={940} marks={[['ceo', c.man + .25, .6]]} cap="Nvidia's IPO prospectus, January 1999 · U.S. Securities and Exchange Commission"/></div>
    </Cam3></Stage>; };

// co2: his line, typed as he says it; the read-out that never moved
const QL = 'Our company is thirty days from going out of business.'; const QH = QL.indexOf('thirty days');
const Line = ({t, dur, c}) => { const n = Math.floor(clamp((t - c.L_co2) / ((c.E_co2 - c.L_co2) * .9)) * QL.length);
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-30, 60]} rx={[1.5, 0]} ry={[-2, 2]}>
    <div style={{...abs(170, 200), width: 1160, display: 'flex', gap: 36}}><div style={{width: 10, background: NV.green, borderRadius: 5, flexShrink: 0}}/><div>
      <T s={110} w={700} lh={1.12} st={102} style={{minHeight: 370}}>“{QL.slice(0, Math.min(n, QH))}<span style={{color: NV.green}}>{QL.slice(QH, Math.min(n, QH + 11))}</span>{n > QH + 11 ? QL.slice(QH + 11, n) : ''}{n >= QL.length ? '”' : ''}</T>
      <div style={{marginTop: 30}}><Avatar t={t} at={.1} photo="jensen1_av" name="Jensen Huang" role="to Nvidia's employees, for three decades" size={130} row/></div></div></div>
    <div style={abs(1430, 300)}><Hud t={t} at={c.thirty - .1} label="TIME LEFT" value="30" unit="DAYS" s={170}/>
      {t >= c.thirty - .1 && <div style={{width: 380, height: 12, background: NV.panel2, marginTop: 26}}><div style={{width: '100%', height: 12, background: NV.green}}/></div>}</div>
  </Cam3></Stage>; };

// co3: 1997, the real chip, the real filing, one month of payroll
const Y1997 = ({t, dur, c}) => { const dr = eo(seg(t, c.month - .5, c.month + .6));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-20, 70]} rx={[1, 0]} ry={[2.5, -1.5]}>
    <div style={abs(150, 120)}><Photo t={t} at={.1} src="riva128" w={600} h={600} credit={cr('riva128')} cap="RIVA 128 · the chip Nvidia bet on in 1997"/></div>
    <div style={abs(860, 120)}><Cap n="s1_riva" t={t} at={c.true - .1} w={930} marks={[['riva', c.true + .5, .5], ['aug', c.true + 1.1, .4]]} cap="Nvidia's IPO prospectus · SEC"/></div>
    <div style={abs(870, 480)}><Hud t={t} at={c.month - .2} label="PAYROLL LEFT IN THE BANK · 1997" value="1" unit="MONTH" s={190} c={NV.red}/>
      {t >= c.month - .5 && <div style={{width: 760, height: 14, background: NV.panel2, marginTop: 34, ...fadeIn(t, c.month - .5, .2)}}><div style={{width: `${lerp(100, 9, dr)}%`, height: 14, background: dr > .8 ? NV.red : NV.green}}/></div>}
    </div></Cam3></Stage>; };

// co4: the same read-out, next to the real headline: five trillion dollars
const Five = ({t, dur, c}) => { const sp = (c.five + .2 - c.first) / 4;
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 60]} rx={[2, .5]} ry={[3, -2]}>
    <div style={abs(150, 150)}><Avatar t={t} at={.1} photo="jensen1_av" name="Jensen Huang" role="December 2025" size={110} row/>
      <div style={{marginTop: 46}}><Hud t={t} at={c.still - .1} label="STILL SAYING IT" value="30" unit="DAYS" s={200}/></div>
      {t >= c.still - .1 && <div style={{width: 520, height: 12, background: NV.panel2, marginTop: 28}}><div style={{width: '100%', height: 12, background: NV.green}}/></div>}
      <Mono s={27} c={NV.dim} style={{marginTop: 22, ...fadeIn(t, c.still + .35)}}>from going out of business</Mono></div>
    <div style={abs(880, 110)}><T s={28} c={NV.dim} up w={600} style={fadeIn(t, c.first - .3)}>Nvidia · market value</T>
      <div style={{marginTop: 10}}><Ladder t={t} w={880} h={330} max={5} items={LAD.map(([v, label, sub], i) => ({v, label, sub, at: c.first - .15 + i * sp, hi: i === 4}))}/></div></div>
    <div style={abs(310, 760)}><Cap n="cnbc_5t" t={t} at={c.first - .45} w={1300} marks={[['first', c.five - .5, .6]]} cap="CNBC · 29 October 2025"/></div>
  </Cam3></Stage>; };

// co5: the read-out finally runs
const RunOut = ({t, dur, c}) => { const k = eo(seg(t, c.nov, c.out + .3)); const d = Math.round(lerp(30, 0, k)); const z = d === 0;
  return <Stage t={t} light={z ? NV.red : NV.green}><Cam3 t={t} dur={dur} z={[-60, 80]}>
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
      <Mono s={34} c={NV.dim} ls={5} w={600}>NOVEMBER 2026 · TIME LEFT</Mono>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 36, marginTop: 10}}><Mono s={400} w={800} c={z ? NV.red : NV.text} style={{lineHeight: 1, ...tn}}>{String(d).padStart(2, '0')}</Mono><Mono s={110} w={700} c={z ? NV.red : NV.green}>DAYS</Mono></div>
      <div style={{width: 1100, height: 16, background: NV.panel2, marginTop: 34}}><div style={{width: `${(1 - k) * 100}%`, height: 16, background: NV.green}}/></div>
    </AbsoluteFill></Cam3></Stage>; };

// co6: not the company (its real headquarters). him (his real photo)
const Him = ({t, dur, c}) => { const mv = eio(seg(t, c.him - .5, c.him - .05));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 70]} ry={[-3, 2]}>
    <div style={{...abs(lerp(410, 130, mv), 190), opacity: lerp(1, .45, mv)}}><Photo t={t} at={-1} src="nv_hq" w={1100} h={660} credit={cr('nv_hq')} cap="Nvidia's headquarters, Santa Clara · still running"/></div>
    <div style={abs(1250, 150)}><Photo t={t} at={c.him - .25} src="jensen1" w={520} h={690} pos="40% 20%" credit={cr('jensen1')} cap="Jensen Huang"/></div>
  </Cam3></Stage>; };

// co7: the release and the filing
const Resigned = ({t, dur, c}) => <Stage t={t}><Cam3 t={t} dur={dur} z={[0, 100]} rx={[2, .5]} ry={[-2, 1]} origin="50% 40%">
    <div style={abs(180, 80)}><Shot src="pr_ceo" iw={1568} ih={330} w={1560} t={t} at={.05} cap="Nvidia press release · 12 November 2026" hl={[{x: 26, y: 279, w: 157, h: 24, at: c.res - .6, d: .35}, {x: 193, y: 279, w: 138, h: 24, at: c.res - .05, d: .4}]}/></div>
    <div style={abs(110, 620)}><Shot src="k8_item" iw={1568} ih={201} crop={160} w={1700} t={t} at={c.eff - .5} hl={[{x: 635, y: 129, w: 211, h: 21, at: c.eff + .05, d: .5}]} cap="Form 8-K, Item 5.02 · filed with the U.S. Securities and Exchange Commission"/></div>
  </Cam3></Stage>;

// co8: no reason given, then the price
const NoWhy = ({t, dur, c}) => { const x = eo(seg(t, c.stock - .5, c.stock - .1)); const d = eo(seg(t, c.opened - .1, c.opened + .5)); const y0 = 330, y1 = 680;
  return <Stage t={t} light={x > .5 ? NV.red : NV.green} k={.04} cx={x > .5 ? 62 : 50}><Cam3 t={t} dur={dur} z={[40, -30]} rx={[2.5, 1]} ry={[-3, 1]}>
    {x < 1 && <div style={{opacity: 1 - x}}>
      <div style={{...abs(150, 130), transform: 'rotate(-1.2deg)'}}><Shot src="k8_cover" iw={1568} ih={475} w={1000} t={t} at={-1}/></div>
      <div style={{...abs(760, 520), transform: 'rotate(.8deg)'}}><Shot src="k8_item" iw={1568} ih={201} crop={160} w={1040} t={t} at={-1}/></div>
      <div style={{...abs(760, 730), display: 'flex', gap: 26, alignItems: 'baseline', ...fadeUp(t, c.why - .1)}}><Mono s={36} c={NV.dim} ls={2}>REASON GIVEN</Mono><Mono s={36} c={NV.text} w={700}>none</Mono></div></div>}
    {x > 0 && <div style={{opacity: x}}>
      <div style={{...abs(150, 150), display: 'flex', gap: 22, alignItems: 'baseline'}}><Mono s={46} w={800}>NVDA</Mono><T s={30} c={NV.dim}>Nvidia share price</T></div>
      <div style={{...abs(150, y0), width: 560}}><div style={{height: 4, background: NV.text}}/><T s={26} c={NV.dim} up w={600} style={{marginTop: 16}}>Close · Wed 11 Nov</T><T s={100} w={800} style={{marginTop: 4, ...tn}}>$173.73</T></div>
      <div style={{...abs(708, y0 + 4), width: 4, height: (y1 - y0 - 4) * d, background: `repeating-linear-gradient(${NV.red} 0 12px, transparent 12px 22px)`}}/>
      {t >= c.opened - .1 && <div style={{...abs(710, y1), width: 560, opacity: d}}><div style={{height: 4, background: NV.red}}/><T s={26} c={NV.dim} up w={600} style={{marginTop: 16}}>Open · Thu 12 Nov</T><T s={100} w={800} style={{marginTop: 4, ...tn}}>$151.00</T></div>}
      <div style={abs(1150, 390)}><Num t={t} at={c.pct - .05} land={c.pct + .7} from={0} to={13} pre="−" unit="%" uc={NV.red} s={210}/></div></div>}
  </Cam3></Stage>; };

// co9: five days later, the biggest quarter in its history
const Quarter = ({t, dur, c}) => { const a = c.five; const hop = [13, 14, 15, 16, 17].map((d, i) => [d, a + i * .3]); const out = eo(seg(t, c.rep - .7, c.rep - .2));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-20, 90]} rx={[2, 0]} ry={[-1.5, 1.5]}>
    {out < 1 && <div style={{...abs(510, 170), opacity: 1 - out, transform: `scale(${lerp(1, .9, out)})`}}><Cal t={t} {...NOV} w={900} at={.05} hop={hop} marks={{12: {at: -1, c: NV.red}, 17: {at: a + 5 * .3}}}/></div>}
    <div style={abs(210, 80)}><Shot src="q3_head" iw={1568} ih={330} crop={222} w={1500} t={t} at={c.rep - .35} hl={[{x: 291, y: 16, w: 985, h: 25, at: c.rep + .1, d: .7}, {x: 107, y: 86, w: 565, h: 25, at: c.num - .15, d: .6}]} cap="Nvidia results for the quarter to 25 October · published 17 November 2026"/></div>
    {t < c.num + .1 && <div style={{...abs(210, 400), opacity: 1 - seg(t, c.num - .35, c.num)}}><Shot src="q3_table" iw={1568} ih={351} crop={325} w={1500} t={t} at={c.rep + .55} hl={[{x: 29, y: 138, w: 634, h: 20, at: c.big - .05, d: .6}]}/></div>}
    <div style={{...abs(0, 470), width: 1920, display: 'flex', justifyContent: 'center'}}><Num t={t} at={c.num} land={c.num + 1.7} from={57} to={115.8} dec={1} s={330}/></div>
    <div style={{...abs(0, 850), width: 1920, textAlign: 'center', ...fadeUp(t, c.three)}}><T s={36} c={NV.sub}>revenue in one quarter · the same quarter a year earlier: <span style={{color: NV.text, fontWeight: 700}}>$57.0B</span></T></div>
  </Cam3></Stage>; };

// co10: the title, next to the real sign outside the company's offices
const Title = ({t, dur, c}) => <Stage t={t} k={.07}><Cam3 t={t} dur={dur} z={[-70, 60]} ry={[2, -1.5]}>
  <div style={{...abs(170, 140), transform: 'rotate(-1.2deg)'}}><Photo t={t} at={.05} src="nv_sign" w={650} h={760} pos="46% 40%" credit={cr('nv_sign')}/></div>
  <div style={abs(930, 330)}><T s={44} c={NV.sub} up w={600} ls={10} style={fadeIn(t, c.L_co10 + .1, .5)}>The story of</T>
    <T s={196} w={900} st={118} ls={-3} lh={1} style={{marginTop: 14, ...fadeUp(t, c.nv - .1, .6, 30)}}>NVIDIA</T>
    <div style={{marginTop: 34, height: 10}}><Rule t={t} at={c.nv + .25} w={800} h={10}/></div></div></Cam3></Stage>;

// co11: dishwasher -> most valuable company -> out in thirteen days
const D13 = ['29', '30', '31', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
const How = ({t, dur, c}) => { const b = eo(seg(t, c.most - .5, c.most - .1)); const e3 = eo(seg(t, c.out - .5, c.out - .1)); const dk = clamp((t - c.out) / Math.max(.3, c.thirteen + .45 - c.out)); const cur = Math.min(13, Math.floor(dk * 13.99)); const tk = eo5(seg(t, c.dish, c.dish + .45));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-30, 70]} rx={[1.5, .5]} ry={[-2, 2]}>
    {e3 < 1 && <div style={{opacity: 1 - e3}}>
      <div style={abs(170, 170)}><Photo t={t} at={.05} src="dennys" w={840} h={630} credit={cr('dennys')}/></div>
      {t >= c.dish && b < 1 && <div style={{...abs(1130, 190), width: 520, background: '#efe9d6', borderRadius: '2px 2px 6px 6px', padding: '40px 34px 34px', boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,.55)', transformOrigin: '50% 0%', transform: `translateY(${(1 - tk) * -40}px) rotate(${lerp(9, 2.5, tk)}deg)`, opacity: clamp(tk * 2) * (1 - b)}}>
        <div style={{position: 'absolute', left: 234, top: -10, width: 52, height: 22, borderRadius: 4, background: '#2a2d29'}}/>
        <div style={{fontFamily: 'JBMono', fontSize: 24, color: '#8a8272'}}>JOB 01 · AGE 15</div><div style={{fontFamily: 'JBMono', fontWeight: 700, fontSize: 56, color: '#16150f', marginTop: 8}}>DISHWASHER</div>
        <div style={{fontFamily: 'JBMono', fontSize: 28, color: '#5c5648', marginTop: 14, opacity: seg(t, c.den, c.den + .3)}}>Denny's</div></div>}
      {b < 1 && <div style={{...abs(1000, 590), opacity: 1 - b}}><Cap n="blog_dennys_head" t={t} at={c.den - .1} w={790} marks={[['dennys', c.den + .3, .4]]} cap="Nvidia's own blog, 2023"/></div>}
      {b > 0 && <div style={{...abs(1090, 250), opacity: b}}><T s={30} c={NV.dim} up w={600}>Nvidia · market value</T>
        <Num t={t} at={c.most - .3} land={c.most + 1.0} from={0} to={5} unit="T" s={330} style={{marginTop: 10}}/>
        <div style={{marginTop: 30, display: 'flex', gap: 16, alignItems: 'center', ...fadeUp(t, c.most + 1.0)}}><div style={{width: 16, height: 16, background: NV.green}}/><T s={34} w={600}>The most valuable company on Earth</T></div></div>}</div>}
    {e3 > 0 && <div style={{opacity: e3}}>
      <div style={{...abs(190, 250), display: 'flex', gap: 14}}>{D13.map((d, i) => { const on = i <= cur && t >= c.out; const end = i === 13 && cur === 13;
        return <div key={i} style={{width: 96}}><div style={{height: 96, borderRadius: 12, border: `3px solid ${end ? NV.red : on ? NV.green : NV.line}`, background: end ? NV.red : on && i === cur ? NV.green : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T s={44} w={700} c={(end || (on && i === cur)) ? '#0a0c08' : on ? NV.text : NV.dim} style={tn}>{d}</T></div>
          <Mono s={20} c={NV.dim} style={{textAlign: 'center', marginTop: 10}}>{i < 3 ? 'OCT' : 'NOV'}</Mono></div>; })}</div>
      <div style={abs(190, 430)}><T s={30} c={NV.sub} w={600}>29 October · the first report</T></div>
      <div style={{...abs(1130, 430), width: 580, textAlign: 'right', ...fadeIn(t, c.thirteen + .3)}}><T s={30} c={NV.red} w={700}>11 November · his resignation</T></div>
      <div style={abs(190, 570)}><HudNum t={t} at={c.out} label="FROM THE FIRST REPORT TO THE RESIGNATION" from={0} to={cur} dur={.01} unit="DAYS" s={260} c={NV.red}/></div></div>}
  </Cam3></Stage>; };

const Black = () => <AbsoluteFill style={{background: '#000'}}/>;
const ChapterS = ({t, q, n, title}) => <Chapter t={t} q={q} n={n} title={title}/>;

const Who = ({t, dur, c}) => { const mv = eio(seg(t, c.jh - .7, c.jh - .1));
  return <Stage t={t}><Cam3 t={t} dur={dur} z={[-40, 70]} ry={[-3, 2]}>
    <div style={{...abs(lerp(560, 190, mv), lerp(360, 400, mv)), transform: `scale(${lerp(1, .72, mv)})`, transformOrigin: '0% 0%', ...fadeIn(t, .05, .5)}}><Logo name="nvidia" h={300}/></div>
    <div style={{...abs(1090, 250), width: 700, display: 'flex', justifyContent: 'center'}}><Avatar t={t} at={c.jh - .3} photo="jensen1_av" name="Jensen Huang" role="Co-founder · chief executive 1993 to 2026" size={300}/></div></Cam3></Stage>; };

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
const Journey = ({t, dur, c, step = 0}) => { const s = STEPS[step](c); return <Stage t={t} k={.03}><WorldMap t={t} states={step > 0} {...s}/>
  {step === 0 && t < c.thai + .4 && <div style={{...abs(110, 520), opacity: 1 - seg(t, c.thai - .2, c.thai + .3)}}><Photo t={t} at={c.taipei + .25} src="taipei" w={560} h={370} credit={cr('taipei')} cap="Taipei today"/></div>}</Stage>; };

export const NVP1 = {nv_same: Same, nv_line: Line, nv_1997: Y1997, nv_five: Five, nv_runout: RunOut, nv_him: Him, nv_resigned: Resigned, nv_nowhy: NoWhy, nv_quarter: Quarter, nv_title: Title, nv_how: How,
  nv_black: Black, nv_chapter: ChapterS, nv_who: Who, nv_journey: Journey};
