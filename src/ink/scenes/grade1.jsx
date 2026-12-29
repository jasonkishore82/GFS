import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, clamp, ease, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { PEOPLE } from '../people.js';
import { Gift } from './verbs2.jsx';
import { blinkAt, part, span, spot } from './moves.js';

const SKIN = '#f3c39c';

// an open hand, palm to us, its wrist at 0,0
export const Palm = ({ x, y, s = 1, r = 0, f = SKIN, cuff = '#4a90e2', spread = 1 }) => (
  <Go x={x} y={y} s={s} r={r}>
    <I f={cuff} d="M -12,2 H 12 V 16 H -12 Z" /><I f={f} d="M -10,3 V -10 C -14,-14 -20,-17 -24,-23 C -26,-27 -21,-30 -18,-27 L -11,-21 C -11,-24 -11.500,-26 -11.500,-28 Z" />
    {[[-9, -26, 20, -11], [-3, -28, 24, -3.500], [3.500, -27.500, 22.500, 4], [9.500, -25, 17.500, 12]].map(([a, b, l, t], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${t * spread})`}><I f={f} d={`M -3.200,6 V ${-l + 3.200} A 3.200 3.200 0 0 1 3.200,${-l + 3.200} V 6`} /></g>)}
    <path d="M -9.400,3 V -10 C -12,-13 -12,-17 -11.500,-28 L 12,-27 C 14,-18 13,-10 10,-4 V 3 Z" fill={f} /><I d="M -10,3 V -10 C -11,-11 -12.500,-12.500 -14,-13.500 M 12.700,-24 C 14,-16 13,-9 10,-4 V 3" />
    <I w={0.9} c="#a8694a" d="M -8,-18 C -3,-21 3,-21 8,-18 M -9,-13 C -4,-9 -3,-4 -4,0" />
  </Go>
);

const Cookies = ({ x, y }) => <g>{[[-7, -4.500], [7, -4.500], [0, -8]].map(([a, b]) => <g key={a}><Ic x={x + a} y={y + b} r={5} f="#d99a55" /><path d={`M ${x + a - 2},${y + b - 1.500} h 0.100 M ${x + a + 1.500},${y + b - 2} h 0.100 M ${x + a},${y + b + 1.500} h 0.100`} stroke="#5b3320" strokeWidth="1.900" strokeLinecap="round" /></g>)}<I f="#fff" d={`M ${x - 15},${y - 1.500} H ${x + 15} Q ${x + 10},${y + 4} ${x},${y + 4} Q ${x - 10},${y + 4} ${x - 15},${y - 1.500} Z`} /></g>;

export default {
  baby: {
    loop: 4, still: 0.150,
    art: (u) => (
      <>
        <Ground x={48} y={92} rx={42} />
        <I w={1.600} d="M 48,2 V 9" />
        <Go x={48} y={9} r={5 * wave(u)}><I w={1.800} d="M -20,0 H 20" /><I w={0.900} d="M -20,0 V 9 M 0,0 V 12 M 20,0 V 9" /><Star x={-20} y={13} r={5} /><Heart x={0} y={16} s={0.550} /><Ic x={20} y={13} r={4.200} f="#7dc4f5" /></Go>
        {[14, 26, 38, 50, 62, 74, 86].map((x) => <Ir key={x} x={x - 1.300} y={36} w={2.600} h={36} r={0.800} f="#e2b98a" p={0.900} />)}
        <Ir x={6} y={33} w={84} h={4.500} r={2} f="#c98d55" />
        <I f="#fff" d="M 11,66 Q 10,58 18,58 L 40,60 Q 44,61 43,72 H 11 Z" />
        <Go x={32} y={55} r={-62}><Fig look={PEOPLE.baby} bust bare s={0.420} at={[0, 29]} mood={{ smile: 8, w: 11, open: 4 + 3 * swell(u), brow: 4, blush: 1.200 }} blink={blinkAt(u, 0.55, 0.62)} /></Go>
        <I w={1.300} f="#a9d8fb" d={`M 45,74 C 42,62 46,${53 - swell(u)} 55,${52 - 1.500 * swell(u)} C 68,51 80,55 86,60 V 74 Z`} /><I w={1} d={`M 50,58 Q 60,${55 - swell(u)} 70,57`} />
        <Star x={62} y={65} r={3.400} f="#fff" /><Star x={76} y={67} r={3} f="#fff" />
        <Ir x={6} y={72} w={84} h={9} r={2} f="#c98d55" /><Ir x={5} y={30} w={5.500} h={60} r={2} f="#a0694f" /><Ir x={85.500} y={30} w={5.500} h={60} r={2} f="#a0694f" />
      </>
    ),
  },
  chair: {
    loop: 0, still: 0,
    art: () => (
      <>
        <Ground x={49} y={91} rx={32} />
        {['M 30,10 L 27,89', 'M 62,8 V 80', 'M 74,54 L 80,87', 'M 40,58 L 43,92'].map((d, i) => <g key={d}><I w={i < 3 ? 5.600 : 5.600} d={d} /><I w={3.200} c="#8a94ab" d={d} /></g>)}
        <I w={1.400} f="#d9a066" d="M 27,14 Q 26,10 30,9.500 Q 46,11 62,7 Q 66,7 66,11 L 65,32 Q 65,35 61,35.500 Q 46,39 31,37.500 Q 27,37 27,33 Z" /><path d="M 32,17 Q 46,18.500 60,15 M 32,25 Q 40,26 48,25" stroke="#b97f45" strokeWidth="1.300" fill="none" strokeLinecap="round" />
        <I w={1.400} f="#d9a066" d="M 27,54 Q 26,50 31,49.500 L 61,47 Q 66,47 69,50 L 79,57 Q 82,60 77,61.500 L 43,65 Q 38,65.500 35,62 Z" /><I w={1.200} f="#b97f45" d="M 27,54 L 35,62 Q 38,65.500 43,65 L 77,61.500 Q 80,60.500 80,58.500 V 62 Q 80,64.500 77,65 L 43,68.500 Q 38,69 35,66 L 28,58.500 Q 26.500,57 27,54 Z" />
      </>
    ),
  },
  pen: {
    loop: 0, still: 0,
    art: () => (
      <>
        <path d="M 8,86 C 14,74 19,92 25,82 C 29,76 31,90 37,84.500" stroke="#1f5c99" strokeWidth="2.600" fill="none" strokeLinecap="round" />
        <Go x={38.500} y={83.500} r={38} s={0.900}>
          <I f="#b9bcc9" d="M -1.200,-3 L 0,0 L 1.200,-3 Z" /><I w={1.300} f="#d5d9e4" d="M -1.800,-3 H 1.800 L 5.500,-14 H -5.500 Z" />
          <Ir x={-6.500} y={-32} w={13} h={18.500} r={1.500} f="#262b63" /><path d="M -3.500,-28 H 3.500 M -3.500,-24 H 3.500 M -3.500,-20 H 3.500" stroke="#6d7fae" strokeWidth="1.500" strokeLinecap="round" />
          <Ir x={-6.500} y={-76} w={13} h={44} r={1.500} f="#2f78c4" /><path d="M -3.500,-70 V -37" stroke="#8fc1f0" strokeWidth="2" strokeLinecap="round" />
          <Ir x={-6.500} y={-79} w={13} h={5} r={1} f="#d5d9e4" /><Ir x={-3} y={-88} w={6} h={9.500} r={2} f="#d5d9e4" />
          <I f="#d5d9e4" d="M 4,-77 H 10.500 V -50 Q 10.500,-47.500 8.700,-47.500 Q 7,-47.500 7,-50 V -73 H 4 Z" />
        </Go>
      </>
    ),
  },

  hello: {
    loop: 1.600, still: 0.120,
    art: (u) => (
      <>
        <Fig look={CAST.mia} bust s={0.33} at={[40, 97]} mood={{ smile: 9, w: 16, open: 8, brow: 5, blush: 1.100 }} tilt={-4 + 3 * wave(u)} blink={blinkAt(u, 0.7)}
          armR={{ to: [104 + 8 * wave(u, 2), 150], len: 1.050, bend: 1, hand: 'open', r: -178 + 20 * wave(u, 2) }} />
        <path d={`M ${89 + wave(u, 2)},47 q 4.500,5 3.500,11 M ${66 + wave(u, 2)},43 q -3.500,3 -4,8`} fill="none" stroke="#1f5c99" strokeWidth="2.400" strokeLinecap="round" />
      </>
    ),
  },
  // A child asks for a cookie, and thanks for a present: two people and one thing each.
  please: {
    loop: 2.800, still: 0.200,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.eva, bottomColor: '#3a4a7a' }} s={0.205} at={[74, 92]} turn={-0.5} mood={{ smile: 6, w: 12, look: -1, lookY: 1, brow: 3, blush: 0.9 }} tilt={-5 + 2 * wave(u)} blink={blinkAt(u, 0.75)}
          armL={{ to: [-84, 258], bend: -1, hand: 'flat', r: 80, back: false }} armR={{ to: [-66, 262], bend: 1, hand: 'flat', r: 80, back: true }} />
        <Cookies x={52} y={61} />
        <Fig look={{ ...CAST.max, topColor: '#7d62c9' }} s={0.195} at={[21, 92]} turn={0.25} mood={{ smile: 7, w: 12, open: 4, look: 1, brow: 6, worry: 6, lidL: 1.200, lidR: 1.200, blush: 1.300 }} nod={-5} tilt={5 + 3 * wave(u)} blink={blinkAt(u, 0.6)}
          armL={{ to: [16, 254 - 4 * swell(u * 2)], bend: -1, hand: 'flat', r: -168, back: false }} armR={{ to: [30, 254 - 4 * swell(u * 2)], bend: 1, hand: 'flat', r: 176, back: false }} />
        <Star x={8} y={17} r={3 + swell(u)} /><Star x={42} y={16} r={4 - swell(u)} />
        <Ground x={48} rx={42} o={0.1} />
      </>
    ),
  },
  'thank-you': {
    loop: 2.800, still: 0.300,
    art: (u) => (
      <>
        <Ground x={48} rx={42} />
        <Fig look={CAST.gran} s={0.200} at={[76, 92]} turn={-0.45} mood={{ smile: 8, w: 13, look: -1, brow: 3, blush: 1 }} tilt={-3 + 2 * wave(u)} blink={blinkAt(u, 0.75)} />
        <Fig look={{ ...CAST.sam, young: true }} s={0.225} at={[28, 92]} turn={0.2} nod={4 * swell(u)} mood={{ smile: 9, w: 15, open: 5, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.300 }} tilt={5 * swell(u)}
          mid={<Gift x={29.500} y={70.500 - swell(u)} s={1.080} />} armL={{ to: [-44, 268 - 4 * swell(u)], bend: -1, hand: 'fist', r: -70 }} armR={{ to: [52, 268 - 4 * swell(u)], bend: 1, hand: 'fist', r: 70 }} />
        <Heart x={55} y={15 - 2 * swell(u)} s={0.780 + 0.1 * Math.max(0, wave(u, 2))} />
      </>
    ),
  },
  'youre-welcome': {
    loop: 2.800, still: 0.300,
    art: (u) => (
      <>
        <Fig look={CAST.ana} bust s={0.3} at={[36, 97]} mood={{ smile: 8, w: 15, open: 4, brow: 4, blush: 1 }} tilt={5 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [84, 222], bend: 1, hand: 'open', r: -120 }} armL={{ to: [-84, 222], bend: -1, hand: 'open', r: 120 }} />
        <Bubble x={74} y={23} w={36} h={28} tail={[58, 47]} f="#d3f0dc"><Heart x={74} y={23.500} s={1.050 + 0.1 * swell(u * 2)} /></Bubble>
      </>
    ),
  },
  'see-you-later': {
    loop: 2, still: 0.120,
    art: (u) => (
      <>
        <Fig look={CAST.leo} bust s={0.31} at={[34, 97]} mood={{ smile: 7, w: 14, open: 5, brow: 4, blush: 1 }} tilt={4 * wave(u)} blink={blinkAt(u, 0.7)} armL={{ to: [-78 + 7 * wave(u, 2), 146], bend: -1, hand: 'open', r: 178 - 18 * wave(u, 2) }} />
        <Ic x={75} y={28} r={16} f="#fff" /><I w={2.200} d={`M 75,28 L ${75 + 10.500 * Math.sin(u * 6.283)},${28 - 10.500 * Math.cos(u * 6.283)}`} /><I w={2.800} d="M 75,28 L 81,31" />{[0, 1, 2, 3].map((i) => <path key={i} d="M 75,14.500 v 2.500" transform={`rotate(${i * 90} 75 28)`} stroke={INK} strokeWidth="1.400" strokeLinecap="round" />)}
        <I f="#3fa66a" d="M 64,56 H 78 V 51.500 L 88,59.500 L 78,67.500 V 63 H 64 Z" />
      </>
    ),
  },
  'nice-to-meet-you': {
    loop: 1.800, still: 0.200,
    art: (u) => {
      const y = 272 - 12 * Math.max(0, wave(u, 2));
      return (
        <>
          <Fig look={CAST.raj} bust s={0.25} at={[26, 92]} turn={0.55} mood={{ smile: 8, w: 14, open: 4, brow: 4, blush: 0.9 }} blink={blinkAt(u, 0.7)} armL={{ to: [100, y], raw: true, len: 1.35, bend: -1, hand: 'flat', r: -90, back: false }} />
          <Fig look={CAST.eva} bust s={0.25} at={[70, 92]} turn={-0.55} mood={{ smile: 8, w: 14, open: 4, brow: 4, blush: 0.9 }} blink={blinkAt(u, 0.4)} armR={{ to: [-100, y], raw: true, len: 1.35, bend: 1, hand: 'fist', r: 90, back: false }} />
          <Speed c="#e09a1c" d={`M 48,${76 - 2 * swell(u * 2)} v -5 M 40,${78 - 2 * swell(u * 2)} l -3,-4 M 56,${78 - 2 * swell(u * 2)} l 3,-4`} />
          <Ground x={48} y={94} rx={42} />
        </>
      );
    },
  },
  'my-name-is': {
    loop: 2.800, still: 0.200,
    art: (u) => (
      <>
        <Fig look={PEOPLE.boy} bust s={0.34} at={[44, 92]} mood={{ smile: 8, w: 15, brow: 4, blush: 1 }} talk={u < 0.5 ? Math.abs(wave(u, 4)) * 0.7 : 0} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [58, 262], bend: 1, hand: 'point', r: 100 }} />
        <Go x={43} y={84} r={-4}><Ir x={-19} y={-11} w={38} h={22} r={2.500} f="#fff" /><path d="M -18.500,-8.500 Q -18.500,-10.500 -16.500,-10.500 H 16.500 Q 18.500,-10.500 18.500,-8.500 V -4 H -18.500 Z" fill="#e8584d" /><path d="M -11,-7.300 H 11" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" /><I w={2.400} c="#1f5c99" d="M -12,6 V -0.500 M -12,6 H -8 M -4,3 C -4,-0.500 0.500,-0.500 0.500,2.500 H -4 C -4,6.500 0,6.500 0.500,5.500 M 8,3.500 m -3,0 a 3 3 0 1 0 6,0 a 3 3 0 1 0 -6,0" /></Go>
      </>
    ),
  },
  // Anna with her own card: the same girl as in the chat.
  'name-anna': {
    loop: 2.800, still: 0.200,
    art: (u) => (
      <>
        <Fig look={PEOPLE.girl} bust s={0.34} at={[44, 92]} mood={{ smile: 8, w: 15, brow: 4, blush: 1 }} talk={u < 0.5 ? Math.abs(wave(u, 4)) * 0.7 : 0} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [58, 262], bend: 1, hand: 'point', r: 100 }} />
        <Go x={43} y={84} r={-4}><Ir x={-19} y={-11} w={38} h={22} r={2.500} f="#fff" /><path d="M -18.500,-8.500 Q -18.500,-10.500 -16.500,-10.500 H 16.500 Q 18.500,-10.500 18.500,-8.500 V -4 H -18.500 Z" fill="#e8584d" /><path d="M -11,-7.300 H 11" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" /><I w={2.400} c="#1f5c99" d="M -14,6.500 L -11,-1 L -8,6.500 M -13,4 H -9 M -5.500,6.500 V 1 M -5.500,3 C -5.500,0.500 -1.500,0.500 -1.500,3 V 6.500 M 1.500,6.500 V 1 M 1.500,3 C 1.500,0.500 5.500,0.500 5.500,3 V 6.500 M 8.500,3.800 a 2.600 2.600 0 1 0 5.200,0 a 2.600 2.600 0 1 0 -5.200,0 M 13.700,1 V 6.500" /></Go>
      </>
    ),
  },
  how: {
    loop: 3.200, still: 0.200,
    art: (u) => {
      const gear = (n, r, t) => { const d = Array.from({ length: n * 4 }, (_, i) => { const a = (Math.floor(i / 4) + [0.08, 0.2, 0.46, 0.58][i % 4]) / n * 6.283; const q = i % 4 === 1 || i % 4 === 2 ? r + r * 0.28 : r; return `${(Math.cos(a) * q).toFixed(2)},${(Math.sin(a) * q).toFixed(2)}`; }).join(' L '); return <g transform={`rotate(${t})`}><I f={r > 9 ? '#8a94ab' : '#ffd23f'} d={`M ${d} Z`} /><Ic x={0} y={0} r={r * 0.38} f="#fff" /></g>; };
      return (
        <>
          <Fig look={CAST.kim} bust s={0.31} at={[36, 97]} mood={{ smile: 0, w: 9, brow: 2, browR: 6, look: 1.300, blush: 0.5 }} tilt={5 + 2 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [20, 190], bend: 1, hand: 'point', r: 174 }} />
          <Go x={74} y={30}>{gear(8, 10.500, u * 45)}</Go><Go x={86} y={48}>{gear(6, 6, -u * 60 + 14)}</Go><Mark x={76} y={64} s={0.900} />
        </>
      );
    },
  },
  hand: {
    loop: 2.600, still: 0.100,
    art: (u) => <Palm x={50} y={77} s={1.360} r={3 * wave(u)} spread={1 + 0.2 * wave(u, 2)} />,
  },
  foot: {
    loop: 2, still: 0.100,
    art: (u) => (
      <>
        <Ground x={52} y={87} rx={36} />
        <I f="#4a90e2" d="M 22,4 H 50 L 48,34 H 24 Z" />
        <I f={SKIN} d="M 25.500,33 H 46.500 C 46,46 48,53 57,58 C 66,63 80,65 86,70 V 84 Q 86,86 83,86 H 30 C 20,86 19,76 22,66 C 25,56 26,44 25.500,33 Z" /><path d="M 20.500,34.500 H 51.500" stroke={INK} strokeWidth="4.500" strokeLinecap="round" /><path d="M 20.500,34.500 H 51.500" stroke="#a9d2ff" strokeWidth="2.400" strokeLinecap="round" />
        <g transform={`rotate(${-9 * Math.max(0, wave(u, 2))} 72 80)`}><I f={SKIN} d="M 73,68 C 78,63 91,65 91,74 C 91,82 89,86 83,86 H 74 Z" /><I w={0.9} f="#ffe0cc" d="M 85,69.500 Q 90,70 89.500,74.500 Q 86,73 85,69.500 Z" /></g>
        {[[66, 65.500], [71, 66.500]].map(([x, y]) => <I key={x} w={0.9} d={`M ${x},${y} q 2,3 1.500,7`} />)}<I w={0.9} c="#a8694a" d="M 28,66 C 26,72 27,78 31,80 M 40,50 Q 43,56 48,58" />
      </>
    ),
  },
  eye: {
    loop: 3.600, still: 0.120,
    art: (u) => {
      const shut = Math.max(0, 1 - Math.abs(u - 0.55) / 0.05);
      const k = 1 - 0.94 * shut, look = 4 * (part(u, 0.65, 0.72) - part(u, 0.9, 0.98)) - 0 + 0;
      const up = 48 - 24 * k, lo = 48 + 22 * k;
      return (
        <>
          <path d="M 4,20 H 92 V 78 H 4 Z" fill="none" />
          <I f={SKIN} w={0.001} c={SKIN} d="M 10,26 C 30,6 66,6 86,26 C 94,40 94,58 86,70 C 66,90 30,90 10,70 C 2,58 2,40 10,26 Z" />
          <svg width="96" height="96" viewBox="0 0 96 96"><defs><clipPath id={`lids${Math.round(u * 1000)}`}><path d={`M 11,48 Q 48,${up - 20 * k} 85,48 Q 48,${lo + 18 * k} 11,48 Z`} /></clipPath></defs>
            <path d={`M 11,48 Q 48,${up - 20 * k} 85,48 Q 48,${lo + 18 * k} 11,48 Z`} fill="#fff" />
            <g clipPath={`url(#lids${Math.round(u * 1000)})`}><Ic x={48 + look} y={46} r={17} f="#3f8fdc" w={1.300} /><circle cx={48 + look} cy="46" r="12.500" fill="#62b3f5" /><circle cx={48 + look} cy="46" r="8" fill={INK} /><circle cx={43 + look} cy="40" r="4" fill="#fff" /></g></svg>
          <I w={2.800} d={`M 11,48 Q 48,${up - 20 * k} 85,48`} /><I w={1.300} d={`M 11,48 Q 48,${lo + 18 * k} 85,48`} />
          <I w={2.400} d={`M 22,${39 - 1 * k} L 16,${36 - 5 * k + 10 * shut} M 34,${45 - 14 * k} L 30,${44 - 23 * k + 14 * shut} M 48,${48 - 19.500 * k} V ${47 - 29 * k + 14 * shut} M 62,${45 - 14 * k} L 66,${44 - 23 * k + 14 * shut} M 74,${39 - 1 * k} L 80,${36 - 5 * k + 10 * shut}`} />
          <I w={4.200} c="#4a2c22" d="M 20,14 Q 46,2 78,13" />
        </>
      );
    },
  },
  ear: {
    loop: 2.200, still: 0.300,
    art: (u) => (
      <>
        <I f={SKIN} w={1.500} d="M 24,46 C 20,20 40,8 54,14 C 70,20 70,42 62,52 C 55,61 56,70 50,79 C 45,87 31,86 29,74 C 28,66 27,58 24,46 Z" />
        <I w={1.500} d="M 33,42 C 30,28 42,19 51,24 C 60,29 59,41 53,46 M 44,34 C 38,38 41,46 46,48 C 52,52 48,60 42,62" /><path d="M 40,72 C 38,76 42,80 46,76" stroke="#a8694a" strokeWidth="1.200" fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((i) => { const v = (u + i / 3) % 1; const x = 92 - 18 * v, h = 15 - 8 * v; return <path key={i} d={`M ${x},${36 - h} q -${6 - 2 * v},${h} 0,${h * 2}`} fill="none" stroke="#1f5c99" strokeWidth="2.800" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; })}
      </>
    ),
  },
  mouth: {
    loop: 2.200, still: 0.250,
    art: (u) => {
      const o = 14 + 10 * swell(u * 2) * (u < 0.5 ? 1 : 0.3);
      return (
        <>
          <I f="#7a2230" w={1.500} d={`M 14,42 C 30,34 40,36 48,39 C 56,36 66,34 82,42 C 76,${54 + o} 62,${60 + o} 48,${60 + o} C 34,${60 + o} 20,${54 + o} 14,42 Z`} />
          <I f="#fff" d={`M 22,42.500 C 34,38 42,40 48,42 C 54,40 62,38 74,42.500 L 71,50 Q 48,54 25,50 Z`} w={0.9} /><I w={0.6} d="M 36,40.500 V 51.500 M 48,42 V 52.500 M 60,40.500 V 51.500" />
          <I f="#ff8f8a" w={0.9} d={`M 30,${52 + o} C 36,${42 + o} 44,${44 + o} 48,${47 + o} C 52,${44 + o} 60,${42 + o} 66,${52 + o} C 60,${60 + o} 36,${60 + o} 30,${52 + o} Z`} />
          <path fillRule="evenodd" d={`M 6,40 C 20,28 36,20 42,24 C 46,26 50,26 54,24 C 60,20 76,28 90,40 C 80,${62 + o} 64,${70 + o} 48,${70 + o} C 32,${70 + o} 16,${62 + o} 6,40 Z M 14,42 C 20,${54 + o} 34,${60 + o} 48,${60 + o} C 62,${60 + o} 76,${54 + o} 82,42 C 66,34 56,36 48,39 C 40,36 30,34 14,42 Z`} fill="#e8584d" stroke={INK} strokeWidth="1.500" strokeLinejoin="round" />
          <path d={`M 32,${64.500 + o * 0.98} Q 40,${67 + o} 50,${66.500 + o}`} stroke="#ffc7c0" strokeWidth="2.600" fill="none" strokeLinecap="round" />
        </>
      );
    },
  },
  classroom: {
    loop: 3.600, still: 0.200,
    art: (u) => (
      <>
        <Ir x={2} y={2} w={92} h={92} r={3} f="#fff3d9" /><path d="M 2.600,74 H 93.400 V 91 Q 93.400,93.400 91,93.400 H 5 Q 2.600,93.400 2.600,91 Z" fill="#e2b98a" /><I d="M 2,74 H 94" />
        <Ir x={34} y={10} w={54} h={34} r={2} f="#a0694f" /><Ir x={37} y={13} w={48} h={28} r={1} f="#2f8a5b" p={0.9} /><path d="M 57,22 h 10 M 57,28 h 20 M 57,34 h 14" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
        <Fig look={{ ...CAST.kim }} s={0.155} at={[27, 78]} turn={0.4} mood={{ smile: 7, w: 13, brow: 3, blush: 0.8 }} talk={Math.abs(wave(u, 4)) * 0.7} tilt={3 * wave(u)} armR={{ to: [84, 196 + 4 * wave(u, 2)], bend: 1, hand: 'point', r: -112 }} />
        {[[24, '#33211b', CAST.leo], [50, '#6b3f26', CAST.zoe], [76, '#c8622e', CAST.max]].map(([x, h, l], i) => <g key={x}><I f={l.topColor} d={`M ${x - 10},97 C ${x - 10},84 ${x + 10},84 ${x + 10},97 Z`} /><Ic x={x} y={78} r={7.500} f={h} />{i === 1 && <><I w={4.400} d={`M ${x + 8},90 L ${x + 12 + wave(u, 2)},72`} /><I w={2.400} c={l.topColor} d={`M ${x + 8},90 L ${x + 12 + wave(u, 2)},74`} /><Ic x={x + 12.300 + wave(u, 2)} y={70} r={2.600} f={l.skinColor} /></>}</g>)}
        <Ic x={11} y={13} r={6} f="#fff" /><I w={1.300} d="M 11,13 V 9 M 11,13 L 13.500,14.500" />
      </>
    ),
  },
  sand: {
    loop: 3, still: 0.300,
    art: (u) => (
      <>
        <Ic x={80} y={18} r={8.500} f="#ffd23f" /><I f="#efc37a" d="M 2,92 C 6,74 24,70 40,72 C 60,74 84,70 94,82 V 92 Q 94,94 92,94 H 4 Q 2,94 2,92 Z" />
        <I f="#f5d28f" d="M 20,76 L 22,50 H 26 V 46 H 31 V 50 H 35 V 46 H 40 V 50 H 44 L 46,76 Z" /><I f="#f5d28f" d="M 36,78 L 38,34 H 42.500 V 30 H 47 V 34 H 51 V 30 H 55.500 V 34 H 60 L 62,78 Z" /><I f="#c98d55" d="M 45,78 V 66 A 4 4 0 0 1 53,66 V 78 Z" /><I d="M 49,30 V 16" w={1.600} /><I f="#e8584d" d={`M 49,16 L ${60 + 1.500 * wave(u, 2)},19.500 L 49,23 Z`} />
        <path d="M 44,44 v 0.100 M 54,48 v 0.100 M 43,56 v 0.100 M 28,60 v 0.100 M 36,66 v 0.100 M 14,84 v 0.100 M 28,88 v 0.100 M 56,86 v 0.100 M 82,84 v 0.100 M 70,90 v 0.100" stroke="#b97f45" strokeWidth="1.800" strokeLinecap="round" />
        <I d="M 68,66 C 68,54 84,54 84,66" w={1.600} /><I f="#4a90e2" d="M 66,66 H 86 L 83,83 H 69 Z" /><I f="#f5d28f" d="M 66,66 C 70,60 82,60 86,66 Z" />
      </>
    ),
  },
  glass: {
    loop: 0, still: 0,
    art: () => (<><Ground x={48} y={88} rx={18} /><I f="#ffffff" o={0.75} d="M 28,14 H 68 L 62,84 Q 61.500,88 57,88 H 39 Q 34.500,88 34,84 Z" /><path d="M 31.200,44 H 64.800 L 61.500,83.500 Q 61,87 57,87 H 39 Q 35,87 34.600,83.500 Z" fill="#7dc4f5" /><I w={0.9} f="#a9d8fb" d="M 31,44 Q 48,49 65,44 Q 48,40 31,44 Z" /><I w={1.400} d="M 28,14 H 68 L 62,84 Q 61.500,88 57,88 H 39 Q 34.500,88 34,84 Z" /><path d="M 36,22 L 39,58" stroke="#fff" strokeWidth="3.400" strokeLinecap="round" /></>),
  },
  cloud: {
    loop: 5, still: 0.100,
    art: (u) => (<g transform={`translate(${2.500 * wave(u)} ${wave(u, 2) * 0.8})`}><I f="#ffffff" w={1.400} d="M 24,70 C 6,70 4,48 20,46 C 18,28 42,20 50,34 C 60,20 82,30 78,46 C 94,48 92,70 76,70 Z" /><path d="M 24,68.500 C 12,68.500 7,60 9.500,54 C 16,62 30,60 38,62 C 52,65 66,60 78,61 C 84,61 87,58 88,55 C 91,62 86,68.500 76,68.500 Z" fill="#c9dcf3" /><I w={1.400} d="M 24,70 C 6,70 4,48 20,46 C 18,28 42,20 50,34 C 60,20 82,30 78,46 C 94,48 92,70 76,70 Z M 50,34 C 53,37 54,40 54,43 M 20,46 C 24,45 27,46 30,48" /></g>),
  },
  key: {
    loop: 0, still: 0,
    art: () => (<g transform="rotate(-38 48 48)"><path fillRule="evenodd" d="M 8,48 a 16,16 0 1 0 32,0 a 16,16 0 1 0 -32,0 Z M 15.500,48 a 6.500,6.500 0 1 0 13,0 a 6.500,6.500 0 1 0 -13,0 Z" fill="#ffc62e" stroke={INK} strokeWidth="1.400" /><I w={1.400} f="#ffc62e" d="M 38.500,43.500 H 90 V 62 H 82 V 56 H 77 V 65 H 69 V 52.500 H 38.500 Z" /><path d="M 41,46 H 87" stroke="#ffe9a0" strokeWidth="2" strokeLinecap="round" /></g>),
  },
};
