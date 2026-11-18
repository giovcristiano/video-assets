// v7: Part 2 (The Crypto King), rebuilt on real captures + Claude's interface. Scene keys are prefixed v2_ so they never collide with other parts.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {Track} from './h1kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, UserMsg, Reply, Sys, Avatar, Mid, Full, Row, Cal} from './v7kit.jsx';

const SRC = 'anthropic.com · April 29, 2022';
const Chip = ({children, c = C7.sub, bg = '#3a3833', s = 26}) => <div style={{background: bg, borderRadius: s * .5, padding: `${s * .28}px ${s * .7}px`, whiteSpace: 'nowrap'}}><T7 s={s} c={c} w={560}>{children}</T7></div>;
const Ftx = ({h = 44}) => <div style={{background: '#f4f2ea', borderRadius: h * .22, padding: `${h * .22}px ${h * .36}px`, display: 'inline-flex'}}><Img src={staticFile('a/logos/L05.png')} style={{height: h}}/></div>;

// $580M: Anthropic's own announcement, then the number
const R580 = ({t, dur, c}) => { const land = c.m + 1.9;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-230, 60]}>
    <div style={{position: 'absolute', left: 210, top: 110, ...fadeUp(t, .05, .5, 40)}}><Shot src="ant_580_head" iw={1568} ih={216} w={1500} t={t} cap={SRC} capAt={c.apr}/></div>
    <div style={{position: 'absolute', left: 210, top: 420, ...fadeUp(t, c.m - .7, .5, 40)}}><Shot src="ant_580_para" iw={1505} ih={220} w={1500} t={t} hl={[{x: 1012, y: 37, w: 211, h: 44, at: land - .3, d: .5}]}/></div>
    <div style={{position: 'absolute', left: 210, top: 700}}><Num t={t} at={c.m - .1} land={land} to={580} unit="M" s={250}/></div>
  </Cam3></Stage7>; };

// $500M of it from one man: their own sentence, then him
const Sbf7 = ({t, dur, c}) => { const k = eo(seg(t, c.m500 - .1, c.m500 + 1.0));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -4]} z={[-220, 70]}>
    <div style={{...abs(150, 110)}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26, height: 180}}><Num t={t} at={c.m500 - .1} land={c.m500 + 1.0} to={500} unit="M" s={170}/><div style={fadeIn(t, c.m500 + .9, .4)}><T7 s={40} c={C7.sub}>of the $580M</T7></div></div>
      <div style={{marginTop: 22, width: 1000, height: 34, borderRadius: 9, background: '#3a3833', overflow: 'hidden', ...fadeIn(t, .1, .4)}}><div style={{width: `${k * 86.2}%`, height: '100%', background: C7.clay}}/></div>
    </div>
    <div style={{position: 'absolute', left: 150, top: 520, ...fadeUp(t, c.one - .5, .5, 40)}}><Shot src="ant_580_led" iw={1505} ih={295} w={1060} t={t} hl={[{x: 440, y: 90, w: 682, h: 44, at: c.sbf - .1, d: .6}]} cap={SRC} capAt={c.one}/></div>
    <div style={{position: 'absolute', left: 1300, top: 130, ...fadeUp(t, c.sbf - .4, .5, 40)}}><Photo src="a/photos/P03_2.jpg" w={470} h={580} t={t} dur={dur} pos="50% 15%"/>
      <div style={{marginTop: 34}}><Lower t={t} at={c.sbf + .1} name="Sam Bankman-Fried" role="Founder of FTX" s={48}/></div></div>
  </Cam3></Stage7>; };

// "one of the most celebrated young billionaires": the real Fortune headline from that summer
const Celebrated7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-8, 2]} z={[-260, 80]}>
  <div style={{position: 'absolute', left: 170, top: 70, ...fadeUp(t, .05, .45, 40)}}><Shot src="fortune_sbf" iw={1152} ih={740} w={1010} t={t}
    hl={[{x: 678, y: 276, w: 418, h: 86, at: c.cel - .25, d: .35}, {x: 24, y: 362, w: 250, h: 86, at: c.cel + .1, d: .25}, {x: 372, y: 112, w: 390, h: 80, at: c.bil - .2, d: .3}, {x: 24, y: 198, w: 346, h: 80, at: c.bil + .1, d: .3}]}
    cap="Fortune · August 1, 2022" capAt={.4}/></div>
  <div style={{position: 'absolute', left: 1260, top: 190, ...fadeUp(t, .35, .5, 40)}}><Photo src="a/photos/P03_3.jpg" w={520} h={540} t={t} dur={dur} pos="50% 30%" cap="Sam Bankman-Fried, 2022" capAt={.8}/></div>
