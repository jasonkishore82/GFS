import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Note, Speed, Star, clamp, ease, keys, mix, swell, wave, OnFace } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, running, span, spot, walking } from './moves.js';
import { Book, Table } from './verbs1.jsx';
import { Door, Phone } from './verbs2.jsx';

const Rays = ({ x, y, r = 14, n = 3, from = -150, to = -30, len = 4, c = '#e09a1c', u = 0 }) => <path d={Array.from({ length: n }, (_, i) => { const a = (from + (to - from) * (n > 1 ? i / (n - 1) : 0)) * Math.PI / 180, q = r + 1.500 * swell(u); return `M ${(x + Math.cos(a) * q).toFixed(1)},${(y + Math.sin(a) * q).toFixed(1)} l ${(Math.cos(a) * len).toFixed(1)},${(Math.sin(a) * len).toFixed(1)}`; }).join(' ')} stroke={c} strokeWidth="2.300" strokeLinecap="round" fill="none" />;
const Bolt = ({ x, y, s = 1, o }) => <Go x={x} y={y} s={s} o={o}><I f="#e8584d" d="M 2,-10 L -7,2 H -1 L -3,11 L 8,-2 H 1.500 L 6,-10 Z" /></Go>;
const Thermo = ({ x, y, r = 0 }) => <Go x={x} y={y} r={r}><Ir x={-2} y={-2} w={18} h={4} r={2} f="#fff" /><Ir x={-2} y={-2} w={9} h={4} r={2} f="#e8584d" /></Go>;

// one person's head and shoulders, for a feeling or a state
const face = (look, mood, more = {}, over) => ({
  loop: more.loop || 3, still: more.still ?? 0.2,
  art: (u) => (<>{more.under?.(u)}<Fig look={look} bust s={0.35} at={[48, 97]} blink={blinkAt(u, 0.72)} {...(more.fig?.(u) || {})} mood={typeof mood === 'function' ? mood(u) : mood} />{over?.(u)}</>),
});

const Smiley = ({ x, y }) => <Go x={x} y={y}><circle r="7.800" fill="#ffd23f" stroke={INK} strokeWidth="1" /><path d="M -2.800,-1.500 v 0.100 M 2.800,-1.500 v 0.100" stroke={INK} strokeWidth="2" strokeLinecap="round" /><path d="M -3.500,2 Q 0,5.500 3.500,2" stroke={INK} strokeWidth="1.300" fill="none" strokeLinecap="round" /></Go>;

