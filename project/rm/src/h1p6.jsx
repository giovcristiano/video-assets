import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, lerp, hexA, Flash} from './lib.jsx';
import {K, Overlay, Stage, Cam, Tx, pop, rise, abs, P, Mask, GIcon, Person, Annot, Net} from './v6kit.jsx';
import {AMB, Center, Bg, ill, ph, Tag, Chip, Money, DateCard, Paper, Node, Line, Balance, Say, A, Bars, Term, Dots, Stamp} from './h1kit.jsx';

// ---------------------------------------------------------------- Part 6: The Bill
const Feed = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V12_pexels_1" b={.5} sat={.6} blur={5} wash={K.clayD} washA={.3}/>
  <Say t={t} at={c.feed} y={400} s={88} w={700}>you have to <A>feed it writing</A></Say>
  <Say t={t} at={c.mil} y={620} s={170} glow={K.clayD}>millions of books</Say></AbsoluteFill>;

const Sued = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} src={ill('court_11')} b={.6} sat={.8} wash={K.red} washA={.25}/>
  <P x={960} y={200} c><Tag t={t} at={c.y} c={K.ivory} s={44}>2024</Tag></P>
  <P x={960} y={480} c><div style={{display: 'flex', alignItems: 'center', gap: 50, whiteSpace: 'nowrap'}}>
    <div style={pop(t, c.y + .5, .3)}><Tx s={120} w={900}>AUTHORS</Tx></div>
    <div style={pop(t, c.sues, .2, 2)}><Tx s={110} w={500} font="Fraunces" it c={K.red} glow={K.red}>v.</Tx></div>
    <div style={pop(t, c.sues + .25, .3)}><Tx s={120} w={900} c={K.clay}>ANTHROPIC</Tx></div></div></P>
  <P x={960} y={760} c fx={pop(t, c.perm, .3)}><Chip c={K.red} s={50} icon="ban">WITHOUT PERMISSION</Chip></P></AbsoluteFill>;

// one layout for three lines: the ruling splits, the left half wins, the right half goes to trial
const Ruling = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99; const L = step >= 1, R = step >= 2; const lk = step === 0 ? eo5(seg(t, C('split'), C('split') + .5)) : 1;
  const Side = ({x, on, col, icon, a, b}) => <P x={x} y={430} c><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: step === 0 ? seg(t, C('split') + .3, C('split') + .7) * .55 : on ? 1 : .35, width: 760}}>
    <GIcon name={icon} size={170} c={on ? col : '#6b6258'} g={on ? .8 : 0}/><Tx s={30} w={700} ls={6} c={K.grey}>{a}</Tx><Tx s={48} w={900} c={on ? '#fff' : '#8d8378'} style={{textAlign: 'center', lineHeight: 1.15}}>{b}</Tx></div></P>;
  return <Stage t={t} tint={R ? K.red : L ? K.green : K.clayD} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[C('split'), C('fair'), C('trial')].filter(x => x < 90)} amp={20}>
      <P x={960} y={110} c><Tag t={t} at={step ? -1 : C('june')} c={K.ivory} s={38}>JUNE 2025 · THE RULING</Tag></P>
      {step === 0 && t < C('split') + .4 && <P x={960} y={470} c fx={pop(t, C('hands'), .25, 1.8)}><div style={{opacity: 1 - seg(t, C('split'), C('split') + .4)}}><GIcon name="gavel" size={300} c={K.ivory} g={.6}/></div></P>}
      <Line x1={960} y1={190} x2={960} y2={920} k={lk} c={K.ivory} w={4}/>
      <Side x={480} on={L} col={K.green} icon="book-open" a="PART ONE" b={<>training on books<br/>it had bought</>}/>
      <Side x={1440} on={R} col={K.red} icon="download" a="PART TWO" b={<>millions of pirated books<br/>kept in a permanent library</>}/>
      {L && <P x={480} y={780} c rot={-6} fx={pop(t, step === 1 ? C('fair') : -1, .14, 2.6)}><Stamp c={K.green} s={110} rot={0}>FAIR USE</Stamp></P>}
      {step === 1 && <P x={480} y={960} c><Tag t={t} at={C('win')} c={K.green} s={26}>A HUGE WIN FOR THE AI INDUSTRY</Tag></P>}
      {R && <P x={1440} y={780} c rot={5} fx={pop(t, C('trial'), .14, 2.6)}><Stamp c={K.red} s={110} rot={0}>TO TRIAL</Stamp></P>}
    </Cam>
    {step === 1 && <Flash t={t} at={C('fair')} color={K.green} max={.3}/>}{step === 2 && <Flash t={t} at={C('trial')} color={K.red} max={.35}/>}</Stage>; };

