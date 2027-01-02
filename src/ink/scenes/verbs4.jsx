import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, clamp, ease, keys, mix, swell, wave, OnFace } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, running, span, spot, walking } from './moves.js';
import { Book, Mug, Table } from './verbs1.jsx';
import { Box, Door, Gift } from './verbs2.jsx';

const Arrow = ({ d, f = '#3fa66a', w = 3.4, o }) => <path d={d} fill="none" stroke={f} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
export const Seat = ({ x, y = 91, f = '#a0694f' }) => <g><Ir x={x - 15} y={y - 41} w={4.5} h={41} r={1.5} f={f} /><Ir x={x + 7} y={y - 19} w={4} h={19} r={1} f={f} /><Ir x={x - 15} y={y - 22} w={27} h={5} r={1.5} f={f} /></g>;
// a figure on a Seat, turned to the right: hips on the seat, feet on the floor
export const sitting = { turn: 0.7, drop: 26, legL: { to: [52, 393], bend: 1 }, legR: { to: [62, 393], bend: 1 } };

export default {
  'to-leave': {
    loop: 3, still: 0.42,
    art: (u) => {
      const x = mix(26, 112, clamp(u / 0.85));
      const o = 1 - part(u, 0.72, 0.84);
      return (
        <>
          <Ground x={44} rx={36} />
          <Door x={6} h={66} w={30} open={0.62} room="#262b63" />
          <g opacity={u > 0.86 ? part(u, 0.88, 0.99) || 0.001 : 1}><Fig look={CAST.leo} s={0.2} at={[u > 0.86 ? 26 : x, 91]} turn={0.8} mood={{ smile: 5, w: 11, brow: 2, blush: 0.7 }} {...walking((u * 3) % 1)} armR={{ to: [30, 306], back: true }} /></g>
          {u < 0.86 && <Go x={x + 6} y={80} o={o || 0.001}><I d="M -2.500,-7 V -9.500 H 2.500 V -7" /><Ir x={-6} y={-7} w={12} h={9} r={1.500} f="#a0694f" /></Go>}
        </>
      );
    },
  },
  'to-put': {
    loop: 3, still: 0.5,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.35, 1], [0.5, 1], [0.75, 0], [1, 0]]);
      const at = [28, 91], s = 0.215;
      const bx = 68, by = mix(34, 62, k);
      const placed = u > 0.42 && u < 0.88;
      const h = placed ? [mix(100, 60, part(u, 0.5, 0.75)), mix(262, 280, part(u, 0.5, 0.75))] : [(bx - 10 - at[0] - 14 * (1 - k)) / s, 408 + (by - 6 - at[1]) / s];
      return (
        <>
          <Ground x={48} rx={40} />
          <Table x={50} w={42} y={62} />
          <Go x={placed ? bx : bx - 14 * (1 - k)} y={placed ? 62 : by} o={u > 0.88 ? 1 - part(u, 0.88, 0.94) || 0.001 : 1}><I f="#3fa66a" d="M 0,-15 C -8,-20 -9,-29 -7,-31 C -2,-29 0,-24 0,-15 C 0,-24 3,-30 8,-31 C 10,-28 7,-19 0,-15 Z" /><I d="M 0,-12 V -20" /><I f="#d9772b" d="M -7.500,-13 H 7.500 L 5.500,0 H -5.500 Z" /><Ir x={-8.500} y={-15.500} w={17} h={4} r={1} f="#f39a3c" /></Go>
          <Fig look={CAST.kim} s={s} at={at} turn={0.65} lean={7 * k * (placed ? 1 - part(u, 0.5, 0.75) : 1)} mood={{ smile: 6, w: 12, brow: 2, look: 1, blush: 0.8 }} armL={{ to: h, bend: -1, hand: 'flat', r: -90 }} armR={{ to: [h[0] + 4, h[1] - 6], bend: -1, back: true }} />
          <Arrow d={`M 84,${28 + 3 * wave(u)} v 14 m -5,-5 l 5,5 l 5,-5`} />
        </>
      );
    },
  },
  'to-keep': {
    loop: 3.4, still: 0.6,
    art: (u) => {
      const o = keys(u, [[0, 1], [0.32, 1], [0.48, 0], [0.86, 0], [1, 1]]);
      const drop = part(u, 0.06, 0.28);
      const lock = u > 0.5 && u < 0.88;
      return (
        <>
          <Ground x={48} rx={36} />
          <I f="#6b3a2e" d="M 14,52 H 82 V 60 H 14 Z" />
          <g transform={`translate(0 ${-9 * o}) `}><I f="#c98d55" d={`M 13,54 C 13,${36 - 9 * o} 19,${30 - 12 * o} 27,${30 - 12 * o} H 69 C 77,${30 - 12 * o} 83,${36 - 9 * o} 83,54 Z`} /><I d={`M 26,${30 - 12 * o} C 21,36 20,46 20,54 M 70,${30 - 12 * o} C 75,36 76,46 76,54`} w={3} c="#ffd23f" /></g>
          {u < 0.5 && [[34, 0], [48, 0.1], [62, 0.2]].map(([x, d], i) => <Ic key={i} x={x} y={mix(-9, 50, ease((u - d * 0.5) / 0.22))} r={6} f="#ffd23f" />)}
          <Ir x={13} y={54} w={70} h={35} r={2} f="#c98d55" /><I d="M 13,71 H 83" w={0.9} /><path d="M 20,55 V 88 M 76,55 V 88" stroke="#ffd23f" strokeWidth="4.600" /><I d="M 17.500,55 V 88 M 22.500,55 V 88 M 73.500,55 V 88 M 78.500,55 V 88" w={0.8} />
          <Go x={48} y={lock ? 60 : mix(66, 60, 1 - o)} s={1.1}><I w={2.600} d={lock ? 'M -5,-2 V -6 C -5,-12 5,-12 5,-6 V -2' : 'M -5,-2 V -8 C -5,-14 5,-14 5,-8 V -6'} /><Ir x={-8} y={-3} w={16} h={14} r={2.500} f="#ffd23f" /><Ic x={0} y={2.500} r={1.800} f={INK} /><I w={1.800} d="M 0,3 V 6.500" /></Go>
        </>
      );
    },
  },
  'to-let': {
    loop: 3.2, still: 0.5,
    art: (u) => {
      const o = keys(u, [[0, 0], [0.3, 1], [0.8, 1], [1, 0]]);
      return (
        <>
          <Ground x={48} rx={40} />
          <Door x={52} h={70} w={34} open={o} f="#4a90e2" room="#ffe08a" />
          <Fig look={CAST.raj} s={0.215} at={[28, 91]} turn={0.3} lean={-4 * o} mood={{ smile: 7, w: 13, open: 4 * o, brow: 3, blush: 0.8 }} blink={blinkAt(u, 0.7)}
            armR={{ to: [mix(60, 88, o), mix(290, 236, o)], bend: 1, hand: 'open', r: mix(-10, -110, o) }} armL={{ to: [mix(-60, -14, o), mix(300, 262, o)], bend: -1, hand: 'flat', r: mix(0, -80, o) }} />
          <Go x={70} y={10} s={0.55 + 0.35 * o} o={o || 0.001}><Ic x={0} y={0} r={10} f="#3fa66a" /><path d="M -4.500,0.500 L -1.300,4 L 5,-3.500" fill="none" stroke="#fff" strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round" /></Go>
        </>
      );
    },
  },
  'to-begin': {
    loop: 2.8, still: 0.3,
    art: (u) => {
      const go = part(u, 0.38, 0.95);
      const r = running((u * 4) % 1);
      const set = u < 0.38;
      return (
        <>
          <Ir x={-3} y={82} w={102} h={16} r={0} f="#e98b6a" /><path d="M 0,90.500 H 96" stroke="#fff" strokeWidth="1.600" /><path d="M 32,82.600 L 27,97 M 37,82.600 L 32,97" stroke="#fff" strokeWidth="2.600" />
          <I w={2.600} d="M 78,14 V 82" /><I f="#3fa66a" d={`M 78,14 Q ${62 + 2 * wave(u)},${10 + 2 * wave(u)} 50,15 V 35 Q ${62 + 2 * wave(u)},${30 + 2 * wave(u)} 78,34 Z`} /><path d={`M 61,20 L 65,18.500 V 30`} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g opacity={set ? part(u, 0, 0.08) || 0.001 : 1}>{set
            ? <Fig look={{ ...CAST.sam, bottoms: 'shorts', topColor: '#f5b700' }} s={0.185} at={[24, 92 + 0.6 * wave(u, 4)]} turn={0.85} drop={34} lean={30} tilt={-20} mood={{ smile: 2, w: 10, brow: -1, worry: -4, look: 1.4, blush: 0.8 }} legL={{ to: [34, 393], bend: 1 }} legR={{ to: [-52, 386], bend: 1, r: 40 }} armL={{ to: [84, 330], bend: -1, hand: 'fist' }} armR={{ to: [-20, 262], back: true, hand: 'fist' }} />
            : <Fig look={{ ...CAST.sam, bottoms: 'shorts', topColor: '#f5b700' }} s={0.185} at={[mix(24, 124, go * go), 92]} turn={0.85} mood={{ smile: 6, w: 12, open: 5, brow: 0, worry: -3, blush: 1 }} {...r} />}</g>
        </>
      );
    },
  },
  'to-start': {
    loop: 2.6, still: 0.42,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.3, 1], [0.42, 1], [0.6, 0], [1, 0]]);
      const on = u > 0.32 && u < 0.94;
      const y = 5 * k;
      return (
        <>
          <Ground x={42} rx={34} />
          <Ir x={8} y={62} w={68} h={27} r={5} f="#3b4290" />
          <I f="#b83d36" d={`M 20,62 V ${50 + y} H 64 V 62 Z`} /><Ie x={42} y={62} rx={22} ry={7} f="#b83d36" /><path d={`M 20.600,${50 + y} H 63.400 V 62 H 20.600 Z`} fill="#b83d36" />
          <Ie x={42} y={50 + y} rx={22} ry={8.500} f={on ? '#3fa66a' : '#e8584d'} /><I w={0.9} f="#fff" d={`M 38,${45.500 + y} L 49,${50 + y} L 38,${54.500 + y} Z`} />
          {on && <Speed c="#3fa66a" o={1 - part(u, 0.8, 0.94)} d="M 10,48 l -6,-3 M 16,38 l -4,-5 M 72,52 l 6,-2" />}
          <Go x={46} y={mix(26, 43, k)}>
            <I f="#e8b48c" d="M -4,4 C -5,7 2,8 2.500,4 L 4,-10 C 8,-8 12,-8 15,-10 C 20,-8 26,-12 27,-18 L 34,-32 L 16,-42 L 5,-28 C 0,-22 -1,-14 -4,4 Z" /><I w={0.9} d="M 4,-10 C 4,-14 6,-17 8,-18 M 9.500,-8.600 C 9.500,-13 11,-16 14,-17 M 15,-10 C 15,-13 17,-15 19,-15.500" />
            <I f="#f5b700" d="M 12,-46 L 38,-31 L 48,-56 L 24,-70 Z" />
          </Go>
        </>
      );
    },
  },
  'to-turn': {
    loop: 2.8, still: 0.4,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.4, 1], [0.6, 1], [1, 0]]);
      const a = mix(-10, 60, k);
      return (
        <>
          <Fig look={CAST.ben} bust s={0.3} at={[48, 88]} turn={0.5 * k} tilt={5 * k} mood={{ smile: 4, w: 11, brow: 2, look: 1.6 * k, blush: 0.6 }} blink={blinkAt(u, 0.85)} />
          <Go x={48} y={80} r={a}><circle r="19" fill="none" stroke={INK} strokeWidth="7" /><circle r="19" fill="none" stroke="#5a6480" strokeWidth="4.600" /><I f="#5a6480" d="M -17,-3 H 17 V 3 H 4 L 3,17 H -3 L -4,3 H -17 Z" /><Ic x={0} y={0} r={4.500} f="#8a94ab" />
            {[-1, 1].map((q) => <Go key={q} x={q * 19} y={-2} r={0}><Ie x={0} y={0} rx={4.600} ry={5.600} f="#e8b48c" /><I w={0.8} d="M -4,-1.500 H 1 M -4,1.500 H 1" /></Go>)}</Go>
          <Arrow w={3.600} d="M 14,40 C 14,14 58,4 80,26 m 1,-10 l -0.500,10.500 l -10,-0.500" o={0.45 + 0.55 * k} />
        </>
      );
    },
  },
  'to-show': {
    loop: 3, still: 0.3,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.zoe }} bust s={0.3} at={[27, 97]} turn={0.3} mood={{ smile: 8, w: 14, open: 7, brow: 4, blush: 1 }} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)}
          armR={{ to: [96 + 4 * wave(u, 2), 176 + 3 * wave(u, 2)], bend: 1, hand: 'open', r: -128 }} />
        <I d="M 74,8 L 62,16 M 74,8 L 86,16" /><Ir x={56} y={16} w={37} h={40} r={1.500} f="#c98d55" /><Ir x={60} y={20} w={29} h={32} r={0.5} f="#a9d8fb" />
        <path d="M 60.600,46 L 69,34 L 76,43 L 80,38 L 88.400,48 V 51.400 H 60.600 Z" fill="#3fa66a" /><Ic x={80} y={28} r={3.600} f="#ffd23f" w={0.8} /><Ir x={60} y={20} w={29} h={32} r={0.5} />
      </>
    ),
  },
  'to-move': {
    loop: 2.4, still: 0.12,
    art: (u) => {
      const w = walking((u * 2) % 1);
      return (
        <>
          <Ground x={44} rx={26} />
          <Speed d={`M ${8 + 3 * wave(u, 2)},48 H 18 M ${4 + 3 * wave(u, 2, 0.3)},60 H 14 M ${8 + 3 * wave(u, 2, 0.6)},72 H 17`} />
          <Fig look={CAST.ben} s={0.215} at={[40, 91]} turn={0.8} {...w} lean={-5} mood={{ smile: 3, w: 11, brow: 1, open: 2, blush: 1 }} mid={null}
            armL={{ to: [84, 268 + 3 * wave(u, 4)], bend: -1, hand: 'flat', r: -80 }} armR={{ to: [92, 274], bend: -1, back: true }} />
          <Box x={71} y={66 + 0.7 * wave(u, 4)} w={30} h={24} />
          <Go x={57} y={62 + 0.7 * wave(u, 4)}><I f="#e8b48c" d="M -2,-4 C 3,-6 9,-4 9,-1.500 C 9,2 3,3 -2,3 Z" /><I w={0.8} d="M 3,-1.500 H 8.500 M 3,0.800 H 8" /></Go>
          <Go x={71} y={42 + 0.7 * wave(u, 4)}><I w={2} d="M 0,0 V -9" /><I f="#ffd23f" d="M -4,-9 L -7,0 H 7 L 4,-9 Z" t="translate(0 -9)" /></Go>
        </>
      );
    },
  },
  'to-believe': {
    loop: 3.6, still: 0.3,
    art: (u) => (
      <>
        <g opacity={0.6 + 0.3 * swell(u)}><circle cx="48" cy="44" r={36 + 1.500 * swell(u)} fill="#ffe9a8" /></g>
        {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI * (0.1 + i * 0.1); const r = 40 + 2 * swell(u * 2); return <path key={i} d={`M ${48 + Math.cos(a) * r},${44 + Math.sin(a) * r} l ${Math.cos(a) * 4},${Math.sin(a) * 4}`} stroke="#e09a1c" strokeWidth="2.200" strokeLinecap="round" />; })}
        <Fig look={{ ...CAST.leo, topColor: '#7d62c9' }} bust s={0.315} at={[48, 97]} nod={-2} mood={{ smile: 5, w: 11, lidL: 0, lidR: 0, brow: 3, worry: 2, blush: 0.9 }}
          armL={{ to: [-5, 226], bend: -1, hand: 'flat', r: -174 }} armR={{ to: [7, 226], bend: 1, hand: 'flat', r: 174 }} />
      </>
    ),
  },
  'to-bring': {
    loop: 2.4, still: 0.1,
    art: (u) => (
      <>
        <Ground x={48} rx={42} />
        <Fig look={CAST.zoe} s={0.205} at={[23, 91]} turn={0.75} {...walking((u * 2) % 1)} mood={{ smile: 8, w: 14, open: 6, brow: 3, blush: 1 }} armL={{ to: [92, 268], bend: -1, hand: 'flat', r: -86 }} armR={{ to: [92, 262], bend: -1, back: true }} />
        <Gift x={50} y={63 + 0.8 * wave(u, 4)} s={1.05} f="#7d62c9" />
        <Fig look={CAST.gran} s={0.195} at={[79, 91]} turn={-0.6} mood={{ smile: 8, w: 14, open: 6, brow: 6, blush: 1.1 }} armR={{ to: [-28, 232 - 6 * swell(u)], bend: 1, hand: 'open', r: 150 }} armL={{ to: [-40, 240 - 6 * swell(u)], bend: -1, hand: 'open', r: 150, back: true }} />
      </>
    ),
  },
  'to-sit': {
    loop: 3.6, still: 0.6,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.12, 0], [0.42, 1], [0.86, 1], [1, 0]]);
      return (
        <>
          <Ground x={48} rx={26} />
          <Seat x={42} />
          <Fig look={CAST.raj} s={0.21} at={[mix(50, 42, k), 91]} turn={0.7} drop={mix(0, 32, k)} dx={0} lean={18 * Math.sin(k * Math.PI)} mood={{ smile: mix(3, 7, k), w: 12, brow: 2, blush: 0.7 }} blink={blinkAt(u, 0.7)}
            legL={{ to: [mix(-2, 46, k), 393], bend: 1 }} legR={{ to: [mix(8, 56, k), 393], bend: 1 }} armL={{ to: [mix(20, 50, k), mix(300, 304, k)], bend: -1, hand: 'flat' }} armR={{ to: [mix(24, 60, k), 302], bend: -1, back: true }} />
        </>
      );
    },
  },
  'to-stand': {
    loop: 3.6, still: 0.6,
    art: (u) => {
      const k = 1 - keys(u, [[0, 0], [0.12, 0], [0.42, 1], [0.86, 1], [1, 0]]);
      return (
        <>
          <Ground x={46} rx={26} />
          <Seat x={34} />
          <Fig look={CAST.eva} s={0.21} at={[mix(48, 34, k), 91]} turn={0.7} drop={mix(0, 32, k)} lean={18 * Math.sin(k * Math.PI)} mood={{ smile: 6, w: 12, brow: 3, blush: 0.7 }} blink={blinkAt(u, 0.7)}
            legL={{ to: [mix(-4, 46, k), 393], bend: 1 }} legR={{ to: [mix(10, 56, k), 393], bend: 1 }} armL={{ to: [mix(6, 50, k), mix(306, 304, k)], bend: -1 }} armR={{ to: [mix(24, 60, k), 302], bend: -1, back: true }} />
          <Arrow d={`M 82,${66 - 4 * (1 - k)} V ${34 - 4 * (1 - k)} m -7,7 l 7,-7 l 7,7`} />
        </>
      );
    },
  },
  'to-lose': {
    loop: 3.4, still: 0.35,
    art: (u) => {
      const f = keys(u, [[0, 0], [0.12, 0], [0.34, 1], [1, 1]]);
      const o = 1 - part(u, 0.9, 1) || 0.001;
      return (
        <>
          <Ground x={48} rx={36} />
          <Fig look={CAST.mia} s={0.215} at={[58, 91]} turn={0.7} {...walking((u * 3) % 1)} mood={{ smile: 5, w: 11, brow: 2, blush: 0.7 }} />
          <Go x={mix(42, 24, f)} y={mix(62, 86, f * f)} r={f * 300} o={o}><Ic x={-5} y={0} r={4} f="#ffd23f" /><Ic x={-5} y={0} r={1.400} f="#fff" /><I f="#ffd23f" d="M -1.200,-1.300 H 9 V 4 H 6.500 V 1.300 H 4.500 V 3.200 H 2.500 V 1.300 H -1.200 Z" /></Go>
          {f > 0.95 && <g opacity={o}><Mark x={17} y={56 + wave(u, 2)} s={0.8} f="#e8584d" /><Speed c="#e09a1c" d="M 12,80 l -4,-2 M 34,78 l 3,-3" /></g>}
        </>
      );
    },
  },
  'to-talk': {
    loop: 4, still: 0.3,
    art: (u) => {
      const a = u < 0.48, one = span(u, 0.02, 0.1, 0.42, 0.5), two = span(u, 0.5, 0.58, 0.92, 0.99);
      return (
        <>
          <Fig look={CAST.kim} bust s={0.24} at={[24, 97]} turn={0.5} mood={{ smile: 6, w: 11, brow: a ? 4 : 1, blush: 0.8 }} talk={a ? Math.abs(wave(u, 6)) : 0} tilt={2 * wave(u, 2)} armL={{ to: [66, a ? 220 + 8 * wave(u, 4) : 262], bend: -1, hand: 'open', r: -120, back: false }} />
          <Fig look={CAST.sam} bust s={0.24} at={[72, 97]} turn={-0.5} mood={{ smile: 6, w: 11, brow: a ? 1 : 4, blush: 0.8 }} talk={a ? 0 : Math.abs(wave(u, 6))} tilt={-2 * wave(u, 2)} />
          <Go x={24} y={16} s={0.7 + 0.3 * one} o={0.18 + 0.82 * one}><Bubble x={0} y={0} w={34} h={20} tail={[2, 18]} f="#a9d8fb"><path d="M -10,-3 H 10 M -10,3 H 3" stroke="#1f5c99" strokeWidth="2.600" strokeLinecap="round" /></Bubble></Go>
          <Go x={72} y={16} s={0.7 + 0.3 * two} o={0.18 + 0.82 * two}><Bubble x={0} y={0} w={34} h={20} tail={[-2, 18]} f="#ffc7c0"><path d="M -10,-3 H 10 M -10,3 H 5" stroke="#b83d36" strokeWidth="2.600" strokeLinecap="round" /></Bubble></Go>
        </>
      );
    },
  },
  'to-cry': {
    loop: 2, still: 0.4,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.max, topColor: '#62a5ee' }} bust s={0.35} at={[48, 97]} mood={{ smile: -7, w: 13, open: 9 + 2 * wave(u, 2), lidL: 0, lidR: 0, brow: 3, worry: 7, pitch: 3, blush: 1.4 }} tilt={3 * wave(u, 2)} />
        <OnFace s={0.35} at={[48, 97]}>{[-1, 1].map((k) => <g key={k}><path d={`M ${49 + k * 7.500},${50} C ${49 + k * 11},56 ${49 + k * 12},63 ${49 + k * 12},69`} fill="none" stroke="#62bdf7" strokeWidth="3.600" strokeLinecap="round" />
          {[0, 0.5].map((d) => { const v = (u * 2 + d) % 1; return <I key={d} f="#7dc4f5" w={0.9} o={1 - v * v} d={`M ${49 + k * (12 + 12 * v)},${66 - 8 * Math.sin(v * 3) + 26 * v * v} q 3.400,4.600 0,6.600 q -3.400,-2 0,-6.600 Z`} />; })}</g>)}</OnFace>
      </>
    ),
  },
  'to-win': {
    loop: 1.8, still: 0.12,
    art: (u) => {
      const j = Math.abs(wave(u, 1));
      return (
        <>
          <Fig look={{ ...CAST.leo, topColor: '#3fa66a' }} bust s={0.29} at={[38, 98 - 4 * j]} mood={{ smile: 9, w: 16, open: 13, lidL: 0, lidR: 0, arc: 1, brow: 6, blush: 1.2 }}
            armL={{ to: [-88, 138], bend: -1, hand: 'fist', r: 180 }}
            armR={{ to: [92, 124], bend: 1, hand: 'fist', r: 176, held: (
              <Go x={65.500} y={42 - 4 * j} s={1.05}><I w={2.600} d="M -9,-14 H -15 C -16,-5 -12,-1 -7,-1 M 9,-14 H 15 C 16,-5 12,-1 7,-1" /><I f="#ffd23f" d="M -10,-18 H 10 C 10,-6 8,2 2,4 V 14 H -2 V 4 C -8,2 -10,-6 -10,-18 Z" /><I f="#a0694f" d="M -6,14 H 6 V 20 H -6 Z" /><Star x={0} y={-8.500} r={4} f="#fff6c9" /></Go>
            ) }} />
          {Array.from({ length: 10 }, (_, i) => { const v = (u + i * 0.37) % 1; return <rect key={i} x={6 + ((i * 29) % 84)} y={2 + v * 84} width="3.600" height="2.400" rx="0.500" transform={`rotate(${v * 360 + i * 40} ${8 + ((i * 29) % 84)} ${3 + v * 84})`} fill={['#e8584d', '#4a90e2', '#ffd23f', '#7d62c9', '#3fa66a'][i % 5]} opacity={Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  'to-push': {
    loop: 2.2, still: 0.3,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.5, 1], [1, 0]]);
      const shake = 0.5 * wave(u, 8) * (u < 0.5 ? 1 : 0);
      const dx = 7 * k;
      const w = walking((u * 2) % 1, { reach: 26, arms: false });
      return (
        <>
          <Ground x={48} rx={42} />
          <Fig look={{ ...CAST.leo, topColor: '#e8584d' }} s={0.215} at={[20 + dx, 91]} turn={0.8} drop={12} lean={26} tilt={-12} mood={{ smile: -2, w: 11, open: 3, brow: -2, worry: -5, blush: 1.4 }} legL={{ to: [w.legL.to[0] - 34, w.legL.to[1]], r: w.legL.r }} legR={{ to: [w.legR.to[0] - 34, w.legR.to[1]], r: w.legR.r }}
            armL={{ to: [116, 246], bend: -1, hand: 'flat', r: -170 }} armR={{ to: [116, 236], bend: -1, hand: 'flat', r: -170, back: true }} />
          <g transform={`translate(${dx + shake} 0)`}><Ir x={48} y={46} w={38} h={44} r={1.500} f="#d9a066" /><I d="M 52,50 H 82 V 86 H 52 Z M 52,50 L 82,86 M 82,50 L 52,86" w={1} /></g>
          <Arrow d={`M ${54 + dx},30 H ${78 + dx} m -7,-7 l 7,7 l -7,7`} />
        </>
      );
    },
  },
  'to-pull': {
    loop: 2.2, still: 0.3,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.5, 1], [1, 0]]);
      const dx = 6 * k;
      const w = walking((u * 2) % 1, { reach: 26, arms: false });
      return (
        <>
          <Ground x={48} rx={42} />
          <I w={2.400} c="#a0694f" d={`M ${32 + dx},78 L ${47 + dx},63`} />
          <g transform={`translate(${dx} 0)`}><Ir x={1} y={64} w={33} h={17} r={2} f="#e8584d" /><Ic x={6} y={60} r={5} f="#ffd23f" /><Box x={20} y={64.500} w={17} h={14} />{[9, 27].map((x) => <Go key={x} x={x} y={85} r={k * 90}><Ic x={0} y={0} r={5.500} f="#3a3a46" /><Ic x={0} y={0} r={2} f="#d5d9e4" /><I w={0.8} d="M -2,0 H 2" /></Go>)}</g>
          <Fig look={{ ...CAST.zoe }} s={0.205} at={[63 + dx, 91]} turn={0.8} drop={10} lean={17} mood={{ smile: 1, w: 11, open: 3, brow: -1, worry: -4, blush: 1.4 }} legL={{ to: [w.legL.to[0] - 10, w.legL.to[1]], r: w.legL.r }} legR={{ to: [w.legR.to[0] - 10, w.legR.to[1]], r: w.legR.r }}
            armL={{ to: [-78, 272], bend: -1, hand: 'fist', r: 60 }} armR={{ to: [40, 280], bend: -1, back: true, hand: 'fist' }} />
          <Arrow d={`M ${30 + dx},28 H ${48 + dx} m -7,-7 l 7,7 l -7,7`} />
        </>
      );
    },
  },
  'to-finish': {
    loop: 2.6, still: 0.64,
    art: (u) => {
      const x = mix(-14, 50, clamp(u / 0.5));
      const done = u > 0.5;
      const j = done ? Math.abs(Math.sin((u - 0.5) * 4 * Math.PI)) : 0;
      const o = 1 - part(u, 0.93, 1) || 0.001;
      const check = <g>{Array.from({ length: 9 }, (_, i) => [0, 1].map((r) => <rect key={`${i}${r}`} x={20 + i * 6.200} y={8 + r * 6.200} width="6.200" height="6.200" fill={(i + r) % 2 ? '#fff' : INK} />))}<Ir x={20} y={8} w={55.800} h={12.400} r={0.5} /></g>;
      return (
        <>
          <Ir x={-3} y={84} w={102} h={14} r={0} f="#e98b6a" />
          <I w={3} d="M 20,8 V 86 M 76,8 V 86" />{check}
          <g opacity={o}>{done
            ? <Fig look={{ ...CAST.max, bottoms: 'shorts' }} s={0.19} at={[50, 91 - 6 * j]} mood={{ smile: 9, w: 15, open: 12, lidL: 0, lidR: 0, arc: 1, brow: 6, blush: 1.2 }} armL={{ to: [-84, 128], bend: -1, hand: 'fist' }} armR={{ to: [86, 128], bend: 1, hand: 'fist' }} legL={{ to: [-24, 393 - 0 * j] }} legR={{ to: [24, 393] }} />
            : <Fig look={{ ...CAST.max, bottoms: 'shorts' }} s={0.19} at={[x, 91]} turn={0.85} mood={{ smile: 7, w: 13, open: 9, brow: 2, blush: 1.2 }} {...running((u * 4) % 1)} />}</g>
          {done ? <I w={2.200} c="#e8584d" o={o} d={`M 34,${63 - 3 * j} Q 50,${70 - 5 * j} 66,${62 - 3 * j} L 72,${68 + 2 * j} M 34,${63 - 3 * j} L 28,${70 + 2 * j}`} /> : <I w={2.200} c="#e8584d" d="M 20,60 H 76" />}
        </>
      );
    },
  },
};
