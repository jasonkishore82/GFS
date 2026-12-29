import Fig, { I, INK, Mark, swell, wave } from './figure.jsx';
import { blinkAt } from './scenes/moves.js';
import { PEOPLE } from './people.js';
import badges from '../illustrations/flat/badges.jsx';

// The people of people.js, from the hips up, with both arms and hands: a drawing for any moment
// of its loop, like a scene. A feeling has its own pose; everyone else stands in one of a few.
// Points are on the figure's own grid (see Fig): shoulders at y 209, chin 164, hips 300.
const both = (x, y, r, hand, { elbow } = {}) => ({ armL: { to: [-x, y], r: -r, hand, bend: -1, elbow: elbow && [-elbow, 246] }, armR: { to: [x, y], r, hand, bend: 1, elbow: elbow && [elbow, 246] } });
const left = (x, y, r, hand, more) => ({ armL: { to: [x, y], r, hand, bend: -1, ...more } });
const right = (x, y, r, hand, more) => ({ armR: { to: [x, y], r, hand, bend: 1, ...more } });
const across = (y, dx = 12) => ({ ...left(dx, y + 6, -104, 'flat'), ...right(-dx + 2, y, 104, 'flat') });

const FEELINGS = {
  'feel-angry': (u) => ({ ...both(92, 262 + 3 * wave(u, 2), -10, 'fist'), marks: <Puffs u={u} /> }),
  'feel-tired': (u) => ({ ...right(50, 148, 186, 'fist', { elbow: [78, 248] }), marks: <Zs u={u} /> }),
  'feel-scared': (u) => both(54 + wave(u, 6), 154, 176, 'flat', { elbow: 86 }),
  'feel-surprised': (u) => ({ ...both(98, 164 - 4 * swell(u), 160, 'open'), marks: <Lines u={u} /> }),
  'feel-calm': () => across(248),
  'feel-bored': () => right(50, 148, 186, 'fist', { elbow: [78, 248] }),
  'feel-excited': (u) => ({ ...both(112, 134 + 8 * wave(u, 3), 176, 'fist'), marks: <Lines u={u} /> }),
  'feel-worried': () => ({ ...left(26, 256, -100, 'flat'), ...right(20, 186, 160, 'fist') }),
  'feel-happy': (u) => right(116, 144, 190 + 12 * wave(u, 2), 'open'),
  'feel-sad': () => across(280, 10),
  'feel-proud': () => both(52, 272, 52, 'fist'),
  'feel-shy': (u) => ({ ...left(-22 - 2 * swell(u * 2), 250, -96, 'point'), ...right(22 + 2 * swell(u * 2), 250, 96, 'point') }),
  'feel-nervous': (u) => both(20, 188 + wave(u, 6), 172, 'fist'),
  'feel-confused': (u) => ({ ...right(80, 74 + 3 * wave(u, 3), 226, 'fist', { len: 1.4 }), marks: <Mark x={82} y={22} s={0.85} f="#1f5c99" /> }),
  'feel-lonely': () => ({ ...left(44, 246, -118, 'flat'), ...right(-42, 238, 118, 'flat') }),
  'feel-embarrassed': () => right(46, 146, 166, 'flat', { elbow: [78, 246] }),
  'feel-disappointed': () => ({}),
  'feel-sick': () => across(266, 14),
};
const Zs = ({ u }) => [0, 1, 2].map((i) => { const v = (u + i / 3) % 1, x = 68 + v * 18, y = 34 - v * 24, q = 2.2 + 2.2 * v; return <path key={i} d={`M ${x - q},${y - q} h ${2 * q} l ${-2 * q},${2 * q} h ${2 * q}`} fill="none" stroke="#1f5c99" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(v * Math.PI)} />; });
const Lines = ({ u }) => <path d={[-128, -110, -70, -52].map((a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), r = 35 + 1.5 * swell(u * 2); return `M ${48 + c * r},${46 + s * r} l ${c * 4.5},${s * 4.5}`; }).join(' ')} stroke="#e09a1c" strokeWidth="2.2" strokeLinecap="round" />;
const Puffs = ({ u }) => [[13, -1], [83, 1]].map(([x, k]) => <path key={k} d={`M ${x},${36 - 2 * swell(u * 2)} q ${3 * k},-3 0,-6 q ${-3 * k},-3 0,-6 M ${x + 6 * k},${38 - 2 * swell(u * 2)} q ${3 * k},-3 0,-6`} fill="none" stroke="#e8584d" strokeWidth="2.2" strokeLinecap="round" />);
const Drop = ({ u }) => { const v = Math.min(1, u / 0.8); return <I f="#7dc4f5" w={0.8} o={Math.sin(v * Math.PI) || 0.001} d={`M 40,${52 + 13 * v * v} q 3,4.200 0,6 q -3,-1.800 0,-6 Z`} />; };

const STANDING = [
  () => ({}),
  (u) => right(112, 150, 188 + 14 * wave(u, 2), 'open'), // waves
  () => right(52, 272, 52, 'fist'), // a hand on the hip
  () => across(272, 10), // hands together
];
const pick = (id) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7);
const size = (l) => (l.young ? 0.94 : l.baby ? 1.38 : 1);

function Badge({ name }) {
  return (
    <g transform="translate(55 52) scale(0.44)">
      <circle cx="48" cy="48" r="46" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
      <g transform="translate(9.6 9.6) scale(0.8)">{badges[name]}</g>
    </g>
  );
}

function one(id, look, u, mood) {
  const pose = FEELINGS[id] ? FEELINGS[id](u) : look.badge ? {} : STANDING[look.wrinkles ? 3 : look.baby ? 0 : pick(id) % 4](u);
  const { marks, ...arms } = pose;
  for (const k of ['armL', 'armR']) if (arms[k]) arms[k] = { ...arms[k], raw: true };
  const face = look.mood || mood;
  const move = { tilt: 2 * wave(u), blink: blinkAt(u, 0.72) };
  if (look.badge) return <Fig look={look} bust s={0.37} at={[36, 97]} mood={face} {...move} mid={<Badge name={look.badge} />} armR={{ to: [92, 276], raw: true, bend: 1, hand: 'flat', r: -92 }} />;
  return <><Fig look={look} bust s={0.36 * size(look)} at={[48, 97]} mood={face} {...move} {...arms} />{marks}{face === 'sad' && <Drop u={u} />}</>;
}

export function portrait(id, look = PEOPLE[id], mood = 'idle') {
  const list = Array.isArray(look) ? look : [look];
  const n = list.length;
  return {
    loop: 3.2, still: 0.2, w: [96, 124, 150][n - 1],
    art: (u) => (n === 1 ? one(id, list[0], u, mood) : list.map((l, i) => (
      <Fig key={i} look={l} bust s={[0, 0.33, 0.29][n - 1] * size(l)} at={[[[36, 88], [28, 75, 122]][n - 2][i], 97]} mood={l.mood || 'happy'} tilt={(i % 2 ? -2 : 2) * wave(u)} blink={blinkAt(u, 0.5 + i * 0.16)}
        {...(l.wrinkles ? { armL: { to: [10, 278], raw: true, r: -104, hand: 'flat', bend: -1 }, armR: { to: [-10, 272], raw: true, r: 104, hand: 'flat', bend: 1 } } : {})} />
    ))),
  };
}
