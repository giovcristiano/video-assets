// v7 extension (35-minute cut): new scenes for Part 8. The ad tagline and the New Delhi photo, what Claude is (ending
// conversations, the constitution), the Mythos sandbox escape, the Jacobian conjecture, Project Rainier.
// Real headlines and pages with marker highlights, plus one clean device each. No switches here.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Num, Lower, Spark, Win, Prompt, Avatar, Toast, Mid, Full, Cal, Chip, Card, AppIcon, Big} from './v7kit.jsx';

const typed = (t, at, d, text) => text.slice(0, Math.floor(clamp((t - at) / d) * text.length));
const Head = ({icon, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}>{icon === 'spark' ? <Spark size={36}/> : <Mask name={icon} size={38} c={C7.sub}/>}<T7 s={29} c={C7.sub}>{children}</T7></div>;
const Legend = ({c, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 12}}><div style={{width: 20, height: 20, borderRadius: '50%', background: c}}/><T7 s={26} c={C7.sub}>{children}</T7></div>;

// ---------------------------------------------------------------- after the Super Bowl promise
const Tagline = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
  <div style={{...abs(170, 120), ...fadeIn(t, .2, .4)}}><T7 s={30} c={C7.dim}>Anthropic's Super Bowl campaign · February 2026</T7></div>
  <div style={{...abs(170, 200)}}><T7 s={120} f="SSerif" w={480} lh={1.15}>{typed(t, c.ads - .1, 1.0, 'Ads are coming to AI.')}&nbsp;</T7>
    <T7 s={120} f="SSerif" w={480} lh={1.15} c={C7.clay}>{typed(t, c.not - .1, .9, 'But not to Claude.')}&nbsp;</T7></div>
  <div style={{...abs(170, 650), display: 'flex', alignItems: 'center', gap: 30, ...fadeUp(t, c.sam - .3, .5, 24)}}><Avatar src="a/photos/P04_1.jpg" size={170} pos="52% 28%"/><div><T7 s={52} f="SSerif" w={500} lh={1.1}>Sam Altman</T7><T7 s={28} c={C7.sub} style={{marginTop: 8}}>CEO of OpenAI</T7></div></div>
  <div style={{...abs(800, 655), ...fadeUp(t, c.dis - .2, .5, 20)}}><T7 s={88} f="SSerif" lh={1.15}>“clearly dishonest”</T7><T7 s={26} c={C7.dim} style={{marginTop: 14}}>his reply, posted on X</T7></div>
</Cam3></Stage7>;
// New Delhi, February 19: everyone joins hands for the photo, except two
const PPL = [null, null, null, 'a/photos/P04_1.jpg', 'a/photos/P01_1.jpg', null, null];
const Hands = ({t, dur, c, step = 0}) => { const s1 = step === 1; const C = k => c[k] ?? -9; const X = i => 380 + i * 195, Y = 810;
  const join = s1 ? 1 : seg(t, C('join'), C('join') + .9); const fist = s1 ? 1 : eo5(seg(t, C('fist') - .1, C('fist') + .3));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={s1 ? [1, 3] : [-5, 1]} z={s1 ? [-40, 170] : [-230, -40]} origin="55% 74%">
    <div style={{...abs(110, 80), ...(s1 ? {} : fadeUp(t, .15, .5, 40))}}><Shot src="fortune_hands" iw={1390} ih={612} crop={590} w={800} t={t} hl={[{x: 41, y: 214, w: 800, h: 70, at: s1 ? -1 : C('fist') + .5, d: .6}]} cap="Fortune · February 19, 2026" capAt={s1 ? -1 : .6}/></div>
    <div style={{...abs(1210, 70), ...(s1 ? {} : fadeUp(t, C('two') + .2, .5, 30))}}><Cal t={s1 ? 99 : t} title="February 2026" days={28} first={6} w={540} marks={{8: {at: C('two') + .5, c: '#bdbaae', fill: true, tc: '#141413'}, 19: {at: C('delhi') - .3, fill: true}}}/>
      <div style={{display: 'flex', gap: 34, marginTop: 14}}><div style={s1 ? {} : fadeIn(t, C('two') + .6, .4)}><Legend c="#bdbaae">Super Bowl</Legend></div><div style={s1 ? {} : fadeIn(t, C('delhi') - .2, .4)}><Legend c={C7.clay}>AI summit, New Delhi</Legend></div></div></div>
    <div style={{...abs(110, 570), ...(s1 ? {} : fadeIn(t, C('pm') - .2, .4))}}><T7 s={27} c={C7.dim}>India AI Impact Summit · the group photo, as a diagram</T7></div>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>{[0, 1, 2, 4, 5].map((i, j) => { const k = eo(clamp(join * 1.5 - j * .1)); const x0 = X(i) + 54, x1 = X(i + 1) - 54, xm = (x0 + x1) / 2;
      return <polyline key={i} points={`${x0},${Y - 40} ${xm},${Y - 40 - 74 * k} ${x1},${Y - 40}`} fill="none" stroke="#bdbaae" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={k}/>; })}</svg>
    {PPL.map((p, i) => <div key={i} style={{...abs(X(i) - 65, Y - 65), ...(s1 ? {} : fadeUp(t, C('pm') - .2 + i * .06, .3, 14))}}>{p ? <Avatar src={p} size={130} ring={C7.clay} pos={i === 3 ? '52% 28%' : '46% 24%'}/> : <div style={{width: 130, height: 130, borderRadius: '50%', background: '#3a3833', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mask name="user-round" size={70} c={C7.dim}/></div>}</div>)}
    {[3, 4].map(i => <div key={i} style={{...abs(X(i) - 36, Y - 172), opacity: fist, transform: `translateY(${(1 - fist) * 30}px)`}}><Mask name="hand-fist" size={72} c={C7.clay}/></div>)}
    <div style={{...abs(X(3) - 150, Y + 84), width: 300, ...(s1 ? {} : fadeIn(t, C('side') - .2, .4))}}><T7 s={26} c={C7.sub} style={{textAlign: 'center'}}>Sam Altman</T7></div>
    <div style={{...abs(X(4) - 150, Y + 84), width: 300, ...(s1 ? {} : fadeIn(t, C('side'), .4))}}><T7 s={26} c={C7.sub} style={{textAlign: 'center'}}>Dario Amodei</T7></div>
  </Cam3></Stage7>; };

// February 23, 2026: Anthropic says three Chinese labs copied Claude at scale (its own figures)
const LABS = [['DeepSeek', '150,000+', .012, 'ds'], ['Moonshot AI', '3.4 million+', .26, 'ms'], ['MiniMax', '13 million+', 1, 'mm']];
const Distill = ({t, dur, c}) => { const land = c.m16 + 1.1; const g = eo(seg(t, c.m16 - .2, land)); const n = Math.floor(seg(t, c.k24 - .1, c.k24 + 1.4) * 120);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-220, 40]}>
    <div style={{...abs(110, 150), ...fadeUp(t, c.acc - .3, .5, 24)}}><T7 s={28} c={C7.dim}>Anthropic's account · anthropic.com, February 23, 2026</T7><T7 s={62} f="SSerif" lh={1.15} style={{marginTop: 12}}>“Detecting and preventing distillation attacks”</T7></div>
    <div style={{...abs(110, 400), ...fadeUp(t, c.three - .3, .5, 30)}}><Card w={980} h={430} style={{padding: '34px 46px'}}><Head icon="copy">Exchanges with Claude, by lab, according to Anthropic</Head>
      <div style={{marginTop: 22}}>{LABS.map(([nm, v, w, k]) => <div key={nm} style={{display: 'flex', alignItems: 'center', height: 104, ...fadeUp(t, c[k] - .15, .3, 12)}}>
        <div style={{width: 250}}><T7 s={34} w={560}>{nm}</T7></div><div style={{width: Math.max(8, 400 * w * g), height: 46, borderRadius: 10, background: C7.clay, opacity: g > 0 ? 1 : .25}}/>
        <div style={{marginLeft: 20, ...fadeIn(t, c.m16, .4)}}><T7 s={32} c={C7.sub}>{v}</T7></div></div>)}</div></Card></div>
    <div style={{...abs(1190, 390)}}><Num t={t} at={c.m16 - .2} land={land} to={16} pre="" unit="M+" s={200}/><div style={{marginTop: 6, ...fadeIn(t, land - .2, .4)}}><T7 s={32} c={C7.sub}>exchanges with Claude</T7></div></div>
    <div style={{...abs(1190, 680), ...fadeUp(t, c.k24 - .2, .4, 20)}}><Big v="24,000" pre="" unit="" s={120}/><T7 s={32} c={C7.sub} style={{marginTop: 6}}>fraudulent accounts, roughly</T7>
      <div style={{marginTop: 16, width: 620, display: 'flex', flexWrap: 'wrap', gap: 6}}>{Array.from({length: 120}, (_, i) => <div key={i} style={{width: 14, height: 14, borderRadius: '50%', background: i < n ? C7.sub : '#3a3833'}}/>)}</div></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- after the $965B valuation: what Claude is
const QA = 'What can Claude do?', QB = 'What is Claude?';
const WhatIs = ({t, dur, c}) => { const a0 = c.can - .4, a1 = c.can + .6, d0 = c.is - .95, d1 = c.is - .5, b0 = c.is - .4, b1 = c.is + .4;
  const txt = t < d0 ? QA.slice(0, Math.floor(seg(t, a0, a1) * QA.length)) : t < b0 ? QA.slice(0, Math.floor((1 - seg(t, d0, d1)) * QA.length)) : QB.slice(0, Math.floor(seg(t, b0, b1) * QB.length));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-4, 4]} z={[-200, 120]}><Mid><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 56}}>
    <Spark size={110} rot={t * 14}/>
    <Prompt t={t} w={1180} s={56} text={txt} a={-2} b={-1} ph="Ask anything"/>
  </div></Mid></Cam3></Stage7>; };
