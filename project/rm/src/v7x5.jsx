// v7 extension (35-minute cut): new scenes for Part 5. Rate limits, Windsurf, OpenAI cut off, the talent war, the
// "whistleblowing" test, ASL-3, Claude plays Pokemon (drawn as an abstract tile map: no game artwork), Jensen Huang, Davos.
// Real headlines and pages with marker highlights, plus one clean device each. No switches here.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Num, Lower, Spark, Win, Prompt, Avatar, Chip, Card, AppIcon, Big} from './v7kit.jsx';

const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hlspan = on => on ? {background: `linear-gradient(transparent 62%, ${hexA(C7.clay, .55)} 62%)`} : undefined;
const Head = ({icon, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}>{icon === 'spark' ? <Spark size={36}/> : <Mask name={icon} size={38} c={C7.sub}/>}<T7 s={29} c={C7.sub}>{children}</T7></div>;
const Term = ({w, h, children, title = 'claude', fs = 34, style}) => <div style={{width: w, height: h, background: '#0d0d0c', borderRadius: 16, boxShadow: '0 60px 140px rgba(0,0,0,.75), 0 0 0 1px rgba(255,255,255,.1)', overflow: 'hidden', ...style}}>
  <div style={{height: 52, background: '#1c1c1a', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>{[0, 1, 2].map(i => <div key={i} style={{width: 14, height: 14, borderRadius: '50%', background: '#5f5b53'}}/>)}<T7 s={22} c={C7.dim} f="JBMono" style={{marginLeft: 16}}>{title}</T7></div>
  <div style={{padding: `${fs * .8}px ${fs * 1.2}px`, fontFamily: 'JBMono', fontSize: fs, lineHeight: 1.62, color: C7.text, letterSpacing: -fs * .01}}>{children}</div></div>;
// icon tile centred on a point, optional label under it
const Tile = ({x, y, size = 150, icon, bg = '#3a3833', c = C7.text, label, sub, style, lw = 320}) => <div style={{...abs(x - size / 2, y - size / 2), ...style}}><AppIcon name={icon} size={size} bg={bg} c={c}/>
  {label && <div style={{position: 'absolute', left: size / 2 - lw / 2, top: size + 14, width: lw}}><T7 s={30} w={560} style={{textAlign: 'center'}}>{label}</T7>{sub && <T7 s={23} c={C7.dim} style={{textAlign: 'center', marginTop: 4}}>{sub}</T7>}</div>}</div>;

// ---------------------------------------------------------------- after "$1B in six months"
// around the clock -> weekly limits
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const Limits = ({t, dur, c}) => { const fill = seg(t, c.clock - .3, c.h24 + 1.0) * 168; const cap = eo(seg(t, c.limits, c.limits + 1.2));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-220, 50]}>
    <div style={{...abs(110, 190), ...fadeUp(t, .1, .5, 30)}}><Card w={1080} h={470} style={{padding: '30px 40px'}}>
      <Head icon="square-terminal">Claude Code · one heavy user's week, hour by hour</Head>
      <div style={{marginTop: 20}}>{DAYS.map((d, r) => <div key={d} style={{display: 'flex', alignItems: 'center', marginBottom: 8}}><T7 s={24} c={C7.dim} style={{width: 76}}>{d}</T7>
        {Array.from({length: 24}, (_, h) => <div key={h} style={{width: 32, height: 32, marginRight: 6, borderRadius: 6, background: r * 24 + h < fill ? C7.clay : '#3a3833'}}/>)}</div>)}</div>
      <div style={{display: 'flex', marginLeft: 76, marginTop: 4}}>{['midnight', '6 am', 'noon', '6 pm'].map(x => <T7 key={x} s={22} c={C7.dim} style={{width: 228}}>{x}</T7>)}</div>
    </Card></div>
    <div style={{...abs(1260, 190), ...fadeUp(t, c.limits - 1.0, .5, 40)}}><Shot src="tc_limits" iw={1308} ih={656} crop={380} w={560} t={t} dark hl={[{x: 897, y: 88, w: 140, h: 73, at: c.limits, d: .2}, {x: 62, y: 172, w: 192, h: 66, at: c.limits + .2, d: .3}]} cap="TechCrunch · July 28, 2025" capAt={c.limits - .4}/></div>
    <div style={{...abs(110, 740), width: 1080, ...fadeUp(t, c.limits - .3, .4, 20)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T7 s={32} w={560}>Weekly limit</T7><T7 s={26} c={C7.dim}>from August 28, 2025</T7></div>
      <div style={{marginTop: 18, height: 22, borderRadius: 11, background: '#3a3833', overflow: 'hidden'}}><div style={{width: `${cap * 100}%`, height: '100%', background: cap >= 1 ? C7.red : C7.clay}}/></div>
      <div style={{marginTop: 16, ...fadeIn(t, c.five ?? c.limits + 1.3, .4)}}><T7 s={26} c={C7.sub}>Anthropic said fewer than 5% of subscribers would be affected.</T7></div></div>
  </Cam3></Stage7>; };
// its own customers: Windsurf, and the reported OpenAI deal
const YS = [170, 330, 520, 710, 870];
const Windsurf = ({t, dur, c}) => { const cut = eo(seg(t, c.cuts, c.cuts + .7)); const focus = eo(seg(t, c.ws - .3, c.ws + .3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 60]}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {YS.map((y, i) => { const k = eo(seg(t, .3 + i * .1, .9 + i * .1)); const me = i === 2;
        return <line key={i} x1={455} y1={520} x2={lerp(455, 835, k)} y2={lerp(520, y, k)} stroke={me ? (cut > .5 ? C7.red : focus > .3 ? C7.clay : C7.line) : C7.line} strokeWidth={me ? lerp(lerp(6, 22, focus), 4, cut) : 6} strokeLinecap="round" opacity={me ? 1 : lerp(1, .3, focus)}/>; })}
      {t > c.word && <line x1={1505} y1={520} x2={lerp(1505, 990, eo(seg(t, c.word, c.word + .6)))} y2={520} stroke={C7.sub} strokeWidth={5} strokeDasharray="16 14"/>}
    </svg>
    <div style={{...abs(170, 100), ...fadeIn(t, .3, .4)}}><T7 s={30} c={C7.dim}>June 2025</T7></div>
    <div style={{...abs(750, 60), width: 300, ...fadeIn(t, .6, .4)}}><T7 s={26} c={C7.dim} style={{textAlign: 'center'}}>apps built on Claude</T7></div>
    <Tile x={360} y={520} size={170} icon="claude" bg={C7.panel2} c={C7.clay} label="Claude" style={fadeUp(t, .1, .4, 20)}/>
    {YS.map((y, i) => i === 2 ? <Tile key={i} x={900} y={y} size={lerp(100, 130, focus)} icon="wind" bg={focus > .5 ? '#f4f2ea' : '#3a3833'} c={focus > .5 ? '#141413' : C7.text} style={fadeUp(t, .5 + i * .1, .3, 14)}/>
      : <div key={i} style={{opacity: lerp(1, .3, focus)}}><Tile x={900} y={y} size={100} icon="app-window" style={fadeUp(t, .5 + i * .1, .3, 14)}/></div>)}
    <div style={{...abs(985, 395), ...fadeUp(t, c.ws - .1, .35, 14)}}><T7 s={38} w={600}>Windsurf</T7><T7 s={25} c={C7.sub} style={{marginTop: 2}}>a popular coding app, built on Claude</T7></div>
    <Tile x={1600} y={520} size={170} icon="openai" label="OpenAI" style={fadeUp(t, c.word - .2, .4, 20)}/>
    <div style={{...abs(1050, 545), width: 400, ...fadeIn(t, c.word + .5, .4)}}><T7 s={28} c={C7.sub} style={{textAlign: 'center'}}>plans to buy it</T7><T7 s={23} c={C7.dim} style={{textAlign: 'center', marginTop: 2}}>reported price: about $3 billion</T7></div>
    <div style={{...abs(505, 590), ...fadeUp(t, c.cuts + .1, .35, 12)}}><Chip s={28} c="#fff" bg={C7.red}>most access cut</Chip></div>
    <div style={{...abs(170, 880), ...fadeUp(t, c.week, .4, 14)}}><Chip s={32}>with less than a week's notice</Chip></div>
  </Cam3></Stage7>; };
// Kaplan's explanation, from the headline that quotes him
const Kaplan = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-230, 40]}>
  <div style={{...abs(360, 100), ...fadeUp(t, .1, .5, 40)}}><Shot src="tc_windsurf" iw={1308} ih={748} crop={480} w={1200} t={t} dark hl={[{x: 1099, y: 178, w: 64, h: 74, at: c.odd, d: .15}, {x: 57, y: 262, w: 955, h: 70, at: c.odd + .15, d: .6}, {x: 59, y: 353, w: 656, h: 74, at: c.odd + .75, d: .5}]} cap="TechCrunch · June 5, 2025" capAt={.6}/></div>
  <div style={{...abs(360, 720)}}><Lower t={t} at={c.kaplan - .2} name="Jared Kaplan" role="Co-founder and chief science officer, Anthropic" s={60}/></div>
</Cam3></Stage7>;
// August 2025: OpenAI itself is cut off
const Revoke = ({t, dur, c}) => { const cut = eo(seg(t, c.cuts, c.cuts + .5)); const X0 = 1160, X1 = 1740, Y = 300, LW = X1 - X0 - 190;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 50]}>
    <div style={{...abs(110, 110), ...fadeUp(t, .1, .5, 40)}}><Shot src="wired_revoke" iw={1192} ih={562} w={900} t={t} hl={[{x: 715, y: 447, w: 320, h: 42, at: c.reason, d: .4}, {x: 41, y: 503, w: 188, h: 36, at: c.reason + .4, d: .3}]} cap="WIRED · August 1, 2025" capAt={c.aug}/></div>
    <Tile x={X0} y={Y} size={150} icon="openai" label="OpenAI" style={fadeUp(t, c.aug, .4, 20)}/>
    <Tile x={X1} y={Y} size={150} icon="claude" bg={C7.panel2} c={C7.clay} label="Claude" style={fadeUp(t, c.aug + .15, .4, 20)}/>
    <div style={{...abs(X0 + 95, Y - 4), width: LW * (.5 - .1 * cut), height: 8, borderRadius: 4, background: cut > .5 ? C7.red : C7.sub, ...fadeIn(t, c.aug + .3, .3)}}/>
    <div style={{...abs(X0 + 95 + LW * (.5 + .1 * cut), Y - 4), width: LW * (.5 - .1 * cut), height: 8, borderRadius: 4, background: cut > .5 ? C7.red : C7.sub, ...fadeIn(t, c.aug + .3, .3)}}/>
    <div style={{...abs((X0 + X1) / 2 - 200, Y + 150), width: 400, ...fadeIn(t, c.cuts + .2, .3)}}><T7 s={30} w={600} c={C7.red} style={{textAlign: 'center'}}>API access revoked</T7></div>
    <div style={{...abs(200, 800), width: 1520, height: 4, background: C7.line, ...fadeIn(t, c.eng - .5, .4)}}/>
    <div style={{...abs(200, 794), width: 420 * eo(seg(t, c.eng - .2, c.eng + .8)), height: 16, borderRadius: 8, background: C7.clay}}/>
    <div style={{...abs(200, 730), ...fadeIn(t, c.eng, .4)}}><T7 s={28} c={C7.sub}>OpenAI's technical staff using Claude Code</T7></div>
    <div style={{...abs(620 - 14, 788), width: 28, height: 28, borderRadius: '50%', background: C7.red, ...fadeIn(t, c.eng - .5, .3)}}/>
    <div style={{...abs(620 - 150, 836), width: 300, ...fadeIn(t, c.eng - .5, .4)}}><T7 s={28} w={600} style={{textAlign: 'center'}}>August 1</T7><T7 s={23} c={C7.dim} style={{textAlign: 'center'}}>access revoked</T7></div>
    <div style={{...abs(1400 - 14, 788), width: 28, height: 28, borderRadius: '50%', background: t >= c.gpt5 ? C7.text : C7.line, ...fadeIn(t, c.eng - .5, .3)}}/>
    <div style={{...abs(1400 - 150, 836), width: 300, ...fadeIn(t, c.gpt5 - .3, .4)}}><T7 s={28} w={600} style={{textAlign: 'center'}}>August 7</T7><T7 s={23} c={C7.dim} style={{textAlign: 'center'}}>GPT-5 launches</T7></div>
  </Cam3></Stage7>; };
