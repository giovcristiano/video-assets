import React from 'react';
import {registerRoot, Composition, AbsoluteFill} from 'remotion';
import {mkPart} from './nv.jsx';
import {PARTS} from './parts.js';   // written by h1/build.py: every timeline that exists
const small = C => () => <AbsoluteFill style={{width: 1920, height: 1080, transform: 'scale(.6667)', transformOrigin: '0 0'}}><C/></AbsoluteFill>;
const Root = () => <>{Object.entries(PARTS).map(([n, tl]) => { const C = mkPart(tl); const Sm = small(C);
  return <React.Fragment key={n}>
    <Composition id={`NVP${n}`} component={C} durationInFrames={Math.round(tl.total * 30)} fps={30} width={1920} height={1080}/>
    <Composition id={`NVP${n}p`} component={Sm} durationInFrames={Math.round(tl.total * 15)} fps={15} width={1280} height={720}/>
  </React.Fragment>; })}</>;
registerRoot(Root);
