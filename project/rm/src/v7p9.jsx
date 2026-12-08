// v7: Part 9 (The IPO), built on the SEC filing itself (S-1, and Amendment No. 3 of November 17, 2026), plus AP, CNBC and
// Anthropic's own words. The IPO: the plan as the prospectus stated it, then the pricing from Anthropic's release of 18 Nov 2026 and the first-day close from the AP (rewritten 20 Nov). Scene keys are prefixed v9_.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {clamp, seg, eo, eo5, eio, lerp, hexA} from './lib.jsx';
import {Mask, Clip, abs} from './v6kit.jsx';
import {C7, T7, fadeUp, fadeIn, Stage7, Cam3, Shot, Photo, Num, Lower, Label, Spark, Win, Prompt, Sys, Avatar, Thinking, Mid, Full, Row, Cal, Chip, Card, Sw, AppIcon, AccessRow, Big} from './v7kit.jsx';

const Head = ({icon, children}) => <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 6}}>{icon === 'spark' ? <Spark size={36}/> : <Mask name={icon} size={38} c={C7.sub}/>}<T7 s={29} c={C7.sub}>{children}</T7></div>;
const typedN = (t, at, d, text) => Math.floor(clamp((t - at) / d) * text.length);
const FILING = "Anthropic's prospectus · SEC filing of November 17, 2026";
// the prospectus as one large page the camera travels across. stops: [arrival time, x, y] in the page's own pixels
const DOC = {src: 's1a_prospectus', iw: 2093, ih: 1114};
const DocPan = ({t, W = 2600, stops, hl, cx = 590, cy = 430}) => { const s = W / DOC.iw; let x = stops[0][1], y = stops[0][2];
  for (let j = 1; j < stops.length; j++) { const k = eio(seg(t, stops[j][0] - 1.2, stops[j][0] - .1)); x = lerp(x, stops[j][1], k); y = lerp(y, stops[j][2], k); }
  return <div style={{position: 'absolute', left: cx - x * s, top: cy - y * s}}><Shot {...DOC} w={W} t={t} hl={hl} radius={6}/></div>; };
// covers the page to the right of the reading area; wider and taller than the frame, so nothing shows past the edges when the camera pulls back
const Fade = () => <div style={{position: 'absolute', left: 0, top: -500, width: 3600, height: 2100, background: `linear-gradient(90deg, transparent 960px, ${C7.bg} 1210px)`}}/>;
const Item = ({t, at, label, children, last}) => <div style={{padding: '20px 0', borderBottom: last ? 'none' : `1px solid ${C7.line}`, ...fadeUp(t, at, .4, 16)}}><T7 s={26} c={C7.sub}>{label}</T7><div style={{marginTop: 6}}>{children}</div></div>;

// 1. the one place left: the public
const Ipo = ({t, dur, c}) => { const k = eo5(seg(t, c.ipo + .15, c.ipo + .4));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 2]} ry={[-3, 1]} z={[140, 220]}><Mid><Card w={1100} h={400} hot={hexA(C7.clay, .7)} style={{padding: '34px 50px'}}><Head icon="circle-dollar-sign">Where the money comes from</Head>
    <AccessRow t={t} icon="handshake" name="Private investors" sub="Series A to Series H" k={1}/>
    <AccessRow t={t} icon="chart-candlestick" name="The public" sub={k > .5 ? 'The IPO' : 'The one place left'} subc={C7.clay} k={k} last/></Card></Mid></Cam3></Stage7>; };

// 2. the filing itself
const Filing = ({t, dur, c}) => { const push = eio(seg(t, c.inside - .3, dur));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[6, -3]} z={[-220, 20]}>
    <div style={{position: 'absolute', left: 110, top: 150, transform: `scale(${1 + .14 * push})`, transformOrigin: '50% 55%'}}><div style={fadeUp(t, .1, .5, 40)}><Shot src="s1_cover" iw={1500} ih={700} w={1040} t={t} hl={[{x: 1108, y: 24, w: 298, h: 36, at: c.oct + .6, d: .5}, {x: 675, y: 334, w: 221, h: 40, at: c.files + .4, d: .4}]} cap="U.S. Securities and Exchange Commission · EDGAR" capAt={.5}/></div></div>
    <div style={{position: 'absolute', left: 1220, top: 320, opacity: 1 - push}}><div style={fadeUp(t, c.files - .2, .45, 30)}><Shot src="news18_ant" iw={1360} ih={370} w={600} t={t} hl={[{x: 580, y: 202, w: 273, h: 66, at: c.files + .6, d: .4}]} cap="News18, via MSN" capAt={c.files + .2}/></div></div>
  </Cam3></Stage7>; };

