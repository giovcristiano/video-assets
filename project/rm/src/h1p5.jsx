import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, Node, Line, Say, A, Bars, Term, Dots, Stamp} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 5: The Weapon
const Cc = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.14}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.cc]} amp={16}>
    <P x={470} y={470} c><DateCard t={t} top="FEBRUARY" v={2025} from={2024} a={.1} b={c.feb + .9} s={180}/></P>
    <P x={1330} y={480} c><Term t={t} at={c.cc - .3} w={900} h={470} title="terminal" lines={[{at: c.cc, text: 'claude', d: .35}, {at: c.cc + .5, p: '✻', text: 'Welcome to Claude Code', tc: K.clay, d: .5}, {at: c.cc + 1.1, p: ' ', w: 62}, {at: c.cc + 1.3, p: ' ', w: 40}]}/></P>
    <P x={1330} y={830} c fx={pop(t, c.prev, .3)}><Chip c={K.clay} s={38} icon="flask-conical">RESEARCH PREVIEW</Chip></P>
  </Cam><Flash t={t} at={c.cc} color={K.clay} max={.25}/></Stage>;

const TermS = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V20_pexels_1" b={.9} sat={.6} wash={K.green} washA={.2}/>
  <Say t={t} at={c.term} y={420} s={150} glow={K.green}>the <A c={K.green}>terminal</A></Say>
  <P x={960} y={600} c><Tag t={t} at={c.old} c={K.ivory} s={34}>THAT OLD-SCHOOL BLACK SCREEN FULL OF TEXT</Tag></P></AbsoluteFill>;

const STEPS = [['book-open', 'READS', 'the whole project'], ['code', 'WRITES', 'the code'], ['play', 'RUNS', 'it'], ['refresh-cw', 'FIXES', 'its own mistakes']];
const LoopS = ({t, dur, c}) => { const at = [c.reads, c.writes, c.runs, c.fixes];
  return <Stage t={t} tint={K.clayD} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <P x={560} y={500} c><Term t={t} at={.1} w={860} h={640} title="claude code" lines={[{at: c.tell, text: 'add a login page and make the tests pass', d: 1.2}, ...at.map((a, i) => ({at: a, p: '✻', c: K.clay, text: ['reading 214 files…', 'writing code…', 'running tests…', 'fixing 2 failures… done'][i], tc: i === 3 ? K.green : K.ivory, d: .4}))]}/></P>
      {STEPS.map(([ic, a, b], i) => { const on = t >= at[i]; return <div key={i} style={{...abs(1130, 190 + i * 185), width: 640, height: 150, borderRadius: 18, border: `2.5px solid ${on ? K.clay : '#3a322b'}`, background: on ? hexA(K.clay, .12) : '#14110f', display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxShadow: on ? `0 0 40px ${hexA(K.clay, .3)}` : 'none', opacity: seg(t, c.tell + .5 + i * .1, c.tell + .8 + i * .1), transform: `scale(${on ? lerp(1.08, 1, eo5(seg(t, at[i], at[i] + .3))) : 1})`}}>
        <Mask name={ic} size={70} c={on ? K.clay : '#6b6258'}/><div><Tx s={60} w={900} c={on ? '#fff' : '#6b6258'}>{a}</Tx><Tx s={26} w={600} ls={2} c={K.grey} style={{marginTop: 8}}>{b}</Tx></div></div>; })}
    </Cam></Stage>; };

const Launch5 = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('coder_23')} b={.75} sat={.9}/>
  <P x={960} y={200} c fx={pop(t, c.side, .3)}><Chip c={K.grey} s={44} strike={eo(seg(t, c.may - .2, c.may + .2))}>AN INTERNAL SIDE PROJECT</Chip></P>
  <P x={960} y={380} c fx={pop(t, c.may, .35)}><Chip c={K.green} s={56} icon="check">MAY 2025 · FULLY LAUNCHED</Chip></P>
  {t > c.crazy && Array.from({length: 12}, (_, i) => { const k = eo(seg(t, c.crazy + i * .05, c.crazy + i * .05 + 1.4)); const a = i * 30 * Math.PI / 180;
    return <div key={i} style={{...abs(960 + Math.cos(a) * 520 * k, 640 + Math.sin(a) * 300 * k - 120 * k), opacity: 1 - k, transform: 'translate(-50%,-50%)'}}><GIcon name={i % 2 ? 'heart' : 'star'} size={70} c={i % 2 ? K.red : AMB}/></div>; })}
  <Say t={t} at={c.crazy} y={900} s={130} glow={K.clayD}>developers go <A>crazy</A> for it</Say></AbsoluteFill>;

