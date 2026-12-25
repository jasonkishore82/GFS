import { K, P, C, E, R, L, B, Eye, Shadow } from './kit.jsx';

// More animals, birds, verbs, colours and adjectives, in the same flat style.
const swatch = (f) => (
  <>
    <C f={K.white} x={80} y={16} r={11} />
    <C f={f} x={80} y={16} r={8} />
  </>
);

// A small bird on a branch: body colour, belly, wing, beak, extra details.
const perched = (body, belly, wing, beak, extra = null, crest = null) => (
  <>
    <B c={K.brown} w={5} d="M10 76 H86" />
    <P f={K.greenD} d="M74 76 C80 66 90 66 90 70 C86 74 80 76 74 76 Z" />
    <g className="a-bob">
      <P f={body} d="M30 56 C30 38 44 28 56 30 C66 32 70 42 68 52 C66 66 54 74 42 74 C34 74 30 66 30 56 Z" />
      <P f={body} d="M34 66 L16 74 L24 62 Z" />
      <P f={belly} d="M40 58 C42 66 50 70 58 66 C62 62 62 56 58 54 C52 56 46 56 40 58 Z" />
      <g className="a-flutter">
        <P f={wing} d="M36 50 C44 46 54 50 56 58 C48 62 40 60 36 50 Z" />
      </g>
      {crest}
      <Eye x={58} y={40} r={2.6} />
      <P f={beak} d="M66 42 L76 45 L66 48 Z" />
      {extra}
      <B c={K.orangeD} w={2} d="M44 73 V77 M52 72 V77" />
    </g>
  </>
);

// A person doing something: head, body colour, arm paths, and a prop.
const figure = (shirt, arms, prop = null, legs = 'M42 70 L38 86 M54 70 L58 86', cls = '') => (
  <>
    <Shadow y={88} rx={22} />
    <g className={cls}>
      <B c={K.navy} w={6} d={legs} />
      <R f={shirt} x="36" y="38" w="24" h="34" r="10" />
      <B c={K.skin} w={5} d={arms} />
      <C f={K.skin} x={48} y={26} r={11} />
      <P f={K.brownD} d="M37 25 C37 12 59 12 59 25 C55 20 41 20 37 25 Z" />
      <C f={K.navy} x={44} y={27} r={1.4} />
      <C f={K.navy} x={52} y={27} r={1.4} />
      <L c={K.navy} w={1.2} d="M45 31 Q48 33 51 31" />
      {prop}
    </g>
  </>
);

