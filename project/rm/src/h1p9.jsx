import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, SilRow, Node, Line, Balance, Say, A, Bars, Calendar, Term, Dots, Stamp} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 9: The IPO
const ThisWeek = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ph('P12_4')} b={.42} sat={.4} blur={2} wash={K.green} washA={.3}/>
  <Say t={t} at={c.week} y={500} s={220} glow={K.green} d={.3}>this <A c={K.green}>week</A></Say>
  <P x={960} y={720} c><Tag t={t} at={c.week + .5} c={K.ivory} s={40}>NOVEMBER 2026</Tag></P></AbsoluteFill>;

const Filing = ({t, dur, c}) => <Stage t={t} tint={K.green} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.files + .3]} amp={22}>
    <P x={640} y={540} c style={{perspective: 1800}}><Paper t={t} w={880} h={640} title="FORM S-1" date="OCTOBER 26, 2026" name="Anthropic, PBC" rows={[88, 92, 74, 84, 66]} stamp="PUBLIC" stampAt={c.files + .3} sc={K.green}/></P>
    <P x={1440} y={250} c><Tag t={t} at={c.oct} c={K.ivory} s={30}>OCTOBER 26 · THE IPO FILING</Tag></P>
    <P x={1440} y={470} c fx={pop(t, c.inside - .3, .3)}><GIcon name="search" size={220} c={K.green} g={.8}/></P>
    <P x={1440} y={720} c fx={pop(t, c.inside, .3)}><Tx s={70} w={900} style={{textAlign: 'center', lineHeight: 1.15}}>anyone can<br/><A c={K.green}>look inside</A></Tx></P>
  </Cam><Flash t={t} at={c.files + .3} color={K.green} max={.3}/></Stage>;

const Rev9 = ({t, dur, c}) => { const land = c.bn + 1.3;
  return <Stage t={t} tint={K.green} k={.15}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land, c.x13]} amp={26}>
      <P x={960} y={150} c><Tag t={t} at={c.rev} c={K.grey} s={36}>REVENUE · FIRST NINE MONTHS OF 2026</Tag></P>
      <Center style={{paddingBottom: 60}}><Money t={t} at={c.bn - .2} land={land} to={33.2} dec={1} unit="BILLION" s={296} c={K.green} g={K.green}/></Center>
      <P x={960} y={830} c fx={pop(t, c.x13, .25, 1.6)}><div style={{display: 'flex', alignItems: 'baseline', gap: 24}}><Tx s={130} w={900} c={K.green} glow={K.green}>13×</Tx><Tx s={54} w={800}>the year before</Tx></div></P>
    </Cam><Flash t={t} at={land} color={K.green} max={.4}/></Stage>; };

const Customers = ({t, dur, c}) => { const land = c.n + 1.1; const k = eo(seg(t, c.n - .2, land));
  return <Stage t={t} tint={K.clayD} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={22}>
      <P x={960} y={540} c><div style={{opacity: .32 * seg(t, .1, .5)}}><Dots n={190} cols={19} on={Math.round(190 * k)} s={60} gap={26} icon="building-2" c={K.clay}/></div></P>
      <Center style={{paddingBottom: 120}}><Money t={t} at={c.n - .2} land={land} to={1900} pre="" suf="+" unit="CUSTOMERS" s={250} c={K.clay} g={K.clayD}/></Center>
      <P x={960} y={800} c fx={pop(t, c.m, .3)}><Chip c={K.green} s={48} icon="circle-dollar-sign" style={{background: 'rgba(6,4,3,.9)'}}>EACH PAYING OVER $1 MILLION A YEAR</Chip></P>
    </Cam><Flash t={t} at={land} color={K.clay} max={.3}/></Stage>; };

