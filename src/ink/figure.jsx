import { useId } from 'react';
import { BABY_HEAD, BIB, CROWN, FINGERS, FULL_DOTS, HAIR, HEAD, MOODS, REST, TORSO, WRINKLES, finger, warp } from './InkPortrait.jsx';
import { BEARD, COLLAR, MOUSTACHE, NECK_BAND, NECK_RIBS, NECK_SKIN, NOSES, PRINTS, SHIRT_BUTTONS, SHIRT_INK, garment } from './inkPieces.js';

// The ink people of InkPortrait, as a pure drawing: the same heads, hair, faces and clothes,
// on a shorter body whose hands and feet can be put anywhere. Everything is worked out from the
// props, with no effects, so a scene can be drawn for any moment of its loop, as a still on a
// page or as a picture file.
//
// The figure's own grid: x 0 is its middle, the neck is at y 180, the hips at 296 and the
// ground at GROUND. A scene is 96 x 96; `at` puts the figure's ground point (or, for a bust,
// the point on the chest at y 250) at that place in the scene and `s` scales it.

export const GROUND = 408;
export const INK = '#2b1f24';
const HIP = 296;
const UPPER = 52;
const FORE = 50;
const THIGH = 49;
const SHIN = 47.5;
const D = Math.PI / 180;
// A bust is drawn down to the hips, so its arms and hands are in the picture. It keeps the
// place of a head and shoulders: the same top and foot, a head WAIST_HEAD times as big for its
// body, and the whole WAIST as large. EDGE is where the picture cuts it off.
const WAIST = 0.665;
const WAIST_HEAD = 1.3;
const EDGE = 330;
// A point given on the chest's grid (y 250 is its foot), moved to where it is on a figure drawn
// to the hips: it stays put in the picture, and a point at the face stays at the face.
export const onWaist = (q, H = WAIST_HEAD) => {
  const face = ease((222 - q[1]) / 26) * ease((104 - Math.abs(q[0])) / 26);
  return [mix(q[0] / WAIST, q[0] * H, face), mix(EDGE - (250 - q[1]) / WAIST, 178 + (q[1] - 178) * H, face)];
};
// the same, in the scene's own units, for something a hand holds
export const inScene = (at, s, q) => { const [x, y] = onWaist(q); return [at[0] + x * s * WAIST, at[1] + (y - EDGE) * s * WAIST]; };
// drawings that sit on a bust's face, given for a head and shoulders of size s at `at`
export const OnFace = ({ at, s, children }) => { const h = WAIST * WAIST_HEAD; return <g transform={`translate(${f1(at[0])} ${f1(at[1] - s * (WAIST * (EDGE - 178 + 168 * WAIST_HEAD) - 240 * h))}) scale(${h}) translate(${-at[0]} ${-at[1]})`}>{children}</g>; };
// what stands behind a table: nothing shows below y
export const Behind = ({ y, children }) => <svg width="96" height={y} viewBox={`0 0 96 ${y}`} overflow="hidden">{children}</svg>;

export const mix = (a, b, k) => a + (b - a) * k;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (v) => { const k = clamp(v); return k * k * (3 - 2 * k); };
// 0 to 1 and back over one loop, with soft ends
export const swell = (u) => (1 - Math.cos(u * Math.PI * 2)) / 2;
export const wave = (u, n = 1, shift = 0) => Math.sin((u * n + shift) * Math.PI * 2);
// a value (or a list of values) through [time, value] keys over the loop, eased between them
export function keys(u, list) {
  let i = 1;
  while (i < list.length - 1 && u >= list[i][0]) i++;
  const [t0, a] = list[i - 1];
  const [t1, b] = list[i];
  const k = ease((u - t0) / (t1 - t0 || 1));
  return Array.isArray(a) ? a.map((v, n) => mix(v, b[n], k)) : mix(a, b, k);
}

const f1 = (v) => Math.round(v * 100) / 100;
const xy = (p) => `${f1(p[0])},${f1(p[1])}`;
const along = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const turnRound = ([x, y], [cx, cy], deg) => {
  const c = Math.cos(deg * D), s = Math.sin(deg * D);
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
};

// The elbow or knee between a and b. bend 1 pushes it to the right of a limb that hangs down,
// -1 to the left; a point out of reach is brought back to the limb's length.
function limb(a, to, l1, l2, bend) {
  let dx = to[0] - a[0], dy = to[1] - a[1], d = Math.max(1, Math.hypot(dx, dy));
  const most = l1 + l2 - 0.5;
  if (d > most) { dx *= most / d; dy *= most / d; d = most; }
  const b = [a[0] + dx, a[1] + dy];
  const m = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - m * m)) * bend;
  return [[a[0] + (dx / d) * m + (dy / d) * h, a[1] + (dy / d) * m - (dx / d) * h], b];
}
// the middle line of a limb: rounded at the joint, cut off at `end` (1 to 2, in limb parts)
const tube = (a, j, b, end = 2) => `M ${xy(a)} L ${xy(along(a, j, 0.6))} Q ${xy(j)} ${xy(along(j, b, 0.4))} L ${xy(along(j, b, Math.max(0.41, end - 1)))}`;

