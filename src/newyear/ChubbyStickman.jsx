import { useEffect, useState } from 'react';

// Chubby Stickman, brought over from SketchLab (src/assets/Characters.jsx, `chubby`), with only
// the rig parts and the two faces he uses. He laughs, jiggles and settles back to a smile.
// Drawn in SketchLab's units: hips at about 0,0 and feet on y = 92.
const INK = '#1d1a1c';
const PAPER = '#ffffff';
const RED = '#e3392b';
const SHIRT = '#8fd0f0';
const TROUSERS = '#59617a';
const GROUND = 92;
const D = Math.PI / 180;
const round = { strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
const pen = { stroke: INK, strokeWidth: 6.5, ...round };
const thin = { stroke: INK, strokeWidth: 3, ...round };
const B = { thigh: 46, shin: 46, T: 70, S: 62, upper: 42, fore: 40, sx: 17, hx: 11 };
const HS = 6.5 / 6; // hands and feet follow the line weight

const go = (p, a, len) => [p[0] - Math.sin(a * D) * len, p[1] + Math.cos(a * D) * len];
const rot = ([x, y], a) => [x * Math.cos(a * D) - y * Math.sin(a * D), x * Math.sin(a * D) + y * Math.cos(a * D)];
const P = (pts) => 'M ' + pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' L ');
const at = ([x, y]) => `translate(${x.toFixed(2)} ${y.toFixed(2)})`;

// A limb in a sleeve or a trouser leg: an ink tube with a colour inside.
const Tube = ({ pts, fill }) => (
  <>
    <path d={P(pts)} {...pen} strokeWidth={13.5} />
    <path d={P(pts)} {...pen} stroke={fill} strokeWidth={7.5} />
  </>
);

function Smile({ t }) {
  const p = t % 2.8;
  const open = p < 0.16 ? Math.abs(Math.cos((p / 0.16) * Math.PI)) : 1;
  return (
    <>
      {[-7, 7].map((x) => (
        <ellipse key={x} cx={x} cy={-25} rx={2.6} ry={2.6 * Math.max(open, 0.12)} fill={INK} />
      ))}
      <path d={`M -7.5,-15.5 Q 0,${-7.5 + Math.sin(t * 2) * 0.8} 7.5,-15.5`} {...thin} />
    </>
  );
}

function Laugh({ t }) {
  const o = 0.75 + 0.25 * Math.abs(Math.sin(t * 11));
  return (
    <>
      <path d={[-7, 7].map((x) => `M ${x - 3.5},-24 Q ${x},-28.5 ${x + 3.5},-24`).join(' ')} {...thin} />
      <path d={`M -8,-17 H 8 Q 8,${-17 + 11 * o} 0,${-17 + 11 * o} Q -8,${-17 + 11 * o} -8,-17 Z`} {...thin} fill={INK} />
      <path d={`M -3.5,${-17 + 9 * o} Q 0,${-17 + 6 * o} 3.5,${-17 + 9 * o}`} stroke={RED} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </>
  );
}

// Seconds since the page opened, 30 times a second. Still when reduced motion is asked for.
function useClock() {
  const [t, setT] = useState(0.2);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf;
    let last = 0;
    const start = performance.now() - 200;
    const loop = (now) => {
      if (now - last > 33) {
        last = now;
        setT((now - start) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return t;
}

export function Chubby({ t }) {
  const jig = Math.sin(t * 12) * Math.abs(Math.sin(t * 2));
  const laughing = Math.sin(t * 2) ** 2 > 0.3;
  const torso = jig * 1.2;
  const legs = [-1, 1].map((side) => {
    const a = -4 * side;
    const hip = [side * B.hx, 0];
    const knee = go(hip, a, B.thigh);
    return { side, pts: [hip, knee, go(knee, a, B.shin)] };
  });
  const arms = [-1, 1].map((side) => {
    const sh = rot([side * B.sx, -B.S], torso);
    const el = go(sh, torso - 28 * side, B.upper);
    const ang = torso - 20 * side;
    return { side, ang, pts: [sh, el, go(el, ang, B.fore)] };
  });
  return (
    <g>
      <ellipse cx="0" cy={GROUND + 4} rx={36.8} ry="5" fill={INK} opacity={0.12} />
      <g transform={`translate(0 ${GROUND - legs[0].pts[2][1]})`}>
        {legs.map(({ side, pts }) => (
          <g key={side}>
            <Tube pts={pts} fill={TROUSERS} />
            <g transform={`${at(pts[2])} scale(${side * HS} ${HS})`}>
              <path d="M -1,0 H 14" {...pen} strokeWidth={6} />
            </g>
          </g>
        ))}
        <g transform={`rotate(${torso})`}>
          <path d={`M 0,0 V ${-B.T}`} {...pen} />
          <g transform={`translate(0 -30) scale(${1 + jig * 0.03} ${1 - jig * 0.04})`}>
            <ellipse cx="0" cy="0" rx="30" ry="38" {...pen} strokeWidth="6" fill={SHIRT} />
            <path d="M -4,16 q 4,4 8,0" {...thin} />
          </g>
        </g>
        {arms.map(({ side, pts }) => (
          <g key={side}>
            <path d={P(pts)} {...pen} />
            <Tube pts={pts.slice(0, 2)} fill={SHIRT} />
          </g>
        ))}
        {arms.map(({ side, pts, ang }) => (
          <g key={side} transform={`${at(pts[2])} rotate(${ang.toFixed(2)}) scale(${side * HS} ${HS})`}>
            <circle cx="0" cy="8" r="7" fill={INK} />
          </g>
        ))}
        <g transform={`${at(rot([0, -B.T], torso))} rotate(${(torso + jig * 3).toFixed(2)})`}>
          <circle cx="0" cy="-22" r="20" {...pen} strokeWidth={6} fill={PAPER} />
          {laughing ? <Laugh t={t} /> : <Smile t={t} />}
        </g>
      </g>
    </g>
  );
}

export default function ChubbyStickman() {
  return (
    <svg viewBox="-136 -166 272 272" role="img" aria-label="Chubby Stickman, laughing">
      <Chubby t={useClock()} />
    </svg>
  );
}