// operating result by quarter, to scale: Q1 -1,667M, Q2 +974M, Q3 -567M
const Quarter = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99; const base = 520, sc = .19; const Q = [['Q1', -1667, step ? -1 : C('q2') - 1.6, '−$1.67B'], ['Q2', 974, step ? -1 : C('profit'), '+$974M'], ['Q3', -567, step ? C('loss') : 99, '−$567M']];
  return <Stage t={t} tint={step && t > C('loss') ? K.red : K.green} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[C('profit') + .8, C('loss') + .8].filter(x => x < 90)} amp={24}>
      <P x={620} y={110} c><Tag t={t} at={step ? -1 : .2} c={K.grey} s={30}>OPERATING RESULT · BY QUARTER · 2026</Tag></P>
      <div style={{...abs(200, base), width: 840, height: 3, background: '#6b5f55'}}/>
      {Q.map(([q, v, at, txt], i) => { const k = eo(seg(t, at, at + .8)); const h = Math.abs(v) * sc * k; const up = v > 0; const col = up ? K.green : K.red; const x = 280 + i * 270;
        return <div key={i} style={{opacity: t < at ? 0 : 1}}>
          <div style={{...abs(x, up ? base - h : base + 3), width: 180, height: h, background: `linear-gradient(${up ? 180 : 0}deg, ${col}, ${hexA(col, .35)})`, borderRadius: up ? '8px 8px 0 0' : '0 0 8px 8px', boxShadow: `0 0 40px ${hexA(col, .45)}`}}/>
          <div style={{...abs(x + 90, up ? base + 24 : base - 66), transform: 'translateX(-50%)'}}><Tx s={40} w={800} ls={4}>{q}</Tx></div>
          <div style={{...abs(x + 90, up ? base - h - 86 : base + h + 24), transform: 'translateX(-50%)', opacity: seg(t, at + .5, at + .8), whiteSpace: 'nowrap'}}><Tx s={54} w={900} c={col} glow={col}>{txt}</Tx></div></div>; })}
      {step === 0 && <><P x={1430} y={300} c><Tag t={t} at={C('never')} c={K.ivory} s={32}>SOMETHING IT HAD NEVER DONE</Tag></P>
        <P x={1430} y={480} c fx={pop(t, C('profit'), .3)}><Tx s={80} w={900} style={{textAlign: 'center', lineHeight: 1.1}}>an operating<br/><A c={K.green}>profit</A></Tx></P>
        <P x={1430} y={740} c><Money t={t} at={C('m') - .2} land={C('m') + 1.0} to={974} unit="MILLION" s={150} c={K.green} g={K.green}/></P></>}
      {step === 1 && <><P x={1430} y={380} c fx={pop(t, C('last'), .25, 1.5)}><Tx s={110} w={900}>it didn't <A c={K.red}>last</A></Tx></P>
        <P x={1430} y={600} c fx={pop(t, C('loss'), .3)}><Chip c={K.red} s={46} icon="trending-down">BACK TO A LOSS</Chip></P></>}
    </Cam>{step === 0 && <Flash t={t} at={C('profit') + .8} color={K.green} max={.35}/>}{step === 1 && <Flash t={t} at={C('loss') + .8} color={K.red} max={.3}/>}</Stage>; };

const Paper9 = ({t, dur, c}) => { const land = c.bn + 1.2; const k = eo(seg(t, c.pct, c.pct + 1.0)); const W = 1400;
  return <Stage t={t} tint={t > c.pct ? K.grey : K.red} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={24}>
      <P x={960} y={120} c><Tag t={t} at={c.paper} c={K.grey} s={34}>ON PAPER · NET LOSS · NINE MONTHS</Tag></P>
      <P x={960} y={350} c><Money t={t} at={c.bn - .2} land={land} to={104} unit="BILLION" s={250} c={K.red} g={K.red} pre="−$"/></P>
      <div style={{...abs(260, 600), width: W, height: 130, borderRadius: 12, overflow: 'hidden', background: K.red, opacity: seg(t, c.pct - .4, c.pct), boxShadow: `0 0 50px ${hexA(K.red, .35)}`}}>
        <div style={{width: W * .907 * k, height: '100%', background: 'repeating-linear-gradient(135deg, #5a5048 0 16px, #3a322b 16px 32px)'}}/></div>
      <P x={260 + W * .45} y={810} c fx={pop(t, c.acct, .3)}><Tx s={48} w={900}><A c={K.ivory}>over 90%</A> · an accounting effect</Tx></P>
      <P x={260 + W * .955} y={810} c><div style={{opacity: seg(t, c.acct + .4, c.acct + .7)}}><Tx s={32} w={800} c={K.red}>the rest</Tx></div></P>
      <P x={960} y={950} c><Tag t={t} at={c.value} c={K.grey} s={30}>CAUSED BY THE COMPANY'S OWN VALUE RISING SO FAST</Tag></P>
    </Cam><Flash t={t} at={land} color={K.red} max={.35}/></Stage>; };

