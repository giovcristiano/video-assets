// The Fortnite film's world in real 3D (three.js through @remotion/three): an island with terrain height, water, trees, buildings, sunlight and shadows,
// a storm wall that closes in, the bus on its route, and building pieces with wood, brick and metal textures. Original geometry, no character or skin.
//   World3     the island scene; everything is driven by props, so every frame renders the same way twice
//   fn_map     the island from the glider's angle: the storm closing, the bus route as a timeline, pins, the players-left counter, the storm timer
//   fn_build   walls stacked piece by piece on the grass as a bar chart
//   FnChapter3 the chapter card: the camera circles the island, the route with nine drops, the question typed
import React, {useMemo, useLayoutEffect} from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {clamp, seg, eo, eo5, eio, lerp, rnd} from './lib.jsx';
import {FN, Head, Slab, H, B, Credit, fin, up, pop, num, typed, A, FnEvent, FNK2D} from './fnw.jsx';

// ---- the land: height in world units at (x, z); the island is about 100 units in radius
const edge = (a, s) => 100 * (1 + .13 * Math.sin(a * 3 + s) + .08 * Math.sin(a * 5 + s * 2.3) + .05 * Math.sin(a * 9 + s * 4.1));
const sm = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
export const hAt = (x, z, s = 3) => { const a = Math.atan2(z, x), d = Math.hypot(x * .9, z * 1.1); const m = 1 - d / edge(a, s);
  if (m <= 0) return Math.max(-7, m * 26);
  let h = sm(0, .1, m) * 2.4 + sm(.04, .3, m) * 2.0 * (1.2 + Math.sin(x * .07 + s) + Math.cos(z * .09 - s) + .7 * Math.sin((x + z) * .05 + s));
  h += 30 * Math.exp(-((x + 42) ** 2 + (z + 36) ** 2) / 520) + 12 * Math.exp(-((x + 18) ** 2 + (z + 52) ** 2) / 300);   // the mountain and its shoulder
  h += 5 * sm(40, 22, Math.hypot(x - 46, z - 40));                                                                   // the desert plateau
  const zc = 10 * Math.sin(x * .045 + s) - 4; h -= 6.5 * Math.exp(-((z - zc) ** 2) / 16) * sm(0, .12, m);              // the river
  h -= 7 * Math.exp(-((x - 4) ** 2 + (z - zc) ** 2) / 120);                                                           // the lake
  return h; };
const COL = {sand: [.9, .8, .5], grass: [.22, .6, .16], grass2: [.32, .7, .2], forest: [.1, .4, .14], desert: [.82, .64, .32], rock: [.52, .5, .5], snow: [.96, .97, 1], bed: [.16, .42, .62]};
const colAt = (x, z, h, s) => { if (h < -.2) return COL.bed; if (h < .9) return COL.sand; if (h > 19) return COL.snow; if (h > 13) return COL.rock;
  if (Math.hypot(x - 46, z - 40) < 34) return COL.desert; if (Math.hypot(x - 44, z + 38) < 30) return COL.forest; return (Math.sin(x * .31) + Math.cos(z * .27 + s)) > .5 ? COL.grass2 : COL.grass; };
const useLand = (s) => useMemo(() => { const N = 240, W = 300; const g = new THREE.PlaneGeometry(W, W, N, N); g.rotateX(-Math.PI / 2); const p = g.attributes.position; const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); const h = hAt(x, z, s); p.setY(i, h); const q = colAt(x, z, h, s); const n = .93 + .1 * rnd(i * 1.7); c[i * 3] = q[0] * n; c[i * 3 + 1] = q[1] * n; c[i * 3 + 2] = q[2] * n; }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g; }, [s]);   // smooth normals: rolling hills, not facets
const useProps = (s) => useMemo(() => { const trees = [], huts = []; let i = 0;
  while (trees.length < 420 && i < 6000) { i++; const x = (rnd(i * 3.1 + s) - .5) * 230, z = (rnd(i * 7.7 + s) - .5) * 230; const h = hAt(x, z, s); if (h < 1.6 || h > 12) continue; const des = Math.hypot(x - 46, z - 40) < 34; const fo = Math.hypot(x - 44, z + 38) < 30; if (des && rnd(i) > .08) continue; if (!fo && rnd(i * 1.3) > .34) continue; trees.push([x, h, z, 2.2 + rnd(i * 2.2) * 2.4, fo]); }
  const towns = [[-20, 30], [30, -4], [62, 30], [-58, 10], [10, 58], [-10, -18], [60, -30], [-30, 62]];
  towns.forEach(([tx, tz], k) => { for (let j = 0; j < 7; j++) { const x = tx + (rnd(k * 9 + j) - .5) * 16, z = tz + (rnd(k * 5 + j * 3) - .5) * 16; const h = hAt(x, z, s); if (h < 1.2 || h > 12) continue; huts.push([x, h, z, 2.4 + rnd(j + k) * 2.6, 2.2 + rnd(j * 3 + k) * 4.5, rnd(j * 1.9 + k)]); } });
  return {trees, huts}; }, [s]);
const Inst = ({geo, mat, items, set}) => { const ref = React.useRef(); useLayoutEffect(() => { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(); const col = new THREE.Color();
    items.forEach((it, i) => { const o = set(it, i); v.set(...o.p); sc.set(...o.s); q.setFromEuler(new THREE.Euler(0, o.r || 0, 0)); m.compose(v, q, sc); ref.current.setMatrixAt(i, m); if (o.c) { col.set(o.c); ref.current.setColorAt(i, col); } });
    ref.current.instanceMatrix.needsUpdate = true; if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true; }, [items]);
  return <instancedMesh ref={ref} args={[geo, mat, items.length]} castShadow receiveShadow/>; };
