import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, clamp, ease, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span, spot } from './moves.js';
import verbs3 from './verbs3.jsx';
import { Table } from './verbs1.jsx';

// Opposites are drawn as pairs with the same things in them, so each explains the other.
const Elephant = ({ x, y, s = 1, u = 0 }) => (
  <Go x={x} y={y} s={s}>
    <I w={2} d={`M 27,-32 Q 34,-28 ${32 + 2 * wave(u)},-18`} /><I f="#9fb0cc" w={1.300} d="M -14,-46 C 4,-54 28,-50 29,-28 L 29,0 H 17 V -12 H 4 V 0 H -8 V -16 C -14,-20 -18,-36 -14,-46 Z" />
    <I f="#9fb0cc" w={1.300} d={`M -32,-38 C -34,-56 -6,-60 -2,-42 C 0,-28 -8,-20 -18,-20 C -20,-12 ${-22 + 2 * wave(u)},-6 ${-28 + 3 * wave(u)},-5 C ${-34 + 3 * wave(u)},-4 ${-36 + 3 * wave(u)},-9 ${-32 + 3 * wave(u)},-10 C -28,-12 -30,-24 -32,-38 Z`} />
    <I f="#c6b3d9" w={1.300} d={`M -10,-50 C ${2 + 2 * wave(u)},-58 10,-46 6,-34 C 3,-26 -8,-28 -10,-36 Z`} /><Ic x={-23} y={-40} r={1.500} f={INK} /><I f="#fff" d="M -22,-24 Q -18,-18 -13,-20 L -15,-25 Z" />
  </Go>
);
const Mouse = ({ x, y, s = 1, u = 0 }) => (
  <Go x={x} y={y} s={s}><I w={1.600} c="#e58a9b" d={`M 11,-4 Q 18,-2 ${19 + wave(u, 2)},-10`} /><I f="#d5d9e4" d="M -14,-5 C -10,-15 6,-17 12,-6 C 14,-1 11,0 8,0 H -9 C -13,0 -15,-3 -14,-5 Z" /><Ic x={-3} y={-14} r={4.300} f="#f5b8c4" /><Ic x={-8.500} y={-13} r={3.600} f="#f5b8c4" /><Ic x={-9} y={-6.500} r={1} f={INK} /><Ic x={-14.300} y={-4.500} r={1.200} f="#e58a9b" w={0.700} /></Go>
);
const Tome = ({ x, y, w, h, f }) => <g><Ir x={x} y={y - h} w={w} h={h} r={1.500} f={f} /><Ir x={x + 3} y={y - h + 3} w={w - 1} h={h - 6} r={0.500} f="#fff" p={0.900} />{Array.from({ length: Math.max(0, Math.floor((h - 8) / 3.500)) }, (_, i) => <path key={i} d={`M ${x + 5},${y - h + 6.500 + i * 3.500} H ${x + w + 1}`} stroke="#b9c3d8" strokeWidth="0.900" />)}<I d={`M ${x + w},${y - h} H ${x + 4} Q ${x},${y - h} ${x},${y - h / 2} Q ${x},${y} ${x + 4},${y} H ${x + w}`} w={1.300} /></g>;
const Hill = <I f="#a9cf8a" d="M -2,84 Q 48,76 98,84 V 98 H -2 Z" />;
const Balloon = ({ x, y, s = 1 }) => <Go x={x} y={y} s={s}><I w={1} d="M -7,8 L -4,18 M 7,8 L 4,18" /><I f="#e8584d" d="M 0,-22 C 18,-22 18,-2 7,9 H -7 C -18,-2 -18,-22 0,-22 Z" /><path d="M 0,-21.300 C 8,-20 8,-2 3.500,8.400 H -3.500 C -8,-2 -8,-20 0,-21.300 Z" fill="#ffd23f" stroke={INK} strokeWidth="0.900" /><Ir x={-5} y={18} w={10} h={7} r={1.500} f="#a0694f" /></Go>;
const Arr = ({ d, f = '#3fa66a' }) => <path d={d} fill="none" stroke={f} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;

