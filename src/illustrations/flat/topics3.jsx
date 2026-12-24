import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Sports and hobbies, school and office things, home and kitchen, nature, hungry and thirsty.
export default {
  football: (
    <>
      <Shadow y={84} rx={24} />
      <g className="a-bounce">
        <C f={K.white} x={48} y={46} r={28} />
        <P f={K.navy} d="M48 34 L59 42 L55 55 H41 L37 42 Z" />
        <P f={K.navy} d="M48 18 C42 18 36 20 32 24 L37 30 L48 26 L59 30 L64 24 C60 20 54 18 48 18 Z" o={0.9} />
        <P f={K.navy} d="M22 54 C24 62 28 68 34 72 L38 66 L34 58 Z" />
        <P f={K.navy} d="M74 54 C72 62 68 68 62 72 L58 66 L62 58 Z" />
        <L d="M48 26 V34 M37 42 L29 39 M59 42 L67 39 M41 55 L36 61 M55 55 L60 61" c={K.greyD} w={1.2} />
      </g>
    </>
  ),
  tennis: (
    <>
      <g className="a-swing" style={{ transformOrigin: '30% 90%' }}>
        <E f={K.navy} x={38} y={34} rx={20} ry={24} />
        <E f={K.skyL} x={38} y={34} rx={15} ry={19} />
        <L d="M28 22 V46 M33 16 V52 M38 15 V53 M43 16 V52 M48 22 V46 M24 28 H52 M23 34 H53 M24 40 H52" c={K.white} w={1} />
        <R f={K.coral} x="35" y="56" w="6" h="26" r="3" />
      </g>
      <g className="a-bounce">
        <C f={K.lime} x={70} y={56} r={10} />
        <L d="M62 50 C68 54 68 60 62 64 M78 50 C72 54 72 60 78 64" c={K.white} w={1.6} />
      </g>
    </>
  ),
  basketball: (
    <>
      <R f={K.white} x="54" y="10" w="34" h="24" r="2" />
      <R f={K.red} x="64" y="18" w="14" h="10" o={0.5} />
      <R f={K.coral} x="60" y="34" w="22" h="4" r="2" />
      <L d="M62 38 L66 50 M71 38 V50 M80 38 L76 50" c={K.white} w={1.4} />
      <g className="a-bounce">
        <C f={K.orange} x={34} y={60} r={20} />
        <L d="M14 60 H54 M34 40 V80 M20 46 C28 52 28 68 20 74 M48 46 C40 52 40 68 48 74" c={K.brownD} w={1.6} />
      </g>
    </>
  ),
  swimming: (
    <>
      <R f={K.sky} x="6" y="44" w="84" h="42" r="4" />
      <C f={K.skin} x={42} y={46} r={8} />
      <P f={K.coral} d="M34 44 C34 36 50 36 50 44 Z" />
      <g className="a-arm">
        <B d="M48 48 C56 36 66 32 74 38" c={K.skin} w={5} />
      </g>
      <g className="a-ripple">
        <B d="M8 54 C16 50 24 58 32 54 C40 50 48 58 56 54 C64 50 72 58 80 54 C84 52 88 54 88 54" c={K.white} w={2} />
        <B d="M8 70 C16 66 24 74 32 70 C40 66 48 74 56 70 C64 66 72 74 80 70" c={K.skyL} w={2} />
      </g>
    </>
  ),
  cycling: (
    <>
      <Shadow y={84} rx={38} />
      <g className="a-drive">
        <C f={K.navy} x={24} y={66} r={14} />
        <C f={K.navy} x={72} y={66} r={14} />
        <C f={K.white} x={24} y={66} r={10} />
        <C f={K.white} x={72} y={66} r={10} />
        <B d="M24 66 L40 44 H64 L72 66 M40 44 L50 66 H24 M64 44 L60 34" c={K.green} w={3} />
        <B d="M50 66 L56 44" c={K.green} w={3} />
        <C f={K.skin} x={52} y={18} r={6} />
        <P f={K.mustard} d="M46 16 C46 8 58 8 58 16 Z" />
        <B d="M52 24 L44 42 M50 30 L60 34 M44 42 L50 56" c={K.coral} w={4} />
      </g>
    </>
  ),
  skiing: (
    <>
      <P f={K.skyL} d="M6 86 L90 50 V86 Z" />
      <g className="a-drive" style={{ animationDuration: '3s' }}>
        <C f={K.skin} x={40} y={26} r={6} />
        <P f={K.red} d="M34 24 C34 16 46 16 46 24 Z" />
        <P f={K.blue} d="M34 32 H46 L50 50 H38 Z" />
        <B d="M40 50 L36 64 M46 50 L52 62" c={K.navy} w={4} />
        <B d="M22 70 L62 56" c={K.coral} w={3} />
        <B d="M30 72 L70 58" c={K.coral} w={3} />
        <B d="M34 36 L24 62 M48 36 L60 54" c={K.greyD} w={1.6} />
      </g>
    </>
  ),
  music: (
    <g className="a-bob">
      <R f={K.navy} x="30" y="16" w="44" h="8" r="2" transform="rotate(-8 30 16)" />
      <R f={K.navy} x="30" y="22" w="5" h="44" r="2" />
      <R f={K.navy} x="69" y="16" w="5" h="44" r="2" />
      <E f={K.purple} x={26} y={68} rx={10} ry={8} />
      <E f={K.purple} x={65} y={62} rx={10} ry={8} />
      <g className="a-float">
        <C f={K.coral} x={14} y={30} r={4} />
        <R f={K.coral} x="16" y="14" w="2.5" h="16" r="1" />
      </g>
    </g>
  ),
  guitar: (
    <g className="a-rock">
      <R f={K.brownD} x="56" y="6" w="12" h="14" r="2" transform="rotate(35 62 13)" />
      <B d="M58 18 L40 46" c={K.brownD} w={6} />
      <C f={K.orange} x={34} y={60} r={18} />
      <C f={K.orange} x={46} y={44} r={12} />
      <P f={K.orangeD} d="M16 62 C18 74 28 80 38 78 C28 74 20 68 16 62 Z" />
      <C f={K.brownD} x={38} y={55} r={5} />
      <R f={K.brownD} x="24" y="66" w="16" h="4" r="1" transform="rotate(-55 32 68)" />
      <L d="M60 14 L30 64 M62 16 L32 66" c={K.cream} w={0.8} />
    </g>
  ),
  painting: (
    <>
      <B d="M30 84 L40 20 M66 84 L56 20 M48 84 V60" c={K.brownD} w={3} />
      <R f={K.white} x="22" y="16" w="52" h="44" r="2" />
      <C f={K.mustard} x={60} y={28} r={6} />
      <P f={K.green} d="M22 60 L36 40 L48 52 L56 44 L74 60 Z" />
      <P f={K.sky} d="M22 16 H74 V30 C60 30 40 36 22 30 Z" o={0.5} />
      <g className="a-dab">
        <B d="M78 38 L62 52" c={K.brown} w={3} />
        <C f={K.coral} x={62} y={52} r={3} />
      </g>
    </>
  ),
  dancing: (
    <g className="a-rock">
      <C f={K.skin} x={48} y={16} r={7} />
      <P f={K.navy} d="M41 14 C41 6 55 6 55 14 Z" />
      <P f={K.coral} d="M42 24 H54 L68 66 H28 Z" />
      <B d="M42 28 L26 18 M54 28 L70 38" c={K.skin} w={4} />
      <B d="M42 66 L36 84 M54 66 L64 80" c={K.skin} w={4} />
      <g className="a-float">
        <C f={K.purple} x={78} y={18} r={3.5} />
        <R f={K.purple} x="80" y="6" w="2" h="12" r="1" />
      </g>
    </g>
  ),
  photography: (
    <>
      <Shadow y={82} rx={36} />
      <R f={K.navy} x="12" y="30" w="72" h="48" r="6" />
      <R f={K.navy} x="32" y="22" w="22" h="12" r="3" />
      <R f={K.greyD} x="12" y="42" w="72" h="6" />
      <C f={K.greyD} x={48} y={54} r={17} />
      <C f={K.blue} x={48} y={54} r={12} />
      <C f={K.skyL} x={44} y={50} r={3.5} />
      <R f={K.coral} x="68" y="26" w="10" h="6" r="2" />
      <g className="a-pulse">
        <C f={K.mustard} x={74} y={38} r={2.5} />
      </g>
    </>
  ),
  chess: (
    <>
      <R f={K.brownD} x="8" y="62" w="80" h="22" r="3" />
      {Array.from({ length: 8 }, (_, i) => (
        <R key={i} f={i % 2 ? K.cream : K.brown} x={10 + i * 9.5} y={i % 2 ? 64 : 73} w="9.5" h="9" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <R key={`b${i}`} f={i % 2 ? K.brown : K.cream} x={10 + i * 9.5} y={i % 2 ? 73 : 64} w="9.5" h="9" />
      ))}
      <g className="a-hop">
        <P f={K.navy} d="M28 60 H48 L46 54 H30 Z" />
        <P f={K.navy} d="M32 54 C30 44 32 36 38 30 C34 26 36 20 42 20 C50 22 52 30 48 36 L44 40 C46 44 46 50 44 54 Z" />
        <C f={K.white} x={42} y={26} r={1.5} />
      </g>
      <P f={K.white} d="M58 60 H76 L74 54 H60 Z" />
      <P f={K.white} d="M62 54 C60 46 62 40 64 36 H70 C72 40 74 46 72 54 Z" />
      <C f={K.white} x={67} y={32} r={5} />
    </>
  ),

  pen: (
    <g className="a-draw">
      <R f={K.blue} x="40" y="10" w="14" h="58" r="5" transform="rotate(30 47 39)" />
      <R f={K.navy} x="42" y="10" w="10" h="16" r="3" transform="rotate(30 47 39)" />
      <P f={K.greyD} d="M30 66 L38 72 L26 84 Z" />
      <B d="M60 14 L66 24" c={K.greyD} w={2} />
    </g>
  ),
  pencil: (
    <g className="a-draw">
      <R f={K.mustard} x="42" y="10" w="12" h="56" transform="rotate(30 48 38)" />
      <R f={K.mustardD} x="48" y="10" w="6" h="56" transform="rotate(30 48 38)" />
      <R f={K.rose} x="42" y="4" w="12" h="8" r="2" transform="rotate(30 48 38)" />
      <R f={K.grey} x="42" y="10" w="12" h="5" transform="rotate(30 48 38)" />
      <P f={K.tan} d="M28 66 L39 72 L26 84 Z" />
      <P f={K.navy} d="M28 79 L31 81 L26 84 Z" />
    </g>
  ),
  paper: (
    <>
      <Shadow y={84} rx={28} />
      <R f={K.cream} x="26" y="16" w="44" h="64" r="2" transform="rotate(-6 48 48)" />
      <g className="a-page">
        <P f={K.white} d="M24 14 H62 L72 24 V80 H24 Z" />
        <P f={K.grey} d="M62 14 V24 H72 Z" />
        {[34, 42, 50, 58, 66].map((y) => (
          <R key={y} f={K.skyL} x="30" y={y} w={y === 66 ? 22 : 36} h="2.5" r="1.25" />
        ))}
      </g>
    </>
  ),
  notebook: (
    <>
      <Shadow y={84} rx={28} />
      <R f={K.green} x="24" y="12" w="50" h="70" r="4" />
      <R f={K.greenD} x="24" y="12" w="10" h="70" r="2" />
      {[18, 28, 38, 48, 58, 68].map((y) => (
        <C key={y} f={K.white} x={29} y={y + 2} r={2} />
      ))}
      <R f={K.white} x="42" y="28" w="24" h="12" r="2" />
      <R f={K.green} x="45" y="32" w="18" h="2" r="1" />
      <g className="a-swing">
        <R f={K.coral} x="60" y="10" w="6" h="26" />
        <P f={K.coral} d="M60 36 L63 32 L66 36 Z" />
      </g>
    </>
  ),
  computer: (
    <>
      <Shadow y={86} rx={34} />
      <R f={K.navy} x="12" y="14" w="72" h="48" r="4" />
      <R f={K.sky} x="17" y="19" w="62" h="38" r="2" />
      <g className="a-pulse">
        <R f={K.white} x="24" y="26" w="30" h="4" r="2" />
      </g>
      <R f={K.white} x="24" y="34" w="44" h="3" r="1.5" o={0.7} />
      <R f={K.white} x="24" y="41" w="36" h="3" r="1.5" o={0.7} />
      <R f={K.mustard} x="24" y="48" w="10" h="4" r="2" />
      <R f={K.greyD} x="42" y="62" w="12" h="12" />
      <R f={K.grey} x="28" y="74" w="40" h="8" r="3" />
    </>
  ),
  scissors: (
    <g className="a-open">
      <B d="M30 66 L70 18" c={K.greyD} w={5} />
      <B d="M66 66 L26 18" c={K.grey} w={5} />
      <C f={K.red} x={30} y={72} r={10} />
      <C f={K.white} x={30} y={72} r={5} />
      <C f={K.red} x={66} y={72} r={10} />
      <C f={K.white} x={66} y={72} r={5} />
      <C f={K.navy} x={48} y={43} r={3} />
    </g>
  ),
  ruler: (
    <g className="a-tilt">
      <R f={K.mustard} x="8" y="38" w="80" h="20" r="2" />
      {Array.from({ length: 15 }, (_, i) => (
        <R key={i} f={K.brownD} x={12 + i * 5.2} y="38" w="1.4" h={i % 5 === 0 ? 10 : 6} />
      ))}
      <R f={K.mustardD} x="8" y="52" w="80" h="6" />
    </g>
  ),
  eraser: (
    <>
      <Shadow y={76} rx={30} />
      <g className="a-scribble">
        <P f={K.rose} d="M18 52 L46 24 H78 L50 52 Z" />
        <P f={K.coral} d="M18 52 H50 V68 H18 Z" />
        <P f={K.red} d="M50 52 L78 24 V40 L50 68 Z" />
        <R f={K.sky} x="18" y="56" w="32" h="6" o={0.8} />
      </g>
      <L d="M60 80 C66 76 72 82 78 78" c={K.grey} w={1.6} />
    </>
  ),
  calculator: (
    <>
      <Shadow y={86} rx={24} />
      <R f={K.navy} x="24" y="10" w="48" h="74" r="6" />
      <R f={K.sage} x="30" y="16" w="36" h="16" r="2" />
      <g className="a-pulse">
        <R f={K.navy} x="50" y="21" w="12" h="6" r="1" o={0.6} />
      </g>
      {Array.from({ length: 12 }, (_, i) => (
        <R key={i} f={i % 4 === 3 ? K.coral : K.greyD} x={30 + (i % 4) * 9.4} y={38 + Math.floor(i / 4) * 11} w="7" h="8" r="2" />
      ))}
      <R f={K.mustard} x="30" y="72" w="36" h="7" r="2" />
    </>
  ),

  sofa: (
    <>
      <Shadow y={82} rx={40} />
      <R f={K.green} x="16" y="30" w="64" h="28" r="8" />
      <R f={K.green} x="8" y="44" w="16" h="30" r="6" />
      <R f={K.green} x="72" y="44" w="16" h="30" r="6" />
      <R f={K.sage} x="22" y="54" w="52" h="18" r="4" />
      <R f={K.greenD} x="22" y="66" w="52" h="6" />
      <B d="M14 74 V80 M82 74 V80" c={K.brownD} w={3} />
      <g className="a-bob">
        <R f={K.mustard} x="26" y="38" w="16" h="14" r="4" transform="rotate(-8 34 45)" />
      </g>
    </>
  ),
  cupboard: (
    <>
      <Shadow y={86} rx={34} />
      <R f={K.brown} x="18" y="12" w="60" h="72" r="3" />
      <R f={K.tan} x="22" y="16" w="25" h="58" r="2" />
      <g className="a-open" style={{ transformOrigin: '100% 50%' }}>
        <R f={K.tan} x="49" y="16" w="25" h="58" r="2" />
      </g>
      <R f={K.brownD} x="42" y="40" w="3" h="10" r="1.5" />
      <R f={K.brownD} x="51" y="40" w="3" h="10" r="1.5" />
      <B d="M24 84 V88 M72 84 V88" c={K.brownD} w={3} />
    </>
  ),
  fridge: (
    <>
      <Shadow y={88} rx={26} />
      <R f={K.white} x="26" y="8" w="44" h="78" r="6" />
      <R f={K.grey} x="26" y="34" w="44" h="3" />
      <R f={K.greyD} x="60" y="16" w="3" h="12" r="1.5" />
      <R f={K.greyD} x="60" y="44" w="3" h="18" r="1.5" />
      <g className="a-bob">
        <C f={K.coral} x={38} y={20} r={3} />
        <R f={K.mustard} x="34" y="48" w="8" h="8" r="2" />
      </g>
      <R f={K.skyL} x="30" y="70" w="36" h="12" r="2" />
    </>
  ),
  plate: (
    <>
      <Shadow y={80} rx={36} />
      <E f={K.grey} x={48} y={56} rx={38} ry={20} />
      <E f={K.white} x={48} y={54} rx={36} ry={18} />
      <E f={K.cream} x={48} y={54} rx={24} ry={11} />
      <E f={K.skyL} x={48} y={54} rx={36} ry={18} o={0.25} />
      <B d="M10 30 V50 M6 30 V40 M14 30 V40" c={K.greyD} w={2} />
      <B d="M86 30 V50" c={K.greyD} w={3} />
    </>
  ),
  cup: (
    <>
      <Shadow y={82} rx={30} />
      <E f={K.grey} x={46} y={78} rx={30} ry={5} />
      <P f={K.coral} d="M20 36 H68 L64 72 C62 76 58 78 54 78 H34 C30 78 26 76 24 72 Z" />
      <P f={K.coral} d="M68 42 C82 40 84 60 66 62 L66 56 C76 56 76 46 67 48 Z" />
      <E f={K.brownD} x={44} y={36} rx={24} ry={4} />
      <C f={K.white} x={44} y={54} r={6} o={0.7} />
      <g className="a-steam">
        <R f={K.grey} x="38" y="12" w="4" h="14" r="2" o={0.7} />
      </g>
      <g className="a-steam" style={{ animationDelay: '-1.5s' }}>
        <R f={K.grey} x="50" y="16" w="4" h="12" r="2" o={0.7} />
      </g>
    </>
  ),
  spoon: (
    <g className="a-tilt">
      <E f={K.grey} x={48} y={24} rx={13} ry={17} />
      <E f={K.white} x={44} y={20} rx={4} ry={7} o={0.6} />
      <R f={K.greyD} x="45" y="38" w="6" h="48" r="3" />
    </g>
  ),
  fork: (
    <g className="a-tilt">
      <P f={K.grey} d="M34 10 H38 V30 H42 V10 H46 V30 H50 V10 H54 V30 H58 V10 H62 V34 C62 42 56 44 51 44 H45 C40 44 34 42 34 34 Z" />
      <R f={K.greyD} x="45" y="42" w="6" h="44" r="3" />
    </g>
  ),
  knife: (
    <g className="a-tilt">
      <P f={K.grey} d="M42 8 C56 10 56 34 52 50 H42 Z" />
      <P f={K.white} d="M46 12 C52 16 52 30 50 42 H46 Z" o={0.5} />
      <R f={K.brownD} x="41" y="50" w="12" h="36" r="4" />
      <C f={K.mustard} x={47} y={60} r={1.6} />
      <C f={K.mustard} x={47} y={74} r={1.6} />
    </g>
  ),

  mountain: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="76" r="6" />
      <P f={K.greyD} d="M6 86 L36 30 L58 66 L66 54 L90 86 Z" />
      <P f={K.white} d="M30 41 L36 30 L42 41 L38 38 L34 42 Z" />
      <P f={K.navy} d="M36 30 L58 66 L50 86 L36 50 Z" o={0.15} />
      <P f={K.green} d="M6 86 C24 76 40 80 56 74 C70 70 82 76 90 80 V86 Z" />
      <g className="a-float">
        <P f={K.white} d="M64 24 C60 24 60 18 64 18 C66 12 74 12 76 18 C80 18 80 24 76 24 Z" />
      </g>
    </>
  ),
  river: (
    <>
      <R f={K.green} x="6" y="10" w="84" h="76" r="6" />
      <P f={K.sky} d="M40 10 H62 C56 30 74 40 66 58 C60 72 70 80 72 86 H40 C44 76 34 68 40 54 C48 38 32 28 40 10 Z" />
      <g className="a-ripple">
        <L d="M48 26 C52 24 54 28 58 26 M46 50 C50 48 52 52 56 50 M50 72 C54 70 56 74 60 72" c={K.white} w={1.6} />
      </g>
      <C f={K.greenD} x={20} y={30} r={8} />
      <C f={K.greenD} x={80} y={66} r={7} />
    </>
  ),
  sea: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="40" r="6" />
      <C f={K.mustard} x={70} y={30} r={9} />
      <R f={K.blue} x="6" y="46" w="84" h="40" r="4" />
      <g className="a-ripple">
        <B d="M6 52 C14 46 22 56 30 50 C38 44 46 56 54 50 C62 44 70 56 78 50 C84 46 90 50 90 50" c={K.sky} w={4} />
        <B d="M12 68 C18 64 24 72 30 68 M52 74 C58 70 64 78 70 74" c={K.skyL} w={2} />
      </g>
      <g className="a-rock">
        <P f={K.white} d="M24 44 H40 L36 50 H28 Z" />
        <P f={K.coral} d="M32 44 V28 L42 40 Z" />
      </g>
    </>
  ),
  forest: (
    <>
      <R f={K.green} x="6" y="74" w="84" h="12" r="4" />
      {[
        [20, 30, K.greenD], [42, 18, K.green], [64, 26, K.greenD], [82, 38, K.green],
      ].map(([x, top, f], i) => (
        <g key={x} className="a-sway" style={{ animationDelay: `${-i * 0.9}s` }}>
          <R f={K.brownD} x={x - 2} y="66" w="4" h="12" />
          <P f={f} d={`M${x} ${top} L${x + 14} 70 H${x - 14} Z`} />
        </g>
      ))}
    </>
  ),
  beach: (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="40" r="6" />
      <R f={K.blue} x="6" y="44" w="84" h="14" />
      <P f={K.mustard} d="M6 86 V60 C30 52 60 54 90 62 V86 Z" />
      <B d="M66 84 C64 66 62 50 54 38" c={K.brownD} w={4} />
      <g className="a-sway" style={{ transformOrigin: '60% 60%' }}>
        <P f={K.green} d="M54 38 C46 30 36 32 32 38 C40 36 48 38 54 38 Z" />
        <P f={K.green} d="M54 38 C58 28 68 26 74 30 C66 32 60 34 54 38 Z" />
        <P f={K.greenD} d="M54 38 C50 26 54 18 60 16 C58 24 56 30 54 38 Z" />
      </g>
      <C f={K.coral} x={28} y={72} r={6} />
      <P f={K.white} d="M22 72 H34 C34 68 22 68 22 72 Z" />
    </>
  ),
  sky: (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="76" r="6" />
      <C f={K.mustard} x={26} y={30} r={10} />
      <g className="a-float">
        <P f={K.white} d="M44 52 C36 52 36 42 44 42 C46 32 60 32 62 42 C70 40 74 52 64 52 Z" />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.8s' }}>
        <P f={K.white} d="M58 74 C52 74 52 66 58 66 C60 60 70 60 72 66 C78 66 78 74 72 74 Z" o={0.85} />
      </g>
      <g className="a-flutter">
        <L d="M70 24 L74 28 L78 24 M80 32 L83 35 L86 32" c={K.navy} w={1.6} />
      </g>
    </>
  ),
  lake: (
    <>
      <R f={K.green} x="6" y="10" w="84" h="76" r="6" />
      <E f={K.sky} x={48} y={56} rx={34} ry={20} />
      <E f={K.skyL} x={40} y={50} rx={12} ry={4} o={0.7} />
      <P f={K.greyD} d="M14 40 L28 18 L40 40 Z" />
      <P f={K.greyD} d="M32 40 L48 14 L64 40 Z" />
      <g className="a-swim">
        <C f={K.white} x={62} y={58} r={4} />
        <P f={K.white} d="M56 62 H70 C70 66 56 66 56 62 Z" />
      </g>
    </>
  ),
  grass: (
    <>
      <R f={K.brown} x="6" y="74" w="84" h="12" r="3" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} className="a-sway" style={{ animationDelay: `${-i * 0.4}s` }}>
          <P f={i % 2 ? K.green : K.greenD} d={`M${10 + i * 7.6} 76 C${12 + i * 7.6} 60 ${8 + i * 7.6} 46 ${14 + i * 7.6} ${34 + (i % 3) * 6} C${14 + i * 7.6} 50 ${16 + i * 7.6} 62 ${16 + i * 7.6} 76 Z`} />
        </g>
      ))}
      <C f={K.white} x={30} y={52} r={3} />
      <C f={K.mustard} x={30} y={52} r={1.3} />
    </>
  ),

  hungry: (
    <>
      <Shadow y={80} rx={36} />
      <E f={K.grey} x={48} y={60} rx={34} ry={16} />
      <E f={K.white} x={48} y={58} rx={32} ry={14} />
      <E f={K.cream} x={48} y={58} rx={20} ry={8} />
      <g className="a-shake">
        <B d="M14 16 V44 M9 16 V28 M19 16 V28" c={K.greyD} w={2.4} />
        <P f={K.greyD} d="M80 14 C88 16 88 32 84 42 H78 Z" />
        <R f={K.greyD} x="78" y="40" w="5" h="10" r="2" />
      </g>
      <C f={K.coral} x={48} y={26} r={8} />
      <R f={K.white} x="46.5" y="20" w="3" h="7" r="1.5" />
      <C f={K.white} x={48} y={31} r={1.6} />
    </>
  ),
  thirsty: (
    <>
      <Shadow y={86} rx={22} />
      <P f={K.skyL} d="M30 26 H66 L62 84 H34 Z" />
      <P f={K.sky} d="M33 74 H63 L62 84 H34 Z" />
      <R f={K.white} x="36" y="32" w="4" h="40" r="2" o={0.6} />
      <g className="a-drip">
        <P f={K.blue} d="M74 12 C70 20 68 24 68 28 C68 32 70 34 74 34 C78 34 80 32 80 28 C80 24 78 20 74 12 Z" />
      </g>
    </>
  ),
};
