import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, Node, Line, Balance, Say, A, Bars, Calendar, Chat, Term, Dots, Stamp} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 8: The Explosion
const LetIn = ({t, dur, c}) => { const n = Math.round(24 * eo(seg(t, c.letin - .3, c.letin + 1.6)));
  return <Stage t={t} tint={K.clayD} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <div style={{...abs(957, 140), width: 6, height: 800, background: '#3a322b'}}/>
      <P x={480} y={170} c><Tag t={t} at={.2} c={K.blue} s={34}>WASHINGTON</Tag></P>
      <P x={480} y={480} c fx={pop(t, .3, .3)}><GIcon name="landmark" size={260} c={K.blue} g={.6}/></P>
      <P x={480} y={480} c fx={pop(t, c.shut, .2, 1.8)}><GIcon name="ban" size={380} c={K.red} g={.7}/></P>
      <P x={480} y={800} c fx={pop(t, c.shut, .3)}><Tx s={60} w={900}>shutting it <A c={K.red}>out</A></Tx></P>
      <P x={1440} y={170} c><Tag t={t} at={c.letin - .6} c={K.clay} s={34}>THE REST OF THE ECONOMY</Tag></P>
      <P x={1440} y={480} c><div style={{opacity: seg(t, c.letin - .6, c.letin - .2)}}><Dots n={24} cols={6} on={n} s={84} gap={26} icon="building-2" c={K.clay}/></div></P>
      <P x={1440} y={800} c fx={pop(t, c.letin, .3)}><Tx s={60} w={900}>letting it <A>in</A></Tx></P>
    </Cam></Stage>; };

