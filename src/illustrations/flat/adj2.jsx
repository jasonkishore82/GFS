import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Thirty more adjectives. Many are shown as a pair, with the word's side picked out.
const face = (x, y, r, f, mouth = 'smile') => (
  <>
    <C f={f} x={x} y={y} r={r} />
    <C f={K.navy} x={x - r * 0.35} y={y - r * 0.12} r={r * 0.1} />
    <C f={K.navy} x={x + r * 0.35} y={y - r * 0.12} r={r * 0.1} />
    {mouth === 'smile' && <L c={K.navy} w={1.6} d={`M${x - r * 0.38} ${y + r * 0.3} Q${x} ${y + r * 0.62} ${x + r * 0.38} ${y + r * 0.3}`} />}
    {mouth === 'flat' && <L c={K.navy} w={1.6} d={`M${x - r * 0.3} ${y + r * 0.4} H${x + r * 0.3}`} />}
    {mouth === 'o' && <C f={K.navy} x={x} y={y + r * 0.42} r={r * 0.16} />}
    {mouth === 'pucker' && <L c={K.navy} w={1.6} d={`M${x - r * 0.25} ${y + r * 0.35} Q${x} ${y + r * 0.2} ${x + r * 0.25} ${y + r * 0.35}`} />}
  </>
);
const door = (openDoor) => (
  <>
    <Shadow y={88} rx={30} />
    <R f={K.greyD} x="22" y="10" w="52" h="78" r="2" />
    <R f={openDoor ? K.mustard : K.brown} x="26" y="14" w="44" h="74" />
    {openDoor ? (
      <g className="a-open" style={{ transformBox: 'view-box', transformOrigin: '26px 50px' }}>
        <P f={K.brown} d="M26 14 L44 20 V82 L26 88 Z" />
        <C f={K.mustard} x={40} y={52} r={2} />
      </g>
    ) : (
      <>
        <C f={K.mustard} x={62} y={52} r={3} />
        <g className="a-shake">
          <R f={K.red} x="34" y="38" w="28" h="14" r="2" />
          <B c={K.white} w={2.5} d="M40 45 H56" />
        </g>
      </>
    )}
  </>
);