export default {
  goodbye: {
    loop: 1.600, still: 0.100,
    art: (u) => (
      <>
        <Ground x={48} rx={36} /><Door x={50} h={74} w={36} open={0.75} room="#ffe08a" />
        <Fig look={CAST.mia} s={0.22} at={[36, 91]} mood={{ smile: 7, w: 14, open: 6, brow: 4, blush: 1 }} tilt={4 * wave(u)}
          armL={{ to: [-74 + 8 * wave(u, 2), 128], bend: -1, hand: 'open', r: 178 - 18 * wave(u, 2) }} />
      </>
    ),
  },
  old: {
    loop: 3.600, still: 0.200,
    art: (u) => (
      <>
        <Ground x={48} rx={24} />
        <I w={4.600} d={`M 68,90 V 58 C 68,51 59,51 59,57`} /><I w={2.300} c="#c98d55" d={`M 68,90 V 58 C 68,51 59,51 59,57`} />
        <Fig look={CAST.pop} s={0.215} at={[46, 91]} turn={0.25} lean={7 + wave(u)} tilt={4 + 2 * wave(u)} mood={{ smile: 5, w: 11, brow: 1, lidL: 0.75, lidR: 0.75, blush: 0.7 }} blink={blinkAt(u, 0.6)}
          armR={{ to: [80, 244 + wave(u)], bend: 1, hand: 'fist', r: -40 }} armL={{ to: [-18, 296], bend: -1 }} />
      </>
    ),
  },
  young: {
    loop: 1.800, still: 0.120,
    art: (u) => {
      const j = Math.abs(wave(u));
      return (
        <>
          <Ground x={42} rx={17 - 4 * j} />
          <path d={`M 57.500,${57 - 8 * j} Q 66,${62 - 6 * j} ${71 + 1.500 * wave(u)},${49 - 4 * j}`} fill="none" stroke={INK} strokeWidth="1.200" /><Go x={71 + 1.500 * wave(u)} y={34 - 4 * j}><I f="#e8584d" d="M 0,12 C -14,2 -10,-16 0,-16 C 10,-16 14,2 0,12 Z" /><I f="#e8584d" d="M -2,15 L 0,12 L 2,15 Z" /><path d="M -5,-8 Q -4,-11 -1,-12" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></Go>
          <Fig look={{ ...CAST.max, hair: 'tuft' }} s={0.225} at={[41, 91 - 8 * j]} mood={{ smile: 8, w: 14, open: 10, brow: 4, blush: 1.200 }} tilt={5 * wave(u)}
            armR={{ to: [78, 226], bend: 1, hand: 'fist' }} armL={{ to: [-80, 150], bend: -1, hand: 'open' }} legL={{ to: [-28, 393 - 6 * j], r: 14 * j }} legR={{ to: [28, 393 - 6 * j], r: -14 * j }} />
        </>
      );
    },
  },
  head: {
    loop: 3, still: 0.150,
    art: (u) => (
      <>
        <Fig look={CAST.leo} bust s={0.35} at={[48, 104]} mood={{ smile: 5, w: 12, brow: 3, blush: 0.8 }} blink={blinkAt(u, 0.6)} />
        <ellipse cx="48" cy="43" rx="27" ry="31" fill="none" stroke="#e8584d" strokeWidth="2.600" strokeDasharray="6 4.500" strokeDashoffset={-u * 21} strokeLinecap="round" />
        <Go x={77 + 2 * swell(u * 2)} y={20 - 2 * swell(u * 2)} r={-45}><I f="#ffd23f" d="M 0,0 L 8,-6 V -2.500 H 17 V 2.500 H 8 V 6 Z" /></Go>
      </>
    ),
  },
  nose: {
    loop: 2.600, still: 0.200,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.leo, nose: 'round' }} bare bust s={0.62} at={[47, 128]} mood={{ smile: 5, w: 13, brow: 3, blush: 0.5 }} blink={blinkAt(u, 0.6)} />
        <circle cx="50" cy="51" r={11 + 0.8 * swell(u * 2)} fill="none" stroke="#e8584d" strokeWidth="2.800" />
        <Go x={62 + 2 * swell(u * 2)} y={56 + 1.500 * swell(u * 2)} r={28}><I f="#ffd23f" d="M 0,0 L 9,-7 V -3 H 20 V 3 H 9 V 7 Z" /></Go>
      </>
    ),
  },
  'excuse-me': {
    loop: 2.800, still: 0.250,
    art: (u) => (
      <>
        <Fig look={CAST.kim} bust s={0.32} at={[42, 97]} mood={{ smile: 3, w: 10, open: 5, brow: 5, worry: 3, blush: 0.9 }} talk={0.5 * Math.abs(wave(u, 3))} tilt={5 + 2 * wave(u)} blink={blinkAt(u, 0.75)}
          armR={{ to: [84 + 2 * wave(u, 2), 146], bend: 1, hand: 'point', r: 184 }} />
        <Rays x={71} y={48} r={13} n={3} from={-120} to={-20} u={u * 2} />
      </>
    ),
  },
  who: {
    loop: 3.200, still: 0.200,
    art: (u) => (
      <>
        <g><path d="M 17,97 C 17,76 30,72 40,70 V 63 C 30,58 28,46 30,38 C 33,22 63,22 66,38 C 68,46 66,58 56,63 V 70 C 66,72 79,76 79,97 Z" fill="#7f8db5" stroke={INK} strokeWidth="1.200" strokeLinejoin="round" /></g>
        <Mark x={48} y={48 + 1.500 * wave(u)} s={1.350} f="#ffffff" />
        <Mark x={83} y={24 - 2 * swell(u)} s={0.800} f="#1f5c99" /><Mark x={14} y={34 + 2 * swell(u)} s={0.600} f="#1f5c99" />
      </>
    ),
  },
  near: {
    loop: 2.800, still: 0.200,
    art: (u) => (
      <>
        <Ground x={48} rx={34} /><Fig look={CAST.max} s={0.21} at={[37, 91]} tilt={5 + 2 * wave(u)} turn={0.2} mood={{ smile: 7, w: 13, brow: 3, blush: 1 }} blink={blinkAt(u, 0.6)} />
        <Fig look={CAST.zoe} s={0.21} at={[61, 91]} tilt={-5 - 2 * wave(u)} turn={-0.2} mood={{ smile: 7, w: 13, brow: 3, blush: 1 }} blink={blinkAt(u, 0.4)} />
        <path d={`M ${8 + 3 * swell(u * 2)},50 h 9 m -4,-4 l 4,4 l -4,4 M ${88 - 3 * swell(u * 2)},50 h -9 m 4,-4 l -4,4 l 4,4`} stroke="#3fa66a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  there: {
    loop: 2.600, still: 0.200,
    art: (u) => (
      <>
        <Ground x={48} rx={42} /><Fig look={CAST.raj} bust s={0.26} at={[28, 91]} turn={0.5} mood={{ smile: 5, w: 11, open: 4, brow: 3, look: 1.300, blush: 0.7 }} tilt={2 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [102 + 3 * wave(u, 2), 184], bend: 1, hand: 'point', r: -104 }} />
        <Ir x={72} y={70} w={18} h={20} r={1} f="#fff3d9" /><I f="#e8584d" d="M 68,71 L 81,56 L 94,71 Z" /><Ir x={78} y={78} w={6} h={12} r={0.5} f="#a0694f" /><I f="#e8584d" d={`M 81,${50 - 3 * swell(u * 2)} C 78,${44 - 3 * swell(u * 2)} 74.500,${41 - 3 * swell(u * 2)} 74.500,${36 - 3 * swell(u * 2)} A 6.500 6.500 0 0 1 87.500,${36 - 3 * swell(u * 2)} C 87.500,${41 - 3 * swell(u * 2)} 84,${44 - 3 * swell(u * 2)} 81,${50 - 3 * swell(u * 2)} Z`} /><Ic x={81} y={36 - 3 * swell(u * 2)} r={2.400} f="#fff" />
      </>
    ),
  },
  strong: {
    loop: 2.600, still: 0.500,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.32, 1], [0.68, 1], [1, 0]]);
      const y = mix(216, 92, k), at = [48, 91], s = 0.21;
      const by = 91 + (y - 8 - 408) * s;
      const bar = <g><I w={3.400} d={`M 8,${by} H 88`} /><I w={1.400} c="#b9bcc9" d={`M 8,${by} H 88`} />{[[10, 8], [15, 11], [81, 11], [86, 8]].map(([x, h]) => <Ir key={x} x={x - 2.500} y={by - h} w={5} h={h * 2} r={1.500} f="#3b4290" />)}</g>;
      return (
        <>
          <Ground x={48} rx={24} />{bar}
          <Fig look={{ ...CAST.ben, sleeve: 'short', bottoms: 'shorts', bottomColor: '#262b63' }} s={s} at={at} drop={10 * (1 - k)} mood={{ smile: mix(-1, 7, k), w: 12, open: 6 * k, brow: -1 + 4 * k, worry: -3 * (1 - k), blush: 1.200 }}
            armL={{ to: [-72, y], len: 1.150, bend: -1, hand: 'fist', r: 180 }} armR={{ to: [72, y], len: 1.150, bend: 1, hand: 'fist', r: 180 }} />
        </>
      );
    },
  },
  pain: face(CAST.leo, (u) => ({ smile: -4, w: 13, open: 7 + 2 * wave(u, 2), lidL: 0, lidR: 0, brow: -1, worry: 5, blush: 0.6 }), { loop: 1.600, fig: (u) => ({ at: [44, 97], s: 0.32, tilt: -7 + 2 * wave(u, 2), armR: { to: [-14, 252], bend: 1, hand: 'flat', r: 104 }, armL: { to: [24, 272], bend: -1, hand: 'flat', r: -100 } }) },
    (u) => <><Bolt x={78} y={48} s={1.150 + 0.15 * swell(u * 2)} /><Bolt x={84} y={78} s={0.75 + 0.1 * swell(u * 2)} /></>),
  headache: face(CAST.kim, (u) => ({ smile: -5, w: 11, lidL: 0, lidR: 0, brow: -1, worry: 6, blush: 0.4 }), { loop: 1.800, fig: (u) => ({ s: 0.32, at: [48, 98], tilt: 5 + 2 * wave(u), armL: { to: [-58, 116], bend: -1, hand: 'flat', r: 190 }, armR: { to: [60, 116], bend: 1, hand: 'flat', r: 170 } }) },
    (u) => <><Bolt x={15} y={24} s={1 + 0.15 * swell(u * 2)} /><Bolt x={82} y={22} s={1 + 0.15 * swell(u * 2)} /></>),
  fever: face(CAST.max, { smile: -3, w: 10, lidL: 0.4, lidR: 0.4, brow: 0, worry: 5, blush: 1.330, flush: '#ff5a4d' }, { fig: (u) => ({ s: 0.34, at: [46, 97], tilt: -5 + 2 * wave(u) }) },
    (u) => <><OnFace s={0.34} at={[46, 97]}><Thermo x={53} y={62} r={-14} /><I f="#fff" d="M 28,25 Q 46,18 64,25 L 65,35 Q 46,28 27,35 Z" /></OnFace>{[0, 0.5].map((d, i) => { const v = (u * 1 + d) % 1; return <path key={i} d={`M ${76 + i * 8},${34 - v * 12} q -3,-3.500 0,-7 q 3,-3.500 0,-7`} fill="none" stroke="#e8584d" strokeWidth="2.200" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; })}<I f="#7dc4f5" w={0.8} d={`M 27,${50 + 6 * u} q 3,4.200 0,6 q -3,-1.800 0,-6 Z`} o={Math.sin(u * Math.PI)} /></>),
  cough: {
    loop: 1.800, still: 0.200,
    art: (u) => {
      const k = Math.max(0, Math.sin(u * Math.PI * 4)) * (u < 0.5 ? 1 : 0);
      return (
        <>
          <Fig look={CAST.sam} bust s={0.32} at={[38 + 2 * k, 97]} turn={0.55} nod={4 * k} tilt={4 + 6 * k} mood={{ smile: -2, w: 9, open: 9, lidL: 0, lidR: 0, brow: -1, worry: 5, blush: 0.9 }} armR={{ to: [54, 186], bend: 1, hand: 'fist', r: 150 }} />
          {[[74, 56, 4], [83, 50, 5], [84, 62, 3.600], [91, 57, 3]].map(([x, y, r], i) => { const v = clamp((u - 0.05 - i * 0.05) / 0.6); return <Ic key={i} x={x + 3 * v} y={y} r={r * (0.6 + 0.4 * v)} f="#e6ebf5" w={0.9} o={v > 0 ? 1 - v * v : 0.001} />; })}
        </>
      );
    },
  },
  happy: face(CAST.sam, { smile: 9, w: 17, open: 8, brow: 4, blush: 1.200 }, { loop: 2.400, fig: (u) => ({ tilt: 5 * wave(u), at: [48, 98 - 2 * Math.abs(wave(u, 1))], armL: { to: [-116, 146 + 8 * wave(u, 2)], raw: true, bend: -1, hand: 'open', r: 168 + 8 * wave(u, 2) }, armR: { to: [116, 146 + 8 * wave(u, 2)], raw: true, bend: 1, hand: 'open', r: 192 - 8 * wave(u, 2) } }) }, (u) => <Rays x={48} y={50} r={36} n={5} from={-138} to={-42} u={u} />),
  sad: face(CAST.eva, { smile: -7, w: 12, brow: 2, worry: 7, lidL: 0.8, lidR: 0.8, pitch: 6, blush: 0.3 }, { fig: (u) => ({ tilt: -6 + 2 * wave(u), armR: { to: [52 + 2 * wave(u), 154], raw: true, elbow: [80, 246], hand: 'flat', r: 184 } }) }, (u) => <OnFace s={0.35} at={[48, 97]}><I f="#7dc4f5" w={0.9} o={Math.sin(clamp(u / 0.8) * Math.PI) || 0.001} d={`M 42,${54 + 16 * ease(u / 0.8)} q 3.400,4.800 0,6.800 q -3.400,-2 0,-6.800 Z`} /></OnFace>),
  sorry: face(CAST.zoe, { smile: -3, w: 10, brow: 3, worry: 8, look: 0, lidL: 0.9, lidR: 0.9, pitch: 5, blush: 1 }, { still: 0.100, fig: (u) => ({ at: [40, 97], s: 0.32, tilt: -6 + 2 * wave(u), armL: { to: [-2, 226], bend: -1, hand: 'flat', r: -174 }, armR: { to: [10, 226], bend: 1, hand: 'flat', r: 174 } }) }, (u) => <Go x={79} y={28 - 2 * swell(u)}><Heart x={0} y={0} s={1.250} /><I w={1.300} d="M 0,-5 L -2.500,0 L 2,3 L 0,9" /></Go>),
  quiet: face(CAST.kim, { smile: 1, w: 5, open: 3, brow: 4, blush: 0.8 }, { fig: (u) => ({ s: 0.35, tilt: 3 * wave(u), armR: { to: [10, 176], bend: 1, hand: 'point', r: 176 } }) }, (u) => <g stroke="#1f5c99" strokeWidth="2.200" fill="none" strokeLinecap="round" opacity="0.9"><path d="M 80,40 l 8,-6 v 20 l -8,-6 h -5 v -8 Z" fill="#fff" strokeLinejoin="round" stroke={INK} strokeWidth="1.300" /><path d="M 73,56 L 91,32" stroke="#e8584d" strokeWidth="3" /></g>),
  wet: {
    loop: 1.600, still: 0.200,
    art: (u) => (
      <>
        <Go x={50} y={14}><I f="#c3cee6" d="M -26,8 C -34,8 -34,-3 -25,-4 C -24,-13 -9,-14 -6,-7 C 0,-15 16,-13 17,-4 C 27,-6 32,8 22,8 Z" /></Go>
        <Fig look={{ ...CAST.leo, hair: 'straight', lashes: false, hairColor: '#33211b', top: 'plain', topColor: '#4a90e2' }} bust s={0.29} at={[48, 97]} mood={{ smile: -4, w: 11, lidL: 0.7, lidR: 0.7, brow: 0, worry: 4, blush: 0.4 }} tilt={2 * wave(u, 2)} />
        {[18, 30, 42, 54, 66, 78, 24, 72].map((x, i) => { const v = (u * 2 + i * 0.37) % 1; return <path key={i} d={`M ${x},${24 + v * 66} v 6`} stroke="#2f86e0" strokeWidth="2.200" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; })}
        <path d="M 16,94 q 6,-4 12,0 M 68,94 q 6,-4 12,0" stroke="#2f86e0" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  sour: face(CAST.max, (u) => ({ smile: -2, w: 5, open: 3, lidL: 0, lidR: u > 0.5 && u < 0.75 ? 0.6 : 0, brow: -3, worry: -3, blush: 1 }), { loop: 2, still: 0.100, fig: (u) => ({ s: 0.33, at: [40, 97], tilt: 7 * wave(u, 2) * (u < 0.5 ? 1 : 0.2) }) }, () => <Go x={79} y={62} r={12}><Ic x={0} y={0} r={13} f="#ffd23f" /><Ic x={0} y={0} r={10} f="#fff6c9" w={0.8} /><path d="M 0,-9 V 9 M -7.800,-4.500 L 7.800,4.500 M -7.800,4.500 L 7.800,-4.500" stroke="#f0b51f" strokeWidth="1.500" /></Go>),
  // The question and its answer: the same two friends, and the bubble changes sides.
  'how-are-you': {
    loop: 3, still: 0.300,
    art: (u) => (
      <>
        <Fig look={CAST.sam} bust s={0.245} at={[73, 97]} turn={-0.45} mood={{ smile: 3, w: 10, brow: 4, blush: 0.7 }} tilt={-4 + 2 * wave(u)} blink={blinkAt(u, 0.55)} />
        <Fig look={CAST.mia} bust s={0.265} at={[27, 97]} turn={0.4} mood={{ smile: 7, w: 13, brow: 5, blush: 1 }} talk={u < 0.5 ? Math.abs(wave(u, 4)) * 0.8 : 0.2} tilt={6 + 3 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [92, 218 + 5 * wave(u)], bend: 1, hand: 'open', r: -100, back: false }} />
        <Bubble x={40} y={18} w={44} h={29} tail={[33, 44]}><Smiley x={31} y={18} /><Mark x={50} y={17} s={0.78} /></Bubble>
      </>
    ),
  },
  'im-fine': {
    loop: 2.400, still: 0.250,
    art: (u) => (
      <>
        <Fig look={CAST.mia} bust s={0.215} at={[18, 97]} turn={0.45} mood={{ smile: 7, w: 13, brow: 3, blush: 1 }} tilt={4 + 2 * wave(u)} blink={blinkAt(u, 0.5)} />
        <Fig look={CAST.sam} bust s={0.270} at={[59, 97]} mood={{ smile: 9, w: 16, open: 6, brow: 4, blush: 1.1 }} tilt={-4 + 3 * wave(u)} blink={blinkAt(u, 0.7)} armR={{ to: [112, 226 + 5 * wave(u, 2)], raw: true, bend: 1, hand: 'thumb', big: 1.2, mirror: true, r: -92 + 4 * wave(u, 2) }} />
        <Bubble x={37} y={17} w={42} h={27} tail={[47, 42]} f="#d6f1de"><Smiley x={27} y={17} /><path d="M 40,17 l 4,4.500 l 7.500,-9" stroke="#3fa66a" strokeWidth="3.600" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Bubble>
      </>
    ),
  },
  why: {
    loop: 3, still: 0.250,
    art: (u) => {
      const k = swell(u * 2) * 5;
      return (
        <>
          <Fig look={CAST.leo} bust s={0.32} at={[48, 97]} mood={{ smile: -2, w: 9, brow: 2, browR: 6, worry: -1, blush: 0.4 }} tilt={-8 + 2 * wave(u)} blink={blinkAt(u, 0.7)} armL={{ to: [-92, 218 - k], bend: -1, hand: 'open', r: 130 }} armR={{ to: [92, 218 - k], bend: 1, hand: 'open', r: -130 }} />
          <Mark x={81} y={24 - 2 * swell(u)} s={1.250} /><Mark x={16} y={34 + 2 * swell(u)} s={0.800} f="#7d62c9" />
        </>
      );
    },
  },
  selfie: {
    loop: 3, still: 0.250,
    art: (u) => {
      const flash = u > 0.4 && u < 0.52;
      const at = [34, 97], s = 0.31, h = [96, 134];
      const q = spot(at, s, true)(...h);
      return (
        <>
          <Fig look={CAST.ana} bust s={s} at={at} mood={{ smile: 9, w: 16, open: u > 0.3 && u < 0.7 ? 8 : 4, lidL: u > 0.3 && u < 0.7 ? 0 : 1, arc: 0.9, brow: 4, look: 1, blush: 1.100 }} tilt={8}
            armR={{ to: h, bend: 1, len: 1.050, hand: 'fist', r: 200, held: <Go x={q[0] + 1} y={q[1] - 6} r={10}><Ir x={-8.500} y={-13} w={17} h={26} r={2.600} f="#262b63" /><Ic x={-4} y={-8.500} r={2.400} f="#7dc4f5" /><Ic x={3} y={-9} r={1.100} f="#ffe27a" w={0.7} /></Go> }} />
          {flash && <Star x={q[0] + 4} y={q[1] - 15} r={13} f="#fff6c9" />}
          <Heart x={84} y={76 - 3 * swell(u)} s={0.600} />
        </>
      );
    },
  },
  'video-call': {
    loop: 3.200, still: 0.200,
    art: (u) => (
      <>
        <I f="#5a6480" d="M 40,78 H 56 L 59,89 H 37 Z" /><Ir x={28} y={87} w={40} h={4} r={2} f="#5a6480" /><Ir x={5} y={10} w={86} h={69} r={4} f="#3b4290" /><Ir x={10} y={15} w={76} h={59} r={1.500} f="#a9d8fb" />
        <svg x="10.500" y="15.500" width="75" height="58" viewBox="10.500 15.500 75 58"><Fig look={CAST.gran} bust s={0.24} at={[42, 77]} mood={{ smile: 7, w: 13, open: 4, brow: 4, blush: 0.9 }} talk={u < 0.5 ? Math.abs(wave(u, 4)) : 0} tilt={3 * wave(u)} armL={{ to: [-82 + 6 * wave(u, 3), 166], bend: -1, hand: 'open', r: 178 - 14 * wave(u, 3) }} /></svg>
        <Ir x={62} y={19} w={21} h={21} r={1.500} f="#ffe9a8" /><svg x="62.500" y="19.500" width="20" height="20" viewBox="62.500 19.500 20 20"><Fig look={CAST.max} bust s={0.115} at={[72.500, 42]} mood={{ smile: 7, w: 14, open: 6, brow: 3, blush: 1 }} tilt={-4 * wave(u)} /></svg>
        <Ic x={76} y={65} r={5} f="#e8584d" /><path d="M 73.500,66 Q 76,63 78.500,66" stroke="#fff" strokeWidth="1.700" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  hug: {
    loop: 2.800, still: 0.200,
    art: (u) => (
      <>
        <Fig look={{ ...CAST.leo, topColor: '#4a90e2' }} bust s={0.32} at={[61, 98]} turn={-0.4} tilt={-11 - 2 * wave(u)} mood={{ smile: 7, w: 13, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.200 }} />
        <Fig look={CAST.mia} bust s={0.32} at={[35, 98]} turn={0.4} tilt={11 + 2 * wave(u)} mood={{ smile: 7, w: 13, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.200 }} armR={{ to: [112, 250], len: 1.250, bend: 1, hand: 'flat', r: -80 }} />
        <Heart x={48} y={12 - 2 * swell(u)} s={1 + 0.1 * Math.max(0, wave(u, 2))} />
      </>
    ),
  },
  'to-fall-in-love': {
    loop: 2.600, still: 0.450,
    art: (u) => {
      const b = 1 + 0.14 * Math.max(0, wave(u, 2));
      return (
        <>
          <Fig look={{ ...CAST.sam, topColor: '#f5a7b8' }} bust s={0.35} at={[48, 97]} mood={{ smile: 8, w: 15, open: 8, lidL: 0, lidR: 0, brow: 6, blush: 1.330 }} tilt={5 * wave(u)}
            armL={{ to: [16, 252], raw: true, bend: -1, hand: 'flat', r: -112 }} armR={{ to: [-14, 244], raw: true, bend: 1, hand: 'flat', r: 112 }} />
          <OnFace s={0.35} at={[48, 97]}><g transform={`rotate(${5 * wave(u)} 48 68)`}><Heart x={42} y={48.500} s={0.920 * b} /><Heart x={55} y={48} s={0.920 * b} /></g></OnFace>
          {[[14, 0], [82, 0.3], [76, 0.65], [22, 0.8]].map(([x, d], i) => { const v = (u + d) % 1; return <Heart key={i} x={x + 2 * Math.sin(v * 7)} y={52 - 36 * v} s={0.7} f="#f5768a" o={Math.sin(v * Math.PI)} />; })}
        </>
      );
    },
  },
  'to-get-married': {
    loop: 3, still: 0.200,
    art: (u) => (
      <>
        <Ground x={48} rx={34} />
        <I f="#ffffff" o={0.95} d="M 18,22 C 10,44 8,68 7,89 L 34,90 C 38,64 40,40 36,20 Z" />
        <Fig look={{ ...CAST.ana, hair: 'bun', topColor: '#ffffff', bottoms: 'skirt', bottomColor: '#ffffff', shoeColor: '#f6e6ea' }} s={0.21} at={[32, 91]} turn={0.3} tilt={4 + 2 * wave(u)} mood={{ smile: 8, w: 14, lidL: 0, lidR: 0, arc: 1, brow: 3, blush: 1.200 }} armR={{ to: [60, 282], bend: 1, hand: 'fist' }} armL={{ to: [2, 250], bend: -1, hand: 'fist', r: -100 }} />
        <Go x={31} y={57}><I f="#3fa66a" d="M -2,2 L 0,9 L 2,2 Z" />{[[-3.500, 0, '#f5768a'], [3.500, 0, '#ffd23f'], [0, -3, '#fff'], [0, 1.500, '#e8508a']].map(([x, y, f]) => <Ic key={f} x={x} y={y} r={2.700} f={f} w={0.8} />)}</Go>
        <Fig look={{ ...CAST.leo, neck: 'collar', topColor: '#2b2d3a', collarColor: '#fff', tie: '#e8584d', bottomColor: '#2b2d3a', shoeColor: '#2b1f24' }} s={0.21} at={[62, 91]} turn={-0.3} tilt={-4 - 2 * wave(u)} mood={{ smile: 8, w: 14, brow: 3, blush: 1 }} blink={blinkAt(u, 0.6)} armL={{ to: [-62, 282], bend: -1, hand: 'fist' }} />
        <Heart x={47} y={6 - swell(u)} s={0.6} />
        {Array.from({ length: 8 }, (_, i) => { const v = (u + i * 0.41) % 1; return <circle key={i} cx={8 + ((i * 37) % 82)} cy={4 + v * 80} r="1.500" fill={['#f5768a', '#ffd23f', '#7d62c9', '#4a90e2'][i % 4]} opacity={Math.sin(v * Math.PI)} />; })}
      </>
    ),
  },
};