const SCAN = [['book-copy', 'BOUGHT', 'millions of physical books'], ['scissors', 'SLICED', 'the spines cut off'], ['scan-line', 'SCANNED', 'every single page'], ['trash-2', 'THROWN AWAY', 'the paper itself']];
const Scan = ({t, dur, c}) => { const at = [c.bought, c.sliced, c.scanned, c.thrown];
  return <Stage t={t} tint={AMB} k={.11}>
    <Cam t={t} dur={dur} from={1} to={1.05} x={[30, -30]}>
      <P x={960} y={170} c fx={pop(t, c.filings, .3)}><Chip c={K.ivory} s={40} icon="file-search">FROM THE COURT FILINGS</Chip></P>
      {SCAN.map(([ic, a, b], i) => { const on = t >= at[i]; const x = 300 + i * 440; const last = i === 3;
        return <React.Fragment key={i}>
          {i < 3 && <Line x1={x + 130} y1={520} x2={x + 310} y2={520} k={eo(seg(t, at[i + 1] - .35, at[i + 1]))} c={AMB} w={4}/>}
          <P x={x} y={520} c><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, width: 400, opacity: on ? 1 : .22, transform: `scale(${on ? lerp(1.18, 1, eo5(seg(t, at[i], at[i] + .3))) : 1})`}}>
            <GIcon name={ic} size={190} c={on ? (last ? K.red : AMB) : '#6b6258'} g={on ? .7 : 0}/>
            <Tx s={52} w={900} c={last && on ? K.red : '#fff'}>{a}</Tx><Tx s={26} w={600} ls={2} c={K.grey}>{b}</Tx></div></P></React.Fragment>; })}
    </Cam></Stage>; };

