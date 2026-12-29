import Fig, { Bubble, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, clamp, ease, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span } from './moves.js';

// Pronouns, possessives and "this / that". One set of rules, so the pictures read together:
// the speaker (yellow top) has the speech bubble, the people a word means stand on the
// yellow card, a heart flies to the person in "me", "him", "them", and a red bag stands
// beside its owner. Near things are big and beside the speaker, far ones small and away.
const WHO = {
  me: CAST.leo, friend: CAST.mia, he: CAST.sam, she: CAST.ana, pal: CAST.max, pal2: CAST.eva,
  polite: { ...CAST.pop, top: 'plain', neck: 'collar', topColor: '#262b63', innerColor: '#fff', tie: '#b83d36' },
};
const Card = ({ from, to, top, pad = 14, u }) => <rect x={from - pad} y={top} width={to - from + pad * 2} height={91 - top} rx="8" fill="#ffd769" opacity={0.75 + 0.2 * swell(u)} />;
const Bag = ({ x, y = 90, u = 0 }) => <Go x={x} y={y - 1.5 * Math.max(0, wave(u, 2))}><I w={2.400} d="M -4,-13 C -4,-19 4,-19 4,-13" /><Ir x={-8.5} y={-13} w={17} h={13} r={2.500} f="#e8584d" /><I w={0.9} d="M -8.500,-8 H 8.500" /><Ir x={-2} y={-9.500} w={4} h={4} r={0.8} f="#ffd23f" p={0.8} /></Go>;
export const Puppy = ({ x, y = 90, s = 1, u = 0 }) => (
  <Go x={x} y={y} s={s}>
    <I w={3.400} d={`M 11,-10 Q ${18 + 2 * wave(u, 6)},-12 ${17 + 3 * wave(u, 6)},-19`} /><I w={1.600} c="#d9a066" d={`M 11,-10 Q ${18 + 2 * wave(u, 6)},-12 ${17 + 3 * wave(u, 6)},-19`} />
    <I f="#d9a066" d="M -8,-14 C 0,-17 12,-16 13,-9 L 13,0 H 8.500 L 8,-5 H -1 L -1.500,0 H -6.500 Z" />
    <I f="#d9a066" d="M -18,-20 C -18,-29 -2,-29 -2,-20 C -2,-12 -6,-10 -10,-10 C -14,-10 -18,-12 -18,-20 Z" /><I f="#a0694f" d="M -17,-25 C -23,-25 -23,-14 -19,-13 C -16.500,-14 -17,-20 -15.500,-24 Z M -3,-25 C 3,-25 3,-14 -1,-13 C -3.500,-14 -3,-20 -4.500,-24 Z" />
    <Ic x={-13} y={-20} r={0.9} f={INK} /><Ic x={-7} y={-20} r={0.9} f={INK} /><Ie x={-10} y={-16} rx={2} ry={1.400} f={INK} /><I w={0.9} d="M -10,-15 V -13.500 Q -12,-12 -13,-13 M -10,-13.500 Q -8,-12 -7,-13" />
  </Go>
);
const talkAt = (u) => (u < 0.55 ? Math.abs(wave(u, 5)) : 0);
const Say = ({ x, y, s = 1, side = 1, u }) => {
  const p = span(u, 0.02, 0.1, 0.62, 0.72);
  return <Go x={x} y={y} s={s * (0.9 + 0.1 * p)}><Bubble x={side * 10} y={-9} w={24} h={14} tail={[side * 1, 4]}>{[-6, 0, 6].map((d, i) => <circle key={d} cx={side * 10 + d} cy={-9 - 1.500 * Math.max(0, wave(u * 3 - i * 0.12))} r="1.700" fill="#1f5c99" />)}</Bubble></Go>;
};
function Who({ people, on = [], toss, bag, s = 0.215, extra, point }) {
  return {
    loop: 3.4, still: toss ? 0.74 : 0.24,
    art: (u) => {
      const at = Object.fromEntries(people);
      const xs = on.map((k) => at[k]);
      const top = 91 - 232 * s;
      const v = toss ? keys(u, [[0, 0], [0.2, 0], [0.55, 1], [0.94, 1], [1, 1]]) : 0;
      return (
        <>
          <Ground x={48} y={92} rx={44} />
          {on.length > 0 && <Card from={Math.min(...xs)} to={Math.max(...xs)} top={top - 3} pad={64 * s} u={u} />}
          {people.map(([k, x], i) => (
            <Fig key={k} look={WHO[k]} bust s={s} at={[x, 90]} turn={x < 40 ? 0.35 : x > 58 ? -0.35 : 0}
              mood={{ smile: 6, w: 12, brow: on.includes(k) ? 4 : 2, open: toss && on.includes(k) && v > 0.98 ? 7 : 0, blush: on.includes(k) ? 1 : 0.6 }}
              talk={k === 'me' ? talkAt(u) : 0} tilt={2.500 * wave(u, 1, i * 0.3)} blink={blinkAt(u, 0.35 + i * 0.17)}
              armR={point && k === 'me' ? { to: [88, 216], bend: 1, hand: 'point', r: -98 } : undefined} armL={k === 'me' && on.length === 1 && on[0] === 'me' && !toss ? { to: [10, 262], bend: -1, hand: 'flat', r: -100 } : undefined} />
          ))}
          {bag !== undefined && <Bag x={bag} u={u} />}
          {extra?.(u)}
          {at.me !== undefined && <Say x={at.me + 40 * s} y={91 - 212 * s} s={Math.min(1, s * 4.300)} u={u} />}
          {toss && (() => { const [a, b] = toss; const y = top + 6; return <Heart x={mix(a, b, v)} y={y - 26 * Math.sin(v * Math.PI) - 7} s={0.95} o={span(u, 0.1, 0.2, 0.86, 0.96) || 0.001} />; })()}
        </>
      );
    },
  };
}