// The middle line of an arm at v: 0 the shoulder, 1 the elbow, 2 the wrist; a soft bend at the elbow.
function armLine(a, j, b, v) {
  if (v < 0.45) return along(a, j, v);
  if (v > 1.55) return along(j, b, v - 1);
  const p0 = along(a, j, 0.45), p1 = along(j, b, 0.55), q = (v - 0.45) / 1.1;
  return along(along(p0, j, q), along(j, p1, q), q);
}
// The two edges of a limb whose half width goes through the values in `w`, from v0 to v1.
function edges(a, j, b, v0, v1, w) {
  const n = 14, one = [], two = [];
  for (let i = 0; i <= n; i++) {
    const v = mix(v0, v1, i / n);
    const p = armLine(a, j, b, v), q = armLine(a, j, b, Math.min(2, v + 0.02)), r = armLine(a, j, b, Math.max(0, v - 0.02));
    const l = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1;
    const nx = (q[1] - r[1]) / l, ny = -(q[0] - r[0]) / l;
    const h = v < 1 ? mix(w[0], w[1], v) : mix(w[1], w[2], v - 1);
    one.push([p[0] + nx * h, p[1] + ny * h]);
    two.push([p[0] - nx * h, p[1] - ny * h]);
  }
  return [one, two];
}
const poly = (list) => `M ${list.map(xy).join(' L ')}`;

// the same line with its corners eased
const soft = (l) => `M ${xy(l[0])} ${l.slice(1, -1).map((p, i) => `Q ${xy(p)} ${xy(i === l.length - 3 ? l[l.length - 1] : along(p, l[i + 2], 0.5))}`).join(' ')}`;

const HANDS = {
  rest: { spread: 0.15, bent: 0.1 },
  open: { spread: 1, bent: 0 },
  flat: { spread: 0.05, bent: 0 },
  fist: { fist: true },
  point: { fist: true, index: true },
  thumb: { fist: true, up: true }, // thumbs up, or down when `mirror` turns it over
};
const PALM = 'M -5,-9 C -5.6,-3 -9.2,2 -8.5,9 Q 0,12 8.5,9 C 9.2,3 6,-3 5,-9 Z';
const FIST = 'M -5,-9 C -5.6,-4 -9.4,-2 -9,4 L -8.6,10 Q -8.2,14.4 -4.4,14.2 Q 0,15.6 4.4,14.2 Q 8.4,14.2 8.8,10 L 9,3 C 9.2,-2 5.8,-4 5,-9 Z';
const UP = 'M 3,-6 C 8,-5.6 11,-4.4 14,-4.6 L 21,-5 C 26.4,-4.8 26.4,2.6 21.4,3 L 6,7 Z';
const THUMB = 'M 5,-5 C 9.4,-2 13.6,3.6 15,9.4 C 15.8,13.6 11.6,15 9.6,11.6 L 3,6 Z';