const Settle = ({t, dur, c}) => { const land = c.bn + 1.3;
  return <Stage t={t} tint={K.red} k={.13}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[land, c.largest]} amp={24}>
      <P x={960} y={130} c><Tag t={t} at={c.sep} c={K.ivory} s={38}>SEPTEMBER 2025 · THE SETTLEMENT</Tag></P>
      <P x={960} y={480} c><div style={{opacity: seg(t, .15, .5) * (1 - seg(t, c.bn - .6, c.bn - .2)), transform: `scale(${1 + t * .02})`}}><GIcon name="handshake" size={300} c={K.red} g={.6}/></div></P>
      <P x={960} y={720} c><div style={{opacity: seg(t, 1.2, 1.6) * (1 - seg(t, c.bn - .6, c.bn - .2))}}><Tx s={44} w={800} ls={8}>ANTHROPIC AGREES TO SETTLE</Tx></div></P>
      <Center style={{paddingBottom: 110}}><Money t={t} at={c.bn - .2} land={land} to={1.5} dec={1} unit="BILLION" s={300} c={K.red} g={K.red}/></Center>
      <P x={960} y={700} c fx={pop(t, c.book, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><Mask name="book-open" size={64} c={K.ivory}/><Tx s={62} w={900}>about <A c={K.red}>$3,000</A> a book</Tx></div></P>
      <P x={960} y={890} c fx={pop(t, c.largest, .3)}><Chip c={K.red} s={40} icon="gavel">LARGEST KNOWN COPYRIGHT SETTLEMENT IN U.S. HISTORY</Chip></P>
    </Cam><Flash t={t} at={land} color={K.red} max={.35}/></Stage>; };

const More = ({t, dur, c}) => { const Card = ({x, at, icon, a, b, col}) => <P x={x} y={480} c fx={pop(t, at, .35)}><div style={{width: 700, borderRadius: 22, border: `2.5px solid ${hexA(col, .7)}`, background: '#14100f', padding: '50px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, boxShadow: `0 0 50px ${hexA(col, .22)}`}}>
    <GIcon name={icon} size={170} c={col} g={.7}/><Tx s={58} w={900}>{a}</Tx><Tx s={30} w={600} ls={3} c={K.grey}>{b}</Tx></div></P>;
  return <Stage t={t} tint={K.red} k={.11}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <Card x={520} at={c.music} icon="music" a="MUSIC PUBLISHERS" b="OVER SONG LYRICS" col={AMB}/>
      <Card x={1400} at={c.reddit} icon="si-reddit" a="REDDIT" b="OVER ITS USERS' POSTS" col="#ff5a1f"/>
      <P x={960} y={900} c fx={pop(t, c.still, .3)}><Chip c={K.red} s={44} icon="scale">STILL BEING FOUGHT</Chip></P>
    </Cam></Stage>; };

const MoneyIt = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="S_money_pexels_1" b={.45} sat={.5} wash={K.green} washA={.3}/>
  <Say t={t} at={c.money} y={540} s={150} glow={K.green}>the <A c={K.green}>money</A> itself</Say></AbsoluteFill>;

const Memo = ({t, dur, c}) => <Stage t={t} tint={AMB} k={.12}>
  <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.leak + .25]} amp={22}>
    <P x={620} y={520} c style={{perspective: 1800}}><Paper t={t} w={900} h={620} title="INTERNAL MEMO · TO STAFF" date="JULY 2025" name="Dario Amodei" rows={[90, 82, 88, 64, 76]} stamp="LEAKED" stampAt={c.leak + .25} sc={K.red}/></P>
    <P x={1440} y={330} c fx={pop(t, c.gulf, .3)}><GIcon name="globe" size={170} c={AMB} g={.7}/></P>
    <P x={1440} y={520} c fx={pop(t, c.gulf + .15, .3)}><Tx s={60} w={900} style={{textAlign: 'center', lineHeight: 1.15}}>investment from<br/><A c={AMB}>Gulf states</A></Tx></P>
    <P x={1440} y={720} c fx={pop(t, c.avoid, .3)}><Chip c={K.grey} s={36} strike={eo(seg(t, c.avoid + .7, c.avoid + 1.1))}>SOMETHING IT HAD AVOIDED</Chip></P>
  </Cam><Flash t={t} at={c.leak + .25} color={K.red} max={.25}/></Stage>;

const Dictators = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}>
  <Center style={{transform: `scale(${1 + t * .012})`}}>
    <div style={{opacity: t < c.and ? 1 : .45, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={pop(t, .2, .3)}><Tx s={62} w={600}>he admits it will</Tx></div>
      <div style={{marginTop: 14, ...pop(t, c.enrich, .25, 1.5)}}><Tx s={140} w={900} c={K.red} glow={K.red}>enrich dictators</Tx></div></div>
    <div style={{marginTop: 80, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={pop(t, c.and, .3)}><Tx s={54} w={600}>refusing money from every bad actor</Tx></div>
      <div style={{marginTop: 14, ...pop(t, c.hard, .3)}}><Tx s={78} w={900}>is a <A c={AMB}>very hard way</A> to run a business</Tx></div></div>
  </Center>
  <P x={960} y={1000} c><Tag t={t} at={.6} c={K.grey} s={24}>PARAPHRASED FROM THE LEAKED MEMO, AS REPORTED BY WIRED</Tag></P></AbsoluteFill>;

const Qatar = ({t, dur, c}) => { const land = c.bn + 1.0;
  return <Stage t={t} tint={K.green} k={.12}>
    <Cam t={t} dur={dur} from={1} to={1.05} hits={[land]} amp={22}>
      <P x={960} y={170} c><Tag t={t} at={.15} c={K.grey} s={36}>WEEKS LATER</Tag></P>
      <P x={960} y={330} c fx={pop(t, c.qatar, .3)}><Chip c={AMB} s={46} icon="landmark">QATAR'S SOVEREIGN WEALTH FUND JOINS</Chip></P>
      <Center style={{paddingTop: 180}}><Money t={t} at={c.bn - .1} land={land} to={13} unit="BILLION" s={300} c={K.green} g={K.green} small={<Tx s={36} w={700} ls={6} c={K.grey}>A FUNDING ROUND OF</Tx>}/></Center>
    </Cam><Flash t={t} at={land} color={K.green} max={.3}/></Stage>; };

const Hack = ({t, dur, c}) => { const n = Math.round(30 * eo(seg(t, c.thirty, c.thirty + 2.2)));
  return <Stage t={t} tint={K.red} k={.14}>
    <Cam t={t} dur={dur} from={1} to={1.07} hits={[c.tool]} amp={24}>
      <P x={520} y={170} c><Tag t={t} at={c.nov} c={K.ivory} s={28}>NOVEMBER 2025 · ANTHROPIC DISCLOSES</Tag></P>
      <P x={520} y={560} c><Term t={t} at={.3} w={860} h={560} title="claude code" c={t > c.tool ? K.red : K.clay} lines={[{at: .8, c: K.grey, w: 44}, {at: 2.2, p: '✻', c: K.grey, w: 62}, {at: c.group, c: K.grey, w: 36}, ...Array.from({length: 8}, (_, i) => ({at: c.tool + i * .6, p: i % 3 === 0 ? '>' : '✻', c: K.red, bc: '#7a2a22', w: [58, 74, 40, 66, 82, 46, 70, 52][i]}))]}/></P>
      <P x={520} y={900} c fx={pop(t, c.tool, .25, 1.6)}><Chip c={K.red} s={32} icon="bug">TURNED INTO A HACKING TOOL</Chip></P>
      <P x={1410} y={250} c fx={pop(t, c.group, .3)}><div style={{display: 'flex', alignItems: 'center', gap: 26}}><Img src={staticFile('svg/flag_cn.svg')} style={{width: 150, borderRadius: 8, boxShadow: '0 10px 40px rgba(0,0,0,.6)'}}/>
        <div><Tx s={30} w={700} ls={3} c={K.grey}>A GROUP ANTHROPIC BELIEVES IS</Tx><Tx s={46} w={900} style={{marginTop: 8}}>backed by the Chinese state</Tx></div></div></P>
      <P x={1410} y={560} c><div style={{opacity: seg(t, c.thirty - .3, c.thirty)}}><Dots n={30} cols={10} on={n} s={62} gap={18} icon="building-2"/></div></P>
      <P x={1410} y={760} c fx={pop(t, c.thirty, .3)}><Tx s={54} w={900}>around <A c={K.red}>30</A> organizations</Tx></P>
      <P x={1410} y={910} c fx={pop(t, c.self, .3)}><Chip c={K.ivory} s={27} icon="bot">THE AI DID MOST OF THE WORK ITSELF</Chip></P>
    </Cam><Flash t={t} at={c.tool} color={K.red} max={.35}/></Stage>; };

const Weapon = ({t, dur, c}) => <AbsoluteFill style={{background: '#000'}}><Center style={{transform: `scale(${1 + t * .016})`}}>
  <div style={pop(t, .15, .3)}><Tx s={76} w={600}>the safety company's own product</Tx></div>
  <div style={{marginTop: 44, ...pop(t, c.weapon, .25, 1.5)}}><Tx s={130} w={900}>used as a <A c={K.red}>weapon</A></Tx></div></Center></AbsoluteFill>;

const Dc = ({t, dur, c}) => <AbsoluteFill><Bg t={t} dur={dur} vid="V08_pexels_1" b={.6} sat={.6} wash={K.blue} washA={.35}/>
  <Say t={t} at={c.dc} y={460} s={190} glow={K.blue}>Washington</Say>
  <P x={960} y={680} c><Tag t={t} at={c.mood} c={K.ivory} s={40}>THE MOOD IS TURNING</Tag></P></AbsoluteFill>;

const Rules = ({t, dur, c}) => { const deg = lerp(0, -9, eo(seg(t, c.more, c.more + .8))) + lerp(0, 16, eo(seg(t, c.fewer, c.fewer + .9)));
  const Pan = ({icon, a, b, col, on}) => <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: 520, opacity: on}}><Mask name={icon} size={110} c={col}/><Tx s={32} w={700} ls={5} c={col}>{a}</Tx><Tx s={58} w={900}>{b}</Tx></div>;
  return <Stage t={t} tint={K.blue} k={.11}>
    <Cam t={t} dur={dur} from={1} to={1.05}>
      <Balance t={t} deg={deg} y={250} w={980} left={<Pan icon="claude" a="ANTHROPIC" b="more safety rules" col={K.clay} on={seg(t, c.more - .2, c.more + .2)}/>} right={<Pan icon="landmark" a="THE ADMINISTRATION" b="fewer rules" col={K.blue} on={seg(t, c.fewer - .2, c.fewer + .2)}/>}/>
      <P x={960} y={910} c fx={pop(t, c.adviser, .35)}><div style={{display: 'flex', alignItems: 'center', gap: 30, padding: '26px 44px', borderRadius: 18, border: `2.5px solid ${hexA(K.blue, .7)}`, background: '#0e1218', boxShadow: `0 0 50px ${hexA(K.blue, .25)}`}}>
        <Mask name="megaphone" size={80} c={K.blue}/><div><Tx s={26} w={700} ls={4} c={K.blue}>THE WHITE HOUSE'S AI ADVISER ACCUSES IT OF</Tx>
          <div style={{marginTop: 10, opacity: seg(t, c.fear, c.fear + .3)}}><Tx s={50} w={900}>using <A c={K.red}>fear</A> to win rules that favor itself</Tx></div></div></div></P>
    </Cam></Stage>; };

const Lines = ({t, dur, c}) => { const k = eo5(seg(t, c.lines, c.lines + .6));
  return <Stage t={t} tint={K.clayD} k={.1}>
    <Cam t={t} dur={dur} from={1} to={1.06} hits={[c.lines]} amp={22}>
      <P x={960} y={170} c fx={pop(t, c.denies, .3)}><Chip c={K.clay} s={44} icon="x">ANTHROPIC DENIES IT</Chip></P>
      <P x={520} y={560} c><div style={{opacity: seg(t, .1, .5)}}><GIcon name="claude" size={280} c={K.clay} g={.8}/></div></P>
      <P x={1400} y={560} c><div style={{opacity: seg(t, .1, .5)}}><GIcon name="landmark" size={280} c={K.blue} g={.8}/></div></P>
      <div style={{...abs(956, 560 - 290 * k), width: 8, height: 580 * k, background: '#fff', boxShadow: '0 0 30px #fff, 0 0 90px rgba(255,255,255,.6)'}}/>
      <Say t={t} at={c.lines + .3} y={950} s={84}>the lines are <A c={K.red}>drawn</A></Say>
    </Cam><Flash t={t} at={c.lines} color="#fff" max={.3}/></Stage>; };

const Y2026 = ({t, dur, c}) => <Stage t={t} tint={K.red} k={.16}>
  <Cam t={t} dur={dur} from={1} to={1.1} hits={[c.y + .85]} amp={30}>
    <Center style={{paddingBottom: 90}}><DateCard t={t} v={2026} from={2025} a={c.y - .1} b={c.y + .85} s={430} c={K.red}/></Center>
    <Say t={t} at={c.all} y={870} s={84}>the year <A c={K.red}>everything</A> happens at once</Say>
  </Cam><Flash t={t} at={c.y + .85} color={K.red} max={.45}/></Stage>;

export const P6 = {feed: Feed, sued: Sued, ruling: Ruling, scan: Scan, settle: Settle, more: More, moneyit: MoneyIt, memo: Memo, dictators: Dictators, qatar: Qatar, hack: Hack, weapon6: Weapon, dc: Dc, rules: Rules, lines6: Lines, y2026: Y2026};