const Cowork = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.14}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.cw]} amp={22}>
    <P x={960} y={110} c><Tag t={t} at={c.jan} c={K.ivory} s={38}>JANUARY 2026</Tag></P>
    <P x={960} y={260} c fx={pop(t, c.cw, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 26}}><Mask name="claude" size={100} c={K.clay}/><Tx s={120} w={600} font="Fraunces">Claude Cowork</Tx></div></P>
    <P x={470} y={640} c fx={pop(t, c.code - .2, .35)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
      <Term t={t} at={c.code - .2} w={620} h={330} title="claude code" lines={[{at: c.code, w: 60}, {at: c.code + .2, p: '✻', w: 80}, {at: c.code + .4, p: '✻', w: 46}, {at: c.code + .6, p: '✻', w: 68, bc: K.green}]}/>
      <Tx s={30} w={700} ls={4} c={K.grey}>WHAT IT DOES FOR PROGRAMMERS</Tx></div></P>
    <Line x1={810} y1={600} x2={1090} y2={600} k={eo(seg(t, c.every - .5, c.every))} c={K.clay} w={5}/>
    <P x={1110} y={600} c fx={pop(t, c.every - .1, .2)}><Mask name="chevron-right" size={80} c={K.clay}/></P>
    <P x={1470} y={640} c fx={pop(t, c.every, .35)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
      <div style={{width: 620, height: 330, borderRadius: 16, border: `2px solid ${hexA(K.clay, .7)}`, background: '#14100e', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', alignItems: 'center', justifyItems: 'center', padding: 30, boxShadow: `0 0 60px ${hexA(K.clay, .3)}`}}>
        {['file-text', 'mail', 'calendar', 'chart-pie', 'presentation', 'calculator', 'folder-lock', 'messages-square'].map((ic, i) => <div key={i} style={{opacity: seg(t, c.every + .2 + i * .08, c.every + .4 + i * .08)}}><Mask name={ic} size={84} c={K.ivory}/></div>)}</div>
      <Tx s={30} w={700} ls={4} c={K.clay}>FOR EVERYONE WITH A DESK JOB</Tx></div></P>
  </Cam><Flash t={t} at={c.cw} color={K.clay} max={.25}/></Stage>;

const Addons = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={170} c><Tag t={t} at={c.weeks} c={K.grey} s={36}>WEEKS LATER · ADD-ONS FOR</Tag></P>
    {[['scale', 'LEGAL', c.legal], ['chart-line', 'FINANCE', c.fin], ['handshake', 'SALES', c.sales], ['megaphone', 'MARKETING', c.mkt]].map(([ic, lb, at], i) => <P key={i} x={300 + i * 440} y={540} c fx={pop(t, at, .3)}>
      <div style={{width: 380, height: 400, borderRadius: 24, border: `2.5px solid ${hexA(K.clay, .7)}`, background: '#14100e', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, boxShadow: `0 0 50px ${hexA(K.clay, .25)}`}}>
        <GIcon name={ic} size={170} c={K.clay} g={.7}/><Tx s={52} w={900}>{lb}</Tx></div></P>)}
  </Cam></Stage>;

const Panic = ({t, dur, c}) => { const land = c.bn + 1.3; const k = eo(seg(t, c.day - .2, land)); const pts = Array.from({length: 40}, (_, i) => { const x = i / 39; const y = x < .35 ? .2 + Math.sin(i * 1.7) * .03 : .2 + (x - .35) * 1.15 + Math.sin(i * 2.3) * .025; return [x * 1920, 250 + y * 700]; });
  const vis = pts.filter((_, i) => i / 39 <= .35 + .65 * k);
  return <AbsoluteFill><Bg t={t} dur={dur} vid="V04_pexels_1" b={.4} sat={.4} wash={K.red} washA={.5}/>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: .8}}><polyline points={vis.map(p => p.join(',')).join(' ')} fill="none" stroke={K.red} strokeWidth={8} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 16px ${K.red})`}}/></svg>
    <Say t={t} at={c.panic} y={170} s={120} glow={K.red}>Wall Street <A c={K.red}>panics</A></Say>
    <P x={960} y={330} c><Tag t={t} at={c.day} c={K.ivory} s={36}>SOFTWARE STOCKS · IN A SINGLE DAY</Tag></P>
    <Center style={{paddingTop: 200}}><Money t={t} at={c.bn - .2} land={land} to={285} unit="BILLION" s={300} c={K.red} g={K.red} pre="−$"/></Center>
    <Flash t={t} at={land} color={K.red} max={.4}/></AbsoluteFill>; };

const Saas = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.08} hits={[c.saas]} amp={28}>
    <P x={960} y={260} c><Tag t={t} at={c.name} c={K.grey} s={36}>ONE STRATEGIST GIVES IT A NAME</Tag></P>
    <Say t={t} at={c.saas} y={540} s={200} c={K.red} glow={K.red} d={.25}>SaaSpocalypse</Say>
  </Cam><Flash t={t} at={c.saas} color={K.red} max={.45}/></Stage>;

const Fear8 = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={pop(t, c.if_, .3)}><Tx s={84} w={600}>if an AI can do <A>the work</A></Tx></div>
  <div style={{marginTop: 50, ...pop(t, c.who, .25, 1.4)}}><Tx s={120} w={900}>who needs <A c={K.red}>the software?</A></Tx></div></Center></AbsoluteFill>;

const SuperBowl = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_audience_pexels_1" b={.4} sat={.5} wash={K.clayD} washA={.3}/>
  <P x={960} y={130} c fx={pop(t, c.sb, .3)}><Chip c={K.ivory} s={44} icon="tv" style={{background: 'rgba(6,4,3,.75)'}}>THAT SAME WEEK · SUPER BOWL ADS</Chip></P>
  <P x={960} y={300} c><Tag t={t} at={c.noads - .8} c={K.grey} s={34}>BUILT AROUND ONE PROMISE</Tag></P>
  <Say t={t} at={c.noads} y={470} s={150} glow={K.clayD}><A>no ads</A> inside Claude</Say>
  <P x={960} y={800} c fx={pop(t, c.shot, .35)}><div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '26px 44px', borderRadius: 18, background: 'rgba(6,4,3,.82)', border: `2px solid ${hexA(K.teal, .7)}`}}>
    <Mask name="openai" size={84} c={K.teal}/><div><Tx s={28} w={700} ls={4} c={K.teal}>A SHOT AT OPENAI</Tx><div style={{marginTop: 8, opacity: seg(t, c.ads - .3, c.ads)}}><Tx s={46} w={900}>which had just announced ads in ChatGPT</Tx></div></div></div></P>
  <Flash t={t} at={c.noads} color={K.clay} max={.3}/></AbsoluteFill>;

const Rev26 = ({t, dur, c}) => { const lk = 1 - seg(t, c.e25 - .4, c.e25 - .1);
  return <Stage t={t} tint={K.green} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.oct + .9]} amp={28}>
      {lk > 0 && <Say t={t} at={c.look} y={540} s={120}><span style={{opacity: lk}}>now look at <A c={K.green}>these numbers</A></span></Say>}
      <P x={960} y={90} c><Tag t={t} at={c.e25} c={K.grey} s={32}>ANTHROPIC · REVENUE PACE, PER YEAR</Tag></P>
      <Bars t={t} base={930} maxH={640} w={200} gap={100} max={81} items={[{label: 'END 2025', v: 9, at: c.e25 + .3, tat: c.nine, c: K.green, text: '$9B'}, {label: 'FEB', v: 14, at: c.feb - .3, c: K.green, text: '$14B'}, {label: 'APR', v: 30, at: c.apr - .3, c: K.green, text: '$30B'}, {label: 'MAY', v: 47, at: c.may - .3, c: K.green, text: '$47B'}, {label: 'OCT', v: 81, at: c.oct - .1, c: K.green, text: '$81B'}]}/>
    </Cam><Flash t={t} at={c.oct + .9} color={K.green} max={.4}/></Stage>; };

const Nine = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.nine + .15]} amp={28}>
    <P x={960} y={380} c fx={pop(t, c.nine, .25, 1.6)}><Tx s={420} w={900} glow={K.green}>9<A c={K.green}>×</A></Tx></P>
    <P x={960} y={660} c fx={pop(t, c.ten, .3)}><Tx s={80} w={900} ls={8}>IN TEN MONTHS</Tx></P>
    <P x={960} y={880} c><Tag t={t} at={c.almost} c={K.grey} s={26}>ALMOST NOTHING IN BUSINESS HISTORY HAS GROWN THIS FAST AT THIS SCALE</Tag></P>
  </Cam><Flash t={t} at={c.nine + .15} color={K.green} max={.35}/></Stage>;

const Val26 = ({t, dur, c}) => { const two = t >= c.mayl; const cnt = t >= c.may;
  return <Stage t={t} tint={K.clayD} k={.16}>
    <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.feb + 1.0, c.may + 1.2]} amp={28}>
      <P x={960} y={150} c><Tag t={t} at={c.follows} c={K.grey} s={36}>THE VALUATION FOLLOWS</Tag></P>
      <P x={960} y={300} c fx={pop(t, two ? c.mayl : c.febl, .25)}><Tx s={64} w={900} ls={14} c={K.clay}>{two ? 'MAY 2026' : 'FEBRUARY 2026'}</Tx></P>
      <Center style={{paddingTop: 110}}><Money t={t} at={cnt ? c.may : c.feb} land={cnt ? c.may + 1.2 : c.feb + 1.0} from={cnt ? 380 : 0} to={cnt ? 965 : 380} unit="BILLION" s={330} c={K.clay} g={K.clayD}/></Center>
    </Cam><Flash t={t} at={c.feb + 1.0} color={K.clay} max={.25}/><Flash t={t} at={c.may + 1.2} color={K.clay} max={.45}/></Stage>; };

const Mythos = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.15}>
  <Cam t={t} dur={dur} from={1} to={1.08} hits={[c.myth, c.risky]} amp={26}>
    <P x={960} y={180} c><Tag t={t} at={c.apr} c={K.ivory} s={38}>APRIL 2026 · A NEW MODEL</Tag></P>
    <Say t={t} at={c.myth} y={460} s={260} w={600} font="Fraunces" glow={K.red} d={.35}>Mythos</Say>
    <P x={960} y={720} c fx={pop(t, c.risky, .25, 1.6)}><Tx s={96} w={900}>too <A c={K.red}>risky</A> to release</Tx></P>
    <P x={960} y={900} c fx={pop(t, c.risky + .6, .3)}><Chip c={K.red} s={40} icon="lock">NOT AVAILABLE TO THE PUBLIC</Chip></P>
  </Cam><Flash t={t} at={c.myth} color={K.red} max={.35}/></Stage>;

const Holes = ({t, dur, c}) => { const n = Math.round(160 * eo(seg(t, c.thou - .2, c.thou + 2.4)));
  return <Stage t={t} tint={K.red} k={.14}>
    <Cam t={t} dur={dur} from={1.04} to={1}>
      <P x={960} y={470} c><div style={{opacity: .55 * seg(t, .1, .5)}}><Dots n={160} cols={20} on={n} s={58} gap={22} icon="bug" c={K.red}/></div></P>
      <P x={960} y={120} c><Tag t={t} at={c.test} c={K.ivory} s={36}>IN TESTING</Tag></P>
      <Say t={t} at={c.thou} y={400} s={150} glow={K.red}><A c={K.red}>thousands</A> of unknown</Say>
      <Say t={t} at={c.thou + .3} y={570} s={110}>security holes</Say>
      <P x={960} y={900} c><div style={{display: 'flex', gap: 44, whiteSpace: 'nowrap'}}>
        <div style={pop(t, c.os, .3)}><Chip c={K.ivory} s={30} icon="laptop" style={{background: 'rgba(6,4,3,.85)'}}>EVERY MAJOR OPERATING SYSTEM</Chip></div>
        <div style={pop(t, c.br, .3)}><Chip c={K.ivory} s={30} icon="globe" style={{background: 'rgba(6,4,3,.85)'}}>EVERY MAJOR WEB BROWSER</Chip></div></div></P>
    </Cam><Flash t={t} at={c.thou} color={K.red} max={.3}/></Stage>; };

const Y27 = ({t, dur, c}) => { const land = c.y + 1.1;
  return <Stage t={t} tint={AMB} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.07} hits={[land]} amp={24}>
      <P x={960} y={190} c fx={pop(t, c.one, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mask name="bug" size={70} c={AMB}/><Tx s={46} w={800} ls={6}>ONE OF THEM HAD SAT UNNOTICED FOR</Tx></div></P>
      <Center style={{paddingTop: 60}}><Money t={t} at={c.y - .3} land={land} to={27} pre="" unit="YEARS" s={420} c={AMB} g={AMB}/></Center>
    </Cam><Flash t={t} at={land} color={AMB} max={.35}/></Stage>; };

const LOGOS = [['apple', 'Apple'], ['google', 'Google'], ['microsoft', 'Microsoft'], ['amazon', 'Amazon']];
const Defenders = ({t, dur, c}) => { const sw = seg(t, c.instead - .4, c.instead); const at = [c.apple, c.google, c.ms, c.amzn];
  return <Stage t={t} tint={sw > .5 ? K.blue : K.red} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.brk]} amp={22}>
      <div style={{opacity: 1 - sw}}>
        <P x={960} y={230} c><Tag t={t} at={c.wrong} c={K.red} s={38}>IN THE WRONG HANDS</Tag></P>
        <P x={960} y={470} c fx={pop(t, c.brk - .3, .3)}><GIcon name="lock-open" size={250} c={K.red} g={.8}/></P>
        <Say t={t} at={c.brk} y={760} s={84}>it could break into <A c={K.red}>almost anything</A></Say></div>
      <div style={{opacity: sw}}>
        <P x={960} y={130} c><Tag t={t} at={c.instead} c={K.grey} s={34}>SO INSTEAD OF SELLING IT</Tag></P>
        <P x={960} y={540} c fx={pop(t, c.instead, .3)}><div style={{position: 'relative', opacity: 1 - seg(t, c.def_ - 1.9, c.def_ - 1.5)}}><GIcon name="circle-dollar-sign" size={260} c={K.grey} g={.4}/>
          <div style={{position: 'absolute', left: -30, top: 122, width: 320 * eo5(seg(t, c.instead + .5, c.instead + .9)), height: 14, background: K.red, transform: 'rotate(-28deg)', transformOrigin: '160px 7px', boxShadow: `0 0 20px ${K.red}`}}/></div></P>
        <P x={960} y={300} c fx={pop(t, c.def_ - 1.5, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 28}}><GIcon name="shield-check" size={130} c={K.blue} g={.7}/><Tx s={80} w={900}>a small group of <A c={K.blue}>defenders</A></Tx></div></P>
        {LOGOS.map(([ic, nm], i) => <P key={i} x={330 + i * 420} y={590} c fx={pop(t, at[i], .3)}><div style={{width: 340, height: 290, borderRadius: 22, border: `2px solid ${hexA(K.blue, .6)}`, background: '#0e1218', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26}}>
          <Mask name={ic} size={120} c={K.ivory}/><Tx s={42} w={800}>{nm}</Tx></div></P>)}
        <P x={960} y={900} c fx={pop(t, c.patch, .3)}><Chip c={K.green} s={44} icon="bug-off">TO PATCH THE HOLES FIRST</Chip></P></div>
    </Cam><Flash t={t} at={c.brk} color={K.red} max={.3}/></Stage>; };

const ModelCard = ({name, sub, on = 1, col = K.clay}) => <div style={{width: 700, height: 420, borderRadius: 26, border: `2.5px solid ${on > .5 ? hexA(col, .8) : '#3a322b'}`, background: on > .5 ? '#17100c' : '#0c0b0a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, boxShadow: on > .5 ? `0 0 80px ${hexA(col, .35)}` : 'none', filter: `grayscale(${1 - on}) brightness(${lerp(.4, 1, on)})`}}>
  <Mask name="claude" size={110} c={col}/><Tx s={92} w={600} font="Fraunces">{name}</Tx><Tx s={28} w={700} ls={6} c={K.grey}>{sub}</Tx></div>;

const Fable = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.fable, c.myth]} amp={22}>
    <P x={960} y={150} c><Tag t={t} at={c.jun} c={K.ivory} s={38}>JUNE 2026 · ITS MOST POWERFUL MODELS YET</Tag></P>
    <P x={540} y={560} c fx={pop(t, c.fable, .3)}><ModelCard name="Fable 5" sub="CLAUDE"/></P>
    <P x={1380} y={560} c fx={pop(t, c.myth, .3)}><ModelCard name="Mythos 5" sub="CLAUDE"/></P>
  </Cam><Flash t={t} at={c.fable} color={K.clay} max={.25}/><Flash t={t} at={c.myth} color={K.clay} max={.3}/></Stage>;

const Order8 = ({t, dur, c}) => <Stage t={t} tint={K.blue} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.order + .3]} amp={24}>
    <P x={500} y={230} c><Tag t={t} at={c.three} c={K.ivory} s={38}>THREE DAYS LATER</Tag></P>
    <P x={500} y={500} c fx={pop(t, c.time, .25, 1.5)}><Tx s={230} w={900} glow={K.blue}>5:21 <span style={{fontSize: '.4em'}}>PM</span></Tx></P>
    <P x={500} y={700} c><Tag t={t} at={c.time + .6} c={K.grey} s={30}>JUNE 12, 2026</Tag></P>
    <P x={1380} y={540} c style={{perspective: 1800}}><Paper t={t} inAt={c.order - .3} w={820} h={600} title="U.S. GOVERNMENT" date="JUNE 12, 2026" name="Export-control order" rows={[90, 84, 76, 88]} stamp="RECEIVED" stampAt={c.order + .3} sc={K.blue} rot={3}/></P>
  </Cam><Flash t={t} at={c.order + .3} color={K.blue} max={.3}/></Stage>;

const SwitchOff = ({t, dur, c}) => { const on = 1 - eo(seg(t, c.off, c.off + .5));
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('switch_23')} b={lerp(.5, .28, 1 - on)} sat={.7} wash={K.blue} washA={.2}/>
    <P x={960} y={120} c fx={pop(t, c.citing, .3)}><Chip c={K.blue} s={40} icon="landmark" style={{background: 'rgba(6,4,3,.8)'}}>CITING NATIONAL SECURITY</Chip></P>
    <P x={960} y={260} c fx={pop(t, c.exp, .3)}><Tx s={80} w={900}>restricted under <A c={K.blue}>export controls</A></Tx></P>
    <P x={640} y={580} c><div style={{transform: 'scale(.62)', opacity: seg(t, c.exp + .4, c.exp + .8)}}><ModelCard name="Fable 5" sub="CLAUDE" on={on}/></div></P>
    <P x={1280} y={580} c><div style={{transform: 'scale(.62)', opacity: seg(t, c.exp + .5, c.exp + .9)}}><ModelCard name="Mythos 5" sub="CLAUDE" on={on}/></div></P>
    <P x={960} y={580} c fx={pop(t, c.off, .2, 1.8)}><GIcon name="power-off" size={170} c={K.red} g={.8}/></P>
    <Say t={t} at={c.every} y={900} s={150} c={K.red} glow={K.red} d={.25}>for everyone</Say>
    <Flash t={t} at={c.off} color="#000" max={.6}/></AbsoluteFill>; };

const Lifted = ({t, dur, c}) => { const span = c.lifts - c.eighteen; const marks = [{d: 12, at: .3, c: K.red}, ...Array.from({length: 17}, (_, i) => ({d: 13 + i, at: c.eighteen + (i / 17) * Math.max(.6, span - .3), c: AMB})), {d: 30, at: c.lifts, c: K.green}];
  return <Stage t={t} tint={t > c.lifts ? K.green : AMB} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.lifts]} amp={22}>
      <Calendar t={t} at={.1} month="JUNE 2026" days={30} first={1} marks={marks} x={560} y={600} cell={100}/>
      <P x={1410} y={280} c fx={pop(t, c.says, .3)}><div style={{width: 800, padding: '28px 36px', borderRadius: 18, border: `2px solid ${hexA(K.clay, .7)}`, background: '#14100e'}}><Tx s={26} w={700} ls={4} c={K.clay}>ANTHROPIC SAYS IT BELIEVES IT WAS</Tx><Tx s={62} w={900} style={{marginTop: 10}}>a misunderstanding</Tx></div></P>
      <P x={1410} y={570} c fx={pop(t, c.eighteen, .25, 1.5)}><Tx s={170} w={900} glow={AMB}>18 <span style={{fontSize: '.45em', color: AMB}}>DAYS</span></Tx></P>
      <P x={1410} y={800} c rot={-4} fx={pop(t, c.lifts, .14, 2.6)}><Stamp c={K.green} s={90} rot={0}>ORDER LIFTED</Stamp></P>
    </Cam><Flash t={t} at={c.lifts} color={K.green} max={.3}/></Stage>; };

const LikeChips = ({t, dur, c}) => <Stage t={t} tint={K.blue} k={.14}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.chips]} amp={22}>
    <P x={960} y={150} c><Tag t={t} at={c.msg} c={K.grey} s={36}>THE MESSAGE IS HARD TO MISS</Tag></P>
    <P x={520} y={500} c fx={pop(t, c.pow, .3)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}><GIcon name="brain-circuit" size={260} c={K.clay} g={.8}/><Tx s={50} w={900}>AI MODELS</Tx></div></P>
    <P x={960} y={470} c fx={pop(t, c.chips - .4, .25)}><Tx s={200} w={900} c={K.blue} glow={K.blue}>=</Tx></P>
    <P x={1400} y={500} c fx={pop(t, c.chips, .3)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}><GIcon name="cpu" size={260} c={K.blue} g={.8}/><Tx s={50} w={900}>ADVANCED CHIPS</Tx></div></P>
    <P x={960} y={880} c fx={pop(t, c.chips + .4, .3)}><Chip c={K.blue} s={38} icon="landmark">POWERFUL ENOUGH FOR A GOVERNMENT TO CONTROL</Chip></P>
  </Cam><Flash t={t} at={c.chips} color={K.blue} max={.3}/></Stage>;

const ToRun = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V02_pexels_2" b={.6} sat={.7} wash={K.clayD} washA={.25}/>
  <Say t={t} at={c.run} y={540} s={140} glow={K.clayD}>somewhere <A>to run</A></Say></AbsoluteFill>;

const SUP = [['google', 'Google', K.ivory], ['amazon', 'Amazon', K.ivory], ['microsoft', 'Microsoft', K.ivory], ['si-broadcom', 'Broadcom', K.ivory], ['si-spacex', 'Elon Musk', AMB]];
const Compute = ({t, dur, c}) => { const land = c.bn + 1.3; const at = [c.google, c.amzn, c.ms, c.bc, c.musk];
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('servers_23')} b={.4} sat={.7}/>
    <P x={960} y={110} c><Tag t={t} at={.2} c={K.ivory} s={34}>CHIPS AND DATA CENTERS · SIGNED UP FOR</Tag></P>
    <Center style={{paddingBottom: 250}}><Money t={t} at={c.bn - .3} land={land} to={900} unit="BILLION" s={300} c={K.red} g={K.red} pre="~$"/></Center>
    {SUP.map(([ic, nm, col], i) => <P key={i} x={240 + i * 360} y={780} c fx={pop(t, at[i], i === 4 ? .25 : .3, i === 4 ? 1.7 : 1.3)}><div style={{width: 310, height: 250, borderRadius: 20, border: `2px solid ${i === 4 ? AMB : '#5a5048'}`, background: 'rgba(10,8,7,.88)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, boxShadow: i === 4 ? `0 0 50px ${hexA(AMB, .4)}` : 'none'}}>
      <Mask name={ic} size={104} c={col}/><Tx s={38} w={800} c={col}>{nm}</Tx></div></P>)}
    <Flash t={t} at={land} color={K.red} max={.35}/><Flash t={t} at={c.musk} color={AMB} max={.25}/></AbsoluteFill>; };

const Contrast = ({t, dur, c}) => { const k = eo(seg(t, c.nine, c.nine + 1.0));
  return <Stage t={t} tint={K.red} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.m41]} amp={22}>
      <div style={{...abs(360, 930 - 700 * k), width: 420, height: 700 * k, background: `linear-gradient(180deg, ${K.red}, ${hexA(K.red, .3)})`, borderRadius: '10px 10px 0 0', boxShadow: `0 0 60px ${hexA(K.red, .5)}`}}/>
      <P x={570} y={150} c fx={pop(t, c.nine + .6, .3)}><Tx s={110} w={900} c={K.red} glow={K.red}>$900B</Tx></P>
      <P x={570} y={985} c><Tag t={t} at={c.nine} c={K.ivory} s={30}>THE COMPUTE BILL</Tag></P>
      <div style={{...abs(1140, 927), width: 420, height: 3, background: K.green, boxShadow: `0 0 30px 6px ${K.green}`, opacity: seg(t, c.m41 - .1, c.m41 + .1)}}/>
      <P x={1350} y={985} c><Tag t={t} at={c.three} c={K.ivory} s={30}>ITS REVENUE, THREE YEARS EARLIER</Tag></P>
      <P x={1350} y={800} c fx={pop(t, c.m41, .25, 1.6)}><Tx s={110} w={900} c={K.green} glow={K.green}>$41M</Tx></P>
      <P x={1350} y={640} c fx={pop(t, c.m41 + .5, .3)}><Mask name="arrow-down" size={90} c={K.green}/></P>
      <P x={1350} y={520} c><Tag t={t} at={c.m41 + .5} c={K.grey} s={26}>TOO SMALL TO DRAW AT THIS SCALE</Tag></P>
      <div style={{...abs(300, 930), width: 1320, height: 3, background: '#4a4038'}}/>
    </Cam><Flash t={t} at={c.m41} color={K.green} max={.25}/></Stage>; };

const OnePlace = ({t, dur, c}) => { const k = seg(t, c.one, c.one + 1.6);
  return <AbsoluteFill style={{background: '#000'}}><div style={{position: 'absolute', inset: 0, opacity: k * .9}}><Bg t={t} dur={dur} src={ph('P12_4')} b={.42} sat={.4} blur={2} wash={K.green} washA={.3}/></div>
    <Say t={t} at={c.one} y={540} s={120} glow={K.green}>only <A c={K.green}>one place</A> left</Say></AbsoluteFill>; };

export const P8 = {letin: LetIn, cowork: Cowork, addons: Addons, panic: Panic, saas: Saas, fear8: Fear8, superbowl: SuperBowl, rev26: Rev26, nine: Nine, val26: Val26, mythos: Mythos, holes: Holes, y27: Y27, defenders: Defenders, fable: Fable, order8: Order8, switchoff: SwitchOff, lifted: Lifted, likechips: LikeChips, torun: ToRun, compute: Compute, contrast: Contrast, oneplace: OnePlace};
