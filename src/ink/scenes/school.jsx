import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Note, Speed, Star, clamp, ease, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, running, span, spot, walking } from './moves.js';
import { Book, Mug, Table } from './verbs1.jsx';

const suit = (look, f = '#2f3550', tie = '#e8584d') => ({ ...look, neck: 'collar', top: 'plain', topColor: f, collarColor: '#ffffff', tie, bottomColor: f });
const Cap = <g><path d="M -34,66 L -34,48 C -20,38 24,38 40,48 L 40,66 C 20,54 -14,54 -34,66 Z" fill="#262b63" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M 3,18 L 62,38 L 3,58 L -56,38 Z" fill="#3b4290" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M 3,38 L 48,46 V 70" fill="none" stroke="#ffd23f" strokeWidth="4.500" strokeLinecap="round" /><circle cx="48" cy="74" r="5" fill="#ffd23f" stroke={INK} strokeWidth="2" /></g>;
// someone seen from behind: shoulders and hair
const Back = ({ x, y, look, s = 1, hand, u = 0 }) => <Go x={x} y={y} s={s}>{hand && <><I w={5} d={`M 8,4 L ${12 + wave(u, 2)},-15`} /><I w={2.900} c={look.topColor} d={`M 8,4 L ${12 + wave(u, 2)},-13`} /><Ic x={12.200 + wave(u, 2)} y={-17} r={2.900} f={look.skinColor} /></>}<I f={look.topColor} d="M -11,16 C -11,-1 11,-1 11,16 Z" /><Ir x={-2.500} y={-4} w={5} h={6} r={1} f={look.skinColor} /><Ic x={0} y={-9} r={8} f={look.hairColor} /></Go>;
const Board = ({ x, y, w, h, f = '#2f8a5b', frame = '#a0694f', children }) => <g><Ir x={x} y={y} w={w} h={h} r={2} f={frame} /><Ir x={x + 3} y={y + 3} w={w - 6} h={h - 6} r={1} f={f} p={0.9} />{children}</g>;

