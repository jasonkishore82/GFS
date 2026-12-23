import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';

const thumb =
  'M30 48 H40 L48 30 C50 24 54 20 58 22 C62 24 61 30 59 36 L56 46 H72 C77 46 80 50 79 55 L75 76 C74 80 71 82 67 82 H30 Z';

export default {
  green: (
    <g className="a-sway">
      <R f={K.greenD} x="46" y="62" w="4" h="26" r="2" />
      <P f={K.green} d="M48 10 C70 22 76 46 62 62 C56 68 40 68 34 62 C20 46 26 22 48 10 Z" />
      <P f={K.greenD} d="M48 10 C70 22 76 46 62 62 C58 66 52 67 48 67 Z" o={0.45} />
      <L c={K.white} w={1.6} o={0.8} d="M48 22 V66 M48 36 L40 30 M48 46 L58 38 M48 54 L40 48" />
    </g>
  ),
  apple: (
    <>
      <Shadow y={86} rx={24} />
      <P f={K.red} d="M48 30 C40 22 20 24 20 46 C20 66 34 84 44 84 C46 84 47 83 48 83 C49 83 50 84 52 84 C62 84 76 66 76 46 C76 24 56 22 48 30 Z" />
      <P f={K.redD} d="M48 30 C56 22 76 24 76 46 C76 66 62 84 52 84 C50 84 49 83 48 83 Z" o={0.35} />
      <R f={K.brownD} x="46" y="16" w="4" h="16" r="2" />
      <g className="a-flutter">
        <P f={K.green} d="M50 22 C52 14 60 10 68 12 C66 20 58 24 50 22 Z" />
      </g>
      <E f={K.white} x={30} y={42} rx={3} ry={6} o={0.6} />
    </>
  ),
  head: (
    <>
      <C f={K.skin} x={44} y={50} r={26} />
      <C f={K.skin} x={18} y={52} r={5} />
      <C f={K.skin} x={70} y={52} r={5} />
      <P f={K.brownD} d="M18 46 C18 26 30 20 44 20 C58 20 70 26 70 46 C62 34 54 32 44 32 C34 32 26 34 18 46 Z" />
      <g className="a-blink">
        <C f={K.navy} x={35} y={52} r={2.4} />
        <C f={K.navy} x={53} y={52} r={2.4} />
      </g>
      <P f={K.coral} d="M38 62 H50 C50 68 38 68 38 62 Z" />
      <g className="a-poke">
        <P f={K.mustard} d="M90 12 L74 24 L80 26 L76 34 L80 36 L84 28 L90 30 Z" />
      </g>
    </>
  ),
  'to-come': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.brownD} x="44" y="14" w="40" h="74" r="3" />
      <R f={K.skyL} x="49" y="19" w="30" h="69" />
      <P f={K.brown} d="M84 14 L92 20 V84 L84 88 Z" />
      <g className="a-arrive">
        <P f={K.green} d="M8 44 H32 V34 L50 52 L32 70 V60 H8 Z" />
      </g>
    </>
  ),
  good: (
    <g className="a-pulse">
      <C f={K.sage} x={50} y={50} r={36} o={0.5} />
      <P f={K.skin} d={thumb} />
      <R f={K.green} x="18" y="46" w="14" h="38" r="2" />
      <P f={K.skinD} d="M56 58 H76 V61 H56 Z M56 68 H74 V71 H56 Z" o={0.7} />
    </g>
  ),
  bad: (
    <g className="a-shake">
      <C f={K.coral} x={50} y={50} r={36} o={0.4} />
      <g transform="matrix(1 0 0 -1 0 104)">
        <P f={K.skin} d={thumb} />
        <R f={K.red} x="18" y="46" w="14" h="38" r="2" />
        <P f={K.skinD} d="M56 58 H76 V61 H56 Z M56 68 H74 V71 H56 Z" o={0.7} />
      </g>
    </g>
  ),
  yellow: (
    <>
      <R f={K.sky} x="6" y="76" w="84" h="12" r="6" o={0.6} />
      <g className="a-bob">
        <P f={K.mustard} d="M24 64 C18 58 17 50 20 45 C25 50 32 51 40 50 C38 44 38 36 44 30 C50 24 62 25 66 33 C69 39 67 45 63 48 C72 47 78 50 80 56 C82 66 74 78 58 78 H38 C29 78 24 71 24 64 Z" />
        <P f={K.mustardD} d="M24 64 H80 C79 72 72 78 58 78 H38 C29 78 25 72 24 64 Z" o={0.5} />
        <P f={K.orange} d="M66 36 L78 38 L67 44 Z" />
        <Eye x={57} y={35} r={2.4} />
        <P f={K.mustardD} d="M40 58 C46 66 56 66 62 58 C56 62 46 62 40 58 Z" />
      </g>
    </>
  ),
  milk: (
    <>
      <Shadow y={88} rx={20} />
      <g className="a-hop">
        <R f={K.white} x="30" y="36" w="34" h="50" />
        <P f={K.skyL} d="M30 36 L36 22 H58 L64 36 Z" />
        <R f={K.white} x="36" y="16" w="22" h="6" />
        <R f={K.sky} x="30" y="52" w="34" h="18" />
        <P f={K.blue} d="M47 56 C44 60 43 62 43 64 C43 66 45 67.5 47 67.5 C49 67.5 51 66 51 64 C51 62 50 60 47 56 Z" />
        <R f={K.shade} x="52" y="36" w="12" h="50" />
      </g>
    </>
  ),
  eye: (
    <>
      <P f={K.white} d="M12 50 C24 32 72 32 84 50 C72 68 24 68 12 50 Z" />
      <P f={K.grey} d="M12 50 C24 32 72 32 84 50 C70 40 26 40 12 50 Z" o={0.6} />
      <g className="a-blink">
        <C f={K.sky} x={48} y={50} r={13} />
        <C f={K.navy} x={48} y={50} r={6} />
        <C f={K.white} x={51} y={46.5} r={2.2} />
      </g>
      <B c={K.navy} w={2.4} d="M24 36 l-4 -6 M36 31 l-2 -7 M48 29 v-7 M60 31 l2 -7 M72 36 l4 -6" />
    </>
  ),
  'to-see': (
    <>
      <g className="a-bob">
        <P f={K.navy} d="M22 52 L28 32 H40 L42 50 Z M74 52 L68 32 H56 L54 50 Z" />
        <R f={K.greyD} x="40" y="46" w="16" h="12" r="3" />
        <C f={K.navy} x={31} y={62} r={15} />
        <C f={K.navy} x={65} y={62} r={15} />
        <C f={K.sky} x={31} y={62} r={10} />
        <C f={K.sky} x={65} y={62} r={10} />
        <P f={K.white} d="M25 58 a7 7 0 0 1 8 -5 v3 a4 4 0 0 0 -5 3 Z M59 58 a7 7 0 0 1 8 -5 v3 a4 4 0 0 0 -5 3 Z" o={0.8} />
      </g>
      <g className="a-twinkle">
        <R f={K.mustard} x="46" y="10" w="4" h="10" r="2" />
        <R f={K.mustard} x="24" y="14" w="4" h="9" r="2" transform="rotate(-25 26 18)" />
        <R f={K.mustard} x="68" y="14" w="4" h="9" r="2" transform="rotate(25 70 18)" />
      </g>
    </>
  ),
  white: (
    <>
      <Shadow y={86} rx={22} />
      <C f={K.white} x={48} y={66} r={18} />
      <C f={K.skyL} x={48} y={66} r={18} o={0.4} />
      <C f={K.white} x={48} y={36} r={13} />
      <R f={K.coral} x="35" y="46" w="26" h="6" r="3" />
      <R f={K.coral} x="52" y="48" w="6" h="14" r="2" />
      <Eye x={43.5} y={33} r={1.8} />
      <Eye x={52.5} y={33} r={1.8} />
      <P f={K.orange} d="M48 37 L62 40 L48 42 Z" />
      <C f={K.navy} x={48} y={60} r={1.8} />
      <C f={K.navy} x={48} y={68} r={1.8} />
      <B c={K.brownD} w={2.4} d="M32 60 L20 50 M64 60 L76 50" />
      <g className="a-twinkle">
        <P f={K.sky} d="M18 18 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
      </g>
    </>
  ),
  black: (
    <>
      <Shadow y={80} rx={34} />
      <g className="a-hop">
        <R f={K.navy} x="30" y="20" w="36" h="46" r="3" />
        <R f={K.coral} x="30" y="52" w="36" h="8" />
        <E f={K.navy} x={48} y={68} rx={32} ry={6} />
        <R f={K.white} x="34" y="24" w="4" h="24" r="2" o={0.25} />
      </g>
    </>
  ),
  coffee: (
    <>
      <E f={K.white} x={46} y={82} rx={30} ry={5} />
      <E f={K.grey} x={46} y={83} rx={30} ry={3} o={0.6} />
      <P f={K.coral} d="M24 42 H68 V62 C68 72 60 80 48 80 H44 C32 80 24 72 24 62 Z" />
      <P f={K.red} d="M54 42 H68 V62 C68 72 60 80 48 80 H46 C56 76 54 60 54 42 Z" o={0.5} />
      <P f={K.coral} fillRule="evenodd" d="M66 48 C78 46 82 62 68 66 V61 C75 59 74 52 66 53 Z" />
      <E f={K.brownD} x={46} y={42} rx={22} ry={4} />
      <g className="a-steam">
        <R f={K.grey} x="36" y="20" w="3" h="12" r="1.5" />
      </g>
      <g className="a-steam" style={{ animationDelay: '-1.1s' }}>
        <R f={K.grey} x="46" y="16" w="3" h="14" r="1.5" />
      </g>
      <g className="a-steam" style={{ animationDelay: '-2.2s' }}>
        <R f={K.grey} x="56" y="20" w="3" h="12" r="1.5" />
      </g>
    </>
  ),
  'to-speak': (
    <>
      <P f={K.sky} d="M48 14 H82 C86 14 88 16 88 20 V40 C88 44 86 46 82 46 H62 L52 54 L54 46 H48 C44 46 42 44 42 40 V20 C42 16 44 14 48 14 Z" />
      <C className="a-twinkle" f={K.white} x={55} y={30} r={3} />
      <C className="a-twinkle" style={{ animationDelay: '0.4s' }} f={K.white} x={65} y={30} r={3} />
      <C className="a-twinkle" style={{ animationDelay: '0.8s' }} f={K.white} x={75} y={30} r={3} />
      <Bust x={26} y={58} s={0.7} shirt={K.mustard} hair={K.navy} style="short" />
    </>
  ),
  new: (
    <>
      <Shadow y={82} rx={36} />
      <P f={K.sky} d="M16 70 V50 C24 50 28 54 34 54 C40 54 42 48 46 46 H52 C58 56 70 58 78 62 C82 64 82 67 82 70 Z" />
      <P f={K.blue} d="M16 50 C24 50 28 54 34 54 C40 54 42 48 46 46 H52 L42 60 H16 Z" o={0.4} />
      <R f={K.white} x="12" y="70" w="72" h="8" r="4" />
      <R f={K.grey} x="12" y="74" w="72" h="4" r="2" />
      <B c={K.white} w={2} d="M44 52 l6 -2 M47 57 l6 -2 M50 62 l6 -2" />
      <P className="a-twinkle" f={K.mustard} d="M68 14 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5 l7 -2.5 Z" />
      <P className="a-twinkle" style={{ animationDelay: '0.9s' }} f={K.mustard} d="M84 36 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
      <P className="a-twinkle" style={{ animationDelay: '1.8s' }} f={K.mustard} d="M24 24 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
    </>
  ),
  cheese: (
    <g className="a-bob">
      <E f={K.shadow} x={48} y={82} rx={36} ry={4} />
      <P f={K.mustardD} d="M14 56 L62 28 C72 32 80 42 82 56 Z" />
      <R f={K.mustard} x="14" y="56" w="68" h="24" />
      <C f={K.mustardD} x={30} y={68} r={4.5} />
      <C f={K.mustardD} x={56} y={65} r={3.2} />
      <C f={K.mustardD} x={70} y={73} r={2.6} />
      <E f={K.mustard} x={56} y={46} rx={4} ry={2.4} />
    </g>
  ),
  ear: (
    <>
      <P f={K.skin} d="M38 74 C30 70 32 60 38 58 C30 50 26 40 30 30 C34 20 46 14 56 18 C66 22 70 34 66 46 C63 54 56 58 54 66 C52 74 44 78 38 74 Z" />
      <P f={K.skinD} d="M44 54 C38 46 40 34 48 30 C56 28 60 36 56 42 C52 46 48 44 48 40 C50 40 52 39 52 37 C52 34 48 33 46 36 C42 40 43 48 47 54 Z" />
      <g className="a-twinkle">
        <B c={K.sky} w={3} d="M76 34 c4 4 4 12 0 16 M83 28 c7 7 7 21 0 28" />
      </g>
    </>
  ),
  'to-listen': (
    <>
      <B c={K.navy} w={6} d="M22 54 V46 C22 30 34 20 48 20 C62 20 74 30 74 46 V54" />
      <R f={K.coral} x="13" y="48" w="16" h="28" r="6" />
      <R f={K.coral} x="67" y="48" w="16" h="28" r="6" />
      <R f={K.red} x="13" y="48" w="6" h="28" r="3" />
      <R f={K.red} x="77" y="48" w="6" h="28" r="3" />
      <g className="a-float">
        <P f={K.mustard} d="M42 46 L58 42 V62 C58 65 55 67 52 67 C49 67 47 65 47 63 C47 60 50 58 53 58 C54 58 55 58 55 59 V48 L45 50.5 V66 C45 69 42 71 39 71 C36 71 34 69 34 67 C34 64 37 62 40 62 C41 62 42 62 42 63 Z" />
      </g>
    </>
  ),
  brown: (
    <g className="a-sway">
      <R f={K.brownD} x="46" y="14" w="4" h="14" r="2" transform="rotate(20 48 20)" />
      <P f={K.brown} d="M33 44 C33 62 40 74 48 80 C56 74 63 62 63 44 Z" />
      <P f={K.brownD} d="M48 44 H63 C63 62 56 74 48 80 Z" o={0.4} />
      <P f={K.tan} d="M28 42 C28 30 68 30 68 42 C68 48 28 48 28 42 Z" />
      <P f={K.brownD} d="M34 36 h4 v4 h-4 Z M44 33 h4 v4 h-4 Z M54 33 h4 v4 h-4 Z M62 37 h3 v3 h-3 Z" o={0.4} />
    </g>
  ),
  cake: (
    <>
      <E f={K.white} x={48} y={82} rx={36} ry={5} />
      <R f={K.rose} x="20" y="50" w="56" h="30" r="3" />
      <R f={K.coral} x="20" y="64" w="56" h="5" />
      <P f={K.white} d="M20 50 H76 V58 C73 62 70 62 68 58 C66 63 60 63 58 58 C56 62 50 62 48 58 C46 63 40 63 38 58 C36 62 30 62 28 58 C26 62 22 62 20 58 Z" />
      <R f={K.sky} x="45.5" y="34" w="5" h="16" r="1.5" />
      <g className="a-twinkle">
        <P f={K.mustard} d="M48 32 C44 28 45 24 48 18 C51 24 52 28 48 32 Z" />
      </g>
      <C f={K.red} x={36} y={46} r={3} />
      <C f={K.red} x={62} y={46} r={3} />
    </>
  ),
};
