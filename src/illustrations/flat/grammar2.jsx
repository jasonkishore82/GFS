import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';
import { Person, Bubble } from './pronouns.jsx';

// Demonstratives and prepositions. One small scene system for each set so the words read
// as pairs: the speaker (coral top, from the pronouns) points at a thing; near = the thing
// big beside them on a mustard glow, far = small across the picture past a dashed ground
// line, over there = tiny on a hill with a long dashed sight line. Prepositions use the
// same cardboard box and red ball in every picture.

const G = 86; // ground line

// ---------- things ----------

function Book({ x, y = G, s = 1 }) {
  const w = 24 * s;
  const h = 32 * s;
  const l = x - w / 2;
  return (
    <>
      <P f={K.cream} d={`M${x + w / 2} ${y - h + 1.5 * s} L${x + w / 2 + 4 * s} ${y - h + 3.5 * s} V${y - 0.5 * s} L${x + w / 2} ${y} Z`} />
      <R f={K.blue} x={l} y={y - h} w={w} h={h} r={2 * s} />
      <R f={K.navy} x={l} y={y - h} w={5 * s} h={h} r={1.5 * s} />
      <R f={K.white} x={l + 9 * s} y={y - h + 7 * s} w={11 * s} h={6 * s} r={1 * s} o={0.9} />
      <R f={K.sky} x={l + 9 * s} y={y - h + 17 * s} w={11 * s} h={2.2 * s} r={1 * s} />
    </>
  );
}

// Three books lying in a pile, spines towards us.
function Stack({ x, y = G, s = 1 }) {
  const w = 34 * s;
  const h = 8.5 * s;
  const books = [
    { f: K.blue, dx: 0 },
    { f: K.coral, dx: 3 * s },
    { f: K.sky, dx: -2 * s },
  ];
  return (
    <>
      {books.map((b, i) => {
        const top = y - h * (i + 1);
        const l = x - w / 2 + b.dx;
        return (
          <g key={i}>
            <R f={b.f} x={l} y={top} w={w} h={h - 0.6 * s} r={1.8 * s} />
            <R f={K.white} x={l + 4 * s} y={top + 2 * s} w={2 * s} h={h - 4.6 * s} o={0.6} />
            <R f={K.white} x={l + w - 6 * s} y={top + 2 * s} w={2 * s} h={h - 4.6 * s} o={0.6} />
            <R f={K.shade} x={l} y={top + h - 2.6 * s} w={w} h={2 * s} r={1 * s} />
          </g>
        );
      })}
    </>
  );
}

// A floor lamp with a mustard shade.
function Lamp({ x, y = G, s = 1 }) {
  const top = y - 56 * s;
  const bot = y - 40 * s;
  return (
    <>
      <P f={K.mustard} o={0.35} d={`M${x - 13 * s} ${bot} L${x + 13 * s} ${bot} L${x + 20 * s} ${y - 14 * s} H${x - 20 * s} Z`} />
      <E f={K.navy} x={x} y={y - 1.8 * s} rx={10 * s} ry={2.6 * s} />
      <B c={K.navy} w={2.8 * s} d={`M${x} ${y - 2 * s} V${bot}`} />
      <P f={K.mustard} d={`M${x - 7 * s} ${top} H${x + 7 * s} L${x + 13 * s} ${bot} H${x - 13 * s} Z`} />
      <P f={K.mustardD} d={`M${x + 2 * s} ${top} H${x + 7 * s} L${x + 13 * s} ${bot} H${x + 5 * s} Z`} />
      <R f={K.mustardD} x={x - 13 * s} y={bot - 2.5 * s} w={26 * s} h={2.5 * s} />
    </>
  );
}

// A green round tree.
function Tree({ x, y = G, s = 1 }) {
  const r = 17 * s;
  const cy = y - 40 * s;
  return (
    <>
      <R f={K.brown} x={x - 3 * s} y={y - 28 * s} w={6 * s} h={28 * s} r={1.5 * s} />
      <R f={K.brownD} x={x + 0.5 * s} y={y - 28 * s} w={2.5 * s} h={28 * s} />
      <C f={K.greenD} x={x} y={cy} r={r} />
      <C f={K.green} x={x - 0.14 * r} y={cy - 0.14 * r} r={0.84 * r} />
      <C f={K.lime} x={x - 6 * s} y={cy - 6 * s} r={4 * s} o={0.8} />
    </>
  );
}

