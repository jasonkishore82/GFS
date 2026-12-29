import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, clamp, ease, keys, mix, swell, wave, OnFace, Behind } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span, spot, walking } from './moves.js';
import { Mug, Table } from './verbs1.jsx';
import { Door } from './verbs2.jsx';

const PJ = { top: 'stripes', topColor: '#9cc8f5', patternColor: '#ffffff', bottomColor: '#9cc8f5', shoeColor: '#f2a63c' };
export const Clock = ({ x, y, s = 1, ring = 0, h = -60, m = 0 }) => (
  <Go x={x + ring} y={y} s={s} r={ring * 5}><I w={2.200} d="M -6,8 L -9,12.500 M 6,8 L 9,12.500" /><I f="#e8584d" d="M -10,-5 A 5 5 0 0 1 -2.500,-10.500 Z M 10,-5 A 5 5 0 0 0 2.500,-10.500 Z" /><Ic x={0} y={0} r={10.500} f="#e8584d" /><Ic x={0} y={0} r={7.500} f="#fff" w={0.9} /><I w={1.500} d={`M 0,0 L ${4 * Math.sin(h / 57.3)},${-4 * Math.cos(h / 57.3)} M 0,0 L ${6 * Math.sin(m / 57.3)},${-6 * Math.cos(m / 57.3)}`} /></Go>
);
const Bed = ({ children, blanket }) => (
  <>
    <Ground y={91} rx={43} /><Ir x={3} y={46} w={6} h={44} r={2} f="#a0694f" /><Ir x={87} y={60} w={6} h={30} r={2} f="#a0694f" />
    <Ir x={7} y={72} w={82} h={11} r={2} f="#c98d55" /><I f="#fff" d="M 10,62 Q 10,57 16,57.500 L 32,59 Q 36,60 35,65 L 34,72 H 11 Z" />{children}{blanket}
  </>
);

