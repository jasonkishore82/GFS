import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';
import animals from './animals.jsx';

const footprint = (
  <>
    <P f={K.tan} d="M0 16 C-7 16 -9 8 -8 0 C-7 -8 -3 -12 2 -12 C7 -12 9 -6 8 2 C7 9 6 16 0 16 Z" />
    <C f={K.tan} x={-5} y={-17} r={2.8} />
    <C f={K.tan} x={0.5} y={-19.5} r={2.3} />
    <C f={K.tan} x={5} y={-19} r={2} />
    <C f={K.tan} x={8.5} y={-16} r={1.7} />
    <C f={K.tan} x={10.5} y={-12} r={1.5} />
  </>
);

export default {
  dog: animals['animal-dog'],
  mother: (
    <>
      <Shadow y={90} rx={36} />
      <Bust x={40} y={34} s={0.95} shirt={K.coral} hair={K.brownD} style="long" />
      <Bust x={74} y={60} s={0.55} shirt={K.mustard} hair={K.brown} style="short" />
      <B c={K.coral} w={5} d="M58 74 L66 78" />
    </>
  ),
  father: (
    <>
      <Shadow y={90} rx={30} />
      <Bust x={44} y={36} s={1} shirt={K.blue} hair={K.navy} style="short" />
      <P f={K.white} d="M38 55 L44 62 L50 55 Z" />
      <P f={K.red} d="M42.5 58 H45.5 L46.5 74 L44 77 L41.5 74 Z" />
      <g className="a-arm">
        <B c={K.blue} w={7} d="M64 74 L74 56" />
        <C f={K.skin} x={75} y={51} r={5} />
      </g>
    </>
  ),
  'to-eat': (
    <>
      <C f={K.skin} x={40} y={46} r={24} />
      <P f={K.navy} d="M18 42 C18 24 30 20 40 20 C52 20 62 26 62 40 C56 32 48 30 40 30 C30 30 24 34 18 42 Z" />
      <C f={K.navy} x={32} y={44} r={2.2} />
      <C f={K.navy} x={48} y={44} r={2.2} />
      <E f={K.redD} x={41} y={57} rx={6} ry={5} />
      <g className="a-feed">
        <R f={K.greyD} x="58" y="58" w="26" h="4" r="2" transform="rotate(-20 58 60)" />
        <E f={K.greyD} x={56} y={60} rx={6} ry={4} />
        <C f={K.mustard} x={56} y={58} r={3} />
      </g>
    </>
  ),
  'to-drink': (
    <>
      <Shadow y={88} rx={20} />
      <g className="a-sip">
        <R f={K.coral} x="56" y="8" w="4" h="34" r="2" transform="rotate(12 58 25)" />
        <P f={K.skyL} d="M30 30 H66 L62 86 H34 Z" />
        <P f={K.orange} d="M32 46 H64 L62 86 H34 Z" />
        <P f={K.mustard} d="M32 46 H64 L63.4 54 H32.6 Z" />
        <C f={K.white} x={42} y={64} r={2} o={0.7} />
        <C f={K.white} x={52} y={74} r={1.6} o={0.7} />
      </g>
    </>
  ),
  red: (
    <>
      <Shadow y={88} rx={24} />
      <P f={K.greyD} d="M24 40 H68 L64 86 H28 Z" />
      <E f={K.red} x={46} y={40} rx={22} ry={6} />
      <P f={K.red} d="M24 40 H34 V56 C34 59 30 59 30 56 V46 C27 46 24 44 24 40 Z" />
      <B c={K.navy} w={2} d="M24 40 C24 24 68 24 68 40" />
      <g className="a-dab">
        <R f={K.brown} x="68" y="8" w="6" h="28" r="2" transform="rotate(25 71 22)" />
        <P f={K.red} d="M58 36 L66 34 L64 44 C60 46 56 42 58 36 Z" />
      </g>
    </>
  ),
  big: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-grow">
        <C f={K.mustard} x={48} y={56} r={30} />
        <P f={K.mustardD} d="M18 56 H78 C78 73 65 86 48 86 C31 86 18 73 18 56 Z" o={0.6} />
      </g>
      <B c={K.navy} w={3} d="M8 18 L18 28 M8 18 H16 M8 18 V26 M88 18 L78 28 M88 18 H80 M88 18 V26" />
    </>
  ),
  small: (
    <>
      <C f={K.skyL} x={48} y={50} r={30} />
      <Shadow y={84} rx={12} />
      <g className="a-shrink">
        <C f={K.blue} x={48} y={72} r={11} />
      </g>
    </>
  ),
  'to-go': (
    <>
      <R f={K.greyD} x="45" y="44" w="6" h="44" r="2" />
      <Shadow y={88} rx={16} />
      <R f={K.green} x="14" y="14" w="68" h="36" r="8" />
      <g className="a-nudge">
        <P f={K.white} d="M28 28 H56 V20 L72 32 L56 44 V36 H28 Z" />
      </g>
    </>
  ),
  car: (
    <>
      <Shadow y={84} rx={40} />
      <g className="a-drive">
        <P f={K.red} d="M8 68 V58 C8 54 11 51 15 51 L26 49 L36 36 C38 33 41 32 44 32 H62 C66 32 69 34 71 37 L79 49 L84 51 C87 52 89 55 89 58 V68 C89 71 87 73 84 73 H13 C10 73 8 71 8 68 Z" />
        <P f={K.skyL} d="M31 49 L39 39 H51 V49 Z M55 39 H63 C65 39 66 40 67 41 L73 49 H55 Z" />
        <R f={K.redD} x="8" y="62" w="81" h="4" />
        <R f={K.mustard} x="82" y="54" w="7" h="4" r="2" />
        <C f={K.navy} x={26} y={73} r={9} />
        <C f={K.grey} x={26} y={73} r={4} />
        <C f={K.navy} x={70} y={73} r={9} />
        <C f={K.grey} x={70} y={73} r={4} />
      </g>
    </>
  ),
  blue: (
    <>
      <g className="a-bob">
        <P f={K.blue} d="M48 10 C62 10 72 22 72 36 C72 52 58 64 48 66 C38 64 24 52 24 36 C24 22 34 10 48 10 Z" />
        <P f={K.navy} d="M48 10 C62 10 72 22 72 36 C72 52 58 64 48 66 C56 58 62 48 62 36 C62 22 56 12 48 10 Z" o={0.35} />
        <E f={K.white} x={38} y={26} rx={3} ry={6} o={0.6} />
        <P f={K.blue} d="M45 66 H51 L49 71 H47 Z" />
      </g>
      <B c={K.greyD} w={1.6} d="M48 71 C44 78 52 82 48 92" />
    </>
  ),
  sister: (
    <>
      <Shadow y={90} rx={28} />
      <g className="a-swish">
        <P f={K.brownD} d="M58 24 C68 22 74 30 70 44 C66 38 62 32 58 30 Z" />
        <C f={K.coral} x={59} y={25} r={3} />
      </g>
      <Bust x={46} y={38} s={0.95} shirt={K.lilac} hair={K.brownD} style="short" />
    </>
  ),
  brother: (
    <>
      <Shadow y={90} rx={30} />
      <Bust x={42} y={38} s={0.95} shirt={K.sage} hair={K.navy} style="short" />
      <g className="a-bounce">
        <C f={K.orange} x={76} y={70} r={9} />
        <B c={K.orangeD} w={1.6} d="M67 70 H85 M76 61 C72 66 72 74 76 79" />
      </g>
    </>
  ),
  hand: (
    <g className="a-bob">
      <P f={K.skin} d={'M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z'} />
      <P f={K.skinD} d="M47 60 C54 64 62 63 68 58 C64 66 54 68 47 64 Z" o={0.7} />
    </g>
  ),
  'to-sleep': (
    <>
      <R f={K.brown} x="8" y="56" w="80" h="18" r="3" />
      <R f={K.brownD} x="8" y="40" w="8" h="44" r="2" />
      <R f={K.brownD} x="82" y="56" w="6" h="28" r="2" />
      <E f={K.white} x={26} y={54} rx={10} ry={6} />
      <C f={K.skin} x={28} y={48} r={7} />
      <B c={K.navy} w={1.4} d="M25 49 q1.5 1.2 3 0" />
      <P f={K.sky} d="M32 50 C46 44 70 44 82 50 V60 H32 Z" />
      <g className="a-float">
        <P f={K.navy} d="M54 16 h8 l-8 9 h8 v2 h-11 l8 -9 h-5 Z" />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.5s' }}>
        <P f={K.navy} d="M66 28 h6 l-6 7 h6 v1.6 h-8 l6 -7 h-4 Z" />
      </g>
    </>
  ),
  bird: (
    <>
      <R f={K.brown} x="10" y="80" w="76" h="5" r="2.5" />
      <g className="a-hop">
        <P f={K.sky} d="M24 58 C24 44 36 36 50 38 C56 30 68 30 72 38 C74 42 72 46 70 48 C72 60 62 72 46 72 C32 72 24 66 24 58 Z" />
        <P f={K.blue} d="M24 58 L12 50 L14 62 L24 64 Z" />
        <P f={K.blue} d="M34 52 C40 46 54 48 56 58 C48 62 40 60 34 52 Z" />
        <P f={K.mustard} d="M72 40 L82 42 L72 45 Z" />
        <Eye x={64} y={39} r={2} />
        <P f={K.white} d="M40 62 C46 66 54 66 60 62 C58 68 50 71 44 69 Z" o={0.6} />
        <B c={K.orange} w={2} d="M44 72 V80 M52 72 V80" />
      </g>
    </>
  ),
  foot: (
    <>
      <g transform="translate(34 62) rotate(-10)">
        <g className="a-step">{footprint}</g>
      </g>
      <g transform="translate(62 34) rotate(10) scale(-1 1)">
        <g className="a-step" style={{ animationDelay: '1.2s' }}>
          {footprint}
        </g>
      </g>
    </>
  ),
  key: (
    <>
      <C f={K.navy} x={48} y={10} r={2.6} />
      <g className="a-swing">
        <P f={K.mustard} fillRule="evenodd" d="M36 28 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z" />
        <C f={K.cream} x={48} y={28} r={5} />
        <R f={K.mustard} x="45" y="38" w="6" h="46" r="2" />
        <R f={K.mustard} x="50" y="64" w="9" h="5" r="1" />
        <R f={K.mustard} x="50" y="74" w="11" h="5" r="1" />
        <R f={K.mustardD} x="45" y="38" w="2.5" h="46" />
      </g>
    </>
  ),
  'to-run': (
    <>
      <Shadow y={88} rx={22} />
      <g className="a-hop">
        <C f={K.skin} x={58} y={20} r={8} />
        <P f={K.navy} d="M50 18 C50 10 66 10 66 18 C62 14 54 14 50 18 Z" />
        <B c={K.skin} w={5} d="M52 38 L62 46 L70 40 M50 38 L40 40 L32 47" />
        <P f={K.coral} d="M48 30 C50 28 56 28 57 31 L50 54 C48 56 42 55 42 52 Z" />
        <B c={K.blue} w={6} d="M46 52 L58 62 L56 78 M46 52 L36 66 L24 64" />
        <R f={K.navy} x="51" y="76" w="11" h="5" r="2" />
        <R f={K.navy} x="16" y="61" w="10" h="5" r="2" transform="rotate(-10 21 63)" />
      </g>
      <g className="a-nudge">
        <R f={K.sky} x="6" y="30" w="14" h="3" r="1.5" />
        <R f={K.sky} x="2" y="42" w="16" h="3" r="1.5" />
        <R f={K.sky} x="8" y="54" w="12" h="3" r="1.5" />
      </g>
    </>
  ),
  phone: (
    <>
      <g className="a-shake">
        <R f={K.navy} x="31" y="12" w="34" h="72" r="7" />
        <R f={K.skyL} x="35" y="20" w="26" h="54" r="2" />
        <R f={K.coral} x="39" y="25" w="8" h="8" r="2" />
        <R f={K.mustard} x="49" y="25" w="8" h="8" r="2" />
        <R f={K.sage} x="39" y="36" w="8" h="8" r="2" />
        <R f={K.lilac} x="49" y="36" w="8" h="8" r="2" />
        <R f={K.white} x="44" y="78" w="8" h="2.5" r="1.25" />
      </g>
      <g className="a-twinkle">
        <B c={K.sky} w={3} d="M73 32 C77 36 77 44 73 48 M79 27 C85 33 85 47 79 53 M23 32 C19 36 19 44 23 48 M17 27 C11 33 11 47 17 53" />
      </g>
    </>
  ),
};
