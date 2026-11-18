import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, random, useVideoConfig, useCurrentFrame} from 'remotion';
import {C, F, clamp, seg, eo, eo5, eio, lerp, sp, Flash, LightSweep, hexA} from './lib.jsx';
import {TPL} from './tpl.jsx';

export const CORAL = '#ee8a5f';
const BW = 'contrast(1.14) saturate(1.1) brightness(.9)';  // full colour cinematic grade
const GREY = 'grayscale(1) contrast(1.2) brightness(.85)';
const src = s => (s.startsWith('http') ? s : staticFile(s));

// ------------------------------------------------------------ media layer with Ken Burns + grade
export const MediaBg = ({t, dur, media, kb = 'in', grade = 'color', zoom = 1, dim = 0, blur = 0, focus = [50, 40], from = 0}) => {
  const {fps} = useVideoConfig();
  if (!media) return null;
  const k = eio(seg(t, 0, dur));
  const moves = {
    in: [1.04, 1.16, 0, 0], out: [1.18, 1.05, 0, 0], left: [1.14, 1.14, 3.5, -3.5], right: [1.14, 1.14, -3.5, 3.5], up: [1.15, 1.15, 0, 0],
  }[kb] || [1.04, 1.16, 0, 0];
  const s = zoom * lerp(moves[0], moves[1], k), x = lerp(moves[2], moves[3], k), y = kb === 'up' ? lerp(3, -3, k) : 0;
  const isVid = /\.(mp4|webm|mov)$/i.test(media);
  const st = {position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${focus[0]}% ${focus[1]}%`,
    filter: (grade === 'bw' ? GREY : BW) + (blur ? ` blur(${blur}px)` : '')};
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <AbsoluteFill style={{transform: `perspective(1600px) rotateY(${lerp(-2.5, 2.5, k)}deg) rotateX(${lerp(1.5, -1.5, k)}deg) scale(${s * 1.04}) translate(${x}%, ${y}%)`}}>
      {isVid ? <OffthreadVideo src={src(media)} muted startFrom={Math.round(from * fps)} style={st}/> : <Img src={src(media)} style={st}/>}
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,60,70,.18), rgba(0,0,0,0) 45%, rgba(255,140,60,.08))', mixBlendMode: 'soft-light'}}/>
    {dim > 0 && <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}}/>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------ coral word punches synced to narration
export const Punches = ({t, punches = []}) => {
  const act = punches.find((p, i) => t >= p.at && t <= (p.until ?? (punches[i + 1] ? punches[i + 1].at : 99)) + .05);
  return <>
  {act && <AbsoluteFill style={{background: `rgba(0,0,0,${.38 * eo(seg(t, act.at, act.at + .15))})`}}/>}
  {punches.map((p, i) => {
    const next = punches[i + 1]; const end = p.until ?? (next ? next.at : 99);
    if (t < p.at || t > end + .05) return null;
    const acc = p.color === '#ff3b2f' ? '#ff4a3d' : CORAL;
    if (p.font === 'serif') {
      const k = eo5(seg(t, p.at, p.at + .4));
      return <div key={i} style={{position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%,-50%) scale(${lerp(.94, 1, k)})`, opacity: k, fontFamily: 'Fraunces', fontStyle: 'italic',
        fontWeight: 500, fontSize: p.size || 110, color: '#f6f1e6', textAlign: 'center', whiteSpace: 'pre', lineHeight: 1.1, textShadow: '0 6px 40px rgba(0,0,0,.85)'}}>{p.text}</div>;
    }
    let words = p.text.replace(/\n/g, ' ').split(' ').filter(Boolean);
    const size0 = p.size || 170;
    // stack into lines of <= ~12 chars
    const lines = []; let cur = [];
    words.forEach(w => { if (cur.length && (cur.join(' ') + ' ' + w).length > 13) { lines.push(cur); cur = []; } cur.push(w); });
    if (cur.length) lines.push(cur);
    const size = Math.min(size0 * (lines.length > 1 ? .78 : 1), 1500 / Math.max(...lines.map(l => l.join(' ').length)) * 1.55, 330 / Math.max(1, lines.length * .5));
    const total = words.length; let wi = 0;
    const side = p.pos === 'l' ? 'l' : p.pos === 'r' ? 'r' : (i % 3 === 1 ? 'r' : i % 3 === 2 ? 'l' : 'c');
    const top = p.pos === 't' ? '26%' : p.pos === 'b' ? '72%' : '50%';
    const rotY = side === 'r' ? -14 : side === 'l' ? 14 : 0;
    const k0 = eo(seg(t, p.at, p.at + 1.6));
    return <div key={i} style={{position: 'absolute', top, ...(side === 'r' ? {right: '9%'} : side === 'l' ? {left: '9%'} : {left: '50%'}),
      transform: `${side === 'c' ? 'translate(-50%,-50%)' : 'translateY(-50%)'} perspective(1400px) rotateY(${rotY * (1 - k0 * .35)}deg) rotateX(${side === 'c' ? 6 * (1 - k0) : 2}deg) scale(${1 + k0 * .04})`,
      transformOrigin: side === 'r' ? '100% 50%' : side === 'l' ? '0% 50%' : '50% 50%', fontFamily: 'Mont', fontWeight: 900, fontSize: size, lineHeight: .9, letterSpacing: -size * .03,
      textAlign: side === 'r' ? 'right' : side === 'l' ? 'left' : 'center', textTransform: 'uppercase', whiteSpace: 'nowrap', filter: 'drop-shadow(0 10px 30px rgba(0,0,0,.7))'}}>
      {lines.map((ln, li) => {
        const lk = eo5(seg(t, p.at + li * .09, p.at + li * .09 + .22));
        return <div key={li} style={{overflow: 'hidden', padding: `${size * .06}px ${size * .05}px`, margin: `${-size * .06}px 0`}}>
          <div style={{transform: `translateY(${(1 - lk) * 105}%) skewY(${(1 - lk) * 6}deg)`}}>
            {ln.map((w, j) => { const isAcc = total === 1 || wi === total - 1; wi++; return <span key={j} style={{color: isAcc ? acc : '#ffffff', marginRight: j < ln.length - 1 ? '.24em' : 0}}>{w}</span>; })}
          </div></div>;
      })}
    </div>;
  })}
  </>;
};
export const Labels = ({t, labels = []}) => <>{labels.map((l, i) => {
  if (t < l.at || t > (l.until ?? 99)) return null;
  const k = eo5(seg(t, l.at, l.at + .25));
  const P = {bl: {bottom: 170, left: 150}, br: {bottom: 170, right: 150}, tl: {top: 150, left: 150}, tr: {top: 150, right: 150}, c: {top: '58%', left: '50%'}}[l.pos || 'c'];
  return <div key={i} style={{position: 'absolute', ...P, transform: `${l.pos ? '' : 'translateX(-50%) '}scale(${lerp(.6, 1, k)})`, opacity: k, background: '#f4f1ea', color: '#111',
    ...F.mono, fontWeight: 600, fontSize: l.size || 46, padding: '8px 22px', boxShadow: '0 10px 30px rgba(0,0,0,.55)', display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap'}}>
    {l.icon && <div style={{width: 40, height: 40, background: '#111', WebkitMaskImage: `url(${staticFile(`svg/${l.icon}.svg`)})`, maskImage: `url(${staticFile(`svg/${l.icon}.svg`)})`, WebkitMaskSize: 'contain', maskSize: 'contain'}}/>}
    {l.text}</div>;
})}</>;

const Tag = ({t, text, at = .35, pos = 'tl'}) => {
  if (!text) return null;
  const k = eo5(seg(t, at, at + .3));
  const P = {tl: {top: 120, left: 140}, bl: {bottom: 140, left: 140}, tr: {top: 120, right: 140}, br: {bottom: 140, right: 140}, tc: {top: 110, left: '50%'}}[pos];
  return <div style={{position: 'absolute', ...P, transform: `${pos === 'tc' ? 'translateX(-50%) ' : ''}translateY(${(1 - k) * 20}px)`, opacity: k,
    background: '#0e0d0c', color: '#fff', padding: '10px 22px', ...F.semi, fontWeight: 600, fontSize: 38, borderRadius: 4, boxShadow: '0 8px 30px rgba(0,0,0,.5)'}}>{text}</div>;
};

// ------------------------------------------------------------ main footage shot
export const Shot = ({t, dur, media, kb, grade, tag, tagPos, punches, labels, dim = .12, focus, flash, over, from, zoom}) => {
  const Over = over && TPL[over.tpl];
  return <AbsoluteFill>
    <MediaBg t={t} dur={dur} media={media} kb={kb} grade={grade} dim={over ? .55 : dim} blur={over ? 3 : 0} focus={focus} from={from} zoom={zoom}/>
    {Over && <Over t={t} dur={dur} {...over}/>}
    <Tag t={t} text={tag} pos={tagPos}/>
    <Labels t={t} labels={labels}/>
    <Punches t={t} punches={punches}/>
    {flash && <Flash t={t} at={0} len={.14} max={.5}/>}
  </AbsoluteFill>;
};

// ------------------------------------------------------------ light grid background (title / chapters / cutouts)
export const Paper = ({color = '#f0eee6', children}) => {
  const f = useCurrentFrame ? 0 : 0;
  return <AbsoluteFill style={{background: color}}>
    <AbsoluteFill style={{opacity: .16, mixBlendMode: 'multiply'}}><Img src={staticFile('grain/g0.png')} style={{width: '100%', height: '100%'}}/></AbsoluteFill>
    {children}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 80% at 50% 50%, transparent 55%, rgba(60,30,10,.28) 100%)'}}/>
  </AbsoluteFill>;
};
export const Spark = ({size, color = '#d97757', rot = 0, style}) => <div style={{width: size, height: size, background: color, transform: `rotate(${rot}deg)`,
  WebkitMaskImage: `url(${staticFile('svg/claude.svg')})`, maskImage: `url(${staticFile('svg/claude.svg')})`, WebkitMaskSize: 'contain', maskSize: 'contain',
  WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center', ...style}}/>;
export const Grid = ({t}) => <Paper>
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="70"/></filter></defs>
    <ellipse cx={960} cy={620} rx={620 + t * 6} ry={400 + t * 4} fill="#d97757" filter="url(#rough)" opacity=".92"/>
    <ellipse cx={520} cy={300} rx={150} ry={90} fill="#141413" filter="url(#rough)" opacity=".08"/>
  </svg>
  <div style={{position: 'absolute', right: 110, top: 120, opacity: .9}}><Spark size={130} color="#141413" rot={t * 12}/></div>
</Paper>;

const Rules = ({t, label, w = 900, at = 0}) => {
  const k = eo5(seg(t, at, at + .5));
  return <div style={{position: 'relative', width: w * k, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 6, height: 5, background: '#111'}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 18, height: 3, background: '#111'}}/>
    {label && <div style={{position: 'relative', background: '#111', color: '#fff', ...F.mono, fontWeight: 600, fontSize: 18, letterSpacing: 4, padding: '4px 22px',
      opacity: seg(t, at + .3, at + .5)}}>{label}</div>}
  </div>;
};

export const ChapterG = ({t, dur, num, title}) => {
  const n = Math.floor(clamp((t - .55) / .6) * title.length);
  return <AbsoluteFill style={{opacity: 1 - seg(t, dur - .25, dur)}}>
    <Grid t={t}/>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${1 + t * .015})`}}>
      <div style={{...F.semi, fontWeight: 500, fontSize: Math.min(104, 2100 / title.length), color: '#111', letterSpacing: -1, height: 130, display: 'flex', alignItems: 'flex-end'}}>
        {title.slice(0, n)}</div>
      <Rules t={t} label={`CHAPTER ${num}`} w={Math.max(900, title.length * 46)} at={.05}/>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const TitleG = ({t, dur, kicker = 'THE STORY OF', logo = 'anthropic', word = 'Anthropic', sub}) => {
  const k = eo5(seg(t, .35, .9));
  return <AbsoluteFill style={{opacity: 1 - seg(t, dur - .3, dur)}}>
    <Grid t={t}/>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${1 + t * .02})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 40, transform: `scale(${lerp(1.3, 1, k)})`, opacity: clamp(k * 2)}}>
        <div style={{width: 210, height: 210, background: '#111', WebkitMaskImage: `url(${staticFile(`svg/${logo}.svg`)})`, maskImage: `url(${staticFile(`svg/${logo}.svg`)})`,
          WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center'}}/>
        <div style={{...F.semi, fontWeight: 700, fontSize: 230, color: '#111', letterSpacing: -6}}>{word}</div>
      </div>
      <div style={{marginTop: 10}}><Rules t={t} label={kicker} w={1200} at={.1}/></div>
      {sub && <div style={{...F.semi, fontSize: 40, color: '#333', marginTop: 30, opacity: seg(t, 1.2, 1.6)}}>{sub}</div>}
    </AbsoluteFill>
    <Flash t={t} at={.35} len={.2} max={.6}/>
  </AbsoluteFill>;
};

// ------------------------------------------------------------ torn-paper cutouts on grid (people)
export const Cutout = ({t, dur, people, kicker, punches}) => {
  const n = people.length;
  return <AbsoluteFill>
    <Grid t={t} logoOpacity={.05}/>
    {people.map((p, i) => {
      const k = eo5(seg(t, .05 + i * .35, .5 + i * .35));
      const x = n === 1 ? 50 : n === 2 ? (i ? 72 : 28) : 20 + i * 30;
      const h = p.h || (n === 1 ? 900 : 760);
      return <div key={i} style={{position: 'absolute', left: `${x}%`, bottom: 0, height: h, transform: `translateX(-50%) translateY(${(1 - k) * 120}px) scale(${1 + t * .015})`,
        opacity: clamp(k * 2), filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.35))'}}>
        <Img src={staticFile(p.src)} style={{height: '100%', filter: 'contrast(1.05) saturate(1.05)'}}/>
        <div style={{position: 'absolute', left: p.tagSide === 'r' ? '55%' : '-6%', top: '64%', background: '#fbf8ef', color: '#141413', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 46,
          padding: '8px 26px', whiteSpace: 'nowrap', opacity: seg(t, .5 + i * .35, .8 + i * .35), transform: `rotate(${i % 2 ? 2 : -3}deg)`, boxShadow: '0 6px 18px rgba(0,0,0,.3)'}}>{p.name}</div>
      </div>;
    })}
    {kicker && <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', ...F.mono, fontWeight: 600, fontSize: 26, letterSpacing: 6, color: '#141413', top: 110}}>{kicker}</div>}
    <Punches t={t} punches={punches}/>
  </AbsoluteFill>;
};

// ------------------------------------------------------------ real headline screenshot, tilted + zoom to headline
export const Shotline = ({t, dur, img, hl, date, punches}) => {
  // img: screenshot (2880x1800). hl: [x0,y0,x1,y1] in image px for the highlight box (optional)
  const k = eo5(seg(t, 0, .5)); const z = eio(seg(t, .4, dur));
  const cx = hl ? ((hl[0] + hl[2]) / 2 / 2880 - .5) : 0, cy = hl ? ((hl[1] + hl[3]) / 2 / 1800 - .5) : -.2;
  const W = 1500, Hh = W * 1800 / 2880;
  const hk = eo(seg(t, .6, 1.1));
  return <AbsoluteFill style={{background: '#0b0a09', perspective: 2200}}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'relative', width: W, height: Hh, transform: `translateY(${(1 - k) * 700}px) rotateX(${lerp(22, 6, k)}deg) rotateY(${lerp(-14, -6, z)}deg) rotateZ(-1.2deg) scale(${lerp(1, 1.35, z)}) translate(${-cx * W * .35 * z}px, ${-cy * Hh * .35 * z}px)`,
        boxShadow: '0 50px 120px rgba(0,0,0,.8)', borderRadius: 6, overflow: 'hidden'}}>
        <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', filter: 'contrast(1.03)'}}/>
        {hl && <div style={{position: 'absolute', left: hl[0] / 2880 * W, top: hl[1] / 1800 * Hh, width: (hl[2] - hl[0]) / 2880 * W * hk, height: (hl[3] - hl[1]) / 1800 * Hh,
          background: hexA(CORAL, .38), mixBlendMode: 'multiply'}}/>}
      </div>
    </AbsoluteFill>
    {date && <Tag t={t} text={date} pos="tl"/>}
    <Punches t={t} punches={punches}/>
  </AbsoluteFill>;
};

// ------------------------------------------------------------ screen recording inside a browser frame
export const Screen = ({t, dur, media, url = '', punches, tilt = 1}) => {
  const k = eo5(seg(t, 0, .45));
  return <AbsoluteFill>
    <MediaBg t={t} dur={dur} media={media} grade="bw" dim={.7} blur={14}/>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 2200}}>
      <div style={{width: 1500, borderRadius: 14, overflow: 'hidden', background: '#202124', boxShadow: '0 50px 120px rgba(0,0,0,.8)',
        transform: `translateY(${(1 - k) * 600}px) rotateX(${tilt * lerp(14, 6, k)}deg) rotateY(${tilt * lerp(-10, -4, seg(t, 0, dur))}deg) scale(${lerp(1, 1.08, seg(t, 0, dur))})`}}>
        <div style={{height: 46, display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px'}}>
          {['#ff5f57', '#febc2e', '#28c840'].map(c => <div key={c} style={{width: 14, height: 14, borderRadius: '50%', background: c}}/>)}
          <div style={{marginLeft: 18, flex: 1, height: 28, borderRadius: 14, background: '#2f3033', color: '#bbb', ...F.mono, fontSize: 18, lineHeight: '28px', paddingLeft: 16}}>{url}</div>
        </div>
        <div style={{position: 'relative', width: 1500, height: 844}}>
          <OffthreadVideo src={staticFile(media)} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}}/>
        </div>
      </div>
    </AbsoluteFill>
    <Punches t={t} punches={punches}/>
  </AbsoluteFill>;
};

// data template over a darkened footage background
export const Over = ({t, dur, media, kb, inner, from}) => {
  const In = TPL[inner.tpl];
  return <AbsoluteFill>
    <MediaBg t={t} dur={dur} media={media} kb={kb} dim={.62} blur={4} from={from}/>
    <In t={t} dur={dur} {...inner}/>
  </AbsoluteFill>;
};

export const TPL3 = {shot: Shot, chapterg: ChapterG, titleg: TitleG, cutout: Cutout, shotline: Shotline, screen: Screen, over: Over};