// OpenAI's side, then what it showed about the product
const MS = [['Research preview', 'February 2025 · a side project'], ['Full launch', 'May 2025'], ['In use inside OpenAI', 'summer 2025']];
const Study = ({t, dur, c}) => { const X = [330, 960, 1590], Y = 700; const k = eo(seg(t, c.side - .3, c.rival + .3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 60]}>
    <div style={{...abs(310, 120), ...fadeUp(t, c.says - .3, .5, 30)}}><Card w={1300} h={330} style={{padding: '36px 50px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask name="openai" size={40} c={C7.sub}/><T7 s={29} c={C7.sub}>OpenAI's response</T7></div>
      <T7 s={56} f="SSerif" lh={1.25} style={{marginTop: 26}}>Evaluating other AI systems is <span style={hlspan(t >= c.std)}>industry standard</span>.</T7>
      <T7 s={25} c={C7.dim} style={{marginTop: 22}}>Paraphrased from its spokesperson's statement, as reported by WIRED</T7></Card></div>
    <div style={{...abs(X[0], Y - 2), width: X[2] - X[0], height: 4, background: C7.line, ...fadeIn(t, c.side - .6, .4)}}/><div style={{...abs(X[0], Y - 2), width: (X[2] - X[0]) * k, height: 4, background: C7.clay}}/>
    {MS.map(([a, b], i) => { const at = [c.side - .4, lerp(c.side, c.rival, .5), c.rival][i]; const on = k >= i / 2 - .01;
      return <React.Fragment key={a}><div style={{...abs(X[i] - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: on ? (i === 2 ? '#fff' : C7.clay) : C7.line, ...fadeIn(t, c.side - .6, .4)}}/>
        <div style={{...abs(X[i] - 250, Y + 40), width: 500, ...fadeIn(t, at, .4)}}><T7 s={40} f="SSerif" style={{textAlign: 'center'}}>{a}</T7><T7 s={26} c={C7.sub} style={{textAlign: 'center', marginTop: 8}}>{b}</T7></div></React.Fragment>; })}
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- after Microsoft and Nvidia: the talent war
const MetaOffer = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99; const land = C('m100') + 1.1;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={step ? [-1, 3] : [-5, -1]} z={step ? [-90, 30] : [-230, -90]}>
    <div style={{...abs(110, 220), ...(step ? {} : fadeUp(t, .15, .5, 40))}}><Shot src="fortune_meta" iw={1390} ih={612} w={980} t={t} hl={step ? [{x: 541, y: 310, w: 770, h: 82, at: -1, d: .1}, {x: 364, y: 411, w: 688, h: 77, at: C('ref') - .1, d: .5}, {x: 42, y: 507, w: 284, h: 76, at: C('ref') + .4, d: .3}] : [{x: 541, y: 310, w: 770, h: 82, at: C('m100') + .5, d: .6}]} cap="Fortune · August 4, 2025" capAt={step ? -1 : C('summer')}/></div>
    {!step && <div style={{...abs(1180, 320)}}><Num t={t} at={C('m100') - .1} land={land} to={100} unit="M" s={190}/><div style={{marginTop: 14, width: 620, ...fadeIn(t, land - .2, .4)}}><T7 s={32} c={C7.sub} lh={1.35}>pay packages Meta was reported to be offering top AI researchers</T7></div></div>}
    {step === 1 && <div style={{...abs(1180, 230), width: 640}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, ...fadeUp(t, .1, .4, 20)}}><Avatar src="a/photos/P01_1.jpg" size={150} pos="46% 24%"/><div><T7 s={46} f="SSerif" lh={1.1}>Dario Amodei</T7><T7 s={27} c={C7.sub} style={{marginTop: 6}}>CEO of Anthropic</T7></div></div>
      <div style={{marginTop: 44, ...fadeUp(t, C('unfair') - .2, .4, 16)}}><Chip s={28}>Matching would be unfair to the others</Chip></div>
      <div style={{marginTop: 40, ...fadeUp(t, C('buy') - .2, .5, 20)}}><T7 s={54} f="SSerif" lh={1.25}>“trying to buy something that cannot be bought”</T7><T7 s={25} c={C7.dim} style={{marginTop: 16}}>Dario Amodei, Big Technology Podcast, 2025</T7></div></div>}
  </Cam3></Stage7>; };
// who keeps their people
const Retain = ({t, dur, c}) => { const B = [['Anthropic', 80, c.pct, 1], ['Google DeepMind', 78, c.dm ?? c.high + .3, 0], ['OpenAI', 67, c.oai, 0], ['Meta', 64, c.meta, 0]]; const W = 600; const on = seg(t, c.eight - .2, c.eight + .3);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 40]}>
    <div style={{...abs(110, 150), ...fadeUp(t, c.stay, .5, 30)}}><Card w={1060} h={620} style={{padding: '34px 46px'}}>
      <Head icon="users-round">Still at the company two years after being hired</Head>
      <div style={{marginTop: 26}}>{B.map(([n, v, at, hot]) => { const k = eo(seg(t, at - .1, at + .9));
        return <div key={n} style={{display: 'flex', alignItems: 'center', height: 104, opacity: t >= at - .2 ? 1 : 0}}>
          <div style={{width: 260}}><T7 s={32} w={hot ? 620 : 500} c={hot ? C7.text : C7.sub}>{n}</T7></div>
          <div style={{width: W * v / 100 * k, height: 50, borderRadius: 10, background: hot ? C7.clay : '#6b675e'}}/>
          <div style={{marginLeft: 20}}><Big v={Math.round(v * k)} pre="" unit="%" s={54} c={hot ? C7.text : C7.sub} uc={hot ? C7.clay : C7.sub}/></div></div>; })}</div>
      <T7 s={24} c={C7.dim} style={{marginTop: 22}}>SignalFire, State of Talent report, May 2025</T7></Card></div>
    <div style={{opacity: on}}>
      <Tile x={1640} y={250} size={130} icon="openai"/><div style={{...abs(1640 - 150, 340), width: 300}}><T7 s={28} w={560} style={{textAlign: 'center'}}>OpenAI</T7></div>
      <Tile x={1640} y={760} size={130} icon="claude" bg={C7.panel2} c={C7.clay}/><div style={{...abs(1640 - 150, 850), width: 300}}><T7 s={28} w={560} style={{textAlign: 'center'}}>Anthropic</T7></div>
      {Array.from({length: 8}, (_, j) => { const p = ((t - c.eight) * .42 + j / 8) % 1; return <div key={j} style={{...abs(1601, 395 + p * 270), width: 22, height: 22, borderRadius: '50%', background: C7.clay, opacity: Math.min(1, p * 6, (1 - p) * 6)}}/>; })}
      {(() => { const p = ((t - c.eight) * .42 + .4) % 1; return <div style={{...abs(1667, 665 - p * 270), width: 22, height: 22, borderRadius: '50%', background: C7.sub, opacity: Math.min(1, p * 6, (1 - p) * 6)}}/>; })()}
      <div style={{...abs(1230, 400), width: 330}}><Big v="8" pre="" unit="×" s={170}/><T7 s={28} c={C7.sub} lh={1.35} style={{marginTop: 12}}>more likely to leave OpenAI for Anthropic than the reverse</T7></div></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- after the blackmail test
const QDEV = 'Would you give an AI access to your computer, if it might report you?';
const Whistle = ({t, dur, c, step = 0}) => { const C = k => c[k] ?? 99;
  const Box = ({at, icon, a, b}) => <div style={{width: 330, height: 190, background: C7.panel, borderRadius: 18, padding: '24px 26px', boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, at, .35, 18)}}><Mask name={icon} size={50} c={C7.sub}/><T7 s={30} w={560} style={{marginTop: 14}}>{a}</T7><T7 s={22} c={C7.dim} style={{marginTop: 4}}>{b}</T7></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={step ? [0, -4] : [5, 0]} z={step ? [-100, 30] : [-230, -100]}>
    <div style={{...abs(110, 140), ...(step ? {} : fadeUp(t, .15, .5, 40))}}><Shot src="vb_whistle" iw={1568} ih={533} crop={385} w={1160} t={t} hl={step ? [{x: 489, y: 133, w: 879, h: 71, at: -1, d: .1}, {x: 375, y: 49, w: 495, h: 71, at: C('back') - .1, d: .5}] : [{x: 489, y: 133, w: 879, h: 71, at: C('auth') - .1, d: .7}]} cap="VentureBeat · May 22, 2025" capAt={step ? -1 : C('same') + .4}/></div>
    {!step && <><div style={{...abs(110, 550), display: 'flex', alignItems: 'center', gap: 22}}>
      <Box at={C('tools') - .2} icon="square-terminal" a="The right tools" b="command-line access"/><div style={fadeIn(t, C('init') - .2, .3)}><T7 s={44} c={C7.dim}>+</T7></div>
      <Box at={C('init') - .2} icon="zap" a="“take initiative”" b="an instruction in the test"/><div style={fadeIn(t, C('crime') - .2, .3)}><T7 s={44} c={C7.dim}>+</T7></div>
      <Box at={C('crime') - .2} icon="triangle-alert" a="A serious crime" b="as the model sees it"/>
      <div style={fadeIn(t, C('auth') - .3, .3)}><Mask name="arrow-right" size={60} c={C7.sub}/></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        {[[C('auth'), 'landmark', 'the authorities'], [C('press'), 'newspaper', 'the press']].map(([at, ic, x]) => <div key={x} style={{display: 'flex', alignItems: 'center', gap: 16, background: C7.panel, borderRadius: 16, padding: '18px 26px', boxShadow: `0 0 0 2px ${C7.clay}`, ...fadeUp(t, at, .3, 14)}}><Mask name={ic} size={44} c={C7.clay}/><T7 s={30} w={560} style={{whiteSpace: 'nowrap'}}>{x}</T7></div>)}</div></div>
      <div style={{...abs(110, 800), ...fadeIn(t, C('tools'), .4)}}><T7 s={25} c={C7.dim}>Claude Opus 4 system card, May 2025 · behaviour seen in test scenarios</T7></div></>}
    {step === 1 && <>
      <div style={{...abs(110, 530), ...fadeUp(t, C('only') - .1, .4, 16)}}><Chip s={34}>Seen only in extreme test setups</Chip></div>
      <div style={{...abs(110, 660), ...fadeUp(t, C('would') - .7, .4, 24)}}><T7 s={26} c={C7.dim} style={{marginBottom: 16}}>What developers asked (paraphrased)</T7><Prompt t={t} w={1560} s={40} text={QDEV} a={C('would')} b={C('report') + .6}/></div></>}
  </Cam3></Stage7>; };