// A mustard map pin with its tip at (x, y).
function Pin({ x, y = G, s = 1 }) {
  const r = 8 * s;
  const cy = y - 17 * s;
  return (
    <>
      <E f={K.shade} x={x} y={y} rx={6 * s} ry={1.8 * s} />
      <g className="a-bounce">
        <P f={K.mustardD} d={`M${x} ${y} C${x - 3 * s} ${y - 6 * s} ${x - r} ${cy + 6 * s} ${x - r} ${cy} A${r} ${r} 0 1 1 ${x + r} ${cy} C${x + r} ${cy + 6 * s} ${x + 3 * s} ${y - 6 * s} ${x} ${y} Z`} />
        <P f={K.mustard} d={`M${x - 0.5 * s} ${y - 2 * s} C${x - 3 * s} ${y - 7 * s} ${x - r} ${cy + 6 * s} ${x - r} ${cy} A${r} ${r} 0 0 1 ${x + 2 * s} ${cy - r + 0.2 * s} C${x - 3 * s} ${cy - 2 * s} ${x - 2 * s} ${y - 8 * s} ${x - 0.5 * s} ${y - 2 * s} Z`} />
        <C f={K.white} x={x} y={cy} r={3.2 * s} />
      </g>
    </>
  );
}

// ---------- the speaker ----------

const SX = 16;
const SS = 0.5;
const SY = G - 50 * SS;

function Speaker() {
  return (
    <>
      <Person x={SX} look="me" s={SS} y={SY} />
      <Bubble x={SX} s={SS} y={SY} />
      {/* pointing arm */}
      <B c={K.coral} w={4.5} d={`M${SX + 7} ${SY + 17} L${SX + 18} ${SY + 10}`} />
      <C f={K.skin} x={SX + 19.5} y={SY + 9} r={2.6} />
      <B c={K.skin} w={2} d={`M${SX + 20} ${SY + 8.5} L${SX + 24.5} ${SY + 6}`} />
    </>
  );
}

// A dashed line made of small bars, from (x1, y1) to (x2, y2).
function Dashes({ x1, y1, x2, y2, step = 6, len = 3.4, th = 1.8, c = K.greyD }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  const n = Math.floor(d / step);
  const a = (Math.atan2(dy, dx) * 180) / Math.PI;
  const out = [];
  for (let i = 0; i <= n; i++) {
    const cx = x1 + (dx * i * step) / d;
    const cy = y1 + (dy * i * step) / d;
    out.push(<R key={i} f={c} x={cx - len / 2} y={cy - th / 2} w={len} h={th} r={th / 2} transform={`rotate(${a.toFixed(2)} ${cx.toFixed(2)} ${cy.toFixed(2)})`} />);
  }
  return <>{out}</>;
}

const THINGS = { book: Book, lamp: Lamp, tree: Tree, books: Stack, pin: Pin };

// Near: the thing big beside the speaker, on a mustard glow.
function Near({ thing, x = 62, s = 1 }) {
  const T = THINGS[thing];
  return (
    <>
      <Shadow y={88} rx={42} />
      <R f={K.mustard} x={x - 23} y={26} w={46} h={62} r={8} o={0.5} />
      <Speaker />
      <T x={x} y={G} s={s} />
    </>
  );
}

// Far: the thing small across the picture, a dashed ground line between.
function Far({ thing, s = 0.5 }) {
  const T = THINGS[thing];
  return (
    <>
      <Shadow y={88} rx={44} />
      <Speaker />
      <Dashes x1={34} y1={G + 0.5} x2={70} y2={G + 0.5} />
      <T x={82} y={G} s={s} />
    </>
  );
}

// Over there: the thing tiny on a far hill, a long dashed sight line to it.
function Yonder({ thing, s = 0.3 }) {
  const T = THINGS[thing];
  return (
    <>
      <P f={K.lime} o={0.6} d="M38 86 C48 76 58 71 68 71 C78 71 86 76 92 86 Z" />
      <P f={K.sage} d="M56 86 C62 72 72 63 82 63 C88 63 93 70 95 86 Z" />
      <Shadow y={88} rx={44} />
      <Speaker />
      <Dashes x1={42} y1={SY + 4} x2={77} y2={52} step={5.5} />
      <T x={82} y={64} s={s} />
    </>
  );
}

// ---------- prepositions ----------

const DX = 6; // box depth to the right
const DY = 5; // box depth up