const Perfect = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={170} c><Tag t={t} at={.2} c={K.grey} s={34}>WHY CODING IS THE PERFECT JOB FOR AI</Tag></P>
    <P x={960} y={380} c fx={pop(t, .3, .3)}><GIcon name="code" size={200} c={K.ivory} g={.5}/></P>
    <P x={960} y={700} c><div style={{display: 'flex', gap: 50, whiteSpace: 'nowrap'}}>{[['circle-dollar-sign', 'VALUABLE', c.val], ['gauge', 'MEASURABLE', c.meas], ['coins', 'THEY WILL PAY', c.pay]].map(([ic, lb, at], i) => <div key={i} style={pop(t, at, .3)}><Chip c={K.green} s={40} icon={ic}>{lb}</Chip></div>)}</div></P>
  </Cam></Stage>;

const Bn1 = ({t, dur, c}) => { const land = c.bn + 1.1;
  return <Stage t={t} tint={K.green} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={24}>
      <P x={960} y={190} c><Tag t={t} at={c.six} c={K.grey} s={36}>CLAUDE CODE ALONE · SIX MONTHS AFTER LAUNCH</Tag></P>
      <P x={960} y={540} c><div style={{opacity: seg(t, .15, .5) * (1 - seg(t, c.bn - .5, c.bn - .1)), transform: `scale(${1 + t * .02})`}}><GIcon name="square-terminal" size={320} c={K.green} g={.7}/></div></P>
      <Center><Money t={t} at={c.bn} land={land} to={1} unit="BILLION" s={330} c={K.green} g={K.green}/></Center>
      <P x={960} y={830} c fx={pop(t, land, .3)}><Tx s={70} w={900} ls={10} c={K.green}>A YEAR</Tx></P>
    </Cam><Flash t={t} at={land} color={K.green} max={.35}/></Stage>; };

const Vertical = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.dec + .9]} amp={22}>
    <P x={960} y={110} c><Tag t={t} at={.2} c={K.grey} s={36}>ANTHROPIC · VALUATION · 2025</Tag></P>
    <Bars t={t} base={900} maxH={560} w={230} gap={150} items={[{label: 'MARCH', v: 61, at: c.mar, c: K.clay, text: '$61B'}, {label: 'SEPTEMBER', v: 183, at: c.sep, c: K.clay, text: '$183B'}, {label: 'DECEMBER', v: 350, at: c.dec, c: K.clay, text: '$350B'}]}/>
  </Cam><Flash t={t} at={c.dec + .9} color={K.clay} max={.3}/></Stage>;