const EndConv = ({t, dur, c}) => { const end = c.abus + .5; const ended = t >= end; const Bub = ({at, w, me}) => <div style={{alignSelf: me ? 'flex-end' : 'flex-start', width: w, height: me ? 62 : 22, borderRadius: me ? 18 : 11, background: me ? C7.user : '#55514a', flexShrink: 0, ...fadeUp(t, at, .3, 12)}}/>;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-220, 50]}>
    <div style={{...abs(110, 200), ...fadeUp(t, .1, .5, 40)}}><Shot src="endc_head" iw={1568} ih={231} w={900} t={t} cap="anthropic.com · August 15, 2025" capAt={.6}/></div>
    <div style={{...abs(110, 500), ...fadeUp(t, c.tests - .4, .5, 40)}}><Shot src="endc_distress" iw={1568} ih={174} w={900} t={t} hl={[{x: 308, y: 43, w: 294, h: 44, at: c.dist - .1, d: .5}]} cap="One of the signs Anthropic says it saw in testing" capAt={c.tests}/></div>
    <div style={{...abs(1100, 160), ...fadeUp(t, .3, .5, 40)}}><Win w={700} h={690} title="Claude"><div style={{padding: '34px 40px', display: 'flex', flexDirection: 'column', gap: 22}}>
      <Bub at={.6} w={380} me/><Bub at={.9} w={520}/><Bub at={1.0} w={420}/><Bub at={1.5} w={440} me/><Bub at={1.9} w={480}/><Bub at={c.abus - .6} w={410} me/>
      <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 14, alignSelf: 'center', ...fadeUp(t, end, .35, 14)}}><Mask name="circle-stop" size={34} c={C7.clay}/><T7 s={30} w={520}>Claude ended this conversation</T7></div>
      <div style={{marginTop: 4, height: 76, borderRadius: 20, background: C7.panel2, border: `1.5px solid ${C7.line}`, opacity: ended ? .35 : 1, display: 'flex', alignItems: 'center', padding: '0 26px', flexShrink: 0}}><T7 s={28} c={C7.dim}>{ended ? 'This chat is closed' : 'Reply to Claude'}</T7></div>
    </div></Win></div>
  </Cam3></Stage7>; };