// 3. revenue, from the prospectus
const Rev9 = ({t, dur, c}) => { const land = c.bn + 1.3; const g = eo(seg(t, c.bn - .2, land)); const B = 900, H = 400;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-5, 4]} z={[-200, 30]}>
    <div style={{position: 'absolute', left: 110, top: 90, ...fadeUp(t, .1, .5, 40)}}><Shot src="s1a_revenue_c" iw={2530} ih={190} w={1700} t={t} hl={[{x: 15, y: 7, w: 690, h: 60, at: land - .1, d: .6}, {x: 1790, y: 7, w: 420, h: 60, at: c.x13 - .3, d: .5}]} cap={FILING} capAt={.5}/></div>
    <div style={{...abs(150, 370)}}><div style={fadeIn(t, c.rev + .3, .4)}><T7 s={32} c={C7.sub}>Revenue, first nine months of 2026</T7></div><div style={{height: 260, marginTop: 8}}><Num t={t} at={c.bn - .2} land={land} to={33.2} dec={1} s={260}/></div></div>
    <div style={{...abs(1180, B), width: 600, height: 3, background: C7.line}}/>
    <div style={{...abs(1240, B - 30), width: 190, ...fadeIn(t, c.rev + .3, .4)}}><div style={{width: 190, height: 30, borderRadius: '8px 8px 0 0', background: '#bdbaae'}}/><T7 s={28} c={C7.sub} style={{textAlign: 'center', marginTop: 16, whiteSpace: 'nowrap'}}>2025 · $2.5B</T7></div>
    <div style={{...abs(1510, B - Math.max(4, H * g)), width: 190, ...fadeIn(t, c.bn - .3, .3)}}><div style={{width: 190, height: Math.max(4, H * g), borderRadius: '8px 8px 0 0', background: C7.clay}}/><T7 s={28} c={C7.sub} style={{textAlign: 'center', marginTop: 16, whiteSpace: 'nowrap', marginLeft: -20, width: 230}}>2026 · $33.2B</T7></div>
    <div style={{...abs(1240, B - 150), width: 190, display: 'flex', justifyContent: 'center', ...fadeUp(t, c.x13, .35, 14)}}><Big v={13} pre="" unit="x" s={90}/></div>
  </Cam3></Stage7>; };

// 4. 1,900+ customers at $1M a year or more: one dot each
const Customers = ({t, dur, c}) => { const land = c.n + 1.1; const n = Math.round(1900 * eo(seg(t, c.n - .2, land)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 30]}>
    <div style={{...abs(200, 100), height: 230}}><Num t={t} at={c.n - .2} land={land} to={1900} pre="" unit="+" s={230}/></div>
    <div style={{...abs(1010, 140)}}><T7 s={60} f="SSerif" style={fadeIn(t, c.n, .4)}>customers</T7><div style={fadeUp(t, c.m - .2, .4, 14)}><T7 s={38} c={C7.clay} style={{marginTop: 6}}>each paying over $1M a year</T7></div></div>
    <div style={{...abs(200, 440), width: 1520, display: 'flex', flexWrap: 'wrap', gap: 6}}>{Array.from({length: 1900}, (_, i) => <div key={i} style={{width: 14, height: 14, borderRadius: '50%', background: i < n ? C7.clay : '#262624'}}/>)}</div>
  </Cam3></Stage7>; };