// ---- this and that
const THINGS = {
  book: ({ x, y, s }) => <Go x={x} y={y} s={s}><I f="#fff" d="M 12,-30 L 16,-28 V -1 L 12,0 Z" /><Ir x={-12} y={-32} w={24} h={32} r={2} f="#1f5c99" /><I d="M -7,-32 V 0" /><Ir x={-3} y={-25} w={11} h={7} r={1} f="#fff" p={0.9} /></Go>,
  books: ({ x, y, s }) => <Go x={x} y={y} s={s}>{[['#1f5c99', 0], ['#e8584d', 3], ['#3fa66a', -2]].map(([f, d], i) => <g key={f}><Ir x={-17 + d} y={-9 * (i + 1)} w={34} h={9} r={1.500} f={f} /><I w={0.9} d={`M ${-12 + d},${-9 * (i + 1)} v 9 M ${12 + d},${-9 * (i + 1)} v 9`} /></g>)}</Go>,
  lamp: ({ x, y, s }) => <Go x={x} y={y} s={s}><path d="M -13,-38 H 13 L 20,-12 H -20 Z" fill="#ffe27a" opacity="0.6" /><I w={3.600} d="M 0,-38 V -3" /><I f="#3b4290" d="M -11,0 C -11,-5 11,-5 11,0 Z" /><I f="#f39a3c" d="M -7,-56 H 7 L 14,-38 H -14 Z" /></Go>,
  tree: ({ x, y, s }) => <Go x={x} y={y} s={s}><I f="#a0694f" d="M -4,0 L -3,-26 H 3 L 4,0 Z" /><I f="#3fa66a" d="M -8,-22 C -20,-20 -22,-34 -14,-38 C -18,-50 -4,-58 3,-51 C 14,-56 22,-44 16,-37 C 22,-28 14,-20 6,-23 Q -1,-19 -8,-22 Z" /></Go>,
  pin: ({ x, y, s }) => <Go x={x} y={y} s={s}><Ie x={0} y={0} rx={9} ry={2.600} f="#ffe9a8" /><I f="#e8584d" d="M 0,0 C -4,-8 -10,-13 -10,-21 A 10 10 0 0 1 10,-21 C 10,-13 4,-8 0,0 Z" /><Ic x={0} y={-21} r={4} f="#fff" /></Go>,
};
const SPEAK = { smile: 6, w: 12, brow: 3, blush: 0.8 };
function Demo({ thing, x, y = 89, s, near, hill, plus }) {
  const T = THINGS[thing];
  return {
    loop: 3, still: 0.24,
    art: (u) => {
      const b = Math.max(0, wave(u, 2)) * 1.600;
      const up = hill ? 184 : near ? 212 : 214;
      return (
        <>
          <Ground x={48} y={92} rx={44} />
          {hill && <I f="#b8d98a" d="M 44,91 C 56,62 72,50 84,50 C 92,50 97,56 100,62 V 91 Z" />}
          {near && <rect x={x - 22} y="24" width="44" height="67" rx="8" fill="#ffd769" opacity={0.75 + 0.2 * swell(u)} />}
          {!near && <path d={hill ? `M 38,64 L ${x - 6},${y - 8}` : `M 40,72 L ${x - 12},${84}`} fill="none" stroke="#5a6fa8" strokeWidth="2.200" strokeLinecap="round" strokeDasharray="0.1 5.200" strokeDashoffset={-u * 20.800} />}
          <T x={x} y={y - b} s={s} />
          {plus}
          <Fig look={WHO.me} bust s={0.215} at={[19, 90]} turn={0.45} mood={SPEAK} talk={talkAt(u)} tilt={2 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [92 + 3 * wave(u, 2), up], bend: 1, hand: 'point', r: hill ? -124 : -98}} />
          <Say x={27} y={44} s={0.92} u={u} />
        </>
      );
    },
  };
}