const Plan = ({t, dur, c}) => { const land = c.tn + 1.3;
  return <AbsoluteFill><Bg t={t} dur={dur} src={ph('P12_3')} b={.32} sat={.35} blur={4} wash={K.green} washA={.35}/>
    <P x={960} y={110} c><Tag t={t} at={c.plan} c={K.ivory} s={38}>THE PLAN</Tag></P>
    <P x={480} y={330} c fx={pop(t, c.shares, .3)}><div style={{textAlign: 'center'}}><Tx s={120} w={900}>825M</Tx><Tx s={34} w={700} ls={6} c={K.grey} style={{marginTop: 10}}>SHARES · NASDAQ</Tx></div></P>
    <P x={1440} y={330} c fx={pop(t, c.ant, .25, 1.6)}><div style={{padding: '16px 56px', borderRadius: 16, background: '#07130c', border: `3px solid ${K.green}`, boxShadow: `0 0 60px ${hexA(K.green, .5)}`}}><Tx s={150} w={900} c={K.green} glow={K.green} ls={14} font="Plex Mono">ANT</Tx></div></P>
    <Center style={{paddingTop: 330}}><Money t={t} at={c.tn - .2} land={land} to={1.4} dec={1} unit="TRILLION" s={300} c={K.green} g={K.green} pre="~$" small={<Tx s={34} w={700} ls={6} c={K.ivory}>VALUING THE COMPANY AT AROUND</Tx>}/></Center>
    <Flash t={t} at={c.ant} color={K.green} max={.25}/><Flash t={t} at={land} color={K.green} max={.45}/></AbsoluteFill>; };

const Debut = ({t, dur, c}) => { const Step = ({x, h, n, icon, nm, sub, at, col}) => <div style={{opacity: t < at ? 0 : 1}}>
    <div style={{...abs(x - 240, 900 - h * eo5(seg(t, at, at + .5))), width: 480, height: h * eo5(seg(t, at, at + .5)), background: `linear-gradient(180deg, ${hexA(col, .9)}, ${hexA(col, .2)})`, borderRadius: '12px 12px 0 0', boxShadow: `0 0 50px ${hexA(col, .35)}`}}/>
    <P x={x} y={900 - h - 190} c fx={pop(t, at + .3, .3)}><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}><Mask name={icon} size={110} c={col}/><Tx s={60} w={900}>{nm}</Tx><Tx s={28} w={700} ls={5} c={K.grey}>{sub}</Tx></div></P>
    <P x={x} y={900 - h / 2} c fx={pop(t, at + .4, .3)}><Tx s={150} w={900} c="#0b0806">{n}</Tx></P></div>;
  return <Stage t={t} tint={K.green} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[c.second]} amp={22}>
      <P x={960} y={110} c><Tag t={t} at={.2} c={K.grey} s={34}>BIGGEST STOCK MARKET DEBUTS IN HISTORY</Tag></P>
      <Step x={640} h={460} n="1" icon="si-spacex" nm="SpaceX" sub="JUNE 2026" at={c.spacex} col={K.ivory}/>
      <Step x={1280} h={320} n="2" icon="claude" nm="Anthropic" sub="SET TO BE" at={c.second} col={K.clay}/>
      <div style={{...abs(300, 900), width: 1320, height: 3, background: '#4a4038'}}/>
    </Cam><Flash t={t} at={c.second} color={K.clay} max={.3}/></Stage>; };