// 5-6. operating result by quarter. step 0: the first profit; 1: back to a loss
const QS = [['Q1 2026', -1667], ['Q2 2026', 974], ['Q3 2026', -567]];
const Quarter = ({t, dur, c, step}) => { const C = k => c[k] ?? 99; const Z = 540, SC = 300 / 1667, X = [330, 700, 1070], BW = 240; const lm = C('m') + 1.0;
  const g = [step === 0 ? eo(seg(t, .2, .9)) : 1, step === 0 ? eo(seg(t, C('profit') - .1, C('profit') + .8)) : 1, step === 1 ? eo(seg(t, C('loss') - .6, C('loss') + .3)) : 0];
  const lab = ['−$1.7B', '', '−$567M'];
  return <Stage7 t={t} light={step ? C7.red : C7.green} k={.04}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={step ? [1, -3] : [5, 1]} z={step ? [-110, -60] : [-190, -110]}>
    <div style={{...abs(260, 110)}}><T7 s={34} c={C7.sub}>Operating result, by quarter</T7></div>
    <div style={{...abs(260, Z), width: 1120, height: 3, background: C7.line}}/>
    {QS.map(([q, v], i) => { const h = Math.max(g[i] > 0 ? 4 : 0, Math.abs(v) * SC * g[i]); const pos = v > 0; const col = pos ? C7.green : i === 2 ? C7.red : '#8d8a80';
      return <React.Fragment key={q}>
        <div style={{...abs(X[i], pos ? Z - h : Z + 3), width: BW, height: h, borderRadius: pos ? '10px 10px 0 0' : '0 0 10px 10px', background: col}}/>
        <div style={{...abs(X[i], pos ? Z + 18 : Z - 52), width: BW, opacity: i === 2 && step === 0 ? .35 : 1}}><T7 s={28} c={C7.sub} style={{textAlign: 'center'}}>{q}</T7></div>
        {lab[i] && <div style={{...abs(X[i], Z + 3 + Math.abs(v) * SC + 14), width: BW, opacity: clamp(g[i] * 2 - 1)}}><T7 s={36} w={650} c={col} style={{textAlign: 'center'}}>{lab[i]}</T7></div>}</React.Fragment>; })}
    <div style={{...abs(1400, 250)}}><div style={step === 0 ? fadeUp(t, C('profit') + .6, .35, 14) : {}}><Chip s={28} c="#141413" bg={C7.green}>First operating profit</Chip></div>
      <div style={{height: 130, marginTop: 18}}>{step === 0 ? <Num t={t} at={C('m') - .2} land={lm} to={974} unit="M" s={130}/> : <Big v={974} unit="M" s={130}/>}</div>
      <T7 s={28} c={C7.sub} style={{marginTop: 8, opacity: step === 0 ? seg(t, lm, lm + .4) : 1}}>second quarter of 2026</T7></div>
  </Cam3></Stage7>; };

// 7. the paper loss, and how much of it is an accounting effect
const Paper = ({t, dur, c}) => { const land = c.bn + 1.2; const W = 1620, A = 94.3 / 104; const sp = eo(seg(t, c.pct - .1, c.pct + .8));
  return <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-180, 40]}>
    <div style={{...abs(150, 110), ...fadeIn(t, c.paper, .4)}}><T7 s={32} c={C7.sub}>Net loss, first nine months of 2026</T7></div>
    <div style={{...abs(150, 160), height: 240}}><Num t={t} at={c.bn - .2} land={land} to={104} s={240}/></div>
    <div style={{...abs(150, 500), width: W, height: 90, borderRadius: 12, overflow: 'hidden', display: 'flex', opacity: seg(t, land - .2, land + .2)}}>
      <div style={{width: W * A, height: 90, background: `repeating-linear-gradient(135deg, ${hexA(C7.clay, lerp(1, .32, sp))} 0 14px, ${hexA(C7.clay, lerp(1, .14, sp))} 14px 28px)`}}/><div style={{flex: 1, background: C7.clay, marginLeft: 6 * sp}}/></div>
    <div style={{...abs(150, 440), ...fadeUp(t, c.pct + .6, .35, 12)}}><T7 s={34} w={620}>Over 90%</T7></div>
    <div style={{...abs(150, 620), width: W * A}}><div style={fadeUp(t, c.acct, .4, 14)}><T7 s={40} w={620}>$94.3B · an accounting effect</T7></div><div style={fadeUp(t, c.value - .2, .4, 14)}><T7 s={30} c={C7.sub} style={{marginTop: 8}}>a non-cash charge, caused by the company's own value rising so fast</T7></div></div>
    <div style={{...abs(150 + W * A + 6, 620), width: W * (1 - A), ...fadeIn(t, c.acct + .4, .4)}}><T7 s={30} c={C7.clay} w={620}>the rest</T7></div>
  </Cam3></Stage7>; };

