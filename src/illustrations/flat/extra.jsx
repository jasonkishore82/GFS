import { K, P, C, E, R, L, B, Eye, Shadow, Bust } from './kit.jsx';

// Drawings for words that are only in a section (Birds, Colours, Family members).
export default {
  'bird-duck': (
    <>
      <R f={K.sky} x="6" y="74" w="84" h="12" r="6" o={0.6} />
      <g className="a-bob">
        <P f={K.white} d="M14 54 L24 58 C28 52 36 52 46 54 H56 C70 54 80 60 80 68 C80 76 70 80 52 80 H38 C24 80 16 70 14 54 Z" />
        <P f={K.grey} d="M16 68 H80 C78 75 68 80 52 80 H38 C26 80 18 74 16 68 Z" o={0.6} />
        <C f={K.white} x={64} y={40} r={12} />
        <P f={K.green} d="M52 40 C52 32 58 28 64 28 C70 28 76 32 76 40 C70 36 58 36 52 40 Z" />
        <P f={K.orange} d="M75 38 C82 37 88 39 88 42 C84 45 79 45 75 44 Z" />
        <Eye x={67} y={38} r={2} />
        <P f={K.grey} d="M36 62 C44 58 58 60 62 66 C54 72 42 72 36 62 Z" />
      </g>
    </>
  ),
  'bird-chicken': (
    <>
      <Shadow y={88} rx={24} />
      <g className="a-hop">
        <P f={K.brown} d="M22 54 C14 46 14 32 20 26 C26 32 28 40 30 48 Z" />
        <P f={K.white} d="M24 52 C24 42 34 38 44 42 C46 32 48 22 58 20 C68 18 74 28 70 38 L68 48 C70 62 62 76 46 76 C32 76 24 66 24 52 Z" />
        <P f={K.cream} d="M24 60 H68 C66 70 58 76 46 76 C34 76 26 70 24 60 Z" />
        <P f={K.red} d="M55 20 C54 14 58 12 60 16 C61 11 66 11 66 17 C69 15 73 19 69 22 Z" />
        <P f={K.mustard} d="M70 28 L79 31 L70 34 Z" />
        <P f={K.red} d="M68 35 C70 39 68 43 66 41 C65 39 66 37 68 35 Z" />
        <Eye x={63} y={27} r={2} />
        <P f={K.cream} d="M34 54 C40 48 52 50 56 58 C48 64 38 62 34 54 Z" />
        <B c={K.mustardD} w={2.6} d="M42 76 V86 M52 76 V86 M38 86 h8 M48 86 h8" />
      </g>
    </>
  ),
  'bird-parrot': (
    <>
      <R f={K.brown} x="14" y="72" w="68" h="5" r="2.5" />
      <g className="a-rock">
        <P f={K.blue} d="M42 68 L36 92 L46 90 L50 70 Z" />
        <P f={K.red} d="M40 40 C40 28 48 20 58 22 C66 24 70 32 68 42 C66 56 60 70 50 74 C42 74 38 62 40 40 Z" />
        <P f={K.mustard} d="M44 44 C50 40 58 44 58 54 C56 64 50 70 44 70 C42 60 42 50 44 44 Z" />
        <P f={K.sky} d="M44 56 C50 54 56 58 56 62 C54 68 50 70 44 70 Z" />
        <C f={K.white} x={60} y={32} r={6} />
        <Eye x={61} y={32} r={2.2} />
        <P f={K.navy} d="M66 30 C74 30 76 38 70 42 C70 38 68 36 66 36 Z" />
        <B c={K.greyD} w={2} d="M48 72 l-2 4 M54 72 l2 4" />
      </g>
    </>
  ),
  'bird-eagle': (
    <g className="a-bob">
      <P f={K.brown} d="M42 46 C32 36 18 34 6 38 C12 42 14 46 12 50 C18 50 22 54 22 58 C30 56 36 56 42 54 Z" />
      <P f={K.brown} d="M54 46 C64 36 78 34 90 38 C84 42 82 46 84 50 C78 50 74 54 74 58 C66 56 60 56 54 54 Z" />
      <P f={K.brownD} d="M22 58 C30 56 36 56 42 54 V48 C34 50 26 52 18 52 Z M74 58 C66 56 60 56 54 54 V48 C62 50 70 52 78 52 Z" o={0.7} />
      <P f={K.brownD} d="M40 44 C40 36 56 36 56 44 V64 C56 70 52 74 48 74 C44 74 40 70 40 64 Z" />
      <P f={K.white} d="M42 72 L38 84 H58 L54 72 Z" />
      <C f={K.white} x={48} y={34} r={8.5} />
      <P f={K.mustard} d="M45 36 H51 L48 44 Z" />
      <C f={K.navy} x={44.5} y={32} r={1.5} />
      <C f={K.navy} x={51.5} y={32} r={1.5} />
    </g>
  ),
  'bird-swan': (
    <>
      <R f={K.sky} x="6" y="76" w="84" h="12" r="6" o={0.6} />
      <g className="a-bob">
        <P f={K.white} d="M14 56 C24 60 30 58 40 60 H62 C72 60 80 64 80 70 C80 76 70 80 52 80 H36 C24 80 16 70 14 56 Z" />
        <P f={K.white} d="M60 62 C58 48 54 40 56 32 C58 22 70 20 72 28 C73 32 70 34 67 32 C64 30 62 34 63 40 C64 48 68 54 68 62 Z" />
        <P f={K.orange} d="M71 25 L80 29 L71 31 Z" />
        <C f={K.navy} x={67} y={25.5} r={1.5} />
        <P f={K.grey} d="M30 64 C38 56 52 58 56 66 C48 72 36 72 30 64 Z" />
        <P f={K.grey} d="M16 70 H80 C78 76 68 80 52 80 H36 C26 80 18 76 16 70 Z" o={0.5} />
      </g>
    </>
  ),
  'bird-flamingo': (
    <>
      <Shadow y={92} rx={18} />
      <g className="a-sway">
        <B c={K.coral} w={2.4} d="M50 60 V90 M50 72 L42 66 L50 64" />
        <P f={K.rose} d="M30 52 C30 42 40 38 52 40 C62 42 68 48 66 56 C64 62 56 64 46 62 C38 62 30 60 30 52 Z" />
        <P f={K.coral} d="M30 52 L22 48 L26 56 Z" />
        <P f={K.coral} d="M38 50 C44 46 54 48 56 54 C50 58 42 56 38 50 Z" />
        <P f={K.rose} d="M60 44 C64 34 62 24 56 18 C52 14 54 8 60 8 C66 8 68 14 66 18 C62 26 66 36 64 46 Z" />
        <P f={K.white} d="M64 11 C70 11 73 17 69 22 L66 18 Z" />
        <P f={K.navy} d="M69 19 C71 20 71 22 69 23 L67.5 21 Z" />
        <C f={K.navy} x={60} y={11} r={1.2} />
      </g>
    </>
  ),
  'bird-peacock': (
    <>
      <g className="a-pulse">
        <P f={K.green} d="M48 70 C20 70 8 50 12 32 C20 14 40 8 48 8 C56 8 76 14 84 32 C88 50 76 70 48 70 Z" />
        {[
          [24, 34],
          [34, 20],
          [48, 15],
          [62, 20],
          [72, 34],
          [30, 52],
          [66, 52],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <C f={K.mustard} x={x} y={y} r={4.5} />
            <C f={K.blue} x={x} y={y} r={2.2} />
          </g>
        ))}
      </g>
      <P f={K.blue} d="M40 84 C36 72 38 54 46 46 C44 38 46 30 50 30 C54 30 56 36 54 42 C60 50 62 70 56 84 Z" />
      <P f={K.navy} d="M48 84 C46 70 48 56 54 46 C60 54 62 70 56 84 Z" o={0.35} />
      <B c={K.blue} w={1.4} d="M50 30 V23 M48 30 L45 24 M52 30 L55 24" />
      <C f={K.sky} x={50} y={22} r={1.6} />
      <C f={K.sky} x={44.6} y={23.4} r={1.6} />
      <C f={K.sky} x={55.4} y={23.4} r={1.6} />
      <P f={K.mustard} d="M53 34 L58 36 L53 37 Z" />
      <C f={K.white} x={51} y={34} r={1.6} />
      <B c={K.greyD} w={2} d="M46 84 v6 M52 84 v6" />
    </>
  ),
  orange: (
    <>
      <Shadow y={86} rx={26} />
      <g className="a-bob">
        <C f={K.orange} x={48} y={52} r={28} />
        <P f={K.orangeD} d="M76 52 C76 68 64 80 48 80 C60 74 66 64 66 52 C66 40 60 30 48 24 C64 24 76 36 76 52 Z" o={0.5} />
        <C f={K.white} x={36} y={42} r={4} o={0.5} />
        <R f={K.brownD} x="46" y="20" w="4" h="8" r="2" />
        <P f={K.green} d="M50 24 C54 14 64 12 70 14 C66 22 58 26 50 24 Z" />
      </g>
    </>
  ),
  pink: (
    <>
      <g className="a-bob">
        <P f={K.tan} d="M32 50 H64 L48 90 Z" />
        <P f={K.mustardD} d="M36 58 L60 58 L58 63 L38 63 Z M40 68 L56 68 L54 73 L42 73 Z" o={0.5} />
        <C f={K.rose} x={48} y={36} r={18} />
        <P f={K.rose} d="M30 40 H66 V50 C62 54 58 50 56 54 C52 50 48 56 44 52 C40 56 36 50 30 52 Z" />
        <P f={K.coral} d="M48 18 C58 18 66 26 66 36 C62 30 56 26 48 26 Z" o={0.4} />
        <C f={K.red} x={48} y={16} r={4} />
        <C f={K.white} x={40} y={30} r={3} o={0.6} />
      </g>
    </>
  ),
  purple: (
    <g className="a-sway">
      <R f={K.brownD} x="46" y="10" w="4" h="12" r="2" />
      <P f={K.green} d="M50 16 C56 8 66 8 72 12 C66 20 58 22 50 16 Z" />
      {[
        [40, 28],
        [52, 28],
        [34, 40],
        [46, 40],
        [58, 40],
        [40, 52],
        [52, 52],
        [46, 64],
        [34, 52],
        [58, 52],
        [46, 76],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <C f={K.purple} x={x} y={y} r={7} />
          <C f={K.white} x={x - 2.5} y={y - 2.5} r={1.6} o={0.5} />
        </g>
      ))}
    </g>
  ),
  grey: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-wag">
        <B c={K.rose} w={2} d="M72 76 C82 76 88 68 84 60" />
      </g>
      <P f={K.grey} d="M22 80 C22 62 36 54 52 54 C66 54 74 64 74 76 C74 80 72 82 68 82 H26 C23 82 22 81 22 80 Z" />
      <C f={K.grey} x={30} y={54} r={13} />
      <C f={K.grey} x={22} y={40} r={8} />
      <C f={K.rose} x={22} y={40} r={4.5} />
      <C f={K.grey} x={40} y={42} r={8} />
      <C f={K.rose} x={40} y={42} r={4.5} />
      <C f={K.rose} x={17.5} y={60} r={2.5} />
      <g className="a-blink">
        <Eye x={28} y={54} r={2.2} />
      </g>
      <R f={K.greyD} x="22" y="72" w="52" h="10" o={0.4} />
    </>
  ),
  grandmother: (
    <>
      <C f={K.grey} x={48} y={18} r={6.5} />
      <Bust x={48} y={36} s={1} shirt={K.lilac} hair={K.grey} style="short" />
      <C f={K.white} x={43.5} y={36.5} r={3.8} o={0.4} />
      <C f={K.white} x={52.5} y={36.5} r={3.8} o={0.4} />
      <B c={K.navy} w={1.2} d="M39.7 36.5 a3.8 3.8 0 1 0 7.6 0 a3.8 3.8 0 1 0 -7.6 0 M48.7 36.5 a3.8 3.8 0 1 0 7.6 0 a3.8 3.8 0 1 0 -7.6 0 M47.3 36.5 h1.4" />
      <P f={K.purple} d="M30 58 L48 72 L66 58 L60 56 L48 64 L36 56 Z" />
    </>
  ),
  grandfather: (
    <>
      <Bust x={44} y={36} s={1} shirt={K.sky} hair={K.grey} style="bald" />
      <P f={K.grey} d="M38 42 C40 40 43 40 44 42 C45 40 48 40 50 42 C48 45 45 44 44 43 C43 44 40 45 38 42 Z" />
      <C f={K.white} x={39.5} y={36.5} r={3.8} o={0.4} />
      <C f={K.white} x={48.5} y={36.5} r={3.8} o={0.4} />
      <B c={K.navy} w={1.2} d="M35.7 36.5 a3.8 3.8 0 1 0 7.6 0 a3.8 3.8 0 1 0 -7.6 0 M44.7 36.5 a3.8 3.8 0 1 0 7.6 0 a3.8 3.8 0 1 0 -7.6 0 M43.3 36.5 h1.4" />
      <B c={K.brown} w={4} d="M78 88 V60 C78 52 88 52 88 58" />
    </>
  ),
  son: (
    <>
      <Bust x={48} y={44} s={0.85} shirt={K.sage} hair={K.brown} style="short" />
      <P f={K.coral} d="M37 40 C37 30 42 26 48 26 C54 26 59 30 59 40 Z" />
      <R f={K.red} x="54" y="37" w="16" h="4" r="2" />
    </>
  ),
  daughter: (
    <>
      <C f={K.brownD} x={32} y={40} r={6} />
      <C f={K.brownD} x={64} y={40} r={6} />
      <C f={K.coral} x={35} y={36} r={2.4} />
      <C f={K.coral} x={61} y={36} r={2.4} />
      <Bust x={48} y={44} s={0.85} shirt={K.coral} hair={K.brownD} style="short" />
    </>
  ),
};