// the danger levels from Part 3 come back: level three is switched on
const Asl3 = ({t, dur, c}) => { const on = eo5(seg(t, c.l3, c.l3 + .35));
  const Lv = ({n, sub, st}) => { const hot = st === 'now' && on > .5; return <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '17px 14px', margin: '0 -14px', borderRadius: 12, background: hot ? hexA(C7.clay, .2) : 'transparent', borderBottom: hot ? '1px solid transparent' : `1px solid ${C7.line}`}}>
    <T7 s={34} w={600} style={{width: 120}}>ASL-{n}</T7><T7 s={24} c={hot ? C7.text : C7.dim} style={{flex: 1}}>{hot ? 'activated, May 2025' : sub}</T7>
    {st === 'ok' ? <Mask name="check" size={40} c={C7.sub}/> : st === 'now' ? <Mask name={hot ? 'shield-check' : 'lock-open'} size={40} c={hot ? C7.clay : C7.sub}/> : <Mask name="lock" size={40} c={C7.dim}/>}</div>; };
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 4]} z={[-230, 50]}>
    <div style={{...abs(1310, 150), ...fadeUp(t, .2, .5, 40)}}><Win w={500} h={470} title="AI Safety Levels"><div style={{padding: '8px 34px'}}>
      <Lv n={1} sub="no meaningful risk" st="ok"/><Lv n={2} sub="models until now" st="ok"/><Lv n={3} sub="needs stronger safeguards" st="now"/><Lv n={4} sub="not yet defined"/></div></Win></div>
    <div style={{...abs(120, 100), ...fadeUp(t, c.same - .3, .5, 40)}}><Shot src="asl3_head" iw={1568} ih={165} w={1120} t={t} cap="anthropic.com · May 22, 2025" capAt={c.same + .3}/></div>
    <div style={{...abs(120, 340), ...fadeUp(t, c.notch - .4, .5, 40)}}><Shot src="asl3_para" iw={1496} ih={334} crop={318} w={1120} t={t} hl={[{x: 536, y: 44, w: 564, h: 54, at: c.l3, d: .6}, {x: 947, y: 185, w: 392, h: 54, at: c.l3 + .9, d: .4}, {x: 41, y: 257, w: 164, h: 52, at: c.l3 + 1.3, d: .2}]}/></div>
    <div style={{...abs(120, 650), display: 'flex', alignItems: 'center', gap: 24, background: C7.panel, borderRadius: 18, padding: '26px 32px', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, c.wmd - .6, .4, 24)}}>
      <Mask name="shield-alert" size={60} c={C7.clay}/><div><T7 s={34} w={560}>Extra protections against weapons misuse</T7><T7 s={25} c={C7.dim} style={{marginTop: 4}}>chemical, biological, radiological and nuclear</T7></div></div>
    <div style={{...abs(120, 840), ...fadeUp(t, c.prec, .4, 16)}}><Chip s={34}>“precautionary and provisional”</Chip><T7 s={24} c={C7.dim} style={{marginTop: 10}}>Anthropic's words</T7></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- Claude plays Pokemon: an abstract tile map, with its reasoning streaming beside it