// 8. the plan, read off the prospectus; then what was actually sold, read off Anthropic's own release of November 18, 2026
const Plan = ({t, dur, c}) => { const sw = eo(seg(t, c.nov - .6, c.nov + .2)), sold = t >= c.sold - .1, D = sold ? C7.dim : C7.text;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[3, -2]} z={[-80, 20]}>
    <div style={{opacity: (1 - sw) * clamp((t - .1) / .5)}}><DocPan t={t} stops={[[0, 1100, 260], [c.ant - .1, 1640, 337], [c.price - .1, 420, 337]]} hl={[{x: 830, y: 97, w: 540, h: 70, at: c.shares + .3, d: .6}, {x: 1750, y: 320, w: 95, h: 34, at: c.ant - .1, d: .3}, {x: 1093, y: 293, w: 970, h: 32, at: c.price - .9, d: .7}, {x: 15, y: 320, w: 385, h: 34, at: c.price - .1, d: .5}]}/></div>
    <Fade/>
    {t >= c.nov - .6 && <div style={{...abs(120, 140), ...fadeUp(t, c.nov - .5, .5, 40)}}><Shot src="an_ipo_release" iw={1720} ih={1150} w={1030} t={t} hl={[{x: 984, y: 637, w: 195, h: 40, at: c.sold, d: .5}, {x: 351, y: 637, w: 104, h: 40, at: c.at, d: .4}]} cap="anthropic.com · November 18, 2026" capAt={c.nov}/></div>}
    <div style={{...abs(1230, 130)}}><Card w={600} h={810} style={{padding: '18px 44px'}}>
      <Item t={t} at={c.shares + 1.3} label="The plan · shares on offer"><Big v="825" pre="" unit="M" s={96} c={D} uc={sold ? C7.dim : C7.clay}/></Item>
      <Item t={t} at={c.ant + .5} label="Nasdaq ticker"><Big v="" pre="" unit="ANT" s={96}/></Item>
      <Item t={t} at={c.price} label="The plan · price per share"><div style={{display: 'flex', alignItems: 'baseline', gap: 16}}><Big v="70" unit="" s={96} c={D}/><T7 s={52} c={C7.dim}>to</T7><Big v="78" unit="" s={96} c={D}/></div></Item>
      <Item t={t} at={c.sold - .1} label="Sold · November 18, 2026" last><div style={{display: 'flex', alignItems: 'baseline', gap: 14, height: 118, whiteSpace: 'nowrap'}}><Big v="980" pre="" unit="M" s={88}/>{t >= c.at - .1 && <div style={{display: 'flex', alignItems: 'baseline', gap: 14, ...fadeIn(t, c.at - .1, .3)}}><T7 s={40} c={C7.dim}>at</T7><Big v="83" unit="" s={88} c={C7.clay}/></div>}</div></Item>
    </Card></div>
    <div style={{...abs(1230, 958), ...fadeIn(t, .6, .4)}}><T7 s={22} c={C7.dim}>{t >= c.nov ? "The prospectus, and Anthropic's release of November 18, 2026" : FILING}</T7></div>
  </Cam3></Stage7>; };

// 9. the sale in one number, next to SpaceX's own pricing night, and where the shares ended their first day. Figures: Anthropic's release
// (980,000,000 x $83.00), the Associated Press of November 19, 2026 (SpaceX about $75 billion in June; the close at $97.17)
const Sale = ({t, dur, c}) => { const lb = c.bn + 1.0, lc = c.close + .6; const bar = (v, at) => 560 * v / 81.34 * eo(seg(t, at, at + .7)); const px = lerp(83, 97.17, eo(seg(t, c.day + .2, lc)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[-3, 2]} z={[-90, 10]}>
    <div style={{...abs(150, 110)}}><Label t={t} at={.15}>The sale · pricing night, November 18, 2026</Label><div style={{height: 300, marginTop: 6}}><Num t={t} at={c.bn - .2} land={lb} to={81} unit="B" s={300}/></div></div>
    <div style={{...abs(150, 560), ...fadeUp(t, lb + .3, .5, 30)}}><Shot src="ap_ipo_head" iw={1344} ih={212} w={800} t={t} cap="The Associated Press, via Yahoo Finance · November 19, 2026" capAt={lb + .6}/></div>
    <div style={{...abs(1080, 150), width: 760}}>
      <div style={fadeUp(t, c.sx - .5, .4, 16)}><T7 s={26} c={C7.sub}>Raised on pricing night</T7></div>
      <div style={{marginTop: 26, ...fadeUp(t, c.sx - .4, .4, 16)}}><T7 s={30} w={560}>Anthropic · November 2026</T7><div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 8}}><div style={{width: bar(81.34, c.sx - .3), flexShrink: 0, height: 34, borderRadius: 8, background: C7.clay}}/><T7 s={40} w={700}>$81.3B</T7></div></div>
      <div style={{marginTop: 30, ...fadeUp(t, c.sx, .4, 16)}}><T7 s={30} w={560} c={C7.sub}>SpaceX · June 2026</T7><div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 8}}><div style={{width: bar(75, c.sxbn - .2), flexShrink: 0, height: 34, borderRadius: 8, background: '#6a665e'}}/>{t >= c.sxbn - .1 && <T7 s={40} w={700} c={C7.sub}>$75B</T7>}</div></div>
    </div>
    <div style={{...abs(1080, 600), width: 760, ...fadeUp(t, c.day - .3, .5, 24)}}><Card w={700} h={270} style={{padding: '26px 40px'}}><T7 s={26} c={C7.sub}>First day of trading · November 19, 2026</T7>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 14}}><Big v="83" unit="" s={84} c={C7.dim}/><T7 s={44} c={C7.dim}>to</T7><Big v={px.toFixed(2)} unit="" s={120} c={t >= lc ? C7.text : C7.sub}/></div>
      <T7 s={24} c={C7.dim} style={{marginTop: 10}}>the offer price, and the close</T7></Card></div>
  </Cam3></Stage7>; };