const Cam = ({pos, look, fov = 38, shift = 0}) => { const camera = useThree(st => st.camera); camera.fov = fov; camera.near = 1; camera.far = 3000; camera.position.set(...pos); camera.up.set(0, 1, 0); camera.lookAt(...look);
  if (shift) camera.setViewOffset(1920, 1080, -shift, 0, 1920, 1080); else camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); return null; };
// where a world point lands on the 1920 x 1080 frame, for the labels drawn over the canvas
export const project = (cam, p) => { const c = new THREE.PerspectiveCamera(cam.fov ?? 38, 16 / 9, 1, 3000); c.position.set(...cam.pos); c.lookAt(...cam.look); c.updateMatrixWorld(); c.updateProjectionMatrix(); const v = new THREE.Vector3(...p).project(c); return [(v.x + 1) / 2 * 1920 + (cam.shift || 0), (1 - v.y) / 2 * 1080, v.z < 1]; };
const Bus3 = ({p, yaw = 0, s = 1}) => <group position={p} rotation={[0, yaw, 0]} scale={s}>
  <mesh castShadow><boxGeometry args={[9, 3.6, 3.8]}/><meshStandardMaterial color={'#1f5fe0'} roughness={.5}/></mesh>
  <mesh position={[0, .7, 0]}><boxGeometry args={[9.1, 1.2, 3.3]}/><meshStandardMaterial color={'#bfe4ff'} roughness={.2}/></mesh>
  <mesh position={[0, 2.1, 0]}><boxGeometry args={[8.6, .5, 3.6]}/><meshStandardMaterial color={'#ffe93b'}/></mesh>
  <mesh position={[0, 9.5, 0]} castShadow><sphereGeometry args={[4.6, 24, 18]}/><meshStandardMaterial color={'#4fb4ff'} roughness={.35}/></mesh>
  <mesh position={[0, 5, 0]}><cylinderGeometry args={[.12, .12, 5, 6]}/><meshBasicMaterial color={'#ffffff'}/></mesh></group>;
export const World3 = ({seed = 3, cam, storm, bus, pins = [], route, dim = 0, sky = 'day', children, water = true}) => { const land = useLand(seed); const {trees, huts} = useProps(seed);
  const geo = useMemo(() => ({cone: new THREE.ConeGeometry(1, 2.4, 7), trunk: new THREE.CylinderGeometry(.18, .24, 1, 5), box: new THREE.BoxGeometry(1, 1, 1), roof: new THREE.ConeGeometry(.8, .6, 4)}), []);
  const mat = useMemo(() => ({leaf: new THREE.MeshStandardMaterial({color: '#ffffff', roughness: .9, flatShading: true}), trunk: new THREE.MeshStandardMaterial({color: '#6b4526', roughness: 1}), wall: new THREE.MeshStandardMaterial({color: '#ffffff', roughness: .8}), roof: new THREE.MeshStandardMaterial({color: '#b5443a', roughness: .8, flatShading: true})}), []);
  const night = sky === 'night';
  return <ThreeCanvas width={1920} height={1080} shadows style={{position: 'absolute', left: 0, top: 0}} gl={{antialias: true}}>
    <Cam {...cam}/>
    <hemisphereLight args={[night ? '#5a6cff' : '#bfe0ff', night ? '#101a40' : '#2f5a2c', night ? .55 : .85]}/>
    <directionalLight position={[-140, 190, 90]} intensity={night ? .8 : 2.7} color={night ? '#9ab0ff' : '#fff0cc'} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-170} shadow-camera-right={170} shadow-camera-top={170} shadow-camera-bottom={-170} shadow-camera-near={10} shadow-camera-far={600} shadow-bias={-.0008}/>
    <fog attach="fog" args={[night ? '#141a5a' : '#9fd0ff', 330, 1500]}/>
    <mesh geometry={land} receiveShadow castShadow><meshStandardMaterial vertexColors roughness={.95}/></mesh>
    {water && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[4000, 4000]}/><meshStandardMaterial color={night ? '#10318a' : '#1f7fe6'} roughness={.25} metalness={.1} transparent opacity={.88}/></mesh>}
    {water && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -6.9, 0]}><planeGeometry args={[4000, 4000]}/><meshBasicMaterial color={night ? '#06143f' : '#0c4aa8'}/></mesh>}
    <Inst geo={geo.trunk} mat={mat.trunk} items={trees} set={t => ({p: [t[0], t[1] + t[3] * .25, t[2]], s: [t[3] * .5, t[3] * .5, t[3] * .5]})}/>
    <Inst geo={geo.cone} mat={mat.leaf} items={trees} set={(t, i) => ({p: [t[0], t[1] + t[3] * 1.05, t[2]], s: [t[3] * .55, t[3] * .62, t[3] * .55], r: i, c: t[4] ? '#1d6b2a' : ['#2f9a3a', '#3fae45', '#4a9c2f'][i % 3]})}/>
    <Inst geo={geo.cone} mat={mat.leaf} items={trees} set={(t, i) => ({p: [t[0], t[1] + t[3] * 1.62, t[2]], s: [t[3] * .4, t[3] * .5, t[3] * .4], r: i * 2, c: t[4] ? '#23782f' : ['#38a843', '#49b94e', '#55a836'][i % 3]})}/>
    <Inst geo={geo.box} mat={mat.wall} items={huts} set={(h, i) => ({p: [h[0], h[1] + h[4] / 2 - .2, h[2]], s: [h[3], h[4], h[3]], r: h[5] * 3, c: ['#e9e2d0', '#cfd8e6', '#e6c9a0', '#d7d0c8'][i % 4]})}/>
    <Inst geo={geo.roof} mat={mat.roof} items={huts} set={h => ({p: [h[0], h[1] + h[4] + h[3] * .25 - .2, h[2]], s: [h[3] * 1.05, h[3] * .9, h[3] * 1.05], r: h[5] * 3 + Math.PI / 4})}/>
    {route && <group>{Array.from({length: 40}, (_, i) => { const f = i / 39; if (f > (route.f ?? 1)) return null; return <mesh key={i} position={[lerp(route.p0[0], route.p1[0], f), route.y ?? 46, lerp(route.p0[1], route.p1[1], f)]}><sphereGeometry args={[.9, 8, 6]}/><meshBasicMaterial color={'#ffffff'}/></mesh>; })}</group>}
    {bus && <Bus3 p={bus.p} yaw={bus.yaw} s={bus.s ?? 1.5}/>}
    {pins.map((p, i) => p.k > 0 ? <group key={i} position={[p.x, hAt(p.x, p.z, seed) + 2 + (1 - p.k) * 40, p.z]} scale={p.s ?? 1}><mesh position={[0, 6, 0]} castShadow><sphereGeometry args={[2.6, 18, 14]}/><meshStandardMaterial color={p.c || '#ffe93b'} emissive={p.c || '#ffe93b'} emissiveIntensity={.35}/></mesh><mesh position={[0, 2.4, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[1.5, 5, 12]}/><meshStandardMaterial color={p.c || '#ffe93b'}/></mesh></group> : null)}
    {storm && storm.o > 0 && <group position={[storm.x, 0, storm.z]}>
      <mesh position={[0, 90, 0]}><cylinderGeometry args={[storm.r, storm.r, 180, 96, 1, true]}/><meshBasicMaterial color={'#a45cff'} transparent opacity={.2 * storm.o} side={THREE.DoubleSide} depthWrite={false}/></mesh>
      <mesh position={[0, 30, 0]}><cylinderGeometry args={[storm.r + .6, storm.r + .6, 60, 96, 1, true]}/><meshBasicMaterial color={'#d9b8ff'} transparent opacity={.22 * storm.o} side={THREE.DoubleSide} depthWrite={false}/></mesh>
      <mesh position={[0, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[storm.r, .9, 8, 128]}/><meshBasicMaterial color={'#ffffff'}/></mesh>
      {[14, 30, 50].map((y, i) => <mesh key={i} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[storm.r, 2200, 96]}/><meshBasicMaterial color={['#6a2fd0', '#7b3fe4', '#8f55f0'][i]} transparent opacity={[.4, .28, .2][i] * storm.o} side={THREE.DoubleSide} depthWrite={false}/></mesh>)}</group>}
    {children}
  </ThreeCanvas>; };
