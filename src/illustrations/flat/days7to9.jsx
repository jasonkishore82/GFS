import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// New words from Days 7 to 9 that had no drawing yet.
export default {
  room: (
    <>
      <R f={K.skyL} x="6" y="8" w="84" h="62" />
      <R f={K.tan} x="6" y="70" w="84" h="20" />
      <R f={K.white} x="56" y="16" w="24" h="22" r="1" />
      <R f={K.sky} x="59" y="19" w="18" h="16" />
      <g className="a-sway">
        <R f={K.mustard} x="16" y="22" w="18" h="14" r="1" />
        <P f={K.green} d="M18 34 L24 27 L28 31 L32 26 V34 Z" />
      </g>
      <R f={K.coral} x="12" y="56" w="44" h="18" r="4" />
      <R f={K.white} x="14" y="50" w="14" h="10" r="4" />
      <R f={K.brownD} x="12" y="72" w="4" h="10" />
      <R f={K.brownD} x="52" y="72" w="4" h="10" />
      <R f={K.brown} x="64" y="54" w="20" h="28" r="2" />
      <C f={K.mustard} x={74} y={62} r={1.8} />
      <C f={K.mustard} x={74} y={74} r={1.8} />
    </>
  ),
  'to-find': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.tan} x="10" y="52" w="76" h="34" r="3" />
      <R f={K.brown} x="10" y="52" w="76" h="8" r="3" o={0.5} />
      <g className="a-bounce">
        <C f={K.mustard} x={36} y={42} r={9} />
        <C f={K.tan} x={36} y={42} r={4} />
        <R f={K.mustard} x="43" y="39" w="22" h="6" r="2" />
        <R f={K.mustard} x="56" y="45" w="4" h="7" />
        <R f={K.mustard} x="62" y="45" w="4" h="5" />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d="M70 16 L72 22 L78 24 L72 26 L70 32 L68 26 L62 24 L68 22 Z" />
        <P f={K.mustardD} d="M22 18 L23.5 22 L27 23 L23.5 24 L22 28 L20.5 24 L17 23 L20.5 22 Z" />
      </g>
    </>
  ),
  garden: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="60" />
      <C f={K.mustard} x={78} y={16} r={8} className="a-pulse" />
      <R f={K.green} x="0" y="60" w="96" h="36" />
      <R f={K.white} x="4" y="44" w="88" h="4" r="1" />
      {[10, 24, 38, 52, 66, 80].map((x) => (
        <P key={x} f={K.white} d={`M${x} 64 V40 L${x + 3} 36 L${x + 6} 40 V64 Z`} />
      ))}
      <g className="a-sway">
        <R f={K.greenD} x="22" y="66" w="3" h="16" />
        <C f={K.coral} x={23.5} y={64} r={6} />
        <C f={K.mustard} x={23.5} y={64} r={2.4} />
      </g>
      <g className="a-sway" style={{ animationDelay: '-1.2s' }}>
        <R f={K.greenD} x="46" y="64" w="3" h="18" />
        <C f={K.rose} x={47.5} y={62} r={6} />
        <C f={K.mustard} x={47.5} y={62} r={2.4} />
      </g>
      <g className="a-sway" style={{ animationDelay: '-2.4s' }}>
        <R f={K.greenD} x="70" y="66" w="3" h="16" />
        <C f={K.lilac} x={71.5} y={64} r={6} />
        <C f={K.mustard} x={71.5} y={64} r={2.4} />
      </g>
    </>
  ),
  lunch: (
    <>
      <Shadow y={88} rx={38} />
      <E f={K.white} x={46} y={66} rx={36} ry={14} />
      <E f={K.grey} x={46} y={66} rx={26} ry={9} o={0.4} />
      <g className="a-bob">
        <R f={K.tan} x="26" y="48" w="40" h="8" r="4" />
        <R f={K.green} x="24" y="55" w="44" h="4" r="2" />
        <R f={K.red} x="26" y="58" w="40" h="4" r="2" />
        <R f={K.tan} x="26" y="61" w="40" h="7" r="3" />
      </g>
      <C f={K.mustard} x={82} y={22} r={9} />
      <g className="a-rays">
        <B c={K.mustard} w={2.5} d="M82 6 V9 M82 35 V38 M66 22 H69 M95 22 H92" />
      </g>
    </>
  ),
  dinner: (
    <>
      <R f={K.navy} x="0" y="0" w="96" h="54" o={0.85} />
      <P f={K.mustard} d="M78 10 C72 12 72 20 78 22 C74 24 68 20 68 16 C68 10 74 8 78 10 Z" />
      <R f={K.brown} x="0" y="54" w="96" h="42" />
      <E f={K.white} x={40} y={70} rx={24} ry={9} />
      <g className="a-steam">
        <B c={K.grey} w={2.5} o={0.6} d="M34 56 C31 50 37 46 34 40 M44 56 C41 50 47 46 44 40" />
      </g>
      <E f={K.orange} x={40} y={67} rx={14} ry={5} />
      <C f={K.green} x={34} y={66} r={2.5} />
      <R f={K.cream} x="70" y="44" w="6" h="22" r="1" />
      <g className="a-twinkle">
        <P f={K.mustard} d="M73 34 C70 38 70 42 73 44 C76 42 76 38 73 34 Z" />
      </g>
    </>
  ),
  'to-drive': (
    <>
      <R f={K.greyD} x="0" y="76" w="96" h="20" />
      <B c={K.white} w={3} d="M6 86 H20 M36 86 H50 M66 86 H80" />
      <g className="a-drive">
        <P f={K.coral} d="M10 70 V58 C10 54 13 52 17 52 H26 L36 40 H62 L74 52 H82 C86 52 88 55 88 58 V70 Z" />
        <P f={K.skyL} d="M30 52 L38 44 H48 V52 Z M52 44 H60 L68 52 H52 Z" />
        <Bust x={44} y={44} s={0.32} hair={K.navy} shirt={K.blue} />
        <C f={K.navy} x={28} y={72} r={8} />
        <C f={K.grey} x={28} y={72} r={3} />
        <C f={K.navy} x={70} y={72} r={8} />
        <C f={K.grey} x={70} y={72} r={3} />
        <R f={K.mustard} x="82" y="58" w="6" h="4" r="1" />
      </g>
    </>
  ),
  'to-close': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.navy} x="24" y="14" w="48" h="74" r="2" />
      <R f={K.brownD} x="28" y="18" w="40" h="70" />
      <g className="a-open" style={{ animationDirection: 'reverse' }}>
        <R f={K.brown} x="28" y="18" w="40" h="70" />
        <R f={K.brownD} x="34" y="26" w="28" h="22" r="2" o={0.6} />
        <R f={K.brownD} x="34" y="54" w="28" h="26" r="2" o={0.6} />
        <C f={K.mustard} x={62} y={52} r={2.6} />
      </g>
      <g className="a-nudge">
        <P f={K.red} d="M84 40 L74 50 L84 60 Z" />
        <R f={K.red} x="82" y="47" w="8" h="6" r="1" />
      </g>
    </>
  ),
  'to-laugh': (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-bounce">
        <C f={K.mustard} x={48} y={48} r={34} />
        <B c={K.navy} w={3.5} d="M30 38 C34 32 38 32 42 38 M54 38 C58 32 62 32 66 38" />
        <P f={K.navy} d="M28 52 H68 C68 70 58 78 48 78 C38 78 28 70 28 52 Z" />
        <P f={K.white} d="M30 52 H66 V57 H30 Z" />
        <P f={K.coral} d="M38 72 C42 66 54 66 58 72 C54 77 42 77 38 72 Z" />
        <g className="a-drip">
          <E f={K.sky} x={22} y={42} rx={3} ry={5} />
          <E f={K.sky} x={74} y={42} rx={3} ry={5} />
        </g>
      </g>
    </>
  ),
  question: (
    <>
      <Shadow y={90} rx={26} />
      <g className="a-tilt">
        <P f={K.blue} d="M14 14 H82 C86 14 88 16 88 20 V60 C88 64 86 66 82 66 H44 L30 80 V66 H14 C10 66 8 64 8 60 V20 C8 16 10 14 14 14 Z" />
        <B c={K.white} w={7} d="M38 32 C38 22 58 22 58 32 C58 40 48 40 48 48" />
        <C f={K.white} x={48} y={57} r={4} />
      </g>
    </>
  ),
  answer: (
    <>
      <Shadow y={90} rx={26} />
      <g className="a-bob">
        <P f={K.green} d="M14 14 H82 C86 14 88 16 88 20 V60 C88 64 86 66 82 66 H66 V80 L52 66 H14 C10 66 8 64 8 60 V20 C8 16 10 14 14 14 Z" />
        <B c={K.white} w={7} d="M30 40 L42 52 L66 28" />
      </g>
    </>
  ),
  'to-think': (
    <>
      <Bust x={34} y={58} s={0.8} hair={K.brownD} shirt={K.purple} mouth="none" />
      <g className="a-float">
        <C f={K.white} x={52} y={34} r={3} />
        <C f={K.white} x={58} y={26} r={4.5} />
        <P f={K.white} d="M62 22 C56 22 54 14 60 10 C62 4 72 2 76 6 C82 2 92 6 90 14 C96 18 92 26 86 24 C82 30 70 30 68 24 C66 26 62 26 62 22 Z" />
        <C f={K.mustard} x={76} y={15} r={4.5} />
        <R f={K.mustardD} x="74" y="19" w="4" h="4" r="1" />
      </g>
    </>
  ),
  'to-learn': (
    <>
      <Shadow y={88} rx={36} />
      <g className="a-page">
        <P f={K.white} d="M48 30 C38 24 22 24 12 28 V78 C22 74 38 74 48 80 Z" />
        <P f={K.cream} d="M48 30 C58 24 74 24 84 28 V78 C74 74 58 74 48 80 Z" />
        <B c={K.sky} w={2.5} d="M18 38 C26 36 34 36 42 39 M18 46 C26 44 34 44 42 47 M18 54 C26 52 34 52 42 55" />
        <B c={K.sky} w={2.5} d="M54 39 C62 36 70 36 78 38 M54 47 C62 44 70 44 78 46 M54 55 C62 52 70 52 78 54" />
      </g>
      <g className="a-bob">
        <P f={K.navy} d="M48 6 L80 16 L48 26 L16 16 Z" />
        <R f={K.navy} x="38" y="18" w="20" h="8" r="2" />
        <B c={K.mustard} w={2} d="M72 18 V30" />
        <C f={K.mustard} x={72} y={31} r={2.5} />
      </g>
    </>
  ),
  'to-understand': (
    <>
      <Bust x={48} y={60} s={0.75} hair={K.navy} shirt={K.sage} />
      <g className="a-pulse">
        <C f={K.mustard} x={48} y={20} r={11} />
        <R f={K.greyD} x="43" y="30" w="10" h="7" r="2" />
        <R f={K.navy} x="44" y="37" w="8" h="2.5" r="1" />
        <P f={K.white} o={0.6} d="M42 16 C43 12 46 11 48 11 C45 13 44 15 44 19 Z" />
      </g>
      <g className="a-twinkle">
        <B c={K.mustardD} w={3} d="M28 10 L33 13 M68 10 L63 13 M24 22 H30 M72 22 H66 M28 33 L33 30 M68 33 L63 30" />
      </g>
    </>
  ),
  kind: (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-bob">
        <P f={K.coral} d="M48 54 C32 44 24 34 28 25 C32 16 44 16 48 27 C52 16 64 16 68 25 C72 34 64 44 48 54 Z" />
        <P f={K.white} o={0.5} d="M34 26 C36 21 40 20 42 23 C38 23 37 25 36 29 Z" />
      </g>
      <R f={K.purple} x="8" y="58" w="14" h="12" r="3" />
      <R f={K.purple} x="74" y="58" w="14" h="12" r="3" />
      <P f={K.skin} d="M18 62 C18 80 32 88 48 88 C64 88 78 80 78 62 C70 68 58 70 48 70 C38 70 26 68 18 62 Z" />
      <B c={K.skinD} w={2} d="M48 72 V86 M28 74 C30 78 33 80 36 81 M68 74 C66 78 63 80 60 81" />
      <g className="a-twinkle">
        <P f={K.mustard} d="M80 12 L81.5 16 L85 17 L81.5 18 L80 22 L78.5 18 L75 17 L78.5 16 Z" />
        <P f={K.mustardD} d="M14 34 L15 37 L18 38 L15 39 L14 42 L13 39 L10 38 L13 37 Z" />
      </g>
    </>
  ),
  early: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="64" />
      <C f={K.mustard} x={30} y={64} r={16} className="a-pulse" />
      <B c={K.mustardD} w={3} d="M30 40 V34 M14 48 L10 44 M46 48 L50 44" />
      <R f={K.green} x="0" y="64" w="96" h="32" />
      <Shadow x={66} y={88} rx={18} />
      <g className="a-bounce">
        <C f={K.coral} x={56} y={38} r={5} />
        <C f={K.coral} x={78} y={38} r={5} />
        <C f={K.coral} x={67} y={58} r={20} />
        <C f={K.white} x={67} y={58} r={15} />
        <B c={K.navy} w={3} d="M67 58 V47 M67 58 L59 62" />
        <C f={K.navy} x={67} y={58} r={2} />
        <B c={K.coral} w={3} d="M56 76 L52 82 M78 76 L82 82" />
      </g>
    </>
  ),
  late: (
    <>
      <R f={K.navy} x="0" y="0" w="96" h="96" r="4" />
      <P f={K.mustard} d="M28 12 C18 14 14 26 18 34 C22 42 34 44 40 38 C30 40 22 32 24 22 C25 17 27 14 28 12 Z" />
      <g className="a-twinkle">
        <C f={K.white} x={52} y={14} r={1.6} />
        <C f={K.white} x={82} y={22} r={1.4} />
        <C f={K.white} x={12} y={58} r={1.2} />
        <C f={K.white} x={86} y={60} r={1.6} />
      </g>
      <g className="a-sway">
        <C f={K.purple} x={56} y={58} r={24} />
        <C f={K.white} x={56} y={58} r={19} />
        <B c={K.navy} w={3} d="M56 58 V44 M56 58 L46 55" />
        <C f={K.navy} x={56} y={58} r={2.2} />
        <C f={K.greyD} x={56} y={42} r={1.4} />
        <C f={K.greyD} x={72} y={58} r={1.4} />
        <C f={K.greyD} x={56} y={74} r={1.4} />
        <C f={K.greyD} x={40} y={58} r={1.4} />
      </g>
    </>
  ),
  'to-sell': (
    <>
      <Shadow y={90} rx={38} />
      <R f={K.tan} x="12" y="50" w="72" h="38" r="2" />
      <R f={K.brown} x="12" y="50" w="72" h="6" r="2" />
      <R f={K.brownD} x="14" y="20" w="4" h="32" />
      <R f={K.brownD} x="78" y="20" w="4" h="32" />
      <P f={K.coral} d="M8 14 H88 L84 28 H12 Z" />
      {[20, 36, 52, 68].map((x) => (
        <P key={x} f={K.white} d={`M${x} 14 H${x + 8} L${x + 7} 28 H${x - 1} Z`} />
      ))}
      <C f={K.orange} x={28} y={44} r={6} />
      <C f={K.red} x={40} y={45} r={5} />
      <C f={K.lime} x={34} y={38} r={5} />
      <g className="a-sway">
        <B c={K.navy} w={1.5} d="M62 30 L66 38" />
        <P f={K.mustard} d="M58 38 H76 L80 44 L76 50 H58 Z" />
        <C f={K.white} x={62} y={44} r={1.6} />
      </g>
      <g className="a-bounce">
        <C f={K.mustard} x={70} y={70} r={7} />
        <C f={K.mustardD} x={70} y={70} r={4} />
        <C f={K.mustard} x={54} y={74} r={6} />
        <C f={K.mustardD} x={54} y={74} r={3.4} />
      </g>
    </>
  ),
};