// 10-11. the seven co-founders. step 0: what each stake is worth; 1: the pledge
const F7 = [['Dario Amodei', 'a/photos/P01_1.jpg', '50% 25%'], ['Daniela Amodei', 'a/photos/daniela.jpg', '50% 25%'], ['Tom Brown'], ['Chris Olah'], ['Jared Kaplan'], ['Jack Clark'], ['Sam McCandlish']];
const Founders = ({t, dur, c, step}) => { const C = k => c[k] ?? 99; const lb = C('bn') + 1.1, lp = C('pct') + 1.0; const pk = step === 1 ? eo(seg(t, C('pct') - .2, lp)) : 0;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={step ? [1, -3] : [5, 1]} z={step ? [-110, -50] : [-190, -110]}>
    {step === 0 && <div style={{position: 'absolute', left: 95, top: 18, ...fadeUp(t, .1, .5, 40)}}><Photo src="a/photos/listing_day.jpg" w={580} h={326} t={t} dur={dur} pos="50% 9%" from={1.0} to={1.04}/><T7 s={18} c={C7.dim} style={{marginTop: 6, width: 580, whiteSpace: 'nowrap'}}>Opening bell ceremony, Nasdaq · November 19, 2026 · photo supplied</T7></div>}
    {step === 0 ? <div style={{position: 'absolute', left: 735, top: 84, ...fadeUp(t, C('before') - .5, .5, 40)}}><Shot src="cnbc_seven" iw={1570} ih={350} w={860} t={t} cap="CNBC · November 14, 2026" capAt={C('before') - .1}/></div>
      : <div style={{position: 'absolute', left: 210, top: 100, ...fadeUp(t, C('all') - .1, .5, 40)}}><Shot src="s1a_pledge_c" iw={2530} ih={190} w={1500} t={t} hl={[{x: 310, y: 6, w: 2200, h: 60, at: C('pct') - .5, d: .9}, {x: 15, y: 66, w: 500, h: 60, at: C('pct') + .4, d: .4}]} cap={FILING} capAt={C('all') + .3}/></div>}
    <div style={{...abs(95, 380), display: 'flex', gap: 20}}>{F7.map(([n, src, pos], i) => <div key={n} style={{width: 230, height: 290, background: C7.panel, borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 24, boxSizing: 'border-box', ...(step === 0 ? fadeUp(t, C('seven') - .5 + i * .12, .35, 20) : {})}}>
      {src ? <Avatar src={src} size={92} pos={pos}/> : <div style={{height: 78, display: 'flex', alignItems: 'flex-end'}}><div style={{width: 44, height: 3, borderRadius: 2, background: C7.clay, marginBottom: 16}}/></div>}
      {src ? <T7 s={25} w={540} style={{marginTop: 14, textAlign: 'center'}}>{n}</T7> : <div style={{textAlign: 'center'}}>{n.split(' ').map((x, j) => <T7 key={j} s={31} w={540} f="SSerif" lh={1.14}>{x}</T7>)}</div>}
      <div style={{marginTop: 10, ...(step === 0 ? fadeIn(t, lb - .1 + i * .04, .3) : {})}}><Big v={18} s={44}/></div>
      {step === 1 && <div style={{width: 170, height: 12, borderRadius: 6, background: '#3a3833', marginTop: 12, overflow: 'hidden'}}><div style={{width: 170 * .8 * pk, height: 12, background: C7.clay}}/></div>}</div>)}</div>
    <div style={{...abs(0, 730), width: 1920, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 30}}>
      {step === 0 ? <><div style={{height: 180}}><Num t={t} at={C('bn') - .2} land={lb} to={18} s={180}/></div><T7 s={48} f="SSerif" c={C7.sub} style={fadeIn(t, lb, .4)}>each, at the expected price</T7></>
        : <><div style={{height: 180}}><Num t={t} at={C('pct') - .2} land={lp} to={80} pre="" unit="%" s={180}/></div><T7 s={48} f="SSerif" c={C7.sub} style={fadeIn(t, lp, .4)}>pledged to be given away</T7></>}</div>
  </Cam3></Stage7>; };