// Every part is inked first and then filled, so the hand is one shape with no seams inside it.
function Hand({ at, r, side, kind = 'rest', skin, line, k }) {
  const { spread = 0, bent = 0, fist, index, up } = HANDS[kind] || HANDS.rest;
  const pen = line / k;
  const thin = { fill: 'none', stroke: INK, strokeWidth: pen * 0.62, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const digits = FINGERS.map(([x, n, fan], i) => ({ d: finger(n * (1 - bent)), t: `translate(${x} 8) rotate(${f1(-fan * spread)})`, i }));
  const shapes = fist
    ? [...(up ? [{ d: UP }] : []), { d: FIST }, ...(index ? [{ d: 'M 2.6,8 V 25 A 2.9 2.9 0 0 0 8.4,25 V 8 Z' }] : [])]
    : [{ d: THUMB, t: `rotate(${f1(-10 * spread)} 6 -5)` }, ...digits, { d: PALM }];
  return (
    <g transform={`translate(${f1(at[0])} ${f1(at[1])}) rotate(${f1(r)}) scale(${side * k} ${k})`}>
      {shapes.map((q, i) => <path key={i} d={q.d} transform={q.t} fill={INK} stroke={INK} strokeWidth={pen * 1.7} strokeLinejoin="round" />)}
      {shapes.map((q, i) => <path key={i} d={q.d} transform={q.t} fill={skin} />)}
      {!fist && digits.map((q) => q.i < 3 && <path key={q.i} d={`M 2.1,${1.5 - spread} V ${f1(Math.min(FINGERS[q.i][1], FINGERS[q.i + 1][1]) * (1 - bent) - 2)}`} transform={q.t} {...thin} />)}
      {!fist && spread > 0.5 && <path d="M 5.6,5.5 C 2.6,4 1.6,0.5 2.4,-3" {...thin} strokeWidth={pen * 0.45} />}
      {fist && <path d={index ? 'M -4.4,13.6 V 8.4 M 0,14.4 V 8.4' : 'M -4.4,13.6 V 8.4 M 0,14.4 V 8.4 M 4.4,13.6 V 8.8'} {...thin} />}
      {fist && !up && <path d="M 8.6,-0.5 C 5,1.4 1.4,3.4 -2.4,4 C -5.4,4.8 -4.8,8.8 -1.6,8.8 C 3,8.8 7,7.4 9,5.4" fill={skin} stroke={INK} strokeWidth={pen * 0.7} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}

const SHOE = 'M -13,-10 L 13,-10 C 16,0 16,9 14,15 L -30,15 C -36,4 -25,-3 -13,-10 Z';

// look: the choices of InkPortrait. mood: a mood's name, or its numbers.
// armL/armR (as you look at it): { to: [x, y], bend, hand, r, back, len }. legL/legR: { to, bend, r }.
// `len` makes an arm longer, for a hand that has to come up over the head.
// turn: -1 to 1, how far it faces the side. lean: the body about the hips. drop: lowers the hips.
// bare: the head alone, for someone under a blanket.
// bust: from the hips up, with the points still given on the chest's own grid (y 250 is its foot);
//   an arm without a `to` hangs at the side. bust="chest" is the head and shoulders alone, for a
//   photo or a close-up. An arm's `raw` point is on the figure's own grid instead.
//   `elbow` puts the elbow there, for an arm folded tight, as with a hand on the cheek.
// mid: things drawn over the body and under the front arms, in the scene's own units.
export default function Fig({
  look, at = [48, 90], s = 0.215, bust = false, mood = 'idle', talk = 0, blink = 0, turn = 0, lean = 0, tilt = 0, nod = 0,
  drop = 0, dx = 0, armL, armR, legL, legR, flip = false, head, mid, under, rotate = 0, line: wantLine, sway = 0, noLegs = false, bare = false,
}) {
  const id = 'f' + useId().replace(/[^a-z0-9]/gi, '');
  const p = { hair: 'crop', top: 'plain', neck: 'crew', nose: 'hook', skinColor: '#f3cba6', hairColor: '#33211b', shineColor: '#7a5444', topColor: '#5d8fd6', patternColor: '#fff', innerColor: '#fff', bottoms: 'trousers', bottomColor: '#3a4a7a', shoeColor: '#f6f3ee', ...look };
  const waist = bust && bust !== 'chest' && !bare;
  const k = s * (waist ? WAIST : 1) * (p.baby ? 0.62 : p.young && !bust ? 0.86 : 1);
  const line = wantLine || clamp(0.84 / k, 2.6, 4.4);
  const H = waist ? WAIST_HEAD * (head || 1) : head || (bust ? 1 : p.baby ? 1.62 : p.young ? 1.38 : 1.2);
  const c = typeof mood === 'object' ? { ...REST, ...mood } : MOODS[mood] || REST;
  const ink = { stroke: INK, strokeWidth: line, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const pen = { ...ink, fill: 'none' };
  const side = Math.abs(turn);
  const near = turn >= 0 ? 'L' : 'R'; // the arm and leg nearest to you when it faces the side

  // ---- the body: everything above the hips leans and drops together
  const hipAt = [dx, HIP + drop];
  const up = (q) => turnRound([q[0] + dx, q[1] + drop], hipAt, lean);
  const wide = 1 - 0.3 * side;
  const body = `translate(${f1(dx)} ${f1(drop)}) rotate(${f1(lean)} 0 ${HIP})`;

  // ---- arms
  const root0 = (sgn) => sgn * 47 * (1 - 0.62 * side) + turn * 2;
  const arm = (key) => {
    const left = key === 'L';
    const o = (left ? armL : armR) || {};
    const sgn = left ? -1 : 1;
    const root = up([root0(sgn), 209]);
    const rest = up(waist ? [sgn * mix(68, 38, side) + turn * 6, 284] : [sgn * mix(68, 34, side), 300]);
    const to = (waist && o.to && !o.raw ? onWaist(o.to, H) : o.to) || rest;
    const len = waist ? Math.max(o.len || (o.to ? 1 : 0.84), clamp(Math.hypot(to[0] - root[0], to[1] - root[1]) / 99, 0, 1.35)) : o.len || 1;
    // a hand held out, up or level, hangs from a low elbow, whichever way the arm bends otherwise
    const out = (to[0] - root[0]) * sgn, fall = to[1] - root[1];
    const raised = o.wing ? 0 : ease((out + 4 - Math.max(0, fall) * 0.5) / 22) * ease((74 - fall) / 34);
    const [j, b] = o.elbow ? [up(o.elbow), to] : limb(root, to, UPPER * len, FORE * len, mix(o.bend ?? (side > 0.5 ? -Math.sign(turn) : sgn), -sgn, raised));
    return { key, left, o, root, j, b, back: o.back ?? (side > 0.4 && key !== near) };
  };
  // An arm: the forearm and hand, then the sleeve, set into the shoulder from the top of the
  // shoulder to the armpit. Shapes are inked a line wider and filled over, so joins stay clean.
  const sleeve = p.sleeve === 'short' ? 0.98 : 1.76;
  const handK = waist ? 2.05 : bust ? 1.95 : p.baby ? 1.5 : 1.62;
  const drawArm = ({ key, left, o, root, j, b }) => {
    const sgn = left ? -1 : 1;
    const aim = (Math.atan2(b[1] - j[1], b[0] - j[0]) / D) - 90;
    const half = 4.7 * handK - line / 2;
    const [f, g] = edges(root, j, b, Math.max(0, sleeve - 0.5), 2, [half * 1.35, half * 1.25, half]);
    const fore = `${poly([...f, ...g.reverse()])} Z`;
    // the sleeve's two edges: `one` runs from the top of the shoulder, `two` from the armpit
    const w = [(29 - line) / 2 + 0.6, (28 - line) / 2, (27 - line) / 2 + (bust ? 0.8 : 0)];
    const pair = edges(root, j, b, 0.3, sleeve, w);
    const [one, two] = left ? [pair[1], pair[0]] : pair;
    const dir = [j[0] - root[0], j[1] - root[1]];
    const len = Math.hypot(...dir) || 1;
    const d = [dir[0] / len, dir[1] / len];
    const n = [d[1] * sgn, -d[0] * sgn];
    const top = up([(root0(sgn) - sgn * 7 * wide), 191]);
    const hang = ease((d[1] + 0.35) / 1.1);
    const pit = along(up([root0(sgn) + sgn * mix(8, 11, hang) * (1 - 0.7 * side), mix(236, 231, hang)]), [root[0] - n[0] * w[0] + d[0] * 20, root[1] - n[1] * w[0] + d[1] * 20], hang);
    // round the shoulder from its top to where the outer edge starts
    const a0 = Math.atan2(top[1] - root[1], (top[0] - root[0]) * sgn), a1 = Math.atan2(n[1], n[0] * sgn);
    let sweep = a1 - a0;
    while (sweep < -1.6) sweep += Math.PI * 2;
    while (sweep > 4.6) sweep -= Math.PI * 2;
    const cap = [];
    for (let i = 1; i < 6 && sweep > 0.3; i++) {
      const t = a0 + (sweep * i) / 6, rr = mix(Math.hypot(top[0] - root[0], top[1] - root[1]), w[0], ease(i / 3));
      cap.push([root[0] + Math.cos(t) * rr * sgn, root[1] + Math.sin(t) * rr]);
    }
    const outline = [top, ...cap, ...one, ...two.slice(2).reverse(), pit];
    const chest = up([root0(sgn) - sgn * 13 * wide, 214]);
    const shape = `${soft(outline)} Q ${xy(chest)} ${xy(top)} Z`;
    const bone = poly(Array.from({ length: 12 }, (_, i) => armLine(root, j, b, mix(0.1, sleeve - 0.3, i / 11))));
    const folded = (more) => `M ${xy(root)} L ${xy(j)} L ${xy(along(j, b, sleeve - 1 + more))}`;
    const bands = o.elbow && [[root, j, 12, 4], [j, b, 18, 24]].flatMap(([m, q, from, stop]) => {
      const l = Math.hypot(q[0] - m[0], q[1] - m[1]), ux = (q[0] - m[0]) / l, uy = (q[1] - m[1]) / l, h = w[1];
      return Array.from({ length: Math.max(0, Math.ceil((l - from - stop) / 14)) }, (_, i) => { const t = from + i * 14, x = m[0] + ux * t, y = m[1] + uy * t; return `M ${xy([x - uy * h, y + ux * h])} L ${xy([x + uy * h, y - ux * h])}`; });
    }).join(' ');
    const across = (v, bow) => {
      const [m, q] = edges(root, j, b, v, v + 0.001, w);
      const e = armLine(root, j, b, Math.min(2, v + bow));
      return `M ${xy(m[0])} Q ${xy(e)} ${xy(q[0])}`;
    };
    const step = 14 / UPPER;
    const rows = Array.from({ length: 16 }, (_, i) => 0.12 + i * step).filter((v) => v < sleeve - 0.08);
    const printed = ['stripes', 'bars', 'checks', 'dots'].includes(p.top);
    return (
      <g key={key} fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={fore} stroke={INK} strokeWidth={line * 2} />
        <path d={fore} fill={p.skinColor} />
        {o.held && <g transform={unplace}>{o.held}</g>}
        {o.hand !== 'none' && <Hand at={b} r={o.r ?? (waist && !o.to ? sgn * -5 : aim)} side={(o.mirror ? -1 : 1) * (left ? 1 : -1)} kind={o.hand} skin={p.skinColor} line={line} k={handK * (o.big || 1)} />}
        {o.hand !== 'none' && <path d={fore} fill={p.skinColor} />}
        {o.elbow ? (
          // folded tight: one thick line round the elbow, set into the shoulder
          <>
            <path d={folded(line / Math.hypot(b[0] - j[0], b[1] - j[1]))} stroke={INK} strokeWidth={w[1] * 2 + line * 2} strokeLinecap="butt" />
            <circle cx={f1(root[0])} cy={f1(root[1])} r={f1(w[1] + line)} fill={INK} />
            <path d={folded(0)} stroke={p.topColor} strokeWidth={w[1] * 2} strokeLinecap="butt" />
            <circle cx={f1(root[0])} cy={f1(root[1])} r={f1(w[1])} fill={p.topColor} />
            <path d={`M ${xy(up([root0(sgn) - sgn * 6, 196]))} L ${xy(up([root0(sgn) - sgn * 13, 201]))} L ${xy(up([root0(sgn) - sgn * 15, 212]))} L ${xy(up([root0(sgn) + sgn * 2, 234]))}`} stroke={p.topColor} strokeWidth={line * 2.6} strokeLinecap="round" />
          </>
        ) : (<>
        <path d={soft(outline)} stroke={INK} strokeWidth={line * 2} strokeLinecap="butt" />
        {[[top, 1], [pit, -1]].map(([q, k2]) => <circle key={k2} cx={f1(q[0] + (n[0] * k2 * line) / 2)} cy={f1(q[1] + (n[1] * k2 * line) / 2)} r={f1(line / 2)} fill={INK} />)}
        <path d={shape} fill={p.topColor} />
        <path d={bone} stroke={p.topColor} strokeWidth={w[1] * 1.7} strokeLinecap="butt" />
        </>)}
        {(p.top === 'stripes' || p.top === 'bars') && <path d={o.elbow ? bands : rows.map((v) => across(v, 0.06)).join(' ')} stroke={p.patternColor} strokeWidth="5" strokeLinecap="butt" />}
        {p.top === 'checks' && <><path d={rows.map((v) => across(v, 0)).join(' ')} stroke={p.patternColor} strokeWidth="2.4" strokeLinecap="butt" /><path d={bone} stroke={p.patternColor} strokeWidth="2.4" /></>}
        {p.top === 'dots' && rows.map((v, i) => { const q = armLine(root, j, b, v), m = edges(root, j, b, v, v + 0.001, w)[i % 2][0]; const e = along(q, m, 0.45); return <circle key={i} cx={f1(e[0])} cy={f1(e[1])} r="3" fill={p.patternColor} />; })}
        {printed && !o.elbow && <path d={`M ${xy(pit)} Q ${xy(chest)} ${xy(top)}`} stroke={INK} strokeWidth={line * 0.6} />}
      </g>
    );
  };

  // ---- legs: feet are put on the ground, wherever the hips go
  const leg = (key) => {
    const left = key === 'L';
    const o = (left ? legL : legR) || {};
    const sgn = left ? -1 : 1;
    const root = [dx + sgn * mix(20, 7, side), HIP + drop + 2];
    const [j, b] = limb(root, o.to || [sgn * mix(23, 9, side), GROUND - 15], THIGH, SHIN, o.bend ?? (side > 0.3 ? Math.sign(turn) : sgn));
    const face = o.toe ?? (side > 0.3 ? Math.sign(turn) : sgn);
    const cloth = p.bottoms === 'skirt' ? null : p.bottomColor;
    const upTo = p.bottoms === 'shorts' ? 0.86 : 1.9;
    return (
      <g key={key} fill="none" strokeLinejoin="round">
        <path d={tube(root, j, b)} stroke={INK} strokeWidth={24 + line} />
        <path d={tube(root, j, b)} stroke={p.skinColor} strokeWidth={24 - line} />
        {!o.noShoe && <g transform={`translate(${f1(b[0])} ${f1(b[1])}) rotate(${f1(o.r || 0)}) scale(${-face} 1)`}>
          <path d={SHOE} fill={p.shoeColor} {...ink} />
          <path d="M -31,9 H 14" {...pen} strokeWidth={line * 0.7} />
        </g>}
        {cloth && <circle cx={f1(root[0])} cy={f1(root[1])} r={(38 + line) / 2} fill={INK} />}
        {cloth && <path d={tube(root, j, b, upTo + line / 2 / SHIN)} stroke={INK} strokeWidth={38 + line} />}
        {cloth && <path d={tube(root, j, b, upTo)} stroke={cloth} strokeWidth={38 - line} />}
        {cloth && <circle cx={f1(root[0])} cy={f1(root[1])} r={(38 - line) / 2} fill={cloth} />}
      </g>
    );
  };
  const footX = (o, sgn) => (o?.to ? o.to[0] : sgn * 22);
  const swing = clamp((footX(legL, -1) + footX(legR, 1)) / 2 - dx, -14, 14);

  // ---- clothes
  const scoop = p.neck === 'scoop';
  const cloth = scoop ? TORSO : garment(p.neck, 'full', p.top);
  const print = PRINTS[p.top];

  // ---- the head
  const yaw = c.yaw + turn * 15;
  const pitch = c.pitch + nod;
  const kid = p.baby ? 1.2 : p.young ? 1 : 0;
  const headTurn = `translate(${f1(turn * 3)} 0) rotate(${f1(c.tilt + tilt)} 0 168) translate(0 ${f1(pitch * 0.25 + 168 - 168 * H + (bust ? 10 : 12))}) scale(${H})`;
  const h = HAIR[p.hair] || HAIR.crop;
  const lnH = line / Math.max(1, H * 0.92);
  const inkH = { ...ink, strokeWidth: lnH };
  const penH = { ...inkH, fill: 'none' };
  const shine = { ...penH, stroke: p.shineColor, strokeWidth: lnH * 0.75 };
  const curl = { ...inkH, fill: p.shineColor, strokeWidth: lnH * 0.8 };
  const bendHair = (a, b) => { const q = Math.max(0, (b - 85) / 80); return [a - yaw * 0.35 + sway * q * q * 0.9, b]; };
  const hang = (d) => (d ? warp(d, bendHair) : '');
  const front = (a, b) => { const q = Math.max(0, 1 - Math.abs(a - 1) / 48); return [a + yaw * 0.3 * q, b + pitch * 0.25 * q]; };
  const lay = (d) => (d ? warp(d, front) : '');
  const open = Math.max(0, c.open + talk * 11);
  const w = c.w - talk * 2;
  const curve = c.smile * 1.3 * (1 - Math.min(1, open / 14) * 0.6) - (c.round ? open * 0.7 : 0);
  const low = curve + open * (c.round ? 1.65 : 1.25);
  const y0 = 134 - c.smile * 0.35;
  const mouth = `M ${-w},${y0} C ${-w * 0.5},${f1(y0 + curve)} ${w * 0.5},${f1(y0 + curve)} ${w},${y0} C ${w * 0.75},${f1(y0 + low)} ${-w * 0.75},${f1(y0 + low)} ${-w},${y0} Z`;
  const beardColor = p.beardColor || p.hairColor;
  const eye = (key, x, y, lid) => {
    const v = lid * (1 - blink);
    const b = lid < 0.5 ? 5 - c.arc * 13 : 2;
    return (
      <g key={key} transform={`translate(${x} ${y})`}>
        {v >= 0.2 ? <ellipse cx={(c.look || 0) * 1} rx={p.baby ? 5 : p.young ? 4.6 : 4} ry={f1((5.8 + Math.min(1.4, kid)) * v)} fill={INK} /> : <path d={`M -7,${-b * 0.3} Q 0,${b} 7,${-b * 0.3}`} {...penH} />}
        {p.lashes && <path d={key === 'L' ? 'M -3,-4 Q -6,-4 -8,-7' : 'M 3,-4 Q 6,-4 8,-7'} {...penH} strokeWidth={lnH * 0.8} />}
      </g>
    );
  };
  const faceAt = `translate(${f1(yaw)} ${f1(pitch + kid * 4)})`;
  const browW = lnH * (p.boldBrows ? 1.8 : 1.05);
  const browColor = p.browColor || INK;

  const arms = [arm('L'), arm('R')];
  const legOrder = near === 'L' ? ['R', 'L'] : ['L', 'R'];
  // back from the figure's grid to the scene's, for the things it holds
  const place = waist ? EDGE : bust ? 250 : GROUND;
  const unplace = `translate(0 ${place}) rotate(${f1(-rotate)}) scale(${flip ? -1 / k : 1 / k} ${1 / k}) translate(${-at[0]} ${-at[1]})`;

  return (
    <g transform={`translate(${f1(at[0])} ${f1(at[1])}) scale(${flip ? -k : k} ${k}) rotate(${f1(rotate)}) translate(0 ${-place})`}>
      <defs><clipPath id={id}><path d={cloth} /></clipPath></defs>
      {under && <g transform={unplace}>{under}</g>}
      {(bust && !waist ? arms.filter((a) => a.o.to) : arms).filter((a) => !bare && a.back).map(drawArm)}
      <g transform={body}>
        <g transform={headTurn}>
          {h.wisps && <path d={hang(h.wisps)} {...penH} strokeWidth={lnH * 0.75} />}
          <path d={hang(h.back)} fill={p.hairColor} {...inkH} />
          {h.backShine && <path d={hang(h.backShine)} {...shine} strokeWidth={lnH} />}
          {h.loops && <path d={hang(h.loops)} {...curl} />}
        </g>
      </g>
      {waist && !p.baby && <path transform={body} d={p.bottoms === 'skirt' ? 'M -44,292 L -52,352 H 50 L 42,292 Z' : 'M -43,292 L -45,352 H 43 L 41,292 Z M -1,322 V 352'} fill={p.bottomColor} {...ink} />}
      {!bust && !noLegs && legOrder.map(leg)}
      {!bust && p.bottoms === 'skirt' && (
        <g transform={`translate(${f1(dx)} ${f1(drop)})`}>
          <path d={`M -40,284 C -44,306 ${-60 + swing},330 ${-62 + swing},350 Q ${swing},364 ${62 + swing},350 C ${60 + swing},330 44,306 40,284 Z`} transform={`scale(${mix(1, 0.8, side)} 1)`} fill={p.bottomColor} {...ink} />
          <path d={`M -14,314 L ${-20 + swing},340 M 16,314 L ${22 + swing},340`} {...pen} strokeWidth={line * 0.7} />
        </g>
      )}
      <g transform={body}>
        {!bare && <g transform={side ? `scale(${f1(wide)} 1)` : undefined}>
          <path d={scoop ? 'M -20,140 C -19,160 -19,172 -22,179 C -27,187 -35,189 -46,192 L -3,216 L 43,191 C 33,189 25,186 20,178 C 18,172 18,160 20,140 Z' : NECK_SKIN} fill={p.skinColor} {...ink} />
          {p.neck === 'cardigan' && <path d="M -23,190 C -14,212 12,212 21,190 L 18,309 L -18,309 Z" fill={p.innerColor} {...ink} />}
          <path d={cloth} fill={p.topColor} />
          <g clipPath={`url(#${id})`} fill={p.patternColor} stroke={p.patternColor}>
            {print && p.top !== 'pocket' && <path d={print[0]} fill={print[2] ? p.patternColor : 'none'} stroke={print[2] ? 'none' : p.patternColor} strokeWidth={print[1] * 1.2} strokeLinecap="round" />}
            {p.top === 'dots' && <path d={FULL_DOTS} stroke="none" />}
            {(p.top === 'stripes' || p.top === 'checks') && [196, 210, 224, 238, 252, 266, 280, 294, 308].map((y) => <path key={y} d={`M -80,${y + 4} Q 0,${y + 12} 80,${y + 4}`} fill="none" strokeWidth={p.top === 'checks' ? 2.4 : 5} />)}
            {p.top === 'checks' && [-60, -44, -28, -12, 4, 20, 36, 52].map((x) => <path key={x} d={`M ${x * 0.9},185 L ${x},335`} fill="none" strokeWidth="2.4" />)}
          </g>
          {p.top === 'pocket' && <g clipPath={`url(#${id})`}><path d={SHIRT_INK} {...pen} strokeWidth={line * 0.7} />{SHIRT_BUTTONS.slice(0, 4).map((y) => <circle key={y} cy={y} r="2.6" fill={p.patternColor} stroke="none" />)}</g>}
          <path d={cloth} {...pen} />
          {(p.neck === 'crew' || p.neck === 'ribbed') && <path d={NECK_BAND} fill={p.topColor} {...ink} />}
          {p.neck === 'ribbed' && <path d={NECK_RIBS} {...pen} strokeWidth={line * 0.5} />}
          {p.neck === 'collar' && p.top !== 'pocket' && <path d="M 0,220 V 309" {...pen} strokeWidth={line * 0.8} />}
          {p.neck === 'collar' && <path d={COLLAR} fill={p.collarColor || p.topColor} {...ink} />}
          {p.baby && <path d={BIB} fill={p.innerColor} {...ink} />}
          {p.tie && <path d="M -6,203 H 6 L 4,212 L 9,258 L 0,270 L -9,258 L -4,212 Z" fill={p.tie} {...ink} strokeWidth={line * 0.8} />}
        </g>}
        <g transform={headTurn}>
          {h.lock && (!h.lockOn || (bust === 'chest')) && <path d={hang(h.lock)} fill={p.hairColor} {...inkH} />}
          <g transform={`translate(${f1(-yaw * 0.3)} ${f1(-pitch * 0.3)})`}>
            {turn > -0.6 && <><path d="M -41,92 C -50,86 -57,94 -55,103 C -53,112 -46,117 -40,113 Z" fill={p.skinColor} {...inkH} /><path d="M -50,98 C -46,98 -46,102 -48,106" {...penH} strokeWidth={lnH * 0.75} /></>}
            {turn < 0.6 && <><path d="M 44,92 C 53,86 60,94 58,103 C 56,112 49,117 43,113 Z" fill={p.skinColor} {...inkH} /><path d="M 53,98 C 49,98 49,102 51,106" {...penH} strokeWidth={lnH * 0.75} /></>}
            {p.earrings && <g fill="none" stroke={p.earringColor || '#f2a93b'} strokeWidth="3">{turn > -0.6 && <circle cx="-50" cy="121" r="5" />}{turn < 0.6 && <circle cx="53" cy="121" r="5" />}</g>}
          </g>
          <path d={p.baby ? BABY_HEAD : HEAD} fill={p.skinColor} {...inkH} />
          {p.beard === 'full' && <path d={warp(BEARD, (a, b) => { const q = b > 130 ? 0 : Math.max(0, 1 - ((a - 1) / 45) ** 2); return [a + yaw * q, b + pitch * q]; })} fill={beardColor} />}
          {p.beard === 'full' && beardColor !== p.hairColor && <path d="M -44,104 C -41,140 -28,163 2,163 C 31,163 45,140 47,106" {...penH} />}
          <g transform={faceAt}>
            <g fill={c.flush || '#ff9f8c'} opacity={Math.min(1, c.blush * 0.75)}>
              <ellipse cx="-29" cy="120" rx="8" ry="5" /><ellipse cx="32" cy="119" rx="8" ry="5" />
            </g>
            {eye('L', -17, 103, c.lidL)}
            {eye('R', 20, 102, c.lidR)}
            <path d="M -6,1.5 Q 0,-2.5 6,0" {...penH} stroke={browColor} strokeWidth={browW} transform={`translate(-22 ${f1(88 - c.brow)}) rotate(${f1(-c.worry * 4)})`} />
            <path d="M -6,0 Q 0,-2.5 6,1.5" {...penH} stroke={browColor} strokeWidth={browW} transform={`translate(24 ${f1(87 - c.brow - c.browR)}) rotate(${f1(c.worry * 4)})`} />
            {WRINKLES[p.wrinkles] && <path d={WRINKLES[p.wrinkles]} {...penH} strokeWidth={lnH * 0.6} opacity="0.55" />}
            <g transform={`translate(${f1(yaw * 0.35)} ${f1(pitch * 0.25)})`}><path d={NOSES[p.nose] || NOSES.hook} {...penH} strokeWidth={lnH * 1.1} /></g>
            {p.freckles && <path d="M -32,115 h .1 M -28,117.5 h .1 M -24,115 h .1 M 27,114 h .1 M 31,117 h .1 M 35,114 h .1" {...penH} strokeWidth={lnH * 0.65} />}
            {p.beard === 'moustache' && <path d={MOUSTACHE} fill={beardColor} />}
            <g transform="translate(1 2)">
              {p.beard === 'full' && <path d={mouth} fill={p.skinColor} stroke={p.skinColor} strokeWidth="13" strokeLinejoin="round" />}
              <path d={mouth} fill="#7a2230" fillOpacity={Math.min(1, open / 2)} {...inkH} />
              {open > 7 && <ellipse cx="0" cy={f1(y0 + low * 0.68)} rx={f1(w * 0.42)} ry={f1(open * 0.18)} fill="#ff8f8a" />}
            </g>
          </g>
          <path d={lay(h.fringe + CROWN)} fill={p.hairColor} />
          <path d={lay(h.fringe)} {...penH} />
          {h.shine && <path d={lay(h.shine)} {...shine} />}
          {h.frontLoops && <path d={lay(h.frontLoops)} {...curl} />}
          {p.glasses && (
            <g transform={faceAt} fill="none" stroke={INK} strokeWidth={lnH * 1.05} strokeLinecap="round">
              {p.glassesShape === 'square'
                ? <path d="M -34,94 Q -18,90 -3,95 C -2,110 -7,117 -18,117 C -30,117 -34,110 -34,94 Z M 37,93 Q 21,89 6,94 C 5,109 10,116 21,116 C 33,116 37,109 37,93 Z" />
                : [[-17, 103], [20, 102]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={p.glassesShape === 'large' ? 16.5 : 14} />)}
              <path d="M -3,101 Q 1.5,97 6,101 M -31,101 L -43,97 M 34,100 L 46,96" />
            </g>
          )}
          {p.wear}
        </g>
      </g>
      {mid && <g transform={unplace}>{mid}</g>}
      {(bust && !waist ? arms.filter((a) => a.o.to) : arms).filter((a) => !bare && !a.back).map(drawArm)}
    </g>
  );
}

// ---- props, in the same ink. W is the pen for a 96 x 96 scene.
export const W = 1.1;
export const I = ({ d, f = 'none', w = W, o, c = INK, t }) => <path d={d} fill={f} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} transform={t} />;
export const Ic = ({ x, y, r, f = 'none', w = W, o }) => <circle cx={x} cy={y} r={r} fill={f} stroke={INK} strokeWidth={w} opacity={o} />;
export const Ie = ({ x, y, rx, ry, f = 'none', w = W, o }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={f} stroke={INK} strokeWidth={w} opacity={o} />;
export const Ir = ({ x, y, w, h, r = 1.5, f = 'none', p = W, o, t }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={INK} strokeWidth={p} strokeLinejoin="round" opacity={o} transform={t} />;
export const Ground = ({ x = 48, y = 90.5, rx = 22, o = 0.13 }) => <ellipse cx={x} cy={y} rx={rx} ry="2.4" fill={INK} opacity={o} />;
export const Go = ({ x = 0, y = 0, s = 1, r = 0, o, children }) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${f1(r)})` : ''}${s !== 1 ? ` scale(${f1(s)})` : ''}`} opacity={o}>{children}</g>;

// a speech bubble whose tail points down to `tail`
export function Bubble({ x, y, w = 34, h = 24, tail, f = '#fff', children }) {
  const l = x - w / 2, r = x + w / 2, t = y - h / 2, b = y + h / 2, q = 7;
  const tx = clamp(tail[0], l + 10, r - 10);
  return (
    <g>
      <I f={f} d={`M ${l + q},${t} H ${r - q} Q ${r},${t} ${r},${t + q} V ${b - q} Q ${r},${b} ${r - q},${b} H ${tx + 4} L ${tail[0]},${tail[1]} L ${tx - 4},${b} H ${l + q} Q ${l},${b} ${l},${b - q} V ${t + q} Q ${l},${t} ${l + q},${t} Z`} />
      {children}
    </g>
  );
}
// a thought cloud, with its little circles leading down to `from`
export function Cloud({ x, y, s = 1, from, puffs = [1, 1, 1], f = '#fff', children }) {
  return (
    <g>
      {from && [[0.3, 1.5], [0.6, 2.3]].map(([k, r], i) => <Ic key={i} x={mix(from[0], x, k)} y={mix(from[1], y + 11 * s, k)} r={r * puffs[i]} f={f} />)}
      <g transform={`translate(${x} ${y}) scale(${s * puffs[2]})`}>
        <I f={f} w={W / s} d="M -15,9 C -23,9 -24,-1 -17,-3 C -18,-11 -7,-14 -3,-9 C 1,-15 12,-13 12,-6 C 20,-7 23,4 15,7 C 14,12 6,13 3,10 C -1,14 -10,14 -15,9 Z" />
        {children}
      </g>
    </g>
  );
}
export const Bulb = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <circle r="15" cy="-1" fill="#ffe27a" opacity={0.55 * on} />}
    {on > 0 && <path d="M 0,-15 V -20 M 11,-11 L 14.5,-14.5 M -11,-11 L -14.5,-14.5 M 15,0 H 20 M -15,0 H -20" stroke="#e09a1c" strokeWidth={2 / s ** 0.3} strokeLinecap="round" opacity={on} />}
    <I w={W / s} f={on > 0.5 ? '#ffd23f' : '#fff6d8'} d="M -4.5,8 C -4.5,4 -9,2 -9,-3 C -9,-9 -4.5,-12 0,-12 C 4.5,-12 9,-9 9,-3 C 9,2 4.5,4 4.5,8 Z" />
    <I w={W / s} f="#b9bcc9" d="M -4.5,8 H 4.5 V 12 Q 4.5,14.5 0,14.5 Q -4.5,14.5 -4.5,12 Z M -4.5,11 H 4.5" />
    <I w={0.9 / s} d="M -2.6,8 L -3.4,0 L 0,2.4 L 3.4,0 L 2.6,8" />
  </g>
);
export const Mark = ({ x, y, s = 1, f = '#1f5c99' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={f} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M -5,-5 C -5,-12 6,-12 6,-5 C 6,-0.5 0,0 0,5" /><path d="M 0,11.4 V 11.6" strokeWidth="4.6" />
  </g>
);
export const Heart = ({ x, y, s = 1, f = '#e8584d', r = 0, o }) => <I o={o} f={f} w={W / s} t={`translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${f1(s)})`} d="M 0,8 C -14,-1 -8,-11 0,-4 C 8,-11 14,-1 0,8 Z" />;
export const Star = ({ x, y, r = 5, f = '#ffd23f', o, turn = 0 }) => {
  const d = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90 + turn) * D, q = i % 2 ? r * 0.45 : r; return `${f1(x + Math.cos(a) * q)},${f1(y + Math.sin(a) * q)}`; }).join(' L ');
  return <I d={`M ${d} Z`} f={f} o={o} w={W * 0.9} />;
};
export const Note = ({ x, y, s = 1, f = '#7d62c9', o = 1 }) => <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={o}><I d="M 2.6,0 V -11 L 8,-9" w={1.8} /><Ie x={0} y={0} rx={3.2} ry={2.5} f={f} /></g>;
// quick strokes behind something that moves
export const Speed = ({ d, o = 1, c = '#6d7fae' }) => <path d={d} fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" opacity={o} />;
