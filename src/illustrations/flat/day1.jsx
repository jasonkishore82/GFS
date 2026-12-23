import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';
import animals from './animals.jsx';

const hand =
  'M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z';

export default {
  hello: (
    <>
      <g className="a-wave">
        <P f={K.skin} d={hand} />
        <P f={K.skinD} d="M50 31 V50 H48 V31 Z M59 29 V49 H57 V29 Z M68 37 V50 H66 V37 Z" o={0.6} />
        <R f={K.sky} x="38" y="82" w="24" h="10" r="3" />
      </g>
      <R f={K.mustard} x="12" y="40" w="10" h="3" r="1.5" />
      <R f={K.mustard} x="10" y="50" w="12" h="3" r="1.5" />
      <R f={K.mustard} x="14" y="30" w="8" h="3" r="1.5" />
    </>
  ),
  goodbye: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.brownD} x="20" y="14" w="40" h="74" r="3" />
      <R f={K.mustard} x="25" y="19" w="30" h="69" />
      <P f={K.brown} d="M60 14 L76 22 V82 L60 88 Z" />
      <C f={K.mustard} x={66} y={52} r={2.2} />
      <C f={K.navy} x={40} y={40} r={7} />
      <P f={K.navy} d="M32 88 V58 C32 52 36 49 40 49 C44 49 48 52 48 58 V88 Z" />
      <g className="a-arm">
        <B c={K.navy} w={5} d="M46 56 L54 42" />
      </g>
    </>
  ),
  'thank-you': (
    <>
      <g className="a-pulse">
        <P f={K.coral} d="M48 52 C38 44 30 38 30 30 C30 25 34 21 39 21 C43 21 46 24 48 27 C50 24 53 21 57 21 C62 21 66 25 66 30 C66 38 58 44 48 52 Z" />
        <P f={K.white} d="M35 29 C35 26 37 25 39 25" o={0} />
        <C f={K.white} x={37} y={28} r={2} o={0.8} />
      </g>
      <P f={K.skin} d="M12 74 C18 62 26 56 36 56 H44 C48 56 48 62 44 62 H36 L48 64 C52 64 52 70 48 70 H30 C24 70 20 76 18 82 Z" />
      <P f={K.skin} d="M84 74 C78 62 70 56 60 56 H52 C48 56 48 62 52 62 H60 L48 64 C44 64 44 70 48 70 H66 C72 70 76 76 78 82 Z" />
      <R f={K.sky} x="8" y="76" w="14" h="12" r="3" transform="rotate(-25 15 82)" />
      <R f={K.sky} x="74" y="76" w="14" h="12" r="3" transform="rotate(25 81 82)" />
    </>
  ),
  please: (
    <>
      <P f={K.skin} d="M48 84 V30 C48 24 42 22 40 28 L34 52 C32 60 32 70 36 76 L40 84 Z" />
      <P f={K.skinD} d="M48 84 V30 C48 24 54 22 56 28 L62 52 C64 60 64 70 60 76 L56 84 Z" />
      <R f={K.lilac} x="34" y="82" w="28" h="10" r="3" />
      <P className="a-twinkle" f={K.mustard} d="M24 22 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" />
      <P className="a-twinkle" style={{ animationDelay: '1.1s' }} f={K.mustard} d="M72 34 l1.5 4.5 l4.5 1.5 l-4.5 1.5 l-1.5 4.5 l-1.5 -4.5 l-4.5 -1.5 l4.5 -1.5 Z" />
    </>
  ),
  yes: (
    <g className="a-pulse">
      <C f={K.green} x={48} y={48} r={32} />
      <R f={K.shade} x="16" y="56" w="64" h="0" />
      <B c={K.white} w={8} d="M33 49 L44 60 L64 38" />
    </g>
  ),
  no: (
    <g className="a-shake">
      <C f={K.coral} x={48} y={48} r={32} />
      <B c={K.white} w={8} d="M36 36 L60 60 M60 36 L36 60" />
    </g>
  ),
  water: (
    <>
      <Shadow y={88} rx={20} />
      <P f={K.skyL} d="M28 30 H68 L63 86 H33 Z" />
      <P f={K.sky} d="M30.5 52 C40 49 50 55 66 50 L63 86 H33 Z" />
      <P f={K.white} d="M36 56 H40 L38 80 H35 Z" o={0.7} />
      <g className="a-drip">
        <P f={K.blue} d="M48 6 C44 12 42 15 42 18 C42 21.5 45 24 48 24 C51 24 54 21.5 54 18 C54 15 52 12 48 6 Z" />
      </g>
    </>
  ),
  bread: (
    <>
      <Shadow y={80} rx={34} />
      <P f={K.orangeD} d="M14 62 C14 42 28 34 48 34 C68 34 82 42 82 62 V72 C82 76 79 78 75 78 H21 C17 78 14 76 14 72 Z" />
      <P f={K.tan} d="M16 66 H80 V72 C80 75 78 76 75 76 H21 C18 76 16 75 16 72 Z" />
      <R f={K.mustard} x="30" y="42" w="4" h="12" r="2" transform="rotate(30 32 48)" />
      <R f={K.mustard} x="46" y="40" w="4" h="12" r="2" transform="rotate(30 48 46)" />
      <R f={K.mustard} x="62" y="42" w="4" h="12" r="2" transform="rotate(30 64 48)" />
      <g className="a-steam">
        <R f={K.grey} x="36" y="20" w="3" h="10" r="1.5" />
      </g>
      <g className="a-steam" style={{ animationDelay: '-1.6s' }}>
        <R f={K.grey} x="56" y="18" w="3" h="10" r="1.5" />
      </g>
    </>
  ),
  house: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.brownD} x="62" y="20" w="8" h="18" />
      <g className="a-smoke">
        <C f={K.grey} x={66} y={14} r={4} />
      </g>
      <R f={K.mustard} x="22" y="46" w="52" h="42" />
      <R f={K.shade} x="22" y="46" w="52" h="6" />
      <P f={K.coral} d="M14 50 L48 18 L82 50 Z" />
      <P f={K.red} d="M48 18 L82 50 H72 L48 28 Z" />
      <R f={K.brown} x="42" y="64" w="14" h="24" r="2" />
      <C f={K.mustard} x={53} y={77} r={1.4} />
      <R f={K.skyL} x="27" y="58" w="11" h="11" r="1.5" />
      <R f={K.skyL} x="60" y="58" w="11" h="11" r="1.5" />
      <L c={K.white} w={1.2} d="M32.5 58 V69 M27 63.5 H38 M65.5 58 V69 M60 63.5 H71" />
    </>
  ),
  friend: (
    <>
      <Shadow y={90} rx={38} />
      <Bust x={32} y={42} s={0.85} shirt={K.coral} hair={K.brownD} style="short" />
      <Bust x={64} y={42} s={0.85} shirt={K.sage} hair={K.navy} style="long" />
      <g className="a-arm">
        <B c={K.sage} w={6} d="M80 66 L86 50" />
        <C f={K.skin} x={86.5} y={46} r={4} />
      </g>
    </>
  ),
  family: (
    <>
      <Shadow y={90} rx={40} />
      <Bust x={26} y={38} s={0.8} shirt={K.blue} hair={K.navy} style="short" />
      <Bust x={70} y={38} s={0.8} shirt={K.coral} hair={K.brownD} style="long" />
      <Bust x={48} y={56} s={0.62} shirt={K.mustard} hair={K.brown} style="short" />
    </>
  ),
  book: (
    <>
      <Shadow y={82} rx={38} />
      <P f={K.blue} d="M10 30 C24 24 38 24 48 30 V80 C38 74 24 74 10 80 Z M86 30 C72 24 58 24 48 30 V80 C58 74 72 74 86 80 Z" />
      <P f={K.white} d="M14 30 C26 26 38 27 47 32 V76 C38 71 26 71 14 75 Z" />
      <R f={K.grey} x="20" y="40" w="20" h="2.5" r="1.25" />
      <R f={K.grey} x="20" y="48" w="20" h="2.5" r="1.25" />
      <R f={K.grey} x="20" y="56" w="16" h="2.5" r="1.25" />
      <g className="a-page">
        <P f={K.white} d="M49 32 C58 27 70 26 82 30 V75 C70 71 58 71 49 76 Z" />
        <R f={K.grey} x="56" y="40" w="20" h="2.5" r="1.25" />
        <R f={K.grey} x="56" y="48" w="20" h="2.5" r="1.25" />
      </g>
    </>
  ),
  school: (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.red} x="14" y="44" w="68" h="44" />
      <R f={K.shade} x="14" y="44" w="68" h="5" />
      <P f={K.redD} d="M10 46 L48 26 L86 46 Z" />
      <R f={K.cream} x="38" y="30" w="20" h="20" />
      <P f={K.navy} d="M36 30 L48 22 L60 30 Z" />
      <C f={K.white} x={48} y={40} r={6} />
      <B c={K.navy} w={1.6} d="M48 36.5 V40 L51 41.5" />
      <R f={K.navy} x="42" y="70" w="12" h="18" r="2" />
      <R f={K.skyL} x="20" y="56" w="12" h="10" r="1.5" />
      <R f={K.skyL} x="64" y="56" w="12" h="10" r="1.5" />
      <R f={K.navy} x="47" y="6" w="2" h="18" />
      <g className="a-flag">
        <P f={K.mustard} d="M49 6 H62 L58 10 L62 14 H49 Z" />
      </g>
    </>
  ),
  work: (
    <>
      <Shadow y={86} rx={32} />
      <g className="a-hop">
        <P f={K.brownD} d="M38 34 C38 28 41 26 44 26 H52 C55 26 58 28 58 34 H53 C53 31 52 30.5 51 30.5 H45 C44 30.5 43 31 43 34 Z" />
        <R f={K.brown} x="16" y="34" w="64" h="46" r="5" />
        <R f={K.brownD} x="16" y="50" w="64" h="5" />
        <R f={K.mustard} x="42" y="47" w="12" h="11" r="2" />
      </g>
    </>
  ),
  food: (
    <>
      <E f={K.shadow} x={48} y={78} rx={36} ry={5} />
      <E f={K.white} x={48} y={66} rx={34} ry={14} />
      <E f={K.grey} x={48} y={66} rx={26} ry={9} o={0.5} />
      <C f={K.green} x={38} y={58} r={10} />
      <C f={K.sage} x={50} y={54} r={9} />
      <C f={K.red} x={60} y={60} r={8} />
      <C f={K.white} x={57.5} y={57.5} r={1.8} o={0.7} />
      <R f={K.greyD} x="8" y="30" w="4" h="40" r="2" />
      <R f={K.greyD} x="84" y="30" w="4" h="40" r="2" />
      <P f={K.greyD} d="M5 30 H15 V40 C15 43 13 44 10 44 C7 44 5 43 5 40 Z" />
      <g className="a-steam">
        <R f={K.grey} x="47" y="30" w="3" h="10" r="1.5" />
      </g>
    </>
  ),
  morning: (
    <>
      <g className="a-rays">
        <R f={K.mustard} x="46" y="18" w="4" h="12" r="2" />
        <R f={K.mustard} x="46" y="18" w="4" h="12" r="2" transform="rotate(-45 48 62)" />
        <R f={K.mustard} x="46" y="18" w="4" h="12" r="2" transform="rotate(45 48 62)" />
        <R f={K.mustard} x="46" y="18" w="4" h="12" r="2" transform="rotate(-80 48 62)" />
        <R f={K.mustard} x="46" y="18" w="4" h="12" r="2" transform="rotate(80 48 62)" />
      </g>
      <P f={K.orange} d="M26 64 C26 52 36 42 48 42 C60 42 70 52 70 64 Z" />
      <P f={K.mustard} d="M30 64 C30 54 38 46 48 46 C58 46 66 54 66 64 Z" />
      <R f={K.sage} x="8" y="64" w="80" h="20" r="2" />
      <R f={K.green} x="8" y="74" w="80" h="10" r="2" />
    </>
  ),
  night: (
    <>
      <C f={K.navy} x={48} y={48} r={38} />
      <g className="a-rock">
        <P f={K.mustard} d="M54 22 C40 24 30 35 30 49 C30 63 41 74 55 74 C63 74 70 70 74 63 C62 64 50 55 50 42 C50 34 52 27 54 22 Z" />
      </g>
      <P className="a-twinkle" f={K.white} d="M70 30 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
      <C className="a-twinkle" style={{ animationDelay: '1.2s' }} f={K.white} x={26} y={32} r={1.6} />
      <C className="a-twinkle" style={{ animationDelay: '0.6s' }} f={K.white} x={70} y={64} r={1.4} />
    </>
  ),
  today: (
    <>
      <Shadow y={86} rx={32} />
      <R f={K.white} x="18" y="24" w="60" h="60" r="6" />
      <P f={K.coral} d="M18 30 C18 26.5 20.5 24 24 24 H72 C75.5 24 78 26.5 78 30 V40 H18 Z" />
      <R f={K.navy} x="31" y="16" w="5" h="14" r="2.5" />
      <R f={K.navy} x="60" y="16" w="5" h="14" r="2.5" />
      <C f={K.grey} x={31} y={52} r={3} />
      <C f={K.grey} x={48} y={52} r={3} />
      <C f={K.grey} x={65} y={52} r={3} />
      <C f={K.grey} x={31} y={68} r={3} />
      <C f={K.grey} x={65} y={68} r={3} />
      <g className="a-pulse">
        <C f={K.mustard} x={48} y={68} r={8} />
      </g>
    </>
  ),
  tomorrow: (
    <>
      <Shadow y={86} rx={34} />
      <R f={K.white} x="10" y="24" w="56" h="58" r="6" />
      <P f={K.sage} d="M10 30 C10 26.5 12.5 24 16 24 H60 C63.5 24 66 26.5 66 30 V39 H10 Z" />
      <R f={K.navy} x="22" y="16" w="5" h="14" r="2.5" />
      <R f={K.navy} x="49" y="16" w="5" h="14" r="2.5" />
      <C f={K.grey} x={24} y={52} r={3} />
      <C f={K.grey} x={38} y={52} r={3} />
      <C f={K.grey} x={52} y={52} r={3} />
      <C f={K.grey} x={24} y={66} r={3} />
      <C f={K.grey} x={38} y={66} r={3} />
      <C f={K.green} x={72} y={68} r={16} />
      <g className="a-nudge">
        <B c={K.white} w={4} d="M64 68 H79 M73 62 L79 68 L73 74" />
      </g>
    </>
  ),
  cat: animals['animal-cat'],
};
