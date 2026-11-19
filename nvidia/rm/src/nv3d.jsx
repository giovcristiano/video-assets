// Real 3D for the Nvidia film (three.js): the things this company actually makes and draws. A mesh that goes from wireframe to shaded triangles,
// a graphics card with spinning fans, a chip, a hall of server racks. All original models; no product is copied.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {TeapotGeometry} from 'three/examples/jsm/geometries/TeapotGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {clamp, seg, eo, lerp, rnd} from './lib.jsx';

const GREEN = '#76b900';
const Env = () => { const {gl, scene} = useThree(); useMemo(() => { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; }, [gl, scene]); return null; };
const Cam = ({pos, look = [0, 0, 0], fov = 32}) => { const {camera} = useThree(); camera.position.set(...pos); camera.fov = fov; camera.lookAt(...look); camera.updateProjectionMatrix(); return null; };
const Canvas = ({children, cam = [0, 5, 24], look = [0, 0, 0], fov = 32, env = true}) => <ThreeCanvas width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}} gl={{antialias: true, alpha: true}} camera={{fov, near: .1, far: 900}}>
  {env && <Env/>}<Cam pos={cam} look={look} fov={fov}/>{children}</ThreeCanvas>;

const mkGeo = kind => {
  if (kind === 'teapot') return new TeapotGeometry(4.0, 5);
  if (kind === 'sphere') return new THREE.SphereGeometry(5, 14, 9);
  if (kind === 'knot') return new THREE.TorusKnotGeometry(3.3, 1.05, 80, 10);
  const g = new THREE.PlaneGeometry(40, 26, 40, 26); const p = g.attributes.position;          // terrain: a landscape out of a game
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * .33) * 1.3 + Math.cos(y * .45) * 1.1 + Math.sin((x + y) * .21) * 1.9 + Math.sin(x * .9 + y * .7) * .35); }
  g.rotateX(-Math.PI / 2); g.computeVertexNormals(); return g;
};
// wire -> flat -> smooth are the times (seconds) each look arrives. quads: draw four-sided patches instead of triangles (the NV1's way)
const MeshItem = ({t, kind = 'teapot', wire = 0, flat = 1e9, smooth = 1e9, quads, spin = .32, rotX = .22, pos = [0, 0, 0], scale = 1, color = GREEN, sweep, out = 1e9}) => {
  const geo = useMemo(() => mkGeo(kind), [kind]);
  const edges = useMemo(() => quads ? new THREE.EdgesGeometry(geo, 12) : new THREE.WireframeGeometry(geo), [geo, quads]);
  const o = 1 - seg(t, out, out + .4); const kw = seg(t, wire, wire + .8) * o, kf = seg(t, flat, flat + .9), ks = seg(t, smooth, smooth + .9);
  const yaw = sweep ? Math.sin(t * spin) * sweep : t * spin; if (t < wire || o <= 0) return null;
  return <group position={pos} scale={scale} rotation={[rotX, yaw, 0]}>
      <lineSegments geometry={edges}><lineBasicMaterial color={color} transparent opacity={kw * (1 - .78 * Math.max(kf, ks))}/></lineSegments>
      {kf > 0 && ks < 1 && <mesh geometry={geo}><meshStandardMaterial color="#aab49c" flatShading transparent opacity={kf * (1 - ks) * o} roughness={.8} metalness={.05} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1}/></mesh>}
      {ks > 0 && <mesh geometry={geo}><meshPhysicalMaterial color={color} roughness={.3} metalness={.3} clearcoat={.6} transparent opacity={ks * o} side={THREE.DoubleSide}/></mesh>}
    </group>; };
export const Mesh3D = ({t, items, cam, look, fov, ...one}) => <Canvas cam={cam || [0, 5, 24]} look={look} fov={fov || 32}>
    <ambientLight intensity={.4}/><directionalLight position={[8, 12, 10]} intensity={2.4}/><pointLight position={[-12, 4, 8]} intensity={260} color={GREEN}/>
    {(items || [one]).map((it, i) => <MeshItem key={i} t={t} {...it}/>)}</Canvas>;

