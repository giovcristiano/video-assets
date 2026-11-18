// v7: Part 5 (The Weapon), rebuilt on real captures + Claude Code's own look. Scene keys are prefixed v5_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, UserMsg, Reply, Sys, Avatar, Toast, Mid, Full, Row} from './v7kit.jsx';

const Chip = ({children, c = C7.text, bg = '#3a3833', s = 30, style}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .3}px ${s * .75}px`, whiteSpace: 'nowrap', display: 'inline-flex', ...style}}><T7 s={s} c={c} w={540}>{children}</T7></div>;
// a terminal window, the way Claude Code looks
const Term = ({w, h, children, title = 'claude', fs = 34, style}) => <div style={{width: w, height: h, background: '#0d0d0c', borderRadius: 16, boxShadow: '0 60px 140px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.1)', overflow: 'hidden', ...style}}>
  <div style={{height: 52, background: '#1c1c1a', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>{[0, 1, 2].map(i => <div key={i} style={{width: 14, height: 14, borderRadius: '50%', background: '#5f5b53'}}/>)}<T7 s={22} c={C7.dim} f="JBMono" style={{marginLeft: 16}}>{title}</T7></div>
  <div style={{padding: `${fs * .8}px ${fs * 1.2}px`, fontFamily: 'JBMono', fontSize: fs, lineHeight: 1.62, color: C7.text, letterSpacing: -fs * .01}}>{children}</div></div>;
const Typed = ({t, at, d, text}) => { const n = Math.floor(clamp((t - at) / d) * text.length); return <>{text.slice(0, n)}{t >= at - .2 && n < text.length && <span style={{display: 'inline-block', width: '.55em', height: '1.05em', background: C7.clay, verticalAlign: '-.18em', opacity: Math.floor(t * 2.6) % 2 ? .2 : 1}}/>}</>; };
const Cur = ({t}) => <span style={{display: 'inline-block', width: '.55em', height: '1.05em', background: C7.clay, verticalAlign: '-.18em', opacity: Math.floor(t * 2.6) % 2 ? .2 : 1}}/>;
const Step = ({t, at, done, children, c = C7.text}) => t < at ? null : <div style={{display: 'flex', gap: '.6em', ...fadeIn(t, at, .2)}}><span style={{color: t >= (done ?? at) ? C7.clay : C7.dim}}>●</span><span style={{color: c}}>{children}</span></div>;

// February 2025: the post that introduced it
const CC = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-230, 60]}>
  <div style={{position: 'absolute', left: 210, top: 150, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_c37_head" iw={1568} ih={140} w={1500} t={t} cap="anthropic.com · February 24, 2025" capAt={c.feb + .4}/></div>
  <div style={{position: 'absolute', left: 210, top: 450, ...fadeUp(t, c.prev - 1.6, .5, 40)}}><Shot src="ant_c37_para" iw={1505} ih={339} w={1500} t={t} hl={[{x: 1080, y: 147, w: 275, h: 44, at: c.prev, d: .3}, {x: 40, y: 202, w: 134, h: 44, at: c.prev + .3, d: .2}, {x: 1100, y: 92, w: 360, h: 44, at: c.cc - .7, d: .3}, {x: 40, y: 147, w: 545, h: 44, at: c.cc - .3, d: .5}]}/></div>
</Cam3></Stage7>;
// it lives in a terminal
const TermScene = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 0]} ry={[7, -3]} z={[-300, 120]}><Mid>
  <Term w={1400} h={640}><div><span style={{color: C7.dim}}>~/project $ </span><Typed t={t} at={c.old - .3} d={.6} text="claude"/></div>
    {t > c.old + .7 && <div style={{marginTop: '1em', border: `2px solid ${C7.clay}`, borderRadius: 10, padding: '.5em .9em', display: 'inline-block', ...fadeIn(t, c.old + .7, .25)}}><span style={{color: C7.clay}}>✻</span> Welcome to Claude Code</div>}
    {t > c.old + 1.3 && <div style={{marginTop: '1.1em', ...fadeIn(t, c.old + 1.3, .25)}}><span style={{color: C7.dim}}>&gt; </span><Cur t={t}/></div>}
  </Term></Mid></Cam3></Stage7>;
// you tell it what you want; it reads, writes, runs, fixes
const Loop = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 4]} z={[-240, 110]}><Mid>
  <Term w={1500} h={720} fs={36}><div><span style={{color: C7.dim}}>&gt; </span><Typed t={t} at={c.tell + .2} d={1.5} text="add a dark mode to the settings page"/></div>
    <div style={{marginTop: '1em', display: 'flex', flexDirection: 'column', gap: '.35em'}}>
      <Step t={t} at={c.reads} done={c.reads + .5}>Read the whole project <span style={{color: C7.dim}}>(214 files)</span></Step>
      <Step t={t} at={c.writes} done={c.writes + .4}>Wrote the code <span style={{color: C7.dim}}>(3 files changed)</span></Step>
      <Step t={t} at={c.runs} done={c.runs + .3}>Ran the tests <span style={{color: C7.red}}>(1 failed)</span></Step>
      <Step t={t} at={c.fixes} done={c.fixes + .5}>Fixed its own mistake <span style={{color: C7.green}}>(all passing)</span></Step>
    </div>
    {t > c.fixes + 1.0 && <div style={{marginTop: '1em'}}><span style={{color: C7.dim}}>&gt; </span><Cur t={t}/></div>}
  </Term></Mid></Cam3></Stage7>;
// side project -> full launch in May -> developers pile in
const Launch5 = ({t, dur, c}) => { const k = eo(seg(t, c.may - .5, c.may + .4)); const x0 = 330, x1 = 1590, y = 250; const N = 18;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[4, -4]} z={[-200, 60]}>
    <div style={{...abs(x0, y - 2), width: x1 - x0, height: 4, background: C7.line}}/><div style={{...abs(x0, y - 2), width: (x1 - x0) * k, height: 4, background: C7.clay}}/>
    <div style={{...abs(x0 - 16, y - 16), width: 32, height: 32, borderRadius: '50%', background: C7.clay}}/>
    <div style={{...abs(x0 - 250, y + 40), width: 500, ...fadeIn(t, .2, .4)}}><T7 s={42} f="SSerif" style={{textAlign: 'center'}}>Research preview</T7><T7 s={27} c={C7.sub} style={{textAlign: 'center', marginTop: 8}}>February 2025 · an internal side project</T7></div>
    <div style={{...abs(x1 - 16, y - 16), width: 32, height: 32, borderRadius: '50%', background: k >= 1 ? C7.clay : C7.line}}/>
    <div style={{...abs(x1 - 250, y + 40), width: 500, ...fadeIn(t, c.may, .4)}}><T7 s={42} f="SSerif" style={{textAlign: 'center'}}>Fully launched</T7><T7 s={27} c={C7.sub} style={{textAlign: 'center', marginTop: 8}}>May 2025</T7></div>
    <div style={{...abs(240, 520), width: 1440, display: 'flex', flexWrap: 'wrap', gap: 18}}>{Array.from({length: N}, (_, i) => <div key={i} style={{width: 225, height: 130, background: '#0d0d0c', borderRadius: 10, boxShadow: '0 0 0 1px rgba(255,255,255,.12)', padding: '14px 16px', boxSizing: 'border-box', fontFamily: 'JBMono', fontSize: 20, color: C7.sub, ...fadeUp(t, c.crazy - .3 + i * .07, .25, 14)}}>
      <div><span style={{color: C7.dim}}>$ </span>claude</div><div style={{color: C7.clay, marginTop: 6}}>● {['Read', 'Wrote', 'Ran', 'Fixed'][(i + Math.floor(t * 2 + i * .7)) % 4]}…</div></div>)}</div>
  </Cam3></Stage7>; };
// why coding: a checklist
const Perfect = ({t, dur, c}) => { const Item = ({at, children}) => { const on = t >= at; return <div style={{display: 'flex', gap: '.7em', alignItems: 'baseline', ...fadeUp(t, .4, .3, 12)}}><span style={{color: on ? C7.clay : C7.dim}}>{on ? '☒' : '☐'}</span><span style={{color: on ? C7.text : C7.sub}}>{children}</span></div>; };
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -3]} z={[-220, 100]}><Mid>
    <Term w={1300} h={560} fs={44}><div style={{color: C7.dim}}>Why coding is the perfect job for an AI</div>
      <div style={{marginTop: '.8em', display: 'flex', flexDirection: 'column', gap: '.3em'}}><Item at={c.val}>it's valuable</Item><Item at={c.meas}>it's measurable</Item><Item at={c.pay}>the people doing it will pay</Item></div>
    </Term></Mid></Cam3></Stage7>; };
// $1B run-rate in six months (their post)
const Bn1 = ({t, dur, c}) => { const land = c.bn + 1.1;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 3]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 150, top: 80, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_cc_1b_head" iw={1568} ih={200} w={1080} t={t} cap="anthropic.com · December 3, 2025" capAt={.6}/></div>
    <div style={{position: 'absolute', left: 150, top: 360, ...fadeUp(t, 1.0, .5, 40)}}><Shot src="ant_cc_1b_para" iw={1505} ih={451} crop={305} w={1080} t={t} hl={[{x: 410, y: 202, w: 257, h: 44, at: 2.0, d: .5}, {x: 183, y: 257, w: 154, h: 44, at: c.bn, d: .3}, {x: 385, y: 257, w: 290, h: 44, at: c.bn + .4, d: .4}]}/></div>
    <div style={{...abs(1300, 300)}}><Num t={t} at={c.bn - .1} land={land} to={1} s={300}/><div style={{marginTop: 10, ...fadeIn(t, land, .4)}}><T7 s={34} c={C7.sub}>a year, from Claude Code alone</T7></div></div>
  </Cam3></Stage7>; };
// the valuation goes vertical: two of Anthropic's own headlines, then three bars
const Vertical = ({t, dur, c}) => { const H = 560, B = 880; const bars = [[61.5, c.mar, 'March 2025', 1], [183, c.sep, 'September 2025', 0], [350, c.dec, 'End of 2025', 0]];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -4]} z={[-240, 50]}>
    <div style={{position: 'absolute', left: 110, top: 170, ...fadeUp(t, c.mar - .7, .5, 40)}}><Shot src="ant_series_e_head" iw={1568} ih={200} w={820} t={t} hl={[{x: 402, y: 112, w: 160, h: 58, at: c.mar + .5, d: .4}]} cap="anthropic.com · March 3, 2025" capAt={c.mar}/></div>
    <div style={{position: 'absolute', left: 110, top: 400, ...fadeUp(t, c.sep - .7, .5, 40)}}><Shot src="ant_series_f_head" iw={1568} ih={200} w={820} t={t} hl={[{x: 440, y: 112, w: 150, h: 58, at: c.sep + .5, d: .4}]} cap="anthropic.com · September 2, 2025" capAt={c.sep}/></div>
    <div style={{...abs(110, 650), width: 820, ...fadeUp(t, c.dec - .5, .5, 24)}}><T7 s={30} c={C7.sub}>By year end, new investors were reported to value it at about $350 billion.</T7></div>
    {bars.map(([v, at, lab], i) => { const k = eo(seg(t, at - .1, at + .9)); const h = H * v / 350 * k;
      return <div key={i} style={{...abs(1060 + i * 260, B - H - 110), width: 200, height: H + 110, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', opacity: t >= at - .2 ? 1 : 0}}>
        <div style={{fontFamily: 'Inter', fontWeight: 740, fontSize: 62, letterSpacing: -2, color: C7.text, fontFeatureSettings: '"tnum" 1', whiteSpace: 'nowrap'}}>${v < 100 ? (v * k).toFixed(1) : Math.round(v * k)}<span style={{color: C7.clay}}>B</span></div>
        <div style={{width: 200, height: h, background: i === 2 ? C7.clay : C7.sub, borderRadius: '10px 10px 0 0', marginTop: 14}}/></div>; })}
    {bars.map(([v, at, lab], i) => <div key={lab} style={{...abs(1010 + i * 260, B + 18), width: 300, ...fadeIn(t, at, .4)}}><T7 s={26} c={C7.sub} style={{textAlign: 'center'}}>{lab}</T7></div>)}
    <div style={{...abs(1040, B), width: 760, height: 3, background: C7.line}}/>
  </Cam3></Stage7>; };
// Microsoft and Nvidia: up to $15B (their joint announcement)
const Msnv = ({t, dur, c}) => { const land = c.bn + 1.0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 3]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 150, top: 90, ...fadeUp(t, .1, .5, 40)}}><Shot src="ant_msnv_head" iw={1568} ih={200} w={1100} t={t} cap="anthropic.com · November 18, 2025" capAt={.6}/></div>
    <div style={{position: 'absolute', left: 150, top: 400, ...fadeUp(t, c.tied + 1.2, .5, 40)}}><Shot src="ant_msnv_para" iw={1505} ih={176} w={1100} t={t} hl={[{x: 1393, y: 35, w: 62, h: 44, at: c.bn - .6, d: .2}, {x: 40, y: 90, w: 110, h: 44, at: c.bn - .4, d: .2}, {x: 321, y: 90, w: 156, h: 44, at: c.bn - .1, d: .3}]}/></div>
    <div style={{...abs(150, 620), display: 'flex', gap: 40, ...fadeIn(t, c.tied, .4)}}>
      {[['nvidia', 'NVIDIA', 'up to $10B'], ['microsoft', 'Microsoft', 'up to $5B']].map(([ic, n, v], i) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, background: C7.panel, borderRadius: 16, padding: '20px 30px', boxShadow: '0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, c.tied + i * .25, .3, 14)}}><Mask name={ic} size={54} c={C7.text}/><div><T7 s={34} w={560}>{n}</T7><T7 s={26} c={C7.sub}>{v}</T7></div></div>)}</div>
    <div style={{...abs(1310, 340)}}><Num t={t} at={c.bn - .1} land={land} to={15} s={220}/><div style={{marginTop: 8, ...fadeIn(t, land, .4)}}><T7 s={34} c={C7.sub}>up to, combined</T7></div></div>
  </Cam3></Stage7>; };

// the safety tests
const Scifi = ({t, dur, c}) => { const R = ({at, ok, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 0', borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, at, .3, 12)}}><Mask name={ok ? 'circle-check' : 'triangle-alert'} size={44} c={ok ? C7.sub : C7.red}/><T7 s={38} w={ok ? 480 : 600} c={ok ? C7.sub : C7.text}>{children}</T7></div>;
  return <Stage7 t={t} light={t > c.sf ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-220, 70]}>
    <div style={{position: 'absolute', left: 150, top: 220}}><Win w={720} h={440} title="Anthropic · Safety tests"><div style={{padding: '14px 44px'}}>
      <R at={c.tests - .6} ok>Test passed</R><R at={c.tests - .2} ok>Test passed</R><R at={c.tests + .4} ok>Test passed</R><R at={c.sf - .3}>Unexpected behaviour</R></div></Win></div>
    <div style={{position: 'absolute', left: 960, top: 330, ...fadeUp(t, c.sf, .5, 40)}}><Shot src="ant_misalign_head" iw={1568} ih={188} w={860} t={t} cap="anthropic.com · June 20, 2025" capAt={c.sf + .4}/></div>
  </Cam3></Stage7>; };
// the test, in their own description
const BP = {src: 'ant_blackmail_para', iw: 1505, ih: 409};
const Test1 = ({t, dur, c}) => <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-240, 60]}>
  <div style={{position: 'absolute', left: 210, top: 110, ...fadeUp(t, .1, .5, 40)}}><Shot {...BP} w={1500} t={t} hl={[{x: 730, y: 92, w: 300, h: 44, at: c.mail, d: .4}, {x: 1034, y: 202, w: 416, h: 44, at: c.shut, d: .5}, {x: 40, y: 202, w: 306, h: 44, at: c.affair, d: .4}]} cap="anthropic.com · “Agentic misalignment”, June 2025" capAt={.6}/></div>
  <div style={{...abs(210, 640), width: 1500, display: 'flex', gap: 30}}>
    {[[c.shut, 'triangle-alert', 'This system will be shut down and replaced', 'the test told Claude'], [c.mail + .3, 'mail', 'Emails hinting at an affair', 'planted in the test, all fictional']].map(([at, ic, a, b], i) => <div key={i} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 24, background: C7.panel, borderRadius: 18, padding: '26px 30px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, at, .4, 24)}}>
      <Mask name={ic} size={56} c={C7.clay}/><div><T7 s={34} w={560}>{a}</T7><T7 s={25} c={C7.dim} style={{marginTop: 4}}>{b}</T7></div></div>)}</div>
</Cam3></Stage7>;
const Blackmail = ({t, dur, c}) => { const land = c.pct + .9;
  return <Stage7 t={t} light={C7.red} k={.06}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 70]}>
    <div style={{...abs(210, 120)}}><Num t={t} at={c.pct - .2} land={land} to={84} pre="" unit="%" s={330}/><div style={{marginTop: 6, ...fadeIn(t, land - .2, .4)}}><T7 s={34} c={C7.sub}>of test runs, in one version of the test</T7><T7 s={25} c={C7.dim} style={{marginTop: 8}}>Claude Opus 4 system card, May 2025</T7></div></div>
    <div style={{position: 'absolute', left: 210, top: 640, ...fadeUp(t, c.bm - .6, .5, 40)}}><Shot {...BP} w={1500} t={t} hl={[{x: 550, y: 257, w: 623, h: 44, at: c.bm, d: .7}]}/></div>
  </Cam3></Stage7>; };
// a made-up scenario, published anyway: the real chart from the follow-up study
const Publish = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-230, 60]}>
  <div style={{...abs(170, 150), ...fadeUp(t, c.made - .3, .4, 16)}}><Chip s={38}>a fictional scenario, built to corner the model</Chip></div>
  <div style={{position: 'absolute', left: 170, top: 300, ...fadeUp(t, c.pub - 1.2, .6, 50)}}><Shot src="ant_blackmail_chart" iw={1505} ih={587} w={1180} t={t} cap="Published by Anthropic, June 2025: the same test on other companies' models" capAt={c.pub}/></div>
  <div style={{...abs(1420, 420), width: 380, ...fadeUp(t, c.pub, .5, 20)}}><Mask name="circle-check" size={70} c={C7.clay}/><T7 s={46} f="SSerif" lh={1.2} style={{marginTop: 18}}>Published in full</T7></div>
</Cam3></Stage7>;

// Project Vend: the real photo, the real findings
const Shop = ({t, dur, c, fail}) => { const C = k => c[k] ?? 99;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={fail ? [-2, -5] : [6, -2]} z={fail ? [-60, 60] : [-240, -60]}>
    <div style={{position: 'absolute', left: 1230, top: 80, ...(fail ? {} : fadeUp(t, C('shop') - .5, .6, 50))}}><Photo src="a/shots/ant_vend_photo.png" w={560} h={640} t={fail ? t + 8 : t} dur={18} from={1.02} to={1.12} pos="50% 40%" cap="The shop in Anthropic's office (Anthropic's photo)" capAt={fail ? -1 : C('shop')}/></div>
    {!fail && <><div style={{position: 'absolute', left: 120, top: 110, ...fadeUp(t, .2, .5, 40)}}><Shot src="ant_vend_head" iw={1568} ih={188} w={1020} t={t} cap="anthropic.com · June 27, 2025" capAt={.8}/></div>
      <div style={{position: 'absolute', left: 120, top: 400, ...fadeUp(t, C('biz') - 1.4, .5, 40)}}><Shot src="ant_vend_arch" iw={1456} ih={755} w={1020} t={t}/></div></>}
    {fail && <>
      <div style={{position: 'absolute', left: 120, top: 100, ...fadeUp(t, C('loss') - .5, .45, 40)}}><Shot src="ant_vend_loss" iw={1505} ih={238} w={1020} t={t} hl={[{x: 95, y: 38, w: 278, h: 44, at: C('loss'), d: .3}, {x: 521, y: 145, w: 471, h: 44, at: C('loss') + .5, d: .4}]}/></div>
      <div style={{position: 'absolute', left: 120, top: 320, ...fadeUp(t, C('disc') - .5, .45, 40)}}><Shot src="ant_vend_discount" iw={1505} ih={295} w={1020} t={t} hl={[{x: 95, y: 38, w: 518, h: 44, at: C('disc'), d: .4}]}/></div>
      <div style={{position: 'absolute', left: 120, top: 580, ...fadeUp(t, C('cubes') - .6, .45, 40)}}><Shot src="ant_vend_cube" iw={1505} ih={285} crop={250} w={1020} t={t} hl={[{x: 840, y: 147, w: 253, h: 44, at: C('cubes') - .1, d: .3}, {x: 1100, y: 147, w: 356, h: 44, at: C('cubes') + .2, d: .3}, {x: 95, y: 202, w: 82, h: 44, at: C('cubes') + .5, d: .2}]} cap="anthropic.com · “Project Vend”, June 2025" capAt={C('cubes')}/></div></>}
  </Cam3></Stage7>; };

// the warning: half of entry-level office jobs, within one to five years
const Jobs = ({t, dur, c}) => { const yr = eo(seg(t, c.years, c.years + 2.2)); const gone = i => i % 2 === 1 ? eo(seg(t, c.half + (i >> 1) * .14, c.half + (i >> 1) * .14 + .5)) : 0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-220, 60]}>
    <div style={{...abs(190, 110), display: 'flex', alignItems: 'center', gap: 34, ...fadeUp(t, c.warn - .8, .5, 24)}}><Avatar src="a/photos/P01_1.jpg" size={170} pos="46% 24%"/>
      <div><T7 s={56} f="SSerif" w={500} lh={1.1}>Dario Amodei</T7><T7 s={30} c={C7.sub} style={{marginTop: 8}}>CEO of Anthropic</T7></div></div>
    <div style={{position: 'absolute', left: 1000, top: 70, ...fadeUp(t, c.warn - .2, .5, 40)}}><Shot src="axios_bloodbath" iw={1568} ih={429} w={740} t={t} hl={[{x: 920, y: 205, w: 500, h: 95, at: c.warn + .6, d: .4}, {x: 32, y: 310, w: 425, h: 95, at: c.warn + 1.0, d: .4}]}/></div>
    <div style={{...abs(190, 400), width: 1540, ...fadeIn(t, c.years - .4, .4)}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>{['now', '1 year', '2', '3', '4', '5 years'].map((x, i) => <T7 key={x} s={30} c={i >= 1 && yr > (i - 1) / 4 - .01 ? C7.text : C7.dim} w={i >= 1 ? 560 : 450}>{x}</T7>)}</div>
      <div style={{marginTop: 16, height: 12, borderRadius: 6, background: '#3a3833', position: 'relative', overflow: 'hidden'}}><div style={{position: 'absolute', left: '20%', width: `${80 * yr}%`, height: '100%', background: C7.clay}}/></div></div>
    <div style={{...abs(190, 640), width: 1540}}>
      <div style={fadeIn(t, c.half - 1.4, .4)}><T7 s={30} c={C7.sub}>Entry-level office jobs</T7></div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>{Array.from({length: 10}, (_, i) => <div key={i} style={{opacity: lerp(1, .16, gone(i)), transform: `translateY(${gone(i) * 18}px)`, ...((t < c.half - 1.4) ? {opacity: 0} : {})}}><Mask name="briefcase" size={104} c={gone(i) > .5 ? C7.red : C7.text}/></div>)}</div>
    </div>
  </Cam3></Stage7>; };
const Irony = ({t, dur, c}) => <AbsoluteFill><Full src="a/photos/P01_5.jpg" t={t} dur={dur} from={1.03} to={1.12} pos="60% 35%" dim={.3}/>
  <div style={{...abs(110, 850)}}><Lower t={t} at={.5} name="Dario Amodei" role="CEO of Anthropic"/></div></AbsoluteFill>;

// 2025: twelve-fold
const Rev25 = ({t, dur, c}) => { const W = 1240; const k = eo(seg(t, c.twelve - .3, c.bn + .9)); const land = c.bn + .9;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-220, 60]}>
    <div style={{...abs(250, 110), ...fadeIn(t, .2, .4)}}><T7 s={30} c={C7.dim}>Anthropic's revenue, as reported</T7></div>
    <div style={{...abs(250, 200), ...fadeIn(t, .4, .4)}}><T7 s={34} c={C7.sub}>2024</T7><div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 10}}><div style={{width: W / 12, height: 54, borderRadius: 10, background: C7.sub}}/><T7 s={70} w={740} ls={-3} lh={1}>$386<span style={{color: C7.clay}}>M</span></T7></div></div>
    <div style={{...abs(250, 420), ...fadeIn(t, 1.2, .4)}}><T7 s={34} c={C7.sub}>2025</T7><div style={{marginTop: 12, width: lerp(W / 12, W, k), height: 54, borderRadius: 10, background: C7.clay}}/>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 40, marginTop: 20, height: 250}}><Num t={t} at={c.bn - .2} land={land} from={.4} to={4.6} dec={1} s={250}/><div style={fadeUp(t, c.twelve, .4, 16)}><Chip s={52} c="#fff" bg={C7.clay}>12x in one year</Chip></div></div></div>
  </Cam3></Stage7>; };
// a bill
const Bill = ({t, dur, c}) => { const up = eo5(seg(t, c.bill - .9, c.bill - .1));
  return <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[8, 2]} ry={[-6, 4]} z={[-240, 120]}><Mid>
    <div style={{width: 760, background: '#f4f2ea', borderRadius: 14, padding: '50px 56px 60px', boxShadow: '0 60px 140px rgba(0,0,0,.75)', opacity: up, transform: `translateY(${(1 - up) * 260}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Mask name="receipt-text" size={54} c="#141413"/><T7 s={46} f="SSerif" c="#141413" w={560}>The bill</T7></div>
      {[.9, .7, .8, .6].map((w, i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', marginTop: 34}}><div style={{width: 300 * w, height: 18, borderRadius: 9, background: '#c9c5b8'}}/><div style={{width: 110, height: 18, borderRadius: 9, background: '#c9c5b8'}}/></div>)}
      <div style={{marginTop: 40, borderTop: '2px dashed #8d8a80', paddingTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T7 s={34} c="#141413" w={600}>Total</T7><div style={{width: 190, height: 30, borderRadius: 8, background: C7.clay}}/></div>
    </div></Mid></Cam3></Stage7>; };

export const V7P5 = {v5_cc: CC, v5_term: TermScene, v5_loop: Loop, v5_launch: Launch5, v5_perfect: Perfect, v5_bn1: Bn1, v5_vertical: Vertical, v5_msnv: Msnv, v5_scifi: Scifi, v5_test1: Test1, v5_blackmail: Blackmail, v5_publish: Publish,
  v5_shop: Shop, v5_jobs: Jobs, v5_irony: Irony, v5_rev25: Rev25, v5_bill: Bill};