// the seven co-founders: what each holds, then what they pledged
const Founders9 = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99; const land = C('bn') + 1.1; const k = eo(seg(t, C('pct') - .2, C('pct') + 1.0)); const R = 150, CIRC = 2 * Math.PI * R;
  return <AbsoluteFill style={{background: K.bg}}><Stage t={t} tint={K.clayD} k={.14}>
    <SilRow t={t} at={step ? -3 : C('seven') - .6} n={7} h={430} y={-30} c={step ? K.green : K.clay}/>
    {step === 0 && <><P x={960} y={110} c><Tag t={t} at={C('seven')} c={K.ivory} s={36}>THE SEVEN CO-FOUNDERS · EACH HOLDS AROUND</Tag></P>
      <P x={960} y={380} c><Money t={t} at={C('bn') - .2} land={land} to={18} unit="BILLION" s={290} c={K.clay} g={K.clayD}/></P></>}
    {step === 1 && <><P x={960} y={110} c><Tag t={t} at={C('all')} c={K.ivory} s={36}>ALL SEVEN HAVE PLEDGED TO GIVE AWAY</Tag></P>
      <P x={560} y={390} c><svg width={360} height={360} style={{transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 20px ${K.green})`}}><circle cx={180} cy={180} r={R} fill="none" stroke="#2a2420" strokeWidth={46}/><circle cx={180} cy={180} r={R} fill="none" stroke={K.green} strokeWidth={46} strokeDasharray={`${CIRC * .8 * k} ${CIRC}`}/></svg></P>
      <P x={1230} y={390} c fx={pop(t, C('pct'), .25, 1.5)}><Tx s={300} w={900} glow={K.green}>{Math.round(80 * k)}<A c={K.green}>%</A></Tx></P></>}
    <Flash t={t} at={step ? C('pct') + 1.0 : land} color={step ? K.green : K.clay} max={.3}/></Stage></AbsoluteFill>; };

const Control = ({t, dur, c}) => { const k1 = eo(seg(t, c.half - .2, c.half + .9)), k2 = eo(seg(t, c.board - .3, c.board + .8)); const W = 1100;
  const Bar = ({y, k, pct, col, a, b, at}) => <><P x={410 + W / 2} y={y - 70} c><Tag t={t} at={at} c={K.grey} s={28}>{a}</Tag></P>
    <div style={{...abs(410, y), width: W, height: 90, borderRadius: 10, background: '#1c1815', overflow: 'hidden', opacity: seg(t, at, at + .3)}}><div style={{width: W * pct * k, height: '100%', background: `linear-gradient(90deg, ${hexA(col, .5)}, ${col})`, boxShadow: `0 0 30px ${col}`}}/></div>
    <div style={{...abs(410 + W / 2 - 2, y - 14), width: 4, height: 118, background: K.ivory, opacity: seg(t, at, at + .3)}}/>
    <P x={410 + W / 2} y={y + 132} c><div style={{opacity: seg(t, at + .2, at + .5)}}><Tx s={22} w={700} ls={4} c={K.grey}>50%</Tx></div></P>
    <P x={1700} y={y + 45} c fx={pop(t, at + .6, .3)}><Tx s={50} w={900} c={col}>{b}</Tx></P></>;
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('vault_23')} b={.3} sat={.6} blur={6}/>
    <Say t={t} at={c.control} y={150} s={90}>they're <A>not giving up control</A></Say>
    <P x={200} y={445} c fx={pop(t, c.share, .3)}><GIcon name="key-round" size={150} c={K.clay} g={.7}/></P>
    <Bar y={400} k={k1} pct={.501} col={K.clay} a="SHARE OF ALL VOTES · HELD BY THE FOUNDERS THROUGH ONE SPECIAL SHARE" b="50.1%" at={c.share}/>
    <P x={200} y={745} c fx={pop(t, c.trust, .3)}><GIcon name="shield-check" size={150} c={AMB} g={.7}/></P>
    <Bar y={700} k={k2} pct={.6} col={AMB} a="BOARD SEATS · PICKED BY THE OUTSIDE TRUST" b="MAJORITY" at={c.trust}/></AbsoluteFill>; };

const Passenger = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .014})`}}>
  <div style={pop(t, c.buy, .3)}><Tx s={64} w={600}>if you buy this stock</Tx></div>
  <div style={{marginTop: 40, ...pop(t, c.pass, .25, 1.4)}}><Tx s={140} w={900}>you're a <A c={K.clay}>passenger</A></Tx></div>
  <div style={{marginTop: 40, ...pop(t, c.driver, .25, 1.4)}}><Tx s={90} w={900} c={K.grey}>not a driver</Tx></div></Center></AbsoluteFill>;