export default {
  cycling: {
    loop: 1.200, still: 0.080,
    art: (u) => {
      const a = u * 6.283, c = [47, 74];
      const at = [43, 83], s = 0.185;
      const g = (x, y) => [(x - at[0]) / s, 408 + (y - at[1]) / s];
      const ped = (d) => [c[0] + 6.500 * Math.cos(a + d), c[1] + 6.500 * Math.sin(a + d)];
      const p1 = ped(0), p2 = ped(Math.PI);
      const wheel = (x) => <Go x={x} y={74} r={u * 360}><circle r="15" fill="none" stroke={INK} strokeWidth="3.800" /><circle r="15" fill="none" stroke="#5a6480" strokeWidth="1.500" /><I w={0.700} d="M -13,0 H 13 M 0,-13 V 13 M -9,-9 L 9,9 M 9,-9 L -9,9" /><Ic x={0} y={0} r={2} f="#d5d9e4" /></Go>;
      const frame = 'M 22,74 L 37,53 L 47,74 Z M 37,53 L 64,52 L 47,74 M 22,74 L 37,53 M 74,74 L 62,45 L 70,43';
      return (
        <g transform="translate(3.400 7.200) scale(0.920)">
          <Ground x={48} y={91} rx={42} />{wheel(22)}{wheel(74)}
          <I w={2.400} d={`M ${c[0]},${c[1]} L ${p2[0]},${p2[1]}`} />
          <I w={4.600} d={frame} /><I w={2.400} c="#3fa66a" d={frame} /><I w={4} d="M 31,51 H 43" />
          <Fig look={{ ...CAST.eva, hair: 'layered', wear: <g><path d="M -48,70 C -46,22 50,22 52,68 C 30,56 -20,56 -48,70 Z" fill="#e8584d" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M -20,40 L -26,58 M 4,34 V 55 M 28,40 L 32,58" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g> }} s={s} at={at} drop={-62} dx={-30} turn={0.85} lean={20} tilt={-14} mood={{ smile: 7, w: 13, open: 5, brow: 2, blush: 1 }}
            legR={{ to: g(p2[0], p2[1] - 3), bend: 1 }} legL={{ to: g(p1[0], p1[1] - 3), bend: 1 }} armL={{ to: g(67, 42), len: 1.080, bend: -1, hand: 'fist' }} armR={{ to: g(69, 41), len: 1.080, bend: -1, back: true, hand: 'fist' }} />
          <I w={2.400} d={`M ${c[0]},${c[1]} L ${p1[0]},${p1[1]}`} /><Ic x={c[0]} y={c[1]} r={2.600} f="#d5d9e4" />
          <Speed d={`M ${3 + 2 * wave(u, 2)},36 h 12 M ${1 + 2 * wave(u, 2, 0.3)},48 h 9`} />
        </g>
      );
    },
  },
  dancing: {
    loop: 2, still: 0.120,
    art: (u) => {
      const a = wave(u), b = Math.abs(wave(u, 1, 0.25));
      return (
        <>
          <Ground x={48} rx={38} />
          <Fig look={{ ...suit(CAST.raj, '#ffffff', undefined), topColor: '#262b63', tie: undefined, collarColor: '#262b63' }} s={0.205} at={[31, 91]} turn={0.35} dx={6 * a} lean={5 * a} drop={6 * b} mood={{ smile: 8, w: 14, brow: 3, blush: 1 }} armR={{ to: [84, 178], bend: 1, hand: 'fist', r: -130 }} armL={{ to: [-74, 250], bend: -1, hand: 'open' }} legL={{ to: [-30, 393 - 12 * Math.max(0, a)] }} legR={{ to: [26, 393 - 12 * Math.max(0, -a)] }} />
          <Fig look={{ ...CAST.ana, topColor: '#e8584d', bottoms: 'skirt', bottomColor: '#e8584d', shoeColor: '#262b63' }} s={0.205} at={[66, 91]} turn={-0.35} dx={6 * a} lean={5 * a} drop={6 * (1 - b)} sway={8 * a} mood={{ smile: 9, w: 15, open: 7, lidL: 0, lidR: 0, arc: 1, brow: 4, blush: 1.200 }} armL={{ to: [-84, 178], bend: -1, hand: 'fist', r: 130 }} armR={{ to: [76, 150 + 14 * a], bend: 1, hand: 'open' }} legL={{ to: [-24, 393 - 12 * Math.max(0, -a)] }} legR={{ to: [32, 393 - 12 * Math.max(0, a)] }} />
          <Note x={10 + a} y={24 - 3 * b} s={1.050} /><Note x={84 - a} y={16 + 3 * b} s={1.050} f="#1f9a90" />
        </>
      );
    },
  },
  skiing: {
    loop: 1.800, still: 0.200,
    art: (u) => {
      const k = swell(u);
      return (
        <>
          <I f="#ffffff" w={1.200} d="M -2,42 C 24,52 60,74 98,88 V 98 H -2 Z" /><path d="M 60,90 L 96,96 M 6,70 L 34,82 M 10,86 L 26,92" stroke="#b9d3ee" strokeWidth="2.200" strokeLinecap="round" />
          <Go x={82} y={62}><I f="#a0694f" d="M -1.800,8 H 1.800 V 14 H -1.800 Z" /><I f="#3fa66a" d="M 0,-18 L 8,-6 H 5 L 11,4 H 7 L 12,10 H -12 L -7,4 H -11 L -5,-6 H -8 Z" /></Go>
          <g transform={`translate(${2 * wave(u)} ${1.200 * wave(u)}) rotate(24 44 70)`}>
            <Fig look={{ ...CAST.leo, topColor: '#e8584d', bottomColor: '#262b63', shoeColor: '#5a6480', wear: <g><path d="M -48,74 C -50,14 54,14 52,72 C 30,62 -24,62 -48,74 Z" fill="#4a90e2" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><circle cx="2" cy="24" r="10" fill="#fff" stroke={INK} strokeWidth="3" /></g> }} s={0.19} at={[42, 72]} turn={0.85} drop={16 + 6 * k} lean={14} mood={{ smile: 7, w: 13, open: 6, brow: 2, blush: 1.200 }} legL={{ to: [4, 393], bend: 1 }} legR={{ to: [18, 393], bend: 1 }} armL={{ to: [54, 262], bend: -1, hand: 'fist' }} armR={{ to: [66, 256], bend: -1, back: true, hand: 'fist' }} />
            <I w={1.800} d="M 54,44 L 34,72" /><I w={3.800} d="M 18,73 H 64 Q 69,73 71,69" /><I w={1.700} c="#ffd23f" d="M 18,73 H 64 Q 69,73 71,69" />
          </g>
          {[0, 1, 2, 3].map((i) => { const v = (u * 2 + i / 4) % 1; return <circle key={i} cx={24 - 16 * v} cy={62 - 10 * Math.sin(v * 3) + i * 2} r={2.600 * (1 - v) + 0.500} fill="#fff" stroke="#b9d3ee" strokeWidth="0.700" />; })}
        </>
      );
    },
  },
  hiking: {
    loop: 1.200, still: 0.080,
    art: (u) => {
      const w = walking(u);
      return (
        <>
          <I f="#8fb4d8" d="M 50,72 L 74,24 L 100,74 Z" /><I f="#fff" d="M 74,24 L 66.500,39 L 71,37 L 75,42 L 79,37 L 82.500,40 Z" /><I f="#7fc6a4" d="M -2,84 C 20,68 60,62 98,66 V 98 H -2 Z" />
          <Ic x={88} y={13} r={6} f="#ffd23f" />
          <Fig look={{ ...CAST.ben, topColor: '#f39a3c', shoeColor: '#6b3a2e' }} s={0.205} at={[38, 87]} turn={0.8} {...w} lean={8} mood={{ smile: 6, w: 12, brow: 2, blush: 1 }} armL={{ to: [66 - 14 * Math.cos(u * 6.283), 262], bend: -1, hand: 'fist' }}
            under={<><Ir x={16} y={42} w={16} h={24} r={4} f="#1f9a90" /><Ir x={15} y={52} w={9} h={11} r={2} f="#167a72" /><Ir x={18} y={36.500} w={14} h={6} r={3} f="#e8584d" /></>} />
          <I w={2.600} c="#6b3a2e" d={`M ${52 - 2.800 * Math.cos(u * 6.283)},56 L ${57 - 4 * Math.cos(u * 6.283)},86`} />
        </>
      );
    },
  },
  lesson: {
    loop: 3.600, still: 0.200,
    art: (u) => (
      <>
        <Board x={30} y={6} w={60} h={40}><path d="M 44,20 l 3.500,-3 v 12 M 56,18 v 9 M 51.500,22.500 h 9 M 65,18.500 c 1,-3 7,-3 7,1 c 0,3 -5,5 -7,8.500 h 7.500 M 77,20.500 h 6 M 77,25.500 h 6" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="none" /></Board>
        <Fig look={CAST.kim} s={0.185} at={[21, 88]} turn={0.4} mood={{ smile: 7, w: 13, brow: 3, blush: 0.8 }} talk={Math.abs(wave(u, 4)) * 0.8} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [92, 186 + 5 * wave(u, 2)], bend: 1, hand: 'point', r: -118 }} />
        <Back x={47} y={82} look={CAST.sam} s={1.050} /><Back x={74} y={82} look={CAST.max} s={1.050} hand u={u} />
      </>
    ),
  },
  lecture: {
    loop: 3.600, still: 0.200,
    art: (u) => (
      <>
        <Board x={4} y={6} w={50} h={40} f="#ffffff" frame="#8a94ab"><I w={1.800} c="#1f5c99" d="M 11,36 L 20,26 L 28,30 L 42,15" /><I w={1.200} d="M 10,12 V 38 H 48" /></Board>
        <Fig look={suit(CAST.pop, '#5a6480', '#b83d36')} bust s={0.24} at={[70, 72]} turn={-0.3} mood={{ smile: 5, w: 11, brow: 4, blush: 0.7 }} talk={Math.abs(wave(u, 4)) * 0.9} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} armL={{ to: [-84, 200 + 6 * wave(u, 2)], bend: -1, hand: 'point', r: 118 }} />
        <I f="#c98d55" d="M 52,68 H 92 L 88,96 H 56 Z" /><Ir x={49} y={64} w={46} h={6} r={1.500} f="#e2b98a" /><I w={1.800} d="M 82,64 Q 82,56 77,55" /><Ic x={76.500} y={54.500} r={2.400} f="#3a3a46" />
        <Back x={16} y={86} look={CAST.eva} s={0.900} /><Back x={36} y={88} look={CAST.leo} s={0.900} />
      </>
    ),
  },
  'lecture-hall': {
    loop: 4, still: 0.200,
    art: (u) => (
      <>
        <Ir x={1.500} y={1.500} w={93} h={93} r={3} f="#f3e2c4" />
        <Board x={24} y={5} w={48} h={27} f="#d8eefc" frame="#3b4290">{[[34, 8], [42, 13], [50, 10], [58, 16]].map(([x, h]) => <rect key={x} x={x} y={28 - h} width="5" height={h} fill="#4a90e2" stroke={INK} strokeWidth="0.700" />)}</Board>
        <Fig look={CAST.raj} bust s={0.095} at={[14, 38]} mood={{ smile: 6, w: 13, brow: 3 }} talk={Math.abs(wave(u, 5))} tilt={4 * wave(u)} /><Ir x={6} y={34} w={16} h={12} r={1} f="#a0694f" />
        {[[52, 5, 0.560, '#e8584d'], [70, 4, 0.720, '#d94b41'], [90, 3, 0.920, '#c63f36']].map(([y, n, s, f], r) => <g key={y}>{Array.from({ length: n }, (_, i) => { const l = [CAST.leo, CAST.eva, CAST.sam, CAST.max, CAST.zoe, CAST.raj][(i * 2 + r) % 6]; return <Back key={i} x={48 + (i - (n - 1) / 2) * (86 / n)} y={y - 2 + 0.500 * wave(u, 1, i * 0.2)} look={l} s={s} />; })}<Ir x={3} y={y + 1} w={90} h={7 + r * 0.600} r={1.500} f={f} /></g>)}
      </>
    ),
  },
  seminar: {
    loop: 4, still: 0.150,
    art: (u) => (
      <>
        {[[24, 58, CAST.leo, 0.5, 0], [48, 52, CAST.kim, 0, 0.33], [72, 58, CAST.sam, -0.5, 0.66]].map(([x, y, l, t, d], i) => { const on = Math.floor(u * 3) === i; return <Fig key={x} look={l} bust s={0.2} at={[x, y]} turn={t} mood={{ smile: 6, w: 11, brow: on ? 4 : 1, blush: 0.8 }} talk={on ? Math.abs(wave(u, 9)) : 0} tilt={2 * wave(u, 1, d)} blink={blinkAt(u, 0.1 + d)} armR={on ? { to: [66, 216], bend: 1, hand: 'open', r: -130 } : undefined} />; })}
        <Ie x={48} y={68} rx={43} ry={16} f="#d9a066" w={1.400} /><I w={1} d="M 5.500,71 C 8,92 88,92 90.500,71" />
        <Book x={26} y={68} s={0.620} /><Go x={50} y={67} r={-6}><Ir x={-7} y={-4} w={14} h={9} r={0.800} f="#fff" /><path d="M -4,-1 h 8 M -4,2 h 5" stroke="#8a94ab" strokeWidth="1.300" strokeLinecap="round" /></Go><Mug x={70} y={69} s={0.700} f="#4a90e2" />
        <Back x={34} y={90} look={CAST.ana} s={0.950} /><Back x={62} y={90} look={CAST.max} s={0.950} />
      </>
    ),
  },
  graduation: {
    loop: 2.400, still: 0.250,
    art: (u) => {
      const j = Math.abs(wave(u));
      return (
        <>
          <Fig look={{ ...CAST.zoe, hair: 'layered', top: 'plain', neck: 'wrap', topColor: '#262b63', innerColor: '#fff', wear: Cap }} bust s={0.31} at={[42, 99 - 3 * j]} mood={{ smile: 9, w: 16, open: 9, lidL: 0, lidR: 0, arc: 1, brow: 5, blush: 1.200 }} tilt={4 * wave(u)}
            armR={{ to: [94, 152], bend: 1, hand: 'fist', r: 200, held: <Go x={73} y={66 - 3 * j} r={-28}><Ir x={-4.500} y={-15} w={9} h={28} r={3} f="#fff6df" /><path d="M -4,-1.500 H 4 V 3 H -4 Z" fill="#e8584d" /><I w={0.900} d="M -4.500,-2 H 4.500 M -4.500,3 H 4.500" /></Go> }} />
          {Array.from({ length: 12 }, (_, i) => { const v = (u + i * 0.29) % 1; return <rect key={i} x={5 + ((i * 31) % 86)} y={2 + v * 70} width="3.400" height="2.300" rx="0.500" transform={`rotate(${v * 360 + i * 50} ${7 + ((i * 31) % 86)} ${3 + v * 70})`} fill={['#e8584d', '#ffd23f', '#4a90e2', '#3fa66a'][i % 4]} opacity={Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  team: {
    loop: 2.600, still: 0.200,
    art: (u) => (
      <>
        <Star x={48} y={13 - 1.500 * swell(u)} r={8} />
        <Fig look={CAST.raj} bust s={0.25} at={[48, 92]} mood={{ smile: 8, w: 14, brow: 3, blush: 0.9 }} tilt={2 * wave(u)} blink={blinkAt(u, 0.5)} />
        <Fig look={CAST.mia} bust s={0.25} at={[23, 98]} mood={{ smile: 8, w: 14, open: 4, brow: 3, blush: 1 }} tilt={6 + 2 * wave(u)} blink={blinkAt(u, 0.7)} />
        <Fig look={CAST.sam} bust s={0.25} at={[74, 98]} mood={{ smile: 8, w: 14, open: 4, brow: 3, blush: 1 }} tilt={-6 - 2 * wave(u)} blink={blinkAt(u, 0.3)} />
      </>
    ),
  },
  meeting: {
    loop: 4, still: 0.150,
    art: (u) => {
      const a = span(u, 0.04, 0.12, 0.4, 0.5), b = span(u, 0.52, 0.6, 0.9, 0.98);
      return (
        <>
          <Go x={24} y={14} s={0.7 + 0.3 * a} o={0.2 + 0.8 * a}><Bubble x={0} y={0} w={30} h={17} tail={[-2, 16]} f="#a9d8fb"><path d="M -8,-2.500 h 16 M -8,2.500 h 9" stroke="#1f5c99" strokeWidth="2.400" strokeLinecap="round" /></Bubble></Go>
          <Go x={72} y={14} s={0.7 + 0.3 * b} o={0.2 + 0.8 * b}><Bubble x={0} y={0} w={30} h={17} tail={[2, 16]} f="#ffe59a"><path d="M -8,-2.500 h 16 M -8,2.500 h 11" stroke="#b9770e" strokeWidth="2.400" strokeLinecap="round" /></Bubble></Go>
          <Fig look={suit(CAST.kim, '#1f9a90', null)} bust s={0.21} at={[21, 76]} turn={0.45} mood={{ smile: 6, w: 11, brow: 3, blush: 0.7 }} talk={a > 0.5 ? Math.abs(wave(u, 7)) : 0} blink={blinkAt(u, 0.7)} />
          <Fig look={suit(CAST.leo, '#5a6480', '#4a90e2')} bust s={0.2} at={[48, 71]} mood={{ smile: 5, w: 11, brow: 2, look: 2 * (b - a), blush: 0.7 }} blink={blinkAt(u, 0.5)} />
          <Fig look={suit(CAST.raj)} bust s={0.21} at={[75, 76]} turn={-0.45} mood={{ smile: 6, w: 11, brow: 3, blush: 0.7 }} talk={b > 0.5 ? Math.abs(wave(u, 7)) : 0} blink={blinkAt(u, 0.25)} />
          <I f="#d9a066" d="M 10,72 H 86 L 95,88 H 1 Z" /><Ir x={1} y={88} w={94} h={7} r={1.500} f="#b97f45" />
          <Go x={27} y={80}><I f="#fff" d="M -7,-4 H 6 L 8,4 H -8 Z" /></Go><Mug x={48} y={80} s={0.600} f="#4a90e2" /><Go x={70} y={80}><I f="#fff" d="M -6,-4 H 7 L 8,4 H -8 Z" /></Go>
        </>
      );
    },
  },
  presentation: {
    loop: 3.600, still: 0.450,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.4, 1], [0.92, 1], [1, 0]]);
      return (
        <>
          <I w={2.400} d="M 48,54 L 40,90 M 74,54 L 82,90" /><Ir x={36} y={8} w={54} h={48} r={2} f="#fff" /><Ir x={33} y={5} w={60} h={5} r={1.500} f="#8a94ab" />
          {[[43, 12, '#4a90e2'], [54, 19, '#3fa66a'], [65, 26, '#ffd23f'], [76, 34, '#e8584d']].map(([x, h, f], i) => { const q = Math.max(0.6, h * ease(k * 1.600 - i * 0.200)); return <Ir key={x} x={x} y={51 - q} w={8} h={q} r={0.500} f={f} p={0.900} />; })}<I w={1.200} d="M 40,51 H 87" />
          <Fig look={suit(CAST.eva, '#7d62c9', null)} s={0.205} at={[22, 91]} turn={0.4} mood={{ smile: 8, w: 14, open: 4, brow: 4, blush: 0.9 }} talk={Math.abs(wave(u, 4)) * 0.6} tilt={2 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [94, 182 - 8 * k], bend: 1, hand: 'point', r: -116 }} armL={{ to: [-30, 284], bend: -1 }} />
        </>
      );
    },
  },
  'job-interview': {
    loop: 4, still: 0.150,
    art: (u) => {
      const a = u < 0.45;
      return (
        <>
          <Fig look={suit(CAST.kim, '#3b4290', null)} bust s={0.24} at={[73, 74]} turn={-0.5} mood={{ smile: 5, w: 11, brow: 3, blush: 0.7 }} talk={a ? Math.abs(wave(u, 6)) : 0} blink={blinkAt(u, 0.7)} />
          <Fig look={suit(CAST.leo, '#5a6480', '#e8584d')} bust s={0.24} at={[23, 74]} turn={0.5} mood={{ smile: 7, w: 12, brow: 3, blush: 1 }} talk={a ? 0 : Math.abs(wave(u, 6))} tilt={2 * wave(u)} blink={blinkAt(u, 0.3)} />
          <Ir x={4} y={70} w={88} h={6} r={2} f="#e2b98a" /><Ir x={10} y={76} w={76} h={20} r={1} f="#c98d55" />
          <Go x={62} y={69}><I f="#fff" d="M -9,-2.500 H 7 L 9,1.500 H -11 Z" /><Ic x={-5} y={-0.600} r={1.200} f="#f3c39c" w={0.6} /></Go>
          <Bubble x={49} y={14} w={24} h={20} tail={[57, 32]} f="#ffe59a"><Mark x={49} y={13} s={0.720} /></Bubble>
        </>
      );
    },
  },
  internship: {
    loop: 3, still: 0.200,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.max, young: false, hair: 'curls', neck: 'collar', top: 'plain', topColor: '#ffffff', tie: '#4a90e2' }} bust s={0.33} at={[42, 97]} mood={{ smile: 8, w: 14, open: 4, brow: 5, blush: 1.100 }} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} />
        <I w={2.200} c="#e8584d" d="M 37.500,67 L 42,84 L 47,67" />
        <Go x={74} y={42} r={5 * wave(u)}><I w={2.200} c="#1f5c99" d="M -8,-32 L 0,-14 L 8,-32" /><Ir x={-14} y={-14} w={28} h={36} r={3} f="#fff" /><path d="M -13.400,-11 Q -13.400,-13.400 -11,-13.400 H 11 Q 13.400,-13.400 13.400,-11 V -6 H -13.400 Z" fill="#1f5c99" /><Ir x={-4} y={-11.500} w={8} h={2.500} r={1.200} f="#fff" p={0.700} />
          <svg x="-9" y="-3" width="18" height="15" viewBox="0 0 18 15"><rect width="18" height="15" fill="#d8eefc" /><Fig look={{ ...CAST.max, young: false }} bust s={0.080} at={[9, 16.500]} mood="happy" /></svg><path d="M -8,16.500 h 16" stroke="#8a94ab" strokeWidth="2" strokeLinecap="round" /></Go>
      </>
    ),
  },
  'student-card': {
    loop: 0, still: 0,
    art: () => (<><Ground x={48} y={84} rx={38} /><Ir x={6} y={18} w={84} h={58} r={5} f="#fff" /><path d="M 6.600,23 Q 6.600,18.600 11,18.600 H 85 Q 89.400,18.600 89.400,23 V 33 H 6.600 Z" fill="#3fa66a" /><I d="M 6,33 H 90" /><g transform="translate(17 26) scale(0.105)">{Cap}</g><path d="M 28,26 h 32" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><Ir x={12} y={38} w={27} h={32} r={1.500} f="#d8eefc" /><svg x="12.600" y="38.600" width="25.800" height="30.800" viewBox="0 0 25.800 30.800"><Fig look={CAST.zoe} bust s={0.130} at={[12.900, 32]} mood="happy" /></svg><path d="M 46,43 h 36 M 46,50 h 26" stroke="#8a94ab" strokeWidth="2.800" strokeLinecap="round" /><path d="M 47,59 v 10 M 51,59 v 10 M 53.500,59 v 10 M 58,59 v 10 M 61,59 v 10 M 66,59 v 10 M 69,59 v 10 M 73,59 v 10 M 76,59 v 10 M 81,59 v 10" stroke={INK} strokeWidth="1.700" /></>),
  },
  cv: {
    loop: 0, still: 0,
    art: () => (<><Ground x={48} y={91} rx={30} /><Ir x={18} y={5} w={60} h={84} r={3} f="#fff" /><Ir x={24} y={11} w={21} h={25} r={1.500} f="#ffe59a" /><svg x="24.600" y="11.600" width="19.800" height="23.800" viewBox="0 0 19.800 23.800"><Fig look={suit(CAST.leo, '#1f5c99', '#e8584d')} bust s={0.100} at={[9.900, 25]} mood="happy" /></svg><path d="M 51,16 h 19" stroke="#262b63" strokeWidth="3.600" strokeLinecap="round" /><path d="M 51,24 h 20 M 51,30.500 h 13 M 25,53 h 45 M 25,59 h 38 M 25,74 h 45 M 25,80 h 28" stroke="#a7b3cc" strokeWidth="2.500" strokeLinecap="round" /><path d="M 25,45 h 17 M 25,67 h 21" stroke="#e8584d" strokeWidth="3" strokeLinecap="round" /></>),
  },
};