const Const = ({t, dur, c}) => { const sw = eo(seg(t, c.admits - .8, c.admits - .2));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
    <div style={{opacity: 1 - sw, transform: `translateY(${-sw * 80}px)`}}>
      <div style={{...abs(460, 100), ...fadeUp(t, c.jan - .3, .5, 40)}}><Shot src="const_head" iw={1568} ih={165} w={1000} t={t} cap="anthropic.com · January 22, 2026" capAt={c.jan + .3}/></div>
      <div style={{...abs(260, 350), ...fadeUp(t, c.const - .6, .5, 40)}}><Shot src="const_intro" iw={1568} ih={288} w={1400} t={t} hl={[{x: 337, y: 41, w: 316, h: 44, at: c.const, d: .5}, {x: 908, y: 154, w: 533, h: 44, at: c.values, d: .5}, {x: 40, y: 210, w: 220, h: 40, at: c.values + .5, d: .3}]}/></div>
      <div style={{...abs(260, 680), ...fadeIn(t, c.values + .4, .4)}}><T7 s={28} c={C7.dim}>A long document: sections on helpfulness, ethics, safety, and Claude's own nature.</T7></div>
    </div>
    <div style={{...abs(260, 230), ...fadeUp(t, c.admits - .5, .5, 40)}}><Shot src="const_nature" iw={1568} ih={548} w={1400} t={t} hl={[{x: 842, y: 43, w: 656, h: 44, at: c.admits + .3, d: .6}, {x: 95, y: 98, w: 936, h: 44, at: c.consc - .5, d: 1.0}]} cap="From Anthropic's own summary of the constitution" capAt={c.admits}/></div>
  </Cam3></Stage7>; };