// 12. control: two single shares, read off the prospectus
const Control = ({t, dur, c}) => { const lh = c.half + .9;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[3, -2]} z={[-80, 20]}>
    <div style={fadeIn(t, .1, .5)}><DocPan t={t} stops={[[0, 330, 640], [c.half - .3, 330, 705], [c.board - .7, 1760, 540]]} hl={[{x: 15, y: 694, w: 560, h: 32, at: c.half - .2, d: .6}, {x: 1802, y: 527, w: 256, h: 32, at: c.board - .6, d: .4}]}/></div>
    <Fade/>
    <div style={{...abs(1230, 170)}}><Card w={600} h={720} style={{padding: '18px 44px'}}>
      <Item t={t} at={c.share} label="One special share · the co-founders"><div style={{height: 120}}><Num t={t} at={c.half - .1} land={lh} to={50.1} dec={1} pre="" unit="%" s={120}/></div><T7 s={30} c={C7.sub} style={{marginTop: 4, ...fadeIn(t, lh, .3)}}>of all the votes</T7></Item>
      <Item t={t} at={c.trust} label="One more · the Long-Term Benefit Trust" last><div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 10, ...fadeUp(t, c.board, .35, 12)}}><Mask name="circle-check" size={54} c={C7.clay}/><T7 s={40} w={620} lh={1.2}>elects a majority of the board</T7></div></Item>
    </Card></div>
    <div style={{...abs(1230, 910), ...fadeIn(t, .6, .4)}}><T7 s={22} c={C7.dim}>{FILING}</T7></div>
  </Cam3></Stage7>; };

// 13. what a buyer gets
const Passenger = ({t, dur, c}) => { const k = eo5(seg(t, c.pass, c.pass + .25)); const no = t >= c.driver;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-100, 160]}><Mid><Card w={1000} h={400} hot={no ? hexA(C7.red, .7) : null} style={{padding: '34px 50px'}}><Head icon="chart-candlestick">If you buy the stock</Head>
    <AccessRow t={t} icon="user-round" name="Passenger" sub={k > .5 ? 'Along for the ride' : 'Off'} subc={k > .5 ? C7.green : C7.dim} k={k}/>
    <AccessRow t={t} icon="key-round" name="Driver" sub={no ? 'Not included' : 'Off'} subc={no ? C7.red : C7.dim} k={0} last/></Card></Mid></Cam3></Stage7>; };

// 14. ninety-four pages of risk factors
const Fineprint = ({t, dur, c}) => { const land = c.n + 1.1; const n = Math.round(94 * eo(seg(t, c.n - .2, land)));
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[5, -4]} z={[-180, 60]}>
    <div style={{...abs(200, 130), height: 280}}><Num t={t} at={c.n - .2} land={land} to={94} pre="" unit="" s={280}/></div>
    <div style={{...abs(620, 230), ...fadeUp(t, c.n + .3, .4, 16)}}><T7 s={64} f="SSerif">pages of risk factors</T7></div>
    <div style={{...abs(200, 520), width: 1536, display: 'flex', flexWrap: 'wrap', gap: 14}}>{Array.from({length: 94}, (_, i) => <div key={i} style={{width: 50, height: 66, borderRadius: 6, background: i < n ? '#f4f2ea' : '#262624', padding: '9px 8px', boxSizing: 'border-box'}}>
      {i < n && [0, 1, 2, 3, 4].map(j => <div key={j} style={{height: 3, background: '#b9b5a8', marginBottom: 6, width: j === 4 ? '60%' : '100%'}}/>)}</div>)}</div>
  </Cam3></Stage7>; };

