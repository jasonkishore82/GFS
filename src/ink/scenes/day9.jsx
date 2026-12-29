import Fig, { Bubble, Bulb, Cloud, Go, Ground, I, Ic, Ir, Mark, clamp, ease, keys, wave } from '../figure.jsx';
import StickWalk, { WALK_PERIOD, WALK_STILL } from '../StickWalk.jsx';
import { CAST } from '../cast.js';

const blinkAt = (u, t) => (Math.abs(u - t) < 0.025 ? 1 : 0);

export default {
  'to-walk': { loop: WALK_PERIOD, still: WALK_STILL, art: (u) => <StickWalk u={u} /> },

  // a hand on the chin, eyes up, and the thought cloud fills with a puzzle
  'to-think': {
    loop: 4, still: 0.6,
    art: (u) => {
      const pop = (a) => ease((u - a) / 0.1) * (1 - ease((u - 0.92) / 0.07));
      return (
        <>
          <Fig look={CAST.leo} bust s={0.31} at={[36, 97]} mood={{ smile: -1, w: 8, brow: 2, browR: 7, yaw: 8, pitch: -5, blush: 0.3, look: 1.4 }} tilt={5 + 2 * wave(u)} blink={blinkAt(u, 0.3)}
            armR={{ to: [21, 196 + wave(u, 2)], bend: 1, hand: 'point', r: 176 }} />
          <g opacity={Math.max(0.001, pop(0.02))}><Ic x={56} y={35} r={1.8} f="#fff" /></g>
          <g opacity={Math.max(0.001, pop(0.1))}><Ic x={61} y={29.5} r={2.7} f="#fff" /></g>
          <g opacity={Math.max(0.001, pop(0.18))}>
            <Cloud x={71} y={15.5} s={0.98 * (0.9 + 0.1 * pop(0.18))}>
              {[-8, 0, 8].map((x, i) => <circle key={x} cx={x} cy={0.6 - 2.2 * Math.max(0, wave(u * 2 - i * 0.12))} r="2.3" fill="#7d62c9" />)}
            </Cloud>
          </g>
        </>
      );
    },
  },

  // the bulb over the head goes on, and so does the face
  'to-understand': {
    loop: 4, still: 0.6,
    art: (u) => {
      const on = keys(u, [[0, 0], [0.24, 0], [0.3, 1], [0.9, 1], [1, 0]]);
      const jump = Math.sin(clamp((u - 0.26) / 0.16) * Math.PI);
      const m = (a, b) => a + (b - a) * on;
      return (
        <>
          <Bulb x={48} y={19 - jump * 1.5} s={0.95 + 0.08 * jump} on={on} />
          <Fig look={CAST.zoe} bust s={0.3} at={[48, 99.5 - jump * 2.4]} mood={{ smile: m(-2, 8), w: m(9, 16), open: m(0, 11), brow: m(-1, 6), browR: m(5, 0), lidL: m(0.85, 1.15), lidR: m(0.85, 1.15), blush: m(0.2, 1) }} tilt={m(-6, 2)}
            armR={{ to: [m(52, 74), m(262, 150)], bend: 1, hand: 'point', r: m(170, 180) }} />
        </>
      );
    },
  },

  // a raised hand and a question
  'to-ask': {
    loop: 3.2, still: 0.4,
    art: (u) => {
      const q = keys(u, [[0, 0], [0.12, 1], [0.88, 1], [1, 0]]);
      return (
        <>
          <Fig look={CAST.mia} bust s={0.3} at={[40, 97]} mood={{ smile: 3, w: 9, open: 4, brow: 4, browR: 2, yaw: 6, blush: 0.6 }} talk={u > 0.1 && u < 0.6 ? Math.abs(wave(u, 6)) : 0} tilt={3 + 2 * wave(u)} blink={blinkAt(u, 0.75)}
            armL={{ to: [-80 + 3 * wave(u, 2), 140], bend: -1, hand: 'open', r: 176 + 6 * wave(u, 2) }} />
          <Go x={76} y={20} s={0.7 + 0.3 * q} o={Math.max(0.001, q)}>
            <Bubble x={0} y={0} w={34} h={30} tail={[-14, 26]}><Mark x={0} y={0} s={0.95} /></Bubble>
          </Go>
        </>
      );
    },
  },

  // behind a market stall: the pear goes over the counter and the coin comes back
  'to-sell': {
    loop: 3.6, still: 0.3,
    art: (u) => {
      const give = keys(u, [[0, 0], [0.22, 1], [0.42, 1], [0.6, 0], [1, 0]]);
      const coin = keys(u, [[0, 0], [0.4, 0], [0.62, 1], [1, 1]]);
      return (
        <>
          <Ground y={91} rx={40} />
          <I f="#c98d55" d="M 11,20 V 88 M 85,20 V 88" w={4.2} />
          <I c="#c98d55" d="M 11,20 V 88 M 85,20 V 88" w={2.2} />
          <Fig look={{ ...CAST.raj, top: 'stripes', patternColor: '#fff' }} bust s={0.21} at={[42, 68]} mood="happy" tilt={3 * wave(u)} blink={blinkAt(u, 0.8)}
            armL={{ to: [-72, 262], hand: 'rest' }}
            armR={{ to: [58 + 62 * give, 250 - 22 * give], bend: 1, hand: 'fist', r: -80 }} />
          {give > 0.05 && u < 0.46 && <Go x={42 + (58 + 62 * give) * 0.21 + 5} y={66 - 22 * give * 0.21 - 2}><I f="#e8584d" d="M 0,-3.4 C -6,-6 -6,5 0,5 C 6,5 6,-6 0,-3.4 Z" /><I d="M 0,-3.4 V -6" /></Go>}
          {coin > 0.02 && coin < 0.99 && <Ic x={84 - 26 * coin} y={60 - 9 * Math.sin(coin * Math.PI)} r={3.4} f="#ffd23f" />}
          <Ir x={7} y={68} w={82} h={21} r={2} f="#d9a066" />
          <Ir x={5} y={65} w={86} h={6} r={2} f="#f0c48a" />
          {[[17, '#e8584d'], [24, '#e8584d'], [20.5, '#f39a3c', -5]].map(([x, f, y = 0]) => <Ic key={x} x={x} y={62 + y} r={3.6} f={f} />)}
          <Go x={48} y={80}><Ir x={-14} y={-5.5} w={28} h={11} f="#fff" /><path d="M -8,0 H 8" stroke="#3fa66a" strokeWidth="2.4" strokeLinecap="round" /></Go>
          <I f="#fff" d="M 7,10 H 89 L 93,24 Q 88,30 82.7,24 Q 77.500,30 72.4,24 Q 67,30 62,24 Q 57,30 51.700,24 Q 46.500,30 41.300,24 Q 36,30 31,24 Q 25.800,30 20.700,24 Q 15.500,30 10.300,24 Q 6,29 3,24 Z" />
          {[0, 2, 4, 6].map((i) => <path key={i} d={`M ${7 + i * 11.7},10.500 h 11 L ${10.3 + (i + 1) * 10.6 - 6},24 q -4.500,5 -9.500,0 Z`} fill="#e8584d" />)}
          <I d="M 7,10 H 89 L 93,24 Q 88,30 82.7,24 Q 77.500,30 72.4,24 Q 67,30 62,24 Q 57,30 51.700,24 Q 46.500,30 41.300,24 Q 36,30 31,24 Q 25.800,30 20.700,24 Q 15.500,30 10.300,24 Q 6,29 3,24 Z" />
        </>
      );
    },
  },
};
