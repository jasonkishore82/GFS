import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// A pointed burst (a "pop") around (x, y) with n points between radii r1 and r2.
const burst = (x, y, r1, r2, n) => {
  let d = '';
  for (let i = 0; i < n * 2; i += 1) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 ? r2 : r1;
    d += `${i ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)} `;
  }
  return `${d}Z`;
};

const star = (x, y, r) => burst(x, y, r, r * 0.45, 5);

export default {
  'to-begin': (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.coral} x="6" y="62" w="84" h="24" r="4" />
      <R f={K.white} x="6" y="73" w="84" h="2" o={0.6} />
      <R f={K.white} x="30" y="62" w="8" h="24" />
      <R f={K.navy} x="30" y="62" w="4" h="6" />
      <R f={K.navy} x="34" y="68" w="4" h="6" />
      <R f={K.navy} x="30" y="74" w="4" h="6" />
      <R f={K.navy} x="34" y="80" w="4" h="6" />
      <B c={K.white} w={3.5} d="M46 68 H70" />
      <P f={K.white} d="M68 63 L77 68 L68 73 Z" />
      <B c={K.navy} w={4} d="M22 86 V10" />
      <g className="a-flag">
        <P f={K.green} d="M24 10 H66 L59 24 L66 38 H24 Z" />
        <P f={K.greenD} d="M24 31 H62.5 L66 38 H24 Z" />
        <P f={K.white} d="M42 14 H47 V31 H51 V35 H37 V31 H42 V20 L37 22 V18 Z" />
      </g>
    </>
  ),
  'to-start': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.navy} x="12" y="26" w="62" h="60" r="12" />
      <R f={K.blue} x="12" y="78" w="62" h="8" r="4" o={0.5} />
      <C f={K.greenD} x={43} y={57} r={23} />
      <C f={K.green} x={43} y={55} r={21} />
      <P f={K.white} d="M36 43 L55 55 L36 67 Z" />
      <P f={K.white} o={0.35} d="M27 50 C28 42 34 37 41 36 C36 39 32 44 31 51 Z" />
      <g className="a-poke">
        <g transform="translate(-6 6) rotate(-45 80 22)">
          <R f={K.mustard} x="88" y="11" w="18" h="22" r="3" />
          <R f={K.skin} x="56" y="16" w="22" h="7" r="3.5" />
          <R f={K.skin} x="72" y="14" w="19" h="19" r="6" />
          <B c={K.skinD} w={1.6} d="M74 24 H82 M74 29 H82" />
          <R f={K.skinD} x="66" y="27" w="12" h="5" r="2.5" />
        </g>
      </g>
    </>
  ),
  'to-seem': (
    <>
      <C f={K.mustard} x={76} y={18} r={9} />
      <P f={K.mustard} d="M4 70 C18 60 32 60 46 66 C60 58 78 58 92 64 V86 H4 Z" />
      <P f={K.tan} d="M4 76 C22 68 40 70 56 76 C70 70 82 70 92 74 V88 H4 Z" />
      <g className="a-twinkle">
        <g opacity={0.4}>
          <E f={K.sky} x={42} y={56} rx={18} ry={4} />
          <B c={K.brown} w={3.5} d="M40 55 C40 46 42 38 46 32" />
          <P f={K.green} d="M46 32 C40 26 32 26 26 32 C34 30 40 31 46 34 Z M46 32 C52 24 60 24 66 30 C58 29 52 30 46 34 Z M46 32 C44 24 46 18 50 14 C50 20 50 26 47 33 Z M46 32 C38 34 32 40 30 46 C36 40 42 36 47 34 Z M46 32 C54 34 60 40 62 46 C56 40 50 36 46 34 Z" />
        </g>
        <B c={K.white} w={2.5} d="M24 40 C28 37 32 43 36 40 C40 37 44 43 48 40 C52 37 56 43 60 40 C64 37 68 43 72 40 M28 50 C32 47 36 53 40 50 C44 47 48 53 52 50 C56 47 60 53 64 50" />
      </g>
      <B c={K.blue} w={4} d="M10 24 C10 16 22 16 22 24 C22 29 16 29 16 34" />
      <C f={K.blue} x={16} y={40} r={2.4} />
    </>
  ),
  'to-turn': (
    <>
      <Shadow y={88} rx={16} />
      <g className="a-sway">
        <R f={K.greyD} x="45" y="44" w="6" h="44" r="2" />
        <P f={K.mustard} d="M48 6 L84 42 L48 78 L12 42 Z" />
        <P f={K.mustardD} d="M48 78 L84 42 L78 42 L48 72 Z" />
        <B c={K.navy} w={7} d="M38 60 V46 C38 38 44 34 52 34" />
        <P f={K.navy} d="M50 24 L64 34 L50 44 Z" />
      </g>
    </>
  ),
  'to-show': (
    <>
      <Shadow y={88} rx={38} />
      <Bust x={22} y={56} s={0.62} hair={K.brown} shirt={K.coral} style="long" />
      <R f={K.brownD} x="44" y="12" w="46" h="38" r="3" />
      <R f={K.white} x="48" y="16" w="38" h="30" />
      <P f={K.green} d="M48 46 L61 28 L70 39 L75 33 L86 46 Z" />
      <P f={K.greenD} d="M61 28 L66 34 L58 46 H48 Z" o={0.5} />
      <C f={K.mustard} x={78} y={24} r={4} />
      <B c={K.coral} w={7} d="M34 76 L46 58" />
      <C f={K.skin} x={48} y={52} r={4.5} />
      <g className="a-twinkle">
        <P f={K.mustard} d={star(92, 60, 5)} />
        <P f={K.mustard} d={star(40, 8, 4)} />
      </g>
    </>
  ),
  'to-move': (
    <>
      <Shadow x={52} y={88} rx={40} />
      <g opacity={0.25}>
        <R f={K.tan} x="6" y="52" w="28" h="34" r="2" />
      </g>
      <B c={K.mustardD} w={4} d="M20 44 C26 26 52 24 62 38" />
      <P f={K.mustardD} d="M56 38 L66 44 L67 33 Z" />
      <g className="a-nudge">
        <R f={K.sky} x="36" y="58" w="10" h="3" r="1.5" />
        <R f={K.sky} x="38" y="68" w="8" h="3" r="1.5" />
        <R f={K.sky} x="36" y="78" w="10" h="3" r="1.5" />
        <R f={K.tan} x="50" y="50" w="38" h="36" r="2" />
        <R f={K.brown} x="50" y="50" w="38" h="8" r="2" />
        <R f={K.cream} x="65" y="50" w="8" h="16" />
        <R f={K.brown} x="76" y="50" w="12" h="36" o={0.25} />
      </g>
    </>
  ),
  'to-believe': (
    <>
      <C f={K.mustard} x={48} y={46} r={34} o={0.22} />
      <g className="a-rays">
        <P f={K.mustard} d={star(48, 13, 9)} />
        <B c={K.mustardD} w={2.5} d="M32 8 L36 11 M64 8 L60 11 M28 20 H33 M68 20 H63" />
      </g>
      <P f={K.skin} d="M48 26 C44 26 42 30 41 36 L39 54 C35 56 33 60 35 64 L31 76 L45 80 L48 76 Z" />
      <P f={K.skinD} d="M48 26 C52 26 54 30 55 36 L57 54 C61 56 63 60 61 64 L65 76 L51 80 L48 76 Z" />
      <B c={K.skinD} w={1.4} d="M44 30 V44 M40 56 C43 57 43 61 41 63" />
      <B c={K.skin} w={1.4} d="M52 30 V44 M56 56 C53 57 53 61 55 63" />
      <P f={K.purple} d="M22 70 L36 74 L32 90 H16 Z" />
      <P f={K.purple} d="M74 70 L60 74 L64 90 H80 Z" />
    </>
  ),
  'to-bring': (
    <>
      <Shadow x={48} y={88} rx={42} />
      <R f={K.brownD} x="4" y="20" w="30" h="68" r="3" />
      <R f={K.brown} x="8" y="24" w="22" h="64" r="2" />
      <R f={K.brownD} x="11" y="30" w="16" h="20" r="2" o={0.4} />
      <C f={K.mustard} x={25} y={58} r={2.5} />
      <B c={K.mustardD} w={4} d="M54 10 H44" />
      <P f={K.mustardD} d="M46 4 L37 10 L46 16 Z" />
      <g className="a-bob">
        <B c={K.navy} w={6} d="M60 70 L55 86 M70 70 L76 86" />
        <R f={K.sage} x="54" y="38" w="24" h="34" r="10" />
        <C f={K.skin} x={66} y={26} r={11} />
        <P f={K.navy} d="M55 25 C55 12 77 12 77 25 C73 20 59 20 55 25 Z" />
        <C f={K.navy} x={60} y={27} r={1.4} />
        <C f={K.navy} x={67} y={27} r={1.4} />
        <L c={K.navy} w={1.2} d="M60 31 Q63 33 66 31" />
        <R f={K.red} x="36" y="44" w="24" h="22" r="2" />
        <R f={K.redD} x="36" y="58" w="24" h="8" r="2" o={0.5} />
        <R f={K.mustard} x="46" y="44" w="4" h="22" />
        <R f={K.mustard} x="36" y="53" w="24" h="4" />
        <C f={K.mustard} x={44} y={41} r={4} />
        <C f={K.mustard} x={52} y={41} r={4} />
        <B c={K.skin} w={5} d="M58 46 L50 56 M74 48 L60 58" />
      </g>
    </>
  ),
  'to-happen': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.white} x="14" y="34" w="56" h="52" r="5" />
      <R f={K.red} x="14" y="34" w="56" h="14" r="5" />
      <R f={K.red} x="14" y="42" w="56" h="6" />
      <R f={K.navy} x="24" y="28" w="4" h="12" r="2" />
      <R f={K.navy} x="56" y="28" w="4" h="12" r="2" />
      <R f={K.grey} x="20" y="54" w="9" h="8" r="1.5" />
      <R f={K.grey} x="32" y="54" w="9" h="8" r="1.5" />
      <R f={K.grey} x="44" y="54" w="9" h="8" r="1.5" />
      <R f={K.grey} x="56" y="54" w="9" h="8" r="1.5" />
      <R f={K.grey} x="20" y="66" w="9" h="8" r="1.5" />
      <R f={K.coral} x="32" y="66" w="9" h="8" r="1.5" />
      <R f={K.grey} x="44" y="66" w="9" h="8" r="1.5" />
      <R f={K.grey} x="20" y="76" w="9" h="6" r="1.5" />
      <g className="a-pulse">
        <P f={K.mustard} d={burst(72, 30, 22, 13, 10)} />
        <C f={K.orange} x={72} y={30} r={11} />
        <R f={K.white} x="69.5" y="21" w="5" h="12" r="2.5" />
        <C f={K.white} x={72} y={38} r={2.6} />
      </g>
      <g className="a-twinkle">
        <P f={K.purple} d={star(88, 60, 4.5)} />
        <P f={K.purple} d={star(44, 14, 4)} />
      </g>
    </>
  ),
  'to-sit': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.brown} x="24" y="30" w="7" h="38" r="2" />
      <R f={K.brown} x="24" y="60" w="38" h="7" r="2" />
      <R f={K.brownD} x="26" y="67" w="5" h="21" />
      <R f={K.brownD} x="55" y="67" w="5" h="21" />
      <B c={K.navy} w={8} d="M38 58 H58 L60 82" />
      <R f={K.navy} x="56" y="80" w="12" h="6" r="2" />
      <R f={K.mustard} x="32" y="36" w="15" h="26" r="7" />
      <B c={K.skin} w={5} d="M42 44 L52 54" />
      <C f={K.skin} x={41} y={24} r={10} />
      <P f={K.brownD} d="M31 24 C31 12 51 12 51 22 C46 18 38 18 36 26 Z" />
      <g className="a-blink">
        <C f={K.navy} x={47} y={24} r={1.4} />
      </g>
      <L c={K.navy} w={1.2} d="M45 29 Q48 30 50 28" />
    </>
  ),
  'to-stand': (
    <>
      <Shadow x={46} y={88} rx={38} />
      <R f={K.brown} x="10" y="36" w="7" h="32" r="2" />
      <R f={K.brown} x="10" y="60" w="30" h="7" r="2" />
      <R f={K.brownD} x="12" y="67" w="5" h="21" />
      <R f={K.brownD} x="33" y="67" w="5" h="21" />
      <B c={K.navy} w={6} d="M56 70 V86 M66 70 V86" />
      <R f={K.coral} x="49" y="36" w="24" h="36" r="10" />
      <B c={K.skin} w={5} d="M51 44 L49 64 M71 44 L73 64" />
      <C f={K.skin} x={61} y={24} r={11} />
      <P f={K.navy} d="M50 23 C50 10 72 10 72 23 C68 18 54 18 50 23 Z" />
      <C f={K.navy} x={57} y={25} r={1.4} />
      <C f={K.navy} x={65} y={25} r={1.4} />
      <L c={K.navy} w={1.2} d="M58 29 Q61 31 64 29" />
      <g className="a-bob">
        <B c={K.mustardD} w={4} d="M86 52 V30" />
        <P f={K.mustardD} d="M80 32 L86 22 L92 32 Z" />
      </g>
    </>
  ),
  'to-lose': (
    <>
      <Shadow y={90} rx={18} />
      <P f={K.blue} d="M18 8 H78 V44 C78 56 62 62 48 66 C34 62 18 56 18 44 Z" />
      <R f={K.navy} x="18" y="8" w="60" h="8" o={0.35} />
      <B c={K.sky} w={1.2} d="M24 20 V43 C24 52 36 57 48 60 C60 57 72 52 72 43 V20" />
      <C f={K.mustard} x={23} y={20} r={2.2} />
      <C f={K.mustard} x={73} y={20} r={2.2} />
      <P f={K.navy} d="M37 54 L42 49 L46 53 L51 48 L59 53 L56 60 L48 63 L40 60 Z" />
      <g className="a-fall">
        <path fill={K.mustard} fillRule="evenodd" d="M42 72 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 Z M45.5 72 a2.5 2.5 0 1 0 5 0 a2.5 2.5 0 1 0 -5 0 Z" />
        <R f={K.mustard} x="46.5" y="77" w="3.5" h="11" />
        <R f={K.mustard} x="50" y="82" w="4" h="2.5" />
        <R f={K.mustard} x="50" y="85.5" w="3" h="2.5" />
      </g>
      <B c={K.coral} w={4} d="M68 72 C68 65 79 65 79 72 C79 76 74 76 74 81" />
      <C f={K.coral} x={74} y={86} r={2.3} />
    </>
  ),
  'to-talk': (
    <>
      <Shadow y={90} rx={42} />
      <R f={K.sky} x="4" y="8" w="44" h="26" r="9" />
      <P f={K.sky} d="M14 32 L12 46 L26 32 Z" />
      <R f={K.white} x="12" y="16" w="26" h="3.5" r="1.75" />
      <R f={K.white} x="12" y="24" w="18" h="3.5" r="1.75" />
      <g className="a-bob">
        <R f={K.coral} x="44" y="20" w="48" h="26" r="9" />
        <P f={K.coral} d="M70 44 L82 54 L80 44 Z" />
        <R f={K.white} x="54" y="28" w="28" h="3.5" r="1.75" />
        <R f={K.white} x="54" y="36" w="18" h="3.5" r="1.75" />
      </g>
      <Bust x={22} y={64} s={0.52} hair={K.navy} shirt={K.mustard} style="short" />
      <Bust x={76} y={66} s={0.52} hair={K.brownD} shirt={K.purple} style="long" skin={K.tan} />
    </>
  ),
  'to-hear': (
    <>
      <Shadow x={24} y={88} rx={18} />
      <C f={K.mustardD} x={22} y={32} r={3.5} />
      <P f={K.mustard} d="M8 58 C8 42 14 34 22 34 C30 34 36 42 36 58 L40 64 H4 Z" />
      <P f={K.mustardD} d="M28 36 C33 40 36 48 36 58 L40 64 H32 L30 58 C30 48 30 42 28 36 Z" o={0.6} />
      <C f={K.mustardD} x={22} y={68} r={4.5} />
      <g className="a-twinkle">
        <B c={K.sky} w={3.5} d="M42 42 C46 46 46 54 42 58" />
        <B c={K.blue} w={3.5} d="M47 34 C54 41 54 59 47 66" />
      </g>
      <P f={K.skin} d="M56 30 C56 14 86 12 88 34 C90 50 78 56 74 66 C70 76 56 80 53 70 C51 63 56 58 56 52 Z" />
      <P f={K.skinD} d="M64 34 C64 24 80 24 80 36 C80 45 72 48 70 54 C68 59 62 59 62 54 C62 48 70 45 70 38 C70 34 66 33 64 34 Z" />
      <E f={K.skinD} x={62} y={44} rx={3} ry={4} />
    </>
  ),
};

export const badges = {};