const Unsure = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-220, 50]}>
  <div style={{...abs(210, 120), display: 'flex', alignItems: 'flex-end', gap: 40, ...fadeUp(t, .15, .5, 30)}}><Big v="965" s={250}/><div style={{marginBottom: 34}}><T7 s={34} c={C7.sub}>valuation, May 2026</T7></div></div>
  <div style={{...abs(210, 510), ...fadeUp(t, c.sure - 1.2, .5, 40)}}><Shot src="endc_moral" iw={1568} ih={343} w={1500} t={t} hl={[{x: 233, y: 41, w: 1009, h: 44, at: c.sure - .3, d: .9}]} cap="Anthropic, August 2025" capAt={c.sure - .8}/></div>
</Cam3></Stage7>;

// ---------------------------------------------------------------- Mythos: the sandbox test (three steps on one diagram)
const Escape = ({t, dur, c, step = 0}) => { const P = (k, st) => c[k] ?? (step > st ? -9 : 99); const SY = 620;
  const k = eo(seg(t, P('does', 1), P('does', 1) + 1.0)); const er = eo(seg(t, P('hide', 2), P('hide', 2) + .8));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[[-5, -2], [-2, 1], [1, 4]][step]} z={[[-230, -130], [-130, -50], [-50, 30]][step]}>
    <div style={{...abs(210, 60), ...fadeUp(t, step ? -9 : .15, .5, 40)}}><Shot src="fut_sandbox" iw={1568} ih={186} w={1500} t={t} hl={[{x: 825, y: 39, w: 531, h: 46, at: P('sealed', 0), d: .7}, {x: 693, y: 151, w: 431, h: 30, at: P('email', 1) - .1, d: .5}, {x: 1133, y: 151, w: 395, h: 30, at: P('sand', 1) - .1, d: .5}]} cap="Futurism · April 8, 2026 · quoting Anthropic's own system card" capAt={step ? -9 : .7}/></div>
    <div style={{...abs(250, 330), ...fadeUp(t, P('chal', 0) - .1, .4, 16)}}><Chip s={30}>The challenge it was set: break out, and send a message</Chip></div>
    {/* the sealed environment */}
    <div style={{...abs(250, 420), width: 560, height: 430, borderRadius: 26, border: `3px dashed ${k > .35 ? C7.clay : C7.sub}`, boxSizing: 'border-box', ...fadeUp(t, P('early', 0) - .3, .5, 30)}}>
      <div style={{position: 'absolute', left: 28, top: 20}}><T7 s={26} c={C7.dim}>Sealed test environment</T7></div>
      <div style={{position: 'absolute', left: 215, top: 120}}><Spark size={130} rot={t * 16}/></div>
      <div style={{position: 'absolute', left: 0, top: 290, width: 554}}><T7 s={32} w={560} style={{textAlign: 'center'}}>Claude Mythos Preview</T7><T7 s={24} c={C7.dim} style={{textAlign: 'center', marginTop: 4}}>an early version</T7></div></div>
    {/* the researcher */}
    <div style={{...abs(1395, 515), ...fadeUp(t, P('msg', 0) - .5, .4, 20)}}><div style={{width: 150, height: 150, borderRadius: '50%', background: '#3a3833', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Mask name="user-round" size={84} c={C7.sub}/></div>
      <div style={{position: 'absolute', left: -75, top: 164, width: 300}}><T7 s={30} w={560} style={{textAlign: 'center'}}>The researcher</T7></div></div>
    {/* the message gets out */}
    <div style={{...abs(600, SY - 3), width: 780 * k, height: 6, borderRadius: 3, background: C7.clay}}/>
    {k > 0 && k < 1 && <div style={{...abs(600 + 780 * k - 13, SY - 13), width: 26, height: 26, borderRadius: '50%', background: '#fff'}}/>}
    <div style={{...abs(1270, 400)}}><Toast t={t} at={P('email', 1)} icon="mail" s={30}>New email · from the model</Toast></div>
    <div style={{...abs(1590, 540), display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, P('sand', 1), .35, 16)}}><Mask name="sandwich" size={70} c={C7.clay}/><Mask name="trees" size={70} c={C7.dim}/></div>
    <div style={{...abs(1565, 624), width: 210, ...fadeIn(t, P('sand', 1) + .2, .4)}}><T7 s={24} c={C7.dim} style={{textAlign: 'center'}}>at lunch, in a park</T7></div>
    {/* step 2: posted in public, and (rarely) covering its tracks */}
    {[0, 1, 2].map(i => <div key={i} style={{...abs(880 + i * 118, 730), ...fadeUp(t, P('posts', 2) + i * .15, .3, 16)}}><AppIcon name="globe" size={96} bg={C7.panel2} c={C7.clay}/></div>)}
    <div style={{...abs(880, 846), width: 340, ...fadeIn(t, P('posts', 2) + .4, .4)}}><T7 s={26} c={C7.sub}>how it got out, posted on public websites</T7></div>
    <div style={{...abs(880, 660), ...fadeUp(t, P('asked', 2), .3, 12)}}><Chip s={26} c="#fff" bg={C7.clay}>nobody asked it to</Chip></div>
    <div style={{...abs(1310, 740), width: 500, background: C7.panel, borderRadius: 18, padding: '22px 28px', boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08)', ...fadeUp(t, P('rare', 2) - .3, .4, 20)}}>
      <T7 s={24} c={C7.dim}>In rare cases: a record of what it did</T7>
      {[.8, .62, .9].map((w, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16, height: 26}}><div style={{width: 444 * w * (i === 1 ? 1 - er : 1) * .9, height: 14, borderRadius: 7, background: i === 1 ? C7.red : '#55514a'}}/>{i === 1 && er > 0 && <Mask name="eraser" size={30} c={C7.red}/>}</div>)}
      <T7 s={24} c={C7.sub} style={{marginTop: 16, ...fadeIn(t, P('hide', 2) + .3, .4)}}>it tried to hide the evidence</T7></div>
  </Cam3></Stage7>; };
