import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// More colours. Each is a thing in that colour, with a paint swatch in the corner so the
// colour itself is clear.
const swatch = (f) => (
  <>
    <C f={K.white} x={80} y={16} r={11} />
    <C f={f} x={80} y={16} r={8} />
  </>
);
const GOLD = '#e8b923';
const GOLD_D = '#c4961a';
const SILVER = '#c7ccd6';
const SILVER_D = '#9aa1b0';
const BEIGE = '#e8d5b5';
const BEIGE_D = '#d1b98f';
const TURQ = '#2ec4b6';
const TURQ_D = '#1f9a90';
const BURG = '#8c2434';
const BURG_D = '#6a1a27';
const CREAM = '#f7ecd0';
const CREAM_D = '#e9d8ad';

export default {
  gold: (
    <>
      <P f={K.blue} d="M34 8 H46 L50 34 H40 Z" />
      <P f={K.red} d="M62 8 H50 L46 34 H56 Z" />
      <g className="a-swing">
        <C f={GOLD} x={48} y={56} r={24} />
        <C f={GOLD_D} x={48} y={56} r={17} />
        <P f={GOLD} d="M48 44 L52 52 L61 53 L54 59 L56 68 L48 63 L40 68 L42 59 L35 53 L44 52 Z" />
        <C f={K.white} x={38} y={44} r={3} o={0.6} />
      </g>
      {swatch(GOLD)}
    </>
  ),
  silver: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-tilt">
        <E f={SILVER} x={34} y={30} rx={12} ry={16} />
        <E f={K.white} x={30} y={26} rx={3} ry={6} o={0.7} />
        <R f={SILVER_D} x="31" y="44" w="6" h="40" r="3" />
        <P f={SILVER} d="M54 14 H58 V30 H61 V14 H65 V30 H68 V14 H72 V34 C72 40 68 42 64 42 H62 C58 42 54 40 54 34 Z" />
        <R f={SILVER_D} x="60" y="42" w="6" h="42" r="3" />
      </g>
      {swatch(SILVER)}
    </>
  ),
  beige: (
    <>
      <Shadow y={86} rx={28} />
      <P f={BEIGE} d="M22 32 H74 L70 84 H26 Z" />
      <P f={BEIGE_D} d="M22 32 L30 24 H66 L74 32 Z" />
      <P f={BEIGE_D} d="M48 84 H70 L74 32 Z" o={0.5} />
      <g className="a-bob">
        <R f={K.green} x="34" y="16" w="6" h="14" r="2" />
        <C f={K.lime} x={37} y={14} r={6} />
        <P f={K.coral} d="M50 30 C50 16 62 14 64 22 C64 28 58 30 50 30 Z" />
      </g>
      <R f={BEIGE_D} x="40" y="48" w="16" h="3" r="1.5" />
      {swatch(BEIGE)}
    </>
  ),
  turquoise: (
    <>
      <Shadow y={84} rx={24} />
      <g className="a-pulse">
        <P f={TURQ} d="M30 34 L40 22 H56 L66 34 L48 80 Z" />
        <P f={TURQ_D} d="M30 34 H66 L48 80 Z" />
        <P f={K.white} d="M40 22 L44 34 H30 Z" o={0.5} />
        <P f={K.white} d="M48 34 L44 34 L48 74 Z" o={0.35} />
      </g>
      {swatch(TURQ)}
    </>
  ),
  'light-blue': (
    <>
      <R f={K.skyL} x="6" y="28" w="76" h="58" r="6" o={0.5} />
      <g className="a-float">
        <E f={K.sky} x={46} y={42} rx={18} ry={22} />
        <P f={K.sky} d="M42 62 L50 62 L46 68 Z" />
        <E f={K.white} x={40} y={34} rx={4} ry={7} o={0.6} />
        <L d="M46 68 C40 74 52 78 46 86" c={K.greyD} w={1.4} />
      </g>
      {swatch(K.sky)}
    </>
  ),
  'dark-blue': (
    <>
      <R f={K.navy} x="6" y="28" w="76" h="58" r="6" />
      <P f={K.mustard} d="M54 40 C46 42 44 52 50 56 C44 56 40 50 42 44 C44 40 50 38 54 40 Z" />
      <g className="a-twinkle">
        <C f={K.white} x={20} y={42} r={1.5} />
        <C f={K.white} x={30} y={70} r={1.5} />
        <C f={K.white} x={68} y={70} r={1.5} />
      </g>
      <C f={K.white} x={70} y={50} r={1.2} />
      {swatch(K.navy)}
    </>
  ),
  'light-green': (
    <>
      <Shadow y={86} rx={26} />
      <C f={K.lime} x={46} y={56} r={26} />
      <C f="#d7ea9f" x={46} y={56} r={20} />
      <L d="M46 36 V76 M26 56 H66 M32 42 L60 70 M60 42 L32 70" c={K.lime} w={2.4} />
      <C f="#d7ea9f" x={46} y={56} r={3} />
      {swatch(K.lime)}
    </>
  ),
  'dark-green': (
    <>
      <R f={K.greenD} x="6" y="76" w="76" h="10" r="3" o={0.4} />
      <g className="a-sway">
        <R f={K.brownD} x="42" y="70" w="8" h="12" />
        <P f={K.greenD} d="M46 10 L66 40 H58 L72 58 H62 L76 74 H16 L30 58 H20 L34 40 H26 Z" />
        <P f={'#1f5e3b'} d="M46 10 L66 40 H58 L72 58 H62 L76 74 H46 Z" />
      </g>
      {swatch(K.greenD)}
    </>
  ),
  burgundy: (
    <>
      <Shadow y={84} rx={30} />
      <g className="a-tilt">
        <E f={BURG} x={46} y={50} rx={30} ry={14} />
        <P f={BURG_D} d="M16 50 C16 60 76 60 76 50 C76 56 70 62 46 64 C22 62 16 56 16 50 Z" />
        <R f={BURG_D} x="44" y="30" w="4" h="10" r="2" />
        <E f={K.white} x={34} y={46} rx={8} ry={3} o={0.25} />
      </g>
      {swatch(BURG)}
    </>
  ),
  cream: (
    <>
      <Shadow y={86} rx={26} />
      <P f={K.navy} d="M24 52 H70 L66 84 H28 Z" />
      <g className="a-bob">
        <C f={CREAM} x={36} y={46} r={12} />
        <C f={CREAM} x={58} y={46} r={12} />
        <C f={CREAM} x={47} y={34} r={13} />
        <C f={CREAM_D} x={47} y={22} r={5} />
        <P f={CREAM_D} d="M26 52 H68 C66 56 28 56 26 52 Z" />
        <C f={K.red} x={47} y={16} r={4} />
      </g>
      {swatch(CREAM)}
    </>
  ),
};