export default {
  'pronoun-i': Who({ people: [['me', 44]], on: ['me'], s: 0.29 }),
  'pronoun-you': Who({ people: [['me', 23], ['friend', 72]], on: ['friend'], point: true }),
  'pronoun-he': Who({ people: [['me', 23], ['he', 72]], on: ['he'] }),
  'pronoun-she': Who({ people: [['me', 23], ['she', 72]], on: ['she'] }),
  'pronoun-it': { loop: 3, still: 0.24, art: (u) => <><Ground x={48} y={92} rx={44} /><Card from={70} to={76} top={54} pad={20} u={u} /><Puppy x={74} s={1.080} u={u} /><Fig look={WHO.me} bust s={0.215} at={[23, 90]} turn={0.35} mood={SPEAK} talk={talkAt(u)} tilt={2 * wave(u)} blink={blinkAt(u, 0.7)} /><Say x={31} y={44} s={0.92} u={u} /></> },
  'pronoun-we': Who({ people: [['me', 27], ['pal', 68]], on: ['me', 'pal'] }),
  'pronoun-you-plural': Who({ people: [['me', 15], ['friend', 50], ['pal', 80]], on: ['friend', 'pal'], s: 0.17, point: true }),
  'pronoun-they': Who({ people: [['he', 17], ['she', 48], ['pal2', 79]], on: ['he', 'she', 'pal2'], s: 0.17 }),
  'pronoun-you-polite': Who({ people: [['me', 23], ['polite', 72]], on: ['polite'], point: true }),
  'pronoun-me': Who({ people: [['me', 24], ['friend', 73]], on: ['me'], toss: [73, 24] }),
  'pronoun-you-object': Who({ people: [['me', 23], ['friend', 72]], on: ['friend'], toss: [23, 72] }),
  'pronoun-him': Who({ people: [['me', 23], ['he', 72]], on: ['he'], toss: [23, 72] }),
  'pronoun-her': Who({ people: [['me', 23], ['she', 72]], on: ['she'], toss: [23, 72] }),
  'pronoun-us': Who({ people: [['me', 17], ['pal', 44], ['friend', 80]], on: ['me', 'pal'], toss: [80, 30], s: 0.165 }),
  'pronoun-them': Who({ people: [['me', 15], ['he', 50], ['she', 79]], on: ['he', 'she'], toss: [15, 64], s: 0.165 }),
  'possessive-my': Who({ people: [['me', 34]], on: ['me'], bag: 74, s: 0.27 }),
  'possessive-your': Who({ people: [['me', 17], ['friend', 54]], on: ['friend'], bag: 83, s: 0.19, point: true }),
  'possessive-his': Who({ people: [['me', 17], ['he', 55]], on: ['he'], bag: 84, s: 0.19 }),
  'possessive-her': Who({ people: [['me', 17], ['she', 55]], on: ['she'], bag: 84, s: 0.19 }),
  'possessive-its': { loop: 3, still: 0.24, art: (u) => <><Ground x={48} y={92} rx={44} /><Card from={52} to={58} top={58} pad={17} u={u} /><Puppy x={56} s={0.95} u={u} /><Go x={84} y={90}><I f="#4a90e2" d="M -10,-8 H 10 L 7.500,0 H -7.500 Z" /><I f="#f6efe2" d="M -8,-8 L -6,-11 H 6 L 8,-8 Z" /></Go><Fig look={WHO.me} bust s={0.19} at={[16, 90]} turn={0.35} mood={SPEAK} talk={talkAt(u)} blink={blinkAt(u, 0.7)} /><Say x={24} y={50} s={0.82} u={u} /></> },
  'possessive-our': Who({ people: [['me', 19], ['pal', 52]], on: ['me', 'pal'], bag: 82, s: 0.18 }),
  'possessive-your-plural': Who({ people: [['me', 12], ['friend', 40], ['pal', 65]], on: ['friend', 'pal'], bag: 87, s: 0.145, point: true }),
  'possessive-their': Who({ people: [['he', 13], ['she', 39], ['pal2', 64]], on: ['he', 'she', 'pal2'], bag: 87, s: 0.145 }),
  'possessive-your-polite': Who({ people: [['me', 17], ['polite', 54]], on: ['polite'], bag: 83, s: 0.19, point: true }),
  whose: { loop: 3, still: 0.25, art: (u) => <><Ground x={48} y={92} rx={44} /><Mark x={48} y={34 - 3 * swell(u * 2)} s={1.700} f="#e09a1c" /><Bag x={48} u={u} /><Fig look={WHO.pal} bust s={0.18} at={[17, 90]} turn={0.4} mood={{ smile: 0, w: 9, brow: 2, browR: 5, look: 1, blush: 0.6 }} tilt={5 * wave(u)} armR={{ to: [72, 240], bend: 1, hand: 'open', r: -120 }} blink={blinkAt(u, 0.6)} /><Fig look={WHO.she} bust s={0.18} at={[79, 90]} turn={-0.4} mood={{ smile: 0, w: 9, brow: 5, browR: -2, look: -1, blush: 0.6 }} tilt={-5 * wave(u)} armL={{ to: [-72, 240], bend: -1, hand: 'open', r: 120 }} blink={blinkAt(u, 0.4)} /></> },
  'demo-this-book': Demo({ thing: 'book', x: 71, s: 1.500, near: true }),
  'demo-this-lamp': Demo({ thing: 'lamp', x: 71, s: 1, near: true }),
  'demo-this-tree': Demo({ thing: 'tree', x: 71, s: 1.050, near: true }),
  'demo-these-books': Demo({ thing: 'books', x: 71, s: 1.120, near: true }),
  'demo-here': Demo({ thing: 'pin', x: 71, s: 1.500, near: true }),
  'demo-that-book': Demo({ thing: 'book', x: 84, y: 89, s: 0.560 }),
  'demo-that-lamp': Demo({ thing: 'lamp', x: 84, y: 89, s: 0.480 }),
  'demo-that-tree': Demo({ thing: 'tree', x: 84, y: 89, s: 0.500 }),
  'demo-those-books': Demo({ thing: 'books', x: 82, y: 89, s: 0.600 }),
  'demo-there': Demo({ thing: 'pin', x: 85, y: 89, s: 0.700 }),
  'demo-far-book': Demo({ thing: 'book', x: 82, y: 51, s: 0.480, hill: true }),
  'demo-over-there': Demo({ thing: 'pin', x: 82, y: 51, s: 0.620, hill: true }),
};
