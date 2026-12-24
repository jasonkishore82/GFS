import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Food and drinks, fruits and vegetables, clothes.
export default {
  rice: (
    <>
      <Shadow y={80} rx={30} />
      <P f={K.white} d="M22 44 C26 30 70 30 74 44 Z" />
      <C f={K.cream} x={36} y={40} r={3} />
      <C f={K.cream} x={50} y={36} r={3} />
      <C f={K.cream} x={60} y={41} r={3} />
      <P f={K.sky} d="M16 46 H80 C80 66 66 78 48 78 C30 78 16 66 16 46 Z" />
      <P f={K.blue} d="M16 46 H80 C80 50 79 53 78 56 H18 C17 53 16 50 16 46 Z" />
      <g className="a-steam">
        <R f={K.grey} x="44" y="14" w="4" h="12" r="2" o={0.7} />
      </g>
      <B d="M62 16 L70 46" c={K.brown} w={3} />
      <B d="M68 14 L74 44" c={K.brown} w={3} />
    </>
  ),
  soup: (
    <>
      <Shadow y={80} rx={32} />
      <P f={K.coral} d="M14 44 H82 C82 64 68 78 48 78 C28 78 14 64 14 44 Z" />
      <E f={K.orange} x={48} y={44} rx={34} ry={7} />
      <C f={K.lime} x={40} y={44} r={2.5} />
      <C f={K.white} x={55} y={43} r={2} />
      <R f={K.redD} x="14" y="54" w="68" h="4" o={0.35} />
      <g className="a-steam">
        <R f={K.grey} x="36" y="16" w="4" h="14" r="2" o={0.7} />
      </g>
      <g className="a-steam" style={{ animationDelay: '-1.4s' }}>
        <R f={K.grey} x="54" y="18" w="4" h="12" r="2" o={0.7} />
      </g>
      <P f={K.greyD} d="M70 14 L78 16 L66 46 L62 45 Z" />
    </>
  ),
  meat: (
    <>
      <Shadow y={80} rx={30} />
      <P f={K.red} d="M22 46 C22 30 40 22 56 26 C72 30 78 46 70 58 C62 70 40 74 30 66 C24 62 22 54 22 46 Z" />
      <P f={K.coral} d="M30 46 C30 36 42 30 54 32 C66 34 70 44 64 52 C58 60 42 62 36 58 C32 55 30 51 30 46 Z" />
      <P f={K.cream} d="M44 40 C48 36 56 38 56 44 C56 50 48 52 44 48 C42 46 42 42 44 40 Z" />
      <R f={K.cream} x="66" y="58" w="18" h="6" r="3" transform="rotate(30 66 58)" />
      <C f={K.cream} x={84} y={70} r={5} />
    </>
  ),
  juice: (
    <>
      <Shadow y={84} rx={22} />
      <P f={K.skyL} d="M28 28 H68 L64 82 H32 Z" />
      <P f={K.orange} d="M30 42 H66 L63 80 H33 Z" />
      <R f={K.white} x="36" y="46" w="4" h="26" r="2" o={0.6} />
      <B d="M54 12 L58 50" c={K.coral} w={4} />
      <g className="a-spin" style={{ animationDuration: '9s' }}>
        <C f={K.mustard} x={68} y={30} r={10} />
        <C f={K.mustardD} x={68} y={30} r={7} />
        <L d="M68 23 V37 M61 30 H75" c={K.mustard} w={1.5} />
      </g>
    </>
  ),
  salt: (
    <>
      <Shadow y={84} rx={20} />
      <P f={K.white} d="M32 34 H64 L66 82 H30 Z" />
      <R f={K.grey} x="30" y="56" w="36" h="10" />
      <P f={K.greyD} d="M32 34 C32 18 64 18 64 34 Z" />
      <C f={K.white} x={42} y={26} r={1.6} />
      <C f={K.white} x={48} y={23} r={1.6} />
      <C f={K.white} x={54} y={26} r={1.6} />
      <g className="a-fall">
        <C f={K.greyD} x={48} y={12} r={1.4} />
      </g>
    </>
  ),

  banana: (
    <g className="a-rock">
      <P f={K.mustard} d="M18 30 C22 62 50 78 80 66 C84 64 84 60 80 60 C56 64 36 52 28 28 Z" />
      <P f={K.mustardD} d="M24 40 C32 58 50 68 74 64 C56 72 34 62 24 40 Z" />
      <P f={K.brownD} d="M16 24 L26 22 L28 30 L18 32 Z" />
      <C f={K.brownD} x={81} y={63} r={2.5} />
    </g>
  ),
  'fruit-orange': (
    <>
      <Shadow y={84} rx={26} />
      <C f={K.orange} x={48} y={52} r={30} />
      <P f={K.orangeD} d="M48 82 C64 82 78 68 78 52 C70 66 60 74 48 82 Z" />
      <C f={K.white} x={36} y={40} r={4} o={0.5} />
      <g className="a-flutter">
        <P f={K.green} d="M50 24 C54 12 68 10 72 14 C68 24 58 26 50 24 Z" />
      </g>
      <R f={K.brownD} x="46" y="18" w="4" h="8" r="2" />
    </>
  ),
  lemon: (
    <>
      <Shadow y={80} rx={28} />
      <P f={K.mustard} d="M14 50 C14 34 30 24 48 24 C66 24 82 34 82 50 C82 66 66 76 48 76 C30 76 14 66 14 50 Z" />
      <P f={K.mustard} d="M10 50 L18 44 L18 56 Z M86 50 L78 44 L78 56 Z" />
      <P f={K.mustardD} d="M24 62 C34 72 62 72 72 62 C62 66 34 66 24 62 Z" />
      <E f={K.white} x={36} y={38} rx={6} ry={3} o={0.5} />
      <g className="a-flutter">
        <P f={K.green} d="M50 26 C56 14 70 14 72 18 C66 26 58 28 50 26 Z" />
      </g>
    </>
  ),
  strawberry: (
    <g className="a-bob">
      <P f={K.red} d="M20 36 C20 26 76 26 76 36 C76 56 60 80 48 84 C36 80 20 56 20 36 Z" />
      <P f={K.redD} d="M48 84 C60 80 76 56 76 36 C70 58 60 74 48 84 Z" />
      {[[34, 42], [48, 40], [62, 42], [40, 56], [56, 56], [48, 70]].map(([x, y]) => (
        <E key={`${x}${y}`} f={K.mustard} x={x} y={y} rx={1.4} ry={2.2} />
      ))}
      <P f={K.green} d="M24 32 L36 22 L42 30 L48 18 L54 30 L60 22 L72 32 C60 36 36 36 24 32 Z" />
      <R f={K.greenD} x="46" y="10" w="4" h="12" r="2" />
    </g>
  ),
  grapes: (
    <g className="a-swing">
      <R f={K.brownD} x="46" y="8" w="4" h="14" r="2" />
      <P f={K.green} d="M50 16 C58 8 72 10 74 16 C66 22 56 22 50 16 Z" />
      {[[36, 30], [48, 28], [60, 30], [30, 42], [42, 42], [54, 42], [66, 42], [36, 54], [48, 54], [60, 54], [42, 66], [54, 66], [48, 78]].map(([x, y]) => (
        <C key={`${x}${y}`} f={K.purple} x={x} y={y} r={7} />
      ))}
      {[[34, 28], [46, 40], [58, 52], [46, 64]].map(([x, y]) => (
        <C key={`h${x}${y}`} f={K.lilac} x={x} y={y} r={2} />
      ))}
    </g>
  ),
  pear: (
    <>
      <Shadow y={84} rx={22} />
      <P f={K.lime} d="M48 18 C58 18 60 30 60 38 C60 44 74 50 74 64 C74 78 62 84 48 84 C34 84 22 78 22 64 C22 50 36 44 36 38 C36 30 38 18 48 18 Z" />
      <P f={K.green} d="M48 84 C62 84 74 78 74 64 C70 74 60 80 48 84 Z" o={0.6} />
      <E f={K.white} x={36} y={58} rx={4} ry={7} o={0.4} />
      <R f={K.brownD} x="46" y="8" w="4" h="12" r="2" />
      <g className="a-flutter">
        <P f={K.green} d="M50 14 C56 4 68 4 70 8 C64 16 56 16 50 14 Z" />
      </g>
    </>
  ),
  tomato: (
    <>
      <Shadow y={84} rx={28} />
      <P f={K.red} d="M16 52 C16 34 30 26 48 26 C66 26 80 34 80 52 C80 70 66 82 48 82 C30 82 16 70 16 52 Z" />
      <P f={K.redD} d="M48 82 C66 82 80 70 80 52 C74 68 62 78 48 82 Z" />
      <C f={K.white} x={32} y={42} r={4} o={0.4} />
      <P f={K.green} d="M30 30 L42 28 L48 18 L54 28 L66 30 L56 34 L48 32 L40 34 Z" />
    </>
  ),
  potato: (
    <>
      <Shadow y={80} rx={32} />
      <P f={K.tan} d="M14 52 C12 36 30 28 48 30 C70 32 86 40 84 56 C82 70 64 76 46 74 C28 72 16 66 14 52 Z" />
      <P f={K.brown} d="M46 74 C64 76 82 70 84 56 C76 66 62 70 46 74 Z" o={0.5} />
      <C f={K.brown} x={34} y={46} r={2} />
      <C f={K.brown} x={56} y={42} r={2} />
      <C f={K.brown} x={66} y={56} r={2} />
      <C f={K.brown} x={40} y={60} r={1.6} />
    </>
  ),
  carrot: (
    <g className="a-sway">
      <P f={K.orange} d="M34 30 C40 26 56 26 62 30 C60 52 54 74 48 86 C42 74 36 52 34 30 Z" />
      <P f={K.orangeD} d="M48 86 C54 74 60 52 62 30 C58 52 54 70 48 86 Z" />
      <L d="M40 42 H46 M50 52 H56 M42 62 H47" c={K.orangeD} w={1.6} />
      <P f={K.green} d="M44 28 C38 14 40 8 44 8 C46 14 48 20 48 28 Z" />
      <P f={K.green} d="M48 28 C50 12 56 8 60 10 C58 18 54 24 50 28 Z" />
      <P f={K.greenD} d="M46 28 C40 20 32 18 30 20 C34 26 40 28 46 28 Z" />
    </g>
  ),
  onion: (
    <>
      <Shadow y={84} rx={26} />
      <P f={K.lilac} d="M48 22 C54 34 78 40 78 60 C78 76 64 84 48 84 C32 84 18 76 18 60 C18 40 42 34 48 22 Z" />
      <P f={K.purple} d="M48 84 C64 84 78 76 78 60 C72 74 60 80 48 84 Z" />
      <L d="M48 30 C40 46 36 62 42 82 M48 30 C56 46 60 62 54 82" c={K.purple} w={1.4} />
      <P f={K.green} d="M44 24 L46 6 L50 6 L52 24 Z" />
      <B d="M44 86 V90 M48 86 V91 M52 86 V90" c={K.tan} w={1.6} />
    </>
  ),
  lettuce: (
    <>
      <Shadow y={84} rx={32} />
      <C f={K.greenD} x={48} y={54} r={30} />
      <P f={K.green} d="M20 56 C18 36 34 24 48 26 C40 36 38 50 44 82 C30 80 22 70 20 56 Z" />
      <P f={K.green} d="M76 56 C78 36 62 24 48 26 C56 36 58 50 52 82 C66 80 74 70 76 56 Z" />
      <P f={K.lime} d="M48 30 C56 40 56 70 48 82 C40 70 40 40 48 30 Z" />
      <L d="M48 36 V78" c={K.white} w={1.4} o={0.7} />
    </>
  ),

  shirt: (
    <g className="a-sway">
      <P f={K.sky} d="M34 16 L22 20 L8 38 L18 46 L26 38 V84 H70 V38 L78 46 L88 38 L74 20 L62 16 C58 22 38 22 34 16 Z" />
      <P f={K.white} d="M34 16 L48 28 L44 34 Z M62 16 L48 28 L52 34 Z" />
      <R f={K.blue} x="46.5" y="30" w="3" h="54" o={0.3} />
      <C f={K.navy} x={48} y={42} r={1.5} />
      <C f={K.navy} x={48} y={54} r={1.5} />
      <C f={K.navy} x={48} y={66} r={1.5} />
      <R f={K.skyL} x="56" y="44" w="9" h="8" r="1" />
    </g>
  ),
  't-shirt': (
    <g className="a-sway">
      <P f={K.coral} d="M34 18 L20 22 L8 38 L20 46 L26 40 V82 H70 V40 L76 46 L88 38 L76 22 L62 18 C58 26 38 26 34 18 Z" />
      <P f={K.red} d="M34 18 C38 26 58 26 62 18 C58 22 38 22 34 18 Z" />
      <C f={K.white} x={48} y={54} r={9} o={0.85} />
      <P f={K.coral} d="M44 54 L48 48 L52 54 L48 60 Z" />
    </g>
  ),
  trousers: (
    <g className="a-sway">
      <R f={K.navy} x="26" y="12" w="44" h="10" r="2" />
      <P f={K.blue} d="M26 22 H70 L74 86 H54 L48 40 L42 86 H22 Z" />
      <P f={K.navy} d="M48 22 V40" />
      <L d="M48 22 V38" c={K.navy} w={1.5} />
      <L d="M32 30 C36 34 40 34 42 30 M54 30 C56 34 60 34 64 30" c={K.sky} w={1.2} />
      <R f={K.mustard} x="46" y="14" w="4" h="6" r="1" />
    </g>
  ),
  dress: (
    <g className="a-sway">
      <P f={K.purple} d="M38 14 H58 L60 36 H36 Z" />
      <P f={K.purple} d="M36 14 C40 20 56 20 60 14 L64 14 L62 24 H34 L32 14 Z" />
      <R f={K.mustard} x="34" y="36" w="28" h="5" r="2" />
      <P f={K.lilac} d="M36 41 H60 L80 84 H16 Z" />
      <P f={K.purple} d="M48 41 L56 84 H40 Z" o={0.35} />
      <C f={K.white} x={30} y={70} r={2} o={0.7} />
      <C f={K.white} x={66} y={64} r={2} o={0.7} />
      <C f={K.white} x={50} y={56} r={2} o={0.7} />
    </g>
  ),
  skirt: (
    <g className="a-sway">
      <R f={K.redD} x="28" y="22" w="40" h="8" r="2" />
      <P f={K.red} d="M28 30 H68 L82 76 H14 Z" />
      <P f={K.redD} d="M38 30 L32 76 H40 Z M58 30 L64 76 H56 Z M48 30 L48 76 H44 Z" o={0.45} />
      <R f={K.white} x="14" y="70" w="68" h="6" o={0.4} />
    </g>
  ),
  jacket: (
    <g className="a-sway">
      <P f={K.green} d="M36 14 L22 18 L10 34 L14 80 H26 V40 L30 84 H66 L70 40 V80 H82 L86 34 L74 18 L60 14 L48 30 Z" />
      <P f={K.greenD} d="M36 14 L48 30 L42 50 L32 30 Z M60 14 L48 30 L54 50 L64 30 Z" />
      <R f={K.mustard} x="46.5" y="30" w="3" h="54" />
      <R f={K.greenD} x="32" y="58" w="10" h="8" r="1" />
      <R f={K.greenD} x="54" y="58" w="10" h="8" r="1" />
    </g>
  ),
  coat: (
    <g className="a-sway">
      <P f={K.brown} d="M36 12 L22 16 L12 32 L14 70 H26 V40 L26 88 H70 V40 V70 H82 L84 32 L74 16 L60 12 L48 26 Z" />
      <P f={K.brownD} d="M36 12 L48 26 L40 44 L30 28 Z M60 12 L48 26 L56 44 L66 28 Z" />
      <R f={K.brownD} x="46" y="26" w="4" h="62" o={0.5} />
      <C f={K.mustard} x={42} y={50} r={2.2} />
      <C f={K.mustard} x={54} y={50} r={2.2} />
      <C f={K.mustard} x={42} y={64} r={2.2} />
      <C f={K.mustard} x={54} y={64} r={2.2} />
      <R f={K.brownD} x="26" y="52" w="44" h="5" o={0.6} />
    </g>
  ),
  shoes: (
    <>
      <Shadow y={82} rx={40} />
      <g className="a-step" style={{ animationDelay: '-0.8s' }}>
        <P f={K.sky} d="M30 50 C30 38 38 32 44 32 L52 38 C58 42 68 44 76 46 C86 48 90 52 90 60 V64 H30 Z" />
        <R f={K.white} x="30" y="60" w="60" h="8" r="3" />
        <L d="M46 40 L54 38 M48 46 L57 44" c={K.white} w={1.8} />
      </g>
      <g className="a-step">
        <P f={K.coral} d="M6 62 C6 48 14 42 22 42 L30 48 C36 52 48 54 56 56 C66 58 70 62 70 70 V74 H6 Z" />
        <R f={K.white} x="6" y="70" w="64" h="9" r="3" />
        <R f={K.red} x="6" y="56" w="12" h="14" r="2" />
        <L d="M24 50 L32 48 M26 56 L35 54" c={K.white} w={1.8} />
      </g>
    </>
  ),
  socks: (
    <>
      <g className="a-swing">
        <P f={K.mustard} d="M22 12 H40 V52 C40 58 44 62 48 66 C52 72 48 80 40 80 C34 80 30 76 26 70 C22 64 22 58 22 52 Z" />
        <R f={K.red} x="22" y="12" w="18" h="8" />
        <R f={K.red} x="22" y="30" w="18" h="5" />
      </g>
      <g className="a-swing" style={{ animationDelay: '-1.5s' }}>
        <P f={K.sky} d="M56 18 H74 V56 C74 62 78 66 82 70 C86 76 82 84 74 84 C68 84 64 80 60 74 C56 68 56 62 56 56 Z" />
        <R f={K.navy} x="56" y="18" w="18" h="8" />
        <R f={K.navy} x="56" y="36" w="18" h="5" />
      </g>
    </>
  ),
  hat: (
    <>
      <Shadow y={76} rx={36} />
      <g className="a-tilt">
        <E f={K.brownD} x={48} y={64} rx={40} ry={10} />
        <P f={K.brown} d="M28 64 C28 36 32 26 48 26 C64 26 68 36 68 64 Z" />
        <R f={K.red} x="28" y="52" w="40" h="8" />
        <E f={K.brownD} x={48} y={30} rx={10} ry={3} o={0.5} />
      </g>
    </>
  ),
  scarf: (
    <g className="a-sway">
      <P f={K.red} d="M22 26 C22 16 74 16 74 26 C74 38 60 42 48 42 C36 42 22 38 22 26 Z" />
      <P f={K.cream} d="M30 26 C30 22 66 22 66 26 C66 32 58 34 48 34 C38 34 30 32 30 26 Z" />
      <P f={K.red} d="M54 36 L68 38 L64 82 L52 80 Z" />
      <R f={K.white} x="52" y="50" w="14" h="4" transform="rotate(4 52 50)" />
      <R f={K.white} x="51" y="62" w="14" h="4" transform="rotate(4 51 62)" />
      <B d="M54 82 V88 M58 82 V89 M62 83 V89" c={K.red} w={2} />
    </g>
  ),
  gloves: (
    <>
      <g className="a-wave">
        <P f={K.purple} d="M14 46 C12 40 18 36 22 42 V26 C22 22 28 22 28 26 V40 V20 C28 16 34 16 34 20 V40 V22 C34 18 40 18 40 22 V42 V28 C40 24 46 24 46 28 V58 C46 68 40 72 30 72 C22 72 18 64 14 46 Z" />
        <R f={K.lilac} x="20" y="70" w="22" h="12" r="2" />
      </g>
      <g className="a-wave" style={{ animationDelay: '-1.3s' }}>
        <P f={K.purple} d="M82 46 C84 40 78 36 74 42 V26 C74 22 68 22 68 26 V40 V20 C68 16 62 16 62 20 V40 V22 C62 18 56 18 56 22 V42 V28 C56 24 50 24 50 28 V58 C50 68 56 72 66 72 C74 72 78 64 82 46 Z" />
        <R f={K.lilac} x="54" y="70" w="22" h="12" r="2" />
      </g>
    </>
  ),
};
