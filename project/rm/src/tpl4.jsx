import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';
import {C, F, clamp, seg, eo, eo5, eio, lerp, sp, Flash, hexA} from './lib.jsx';
import {MediaBg, Punches, Labels, CORAL} from './tpl3.jsx';
import HL from './hlbox.json';

const Mask = ({name, size, color, style}) => <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile(`svg/${name}.svg`)})`,
  maskImage: `url(${staticFile(`svg/${name}.svg`)})`, WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
  WebkitMaskPosition: 'center', maskPosition: 'center', ...style}}/>;

// retro CRT TV around footage / photo
export const TV = ({t, dur, media, from = 0, punches, labels, tag}) => {
  const {fps} = useVideoConfig();
  const k = eo5(seg(t, 0, .4)); const isVid = /\.mp4$/.test(media);
  const st = {width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.15) saturate(1.1)'};
  return <AbsoluteFill>
    <MediaBg t={t} dur={dur} media={media} dim={.72} from={from}/>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{transform: `scale(${lerp(.85, 1, k) * (1 + t * .02)})`, opacity: clamp(k * 2), width: 1180, height: 820, borderRadius: 46, background: 'linear-gradient(160deg,#5a4a3c,#2a211b)',
        boxShadow: '0 40px 100px rgba(0,0,0,.85), inset 0 0 0 6px #6d5a48', display: 'flex', alignItems: 'center', padding: 44, gap: 34}}>
        <div style={{position: 'relative', width: 880, height: 700, borderRadius: '42px / 34px', overflow: 'hidden', background: '#000', boxShadow: 'inset 0 0 60px rgba(0,0,0,.9)'}}>
          {isVid ? <OffthreadVideo src={staticFile(media)} muted startFrom={Math.round(from * fps)} style={st}/> : <Img src={staticFile(media)} style={st}/>}
          <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 2px, transparent 2px 5px)'}}/>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.65) 100%)'}}/>
          <AbsoluteFill style={{background: 'linear-gradient(135deg, rgba(255,255,255,.14), transparent 40%)'}}/>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'center'}}>
          {[0, 1].map(i => <div key={i} style={{width: 92, height: 92, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #8a7562, #2b221c)', boxShadow: '0 6px 12px rgba(0,0,0,.6)'}}/>)}
          {[0, 1, 2, 3, 4].map(i => <div key={'g' + i} style={{width: 120, height: 8, borderRadius: 4, background: '#1c1612'}}/>)}
        </div>
      </div>
    </AbsoluteFill>
    {tag && <div style={{position: 'absolute', left: 150, bottom: 150, background: '#c4262e', color: '#fff', ...F.mono, fontWeight: 600, fontSize: 34, padding: '8px 20px', letterSpacing: 3}}>{tag}</div>}
    <Labels t={t} labels={labels}/>
    <Punches t={t} punches={punches}/>
  </AbsoluteFill>;
};

// stacked real headline strips cropped from screenshots
export const Collage = ({t, dur, imgs, punches}) => {
  const S = .82;
  return <AbsoluteFill style={{background: '#0d0c0b'}}>
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `scale(${1 + t * .03})`}}>
      {imgs.map((code, i) => {
        const b = HL[code] || [80, 200, 2600, 520]; const pad = 70;
        const x0 = Math.max(0, b[0] - pad), y0 = Math.max(0, b[1] - pad), w = Math.min(2880, b[2] + pad) - x0, h = Math.min(1800, b[3] + pad) - y0;
        const k = eo5(seg(t, .1 + i * .45, .5 + i * .45));
        const y = (i - (imgs.length - 1) / 2) * 280;
        return <div key={i} style={{position: 'absolute', top: 540 + y - h * S / 2, left: 960 - w * S / 2 + (i % 2 ? 60 : -60), width: w * S, height: h * S, overflow: 'hidden',
          background: '#fff', boxShadow: '0 25px 60px rgba(0,0,0,.7)', transform: `translateX(${(1 - k) * (i % 2 ? 1400 : -1400)}px) rotate(${i % 2 ? 1.5 : -1.5}deg)`}}>
          <Img src={staticFile(`a/heads/${code}.jpg`)} style={{position: 'absolute', width: 2880 * S, height: 1800 * S, left: -x0 * S, top: -y0 * S, maxWidth: 'none'}}/>
        </div>;
      })}
    </AbsoluteFill>
    <Punches t={t} punches={punches}/>
  </AbsoluteFill>;
};

// line icons that pop in one by one with boxed labels, optional arrows between
export const Icons = ({t, dur, items, media, color = '#f4ede1', arrows = false, kicker}) => {
  const n = items.length; const gap = 1700 / n;
  return <AbsoluteFill>
    {media ? <MediaBg t={t} dur={dur} media={media} dim={.78} blur={6}/> : <AbsoluteFill style={{background: '#0d0c0b'}}/>}
    {kicker && <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', ...F.mono, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: CORAL}}>{kicker}</div>}
    {items.map((it, i) => {
      const at = .15 + i * (it.gap ?? .9); const k = sp(t, at, 10); const lk = eo5(seg(t, at + .25, at + .5));
      const x = 110 + gap * i + gap / 2;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x - 120, top: 330, width: 240, height: 240, transform: `scale(${k})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: '50%', border: `4px solid ${it.color || color}`, boxShadow: `0 0 40px ${hexA(it.color || '#f4ede1', .25)}`}}>
          <Mask name={it.icon} size={130} color={it.color || color}/>
          {it.ban && <div style={{position: 'absolute', width: 300, height: 14, background: '#ff3b2f', transform: `rotate(-40deg) scaleX(${eo5(seg(t, at + .5, at + .7))})`, borderRadius: 7}}/>}
        </div>
        <div style={{position: 'absolute', left: x, top: 620, transform: `translateX(-50%) scale(${lerp(.7, 1, lk)})`, opacity: lk, background: '#f4f1ea', color: '#111', ...F.mono,
          fontWeight: 600, fontSize: 32, padding: '8px 18px', whiteSpace: 'nowrap'}}>{it.label}</div>
        {arrows && i < n - 1 && <div style={{position: 'absolute', left: x + 150, top: 440, width: (gap - 300) * eo(seg(t, at + .4, at + .8)), height: 6, background: color}}/>}
      </React.Fragment>;
    })}
  </AbsoluteFill>;
};