const SkyBg = ({night, storm = 0}) => <AbsoluteFill style={{background: night ? 'linear-gradient(180deg,#040826 0%,#1a1f6a 60%,#4a3aa0 100%)' : 'linear-gradient(180deg,#2f7df0 0%,#6db8ff 45%,#c9ecff 100%)'}}>{storm > 0 && <AbsoluteFill style={{background: 'linear-gradient(180deg,#2a0f6a 0%,#6a36c8 60%,#a77cf0 100%)', opacity: storm * .75}}/>}</AbsoluteFill>;

// ---- the island from the glider's angle
export const Map3 = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const wide = !!e.wide; const seed = e.seed ?? 3; const k = clamp((t - at) / Math.max(1, sd));
  const ang = (e.ang ?? -.5) + (e.orbit ?? .28) * k; const dist = (e.dist ?? (wide ? 218 : 226)) * lerp(1.05, .96, k); const cam = {pos: [Math.sin(ang) * dist, e.camY ?? (wide ? 172 : 150), Math.cos(ang) * dist], look: [0, wide ? 4 : 0, wide ? 12 : 0], fov: e.fov ?? 38, shift: wide ? 0 : (e.shift ?? 360)};
  const st = e.storm; let S3 = null, so = 0; if (st) { const sa = A(c, st.at, at + .6); const q = eio(seg(t, sa, sa + (st.dur ?? 3))); so = seg(t, sa - .5, sa); S3 = {r: lerp((st.from ?? 1.5) * 100, Math.max(.5, (st.to ?? .2) * 100), q), x: (st.x ?? 0) * 100 * q, z: (st.y ?? 0) * 100 * q, o: so}; }
  const bus = e.bus; let B3 = null, route = null, P0, P1, bf = 0; const L = f => [lerp(P0[0], P1[0], f), lerp(P0[1], P1[1], f)];
  if (bus) { P0 = bus.w0 || [-150, 62]; P1 = bus.w1 || [150, -62]; const ss = bus.stops || []; const ba = A(c, bus.at, at + .3); const pts = [[ba, 0], ...ss.map((s, i) => [A(c, s.at, ba + 1 + i), s.f ?? (i + 1) / (ss.length + 1)])]; if (bus.endAt != null) pts.push([A(c, bus.endAt), 1]);
    for (let i = 0; i < pts.length - 1; i++) if (t >= pts[i][0]) bf = lerp(pts[i][1], pts[i + 1][1], eio(seg(t, pts[i][0], pts[i + 1][0]))); if (pts.length === 1) bf = seg(t, ba, ba + (bus.dur ?? 3));
    const [bx, bz] = L(bf); B3 = {p: [bx, 52 + Math.sin(t * 1.7) * .8, bz], yaw: -Math.atan2(P1[1] - P0[1], P1[0] - P0[0]), s: e.busS ?? 2.3}; route = {p0: P0, p1: P1, f: bf, y: 47}; }
  const pins = (e.pins || []).map((p, i) => { const pa = A(c, p.at, at + .5 + i * .3); return {x: (p.x ?? 0) * 100, z: (p.y ?? 0) * 100, k: eo5(seg(t, pa, pa + .45)), c: p.c, at: pa, label: p.label, sub: p.sub, left: p.left, s: p.s3}; });
  const cnt = e.count, tm = e.timer;
  return <AbsoluteFill style={fin(t, at, .4)}><SkyBg storm={so}/>
    <World3 seed={seed} cam={cam} storm={S3} bus={B3} route={route} pins={pins}/>
    <AbsoluteFill style={{background: wide ? 'linear-gradient(180deg, rgba(6,16,60,.45) 0%, rgba(6,16,60,0) 26%)' : 'linear-gradient(90deg, rgba(6,16,60,.62) 0%, rgba(6,16,60,.3) 34%, rgba(6,16,60,0) 52%)'}}/>
    {bus && (bus.stops || []).map((s, i) => { const f = s.f ?? (i + 1) / (bus.stops.length + 1); const sa = A(c, s.at, 0); if (t < sa) return null; const [wx, wz] = L(f); const [x, y] = project(cam, [wx, 47, wz]); const below = s.below ?? (i % 2 === 1);
      return <div key={i} style={{position: 'absolute', left: x - 215, width: 430, top: below ? y + 30 : undefined, bottom: below ? undefined : 1080 - y + 40, textAlign: 'center', ...pop(t, sa)}}><Slab pad={'8px 22px'} sk={-4}><H s={s.s ?? 60} c={FN.yellow} sk={0}>{s.label}</H>{s.sub && <B s={30} w={600} style={{marginTop: 4}}>{s.sub}</B>}</Slab></div>; })}
    {pins.map((p, i) => { if (t < p.at || !p.label) return null; const [x, y] = project(cam, [p.x, hAt(p.x, p.z, seed) + 9, p.z]); return <div key={i} style={{position: 'absolute', left: x + (p.left ? -450 : 36), width: 410, top: y - 46, textAlign: p.left ? 'right' : 'left', ...up(t, p.at + .2)}}><Slab><B s={40} w={800} up>{p.label}</B>{p.sub && <B s={28} w={600} c={'rgba(255,255,255,.85)'}>{p.sub}</B>}</Slab></div>; })}
    <Head t={t} c={c} e={e} at={at} x={wide ? 260 : 100} y={e.hy ?? (wide ? 60 : 170)} w={wide ? 1400 : 780} align={wide ? 'center' : 'left'} s={e.s ?? (wide ? 110 : 180)}/>
    {cnt && <div style={{position: 'absolute', right: 70, top: 56, ...up(t, A(c, cnt.at, at + .3))}}><Slab pad={'10px 28px'}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><svg width={46} height={50}><circle cx={23} cy={13} r={11} fill="#fff"/><path d="M4 50 Q4 26 23 26 Q42 26 42 50 Z" fill="#fff"/></svg><H s={84} sk={0}>{num(lerp(cnt.from ?? 100, cnt.to ?? 1, eio(seg(t, A(c, cnt.runAt, A(c, cnt.at, at + .3) + .4), A(c, cnt.runAt, A(c, cnt.at, at + .3) + .4) + (cnt.dur ?? 2.5)))))}</H></div>{cnt.label && <B s={28} w={800} up c={'rgba(255,255,255,.85)'}>{cnt.label}</B>}</Slab></div>}
    {tm && <div style={{position: 'absolute', left: 0, width: 1920, top: e.ty ?? 52, textAlign: 'center', ...up(t, A(c, tm.at, at + .3))}}><Slab c={'rgba(58,19,128,.9)'} pad={'10px 34px'}>{tm.label && <B s={28} w={800} up c={'#d9c4ff'}>{tm.label}</B>}<H s={tm.s ?? 90} sk={0}>{tm.text != null ? tm.text : `${tm.pre ?? ''}${num(lerp(tm.from ?? 0, tm.to ?? 0, eo(seg(t, A(c, tm.runAt, A(c, tm.at, at + .3) + .3), A(c, tm.runAt, A(c, tm.at, at + .3) + .3) + (tm.dur ?? 2)))), tm.dec || 0)}${tm.unit ?? ''}`}</H></Slab></div>}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- building pieces with real textures, stacked on the grass
