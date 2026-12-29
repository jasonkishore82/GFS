import Fig, { Bubble, Bulb, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Note, Speed, Star, clamp, ease, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span, spot, walking } from './moves.js';
import { Mug, Table } from './verbs1.jsx';

export const Door = ({ x, y = 90, h = 64, w = 32, open = 0, f = '#c98d55', room = '#3b4290' }) => {
  const k = Math.cos(open * 1.35);
  return (
    <g>
      <Ir x={x - 3} y={y - h - 3} w={w + 6} h={h + 3} r={1.5} f="#8a5a34" />
      <Ir x={x} y={y - h} w={w} h={h} r={0.5} f={room} />
      <I f={f} d={`M ${x},${y - h} L ${x + w * k},${y - h - 5 * open} V ${y + 4 * open} L ${x},${y} Z`} />
      <I d={`M ${x + w * k * 0.2},${y - h + 7 - open} L ${x + w * k * 0.8},${y - h + 7 - 4 * open} V ${y - h * 0.55 - 1 * open} L ${x + w * k * 0.2},${y - h * 0.55} Z M ${x + w * k * 0.2},${y - h * 0.44} L ${x + w * k * 0.8},${y - h * 0.44 + open} V ${y - 7 + 2 * open} L ${x + w * k * 0.2},${y - 7} Z`} w={0.9} />
      <Ic x={x + w * k * 0.87} y={y - h * 0.48} r={1.8} f="#ffd23f" />
    </g>
  );
};
export const Box = ({ x, y, s = 1, w = 24, h = 19, f = '#d9a066', r = 0 }) => (
  <Go x={x} y={y} s={s} r={r}><Ir x={-w / 2} y={-h} w={w} h={h} r={1} f={f} /><path d={`M -3,${-h + 0.6} H 3 V ${-h * 0.62} H -3 Z`} fill="#f3dcb4" /><I w={0.9} d={`M -3,${-h} V ${-h * 0.62} H 3 V ${-h}`} /></Go>
);
export const Gift = ({ x, y, s = 1, f = '#e8584d', b = '#ffd23f', r = 0 }) => (
  <Go x={x} y={y} s={s} r={r}><I f={b} d="M 0,-14 C -9,-23 -14,-15 0,-14 C 14,-15 9,-23 0,-14 Z" /><Ir x={-9} y={-10} w={18} h={13} r={1} f={f} /><Ir x={-10.500} y={-14} w={21} h={5} r={1} f={f} /><path d="M -2,-13.400 H 2 V 2.400 H -2 Z" fill={b} /><I d="M -2,-14 V 3 M 2,-14 V 3" w={0.9} /></Go>
);
export const Ball = ({ x, y, r = 7, turn = 0 }) => <Go x={x} y={y} r={turn}><Ic x={0} y={0} r={r} f="#fff" /><path d={`M 0,${-r + 0.5} A ${r - 0.5} ${r - 0.5} 0 0 1 ${r - 0.5},0 L 0,0 Z M 0,${r - 0.5} A ${r - 0.5} ${r - 0.5} 0 0 1 ${-r + 0.5},0 L 0,0 Z`} fill="#e8584d" /><I d={`M 0,${-r} V ${r} M ${-r},0 H ${r}`} w={0.9} /><Ic x={0} y={0} r={r} /></Go>;
export const Phone = ({ x, y, s = 1, r = 0, f = '#262b63', screen = '#7dc4f5' }) => <Go x={x} y={y} s={s} r={r}><Ir x={-4.5} y={-8} w={9} h={16} r={1.8} f={f} /><Ir x={-3.2} y={-6} w={6.4} h={11} r={0.6} f={screen} p={0.6} /></Go>;