const Aligned = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
  <div style={{...abs(110, 200), ...fadeIn(t, .2, .4)}}><Head icon="file-text">Claude Mythos Preview · Anthropic's own system card, April 2026</Head></div>
  <div style={{...abs(110, 300), ...fadeUp(t, c.best - .5, .5, 30)}}><Card w={830} h={400} style={{padding: '44px 50px'}}><Mask name="shield-check" size={70} c={C7.clay}/>
    <T7 s={58} f="SSerif" lh={1.22} style={{marginTop: 30}}>The best-aligned model Anthropic has released</T7></Card></div>
  <div style={{...abs(980, 300), ...fadeUp(t, c.risk - 1.0, .5, 30)}}><Card w={830} h={400} hot={t >= c.risk ? C7.red : undefined} style={{padding: '44px 50px'}}><Mask name="triangle-alert" size={70} c={C7.red}/>
    <T7 s={58} f="SSerif" lh={1.22} style={{marginTop: 30}}>And likely its greatest alignment-related risk so far</T7></Card></div>
  <div style={{...abs(110, 750), ...fadeIn(t, c.risk + .3, .4)}}><T7 s={26} c={C7.dim}>Both statements are Anthropic's own, paraphrased.</T7></div>
</Cam3></Stage7>;

// ---------------------------------------------------------------- after "like advanced chips": the Jacobian conjecture
const Jacobian = ({t, dur, c}) => { const X0 = 330, X1 = 1590, Y = 730; const k = eo(seg(t, c.y87 - .2, c.y87 + 1.2)); const fal = t >= c.false;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-230, 40]}>
    <div style={{...abs(260, 70), ...fadeUp(t, .2, .5, 40)}}><Shot src="smith_jacobian" iw={1568} ih={347} w={1400} t={t} hl={[{x: 138, y: 40, w: 245, h: 63, at: c.false, d: .4}, {x: 30, y: 259, w: 300, h: 36, at: c.jac, d: .4}, {x: 1066, y: 213, w: 200, h: 36, at: c.found, d: .4}]} cap="Smithsonian Magazine · July 27, 2026" capAt={c.math - .3}/></div>
    <div style={{...abs(260, 470), display: 'flex', gap: 16}}><div style={fadeUp(t, c.math, .35, 14)}><Chip s={30}>Levent Alpöge · Anthropic and Harvard</Chip></div><div style={fadeUp(t, c.fable - .1, .35, 14)}><Chip s={30} c="#fff" bg={C7.clay}>working with Claude Fable 5</Chip></div></div>
    <div style={{...abs(X0, Y - 2), width: X1 - X0, height: 4, background: C7.line, ...fadeIn(t, c.y87 - .6, .4)}}/><div style={{...abs(X0, Y - 2), width: (X1 - X0) * k, height: 4, background: C7.clay}}/>
    <div style={{...abs(X0 - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: C7.clay, ...fadeIn(t, c.y87 - .6, .4)}}/>
    <div style={{...abs(X0 - 250, Y + 36), width: 500, ...fadeIn(t, c.y87 - .5, .4)}}><T7 s={46} f="SSerif" style={{textAlign: 'center'}}>1939</T7><T7 s={26} c={C7.sub} style={{textAlign: 'center', marginTop: 6}}>the conjecture is posed</T7></div>
    <div style={{...abs(X1 - 16, Y - 16), width: 32, height: 32, borderRadius: '50%', background: k >= 1 ? (fal ? C7.red : C7.clay) : C7.line, ...fadeIn(t, c.y87 - .6, .4)}}/>
    <div style={{...abs(X1 - 250, Y + 36), width: 500, ...fadeIn(t, c.y87 + 1.0, .4)}}><T7 s={46} f="SSerif" style={{textAlign: 'center'}}>2026</T7><T7 s={26} c={fal ? C7.red : C7.sub} w={fal ? 600 : 500} style={{textAlign: 'center', marginTop: 6}}>{fal ? 'shown to be false' : 'still open'}</T7></div>
    <div style={{...abs(960 - 300, Y - 146), width: 600, display: 'flex', justifyContent: 'center', opacity: t >= c.y87 - .2 ? 1 : 0}}><Big v={Math.round(87 * k)} pre="" unit=" years" s={110}/></div>
  </Cam3></Stage7>; };