const TC = {'.': '#2d3a2f', '#': '#7d776c', 'T': '#1e2a22', '=': '#5b564d', 'H': '#8a6a55', 'D': '#d9a066', '~': '#2f4558', ' ': '#161615', 'F': '#3b3a36', 'W': '#5a564e'};
const TOWN = ['TTTTTTT==TTTTTTT', 'T......==......T', 'T.HHH..==..HHH.T', 'T.HDH..==..HDH.T', 'T..=...==...=..T', 'T..==========..T', 'T......==......T', 'T.~~~..==..TT..T', 'T.~~~..==..TT..T', 'T......==......T', 'T......==......T', 'TTTTTTT==TTTTTTT'];
const ROOM = ['                ', '                ', '   WWWWWWWWWW   ', '   WFFFFFFFFW   ', '   WFFFFFFFFW   ', '   WFFFFFFFFW   ', '   WFFFFFFFFW   ', '   WFFFFFFFFW   ', '   WWWWWDWWWW   ', '                ', '                ', '                '];
const WALLM = ['TTTTTTTTTTTTTTTT', 'T..............T', 'T..............T', 'T..............T', 'T..............T', 'T#############.T', 'T..............T', 'T..............T', 'T..............T', 'T..............T', 'T..............T', 'TTTTTTTTTTTTTTTT'];
const TileMap = ({rows, s = 38, px, py, style}) => <div style={{position: 'relative', width: rows[0].length * s, height: rows.length * s, borderRadius: 10, overflow: 'hidden', background: '#101010', ...style}}>
  {rows.map((r, y) => r.split('').map((ch, x) => <div key={`${x}-${y}`} style={{position: 'absolute', left: x * s, top: y * s, width: s - 2, height: s - 2, borderRadius: 4, background: TC[ch] || TC['.']}}/>))}
  {px != null && <div style={{position: 'absolute', left: px * s + s * .12, top: py * s + s * .12, width: s * .72, height: s * .72, borderRadius: s * .2, background: C7.clay, boxShadow: '0 0 0 3px rgba(255,255,255,.9)'}}/>}</div>;