// 15-17. three of them
const Risks = ({t, dur, c}) => { const tag = (at, x) => <div style={fadeUp(t, at, .3, 10)}><Chip s={28}>{x}</Chip></div>;
  return <Stage7 t={t} light={C7.red} k={.04}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-160, 60]}><Mid><Card w={1320} h={530} style={{padding: '34px 56px'}}><Head icon="file-warning">Risk factors · from the filing</Head>
    <AccessRow t={t} at={c.bill - .5} icon="server" name="A $900B bill for computing power" right={<span/>} s={46}/>
    <AccessRow t={t} at={c.pent - .1} icon="shield-alert" name="The unresolved fight with the Pentagon" right={<span/>} s={46}/>
    <AccessRow t={t} at={c.inv - .4} icon="handshake" name="Amazon and Google" right={<div style={{display: 'flex', gap: 12}}>{tag(c.inv, 'investors')}{tag(c.sup, 'suppliers')}{tag(c.comp, 'competitors')}</div>} s={46} last/></Card></Mid></Cam3></Stage7>; };

// 18. the sentence itself
const RISK = {src: 's1a_risk_c', iw: 2530, ih: 494};
const Exist = ({t, dur, c}) => <Stage7 t={t} light={C7.red} k={.05}><Cam3 t={t} dur={dur} rx={[3, 0]} ry={[-3, 2]} z={[-100, 110]} origin="50% 55%"><Mid>
  <div style={fadeUp(t, .1, .5, 40)}><Shot {...RISK} w={1720} t={t} hl={[{x: 570, y: 244, w: 720, h: 60, at: c.cat - .1, d: .7}, {x: 1300, y: 244, w: 440, h: 60, at: c.soc - .3, d: .5}]} cap="Anthropic's own IPO filing · Risk Factors" capAt={c.own}/></div></Mid></Cam3></Stage7>;

// 19. then and now: what the founders wrote, and what the filing tells investors
const Think = ({t, dur, c}) => <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[4, -4]} z={[-200, 20]}>
  <div style={{position: 'absolute', left: 310, top: 50, ...fadeUp(t, c.scared - 1.2, .5, 40)}}><Shot src="ant_core_para" iw={1518} ih={455} w={1300} t={t} hl={[{x: 500, y: 266, w: 668, h: 44, at: c.scared + .1, d: .7}]} cap="Anthropic, “Core views on AI safety” · what its founders wrote" capAt={c.scared - .8}/></div>
  <div style={{position: 'absolute', left: 210, top: 560, ...fadeUp(t, c.asking - .3, .5, 40)}}><Shot {...RISK} w={1500} t={t} hl={[{x: 570, y: 244, w: 720, h: 60, at: c.writing + .1, d: .6}, {x: 1300, y: 244, w: 440, h: 60, at: c.writing + .6, d: .4}]} cap="Anthropic's IPO filing · what it tells the people buying the shares" capAt={c.asking}/></div>
</Cam3></Stage7>;

// 20. five years back
const Five = ({t, dur, c}) => { const land = c.five + .8; const L = ['Dario Amodei left the chat', 'Daniela Amodei left the chat', 'Five more followed'];
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[5, 0]} ry={[-5, 4]} z={[-180, 60]}>
    <div style={{...abs(150, 370), height: 280}}><Num t={t} at={c.five} land={land} from={2026} to={2021} pre="" unit="" sep={false} s={280}/></div>
    <div style={{...abs(960, 280), ...fadeUp(t, c.walk - .9, .45, 24)}}><Card w={820} h={480} style={{padding: 0, overflow: 'hidden'}}><div style={{height: 64, borderBottom: `1px solid ${C7.line}`, display: 'flex', alignItems: 'center', gap: 14, padding: '0 26px'}}><Mask name="openai" size={28} c={C7.sub}/><T7 s={26} c={C7.sub}>OpenAI · 2021</T7></div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 40, padding: '70px 50px 0'}}>{L.map((x, i) => <Sys key={x} t={t} at={c.walk - .2 + i * .35} s={40} icon={i === 2 ? 'users-round' : 'door-open'}>{x}</Sys>)}</div></Card></div>
  </Cam3></Stage7>; };