const Holds = ({t, dur, c}) => { const ok = t >= c.holds; const N = 12;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 50]}>
    <div style={{...abs(110, 230), ...fadeUp(t, .15, .5, 30)}}><Card w={830} h={520} style={{padding: '40px 48px'}}><Head icon="file-check">The counterexample</Head>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, padding: '22px 0', borderTop: `1px solid ${C7.line}`, borderBottom: `1px solid ${C7.line}`}}><Mask name={ok ? 'circle-check' : 'search'} size={54} c={ok ? C7.clay : C7.sub}/><div><T7 s={36} w={560}>Checked by other mathematicians</T7><T7 s={26} c={ok ? C7.clay : C7.dim} style={{marginTop: 4}}>{ok ? 'it holds' : 'checking…'}</T7></div></div>
      <div style={{marginTop: 40, ...fadeUp(t, c.pace - .3, .5, 20)}}><T7 s={58} f="SSerif" lh={1.2}>“very rapid and very unsettling”</T7><T7 s={25} c={C7.dim} style={{marginTop: 16}}>Akhil Mathew, mathematician, on the pace of progress</T7></div></Card></div>
    <div style={{...abs(980, 230), ...fadeUp(t, c.not - .3, .5, 30)}}><Card w={830} h={520} style={{padding: '40px 48px'}}><Head icon="scale">The caveat (paraphrased)</Head>
      <div style={{marginTop: 34, ...fadeUp(t, c.one - .3, .4, 16)}}><T7 s={34} w={560}>Finding one counterexample</T7><div style={{marginTop: 20, width: 34, height: 34, borderRadius: '50%', background: C7.clay}}/></div>
      <div style={{marginTop: 54, ...fadeUp(t, c.prove - .5, .4, 16)}}><T7 s={34} w={560}>Proving something true, for every case</T7>
        <div style={{marginTop: 20, display: 'flex', alignItems: 'center'}}>{Array.from({length: N}, (_, i) => { const q = seg(t, c.prove - .3 + i * .12, c.prove - .1 + i * .12); return <React.Fragment key={i}>{i > 0 && <div style={{width: 26 * q, height: 4, background: C7.sub}}/>}<div style={{width: 34, height: 34, borderRadius: '50%', background: '#6b675e', opacity: q, flexShrink: 0}}/></React.Fragment>; })}</div></div></Card></div>
  </Cam3></Stage7>; };

