import React from 'react';
import {registerRoot, Composition, AbsoluteFill} from 'remotion';
import {mkPart} from './sx.jsx';
import {PARTS} from './parts.js';   // written by h1/build.py: every timeline that exists
const Root = () => <>{Object.entries(PARTS).map(([n, tl]) => { const C = mkPart(tl);
  return <Composition key={n} id={`SXP${n}`} component={C} durationInFrames={Math.round(tl.total * 30)} fps={30} width={1920} height={1080}/>; })}</>;
registerRoot(Root);