const tex = (kind) => { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
  if (kind === 'wood') { g.fillStyle = '#b97a3c'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) { g.fillStyle = ['#c58a48', '#b27236', '#bd803f', '#a96a30'][i]; g.fillRect(0, i * 64, 256, 60); for (let j = 0; j < 14; j++) { g.strokeStyle = 'rgba(70,40,15,.25)'; g.lineWidth = 1 + rnd(i * 9 + j) * 2; g.beginPath(); const y = i * 64 + rnd(j * 3 + i) * 60; g.moveTo(0, y); g.bezierCurveTo(80, y + 4, 170, y - 4, 256, y + 2); g.stroke(); } }
    g.strokeStyle = '#7a4a22'; g.lineWidth = 22; g.strokeRect(11, 11, 234, 234); g.lineWidth = 20; g.beginPath(); g.moveTo(20, 236); g.lineTo(236, 20); g.stroke(); g.fillStyle = '#3d2a1a'; [[22, 22], [234, 22], [22, 234], [234, 234]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }); }
  else if (kind === 'brick') { g.fillStyle = '#d9c8b8'; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let q = -1; q < 4; q++) { const x = q * 64 + (r % 2 ? 32 : 0), y = r * 32; g.fillStyle = ['#b5553c', '#a94a33', '#c06246', '#9c4530'][Math.floor(rnd(r * 7 + q) * 4)]; g.fillRect(x + 3, y + 3, 58, 26); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 3, y + 3, 58, 6); } }
  else { const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, '#c2ccd6'); gr.addColorStop(.5, '#8f9aa6'); gr.addColorStop(1, '#b3bdc8'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#5a6570'; g.lineWidth = 16; g.strokeRect(8, 8, 240, 240); g.lineWidth = 10; g.beginPath(); g.moveTo(128, 8); g.lineTo(128, 248); g.moveTo(8, 128); g.lineTo(248, 128); g.stroke(); g.fillStyle = '#48525c'; for (let i = 0; i < 12; i++) { const a = [[20, 20 + i * 20], [236, 20 + i * 20]][i % 2]; g.beginPath(); g.arc(a[0], a[1], 4, 0, 7); g.fill(); } }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; };
export const Build3 = ({t, c, sd = 9, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const its = e.items || []; const mx = Math.max(...its.map(i => i.n || 1)); const P = e.p3 ?? Math.min(9, 44 / mx); const gap = e.gap3 ?? Math.min(34, 150 / its.length); const x0 = -gap * (its.length - 1) / 2; const k = clamp((t - at) / Math.max(1, sd));
  const mats = useMemo(() => Object.fromEntries(['wood', 'brick', 'metal'].map(m => [m, new THREE.MeshStandardMaterial({map: tex(m), roughness: m === 'metal' ? .45 : .85, metalness: m === 'metal' ? .12 : 0})])), []);
  const ghost = useMemo(() => new THREE.MeshBasicMaterial({color: '#58b8ff', transparent: true, opacity: .28, depthWrite: false}), []); const gedge = useMemo(() => new THREE.MeshBasicMaterial({color: '#e8f6ff', wireframe: true, transparent: true, opacity: .8}), []);
  const top = mx * P; const ang = lerp(-.34, -.12, k); const dist = Math.max(70, top * 2.55, gap * its.length * 1.15); const cam = {pos: [Math.sin(ang) * dist, top * .5 + 9, Math.cos(ang) * dist], look: [0, top * .66 + 1, 0], fov: 36};
  return <AbsoluteFill style={fin(t, at, .4)}><SkyBg/>
    <ThreeCanvas width={1920} height={1080} shadows style={{position: 'absolute', left: 0, top: 0}} gl={{antialias: true}}>
      <Cam {...cam}/><hemisphereLight args={['#cfe8ff', '#3a6a34', 1.2]}/><directionalLight position={[-70, 120, 110]} intensity={2.5} color={'#fff2d6'} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-140} shadow-camera-right={140} shadow-camera-top={140} shadow-camera-bottom={-60} shadow-camera-far={500} shadow-bias={-.0006}/>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[3000, 3000]}/><meshStandardMaterial color={'#4fb043'} roughness={1}/></mesh>
      {Array.from({length: 90}, (_, i) => <mesh key={i} position={[(rnd(i * 3.3) - .5) * 520, .5, -40 - rnd(i * 5.1) * 420]} castShadow><coneGeometry args={[7 + rnd(i) * 7, 26 + rnd(i * 2) * 22, 7]}/><meshStandardMaterial color={['#2f9a3a', '#1d6b2a', '#3fae45'][i % 3]} flatShading/></mesh>)}
      {its.map((it, j) => { const ia = A(c, it.at, at + .6 + j * .8); const n = it.n || 1; const per = it.per ?? Math.min(.14, 1.1 / n); const x = x0 + j * gap; return <group key={j} position={[x, 0, 0]}>{Array.from({length: n}, (_, i) => { const pa = ia + i * per; const d = t - pa; if (d < 0) return t > at + .2 ? <group key={i} position={[0, P * (i + .5), 0]}><mesh material={ghost}><boxGeometry args={[P, P, P * .14]}/></mesh><mesh material={gedge}><boxGeometry args={[P, P, P * .14]}/></mesh></group> : null;
        const y = d < .16 ? lerp(P * .9, 0, (d / .16) ** 2) : 0; const sq = d < .3 ? 1 + .06 * Math.sin((d - .16) * 22) * Math.exp(-(d - .16) * 9) : 1; return <mesh key={i} position={[0, P * (i + .5) + y, 0]} scale={[sq, 2 - sq, 1]} material={mats[it.mat || e.mat || 'wood']} castShadow receiveShadow><boxGeometry args={[P * .985, P * .985, P * .14]}/></mesh>; })}</group>; })}
    </ThreeCanvas>
    <div style={{position: 'absolute', left: 0, width: 1920, top: 46, textAlign: 'center'}}>{e.title && <div style={up(t, at + .1)}><Slab c={FN.yellow} pad={'6px 24px'}><B s={42} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{e.title}</B></Slab></div>}{e.sub && <div style={{marginTop: 14, ...up(t, A(c, e.subAt, at + .5))}}><B s={44} w={600}>{e.sub}</B></div>}</div>
    {its.map((it, j) => { const ia = A(c, it.at, at + .6 + j * .8); const n = it.n || 1; const per = it.per ?? Math.min(.14, 1.1 / n); const done = ia + n * per; const x = x0 + j * gap; const [tx, ty] = project(cam, [x, n * P + 1.5, 0]); const [bx, by] = project(cam, [x, 0, P * .6]); const vs = it.vs ?? e.vs ?? 96;
      return <React.Fragment key={j}>{it.text ? <div style={{position: 'absolute', left: tx - 300, width: 600, top: ty - vs - 22, textAlign: 'center', ...pop(t, done)}}><H s={vs}>{it.text}</H></div> : null}
        {it.label ? <div style={{position: 'absolute', left: bx - 260, width: 520, top: Math.min(by + 14, 940), textAlign: 'center', ...up(t, ia - .3)}}><Slab pad={'6px 20px'} sk={-4}><B s={e.ls ?? 42} w={800} up>{it.label}</B>{it.sub && <B s={28} w={600} c={'rgba(255,255,255,.9)'}>{it.sub}</B>}</Slab></div> : null}</React.Fragment>; })}
    <Credit t={t}>{e.credit}</Credit></AbsoluteFill>; };