const FinePrint9 = ({t, dur, c}) => { const land = c.n + 1.1;
  return <Stage t={t} tint={K.red} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land]} amp={24}>
      {[0, 1, 2, 3, 4, 5, 6].map(i => { const k = eo5(seg(t, c.fine + i * .09, c.fine + .5 + i * .09)); return <div key={i} style={{...abs(250 + i * 34, 300 - i * 12), width: 460, height: 600, background: `linear-gradient(180deg,#ece5d8,#cfc5b3)`, borderRadius: 6, boxShadow: '0 20px 60px rgba(0,0,0,.7)', transform: `rotate(${-8 + i * 2.6}deg) translateY(${(1 - k) * 700}px)`, padding: 40}}>
        {[80, 92, 70, 86, 60, 90, 76, 84, 66].map((w, j) => <div key={j} style={{height: 12, background: '#bdb29f', marginBottom: 26, width: `${w}%`}}/>)}</div>; })}
      <P x={1420} y={330} c><Money t={t} at={c.n - .2} land={land} to={94} pre="" s={380} c={K.red} g={K.red}/></P>
      <P x={1420} y={610} c fx={pop(t, land, .3)}><Tx s={70} w={900} ls={6}>PAGES OF <A c={K.red}>RISKS</A></Tx></P>
      <P x={1420} y={800} c><Tag t={t} at={c.fine} c={K.grey} s={32}>THE FINE PRINT</Tag></P>
    </Cam><Flash t={t} at={land} color={K.red} max={.35}/></Stage>; };

const Risks = ({t, dur, c}) => { const Row = ({y, at, icon, n, children, sub, subAt}) => <P x={960} y={y} c fx={pop(t, at, .3)}><div style={{width: 1500, minHeight: 190, borderRadius: 20, border: `2px solid ${hexA(K.red, .6)}`, background: '#150e0c', display: 'flex', alignItems: 'center', gap: 40, padding: '0 50px', boxShadow: `0 0 40px ${hexA(K.red, .18)}`}}>
    <Tx s={90} w={900} c={hexA(K.red, .5)}>{n}</Tx><Mask name={icon} size={96} c={K.red}/><div><Tx s={46} w={900}>{children}</Tx>{sub && <div style={{marginTop: 10, opacity: seg(t, subAt, subAt + .3)}}><Tx s={32} w={700} c={K.red}>{sub}</Tx></div>}</div></div></P>;
  return <Stage t={t} tint={K.red} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <Row y={250} at={c.bill} icon="server" n="1">the <A c={K.red}>$900 billion</A> bill for computing power</Row>
      <Row y={540} at={c.pent} icon="swords" n="2">the unresolved fight with <A c={K.blue}>the Pentagon</A></Row>
      <Row y={830} at={c.inv} icon="repeat-2" n="3" sub="…and its biggest suppliers, and its competitors" subAt={c.sup}>its biggest investors: Amazon and Google</Row>
    </Cam></Stage>; };

const Exist = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.18}>
  <Cam t={t} dur={dur} from={1} to={1.08} hits={[c.cat]} amp={26}>
    <P x={960} y={170} c fx={pop(t, c.own, .3)}><Chip c={K.ivory} s={40} icon="file-warning">FROM THE RISKS IN ITS OWN FILING</Chip></P>
    <P x={960} y={400} c><div style={{opacity: seg(t, c.own + .5, c.own + .9)}}><Tx s={56} w={600}>advanced AI could pose</Tx></div></P>
    <P x={960} y={590} c fx={pop(t, c.cat, .3, 1.4)}><Tx s={118} w={900} c={K.red} glow={K.red} style={{textAlign: 'center', lineHeight: 1.1}}>catastrophic or<br/>existential risks</Tx></P>
    <P x={960} y={850} c fx={pop(t, c.soc, .3)}><Tx s={70} w={800}>to society</Tx></P>
  </Cam><Flash t={t} at={c.cat} color={K.red} max={.4}/></Stage>;

const Think = ({t, dur, c}) => { const d2 = t >= c.asking, d3 = t >= c.writing;
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('walkout_23')} b={.42} sat={.7} from={1.04} to={1.2}/>
    <P x={960} y={130} c><Tag t={t} at={c.think} c={K.ivory} s={40}>THINK ABOUT THAT</Tag></P>
    <P x={960} y={340} c fx={pop(t, c.scared, .3)}><div style={{opacity: d2 ? .45 : 1}}><Tx s={70} w={800}>started by people <A>scared</A> of what AI could do</Tx></div></P>
    <P x={960} y={540} c fx={pop(t, c.asking, .3)}><div style={{opacity: d3 ? .45 : 1}}><Tx s={70} w={800}>now asking the public to <A c={K.green}>buy shares</A> in it</Tx></div></P>
    <P x={960} y={740} c fx={pop(t, c.writing, .3)}><Tx s={70} w={800}>and telling them, <A c={AMB}>in writing</A>,</Tx></P>
    <P x={960} y={880} c fx={pop(t, c.too, .25, 1.4)}><Tx s={104} w={900}>why they should be <A c={K.red}>scared too</A></Tx></P></AbsoluteFill>; };

