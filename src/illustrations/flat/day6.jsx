import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';

export default {
  'to-be': (
    <>
      <Shadow y={88} rx={20} />
      <P f={K.brown} d="M48 10 C64 10 72 24 72 40 C72 58 62 70 48 70 C34 70 24 58 24 40 C24 24 32 10 48 10 Z" />
      <P f={K.skyL} d="M48 15 C60 15 67 27 67 40 C67 55 59 65 48 65 C37 65 29 55 29 40 C29 27 36 15 48 15 Z" />
      <Bust x={48} y={36} s={0.6} shirt={K.sky} hair={K.navy} style="short" />
      <P f={K.white} d="M33 28 L40 21 L42 23 L35 30 Z" o={0.8} className="a-twinkle" />
      <R f={K.brown} x="45" y="70" w="6" h="12" />
      <R f={K.brownD} x="36" y="82" w="24" h="5" r="2.5" />
    </>
  ),
  'to-do': (
    <>
      <R f={K.brown} x="10" y="82" w="76" h="6" r="2" />
      <R f={K.greyD} x="70" y="64" w="4" h="18" />
      <R f={K.greyD} x="65" y="62" w="14" h="4" r="1" />
      <g className="a-arm">
        <P f={K.mustard} d="M26 74 L52 42 L57 46 L31 78 Z" />
        <P f={K.navy} d="M46 32 L62 46 L68 40 L52 26 Z" />
      </g>
      <g className="a-twinkle">
        <R f={K.orange} x="80" y="54" w="7" h="3" r="1.5" transform="rotate(-30 83 55)" />
        <R f={K.orange} x="60" y="50" w="3" h="7" r="1.5" transform="rotate(-30 61 53)" />
      </g>
    </>
  ),
  'to-know': (
    <>
      <g className="a-pulse">
        <C f={K.mustard} x={64} y={24} r={20} o={0.2} />
        <P f={K.mustard} d="M64 10 C72 10 78 16 78 24 C78 29 75 32 72 35 V40 H56 V35 C53 32 50 29 50 24 C50 16 56 10 64 10 Z" />
        <R f={K.greyD} x="56" y="40" w="16" h="4" r="1" />
        <R f={K.greyD} x="58" y="45" w="12" h="4" r="2" />
        <P f={K.white} d="M58 18 C60 16 62 15 64 15 V18 C62 18 61 19 60 20 Z" o={0.8} />
      </g>
      <Bust x={32} y={58} s={0.8} shirt={K.coral} hair={K.navy} style="short" />
    </>
  ),
  'to-give': (
    <>
      <g className="a-nudge">
        <R f={K.rose} x="26" y="38" w="24" h="24" r="2" />
        <R f={K.coral} x="35.5" y="38" w="5" h="24" />
        <R f={K.coral} x="26" y="47.5" w="24" h="5" />
        <P f={K.coral} d="M38 38 C33 30 27 33 32 38 Z M38 38 C43 30 49 33 44 38 Z" />
        <P f={K.skin} d="M6 62 H42 C46 62 48 58 44 56 H34 V68 H6 Z" />
        <R f={K.sky} x="0" y="60" w="10" h="10" r="2" />
      </g>
      <P f={K.skin} d="M90 60 H68 C64 60 62 56 65 54 H74 V66 H90 Z" />
      <R f={K.mustard} x="86" y="58" w="10" h="10" r="2" />
    </>
  ),
  'to-take': (
    <>
      <Shadow y={88} rx={22} />
      <g className="a-hop">
        <R f={K.sky} x="40" y="4" w="16" h="30" r="3" />
        <P f={K.skin} d="M36 34 H60 V60 H55 V42 H41 V60 H36 Z" />
        <R f={K.orange} x="34" y="56" w="28" h="26" r="2" />
        <R f={K.orangeD} x="34" y="66" w="28" h="4" />
      </g>
      <g className="a-twinkle">
        <P f={K.green} d="M78 72 V50 H72 L80 40 L88 50 H82 V72 Z" />
      </g>
    </>
  ),
  child: (
    <>
      <Shadow y={90} rx={26} />
      <g className="a-bob">
        <P f={K.rose} d="M66 10 C74 10 78 16 78 23 C78 31 71 37 66 38 C61 37 54 31 54 23 C54 16 58 10 66 10 Z" />
        <E f={K.white} x={61} y={19} rx={2} ry={4} o={0.6} />
      </g>
      <B c={K.greyD} w={1.2} d="M66 38 C62 48 68 54 58 62" />
      <Bust x={40} y={52} s={0.7} shirt={K.mustard} hair={K.brown} style="short" />
      <B c={K.mustard} w={5} d="M52 76 L58 62" />
      <C f={K.skin} x={58.5} y={60} r={3} />
    </>
  ),
  man: (
    <>
      <Bust x={48} y={34} s={1.05} shirt={K.sky} hair={K.navy} style="short" />
      <P f={K.navy} d="M36 40 C38 50 43 52 48 52 C53 52 58 50 60 40 C58 46 54 48 48 48 C42 48 38 46 36 40 Z" />
      <P f={K.blue} d="M40 54 L48 62 L56 54 Z" />
    </>
  ),
  woman: (
    <>
      <Bust x={48} y={34} s={1.05} shirt={K.rose} hair={K.brownD} style="long" />
      <C f={K.mustard} x={35} y={40} r={1.8} />
      <C f={K.mustard} x={61} y={40} r={1.8} />
      <P f={K.coral} d="M42 54 L48 62 L54 54 Z" />
    </>
  ),
  teacher: (
    <>
      <R f={K.brown} x="34" y="12" w="56" h="44" r="2" />
      <R f={K.greenD} x="38" y="16" w="48" h="36" />
      <path className="a-draw" pathLength="100" d="M44 26 H64 M44 34 H76 M44 42 H58" fill="none" stroke={K.white} strokeWidth="2.4" strokeLinecap="round" />
      <B c={K.brown} w={3} d="M70 56 L74 68 M52 56 L48 68" />
      <Bust x={20} y={52} s={0.62} shirt={K.coral} hair={K.navy} style="short" />
      <B c={K.coral} w={4} d="M30 70 L36 62" />
      <R f={K.mustard} x="35" y="48" w="2.5" h="18" r="1.25" transform="rotate(45 36 57)" />
      <R f={K.navy} x="4" y="86" w="88" h="3" />
    </>
  ),
  doctor: (
    <>
      <Bust x={48} y={34} s={1.05} shirt={K.white} hair={K.navy} style="short" />
      <P f={K.skyL} d="M40 53 L48 66 L56 53 Z" />
      <R f={K.grey} x="47" y="62" w="2" h="26" />
      <B c={K.navy} w={2.4} d="M38 54 C34 64 36 72 44 74 M58 54 C62 64 60 72 52 74 M44 74 H52 M48 74 V78" />
      <C f={K.greyD} x={48} y={81} r={3.2} />
      <g className="a-pulse">
        <P f={K.red} d="M62 66 h4 v-4 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4 Z" />
      </g>
    </>
  ),
  sun: (
    <>
      <g className="a-turn">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <R key={a} f={K.orange} x="45" y="8" w="6" h="14" r="3" transform={`rotate(${a} 48 48)`} />
        ))}
      </g>
      <C f={K.mustard} x={48} y={48} r={20} />
      <P f={K.mustardD} d="M68 48 C68 59 59 68 48 68 C56 62 60 56 60 48 C60 40 56 33 48 28 C59 28 68 37 68 48 Z" o={0.5} />
      <C f={K.navy} x={42} y={45} r={2.2} />
      <C f={K.navy} x={54} y={45} r={2.2} />
      <P f={K.coral} d="M42 52 H54 C54 58 42 58 42 52 Z" />
    </>
  ),
  rain: (
    <>
      <P f={K.sky} d="M22 50 C12 50 10 36 20 33 C20 22 32 18 38 24 C42 12 62 12 64 26 C72 24 80 30 78 40 C84 42 82 50 76 50 Z" />
      <P f={K.skyL} d="M20 33 C20 22 32 18 38 24 C42 12 62 12 64 26 C56 22 46 24 42 30 C34 26 24 28 20 33 Z" />
      {[
        [30, 56, 0],
        [44, 56, 0.5],
        [58, 56, 1],
        [72, 56, 0.25],
        [37, 70, 0.75],
        [51, 70, 1.25],
        [65, 70, 0.1],
      ].map(([x, y, d]) => (
        <P
          key={`${x}-${y}`}
          className="a-fall"
          f={K.blue}
          d={`M${x} ${y} C${x - 2} ${y + 4} ${x - 3} ${y + 6} ${x - 3} ${y + 7} C${x - 3} ${y + 9} ${x - 1.5} ${y + 10} ${x} ${y + 10} C${x + 1.5} ${y + 10} ${x + 3} ${y + 9} ${x + 3} ${y + 7} C${x + 3} ${y + 6} ${x + 2} ${y + 4} ${x} ${y} Z`}
          style={{ animationDelay: `${d}s` }}
        />
      ))}
    </>
  ),
  tree: (
    <>
      <Shadow y={88} rx={26} />
      <R f={K.brown} x="43" y="54" w="10" h="34" r="2" />
      <R f={K.brownD} x="48" y="54" w="5" h="34" />
      <g className="a-sway">
        <C f={K.green} x={48} y={34} r={22} />
        <C f={K.green} x={30} y={48} r={14} />
        <C f={K.green} x={66} y={48} r={14} />
        <C f={K.greenD} x={66} y={48} r={14} o={0.5} />
        <C f={K.greenD} x={58} y={30} r={14} o={0.35} />
        <C f={K.sage} x={40} y={26} r={6} o={0.6} />
      </g>
    </>
  ),
  flower: (
    <>
      <R f={K.green} x="46" y="44" w="4" h="44" r="2" />
      <P f={K.green} d="M48 68 C56 58 66 60 68 62 C62 70 54 70 48 68 Z" />
      <g className="a-sway">
        <C f={K.rose} x={48} y={20} r={9} />
        <C f={K.rose} x={61} y={30} r={9} />
        <C f={K.rose} x={56} y={45} r={9} />
        <C f={K.rose} x={40} y={45} r={9} />
        <C f={K.rose} x={35} y={30} r={9} />
        <C f={K.mustard} x={48} y={34} r={8} />
        <C f={K.mustardD} x={50} y={36} r={4} o={0.5} />
      </g>
      <R f={K.coral} x="34" y="82" w="28" h="8" r="2" />
    </>
  ),
  fish: (
    <>
      <g className="a-swim">
        <P f={K.coral} d="M64 48 L82 34 V62 Z" />
        <P f={K.coral} d="M16 48 C26 32 52 30 66 48 C52 66 26 64 16 48 Z" />
        <P f={K.orange} d="M36 36 C40 42 40 54 36 60 L42 60 C46 54 46 42 42 36 Z M50 37 C53 42 53 54 50 59 L55 57 C58 52 58 44 55 39 Z" />
        <Eye x={26} y={45} r={2.6} />
      </g>
      <g className="a-float">
        <C f={K.sky} x={12} y={34} r={2.6} />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.6s' }}>
        <C f={K.sky} x={8} y={24} r={1.8} />
      </g>
      <R f={K.sky} x="6" y="78" w="84" h="4" r="2" o={0.5} />
    </>
  ),
  snow: (
    <>
      {[
        [22, 22, 0],
        [44, 14, 1.1],
        [68, 24, 2.2],
        [32, 42, 0.6],
        [56, 38, 1.7],
        [78, 46, 2.7],
      ].map(([x, y, d]) => (
        <g key={`${x}-${y}`} className="a-fall" style={{ animationDuration: '3.3s', animationDelay: `${d}s` }}>
          <B c={K.sky} w={2} d={`M${x} ${y - 4} v8 M${x - 4} ${y} h8 M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6`} />
        </g>
      ))}
      <P f={K.white} d="M6 88 C12 72 30 70 40 76 C50 64 70 64 90 80 V88 Z" />
      <P f={K.skyL} d="M40 76 C50 64 70 64 90 80 V88 H52 C54 82 48 78 40 76 Z" o={0.8} />
    </>
  ),
  moon: (
    <>
      <g className="a-rock">
        <C f={K.lilac} x={46} y={50} r={26} />
        <P f={K.purple} d="M72 50 C72 64 60 76 46 76 C58 70 64 60 64 50 C64 38 58 28 46 24 C60 24 72 36 72 50 Z" o={0.4} />
        <C f={K.purple} x={38} y={42} r={5} o={0.5} />
        <C f={K.purple} x={56} y={58} r={7} o={0.5} />
        <C f={K.purple} x={53} y={36} r={3} o={0.5} />
        <C f={K.purple} x={34} y={60} r={3} o={0.5} />
      </g>
      <P className="a-twinkle" f={K.mustard} d="M80 14 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
      <C className="a-twinkle" style={{ animationDelay: '1.1s' }} f={K.mustard} x={16} y={20} r={1.8} />
      <C className="a-twinkle" style={{ animationDelay: '2s' }} f={K.mustard} x={84} y={74} r={1.6} />
    </>
  ),
  star: (
    <>
      <g className="a-pulse">
        <P f={K.mustard} d="M48 10 L57 34 L82 35 L62 51 L69 76 L48 62 L27 76 L34 51 L14 35 L39 34 Z" />
        <P f={K.mustardD} d="M48 10 L57 34 L82 35 L62 51 L69 76 L48 62 Z" o={0.45} />
      </g>
      <P className="a-twinkle" f={K.orange} d="M82 66 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z" />
      <P className="a-twinkle" style={{ animationDelay: '1.4s' }} f={K.orange} d="M14 64 l1.2 3.2 l3.2 1.2 l-3.2 1.2 l-1.2 3.2 l-1.2 -3.2 l-3.2 -1.2 l3.2 -1.2 Z" />
    </>
  ),
  'to-help': (
    <>
      <g className="a-rock">
        <path fill={K.coral} fillRule="evenodd" d="M22 44 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 Z M36 44 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 Z" />
        <path fill={K.white} d="M48 18 a26 26 0 0 1 11 2.4 L53.2 32.2 a12 12 0 0 0 -10.4 0 L37 20.4 A26 26 0 0 1 48 18 Z" />
        <path fill={K.white} d="M48 70 a26 26 0 0 1 -11 -2.4 L42.8 55.8 a12 12 0 0 0 10.4 0 L59 67.6 A26 26 0 0 1 48 70 Z" />
        <path fill={K.white} d="M22 44 a26 26 0 0 1 2.4 -11 L36.2 38.8 a12 12 0 0 0 0 10.4 L24.4 55 A26 26 0 0 1 22 44 Z" />
        <path fill={K.white} d="M74 44 a26 26 0 0 1 -2.4 11 L59.8 49.2 a12 12 0 0 0 0 -10.4 L71.6 33 A26 26 0 0 1 74 44 Z" />
      </g>
      <P f={K.sky} d="M6 78 C14 74 22 82 30 78 C38 74 46 82 54 78 C62 74 70 82 78 78 C82 76 86 77 90 78 V86 H6 Z" />
    </>
  ),
  baby: (
    <g className="a-rock">
      <C f={K.rose} x={48} y={46} r={28} />
      <C f={K.skin} x={48} y={52} r={19} />
      <P f={K.rose} d="M30 44 C32 32 40 28 48 28 C56 28 64 32 66 44 C60 38 54 36 48 36 C42 36 36 38 30 44 Z" />
      <g className="a-blink">
        <C f={K.navy} x={41} y={50} r={2} />
        <C f={K.navy} x={55} y={50} r={2} />
      </g>
      <C f={K.coral} x={36} y={57} r={3} o={0.35} />
      <C f={K.coral} x={60} y={57} r={3} o={0.35} />
      <E f={K.sky} x={48} y={61} rx={7} ry={3} />
      <C f={K.blue} x={48} y={65} r={2.6} />
      <R f={K.white} x="40" y="74" w="16" h="5" r="2.5" o={0.8} />
    </g>
  ),
};