// A closed cardboard box standing on the ground at centre x.
function Box({ x, y = G, w = 38, h = 30 }) {
  const l = x - w / 2;
  const r = x + w / 2;
  const t = y - h;
  return (
    <>
      <P f={K.brown} d={`M${r} ${y} L${r + DX} ${y - DY} V${t - DY} L${r} ${t} Z`} />
      <P f={K.tan} d={`M${l} ${t} H${r} L${r + DX} ${t - DY} H${l + DX} Z`} />
      <P f={K.white} o={0.28} d={`M${l} ${t} H${r} L${r + DX} ${t - DY} H${l + DX} Z`} />
      <R f={K.tan} x={l} y={t} w={w} h={h} />
      <B c={K.brown} w={3} d={`M${x + DX / 2 - 0.5} ${t - DY + 0.8} L${x - 0.5} ${t}`} />
      <R f={K.brown} x={x - 2} y={t} w={4} h={8} />
      <R f={K.brownD} x={l + 4} y={y - 9} w={9} h={2} r={1} o={0.5} />
    </>
  );
}

// The open box (for "in"): back of the box, then what goes inside, then the front wall.
function OpenBox({ x, y = G, w = 40, h = 28, children }) {
  const l = x - w / 2;
  const r = x + w / 2;
  const t = y - h;
  return (
    <>
      {/* flaps folded out */}
      <P f={K.tan} d={`M${l} ${t} L${l - 9} ${t - 9} L${l - 2} ${t - 12} L${l + DX} ${t - DY} Z`} />
      <P f={K.brown} d={`M${r + DX} ${t - DY} L${r + 15} ${t - 15} L${r + 9} ${t - 18} L${l + w * 0.55} ${t - DY} Z`} />
      {/* inside */}
      <P f={K.brownD} d={`M${l} ${t} H${r} L${r + DX} ${t - DY} H${l + DX} Z`} />
      {children}
      <P f={K.brown} d={`M${r} ${y} L${r + DX} ${y - DY} V${t - DY} L${r} ${t} Z`} />
      <R f={K.tan} x={l} y={t} w={w} h={h} />
      <R f={K.brown} x={l} y={t} w={w} h={3} />
      <R f={K.brownD} x={l + 4} y={y - 9} w={9} h={2} r={1} o={0.5} />
    </>
  );
}

// The red ball, centred at (x, y).
function Ball({ x, y, r = 9 }) {
  return (
    <>
      <C f={K.redD} x={x} y={y} r={r} />
      <C f={K.red} x={x - 0.12 * r} y={y - 0.12 * r} r={0.82 * r} />
      <C f={K.white} x={x - 0.38 * r} y={y - 0.4 * r} r={0.2 * r} />
    </>
  );
}

// The ball resting on the ground, with its little shadow and a bob.
function GroundBall({ x, r = 9, y = G, cls = 'a-bob' }) {
  return (
    <>
      <E f={K.shade} x={x} y={y} rx={r * 0.8} ry={1.8} />
      <g className={cls}>
        <Ball x={x} y={y - r - 0.5} r={r} />
      </g>
    </>
  );
}

// A double arrow between x1 and x2 at height y.
function Arrow2({ x1, x2, y, c = K.blue }) {
  return (
    <>
      <B c={c} w={2.4} d={`M${x1 + 1} ${y} H${x2 - 1}`} />
      <B c={c} w={2.4} d={`M${x1 + 4} ${y - 3.5} L${x1} ${y} L${x1 + 4} ${y + 3.5}`} />
      <B c={c} w={2.4} d={`M${x2 - 4} ${y - 3.5} L${x2} ${y} L${x2 - 4} ${y + 3.5}`} />
    </>
  );
}

// A small wooden table.
function Table({ x = 48, y = G, w = 60, h = 34 }) {
  const l = x - w / 2;
  const t = y - h;
  return (
    <>
      <B c={K.brownD} w={4} d={`M${l + 6} ${t + 4} V${y - 1}`} />
      <B c={K.brownD} w={4} d={`M${l + w - 6} ${t + 4} V${y - 1}`} />
      <R f={K.brown} x={l} y={t} w={w} h={6} r={2} />
      <R f={K.brownD} x={l} y={t + 4} w={w} h={2.5} r={1} />
      <R f={K.white} x={l + 4} y={t + 1.4} w={w * 0.4} h={1.2} r={0.6} o={0.25} />
    </>
  );
}

// The loop for "around": an ellipse of bars, its back half behind the box, front half before.
const LX = 50;
const LY = 66;
const LRX = 40;
const LRY = 15;
const lp = (deg) => {
  const t = (deg * Math.PI) / 180;
  return `${(LX + LRX * Math.cos(t)).toFixed(2)} ${(LY + LRY * Math.sin(t)).toFixed(2)}`;
};
const loopBack = `M${lp(205)} A${LRX} ${LRY} 0 0 1 ${lp(360)}`;
const loopFront = `M${lp(0)} A${LRX} ${LRY} 0 0 1 ${lp(180)}`;