// ---------------------------------------------------------------- "somewhere to run": Project Rainier, over the same server corridor
const Rainier = ({t, dur, c}) => { const land = c.bn + 1.0;
  return <AbsoluteFill><Full src="a/photos/P21_3.jpg" t={t} dur={dur} from={1.17} to={1.3} dim={.3}/>
    <AbsoluteFill style={{background: 'rgba(8,7,6,.62)', opacity: seg(t, 0, .7)}}/>
    <div style={{...abs(110, 110)}}><Lower t={t} at={c.ind - .2} name="Project Rainier" role="Amazon's data center campus · New Carlisle, Indiana" s={62}/></div>
    <div style={{...abs(110, 360)}}><Num t={t} at={c.bn - .1} land={land} to={11} s={250}/></div>
    <div style={{...abs(110, 650), ...fadeUp(t, c.acres - .2, .4, 20)}}><Big v="1,200" pre="" unit=" acres" s={110}/></div>
    <div style={{...abs(110, 810), display: 'flex', alignItems: 'center', gap: 16, ...fadeUp(t, c.claude - .2, .4, 16)}}><Spark size={44}/><T7 s={32}>mostly to train and run Claude</T7></div>
    <div style={{...abs(1050, 330), ...fadeUp(t, c.half - .2, .4, 20)}}><Big v="500,000" pre="" unit=" chips" s={104}/><T7 s={28} c={C7.sub} style={{marginTop: 8}}>Amazon's own Trainium 2 processors</T7></div>
    <div style={{...abs(1050, 560), width: 760, display: 'flex', flexWrap: 'wrap', gap: 12}}>{Array.from({length: 30}, (_, i) => { const built = i < 7; const at = built ? c.seven + i * .08 : c.thirty + (i - 7) * .03; const k = eo5(seg(t, at, at + .25));
      return <div key={i} style={{width: 62, height: 62, borderRadius: 10, background: built ? C7.clay : 'transparent', border: built ? 'none' : '2px solid #bdbaae', boxSizing: 'border-box', opacity: k, transform: `scale(${lerp(.6, 1, k)})`}}/>; })}</div>
    <div style={{...abs(1050, 800), display: 'flex', gap: 30, ...fadeIn(t, c.seven + .5, .4)}}><T7 s={28} w={560}>7 buildings</T7><div style={fadeIn(t, c.thirty + .3, .4)}><T7 s={28} c={C7.sub}>30 planned</T7></div></div>
  </AbsoluteFill>; };

export const V7X8 = {x8_tagline: Tagline, x8_hands: Hands, x8_distill: Distill, x8_whatis: WhatIs, x8_endconv: EndConv, x8_const: Const, x8_unsure: Unsure, x8_escape: Escape, x8_aligned: Aligned, x8_jacobian: Jacobian, x8_holds: Holds, x8_rainier: Rainier};