// ---- the chapter card: the camera circles the island; the route with nine drops; the question typed
export const FnChapter3 = ({t, dur = 8, n = 1, title, q, of = 9}) => { const k = clamp(t / dur); const ang = n * .7 + k * .5; const cam = {pos: [Math.sin(ang) * 300, 150, Math.cos(ang) * 300], look: [0, 0, 0], fov: 38, shift: 330}; const L = f => [lerp(140, 1780, f), lerp(940, 860, f)]; const f = (n - .5) / of * eio(seg(t, .3, 1.8));
  return <AbsoluteFill><SkyBg/><World3 seed={3} cam={cam}/>
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,16,60,.82) 0%, rgba(6,16,60,.5) 42%, rgba(6,16,60,.05) 70%), linear-gradient(0deg, rgba(6,16,60,.7) 0%, rgba(6,16,60,0) 30%)'}}/>
    <svg width={1920} height={1080} style={{position: 'absolute'}}><line x1={140} y1={940} x2={1780} y2={860} stroke="rgba(255,255,255,.4)" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round"/><line x1={140} y1={940} x2={L(f)[0]} y2={L(f)[1]} stroke="#fff" strokeWidth={7} strokeDasharray="22 14"/>
      {Array.from({length: of}, (_, i) => { const [x, y] = L((i + .5) / of); const on = i < n - 1 || (i === n - 1 && t > 1.7); return <circle key={i} cx={x} cy={y} r={i === n - 1 && on ? 20 : 12} fill={on ? FN.yellow : 'rgba(255,255,255,.5)'} stroke={FN.ink} strokeWidth={5}/>; })}</svg>
    <div style={{position: 'absolute', left: 140, top: 190}}>
      <div style={up(t, .3)}><Slab c={FN.yellow} pad={'6px 26px'}><B s={48} w={800} c={FN.ink} up style={{textShadow: 'none'}}>{`Chapter ${n}`}</B></Slab></div>
      <div style={{marginTop: 26, ...up(t, .7, .6, 40)}}><H s={title.length > 16 ? 170 : 210}>{title}</H></div>
      <div style={{marginTop: 30, ...fin(t, 2.2, .3)}}><Slab pad={'12px 30px'}><B s={50} w={600}>{typed(q, t, 2.4, 1.6)}</B></Slab></div></div>
  </AbsoluteFill>; };
