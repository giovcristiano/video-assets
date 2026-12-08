// v7: Part 8 (The Explosion), rebuilt on real captures (TechCrunch, Reuters, OpenAI's and Anthropic's own posts, Project Glasswing,
// the export-control statements, Yahoo Finance). Running devices: access switches and Claude's model list. Scene keys are prefixed v8_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, Thinking, Mid, Full, Row, Cal, Chip, Card, Sw, AppIcon, AccessRow, Big, Clock} from './v7kit.jsx';

const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const typed = (t, at, d, text) => text.slice(0, Math.floor(clamp((t - at) / d) * text.length));
const Head = ({icon, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}>{icon === 'spark' ? <Spark size={36}/> : <Mask name={icon} size={38} c={C7.sub}/>}<T7 s={29} c={C7.sub}>{children}</T7></div>;
// one line of Claude's model list
const ModelRow = ({t, at = -1, name, sub, subc, right, s = 40, last, hot}) => <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: `${s * .5}px ${s * .5}px`, margin: `0 ${-s * .5}px`, borderRadius: 14, background: hot ? hexA(C7.clay, .14) : 'transparent', borderBottom: last || hot ? 'none' : `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}>
  <div style={{flex: 1}}><T7 s={s} w={560}>{name}</T7>{sub && <T7 s={s * .6} c={subc || C7.dim} style={{marginTop: 4}}>{sub}</T7>}</div>{right}</div>;
const New = () => <Chip s={24} c="#fff" bg={C7.clay}>New</Chip>;
const Legend = ({c, children, style}) => <div style={{display: 'flex', alignItems: 'center', gap: 10, ...style}}><div style={{width: 18, height: 18, borderRadius: '50%', background: c}}/><T7 s={24} c={C7.sub}>{children}</T7></div>;

// 1. Washington shuts it out; everyone else lets it in
const Letin = ({t, dur, c}) => { const gov = 1 - eo5(seg(t, c.shut, c.shut + .25)); const on = i => eo5(seg(t, c.letin - .3 + i * .3, c.letin - .05 + i * .3));
  const R = [['building-2', 'Companies'], ['code', 'Developers'], ['users-round', 'Everyone with a desk job']];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-160, 80]}><Mid><Card w={1100} h={650} style={{padding: '34px 50px'}}>
    <Head icon="spark">Claude · who lets it in</Head>
    <AccessRow t={t} icon="landmark" name="The U.S. government" sub={gov > .5 ? 'In use' : 'Shut out'} subc={gov > .5 ? C7.dim : C7.red} k={gov}/>
    {R.map(([ic, n], i) => <AccessRow key={n} t={t} icon={ic} name={n} sub={on(i) > .5 ? 'Letting it in' : 'Not yet'} subc={on(i) > .5 ? C7.green : C7.dim} k={on(i)} last={i === 2}/>)}
  </Card></Mid></Cam3></Stage7>; };

// 2. Cowork: the launch coverage, the product's own page, then the idea in two windows
const TermBox = ({w, h, title, children, fs = 30}) => <div style={{width: w, height: h, background: '#0d0d0c', borderRadius: 16, boxShadow: '0 60px 140px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.1)', overflow: 'hidden'}}>
  <div style={{height: 48, background: '#1c1c1a', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>{[0, 1, 2].map(i => <div key={i} style={{width: 13, height: 13, borderRadius: '50%', background: '#5f5b53'}}/>)}<T7 s={21} c={C7.dim} f="JBMono" style={{marginLeft: 14}}>{title}</T7></div>
  <div style={{padding: '26px 34px', fontFamily: 'JBMono', fontSize: fs, lineHeight: 1.65, color: C7.text}}>{children}</div></div>;
const Cowork = ({t, dur, c}) => { const pan = eio(seg(t, c.code - .9, c.code - .1)); const a1 = c.code + .1, a2 = c.every - .2;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${-pan * 600}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - pan}}><div style={{position: 'absolute', left: 110, top: 210, ...fadeUp(t, c.jan + .1, .5, 40)}}><Shot src="tc_cowork" iw={1308} ih={656} w={770} t={t} dark hl={[{x: 293, y: 173, w: 906, h: 62, at: c.cw + 1.0, d: .6}, {x: 59, y: 262, w: 179, h: 60, at: c.cw + 1.5, d: .3}]} cap="TechCrunch · January 12, 2026" capAt={.6}/></div>
      <div style={{position: 'absolute', left: 950, top: 210, ...fadeUp(t, c.cw - .3, .5, 40)}}><Shot src="claude_cowork_hero" iw={1568} ih={661} w={860} t={t} dark cap="claude.com" capAt={c.cw}/></div></div>
      <div style={{...abs(110, 930), ...fadeIn(t, c.code - .9, .4)}}><T7 s={30} c={C7.sub} style={{marginBottom: 16}}>Claude Code · for programmers</T7>
        <TermBox w={820} h={330} title="claude">
          <div><span style={{color: C7.clay}}>&gt; </span>{typed(t, a1, 1.5, 'fix the failing tests')}</div>
          {t >= a1 + 1.8 && <div style={{color: C7.sub, ...fadeIn(t, a1 + 1.8, .2)}}><span style={{color: C7.clay}}>● </span>Read the project</div>}
          {t >= a1 + 2.3 && <div style={{color: C7.sub, ...fadeIn(t, a1 + 2.3, .2)}}><span style={{color: C7.clay}}>● </span>Fixed 3 tests <span style={{color: C7.green}}>(all passing)</span></div>}</TermBox></div>
      <div style={{...abs(990, 930)}}><T7 s={30} c={C7.sub} style={{marginBottom: 16, ...fadeIn(t, c.every - .6, .4)}}>Cowork · for everyone else with a desk job</T7>
        <div style={fadeUp(t, c.every - .6, .4, 24)}><Win w={820} h={330} title="Cowork">
          <div style={{padding: '24px 34px'}}><div style={{background: C7.user, borderRadius: 16, padding: '14px 22px', display: 'inline-block', minHeight: 40, minWidth: 30}}><T7 s={30}>{typed(t, a2, 1.7, 'Sort out my expenses folder')}</T7></div>
            {t >= a2 + 2.1 && <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, ...fadeIn(t, a2 + 2.1, .2)}}><Mask name="circle-check" size={34} c={C7.clay}/><T7 s={30} c={C7.sub}>Receipts renamed, spreadsheet built</T7></div>}</div></Win></div></div>
    </div></Cam3></Stage7>; };

// 3. the add-ons, as the plugin list
const PL = [['scale', 'Legal'], ['landmark', 'Finance'], ['trending-up', 'Sales'], ['megaphone', 'Marketing']];
const Addons = ({t, dur, c}) => { const at = [c.legal, c.fin, c.sales, c.mkt];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -4]} z={[-160, 80]}><Mid><Win w={1150} h={760} title="Cowork · Plugins">
    <div style={{padding: '26px 56px'}}><T7 s={27} c={C7.dim}>Released January 30, 2026</T7>
      {PL.map(([ic, n], i) => { const on = t >= at[i]; return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 0', borderBottom: i < 3 ? `1px solid ${C7.line}` : 'none', ...fadeUp(t, .15 + i * .08, .35, 14)}}>
        <AppIcon name={ic} size={92} bg={on ? C7.clay : '#3a3833'} c={on ? '#fff' : C7.text}/><T7 s={50} w={560} style={{flex: 1}}>{n}</T7>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, background: on ? 'transparent' : '#3a3833', border: `2px solid ${on ? C7.clay : 'transparent'}`, borderRadius: 30, padding: '10px 28px'}}>{on && <Mask name="check" size={30} c={C7.clay}/>}<T7 s={30} w={600} c={on ? C7.clay : C7.sub}>{on ? 'Added' : 'Add'}</T7></div></div>; })}</div></Win></Mid></Cam3></Stage7>; };

// 4. the selloff: Reuters' headline, the number, and the shape of the day
const PTS = [[0, .2], [.08, .19], [.16, .22], [.24, .2], [.32, .23], [.4, .21], [.48, .25], [.55, .27], [.62, .4], [.68, .5], [.75, .64], [.82, .73], [.9, .84], [1, .9]];
const Panic = ({t, dur, c}) => { const land = c.bn + 1.3; const draw = eo(seg(t, c.day - .2, c.bn + 1.1)); const W = 1700, H = 330;
  const d = PTS.map(([x, y], i) => `${i ? 'L' : 'M'}${(x * W).toFixed(0)} ${(y * H).toFixed(0)}`).join(' ');
  return <Stage7 t={t} light={C7.red} k={.045}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 110, top: 80, ...fadeUp(t, c.panic - .2, .5, 40)}}><Shot src="reuters_selloff" iw={1392} ih={332} w={900} t={t} dark hl={[{x: 783, y: 110, w: 435, h: 60, at: c.panic + .6, d: .5}, {x: 606, y: 184, w: 499, h: 60, at: c.panic + 1.1, d: .5}]} cap="Reuters, via Yahoo Finance · February 4, 2026" capAt={c.panic + .3}/></div>
    <div style={{...abs(1110, 90)}}><div style={fadeIn(t, c.day, .4)}><T7 s={32} c={C7.sub}>Wiped off software stocks in one day</T7></div>
      <div style={{height: 190, marginTop: 8}}><Num t={t} at={c.bn - .2} land={land} to={285} s={190}/></div>
      <div style={{display: 'flex', gap: 14, marginTop: 14}}><div style={fadeUp(t, land + .4, .3, 12)}><Chip s={26}>LegalZoom −20%</Chip></div><div style={fadeUp(t, land + .65, .3, 12)}><Chip s={26}>Thomson Reuters −16%</Chip></div></div></div>
    <div style={{...abs(110, 560), width: W, height: H, opacity: seg(t, c.day - .3, c.day)}}>
      <svg width={W} height={H} style={{overflow: 'visible'}}><path d={d} fill="none" stroke={C7.red} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/></svg>
      <div style={{...abs(0, H + 24)}}><T7 s={26} c={C7.dim}>S&amp;P Software &amp; Services index, one day in early February 2026 (schematic)</T7></div>
      <div style={{...abs(W - 150, H * .9 - 96), ...fadeIn(t, c.bn + 1.1, .3)}}><T7 s={46} w={700} c={C7.red}>−4%</T7></div></div>
  </Cam3></Stage7>; };

// 5. the selloff gets a name: Claude's rename box
const Saas = ({t, dur, c}) => { const a = c.saas - .2, txt = 'SaaSpocalypse'; const n = Math.floor(clamp((t - a) / .9) * txt.length); const done = t >= a + 1.2;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-120, 120]}><Mid><Card w={1100} h={390} style={{padding: '40px 50px'}}>
    <T7 s={40} w={600}>Rename</T7>
    <div style={{marginTop: 26, border: `2.5px solid ${t >= c.name ? C7.clay : C7.line}`, borderRadius: 16, padding: '22px 28px', height: 86, display: 'flex', alignItems: 'center'}}>
      {n === 0 ? <span style={{background: t >= c.name ? hexA(C7.blue, .45) : 'transparent', padding: '2px 6px', borderRadius: 4}}><T7 s={58} w={560} c={C7.sub}>The software selloff</T7></span>
        : <T7 s={58} w={620}>{txt.slice(0, n)}{n < txt.length && <span style={{display: 'inline-block', width: 4, height: 60, background: C7.clay, marginLeft: 4, verticalAlign: -10}}/>}</T7>}</div>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 34}}><T7 s={27} c={C7.dim} style={fadeIn(t, c.name, .4)}>Coined by a strategist at Jefferies · February 2026</T7>
      <div style={{display: 'flex', gap: 16}}><div style={{borderRadius: 14, padding: '14px 30px', border: `1.5px solid ${C7.line}`}}><T7 s={30}>Cancel</T7></div><div style={{borderRadius: 14, padding: '14px 34px', background: n > 2 ? C7.clay : '#55514a', transform: `scale(${done && t < a + 1.35 ? .92 : 1})`}}><T7 s={30} w={620} c="#fff">Save</T7></div></div></div>
  </Card></Mid></Cam3></Stage7>; };

// 6. the fear: if Claude does the work, the other tiles go dark
const APPS = [['file-text', 'Documents'], ['chart-bar', 'Spreadsheets'], ['scale', 'Legal'], ['receipt-text', 'Finance'], ['megaphone', 'Marketing'], ['users', 'Sales']];
const Fear = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -4]} z={[-180, 60]}>
  <div style={{...abs(390, 120), width: 1140, display: 'flex', flexWrap: 'wrap', gap: 30}}>{APPS.map(([ic, n], i) => { const off = seg(t, c.who + i * .16, c.who + i * .16 + .3); const f = fadeUp(t, .2 + i * .07, .35, 16);
    return <div key={n} style={{width: 360, height: 220, background: C7.panel, borderRadius: 22, boxShadow: '0 30px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, ...f, opacity: f.opacity * lerp(1, .2, off)}}>
      <AppIcon name={ic} size={86}/><T7 s={34} w={540}>{n}</T7><T7 s={22} c={C7.dim} style={{marginTop: -8}}>software</T7></div>; })}</div>
  <div style={{...abs(390, 680), ...fadeUp(t, c.if_ - .25, .4, 24)}}><Card w={1140} h={170} hot={t >= c.if_ ? hexA(C7.clay, .7) : null} style={{padding: '0 50px', display: 'flex', alignItems: 'center', gap: 30}}>
    <AppIcon name="claude" size={96} bg={C7.clay} c="#fff"/><div style={{flex: 1}}><T7 s={50} w={600}>Claude</T7><T7 s={28} c={C7.sub}>does the work itself</T7></div>
    {t >= c.if_ && <Thinking t={t} at={c.if_} label="Working" s={34}/>}</Card></div>
</Cam3></Stage7>;

// 7. the Super Bowl promise, against OpenAI's announcement three weeks earlier
const Ads = ({t, dur, c}) => { const ko = eo5(seg(t, c.ads, c.ads + .25)); const mid = {padding: '0 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center'};
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 40]}>
    <div style={{...abs(110, 130), ...fadeUp(t, c.sb, .35, 14)}}><Chip s={30} c="#fff" bg={C7.clay}>Super Bowl LX · February 2026</Chip></div>
    <div style={{position: 'absolute', left: 110, top: 240, ...fadeUp(t, .2, .5, 40)}}><Shot src="ant_space_head" iw={1568} ih={145} w={850} t={t} cap="anthropic.com · February 4, 2026" capAt={.6}/></div>
    <div style={{position: 'absolute', left: 110, top: 420, ...fadeUp(t, c.noads - .7, .5, 40)}}><Shot src="ant_space_para" iw={1505} ih={176} w={850} t={t} hl={[{x: 781, y: 35, w: 678, h: 44, at: c.noads, d: .6}, {x: 40, y: 90, w: 100, h: 44, at: c.noads + .6, d: .2}]}/></div>
    <div style={{...abs(110, 620), ...fadeUp(t, c.noads + .8, .4, 20)}}><Card w={850} h={150} style={mid}><AccessRow t={t} icon="claude" ibg={C7.clay} ic="#fff" name="Ads in Claude" sub="None" k={0} s={40} last/></Card></div>
    <div style={{position: 'absolute', left: 1040, top: 240, ...fadeUp(t, c.shot - .2, .5, 40)}}><Shot src="oai_ads_head" iw={1568} ih={346} w={770} t={t} dark cap="openai.com · January 16, 2026" capAt={c.shot + .3}/></div>
    <div style={{...abs(1040, 620), ...fadeUp(t, c.shot + .6, .4, 20)}}><Card w={770} h={150} style={mid}><AccessRow t={t} icon="openai" ibg="#fff" ic="#000" name="Ads in ChatGPT" sub={ko > .5 ? 'Announced' : 'Off'} subc={ko > .5 ? C7.clay : C7.dim} k={ko} s={40} last/></Card></div>
  </Cam3></Stage7>; };

// 8. run-rate revenue: five bars, with Anthropic's own posts as the proof for two of them
const RV = [['End of 2025', 9, 'nine'], ['February', 14, 'feb'], ['April', 30, 'apr'], ['May', 47, 'may'], ['October', 81, 'oct']];
const Rev = ({t, dur, c}) => { const B = 880, MAXH = 560, X0 = 150, BW = 160, GAP = 64;
  const st = RV.map(([lab, v, k], i) => ({lab, v, a: c[k] - .1, b: c[k] + (k === 'oct' ? .9 : .5), show: i === 0 ? c.e25 : c[k] - .7}));
  let cur = 0, started = false; st.forEach((s, i) => { if (t >= s.a) { started = true; cur = lerp(i ? st[i - 1].v : 0, s.v, eo(seg(t, s.a, s.b))); } });
  const sA = seg(t, c.feb - .6, c.feb - .2) * (1 - seg(t, c.apr - .4, c.apr - .1)), sB = seg(t, c.may - .6, c.may - .2) * (1 - seg(t, c.oct - 1.4, c.oct - 1.0));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    <div style={{...abs(X0, 70), ...fadeIn(t, c.look, .4)}}><T7 s={34} c={C7.sub}>Anthropic's run-rate revenue</T7></div>
    {sA > 0 && <div style={{position: 'absolute', left: X0, top: 140, opacity: sA}}><Shot src="ant_series_g_para" iw={1505} ih={229} w={860} crop={150} t={t} hl={[{x: 222, y: 92, w: 284, h: 44, at: c.feb + .1, d: .4}, {x: 550, y: 92, w: 174, h: 44, at: c.feb + .6, d: .3}]} cap="anthropic.com · February 12, 2026" capAt={-1}/></div>}
    {sB > 0 && <div style={{position: 'absolute', left: X0, top: 140, opacity: sB}}><Shot src="ant_series_h_47" iw={1568} ih={230} w={860} t={t} hl={[{x: 375, y: 180, w: 612, h: 40, at: c.may + .1, d: .5}]} cap="anthropic.com · May 28, 2026" capAt={-1}/></div>}
    <div style={{...abs(X0 - 30, B), width: 5 * (BW + GAP) + 20, height: 3, background: C7.line, ...fadeIn(t, c.look, .4)}}/>
    {st.map((s, i) => { const g = eo(seg(t, s.a - .3, s.b)); const h = Math.max(4, s.v / 81 * MAXH * g);
      return <div key={s.lab} style={{...abs(X0 + i * (BW + GAP), B - h), width: BW, ...fadeIn(t, s.show, .3)}}>
        <div style={{position: 'absolute', top: -62, width: BW, display: 'flex', justifyContent: 'center', ...fadeIn(t, s.b - .1, .3)}}><Big v={s.v} s={46}/></div>
        <div style={{width: BW, height: h, borderRadius: '10px 10px 0 0', background: i === 4 ? C7.clay : '#bdbaae'}}/>
        <T7 s={26} c={C7.sub} style={{textAlign: 'center', marginTop: 16, whiteSpace: 'nowrap'}}>{s.lab}</T7></div>; })}
    {started && <div style={{...abs(1310, 380)}}><Big v={Math.round(cur)} s={210}/><T7 s={34} c={C7.sub} style={{marginTop: 10}}>a year</T7></div>}
  </Cam3></Stage7>; };
const Nine = ({t, dur, c}) => { const land = c.nine + .7; const MAXH = 420, B = 760;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 4]} z={[-160, 80]}>
    <div style={{...abs(200, 190)}}><div style={{height: 400}}><Num t={t} at={c.nine + .05} land={land} from={1} to={9} pre="" unit="x" s={400}/></div>
      <div style={{marginTop: 20, ...fadeUp(t, c.ten, .4, 16)}}><T7 s={58} f="SSerif">bigger, in ten months</T7></div></div>
    {RV.map(([lab, v], i) => { const h = v / 81 * MAXH; return <div key={lab} style={{...abs(1090 + i * 140, B - h), width: 100, ...fadeIn(t, .1 + i * .06, .3)}}><div style={{width: 100, height: h, borderRadius: '8px 8px 0 0', background: i === 4 ? C7.clay : '#bdbaae'}}/></div>; })}
    <div style={{...abs(1060, B), width: 720, height: 3, background: C7.line}}/>
    <div style={{...abs(1090, B + 20)}}><T7 s={30} c={C7.sub}>$9B</T7></div><div style={{...abs(1650, B + 20)}}><T7 s={30} c={C7.clay} w={620}>$81B</T7></div>
  </Cam3></Stage7>; };

// 10. the valuation follows: the two funding announcements
const Val = ({t, dur, c}) => { const l1 = c.feb + 1.0, a2 = c.may + .3, l2 = c.may + 1.5; const v = t < a2 ? lerp(0, 380, eo(seg(t, c.feb, l1))) : lerp(380, 965, eo(seg(t, a2, l2)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 110, top: 190, ...fadeUp(t, c.febl - .4, .5, 40)}}><Shot src="ant_series_g_head" iw={1568} ih={200} w={900} t={t} hl={[{x: 478, y: 105, w: 288, h: 67, at: l1, d: .4}]} cap="anthropic.com · February 12, 2026" capAt={c.febl}/></div>
    <div style={{position: 'absolute', left: 110, top: 520, ...fadeUp(t, c.mayl - .5, .5, 40)}}><Shot src="ant_series_h_head" iw={1568} ih={199} w={900} t={t} hl={[{x: 561, y: 104, w: 148, h: 58, at: l2, d: .4}]} cap="anthropic.com · May 28, 2026" capAt={c.mayl}/></div>
    {t >= c.feb && <div style={{...abs(1090, 330)}}><T7 s={36} c={C7.sub}>{t < a2 ? 'February' : 'May'} · valuation</T7><Big v={Math.round(v)} s={230} style={{marginTop: 10}}/></div>}
  </Cam3></Stage7>; };

// 11. Mythos: announced, and locked, in Claude's own model list
const Mythos = ({t, dur, c}) => { const locked = t >= c.risky;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 110, top: 200, ...fadeUp(t, c.apr - .3, .5, 40)}}><Shot src="ant_glasswing_hero" iw={1492} ih={812} w={900} t={t} dark cap="anthropic.com/glasswing · April 7, 2026" capAt={c.apr + .2}/></div>
    <div style={{...abs(1080, 220), ...fadeUp(t, c.myth - .9, .45, 24)}}><Card w={740} h={530} hot={locked ? hexA(C7.red, .7) : null} style={{padding: '30px 44px'}}><Head icon="spark">Model</Head>
      <ModelRow t={t} name="Claude Opus" right={<Mask name="check" size={40} c={C7.clay}/>}/><ModelRow t={t} name="Claude Sonnet"/><ModelRow t={t} name="Claude Haiku"/>
      <ModelRow t={t} at={c.myth} name="Claude Mythos Preview" sub={locked ? 'Not released to the public' : 'Announced'} subc={locked ? C7.red : C7.clay} hot={!locked} last right={locked ? <Mask name="lock" size={42} c={C7.red}/> : <New/>}/></Card></div>
  </Cam3></Stage7>; };
const Holes = ({t, dur, c}) => { const N = 30 * 8; const k = Math.pow(clamp((t - c.thou) / 5.6), .8) * N;
  return <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 210, top: 100, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_glasswing_thousands" iw={1217} ih={200} w={1500} t={t} dark hl={[{x: 649, y: 35, w: 471, h: 46, at: c.thou, d: .5}, {x: 40, y: 92, w: 253, h: 46, at: c.thou + .5, d: .3}, {x: 627, y: 92, w: 515, h: 46, at: c.os, d: .6}, {x: 40, y: 150, w: 295, h: 46, at: c.br, d: .4}]} cap="anthropic.com/glasswing" capAt={.5}/></div>
    <div style={{...abs(210, 500), width: 1500, display: 'flex', flexWrap: 'wrap', gap: 12}}>{Array.from({length: N}, (_, i) => <div key={i} style={{width: 38, height: 38, borderRadius: 8, background: rnd(i) * N < k ? hexA(C7.red, .9) : '#262624'}}/>)}</div>
  </Cam3></Stage7>; };
const Y27 = ({t, dur, c}) => { const land = c.y + .8;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-180, 60]}>
    <div style={{position: 'absolute', left: 110, top: 300, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_glasswing_27" iw={1162} ih={310} w={1000} t={t} dark hl={[{x: 477, y: 35, w: 433, h: 46, at: land, d: .5}, {x: 46, y: 92, w: 176, h: 46, at: land + .5, d: .3}]} cap="anthropic.com/glasswing" capAt={.5}/></div>
    <div style={{...abs(1230, 280)}}><div style={{height: 320}}><Num t={t} at={c.y - .3} land={land} to={27} pre="" unit="" s={320}/></div><div style={fadeIn(t, land, .4)}><T7 s={50} f="SSerif" c={C7.clay}>years unnoticed</T7></div></div>
    {c.ff != null && <div style={{...abs(1230, 730), display: 'flex', alignItems: 'baseline', gap: 24, ...fadeUp(t, c.another, .4, 20)}}><Big v={Math.round(16 * eo(seg(t, c.ff - .3, c.ff + .5)))} pre="" unit="" s={150} c={C7.sub}/><T7 s={38} f="SSerif" c={C7.sub}>years, in FFmpeg</T7></div>}
  </Cam3></Stage7>; };

// 14. who gets Mythos: not the public; a small group of defenders (Anthropic's own list)
const DF = [['apple', 'Apple', 'apple'], ['google', 'Google', 'google'], ['microsoft', 'Microsoft', 'ms'], ['amazon', 'Amazon', 'amzn']];
const Defenders = ({t, dur, c}) => { const sw = seg(t, c.instead - .5, c.instead - .1); const N = 16 * 7;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    {sw < 1 && <div style={{...abs(110, 240), width: 900, opacity: (1 - sw) * seg(t, .1, .5)}}><T7 s={30} c={C7.sub} style={{marginBottom: 20}}>Thousands of ways in</T7>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, width: 800}}>{Array.from({length: N}, (_, i) => <div key={i} style={{width: 38, height: 38, borderRadius: 8, background: hexA(C7.red, t >= c.brk && rnd(i) < .5 ? 1 : .5)}}/>)}</div></div>}
    {sw > 0 && <div style={{position: 'absolute', left: 110, top: 240, opacity: sw, transform: `translateY(${(1 - sw) * 30}px)`}}><Shot src="ant_glasswing_partners" iw={1217} ih={519} w={900} t={t} dark hl={[{x: 819, y: 170, w: 144, h: 56, at: c.apple, d: .3}, {x: 748, y: 241, w: 169, h: 56, at: c.google, d: .3}, {x: 41, y: 380, w: 228, h: 54, at: c.ms, d: .3}, {x: 41, y: 170, w: 514, h: 56, at: c.amzn, d: .4}]} cap="anthropic.com/glasswing · April 7, 2026" capAt={-1}/></div>}
    <div style={{...abs(1090, 120), ...fadeUp(t, .15, .45, 24)}}><Card w={730} h={lerp(220, 835, eo(seg(t, c.def_ - .4, c.def_ + .1)))} style={{padding: '30px 44px', overflow: 'hidden'}}><Head icon="lock-keyhole">Claude Mythos Preview · who gets it</Head>
      <AccessRow t={t} icon="globe" name="The public" sub="Not released" subc={C7.red} k={0} s={40}/>
      {DF.map(([ic, n, k], i) => { const on = eo5(seg(t, c[k], c[k] + .25)); return <AccessRow key={n} t={t} at={c.def_ + i * .08} icon={ic} ibg="#fff" ic="#141413" name={n} sub={on > .5 ? 'Access' : 'Invited'} subc={on > .5 ? C7.green : C7.dim} k={on} s={40} last={i === 3}/>; })}
      <div style={{marginTop: 14, ...fadeUp(t, c.patch, .35, 12)}}><Chip s={28} c="#fff" bg={C7.clay}>To patch the holes first</Chip></div></Card></div>
  </Cam3></Stage7>; };

// 15. June: the two new models appear in the list
const Fable = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-180, 60]}>
  <div style={{position: 'absolute', left: 310, top: 160, ...fadeUp(t, c.jun - .1, .5, 40)}}><Shot src="ant_fable5_head" iw={1568} ih={135} w={1300} t={t} hl={[{x: 299, y: 40, w: 380, h: 58, at: c.fable, d: .4}, {x: 804, y: 40, w: 442, h: 58, at: c.myth, d: .4}]} cap="anthropic.com · June 9, 2026" capAt={c.jun + .3}/></div>
  <div style={{...abs(460, 440), ...fadeUp(t, c.jun + .6, .45, 24)}}><Card w={1000} h={390} style={{padding: '30px 50px'}}><Head icon="spark">Model</Head>
    <ModelRow t={t} at={c.fable} name="Claude Fable 5" sub="Launched June 9" s={46} right={<New/>}/>
    <ModelRow t={t} at={c.myth} name="Claude Mythos 5" sub="Launched June 9" s={46} last right={<New/>}/></Card></div>
</Cam3></Stage7>;

// 16 / 18. June on a calendar. step 0: three days later, 5:21 PM; 1: eighteen days, then lifted
const June = ({t, dur, c, step}) => { const C = k => c[k] ?? 99; const base = {9: {at: -1, fill: true, c: C7.text, tc: '#141413'}};
  const marks = step === 0 ? {...base, 12: {at: C('three') + .8, fill: true}}
    : {...base, 12: {at: -1, fill: true}, ...Object.fromEntries(Array.from({length: 17}, (_, i) => [13 + i, {at: 99, ring: C('eighteen') + i * .1}])), 30: {at: C('lifts'), fill: true, c: C7.green, tc: '#141413', ring: C('eighteen') + 1.7}};
  const m = Math.round(lerp(317, 321, eo(seg(t, C('time') - .5, C('time') + .5)))); const days = Math.round(lerp(0, 18, seg(t, C('eighteen'), C('eighteen') + 1.8)));
  return <Stage7 t={t} light={step ? C7.clay : C7.red}><Cam3 t={t} dur={dur} rx={[4, 2]} ry={step ? [2, -3] : [5, 2]} z={step ? [-90, -20] : [-140, -70]}>
    <div style={{...abs(110, 240)}}><Cal t={t} title="June 2026" days={30} first={0} marks={marks} w={620}/>
      <div style={{display: 'flex', gap: 28, marginTop: 30}}><Legend c={C7.text}>9 · launch</Legend><Legend c={C7.clay} style={step ? {} : fadeIn(t, C('three') + .8, .3)}>12 · the order</Legend>{step === 1 && <Legend c={C7.green} style={fadeIn(t, C('lifts'), .3)}>30 · lifted</Legend>}</div></div>
    {step === 0 ? <>
      <div style={{...abs(830, 150)}}><div style={fadeIn(t, C('three') + .6, .3)}><T7 s={30} c={C7.sub}>Friday, June 12</T7></div><div style={{marginTop: 8, opacity: t >= C('time') - .5 ? 1 : 0}}><Clock m={m} s={170}/></div><div style={{marginTop: 8, ...fadeIn(t, C('time') + .5, .3)}}><T7 s={26} c={C7.dim}>Eastern time</T7></div></div>
      <div style={{position: 'absolute', left: 830, top: 480, ...fadeUp(t, C('order') - .3, .45, 30)}}><Shot src="ant_export_head" iw={1568} ih={200} w={980} t={t} cap="anthropic.com · June 12, 2026" capAt={C('order')}/></div>
      <div style={{position: 'absolute', left: 830, top: 700, ...fadeUp(t, C('order') + .1, .45, 30)}}><Shot src="ant_export_p2" iw={1482} ih={427} w={980} crop={136} t={t} hl={[{x: 967, y: 29, w: 204, h: 44, at: C('order') + .6, d: .4}]}/></div></>
    : <>
      <div style={{position: 'absolute', left: 830, top: 150, ...fadeUp(t, .2, .5, 30)}}><Shot src="ant_export_misund" iw={1505} ih={176} w={980} t={t} hl={[{x: 882, y: 33, w: 317, h: 44, at: C('says') + 1.7, d: .4}, {x: 40, y: 90, w: 315, h: 44, at: C('says') + 2.1, d: .4}]} cap="Anthropic's statement · June 12, 2026" capAt={.6}/></div>
      <div style={{...abs(830, 390), display: 'flex', alignItems: 'baseline', gap: 24, opacity: t >= C('eighteen') ? 1 : 0}}><Big v={days} pre="" unit="" s={210}/><T7 s={58} f="SSerif" c={C7.clay}>days</T7></div>
      <div style={{position: 'absolute', left: 830, top: 680, ...fadeUp(t, C('lifts') - .3, .45, 30)}}><Shot src="ant_redeploy_lifted" iw={1568} ih={90} w={980} t={t} hl={[{x: 41, y: 24, w: 1436, h: 42, at: C('lifts') + .4, d: .9}]} cap="anthropic.com · June 30, 2026" capAt={C('lifts')}/></div></>}
  </Cam3></Stage7>; };

// 17. the order, in Anthropic's words, and the two models switched off
const Switchoff = ({t, dur, c}) => { const k1 = 1 - eo5(seg(t, c.off, c.off + .25)), k2 = 1 - eo5(seg(t, c.off + .35, c.off + .6));
  return <Stage7 t={t} light={C7.red} k={.045}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-4, 4]} z={[-200, 30]}>
    <div style={{position: 'absolute', left: 260, top: 60, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_export_p1" iw={1482} ih={362} w={1400} t={t} hl={[{x: 388, y: 35, w: 570, h: 44, at: c.citing + .4, d: .6}, {x: 1205, y: 35, w: 234, h: 44, at: c.exp, d: .3}, {x: 39, y: 89, w: 147, h: 44, at: c.exp + .3, d: .2}, {x: 934, y: 199, w: 271, h: 44, at: c.off - .4, d: .4}, {x: 200, y: 253, w: 440, h: 44, at: c.every, d: .5}]} cap="Anthropic's statement · June 12, 2026" capAt={.5}/></div>
    <div style={{...abs(460, 500)}}><Card w={1000} h={300} hot={k2 < .5 ? hexA(C7.red, .7) : null} style={{padding: '24px 50px'}}>
      <AccessRow t={t} icon="claude" ibg={k1 > .5 ? C7.clay : '#55514a'} ic="#fff" name="Claude Fable 5" sub={k1 > .5 ? 'On' : 'Switched off'} subc={k1 > .5 ? C7.green : C7.red} k={k1}/>
      <AccessRow t={t} icon="claude" ibg={k2 > .5 ? C7.clay : '#55514a'} ic="#fff" name="Claude Mythos 5" sub={k2 > .5 ? 'On' : 'Switched off'} subc={k2 > .5 ? C7.green : C7.red} k={k2} last/></Card></div>
    <div style={{...abs(460, 840), width: 1000, display: 'flex', justifyContent: 'center', ...fadeUp(t, c.every, .35, 14)}}><Chip s={36} c="#fff" bg={C7.red}>For everyone</Chip></div>
  </Cam3></Stage7>; };

// 19. the message: a model on the same list as a chip
const Chips = ({t, dur, c}) => { const on = eo5(seg(t, c.pow + .3, c.pow + .55));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -4]} z={[-140, 100]}><Mid><Card w={1150} h={372} hot={t >= c.chips ? hexA(C7.clay, .7) : null} style={{padding: '34px 50px'}}><Head icon="landmark">U.S. export controls</Head>
    <AccessRow t={t} icon="cpu" name="Advanced chips" sub="Controlled" subc={C7.clay} k={1}/>
    <AccessRow t={t} at={c.pow - .3} icon="claude" ibg={C7.clay} ic="#fff" name="The most powerful AI models" sub={on > .5 ? 'Controlled for 18 days · June 2026' : 'Not on the list'} subc={on > .5 ? C7.clay : C7.dim} k={on} last/></Card></Mid></Cam3></Stage7>; };
const Torun = ({t, dur}) => <AbsoluteFill><Full src="a/photos/P21_3.jpg" t={t} dur={dur} from={1.04} to={1.17} dim={.3}/></AbsoluteFill>;

// 21. $900B of compute: the report, then Anthropic's own announcements
const Compute = ({t, dur, c}) => { const land = c.bn + 1.3; const G = (x, y, at, el) => <div style={{position: 'absolute', left: x, top: y, ...fadeUp(t, at, .4, 30)}}>{el}</div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 30]}>
    {G(110, 70, .2, <Shot src="yahoo_900" iw={1240} ih={290} w={800} t={t} hl={[{x: 845, y: 185, w: 182, h: 64, at: land - .1, d: .4}]} cap="Yahoo Finance · November 2, 2026" capAt={.6}/>)}
    <div style={{...abs(1010, 80)}}><div style={{height: 200}}><Num t={t} at={c.bn - .3} land={land} to={900} s={200}/></div><div style={{marginTop: 8, ...fadeIn(t, land, .4)}}><T7 s={30} c={C7.sub}>of chips and data centers, signed up for</T7></div></div>
    {G(110, 420, c.google - .4, <Shot src="ant_googlebroadcom_head" iw={1568} ih={256} w={820} t={t} hl={[{x: 351, y: 106, w: 177, h: 56, at: c.google, d: .3}, {x: 648, y: 106, w: 255, h: 56, at: c.bc, d: .3}]}/>)}
    {G(990, 420, c.amzn - .2, <Shot src="ant_amazon5gw_head" iw={1568} ih={225} w={820} t={t} hl={[{x: 577, y: 51, w: 212, h: 57, at: c.amzn + .15, d: .3}]}/>)}
    {G(110, 660, c.ms - .25, <Shot src="ant_msnv_head" iw={1568} ih={200} w={820} t={t} hl={[{x: 329, y: 51, w: 273, h: 57, at: c.ms + .1, d: .3}]}/>)}
    {G(990, 660, c.musk - .25, <Shot src="ant_spacex_head" iw={1568} ih={225} w={820} t={t} hl={[{x: 998, y: 115, w: 202, h: 57, at: c.musk + .6, d: .3}]}/>)}
    <div style={{...abs(110, 850), ...fadeIn(t, c.google, .4)}}><T7 s={25} c={C7.dim}>Anthropic's own announcements · anthropic.com</T7></div>
  </Cam3></Stage7>; };
const Contrast = ({t, dur, c}) => { const land = c.m41 + .6; const W = 1620;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-160, 60]}>
    <div style={{...abs(150, 100)}}><T7 s={30} c={C7.sub}>Signed up for</T7><Big v={900} s={220} style={{marginTop: 6}}/></div>
    <div style={{...abs(150, 390), width: W * eo(seg(t, .1, .9)), height: 50, borderRadius: 10, background: C7.clay}}/>
    <div style={{...abs(150, 520), ...fadeUp(t, c.three - .2, .4, 16)}}><T7 s={30} c={C7.sub}>Revenue three years earlier (2023)</T7></div>
    <div style={{...abs(150, 562), height: 220}}><Num t={t} at={c.m41 - .2} land={land} to={41} unit="M" s={220}/></div>
    <div style={{...abs(150, 820), width: 3, height: 50, background: C7.text, opacity: t >= land ? 1 : 0}}/>
    <div style={{...abs(176, 828), ...fadeIn(t, land + .1, .4)}}><T7 s={28} c={C7.dim}>← the same bar, to scale</T7></div>
  </Cam3></Stage7>; };
const Oneplace = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-120, 140]}><Mid><Card w={1100} h={400} hot={t >= c.one ? hexA(C7.clay, .7) : null} style={{padding: '34px 50px'}}><Head icon="circle-dollar-sign">Where the money comes from</Head>
  <AccessRow t={t} icon="handshake" name="Private investors" sub="Series A to Series H" k={1}/>
  <AccessRow t={t} icon="chart-candlestick" name="The public" sub={t >= c.one ? 'The one place left' : 'Not yet'} subc={t >= c.one ? C7.clay : C7.dim} k={0} last/></Card></Mid></Cam3></Stage7>;

export const V7P8 = {v8_letin: Letin, v8_cowork: Cowork, v8_addons: Addons, v8_panic: Panic, v8_saas: Saas, v8_fear: Fear, v8_ads: Ads, v8_rev: Rev, v8_nine: Nine, v8_val: Val, v8_mythos: Mythos, v8_holes: Holes, v8_y27: Y27,
  v8_defenders: Defenders, v8_fable: Fable, v8_june: June, v8_switchoff: Switchoff, v8_chips: Chips, v8_torun: Torun, v8_compute: Compute, v8_contrast: Contrast, v8_oneplace: Oneplace};