const Fan = ({t, x, r = 1.5, speed = 9, z = .56}) => <group position={[x, 0, z]}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r + .12, r + .12, .12, 40, 1, true]}/><meshStandardMaterial color="#1b1d1b" metalness={.6} roughness={.4} side={THREE.DoubleSide}/></mesh>
  <mesh position={[0, 0, -.08]}><circleGeometry args={[r + .1, 40]}/><meshStandardMaterial color="#070807" roughness={.9}/></mesh>
  <group rotation={[0, 0, -t * speed]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[.42, .42, .16, 24]}/><meshStandardMaterial color="#2a2d2a" metalness={.5} roughness={.35}/></mesh>
    {Array.from({length: 9}, (_, i) => <group key={i} rotation={[0, 0, i * Math.PI * 2 / 9]}><mesh position={[r * .56, 0, 0]} rotation={[.5, 0, .28]}><boxGeometry args={[r * .9, .46, .04]}/><meshStandardMaterial color="#343834" metalness={.3} roughness={.5}/></mesh></group>)}
  </group></group>;
const Card = ({t, speed = 9, glow = 1}) => <group>
  <mesh position={[0, 0, -.5]}><boxGeometry args={[9.8, 4.3, .12]}/><meshStandardMaterial color="#0f2416" roughness={.6} metalness={.2}/></mesh>
  <mesh><boxGeometry args={[9.3, 4.0, 1.0]}/><meshStandardMaterial color="#141614" roughness={.45} metalness={.55}/></mesh>
  <mesh position={[0, 1.72, .53]}><boxGeometry args={[9.0, .1, .06]}/><meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={1.6 * glow}/></mesh>
  <mesh position={[0, -1.72, .53]}><boxGeometry args={[9.0, .1, .06]}/><meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={1.6 * glow}/></mesh>
  <Fan t={t} x={-2.25} speed={speed}/><Fan t={t} x={2.25} speed={speed}/>
  <mesh position={[-5.0, -.1, -.1]}><boxGeometry args={[.12, 4.9, 1.7]}/><meshStandardMaterial color="#b8bcc0" metalness={.9} roughness={.3}/></mesh>
  <mesh position={[-1.6, -2.3, -.5]}><boxGeometry args={[3.4, .42, .1]}/><meshStandardMaterial color="#d9a441" metalness={.95} roughness={.25}/></mesh>
</group>;
// n graphics cards. layout 'row' (side by side), 'stack' (one behind the other, a mining rig). at: [times] each card arrives
export const Card3D = ({t, n = 1, layout = 'row', at = [], speed = 9, cam, look, fov, sway = .45, tilt = -.32, pos = [0, 0, 0], scale = 1}) => <Canvas cam={cam || [0, 3, 26]} look={look} fov={fov || 30}>
  <ambientLight intensity={.35}/><directionalLight position={[6, 10, 12]} intensity={2.2}/><pointLight position={[-10, 2, 10]} intensity={240} color={GREEN}/><pointLight position={[10, -4, 8]} intensity={160} color="#ffffff"/>
  <group position={pos} scale={scale}>{Array.from({length: n}, (_, i) => { const a = at[i] ?? 0; const k = eo(seg(t, a, a + .7)); if (t < a) return null;
    const p = layout === 'stack' ? [(i - (n - 1) / 2) * 1.2, 0, -(i - (n - 1) / 2) * 2.6] : [(i - (n - 1) / 2) * 11.2, 0, 0];
    return <group key={i} position={[p[0], p[1] + (1 - k) * -9, p[2]]} rotation={[tilt, Math.sin(t * .45 + i * .8) * sway + (layout === 'stack' ? .9 : 0), 0]}><Card t={t} speed={speed * (1 + i * .07)}/></group>; })}</group></Canvas>;