// the rocket night: the same island under a night sky, seen low from the shore; the rocket, the crack and the countdown are drawn over it
export const Event3 = (p) => { if ((p.mode || 'rocket') !== 'rocket') return <FnEvent {...p}/>; const at = A(p.c, p.at, 0); if (p.t < at) return null; const k = clamp((p.t - at) / Math.max(1, p.sd || 9)); const ang = .5 + k * .12;
  return <AbsoluteFill><SkyBg night/><div style={{position: 'absolute', left: 0, top: 170, width: 1920, height: 1080}}><World3 seed={3} sky={'night'} cam={{pos: [Math.sin(ang) * 270, 110, Math.cos(ang) * 270], look: [0, 30, 0], fov: 36}}/></div><FnEvent {...p} bare/></AbsoluteFill>; };
// ---- real footage: a muted clip (cut to constant 30 fps on the box by h1/fn_clips.py), full frame, or inside a television or a phone when it is small, old or upright
export const FnVid = ({t, c, sd = 8, ...e}) => { const at = A(c, e.at, 0); if (t < at) return null; const o = seg(t, at, at + .3); const len = e.len ?? (sd - at); const mode = e.mode || 'full'; const fr = Math.round(at * 30);
  const lab = (e.label || e.sub) && <><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, background: 'linear-gradient(180deg, rgba(4,8,30,0), rgba(4,8,30,.78))'}}/><div style={{position: 'absolute', left: 70, bottom: 60, ...up(t, at + .4)}}>{e.label && <H s={64} sk={-4}>{e.label}</H>}{e.sub && <B s={34} w={600} style={{marginTop: 8}}>{e.sub}</B>}</div></>;
  const V = (st) => <Sequence from={fr} durationInFrames={Math.max(1, Math.round(len * 30))} layout="none"><OffthreadVideo src={staticFile(`a/vid/${e.src}.mp4`)} muted style={st}/></Sequence>;
  if (mode === 'tv') return <AbsoluteFill style={{opacity: o, background: 'radial-gradient(ellipse 80% 80% at 50% 45%, #1b2a6a 0%, #060b2a 100%)'}}>
    <div style={{position: 'absolute', left: 300, top: 70, width: 1320, height: 800, borderRadius: 26, background: '#0b0d14', boxShadow: '0 40px 120px rgba(0,0,0,.7), inset 0 0 0 3px #2a2f3d', padding: 30, boxSizing: 'border-box'}}><div style={{width: '100%', height: '100%', overflow: 'hidden', borderRadius: 8, background: '#000'}}>{V({width: 1260, height: 740, objectFit: e.fit || 'contain', display: 'block'})}</div></div>
    <div style={{position: 'absolute', left: 860, top: 870, width: 200, height: 60, background: '#11131b'}}/><div style={{position: 'absolute', left: 700, top: 926, width: 520, height: 22, borderRadius: 10, background: '#1a1d28'}}/>{lab}</AbsoluteFill>;
  if (mode === 'phone') return <AbsoluteFill style={{opacity: o, background: '#04081e', overflow: 'hidden'}}><div style={{position: 'absolute', inset: -80, filter: 'blur(40px) brightness(.5)'}}>{V({width: 2080, height: 1240, objectFit: 'cover'})}</div>
    <div style={{position: 'absolute', left: 250, top: 150, width: 1420, height: 700, borderRadius: 70, background: '#0a0d18', border: '12px solid #2c3242', boxShadow: '0 40px 120px rgba(0,0,0,.7)', overflow: 'hidden'}}>{V({width: 1420, height: 700, objectFit: 'cover', display: 'block'})}</div>{lab}</AbsoluteFill>;
  return <AbsoluteFill style={{opacity: o, background: '#000', overflow: 'hidden'}}>{V({width: 1920, height: 1080, objectFit: 'cover', objectPosition: e.pos || '50% 50%', display: 'block'})}{lab}</AbsoluteFill>; };