const FiveYears = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('walkout_11')} b={.62} sat={.85} from={1.12} to={1.02}/>
  <P x={960} y={200} c><DateCard t={t} top="FIVE YEARS AGO" v={2021} from={2026} a={c.five} b={c.five + 1.0} s={200}/></P>
  <P x={960} y={950} c><Tag t={t} at={c.walk} c={K.ivory} s={36}>A HANDFUL OF RESEARCHERS, WALKING OUT OF OPENAI</Tag></P></AbsoluteFill>;

const Today = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_earth_pexels_1" b={.6} sat={.8} wash={K.clayD} washA={.2}/>
  <P x={960} y={200} c><Tag t={t} at={c.today} c={K.ivory} s={44}>TODAY</Tag></P>
  <P x={960} y={540} c fx={pop(t, c.val, .35)}><Tx s={104} w={900} style={{textAlign: 'center', lineHeight: 1.12}}>one of the <A>most valuable</A><br/>companies on the planet</Tx></P></AbsoluteFill>;

const Bet = ({t, dur, c}) => { const f = seg(t, c.find - .5, c.find - .1);
  return <AbsoluteFill><Bg t={t} dur={dur} src={ill('bubble_11')} b={lerp(.6, .3, f)} sat={.85} from={1.02} to={1.16}/>
    <div style={{opacity: 1 - f}}>
      <P x={500} y={420} c fx={pop(t, c.bet, .35)}><div style={{textAlign: 'center'}}><GIcon name="trophy" size={150} c={K.green} g={.8}/><Tx s={66} w={900} style={{marginTop: 30, lineHeight: 1.12}}>the <A c={K.green}>greatest bet</A><br/>in business history</Tx></div></P>
      <P x={960} y={470} c fx={pop(t, c.bubble - .5, .3)}><Tx s={70} w={600} font="Fraunces" it c={K.grey}>or</Tx></P>
      <P x={1420} y={420} c fx={pop(t, c.bubble, .35)}><div style={{textAlign: 'center'}}><GIcon name="triangle-alert" size={150} c={K.red} g={.8}/><Tx s={66} w={900} style={{marginTop: 30, lineHeight: 1.12}}>the top of the<br/><A c={K.red}>biggest bubble</A></Tx></div></P></div>
    <Say t={t} at={c.find} y={540} s={130} glow={K.clayD}>we're about to <A>find out</A></Say></AbsoluteFill>; };

const Outro = ({t, dur, c}) => <Stage t={t} tint={K.clayD} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.05}>
    <P x={960} y={330} c fx={pop(t, c.sub, .25, 1.5)}><div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 70px', borderRadius: 22, background: K.red, boxShadow: `0 0 80px ${hexA(K.red, .6)}`}}><Mask name="bell-ring" size={84} c="#fff"/><Tx s={100} w={900} c="#fff" ls={6}>SUBSCRIBE</Tx></div></P>
    <P x={960} y={640} c fx={pop(t, c.next, .3)}><Tx s={84} w={900}>which company <A>next?</A></Tx></P>
    <P x={960} y={800} c><div style={{display: 'flex', gap: 30, opacity: seg(t, c.next + .3, c.next + .7)}}>{[0, 1, 2, 3, 4].map(i => <div key={i} style={{width: 130, height: 130, borderRadius: 24, border: '2px dashed #6b6258', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: seg(t, c.next + .3 + i * .12, c.next + .5 + i * .12)}}><Tx s={70} w={900} c="#6b6258">?</Tx></div>)}</div></P>
    <P x={960} y={980} c><Tag t={t} at={c.next + .6} c={K.grey} s={28}>TELL ME IN THE COMMENTS</Tag></P>
  </Cam></Stage>;

export const P9 = {thisweek: ThisWeek, filing: Filing, rev9: Rev9, customers: Customers, quarter: Quarter, paper9: Paper9, plan: Plan, debut: Debut, founders9: Founders9, control: Control, passenger: Passenger, fineprint9: FinePrint9, risks: Risks, exist: Exist, think: Think, fiveyears: FiveYears, today: Today, bet: Bet, outro: Outro};