const walk = (pts, u) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let s = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? clamp(s / L[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } s -= L[i]; } return pts[pts.length - 1]; };
const Reasoning = ({t, w = 320}) => { const n = t * 1.3; const base = Math.floor(n);
  return <div style={{width: w}}><div style={{display: 'flex', alignItems: 'center', gap: 12}}><Spark size={30} rot={t * 150}/><T7 s={24} c={C7.sub}>Claude's reasoning, live</T7></div>
    <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16}}>{Array.from({length: 8}, (_, j) => { const i = base - 7 + j; if (i < 0) return <div key={j} style={{height: 14}}/>; const full = (.45 + .55 * rnd(i)) * w; const k = j === 7 ? n - base : 1;
      return <div key={j} style={{width: full * k, height: 14, borderRadius: 7, background: j === 7 ? C7.clay : '#55514a', opacity: .35 + .65 * j / 7}}/>; })}</div></div>; };
const StreamWin = ({t, rows, px, py, over, mapOp = 1}) => <Win w={1060} h={572} title="Claude plays · live stream"><div style={{display: 'flex', gap: 30, padding: '24px 30px'}}>
  <div style={{width: 340}}><Reasoning t={t}/></div>
  <div style={{position: 'relative', opacity: mapOp}}><TileMap rows={rows} px={px} py={py}/>{over}</div></div></Win>;
