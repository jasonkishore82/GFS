import Fig, { Bubble, Bulb, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Note, Speed, Star, clamp, ease, keys, mix, swell, wave, Behind } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, running, span, spot, walking } from './moves.js';

const Steam = ({ x, y, u, o = 0.7 }) => [0, 0.5].map((d) => { const v = (u * 2 + d) % 1; return <path key={d} d={`M ${x + d * 6 - 1.5},${y - v * 9} q -2.500,-2.500 0,-5 q 2.500,-2.500 0,-5`} fill="none" stroke="#8a94ab" strokeWidth="1.6" strokeLinecap="round" opacity={o * Math.sin(v * Math.PI)} />; });

export const Table = ({ y = 74, x = 4, w = 88, f = '#d9a066', legs = true }) => (
  <g>
    {legs && <Ir x={x + 6} y={y + 3} w={5} h={92 - y - 3} r={1} f="#b97f45" />}
    {legs && <Ir x={x + w - 11} y={y + 3} w={5} h={92 - y - 3} r={1} f="#b97f45" />}
    <Ir x={x} y={y} w={w} h={5.5} r={2} f={f} />
  </g>
);
export const Mug = ({ x, y, f = '#e8584d', s = 1 }) => <Go x={x} y={y} s={s}><I d="M 5.500,-6.500 C 11,-7 11,1.500 5,0.500" w={2.6} /><I d="M 5.500,-6.500 C 11,-7 11,1.500 5,0.500" w={1} c={f} /><I f={f} d="M -6,-9 H 6 L 5,2 Q 4.800,4 2.600,4 H -2.600 Q -4.800,4 -5,2 Z" /></Go>;
export const Book = ({ x, y, s = 1, f = '#1f5c99', open = true }) => (open
  ? <Go x={x} y={y} s={s}><I f={f} d="M -16,-9 L 0,-6 L 16,-9 V 9 L 0,12 L -16,9 Z" /><I f="#fff" d="M -14,-10.500 Q -6,-11 0,-7 Q 6,-11 14,-10.500 V 6.500 Q 6,6 0,10 Q -6,6 -14,6.500 Z M 0,-7 V 10" /></Go>
  : <Go x={x} y={y} s={s}><Ir x={-7} y={-9} w={14} h={18} r={1.5} f={f} /><I d="M -4.500,-9 V 9" /></Go>);