export default {
  young: (
    <>
      <Shadow y={88} rx={22} />
      <g className="a-bounce">
        <R f={K.sky} x="34" y="48" w="28" h="32" r="10" />
        <B c={K.navy} w={5} d="M42 78 V88 M54 78 V88" />
        {face(48, 34, 15, K.skin)}
        <P f={K.orange} d="M33 32 C33 14 63 14 63 32 C58 24 38 24 33 32 Z" />
      </g>
    </>
  ),
  beautiful: (
    <>
      <B c={K.greenD} w={3} d="M48 92 V52" />
      <P f={K.green} d="M48 72 C36 70 30 60 32 54 C40 56 46 62 48 72 Z" />
      <P f={K.green} d="M48 66 C60 64 66 54 64 48 C56 50 50 56 48 66 Z" />
      <g className="a-sway">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <E key={a} f={K.rose} x={48 + Math.cos((a * Math.PI) / 180) * 11} y={36 + Math.sin((a * Math.PI) / 180) * 11} rx={9} ry={9} />
        ))}
        <C f={K.mustard} x={48} y={36} r={7} />
      </g>
      <P f={K.mustard} d="M78 14 L80 20 L86 22 L80 24 L78 30 L76 24 L70 22 L76 20 Z" className="a-twinkle" />
      <P f={K.mustard} d="M18 50 L19.5 54 L24 55 L19.5 56.5 L18 61 L16.5 56.5 L12 55 L16.5 54 Z" className="a-twinkle" />
    </>
  ),
  ugly: (
    <>
      <Shadow y={88} rx={28} />
      <g className="a-shake">
        <P f={K.lime} d="M22 60 C16 40 30 22 48 24 C68 26 80 42 74 62 C70 78 54 84 42 82 C30 80 24 72 22 60 Z" />
        <C f={K.green} x={34} y={40} r={4} />
        <C f={K.green} x={64} y={62} r={5} />
        <C f={K.white} x={38} y={48} r={7} />
        <C f={K.navy} x={40} y={49} r={3} />
        <C f={K.white} x={58} y={46} r={5} />
        <C f={K.navy} x={57} y={47} r={2} />
        <P f={K.navy} d="M36 64 L42 60 L48 66 L54 60 L60 64 V68 H36 Z" />
        <R f={K.white} x="44" y="64" w="4" h="4" />
      </g>
    </>
  ),
  // the same T-shirt twice, so the pair explains itself: fresh from the wash, and muddy
  clean: (
    <>
      <Shadow y={89} rx={27} />
      <P f={K.white} d="M34 22 L14 33 L21 50 L29 46 V84 C29 86 30 87 32 87 H64 C66 87 67 86 67 84 V46 L75 50 L82 33 L62 22 C58 30 38 30 34 22 Z" />
      <P f={K.skyL} d="M29 46 V84 C29 86 30 87 32 87 H39 C35 72 35 58 37 41 Z M67 46 L75 50 L78.500 41.500 L65 36 Z" />
      <P f={K.sky} d="M34 22 C38 30 58 30 62 22 L58.500 20 C55 25.500 41 25.500 37.500 20 Z" />
      <P f={K.sky} d="M17.400 41.300 L21 50 L29 46 L25.300 37.600 Z M78.600 41.300 L75 50 L67 46 L70.700 37.600 Z" o={0.55} />
      <g className="a-twinkle">
        <P f={K.mustard} d="M79 8 L82 16 L90 19 L82 22 L79 30 L76 22 L68 19 L76 16 Z" />
        <P f={K.mustard} d="M14 56 L16.200 62 L22 64 L16.200 66 L14 72 L11.800 66 L6 64 L11.800 62 Z" />
        <P f={K.mustard} d="M50 46 L52 51.500 L57.500 53.500 L52 55.500 L50 61 L48 55.500 L42.500 53.500 L48 51.500 Z" />
      </g>
      <C f={K.sky} x={83} y={66} r={6} o={0.7} />
      <C f={K.white} x={81} y={64} r={1.6} />
      <C f={K.sky} x={76} y={77} r={3.6} o={0.7} />
      <C f={K.sky} x={16} y={14} r={4.4} o={0.7} />
      <C f={K.white} x={14.600} y={12.500} r={1.2} />
    </>
  ),
  dirty: (
    <>
      <Shadow y={89} rx={27} />
      <P f="#d9cfbd" d="M34 22 L14 33 L21 50 L29 46 V84 C29 86 30 87 32 87 H64 C66 87 67 86 67 84 V46 L75 50 L82 33 L62 22 C58 30 38 30 34 22 Z" />
      <P f="#c4b69d" d="M29 46 V84 C29 86 30 87 32 87 H39 C35 72 35 58 37 41 Z M67 46 L75 50 L78.500 41.500 L65 36 Z" />
      <P f="#a89a80" d="M34 22 C38 30 58 30 62 22 L58.500 20 C55 25.500 41 25.500 37.500 20 Z" />
      <P f={K.brown} d="M41 42 C46 35 55 40 60 38 C66 37 66 46 61 48 C65 54 59 60 53 57 C49 63 41 60 43 54 C36 54 36 45 41 42 Z" />
      <P f={K.brownD} d="M46 46 C49 42 54 45 56 44 C59 45 58 49 55 50 C55 54 48 54 48 51 C45 51 44 48 46 46 Z" />
      <P f={K.brown} d="M29 72 C35 68 42 72 41 78 C44 82 41 87 36 87 H32 C30 87 29 86 29 84 Z M56 73 C60 69 65 72 64 77 C63 81 57 81 55 78 Z M17 34 C22 32 26 35 24 39 C22 43 18 42 17.400 41.300 L14.500 33.500 Z" />
      <C f={K.brown} x={34} y={62} r={2.4} />
      <C f={K.brown} x={50} y={67} r={2} />
      <C f={K.brown} x={70} y={40} r={2.6} />
      <C f={K.brownD} x={60} y={76} r={1.800} />
      <C f={K.brownD} x={35} y={79} r={2.200} />
      <g className="a-float">
        <E f={K.navy} x={82} y={17} rx={3} ry={2.2} />
        <E f={K.white} x={80} y={14} rx={2.4} ry={1.500} o={0.9} />
        <E f={K.white} x={84} y={14} rx={2.4} ry={1.500} o={0.9} />
        <E f={K.navy} x={15} y={62} rx={3} ry={2.2} />
        <E f={K.white} x={13} y={59} rx={2.4} ry={1.500} o={0.9} />
        <E f={K.white} x={17} y={59} rx={2.4} ry={1.500} o={0.9} />
      </g>
    </>
  ),
  strong: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bob">
        <B c={K.greyD} w={4} d="M12 22 H84" />
        <R f={K.navy} x="8" y="10" w="8" h="24" r="2" />
        <R f={K.navy} x="80" y="10" w="8" h="24" r="2" />
        <B c={K.skin} w={6} d="M30 22 L36 44 M66 22 L60 44" />
      </g>
      <R f={K.red} x="34" y="40" w="28" h="30" r="8" />
      <C f={K.skin} x={48} y={34} r={9} />
      <C f={K.navy} x={45} y={34} r={1.3} />
      <C f={K.navy} x={51} y={34} r={1.3} />
      <B c={K.navy} w={6} d="M42 70 L38 86 M54 70 L58 86" />
    </>
  ),
  weak: (
    <>
      <Shadow y={88} rx={26} />
      <B c={K.greenD} w={3} d="M48 88 C48 72 52 60 60 52" />
      <g className="a-sway">
        <P f={K.lime} d="M60 52 C70 46 78 50 80 58 C72 60 64 58 60 52 Z" />
        <P f={K.lime} d="M60 52 C56 64 46 66 42 62 C44 56 52 52 60 52 Z" />
      </g>
      <C f={K.mustard} x={62} y={50} r={5} o={0.6} />
    </>
  ),
  heavy: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.greyD} x="46" y="30" w="4" h="54" />
      <R f={K.navy} x="32" y="82" w="32" h="6" r="3" />
      <g className="a-rock">
        <B c={K.greyD} w={3} d="M14 44 L82 22" />
        <P f={K.navy} d="M10 44 H32 L28 62 H14 Z" />
        <R f={K.white} x="17" y="50" w="8" h="4" r="1" />
        <P f={K.white} d="M70 22 C72 14 80 12 84 14 C80 18 76 20 70 22 Z" />
      </g>
      <C f={K.navy} x={48} y={32} r={4} />
    </>
  ),
  light: (
    <>
      <g className="a-float">
        <P f={K.skyL} d="M40 74 C30 62 32 40 46 22 C48 30 50 40 52 50 C56 40 62 34 66 30 C66 50 58 66 40 74 Z" />
        <P f={K.sky} d="M52 50 C56 40 62 34 66 30 C66 50 58 66 40 74 C46 66 50 58 52 50 Z" />
        <L c={K.blue} w={1.5} d="M38 80 C44 64 50 46 58 30" />
      </g>
      <E f={K.shadow} x={44} y={88} rx={16} ry={3} />
    </>
  ),
  soft: (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-bob">
        <P f={K.pink} d="M12 62 C12 48 24 44 48 44 C72 44 84 48 84 62 C84 76 72 80 48 80 C24 80 12 76 12 62 Z" />
        <P f={K.rose} d="M12 62 C20 66 34 68 48 68 C62 68 76 66 84 62 C84 76 72 80 48 80 C24 80 12 76 12 62 Z" />
        <C f={K.rose} x={48} y={60} r={3} />
      </g>
    </>
  ),
  hard: (
    <>
      <Shadow y={88} rx={34} />
      <P f={K.greyD} d="M16 84 L24 52 L44 40 L68 46 L82 70 L76 84 Z" />
      <P f={K.grey} d="M24 52 L44 40 L68 46 L52 58 Z" />
      <P f={K.navy} d="M52 58 L68 46 L82 70 L76 84 Z" o={0.25} />
      <g className="a-shake">
        <P f={K.mustard} d="M64 20 L70 28 L78 24 L74 32 L82 36 L72 36 L72 44 L66 36 L58 40 L62 32 L54 28 L64 28 Z" />
      </g>
    </>
  ),
  wet: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.skin} x="30" y="30" w="0" h="0" />
      {face(48, 50, 20, K.mustard, 'flat')}
      <P f={K.blue} d="M22 30 C22 14 74 14 74 30 Z" />
      <B c={K.navy} w={2} d="M48 30 V18" />
      <g className="a-drip">
        <P f={K.sky} d="M24 36 C22 40 22 44 24 46 C26 44 26 40 24 36 Z" />
        <P f={K.sky} d="M72 40 C70 44 70 48 72 50 C74 48 74 44 72 40 Z" />
        <P f={K.sky} d="M48 72 C46 76 46 80 48 82 C50 80 50 76 48 72 Z" />
      </g>
    </>
  ),
  dry: (
    <>
      <C f={K.orange} x={74} y={20} r={10} className="a-pulse" />
      <P f={K.tan} d="M0 52 H96 V96 H0 Z" />
      <L c={K.brown} w={1.8} d="M10 60 L22 70 L18 82 M22 70 L36 66 L44 78 M44 78 L60 72 L64 88 M60 72 L74 62 L86 70 M74 62 L72 54" />
      <B c={K.greenD} w={2} d="M28 52 V40 M28 46 L22 42 M28 44 L34 40" />
    </>
  ),
  quiet: (
    <>
      <Shadow y={88} rx={26} />
      {face(44, 48, 24, K.mustard, 'flat')}
      <g className="a-bob">
        <R f={K.skin} x="40" y="46" w="7" h="30" r="3.5" />
      </g>
      <B c={K.sky} w={2.5} o={0.5} d="M76 40 C80 44 80 52 76 56" />
    </>
  ),
  loud: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-shake">
        <P f={K.red} d="M14 40 H30 L56 22 V74 L30 56 H14 Z" />
      </g>
      <g className="a-ripple">
        <B c={K.mustard} w={4} d="M64 34 C70 40 70 56 64 62 M72 26 C82 36 82 60 72 70 M80 18 C94 32 94 64 80 78" />
      </g>
    </>
  ),
  rich: (
    <>
      <Shadow y={88} rx={34} />
      {[[30, 78], [48, 78], [66, 78], [39, 70], [57, 70], [48, 62]].map(([x, y]) => (
        <g key={x + '-' + y}>
          <E f={K.mustardD} x={x} y={y + 2} rx={10} ry={4} />
          <E f={K.mustard} x={x} y={y} rx={10} ry={4} />
        </g>
      ))}
      <g className="a-bounce">
        <C f={K.mustardD} x={48} y={36} r={14} />
        <C f={K.mustard} x={48} y={35} r={12} />
        <P f={K.mustardD} d="M48 28 L50 33 L55 33.5 L51 37 L52 42 L48 39.5 L44 42 L45 37 L41 33.5 L46 33 Z" />
      </g>
    </>
  ),
  poor: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-rock">
        <P f={K.brown} d="M18 44 C18 38 22 34 28 34 H68 C74 34 78 38 78 44 V72 C78 78 74 82 68 82 H28 C22 82 18 78 18 72 Z" />
        <P f={K.tan} d="M28 34 H68 C68 46 58 52 48 52 C38 52 28 46 28 34 Z" />
        <B c={K.brownD} w={2} d="M30 60 H66" />
      </g>
      <g className="a-float">
        <C f={K.grey} x={50} y={22} r={3} />
        <C f={K.grey} x={58} y={14} r={2} />
      </g>
    </>
  ),
  high: (
    <>
      <Shadow y={90} rx={36} />
      <R f={K.greyD} x="38" y="6" w="20" h="84" r="2" />
      {[12, 24, 36, 48, 60, 72].map((y) => (
        <R key={y} f={K.mustard} x="42" y={y} w="12" h="6" r="1" />
      ))}
      <R f={K.cream} x="10" y="70" w="18" h="20" r="2" />
      <R f={K.cream} x="68" y="76" w="18" h="14" r="2" />
      <g className="a-bob">
        <R f={K.sky} x="50" y="18" w="38" h="11" r="5.5" />
        <C f={K.sky} x={66} y={18} r={8} />
        <C f={K.sky} x={76} y={20} r={6} />
      </g>
    </>
  ),
  thin: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.coral} x="20" y="18" w="6" h="66" r="3" className="a-sway" />
      <R f={K.grey} x="44" y="18" w="30" h="66" r="6" o={0.6} />
      <B c={K.navy} w={1.5} d="M16 10 H30 M16 7 V13 M30 7 V13" />
    </>
  ),
  round: (
    <>
      <Shadow y={88} rx={28} />
      <g className="a-bounce">
        <C f={K.orange} x={48} y={46} r={30} />
        <C f={K.white} x={38} y={34} r={7} o={0.4} />
      </g>
    </>
  ),
  sweet: (
    <>
      <Shadow y={84} rx={34} />
      <g className="a-tilt">
        <P f={K.coral} d="M28 48 L8 34 V62 Z" />
        <P f={K.coral} d="M68 48 L88 34 V62 Z" />
        <E f={K.rose} x={48} y={48} rx={24} ry={18} />
        <B c={K.white} w={4} o={0.8} d="M34 40 L44 58 M48 34 L58 56 M60 36 L66 48" />
      </g>
    </>
  ),
  sour: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-shake">
        {face(36, 50, 20, K.mustard, 'pucker')}
        <L c={K.navy} w={1.6} d="M26 42 L32 46 M46 42 L40 46" />
      </g>
      <E f={K.lime} x={72} y={56} rx={14} ry={11} />
      <E f={K.white} x={72} y={56} rx={10} ry={7} o={0.6} />
      <L c={K.lime} w={1.5} d="M72 49 V63 M65 56 H79 M67 51 L77 61 M77 51 L67 61" />
    </>
  ),
  salty: (
    <>
      <Shadow y={88} rx={22} />
      <g className="a-shake">
        <P f={K.skyL} d="M32 34 H64 L60 84 H36 Z" />
        <P f={K.grey} d="M32 34 H64 L63 46 H33 Z" o={0.5} />
        <P f={K.greyD} d="M32 34 C32 20 64 20 64 34 Z" />
        <C f={K.navy} x={42} y={28} r={1.5} />
        <C f={K.navy} x={48} y={26} r={1.5} />
        <C f={K.navy} x={54} y={28} r={1.5} />
      </g>
      <g className="a-fall">
        <R f={K.white} x="44" y="8" w="3" h="3" />
        <R f={K.white} x="52" y="12" w="3" h="3" />
        <R f={K.grey} x="40" y="14" w="3" h="3" />
      </g>
    </>
  ),
  spicy: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-shake">
        <P f={K.red} d="M24 38 C40 34 62 40 72 62 C76 72 70 80 62 72 C54 60 40 50 24 46 Z" />
        <P f={K.redD} d="M24 46 C40 50 54 60 62 72 C66 76 70 76 72 72 C66 80 58 78 52 68 C44 58 34 52 24 46 Z" />
        <B c={K.green} w={4} d="M24 42 C16 40 12 32 16 26" />
      </g>
      <g className="a-steam">
        <P f={K.orange} d="M76 36 C70 30 74 22 78 18 C80 24 86 28 82 36 Z" />
        <P f={K.mustard} d="M78 34 C76 30 78 26 79 24 C80 28 82 30 80 34 Z" />
      </g>
    </>
  ),
  dark: (
    <>
      <R f={K.navy} x="6" y="6" w="84" h="84" r="8" />
      <g className="a-blink">
        <C f={K.mustard} x={38} y={48} r={3.5} />
        <C f={K.mustard} x={56} y={48} r={3.5} />
      </g>
      <C f={K.white} x={20} y={20} r={1.5} o={0.6} />
      <C f={K.white} x={74} y={26} r={1.5} o={0.6} />
    </>
  ),
  bright: (
    <>
      <g className="a-rays" style={{ animationDuration: '6s' }}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <R key={a} f={K.mustard} x="45" y="2" w="6" h="14" r="3" transform={`rotate(${a} 48 44)`} />
        ))}
      </g>
      <P f={K.mustard} d="M48 18 C62 18 70 28 70 40 C70 50 62 54 60 62 H36 C34 54 26 50 26 40 C26 28 34 18 48 18 Z" />
      <C f={K.white} x={40} y={32} r={5} o={0.6} />
      <R f={K.greyD} x="36" y="62" w="24" h="8" r="2" />
      <R f={K.grey} x="38" y="70" w="20" h="8" r="3" />
    </>
  ),
  open: door(true),
  closed: door(false),
  safe: (
    <>
      <Shadow y={88} rx={26} />
      <g className="a-pulse">
        <P f={K.green} d="M48 8 L78 20 V44 C78 64 64 78 48 86 C32 78 18 64 18 44 V20 Z" />
        <P f={K.greenD} d="M48 8 L78 20 V44 C78 64 64 78 48 86 Z" o={0.4} />
        <B c={K.white} w={5} d="M34 46 L44 56 L62 36" />
      </g>
    </>
  ),
  dangerous: (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-pulse">
        <P f={K.mustard} d="M48 8 L88 80 C90 84 88 86 84 86 H12 C8 86 6 84 8 80 Z" />
        <R f={K.navy} x="44" y="32" w="8" h="28" r="4" />
        <C f={K.navy} x={48} y={70} r={5} />
      </g>
    </>
  ),
};
