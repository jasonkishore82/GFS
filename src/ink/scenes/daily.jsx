import Fig, { Behind, Bubble, Cloud, Go, Ground, Heart, I, INK, Ic, Ie, Ir, Mark, Speed, Star, keys, mix, swell, wave } from '../figure.jsx';
import { CAST } from '../cast.js';
import { blinkAt, part, span, spot, walking } from './moves.js';
import { Clock } from './routine.jsx';
import { Box } from './verbs2.jsx';
import { Table } from './verbs1.jsx';
import { Seat } from './verbs4.jsx';

// Pictures for new daily words go here, one entry per picture id. INK-PORTRAITS.md has the
// steps and the checklist. Copy the shape of `to-smile`.
const pic = (art) => ({ loop: 0, still: 0, art });
const L = ({ d, c = INK, w = 1.6, o, dash }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash} />;

// "This part": a dashed ring and a yellow arrow, as on the head picture.
const Part = ({ x, y, rx, ry = rx, u = 0, ax, ay, r = -45 }) => (
  <>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#e8584d" strokeWidth="2.6" strokeDasharray="6 4.5" strokeDashoffset={-u * 21} strokeLinecap="round" />
    <Go x={ax + 2 * swell(u * 2)} y={ay - 2 * swell(u * 2)} r={r}><I f="#ffd23f" d="M 0,0 L 8,-6 V -2.5 H 17 V 2.5 H 8 V 6 Z" /></Go>
  </>
);
export const Tick = ({ x, y, s = 1 }) => <Go x={x} y={y} s={s}><Ic x={0} y={0} r={11} f="#3fa66a" /><path d="M -5,0.5 L -1.5,4 L 5.5,-4" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></Go>;
export const Cross = ({ x, y, s = 1 }) => <Go x={x} y={y} s={s}><Ic x={0} y={0} r={11} f="#e8584d" /><path d="M -4,-4 L 4,4 M 4,-4 L -4,4" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" /></Go>;
export const Letter = ({ x, y, s = 1, r = 0 }) => <Go x={x} y={y} s={s} r={r}><Ir x={-11} y={-7.5} w={22} h={15} r={1.2} f="#fff" /><I d="M -11,-7 L 0,2 L 11,-7" /><Ic x={0} y={1.5} r={2.4} f="#e8584d" w={0.8} /></Go>;
const KEY = 'M -3,0 A 5.5 5.5 0 1 1 -3,-0.1 M -3,0 H 12 V 4.5 M 7.5,0 V 3.5';
const Suitcase = ({ x, y, s = 1, f = '#e8584d' }) => <Go x={x} y={y} s={s}><I w={1.6} d="M -4,-20 V -25 H 4 V -20" /><Ir x={-9} y={-20} w={18} h={20} r={2.5} f={f} /><L d="M -4,-19.5 V -0.5 M 4,-19.5 V -0.5" w={1} /></Go>;
const Tree = ({ x, y = 88, s = 1 }) => <Go x={x} y={y} s={s}><Ir x={-1.8} y={-9} w={3.6} h={9} r={0.5} f="#a0694f" /><I f="#3fa66a" d="M 0,-28 C 9,-28 11,-9 0,-8 C -11,-9 -9,-28 0,-28 Z" /></Go>;
const House = ({ x, y, s = 1, f = '#fff6df', roof = '#e8584d', door = '#a0694f' }) => <Go x={x} y={y} s={s}><Ir x={-14} y={-22} w={28} h={22} r={0.5} f={f} /><I f={roof} d="M -18,-21 L 0,-38 L 18,-21 Z" /><Ir x={-9} y={-16} w={8} h={7.5} r={0.5} f="#a9dcff" p={0.9} /><Ir x={2.5} y={-15} w={8} h={15} r={0.5} f={door} /></Go>;
const Foam = ({ list }) => list.map(([x, y, r], i) => <g key={i}><Ic x={x} y={y} r={r} f="#d9f0ff" w={0.9} /><path d={`M ${x - r * 0.45},${y - r * 0.1} q 0,${-r * 0.5} ${r * 0.5},${-r * 0.45}`} stroke="#fff" strokeWidth="1.2" fill="none" strokeLinecap="round" /></g>);