</Cam3></Stage7>;

// what the money buys: a real data centre, and the line from the announcement
const Compute7 = ({t, dur, c}) => <AbsoluteFill><Full src="a/photos/P21_3.jpg" t={t} dur={dur} from={1.05} to={1.22} dim={.4}/>
  <Cam3 t={t} dur={dur} rx={[3, 0]} ry={[4, -2]} z={[-120, 40]}><div style={{position: 'absolute', left: 210, top: 590, ...fadeUp(t, c.runs - .9, .5, 50)}}>
    <Shot src="ant_580_para" iw={1505} ih={220} w={1500} t={t} hl={[{x: 713, y: 92, w: 664, h: 44, at: c.cp - .5, d: .8}]} cap={SRC} capAt={c.runs - .4}/></div></Cam3></AbsoluteFill>;

// summer 2022: training finishes, it has a name, it answers
const Claude1 = ({t, dur, c}) => { const p = eo(seg(t, .4, c.fin + .3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 3]} z={[-200, 70]}><Mid>
    <Win w={1240} h={730}><div style={{padding: '54px 70px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', ...fadeIn(t, .15, .4)}}><T7 s={30} c={C7.sub}>Training the first model · Summer 2022</T7><T7 s={30} c={p >= 1 ? C7.clay : C7.sub} w={600}>{Math.round(p * 100)}%</T7></div>
      <div style={{marginTop: 16, height: 14, borderRadius: 7, background: '#3a3833', overflow: 'hidden', ...fadeIn(t, .15, .4)}}><div style={{width: `${p * 100}%`, height: '100%', background: C7.clay}}/></div>
      <div style={{marginTop: 66, display: 'flex', alignItems: 'center', gap: 32, ...fadeUp(t, c.cl, .5, 24)}}><Spark size={124} rot={lerp(-120, 0, eo5(seg(t, c.cl, c.cl + .9)))}/><T7 s={150} f="SSerif" w={480} lh={1}>Claude</T7></div>
      <div style={{marginTop: 56, display: 'flex', flexDirection: 'column', gap: 22}}>
        <UserMsg t={t} at={c.works - 1.0} s={34}>Hello?</UserMsg>
        <div style={{opacity: t >= c.works - .2 ? 1 : 0}}><Reply t={t} at={c.works - .2} end={c.works + .9} text="Hello! How can I help you today?" s={40} w={900} spark={false}/></div></div>
    </div></Win></Mid></Cam3></Stage7>; };

