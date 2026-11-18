// v7: cold open + Part 1, rebuilt from Gio's notes: real captures, Claude's interface, clean type, colour photos, no invented pictures.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {K, Clip, Tx, Mask, P, abs, GlowMap, ll, Net} from './v6kit.jsx';
import {Track} from './h1kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, Prompt, UserMsg, Reply, Sys, Toggle, Avatar, Thinking, Toast} from './v7kit.jsx';

const Mid = ({children, style}) => <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', ...style}}>{children}</AbsoluteFill>;
const CN = ll(104, 35), RU = ll(95, 61), WORLD = ll(62, 36), SFp = ll(-122.42, 37.77);
const Full = ({src, vid, t, dur, from = 1.03, to = 1.12, pos = '50% 50%', dim = .25, vfrom = 0}) => <AbsoluteFill style={{background: '#000'}}>
  <AbsoluteFill style={{transform: `scale(${lerp(from, to, clamp(t / dur))})`}}>{vid ? <Clip src={`a/video/${vid}.mp4`} from={vfrom}/> : <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>}</AbsoluteFill>
  <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim * .5}) 0%, rgba(0,0,0,${dim * .3}) 50%, rgba(0,0,0,${Math.min(.85, dim + .45)}) 100%)`}}/></AbsoluteFill>;

// ------------------------------------------------------------------ COLD OPEN
// 1. February 27, 2026: the day ticks up and stops
const Date7 = ({t, dur, c}) => { const a = c.L_co1 - .1, b = c.L_co1 + .95; const d = Math.round(lerp(21, 27, eo(seg(t, a, b))));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[7, 0]} z={[-160, 60]}><Mid>
    <div style={fadeIn(t, .15, .5)}><T7 s={34} c={C7.dim} w={500} ls={3}>Friday</T7></div>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 28, marginTop: 14, ...fadeIn(t, .25, .5)}}>
      <T7 s={150} f="SSerif" w={480} lh={1}>February</T7><T7 s={150} w={700} lh={1} c={t >= b ? C7.clay : C7.text} style={{minWidth: 190, textAlign: 'center'}}>{d}</T7><T7 s={150} f="SSerif" w={480} lh={1}>2026</T7></div>
  </Mid></Cam3></Stage7>; };

// 2. the actual post. camera pushes in and settles on the order itself
const Order7 = ({t, dur, c}) => { const W = 1480, sc = W / 1726; const down = eio(seg(t, c.every - 1.25, c.every - .15));
  return <Stage7 t={t} light="#3a3f8a" k={.09}><Cam3 t={t} dur={dur} rx={[8, 1]} ry={[-9, 2]} z={[-250, 150]}>
    <div style={{position: 'absolute', left: (1920 - W) / 2, top: lerp(70, -330, down)}}>
      <Shot src="trump_post" iw={1726} ih={1340} w={W} t={t} dark radius={22}
        hl={[{x: 459, y: 664, w: 390, h: 44, at: c.every, d: .5}, {x: 32, y: 720, w: 935, h: 44, at: c.imm, d: .9}]}/></div>
  </Cam3></Stage7>; };

// 3. the Pentagon, a week later (real photo)
const Pentagon7 = ({t, dur, c}) => <AbsoluteFill><Full src="a/photos/P10_1.jpg" t={t} dur={dur} from={1.04} to={1.16} dim={.2}/>
  <div style={{...abs(110, 850)}}><Lower t={t} at={.35} name="The Pentagon" role="March 5, 2026"/></div></AbsoluteFill>;

// 4. the real headline, then the map
const Risk7 = ({t, dur, c}) => { const m0 = c.adv - 1.5; const RED = '#b8483e';
  return <AbsoluteFill style={{background: C7.bg}}>
    {t < m0 + .5 && <AbsoluteFill style={{opacity: 1 - seg(t, m0, m0 + .45)}}><Stage7 t={t}><Cam3 t={t} dur={m0 + .5} rx={[6, 0]} ry={[8, -3]} z={[-170, 110]}><Mid>
      <Shot src="npr_scr" iw={1568} ih={529} w={1460} t={t} hl={[{x: 545, y: 258, w: 915, h: 92, at: c.supply, d: .7}]} cap="NPR · The Associated Press · March 5, 2026" capAt={.5}/></Mid></Cam3></Stage7></AbsoluteFill>}
    {t > m0 && <AbsoluteFill style={{opacity: seg(t, m0, m0 + .5)}}><Stage7 t={t} light={C7.red} k={.05}>
      <GlowMap t={t} keys={[[m0, WORLD[0], WORLD[1], 1.12], [c.adv + .9, WORLD[0] + 40, WORLD[1], 1.3], [c.cn + .15, CN[0], CN[1], 3.4], [c.ru - .25, CN[0], CN[1], 3.5], [c.ru + .25, RU[0], RU[1], 2.6], [dur, RU[0], RU[1], 2.7]]}
        hl={{'156': {c: RED, at: m0 + .4, off: c.cn + .5}, '643': {c: RED, at: m0 + .7, off: c.ru + .5}, '364': {c: RED, at: m0 + 1.0}, '408': {c: RED, at: m0 + 1.3}}}
        strikes={[{x: CN[0], y: CN[1], r: 42, at: c.cn}, {x: RU[0], y: RU[1] - 6, r: 52, at: c.ru}]}/>
      {t > c.cn - .3 && t < c.ru - .25 && <Mid style={{paddingBottom: 330, ...fadeIn(t, c.cn - .3, .3)}}><T7 s={48} w={600} style={{textShadow: '0 4px 30px #000'}}>China</T7></Mid>}
      {t > c.ru + .15 && <Mid style={{paddingBottom: 360, ...fadeIn(t, c.ru + .15, .3)}}><T7 s={48} w={600} style={{textShadow: '0 4px 30px #000'}}>Russia</T7></Mid>}
    </Stage7></AbsoluteFill>}
  </AbsoluteFill>; };

// 5. fly to San Francisco, land on real footage
const SF7 = ({t, dur, c}) => { const land = c.sf + .1, real = land + .35;   // v7.1: the city arrives sooner and the line runs straight into the next one
  return <AbsoluteFill style={{background: C7.bg}}>
    <Stage7 t={t}><GlowMap t={t} keys={[[0, RU[0], RU[1], 2.7], [land, SFp[0], SFp[1], 11], [dur, SFp[0], SFp[1], 16]]} states hl={{'156': {c: K.red, at: -9, off: -9}, '643': {c: K.red, at: -9, off: -9}}} pins={[{x: SFp[0], y: SFp[1], at: land, c: C7.clay}]}/></Stage7>
    {t > real - .05 && <AbsoluteFill style={{opacity: seg(t, real, real + .6)}}><Full vid="V01_pexels_1" t={t - real} dur={9} from={1.04} to={1.2} dim={.15}/>
      <div style={{...abs(110, 850)}}><Lower t={t} at={real + .3} name="San Francisco" role="California"/></div></AbsoluteFill>}
  </AbsoluteFill>; };
// 6. "here's the crazy part": the same shot keeps moving, nothing on screen
const SFREAL = 1.1;   // how much of the shot the previous scene has already played (scene length minus the moment the city appears)
const Crazy7 = ({t, dur, c}) => <AbsoluteFill><Full vid="V01_pexels_1" t={t + SFREAL} dur={9} from={1.04} to={1.2} dim={.15 + .5 * seg(t, dur - .9, dur)} vfrom={SFREAL}/>
  <div style={{...abs(110, 850), opacity: 1 - seg(t, 1.5, 2.0)}}><Lower t={t + SFREAL} at={.3} name="San Francisco" role="California"/></div></AbsoluteFill>;

// 7. $965B, with the real headline under it
const MONTHS = [['March', 31], ['April', 30], ['May', 31]];
const Val7 = ({t, dur, c}) => { const land = c.nine + 1.7; const k = eio(seg(t, .25, c.investors + .7)); const up = eo(seg(t, c.nine - .7, c.nine - .1));
  let day = Math.round(lerp(5, 5 + 84, k)), mi = 0; while (mi < 2 && day > MONTHS[mi][1]) { day -= MONTHS[mi][1]; mi++; }
  return <Stage7 t={t} k={.07}><Cam3 t={t} dur={dur} rx={[5, 0]} z={[-180, 70]}>
    <div style={{position: 'absolute', left: 0, right: 0, top: lerp(380, 120, up), display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${lerp(1, .42, up)})`, transformOrigin: '50% 0'}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26, ...fadeIn(t, .1, .4)}}><T7 s={150} f="SSerif" w={480} lh={1} style={{minWidth: 440, textAlign: 'right'}}>{MONTHS[mi][0]}</T7><T7 s={150} w={700} lh={1} c={k >= 1 ? C7.clay : C7.text} style={{minWidth: 200}}>{day}</T7></div>
      <div style={{width: 900, height: 4, background: C7.line, marginTop: 44, position: 'relative', opacity: 1 - up}}><div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${100 * k}%`, background: C7.clay}}/></div>
      <div style={{width: 900, display: 'flex', justifyContent: 'space-between', marginTop: 18, opacity: 1 - up}}><T7 s={30} c={C7.sub}>March 5 · labelled a supply chain risk</T7><div style={fadeIn(t, c.investors + .5, .4)}><T7 s={30} c={C7.text} w={600}>84 days later</T7></div></div>
    </div>
    <Mid style={{paddingBottom: 40}}><Num t={t} at={c.nine - .1} land={land} to={965} s={340}/></Mid>
    <div style={{position: 'absolute', left: 460, top: 760, ...fadeUp(t, land + .1, .5, 40)}}><Shot src="ap_965" iw={1280} ih={366} w={1000} crop={300} t={t} hl={[{x: 608, y: 138, w: 596, h: 56, at: land + .5, d: .6}]}/></div>
  </Cam3></Stage7>; };

// 8. title: the real wordmark
const Title7 = ({t, dur, c}) => { const a = c.anthropic - .15;
  return <Stage7 t={t} k={.1}><Cam3 t={t} dur={dur} z={[-220, 160]}><Mid>
    <Img src={staticFile('a/shots/ant_wordmark.png')} style={{width: 900, opacity: seg(t, a, a + .6), filter: 'drop-shadow(0 10px 50px rgba(0,0,0,.6))'}}/>
  </Mid></Cam3></Stage7>; };

// 9. founded on fear (their own words) ... and what it became (a real headline)
const Fear7 = ({t, dur, c}) => { const sw = seg(t, c.then - .5, c.then - .1);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, -1]} ry={[6, -5]} z={[-120, 110]}>
    <Mid style={{opacity: 1 - sw}}><Shot src="ant_core_para" iw={1518} ih={455} w={1500} t={t} hl={[{x: 500, y: 266, w: 668, h: 44, at: c.scared - .2, d: .7}]} cap="Anthropic, “Core views on AI safety”" capAt={.4}/></Mid>
    {sw > 0 && <Mid style={{opacity: sw}}><Shot src="overtook" iw={1170} ih={255} w={1500} t={t} hl={[{x: 290, y: 176, w: 500, h: 58, at: c.powerful, d: .6}]}/></Mid>}
  </Cam3></Stage7>; };
const Black7 = () => <AbsoluteFill style={{background: '#000'}}/>;

// ------------------------------------------------------------------ PART 1
// back to 2020: the year rolls back over OpenAI's old office (real photo)
const Y2020 = ({t, dur, c}) => { const a = c.L_c1a + .6, b = c.openai - .2; const y = Math.round(lerp(2026, 2020, eio(seg(t, a, b))));
  return <AbsoluteFill><Full src="a/photos/P13_3.jpg" t={t} dur={dur} from={1.16} to={1.04} dim={.35} pos="50% 55%"/>
    <div style={{...abs(110, 120)}}><T7 s={190} w={740} lh={1} c={t >= b ? C7.text : C7.sub} style={{textShadow: '0 10px 60px rgba(0,0,0,.7)'}}>{y}</T7></div>
    <div style={{...abs(110, 850)}}><Lower t={t} at={c.openai} name="OpenAI" role="Pioneer Building, San Francisco"/></div></AbsoluteFill>; };

const Dario7 = ({t, dur, c}) => <Stage7 t={t} cx={32}><Cam3 t={t} dur={dur} ry={[9, -2]} z={[-160, 60]}>
  <div style={{...abs(250, 150), ...fadeUp(t, .05, .5, 50)}}><Photo src="a/photos/P01_1.jpg" w={600} h={780} t={t} dur={dur} pos="50% 20%"/></div>
  <div style={{...abs(980, 440)}}><Lower t={t} at={.5} name="Dario Amodei" role="Vice President of Research, OpenAI" s={92}/></div>
</Cam3></Stage7>;

// GPT-2 and GPT-3: his name on the real paper, then how fast the models grew
const BARS = [['GPT', '2018', 117, 'M', .117], ['GPT-2', '2019', 1.5, 'B', 1.5], ['GPT-3', '2020', 175, 'B', 175]];
const Gpt7 = ({t, dur, c}) => { const sw = seg(t, c.bigger - .6, c.bigger - .2);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-6, 4]} z={[-200, 60]}>
    <Mid style={{opacity: 1 - sw}}><Shot src="arxiv_gpt3" iw={1568} ih={352} w={1560} t={t} hl={[{x: 166, y: 284, w: 174, h: 34, at: c.gpt3 + .3, d: .5}]} cap="arXiv, May 2020 · the GPT-3 paper" capAt={.4}/></Mid>
    {sw > 0 && <AbsoluteFill style={{opacity: sw}}>
      <div style={{...abs(250, 150)}}><Label t={t} at={c.bigger - .4} s={32}>Size of the model (parameters)</Label></div>
      {BARS.map(([n, y, v, u, bn], i) => { const at = c.bigger - .2 + i * (c.data - c.bigger + .2) / 2; const k = eo(seg(t, at, at + 1.1)); const top = 290 + i * 210;
        return <div key={i} style={{opacity: seg(t, at - .1, at + .2)}}>
          <div style={{...abs(250, top)}}><T7 s={54} f="SSerif" w={520} lh={1}>{n}</T7><T7 s={26} c={C7.dim} style={{marginTop: 8}}>{y}</T7></div>
          <div style={{...abs(540, top + 8), width: Math.max(6, 1000 * bn / 175) * k, height: 64, background: i === 2 ? C7.clay : C7.sub, borderRadius: 6}}/>
          <div style={{...abs(540 + Math.max(6, 1000 * bn / 175) * k + 26, top - 4)}}><Num t={t} at={at} land={at + 1.1} to={v} dec={v < 10 ? 1 : 0} pre="" unit={u} s={78}/></div></div>; })}
    </AbsoluteFill>}
  </Cam3></Stage7>; };

const Siblings7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} z={[-200, 70]}>
  <div style={{...abs(300, 190), display: 'flex', flexDirection: 'column', alignItems: 'center', width: 540, ...fadeUp(t, .05, .5, 40)}}><Avatar src="a/photos/P01_1.jpg" size={400} pos="46% 24%"/>
    <T7 s={64} f="SSerif" w={500} style={{marginTop: 38}}>Dario Amodei</T7><T7 s={32} c={C7.sub} style={{marginTop: 8, textAlign: 'center'}}>VP of Research</T7></div>
  <div style={{...abs(850, 380), width: 220, opacity: seg(t, c.daniela - .2, c.daniela + .3)}}><div style={{height: 2, background: C7.line}}/><T7 s={26} c={C7.dim} style={{textAlign: 'center', marginTop: 12}}>siblings</T7></div>
  <div style={{...abs(1080, 190), display: 'flex', flexDirection: 'column', alignItems: 'center', width: 540, ...fadeUp(t, c.daniela - .15, .5, 40)}}><Avatar src="a/photos/daniela.jpg" size={400} pos="50% 40%"/>
    <T7 s={64} f="SSerif" w={500} style={{marginTop: 38}}>Daniela Amodei</T7><div style={fadeIn(t, c.safety, .4)}><T7 s={32} c={C7.sub} style={{marginTop: 8, textAlign: 'center'}}>VP of Safety and Policy</T7></div></div>
</Cam3></Stage7>;

// two things, written the way Claude writes a list; the 2016 paper is the receipt
const Convinced = ({t, dur, c}) => { const one = c.L_c1f, two = c.L_c1g; const tuck = eio(seg(t, one - .8, one - .1));
  return <Stage7 t={t} light={t > c.very2 ? C7.red : C7.clay} k={.06}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -3]} z={[-220, 60]}>
    <div style={{...abs(300, 110), width: 1320}}>
      <div style={{transformOrigin: '0 0', transform: `translate(${lerp(30, 0, tuck)}px, ${lerp(310, 0, tuck)}px) scale(${lerp(2.05, 1, tuck)})`}}><div style={{display: 'flex', alignItems: 'center', gap: 26, ...fadeUp(t, .15, .5, 24)}}><Avatar src="a/photos/P01_1.jpg" size={110} pos="46% 24%"/>
        <div><T7 s={44} f="SSerif" w={500} lh={1.1}>Dario Amodei</T7><div style={fadeIn(t, c.two - .6, .4)}><T7 s={30} c={C7.sub} style={{marginTop: 6}}>becomes convinced of two things</T7></div></div></div></div>
      <div style={{display: 'flex', gap: 30, marginTop: 56, opacity: t >= one ? 1 : 0}}><T7 s={64} f="SSerif" c={C7.dim} w={440} lh={1.3}>1.</T7>
        <Reply t={t} at={one + .35} end={c.change + .9} text="This technology is going to change everything." s={64} w={1200} spark={false}/></div>
      <div style={{display: 'flex', gap: 30, marginTop: 40, opacity: t >= two ? 1 : 0}}><T7 s={64} f="SSerif" c={C7.dim} w={440} lh={1.3}>2.</T7>
        <Reply t={t} at={two + .35} end={c.very2 + .55} text="If it's built carelessly, it could go very, very wrong." s={64} w={1200} spark={false} hl={[{a: 7, b: 9, at: c.very2 + .5, c: C7.red}]}/></div>
    </div>
    <div style={{position: 'absolute', left: 300, top: 830, ...fadeUp(t, c.very2 + 1.3, .6, 50)}}><Shot src="arxiv_safety" iw={1568} ih={288} w={1320} crop={176} t={t} hl={[{x: 30, y: 128, w: 174, h: 34, at: c.very2 + 1.9, d: .5}]}/></div>
  </Cam3></Stage7>; };

// not a typical founder: one continuous move past four stations
const ST = [{x: 0, k: 'photo'}, {x: 980, k: 'sf'}, {x: 1960, k: 'oly'}, {x: 2940, k: 'phd'}];
const Bio7 = ({t, dur, c}) => { const stops = [[0, 0], [c.sf - .5, 0], [c.sf + .5, 980], [c.oly - .2, 980], [c.oly + .8, 1960], [c.phd - .3, 1960], [c.phd + .7, 2940], [dur, 3010]]; let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
  const px = lerp(stops[i][1], stops[i + 1][1], eio(seg(t, stops[i][0], stops[i + 1][0]))) + t * 6;
  const Card = ({x, on, children}) => <div style={{position: 'absolute', left: 560 + x, top: 180, width: 800, height: 720, opacity: lerp(.35, 1, on), transform: `translateZ(${lerp(-160, 0, on)}px)`}}>{children}</div>;
  const near = x => clamp(1 - Math.abs(px - x) / 700);
  const Panel = ({icon, a, b}) => <div style={{width: 800, height: 560, background: C7.panel, borderRadius: 22, boxShadow: '0 50px 120px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34}}>
    <Mask name={icon} size={150} c={C7.clay}/><T7 s={62} f="SSerif" w={500} lh={1.15} style={{textAlign: 'center'}}>{a}</T7><T7 s={30} c={C7.sub}>{b}</T7></div>;
  return <Stage7 t={t}><AbsoluteFill style={{perspective: 2200}}><AbsoluteFill style={{transformStyle: 'preserve-3d', transform: `rotateY(${lerp(7, -3, t / dur)}deg) rotateX(3deg) translateX(${-px}px)`}}>
    <Card x={0} on={near(0)}><Photo src="a/photos/P01_2.jpg" w={800} h={560} t={t} dur={dur} pos="50% 22%"/><T7 s={40} f="SSerif" c={C7.text} style={{marginTop: 30}}>Not a typical tech founder</T7></Card>
    <Card x={980} on={near(980)}><div style={{width: 800, height: 560, borderRadius: 22, overflow: 'hidden', position: 'relative', boxShadow: '0 50px 120px rgba(0,0,0,.7)'}}><Clip src="a/video/V01_pexels_1.mp4" from={1}/></div><T7 s={40} f="SSerif" style={{marginTop: 30}}>Grew up in San Francisco</T7></Card>
    <Card x={1960} on={near(1960)}><Panel icon="atom" a={<>U.S. Physics<br/>Olympiad team</>} b="as a teenager"/></Card>
    <Card x={2940} on={near(2940)}><Panel icon="graduation-cap" a={<>PhD in biophysics</>} b="Princeton University"/></Card>
  </AbsoluteFill></AbsoluteFill></Stage7>; };

// joined in 2016, when OpenAI's own page called it a non-profit
const Join7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-7, 3]} z={[-220, 70]}>
  <div style={{...abs(200, 150)}}><Label t={t} at={.1} s={30}>Dario joins OpenAI</Label><div style={{marginTop: 6}}><Num t={t} at={.15} land={c.y + .25} from={2010} to={2016} pre="" unit="" s={210} sep={false}/></div></div>
  <div style={{position: 'absolute', left: 520, top: 470, ...fadeUp(t, c.np - 1.3, .6, 50)}}><Shot src="oai_intro_para" iw={1224} ih={326} w={1220} t={t} dark hl={[{x: 226, y: 40, w: 156, h: 42, at: c.np + .35, d: .5}]} cap="openai.com · “Introducing OpenAI”, December 2015" capAt={c.np - .8}/></div>
</Cam3></Stage7>;

// 2019: for-profit arm (their post), then $1B from Microsoft (their post)
const Change7 = ({t, dur, c}) => { const sw = eo(seg(t, c.bn - .9, c.bn - .3)); const land = c.bn + 1.2;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -4]} z={[-220, 70]}>
    <div style={{...abs(170, 110)}}><Num t={t} at={.1} land={c.y + .5} from={2016} to={2019} pre="" unit="" s={130} sep={false}/></div>
    <div style={{position: 'absolute', left: lerp(350, 170, sw), top: lerp(330, 300, sw), transform: `scale(${lerp(1, .8, sw)})`, transformOrigin: '0 0', opacity: lerp(1, 0, sw), ...(sw === 0 ? fadeUp(t, c.y + .3, .5, 40) : {})}}>
      <Shot src="oai_lp_para" iw={1224} ih={310} w={1220} t={t} dark hl={[{x: 955, y: 163, w: 142, h: 42, at: c.fp, d: .4}, {x: 566, y: 218, w: 214, h: 42, at: c.fp + .7, d: .5}]} cap="openai.com · “OpenAI LP”, March 2019" capAt={c.y + .8}/></div>
    {sw > 0 && <>
      <div style={{position: 'absolute', left: 330, top: 300, opacity: sw}}><Shot src="oai_ms_para" iw={1224} ih={440} w={1300} crop={132} t={t} dark hl={[{x: 378, y: 42, w: 132, h: 40, at: c.bn + .1, d: .4}]} cap="openai.com · July 2019" capAt={c.bn - .2}/></div>
      <div style={{position: 'absolute', left: 330, top: 560}}><div style={{display: 'flex', alignItems: 'center', gap: 22, ...fadeIn(t, c.bn - .3, .3)}}><Mask name="microsoft" size={56} c={C7.sub}/><T7 s={38} c={C7.sub}>Microsoft invests</T7></div>
        <div style={{marginTop: 4}}><Num t={t} at={c.bn} land={land} to={1} s={300}/></div></div></>}
  </Cam3></Stage7>; };

// the walkout, in OpenAI's own announcement; then the others
const LEFT = ['Daniela Amodei', 'Tom Brown', 'Chris Olah', 'Sam McCandlish', 'Jack Clark', 'Jared Kaplan'];
const Walkout7 = ({t, dur, c}) => { const sw = eo(seg(t, c.best - .5, c.best + .1));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 4]} z={[-220, 70]}>
    <div style={{position: 'absolute', left: lerp(350, 130, sw), top: 150, ...fadeUp(t, .05, .5, 40)}}><Shot src="oai_org_head" iw={1568} ih={407} w={lerp(1220, 980, sw)} t={t} dark/></div>
    <div style={{position: 'absolute', left: lerp(350, 130, sw), top: lerp(520, 450, sw), ...fadeUp(t, c.walk - 1.0, .5, 40)}}><Shot src="oai_org_para" iw={1224} ih={364} w={lerp(1220, 980, sw)} t={t} dark
      hl={[{x: 488, y: 48, w: 208, h: 42, at: c.walk - .3, d: .4}, {x: 988, y: 48, w: 112, h: 42, at: c.walk + .1, d: .25}, {x: 44, y: 104, w: 120, h: 42, at: c.walk + .3, d: .25}]} cap="openai.com · December 29, 2020" capAt={c.walk - .6}/></div>
    <div style={{position: 'absolute', left: 1210, top: 190, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start'}}>
      {LEFT.map((n, i) => <Sys key={n} t={t} at={c.best + .15 + i * .32} s={36}><span style={{color: C7.text, fontWeight: 560}}>{n}</span> left OpenAI</Sys>)}</div>
  </Cam3></Stage7>; };

const Reason7 = ({t, dur, c}) => <Stage7 t={t} k={.03}><Cam3 t={t} dur={dur} z={[-120, 80]}><Mid>
  <div style={fadeIn(t, .2, .4)}><T7 s={34} c={C7.sub}>The official reason</T7></div>
  <div style={{marginTop: 26, ...fadeUp(t, c.dd, .5, 20)}}><T7 s={104} f="SSerif" w={460} it lh={1.1}>directional differences</T7></div>
</Mid></Cam3></Stage7>;

// a new organisation: the form fills in, seven members appear, then the name
const SEVEN = ['Dario Amodei', 'Daniela Amodei', 'Tom Brown', 'Chris Olah', 'Sam McCandlish', 'Jack Clark', 'Jared Kaplan'];
const NewOrg = ({t, dur, c, named}) => { const C = k => c[k] ?? 99; const nm = 'Anthropic'; const n = named ? Math.floor(clamp((t - C('anth') + .1) / .7) * nm.length) : 0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={named ? [-3, 3] : [6, -3]} z={named ? [40, 110] : [-240, 40]}>
    <Mid><Win w={1380} h={820} title="New organization">
      <div style={{padding: '44px 60px', display: 'flex', gap: 70}}>
        <div style={{width: 560}}>
          <T7 s={26} c={C7.dim}>Created</T7><div style={fadeIn(t, named ? -1 : C('jan') - .1, .3)}><T7 s={50} w={600} style={{marginTop: 6}}>January 2021</T7></div>
          <T7 s={26} c={C7.dim} style={{marginTop: 46}}>Name</T7>
          <div style={{marginTop: 12, height: 96, borderRadius: 16, background: C7.panel2, border: `1.5px solid ${named && n < nm.length ? C7.clay : C7.line}`, display: 'flex', alignItems: 'center', padding: '0 28px'}}>
            <T7 s={54} f="SSerif" w={500} lh={1}>{nm.slice(0, n)}</T7>{named && n < nm.length && <div style={{width: 3, height: 58, background: C7.clay, marginLeft: 4, opacity: Math.floor(t * 2.6) % 2 ? .2 : 1}}/>}</div>
          {named && <div style={{marginTop: 26, ...fadeUp(t, C('greek'), .5, 16)}}><T7 s={40} f="SSerif" c={C7.sub} lh={1.3}><span style={{color: C7.text}}>ἄνθρωπος</span> · Greek for <span style={{color: C7.clay}}>human</span></T7></div>}
          {!named && <div style={{marginTop: 30, ...fadeIn(t, C('pan'), .4)}}><T7 s={28} c={C7.dim}>In the middle of a pandemic</T7></div>}
        </div>
        <div style={{flex: 1}}>
          <T7 s={26} c={C7.dim}>Members · {named ? 7 : Math.min(7, Math.max(0, Math.floor((t - C('seven') + .25) / .16) + 1)) * (t >= C('seven') - .25 ? 1 : 0)}</T7>
          <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12}}>{SEVEN.map((x, i) => { const at = named ? -1 : C('seven') - .25 + i * .16;
            return <div key={x} style={{display: 'flex', alignItems: 'center', gap: 20, height: 70, ...fadeUp(t, at, .3, 14)}}>
              <div style={{width: 54, height: 54, borderRadius: '50%', background: i < 2 ? C7.clay : '#55514a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T7 s={22} w={650} c="#fff">{x.split(' ').map(q => q[0]).join('')}</T7></div>
              <T7 s={36} w={500}>{x}</T7><T7 s={24} c={C7.dim} style={{marginLeft: 'auto'}}>Co-founder</T7></div>; })}</div>
        </div>
      </div></Win></Mid>
  </Cam3></Stage7>; };

// the contradiction, in their own words: it could be catastrophic / we build it
const Contra7 = ({t, dur, c}) => { const sw = eo(seg(t, c.build - .5, c.build + .1));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[7, -4]} z={[-240, 60]}>
    <div style={{position: 'absolute', left: lerp(250, 110, sw), top: lerp(250, 120, sw), opacity: lerp(1, .8, sw), ...fadeUp(t, .05, .5, 40)}}><Shot src="ant_core_para" iw={1518} ih={455} w={lerp(1420, 1080, sw)} t={t}
      hl={[{x: 500, y: 266, w: 668, h: 44, at: c.danger - .3, d: .6}, {x: 586, y: 322, w: 285, h: 44, at: c.danger + .4, d: .5}]} cap="anthropic.com · “Core views on AI safety”" capAt={.5}/></div>
    {sw > 0 && <div style={{position: 'absolute', left: 660, top: 590, opacity: sw, transform: `translateY(${(1 - sw) * 60}px)`}}><Shot src="ant_company_head" iw={1568} ih={470} w={1150} t={t} hl={[{x: 68, y: 215, w: 690, h: 215, at: c.build + .3, d: .7, c: 'rgba(217,119,87,.28)'}]}/></div>}
  </Cam3></Stage7>; };

// governance: their own sentence, then the two switches
const Pbc7 = ({t, dur, c, intro}) => { const C = k => c[k] ?? 99; const mv = intro ? 0 : eo(seg(t, 0, .7));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={intro ? [8, 3] : [3, -4]} z={intro ? [-260, -20] : [-20, 80]}>
    <div style={{position: 'absolute', left: lerp(420, 90, mv), top: lerp(340, 290, mv), ...(intro ? fadeUp(t, .1, .6, 60) : {})}}><Shot src="ant_company_gov" iw={1210} ih={330} w={1080} t={t} hl={intro ? [] : [{x: 280, y: 60, w: 458, h: 44, at: C('pbc'), d: .6}]} cap="anthropic.com · Governance" capAt={intro ? .6 : -1}/></div>
    {!intro && <div style={{position: 'absolute', left: 1210, top: 240, ...fadeUp(t, C('mission') - 1.2, .5, 40)}}><Win w={600} h={500} title="Board of directors">
      <div style={{padding: '26px 40px'}}><T7 s={26} c={C7.dim}>Legally allowed to weigh</T7>
        <Toggle t={t} at={C('mission') - 1.0} on={C('mission')} label="The mission" sub="long-term benefit of humanity" w={520}/>
        <Toggle t={t} at={C('mission') - .8} on={-1} label="The money" sub="returns for shareholders" w={520}/></div></Win></div>}
  </Cam3></Stage7>; };

// the Trust: their own page, then who picks the board
const Trust7 = ({t, dur, c, over}) => { const C = k => c[k] ?? 99; const k = over ? 1 : eo(seg(t, C('maj') - .3, C('maj') + .6)); const dimS = over ? eo(seg(t, C('over'), C('over') + .5)) : 0;
  const Row = ({y, a, b, pct, col, on = 1, tag, tagAt = 99}) => <div style={{position: 'absolute', left: 60, top: y, width: 1060, opacity: on}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><T7 s={38} w={560}>{a}</T7><T7 s={26} c={C7.dim}>{b}</T7></div>
    <div style={{marginTop: 14, height: 30, borderRadius: 8, background: '#3a3833', overflow: 'hidden'}}><div style={{width: `${pct}%`, height: '100%', background: col}}/></div>
    {tag && <div style={{marginTop: 12, ...fadeIn(t, tagAt, .3)}}><T7 s={26} c={col}>{tag}</T7></div>}</div>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={over ? [-2, 4] : [-7, -2]} z={over ? [20, 90] : [-240, 20]}>
    {!over && <><div style={{position: 'absolute', left: 190, top: 90, ...fadeUp(t, C('trust') - .4, .5, 40)}}><Shot src="ant_ltbt_head" iw={1568} ih={306} w={1100} t={t}/></div>
      <div style={{position: 'absolute', left: 190, top: 350, ...fadeUp(t, C('out') - .5, .5, 40)}}><Shot src="ant_ltbt_para" iw={1540} ih={334} w={1540} t={t}
        hl={[{x: 36, y: 38, w: 700, h: 46, at: C('out'), d: .6}, {x: 730, y: 38, w: 414, h: 46, at: C('stake'), d: .5}, {x: 236, y: 150, w: 392, h: 46, at: C('maj'), d: .5}]} cap="anthropic.com · September 2023" capAt={C('out')}/></div></>}
    {over && <Mid><Win w={1180} h={640} title="Who picks the board">
      <Row y={130} a="Long-Term Benefit Trust" b="no financial stake" pct={62} col={C7.clay} tag="picks the majority" tagAt={.3}/>
      <Row y={370} a="Shareholders" b="own the company" pct={38} col={C7.sub} on={lerp(1, .4, dimS)} tag="can be overruled" tagAt={C('over')}/></Win></Mid>}
  </Cam3></Stage7>; };

// $124M: Anthropic's own announcement, the number, who led it
const SeriesA7 = ({t, dur, c}) => { const land = c.m + 1.5; const sw = eo(seg(t, c.jaan - .7, c.jaan - .1));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-6, 4]} z={[-240, 70]}>
    <div style={{position: 'absolute', left: 180, top: lerp(140, 70, sw), ...fadeUp(t, c.may - .2, .5, 40)}}><Shot src="ant_124_head" iw={1568} ih={349} w={1560} t={t} hl={[{x: 762, y: 214, w: 252, h: 52, at: land, d: .5}]}/></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: lerp(560, 460, sw), display: 'flex', justifyContent: 'center', opacity: lerp(1, .0, sw)}}><Num t={t} at={c.m - .1} land={land} to={124} unit="M" s={290}/></div>
    {sw > 0 && <div style={{position: 'absolute', left: 190, top: 520, opacity: sw}}><Shot src="ant_124_jaan" iw={1540} ih={308} w={1540} t={t} hl={[{x: 446, y: 92, w: 322, h: 46, at: c.jaan + .2, d: .5}, {x: 1196, y: 92, w: 240, h: 46, at: c.skype, d: .35}, {x: 36, y: 148, w: 112, h: 46, at: c.skype + .3, d: .25}]} cap="anthropic.com · May 28, 2021" capAt={c.jaan}/></div>}
  </Cam3></Stage7>; };

// the tease: a real headline, still out of focus
const Hook7 = ({t, dur, c}) => { const b = lerp(44, 24, eo(seg(t, c.some - .5, dur)));
  return <Stage7 t={t} k={.04}><Cam3 t={t} dur={dur} z={[-260, 120]}><Mid>
    <div style={{filter: `blur(${b}px)`, opacity: seg(t, .2, 1.2)}}><Shot src="ftx500" iw={1250} ih={290} w={1300} t={t}/></div></Mid></Cam3></Stage7>; };

// the race: each model bigger than the last
const Race7 = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} z={[-120, 100]}>
  {[[380, 90, 10, 'r1', .1, 'GPT'], [860, 170, 28, 'r2', c.bigger - .1, 'GPT-2'], [1480, 270, 70, 'r3', c.faster - .1, 'GPT-3']].map(([x, r, n, sd, at, nm], i) => <React.Fragment key={i}>
    <Net t={t} at={at} cx={x} cy={470} r={r} n={n} seed={sd} c={i === 2 ? C7.clay : C7.sub} bright={.7} grow={.6}/>
    <div style={{...abs(x - 150, 800), width: 300, ...fadeIn(t, at + .2, .4)}}><T7 s={40} f="SSerif" style={{textAlign: 'center'}}>{nm}</T7></div></React.Fragment>)}
</Cam3></Stage7>;
// their logic, as a race: the labs run ahead, Anthropic moves up to the front (the scene Gio liked, without the big words)
const Logic7 = ({t, dur, c}) => { const run = (v, o) => clamp(.08 + o + (t / dur) * v); const j = eo(seg(t, c.safety, c.frontier + .2)); const lead = run(.62, .16); const X = p => lerp(220, 1700, clamp(p)); const sp = lerp(run(.4, -.04), lead + .09, j);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[6, 2]} z={[-140, 60]}>
    <div style={{...abs(220, 380), ...fadeIn(t, c.coming - .4, .4)}}><T7 s={34} c={C7.text} w={560}>The race to powerful AI  →</T7></div>
    <Track t={t} y={540} runners={[{c: '#8a8076', s: 46, pos: run(.55, .1), dy: -90}, {c: C7.sub, s: 54, pos: lead}, {c: '#8a8076', s: 46, pos: run(.5, .05), dy: 90}, {c: C7.clay, icon: 'claude', s: 120, pos: sp, dy: 190 * (1 - j), v: .3 + j}]}/>
    <div style={{...abs(X(lead) - 200, 540 - 96), width: 400, ...fadeIn(t, 1.0, .4)}}><T7 s={30} c={C7.sub} style={{textAlign: 'center'}}>the big labs</T7></div>
    <div style={{...abs(X(sp) - 200, 540 + 190 * (1 - j) + 90), width: 400, ...fadeIn(t, c.safety - .3, .4)}}><T7 s={34} c={C7.clay} w={600} style={{textAlign: 'center'}}>Anthropic</T7></div>
    <div style={{...abs(1700, 440), width: 3, height: 250, background: C7.line, opacity: seg(t, c.frontier - .3, c.frontier)}}/>
    <div style={{...abs(1500, 705), width: 400, ...fadeIn(t, c.frontier, .4)}}><T7 s={32} c={C7.text} w={560} style={{textAlign: 'center'}}>the frontier</T7></div>
  </Cam3></Stage7>; };

export const V7P1 = {race: Race7, logic: Logic7, date: Date7, order: Order7, pentagon: Pentagon7, risk: Risk7, sf: SF7, crazy: Crazy7, valuation: Val7, title: Title7, fear: Fear7, black: Black7,
  y2020: Y2020, dario: Dario7, gpt: Gpt7, daniela: Siblings7, convinced: Convinced, bio: Bio7, join16: Join7, change19: Change7, walkout: Walkout7, reason: Reason7,
  neworg: NewOrg, contra: Contra7, pbc: Pbc7, trust: Trust7, seriesA: SeriesA7, hook1: Hook7};