const Msnv = ({t, dur, c}) => { const land = c.bn + 1.0;
  return <Stage t={t} tint={K.green} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={22}>
      <P x={600} y={260} c fx={pop(t, c.ms, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mask name="microsoft" size={90} c={K.ivory}/><Tx s={80} w={900}>Microsoft</Tx></div></P>
      <P x={1340} y={260} c fx={pop(t, c.ms + .5, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mask name="nvidia" size={100} c="#76b900"/><Tx s={80} w={900}>Nvidia</Tx></div></P>
      <P x={960} y={400} c><Tag t={t} at={c.tied} c={K.teal} s={30}>BOTH CLOSELY TIED TO OPENAI'S RISE</Tag></P>
      <Center style={{paddingTop: 260}}><Money t={t} at={c.bn} land={land} to={15} unit="BILLION" s={280} c={K.green} g={K.green} small={<Tx s={38} w={700} ls={6} c={K.grey}>AGREE TO INVEST UP TO</Tx>}/></Center>
    </Cam><Flash t={t} at={land} color={K.green} max={.3}/></Stage>; };

const Scifi = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_lab_pexels_2" b={.55} sat={.7} wash={K.red} washA={.4}/>
  <P x={960} y={330} c fx={pop(t, c.tests, .3)}><Chip c={K.ivory} s={46} icon="shield-check">ANTHROPIC'S OWN SAFETY TESTS</Chip></P>
  <Say t={t} at={c.sf} y={620} s={150} c={K.red} glow={K.red}>science fiction</Say></AbsoluteFill>;

const Test1 = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.11}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={140} c><Tag t={t} at={.2} c={K.red} s={34}>ONE TEST · A FICTIONAL SCENARIO</Tag></P>
    <P x={500} y={520} c fx={pop(t, c.shut, .35)}><div style={{width: 820, borderRadius: 20, border: `2.5px solid ${hexA(K.red, .7)}`, background: '#14100f', padding: '44px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, boxShadow: `0 0 50px ${hexA(K.red, .25)}`}}>
      <GIcon name="power" size={150} c={K.red}/><Tx s={40} w={800}>Claude is told it will be</Tx><Tx s={54} w={900} c={K.red}>shut down and replaced</Tx></div></P>
    <P x={1420} y={520} c fx={pop(t, c.mail, .35)}><div style={{width: 860, borderRadius: 20, border: '2.5px solid #5a5048', background: '#14100f', padding: '44px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      <div style={{display: 'flex', gap: 20}}>{[0, 1, 2].map(i => <div key={i} style={{opacity: seg(t, c.mail + i * .15, c.mail + .2 + i * .15)}}><GIcon name="mail" size={110} c={K.ivory} g={.4}/></div>)}</div>
      <Tx s={40} w={800}>then it is shown fake emails:</Tx><div style={{opacity: seg(t, c.affair, c.affair + .3)}}><Tx s={44} w={900} c={AMB}>the engineer is having an affair</Tx></div></div></P>
  </Cam></Stage>;

const Blackmail = ({t, dur, c}) => { const land = c.pct + .9; const k = eo(seg(t, c.pct, land));
  return <Stage t={t} tint={K.red} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.bm]} amp={28}>
      <P x={500} y={440} c><Money t={t} at={c.pct - .1} land={land} to={84} pre="" suf="%" s={330} c={K.red} g={K.red}/></P>
      <P x={500} y={680} c><Tag t={t} at={land} c={K.grey} s={30}>OF TEST RUNS · IN ONE VERSION</Tag></P>
      <P x={1330} y={470} c><div style={{opacity: seg(t, c.pct - .2, c.pct + .2)}}><Dots n={100} cols={10} on={Math.round(84 * k)} s={38} gap={14}/></div></P>
      <Say t={t} at={c.bm} y={920} s={130} c={K.red} glow={K.red}>it tries to blackmail him</Say>
    </Cam><Flash t={t} at={c.bm} color={K.red} max={.45}/></Stage>; };

const Publish = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.pub + .3]} amp={22}><Center style={{perspective: 1800, paddingBottom: 40}}>
    <Paper t={t} title="SAFETY REPORT" date="MAY 2025" name="Claude Opus 4" rows={[92, 84, 88, 60]} stamp="PUBLISHED ANYWAY" stampAt={c.pub + .3} sc={K.clayD}/></Center></Cam>
  <P x={960} y={990} c><Tag t={t} at={c.made} c={K.grey} s={30}>A MADE-UP SCENARIO, BUILT TO CORNER THE MODEL</Tag></P>
  <Flash t={t} at={c.pub + .3} color={K.clay} max={.25}/></Stage>;

const Shop = ({t, dur, c, fail}) => { const F = k => fail ? c[k] : 99;
  return <Stage t={t} tint={fail && t > c.cant ? K.red : AMB} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={fail ? [c.cant] : []} amp={18}>
      <P x={960} y={130} c><Tag t={t} at={.2} c={AMB} s={34}>AN OFFICE EXPERIMENT · 2025</Tag></P>
      <P x={520} y={480} c><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: seg(t, fail ? -1 : c.shop - .3, fail ? 0 : c.shop)}}><GIcon name="store" size={300} c={fail && t > c.cant ? K.red : AMB} g={.7}/>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask name="claude" size={54} c={K.clay}/><Tx s={44} w={800}>run by Claude</Tx></div></div></P>
      {!fail && <Say t={t} at={c.biz} x={1340} y={480} s={76}>can an AI <A c={AMB}>run a business?</A></Say>}
      {fail && <>
        <P x={1340} y={250} c fx={pop(t, c.cant, .2, 1.6)}><Tx s={120} w={900} c={K.red} glow={K.red}>not yet.</Tx></P>
        {[['trending-down', 'SELLS AT A LOSS', c.loss], ['percent', 'TALKED INTO DISCOUNTS', c.disc], ['box', 'STOCKS UP ON METAL CUBES', c.cubes]].map(([ic, lb, at], i) => <P key={i} x={1340} y={450 + i * 150} c fx={pop(t, at, .3)}><Chip c={K.red} s={42} icon={ic}>{lb}</Chip></P>)}
      </>}
    </Cam>{fail && <Flash t={t} at={c.cant} color={K.red} max={.3}/>}</Stage>; };

const Jobs = ({t, dur, c}) => { const gone = Math.round(10 * eo(seg(t, c.half, c.half + 1.0)));
  return <Stage t={t} tint={K.red} k={.12} cx={30}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.half]} amp={18}>
      <Person src="a/cutc/dario.png" h={940} x="22%" rim={K.red} bright={.75}/>
      <P x={1280} y={150} c fx={pop(t, c.warn, .3)}><Chip c={K.red} s={44} icon="megaphone">A PUBLIC WARNING</Chip></P>
      <P x={1280} y={300} c><Tag t={t} at={c.years} c={K.ivory} s={36}>WITHIN 1 TO 5 YEARS</Tag></P>
      <P x={1280} y={560} c><div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 110px)', gap: 26, opacity: seg(t, c.years, c.years + .4)}}>{Array.from({length: 20}, (_, i) => { const dead = i % 2 === 1 && Math.floor(i / 2) < gone;
        return <div key={i} style={{opacity: dead ? .25 : 1}}><Mask name="briefcase" size={100} c={dead ? K.red : K.ivory}/></div>; })}</div></P>
      <Say t={t} at={c.half} x={1300} y={940} s={60}><A c={K.red}>half</A> of entry-level office jobs</Say>
    </Cam></Stage>; };