export default {
  // ----- this / that / here / there -----
  'demo-this-book': <Near thing="book" s={1.15} />,
  'demo-this-lamp': <Near thing="lamp" s={1} />,
  'demo-this-tree': <Near thing="tree" s={1.05} />,
  'demo-these-books': <Near thing="books" s={1.05} />,
  'demo-here': (
    <>
      <Shadow y={88} rx={42} />
      <R f={K.mustard} x={26} y={54} w={36} h={34} r={8} o={0.5} />
      <Speaker />
      <Pin x={46} y={G} s={1.15} />
    </>
  ),
  'demo-that-book': <Far thing="book" s={0.6} />,
  'demo-that-lamp': <Far thing="lamp" s={0.5} />,
  'demo-that-tree': <Far thing="tree" s={0.52} />,
  'demo-those-books': <Far thing="books" s={0.52} />,
  'demo-there': <Far thing="pin" s={0.7} />,
  'demo-far-book': <Yonder thing="book" s={0.32} />,
  'demo-over-there': <Yonder thing="pin" s={0.5} />,

  // ----- prepositions -----
  'prep-in': (
    <>
      <Shadow y={88} rx={30} />
      <OpenBox x={46} w={42} h={28}>
        <g className="a-bob">
          <Ball x={47} y={55} r={10} />
        </g>
      </OpenBox>
    </>
  ),
  'prep-on': (
    <>
      <Shadow y={88} rx={30} />
      <Box x={46} w={40} h={30} />
      <E f={K.shade} x={49} y={53.5} rx={8} ry={1.8} />
      <g className="a-bob">
        <Ball x={49} y={43} r={10} />
      </g>
    </>
  ),
  'prep-under': (
    <>
      <Shadow y={88} rx={36} />
      <Table x={48} w={62} h={36} />
      <GroundBall x={48} r={10} />
    </>
  ),
  'prep-above': (
    <>
      <Shadow y={88} rx={30} />
      <Box x={46} w={40} h={30} />
      <E f={K.shade} x={49} y={53.5} rx={6} ry={1.5} />
      <g className="a-bob">
        <Ball x={49} y={24} r={10} />
        <B c={K.sky} w={2} d="M41 38 L39 42" />
        <B c={K.sky} w={2} d="M49 39 V44" />
        <B c={K.sky} w={2} d="M57 38 L59 42" />
      </g>
    </>
  ),
  'prep-next-to': (
    <>
      <Shadow y={88} rx={36} />
      <Box x={36} w={38} h={32} />
      <GroundBall x={71} r={11} />
    </>
  ),
  'prep-between': (
    <>
      <Shadow y={88} rx={42} />
      <Box x={18} w={26} h={28} />
      <Box x={74} w={26} h={28} />
      <GroundBall x={49} r={10} />
    </>
  ),
  'prep-behind': (
    <>
      <Shadow y={88} rx={32} />
      <g className="a-bob">
        <Ball x={54} y={51} r={12} />
      </g>
      <Box x={46} w={46} h={34} />
    </>
  ),
  'prep-in-front-of': (
    <>
      <Shadow y={88} rx={32} />
      <Box x={44} w={42} h={40} />
      <GroundBall x={50} r={14} y={89} />
    </>
  ),
  'prep-near': (
    <>
      <Shadow y={88} rx={34} />
      <Box x={32} w={36} h={30} />
      <GroundBall x={70} r={9} />
      <Arrow2 x1={53} x2={67} y={58} />
    </>
  ),
  'prep-far': (
    <>
      <Shadow y={88} rx={44} />
      <Box x={16} w={24} h={24} />
      <GroundBall x={84} r={8} />
      <Arrow2 x1={34} x2={74} y={64} />
    </>
  ),
  'prep-around': (
    <>
      <Shadow y={88} rx={40} />
      <B c={K.blue} w={3} d={loopBack} />
      <Box x={47} w={30} h={26} y={80} />
      <B c={K.blue} w={3} d={loopFront} />
      <B c={K.blue} w={3} d={`M${LX - LRX - 4.5} ${LY - 0.5} L${LX - LRX} ${LY - 5} L${LX - LRX + 4.5} ${LY - 0.5}`} />
      <g className="a-bob">
        <Ball x={LX + LRX - 1} y={LY - 2} r={8} />
      </g>
    </>
  ),
};

export const badges = {};