export default {
  'to-eat': {
    loop: 3, still: 0.42,
    art: (u) => {
      const up = keys(u, [[0, 0], [0.32, 1], [0.48, 1], [0.7, 0], [1, 0]]);
      const chew = u > 0.52 ? Math.abs(Math.sin((u - 0.52) * 26)) * 5 : 0;
      const at = [46, 88], s = 0.3;
      const hx = mix(66, 40, up), hy = mix(268, 176, up);
      const q = spot(at, s, true)(hx, hy);
      return (
        <>
          <Behind y={84}><Fig look={CAST.max} bust s={s} at={at} mood={{ smile: 5, w: 12, open: up > 0.5 && u < 0.5 ? 15 * up : chew, brow: 2, blush: 0.9 }} blink={blinkAt(u, 0.8)}
            armL={{ to: [-84, 292], raw: true, hand: 'fist' }}
            armR={{ to: [hx, hy], bend: 1, hand: 'fist', r: mix(150, 118, up), held: <Go x={q[0]} y={q[1]} r={mix(-34, -72, up)}><I d="M 0,6 V -8" w={3} /><I d="M 0,6 V -8" w={1.2} c="#d5d9e4" /><Ie x={0} y={-11} rx={3.2} ry={4.4} f="#d5d9e4" />{(u < 0.46) && <Ic x={0} y={-12} r={2.6} f="#f39a3c" />}</Go> }} /></Behind>
          <Table y={82} legs={false} />
          <I f="#fff" d="M 26,72 H 64 C 63,79 57,82.500 45,82.500 C 33,82.500 27,79 26,72 Z" />
          <I f="#f39a3c" d="M 27,72 Q 32,66 37,69 Q 42,64 47,68 Q 53,64 57,69 Q 61,67 63,72 Z" />
          <Steam x={32} y={64} u={u} />
        </>
      );
    },
  },

  'to-drink': {
    loop: 3.4, still: 0.45,
    art: (u) => {
      const up = keys(u, [[0, 0], [0.3, 1], [0.62, 1], [0.85, 0], [1, 0]]);
      const at = [46, 97], s = 0.33;
      const h = [mix(52, 30, up), mix(236, 182, up)];
      const q = spot(at, s, true)(h[0], h[1]);
      const level = keys(u, [[0, 1], [0.32, 1], [0.62, 0.35], [0.85, 0.35], [0.95, 1], [1, 1]]);
      return (
        <Fig look={CAST.ana} bust s={s} at={at} nod={-5 * up} tilt={-6 * up} mood={{ smile: 3, w: mix(12, 6, up), lidL: 1 - 0.9 * up, lidR: 1 - 0.9 * up, arc: 0.6, brow: 2, blush: 0.9 }}
          armR={{ to: h, bend: 1, hand: 'fist', r: mix(-108, -118, up), held: (
            <Go x={q[0] - 3.5} y={q[1] - 4} r={-34 * up}>
              <I f="#ffffff" o={0.95} d="M -6,-10 H 6 L 4.800,9 Q 4.700,10.500 3,10.500 H -3 Q -4.700,10.500 -4.800,9 Z" />
              <path d={`M ${-5.2 + (1 - level) * 0.5},${9 - 15 * level} L ${5.2 - (1 - level) * 0.5},${9 - 15 * level - 3 * up} L 4.200,9 Q 4.100,9.800 3,9.800 H -3 Q -4.100,9.800 -4.200,9 Z`} fill="#62bdf7" />
              <I d="M -6,-10 H 6 L 4.800,9 Q 4.700,10.500 3,10.500 H -3 Q -4.700,10.500 -4.800,9 Z" />
            </Go>
          ) }} />
      );
    },
  },

  'to-sleep': {
    loop: 4.4, still: 0.7,
    art: (u) => {
      const b = swell(u);
      return (
        <>
          <Ground y={90} rx={42} />
          <Ir x={3} y={42} w={6} h={46} r={2} f="#a0694f" />
          <Ir x={87} y={56} w={6} h={32} r={2} f="#a0694f" />
          <Ir x={7} y={70} w={82} h={11} r={2} f="#c98d55" />
          <I f="#fff" d="M 10,60 Q 10,55 16,55.500 L 34,57 Q 38,58 37,63 L 36,70 H 11 Z" />
          <Go x={27} y={56.500} r={-74}><Fig look={{ ...CAST.leo, hair: 'swept' }} bust bare s={0.235} at={[0, 32]} mood={{ smile: 3, open: 2 + 3 * b, w: 5, lidL: 0, lidR: 0, brow: 1, blush: 0.9 }} /></Go>
          <I f="#62a5ee" d={`M 38,72 C 36,64 41,${59 - 1.6 * b} 50,${57.5 - 2.4 * b} C 62,${56 - 2 * b} 78,58 86,62 Q 89,64 89,76 H 38 Z`} />
          <I f="#d8eafc" d={`M 38,72 C 36,64 40,${59.500 - 1.6 * b} 47,${58 - 2.4 * b} L 51,73 Q 44,76 38,76 Z`} />
          {[0, 1, 2].map((i) => { const v = (u + i / 3) % 1; return <g key={i} transform={`translate(${44 + v * 22 + 2 * Math.sin(v * 7)} ${42 - v * 30}) scale(${0.5 + v * 0.8})`} opacity={Math.sin(v * Math.PI)}><path d="M -4.500,-5 H 4.500 L -4.500,5 H 4.500" fill="none" stroke="#5d4fa6" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>; })}
        </>
      );
    },
  },

  'to-speak': {
    loop: 3, still: 0.32,
    art: (u) => (
      <>
        <Fig look={CAST.raj} bust s={0.3} at={[33, 97]} turn={0.25} mood={{ smile: 3, w: 11, brow: 3, blush: 0.6 }} talk={Math.abs(wave(u, 3.5)) * (u < 0.94 ? 1 : 0.2)} tilt={3 * wave(u, 2)} blink={blinkAt(u, 0.6)}
          armR={{ to: [82 + 5 * wave(u, 2), 224 + 6 * wave(u, 2, 0.2)], bend: 1, hand: 'open', r: -150 + 10 * wave(u, 2) }} />
        <Bubble x={72} y={20} w={40} h={27} tail={[54, 47]} f="#fff">
          {[0, 1, 2].map((i) => { const k = clamp((u - 0.08 - i * 0.22) / 0.2); const w = [26, 26, 15][i]; return k > 0 && <path key={i} d={`M 59,${13.500 + i * 6.500} h ${w * k * (u > 0.94 ? 0.001 : 1) + 0.01}`} stroke={['#1f5c99', '#62a5ee', '#1f5c99'][i]} strokeWidth="3" strokeLinecap="round" />; })}
        </Bubble>
      </>
    ),
  },

  'to-read': {
    loop: 5, still: 0.1,
    art: (u) => {
      const flip = part(u, 0.62, 0.8);
      const look = u < 0.6 ? 1.5 * Math.sin(u * 32) : 0;
      return (
        <>
          <Fig look={CAST.kim} bust s={0.325} at={[48, 86]} nod={6} mood={{ smile: 5, w: 11, lidL: 0.62, lidR: 0.62, brow: 1, look, blush: 0.7 }}
            armL={{ to: [-70, 290], bend: -1 }} armR={{ to: [70, 290], bend: 1 }} />
          <Book x={48} y={80} s={1.75} f="#e8584d" />
          <I f="#f3cba6" d="M 18,79 C 22,75.500 28,76.500 28,79 C 28,81 24,81 22,82.500 C 25,83 25,86 22,86.500 C 24,88 22,90.500 19,90 Z M 78,79 C 74,75.500 68,76.500 68,79 C 68,81 72,81 74,82.500 C 71,83 71,86 74,86.500 C 72,88 74,90.500 77,90 Z" />
          {[0, 1, 2].map((i) => <path key={i} d={`M 28,${70 + i * 5} q 9,-0.500 15,2.500 M 53,${72.500 + i * 5} q 6,-3 15,-2.500`} fill="none" stroke="#a7b3cc" strokeWidth="1.5" strokeLinecap="round" />)}
          {flip > 0 && flip < 1 && <I f="#f4f6fb" d={`M 48,68 Q ${48 + 13 * Math.cos(flip * Math.PI)},${61 - 9 * Math.sin(flip * Math.PI)} ${48 + 24 * Math.cos(flip * Math.PI)},${62 - 10 * Math.sin(flip * Math.PI)} V ${91.500 - 10 * Math.sin(flip * Math.PI)} Q ${48 + 13 * Math.cos(flip * Math.PI)},${90 - 9 * Math.sin(flip * Math.PI)} 48,97.500 Z`} />}
        </>
      );
    },
  },

  'to-write': {
    loop: 3.6, still: 0.62,
    art: (u) => {
      const k = clamp(u / 0.82);
      const line = Math.min(1.999, k * 2);
      const row = Math.floor(line);
      const x = u > 0.82 ? mix(46, 16, part(u, 0.84, 0.98)) : 16 + (line - row) * 30;
      const y = (u > 0.82 ? mix(68, 58, part(u, 0.84, 0.98)) : 58 + row * 10) + 1.6 * Math.sin(u * 90) * (u < 0.82 ? 1 : 0);
      const ink = (n) => { const to = n < row || u > 0.82 ? 30 : n === row ? (line - row) * 30 : 0; let d = `M 16,${58 + n * 10}`; for (let i = 1; i <= to; i++) d += ` L ${16 + i},${(58 + n * 10 + 1.8 * Math.sin(i * 1.7)).toFixed(1)}`; return d; };
      const fade = 1 - part(u, 0.9, 0.99);
      return (
        <>
          <I f="#fff" d="M 8,34 L 60,34 L 64,88 L 4,88 Z" />
          <path d="M 15,43 H 40" stroke="#a7b3cc" strokeWidth="2.4" strokeLinecap="round" />
          <path d={ink(0)} fill="none" stroke="#1f5c99" strokeWidth="2" strokeLinecap="round" opacity={fade} />
          {(row > 0 || u > 0.82) && <path d={ink(1)} fill="none" stroke="#1f5c99" strokeWidth="2" strokeLinecap="round" opacity={fade} />}
          <Go x={x} y={y}>
            <I f="#ffd23f" d="M 0,0 L 2.500,-7.500 L 24,-34 L 30.500,-28.800 L 7.500,-3 Z" />
            <I f="#f6d2b5" d="M 0,0 L 2.500,-7.500 L 7.500,-3 Z" /><I f={INK} d="M 0,0 L 0.900,-2.700 L 2.700,-1.100 Z" />
            <I f="#f2736d" d="M 24,-34 L 27,-37.500 Q 30,-39 33,-36.500 Q 35,-34 33.500,-32 L 30.500,-28.800 Z" />
            <I f="#f3cba6" d="M 62,-2 L 40,-12 C 30,-14 24,-12 18,-13 C 13,-15 11,-20 13,-22 C 15,-24 18,-20 22,-19 C 21,-24 24,-27 28,-24 L 46,-24 L 66,-20 Z" />
            <I d="M 13,-12 C 17,-7 23,-8 28,-9 M 16,-13.500 C 20,-10 27,-11 33,-13" />
            <I f="#e8508a" d="M 44,-28 L 70,-24 V 4 L 40,-8 Z" />
          </Go>
        </>
      );
    },
  },

  'to-look': {
    loop: 3.6, still: 0.3,
    art: (u) => {
      const x = keys(u, [[0, 0], [0.25, 1], [0.5, 1], [0.75, 0], [1, 0]]);
      return (
        <>
          <Fig look={CAST.sam} bust s={0.3} at={[36, 97]} turn={mix(0.3, 0.75, x)} mood={{ smile: 4, w: 10, brow: 4, look: 1.6, blush: 0.6 }} tilt={-3} blink={blinkAt(u, 0.62)}
            armR={{ to: [82, 66], raw: true, len: 1.5, bend: 1, hand: 'flat', r: 80, back: false }} />
          {[-1, 0, 1].map((i) => <path key={i} d={`M ${60},${66 + i * 1.5} L ${72},${60 + i * 7}`} opacity={0} />)}
          <Star x={82} y={24} r={8.5 + swell(u * 2) * 1.2} />
          <path d="M 61,60 L 74,34" fill="none" stroke="#6d7fae" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0.1 5" strokeDashoffset={-u * 30} />
        </>
      );
    },
  },

  'to-see': {
    loop: 4, still: 0.3,
    art: (u) => {
      const lift = part(u, 0.02, 0.16) * (1 - part(u, 0.84, 0.98));
      const y = mix(266, 118, lift);
      const at = [40, 97], s = 0.32;
      const b = spot(at, s, true)(2, y - 4);
      return (
        <>
          <Fig look={{ ...CAST.eva, hair: 'layered' }} bust s={s} at={at} mood={{ smile: 7, w: 13, brow: 5, open: 4 * lift, blush: 0.9 }}
            armL={{ to: [-34, y + 8], bend: -1, hand: 'fist', r: mix(-90, -160, lift) }} armR={{ to: [38, y + 8], bend: 1, hand: 'fist', r: mix(90, 160, lift), }} />
          <Go x={b[0]} y={b[1]}>
            <Ir x={-2.5} y={-5} w={5} h={6} f="#3b4290" />
            {[-1, 1].map((k) => <g key={k}><I f="#262b63" d={`M ${k * 2},-7 H ${k * 9} L ${k * 12},6 H ${k * 1.500} Z`} /><Ic x={k * 6.700} y={6} r={5.2} f="#7dc4f5" /><path d={`M ${k * 6.700 - 2.500},4.500 q 1,-2 3,-2`} stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" /></g>)}
          </Go>
          <g opacity={Math.max(0.001, part(u, 0.18, 0.3) * (1 - part(u, 0.78, 0.86)))}>
            <Go x={mix(88, 80, swell(u))} y={22 + 2 * wave(u, 2)}>
              <I f="#4a90e2" d={`M -8,2 C -6,-5 4,-6 7,-1 L 11,1 L 7,3 C 4,8 -4,8 -8,2 L -13,${1 + 2 * wave(u, 4)} L -12,-3 Z`} /><Ic x={4} y={-0.500} r={0.7} f={INK} />
              <I f="#a9d2ff" d={`M -2,1 C -6,${-6 - 5 * wave(u, 6)} 1,${-9 - 5 * wave(u, 6)} 3,0 Z`} />
            </Go>
          </g>
        </>
      );
    },
  },

  'to-listen': {
    loop: 2.4, still: 0.15,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.leo, hair: 'crop', wear: (
          <g><path d="M -49,96 C -58,20 62,20 52,96" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" /><path d="M -49,96 C -58,20 62,20 52,96" fill="none" stroke="#e8584d" strokeWidth="6.500" strokeLinecap="round" />
            <rect x="-63" y="84" width="19" height="35" rx="8" fill="#e8584d" stroke={INK} strokeWidth="3" /><rect x="47" y="84" width="19" height="35" rx="8" fill="#e8584d" stroke={INK} strokeWidth="3" /></g>
        ) }} bust s={0.35} at={[48, 97]} mood={{ smile: 7, w: 13, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1 }} tilt={8 * wave(u)} />
        {[[14, 44, '#7d62c9', 0], [82, 40, '#1f9a90', 0.33], [20, 22, '#e8508a', 0.66]].map(([x, y, f, d], i) => { const v = (u + d) % 1; return <Note key={i} x={x + 3 * Math.sin(v * 6)} y={y + 8 - 18 * v} s={1.15} f={f} o={Math.sin(v * Math.PI)} />; })}
      </>
    ),
  },

  'to-hear': {
    loop: 2.4, still: 0.4,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.pop, glasses: false }} bust s={0.31} at={[36, 97]} mood={{ smile: 3, w: 9, brow: 5, open: 3, look: 1.5, blush: 0.5 }} tilt={7 + 2 * wave(u)}
          armR={{ to: [76, 128], bend: 1, hand: 'flat', r: 196, back: false }} />
        {[0, 1, 2].map((i) => { const v = (u * 1 + i / 3) % 1; return <path key={i} d={`M ${74 - v * 11},${52 - 5 - 3 * (1 - v)} q ${-3 - 2 * (1 - v)},${6 + 3 * (1 - v)} 0,${12 + 6 * (1 - v)}`} fill="none" stroke="#1f5c99" strokeWidth="2" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; })}
        <Go x={84} y={52} r={14 * wave(u, 2)}><I f="#ffd23f" d="M 0,-12 C 6,-12 7.500,-7 7.500,-1 C 7.500,3 9,5 10,7 H -10 C -9,5 -7.500,3 -7.500,-1 C -7.500,-7 -6,-12 0,-12 Z" /><Ic x={0} y={-13} r={1.8} f="#ffd23f" /><Ic x={-2 * wave(u, 2)} y={9} r={2.6} f="#e0a22b" /></Go>
      </>
    ),
  },

  'to-run': {
    loop: 0.72, still: 0.93,
    art: (u) => (
      <>
        <Ground x={50} rx={17 - 3 * Math.abs(Math.sin((u + 0.07) * Math.PI * 2))} />
        <Speed d={`M ${6 + 5 * wave(u, 2)},40 H 24 M ${2 + 5 * wave(u, 2, 0.3)},54 H 18 M ${8 + 5 * wave(u, 2, 0.6)},68 H 22`} />
        <Fig look={{ ...CAST.max, top: 'plain', topColor: '#e8584d', bottomColor: '#262b63', shoeColor: '#ffd45e' }} s={0.232} at={[50, 91]} turn={0.85} mood={{ smile: 7, open: 7, w: 12, brow: 2, blush: 1 }} {...running(u)} />
      </>
    ),
  },

  'to-go': {
    loop: 1.2, still: 0.08,
    art: (u) => (
      <>
        <Ground x={33} rx={18} />
        <Fig look={CAST.leo} s={0.21} at={[32, 91]} turn={0.8} mood={{ smile: 6, w: 12, brow: 2, blush: 0.8 }} {...walking(u)} />
        <I f="#8a8fa3" d="M 76.500,40 H 80.500 V 90 H 76.500 Z" />
        <Go x={1.5 * wave(u, 1)}><I f="#3fa66a" d="M 60,16 H 80 L 93,28 L 80,40 H 60 Q 57,40 57,37 V 19 Q 57,16 60,16 Z" /><path d="M 64,28 H 80 M 74,21.500 L 81,28 L 74,34.500" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" /></Go>
      </>
    ),
  },

  'to-come': {
    loop: 3.2, still: 0.3,
    art: (u) => {
      const c = swell(u * 2);
      return (
        <>
          <Fig look={CAST.mia} bust s={0.33} at={[42, 97]} mood={{ smile: 7, w: 15, open: 7, brow: 4, blush: 1 }} tilt={4 * wave(u)} blink={blinkAt(u, 0.7)}
            armR={{ to: [mix(92, 76, c), mix(168, 160, c)], bend: 1, hand: 'flat', r: mix(-150, -238, c) }} />
          <g stroke="#3fa66a" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M ${92 - 5 * c},22 H ${74 - 5 * c} M ${80 - 5 * c},15.500 L ${73 - 5 * c},22 L ${80 - 5 * c},28.500`} /></g>
        </>
      );
    },
  },
};