export default {
  big: { loop: 3, still: 0.250, art: (u) => <><Ground x={42} y={90} rx={38} /><Elephant x={42} y={89} s={1.300} u={u} /><Mouse x={84} y={90} s={0.480} u={u} /></> },
  small: { loop: 2, still: 0.250, art: (u) => <>
    <g opacity="0.550"><I f="#9fb0cc" w={1.300} d="M -4,-2 H 44 V 60 C 44,66 46,82 48,88 H 4 C 8,76 6,60 -4,56 Z" /><path d="M 12,87 q 3,-5 6,0 M 23,87 q 3,-5 6,0 M 34,87 q 3,-5 6,0" stroke={INK} strokeWidth="1.100" fill="#e6ebf5" /></g><Ground x={50} y={90} rx={42} /><Mouse x={72} y={89.500 - 1.500 * Math.max(0, wave(u, 2))} s={0.920} u={u} />
    <Arr d={`M 72,${50 + 2 * wave(u)} v 14 m -5,-5 l 5,5 l 5,-5`} /></> },
  heavy: {
    loop: 2.200, still: 0.300,
    art: (u) => {
      const s2 = 0.700 * wave(u, 10);
      return (
        <>
          <Ground x={48} rx={40} />
          <Go x={66 + s2} y={90}><I w={5} d="M -8,-26 C -8,-40 8,-40 8,-26" /><I w={2.400} c="#5a6480" d="M -8,-26 C -8,-40 8,-40 8,-26" /><I f="#5a6480" w={1.300} d="M -15,-28 H 15 L 22,0 H -22 Z" /><path d="M -10,-7 V -19 M -3.500,-19 L -10,-12.500 L -3.500,-7 M 10,-17 C 5,-21 1,-17 1,-13 C 1,-8 6,-5.500 10,-8.500 V -12.500 H 6.500" stroke="#fff" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Go>
          <Fig look={CAST.leo} s={0.205} at={[31, 91]} turn={0.7} drop={20} lean={-14} mood={{ smile: -4, w: 12, open: 6, lidL: 0, lidR: 0, brow: -2, worry: -5, blush: 1.330 }} tilt={-8 + 2 * wave(u, 2)} legL={{ to: [-14, 393], bend: 1 }} legR={{ to: [34, 393], bend: 1 }} armL={{ to: [128 + s2 * 4, 244], len: 1.150, bend: -1, hand: 'fist' }} armR={{ to: [132 + s2 * 4, 240], len: 1.150, bend: -1, back: true, hand: 'fist' }} />
          {[[16, 26, 0], [46, 18, 0.5]].map(([x, y, d], i) => { const v = (u * 2 + d) % 1; return <I key={i} f="#7dc4f5" w={0.8} o={Math.sin(v * Math.PI)} d={`M ${x + (i ? 6 : -6) * v},${y - 4 * v} q 2.600,3.600 0,5.200 q -2.600,-1.600 0,-5.200 Z`} />; })}
        </>
      );
    },
  },
  light: {
    loop: 3.400, still: 0.250,
    art: (u) => (
      <>
        <Fig look={CAST.zoe} bust s={0.300} at={[40, 97]} mood={{ smile: 8, w: 13, open: 4, brow: 5, look: 1, pitch: -4, blush: 1 }} tilt={-3 + 2 * wave(u)} blink={blinkAt(u, 0.6)} armR={{ to: [92, 206], bend: 1, hand: 'flat', r: -110 }} />
        <Go x={74 + 5 * wave(u)} y={50 - 9 * swell(u)} r={18 * wave(u, 1, 0.200)}><I f="#a9d8fb" w={1.200} d="M -2,16 C -16,4 -12,-22 8,-30 C 18,-14 14,8 -2,16 Z" /><I w={1.200} d="M 8,-30 C 4,-10 0,4 -7,26 M 2,-8 L 10,-12 M 0,2 L 9,-2 M 3,-6 L -6,-10 M 0,4 L -8,0" /></Go>
        <path d={`M ${56 + 3 * wave(u)},22 q 5,-5 10,-2 M ${84 + 3 * wave(u)},74 q 5,-3 8,1`} stroke="#6d7fae" strokeWidth="1.800" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  weak: {
    loop: 2.400, still: 0.300,
    art: (u) => {
      const k = Math.max(0, wave(u, 2)) * 2.500;
      return (
        <>
          <Ground x={48} rx={40} />
          <Fig look={{ ...CAST.kim, bottoms: 'trousers', neck: 'crew', topColor: '#8fb4e8', hair: 'thinning', glasses: true, hairColor: '#6b3f26' }} s={0.205} at={[48, 88]} drop={34} lean={0} mood={{ smile: -4, w: 12, open: 4, lidL: 0.6, lidR: 0.6, brow: 0, worry: 7, blush: 1.330 }} tilt={5 * wave(u)} legL={{ to: [-34, 393], bend: -1 }} legR={{ to: [34, 393], bend: 1 }} armL={{ to: [-54, 366 - k * 3], len: 1.200, bend: -1, hand: 'fist' }} armR={{ to: [54, 366 - k * 3], len: 1.200, bend: 1, hand: 'fist' }} />
          <g transform={`translate(0 ${-k}) rotate(${1.500 * wave(u, 8)} 48 82)`}><I w={3.600} d="M 10,82 H 86" /><I w={1.600} c="#b9bcc9" d="M 10,82 H 86" />{[[10, 6], [86, 6]].map(([x, h]) => <Ir key={x} x={x - 3} y={82 - h} w={6} h={h * 2} r={1.500} f="#e8584d" />)}</g>
          {[[22, 34], [74, 34]].map(([x, y], i) => { const v = (u * 2 + i / 2) % 1; return <I key={i} f="#7dc4f5" w={0.8} o={Math.sin(v * Math.PI)} d={`M ${x + (i ? 5 : -5) * v},${y - 5 * v} q 2.600,3.600 0,5.200 q -2.600,-1.600 0,-5.200 Z`} />; })}
        </>
      );
    },
  },
  thin: { loop: 0, still: 0, art: () => <><Ground x={46} y={88} rx={34} /><Tome x={14} y={87} w={62} h={9} f="#e8584d" /><Arr d="M 45,58 v 12 m -4.500,-4.500 l 4.500,4.500 l 4.500,-4.500" /></> },
  thick: { loop: 0, still: 0, art: () => <><Ground x={46} y={88} rx={34} /><Tome x={12} y={87} w={62} h={50} f="#1f5c99" /><Arr d="M 86,40 V 84 m -4.500,-4.500 l 4.500,4.500 l 4.500,-4.500 M 81.500,44.500 l 4.500,-4.500 l 4.500,4.500" f="#e8584d" /></> },
  high: { loop: 4, still: 0.200, art: (u) => <>{Hill}<I f="#a0694f" d="M 17,82 V 74 H 20 V 82 Z" /><I f="#3fa66a" d="M 18.500,60 C 26,60 28,75 18.500,76 C 9,75 11,60 18.500,60 Z" /><I f="#fff" d="M 4,42 C 4,36 12,36 14,39 C 17,34 26,37 25,42 C 31,42 30,49 25,49 H 6 C 0,49 0,43 4,42 Z" o={0.950} /><Balloon x={56 + 1.500 * wave(u)} y={26 + 1.500 * wave(u, 2)} s={0.950} /><path d="M 82,80 V 14 M 76.500,19.500 L 82,14 L 87.500,19.500" stroke="#3fa66a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></> },
  low: { loop: 4, still: 0.200, art: (u) => <>{Hill}<I f="#a0694f" d="M 17,82 V 74 H 20 V 82 Z" /><I f="#3fa66a" d="M 18.500,60 C 26,60 28,75 18.500,76 C 9,75 11,60 18.500,60 Z" /><I f="#fff" d="M 4,20 C 4,14 12,14 14,17 C 17,12 26,15 25,20 C 31,20 30,27 25,27 H 6 C 0,27 0,21 4,20 Z" o={0.950} /><Balloon x={52 + 1.500 * wave(u)} y={55 + 0.800 * wave(u, 2)} s={0.950} /><path d="M 82,66 V 80 M 76.500,75 L 82,80.500 L 87.500,75" stroke="#e8584d" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></> },
  easy: {
    loop: 2.800, still: 0.500,
    art: (u) => { const p = span(u, 0.100, 0.200, 0.900, 0.980); return (
      <>
        <Fig look={CAST.max} bust s={0.300} at={[34, 97]} mood={{ smile: 9, w: 15, open: 4, brow: 4, blush: 1 }} tilt={4 * wave(u)} blink={blinkAt(u, 0.700)} />
        <Ir x={50} y={8} w={42} h={32} r={3} f="#fff" /><path d="M 57,19 l 3,-2.500 v 11 M 65,22.500 h 7 M 68.500,19 v 7 M 77,19 l 3,-2.500 v 11" stroke="#1f5c99" strokeWidth="2.600" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Go x={80} y={52} s={0.600 + 0.400 * p} o={p || 0.001}><Ic x={0} y={0} r={11} f="#3fa66a" /><path d="M -5,0.500 L -1.500,4 L 5.500,-4" fill="none" stroke="#fff" strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" /></Go>
      </>
    ); },
  },
  difficult: {
    loop: 2.800, still: 0.250,
    art: (u) => (
      <>
        <Fig look={CAST.max} bust s={0.300} at={[30, 97]} mood={{ smile: -5, w: 11, brow: 0, browR: 5, worry: 5, look: 1.200, blush: 0.400 }} tilt={-8 + 3 * wave(u)} blink={blinkAt(u, 0.700)} armL={{ to: [-44, 96], len: 1.050, bend: -1, hand: 'flat', r: 200 }} />
        <Ir x={50} y={5} w={43} h={48} r={3} f="#fff" /><path d="M 55,21 l 2.500,3 l 3.500,-11 h 13 M 66,17 l 5,6 M 71,17 l -5,6 M 78,20 h 5 M 80.500,17.500 v 5 M 57,33 l 6,9 M 63,33 l -6,9 M 66,31 q 3,-3 3,0 q 0,2 -3,3.500 h 3.500 M 74,36 h 6 M 74,40 h 6 M 84,34 q 5,-2 4,3 q -1,3 -3,3 M 85,43.500 v 0.300" stroke="#262b63" strokeWidth="1.700" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Mark x={74} y={68 - 2 * swell(u)} s={0.850} f="#e8584d" />
      </>
    ),
  },
  poor: {
    loop: 3, still: 0.200,
    art: (u) => (
      <>
        <Ground x={48} rx={26} /><Fig look={{ ...CAST.ben, topColor: '#a08d78', bottomColor: '#6d6354', shoeColor: '#4a3a30' }} s={0.215} at={[48, 91]} mood={{ smile: -4, w: 11, brow: 2, worry: 7, blush: 0.300 }} tilt={-4 + 2 * wave(u)} blink={blinkAt(u, 0.600)} armL={{ to: [-60, 300], bend: -1, hand: 'fist' }} armR={{ to: [60, 300], bend: 1, hand: 'fist' }} />
        {[-1, 1].map((k) => <I key={k} f="#fff" d={`M ${48 + k * 7.500},68 L ${48 + k * (17 + 0.800 * wave(u))},71 Q ${48 + k * 19},77 ${48 + k * 15},79 L ${48 + k * 8},73 Z`} />)}
      </>
    ),
  },
  rich: {
    loop: 2.600, still: 0.300,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.pop, neck: 'collar', topColor: '#262b63', tie: '#ffd23f', wrinkles: 'none' }} bust s={0.300} at={[48, 84]} mood={{ smile: 9, w: 15, open: 5, brow: 4, blush: 1.100 }} tilt={4 * wave(u)} blink={blinkAt(u, 0.600)} />
        {[[14, 3], [27, 4], [40, 3], [54, 4], [68, 5], [81, 3]].map(([x, n], c) => Array.from({ length: n }, (_, i) => <g key={`${c}${i}`}><I f="#ffc62e" d={`M ${x - 7},${91 - i * 4.500} v -4 a 7,2.600 0 0 1 14,0 v 4 a 7,2.600 0 0 1 -14,0 Z`} /><Ie x={x} y={87 - i * 4.500} rx={7} ry={2.600} f="#ffe07a" w={0.900} /></g>))}
        {[[16, 0], [80, 0.400], [66, 0.750]].map(([x, d], i) => { const v = (u + d) % 1; return <Star key={i} x={x} y={36 - i * 8} r={4.500 * Math.sin(v * Math.PI) + 0.100} />; })}
      </>
    ),
  },
  'to-use': {
    loop: 2, still: 0.300,
    art: (u) => {
      const t = 22 * wave(u);
      return (
        <>
          <Ir x={8} y={70} w={80} h={20} r={2} f="#e2b98a" /><path d="M 16,77 q 14,4 28,0 M 56,84 q 12,-4 24,0" stroke="#b97f45" strokeWidth="1.500" fill="none" strokeLinecap="round" />
          <Go x={48} y={66}><I w={3} d="M 0,-4 V 6" /><I f="#b9bcc9" d="M -7,-5 C -7,-9 7,-9 7,-5 Z" /></Go>
          <I w={4.400} d="M 48,57 V 38" /><I w={2.200} c="#d5d9e4" d="M 48,57 V 38" /><Ir x={42} y={8} w={12} h={30} r={4.500} f="#e8584d" /><path d={`M ${46 + t * 0.060},12 v 22 M ${50 + t * 0.060},12 v 22`} stroke="#fff" strokeWidth="1.500" strokeLinecap="round" opacity="0.800" />
          <Go x={48} y={24} r={t * 0.350}><I f="#c98f64" d="M 9,-9 C 2,-13 -8,-11 -9,-7 C -10,-4 -8,-2.500 -5,-2.500 C -9,-2 -9.500,2 -6,3 C -9,4 -8,8 -5,8 C -6,11 -2,12 1,11.500 L 14,11 L 30,16 L 34,-4 L 18,-8 Z" /><I w={0.900} d="M -5,-2.500 H 3 M -6,3 H 3 M -5,8 H 3" /><I f="#4a90e2" d="M 27,-10 L 52,-6 L 46,24 L 23,17 Z" /></Go>
          <path d={`M 32,${50} a 17,6 0 0 0 30,2 m 1,-5 l -0.500,5.500 l -5.500,-0.500`} stroke="#3fa66a" strokeWidth="2.400" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    },
  },
  swimming: verbs3['to-swim'],
};
