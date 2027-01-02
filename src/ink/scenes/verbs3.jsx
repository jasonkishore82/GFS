import Fig, { Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, clamp, ease, keys, mix, swell, wave, Behind } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, running, span, spot, walking } from './moves.js';
import { Book, Table } from './verbs1.jsx';
import { Box, Door, Gift, Phone } from './verbs2.jsx';

const Water = ({ y, u, f = '#4a90e2', l = '#a9d2ff', h = 96 }) => {
  const x = -36 + (((-u * 32) % 32) + 32) % 32;
  let d = `M ${x},${y}`;
  for (let i = 0; i < 10; i++) d += ` q 4,-4 8,0 t 8,0`;
  return <g><path d={`${d} V ${h} H -40 Z`} fill={f} /><path d={d} fill="none" stroke={l} strokeWidth="2.2" /></g>;
};
const Chair = ({ x, y = 91, f = '#a0694f' }) => <g><Ir x={x - 14} y={y - 43} w={4.5} h={43} r={1.5} f={f} /><Ir x={x + 9} y={y - 20} w={4} h={20} r={1} f={f} /><Ir x={x - 14} y={y - 23} w={28} h={5} r={1.5} f={f} /></g>;

export default {
  'to-swim': {
    loop: 2, still: 0.12,
    art: (u) => {
      const a = u * 360;
      const arm = (d) => { const t = (a + d) * Math.PI / 180; return [Math.cos(t) * 13, Math.sin(t) * 13]; };
      const one = arm(-60), two = arm(120);
      const Arm = ([x, y]) => <g><path d={`M 47,55 L ${47 + x},${55 + y * 1.1}`} stroke={INK} strokeWidth="7.500" strokeLinecap="round" /><path d={`M 47,55 L ${47 + x},${55 + y * 1.1}`} stroke="#e8b48c" strokeWidth="5.300" strokeLinecap="round" /></g>;
      return (
        <>
          <Water y={52} u={-u} f="#8cc4f5" l="#d8eefc" />
          <I f="#262b63" d={`M 12,${57 + wave(u, 3)} Q 28,50 48,54 L 48,64 Q 28,62 12,${60 + wave(u, 3)} Z`} />
          {Arm(two)}
          <Fig look={{ ...CAST.eva, hair: 'buzz', hairColor: '#e8584d', shineColor: '#ffb3ab', skinColor: '#e8b48c' }} bare bust s={0.24} at={[60, 80 + wave(u, 2)]} rotate={12} turn={0.6} mood={{ smile: 6, w: 12, open: 6 + 4 * wave(u, 1), brow: 3, blush: 1 }} />
          {Arm(one)}
          <Water y={62 + 0.8 * wave(u)} u={-u} />
          <path d={`M ${16 + 3 * wave(u, 3)},56 l -4,-5 M ${11 + 3 * wave(u, 3)},59 l -6,-2 M ${22 + 3 * wave(u, 3)},54 l -1,-6`} stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 20,76 h 12 M 56,82 h 14 M 36,89 h 9" stroke="#a9d2ff" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    },
  },
  'to-wait': {
    loop: 4, still: 0.3,
    art: (u) => {
      const tap = Math.max(0, wave(u, 6)) * (u < 0.6 ? 1 : 0);
      return (
        <>
          <Ground x={40} rx={26} />
          <I w={2.6} d="M 78,38 V 90" /><Ic x={78} y={24} r={14.5} f="#fff" /><I w={2.2} d={`M 78,24 L ${78 + 9 * Math.sin(u * Math.PI * 2)},${24 - 9 * Math.cos(u * Math.PI * 2)}`} /><I w={2.6} d="M 78,24 L 83,27" /><Ic x={78} y={24} r={1.2} f={INK} />
          <Fig look={CAST.raj} s={0.215} at={[36, 91]} mood={{ smile: -1, w: 10, brow: 1, browR: 3, lidL: 0.7, lidR: 0.7, look: u > 0.6 ? 2 : 0, blush: 0.3 }} tilt={u > 0.6 ? 6 * part(u, 0.6, 0.68) * (1 - part(u, 0.9, 1)) : 0}
            armL={{ to: [38, 252], bend: -1, hand: 'fist', r: -90 }} armR={{ to: [-36, 240], bend: 1, hand: 'flat', r: 80 }} legR={{ r: -20 * tap }} />
        </>
      );
    },
  },
  'to-find': {
    loop: 3.4, still: 0.75,
    art: (u) => {
      const x = keys(u, [[0, -14], [0.22, 12], [0.5, -2], [0.92, -2], [1, -14]]);
      const yes = span(u, 0.5, 0.58, 0.9, 0.97);
      const at = [40, 97], s = 0.3;
      const gx = 62 + x * 0.8, gy = 66;
      return (
        <>
          <Fig look={{ ...CAST.leo, hair: 'crop', topColor: '#7fc6a4' }} bust s={s} at={at} turn={0.35} mood={{ smile: mix(1, 8, yes), w: mix(8, 14, yes), open: 10 * yes, brow: 2 + 4 * yes, look: x / 8, blush: 0.8 }}
            armR={{ to: [(gx + 11 - at[0]) / s, 250 + (gy + 14 - at[1]) / s], bend: 1, hand: 'fist', r: 150 }} />
          <Go x={62} y={67} s={1.15}><g><Ic x={-7} y={0} r={5} f="#ffd23f" /><Ic x={-7} y={0} r={1.8} f="#fff" /><I f="#ffd23f" d="M -2.200,-1.500 H 11 V 5 H 8 V 1.500 H 5.500 V 4 H 3 V 1.500 H -2.200 Z" /></g></Go>
          <Go x={gx} y={gy}><I w={5} d="M 9,9 L 17,18" /><I w={2.6} c="#a0694f" d="M 9,9 L 17,18" /><circle r="13" fill="#d8eefc" opacity="0.35" /><Ic x={0} y={0} r={13} w={3.4} /><circle r="13" fill="none" stroke="#e8584d" strokeWidth="1.6" /></Go>
          {yes > 0 && [-55, -20, 15].map((d) => <path key={d} opacity={yes} d={`M ${62 + 18 * Math.cos(d / 57.3)},${66 + 18 * Math.sin(d / 57.3)} l ${5 * Math.cos(d / 57.3)},${5 * Math.sin(d / 57.3)}`} stroke="#e09a1c" strokeWidth="2.2" strokeLinecap="round" />)}
        </>
      );
    },
  },
  'to-drive': {
    loop: 1.2, still: 0.2,
    art: (u) => {
      const b = 0.7 * Math.abs(wave(u, 2));
      const wheel = (x) => <Go x={x} y={78} r={u * 360}><Ic x={0} y={0} r={9} f="#3a3a46" /><Ic x={0} y={0} r={4.4} f="#d5d9e4" /><I w={0.9} d="M -4,0 H 4 M 0,-4 V 4" /></Go>;
      return (
        <>
          <Ground x={48} y={87} rx={42} />
          <g transform={`translate(0 ${b})`}>
            <I f="#e8584d" d="M 22,54 L 31,31 Q 32.500,28 36,28 H 60 Q 63,28 65,31 L 76,54 Z" />
            <I f="#d8eefc" d="M 28,53 L 35,34 H 47 V 53 Z M 50,53 V 34 H 60 L 70,53 Z" />
            <svg x="28" y="20" width="44" height="33.500" viewBox="28 20 44 33.500"><Fig look={{ ...CAST.sam, hair: 'crop' }} bust s={0.165} at={[55, 60]} turn={0.7} mood={{ smile: 7, w: 13, brow: 2, blush: 0.8 }} blink={blinkAt(u, 0.5)} armL={{ to: [62, 228], bend: -1, hand: 'fist' }} /></svg>
            <I w={2.4} d="M 66,45 L 63,53" />
            <I f="#e8584d" d="M 8,54 H 82 Q 91,56 91,65 V 74 Q 91,77 88,77 H 8 Q 5,77 5,74 V 58 Q 5,54 8,54 Z" />
            <I d="M 48.500,54 V 76 M 54,60 H 59" /><Ie x={88} y={63} rx={2.4} ry={3.4} f="#ffe27a" /><Ir x={4} y={59} w={3.500} h={6} r={1} f="#b83d36" />
          </g>
          {wheel(24)}{wheel(72)}
          <path d="M 2,90 H 94" stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
          {[0, 1, 2, 3].map((i) => { const x = (((i * 32 - u * 32) % 128) + 128) % 128 - 16; return <path key={i} d={`M ${x},93.500 h 12`} stroke="#6d7fae" strokeWidth="1.600" strokeLinecap="round" />; })}
        </>
      );
    },
  },
  'to-laugh': {
    loop: 1.4, still: 0.1,
    art: (u) => {
      const h = Math.abs(wave(u, 2));
      return (
        <>
          <Fig look={{ ...CAST.sam, topColor: '#f39a3c' }} bust s={0.34} at={[48, 98 - 2 * h]} mood={{ smile: 5, w: 18, open: 17 + 3 * h, lidL: 0, lidR: 0, arc: 1, brow: 5, pitch: -4, blush: 1.3 }} tilt={6 * wave(u)}
            armL={{ to: [20, 268], bend: -1, hand: 'open', r: -90 }} />
          {[[-1, 14], [1, 82]].map(([k, x]) => <g key={k} fill="none" stroke="#e09a1c" strokeWidth="2.4" strokeLinecap="round"><path d={`M ${x},${40 - 2 * h} l ${k * 5},-3 M ${x - k * 0},${52 - 2 * h} h ${k * 6} M ${x - k * 2},${28 - 2 * h} l ${k * 4},-5`} /></g>)}
          {[-1, 1].map((k) => <I key={k} f="#7dc4f5" w={0.8} d={`M ${48 + k * 14},${59 + 3 * h} q ${k * 5},1 ${k * 4},5 q ${-k * 4},1 ${-k * 4},-5 Z`} />)}
        </>
      );
    },
  },
  'to-learn': {
    loop: 4, still: 0.5,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.15, 0], [0.85, 1], [1, 1]]);
      const fade = 1 - part(u, 0.93, 1) || 0.001;
      const items = [['A', '#e8584d'], ['B', '#3fa66a'], ['C', '#1f5c99']];
      return (
        <>
          <Fig look={CAST.zoe} bust s={0.29} at={[48, 82]} nod={6} mood={{ smile: 5, w: 11, lidL: 0.7, lidR: 0.7, brow: 3, look: Math.sin(u * 20), blush: 0.9 }} armL={{ to: [-22, 176], bend: -1, hand: 'fist', r: -160 }} />
          <Table y={86} legs={false} />
          <Book x={56} y={78} s={1.15} f="#1f9a90" />
          {[0, 1, 2].map((i) => <path key={i} d={`M 43,${73.500 + i * 3} q 5,0 9,1.500 M 60,${75 + i * 3} q 4,-1.500 9,-1.500`} fill="none" stroke="#a7b3cc" strokeWidth="1.2" strokeLinecap="round" />)}
          {items.map(([t, f], i) => { const v = clamp(k * 3 - i); const x = mix(56, [14, 80, 84][i], ease(v)), y = mix(70, [30, 22, 48][i], ease(v)) - 10 * Math.sin(v * Math.PI); return v > 0 && <Go key={t} x={x} y={y} s={0.5 + 0.5 * v} o={fade}><Ir x={-8} y={-8} w={16} h={16} r={3} f={f} /><path d={{ A: 'M -4,5 L 0,-5 L 4,5 M -2.400,1.500 H 2.400', B: 'M -3,-5 V 5 H 0.500 C 4.500,5 4.500,0 0.500,0 H -3 M 0.500,0 C 3.800,0 3.800,-5 0.500,-5 H -3', C: 'M 4,-3 C 1,-7 -4,-5 -4,0 C -4,5 1,7 4,3' }[t]} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></Go>; })}
        </>
      );
    },
  },
  'to-make': {
    loop: 3, still: 0.5,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.12, 0], [0.4, 1], [0.88, 1], [1, 0]]);
      const at = [32, 97], s = 0.3;
      const bx = mix(74, 60, k), by = mix(34, 57, k);
      return (
        <>
          <Behind y={88}><Fig look={CAST.max} bust s={s} at={at} mood={{ smile: 6, w: 11, open: 4 * k, brow: 2, look: 1, blush: 0.9 }} tilt={-3 + 4 * k}
            armL={{ to: [-26, 266], bend: -1, hand: 'fist' }} armR={{ to: [(bx + 6 - at[0]) / s, 250 + (by + 3 - at[1]) / s], bend: 1, hand: 'fist', r: 90 }} /></Behind>
          <Table y={86} legs={false} />
          <Ir x={48} y={75} w={12} h={11} r={1} f="#e8584d" /><Ir x={60} y={75} w={12} h={11} r={1} f="#ffd23f" /><Ir x={54} y={64} w={12} h={11} r={1} f="#4a90e2" />
          <I f="#3fa66a" d={`M ${bx},${by - 6} L ${bx + 8.500},${by + 7} H ${bx - 8.500} Z`} />
          {k > 0.97 && u < 0.6 && <Speed c="#e09a1c" d="M 73,54 l 3,-3 M 75,62 h 4 M 66,48 l 1.500,-4" />}
          <Ir x={78} y={75} w={11} h={11} r={1} f="#7d62c9" />
        </>
      );
    },
  },
  'to-live': {
    loop: 3, still: 0.2,
    art: (u) => (
      <>
        <Ground x={48} rx={40} />
        <Ir x={62} y={12} w={8} h={16} r={1} f="#b83d36" />
        {[0, 0.5].map((d, i) => { const v = (u + d) % 1; return <circle key={i} cx={66 + 6 * v} cy={10 - 9 * v} r={1.5 + 3 * v} fill="#c5c9d4" opacity={Math.sin(v * Math.PI)} />; })}
        <Ir x={15} y={42} w={66} h={48} r={1} f="#fff3d9" />
        <I f="#e8584d" d="M 8,44 L 48,10 L 88,44 L 82,47 H 14 Z" />
        <Ir x={21} y={50} w={32} h={27} r={1.5} f="#a9d8fb" />
        <svg x="21.500" y="50.500" width="31" height="26" viewBox="21.500 50.500 31 26"><Fig look={CAST.ana} bust s={0.155} at={[36, 80]} mood={{ smile: 7, w: 14, open: 5, brow: 3, blush: 1 }} tilt={4 * wave(u)} armR={{ to: [82 + 6 * wave(u, 2), 176], bend: 1, hand: 'open', r: -178 + 14 * wave(u, 2) }} /></svg>
        <Ir x={21} y={50} w={32} h={27} r={1.5} p={2} /><Ir x={19} y={76} w={36} h={4} r={1} f="#c98d55" />
        <Ir x={60} y={56} w={16} h={34} r={1.5} f="#a0694f" /><Ic x={72.500} y={74} r={1.3} f="#ffd23f" />
        <Heart x={48} y={32} s={0.6 + 0.06 * wave(u, 2)} f="#fff" />
      </>
    ),
  },
  'to-like': {
    loop: 2.4, still: 0.3,
    art: (u) => {
      const p = Math.max(0, wave(u, 2)) * 4;
      return (
        <>
          <Fig look={CAST.leo} bust s={0.33} at={[42, 97]} mood={{ smile: 9, w: 16, open: 7, brow: 4, blush: 1.1 }} tilt={4 * wave(u)} blink={blinkAt(u, 0.8)} armR={{ to: [58, 262], bend: 1, hand: 'none' }} />
          <Go x={72} y={64 - p}>
            <I f="#f5b700" d="M -9,12 L 8,12 L 11,34 H -14 Z" />
            <I f="#f3cba6" d="M -9,12 V -1 C -9,-4 -5,-6 -3,-11 C -1.500,-16 -2,-20 1.500,-21 C 6,-21.500 6,-14 4,-7 H 12 C 16,-7 16,-2 13,-1.500 C 16,-0.500 15.500,4 12.500,4 C 15,5 14,9 11,9 C 13,10 11.500,13.500 8,13.500 H -4 Z" /><I w={0.9} d="M 6,-1.500 H 13 M 6,4 H 12.500 M 6,9 H 11" />
          </Go>
          <Heart x={80} y={22 - 2 * swell(u)} s={0.85 + 0.08 * wave(u, 2)} />
        </>
      );
    },
  },
  'to-buy': {
    loop: 3.4, still: 0.35,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.3, 1], [0.5, 1], [0.75, 0], [1, 0]]);
      return (
        <>
          <Fig look={CAST.ben} bust s={0.22} at={[74, 72]} turn={-0.5} mood={{ smile: 7, w: 13, brow: 3, blush: 0.8 }} armR={{ to: [mix(-30, -78, k), 232], bend: 1, hand: 'flat', r: 100 }} />
          <Ir x={46} y={70} w={48} h={26} r={1} f="#c98d55" /><Ir x={43} y={66} w={54} h={6} r={1.5} f="#f0c48a" />
          <Fig look={CAST.eva} s={0.215} at={[22, 92]} turn={0.65} mood={{ smile: 7, w: 13, brow: 3, blush: 0.9 }}
            armL={{ to: [mix(50, 104, k), mix(250, 226, k)], bend: -1, hand: 'fist', r: -90, held: u < 0.52 && <Go x={mix(36, 49, k)} y={mix(56, 51, k)} r={-10}><Ir x={-6} y={-4} w={14} h={8} r={1} f="#7fc6a4" /><Ic x={1} y={0} r={2.2} f="#e3f5e9" /></Go> }}
            armR={{ to: [10, 306], back: true }} />
          <Go x={55} y={66}><I d="M -4,-13 C -4,-19 4,-19 4,-13" /><I f="#e8508a" d="M -7.500,-13 H 7.500 L 8.500,0 H -8.500 Z" /><Heart x={0} y={-6} s={0.35} f="#fff" /></Go>
        </>
      );
    },
  },
  'to-pay': {
    loop: 3, still: 0.5,
    art: (u) => {
      const k = keys(u, [[0, 0], [0.3, 1], [0.6, 1], [0.85, 0], [1, 0]]);
      const ok = span(u, 0.34, 0.42, 0.86, 0.95);
      return (
        <>
          <Go x={34} y={52} r={-6}><Ir x={-19} y={-34} w={38} h={72} r={6} f="#3b4290" /><Ir x={-14} y={-28} w={28} h={20} r={2} f="#d3f0dc" />
            {ok > 0.02 ? <path d="M -6,-18 L -1.500,-13 L 7,-23" fill="none" stroke="#2b7d50" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={ok} /> : <path d="M -8,-18 H 8" stroke="#2b7d50" strokeWidth="2.600" strokeLinecap="round" strokeDasharray="0.1 5.300" />}
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Ir key={i} x={-13 + (i % 3) * 9.500} y={-2 + Math.floor(i / 3) * 9} w={7} h={6} r={1.500} f={i === 8 ? '#3fa66a' : '#fff'} p={0.8} />)}</Go>
          {[0, 1].map((i) => <path key={i} d={`M ${56 + i * 4},${24 - i * 3} q ${4 + i},${7 + i * 3} 0,${14 + i * 6}`} fill="none" stroke="#1f5c99" strokeWidth="2.200" strokeLinecap="round" opacity={k > 0.6 ? 1 : 0.25} />)}
          <Go x={mix(82, 66, k)} y={mix(48, 42, k)} r={-12}>
            <I f="#c98f64" d="M 8,12 C 16,8 28,14 34,18 L 30,34 C 20,32 8,28 6,22 Z" />
            <Ir x={-15} y={-10} w={30} h={20} r={2.500} f="#f39a3c" /><path d="M -14.400,-5 H 14.400 V -0.500 H -14.400 Z" fill={INK} /><Ir x={-11} y={3} w={7} h={4} r={1} f="#ffe27a" p={0.7} />
            <I f="#c98f64" d="M 6,2 C 1,1 0,6 4,7 L 14,12 L 20,8 Z" />
            <I f="#1f9a90" d="M 30,12 L 48,20 L 40,44 L 24,34 Z" />
          </Go>
        </>
      );
    },
  },
  'to-say': {
    loop: 2.6, still: 0.45,
    art: (u) => {
      const p = span(u, 0.1, 0.26, 0.86, 0.97);
      return (
        <>
          <Fig look={{ ...CAST.leo, topColor: '#f2736d' }} bust s={0.31} at={[34, 97]} turn={0.4} mood={{ smile: 5, w: 12, open: 3, brow: 3, blush: 0.8 }} talk={u < 0.5 ? Math.abs(wave(u, 3)) : 0.1} tilt={2 * wave(u)} blink={blinkAt(u, 0.75)}
            armR={{ to: [74, 172], bend: 1, hand: 'flat', r: 164, back: false }} />
          <Go x={74} y={24} s={0.5 + 0.5 * p} o={p || 0.001}><Bubble x={0} y={0} w={38} h={27} tail={[-16, 24]} f="#ffd23f">
            {[-7.500, 5].map((x) => <path key={x} d={`M ${x + 4.500},-7 C ${x - 1},-6 ${x - 2.500},-1 ${x - 2},3 C ${x - 1.500},7 ${x + 4.500},6.500 ${x + 4.500},2.500 C ${x + 4.500},-0.500 ${x + 2},-1.500 ${x + 0.500},-1 C ${x + 1},-3.500 ${x + 2.500},-5 ${x + 5},-5.500 Z`} fill={INK} />)}
          </Bubble></Go>
        </>
      );
    },
  },
  'to-tell': {
    loop: 4, still: 0.4,
    art: (u) => {
      const p = span(u, 0.06, 0.18, 0.9, 0.98);
      return (
        <>
          <Fig look={CAST.gran} bust s={0.235} at={[23, 97]} turn={0.5} mood={{ smile: 5, w: 11, brow: 4, blush: 0.8 }} talk={Math.abs(wave(u, 5)) * 0.9} tilt={3 * wave(u, 2)} armR={{ to: [84, 196 + 8 * wave(u, 2)], bend: 1, hand: 'open', r: -150, back: false }} />
          <Fig look={CAST.max} bust s={0.22} at={[74, 98]} turn={-0.5} mood={{ smile: 7, w: 12, open: 6 + 3 * wave(u), brow: 7, lidL: 1.1, lidR: 1.1, blush: 1 }} tilt={-3 * wave(u)} />
          <Go x={52} y={19} s={0.7 + 0.3 * p} o={p || 0.001}><Bubble x={0} y={0} w={52} h={33} tail={[-20, 29]}>
            <I f="#8a94ab" d="M -13,12 V -5 H -9 V -8 H -6 V -5 H 6 V -8 H 9 V -5 H 13 V 12 Z" /><I f="#5a6480" d="M -4,12 V 5 Q -4,1 0,1 Q 4,1 4,5 V 12 Z" /><I d="M 0,-5 V -12" /><I f="#e8584d" d={`M 0,-12 l ${8 + wave(u, 3)},2.500 l -8,2.500 Z`} /><Star x={-19} y={-6} r={3.4} /><Star x={19} y={2} r={2.8} />
          </Bubble></Go>
        </>
      );
    },
  },
  'to-call': {
    loop: 2.4, still: 0.3,
    art: (u) => (
      <>
        <Fig look={CAST.ana} bust s={0.33} at={[40, 97]} mood={{ smile: 7, w: 12, brow: 3, blush: 1 }} talk={Math.abs(wave(u, 3)) * 0.8} tilt={7 + 2 * wave(u)} blink={blinkAt(u, 0.6)}
          armR={{ to: [70, 168], bend: 1, hand: 'fist', r: 196, held: <Phone x={62} y={61} s={1.35} r={12} /> }} />
        {[0, 1, 2].map((i) => { const v = (u * 2 + i / 3) % 1; return <path key={i} d={`M ${70 + v * 14},${52 - 5 - 4 * v} q ${4 + 2 * v},${6 + 4 * v} 0,${12 + 8 * v}`} fill="none" stroke="#1f5c99" strokeWidth="2.4" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; })}
      </>
    ),
  },
  'to-try': {
    loop: 2.4, still: 0.42,
    art: (u) => {
      const j = Math.sin(clamp((u - 0.25) / 0.4) * Math.PI);
      const crouch = span(u, 0.05, 0.2, 0.22, 0.3) + span(u, 0.62, 0.68, 0.7, 0.85);
      return (
        <>
          <Ground x={34} rx={18 - 5 * j} />
          <I w={1.6} d="M 62,10 H 94" /><Star x={78} y={16} r={7.500} />
          <g transform={`translate(0 ${-11 * j})`}>
            <Fig look={CAST.max} s={0.2} at={[38, 92]} turn={0.4} drop={24 * crouch} lean={6} mood={{ smile: 2, w: 12, open: 6, brow: 1, worry: -3, look: 1.5, pitch: -5, blush: 1.2 }}
              armR={{ to: [mix(60, 98, j), mix(250, 116, j)], bend: 1, hand: 'open' }} armL={{ to: [mix(-60, -58, j), mix(290, 262, j)], bend: -1, hand: 'fist' }}
              legL={{ to: [-20 - 10 * j, 393 - 4 * j], r: 26 * j }} legR={{ to: [18 - 4 * j, 393 - 26 * j], r: 30 * j }} />
          </g>
          {j > 0.4 && <Speed d="M 26,94 v -5 M 36,95 v -7 M 46,94 v -5" o={j} />}
          {[0, 1].map((i) => <path key={i} opacity={j} d={`M ${68 - i * 3},${28 + i * 5} l -3,4`} stroke="#e09a1c" strokeWidth="2" strokeLinecap="round" />)}
        </>
      );
    },
  },
  'to-feel': {
    loop: 1.8, still: 0.2,
    art: (u) => {
      const b = 1 + 0.1 * Math.max(0, wave(u, 2));
      return (
        <>
          <Fig look={{ ...CAST.mia, top: 'plain', topColor: '#62a5ee' }} bust s={0.33} at={[48, 95]} mood={{ smile: 4, w: 11, lidL: 0, lidR: 0, brow: 3, worry: 2, blush: 1.1 }} tilt={3 * wave(u)}
            mid={<Heart x={54} y={88} s={1.15 * b} />} armR={{ to: [32, 262], bend: 1, hand: 'flat', r: 108 }} armL={{ to: [-10, 272], bend: -1, hand: 'flat', r: -96 }} />
          {[-1, 1].map((k) => [0, 1].map((i) => { const v = (u * 2 + i / 2) % 1; return <path key={`${k}${i}`} d={`M ${48 + k * (30 + v * 10)},${70 - 5 * (1 + v)} q ${k * (3 + v * 2)},${5 * (1 + v)} 0,${10 * (1 + v)}`} fill="none" stroke="#e8584d" strokeWidth="2.200" strokeLinecap="round" opacity={Math.sin(v * Math.PI)} />; }))}
        </>
      );
    },
  },
};