// months before ChatGPT: a line between the two dates
const Before7 = ({t, dur, c}) => { const k = eo(seg(t, c.months - .6, c.gpt + .1)); const x0 = 340, x1 = 1580, y = 520;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} z={[-160, 50]}>
    <div style={{...abs(x0, y - 2), width: x1 - x0, height: 4, background: C7.line}}/>
    <div style={{...abs(x0, y - 2), width: (x1 - x0) * k, height: 4, background: C7.clay}}/>
    <div style={{...abs(x0 - 62, y - 62), ...fadeIn(t, .1, .3)}}><Spark size={124}/></div>
    <div style={{...abs(x0 - 260, y + 100), width: 520, ...fadeIn(t, .2, .4)}}><T7 s={46} f="SSerif" style={{textAlign: 'center'}}>Claude is working</T7><T7 s={28} c={C7.sub} style={{textAlign: 'center', marginTop: 10}}>Summer 2022</T7></div>
    <div style={{...abs(x1 - 58, y - 58), width: 116, height: 116, borderRadius: '50%', background: C7.panel2, boxShadow: `0 0 0 2px ${C7.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: seg(t, c.gpt - .25, c.gpt + .15)}}><Mask name="openai" size={70} c={C7.text}/></div>
    <div style={{...abs(x1 - 260, y + 100), width: 520, ...fadeIn(t, c.gpt, .4)}}><T7 s={46} f="SSerif" style={{textAlign: 'center'}}>ChatGPT launches</T7><T7 s={28} c={C7.sub} style={{textAlign: 'center', marginTop: 10}}>November 30, 2022</T7></div>
    <div style={{...abs((x0 + x1) / 2 - 200, y - 86), width: 400, ...fadeIn(t, c.months - .1, .4)}}><T7 s={32} c={C7.clay} w={560} style={{textAlign: 'center'}}>months earlier</T7></div>
  </Cam3></Stage7>; };

// it works, and it stays switched off
const Hold7 = ({t, dur, c}) => { const k3 = t < c.not ? .45 * eo(seg(t, c.not - 1.2, c.not - .3)) : .45 * (1 - eo5(seg(t, c.not, c.not + .18))); const off = t >= c.not + .2;
  return <Stage7 t={t} light={off ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[6, -3]} z={[-200, 90]}><Mid>
    <Win w={1300} h={596} title="Claude"><div style={{padding: '10px 70px'}}>
      <Row t={t} at={.2} label="Trained" sub="Summer 2022" k={eo5(seg(t, .55, .8))} w={1160} s={48}/>
      <Row t={t} at={.4} label="Working chatbot" sub="it can hold a conversation" k={eo5(seg(t, 1.2, 1.45))} w={1160} s={48}/>
      <Row t={t} at={.6} label="Released to the public" sub={off ? 'Held back' : 'not yet'} subc={off ? C7.red : C7.dim} k={k3} w={1160} s={48} last/>
    </div></Win></Mid></Cam3></Stage7>; };

// the race, drawn the way Part 1 drew it. stage 0: everyone still on the start line
const LANES = [{c: '#8a8076', s: 44, dy: -84}, {c: C7.sub, s: 52, dy: 0, icon: 'openai'}, {c: '#8a8076', s: 44, dy: 84}];
const Reason7 = ({t, dur, c}) => { const Y = 770, X0 = 300, X1 = 1680; const on = seg(t, c.fear + .3, c.fear + 1.0);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 1]} ry={[-4, 3]} z={[-200, 60]}>
    <div style={{...abs(260, 90), width: 1420}}>
      <div style={fadeIn(t, .2, .4)}><T7 s={32} c={C7.sub}>Why it stayed in the lab</T7></div>
      <div style={{display: 'flex', gap: 28, marginTop: 34, opacity: t >= c.test - .3 ? 1 : 0}}><T7 s={58} f="SSerif" c={C7.dim} lh={1.42}>1.</T7><Reply t={t} at={c.test - .2} end={c.test + .9} text="More safety testing." s={58} w={1250} spark={false}/></div>
      <div style={{display: 'flex', gap: 28, marginTop: 18, opacity: t >= c.fear - .3 ? 1 : 0}}><T7 s={58} f="SSerif" c={C7.dim} lh={1.42}>2.</T7><Reply t={t} at={c.fear - .2} end={c.prev + 1.3} text="Fear of starting the race it was created to prevent." s={58} w={1280} spark={false} hl={[{a: 3, b: 4, at: c.prev + 1.5}]}/></div>
    </div>
    <div style={{opacity: on}}>
      <div style={{...abs(X0 + 62, Y - 150), width: 4, height: 400, background: C7.line}}/>
      <Track t={t} y={Y} x0={X0} x1={X1} runners={[...LANES.map(l => ({...l, pos: 0, v: .02})), {c: C7.clay, icon: 'claude', s: 110, pos: 0, dy: 190, v: .02}]}/>
      <div style={{...abs(X0 + 90, Y - 150)}}><T7 s={28} c={C7.sub}>start line</T7></div>
      <div style={{...abs(X0 + 100, Y + 190 - 22)}}><T7 s={34} c={C7.clay} w={600}>Anthropic</T7></div>
    </div>
  </Cam3></Stage7>; };
// the race starts anyway; later, Anthropic finally moves, far behind
const Without7 = ({t, dur, c}) => { const Y = 520, X0 = 300, X1 = 1680; const go = Math.max(0, t - c.started); const X = p => lerp(X0, X1, clamp(p));
  const pos = v => clamp(v * (1 - Math.exp(-go / 4.2)) * 1.06); const lead = pos(.86); const sp = clamp(.26 * eo(seg(t, c.catch - .2, dur + 1.5)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} ry={[3, -3]} z={[120, 300]}>
    <div style={{...abs(X0 + 62, Y - 150), width: 4, height: 400, background: C7.line}}/>
    <div style={{...abs(X0 + 90, Y - 150)}}><T7 s={28} c={C7.sub}>start line</T7></div>
    <Track t={t} y={Y} x0={X0} x1={X1} runners={[{...LANES[0], pos: pos(.7), v: go > 0 ? .7 : .02}, {...LANES[1], pos: lead, v: go > 0 ? .9 : .02}, {...LANES[2], pos: pos(.62), v: go > 0 ? .6 : .02}, {c: C7.clay, icon: 'claude', s: 110, pos: sp, dy: 190, v: sp > 0 ? .5 : .02}]}/>
    <div style={{...abs(X(lead) - 150, Y - 172), width: 300, ...fadeIn(t, c.started + .5, .4)}}><T7 s={30} c={C7.text} w={560} style={{textAlign: 'center'}}>ChatGPT</T7></div>
    <div style={{...abs(X(sp) + 86, Y + 190 - 22), ...fadeIn(t, .1, .3)}}><T7 s={34} c={C7.clay} w={600}>Anthropic</T7></div>
    {t > c.catch + .4 && <><div style={{...abs(X(sp) + 60, Y + 310), width: (X(lead) - X(sp) - 60) * eo(seg(t, c.catch + .4, c.catch + 1.2)), height: 3, background: C7.line}}/>
      <div style={{...abs((X(sp) + X(lead)) / 2 - 150, Y + 326), width: 300, ...fadeIn(t, c.catch + 1.0, .4)}}><T7 s={28} c={C7.sub} style={{textAlign: 'center'}}>the gap</T7></div></>}
  </Cam3></Stage7>; };

// November 2022: two dates, 19 days apart
const NOV = {title: 'November 2022', days: 30, first: 1};
const Nov7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 1]} ry={[-5, 3]} z={[-220, 60]}><Mid>
  <div><Cal t={t} {...NOV} w={880} marks={{11: {at: c.two, c: C7.red}, 30: {at: c.two + .35, c: C7.text}}}/>
    <div style={{marginTop: 18, height: 40, ...fadeIn(t, c.three, .4)}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>19 days apart</T7></div></div></Mid></Cam3></Stage7>;

// the 11th: FTX files for bankruptcy (real headline), and how prosecutors later described it (their words)
const Collapse7 = ({t, dur, c}) => <Stage7 t={t} light={C7.red} k={.05}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-200, 70]}>
  <div style={{...abs(120, 110)}}><Cal t={t} {...NOV} w={430} marks={{11: {at: -1, c: C7.red, fill: true}}}/></div>
  <div style={{position: 'absolute', left: 640, top: 130, ...fadeUp(t, c.ftx - .25, .45, 40)}}><Shot src="ftx_bankrupt2" iw={1340} ih={320} w={1140} t={t} hl={[{x: 1012, y: 118, w: 290, h: 85, at: c.ftx + .25, d: .3}, {x: 45, y: 205, w: 385, h: 92, at: c.ftx + .5, d: .3}]} cap="Yahoo Finance · November 11, 2022" capAt={c.ftx}/></div>
  <div style={{position: 'absolute', left: 120, top: 640, ...fadeUp(t, c.fraud - .7, .5, 40)}}><Shot src="doj_quote" iw={1568} ih={132} crop={112} w={2060} t={t} hl={[{x: 592, y: 30, w: 644, h: 38, at: c.fraud - .1, d: .7}]} cap="U.S. Department of Justice · press release, March 28, 2024" capAt={c.fraud - .3}/></div>
</Cam3></Stage7>;

// arrested, then 25 years: the Justice Department's own release
const Prison7 = ({t, dur, c}) => { const land = c.y25 + .9;
  return <Stage7 t={t} light="#3a4a8a" k={.07}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-220, 70]}>
    <div style={{position: 'absolute', left: 210, top: 80, ...fadeUp(t, .05, .4, 30)}}><Shot src="doj_seal" iw={760} ih={212} w={470} t={t} radius={10}/></div>
    <div style={{...abs(730, 118), ...fadeUp(t, c.arr - .1, .4, 16)}}><T7 s={44} f="SSerif" lh={1.1}>Arrested</T7><T7 s={28} c={C7.sub} style={{marginTop: 6}}>December 12, 2022</T7></div>
    <div style={{position: 'absolute', left: 210, top: 290, ...fadeUp(t, c.y25 - 1.3, .5, 40)}}><Shot src="doj_25_head" iw={1568} ih={388} w={1500} t={t} hl={[{x: 1068, y: 73, w: 227, h: 77, at: land - .25, d: .4}]}/></div>
    <div style={{position: 'absolute', left: 210, top: 730, display: 'flex', alignItems: 'baseline', gap: 30}}><Num t={t} at={c.y25 - .2} land={land} to={25} pre="" unit="" s={230}/><div style={fadeIn(t, land - .2, .4)}><T7 s={64} f="SSerif" c={C7.sub}>years in prison</T7></div></div>
  </Cam3></Stage7>; };

// one of the biggest shareholders is now a bankrupt exchange
const Holder = ({t, at, name, sub, logo, chip, bad}) => <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '26px 30px', borderRadius: 18, background: bad ? hexA(C7.red, .12) : 'transparent', boxShadow: bad ? `0 0 0 2px ${hexA(C7.red, .7)}` : `0 0 0 1px ${C7.line}`, ...fadeUp(t, at, .35, 16)}}>
  {logo || <div style={{width: 70, height: 70, borderRadius: '50%', background: '#55514a'}}/>}
  <div><T7 s={40} w={540}>{name}</T7>{sub && <T7 s={25} c={C7.dim} style={{marginTop: 4}}>{sub}</T7>}</div>
  <div style={{marginLeft: 'auto'}}>{chip}</div></div>;
const Shareholder7 = ({t, dur, c}) => { const bad = t >= c.bank;
  return <Stage7 t={t} light={bad ? C7.red : C7.clay}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 3]} z={[-200, 80]}><Mid>
    <Win w={1240} h={556} title="Anthropic · Shareholders"><div style={{padding: '34px 50px', display: 'flex', flexDirection: 'column', gap: 22}}>
      <Holder t={t} at={.25} name="Founders and employees" chip={<Chip>Holding</Chip>}/>
      <Holder t={t} at={.5} name="FTX" sub="put in $500M of the $580M round" logo={<Ftx h={34}/>} bad={bad} chip={bad ? <Chip c="#fff" bg={C7.red}>Bankrupt</Chip> : <Chip>Holding</Chip>}/>
      <Holder t={t} at={.75} name="Other investors" chip={<Chip>Holding</Chip>}/>
    </div></Win></Mid></Cam3></Stage7>; };

// the 30th: OpenAI's own post
const Gpt7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-200, 80]}>
  <div style={{...abs(150, 250)}}><Cal t={t} {...NOV} w={600} marks={{11: {at: -1, c: C7.red}, 30: {at: c.d30 - .1, c: C7.text, fill: true, tc: '#141413'}}}/></div>
  <div style={{position: 'absolute', left: 850, top: 380, ...fadeUp(t, c.gpt - .35, .5, 50)}}><Shot src="oai_chatgpt_head" iw={1240} ih={300} w={960} t={t} dark cap="openai.com" capAt={c.gpt}/></div>
</Cam3></Stage7>;

// a million users in five days: Altman's own post, then the counter
const Million7 = ({t, dur, c}) => { const land = c.five + .5; const W = 1180, sc = W / 1168; const d = Math.min(5, Math.floor(lerp(0, 5.99, eo(seg(t, c.mil - .3, land)))));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 3]} z={[-220, 70]}>
    <div style={{position: 'absolute', left: 330, top: 110, width: W + 80, background: '#000', borderRadius: 24, padding: '34px 40px 40px', boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px #2f3336', ...fadeUp(t, .05, .45, 40)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Avatar src="a/photos/P04_1.jpg" size={92} pos="52% 28%" ring="#2f3336"/><Img src={staticFile('a/shots/x_sama_name.png')} style={{height: 92}}/></div>
      <div style={{marginTop: 22}}><Shot bare src="x_sama_text" iw={1168} ih={80} w={W} t={t} dark hl={[{x: 810, y: 16, w: 236, h: 50, at: c.mil, d: .5}]}/></div>
      <div style={{marginTop: 18}}><T7 s={25} c={C7.dim}>Sam Altman on X · December 2022</T7></div>
    </div>
    <div style={{position: 'absolute', left: 330, top: 520, display: 'flex', alignItems: 'baseline', gap: 30}}><Num t={t} at={c.mil - .3} land={land} to={1000000} pre="" unit="" s={190}/><div style={fadeIn(t, c.mil, .4)}><T7 s={56} f="SSerif" c={C7.sub}>users</T7></div></div>
    <div style={{position: 'absolute', left: 340, top: 760, display: 'flex', gap: 16, alignItems: 'center', ...fadeIn(t, c.mil - .2, .4)}}>{[1, 2, 3, 4, 5].map(i => <div key={i} style={{width: 150, height: 16, borderRadius: 8, background: i <= d ? C7.clay : '#3a3833'}}/>)}
      <T7 s={34} c={d >= 5 ? C7.text : C7.sub} w={560} style={{marginLeft: 14}}>{Math.max(1, d)} {d > 1 ? 'days' : 'day'}</T7></div>
    <div style={{position: 'absolute', left: 1330, top: 880, display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.face, .5, 20)}}><Mask name="openai" size={84} c={C7.text}/><T7 s={64} f="SSerif">OpenAI</T7></div>
  </Cam3></Stage7>; };

// what happened to the stake: sold in 2024, in two sales
const Stake7 = ({t, dur, c}) => { const land = c.bn + 1.5;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-230, 60]}>
    <div style={{...abs(170, 110), display: 'flex', alignItems: 'center', gap: 24, ...fadeIn(t, .2, .4)}}><Ftx h={38}/><T7 s={38} c={C7.sub}>and its stake in Anthropic</T7></div>
    <div style={{position: 'absolute', left: 170, top: 250, ...fadeUp(t, c.sold - .25, .5, 40)}}><Shot src="bb_884" iw={1348} ih={284} crop={270} w={980} t={t} dark hl={[{x: 132, y: 188, w: 390, h: 74, at: c.sold + 1.3, d: .5}]} cap="Bloomberg, via Yahoo Finance · March 26, 2024" capAt={c.sold}/></div>
    <div style={{position: 'absolute', left: 1240, top: 250, width: 520, display: 'flex', flexDirection: 'column', gap: 0}}>
      {[['March 2024', '$884M', c.bn - 1.0], ['June 2024', 'about $450M', c.bn - .6]].map(([a, b, at]) => <div key={a} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 0', borderBottom: `1px solid ${C7.line}`, ...fadeUp(t, at, .35, 14)}}><T7 s={34} c={C7.sub}>{a}</T7><T7 s={40} w={600}>{b}</T7></div>)}
      <div style={{marginTop: 26, ...fadeIn(t, c.bn - .2, .3)}}><T7 s={28} c={C7.dim}>Sold for a total of about</T7></div>
    </div>
    <div style={{position: 'absolute', left: 1230, top: 520}}><Num t={t} at={c.bn - .1} land={land} from={.88} to={1.3} dec={1} s={230}/></div>
    <div style={{position: 'absolute', left: 170, top: 820, display: 'flex', alignItems: 'center', gap: 22, ...fadeUp(t, c.rep - .2, .5, 20)}}><Mask name="users" size={56} c={C7.clay}/><T7 s={44} f="SSerif">Paid out to the people FTX owed</T7></div>
  </Cam3></Stage7>; };

// what it might be worth now: the headline that was out of focus at the end of Part 1
const Tens7 = ({t, dur, c}) => { const k = eo(seg(t, c.tens - .2, c.tens + 1.6)); const W = 1360;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 3]} z={[-240, 70]}>
    <div style={{position: 'absolute', left: 280, top: 100, ...fadeUp(t, .1, .5, 40)}}><Shot src="ftx500" iw={1250} ih={290} w={W} t={t} hl={[{x: 540, y: 196, w: 375, h: 74, at: c.tens + .1, d: .6}]} cap="Yahoo Finance · November 16, 2026" capAt={.5}/></div>
    <div style={{...abs(280, 590), width: W}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, ...fadeIn(t, .6, .4)}}><div style={{width: W * 1.3 / 35, height: 44, borderRadius: 8, background: C7.sub}}/><T7 s={36} c={C7.sub}>sold for $1.3B in 2024</T7></div>
      <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 46}}><div style={{width: W * .82 * k, height: 44, borderRadius: 8, background: C7.clay, opacity: k > 0 ? 1 : 0}}/><div style={fadeIn(t, c.tens + 1.2, .4)}><T7 s={36} c={C7.text} w={560}>about $35B</T7></div></div>
      <div style={{marginTop: 16, ...fadeIn(t, c.tens + 1.4, .4)}}><T7 s={25} c={C7.dim}>press estimate of the same stake today</T7></div>
    </div>
  </Cam3></Stage7>; };

export const V7P2 = {v2_r580: R580, v2_sbf: Sbf7, v2_celebrated: Celebrated7, v2_compute: Compute7, v2_claude1: Claude1, v2_before: Before7, v2_hold: Hold7, v2_reason: Reason7, v2_nov: Nov7, v2_collapse: Collapse7,
  v2_prison: Prison7, v2_shareholder: Shareholder7, v2_gpt: Gpt7, v2_million: Million7, v2_without: Without7, v2_stake: Stake7, v2_tens: Tens7};