export default {
  'animal-horse': (
    <>
      <Shadow y={88} rx={34} />
      <B c={K.brownD} w={6} d="M28 60 V86 M38 62 V86 M62 62 V86 M72 60 V86" />
      <P f={K.brown} d="M22 46 C22 38 30 34 40 36 H66 C74 36 78 42 78 50 V60 C78 66 72 68 66 68 H32 C26 68 22 64 22 58 Z" />
      <g className="a-tail">
        <P f={K.brownD} d="M22 46 C12 48 10 62 14 72 C18 64 20 56 24 52 Z" />
      </g>
      <g className="a-nudge">
        <P f={K.brown} d="M64 40 L72 14 C74 8 84 8 88 14 L92 28 C93 32 88 34 85 31 L80 26 L74 44 Z" />
        <P f={K.brownD} d="M70 18 C68 26 66 32 64 40 L60 38 C62 28 64 20 70 14 Z" />
        <P f={K.brown} d="M74 12 L76 4 L80 11 Z" />
        <Eye x={80} y={18} r={2.2} />
        <C f={K.navy} x={88} y={27} r={1.2} />
      </g>
    </>
  ),
  'animal-lion': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-tilt">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <C key={a} f={K.orangeD} x={48 + Math.cos((a * Math.PI) / 180) * 24} y={46 + Math.sin((a * Math.PI) / 180) * 24} r={12} />
        ))}
        <C f={K.mustard} x={48} y={46} r={22} />
        <C f={K.mustard} x={32} y={28} r={6} />
        <C f={K.mustard} x={64} y={28} r={6} />
        <E f={K.cream} x={48} y={56} rx={12} ry={9} />
        <g className="a-blink">
          <Eye x={40} y={42} r={3} />
          <Eye x={56} y={42} r={3} />
        </g>
        <P f={K.brownD} d="M43 50 H53 L48 56 Z" />
        <L c={K.navy} w={1.2} d="M48 56 V60 M48 60 Q44 63 41 61 M48 60 Q52 63 55 61" />
      </g>
    </>
  ),
  'animal-monkey': (
    <>
      <Shadow y={88} rx={24} />
      <g className="a-tail">
        <B c={K.brown} w={5} d="M60 74 C80 76 84 56 74 50 C68 48 66 56 72 58" />
      </g>
      <E f={K.brown} x={48} y={68} rx={16} ry={18} />
      <E f={K.tan} x={48} y={70} rx={9} ry={12} />
      <g className="a-tilt">
        <C f={K.brown} x={26} y={36} r={8} />
        <C f={K.tan} x={26} y={36} r={4.5} />
        <C f={K.brown} x={70} y={36} r={8} />
        <C f={K.tan} x={70} y={36} r={4.5} />
        <C f={K.brown} x={48} y={34} r={20} />
        <P f={K.tan} d="M34 36 C34 26 46 24 48 30 C50 24 62 26 62 36 C64 48 56 52 48 52 C40 52 32 48 34 36 Z" />
        <g className="a-blink">
          <Eye x={42} y={34} r={2.8} />
          <Eye x={54} y={34} r={2.8} />
        </g>
        <L c={K.navy} w={1.4} d="M42 45 Q48 49 54 45" />
      </g>
    </>
  ),
  'animal-mouse': (
    <>
      <Shadow y={84} rx={28} />
      <g className="a-tail">
        <B c={K.rose} w={2.5} d="M22 74 C10 74 8 62 16 60" />
      </g>
      <P f={K.grey} d="M20 76 C20 58 36 48 54 52 C66 54 76 62 80 74 Z" />
      <g className="a-nudge">
        <C f={K.grey} x={56} y={46} r={12} />
        <C f={K.rose} x={56} y={46} r={7} />
        <P f={K.grey} d="M62 58 C66 52 76 52 84 66 C80 72 72 72 66 70 Z" />
        <C f={K.rose} x={86} y={67} r={2.5} />
        <Eye x={74} y={62} r={2.2} />
        <L c={K.navy} w={0.9} o={0.6} d="M82 70 L92 68 M82 72 L92 74" />
      </g>
    </>
  ),
  'bird-pigeon': perched(K.greyD, K.grey, K.navy, K.mustardD, <P f={K.purple} d="M50 44 C56 48 62 48 64 46 C62 52 56 54 52 52 Z" o={0.8} />),
  'bird-crow': perched(K.navy, '#3a3f7a', '#1b1f4a', K.greyD),
  'bird-sparrow': perched(K.brown, K.cream, K.brownD, K.navy, <P f={K.navy} d="M60 46 C62 50 64 52 66 50 L66 46 Z" o={0.6} />),
  'bird-ostrich': (
    <>
      <Shadow y={88} rx={26} />
      <B c={K.pink} w={5} d="M40 60 L36 86 M52 60 L56 86" />
      <g className="a-bob">
        <E f={K.navy} x={46} y={52} rx={22} ry={14} />
        <P f={K.white} d="M24 48 C18 40 22 34 30 40 C26 44 26 46 24 48 Z" />
        <P f={K.white} d="M34 40 C40 36 52 38 54 46 C46 46 40 44 34 40 Z" />
        <B c={K.pink} w={6} d="M60 46 C66 34 62 22 64 14" />
        <E f={K.pink} x={67} y={12} rx={7} ry={6} />
        <Eye x={69} y={10} r={2} />
        <P f={K.mustardD} d="M73 11 L82 13 L73 15 Z" />
      </g>
    </>
  ),
  'bird-goose': (
    <>
      <Shadow y={86} rx={30} />
      <B c={K.orange} w={4} d="M40 74 V84 M52 74 V84" />
      <g className="a-bob">
        <P f={K.white} d="M18 58 C18 46 32 42 46 46 C56 48 62 56 62 62 C62 72 52 76 40 76 C28 76 18 70 18 58 Z" />
        <P f={K.grey} d="M26 54 C34 50 46 54 50 62 C40 66 30 62 26 54 Z" />
        <B c={K.white} w={8} d="M58 54 C60 40 58 28 62 20" />
        <C f={K.white} x={64} y={18} r={8} />
        <Eye x={66} y={16} r={2} />
        <P f={K.orange} d="M70 17 L82 20 L70 23 Z" />
      </g>
    </>
  ),
  'bird-seagull': (
    <>
      <P f={K.sky} d="M0 74 C14 68 26 78 40 72 C54 66 66 78 80 72 C88 69 92 70 96 72 V96 H0 Z" />
      <g className="a-float">
        <g className="a-flutter">
          <P f={K.grey} d="M20 40 C30 30 40 34 46 44 C38 42 30 42 20 40 Z" />
          <P f={K.grey} d="M76 40 C66 30 56 34 50 44 C58 42 66 42 76 40 Z" />
          <P f={K.navy} d="M20 40 L24 36 L26 41 Z M76 40 L72 36 L70 41 Z" />
        </g>
        <E f={K.white} x={48} y={46} rx={10} ry={6} />
        <C f={K.white} x={57} y={42} r={5} />
        <C f={K.navy} x={58} y={41} r={1.2} />
        <P f={K.mustard} d="M61 42 L68 44 L61 45 Z" />
      </g>
    </>
  ),
  'bird-woodpecker': (
    <>
      <R f={K.brown} x="18" y="0" w="18" h="96" />
      <R f={K.brownD} x="22" y="20" w="4" h="20" r="2" />
      <R f={K.brownD} x="28" y="60" w="4" h="16" r="2" />
      <g className="a-poke">
        <P f={K.navy} d="M40 40 C40 30 52 26 60 30 C68 34 68 46 66 56 C64 70 56 80 46 82 L40 78 Z" />
        <P f={K.white} d="M48 50 C52 56 58 58 62 54 C62 62 56 68 48 66 Z" />
        <P f={K.red} d="M46 30 C50 22 62 22 64 30 C58 28 52 28 46 30 Z" />
        <P f={K.white} d="M54 36 C58 34 64 36 66 40 C62 42 58 42 54 40 Z" />
        <Eye x={58} y={38} r={2.2} />
        <P f={K.greyD} d="M44 36 L34 38 L44 41 Z" />
      </g>
    </>
  ),
  'bird-hummingbird': (
    <>
      <B c={K.greenD} w={3} d="M70 96 C70 80 74 70 78 62" />
      <P f={K.coral} d="M78 62 C70 52 72 40 80 40 C86 42 88 54 78 62 Z" />
      <P f={K.red} d="M78 62 C86 50 94 52 92 58 C90 62 84 64 78 62 Z" />
      <g className="a-float">
        <g className="a-flutter">
          <P f={K.sage} d="M38 40 C34 22 44 14 52 26 C48 32 44 36 38 40 Z" o={0.85} />
        </g>
        <P f={K.green} d="M24 50 C24 40 34 34 44 36 C52 38 56 44 54 50 C50 58 40 60 32 58 Z" />
        <P f={K.green} d="M26 56 L12 66 L20 52 Z" />
        <P f={K.red} d="M44 46 C48 50 52 50 54 48 C52 54 46 56 42 52 Z" />
        <Eye x={48} y={42} r={2} />
        <B c={K.navy} w={1.5} d="M54 43 L70 46" />
      </g>
    </>
  ),
  'bird-toucan': perched(
    K.navy,
    K.white,
    '#1b1f4a',
    K.orange,
    <P f={K.orange} d="M64 36 C76 32 90 38 92 46 C84 50 72 50 64 48 Z" />,
    <P f={K.mustard} d="M56 50 C60 54 64 54 66 50 C66 46 60 44 56 46 Z" />,
  ),
  'bird-kingfisher': perched(K.blue, K.orange, K.sky, K.navy, <P f={K.white} d="M60 46 C62 50 66 50 68 48 L66 52 C62 54 60 50 60 46 Z" />),

  'to-work': figure(
    K.blue,
    'M38 48 L30 62 L44 62 M58 48 L64 60 L52 62',
    <>
      <R f={K.greyD} x="24" y="60" w="48" h="4" r="1" />
      <R f={K.navy} x="32" y="44" w="32" h="18" r="2" />
      <R f={K.sky} x="35" y="47" w="26" h="12" r="1" className="a-pulse" />
    </>,
  ),
  'to-play': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bounce">
        <C f={K.red} x={48} y={46} r={22} />
        <P f={K.white} d="M48 24 C40 34 40 58 48 68 C38 62 32 54 32 46 C32 36 38 28 48 24 Z" o={0.9} />
        <P f={K.mustard} d="M48 24 C56 34 56 58 48 68 C58 62 64 54 64 46 C64 36 58 28 48 24 Z" />
        <C f={K.white} x={40} y={36} r={4} o={0.5} />
      </g>
    </>
  ),
  'to-sing': figure(
    K.purple,
    'M38 48 L36 60 M58 48 L56 40',
    <>
      <R f={K.greyD} x="54" y="30" w="4" h="12" r="2" />
      <C f={K.navy} x={56} y={30} r={4} />
      <C f={K.navy} x={48} y={33} r={2.4} />
      <g className="a-float">
        <C f={K.coral} x={72} y={22} r={3.5} />
        <B c={K.coral} w={2} d="M75 22 V8 H80" />
        <C f={K.sky} x={80} y={40} r={3} />
        <B c={K.sky} w={2} d="M83 40 V28" />
      </g>
    </>,
  ),
  'to-dance': figure(K.coral, 'M38 46 L26 36 M58 46 L70 56', <P f={K.coral} d="M36 64 L30 76 H66 L60 64 Z" />, 'M44 74 L36 86 M52 74 L64 82', 'a-sway'),
  'to-cook': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.greyD} x="12" y="70" w="72" h="6" r="2" />
      <g className="a-steam">
        <B c={K.grey} w={3} o={0.7} d="M38 34 C34 28 42 24 38 18 M50 32 C46 26 54 22 50 16" />
      </g>
      <E f={K.navy} x={44} y={54} rx={26} ry={10} />
      <E f={K.mustard} x={44} y={52} rx={20} ry={6} />
      <C f={K.white} x={40} y={51} r={4} />
      <C f={K.mustardD} x={40} y={51} r={2} />
      <R f={K.brownD} x="68" y="50" w="22" h="6" r="3" />
      <g className="a-shake">
        <B c={K.brown} w={4} d="M60 22 L50 48" />
        <E f={K.brown} x={62} y={18} rx={4} ry={6} />
      </g>
    </>
  ),
  'to-swim': (
    <>
      <P f={K.sky} d="M0 52 H96 V96 H0 Z" />
      <g className="a-swim">
        <C f={K.skin} x={30} y={50} r={9} />
        <P f={K.red} d="M21 48 C21 38 39 38 39 48 Z" />
        <B c={K.skin} w={5} d="M40 54 C52 36 64 38 70 46" />
        <R f={K.coral} x="38" y="52" w="30" h="8" r="4" />
      </g>
      <P f={K.blue} d="M0 58 C12 54 20 62 32 58 C44 54 52 62 64 58 C76 54 84 62 96 58 V96 H0 Z" o={0.6} />
      <L c={K.white} w={2} d="M10 72 Q16 68 22 72 M44 80 Q50 76 56 80 M70 70 Q76 66 82 70" />
    </>
  ),
  'to-wait': (
    <>
      <Shadow y={88} rx={24} />
      <R f={K.greyD} x="46" y="56" w="4" h="30" />
      <C f={K.mustard} x={48} y={44} r={30} />
      <C f={K.white} x={48} y={44} r={24} />
      {[0, 90, 180, 270].map((a) => (
        <C key={a} f={K.navy} x={48 + Math.cos((a * Math.PI) / 180) * 19} y={44 + Math.sin((a * Math.PI) / 180) * 19} r={1.8} />
      ))}
      <B c={K.navy} w={3} d="M48 44 L58 49" />
      <g className="a-tick">
        <B c={K.red} w={2} d="M48 44 V27" />
      </g>
      <C f={K.navy} x={48} y={44} r={3} />
    </>
  ),
  'to-walk': figure(K.green, 'M38 46 L32 62 M58 46 L64 60', null, 'M42 70 L34 86 M54 70 L62 86', 'a-step'),

  'olive-green': (
    <>
      <B c={K.brown} w={3} d="M12 40 C30 30 50 30 76 40" />
      {[[26, 42], [44, 46], [62, 44]].map(([x, y]) => (
        <g key={x} className="a-swing">
          <E f="#7a8a3a" x={x} y={y + 12} rx={8} ry={11} />
          <C f={K.white} x={x - 3} y={y + 8} r={2} o={0.5} />
        </g>
      ))}
      <P f={K.greenD} d="M30 36 C36 26 46 26 48 32 C42 36 36 38 30 36 Z" />
      {swatch('#7a8a3a')}
    </>
  ),
  lavender: (
    <>
      {[34, 48, 62].map((x, i) => (
        <g key={x} className="a-sway">
          <B c={K.greenD} w={3} d={`M${x} 90 V${36 + i * 4}`} />
          {[0, 1, 2, 3, 4].map((j) => (
            <E key={j} f={j % 2 ? '#b49ad8' : '#9b7fcf'} x={x + (j % 2 ? 3 : -3)} y={24 + i * 4 + j * 6} rx={3.5} ry={4} />
          ))}
        </g>
      ))}
      {swatch('#a88bd6')}
    </>
  ),
  'mint-green': (
    <>
      <Shadow y={88} rx={22} />
      <R f="#98e0c0" x="30" y="40" w="36" h="46" r="6" />
      <R f="#7fd0ad" x="30" y="40" w="10" h="46" r="5" />
      <g className="a-sway">
        <B c={K.greenD} w={3} d="M48 40 V24" />
        <P f="#98e0c0" d="M48 26 C38 20 34 10 40 6 C46 10 50 18 48 26 Z" />
        <P f="#7fd0ad" d="M48 30 C58 26 64 16 58 12 C52 14 48 22 48 30 Z" />
      </g>
      {swatch('#98e0c0')}
    </>
  ),
  coral: (
    <>
      <P f={K.sky} d="M0 0 H96 V96 H0 Z" o={0.35} />
      <P f={K.tan} d="M0 82 C20 78 76 78 96 82 V96 H0 Z" />
      <g className="a-sway">
        <B c={K.coral} w={7} d="M48 82 V50 M48 62 L32 46 L28 30 M48 58 L64 42 L66 26 M32 46 L22 40 M64 42 L74 36 M48 50 L48 30" />
      </g>
      {swatch(K.coral)}
    </>
  ),
  magenta: (
    <>
      <B c={K.greenD} w={3} d="M44 92 V54" />
      <P f={K.green} d="M44 72 C34 68 30 60 32 56 C38 58 42 64 44 72 Z" />
      <g className="a-pulse">
        {[0, 72, 144, 216, 288].map((a) => (
          <E key={a} f="#d6237a" x={44 + Math.cos((a * Math.PI) / 180) * 11} y={42 + Math.sin((a * Math.PI) / 180) * 11} rx={10} ry={10} />
        ))}
        <C f={K.mustard} x={44} y={42} r={6} />
      </g>
      {swatch('#d6237a')}
    </>
  ),
  khaki: (
    <>
      <Shadow y={88} rx={28} />
      <P f="#c3b091" d="M24 18 H72 L76 86 H54 L48 46 L42 86 H20 Z" />
      <R f="#a89474" x="24" y="18" w="48" h="8" />
      <R f="#a89474" x="28" y="34" w="12" h="10" r="1" />
      <R f="#a89474" x="56" y="34" w="12" h="10" r="1" />
      <C f={K.brownD} x={48} y={22} r={2} />
      {swatch('#c3b091')}
    </>
  ),
  bronze: (
    <>
      <B c={K.red} w={8} d="M38 6 L48 30 L58 6" />
      <g className="a-swing">
        <C f="#b07a3a" x={48} y={56} r={24} />
        <C f="#8f5f28" x={48} y={56} r={17} />
        <R f="#b07a3a" x="44" y="46" w="8" h="20" r="2" />
        <C f={K.white} x={38} y={44} r={3} o={0.4} />
      </g>
      {swatch('#b07a3a')}
    </>
  ),
  copper: (
    <>
      <Shadow y={88} rx={30} />
      <P f="#c66b3d" d="M20 46 H70 V72 C70 82 62 86 54 86 H36 C28 86 20 82 20 72 Z" />
      <R f="#a4552d" x="16" y="42" w="58" h="8" r="3" />
      <R f="#a4552d" x="70" y="52" w="18" h="6" r="3" />
      <R f={K.white} x="26" y="56" w="4" h="20" r="2" o={0.35} />
      <g className="a-steam">
        <B c={K.grey} w={3} o={0.6} d="M36 36 C32 30 40 26 36 20 M50 34 C46 28 54 24 50 18" />
      </g>
      {swatch('#c66b3d')}
    </>
  ),
  'light-pink': (
    <>
      <B c={K.greenD} w={3} d="M42 92 V56" />
      <P f={K.green} d="M42 74 C52 70 56 62 54 58 C48 60 44 66 42 74 Z" />
      <g className="a-sway">
        <C f="#ffd1dc" x={42} y={42} r={16} />
        <P f="#f7b6c6" d="M42 30 C34 34 34 46 42 50 C50 46 50 34 42 30 Z" />
        <C f="#ffd1dc" x={42} y={40} r={4} />
      </g>
      {swatch('#ffd1dc')}
    </>
  ),

  fast: (
    <>
      <g className="a-drive">
        <L c={K.grey} w={3} d="M4 40 H22 M8 52 H26 M4 64 H18" />
        <P f={K.red} d="M24 64 L30 46 C32 40 38 38 44 38 H60 C68 38 74 44 78 50 L86 52 C90 54 92 58 92 64 Z" />
        <P f={K.skyL} d="M44 42 H58 C62 42 66 46 68 50 H40 Z" />
        <C f={K.navy} x={38} y={66} r={8} />
        <C f={K.grey} x={38} y={66} r={3} />
        <C f={K.navy} x={76} y={66} r={8} />
        <C f={K.grey} x={76} y={66} r={3} />
      </g>
    </>
  ),
  slow: (
    <>
      <Shadow y={84} rx={34} />
      <g className="a-step">
        <P f={K.sage} d="M14 82 C14 76 22 74 30 74 H70 C76 74 80 70 82 64 C84 58 90 58 90 64 C90 76 82 82 70 82 Z" />
        <B c={K.sage} w={3} d="M84 60 L82 50 M88 60 L90 50" />
        <C f={K.navy} x={82} y={50} r={2} />
        <C f={K.navy} x={90} y={50} r={2} />
        <C f={K.orange} x={46} y={56} r={20} />
        <C f={K.orangeD} x={46} y={56} r={13} />
        <C f={K.orange} x={46} y={56} r={6} />
      </g>
    </>
  ),
  long: (
    <>
      <Shadow y={70} rx={42} />
      <g className="a-grow" style={{ transformBox: 'view-box', transformOrigin: '8px 56px' }}>
        <R f={K.mustard} x="8" y="44" w="78" h="20" r="2" />
        <P f={K.tan} d="M86 44 L94 54 L86 64 Z" />
        <P f={K.navy} d="M92 51 L94 54 L92 57 Z" />
        <R f={K.coral} x="8" y="44" w="10" h="20" />
      </g>
      <L c={K.navy} w={1.5} d="M8 78 H86 M8 74 V82 M86 74 V82" />
    </>
  ),
  short: (
    <>
      <Shadow y={70} rx={20} />
      <g className="a-shrink" style={{ transformBox: 'view-box', transformOrigin: '30px 56px' }}>
        <R f={K.mustard} x="30" y="44" w="26" h="20" r="2" />
        <P f={K.tan} d="M56 44 L64 54 L56 64 Z" />
        <P f={K.navy} d="M62 51 L64 54 L62 57 Z" />
        <R f={K.coral} x="30" y="44" w="8" h="20" />
      </g>
      <L c={K.navy} w={1.5} d="M30 78 H56 M30 74 V82 M56 74 V82" />
    </>
  ),
  easy: (
    <>
      <Shadow y={88} rx={28} />
      <R f={K.sage} x="20" y="62" w="56" h="24" r="4" />
      <g className="a-bounce">
        <C f={K.green} x={48} y={36} r={22} />
        <B c={K.white} w={5} d="M38 36 L46 44 L60 28" />
      </g>
    </>
  ),
  difficult: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.greyD} d="M8 86 L36 26 L50 50 L60 34 L88 86 Z" />
      <P f={K.white} d="M30 38 L36 26 L42 36 L38 40 Z M56 40 L60 34 L66 44 Z" />
      <g className="a-shake">
        <C f={K.red} x={36} y={68} r={5} />
        <B c={K.red} w={3} d="M36 72 V84" />
      </g>
    </>
  ),
  cheap: (
    <>
      <Shadow y={86} rx={28} />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '28px 20px' }}>
        <P f={K.mustard} d="M20 30 L52 30 L80 58 L54 84 L20 50 Z" />
        <C f={K.white} x={30} y={40} r={4} />
        <R f={K.green} x="40" y="50" w="22" h="12" r="3" />
        <B c={K.white} w={3} d="M44 56 L58 56" />
      </g>
      <B c={K.navy} w={2} d="M28 20 L30 40" />
    </>
  ),
  expensive: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-twinkle">
        <P f={K.sky} d="M24 38 L36 20 H60 L72 38 L48 80 Z" />
        <P f={K.skyL} d="M24 38 H72 L48 80 Z" />
        <P f={K.white} d="M36 20 L42 38 L48 20 Z M48 20 L54 38 L60 20 Z" o={0.7} />
        <P f={K.blue} d="M42 38 L48 80 L54 38 Z" o={0.4} />
      </g>
      <P f={K.mustard} d="M78 14 L80 20 L86 22 L80 24 L78 30 L76 24 L70 22 L76 20 Z" className="a-twinkle" />
    </>
  ),
  full: (
    <>
      <Shadow y={88} rx={20} />
      <P f={K.skyL} d="M30 20 H66 L62 84 C62 86 60 88 58 88 H38 C36 88 34 86 34 84 Z" />
      <g className="a-ripple">
        <P f={K.orange} d="M31 26 H65 L62 84 C62 86 60 88 58 88 H38 C36 88 34 86 34 84 Z" />
      </g>
      <R f={K.white} x="38" y="34" w="4" h="40" r="2" o={0.5} />
    </>
  ),
  empty: (
    <>
      <Shadow y={88} rx={20} />
      <P f={K.skyL} d="M30 20 H66 L62 84 C62 86 60 88 58 88 H38 C36 88 34 86 34 84 Z" />
      <R f={K.white} x="38" y="30" w="4" h="44" r="2" o={0.6} />
      <E f={K.sky} x={48} y={84} rx={12} ry={2.5} o={0.5} />
    </>
  ),
};