// every other device plays over the live island instead of a flat sky: a different camera for each kind, so it reads as the game behind its own screens
const VIEWS = {fn_hud: (k, n) => ({pos: [Math.sin(.9 + k * .25) * 150, 34, Math.cos(.9 + k * .25) * 150], look: [0, 12, 0], fov: 46}), fn_lobby: (k) => ({pos: [Math.sin(2.4 + k * .2) * 185, 74, Math.cos(2.4 + k * .2) * 185], look: [-10, 6, -6], fov: 40}),
  fn_shop: (k) => ({pos: [Math.sin(-1.2 + k * .2) * 210, 120, Math.cos(-1.2 + k * .2) * 210], look: [0, 0, 0], fov: 40}), fn_pass: (k) => ({pos: [Math.sin(3.6 + k * .2) * 200, 90, Math.cos(3.6 + k * .2) * 200], look: [0, 6, 0], fov: 40}),
  fn_bars: (k) => ({pos: [Math.sin(1.7 + k * .2) * 230, 140, Math.cos(1.7 + k * .2) * 230], look: [0, 0, 0], fov: 40}), fn_board: (k) => ({pos: [Math.sin(4.4 + k * .2) * 190, 70, Math.cos(4.4 + k * .2) * 190], look: [0, 10, 0], fov: 42}),
  fn_victory: (k) => ({pos: [Math.sin(k * .5) * 60, 300 - k * 30, Math.cos(k * .5) * 60 + 40], look: [0, 0, 0], fov: 40}), fn_chest: (k) => ({pos: [46 + Math.sin(.5 + k * .25) * 54, 30, 40 + Math.cos(.5 + k * .25) * 54], look: [46, 29, 40], fov: 40}),
  fn_tip: (k) => ({pos: [Math.sin(2.9 + k * .2) * 170, 46, Math.cos(2.9 + k * .2) * 170], look: [0, 14, 0], fov: 44}), fn_phone: (k) => ({pos: [Math.sin(.2 + k * .2) * 240, 150, Math.cos(.2 + k * .2) * 240], look: [0, 0, 0], fov: 40}), fn_bus: (k) => ({pos: [-260 + k * 60, 120, 230], look: [0, 30, 0], fov: 40})};
// a chest in the world: it sits on the plateau and its lid swings open on the number
const Chest3 = ({k = 0, p = [46, 0, 40]}) => { const y = hAt(p[0], p[2], 3); const gold = '#ffd23b'; return <group position={[p[0], y, p[2]]} rotation={[0, .3, 0]} scale={1.8}>
  <mesh position={[0, 2, 0]} castShadow><boxGeometry args={[8, 4, 5]}/><meshStandardMaterial color={'#a8642a'} roughness={.6} emissive={'#4a2a0c'} emissiveIntensity={.35}/></mesh>
  {[-3.6, 0, 3.6].map(x => <mesh key={x} position={[x, 2, 0]}><boxGeometry args={[.7, 4.15, 5.15]}/><meshStandardMaterial color={gold} metalness={.3} roughness={.35} emissive={gold} emissiveIntensity={.15}/></mesh>)}
  <group position={[0, 4, -2.5]} rotation={[-k * 1.9, 0, 0]}><mesh position={[0, .9, 2.5]} castShadow><boxGeometry args={[8.1, 1.8, 5.1]}/><meshStandardMaterial color={'#b8742c'} roughness={.6} emissive={'#4a2a0c'} emissiveIntensity={.35}/></mesh>{[-3.6, 0, 3.6].map(x => <mesh key={x} position={[x, .9, 2.5]}><boxGeometry args={[.7, 1.95, 5.25]}/><meshStandardMaterial color={gold} metalness={.3} roughness={.35} emissive={gold} emissiveIntensity={.15}/></mesh>)}</group>
  <mesh position={[0, 3.3, 2.6]}><boxGeometry args={[1.2, 1.6, .3]}/><meshStandardMaterial color={gold} emissive={gold} emissiveIntensity={.4}/></mesh>
  {k > 0 && <pointLight position={[0, 7, 2]} intensity={140 * k} color={'#ffe27a'} distance={60}/>}
  {k > 0 && <mesh position={[0, 4.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7.2, 4.2]}/><meshBasicMaterial color={'#fff3b0'}/></mesh>}
  {k > 0 && <mesh position={[0, 24, 0]}><cylinderGeometry args={[9, 3.2, 40, 24, 1, true]}/><meshBasicMaterial color={'#ffe27a'} transparent opacity={.22 * k} side={THREE.DoubleSide} depthWrite={false}/></mesh>}</group>; };