export default {
  'to-wake-up': {
    loop: 4, still: 0.62,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.28, 0], [0.46, 1], [0.92, 1], [1, 0]]);
      const ring = u > 0.12 && u < 0.46 ? 0.8 * wave(u, 24) : 0;
      const at = [36, 82], s = 0.225;
      return (
        <Bed blanket={<><I f="#f2736d" d="M 26,74 C 26,67 32,64 42,64 C 60,63 78,62 86,66 Q 89,68 89,78 H 26 Z" /><I f="#ffd3cd" d="M 26,74 C 26,67 31,64.500 40,64 L 43,77 H 26 Z" /></>}>
          {k < 0.5
            ? <Go x={mix(26, 30, k)} y={mix(60, 50, k)} r={mix(-74, -30, k)}><Fig look={{ ...CAST.max, ...PJ }} bust bare s={s} at={[0, 32]} mood={{ smile: 0, w: 7, open: 3, lidL: k > 0.2 ? 0.6 : 0, lidR: k > 0.2 ? 0.6 : 0, brow: 2, blush: 0.8 }} /></Go>
            : <svg width="96" height="72" viewBox="0 0 96 72"><Fig look={{ ...CAST.max, ...PJ }} bust s={s} at={at} mood={{ smile: 3, w: 11, open: 13 * span(u, 0.42, 0.52, 0.66, 0.78), lidL: u > 0.74 ? 1 : 0, lidR: u > 0.74 ? 1 : 0, arc: 0.4, brow: 5, blush: 1 }} tilt={5 * wave(u, 2)} armL={{ to: [-74, 118], len: 1.150, bend: -1, hand: 'fist', r: 176 }} armR={{ to: [76, 118], len: 1.150, bend: 1, hand: 'fist', r: 184 }} /></svg>}
          <Clock x={77} y={30} s={1.250} ring={ring} />
          {ring !== 0 && <Speed c="#e09a1c" d="M 59,22 l -4,-2 M 60,32 h -4 M 94,20 l 2,-2" />}
        </Bed>
      );
    },
  },
  'to-get-up': {
    loop: 3.400, still: 0.62,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.15, 0], [0.45, 1], [0.88, 1], [1, 0]]);
      const st = span(u, 0.46, 0.58, 0.78, 0.88);
      return (
        <>
          <Ground x={48} y={91} rx={43} /><Ir x={2} y={46} w={5} h={44} r={2} f="#a0694f" /><Ir x={5} y={70} w={46} h={11} r={2} f="#c98d55" /><Ir x={45} y={78} w={5} h={12} r={1} f="#a0694f" />
          <I f="#fff" d="M 7,62 Q 7,58 12,58.500 L 22,60 Q 25,61 24,66 L 23,70 H 8 Z" /><I f="#62a5ee" d="M 22,70 C 24,62 34,66 38,62 C 43,59 50,63 50,70 L 47,78 Q 40,74 34,78 Q 28,75 22,76 Z" />
          <Fig look={{ ...CAST.leo, ...PJ }} s={0.205} at={[mix(44, 70, k), 91]} turn={mix(0.7, 0.15, k)} drop={mix(26, 0, k) - 3 * st} lean={16 * Math.sin(k * Math.PI)} mood={{ smile: 6, w: 12, open: 6 * st, lidL: mix(0.5, 1, k) * (1 - st), lidR: mix(0.5, 1, k) * (1 - st), arc: 1, brow: 3, blush: 0.9 }}
            legL={{ to: [mix(48, -20, k), 393], bend: 1 }} legR={{ to: [mix(58, 20, k), 393], bend: 1 }} armL={{ to: [mix(20, -66, st), mix(298, 122, st)], len: 1.100, bend: -1, hand: 'fist' }} armR={{ to: [mix(40, 68, st), mix(298, 122, st)], len: 1.100, bend: 1, hand: 'fist' }} />
        </>
      );
    },
  },
  'to-brush-teeth': {
    loop: 1.200, still: 0.200,
    art: (u) => {
      const x = 5 * wave(u, 2);
      const at = [44, 97], s = 0.34;
      const h = [76 + x / s * 0.35, 184];
      const q = spot(at, s, true)(...h);
      return (
        <>
          <Fig look={{ ...CAST.zoe, ...PJ }} bust s={s} at={at} mood={{ smile: 9, w: 17, open: 9, brow: 4, blush: 1 }} tilt={2 * wave(u, 2)}
            armR={{ to: h, bend: 1, hand: 'fist', r: 130, held: <Go x={q[0] - 3} y={q[1] - 1} r={17}><Ir x={-25} y={-2} w={33} h={4} r={1.800} f="#4a90e2" /><Ir x={-24} y={-6} w={9} h={4.500} r={0.8} f="#fff" /></Go> }} />
          <OnFace s={s} at={at}>{[[36, 65, 2.600], [41, 67.500, 3], [47, 67.500, 2.200]].map(([a, b, r], i) => <Ic key={i} x={a + 0.6 * x * 0.3} y={b} r={r} f="#fff" w={0.8} />)}</OnFace>
          {[[78, 26, 4, 0], [86, 40, 2.600, 0.4], [14, 36, 3.200, 0.7]].map(([a, b, r, d], i) => { const v = (u + d) % 1; return <Ic key={i} x={a} y={b - 10 * v} r={r} f="#d8eefc" w={0.9} o={Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  'to-shower': {
    loop: 1.600, still: 0.150,
    art: (u) => (
      <>
        <I w={4} d="M 82,92 V 12 Q 82,6 76,6 H 56 Q 50,6 50,11" /><I w={1.900} c="#b9bcc9" d="M 82,92 V 12 Q 82,6 76,6 H 56 Q 50,6 50,11" /><I f="#b9bcc9" d="M 40,17 C 40,10 60,10 60,17 Z" />
        <Fig look={{ ...CAST.max, hair: 'crop', topColor: CAST.max.skinColor, top: 'plain', neck: 'crew' }} bust bare s={0.29} at={[49, 97]} mood={{ smile: 7, w: 14, open: 6, lidL: 0, lidR: 0, arc: 1, brow: 4, blush: 1.100 }} tilt={5 * wave(u)} />
        {[[36, 33, 5], [43, 29, 6], [51, 28, 6.500], [59, 31, 5.500], [63, 36, 4], [32, 38, 3.600]].map(([x, y, r], i) => <Ic key={i} x={x} y={y + 0.6 * wave(u, 2, i / 6)} r={r} f="#fff" w={0.9} />)}
        <I f="#fff" d="M 20,96 C 16,86 24,80 30,84 C 32,76 42,76 45,82 C 50,76 60,77 62,84 C 69,79 78,85 76,96 Z" />
        {[38, 44, 50, 56, 62].map((x, i) => [0, 0.5].map((d) => { const v = (u * 2 + d + i * 0.23) % 1; const spread = (x - 50) * 0.6; return <path key={`${i}${d}`} d={`M ${x + spread * v},${19 + v * 62} l ${spread * 0.06},5`} stroke="#4aa3f0" strokeWidth="2" strokeLinecap="round" opacity={Math.sin(v * Math.PI) * 0.95} />; }))}
      </>
    ),
  },
  'to-get-dressed': {
    loop: 3.200, still: 0.500,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.45, 1], [0.85, 1], [1, 0]]);
      return (
        <>
          <Ground x={42} y={91} rx={24} />
          <Fig look={{ ...CAST.sam, neck: 'cardigan', topColor: '#4a90e2', innerColor: '#ffffff' }} s={0.215} at={[42, 91]} mood={{ smile: 6, w: 12, brow: 2, nod: 0, look: 0, blush: 0.8 }} nod={5 * (1 - k)} blink={blinkAt(u, 0.7)}
            armL={{ to: [mix(-34, -13, k), mix(280, 226, k)], bend: -1, hand: 'fist', r: -100 }} armR={{ to: [mix(34, 13, k), mix(284, 230, k)], bend: 1, hand: 'fist', r: 100 }} />
          <I w={2.200} d="M 68,14 H 94 M 81,14 V 18" /><Go x={81} y={18} r={5 * wave(u)}><I d="M 0,0 L -11,7 H 11 Z" w={1.600} /><I f="#f2736d" d="M -5,5 L -13,10 L -10,18 L -7,16.500 V 34 H 7 V 16.500 L 10,18 L 13,10 L 5,5 Q 0,9 -5,5 Z" /></Go>
        </>
      );
    },
  },
  'to-have-breakfast': {
    loop: 3.200, still: 0.400,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.3, 1], [0.5, 1], [0.75, 0], [1, 0]]);
      const at = [46, 86], s = 0.29;
      const h = [mix(62, 34, k), mix(258, 180, k)];
      const q = spot(at, s, true)(...h);
      return (
        <>
          <Ic x={83} y={18} r={8} f="#ffd23f" />{Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + u * 0.785; return <path key={i} d={`M ${83 + 11 * Math.cos(a)},${18 + 11 * Math.sin(a)} l ${3 * Math.cos(a)},${3 * Math.sin(a)}`} stroke="#e09a1c" strokeWidth="2" strokeLinecap="round" />; })}
          <Behind y={84}><Fig look={{ ...CAST.eva, hair: 'bun' }} bust s={s} at={at} mood={{ smile: 6, w: 12, open: k > 0.6 && u < 0.46 ? 10 : u > 0.5 && u < 0.9 ? 3 * Math.abs(wave(u, 8)) : 0, brow: 3, blush: 0.9 }}
            armR={{ to: h, bend: 1, hand: 'fist', r: mix(-100, 120, k), held: <Go x={q[0] - 2} y={q[1] - 3} r={-20}><I f="#e0a25c" d="M -7,-9 C -12,-9 -12,-3 -8,-3 V 7 H 8 V -3 C 12,-3 12,-9 7,-9 Z" /><I f="#fbe3b5" w={0.8} d="M -5.500,-6.500 C -8,-6.500 -8,-4.500 -5.500,-4.500 V 4.500 H 5.500 V -4.500 C 8,-4.500 8,-6.500 5.500,-6.500 Z" /></Go> }} /></Behind>
          <Table y={82} legs={false} />
          <Ie x={44} y={80} rx={17} ry={4.200} f="#fff" /><I f="#fff" d="M 32,79.500 C 31,75 40,74 43,76 C 50,73 57,76 55,79.500 C 50,82 37,82 32,79.500 Z" /><Ie x={43} y={77.500} rx={4} ry={2.200} f="#f8b83c" />
          <Mug x={80} y={78} f="#e8584d" /><path d={`M 79,${64 - 2 * wave(u)} q -2,-3 0,-5 q 2,-2.500 0,-5`} fill="none" stroke="#8a94ab" strokeWidth="1.600" strokeLinecap="round" opacity="0.75" />
          <Go x={16} y={82}><I f="#ffb347" d="M -5,-15 H 5 L 4,0 H -4 Z" /></Go>
        </>
      );
    },
  },
  'to-go-to-work': {
    loop: 2.400, still: 0.480,
    art: (u) => (
      <>
        <Ground x={46} y={91} rx={42} />
        <Ir x={62} y={16} w={30} h={74} r={1.500} f="#8fb4e8" />{[0, 1, 2, 3].map((r) => [0, 1].map((c) => <Ir key={`${r}${c}`} x={67 + c * 11.500} y={22 + r * 13} w={8} h={8.500} r={0.8} f="#ffe59a" p={0.9} />))}<Ir x={72} y={76} w={10} h={14} r={0.5} f="#3b4290" />
        <Fig look={{ ...CAST.raj, tie: '#e8584d', topColor: '#ffffff', bottomColor: '#2f3550' }} s={0.205} at={[30, 91]} turn={0.75} {...walking((u * 2) % 1)} mood={{ smile: 6, w: 12, brow: 2, blush: 0.7 }} armR={{ to: [32, 306], back: true }} />
        <Go x={37} y={82} r={3 * wave(u, 2)}><I w={2} d="M -3,-8 V -11 H 3 V -8" /><Ir x={-8} y={-8} w={16} h={11} r={1.500} f="#a0694f" /><I w={0.9} d="M -8,-3 H 8" /></Go>
      </>
    ),
  },
  'to-come-home': {
    loop: 3.400, still: 0.420,
    art: (u) => {
      const x = keys(u, [[0, -14], [0.5, 24], [0.92, 24], [1, 24]]);
      const o = 1 - part(u, 0.92, 0.995) || 0.001;
      const go = u < 0.5;
      const hi = span(u, 0.5, 0.58, 0.84, 0.92);
      return (
        <>
          <Ground x={50} y={91} rx={42} />
          <Ir x={52} y={48} w={38} h={42} r={1} f="#fff3d9" /><I f="#e8584d" d="M 46,50 L 71,24 L 96,50 L 91,53 H 51 Z" /><Ir x={65} y={62} w={13} h={28} r={1} f="#ffe08a" /><I f="#a0694f" d="M 65,62 L 58,59 V 93 L 65,90 Z" /><Ir x={80} y={62} w={7} h={9} r={0.8} f="#a9d8fb" />
          <Heart x={71} y={40} s={0.55} f="#fff" />
          <g opacity={o}><Fig look={{ ...CAST.kim }} s={0.2} at={[x, 91]} turn={0.7} {...(go ? walking((u * 5) % 1) : {})} mood={{ smile: 8, w: 14, open: 7 * hi, brow: 4, blush: 1 }} armL={go ? undefined : { to: [mix(20, 70, hi), mix(300, 134 + 6 * wave(u, 8), hi)], bend: hi > 0.3 ? 1 : -1, hand: 'open' }} /></g>
        </>
      );
    },
  },
  'to-cook-dinner': {
    loop: 2, still: 0.150,
    art: (u) => {
      const flip = keys(u, [[0, 0], [0.15, 0], [0.4, 1], [0.6, 0], [1, 0]]);
      const pan = keys(u, [[0, 0], [0.12, 1], [0.24, -1], [0.45, 0], [1, 0]]);
      return (
        <>
          <Ir x={3} y={3} w={34} h={28} r={2} f="#262b63" /><path d="M 25,9 A 7.500 7.500 0 1 0 31,20 A 6.500 6.500 0 0 1 25,9 Z" fill="#ffd23f" /><I w={0.9} d="M 20,3 V 31 M 3,17 H 37" /><Ir x={3} y={3} w={34} h={28} r={2} />
          <Fig look={{ ...CAST.kim, bottoms: 'trousers', neck: 'crew', topColor: '#1f9a90' }} bust s={0.29} at={[38, 88]} mood={{ smile: 6, w: 12, brow: 3 + 2 * flip, look: 1, blush: 0.9 }} nod={-4 * flip} armR={{ to: [66, 252 - 6 * pan], bend: 1, hand: 'fist', r: -80 }} />
          <Go x={74} y={74 - 2.500 * pan} r={-4 * pan}><I w={4} d="M -17,0 H -6" /><I f="#3a3a46" d="M -12,-2 H 16 L 13,5 H -9 Z" /></Go>
          <Go x={76} y={71 - 30 * Math.sin(flip * Math.PI / 2)} r={flip * 180}><Ie x={0} y={0} rx={9.500} ry={2.800} f="#f5c065" /></Go>
          <Ir x={2} y={82} w={92} h={14} r={1.500} f="#8a94ab" /><path d="M 64,81 q 2,-4 4,0 q 2,-5 4,0 q 2,-5 4,0 q 2,-5 4,0 q 2,-4 4,0 Z" fill="#4a90e2" />{[14, 26, 38].map((x) => <Ic key={x} x={x} y={89} r={2.600} f="#fff" />)}
          {[0, 0.5].map((d, i) => { const v = (u + d) % 1; return <path key={i} d={`M ${88 + i * 3},${64 - v * 14} q -3,-3 0,-6 q 3,-3 0,-6`} fill="none" stroke="#8a94ab" strokeWidth="1.600" strokeLinecap="round" opacity={0.8 * Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  'to-go-to-bed': {
    loop: 3.600, still: 0.180,
    art: (u) => {
      const yawn = span(u, 0.1, 0.24, 0.42, 0.56);
      return (
        <>
          <path d="M 84,8 A 10 10 0 1 0 93,24 A 8.500 8.500 0 0 1 84,8 Z" fill="#ffd23f" stroke={INK} strokeWidth="1.100" strokeLinejoin="round" /><Star x={68} y={12} r={3.200} /><Star x={92} y={40} r={2.400} />
          <Ground x={48} y={91} rx={43} /><Ir x={88} y={48} w={5} h={42} r={2} f="#a0694f" /><Ir x={50} y={72} w={40} h={11} r={2} f="#c98d55" /><Ir x={50} y={80} w={5} h={10} r={1} f="#a0694f" />
          <I f="#fff" d="M 88,62 Q 88,58 82,58.500 L 73,60 Q 70,61 71,66 L 72,72 H 88 Z" /><I f="#7d62c9" d="M 48,72 C 48,64 58,66 64,64 C 70,63 72,68 72,78 H 48 Z" />
          <Fig look={{ ...CAST.max, ...PJ, bottoms: 'trousers' }} s={0.215} at={[28, 91]} turn={0.4} {...{ tilt: -4 + 4 * wave(u) }} mood={{ smile: 2, w: 8, open: 16 * yawn, lidL: 0.4 * (1 - yawn), lidR: 0.4 * (1 - yawn), brow: 2 + 3 * yawn, blush: 0.9 }}
            armR={{ to: [mix(56, 36, yawn), mix(280, 168, yawn)], bend: 1, hand: 'flat', r: mix(0, 140, yawn) }} armL={{ to: [-50, 268], bend: -1, hand: 'fist', held: null }} />
          <Go x={12} y={72}><Ic x={-3.500} y={-14} r={2.400} f="#c98d55" /><Ic x={4} y={-14} r={2.400} f="#c98d55" /><Ic x={0.300} y={-10} r={5.400} f="#c98d55" /><Ie x={0.300} y={0} rx={4.800} ry={6} f="#c98d55" /><Ic x={-1.600} y={-11} r={0.6} f={INK} /><Ic x={2.200} y={-11} r={0.6} f={INK} /></Go>
        </>
      );
    },
  },
};