export const Question = ({t, dur, q}) => {
  const k = eo5(seg(t, .1, .5));
  return <AbsoluteFill style={{background: '#0d0c0b', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{fontFamily: 'Archivo', fontWeight: 900, fontSize: 150, color: CORAL, transform: `scale(${lerp(1.3, 1, k)})`, opacity: k,
      textShadow: Array.from({length: 7}, (_, j) => `${j + 1}px ${j + 1}px 0 #8c3a1c`).join(',')}}>QUESTION:</div>
    <div style={{...F.semi, fontWeight: 700, fontSize: 64, color: '#f4ede1', marginTop: 30, maxWidth: 1400, textAlign: 'center', opacity: seg(t, .8, 1.2)}}>{q}</div>
  </AbsoluteFill>;
};

export const EndScreen = ({t, dur}) => {
  const k = eo5(seg(t, .1, .6));
  const slot = i => <div style={{width: 640, height: 360, border: `4px solid ${CORAL}`, borderRadius: 10, background: 'rgba(255,255,255,.04)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    ...F.mono, fontSize: 28, color: '#8a7d70', letterSpacing: 4, transform: `translateY(${(1 - k) * 80}px)`, opacity: k}}>{i ? 'WATCH NEXT' : 'RECOMMENDED'}</div>;
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1d1916, #0a0908)', alignItems: 'center'}}>
    <div style={{...F.semi, fontWeight: 800, fontSize: 70, color: '#f4ede1', marginTop: 120, opacity: k}}>Thanks for watching!</div>
    <div style={{display: 'flex', gap: 80, alignItems: 'center', marginTop: 90}}>
      {slot(0)}
      <div style={{width: 230, height: 230, borderRadius: '50%', border: `4px solid ${CORAL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: k}}>
        <Mask name="anthropic" size={110} color="#f4ede1"/></div>
      {slot(1)}
    </div>
    <div style={{marginTop: 50, background: '#c4262e', color: '#fff', ...F.semi, fontWeight: 800, fontSize: 40, padding: '14px 46px', borderRadius: 8, opacity: seg(t, .8, 1.2)}}>SUBSCRIBE</div>
  </AbsoluteFill>;
};

// like + subscribe lower third (overlay)
export const SubLower = ({t}) => {
  const k = eo5(seg(t, 0, .5)) * (1 - eo5(seg(t, 3.5, 4)));
  const click = t > 1.3; const bell = t > 2.1;
  return <div style={{position: 'absolute', left: 120, bottom: 120, display: 'flex', gap: 18, alignItems: 'center', transform: `translateY(${(1 - k) * 220}px)`, opacity: k}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 40, padding: '12px 26px', ...F.semi, fontWeight: 700, fontSize: 32, color: '#111'}}>
      <Mask name="thumbs-up" size={36} color={t > .8 ? '#1f6fe5' : '#111'}/>Like</div>
    <div style={{background: click ? '#606060' : '#e1251b', color: '#fff', borderRadius: 10, padding: '14px 30px', ...F.semi, fontWeight: 800, fontSize: 32, transform: `scale(${click && t < 1.45 ? .9 : 1})`}}>
      {click ? 'SUBSCRIBED' : 'SUBSCRIBE'}</div>
    <div style={{background: '#fff', borderRadius: '50%', width: 66, height: 66, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${bell && t < 2.6 ? Math.sin(t * 40) * 20 : 0}deg)`}}>
      <Mask name="bell" size={36} color="#111"/></div>
  </div>;
};

export const TPL4 = {tv: TV, collage: Collage, icons: Icons, question: Question, endscreen: EndScreen};
