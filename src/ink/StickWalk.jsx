// The walking stick figure from the Sketchlab repository, seen from the side: "Walk cycle
// (side)", number 101 of its motion cycles (src/assets/Motion.jsx, played on the stickman of
// src/assets/Stickmen.jsx). The stride, the joint angles, the lengths and the pen are the ones
// used there. Here it is a pure drawing for a moment `u` (0 to 1) of the stride.
const INK = '#1d1a1c';
const D = Math.PI / 180;
const TAU = Math.PI * 2;
const SHOULDER = -62;
const NECK = -70;
const UPPER = 42;
const FORE = 40;
const THIGH = 46;
const SHIN = 46;
const FLOOR = 92;
const FAR = 0.38; // the far arm and leg are fainter
const WALK = { fwd: 24, stance: 0.6, lift: 9, heel: 26, strike: 14 };
const TRAVEL = (WALK.fwd * 2) / WALK.stance; // ground covered in one loop

export const WALK_PERIOD = 1.1;
export const WALK_STILL = 0.08;

const { sin, cos, max, min } = Math;
const mix = (a, b, k) => a + (b - a) * k;
const ease = (x) => { const k = min(1, max(0, x)); return k * k * k * (k * (k * 6 - 15) + 10); };

// where the ankle is at phase u: on the ground moving back, then lifted forward
function stride(u) {
  const { fwd, stance, lift, heel, strike } = WALK;
  const up = (toe) => 14 * sin(max(0, -toe) * D);
  if (u < stance) {
    const f = u / stance;
    const toe = strike * (1 - ease(f / 0.2)) - heel * ease((f - 0.65) / 0.35);
    return { x: fwd - 2 * fwd * f, y: up(toe), toe };
  }
  const f = (u - stance) / (1 - stance);
  const toe = mix(-heel, strike, ease(f));
  return { x: -fwd + fwd * (1 - cos(Math.PI * f)), y: up(toe) * (1 - f) + lift * sin(Math.PI * f), toe };
}

// the angles that put a foot on x, y, with the knee bending forward
function reach(x, y) {
  const d = max(0.01, min(Math.hypot(x, y), THIGH + SHIN - 0.5));
  const k = Math.acos(max(-1, min(1, (THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d)))) / D;
  const a = Math.atan2(-x, y) / D - k;
  const b = Math.atan2(-(x + sin(a * D) * THIGH), y - cos(a * D) * THIGH) / D - a;
  return [a, ((b + 540) % 360) - 180];
}

const pen = { stroke: INK, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
const n = (v) => Math.round(v * 100) / 100;

const Limb = ({ y = 0, a, b, l1, l2, children }) => (
  <g transform={`translate(0 ${y}) rotate(${n(a)})`}>
    <path d={`M 0,0 V ${l1}`} {...pen} />
    <g transform={`translate(0 ${l1}) rotate(${n(b)})`}>
      <path d={`M 0,0 V ${l2}`} {...pen} />
      <g transform={`translate(0 ${l2})`}>{children}</g>
    </g>
  </g>
);

export default function StickWalk({ u = WALK_STILL }) {
  const drop = 4 + 2 * cos(2 * TAU * (u - 0.1));
  const leg = (v) => {
    const f = stride(v);
    const [a, b] = reach(f.x, FLOOR - f.y - drop);
    return <Limb a={a} b={b} l1={THIGH} l2={SHIN}><path d="M -1,0 H 14" {...pen} transform={`rotate(${n(-(a + b) - f.toe)})`} /></Limb>;
  };
  const arm = (v) => <Limb y={SHOULDER} a={22 * cos(TAU * v)} b={-16 - 12 * max(0, -cos(TAU * v))} l1={UPPER} l2={FORE}><circle cy="8" r="7" fill={INK} /></Limb>;
  const far = (u + 0.5) % 1;
  const blink = u > 0.86 && u < 0.98 ? 0.12 : 1;
  const step = TRAVEL / 2;
  return (
    <g transform="translate(45 53.5) scale(0.385)">
      <ellipse cx="0" cy={FLOOR + 4} rx="34" ry="5" fill={INK} opacity="0.12" />
      {/* the ground slides by under the steps, fading at both ends */}
      {Array.from({ length: 6 }, (_, i) => {
        const x = ((((i * step - u * TRAVEL) % (6 * step)) + 6 * step) % (6 * step)) - 3 * step;
        return <path key={i} d={`M ${n(x - 9)},${FLOOR + 12} h 18`} {...pen} strokeWidth="3.4" opacity={n(0.34 * max(0, 1 - Math.abs(x / 112) ** 4))} />;
      })}
      <g transform={`translate(0 ${n(drop)})`}>
        <g opacity={FAR} transform="rotate(4)">{arm(far)}</g>
        <g opacity={FAR}>{leg(far)}</g>
        {leg(u)}
        <g transform="rotate(4)">
          <path d={`M 0,0 V ${NECK}`} {...pen} />
          <g transform={`translate(0 ${NECK}) rotate(-3)`}>
            <circle cy="-22" r="20" {...pen} fill="#ffffff" />
            <g transform="translate(6 -22) scale(0.8 1) translate(0 22)">
              <ellipse cx="-7" cy="-25" rx="2.6" ry={2.6 * blink} fill={INK} />
              <ellipse cx="7" cy="-25" rx="2.6" ry={2.6 * blink} fill={INK} />
              <path d="M -7.5,-15.5 Q 0,-7.5 7.5,-15.5" {...pen} strokeWidth="3" />
            </g>
          </g>
          {arm(u)}
        </g>
      </g>
    </g>
  );
}