const TINT = {fn_hud: .2, fn_lobby: .34, fn_shop: .58, fn_pass: .55, fn_bars: .6, fn_board: .58, fn_victory: .42, fn_chest: .22, fn_tip: .3, fn_phone: .55};
const BLUR = {fn_shop: 5, fn_pass: 5, fn_bars: 6, fn_board: 5, fn_phone: 6, fn_victory: 3};
// real footage behind a device (build.py "b:clip"): the clips play one after another under the device's own screens, dimmed and tinted like the island; the island comes back when they run out
const VidBg = ({vb, t, kind}) => <AbsoluteFill style={{background: '#04081e', overflow: 'hidden'}}>{vb.map((v, i) => t >= v.at - .05 && t < v.at + v.len + .05 ? <Sequence key={i} from={Math.round(v.at * 30)} durationInFrames={Math.max(1, Math.round(v.len * 30))} layout="none"><OffthreadVideo src={staticFile(`a/vid/${v.src}.mp4`)} muted style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, objectFit: 'cover', filter: `brightness(.62) saturate(1.05)${BLUR[kind] ? ` blur(${Math.round(BLUR[kind] * .6)}px)` : ''}`, transform: BLUR[kind] ? 'scale(1.02)' : undefined}}/></Sequence> : null)}
  <AbsoluteFill style={{background: `rgba(8,30,120,${(TINT[kind] ?? .4) * .75})`}}/></AbsoluteFill>;
const over3 = (kind, C) => (p) => { const at = A(p.c, p.at, 0); if (p.t < at) return null;
  if (p.vbg && p.vbg.length && (!p.bg || ['sky', 'night'].includes(p.bg))) { const vb = p.vbg, end = vb[vb.length - 1].at + vb[vb.length - 1].len; if (p.t < end) return <AbsoluteFill style={fin(p.t, at, .4)}><VidBg vb={vb} t={p.t} kind={kind}/><C {...p} bg={'none'} tone={undefined}/></AbsoluteFill>; }
  if (p.bg && p.bg !== 'sky' && p.bg !== 'storm') return <C {...p}/>; if (kind === 'fn_bus') return <C {...p}/>;
  const k = clamp((p.t - at) / Math.max(1, p.sd || 9)); const st = p.bg === 'storm' || p.tone === 'storm'; const cam = VIEWS[kind](k);
  return <AbsoluteFill style={fin(p.t, at, .4)}><SkyBg storm={st ? 1 : 0}/><div style={{position: 'absolute', inset: 0, filter: BLUR[kind] ? `blur(${BLUR[kind]}px)` : undefined, transform: BLUR[kind] ? 'scale(1.03)' : undefined}}><World3 seed={p.seed ?? 3} cam={cam} storm={st ? {r: 46, x: 10, z: 0, o: 1} : null}>{kind === 'fn_chest' && <Chest3 k={eo(seg(p.t, A(p.c, p.openAt, at + .8), A(p.c, p.openAt, at + .8) + .6))}/>}</World3></div>
    <AbsoluteFill style={{background: st ? `rgba(40,14,100,${(TINT[kind] ?? .4) * .8})` : `rgba(8,30,120,${TINT[kind] ?? .4})`}}/><C {...p} bg={'none'} tone={undefined} bare3={kind === 'fn_chest'}/></AbsoluteFill>; };
// the concert: the night island under the beams
const Stage3 = (p) => { if (p.mode !== 'stage' || p.bg) return <Event3 {...p}/>; const at = A(p.c, p.at, 0); if (p.t < at) return null; const k = clamp((p.t - at) / Math.max(1, p.sd || 9));
  return <AbsoluteFill style={fin(p.t, at, .4)}><SkyBg night/><World3 seed={3} sky={'night'} cam={{pos: [Math.sin(1.2 + k * .2) * 250, 60, Math.cos(1.2 + k * .2) * 250], look: [0, 46, 0], fov: 40}}/><AbsoluteFill style={{background: 'rgba(10,6,50,.3)'}}/><FnEvent {...p} bg={'none'}/></AbsoluteFill>; };
// the years of the story as drops along the bus route over the island
const Years3 = (p) => <Map3 {...p} wide top={p.title} hy={40} orbit={.5} bus={{at: p.at, stops: (p.items || []).map((x, i) => ({label: x.label, sub: x.sub, at: x.at ?? [null, 0][2], s: 84, below: i % 2 === 1})).map((x, i) => x.at == null ? {...x, at: A(p.c, p.at, 0) + .8 + i * 1.1} : x)}}/>;
// the 2023 editor: the live island in its viewport
const Editor3 = (p) => { if (p.mode !== 'editor') return <FNK2D.fn_dos {...p}/>; const at = A(p.c, p.at, 0); if (p.t < at) return null; const k = clamp((p.t - at) / Math.max(1, p.sd || 9)); const D = FNK2D.fn_dos;
  return <AbsoluteFill style={{background: '#1b1d23', ...fin(p.t, at, .4)}}><div style={{position: 'absolute', left: 332, top: 60, width: 1216, height: 720, overflow: 'hidden', background: 'linear-gradient(180deg,#2f7df0,#c9ecff)'}}><div style={{position: 'absolute', left: -352, top: -180, width: 1920, height: 1080}}><World3 seed={21} cam={{pos: [Math.sin(.4 + k * .4) * 250, 150, Math.cos(.4 + k * .4) * 250], look: [0, 0, 0], fov: 38}}/></div></div><D {...p} bare/></AbsoluteFill>; };
export const FN3 = {fn_vid: FnVid, fn_map: Map3, fn_build: Build3, fn_event: Stage3, fn_bus: Years3, fn_dos: Editor3, ...Object.fromEntries(['fn_hud', 'fn_lobby', 'fn_shop', 'fn_pass', 'fn_bars', 'fn_board', 'fn_victory', 'fn_chest', 'fn_tip', 'fn_phone'].map(k => [k, over3(k, FNK2D[k])]))};