// a chip package: board, metal lid, the little capacitors around it. HTML labels go on top of the canvas
export const Chip3D = ({t, n = 1, at = [], cam, look, fov, spin = .5, pos = [0, 0, 0], scale = 1, dead = [], deadAt = 1e9, cols, box, boxAt = 0}) => <Canvas cam={cam || [0, 9, 18]} look={look} fov={fov || 30}>
  <ambientLight intensity={.4}/><directionalLight position={[6, 12, 8]} intensity={2.4}/><pointLight position={[-8, 5, 6]} intensity={200} color={GREEN}/>
  <group position={pos} scale={scale}>{Array.from({length: n}, (_, i) => { const a = at[i] ?? 0; if (t < a) return null; const k = eo(seg(t, a, a + .6)); const off = dead.includes(i) ? seg(t, deadAt, deadAt + .5) : 0;
    const cx = cols ? (i % cols - (cols - 1) / 2) * 6.6 : (i - (n - 1) / 2) * 7.2, cz = cols ? (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * 6.6 : 0;
    return <group key={i} position={[cx, (1 - k) * 6, cz]} rotation={[.0, cols ? 0 : Math.sin(t * spin + i) * .5, 0]}>
      <mesh><boxGeometry args={[5.4, .3, 5.4]}/><meshStandardMaterial color={off > .5 ? '#2a2c2a' : '#17402a'} roughness={.55} metalness={.2}/></mesh>
      <mesh position={[0, .32, 0]}><boxGeometry args={[3.5, .36, 3.5]}/><meshStandardMaterial color={off > .5 ? '#55585a' : '#b9bfc4'} metalness={.92} roughness={.24}/></mesh>
      {Array.from({length: 16}, (_, j) => { const s = j % 4, q = Math.floor(j / 4); const u = (s - 1.5) * 1.1; const pp = q === 0 ? [u, .2, 2.3] : q === 1 ? [u, .2, -2.3] : q === 2 ? [2.3, .2, u] : [-2.3, .2, u];
        return <mesh key={j} position={pp}><boxGeometry args={[.36, .2, .2]}/><meshStandardMaterial color="#c9b27a" metalness={.7} roughness={.4}/></mesh>; })}
      <mesh position={[0, -.2, 0]}><boxGeometry args={[4.6, .12, 4.6]}/><meshStandardMaterial color="#d9a441" metalness={.9} roughness={.3}/></mesh>
    </group>; })}
    {box && cols && t >= boxAt && <group position={[0, -.6 + (1 - eo(seg(t, boxAt, boxAt + .6))) * -5, 0]}><mesh><boxGeometry args={[cols * 6.6 + 2.4, .5, Math.ceil(n / cols) * 6.6 + 2.4]}/><meshStandardMaterial color="#1a1c1a" metalness={.7} roughness={.35}/></mesh>
      {[-1, 1].map(sx => <mesh key={sx} position={[sx * (cols * 3.3 + 1.2), 1.1, 0]}><boxGeometry args={[.3, 2.8, Math.ceil(n / cols) * 6.6 + 2.4]}/><meshStandardMaterial color="#232623" metalness={.7} roughness={.35}/></mesh>)}
      <mesh position={[0, 1.1, Math.ceil(n / cols) * 3.3 + 1.2]}><boxGeometry args={[cols * 6.6 + 2.4, 2.8, .3]}/><meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={.5} metalness={.4} roughness={.4}/></mesh></group>}
    </group></Canvas>;

// a hall of server racks; `k` (0..1) is how much of it has been built. The camera rolls down the aisle
export const Racks3D = ({t, k = 1, rows = 2, per = 12, dolly = [34, 16], cam}) => { const cz = lerp(dolly[0], dolly[1], clamp(t / 12));
  return <Canvas cam={cam || [0, 3.2, cz]} look={[0, 2.2, -30]} fov={38} env={false}>
    <ambientLight intensity={.9}/><pointLight position={[0, 7, cz - 8]} intensity={90} color="#ffffff"/><pointLight position={[0, 5, -6]} intensity={260} color={GREEN}/><pointLight position={[0, 6, -24]} intensity={420} color={GREEN}/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -30]}><planeGeometry args={[60, 140]}/><meshStandardMaterial color="#060706" roughness={.5} metalness={.5}/></mesh>
    {Array.from({length: per}, (_, q) => clamp(k * per * 1.05 - q) > 0 ? <mesh key={'l' + q} position={[0, 7.4, 10 - q * 3.3]}><boxGeometry args={[1.2, .08, 2.2]}/><meshStandardMaterial color="#cfe8a8" emissive="#cfe8a8" emissiveIntensity={.7}/></mesh> : null)}
    {Array.from({length: rows * per}, (_, i) => { const r = i % rows, q = Math.floor(i / rows); const on = clamp(k * per * 1.05 - q); if (on <= 0) return null; const x = (r === 0 ? -1 : 1) * 4.2, z = 10 - q * 3.3;
      return <group key={i} position={[x, 2.4 * eo(on), z]} scale={[1, eo(on), 1]}>
        <mesh><boxGeometry args={[2.6, 4.8, 2.6]}/><meshStandardMaterial color="#2a2e2a" roughness={.55} metalness={.35}/></mesh>
        <mesh position={[(r === 0 ? 1 : -1) * 1.305, 0, 0]}><boxGeometry args={[.02, 4.5, 2.3]}/><meshStandardMaterial color="#070807" roughness={.6} metalness={.3}/></mesh>
        {Array.from({length: 9}, (_, j) => <mesh key={j} position={[(r === 0 ? 1 : -1) * 1.33, -1.9 + j * .47, 0]}><boxGeometry args={[.04, .1, 1.9]}/><meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={.5 + 1.6 * (0.5 + 0.5 * Math.sin(t * (2.2 + rnd(i * 9 + j) * 4) + i + j))}/></mesh>)}
      </group>; })}
  </Canvas>; };
