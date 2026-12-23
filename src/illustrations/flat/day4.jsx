import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';

export default {
  old: (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-rock">
        <Bust x={42} y={36} s={0.95} shirt={K.lilac} hair={K.grey} style="bald" />
        <C f={K.white} x={37.7} y={36.5} r={3.6} o={0.5} />
        <C f={K.white} x={46.3} y={36.5} r={3.6} o={0.5} />
        <B c={K.navy} w={1.2} d="M34 36.5 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 M42.6 36.5 a3.6 3.6 0 1 0 7.2 0 a3.6 3.6 0 1 0 -7.2 0 M41.2 36.5 h1.4" />
      </g>
      <B c={K.brown} w={4} d="M72 88 V58 C72 50 82 50 82 56" />
    </>
  ),
  tea: (
    <>
      <Shadow y={86} rx={32} />
      <P f={K.sage} d="M28 52 C28 44 38 40 48 40 C58 40 68 44 68 52 V66 C68 76 60 82 48 82 C36 82 28 76 28 66 Z" />
      <P f={K.green} d="M48 40 C58 40 68 44 68 52 V66 C68 76 60 82 48 82 C56 78 58 70 58 60 C58 52 56 44 48 40 Z" o={0.45} />
      <P f={K.green} d="M38 40 C38 33 58 33 58 40 Z" />
      <C f={K.mustard} x={48} y={32} r={3} />
      <P f={K.sage} d="M28 54 C20 52 16 45 11 42 C13 51 18 62 28 66 Z" />
      <P f={K.sage} fillRule="evenodd" d="M66 48 C80 46 84 68 68 70 V65 C76 64 76 53 66 54 Z" />
      <R f={K.white} x="28" y="58" w="40" h="5" o={0.6} />
      <g className="a-steam">
        <R f={K.grey} x="10" y="24" w="3" h="12" r="1.5" />
      </g>
    </>
  ),
  egg: (
    <>
      <Shadow y={86} rx={22} />
      <g className="a-rock">
        <P f={K.white} d="M32 48 C32 34 38 16 48 16 C58 16 64 34 64 48 Z" />
        <P f={K.grey} d="M54 22 C60 30 64 40 64 48 H56 C56 38 56 30 54 22 Z" o={0.5} />
        <P f={K.mustard} d="M28 46 H68 C68 58 59 66 48 66 C37 66 28 58 28 46 Z" />
        <R f={K.mustardD} x="42" y="64" w="12" h="10" />
        <R f={K.mustard} x="32" y="74" w="32" h="8" r="3" />
      </g>
    </>
  ),
  mouth: (
    <g className="a-pulse">
      <P f={K.red} d="M12 46 C22 32 38 34 48 40 C58 34 74 32 84 46 C74 64 22 64 12 46 Z" />
      <P f={K.redD} d="M12 46 C22 32 38 34 48 40 C58 34 74 32 84 46 Z" />
      <P f={K.white} d="M22 47 H74 C70 52 26 52 22 47 Z" />
      <E f={K.white} x={34} y={56} rx={6} ry={2} o={0.5} />
    </g>
  ),
  nose: (
    <>
      <C f={K.skin} x={48} y={48} r={32} />
      <P f={K.navy} d="M18 40 C20 22 32 16 48 16 C64 16 76 22 78 40 C70 30 60 26 48 26 C36 26 26 30 18 40 Z" />
      <g className="a-blink">
        <C f={K.navy} x={36} y={44} r={2.4} />
        <C f={K.navy} x={60} y={44} r={2.4} />
      </g>
      <P f={K.skinD} d="M48 42 C44 50 40 56 41 60 C42 64 54 64 55 60 C56 56 52 50 48 42 Z" />
      <C f={K.coral} x={48} y={60} r={4} o={0.4} />
      <P f={K.coral} d="M41 70 H55 C55 75 41 75 41 70 Z" />
    </>
  ),
  'to-read': (
    <>
      <Bust x={48} y={30} s={0.9} shirt={K.lilac} hair={K.navy} style="short" />
      <P f={K.blue} d="M48 64 C40 59 30 58 20 60 V86 C30 84 40 85 48 89 C56 85 66 84 76 86 V60 C66 58 56 59 48 64 Z" />
      <P f={K.white} d="M48 65 C41 61 32 60 24 62 V83 C32 82 41 83 47 86 V65 Z M49 65 C55 61 64 60 72 62 V83 C64 82 55 83 49 86 Z" />
      <R f={K.grey} x="28" y="68" w="14" h="2" r="1" />
      <R f={K.grey} x="28" y="74" w="14" h="2" r="1" />
      <R f={K.grey} x="54" y="68" w="14" h="2" r="1" />
      <R f={K.grey} x="54" y="74" w="14" h="2" r="1" />
    </>
  ),
  'to-write': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.white} x="14" y="18" w="48" h="68" r="2" />
      <R f={K.grey} x="20" y="30" w="34" h="2.5" r="1.25" />
      <R f={K.grey} x="20" y="40" w="28" h="2.5" r="1.25" />
      <path className="a-draw" pathLength="100" d="M20 58 c4 -6 6 6 10 0 s6 6 10 0 s6 6 10 0" fill="none" stroke={K.blue} strokeWidth="2.4" strokeLinecap="round" />
      <g className="a-feed">
        <P f={K.mustard} d="M58 52 L80 30 L86 36 L64 58 Z" />
        <P f={K.rose} d="M80 30 L84 26 L90 32 L86 36 Z" />
        <P f={K.tan} d="M58 52 L54 62 L64 58 Z" />
        <P f={K.navy} d="M55.5 58.5 L54 62 L57.5 60.5 Z" />
      </g>
    </>
  ),
  door: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.navy} x="24" y="14" w="48" h="74" r="2" />
      <g className="a-open">
        <R f={K.brown} x="28" y="18" w="40" h="70" />
        <R f={K.brownD} x="34" y="26" w="28" h="22" r="2" o={0.6} />
        <R f={K.brownD} x="34" y="54" w="28" h="26" r="2" o={0.6} />
        <C f={K.mustard} x={62} y={52} r={2.6} />
      </g>
    </>
  ),
  window: (
    <>
      <R f={K.white} x="18" y="14" w="60" h="62" r="2" />
      <R f={K.sky} x="23" y="19" w="50" h="52" />
      <g className="a-nudge">
        <P f={K.white} d="M28 38 C28 33 34 31 36 34 C38 30 44 31 44 36 C47 36 47 40 44 40 H30 C27 40 26 38 28 38 Z" />
      </g>
      <R f={K.white} x="46" y="19" w="4" h="52" />
      <R f={K.white} x="23" y="43" w="50" h="4" />
      <P f={K.coral} d="M14 12 H32 C30 30 26 52 18 72 H14 Z" />
      <P f={K.coral} d="M82 12 H64 C66 30 70 52 78 72 H82 Z" />
      <R f={K.navy} x="10" y="8" w="76" h="5" r="2.5" />
      <R f={K.brown} x="12" y="76" w="72" h="7" r="2" />
    </>
  ),
  table: (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.brown} x="10" y="46" w="76" h="8" r="2" />
      <R f={K.brownD} x="16" y="54" w="6" h="34" />
      <R f={K.brownD} x="74" y="54" w="6" h="34" />
      <P f={K.white} d="M40 32 H54 V40 C54 44 51 46 47 46 C43 46 40 44 40 40 Z" />
      <P f={K.white} fillRule="evenodd" d="M53 34 C60 33 61 42 53 43 V40 C57 40 57 36 53 37 Z" />
      <g className="a-steam">
        <R f={K.grey} x="45.5" y="18" w="3" h="10" r="1.5" />
      </g>
    </>
  ),
  chair: (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-rock">
        <P f={K.coral} d="M24 20 C28 16 34 16 36 20 L42 56 L34 58 Z" />
        <R f={K.coral} x="34" y="54" w="36" h="8" r="2" />
        <R f={K.red} x="34" y="58" w="36" h="4" />
        <B c={K.brownD} w={4} d="M38 62 L36 77 M66 62 L68 77 M39 40 H64 V54" />
        <B c={K.brownD} w={4} d="M16 74 C32 84 62 84 82 72" />
      </g>
    </>
  ),
  bed: (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.brownD} x="12" y="36" w="8" h="52" r="2" />
      <R f={K.brownD} x="80" y="54" w="6" h="34" r="2" />
      <R f={K.brown} x="12" y="62" w="74" h="12" />
      <E f={K.white} x={30} y={56} rx={10} ry={6} />
      <P f={K.sky} d="M36 62 V52 C50 47 68 47 84 51 V62 Z" />
      <g className="a-bob">
        <P f={K.blue} d="M36 62 V56 C50 52 68 52 84 56 V62 Z" o={0.5} />
      </g>
    </>
  ),
  city: (
    <>
      <R f={K.lilac} x="10" y="46" w="18" h="42" />
      <R f={K.sky} x="30" y="22" w="20" h="66" />
      <R f={K.mustard} x="52" y="38" w="16" h="50" />
      <R f={K.coral} x="70" y="56" w="16" h="32" />
      <R f={K.navy} x="38" y="12" w="3" h="10" />
      <R f={K.shade} x="44" y="22" w="6" h="66" />
      <g className="a-twinkle">
        <P f={K.white} d="M14 52 h4 v5 h-4 Z M35 28 h4 v5 h-4 Z M35 48 h4 v5 h-4 Z M56 44 h4 v5 h-4 Z M74 62 h4 v5 h-4 Z" />
      </g>
      <g className="a-twinkle" style={{ animationDelay: '-1.6s' }}>
        <P f={K.white} d="M14 66 h4 v5 h-4 Z M42 38 h4 v5 h-4 Z M42 60 h4 v5 h-4 Z M60 56 h4 v5 h-4 Z M74 74 h4 v5 h-4 Z" />
      </g>
      <R f={K.navy} x="6" y="86" w="84" h="3" />
    </>
  ),
  street: (
    <>
      <R f={K.sage} x="6" y="40" w="84" h="48" />
      <P f={K.greyD} d="M30 88 L44 40 H52 L66 88 Z" />
      <R className="a-step" f={K.white} x="46.5" y="44" w="3" h="4" />
      <R className="a-step" style={{ animationDelay: '0.8s' }} f={K.white} x="46" y="54" w="4" h="7" />
      <R className="a-step" style={{ animationDelay: '1.6s' }} f={K.white} x="45.5" y="69" w="5" h="11" />
      <R f={K.navy} x="76" y="28" w="3" h="58" />
      <P f={K.navy} d="M68 26 C68 20 79 20 79 28 H76 C76 24 71 24 71 26 Z" />
      <P f={K.mustard} d="M64 26 H74 L72 32 H66 Z" />
      <C className="a-twinkle" f={K.mustard} x={69} y={36} r={3} o={0.6} />
      <C f={K.green} x={16} y={38} r={8} />
      <R f={K.brown} x="15" y="44" w="3" h="10" />
      <R f={K.skyL} x="6" y="8" w="84" h="32" o={0} />
    </>
  ),
  'to-buy': (
    <>
      <Shadow y={84} rx={34} />
      <g className="a-drive">
        <R f={K.orange} x="30" y="20" w="12" h="14" r="2" />
        <R f={K.green} x="44" y="24" w="10" h="10" r="2" />
        <C f={K.red} x={62} y={28} r={6} />
        <P f={K.coral} d="M23 34 H80 L72 62 H29 Z" />
        <R f={K.red} x="24" y="44" w="54" h="3" o={0.5} />
        <B c={K.navy} w={3.5} d="M8 20 H19 L28 62 L26 70 H72" />
        <C f={K.navy} x={34} y={77} r={5} />
        <C f={K.navy} x={66} y={77} r={5} />
      </g>
    </>
  ),
  kitchen: (
    <>
      <R f={K.white} x="16" y="50" w="64" h="38" r="2" />
      <R f={K.grey} x="16" y="50" w="64" h="8" />
      <R f={K.navy} x="24" y="62" w="48" h="20" r="2" />
      <R f={K.mustard} x="28" y="66" w="40" h="3" o={0.6} />
      <C f={K.navy} x={26} y={54} r={2} />
      <C f={K.navy} x={34} y={54} r={2} />
      <C f={K.navy} x={70} y={54} r={2} />
      <P f={K.coral} d="M30 32 H62 V44 C62 48 59 50 56 50 H36 C33 50 30 48 30 44 Z" />
      <R f={K.red} x="26" y="30" w="40" h="4" r="2" />
      <R f={K.red} x="22" y="36" w="8" h="3" r="1.5" />
      <R f={K.red} x="62" y="36" w="8" h="3" r="1.5" />
      <g className="a-steam">
        <R f={K.grey} x="38" y="14" w="3" h="12" r="1.5" />
      </g>
      <g className="a-steam" style={{ animationDelay: '-1.6s' }}>
        <R f={K.grey} x="52" y="14" w="3" h="12" r="1.5" />
      </g>
    </>
  ),
  lamp: (
    <>
      <g className="a-twinkle">
        <P f={K.mustard} d="M26 48 H70 L84 88 H12 Z" o={0.25} />
      </g>
      <P f={K.mustard} d="M34 16 H62 L72 46 H24 Z" />
      <P f={K.mustardD} d="M52 16 H62 L72 46 H58 Z" />
      <R f={K.navy} x="46" y="46" w="4" h="32" />
      <P f={K.navy} d="M32 86 C32 80 40 78 48 78 C56 78 64 80 64 86 Z" />
    </>
  ),
  shop: (
    <>
      <R f={K.cream} x="16" y="40" w="64" h="48" />
      <R f={K.navy} x="12" y="18" w="72" h="12" r="2" />
      <R f={K.white} x="30" y="22" w="36" h="4" r="2" />
      <P f={K.coral} d="M12 30 H84 L80 44 H16 Z" />
      <P f={K.white} d="M24 30 H33 L32 44 H23 Z M42 30 H51 L51 44 H42 Z M60 30 H69 L70 44 H61 Z" />
      <R f={K.sky} x="22" y="52" w="28" h="22" r="2" />
      <R f={K.orange} x="27" y="64" w="7" h="10" />
      <R f={K.green} x="37" y="60" w="7" h="14" />
      <R f={K.brown} x="56" y="52" w="18" h="36" r="2" />
      <g className="a-swing">
        <R f={K.white} x="58" y="58" w="14" h="7" r="1.5" />
      </g>
    </>
  ),
  'to-open': (
    <>
      <Shadow y={86} rx={30} />
      <R f={K.tan} x="22" y="48" w="52" h="36" />
      <R f={K.brown} x="22" y="48" w="52" h="6" />
      <g className="a-flutter">
        <R f={K.brown} x="20" y="40" w="56" h="8" r="1" />
      </g>
      <g className="a-twinkle">
        <R f={K.mustard} x="46" y="20" w="4" h="12" r="2" />
        <R f={K.mustard} x="32" y="24" w="4" h="10" r="2" transform="rotate(-30 34 29)" />
        <R f={K.mustard} x="60" y="24" w="4" h="10" r="2" transform="rotate(30 62 29)" />
      </g>
    </>
  ),
  bag: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-swing">
        <B c={K.purple} w={4} d="M36 40 C36 22 60 22 60 40" />
        <P f={K.lilac} d="M24 40 H72 L78 82 H18 Z" />
        <P f={K.purple} d="M24 40 H72 L48 58 Z" o={0.7} />
        <R f={K.mustard} x="44" y="52" w="8" h="7" r="1.5" />
      </g>
    </>
  ),
};