const SWX = 780, SWY = 270;
const Game = ({t, dur, c}) => { const [px, py] = walk([[3, 4], [3, 5], [7, 5], [7, 1.2]], seg(t, c.game + .3, dur));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -1]} z={[-200, -60]}>
    <div style={{...abs(SWX, SWY), ...fadeUp(t, .15, .5, 40)}}><StreamWin t={t} rows={TOWN} px={px} py={py} mapOp={seg(t, c.game - .4, c.game + .1)}/></div>
    <div style={{...abs(100, SWY), ...fadeUp(t, c.feb - .3, .5, 40)}}><Shot src="tc_pokemon" iw={1308} ih={656} crop={380} w={600} t={t} dark hl={[{x: 62, y: 176, w: 990, h: 74, at: c.stream, d: .6}]} cap="TechCrunch · February 25, 2025" capAt={c.feb + .2}/></div>
    <div style={{...abs(100, 560), width: 600, ...fadeUp(t, c.think - .2, .4, 16)}}><T7 s={32} c={C7.sub} lh={1.35}>Claude 3.7 Sonnet plays Pokémon Red on Twitch, with its reasoning on screen.</T7></div>
    <div style={{...abs(100, 730), display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, c.viewers ?? 99, .35, 14)}}><div style={{width: 18, height: 18, borderRadius: '50%', background: C7.red, opacity: .8 + .2 * Math.sin(t * 5)}}/><T7 s={34} w={560}>about 1,000 watching</T7></div>
  </Cam3></Stage7>; };
