import Fig, { Bubble, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, OnFace, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span, walking } from './moves.js';
import { Door, Gift } from './verbs2.jsx';
import { Cross, Tick } from './daily.jsx';

// Pictures for the daily antonym pairs. Opposites share the same things and differ in one.
const pic = (art) => ({ loop: 0, still: 0, art });
const L = ({ d, c = INK, w = 1.6, o, dash }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;
const GREEN = '#3fa66a', RED = '#e8584d';

// wide and narrow: the same street, the houses far apart or close together
const Tower = ({ x, f }) => <g><Ir x={x} y={22} w={22} h={62} r={1} f={f} p={1.5} />{[30, 44, 58].map((y) => [4, 13].map((a) => <Ir key={`${y}${a}`} x={x + a} y={y} w={5} h={7} r={0.5} f="#a9dcff" p={0.9} />))}<Ir x={x - 1.5} y={18} w={25} h={5} r={1} f="#fff" /></g>;
const gap = (half, k) => <><rect x="1" y="82" width="94" height="8" rx="2" fill="#8a94ab" /><Tower x={48 - half - 22} f="#f2736d" /><Tower x={48 + half} f="#ffc62e" />{k}</>;

// always, often, rarely, never: one week of days, ticked or crossed
const DAYS = [[20, 46], [39, 46], [58, 46], [77, 46], [29, 69], [48, 69], [67, 69]];
const Week = ({ yes, u = 0 }) => (
  <>
    <Ground x={48} y={91} rx={36} /><Ir x={6} y={12} w={84} h={76} r={5} f="#fff" p={1.5} /><I w={1.5} f="#4a90e2" d="M 6,30 V 17 Q 6,12 11,12 H 85 Q 90,12 90,17 V 30 Z" />
    {[28, 68].map((x) => <Ir key={x} x={x - 2} y={6} w={4} h={12} r={2} f="#fff" />)}
    {DAYS.map(([x, y], i) => {
      const s = 1 + 0.12 * Math.max(0, Math.sin((u * 7 - i) * Math.PI)) * (u * 7 > i && u * 7 < i + 1 ? 1 : 0);
      const ok = yes.includes(i);
      return <Go key={i} x={x} y={y} s={s}><Ir x={-7.5} y={-8} w={15} h={16} r={2.5} f={ok ? '#d6f2df' : '#fde0dd'} p={1} /><L d={ok ? 'M -4,0.5 L -1,4 L 4.500,-4' : 'M -3.500,-3.500 L 3.500,3.500 M 3.500,-3.500 L -3.500,3.500'} c={ok ? GREEN : RED} w={3} /></Go>;
    })}
  </>
);
const week = (yes) => ({ loop: 3.5, still: 0, art: (u) => <Week yes={yes} u={u} /> });

// true and false: the same sum, right or wrong
const FOUR = 'M 4,10 V -10 L -6,4 H 8', TWO = 'M -5,-5 C -5,-12 6,-12 5,-4 C 4,1 -3,5 -5,10 H 6', FIVE = 'M 5,-10 H -4 L -5,-1 C -1,-4 6,-2 5.500,4 C 5,11 -3,11 -6,7';
const Sum = ({ last, c }) => <><Ground x={48} y={90} rx={34} /><Ir x={5} y={10} w={86} h={42} r={4} f="#fff" p={1.5} />{[[17, TWO], [43, TWO], [79, last]].map(([x, d], i) => <path key={i} transform={`translate(${x} 31) scale(0.92)`} d={d} stroke={i === 2 ? c : '#262b63'} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}<L d="M 26.500,31 H 34 M 30.300,27 V 35 M 57,28 H 66 M 57,34.500 H 66" c="#262b63" w={3} /></>;

// before and after: an egg, then a chick; the word's moment is the one in colour
const Egg = ({ x, y }) => <I w={1.5} f="#fff3dc" d={`M ${x},${y - 30} C ${x + 12},${y - 30} ${x + 15},${y - 2} ${x},${y} C ${x - 15},${y - 2} ${x - 12},${y - 30} ${x},${y - 30} Z`} />;
const Chick = ({ x, y }) => <Go x={x} y={y}><L d="M -4,-3 V 0 M 4,-3 V 0" c="#f39a3c" w={2.4} /><Ic x={0} y={-13} r={11} f="#ffd23f" w={1.5} /><Ic x={-2} y={-27} r={8.500} f="#ffd23f" w={1.5} /><path d="M -7.500,-21 Q 0,-16 5,-22 L 4,-17 H -6 Z" fill="#ffd23f" /><I f="#f39a3c" d="M -10,-28 L -16,-26 L -10,-24 Z" w={1.1} /><Ic x={-5} y={-29} r={1.200} f={INK} /><I f="#ffb52e" w={1.2} d="M 0,-15 Q 9,-19 9,-10 Q 3,-6 0,-15 Z" /></Go>;
const Then = ({ at }) => (
  <>
    <Go x={at ? 24 : 70} y={80} s={0.9} o={0.35}>{at ? <Egg x={0} y={0} /> : <Chick x={0} y={0} />}</Go>
    <rect x={at ? 47 : 4} y="36" width="45" height="52" rx="8" fill="#ffe9a8" /><rect x={at ? 47 : 4} y="36" width="45" height="52" rx="8" fill="none" stroke="#e09a1c" strokeWidth="2.400" />
    {at ? <Chick x={71} y={82} /> : <Egg x={26} y={80} />}
    <path d="M 24,24 C 34,10 58,10 69,22" stroke={GREEN} strokeWidth="3.200" fill="none" strokeLinecap="round" /><path d="M 61,22.500 L 69.500,23 L 70,14.500" stroke={GREEN} strokeWidth="3.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

// entrance and exit: the same doorway, the arrow in or out
const way = (out) => ({ loop: 1.8, still: 0.25, art: (u) => (
  <>
    <Ground x={48} y={91} rx={40} /><Ir x={28} y={8} w={60} h={82} r={1.5} f="#f3dcb4" p={1.5} /><Ir x={42} y={22} w={34} h={68} r={0.5} f={out ? '#ffe08a' : '#3b4290'} p={1.5} /><I f="#c98d55" w={1.4} d="M 76,22 L 86,27 V 95 L 76,90 Z" /><Ic x={83} y={61} r={1.7} f="#ffd23f" />
    <Go x={(out ? 42 : 40) + (out ? -4 : 4) * swell(u)} y={58}><g transform={out ? 'scale(-1 1)' : undefined}><I w={1.5} f={out ? RED : GREEN} d="M -32,-7 H 0 V -16 L 20,0 L 0,16 V 7 H -32 Z" /></g></Go>
  </>
) });

// alive and dead: the same pot and plant
const Pot = () => <><Ground x={48} y={91} rx={22} /><I w={1.5} f="#d9772b" d="M 32,68 H 64 L 60,90 H 36 Z" /><Ir x={29} y={62} w={38} h={8} r={1.5} f="#f39a3c" p={1.5} /></>;

// deep and shallow: the same pool, more or less water
const Pool = ({ top, children }) => <><I w={1.6} f="#e2b98a" d="M 3,26 H 14 V 82 H 82 V 26 H 93 V 92 H 3 Z" />{children}<path d={`M 14.800,${top} H 81.200 V 81.200 H 14.800 Z`} fill="#4fb2f4" opacity="0.55" /><L d={`M 15,${top} q 5.500,-3.500 11,0 t 11,0 t 11,0 t 11,0 t 11,0 t 11,0`} c="#1f5c99" w={1.800} /></>;

// first and last: the same row of ducks, one in colour
const Duck = ({ x, y, on, u = 0 }) => <Go x={x} y={y + (on ? -1.5 * Math.abs(wave(u, 2)) : 0)}><I w={1.300} f={on ? '#ffd23f' : '#dfe3ec'} d="M -9,-4 C -9,-10 -2,-11 1,-11 C -1,-20 11,-21 10,-12 C 10,-9 8,-8 8,-5 C 8,1 -7,2 -9,-4 Z" /><I w={1} f={on ? '#f39a3c' : '#c5c9d4'} d="M 10,-14.500 L 15,-12.500 L 10,-11 Z" /><Ic x={6} y={-14} r={0.9} f={INK} /><L d="M -5,-5 Q -1,-2 2,-6" w={1} /></Go>;
const row = (n) => ({ loop: 2, still: 0, art: (u) => (
  <>
    <Ground x={48} y={76} rx={44} /><L d="M 91,76 V 26" w={2.4} /><I f="#fff" w={1.2} d="M 91,27 H 73 V 41 H 91 Z" /><path d="M 73,27 h 6 v 4.700 h -6 Z M 85,27 h 6 v 4.700 h -6 Z M 79,31.700 h 6 v 4.700 h -6 Z M 73,36.400 h 6 v 4.600 h -6 Z M 85,36.400 h 6 v 4.600 h -6 Z" fill={INK} />
    {[73, 53, 33, 13].map((x, i) => <Duck key={x} x={x - 2} y={75} on={i === n} u={u} />)}
    <Go x={[73, 53, 33, 13][n] + 2} y={47 + 2.500 * swell(u * 2)}><I f={n ? RED : GREEN} w={1.300} d="M 0,6 L -8,-2 H -3.500 V -14 H 3.500 V -2 H 8 Z" /></Go>
  </>
) });

// to increase and to decrease: the same bars, growing or shrinking
const bars = (up) => ({ loop: 3, still: 0.7, art: (u) => {
  const k = keys(u, [[0, 0], [0.5, 1], [0.92, 1], [1, 0]]);
  const hs = up ? [14, 27, 41, 56] : [56, 41, 27, 14], c = up ? GREEN : RED;
  return (
    <>
      <L d="M 8,10 V 88 H 90" w={2.200} />
      {hs.map((h, i) => { const a = mix(i ? hs[0] : h, h, k); return <Ir key={i} x={15 + i * 19} y={87 - a} w={13} h={a} r={1} f={up ? ['#c8ecd4', '#9bd9af', '#6cc08b', '#3fa66a'][i] : ['#e8584d', '#f08a82', '#f5b0aa', '#fbd6d3'][i]} p={1.4} />; })}
      <path d={up ? 'M 14,54 L 66,12 M 54,11 L 67,11 L 66,24' : 'M 30,12 L 84,54 M 84,41 L 85,55 L 71,55'} stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={up ? 'M 14,54 L 66,12 M 54,11 L 67,11 L 66,24' : 'M 30,12 L 84,54 M 84,41 L 85,55 L 71,55'} stroke={c} strokeWidth="3.800" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
} });

// sharp and blunt: the same pencil, before and after a lot of writing
const Pencil = ({ blunt }) => (
  <Go x={42} y={56} r={-45} s={1.05}>
    <I w={1.5} f="#f5a7b8" d="M -44,-9 H -36 V 9 H -44 Q -48,9 -48,4 V -4 Q -48,-9 -44,-9 Z" /><Ir x={-37} y={-9} w={7} h={18} r={0.5} f="#d5d9e4" p={1.5} /><Ir x={-30} y={-9} w={42} h={18} r={0.5} f="#ffc62e" p={1.5} /><L d="M -30,-3 H 12 M -30,3 H 12" w={1} c="#d99a1a" />
    {blunt ? <><I w={1.5} f="#f3dcb4" d="M 12,-9 L 21,-7 V 7 L 12,9 Z" /><I w={1.5} f="#4b5067" d="M 21,-7 Q 27,-6 27,0 Q 27,6 21,7 Z" /></> : <><I w={1.5} f="#f3dcb4" d="M 12,-9 L 40,0 L 12,9 Z" /><I w={1.2} f="#4b5067" d="M 29,-3.500 L 41,0 L 29,3.500 Z" /></>}
  </Go>
);

// everywhere and nowhere: the same map, full of pins or with none
const Pin = ({ x, y, s = 1, f = RED }) => <Go x={x} y={y} s={s}><I f={f} w={1.200} d="M 0,0 C -8,-9 -7,-19 0,-19 C 7,-19 8,-9 0,0 Z" /><Ic x={0} y={-12} r={2.600} f="#fff" w={0.9} /></Go>;
const Map = () => <><I w={1.4} f="#bfe3c4" d="M 6,30 L 34,22 V 82 L 6,90 Z" /><I w={1.4} f="#d9f0c8" d="M 34,22 L 62,30 V 90 L 34,82 Z" /><I w={1.4} f="#bfe3c4" d="M 62,30 L 90,22 V 82 L 62,90 Z" /><path d="M 7,70 C 22,60 30,76 42,66 C 54,56 68,70 89,54" stroke="#4fb2f4" strokeWidth="5" fill="none" opacity="0.7" /></>;

const sword = 'M -2.6,-34 L 0,-40 L 2.600,-34 V 4 H -2.600 Z';

export default {
  wide: { loop: 2.4, still: 0.25, art: (u) => gap(23, <><L d={`M ${30 - 2 * swell(u)},52 H ${66 + 2 * swell(u)} M ${37 - 2 * swell(u)},45 l -7.500,7 l 7.500,7 M ${59 + 2 * swell(u)},45 l 7.500,7 l -7.500,7`} c={GREEN} w={3.6} /></>) },
  narrow: { loop: 2.4, still: 0.25, art: (u) => gap(5, <L d={`M 3,10 H ${34 + 2 * swell(u)} M ${27 + 2 * swell(u)},4 l 7,6 l -7,6 M 93,10 H ${62 - 2 * swell(u)} M ${69 - 2 * swell(u)},4 l -7,6 l 7,6`} c={RED} w={3.6} />) },
  always: week([0, 1, 2, 3, 4, 5, 6]),
  often: week([0, 1, 3, 4, 6]),
  rarely: week([2]),
  never: week([]),
  enemy: { loop: 3, still: 0.2, art: (u) => (
    <>
      <Ground x={48} rx={42} />
      <Fig look={CAST.ben} s={0.205} at={[22, 91]} turn={-0.45} tilt={-4 + 1.500 * wave(u)} mood={{ smile: -5, w: 10, brow: -3, worry: -7, lidL: 0.7, lidR: 0.7, blush: 0.3 }} armL={{ to: [20, 262], bend: -1, hand: 'fist' }} armR={{ to: [-22, 254], bend: 1, hand: 'fist' }} />
      <Fig look={CAST.leo} s={0.205} at={[74, 91]} turn={0.45} tilt={4 - 1.500 * wave(u)} mood={{ smile: -5, w: 10, brow: -3, worry: -7, lidL: 0.7, lidR: 0.7, blush: 0.3 }} armL={{ to: [22, 254], bend: -1, hand: 'fist' }} armR={{ to: [-20, 262], bend: 1, hand: 'fist' }} />
      <Go x={48} y={22} s={1 + 0.1 * wave(u, 3)}><I f="#ffc62e" w={1.400} d="M 4,-17 L -8,3 H -1 L -5,18 L 9,-4 H 1 Z" /></Go>
    </>
  ) },
  'to-hate': { loop: 2.4, still: 0.25, art: (u) => (
    <>
      <Fig look={CAST.ana} bust s={0.32} at={[40, 98]} mood={{ smile: -7, w: 12, brow: -3, worry: -8, lidL: 0.75, lidR: 0.75, blush: 1.2 }} tilt={-4 + 4 * wave(u)}
        armL={{ to: [-26, 272], bend: -1, hand: 'fist', r: -110 }} armR={{ to: [26, 264], bend: 1, hand: 'fist', r: 110 }} />
      <Go x={75} y={24} s={1.6}><I f="#7f8296" w={0.7} d="M -0.700,7.500 C -14.500,-1 -8.500,-11 -0.700,-4.500 L 1.500,-1.500 L -1.800,1.500 L 0.800,4.200 Z" /><I f="#7f8296" w={0.7} t="translate(2 0.400) rotate(7)" d="M 0.800,7.500 C 14,-1 8,-11 0.400,-4.500 L 2.600,-1.500 L -0.700,1.500 L 1.800,4.200 Z" /></Go>
      <L d="M 12,14 l 5,5 m 0,-6 l -6,7 M 82,58 l 6,5 m 0,-6 l -6,7" c={RED} w={2.4} />
    </>
  ) },
  true: pic(() => <><Sum last={FOUR} c={GREEN} /><Tick x={48} y={73} s={1.35} /></>),
  false: pic(() => <><Sum last={FIVE} c={RED} /><Cross x={48} y={73} s={1.35} /></>),
  'to-arrive': { loop: 1.6, still: 0.05, art: (u) => (
    <>
      <Ground x={46} rx={42} /><Door x={60} h={62} w={30} open={0.9} room="#ffe08a" />
      <Go x={75} y={20 - 2.500 * Math.abs(wave(u))}><I f={RED} w={1.400} d="M 0,0 C -10,-10 -8,-19 0,-19 C 8,-19 10,-10 0,0 Z" /><Ic x={0} y={-11.500} r={3} f="#fff" /></Go>
      <Fig look={CAST.leo} s={0.2} at={[28, 91]} turn={0.7} {...walking(u, { arms: false })} mood={{ smile: 8, w: 13, open: 5, brow: 4, blush: 1 }} armL={{ to: [34, 306], bend: -1, hand: 'fist', back: false, held: <><I w={1.4} d="M 31,71 V 68 H 38 V 71" /><Ir x={27} y={71} w={15} h={11} r={1.5} f="#a0694f" /></> }} armR={{ to: [66, 176], bend: -1, hand: 'open', r: -150, back: true }} />
    </>
  ) },
  before: pic(() => <Then at={0} />),
  after: pic(() => <Then at={1} />),
  'to-answer': { loop: 3.2, still: 0.5, art: (u) => {
    const k = part(u, 0.15, 0.3) * (1 - part(u, 0.92, 1));
    return (
      <>
        <Bubble x={22} y={22} w={34} h={28} tail={[10, 46]} f="#d3e6f7"><Mark x={22} y={21.500} s={0.85} /></Bubble>
        <Fig look={CAST.sam} bust s={0.27} at={[48, 99]} mood={{ smile: 7, w: 13, open: 4, brow: 4, blush: 0.9 }} talk={u > 0.2 && u < 0.7 ? Math.abs(wave(u, 5)) : 0} tilt={2 * wave(u)} blink={blinkAt(u, 0.85)} armR={{ to: [66, 196], bend: 1, hand: 'open', r: -140 }} />
        <Go x={74} y={24} s={0.5 + 0.5 * k} o={Math.max(0.001, k)}><Bubble x={0} y={0} w={38} h={32} tail={[-12, 27]}><L d="M -10,0.500 L -3,7.500 L 10,-8" c={GREEN} w={5} /></Bubble></Go>
      </>
    );
  } },
  // holding the door open for someone, and its opposite: a tongue stuck out
  polite: { loop: 3, still: 0.5, art: (u) => {
    const b = swell(u);
    return (
      <>
        <Ground x={48} rx={42} />
        <Door x={4} h={70} w={26} open={1} room="#ffe08a" />
        <Fig look={CAST.raj} s={0.2} at={[40, 91]} turn={0.3} lean={6 * b} mood={{ smile: 8, w: 13, brow: 3, lidL: 1 - 0.5 * b, lidR: 1 - 0.5 * b, blush: 1 }} armL={{ to: [-74, 226], bend: -1, hand: 'flat', r: 90 }} armR={{ to: [10, 262], bend: 1, hand: 'flat', r: 80 }} />
        <Fig look={CAST.gran} s={0.185} at={[76, 91]} turn={-0.4} mood={{ smile: 9, w: 14, open: 5, brow: 4, blush: 1.2 }} tilt={-3 * b} />
        <Heart x={61} y={10 - 2 * b} s={0.6} />
      </>
    );
  } },
  rude: { loop: 2, still: 0.25, art: (u) => (
    <>
      <Fig look={{ ...CAST.leo, topColor: '#e0625c' }} bust s={0.34} at={[48, 99]} mood={{ smile: 3, w: 11, open: 0, brow: -1, worry: -7, lidL: 0.7, lidR: 0.7, blush: 0.8 }} tilt={6 * wave(u)}
        armL={{ to: [-54, 128], bend: -1, hand: 'open', r: 150 + 8 * wave(u, 2) }} armR={{ to: [54, 128], bend: 1, hand: 'open', r: 210 - 8 * wave(u, 2) }} />
      <OnFace at={[48, 99]} s={0.34}><I f="#f2736d" w={1.3} d="M 43.5,57 C 43,72 55,72 54.5,57 Z M 49,58 V 64" t={`rotate(${6 * wave(u)} 48 72)`} /></OnFace>
    </>
  ) },
  entrance: way(false),
  exit: way(true),
  alive: { loop: 3, still: 0.25, art: (u) => (
    <>
      <g transform={`rotate(${2.500 * wave(u)} 48 64)`}>
        <L d="M 48,64 V 34" w={5} /><L d="M 48,64 V 34" c={GREEN} w={2.800} /><I f={GREEN} w={1.400} d="M 48,56 C 36,56 31,48 30,42 C 40,42 47,46 48,56 Z M 48,50 C 60,50 65,42 66,36 C 56,36 49,40 48,50 Z" />
        {[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a} 48 22)`}><Ie x={48} y={11.500} rx={5.500} ry={8} f="#f2736d" w={1.300} /></g>)}<Ic x={48} y={22} r={6} f="#ffd23f" w={1.300} />
      </g>
      <Pot /><Ic x={84} y={14} r={6} f="#ffd23f" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a + 45 * u} 84 14)`} d="M 84,5 V 2.500" stroke="#f39a3c" strokeWidth="2" strokeLinecap="round" />)}
    </>
  ) },
  dead: pic(() => (
    <>
      <L d="M 48,64 C 48,44 50,30 60,30 C 68,30 70,38 70,44" w={5} /><L d="M 48,64 C 48,44 50,30 60,30 C 68,30 70,38 70,44" c="#a08660" w={2.800} /><I f="#b99c6e" w={1.400} d="M 48,54 C 40,50 34,54 31,62 C 38,62 45,62 48,54 Z M 49,44 C 42,38 35,40 32,47 C 39,48 46,50 49,44 Z" />
      {[-50, -18, 18, 50].map((a) => <g key={a} transform={`rotate(${a} 70 48)`}><Ie x={70} y={57} rx={3.400} ry={7} f="#a58d7c" w={1.300} /></g>)}<Ic x={70} y={48} r={5} f="#8a6f4a" w={1.300} />
      <Pot /><I f="#a58d7c" w={1.100} d="M 74,90 q 4,-6 9,-2 q -3,5 -9,2 Z M 18,90 q 3,-6 8,-3 q -2,5 -8,3 Z" />
    </>
  )),
  'to-accept': { loop: 2.8, still: 0.4, art: (u) => (
    <>
      <Fig look={CAST.mia} bust s={0.31} at={[42, 98]} mood={{ smile: 9, w: 15, open: 7, brow: 5, blush: 1.1 }} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)} armL={{ to: [-26, 262], bend: -1, hand: 'flat', r: -70 }} armR={{ to: [30, 262], bend: 1, hand: 'flat', r: 70 }} mid={<Gift x={42} y={90 - 1.500 * swell(u * 2)} s={1.05} />} />
      <Tick x={80} y={22} s={1.15} />
    </>
  ) },
  'to-refuse': { loop: 2.8, still: 0.1, art: (u) => (
    <>
      <Fig look={CAST.mia} bust s={0.31} at={[34, 98]} turn={-0.35 + 0.15 * wave(u)} mood={{ smile: -4, w: 11, lidL: 0.1, lidR: 0.1, brow: 2, blush: 0.5 }} tilt={-6} armR={{ to: [70, 206], bend: 1, hand: 'open', r: 190 }} armL={{ to: [-62, 262], bend: -1 }} />
      <Gift x={80} y={86} s={1.05} /><Cross x={80} y={22} s={1.15} />
    </>
  ) },
  deep: { loop: 3, still: 0.25, art: (u) => <><Pool top={30}><Go x={34} y={60 + 2 * wave(u)}><I f="#f39a3c" w={1.400} d="M -12,0 C -6,-9 6,-9 12,0 C 6,9 -6,9 -12,0 Z M 11,0 L 19,-7 V 7 Z" /><Ic x={-5} y={-2} r={1.300} f={INK} /><L d="M 1,-5 Q 4,0 1,5" c="#fff" w={2} /></Go>{[0, 0.5].map((d) => <Ic key={d} x={18} y={58 - 24 * ((u + d) % 1)} r={1.600} f="#fff" w={0.700} />)}</Pool><path d="M 64,36 V 74 M 56.500,43.500 L 64,35.500 L 71.500,43.500 M 56.500,67 L 64,75 L 71.500,67" stroke="#fff" strokeWidth="3.800" fill="none" strokeLinecap="round" strokeLinejoin="round" /></> },
  shallow: { loop: 3, still: 0.25, art: (u) => <><Pool top={70}><Fig look={{ ...CAST.max, bottoms: 'shorts' }} s={0.2} at={[36, 82]} mood={{ smile: 8, w: 14, open: 4, brow: 3, pitch: 2, blush: 1 }} tilt={4 * wave(u)} legL={{ noShoe: true }} legR={{ noShoe: true }} /></Pool><path d="M 68,58 V 68 M 62.500,62.500 L 68,68.500 L 73.500,62.500" stroke={RED} strokeWidth="3.200" fill="none" strokeLinecap="round" strokeLinejoin="round" /></> },
  first: row(0),
  last: row(3),
  war: pic(() => (
    <>
      <Ic x={48} y={46} r={36} f="#f5b0aa" w={0.001} />
      {[-1, 1].map((k) => <g key={k} transform={`translate(48 62) scale(${k} 1) rotate(45)`}><I w={1.400} f="#d5d9e4" d={sword} /><L d="M 0,-34 V 0" w={0.9} /><Ir x={-9} y={4} w={18} h={4.500} r={1.500} f="#ffc62e" p={1.400} /><Ir x={-2.400} y={8.500} w={4.800} h={12} r={1} f="#8a4b2a" p={1.400} /><Ic x={0} y={22.500} r={3} f="#ffc62e" /></g>)}
      <I f="#ffc62e" w={1.400} d="M 48,20 L 51,28 L 59,24 L 55,32 L 63,35 L 55,38 L 59,46 L 51,42 L 48,50 L 45,42 L 37,46 L 41,38 L 33,35 L 41,32 L 37,24 L 45,28 Z" />
    </>
  )),
  peace: { loop: 2.4, still: 0.1, art: (u) => {
    const k = Math.cos(u * Math.PI * 2);
    return (
      <>
        <Ic x={48} y={46} r={36} f="#a9dcff" w={0.001} />
        <g transform={`translate(0 ${1.500 * k})`}>
          <I w={1.500} f="#eef2fa" d={`M 48,46 C 52,${40 - 14 * k} 60,${30 - 18 * k} 72,${28 - 18 * k} C 76,40 68,52 56,54 Z`} />
          <I w={1.600} f="#fff" d="M 20,42 C 22,32 34,32 37,41 C 44,50 58,52 70,52 L 90,48 L 82,60 L 90,68 L 70,66 C 56,76 32,74 25,54 C 24,49 22,48 20,46 Z" /><I w={1.200} f="#ffc62e" d="M 21,41 L 12,46 L 22,47 Z" /><Ic x={28} y={41} r={1.500} f={INK} />
          <I w={1.500} f="#fff" d={`M 40,52 C 38,${40 - 16 * k} 42,${28 - 18 * k} 50,${22 - 16 * k} C 62,${32 - 10 * k} 66,46 58,58 C 50,62 43,60 40,52 Z`} />
          <L d="M 15,46 C 12,54 12,60 8,66" c="#2b7d50" w={2} />{[[12, 55, 40], [10, 61, -40], [14, 51, -50]].map(([x, y, r]) => <Go key={y} x={x} y={y} r={r}><I f={GREEN} w={0.9} d="M 0,0 C -3,-3 -3,-7 0,-10 C 3,-7 3,-3 0,0 Z" /></Go>)}
        </g>
      </>
    );
  } },
  'to-increase': bars(true),
  'to-decrease': bars(false),
  sharp: { loop: 2.400, still: 0.25, art: (u) => <><Pencil /><Star x={80} y={10} r={3 + 4 * swell(u)} /><L d="M 84,26 l 6,3 M 62,8 l -3,-5" c="#e09a1c" w={2.400} /></> },
  blunt: pic(() => <><Pencil blunt /></>),
  everywhere: { loop: 2.8, still: 0.3, art: (u) => <><Map />{[[17, 48], [30, 72], [46, 44], [52, 76], [70, 50], [80, 74], [84, 40], [14, 78], [34, 36], [64, 30]].map(([x, y], i) => <Pin key={x} x={x} y={y - 3 * Math.max(0, Math.sin((u * 2 - i / 10) * Math.PI * 2))} s={0.95} f={['#e8584d', '#4a90e2', '#ffc62e', '#7d62c9'][i % 4]} />)}</> },
  nowhere: { loop: 3.4, still: 0.25, art: (u) => <><Map /><Go x={48 + 12 * wave(u)} y={46 + 3 * wave(u, 2)}><L d="M 11,11 L 26,27" w={7} /><L d="M 11,11 L 26,27" w={4.400} c="#a0694f" /><Ic x={0} y={0} r={16} f="#fff" w={2.800} /><L d="M -6,-6 L 6,6 M 6,-6 L -6,6" c={RED} w={4.400} /></Go></> },
};
