import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// Verbs: to say, to get, to look, to use, to tell, to call, to try, to feel, to become,
// to leave, to put, to mean, to keep, to let.
export default {
  'to-say': (
    <>
      <Shadow y={88} rx={30} />
      <Bust x={30} y={56} s={0.66} hair={K.brown} shirt={K.coral} />
      <g className="a-pulse">
        <R f={K.mustard} x="44" y="8" w="46" h="38" r="12" />
        <P f={K.mustard} d="M52 40 L44 56 L64 44 Z" />
        <C f={K.navy} x={60} y={31} r={6} />
        <P f={K.navy} d="M54 31 C54 21 60 16 67 15 V20 C62 21 59.5 25 59.5 29 Z" />
        <C f={K.navy} x={77} y={31} r={6} />
        <P f={K.navy} d="M71 31 C71 21 77 16 84 15 V20 C79 21 76.5 25 76.5 29 Z" />
      </g>
    </>
  ),
  'to-get': (
    <>
      <Shadow y={90} rx={34} />
      <R f={K.blue} x="4" y="60" w="16" h="16" r="4" />
      <R f={K.blue} x="76" y="60" w="16" h="16" r="4" />
      <P f={K.skin} d="M16 64 C16 60 20 58 24 60 L48 70 V86 C34 86 20 80 16 72 Z" />
      <P f={K.skin} d="M80 64 C80 60 76 58 72 60 L48 70 V86 C62 86 76 80 80 72 Z" />
      <P f={K.skinD} d="M48 70 L72 60 C76 58 80 60 80 64 C76 62 72 63 48 74 Z" o={0.6} />
      <L c={K.skinD} w={1.6} d="M26 70 L32 74 M34 72 L40 76 M70 70 L64 74 M62 72 L56 76" />
      <g className="a-bob">
        <B c={K.green} w={5} d="M48 4 V14" />
        <P f={K.green} d="M40 13 H56 L48 22 Z" />
        <R f={K.tan} x="31" y="28" w="34" h="28" r="2" />
        <R f={K.brown} x="54" y="28" w="11" h="28" o={0.35} />
        <R f={K.brownD} x="45" y="28" w="6" h="28" />
        <R f={K.white} x="34" y="46" w="8" h="6" r="1" />
      </g>
    </>
  ),
  'to-look': (
    <>
      <Shadow x={42} y={88} rx={28} />
      <Bust x={36} y={52} s={0.74} hair={K.navy} shirt={K.green} />
      <B c={K.green} w={7} d="M52 80 C57 70 58 62 56 55" />
      <B c={K.skin} w={6} d="M56 55 L54 49" />
      <g transform="rotate(6 40 46)">
        <P f={K.skin} d="M24 46 C24 43 26 42 29 42 H52 C56 42 58 45 56 48 L53 50 H29 C26 50 24 49 24 46 Z" />
        <L c={K.skinD} w={1.4} d="M26 46 H40" />
      </g>
      <C f={K.sky} x={58} y={39} r={1.7} />
      <C f={K.sky} x={64} y={34} r={1.7} />
      <g className="a-twinkle">
        <P f={K.mustard} d="M77.0 14.0 L79.7 21.3 L87.5 21.6 L81.4 26.4 L83.5 33.9 L77.0 29.6 L70.5 33.9 L72.6 26.4 L66.5 21.6 L74.3 21.3 Z" />
      </g>
    </>
  ),
  'to-use': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.tan} x="10" y="70" w="64" h="14" r="2" />
      <R f={K.brown} x="10" y="78" w="64" h="6" r="2" o={0.4} />
      <E f={K.greyD} x={30} y={70} rx={6} ry={2.5} />
      <B c={K.mustardD} w={3} d="M18 60 C20 54 26 52 30 52" />
      <P f={K.mustardD} d="M29 48 L35 52 L29 56 Z" />
      <g className="a-poke">
        <B c={K.greyD} w={4} d="M34 64 L50 48" />
        <B c={K.orange} w={12} d="M50 48 L66 32" />
        <B c={K.orangeD} w={4} d="M53 50 L68 35" />
        <B c={K.blue} w={13} d="M66 28 L80 14" />
        <C f={K.skin} x={60} y={38} r={8} />
        <L c={K.skinD} w={1.6} d="M54 38 L60 44 M57 35 L63 41" />
      </g>
    </>
  ),
  'to-tell': (
    <>
      <Shadow y={88} rx={40} />
      <Bust x={24} y={62} s={0.52} hair={K.brownD} shirt={K.purple} style="long" />
      <Bust x={74} y={64} s={0.48} hair={K.navy} shirt={K.mustard} />
      <g className="a-bob">
        <R f={K.white} x="18" y="4" w="60" h="40" r="9" />
        <P f={K.white} d="M24 40 L20 52 L36 42 Z" />
        <R f={K.skyL} x="24" y="10" w="48" h="28" r="5" />
        <C f={K.mustard} x={62} y={19} r={4.5} />
        <P f={K.green} d="M27 38 L40 20 L53 38 Z" />
        <P f={K.greenD} d="M42 38 L55 24 L69 38 Z" />
      </g>
    </>
  ),
  'to-call': (
    <>
      <Shadow y={86} rx={26} />
      <g className="a-shake">
        <P f={K.red} d="M30 20 C26 20 22 24 22 30 C22 52 44 74 66 74 C72 74 76 70 76 66 V58 C76 55 74 54 72 53 L62 50 C59 49 57 51 56 53 L54 56 C46 52 42 48 38 40 L41 38 C43 37 45 35 44 32 L41 22 C40 20 38 20 36 20 Z" />
        <P f={K.redD} d="M22 30 C22 52 44 74 66 74 C72 74 76 70 76 66 C72 69 68 70 64 69 C46 66 30 50 26 34 C25 30 24 28 22 30 Z" o={0.5} />
        <P f={K.white} d="M28 26 C30 24 33 24 34 26 C31 27 30 29 29 31 Z" o={0.5} />
      </g>
      <B c={K.blue} w={4} d="M56 24 A16 16 0 0 1 70 38" />
      <B c={K.sky} w={4} d="M58 12 A28 28 0 0 1 82 36" />
    </>
  ),
  'to-try': (
    <>
      <Shadow y={88} rx={36} />
      <R f={K.greyD} x="82" y="34" w="4" h="54" />
      <R f={K.white} x="74" y="12" w="16" h="24" r="2" />
      <R f={K.coral} x="78" y="20" w="7" h="7" r="1" />
      <R f={K.red} x="62" y="33" w="15" h="3.5" r="1.5" />
      <B c={K.grey} w={1.6} d="M63 37 L66 46 H73 L76 37 M68 37 L69 46 M71 37 L70 46" />
      <Bust x={24} y={64} s={0.5} hair={K.navy} shirt={K.sky} />
      <B c={K.sky} w={5} d="M33 78 C38 72 39 64 40 58" />
      <C f={K.skin} x={40} y={56} r={3.2} />
      <C f={K.greyD} x={45.5} y={41} r={1.6} />
      <C f={K.greyD} x={48.9} y={30.9} r={1.6} />
      <C f={K.greyD} x={52.4} y={23.7} r={1.6} />
      <C f={K.greyD} x={65.7} y={24.5} r={1.6} />
      <B c={K.mustardD} w={3.5} d="M18 20 C18 14 28 14 28 20 C28 24 23 24 23 28" />
      <C f={K.mustardD} x={23} y={33} r={2} />
      <g className="a-bob">
        <C f={K.orange} x={59} y={17} r={6.5} />
        <L c={K.orangeD} w={1.4} d="M52.5 17 H65.5 M59 10.5 V23.5" />
      </g>
    </>
  ),
  'to-feel': (
    <>
      <Shadow y={80} rx={28} />
      <Bust x={48} y={40} s={0.7} hair={K.brown} shirt={K.sky} style="long" />
      <g className="a-pulse">
        <P f={K.coral} d="M48 76 C38 70 33 64 35 58 C37 53 44 53 48 58 C52 53 59 53 61 58 C63 64 58 70 48 76 Z" />
        <P f={K.white} o={0.5} d="M39 58 C40 56 42 55.5 43.5 56.5 C41.5 57 40.5 58 40 60 Z" />
      </g>
      <B c={K.coral} w={2.5} d="M28 58 L23 56 M28 64 H22 M68 58 L73 56 M68 64 H74" />
    </>
  ),
  'to-become': (
    <>
      <Shadow y={86} rx={38} />
      <P f={K.green} d="M4 84 C10 76 30 74 42 80 C30 86 12 86 4 84 Z" />
      <C f={K.lime} x={10} y={74} r={4.5} />
      <C f={K.lime} x={18} y={72} r={5} />
      <C f={K.lime} x={27} y={71} r={5.5} />
      <C f={K.green} x={35} y={66} r={6.5} />
      <C f={K.navy} x={37} y={65} r={1.4} />
      <B c={K.navy} w={1.5} d="M34 60 L32 55 M38 60 L40 55" />
      <B c={K.mustardD} w={5} d="M44 54 H54" />
      <P f={K.mustardD} d="M52 47 L61 54 L52 61 Z" />
      <g className="a-bob">
        <C f={K.purple} x={68} y={34} r={9} />
        <C f={K.purple} x={84} y={34} r={9} />
        <C f={K.lilac} x={70} y={50} r={6} />
        <C f={K.lilac} x={82} y={50} r={6} />
        <C f={K.pink} x={67} y={33} r={2.6} />
        <C f={K.pink} x={85} y={33} r={2.6} />
        <R f={K.navy} x="74.5" y="28" w="3" h="28" r="1.5" />
        <B c={K.navy} w={1.5} d="M76 29 L72 21 M76 29 L80 21" />
      </g>
    </>
  ),
  'to-leave': (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.brownD} x="12" y="16" w="32" h="72" r="1" />
      <R f={K.navy} x="16" y="20" w="24" h="68" />
      <P f={K.brown} d="M16 20 L6 14 V92 L16 88 Z" />
      <C f={K.mustard} x={10} y={54} r={1.8} />
      <g className="a-nudge">
        <B c={K.navy} w={5} d="M56 62 L50 76 L46 86 M62 62 L66 74 L72 84" />
        <R f={K.coral} x="51" y="38" w="15" h="26" r="6" />
        <B c={K.coral} w={4.5} d="M54 44 L48 56 M63 44 L69 54" />
        <C f={K.skin} x={58.5} y={30} r={6.5} />
        <P f={K.navy} d="M52 29 C52 21 65 21 65 29 C61 26 56 26 52 29 Z" />
        <B c={K.green} w={5} d="M76 56 H86" />
        <P f={K.green} d="M84 49 L92 56 L84 63 Z" />
      </g>
    </>
  ),
  'to-put': (
    <>
      <Shadow y={90} rx={38} />
      <R f={K.brown} x="8" y="66" w="80" h="7" r="2" />
      <R f={K.brownD} x="14" y="73" w="5" h="15" />
      <R f={K.brownD} x="77" y="73" w="5" h="15" />
      <B c={K.green} w={5} d="M24 34 V48" />
      <P f={K.green} d="M16 46 H32 L24 56 Z" />
      <g className="a-bob">
        <B c={K.coral} w={4} d="M42 48 C34 48 34 58 42 58" />
        <R f={K.coral} x="40" y="42" w="22" h="20" r="3" />
        <R f={K.redD} x="54" y="42" w="8" h="20" r="2" o={0.35} />
        <R f={K.white} x="44" y="46" w="4" h="10" r="2" o={0.5} />
        <B c={K.blue} w={11} d="M70 36 L86 10" />
        <R f={K.skin} x="56" y="38" w="16" h="18" r="7" />
        <L c={K.skinD} w={1.6} d="M57 44 H63 M57 49 H63" />
      </g>
    </>
  ),
  'to-mean': (
    <>
      <Shadow y={86} rx={38} />
      <R f={K.white} x="6" y="28" w="38" h="30" r="8" />
      <P f={K.white} d="M12 54 L10 66 L24 56 Z" />
      <R f={K.greyD} x="12" y="36" w="26" h="4" r="2" />
      <R f={K.greyD} x="12" y="44" w="18" h="4" r="2" />
      <R f={K.navy} x="48" y="38" w="12" h="4" r="2" />
      <R f={K.navy} x="48" y="47" w="12" h="4" r="2" />
      <g className="a-pulse">
        <C f={K.mustard} x={76} y={40} r={12} />
        <P f={K.mustardD} d="M76 28 A12 12 0 0 1 76 52 C82 46 82 34 76 28 Z" o={0.6} />
        <R f={K.greyD} x="70" y="51" w="12" h="8" r="2" />
        <R f={K.navy} x="71.5" y="59" w="9" h="3" r="1.2" />
        <P f={K.white} o={0.6} d="M69 36 C70 32 73 30 76 30 C72 32 71 35 71 39 Z" />
      </g>
    </>
  ),
  'to-keep': (
    <>
      <Shadow y={86} rx={36} />
      <P f={K.brown} d="M14 46 V38 C14 22 82 22 82 38 V46 Z" />
      <P f={K.brownD} d="M60 25.5 C74 27 82 31 82 38 V46 H60 Z" o={0.35} />
      <R f={K.brown} x="14" y="46" w="68" h="36" r="3" />
      <R f={K.brownD} x="60" y="46" w="22" h="36" o={0.35} />
      <R f={K.mustardD} x="14" y="43" w="68" h="5" />
      <R f={K.mustardD} x="24" y="48" w="6" h="34" />
      <R f={K.mustardD} x="66" y="48" w="6" h="34" />
      <g className="a-shake">
        <B c={K.greyD} w={3.5} d="M42 50 V44 C42 37 54 37 54 44 V50" />
        <R f={K.mustard} x="38" y="48" w="20" h="17" r="3" />
        <C f={K.navy} x={48} y={54.5} r={2.2} />
        <R f={K.navy} x="47" y="55" w="2" h="5" r="1" />
      </g>
    </>
  ),
  'to-let': (
    <>
      <Shadow y={88} rx={42} />
      <R f={K.grey} x="4" y="58" w="26" h="4" />
      <R f={K.grey} x="4" y="74" w="26" h="4" />
      <R f={K.white} x="6" y="50" w="7" h="38" r="2" />
      <R f={K.white} x="17" y="50" w="7" h="38" r="2" />
      <R f={K.brownD} x="26" y="40" w="7" h="48" r="1.5" />
      <R f={K.brownD} x="63" y="40" w="7" h="48" r="1.5" />
      <P f={K.grey} d="M70 58 L90 64 V68 L70 62 Z M70 74 L90 78 V82 L70 78 Z" />
      <P f={K.white} d="M72 50 L77 52 V88 L72 88 Z M80 53 L85 55 V88 L80 88 Z" />
      <Bust x={48} y={58} s={0.55} hair={K.brownD} shirt={K.orange} />
      <g className="a-pulse">
        <C f={K.green} x={48} y={22} r={11} />
        <B c={K.white} w={3.5} d="M42.5 22.5 L46.5 26.5 L54 18.5" />
      </g>
    </>
  ),
};

export const badges = {};