const Irony = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={pop(t, .15, .3)}><Tx s={84} w={600}>the man selling the technology</Tx></div>
  <div style={{marginTop: 50, ...pop(t, c.job, .25, 1.4)}}><Tx s={108} w={900}>says it might take <A c={K.red}>your job</A></Tx></div></Center></AbsoluteFill>;

const Rev25 = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.13}>
  <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.bn + .9]} amp={22}>
    <P x={960} y={110} c><Tag t={t} at={.2} c={K.grey} s={36}>ANTHROPIC · REVENUE</Tag></P>
    <Bars t={t} base={900} maxH={540} w={220} gap={140} items={[{label: '2023', v: 41, at: .3, c: K.green, text: '$41M'}, {label: '2024', v: 386, at: .5, c: K.green, text: '$386M'}, {label: '2025', v: 4585, at: c.bn, c: K.green, text: '$4.6B'}]}/>
    <P x={420} y={420} c fx={pop(t, c.twelve, .3)}><Tx s={220} w={900} glow={K.green}>12<A c={K.green}>×</A></Tx></P>
    <P x={420} y={580} c><Tag t={t} at={c.twelve + .3} c={K.grey} s={30}>IN A SINGLE YEAR</Tag></P>
  </Cam><Flash t={t} at={c.bn + .9} color={K.green} max={.3}/></Stage>;

const Bill = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}>
  <P x={960} y={400} c fx={pop(t, c.bill - .4, .3)}><GIcon name="receipt" size={250} c={K.red}/></P>
  <Say t={t} at={c.bill} y={720} s={130} glow={K.red}>it comes with a <A c={K.red}>bill</A></Say></AbsoluteFill>;

export const P5 = {cc: Cc, term: TermS, loop: LoopS, launch5: Launch5, perfect: Perfect, bn1: Bn1, vertical: Vertical, msnv: Msnv, scifi: Scifi, test1: Test1, blackmail: Blackmail, publish: Publish, shop: Shop, jobs: Jobs, irony: Irony, rev25: Rev25, bill: Bill};
