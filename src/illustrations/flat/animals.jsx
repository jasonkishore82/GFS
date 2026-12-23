import { K, P, C, E, R, L, B, Eye, Shadow } from './kit.jsx';

// The Animals section: 25 animals sitting or standing on a soft shadow.
const body = 'M30 88 V68 C30 58 38 53 48 53 C58 53 66 58 66 68 V88 Z';
const chest = 'M40 88 V70 C40 66 44 63 48 63 C52 63 56 66 56 70 V88 Z';

export default {
  'animal-cat': (
    <>
      <Shadow />
      <g className="a-tail">
        <P f={K.orange} d="M62 84 C78 86 86 74 82 62 C80 56 74 58 76 64 C78 72 72 78 62 78 Z" />
      </g>
      <P f={K.orange} d={body} />
      <P f={K.cream} d={chest} />
      <R f={K.shade} x="30" y="80" w="36" h="8" />
      <P f={K.orange} d="M30 42 L31 17 L47 30 Z M66 42 L65 17 L49 30 Z" />
      <P f={K.rose} d="M33.5 34 L34 23 L42 30 Z M62.5 34 L62 23 L54 30 Z" />
      <P f={K.orange} d="M28 42 C28 30 37 24 48 24 C59 24 68 30 68 42 C68 54 59 60 48 60 C37 60 28 54 28 42 Z" />
      <P f={K.orangeD} d="M44.5 24.5 h7 l-3.5 7 Z M37 27 l4 5 l-6 -1 Z M59 27 l-4 5 l6 -1 Z" />
      <P f={K.cream} d="M36 51 C36 45 44 45 48 49 C52 45 60 45 60 51 C60 57 54 60 48 60 C42 60 36 57 36 51 Z" />
      <g className="a-blink">
        <Eye x={40} y={42} r={3.2} />
        <Eye x={56} y={42} r={3.2} />
      </g>
      <P f={K.navy} d="M45.5 48.5 h5 l-2.5 3 Z" />
      <L c={K.navy} w={1} o={0.55} d="M35 52 H24 M35 55 L25 58 M61 52 H72 M61 55 L71 58" />
    </>
  ),
  'animal-dog': (
    <>
      <Shadow />
      <g className="a-wag">
        <P f={K.brown} d="M62 78 C70 76 76 68 78 60 C80 56 84 58 82 62 C80 72 72 82 62 84 Z" />
      </g>
      <P f={K.brown} d={body} />
      <P f={K.cream} d={chest} />
      <R f={K.shade} x="30" y="80" w="36" h="8" />
      <C f={K.brown} x={48} y={38} r={17} />
      <g className="a-ear">
        <P f={K.brownD} d="M33 25 C24 25 19 36 22 50 C26 54 32 50 33 42 Z" />
      </g>
      <P f={K.brownD} d="M63 25 C72 25 77 36 74 50 C70 54 64 50 63 42 Z" />
      <E f={K.cream} x={48} y={47} rx={10} ry={8} />
      <P f={K.navy} d="M44 43 C44 40 52 40 52 43 C52 46 48 47 48 47 C48 47 44 46 44 43 Z" />
      <g className="a-blink">
        <Eye x={41} y={35} />
        <Eye x={55} y={35} />
      </g>
      <R f={K.coral} x="36" y="54" w="24" h="4" r="2" />
      <C f={K.mustard} x={48} y={60.5} r={2.6} />
    </>
  ),
  'animal-rabbit': (
    <>
      <Shadow />
      <g className="a-flutter">
        <P f={K.grey} d="M36 34 C31 22 31 10 36 8 C41 8 44 20 42 34 Z" />
        <P f={K.rose} d="M37.5 30 C35 21 35 13 36.5 11 C39 12 40 21 40 30 Z" />
      </g>
      <P f={K.grey} d="M54 34 C54 22 57 10 63 10 C68 12 65 24 60 36 Z" />
      <P f={K.rose} d="M56 32 C57 23 60 14 62.5 13 C64.5 16 62 24 59 33 Z" />
      <P f={K.grey} d="M28 88 C26 72 34 60 48 60 C62 60 70 72 68 88 Z" />
      <E f={K.white} x={48} y={79} rx={9} ry={9} />
      <C f={K.white} x={70} y={82} r={6} />
      <R f={K.shade} x="27" y="82" w="42" h="6" />
      <C f={K.grey} x={48} y={46} r={15} />
      <E f={K.white} x={48} y={53} rx={8} ry={5} />
      <g className="a-blink">
        <Eye x={42} y={44} />
        <Eye x={54} y={44} />
      </g>
      <P f={K.rose} d="M46 49.5 h4 l-2 2.5 Z" />
      <E f={K.white} x={38} y={87} rx={6} ry={2.5} />
      <E f={K.white} x={58} y={87} rx={6} ry={2.5} />
    </>
  ),
  'animal-hamster': (
    <>
      <Shadow />
      <C f={K.orange} x={30} y={36} r={6.5} />
      <C f={K.rose} x={30} y={36} r={3.2} />
      <C f={K.orange} x={66} y={36} r={6.5} />
      <C f={K.rose} x={66} y={36} r={3.2} />
      <P f={K.orange} d="M20 66 C20 44 32 32 48 32 C64 32 76 44 76 66 C76 80 64 88 48 88 C32 88 20 80 20 66 Z" />
      <P f={K.cream} d="M32 72 C32 60 40 54 48 54 C56 54 64 60 64 72 C64 82 56 88 48 88 C40 88 32 82 32 72 Z" />
      <E f={K.rose} x={31} y={56} rx={5} ry={3.5} />
      <E f={K.rose} x={65} y={56} rx={5} ry={3.5} />
      <g className="a-blink">
        <Eye x={38} y={47} r={3} />
        <Eye x={58} y={47} r={3} />
      </g>
      <P f={K.coral} d="M46 51 h4 l-2 2.5 Z" />
      <g className="a-bob">
        <P f={K.tan} d="M44 66 C44 60 52 60 52 66 C52 72 48 74 48 74 C48 74 44 72 44 66 Z" />
        <L c={K.brownD} w={1} d="M48 62 V72" />
        <C f={K.cream} x={42.5} y={68} r={3} />
        <C f={K.cream} x={53.5} y={68} r={3} />
      </g>
    </>
  ),
  'animal-hedgehog': (
    <>
      <Shadow x={50} />
      <g className="a-bob">
        <P
          f={K.brown}
          d="M30 76 L26 62 L32 58 L28 48 L36 48 L34 38 L42 40 L44 30 L50 36 L56 28 L60 36 L68 32 L68 42 L76 40 L74 50 L82 52 L76 60 L84 66 L78 76 Z"
        />
        <P f={K.brownD} d="M40 50 l4 -8 l4 8 Z M54 46 l4 -8 l4 8 Z M64 56 l4 -8 l4 8 Z M48 62 l4 -8 l4 8 Z" />
        <P f={K.tan} d="M38 52 C28 50 18 54 11 61 C10 63 10 65 12 66 C20 72 32 76 42 74 C46 66 46 56 38 52 Z" />
        <C f={K.navy} x={11.5} y={63} r={2.6} />
        <g className="a-blink">
          <Eye x={28} y={58} r={2.2} />
        </g>
        <C f={K.coral} x={34} y={64} r={2.5} o={0.6} />
      </g>
      <R f={K.brownD} x="30" y="76" w="6" h="9" r="2" />
      <R f={K.brownD} x="62" y="76" w="6" h="9" r="2" />
    </>
  ),
  'animal-panda': (
    <>
      <Shadow />
      <C f={K.navy} x={34} y={25} r={6.5} />
      <C f={K.navy} x={62} y={25} r={6.5} />
      <P f={K.white} d="M26 88 C22 70 30 54 48 54 C66 54 74 70 70 88 Z" />
      <P f={K.navy} d="M26 88 C25 80 31 76 38 79 L39 88 Z M70 88 C71 80 65 76 58 79 L57 88 Z" />
      <g className="a-sway">
        <R f={K.green} x="74" y="26" w="5" h="60" r="2.5" transform="rotate(10 76 56)" />
        <P f={K.green} d="M80 34 C84 26 92 24 95 26 C91 32 86 35 80 34 Z" />
        <R f={K.greenD} x="73" y="52" w="7" h="2" transform="rotate(10 76 56)" />
      </g>
      <P f={K.navy} d="M30 62 C23 66 23 78 31 81 C35 77 38 68 36 61 Z" />
      <P f={K.navy} d="M66 61 C73 66 73 76 65 79 C61 75 59 68 60 61 Z" />
      <C f={K.white} x={48} y={40} r={17} />
      <P f={K.navy} d="M36 42 C35 36 40 33 44 36 C46 40 42 46 38 46 C36 46 36 44 36 42 Z" />
      <P f={K.navy} d="M60 42 C61 36 56 33 52 36 C50 40 54 46 58 46 C60 46 60 44 60 42 Z" />
      <g className="a-blink">
        <C f={K.white} x={40.5} y={40} r={1.8} />
        <C f={K.white} x={55.5} y={40} r={1.8} />
      </g>
      <P f={K.navy} d="M45 47 h6 l-3 3 Z" />
    </>
  ),
  'animal-penguin': (
    <>
      <Shadow />
      <P f={K.navy} d="M48 14 C64 14 72 30 72 52 C72 72 64 86 48 86 C32 86 24 72 24 52 C24 30 32 14 48 14 Z" />
      <P f={K.navy} d="M26 46 C17 54 15 66 19 70 C24 66 28 58 28 48 Z" />
      <g className="a-wave">
        <P f={K.blue} d="M70 46 C79 52 83 61 81 66 C76 64 70 57 68 50 Z" />
      </g>
      <P f={K.white} d="M48 26 C58 26 64 40 64 56 C64 72 58 82 48 82 C38 82 32 72 32 56 C32 40 38 26 48 26 Z" />
      <R f={K.grey} x="32" y="66" w="32" h="17" o={0.55} />
      <g className="a-blink">
        <Eye x={42} y={36} r={2.6} />
        <Eye x={54} y={36} r={2.6} />
      </g>
      <P f={K.mustard} d="M43 42 H53 L48 49 Z" />
      <P f={K.orange} d="M34 88 C34 82 46 82 46 88 Z M50 88 C50 82 62 82 62 88 Z" />
    </>
  ),
  'animal-owl': (
    <>
      <Shadow />
      <P f={K.tan} d="M28 50 C28 32 37 22 48 22 C59 22 68 32 68 50 C68 70 60 84 48 84 C36 84 28 70 28 50 Z" />
      <P f={K.brown} d="M28 48 C20 58 20 74 30 84 C34 72 35 58 33 50 Z M68 48 C76 58 76 74 66 84 C62 72 61 58 63 50 Z" />
      <P f={K.white} d="M48 34 C42 26 30 28 30 40 C30 52 40 58 48 62 C56 58 66 52 66 40 C66 28 54 26 48 34 Z" />
      <g className="a-blink">
        <Eye x={41} y={42} r={3} />
        <Eye x={55} y={42} r={3} />
      </g>
      <P f={K.coral} d="M46 46 H50 L48 52 Z" />
      <C f={K.brown} x={44} y={70} r={1.3} />
      <C f={K.brown} x={52} y={70} r={1.3} />
      <C f={K.brown} x={48} y={76} r={1.3} />
      <P f={K.mustardD} d="M40 84 h6 v4 h-6 Z M50 84 h6 v4 h-6 Z" />
    </>
  ),
  'animal-squirrel': (
    <>
      <Shadow />
      <g className="a-sway">
        <P f={K.orangeD} d="M60 86 C80 84 90 66 85 50 C82 37 73 27 63 29 C56 31 56 40 63 43 C72 46 74 57 70 65 C66 73 60 77 57 82 Z" />
        <P f={K.orange} d="M66 72 C74 66 78 56 76 48 C81 56 80 70 70 78 Z" />
      </g>
      <P f={K.orange} d="M32 88 C28 73 34 59 47 59 C59 59 64 73 62 88 Z" />
      <P f={K.cream} d="M40 88 C39 77 42 69 47 69 C52 69 55 77 54 88 Z" />
      <P f={K.orange} d="M34 33 L33 16 L43 28 Z M51 28 L58 15 L60 33 Z" />
      <C f={K.orange} x={46} y={43} r={15} />
      <E f={K.cream} x={44} y={50} rx={8} ry={5.5} />
      <g className="a-blink">
        <Eye x={39} y={41} r={2.6} />
        <Eye x={52} y={41} r={2.6} />
      </g>
      <C f={K.navy} x={45} y={48.5} r={1.7} />
      <g className="a-bob">
        <P f={K.brownD} d="M42 64 C42 58 53 58 53 64 Z" />
        <P f={K.tan} d="M43.5 64 C43.5 70 47 74 47.5 74 C48 74 51.5 70 51.5 64 Z" />
      </g>
    </>
  ),
  'animal-deer': (
    <>
      <B c={K.tan} w={3.2} d="M38 28 C34 20 30 14 26 8 M32 18 L23 18 M30 13 L34 5 M58 28 C62 20 66 14 70 8 M64 18 L73 18 M66 13 L62 5" />
      <P f={K.brown} d="M36 60 C34 72 30 80 28 90 H68 C66 80 62 72 60 60 Z" />
      <P f={K.cream} d="M42 70 C42 78 44 84 48 90 C52 84 54 78 54 70 Z" />
      <g className="a-ear">
        <P f={K.brown} d="M36 34 C26 30 18 32 16 36 C22 42 30 42 36 40 Z" />
        <P f={K.rose} d="M33 36 C27 34.5 22 35.5 20 37 C24 39.5 29 39.5 33 38.5 Z" />
      </g>
      <P f={K.brown} d="M60 34 C70 30 78 32 80 36 C74 42 66 42 60 40 Z" />
      <P f={K.rose} d="M63 36 C69 34.5 74 35.5 76 37 C72 39.5 67 39.5 63 38.5 Z" />
      <P f={K.brown} d="M34 36 C34 28 40 24 48 24 C56 24 62 28 62 36 C62 46 56 54 54 62 C52 66 44 66 42 62 C40 54 34 46 34 36 Z" />
      <P f={K.tan} d="M42 56 C42 52 54 52 54 56 C54 62 51 65 48 65 C45 65 42 62 42 56 Z" />
      <P f={K.navy} d="M45 57 C45 55 51 55 51 57 C51 59 48 60 48 60 C48 60 45 59 45 57 Z" />
      <g className="a-blink">
        <Eye x={41} y={40} r={2.8} />
        <Eye x={55} y={40} r={2.8} />
      </g>
      <R f={K.shade} x="28" y="82" w="40" h="8" />
    </>
  ),
  'animal-fox': (
    <>
      <Shadow />
      <g className="a-tail">
        <P f={K.coral} d="M62 86 C76 88 86 80 84 67 C82 59 76 57 72 61 C76 67 74 76 64 78 Z" />
        <P f={K.white} d="M80 61 C84 63 86 67 84 71 C82 67 79 64 76 62 C77 61 79 61 80 61 Z" />
      </g>
      <P f={K.coral} d={body} />
      <P f={K.white} d="M42 88 C40 77 44 67 48 65 C52 67 56 77 54 88 Z" />
      <R f={K.navy} x="36" y="82" w="7" h="6" r="2" />
      <R f={K.navy} x="53" y="82" w="7" h="6" r="2" />
      <P f={K.navy} d="M28 30 L26 8 L42 22 Z" />
      <g className="a-ear">
        <P f={K.navy} d="M68 30 L70 8 L54 22 Z" />
      </g>
      <P f={K.coral} d="M26 34 L48 60 L70 34 C70 26 62 20 48 20 C34 20 26 26 26 34 Z" />
      <P f={K.white} d="M28 37 C37 37 44 43 48 48 C52 43 59 37 68 37 L48 60 Z" />
      <g className="a-blink">
        <Eye x={39} y={33} r={2.6} />
        <Eye x={57} y={33} r={2.6} />
      </g>
      <C f={K.navy} x={48} y={57.5} r={2.6} />
    </>
  ),
  'animal-raccoon': (
    <>
      <Shadow />
      <g className="a-tail">
        <P f={K.grey} d="M62 84 C76 86 86 78 84 66 C83 60 78 58 75 62 C78 68 74 76 64 78 Z" />
        <P f={K.navy} d="M68 77 l4 -1 l-2 7 l-4 1 Z M76 74 l4 -3 l1 6 l-4 3 Z M81 67 l3 -4 l2 5 l-3 4 Z" />
      </g>
      <P f={K.grey} d={body} />
      <P f={K.white} d={chest} />
      <R f={K.shade} x="30" y="80" w="36" h="8" />
      <P f={K.grey} d="M32 32 L30 17 L43 26 Z M64 32 L66 17 L53 26 Z" />
      <P f={K.grey} d="M28 42 C28 30 38 24 48 24 C58 24 68 30 68 42 C68 52 58 60 48 60 C38 60 28 52 28 42 Z" />
      <P f={K.white} d="M34 48 C38 44 44 46 48 50 C52 46 58 44 62 48 C60 56 54 60 48 60 C42 60 36 56 34 48 Z" />
      <P f={K.white} d="M37 36 C41 32 46 33 48 36 C50 33 55 32 59 36 C55 38 51 38 48 38 C45 38 41 38 37 36 Z" />
      <P f={K.navy} d="M31 43 C33 37 42 37 46 43 C44 48 35 49 31 43 Z M65 43 C63 37 54 37 50 43 C52 48 61 49 65 43 Z" />
      <g className="a-blink">
        <C f={K.white} x={39} y={42.5} r={1.8} />
        <C f={K.white} x={57} y={42.5} r={1.8} />
      </g>
      <P f={K.navy} d="M45 51 h6 l-3 3 Z" />
    </>
  ),
  'animal-bear': (
    <>
      <Shadow />
      <C f={K.brown} x={32} y={24} r={7} />
      <C f={K.tan} x={32} y={24} r={3.5} />
      <C f={K.brown} x={64} y={24} r={7} />
      <C f={K.tan} x={64} y={24} r={3.5} />
      <P f={K.brown} d="M26 88 C22 68 32 54 48 54 C64 54 74 68 70 88 Z" />
      <P f={K.tan} d="M38 88 C36 74 42 64 48 64 C54 64 60 74 58 88 Z" />
      <P f={K.brownD} d="M30 62 C22 66 22 78 30 80 C34 76 36 68 34 62 Z" />
      <g className="a-wave">
        <P f={K.brownD} d="M64 60 C70 52 76 44 74 38 C70 36 64 44 60 54 Z" />
      </g>
      <C f={K.brown} x={48} y={38} r={17} />
      <E f={K.tan} x={48} y={46} rx={9} ry={7} />
      <P f={K.navy} d="M44 42 C44 40 52 40 52 42 C52 45 48 46 48 46 C48 46 44 45 44 42 Z" />
      <g className="a-blink">
        <Eye x={41} y={34} r={2.6} />
        <Eye x={55} y={34} r={2.6} />
      </g>
      <E f={K.tan} x={35} y={86} rx={6} ry={3} />
      <E f={K.tan} x={61} y={86} rx={6} ry={3} />
    </>
  ),
  'animal-koala': (
    <>
      <R f={K.brown} x="63" y="4" w="7" h="88" r="3.5" />
      <P f={K.green} d="M68 20 C76 14 84 14 88 16 C84 22 76 24 68 20 Z M68 36 C76 32 82 32 86 34 C82 40 74 40 68 36 Z" />
      <C f={K.grey} x={27} y={31} r={12} />
      <C f={K.white} x={27} y={31} r={6} />
      <C f={K.grey} x={67} y={31} r={12} />
      <C f={K.white} x={67} y={31} r={6} />
      <P f={K.grey} d="M28 88 C24 72 32 58 46 58 C60 58 68 72 64 88 Z" />
      <P f={K.white} d="M38 88 C36 78 40 70 46 70 C52 70 56 78 54 88 Z" />
      <P f={K.greyD} d="M56 62 C64 60 72 62 72 68 C68 72 60 70 54 68 Z M56 76 C64 74 72 76 72 82 C68 86 60 84 54 82 Z" />
      <C f={K.grey} x={47} y={40} r={18} />
      <P f={K.navy} d="M43 37 C43 32 51 32 51 37 V45 C51 49 43 49 43 45 Z" />
      <g className="a-blink">
        <Eye x={37} y={38} r={2.3} />
        <Eye x={57} y={38} r={2.3} />
      </g>
    </>
  ),
  'animal-cow': (
    <>
      <P f={K.cream} d="M31 28 C27 24 25 18 27 13 C31 17 35 22 37 26 Z M65 28 C69 24 71 18 69 13 C65 17 61 22 59 26 Z" />
      <P f={K.white} d="M34 68 C30 76 26 82 24 92 H72 C70 82 66 76 62 68 Z" />
      <P f={K.navy} d="M24 92 C26 84 34 82 40 88 L40 92 Z M62 76 C67 74 70 79 69 85 C64 85 61 80 62 76 Z" />
      <g className="a-ear">
        <P f={K.white} d="M33 34 C25 30 17 32 15 36 C21 42 29 42 35 40 Z" />
        <P f={K.rose} d="M30 36 C25 34.5 21 35.5 19.5 37 C23 39.5 27 39.5 31 38.5 Z" />
      </g>
      <P f={K.white} d="M63 34 C71 30 79 32 81 36 C75 42 67 42 61 40 Z" />
      <P f={K.rose} d="M66 36 C71 34.5 75 35.5 76.5 37 C73 39.5 69 39.5 65 38.5 Z" />
      <P f={K.white} d="M32 32 C32 24 40 20 48 20 C56 20 64 24 64 32 V54 H32 Z" />
      <P f={K.navy} d="M52 20.5 C58 20.5 64 25 64 31 C60 35 54 33 52 27 Z" />
      <P f={K.rose} d="M30 54 C30 46 66 46 66 54 C66 64 58 70 48 70 C38 70 30 64 30 54 Z" />
      <E f={K.coral} x={41} y={57} rx={2.2} ry={3} />
      <E f={K.coral} x={55} y={57} rx={2.2} ry={3} />
      <g className="a-blink">
        <Eye x={40} y={38} r={2.6} />
        <Eye x={56} y={38} r={2.6} />
      </g>
      <g className="a-swing">
        <R f={K.coral} x="38" y="70" w="20" h="3.5" r="1.75" />
        <P f={K.mustard} d="M44 74 C44 70 52 70 52 74 L54 81 H42 Z" />
        <C f={K.mustardD} x={48} y={81.5} r={1.6} />
      </g>
    </>
  ),
  'animal-pig': (
    <>
      <Shadow />
      <g className="a-wag">
        <B c={K.rose} w={2.4} d="M74 64 c6 -2 9 4 4 6 c-4 2 -6 -4 0 -6" />
      </g>
      <P f={K.rose} d="M30 30 L22 13 L41 24 Z M66 30 L74 13 L55 24 Z" />
      <P f={K.rose} d="M22 66 C22 50 34 42 48 42 C62 42 74 50 74 66 C74 80 64 86 48 86 C32 86 22 80 22 66 Z" />
      <R f={K.shade} x="22" y="74" w="52" h="12" o={0.7} />
      <R f={K.coral} x="31" y="82" w="7" h="7" r="2" />
      <R f={K.coral} x="58" y="82" w="7" h="7" r="2" />
      <C f={K.rose} x={48} y={40} r={17} />
      <E f={K.coral} x={48} y={46} rx={9} ry={6} />
      <E f={K.navy} x={45} y={46} rx={1.4} ry={2.2} />
      <E f={K.navy} x={51} y={46} rx={1.4} ry={2.2} />
      <g className="a-blink">
        <Eye x={41} y={34} r={2.4} />
        <Eye x={55} y={34} r={2.4} />
      </g>
    </>
  ),
  'animal-sheep': (
    <>
      <Shadow />
      <g className="a-bob">
        <R f={K.navy} x="32" y="72" w="5" h="15" r="2" />
        <R f={K.navy} x="42" y="74" w="5" h="13" r="2" />
        <R f={K.navy} x="54" y="74" w="5" h="13" r="2" />
        <R f={K.navy} x="64" y="72" w="5" h="15" r="2" />
        <P
          f={K.white}
          d="M24 66 C16 64 16 52 24 50 C22 42 32 36 38 40 C42 32 54 32 58 38 C64 34 74 40 72 48 C80 50 80 62 72 64 C74 72 64 78 58 74 C52 80 42 80 38 74 C30 78 22 74 24 66 Z"
        />
        <P f={K.grey} d="M24 66 C30 70 40 72 48 72 C58 72 68 68 72 64 C74 72 64 78 58 74 C52 80 42 80 38 74 C30 78 22 74 24 66 Z" o={0.7} />
        <g className="a-ear">
          <P f={K.greyD} d="M22 40 C16 34 10 36 8 40 C12 44 18 44 22 42 Z" />
        </g>
        <P f={K.greyD} d="M14 48 C14 40 20 36 26 38 C32 40 34 48 32 56 C30 62 22 64 18 60 C14 58 14 52 14 48 Z" />
        <P f={K.white} d="M18 40 C18 34 25 32 30 37 C31 40 26 42 22 42 C20 42 18 42 18 40 Z" />
        <g className="a-blink">
          <C f={K.white} x={21} y={48} r={2.4} />
          <C f={K.navy} x={21.5} y={48.3} r={1.3} />
        </g>
      </g>
    </>
  ),
  'animal-tiger': (
    <>
      <C f={K.orange} x={30} y={26} r={7} />
      <C f={K.navy} x={30} y={26} r={3.4} />
      <C f={K.orange} x={66} y={26} r={7} />
      <C f={K.navy} x={66} y={26} r={3.4} />
      <P f={K.orange} d="M28 70 C24 78 22 84 22 92 H74 C74 84 72 78 68 70 Z" />
      <P f={K.navy} d="M24 80 l9 2 l-9 3 Z M22 88 l10 1 l-10 2 Z M72 80 l-9 2 l9 3 Z M74 88 l-10 1 l10 2 Z" />
      <P f={K.white} d="M40 70 C42 80 46 86 48 92 C50 86 54 80 56 70 Z" />
      <P f={K.orange} d="M24 46 C24 30 34 20 48 20 C62 20 72 30 72 46 C72 60 62 70 48 70 C34 70 24 60 24 46 Z" />
      <P f={K.white} d="M36 54 C36 46 46 46 48 50 C50 46 60 46 60 54 C60 62 54 66 48 66 C42 66 36 62 36 54 Z" />
      <P f={K.navy} d="M45 21 h6 l-3 9 Z M39 23 l4 7 l-6 -2 Z M57 23 l-4 7 l6 -2 Z M24 42 l9 2 l-9 2 Z M25 51 l8 1 l-8 2 Z M72 42 l-9 2 l9 2 Z M71 51 l-8 1 l8 2 Z" />
      <g className="a-blink">
        <Eye x={40} y={40} r={3} />
        <Eye x={56} y={40} r={3} />
      </g>
      <P f={K.rose} d="M45 51 h6 l-3 3.5 Z" />
      <L c={K.navy} w={1} o={0.5} d="M40 56 H31 M40 59 L32 61 M56 56 H65 M56 59 L64 61" />
    </>
  ),
  'animal-elephant': (
    <>
      <Shadow />
      <P f={K.grey} d="M28 60 C22 70 22 82 26 88 H70 C74 82 74 70 68 60 Z" />
      <R f={K.greyD} x="32" y="80" w="8" h="8" r="2" />
      <R f={K.greyD} x="56" y="80" w="8" h="8" r="2" />
      <g className="a-ear">
        <P f={K.grey} d="M32 30 C18 24 6 34 8 48 C10 60 20 64 32 58 Z" />
        <P f={K.rose} d="M30 36 C20 32 13 40 15 48 C17 55 23 57 30 53 Z" />
      </g>
      <P f={K.grey} d="M64 30 C78 24 90 34 88 48 C86 60 76 64 64 58 Z" />
      <P f={K.rose} d="M66 36 C76 32 83 40 81 48 C79 55 73 57 66 53 Z" />
      <P f={K.grey} d="M30 36 C30 24 38 18 48 18 C58 18 66 24 66 36 C66 46 60 52 48 52 C36 52 30 46 30 36 Z" />
      <P f={K.white} d="M38 49 C36 55 38 60 42 60 C42 56 41 53 40 49 Z M58 49 C60 55 58 60 54 60 C54 56 55 53 56 49 Z" />
      <g className="a-swing">
        <P f={K.grey} d="M43 46 C43 58 41 68 45 76 C47 80 53 80 55 76 L51 74 C49 68 51 58 53 46 Z" />
        <P f={K.greyD} d="M43.5 56 h7.5 v2 h-7.5 Z M43.5 63 h7 v2 h-7 Z" o={0.6} />
      </g>
      <g className="a-blink">
        <Eye x={40} y={35} r={2.4} />
        <Eye x={56} y={35} r={2.4} />
      </g>
    </>
  ),
  'animal-giraffe': (
    <>
      <Shadow y={92} x={54} />
      <R f={K.mustard} x="38" y="68" w="5" h="22" r="2" />
      <R f={K.mustardD} x="45" y="68" w="5" h="22" r="2" />
      <R f={K.mustard} x="60" y="68" w="5" h="22" r="2" />
      <R f={K.mustardD} x="67" y="68" w="5" h="22" r="2" />
      <P f={K.navy} d="M38 88 h5 v3 h-5 Z M45 88 h5 v3 h-5 Z M60 88 h5 v3 h-5 Z M67 88 h5 v3 h-5 Z" />
      <g className="a-wag">
        <B c={K.mustardD} w={2} d="M76 58 C82 62 84 68 84 74" />
        <P f={K.brownD} d="M82 72 L86 72 L84 80 Z" />
      </g>
      <P f={K.mustard} d="M32 58 C32 52 38 50 46 50 H66 C72 50 76 54 76 60 V66 C76 70 72 72 66 72 H40 C34 72 32 68 32 62 Z" />
      <P f={K.brown} d="M44 55 h7 v6 h-7 Z M56 53 h7 v6 h-7 Z M66 59 h6 v6 h-6 Z M50 63 h6 v6 h-6 Z" />
      <g className="a-sway">
        <P f={K.mustard} d="M38 54 L28 18 L38 16 L48 52 Z" />
        <P f={K.brown} d="M33 37 h4 v4 h-4 Z M30 27 h4 v4 h-4 Z M38 45 h4 v4 h-4 Z" />
        <B c={K.brownD} w={2} d="M32 10 V5 M37 10 V5" />
        <C f={K.brownD} x={32} y={4} r={2} />
        <C f={K.brownD} x={37} y={4} r={2} />
        <P f={K.mustard} d="M40 12 L47 8 L45 15 Z" />
        <P f={K.mustard} d="M18 18 C18 12 26 8 34 10 C40 12 42 16 40 20 C36 24 26 24 20 22 C18 21 18 20 18 18 Z" />
        <P f={K.tan} d="M18 18 C18 15 21 13 24 14 V22 C21 22 18 21 18 18 Z" />
        <g className="a-blink">
          <Eye x={30} y={15} r={2} />
        </g>
      </g>
    </>
  ),
  'animal-frog': (
    <>
      <E f={K.greenD} x={48} y={88} rx={40} ry={5} />
      <C f={K.green} x={34} y={32} r={9} />
      <C f={K.green} x={62} y={32} r={9} />
      <P f={K.green} d="M18 74 C18 56 32 44 48 44 C64 44 78 56 78 74 C78 82 66 86 48 86 C30 86 18 82 18 74 Z" />
      <C f={K.white} x={34} y={32} r={5.5} />
      <C f={K.white} x={62} y={32} r={5.5} />
      <g className="a-blink">
        <Eye x={34.5} y={32.5} r={3} />
        <Eye x={61.5} y={32.5} r={3} />
      </g>
      <g className="a-pulse">
        <P f={K.lime} d="M32 76 C32 66 40 60 48 60 C56 60 64 66 64 76 C64 82 56 86 48 86 C40 86 32 82 32 76 Z" />
      </g>
      <P f={K.greenD} d="M30 52 C38 58 58 58 66 52 C58 62 38 62 30 52 Z" />
      <E f={K.rose} x={27} y={52} rx={4} ry={2.5} />
      <E f={K.rose} x={69} y={52} rx={4} ry={2.5} />
      <P f={K.greenD} d="M12 87 C14 80 22 80 26 87 Z M70 87 C74 80 82 80 84 87 Z" />
    </>
  ),
  'animal-turtle': (
    <>
      <Shadow />
      <g className="a-nudge">
        <P f={K.lime} d="M70 62 C74 54 86 54 88 62 C88 68 80 70 72 68 Z" />
        <Eye x={81} y={60} r={1.9} />
      </g>
      <P f={K.lime} d="M28 66 C26 74 30 82 36 82 C38 77 38 70 38 66 Z M58 66 C58 72 60 80 66 80 C68 75 68 70 66 66 Z" />
      <P f={K.lime} d="M18 66 L9 70 L18 72 Z" />
      <P f={K.green} d="M16 68 C16 46 30 34 46 34 C62 34 76 46 76 68 Z" />
      <P f={K.greenD} d="M38 48 L46 42 L54 48 L52 58 H40 Z M24 58 L32 50 L36 60 L32 66 H22 Z M68 58 L60 50 L56 60 L60 66 H70 Z" />
      <R f={K.mustardD} x="13" y="66" w="66" h="5" r="2.5" />
    </>
  ),
  'animal-whale': (
    <>
      <g className="a-bob">
        <P
          f={K.blue}
          d="M14 56 C14 40 30 30 50 32 C66 34 76 42 80 50 L90 40 C92 48 90 56 84 60 L90 68 C84 70 78 66 74 62 C66 72 52 76 38 74 C24 72 14 66 14 56 Z"
        />
        <P f={K.skyL} d="M16 60 C24 68 42 72 58 68 C52 74 40 76 30 72 C24 70 18 66 16 60 Z" />
        <P f={K.navy} d="M40 62 C44 70 50 74 54 72 C52 66 48 62 44 60 Z" />
        <g className="a-blink">
          <Eye x={28} y={51} r={2.4} />
        </g>
      </g>
      <g className="a-steam">
        <P f={K.sky} d="M34 30 C30 22 24 18 20 18 C26 20 30 24 32 30 Z M38 30 C42 22 48 18 52 18 C46 20 42 24 40 30 Z M35 30 V16 h2 V30 Z" />
      </g>
      <P f={K.sky} d="M6 84 H90 V88 H6 Z" o={0.5} />
    </>
  ),
  'animal-dolphin': (
    <>
      <g className="a-hop">
        <P f={K.greyD} d="M50 31 C50 24 54 18 60 16 C58 22 58 26 61 31 Z" />
        <P f={K.greyD} d="M18 66 L6 62 L12 72 L10 82 L22 74 Z" />
        <P f={K.greyD} d="M18 66 C22 44 40 30 60 30 C70 30 78 34 84 40 L91 42 C87 45 83 45 80 45 C78 53 70 58 60 58 C48 58 36 62 26 72 Z" />
        <P f={K.skyL} d="M80 45 C76 51 68 55 60 55 C50 55 40 58 30 66 C38 62 48 60 58 60 C68 60 76 55 80 45 Z" />
        <P f={K.navy} d="M56 56 C56 62 52 66 48 68 C48 62 50 58 52 56 Z" o={0.7} />
        <g className="a-blink">
          <Eye x={73} y={39} r={2.2} />
        </g>
      </g>
      <P f={K.sky} d="M6 86 H90 V90 H6 Z" o={0.5} />
      <g className="a-float">
        <C f={K.sky} x={40} y={80} r={2} />
        <C f={K.sky} x={50} y={76} r={1.5} />
      </g>
    </>
  ),
  'animal-crocodile': (
    <>
      <Shadow y={84} rx={40} />
      <P f={K.greenD} d="M28 68 L24 82 H32 L34 70 Z M50 70 L48 82 H56 L56 70 Z" />
      <P f={K.green} d="M6 64 C16 62 26 56 40 54 C50 52 60 52 66 54 L88 56 C92 57 92 62 88 63 L66 64 C62 68 56 70 48 70 H36 C24 70 14 68 6 64 Z" />
      <P f={K.lime} d="M30 68 C40 66 54 66 62 64 C56 69 46 70 36 70 C33 70 31 69 30 68 Z" />
      <P f={K.greenD} d="M16 58 l3 -4 l3 4 Z M24 55 l3 -4 l3 4 Z M32 53 l3 -4 l3 4 Z M40 52 l3 -4 l3 4 Z" />
      <P f={K.green} d="M59 55 C59 48 68 48 68 55 Z" />
      <g className="a-blink">
        <Eye x={63.5} y={52.5} r={2} />
      </g>
      <P f={K.white} d="M70 63 l2 -3 l2 3 Z M75 63 l2 -3 l2 3 Z M80 63 l2 -3 l2 3 Z" />
      <C f={K.navy} x={87} y={57.5} r={1} />
    </>
  ),
};