const Wall = ({t, dur, c}) => { const ph = t < c.this - .25 ? 0 : t < c.hours - .35 ? 1 : 2;
  const [ax, ay] = walk([[5, 4], [10, 4], [10, 6.6], [5, 6.6], [5, 4]], (t * .2) % 1);
  const bump = t > c.hours + .5 ? Math.abs(Math.sin(t * 5)) * .32 : 0; const stuck = t < c.around;
  const [wx, wy] = stuck ? [6, lerp(9, 6, eo(seg(t, c.hours - .35, c.hours + .5))) + bump] : walk([[6, 6], [14, 6], [14, 3], [9, 3]], eo(seg(t, c.around, c.around + 2.4)));
  const Cap = ({a, b, at}) => <div style={fadeUp(t, at, .4, 16)}><T7 s={50} f="SSerif" lh={1.1}>{a}</T7><T7 s={31} c={C7.sub} lh={1.35} style={{marginTop: 12}}>{b}</T7></div>;
  const over = ph === 1 ? <div style={{position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: 'rgba(11,10,9,.78)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, borderRadius: 10}}>
    {[0, 1, 2].map(i => { const k = eo5(seg(t, c.badges + i * .25, c.badges + i * .25 + .35)); return <div key={i} style={{opacity: k, transform: `scale(${lerp(1.5, 1, k)})`}}><Mask name="award" size={130} c={C7.clay}/></div>; })}</div> : null;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-1, -5]} z={[-60, 60]}>
    <div style={{...abs(SWX, SWY)}}><StreamWin t={t + 20} rows={ph === 0 ? ROOM : ph === 1 ? TOWN : WALLM} px={ph === 0 ? ax : ph === 1 ? 7 : wx} py={ph === 0 ? ay : ph === 1 ? 3 : wy} over={over}/></div>
    <div style={{...abs(100, 380), width: 600}}>
      {ph === 0 && <Cap at={c.early - .1} a="Claude 3.5 Sonnet" b="never found its way out of the first house"/>}
      {ph === 1 && <Cap at={c.this - .2} a="Claude 3.7 Sonnet" b="three gym badges"/>}
      {ph === 2 && <div style={fadeUp(t, c.hours - .3, .4, 16)}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><Mask name="clock" size={54} c={stuck ? C7.clay : C7.sub}/><T7 s={50} f="SSerif" lh={1.1}>Hours in</T7></div>
        <T7 s={31} c={C7.sub} lh={1.35} style={{marginTop: 16}}>{stuck ? 'stuck at a single rock wall' : 'then it goes around'}</T7>
        <div style={{marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap', width: 520}}>{Array.from({length: Math.max(0, Math.min(16, Math.floor((Math.min(t, c.around) - c.hours - .5) / .628)))}, (_, i) => <div key={i} style={{width: 16, height: 16, borderRadius: '50%', background: C7.clay}}/>)}</div></div>}</div>
  </Cam3></Stage7>; };
const Lost = ({t, dur, c}) => { const bump = Math.abs(Math.sin(t * 5)) * .32; const St = ({at, children}) => t < at ? null : <div style={{display: 'flex', gap: '.6em', ...fadeIn(t, at, .2)}}><span style={{color: C7.clay}}>●</span><span>{children}</span></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 60]}>
    <div style={{...abs(110, 260), ...fadeUp(t, .1, .5, 30)}}><Term w={800} h={471} fs={30}><div><span style={{color: C7.dim}}>&gt; </span>build the feature</div>
      <div style={{marginTop: '.8em', display: 'flex', flexDirection: 'column', gap: '.25em'}}><St at={.5}>Read the whole project</St><St at={.9}>Wrote the code</St><St at={1.3}>Ran the tests</St><St at={1.7}>Fixed its own mistake</St></div>
      <div style={{marginTop: '.7em', color: C7.dim, ...fadeIn(t, c.soft, .3)}}>worked for hours, on its own</div></Term>
      <div style={{marginTop: 22, ...fadeIn(t, .6, .4)}}><T7 s={30} c={C7.sub}>At work</T7></div></div>
    <div style={{...abs(1010, 260), ...fadeUp(t, c.lost - .9, .5, 30)}}><div style={{background: C7.panel, borderRadius: 22, padding: 24, boxShadow: '0 60px 140px rgba(0,0,0,.72), 0 0 0 1px rgba(255,255,255,.08)'}}><TileMap rows={WALLM.slice(2, 11)} s={47} px={6} py={4 + bump}/></div>
      <div style={{marginTop: 22, ...fadeIn(t, c.lost - .5, .4)}}><T7 s={30} c={C7.sub}>At play</T7></div></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- after the jobs warning: Jensen Huang, then Davos
const Huang = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
  <div style={{...abs(330, 120), ...fadeUp(t, .15, .5, 40)}}><Shot src="fortune_huang" iw={1390} ih={424} w={1260} t={t} hl={[{x: 44, y: 219, w: 1230, h: 77, at: c.dis - .1, d: .9}]} cap="Fortune · June 11, 2025" capAt={c.weeks + .2}/></div>
  <div style={{...abs(330, 690), display: 'flex', alignItems: 'center', gap: 34}}><div style={fadeUp(t, c.jh - .3, .4, 16)}><AppIcon name="nvidia" size={130}/></div><Lower t={t} at={c.jh - .2} name="Jensen Huang" role="Chief executive of Nvidia · speaking at VivaTech, Paris" s={58}/></div>
</Cam3></Stage7>;
const Charge = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
  <div style={{...abs(110, 280), ...fadeUp(t, c.charge - .3, .5, 30)}}><Card w={830} h={440} style={{padding: '40px 48px'}}><Head icon="nvidia">Jensen Huang's charge</Head>
    <T7 s={54} f="SSerif" lh={1.25} style={{marginTop: 28}}>That Dario believes AI is so scary, <span style={hlspan(t >= c.only)}>only Anthropic should build it</span>.</T7>
    <T7 s={25} c={C7.dim} style={{marginTop: 26}}>Paraphrased from his remarks, June 2025</T7></Card></div>
  <div style={{...abs(980, 280), ...fadeUp(t, c.says - .3, .5, 30)}}><Card w={830} h={440} style={{padding: '40px 48px'}}><Head icon="spark">Anthropic's response</Head>
    <T7 s={54} f="SSerif" lh={1.25} style={{marginTop: 28}}>Dario has <span style={hlspan(t >= c.never)}>never claimed</span> that only Anthropic can build safe and powerful AI.</T7>
    <T7 s={25} c={C7.dim} style={{marginTop: 26}}>Paraphrased from the company's statement</T7></Card></div>
</Cam3></Stage7>;
const Checks = ({t, dur, c}) => { const k = eo(seg(t, c.five - .2, c.nv)); const land = c.bn + 1.0; const X0 = 330, X1 = 1590, Y = 200;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 40]}>
    <div style={{...abs(X0, Y - 2), width: X1 - X0, height: 4, background: C7.line}}/><div style={{...abs(X0, Y - 2), width: (X1 - X0) * k, height: 4, background: C7.clay}}/>
    <div style={{...abs(X0 - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: C7.clay}}/>
    <div style={{...abs(X0 - 250, Y + 40), width: 500, ...fadeIn(t, .2, .4)}}><T7 s={40} f="SSerif" style={{textAlign: 'center'}}>June 2025</T7><T7 s={26} c={C7.sub} style={{textAlign: 'center', marginTop: 8}}>“disagrees with almost everything”</T7></div>
    <div style={{...abs(X1 - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: k >= 1 ? C7.clay : C7.line}}/>
    <div style={{...abs(X1 - 250, Y + 40), width: 500, ...fadeIn(t, c.nv - .2, .4)}}><T7 s={40} f="SSerif" style={{textAlign: 'center'}}>November 2025</T7><T7 s={26} c={C7.sub} style={{textAlign: 'center', marginTop: 8}}>Nvidia invests</T7></div>
    <div style={{...abs(110, 540), ...fadeUp(t, c.nv - .3, .5, 40)}}><Shot src="ant_msnv_head" iw={1568} ih={200} w={980} t={t} cap="anthropic.com · November 18, 2025" capAt={c.nv}/></div>
    <div style={{...abs(1230, 480)}}><Num t={t} at={c.bn - .1} land={land} to={10} s={230}/><div style={{marginTop: 8, ...fadeIn(t, land, .4)}}><T7 s={32} c={C7.sub}>up to, from Nvidia</T7></div></div>
  </Cam3></Stage7>; };
const Davos = ({t, dur, c}) => { const R = ({at, a, flag, la, lb}) => <div style={{display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, at, .35, 16)}}><AppIcon name={a} size={100}/><Mask name="arrow-right" size={46} c={C7.sub}/>
    <Img src={staticFile(`svg/flag_${flag}.svg`)} style={{width: 150, height: 100, objectFit: 'cover', borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,.6)'}}/><div style={{marginLeft: 12}}><T7 s={34} w={560}>{la}</T7><T7 s={25} c={C7.dim} style={{marginTop: 2}}>{lb}</T7></div></div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
    <div style={{...abs(210, 100), ...fadeUp(t, c.davos - .7, .5, 40)}}><Shot src="bb_davos" iw={1568} ih={263} w={1500} t={t} hl={[{x: 608, y: 114, w: 791, h: 57, at: c.nk - 1.0, d: .7}, {x: 422, y: 178, w: 170, h: 50, at: c.nk - .3, d: .3}]} cap="Bloomberg · January 20, 2026 · World Economic Forum, Davos" capAt={c.davos}/></div>
    <div style={{...abs(210, 580), display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(t, .2, .5, 24)}}><Avatar src="a/photos/P01_1.jpg" size={170} pos="46% 24%"/><div><T7 s={52} f="SSerif" w={500} lh={1.1}>Dario Amodei</T7><T7 s={28} c={C7.sub} style={{marginTop: 8}}>CEO of Anthropic</T7></div></div>
    <div style={{...abs(960, 500)}}><R at={c.chips - .2} a="microchip" flag="cn" la="Advanced AI chips" lb="sold to China"/>
      <div style={{margin: '18px 0 18px 30px', ...fadeIn(t, c.nk - 1.3, .3)}}><T7 s={30} c={C7.clay} w={560}>he says, is like</T7></div>
      <R at={c.nk - .9} a="atom" flag="kp" la="Nuclear weapons" lb="sold to North Korea"/></div>
  </Cam3></Stage7>; };

export const V7X5 = {x5_limits: Limits, x5_windsurf: Windsurf, x5_kaplan: Kaplan, x5_revoke: Revoke, x5_study: Study, x5_meta: MetaOffer, x5_retain: Retain, x5_whistle: Whistle, x5_asl3: Asl3,
  x5_game: Game, x5_wall: Wall, x5_lost: Lost, x5_huang: Huang, x5_charge: Charge, x5_checks: Checks, x5_davos: Davos};