// 21. now
const Today = ({t, dur, c}) => { const land = c.now + 1.4;
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[5, -4]} z={[-200, 40]}>
    <div style={{position: 'absolute', left: 110, top: 290, ...fadeUp(t, .1, .5, 40)}}><Shot src="ap_965" iw={1280} ih={366} w={900} crop={290} t={t} hl={[{x: 610, y: 131, w: 586, h: 68, at: land, d: .6}]} cap="AP · May 28, 2026" capAt={.5}/></div>
    <div style={{...abs(1100, 300)}}><T7 s={34} c={C7.sub}>Valuation · May 2026</T7><div style={{height: 240, marginTop: 8}}><Num t={t} at={c.now + .2} land={land} to={965} s={240}/></div></div>
  </Cam3></Stage7>; };

// 22. the question, asked of Claude. It is still thinking
const Bet = ({t, dur, c}) => { const q1 = 'The greatest bet in business history?', q2 = ' Or the top of the biggest bubble we have ever seen?';
  const n1 = typedN(t, c.bet - .5, 1.8, q1), n2 = typedN(t, c.bubble - .5, 2.0, q2); const sendAt = c.nobody - .45, sent = t >= sendAt; const txt = q1.slice(0, n1) + q2.slice(0, n2);
  return <Stage7 t={t}><Cam3 t={t} dur={dur} rx={[4, 0]} ry={[-3, 3]} z={[-120, 100]}><Mid><div style={{width: 1300, height: 420}}>
    {!sent ? <div style={{width: 1300, minHeight: 250, background: C7.panel2, border: `1.5px solid ${C7.line}`, borderRadius: 30, padding: '40px 46px 110px', boxSizing: 'border-box', boxShadow: '0 30px 90px rgba(0,0,0,.55)', position: 'relative'}}>
        <T7 s={48} w={450} lh={1.35} c={txt ? C7.text : C7.dim}>{txt || 'How can I help you today?'}<span style={{display: 'inline-block', width: 3, height: 52, background: C7.clay, marginLeft: 4, verticalAlign: -10, opacity: Math.floor(t * 2.6) % 2 ? .15 : 1}}/></T7>
        <div style={{position: 'absolute', right: 30, bottom: 26, width: 64, height: 64, borderRadius: 16, background: txt.length > 2 ? C7.clay : '#55514a', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t > sendAt - .12 ? .86 : 1})`}}><Mask name="arrow-up" size={36} c="#fff"/></div></div>
      : <div style={{display: 'flex', flexDirection: 'column', gap: 60}}>
        <div style={{alignSelf: 'flex-end', maxWidth: 1100, background: C7.panel2, borderRadius: 24, padding: '26px 36px', ...fadeUp(t, sendAt, .3, 16)}}><T7 s={44} w={450} lh={1.35}>{q1 + q2}</T7></div>
        <Thinking t={t} at={sendAt + .25} s={54}/></div>}
  </div></Mid></Cam3></Stage7>; };

// outro
const Outro = ({t, dur, c}) => <Stage7 t={t}><Mid><div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <div style={{marginBottom: 40, ...fadeIn(t, .1, .6)}}><T7 s={30} w={600} c={C7.dim} style={{letterSpacing: 8}}>TYCOON MEDIA</T7></div>
  <div style={{display: 'flex', alignItems: 'center', gap: 24, ...fadeIn(t, .2, .6)}}><Spark size={68}/><T7 s={78} f="SSerif">Thanks for watching</T7></div>
  <div style={{marginTop: 54, ...fadeUp(t, .6, .5, 20)}}><Prompt t={t} w={1180} text="Which company should I break down next?" a={c.next - .2} b={c.next + 1.8} send={c.next + 2.3} ph="Tell me in the comments" s={40}/></div>
  <div style={{marginTop: 44, ...fadeUp(t, 1.0, .5, 16)}}><Chip s={40} c="#fff" bg={t >= c.sub ? C7.clay : '#3a3833'} style={{transform: `scale(${t >= c.sub && t < c.sub + .15 ? .93 : 1})`}}>Subscribe to Tycoon Media</Chip></div>
</div></Mid></Stage7>;

export const V7P9 = {v9_ipo: Ipo, v9_filing: Filing, v9_rev: Rev9, v9_customers: Customers, v9_quarter: Quarter, v9_paper: Paper, v9_plan: Plan, v9_sale: Sale, v9_founders: Founders, v9_control: Control, v9_passenger: Passenger, v9_fineprint: Fineprint,
  v9_risks: Risks, v9_exist: Exist, v9_think: Think, v9_five: Five, v9_today: Today, v9_bet: Bet, v9_outro: Outro};