export default {
  // ---- Day 10
  tooth: { loop: 2.6, still: 0.25, art: (u) => (
    <>
      <I w={1.6} f="#fff" d="M 48,24 C 40,16 20,15 17,34 C 15,48 23,55 25,68 C 27,80 29,88 34,88 C 41,88 39,64 48,64 C 57,64 55,88 62,88 C 67,88 69,80 71,68 C 73,55 81,48 79,34 C 76,15 56,16 48,24 Z" />
      <path d="M 62,84 C 66,76 67,64 72,54 C 77,46 78,40 76,32 C 75,46 66,52 63,62 C 60,70 62,78 62,84 Z" fill="#dbe7f5" />
      <L d="M 48,24 Q 52,28 57,28.5" w={1.3} /><L d="M 25,36 C 25,29 29,26 33,25" c="#bcd3ee" w={3} />
      <Star x={82} y={16} r={2 + 5 * swell(u)} /><Star x={13} y={62} r={6 - 4 * swell(u)} />
    </>
  ) },
  // the same key in the cloud as in `to-remember`, but it has faded away
  'to-forget': { loop: 4, still: 0.55, art: (u) => {
    const gone = keys(u, [[0, 0], [0.15, 0], [0.45, 1], [0.92, 1], [1, 0]]);
    return (
      <>
        <Fig look={CAST.leo} bust s={0.31} at={[36, 97]} mood={{ smile: mix(3, -3, gone), w: 9, open: 5 * gone, brow: 3, worry: 5 * gone, look: 1, blush: 0.5 }} tilt={-4 + 2 * wave(u)} blink={blinkAt(u, 0.3)}
          armL={{ to: [-38, 110 + 2 * wave(u, 4)], bend: -1, hand: 'flat', r: 200 }} />
        <Cloud x={70} y={20} s={1.12} from={[52, 44]}>
          <g opacity={Math.max(0.001, 1 - gone)}><Go x={-3} y={0}><path d={KEY} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" /><path d={KEY} stroke="#ffd23f" strokeWidth="2.2" fill="none" strokeLinecap="round" /></Go></g>
          <g opacity={Math.max(0.001, gone)}><path d={KEY} transform="translate(-3 0)" stroke="#b9c3d8" strokeWidth="1.5" strokeDasharray="2 2.4" fill="none" strokeLinecap="round" /></g>
        </Cloud>
        <g opacity={Math.max(0.001, gone)}><Mark x={80} y={58 - 2 * swell(u)} s={0.95} f="#e8584d" /></g>
      </>
    );
  } },
  'to-change': { loop: 2.4, still: 0.1, art: (u) => {
    const f = 0.78 + 0.22 * Math.cos(u * Math.PI * 4);
    return (
      <>
        <I f="#8fce7f" w={1.4} d="M 4,84 C 14,74 32,76 42,84 C 32,90 14,90 4,84 Z" />
        {[8, 15, 22, 29].map((x, i) => <Ic key={x} x={x} y={74 - (i % 2 ? 2.4 : 0) * (1 + 0.4 * wave(u, 2))} r={5.4} f={i % 2 ? '#b8d36b' : '#3fa66a'} />)}
        <Ic x={37} y={70} r={6.6} f="#ffd23f" /><Ic x={36} y={69} r={0.9} f={INK} /><Ic x={40.5} y={69} r={0.9} f={INK} /><L d="M 35.500,73 Q 38,75 40.500,73 M 35,64 L 33,59 M 39,64 L 41,59" w={1.1} />
        <path d="M 20,54 C 20,32 32,22 46,22" fill="none" stroke="#3fa66a" strokeWidth="3.4" strokeLinecap="round" /><path d="M 40,15.500 L 47,22 L 40,28.500" fill="none" stroke="#3fa66a" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <Go x={72} y={34}>
          {[-1, 1].map((k) => <g key={k} transform={`scale(${k * f} 1)`}><I w={1.4} f="#7d62c9" d="M 2,-2 C 4,-22 24,-24 22,-8 C 21,2 10,5 2,2 Z" /><I w={1.4} f="#f5a7b8" d="M 2,3 C 12,4 20,10 16,18 C 12,25 3,16 2,8 Z" /><Ic x={14} y={-10} r={3.4} f="#ffd23f" w={0.9} /><Ic x={10} y={13} r={2.2} f="#fff" w={0.8} /></g>)}
          <L d="M -1,-10 L -5,-19 M 1,-10 L 5,-19" w={1.2} /><Ie x={0} y={2} rx={2.6} ry={12} f="#ffd23f" />
        </Go>
      </>
    );
  } },
  neck: { loop: 3, still: 0.15, art: (u) => (
    <>
      <Fig look={{ ...CAST.ana, hair: 'bun', neck: 'scoop', earrings: false }} bust="chest" s={0.38} at={[46, 106]} mood={{ smile: 5, w: 12, brow: 3, blush: 0.8 }} blink={blinkAt(u, 0.6)} />
      <Part x={46} y={79} rx={17} ry={9} u={u} ax={67} ay={71} />
    </>
  ) },
  'to-carry': { loop: 1.5, still: 0.05, art: (u) => {
    const s = 0.2, at = [42, 91], b = 1.2 * Math.cos((u - 0.1) * Math.PI * 4);
    return (
      <>
        <Ground x={46} rx={26} />
        <Fig look={CAST.ben} s={s} at={at} turn={0.7} {...walking(u, { arms: false })} lean={-5} mood={{ smile: 3, w: 9, brow: 1, blush: 1 }}
          armL={{ to: [104, 282 + b * 4], len: 1.15, bend: -1, hand: 'flat', r: -80, back: false }} armR={{ to: [104, 282 + b * 4], len: 1.15, bend: -1, back: true }}
          mid={<Box x={64} y={67 + b} w={30} h={27} />} />
      </>
    );
  } },

  // ---- Day 11
  hair: { loop: 3, still: 0.2, art: (u) => (
    <>
      <Fig look={CAST.eva} bust s={0.36} at={[44, 102]} mood={{ smile: 6, w: 12, brow: 3, blush: 0.9 }} tilt={2 * wave(u)} blink={blinkAt(u, 0.6)} />
      <Go x={72 + 2 * swell(u * 2)} y={18 - 2 * swell(u * 2)} r={-38}><I f="#ffd23f" d="M 0,0 L 8,-6 V -2.5 H 17 V 2.5 H 8 V 6 Z" /></Go>
      <Go x={75 + 1.5 * swell(u * 2)} y={60} r={0}><I f="#ffd23f" d="M 0,0 L 8,-6 V -2.5 H 17 V 2.5 H 8 V 6 Z" /></Go>
      <Star x={14} y={26} r={2 + 3.5 * swell(u)} />
    </>
  ) },
  'to-wash': { loop: 2, still: 0.2, art: (u) => {
    const r = 5 * wave(u, 2);
    return (
      <>
        <Behind y={72}><Fig look={CAST.zoe} bust s={0.27} at={[40, 80]} mood={{ smile: 7, w: 13, brow: 3, blush: 1, pitch: 4 }} tilt={4 + 2 * wave(u)} blink={blinkAt(u, 0.6)}
          armL={{ to: [22 + r, 232], bend: -1, hand: 'flat', r: -80 }} armR={{ to: [48 - r, 226], bend: 1, hand: 'flat', r: 70 }} /></Behind>
        <I w={5} d="M 84,72 V 46 Q 84,38 75,38 H 67 Q 62,38 62,44 V 47" /><I w={2.8} c="#b9bcc9" d="M 84,72 V 46 Q 84,38 75,38 H 67 Q 62,38 62,44 V 47" />
        <path d="M 62,50 Q 60,56 56,70" stroke="#4fb2f4" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.85" />
        <Foam list={[[38, 68, 4], [45, 70, 4.6], [53, 69, 3.6], [32, 71, 3.2]]} />
        <I w={1.5} f="#fff" d="M 8,72 H 90 L 84,86 Q 82,93 74,93 H 24 Q 16,93 14,86 Z" /><L d="M 20,79 L 23,86" c="#c9d6ea" w={2.4} />
        {[[20, 0], [70, 0.4], [30, 0.7]].map(([x, d], i) => { const v = (u + d) % 1; return <g key={i} opacity={Math.sin(v * Math.PI)}><Ic x={x + 2 * Math.sin(v * 6)} y={60 - 34 * v} r={2.4 + i * 0.5} f="#d9f0ff" w={0.9} /></g>; })}
      </>
    );
  } },
  'to-smile': { loop: 2.8, still: 0.4, art: (u) => {
    const k = keys(u, [[0, 0.3], [0.25, 1], [0.8, 1], [1, 0.3]]);
    return (
      <>
        <Fig look={CAST.sam} bust s={0.35} at={[48, 101]} mood={{ smile: 12 * k, w: 12 + 6 * k, open: 0, brow: 3 + 2 * k, blush: 1.2 * k }} tilt={3 * wave(u)} blink={blinkAt(u, 0.6)}
          armL={{ to: [-62, 168], bend: -1, hand: 'point', r: 222 }} armR={{ to: [62, 168], bend: 1, hand: 'point', r: 138 }} />
        {[[10, 22, 0], [86, 22, 0.5]].map(([x, y, d]) => <Star key={x} x={x} y={y} r={2 + 4 * swell(u + d)} />)}
      </>
    );
  } },
  soap: { loop: 3.2, still: 0.3, art: (u) => (
    <>
      <Ground x={48} y={88} rx={36} />
      <I w={1.5} f="#7dc4f5" d="M 8,72 H 88 Q 86,87 72,87 H 24 Q 10,87 8,72 Z" /><L d="M 22,79 H 50" c="#c6e6ff" w={2.4} />
      <I w={1.5} f="#f5a7b8" d="M 20,54 Q 20,46 28,46 H 68 Q 76,46 76,54 V 66 Q 76,73 68,73 H 28 Q 20,73 20,66 Z" /><I w={1.1} f="#fbd3dc" d="M 20,54 Q 20,46 28,46 H 68 Q 76,46 76,54 Q 76,60 68,60 H 28 Q 20,60 20,54 Z" />
      <Ie x={48} y={53} rx={15} ry={4} f="#f5a7b8" w={0.9} />
      <Foam list={[[24, 46, 6], [34, 42, 7.5], [44, 45, 5], [68, 47, 5]]} />
      {[[60, 0], [76, 0.35], [26, 0.6], [44, 0.85]].map(([x, d], i) => { const v = (u + d) % 1; return <g key={i} opacity={Math.max(0.001, Math.sin(v * Math.PI))}><Foam list={[[x + 3 * Math.sin(v * 6), 40 - 30 * v, 3 + i]]} /></g>; })}
    </>
  ) },

  // ---- Day 12
  'to-travel': { loop: 1.6, still: 0.05, art: (u) => (
    <>
      <Ic x={54} y={40} r={33} f="#7dc4f5" w={1.4} />
      <path d="M 34,16 C 46,8 54,16 50,24 C 46,30 38,26 35,34 C 30,36 24,34 24,28 Z M 60,26 C 70,20 82,26 83,36 C 80,46 72,42 70,52 C 64,56 58,48 62,42 C 56,38 56,30 60,26 Z M 36,46 C 44,42 50,50 46,58 C 44,64 40,68 36,64 Z" fill="#8fce7f" /><Ic x={54} y={40} r={33} w={1.4} />
      <path d="M 12,26 Q 40,-6 78,12" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" /><path d="M 12,26 Q 40,-6 78,12" fill="none" stroke="#e8584d" strokeWidth="1.8" strokeDasharray="3.5 4" strokeDashoffset={-u * 15} strokeLinecap="round" />
      <Go x={82} y={14} r={28} s={0.9}><I f="#fff" d="M 11,0 C 11,-2.500 7,-3 4,-3 L -3,-12 H -6 L -3,-3 H -8 L -11,-6 H -13 L -11.500,0 L -13,6 H -11 L -8,3 H -3 L -6,12 H -3 L 4,3 C 7,3 11,2.500 11,0 Z" /></Go>
      <Ground x={46} y={92} rx={30} />
      <Fig look={CAST.mia} s={0.165} at={[38, 92]} turn={0.7} {...walking(u, { arms: false })} mood={{ smile: 8, w: 13, open: 4, brow: 4, blush: 1 }} armL={{ to: [44, 306], bend: -1, hand: 'fist', back: false }} armR={{ to: [-36, 296], bend: -1, back: true }} />
      <Suitcase x={53} y={91} s={0.82} f="#ffd23f" />
    </>
  ) },
  blanket: pic(() => (
    <>
      <Ground x={48} y={88} rx={40} />
      <I w={1.5} f="#4a90e2" d="M 12,72 Q 8,72 8,79 Q 8,87 14,87 H 84 V 72 Z" /><I w={1.5} f="#7db7e8" d="M 12,57 Q 8,57 8,64.500 Q 8,72 14,72 H 84 V 57 Z" /><I w={1.5} f="#4a90e2" d="M 18,42 Q 8,42 8,49.500 Q 8,57 14,57 H 84 V 42 Z" />
      <I w={1.5} f="#e8584d" d="M 30,38 H 74 Q 84,38 84,46 L 82,80 H 40 L 38,46 Q 38,40 30,38 Z" />
      <path d="M 50,39 L 52,79.500 M 61,39 L 62,79.500 M 72,39 L 72,79.500 M 39,50 H 83 M 39.500,61 H 82.500 M 40,71 H 82" stroke="#ffe3c2" strokeWidth="2.4" fill="none" />
      <I w={1.5} d="M 30,38 H 74 Q 84,38 84,46 L 82,80 H 40 L 38,46 Q 38,40 30,38 Z" />
      <L d="M 42,80 v 7 M 48,80 v 7 M 54,80 v 7 M 60,80 v 7 M 66,80 v 7 M 72,80 v 7 M 80,80 v 7" c="#e8584d" w={2.4} />
    </>
  )),
  wall: pic(() => (
    <>
      <Ground x={48} y={90} rx={44} />
      <Ir x={5} y={20} w={86} h={69} r={1} f="#f3dcb4" p={1.5} />
      {[0, 1, 2, 3, 4].map((r) => (r % 2 ? [[6.500, 11], [20, 21.500], [44, 21.500], [68, 21.500]] : [[6.500, 23], [32, 21.500], [56, 21.500], [80, 9.500]]).map(([x, w], i) => <Ir key={`${r}${i}`} x={x} y={22 + r * 13.300} w={w} h={11} r={1} f={['#e07a5a', '#c9603f', '#e8906f'][(r * 2 + i) % 3]} p={1} />))}
      <Ir x={2} y={12} w={92} h={9} r={1.5} f="#d5d9e4" p={1.5} />
    </>
  )),
  // the same letter as in `to-receive`, flying the other way
  'to-send': { loop: 2.8, still: 0.5, art: (u) => {
    const k = part(u, 0.1, 0.75), o = span(u, 0, 0.06, 0.8, 0.95);
    return (
      <>
        <Fig look={CAST.raj} bust s={0.3} at={[29, 97]} turn={0.3} mood={{ smile: 6, w: 12, brow: 3, look: 1.3, blush: 0.8 }} blink={blinkAt(u, 0.9)} armR={{ to: [mix(60, 92, part(u, 0.05, 0.25)), 176], bend: 1, hand: 'open', r: -130 }} />
        <g opacity={Math.max(0.001, o)}><Speed d={`M ${40 + 26 * k},${44 - 18 * k} l -8,3.500 M ${42 + 26 * k},${51 - 18 * k} l -9,4`} /><Letter x={58 + 24 * k} y={42 - 20 * k} r={-16} s={1.1} /></g>
        <path d="M 66,68 H 88 M 81,61 L 88.500,68 L 81,75" stroke="#3fa66a" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } },
  floor: { loop: 2, still: 0.1, art: (u) => (
    <>
      <I w={1.4} f="#d3e6f7" d="M 6,8 H 90 V 58 H 6 Z" /><Ir x={60} y={17} w={20} h={20} r={1} f="#fff" /><L d="M 70,17 V 37 M 60,27 H 80" w={1} /><Ir x={6} y={54} w={84} h={5} r={0} f="#fff" />
      <I w={1.5} f="#d9a066" d="M 6,59 H 90 V 90 H 6 Z" />
      <L d="M 6,69 H 90 M 6,79.500 H 90 M 26,59 V 69 M 60,59 V 69 M 42,69 V 79.500 M 76,69 V 79.500 M 20,79.500 V 90 M 56,79.500 V 90" w={1.1} c="#8a5a34" /><I w={1.5} d="M 6,59 H 90 V 90 H 6 Z" />
      <Go y={2.500 * swell(u)}><I w={1.3} f="#ffd23f" d="M 30,72 L 17,58 H 25 V 36 H 35 V 58 H 43 Z" /></Go>
    </>
  ) },
  'to-receive': { loop: 2.8, still: 0.72, art: (u) => {
    const k = part(u, 0.05, 0.6), o = span(u, 0, 0.1, 0.92, 1);
    return (
      <>
        <Fig look={CAST.ana} bust s={0.3} at={[66, 97]} turn={-0.3} mood={{ smile: 4 + 5 * k, w: 13, open: 7 * k, brow: 3 + 3 * k, look: -1.3 * (1 - k), blush: 1 }} armL={{ to: [-64, 190], bend: -1, hand: 'open', r: 110 }} armR={{ to: [64, 262], bend: 1 }} />
        <g opacity={Math.max(0.001, o)}>{k < 0.95 && <Speed d={`M ${4 + 24 * k},${14 + 32 * k} l -7,-5 M ${9 + 24 * k},${8 + 32 * k} l -6,-5`} />}<Letter x={14 + 23 * k} y={18 + 32 * k} r={mix(-20, 4, k)} s={1.1} /></g>
        <path d="M 8,76 H 30 M 23,69 L 30.500,76 L 23,83" stroke="#3fa66a" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } },
  'to-break': { loop: 3, still: 0.7, art: (u) => {
    const k = part(u, 0.3, 0.42), y = mix(40, 84, part(u, 0.06, 0.3) ** 2);
    return (
      <>
        <Ground x={48} rx={42} />
        <Fig look={CAST.max} s={0.225} at={[24, 91]} turn={0.3} mood={{ smile: -3, w: 10, open: 6 + 6 * k, round: true, brow: 7, worry: 5, look: 1, blush: 0.6 }} armL={{ to: [-38, 142], bend: -1, hand: 'flat', r: 200 }} armR={{ to: [46, 142], bend: 1, hand: 'flat', r: 160 }} />
        {k < 0.02 ? <Go x={66} y={y} r={30 * part(u, 0.06, 0.3)}><I w={1.4} f="#4a90e2" d="M -5,-34 H 5 L 4,-27 C 18,-20 16,-4 7,0 H -7 C -16,-4 -18,-20 -4,-27 Z" /></Go> : (
          <>
            <Go x={54 - 3 * k} y={89} r={-24}><I w={1.4} f="#4a90e2" d="M -7,0 C -16,-4 -18,-20 -6,-26 L -1,-18 L -4,-12 L 1,-6 L -1,0 Z" /><L d="M -11,-9 Q -12,-15 -8,-19" c="#a9d0f7" w={2} /></Go>
            <Go x={70 + 3 * k} y={89} r={24}><I w={1.4} f="#4a90e2" d="M 7,0 C 16,-4 18,-20 6,-26 L 3,-19 L 0,-13 L 4,-7 L 1,0 Z" /></Go>
            <Go x={62} y={88 - 2 * k} r={80}><I w={1.3} f="#4a90e2" d="M -4,-5 H 5 L 4,2 L 0,-1 L -3,3 Z" /></Go>
            <I f="#7db7e8" d="M 86,90 l 3,-5 l 3,5 Z M 42,90 l 2,-5 l 4,5 Z" />
            <Speed c="#e09a1c" d="M 63,50 V 42 M 77,54 L 82,47 M 50,54 L 46,48" o={Math.max(0.001, span(u, 0.3, 0.36, 0.85, 0.95))} />
          </>
        )}
      </>
    );
  } },
  stairs: { loop: 2.4, still: 0.2, art: (u) => (
    <>
      <Ground x={50} y={90} rx={42} />
      <I w={1.5} f="#d9a066" d="M 8,90 V 77 H 24 V 64 H 40 V 51 H 56 V 38 H 72 V 25 H 90 V 90 Z" />
      {[[8, 77], [24, 64], [40, 51], [56, 38], [72, 25]].map(([x, y]) => <Ir key={x} x={x - 2} y={y - 2} w={x === 72 ? 21 : 19} h={4.5} r={1} f="#f3dcb4" />)}
      <L d="M 12,71 V 52 M 60,32 V 13" w={3.2} /><L d="M 12,71 V 52 M 60,32 V 13" w={1.4} c="#a0694f" /><L d="M 12,52 L 60,13" w={4.4} /><L d="M 12,52 L 60,13" w={2.4} c="#a0694f" /><L d="M 28,58 V 39 M 44,45 V 26" w={1.8} />
    </>
  ) },
  'to-remember': { loop: 4, still: 0.55, art: (u) => {
    const on = keys(u, [[0, 0], [0.15, 0], [0.4, 1], [0.92, 1], [1, 0]]);
    return (
      <>
        <Fig look={CAST.leo} bust s={0.31} at={[36, 97]} mood={{ smile: mix(0, 8, on), w: mix(9, 14, on), open: 6 * on, brow: 2 + 4 * on, look: 1, blush: 0.5 + 0.6 * on }} tilt={3 + 2 * wave(u)} blink={blinkAt(u, 0.75)}
          armL={{ to: [-72, mix(240, 158, on)], bend: -1, hand: 'point', r: 178 }} />
        <Cloud x={70} y={20} s={1.12} from={[52, 44]}><g opacity={Math.max(0.001, on)}><Go x={-3} y={0} s={0.8 + 0.2 * on}><path d={KEY} stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" /><path d={KEY} stroke="#ffd23f" strokeWidth="2.2" fill="none" strokeLinecap="round" /></Go></g></Cloud>
        <g opacity={Math.max(0.001, on)}><Tick x={82} y={54} s={0.8} /></g>
      </>
    );
  } },
  'to-cut': { loop: 1.6, still: 0.1, art: (u) => {
    const a = 9 + 9 * Math.cos(u * Math.PI * 2);
    return (
      <>
        <I w={1.4} f="#fff" d="M 30,8 H 90 V 46 L 48,48 L 90,51 V 88 H 30 Z" />
        <L d="M 32,48 H 47" c="#8a94ab" w={1.800} dash="3.5 4" /><path d="M 38,18 H 80 M 38,26 H 72 M 38,70 H 80 M 38,78 H 66" stroke="#c9d6ea" strokeWidth="2.4" strokeLinecap="round" />
        <Go x={38} y={48}>
          {[1, -1].map((k) => <g key={k} transform={`rotate(${k * a})`}><I w={1.3} f="#d5d9e4" d={`M -2,${-2.4 * k} L 30,${-0.4 * k} L 28,${2.4 * k} L -2,${2.4 * k} Z`} /><L d="M -3,0 L -12,0" w={4.4} /><L d="M -3,0 L -12,0" w={2.4} c="#e8584d" /><Ie x={-20} y={4 * k} rx={9} ry={6.5} w={4.6} /><ellipse cx="-20" cy={4 * k} rx="9" ry="6.5" fill="none" stroke="#e8584d" strokeWidth="2.6" /></g>)}
          <Ic x={0} y={0} r={1.800} f="#fff" />
        </Go>
      </>
    );
  } },
  'to-fly': { loop: 1.2, still: 0.05, art: (u) => {
    const k = Math.cos(u * Math.PI * 2), y = 50 - 3 * k;
    return (
      <>
        {[[18, 20, 0.7], [76, 80, 0.85]].map(([x, cy, s]) => <Go key={x} x={x} y={cy} s={s}><I f="#fff" w={1.300} d="M -15,7 C -22,7 -22,-2 -14,-3 C -13,-11 -1,-12 2,-5 C 8,-9 16,-4 14,1 C 19,2 18,7 14,7 Z" /></Go>)}
        <g transform={`translate(0 ${y - 50})`}>
          <I w={1.4} f="#1f5c99" d={`M 50,46 C 54,${46 - 20 * k} 62,${46 - 36 * k} 74,${46 - 40 * k} C 76,${46 - 22 * k} 68,${48 - 6 * k} 56,54 Z`} />
          <I w={1.5} f="#4a90e2" d="M 10,56 L 26,52 C 34,42 52,38 64,44 C 68,38 80,38 82,47 C 80,62 58,70 40,64 C 32,62 28,60 24,59 L 9,63 Z" /><path d="M 40,62 C 54,66 70,60 76,52 C 66,54 52,54 40,62 Z" fill="#fff" opacity="0.8" />
          <I w={1.300} f="#ffc62e" d="M 81,44 L 91,48 L 81,51 Z" /><Ic x={75} y={45} r={1.700} f={INK} />
          <I w={1.4} f="#7db7e8" d={`M 36,50 C 34,${50 - 20 * k} 30,${50 - 36 * k} 22,${48 - 42 * k} C 40,${50 - 42 * k} 56,${50 - 24 * k} 58,52 C 52,58 42,58 36,50 Z`} />
        </g>
        <Speed d="M 2,74 H 14 M 6,82 H 24" />
      </>
    );
  } },

  // ---- Day 13
  neighbor: { loop: 2.4, still: 0.2, art: (u) => (
    <>
      <House x={20} y={70} s={1.15} /><House x={76} y={70} s={1.15} roof="#4a90e2" f="#fbe3c0" door="#3fa66a" />
      <rect x="2" y="70" width="92" height="22" rx="3" fill="#a9cf8a" />
      <Fig look={CAST.pop} s={0.16} at={[30, 89]} turn={0.3} mood="happy" blink={blinkAt(u, 0.6)} armR={{ to: [66, 168 - 6 * wave(u, 2)], bend: 1, hand: 'open', r: -165 - 12 * wave(u, 2) }} />
      <Fig look={CAST.mia} s={0.16} at={[66, 89]} turn={-0.3} mood="happy" blink={blinkAt(u, 0.4)} armL={{ to: [-66, 168 + 6 * wave(u, 2)], bend: -1, hand: 'open', r: 165 - 12 * wave(u, 2) }} />
      {[44.500, 51.500].map((x) => <I key={x} w={1.200} f="#fff" d={`M ${x - 2.600},92 V 71 L ${x},67.500 L ${x + 2.600},71 V 92 Z`} />)}<Ir x={40} y={77} w={16} h={3} r={0.5} f="#fff" /><Ir x={40} y={85} w={16} h={3} r={0.5} f="#fff" />
    </>
  ) },
  village: pic(() => (
    <>
      <path d="M 2,62 C 20,36 36,38 50,52 C 64,34 82,36 94,58 V 90 H 2 Z" fill="#c5e0a8" /><path d="M 2,70 Q 48,58 94,70 V 92 H 2 Z" fill="#8fce7f" />
      <path d="M 44,92 C 50,82 40,78 48,68" stroke="#f3dcb4" strokeWidth="7" fill="none" />
      <Ir x={43} y={38} w={11} h={26} r={0.5} f="#fff" /><I f="#7d62c9" d="M 41,39 L 48.500,20 L 56,39 Z" /><L d="M 48.500,20 V 12 M 45.500,15 H 51.500" /><Ic x={48.500} y={46} r={2.600} f="#ffd23f" />
      <House x={18} y={72} s={0.72} /><House x={76} y={71} s={0.72} roof="#a0694f" f="#fbe3c0" /><House x={28} y={89} s={0.82} roof="#f39a3c" /><House x={72} y={90} s={0.86} roof="#4a90e2" />
      <Tree x={6} y={88} s={0.7} /><Tree x={91} y={84} s={0.7} /><Tree x={60} y={70} s={0.5} /><Ic x={82} y={14} r={7} f="#ffd23f" />
    </>
  )),
  fruit: pic(() => (
    <>
      <Ground x={48} y={90} rx={28} />
      <I w={1.4} f="#8fce7f" d="M 52,48 C 50,28 56,22 60,14 L 63,15 C 62,24 74,30 74,46 C 74,60 52,60 52,48 Z" />
      <I w={1.4} f="#ffd23f" d="M 20,50 C 12,34 18,20 28,11 L 33,14 C 27,26 30,40 42,50 Z" /><L d="M 20,42 C 19,32 23,23 29,16" w={0.9} />
      <Ic x={42} y={44} r={12} f="#f39a3c" w={1.4} /><I w={1.4} f="#e8584d" d="M 30,46 C 18,41 13,62 28,65 C 43,62 41,41 30,46 Z" /><L d="M 30,46 Q 30,41 33,38" />
      {[[70, 48], [78, 52], [66, 56], [74, 59], [82, 60], [62, 48]].map(([x, y]) => <Ic key={x} x={x} y={y} r={5} f="#7d62c9" />)}
      <I w={1.5} f="#4a90e2" d="M 8,58 H 88 C 86,78 70,86 62,86 H 34 C 26,86 10,78 8,58 Z" /><L d="M 18,67 C 21,73 26,77 31,79" c="#a9d0f7" w={2.600} /><Ir x={34} y={85} w={28} h={5} r={1.5} f="#4a90e2" />
    </>
  )),
  'to-teach': { loop: 3, still: 0.3, art: (u) => (
    <>
      <Ir x={34} y={6} w={58} h={42} r={2} f="#a0694f" p={1.4} /><Ir x={37.500} y={9.500} w={51} h={35} r={0.5} f="#2b7d50" />
      <path d="M 48,20 l 4,-3 v 17 M 59,26 h 8 M 63,22 v 8 M 75,20 l 4,-3 v 17" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Fig look={CAST.kim} s={0.2} at={[19, 92]} turn={0.3} mood={{ smile: 6, w: 12, open: 5, brow: 3, blush: 0.8 }} talk={Math.abs(wave(u, 3)) * 0.7} blink={blinkAt(u, 0.6)} armR={{ to: [86, 210 - 5 * wave(u)], bend: 1, hand: 'fist', held: <L d={`M 36,${53 - wave(u)} L 46,${37 - 2 * wave(u)}`} w={2.200} /> }} />
      {[[56, CAST.max], [80, CAST.zoe]].map(([x, look], i) => <Fig key={x} look={look} bust s={0.2} at={[x, 97]} turn={-0.4} mood={{ smile: 7, w: 13, brow: 4, look: -1, pitch: -4, blush: 1 }} armR={i ? { to: [66, 130], bend: 1, hand: 'open', r: 180 } : undefined} />)}
    </>
  ) },
  busy: { loop: 1.8, still: 0.2, art: (u) => (
    <>
      <Behind y={72}><Fig look={CAST.raj} bust s={0.29} at={[46, 80]} mood={{ smile: -2, w: 10, open: 6, brow: 3, worry: 5, blush: 1 }} talk={Math.abs(wave(u, 3)) * 0.6} tilt={10} armR={{ to: [56, 158], bend: 1, hand: 'fist', r: 160 }} armL={{ to: [-44 + 6 * wave(u, 4), 236], bend: -1, hand: 'fist' }} /></Behind>
      <Ir x={58} y={38} w={5.500} h={17} r={1.800} f="#262b63" t="rotate(10 61 46)" />
      <Clock x={82} y={18} s={0.62} h={-60 + 360 * u / 12} m={360 * u} />
      {[[14, 0], [10, 4.500], [13, 9], [9, 13.500], [12, 18]].map(([x, y]) => <Ir key={y} x={x - 5} y={67.500 - y} w={23} h={4.500} r={0.800} f={y % 9 ? '#fff' : '#ffe9a8'} />)}
      {[[70, 0], [73, 4.500], [69, 9]].map(([x, y]) => <Ir key={y} x={x} y={67.500 - y} w={21} h={4.500} r={0.800} f={y % 9 ? '#a9dcff' : '#fff'} />)}
      <Table x={3} y={72} w={90} /><I f="#fff" d="M 32,71.500 L 36,64 H 54 L 52,71.500 Z" /><L d="M 38,67 H 50" w={0.9} />
      {[[24, 26], [68, 30]].map(([x, y], i) => { const v = (u * 2 + i / 2) % 1; return <I key={i} f="#7dc4f5" w={0.8} o={Math.max(0.001, Math.sin(v * Math.PI))} d={`M ${x + (i ? 4 : -4) * v},${y - 4 * v} q 2.600,3.600 0,5.200 q -2.600,-1.600 0,-5.200 Z`} />; })}
    </>
  ) },
  'to-choose': { loop: 3.2, still: 0.6, art: (u) => {
    const k = keys(u, [[0, 0], [0.15, 0], [0.4, 1], [0.9, 1], [1, 0]]);
    const at = [48, 78], s = 0.26, h = [mix(-62, 64, k), 212];
    return (
      <>
        <Behind y={74}><Fig look={CAST.zoe} bust s={s} at={at} mood={{ smile: mix(1, 8, k), w: 11, brow: 3, look: mix(-1.4, 1.4, k), pitch: 3, blush: 1 }} tilt={mix(-4, 4, k)} blink={blinkAt(u, 0.2)}
          armR={{ to: [mix(30, 74, k), mix(196, 206, k)], bend: 1, hand: 'point', r: mix(150, -20, k) }} armL={{ to: [-62, 262], bend: -1 }} /></Behind>
        <Table x={3} y={74} w={90} />
        <Go x={18} y={73}><Ie x={0} y={0} rx={13} ry={3} f="#fff" /><I f="#8fce7f" w={1.3} d="M 0,-15 C -14,-20 -13,0 0,-1 C 13,0 14,-20 0,-15 Z" /><I d="M 0,-15 Q 0,-19 3,-21" /></Go>
        <Ie x={78} y={73} rx={13} ry={3} f="#fff" /><Go x={78} y={72}><I f="#f5a7b8" w={1.300} d="M -11,-7 L 11,-15 V 0 H -11 Z" /><path d="M -10.500,-4 H 10.500" stroke="#fff" strokeWidth="2.400" /><I w={1.300} d="M -11,-7 L 11,-15 V 0 H -11 Z" /><Ic x={4} y={-15} r={2.800} f="#e8584d" /></Go>
        <g opacity={Math.max(0.001, part(k, 0.7, 1))}><Tick x={80} y={36} s={0.9} /></g>
      </>
    );
  } },
  shoulder: { loop: 3, still: 0.15, art: (u) => (
    <>
      <Fig look={CAST.leo} bust s={0.35} at={[42, 100]} mood={{ smile: 5, w: 12, brow: 3, blush: 0.8 }} blink={blinkAt(u, 0.6)} />
      <Part x={55} y={74} rx={9.500} u={u} ax={66} ay={64} />
    </>
  ) },
  'to-rest': { loop: 4, still: 0.25, art: (u) => (
    <>
      <Ground x={48} rx={42} />
      <I w={1.5} f="#3fa66a" d="M 10,88 V 42 Q 10,30 20,30 Q 30,30 30,42 V 72 H 52 V 88 Z" /><Ir x={51} y={74} w={34} h={14} r={3} f="#3fa66a" p={1.5} />
      <Fig look={CAST.ben} s={0.2} at={[32, 91]} turn={0.6} drop={6} lean={-12} tilt={-6 + 2 * wave(u)} mood={{ smile: 5, w: 11, lidL: 0, lidR: 0, arc: 0, brow: 1, blush: 0.9 }} legL={{ to: [150, 292], bend: -1, r: -70 }} legR={{ to: [166, 292], bend: -1, r: -70 }} armL={{ to: [48, 286], bend: -1 }} armR={{ to: [30, 300], back: true }} />
      <I w={1.5} f="#57bd80" d="M 12,88 V 80 Q 12,75 17,75 H 42 Q 47,75 47,80 V 88 Z" />
      {[[54, 30, 0], [64, 20, 0.33], [76, 9, 0.66]].map(([x, y, d], i) => <path key={i} d={`M ${x},${y - 2 * swell(u + d)} h ${5 + i * 1.500} l ${-5 - i * 1.500},${6 + i * 1.500} h ${5 + i * 1.500}`} stroke="#1f5c99" strokeWidth="2.200" fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    </>
  ) },

  // ---- Day 14
  letter: pic(() => (
    <>
      <Ground x={48} y={90} rx={38} />
      <I w={1.4} f="#d9a066" d="M 10,48 L 48,20 L 86,48 V 88 H 10 Z" />
      <Ir x={19} y={8} w={58} h={66} r={1.5} f="#fff" p={1.4} /><path d="M 27,18 H 47 M 27,27 H 69 M 27,35 H 69 M 27,43 H 69 M 27,51 H 60" stroke="#8a94ab" strokeWidth="2.400" strokeLinecap="round" />
      <I w={1.5} f="#f3dcb4" d="M 10,48 L 48,72 L 86,48 V 88 H 10 Z" /><I w={1.3} d="M 10,88 L 42,68 M 86,88 L 54,68" /><Heart x={48} y={76} s={0.75} />
    </>
  )),
  'to-climb': { loop: 2.4, still: 0.1, art: (u) => {
    const k = wave(u), b = 1.5 * Math.cos(u * Math.PI * 4);
    return (
      <>
        <I w={1.5} f="#b98a68" d="M 20,94 L 16,70 L 24,48 L 18,26 L 30,4 H 96 V 94 Z" /><path d="M 20,94 L 16,70 L 24,48 L 18,26 L 30,4 H 40 L 30,28 L 36,50 L 28,72 L 32,94 Z" fill="#9a6d4e" opacity="0.6" />
        <L d="M 78,14 l 8,8 l -3,8 M 82,58 l 6,8 M 40,84 l 7,5" w={1.200} />
        {[[39, 30, '#e8584d'], [73, 25, '#ffd23f'], [45, 83, '#4a90e2'], [69, 77, '#3fa66a'], [87, 48, '#e8584d'], [30, 62, '#ffd23f'], [52, 12, '#3fa66a']].map(([x, y, f]) => <Ie key={f + y} x={x} y={y} rx={5} ry={3.800} f={f} />)}
        <Fig look={{ ...CAST.sam, bottoms: 'shorts' }} s={0.18} at={[56, 84 + b]} mood={{ smile: 5, w: 11, open: 3, brow: 4, pitch: -5, blush: 1 }} tilt={4 * k} legL={{ to: [-60, 378 - b * 5], bend: -1 }} legR={{ to: [66, 346 - b * 5], bend: 1 }}
          armL={{ to: [-88, 124 - b * 5], len: 1.15, bend: -1, hand: 'fist', r: 180 }} armR={{ to: [88, 96 - b * 5], len: 1.35, bend: 1, hand: 'fist', r: 180 }} />
      </>
    );
  } },
  // giving back a wallet someone dropped
  honest: { loop: 3.4, still: 0.45, art: (u) => {
    const k = keys(u, [[0, 0], [0.3, 1], [0.7, 1], [1, 0]]), x = mix(42, 50, k);
    return (
      <>
        <Ground x={48} rx={40} />
        <Fig look={CAST.sam} s={0.195} at={[20, 91]} turn={0.6} lean={4 * k} mood={{ smile: 7, w: 13, open: 4, brow: 3, blush: 1 }} armL={{ to: [(x - 9 - 20) / 0.195, 262], bend: -1, hand: 'flat', r: -90 }} armR={{ to: [(x - 11 - 20) / 0.195, 268], bend: -1, back: true }} />
        <Fig look={CAST.pop} s={0.195} at={[77, 91]} turn={-0.5} mood={{ smile: 8, w: 14, open: 8 * k, brow: 3 + 4 * k, blush: 1 }} armR={{ to: [64, 292], bend: 1 }} armL={{ to: [mix(-30, -80, k), mix(290, 262, k)], bend: -1, hand: 'flat', r: 90 }} />
        <Go x={x} y={61}><I f="#8fce7f" w={1.1} d="M -6,-5 L -4,-11 H 7 L 6,-5 Z" /><Ir x={-8} y={-6} w={16} h={11} r={1.800} f="#8a4b2a" p={1.300} /><Ir x={3} y={-2.500} w={6} h={4} r={1} f="#a0694f" p={1} /></Go>
        <Tick x={49} y={20} s={0.85} />
      </>
    );
  } },
  knee: { loop: 3, still: 0.15, art: (u) => (
    <>
      <I w={1.5} f="#4a90e2" d="M 14,2 H 58 L 52,38 H 18 Z" /><L d="M 17,32 H 53" c="#a9d0f7" w={2} />
      <I w={1.5} f="#f2c9a5" d="M 21,38 C 20,48 18,52 21,60 C 24,70 24,80 26,95 H 44 C 46,82 50,74 50,62 C 51,52 49,46 49,38 Z" />
      <L d="M 27,50 Q 35,44 44,50 M 28,61 Q 36,67 44,60" c="#a5623f" w={1.500} /><ellipse cx="35" cy="55" rx="6" ry="4" fill="#ff9f8c" opacity="0.45" />
      <Part x={35} y={55} rx={20} ry={14} u={u} ax={60} ay={46} r={-35} />
    </>
  ) },
  finger: { loop: 3, still: 0.15, art: (u) => (
    <>
      <I w={1.5} f="#f2c9a5" d="M 36,96 V 80 C 26,74 24,62 27,52 C 28,46 36,46 37,52 V 12 C 37,4 49,4 49,12 V 44 C 50,40 58,40 59,46 C 61,43 68,44 68,50 C 71,48 76,50 76,55 V 68 C 76,76 70,80 66,83 V 96 Z" />
      <L d="M 49,44 V 56 M 59,46 V 57 M 68,50 V 58 M 37,52 V 60 Q 44,64 48,70" w={1.3} /><I w={1} f="#fbe3d3" d="M 39.500,12 C 39.500,6 46.500,6 46.500,12 V 15 H 39.500 Z" /><L d="M 40.500,29 H 45.500" c="#a5623f" w={1.200} />
      <I w={1.5} f="#3fa66a" d="M 30,88 H 72 V 97 H 30 Z" />
      <Part x={43} y={25} rx={13} ry={22} u={u} ax={60} ay={15} r={-30} />
    </>
  ) },
  'to-jump': { loop: 1.5, still: 0.45, art: (u) => {
    const h = Math.max(0, Math.sin((u - 0.15) / 0.6 * Math.PI)) * (u > 0.15 && u < 0.75 ? 1 : 0), c = 1 - Math.min(1, h * 3);
    return (
      <>
        <Ground x={48} y={91} rx={22 - 8 * h} />
        <Fig look={CAST.max} s={0.2} at={[48, 91 - 15 * h]} drop={16 * c} mood={{ smile: 9, w: 15, open: 11 * h, brow: 3 + 4 * h, blush: 1.1 }}
          armL={{ to: [mix(-62, -88, h), mix(290, 150, h)], bend: -1, hand: h > 0.3 ? 'open' : 'fist' }} armR={{ to: [mix(62, 88, h), mix(290, 150, h)], bend: 1, hand: h > 0.3 ? 'open' : 'fist' }} legL={{ to: [mix(-26, -44, h), mix(393, 364, h)], bend: -1, r: 24 * h }} legR={{ to: [mix(26, 44, h), mix(393, 364, h)], bend: 1, r: -24 * h }} />
        {h > 0.1 && <Speed o={h} d="M 34,90 V 80 M 48,91 V 82 M 62,90 V 80" />}
      </>
    );
  } },
  brave: { loop: 3, still: 0.25, art: (u) => (
    <>
      <I w={1.5} f="#4b5382" d={`M 8,91 C 2,60 ${6 + wave(u)},16 30,10 L 32,2 L 42,8 Q 50,6 58,8 L 68,2 L 70,10 C 92,18 ${92 + wave(u)},60 88,91 Z`} />
      {[[36, 20], [60, 20]].map(([x, y]) => <g key={x}><Ic x={x} y={y} r={6.500} f="#ffd23f" /><Ic x={x} y={y + 2} r={2.400} f={INK} /></g>)}
      <I w={1.200} f="#fff" d="M 22,30 Q 48,38 74,30 L 71,38 L 66,34 L 60,40 L 54,35 L 48,41 L 42,35 L 36,40 L 30,34 L 25,38 Z" />
      <Ground x={48} rx={30} o={0.3} />
      <I w={1.5} f="#e8584d" d={`M 42,70 C 36,77 ${32 + 2 * wave(u)},83 ${29 + 2 * wave(u)},89 Q 48,93 ${67 - 2 * wave(u)},89 C ${64 - 2 * wave(u)},83 60,77 54,70 Z`} />
      <Fig look={{ ...CAST.zoe, topColor: '#4a90e2', top: 'plain' }} s={0.172} at={[48, 91]} mood={{ smile: 6, w: 13, brow: 0, worry: -4, blush: 0.9 }} armL={{ to: [-34, 288], bend: -1, hand: 'fist', wing: true, elbow: [-74, 250] }} armR={{ to: [34, 288], bend: 1, hand: 'fist', wing: true, elbow: [74, 250] }} legL={{ to: [-34, 393] }} legR={{ to: [34, 393] }} />
    </>
  ) },
  elbow: { loop: 3, still: 0.15, art: (u) => (
    <>
      <Fig look={CAST.mia} bust s={0.35} at={[36, 100]} mood={{ smile: 5, w: 12, brow: 3, blush: 0.8 }} blink={blinkAt(u, 0.6)} armR={{ to: [84, 148], bend: 1, hand: 'open', r: 180 }} />
      <Part x={57} y={72} rx={9.5} u={u} ax={70} ay={67} r={-20} />
    </>
  ) },
};