export default {
  'to-open': {
    loop: 3, still: 0.4,
    art: (u) => {
      const o = keys(u, [[0, 0], [0.12, 0], [0.4, 1], [0.7, 1], [0.95, 0], [1, 0]]);
      const at = [72, 91], s = 0.2;
      const kx = 12 + 32 * Math.cos(o * 1.35) * 0.87;
      const hand = [(Math.max(kx, 34) + 3 - at[0]) / s, 408 + (59 - at[1]) / s];
      return (
        <>
          <Ground x={50} rx={38} />
          <Door x={12} h={68} w={34} open={o} room="#ffe08a" />
          <Fig look={CAST.mia} flip={false} s={s} at={at} turn={-0.7} lean={-4 * (1 - o)} mood={{ smile: 6, w: 12, brow: 3 * o, blush: 0.8 }} blink={blinkAt(u, 0.6)}
            armR={{ to: hand, bend: 1, hand: 'fist' }} armL={{ to: [-20, 300], back: true }} />
        </>
      );
    },
  },
  'to-close': {
    loop: 3, still: 0.72,
    art: (u) => {
      const o = keys(u, [[0, 1], [0.15, 1], [0.45, 0], [0.8, 0], [1, 1]]);
      const at = [72, 91], s = 0.2;
      const kx = 12 + 34 * Math.cos(o * 1.35) * 0.87;
      const hand = [(Math.max(kx, 34) + 3 - at[0]) / s, 408 + (59 - at[1]) / s];
      const bang = u > 0.44 && u < 0.86 ? 1 : 0;
      return (
        <>
          <Ground x={50} rx={38} />
          <Door x={12} h={68} w={34} open={o} f="#e8584d" room="#262b63" />
          {bang > 0 && <Speed c="#6d7fae" d="M 4,20 L 0.500,17 M 4,30 H 0 M 4,40 L 0.500,43 M 53,14 L 57,11 M 54,24 H 58" />}
          <Fig look={CAST.sam} s={s} at={at} turn={-0.7} lean={-8 * (1 - o)} mood={{ smile: 5, w: 10, brow: 1, blush: 0.6 }} blink={blinkAt(u, 0.9)}
            armR={{ to: hand, bend: 1, hand: 'flat' }} armL={{ to: [-20, 300], back: true }} />
        </>
      );
    },
  },
  'to-give': {
    loop: 3.4, still: 0.2,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.35, 1], [0.65, 1], [1, 0]]);
      const gx = mix(39, 54, k);
      return (
        <>
          <Ground x={48} rx={38} />
          <Fig look={CAST.mia} s={0.195} at={[21, 91]} turn={0.7} lean={5 * k} mood={{ smile: 7, w: 13, open: 4, brow: 3, blush: 1 }} armL={{ to: [(gx - 9 - 21) / 0.195, 262], bend: -1, hand: 'flat', r: -90 }} armR={{ to: [(gx - 9 - 21) / 0.195, 256], bend: -1, back: true }} />
          <Fig look={CAST.leo} s={0.195} at={[77, 91]} turn={-0.7} mood={{ smile: mix(5, 8, k), w: 14, open: 9 * k, brow: 2 + 5 * k, blush: 1 }} armR={{ to: [mix(-30, -66, k), mix(290, 264, k)], bend: 1, hand: 'flat', r: 90 }} armL={{ to: [mix(-24, -66, k), mix(290, 258, k)], bend: 1, back: true }} />
          <Gift x={gx} y={62} s={0.95} />
        </>
      );
    },
  },
  'to-take': {
    loop: 3, still: 0.55,
    art: (u) => {
      const reach = keys(u, [[0, 0], [0.28, 1], [0.36, 1], [0.6, 0], [1, 0]]);
      const got = u > 0.32 && u < 0.92;
      const at = [30, 91], s = 0.215;
      const h = [mix(36, 122, reach), mix(236, 236, reach)];
      const q = spot(at, s)(h[0], h[1]);
      return (
        <>
          <Ground x={48} rx={40} />
          <Table x={54} w={38} y={62} />
          {[66, 82].map((x, i) => <Go key={x} x={x + (i ? 0 : 0)} y={62}>{(i || !got) && <><I f={i ? '#f39a3c' : '#e8584d'} d="M 0,-9 C -9,-12.500 -9,0 0,0 C 9,0 9,-12.500 0,-9 Z" /><I d="M 0,-9 Q 0,-12 2,-13.500" /></>}</Go>)}
          <Fig look={CAST.zoe} s={s} at={at} turn={0.6} lean={8 * reach} mood={{ smile: 7, w: 12, open: got ? 5 : 0, brow: 3, look: 1, blush: 0.9 }}
            armL={{ to: h, bend: -1, hand: 'fist', r: mix(-130, -84, reach), held: got && <Go x={q[0] + 4} y={q[1] - 1.5 + 4 * reach}><I f="#e8584d" d="M 0,-4.500 C -9,-8 -9,4.500 0,4.500 C 9,4.500 9,-8 0,-4.500 Z" /><I d="M 0,-4.500 Q 0,-7.500 2,-9" /></Go> }} />
        </>
      );
    },
  },
  'to-get': {
    loop: 3.2, still: 0.6,
    art: (u) => {
      const f = keys(u, [[0, 0], [0.1, 0], [0.42, 1], [0.85, 1], [1, 1]]);
      const bump = u > 0.4 && u < 0.58 ? Math.sin((u - 0.4) / 0.18 * Math.PI) : 0;
      const o = 1 - part(u, 0.92, 1) || 0.001;
      return (
        <>
          <Fig look={CAST.sam} bust s={0.3} at={[48, 97 + bump * 1.5]} mood={{ smile: 7, w: 14, open: 10 * f, brow: 6, pitch: -4 * (1 - f), look: 0, blush: 1 }}
            armL={{ to: [-54, 246 + bump * 6], bend: -1, hand: 'open', r: -120 }} armR={{ to: [54, 246 + bump * 6], bend: 1, hand: 'open', r: 120 }} />
          <g opacity={o}><Box x={48} y={mix(-4, 95, f) + bump * 2} w={30} h={21} /></g>
          {f < 0.9 && <Speed d={`M 38,${mix(-12, 58, f)} v -8 M 48,${mix(-12, 58, f)} v -11 M 58,${mix(-12, 58, f)} v -8`} />}
        </>
      );
    },
  },
  'to-have': {
    loop: 3.4, still: 0.2,
    art: (u) => (
      <>
        <Fig look={CAST.zoe} bust s={0.32} at={[48, 97]} mood={{ smile: 8, w: 15, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.2 }} tilt={6 * wave(u)}
          armL={{ to: [14, 304], raw: true, bend: -1, hand: 'flat', r: -92 }} armR={{ to: [-10, 292], raw: true, bend: 1, hand: 'flat', r: 92 }} />
        <Go x={48} y={100} r={3 * wave(u)}><I f="#b97f45" d="M -9,-23 C -14,-29 -7,-33 -5,-28 M 9,-23 C 14,-29 7,-33 5,-28" /><Ic x={-8} y={-25} r={3.4} f="#b97f45" /><Ic x={8} y={-25} r={3.4} f="#b97f45" /><Ic x={0} y={-18} r={10} f="#c98d55" /><Ie x={0} y={-14.5} rx={4.6} ry={3.6} f="#f3dcb4" /><Ic x={-4} y={-20} r={0.8} f={INK} /><Ic x={4} y={-20} r={0.8} f={INK} /><Ie x={0} y={-16.5} rx={1.5} ry={1} f={INK} /><Ie x={0} y={4} rx={11} ry={12} f="#c98d55" /></Go>
        <Heart x={82} y={34 - 3 * swell(u)} s={0.75} /><Heart x={16} y={26 + 3 * swell(u)} s={0.55} />
      </>
    ),
  },
  'to-want': {
    loop: 2.4, still: 0.3,
    art: (u) => (
      <>
        <Fig look={CAST.max} bust s={0.3} at={[34, 99]} turn={0.35} mood={{ smile: 7, w: 12, open: 6 + 3 * swell(u), brow: 6, worry: 3, look: 1.4, blush: 1 }} tilt={-6}
          armR={{ to: [92 + 5 * wave(u, 2), 158 - 4 * wave(u, 2)], bend: 1, hand: 'open', r: -140 }} armL={{ to: [66 + 5 * wave(u, 2, 0.2), 182 - 4 * wave(u, 2)], bend: -1, hand: 'open', r: -140, back: false }} />
        <Go x={78} y={31} r={5 * wave(u)}>
          <I f="#d9a066" d="M -8,2 H 8 L 0,25 Z" /><I w={0.8} d="M -4,2 L 3,16 M 4,2 L -3,16 M 1.500,2 L 5.500,9 M -1.500,2 L -5.500,9" />
          <I f="#f5a7b8" d="M -10,2 C -13,-9 -5,-14 0,-14 C 5,-14 13,-9 10,2 Q 7.500,5 5,2 Q 2.500,5 0,2 Q -2.500,5 -5,2 Q -7.500,5 -10,2 Z" /><Ic x={0} y={-16} r={3} f="#e8584d" />
        </Go>
        {[0, 1, 2].map((i) => <path key={i} d={`M ${78 + Math.cos(i * 0.9 - 2.5) * 21},${27 + Math.sin(i * 0.9 - 2.5) * 21} l ${Math.cos(i * 0.9 - 2.5) * (3 + 2 * swell(u * 2))},${Math.sin(i * 0.9 - 2.5) * (3 + 2 * swell(u * 2))}`} stroke="#e09a1c" strokeWidth="2" strokeLinecap="round" />)}
      </>
    ),
  },
  'to-need': {
    loop: 3, still: 0.3,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.leo, topColor: '#f39a3c' }} bust s={0.3} at={[36, 97]} mood={{ smile: -3, open: 6, w: 9, brow: 2, worry: 6, lidL: 0.7, lidR: 0.7, blush: 1.2 }} tilt={6 + 3 * wave(u)}
          armL={{ to: [6, 190], bend: -1, hand: 'flat', r: -170 }} />
        {[[14, 44], [20, 30], [57, 40]].map(([x, y], i) => { const v = (u * 1.0 + i / 3) % 1; return <I key={i} f="#7dc4f5" w={0.8} o={Math.sin(v * Math.PI)} d={`M ${x},${y + v * 12} q 2.600,3.600 0,5 q -2.600,-1.400 0,-5 Z`} />; })}
        <Cloud x={73} y={22} s={1.12} from={[56, 48]}><Go s={0.9 + 0.08 * swell(u * 2)}><I f="#eaf5ff" d="M -5,-7 H 5 L 4,7 H -4 Z" /><path d="M -4.300,-2.500 H 4.300 L 3.500,6.400 H -3.500 Z" fill="#62bdf7" /><I d="M -5,-7 H 5 L 4,7 H -4 Z" /></Go></Cloud>
      </>
    ),
  },
  'to-be': {
    loop: 3.6, still: 0.2,
    art: (u) => {
      const tl = 5 * wave(u);
      const w = { smile: 7, w: 14, brow: 3, blush: 0.9 };
      return (
        <>
          <I f="#c98d55" d="M 60,86 L 54,92 H 84 L 78,86 Z" />
          <Ie x={69} y={45} rx={25} ry={41} f="#c98d55" /><Ie x={69} y={45} rx={20.5} ry={36.5} f="#d8eafc" />
          <svg x="48.5" y="8.500" width="41" height="73" viewBox="0 0 41 73"><defs><clipPath id="glass"><ellipse cx="20.500" cy="36.500" rx="19.900" ry="35.900" /></clipPath></defs><g clipPath="url(#glass)"><Fig look={CAST.eva} bust s={0.25} at={[20.500, 76]} mood={w} tilt={-tl} blink={blinkAt(u, 0.5)} armL={{ to: [-2, 236], bend: -1, hand: 'flat', r: -110 }} /></g></svg>
          <path d="M 56,28 L 64,16 M 57,38 L 74,13" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <Fig look={CAST.eva} bust s={0.27} at={[23, 97]} turn={0.55} mood={w} tilt={tl} blink={blinkAt(u, 0.5)} armL={{ to: [22, 236], bend: -1, hand: 'flat', r: -70, back: false }} />
        </>
      );
    },
  },
  'to-do': {
    loop: 1.6, still: 0.12,
    art: (u) => {
      const hit = keys(u, [[0, 0], [0.45, 0], [0.62, 1], [0.7, 0.86], [1, 0]]);
      const at = [38, 97], s = 0.32;
      const h = [mix(74, 70, hit), mix(164, 226, hit)];
      const q = spot(at, s, true)(h[0], h[1]);
      const bang = u > 0.6 && u < 0.8;
      return (
        <>
          <Fig look={CAST.ben} bust s={s} at={at} turn={0.3} mood={{ smile: 3, w: 9, brow: -1, worry: -2, look: 1.4, blush: 0.6 }} nod={5 * hit}
            armR={{ to: h, bend: 1, hand: 'fist', r: mix(-150, -90, hit), held: <Go x={q[0] + 1} y={q[1]} r={mix(-18, 82, hit)}><Ir x={-1.6} y={-22} w={3.2} h={24} r={1} f="#c98d55" /><Ir x={-8} y={-28} w={16} h={7.500} r={1.500} f="#8a94ab" /></Go> }} />
          <Ir x={56} y={82} w={38} h={12} r={1} f="#d9a066" />
          <I w={2.6} d={`M 85,82 V ${76 + 4 * hit}`} /><I w={2.6} d={`M 81.500,${75.500 + 4 * hit} H 88.500`} />
          {bang && <Speed c="#e09a1c" d="M 92,72 l 3,-4 M 78,72 l -3,-3 M 94,78 h 2" />}
        </>
      );
    },
  },
  'to-know': {
    loop: 3.2, still: 0.5,
    art: (u) => {
      const p = span(u, 0.04, 0.18, 0.88, 0.98);
      return (
        <>
          <Fig look={CAST.kim} bust s={0.31} at={[40, 98]} mood={{ smile: 7, w: 14, brow: 4, lidL: 0.9, lidR: 0.9, blush: 0.8 }} tilt={3 * wave(u)} blink={blinkAt(u, 0.7)}
            armR={{ to: [66, mix(210, 158, p)], bend: 1, hand: 'point', r: -178 }} />
          <Go x={76} y={24} s={0.6 + 0.4 * p} o={p || 0.001}><Ic x={0} y={0} r={14.5} f="#3fa66a" /><path d="M -6.500,0.500 L -2,5.500 L 7,-5" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" /></Go>
        </>
      );
    },
  },
  'to-love': {
    loop: 2.6, still: 0.2,
    art: (u) => {
      const b = 1 + 0.07 * Math.max(0, wave(u, 2));
      return (
        <>
          <Fig look={CAST.ana} bust s={0.32} at={[48, 97]} mood={{ smile: 7, w: 14, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.3 }} tilt={5 * wave(u)}
            mid={<Heart x={48} y={83} s={2.1 * b} />}
            armL={{ to: [-24, 268], bend: -1, hand: 'open', r: -120 }} armR={{ to: [24, 268], bend: 1, hand: 'open', r: 120 }} />
          {[[16, 0], [82, 0.4], [76, 0.75]].map(([x, d], i) => { const v = (u + d) % 1; return <Heart key={i} x={x + 2 * Math.sin(v * 7)} y={46 - 34 * v} s={0.6} f="#f5a7b8" o={Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  'to-help': {
    loop: 3.4, still: 0.45,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.15, 0], [0.5, 1], [0.8, 1], [1, 0]]);
      return (
        <>
          <Ground x={50} rx={40} />
          <Fig look={CAST.max} s={0.2} at={[67, 91]} turn={-0.7} drop={mix(52, 6, k)} lean={mix(8, -4, k)} mood={{ smile: mix(-2, 7, k), w: 11, open: 5 * k, brow: 3, worry: 4 * (1 - k), blush: 0.8 }}
            legL={{ to: [mix(-52, -14, k), 393], bend: -1 }} legR={{ to: [mix(-44, 12, k), 393], bend: -1 }} armR={{ to: [mix(-86, -70, k), mix(278, 236, k)], bend: 1 }} armL={{ to: [mix(34, -20, k), mix(330, 300, k)], back: true }} />
          <Fig look={CAST.kim} s={0.2} at={[29, 91]} turn={0.7} lean={mix(16, -5, k)} dx={mix(6, -4, k)} mood={{ smile: 6, w: 12, brow: 3, blush: 0.8 }}
            armL={{ to: [mix(98, 104, k), mix(260, 230, k)], bend: -1 }} armR={{ to: [mix(94, 98, k), mix(266, 238, k)], bend: -1, back: true }} />
        </>
      );
    },
  },
  'to-work': {
    loop: 1.8, still: 0.1,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.raj, tie: '#e8584d', topColor: '#ffffff' }} bust s={0.29} at={[48, 82]} mood={{ smile: 3, w: 9, brow: 0, look: -0.5, lidL: 0.8, lidR: 0.8, blush: 0.5 }} nod={5} tilt={2 * wave(u)} />
        <Ir x={8} y={82} w={80} h={16} r={0.5} f="#c98d55" /><Table y={80} x={3} w={90} legs={false} />
        <I f="#d5d9e4" d="M 24,54 H 72 Q 74,54 74,56 V 78 H 22 V 56 Q 22,54 24,54 Z" /><Ic x={48} y={66} r={2.6} f="#fff" />
        <I f="#8a94ab" d="M 18,78 H 78 L 80,81.500 H 16 Z" />
        <Mug x={86} y={76} s={0.8} f="#3fa66a" />
        {[0, 1].map((i) => <path key={i} d={`M ${10 + i * 5},${70 - Math.max(0, wave(u, 4, i / 2)) * 4} v -4`} stroke="#6d7fae" strokeWidth="1.8" strokeLinecap="round" opacity="0" />)}
        {[[-1, 0], [1, 0.5]].map(([k, d]) => <Go key={k} x={48 + k * 21} y={77.500 - 2.2 * Math.max(0, wave(u, 3, d))}><I f="#d9935f" d={`M ${k * 9},4 C ${k * 9},-3 ${k * 3},-5 ${-k * 4},-3 Q ${-k * 8},0 ${-k * 6},3.500 Z`} /><I w={0.8} d={`M ${-k * 5},0 L ${-k * 1},-1 M ${-k * 5},2.200 L ${-k * 1},1.200`} /></Go>)}
      </>
    ),
  },
  'to-play': {
    loop: 1.5, still: 0.32,
    art: (u) => {
      const t = Math.abs(Math.sin(u * Math.PI * 2));
      const right = u < 0.5;
      const x = right ? mix(25, 71, u * 2) : mix(71, 25, u * 2 - 1);
      const c = Math.abs(Math.cos(u * Math.PI));
      return (
        <>
          <Ground x={48} rx={40} />
          <Fig look={CAST.max} s={0.2} at={[17, 91]} turn={0.5} mood={{ smile: 8, w: 14, open: 11, brow: 5, blush: 1 }} armL={{ to: [40, mix(250, 214, c)], bend: -1, hand: 'open', r: -120 }} armR={{ to: [56, mix(240, 204, c)], bend: 1, hand: 'open', r: -120 }} drop={6 * (1 - c)} />
          <Fig look={CAST.zoe} s={0.2} at={[79, 91]} turn={-0.5} mood={{ smile: 8, w: 14, open: 9, brow: 5, blush: 1 }} armR={{ to: [-40, mix(214, 250, c)], bend: 1, hand: 'open', r: 120 }} armL={{ to: [-56, mix(204, 240, c)], bend: -1, hand: 'open', r: 120 }} drop={6 * c} />
          <Ball x={x} y={50 - 30 * t} r={7.5} turn={u * 360} />
        </>
      );
    },
  },
  'to-sing': {
    loop: 2.4, still: 0.3,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.ana, topColor: '#e8508a', top: 'dots' }} bust s={0.32} at={[42, 97]} mood={{ smile: 5, w: 11, open: 13 + 5 * wave(u, 2), lidL: 0, lidR: 0, arc: 1, brow: 6, blush: 1 }} tilt={7 * wave(u)}
          armL={{ to: [-20, 196], bend: -1, hand: 'fist', r: -170, held: <Go x={37.5} y={68.5} r={12}><Ir x={-1.8} y={-4} w={3.6} h={16} r={1.2} f="#3b4290" /><Ic x={0} y={-7} r={4.6} f="#8a94ab" /><I w={0.8} d="M -3,-10 L 3,-4 M 3,-10 L -3,-4" /></Go> }}
          armR={{ to: [84, 190 + 8 * wave(u)], bend: 1, hand: 'open', r: -140 }} />
        {[[72, 44, '#7d62c9', 0], [84, 34, '#1f9a90', 0.36], [76, 26, '#f39a3c', 0.7]].map(([x, y, f, d], i) => { const v = (u + d) % 1; return <Note key={i} x={x + 3 * Math.sin(v * 6)} y={y - 16 * v + 6} s={1.15} f={f} o={Math.sin(v * Math.PI)} />; })}
      </>
    ),
  },
  'to-dance': {
    loop: 1.6, still: 0.12,
    art: (u) => {
      const a = wave(u), b = Math.abs(wave(u, 1, 0.25));
      return (
        <>
          <Ground x={48} rx={24} />
          <Fig look={{ ...CAST.mia, top: 'plain', topColor: '#e8584d', bottoms: 'skirt', bottomColor: '#e8584d', shoeColor: '#262b63' }} s={0.215} at={[48, 91]} dx={9 * a} drop={10 * b} lean={7 * a} tilt={-9 * a} mood={{ smile: 8, w: 15, open: 8, lidL: 0, lidR: 0, arc: 1, brow: 4, blush: 1.1 }}
            armL={{ to: [mix(-84, -66, (a + 1) / 2), mix(232, 118, (a + 1) / 2)], bend: -1, hand: 'open' }} armR={{ to: [mix(66, 84, (a + 1) / 2), mix(118, 232, (a + 1) / 2)], bend: 1, hand: 'open' }}
            legL={{ to: [-34, 393 - 16 * Math.max(0, a)], r: 20 * Math.max(0, a) }} legR={{ to: [34, 393 - 16 * Math.max(0, -a)], r: -20 * Math.max(0, -a) }} />
          <Note x={14 + 2 * a} y={36 - 3 * b} s={1.2} f="#7d62c9" /><Note x={80 - 2 * a} y={26 + 3 * b} s={1.2} f="#1f9a90" />
        </>
      );
    },
  },
  'to-cook': {
    loop: 2, still: 0.1,
    art: (u) => {
      const a = u * Math.PI * 2;
      const px = 57 + 6 * Math.cos(a), py = 66 + 1.5 * Math.sin(a);
      const at = [38, 86], s = 0.3;
      const h = [(px - 1 - at[0]) / s, 250 + (py - 15 - at[1]) / s];
      return (
        <>
          <Fig look={{ ...CAST.ben, topColor: '#f6f3ee', wear: <g><path d="M -36,62 C -72,36 -40,-2 -12,14 C 0,-14 40,-8 38,14 C 72,8 72,52 40,62 Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M -36,62 Q 2,52 40,62 L 40,76 Q 2,66 -36,76 Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g> }} bust s={s} at={at} mood={{ smile: 6, w: 12, brow: 2, look: 1.2, blush: 0.9 }} tilt={3 * wave(u)}
            armR={{ to: h, bend: 1, hand: 'fist', r: -20, held: <I w={3.4} d={`M ${px - 1},${py - 16} L ${px + 2},${py + 6}`} c="#a0694f" /> }} />
          <I f="#e8584d" d="M 38,66 H 82 V 82 Q 82,87 77,87 H 43 Q 38,87 38,82 Z" /><I w={3.4} d="M 38,72 H 32 M 82,72 H 88" /><Ie x={60} y={66} rx={22} ry={4} f="#f39a3c" />
          <I w={3.4} c="#a0694f" d={`M ${px - 1},${py - 14} L ${px + 0.800},${py - 0.500}`} />
          <Ir x={26} y={87} w={68} h={8} r={1.5} f="#8a94ab" />
          {[0, 0.5].map((d, i) => { const v = (u + d) % 1; return <path key={i} d={`M ${68 + i * 7},${58 - v * 14} q -3,-3 0,-6 q 3,-3 0,-6`} fill="none" stroke="#8a94ab" strokeWidth="1.8" strokeLinecap="round" opacity={0.8 * Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
};
