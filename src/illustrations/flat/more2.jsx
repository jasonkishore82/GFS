import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// More food, fruit and vegetables, clothes, weather and time words.
const jar = (fill, lid, label, children = null) => (
  <>
    <Shadow y={88} rx={24} />
    <R f={lid} x="30" y="18" w="36" h="10" r="3" />
    <P f={K.skyL} d="M28 28 H68 V80 C68 84 66 86 62 86 H34 C30 86 28 84 28 80 Z" />
    <P f={fill} d="M30 40 H66 V80 C66 83 64 84 62 84 H34 C32 84 30 83 30 80 Z" />
    <R f={label} x="32" y="52" w="32" h="16" r="2" />
    {children}
    <R f={K.white} x="33" y="32" w="3" h="44" r="1.5" o={0.5} />
  </>
);
const bowl = (fill, bits) => (
  <>
    <Shadow y={88} rx={32} />
    <P f={fill} d="M18 48 C18 40 78 40 78 48 Z" />
    {bits}
    <P f={K.blue} d="M14 48 H82 C82 68 68 82 48 82 C28 82 14 68 14 48 Z" />
    <P f={K.sky} d="M14 48 H82 C81 54 79 58 76 62 H20 C17 58 15 54 14 48 Z" o={0.5} />
  </>
);

export default {
  honey: jar(K.mustard, K.brown, K.cream, (
    <>
      <P f={K.mustardD} d="M48 56 L54 59 V65 L48 68 L42 65 V59 Z" />
      <g className="a-drip">
        <P f={K.mustard} d="M56 28 V36 C56 40 60 40 60 36 V28 Z" />
      </g>
    </>
  )),
  jam: jar(K.red, K.coral, K.white, (
    <>
      <C f={K.redD} x={44} y={60} r={4} />
      <C f={K.redD} x={52} y={60} r={4} />
      <P f={K.green} d="M44 54 L48 50 L52 54 Z" />
    </>
  )),
  yoghurt: (
    <>
      <Shadow y={88} rx={22} />
      <P f={K.white} d="M28 30 H68 L62 84 H34 Z" />
      <R f={K.sky} x="26" y="24" w="44" h="8" r="2" />
      <R f={K.pink} x="31" y="46" w="34" h="18" />
      <g className="a-bob">
        <C f={K.red} x={44} y={55} r={4} />
        <C f={K.red} x={52} y={55} r={4} />
      </g>
      <g className="a-dab">
        <B c={K.grey} w={4} d="M60 30 L72 8" />
        <E f={K.grey} x={73} y={6} rx={4} ry={5} />
      </g>
    </>
  ),
  oil: (
    <>
      <Shadow y={88} rx={20} />
      <R f={K.green} x="42" y="8" w="12" h="8" r="2" />
      <P f={K.mustard} d="M42 16 H54 V26 C64 30 66 38 66 46 V82 C66 85 64 86 62 86 H34 C32 86 30 85 30 82 V46 C30 38 32 30 42 26 Z" o={0.9} />
      <R f={K.cream} x="34" y="50" w="28" h="18" r="2" />
      <E f={K.greenD} x={48} y={59} rx={6} ry={4} />
      <R f={K.white} x="35" y="32" w="3" h="44" r="1.5" o={0.5} />
      <g className="a-drip">
        <C f={K.mustard} x={60} y={8} r={3} />
      </g>
    </>
  ),
  biscuit: (
    <>
      <Shadow y={84} rx={30} />
      <g className="a-tilt">
        <C f={K.tan} x={48} y={50} r={30} />
        <C f={'#c48f63'} x={48} y={50} r={24} o={0.4} />
        {[[38, 40], [56, 36], [62, 54], [42, 60], [50, 50], [32, 52]].map(([x, y]) => (
          <C key={x + y} f={K.brownD} x={x} y={y} r={3} />
        ))}
      </g>
    </>
  ),
  burger: (
    <>
      <Shadow y={86} rx={34} />
      <g className="a-bob">
        <P f={K.orange} d="M16 42 C16 22 80 22 80 42 Z" />
        {[[34, 30], [48, 27], [62, 31], [42, 36], [56, 36]].map(([x, y]) => (
          <E key={x} f={K.cream} x={x} y={y} rx={2} ry={1.2} />
        ))}
        <P f={K.green} d="M12 46 C20 40 28 50 36 44 C44 50 52 40 60 46 C68 50 76 40 84 46 L84 50 H12 Z" />
        <R f={K.red} x="16" y="48" w="64" h="6" r="2" />
        <R f={K.mustard} x="14" y="54" w="68" h="6" r="2" />
        <R f={K.brownD} x="16" y="60" w="64" h="10" r="4" />
        <P f={K.orange} d="M16 72 H80 C80 80 74 84 66 84 H30 C22 84 16 80 16 72 Z" />
      </g>
    </>
  ),
  chips: (
    <>
      <Shadow y={88} rx={26} />
      <g className="a-bob">
        {[30, 38, 46, 54, 62].map((x, i) => (
          <R key={x} f={i % 2 ? K.mustardD : K.mustard} x={x} y={14 + (i % 3) * 6} w="7" h="40" r="2" transform={`rotate(${(i - 2) * 6} ${x} 60)`} />
        ))}
      </g>
      <P f={K.red} d="M24 44 H72 L66 86 H30 Z" />
      <P f={K.white} d="M38 58 H58 L56 70 H40 Z" o={0.9} />
      <C f={K.red} x={48} y={64} r={3} />
    </>
  ),
  cereal: bowl(K.cream, (
    <g className="a-bob">
      {[[28, 42], [38, 38], [48, 40], [58, 37], [68, 42], [44, 44], [60, 44]].map(([x, y], i) => (
        <C key={x + y} f={i % 2 ? K.mustard : K.orange} x={x} y={y} r={4} />
      ))}
    </g>
  )),
  lentils: bowl(K.orange, (
    <g className="a-steam">
      <B c={K.grey} w={3} o={0.6} d="M38 34 C34 28 42 24 38 18 M56 34 C52 28 60 24 56 18" />
    </g>
  )),
  popcorn: (
    <>
      <Shadow y={88} rx={24} />
      <g className="a-bounce">
        {[[34, 26], [46, 20], [58, 26], [40, 34], [54, 32], [30, 36], [64, 36], [48, 30]].map(([x, y]) => (
          <C key={'b' + x + y} f={K.tan} x={x + 1} y={y + 1.5} r={7.5} />
        ))}
        {[[34, 26], [46, 20], [58, 26], [40, 34], [54, 32], [30, 36], [64, 36], [48, 30]].map(([x, y]) => (
          <C key={x + y} f={K.cream} x={x} y={y} r={6.5} />
        ))}
        <C f={K.mustard} x={44} y={24} r={2} />
        <C f={K.mustard} x={58} y={30} r={2} />
      </g>
      <P f={K.white} d="M26 40 H70 L64 86 H32 Z" />
      {[32, 44, 56].map((x) => (
        <P key={x} f={K.red} d={`M${x} 40 H${x + 6} L${x + 5} 86 H${x + 1.5} Z`} />
      ))}
    </>
  ),

  mango: (
    <>
      <Shadow y={86} rx={26} />
      <g className="a-rock">
        <P f={K.mustard} d="M30 30 C44 18 72 26 72 54 C72 74 56 84 42 82 C26 80 20 64 22 50 C24 40 26 34 30 30 Z" />
        <P f={K.orange} d="M52 82 C64 78 72 66 72 54 C66 64 58 72 46 76 Z" />
        <P f={K.red} d="M30 30 C38 24 50 22 58 26 C48 28 38 34 32 44 Z" o={0.5} />
        <B c={K.brownD} w={3} d="M42 24 L44 14" />
        <P f={K.green} d="M44 16 C52 8 62 10 64 14 C56 18 50 18 44 16 Z" />
      </g>
    </>
  ),
  kiwi: (
    <>
      <Shadow y={86} rx={30} />
      <C f={K.brown} x={36} y={54} r={22} />
      <g className="a-tilt">
        <C f={K.brown} x={60} y={54} r={24} />
        <C f={K.lime} x={60} y={54} r={20} />
        <C f={K.cream} x={60} y={54} r={7} />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <E key={a} f={K.navy} x={60 + Math.cos((a * Math.PI) / 180) * 11} y={54 + Math.sin((a * Math.PI) / 180) * 11} rx={1} ry={1.8} />
        ))}
      </g>
    </>
  ),
  plum: (
    <>
      <Shadow y={86} rx={26} />
      <g className="a-swing">
        <C f={K.purple} x={48} y={54} r={26} />
        <P f={'#5f46a8'} d="M48 28 C44 40 44 66 48 80 C40 76 34 66 34 54 C34 42 40 32 48 28 Z" o={0.6} />
        <C f={K.white} x={60} y={42} r={4} o={0.4} />
        <B c={K.brownD} w={3} d="M48 30 L50 18" />
        <P f={K.green} d="M50 20 C58 12 68 14 70 18 C62 22 56 22 50 20 Z" />
      </g>
    </>
  ),
  coconut: (
    <>
      <Shadow y={86} rx={32} />
      <C f={K.brownD} x={34} y={58} r={22} />
      <C f={K.navy} x={28} y={52} r={2.5} />
      <C f={K.navy} x={36} y={50} r={2.5} />
      <C f={K.navy} x={32} y={58} r={2.5} />
      <g className="a-rock">
        <P f={K.brownD} d="M44 58 C44 44 56 36 70 36 C84 36 92 46 92 58 Z" />
        <P f={K.white} d="M50 58 C50 48 60 42 70 42 C80 42 86 48 86 58 Z" />
        <P f={K.brown} d="M44 58 H92 C92 72 82 80 68 80 C54 80 44 72 44 58 Z" />
      </g>
    </>
  ),
  avocado: (
    <>
      <Shadow y={86} rx={28} />
      <g className="a-tilt">
        <P f={K.greenD} d="M48 12 C60 12 64 26 70 40 C80 60 70 84 48 84 C26 84 16 60 26 40 C32 26 36 12 48 12 Z" />
        <P f={K.lime} d="M48 18 C57 18 60 30 65 42 C73 60 64 78 48 78 C32 78 23 60 31 42 C36 30 39 18 48 18 Z" />
        <C f={K.brown} x={48} y={58} r={12} />
        <C f={K.white} x={44} y={54} r={3} o={0.4} />
      </g>
    </>
  ),
  garlic: (
    <>
      <Shadow y={86} rx={26} />
      <g className="a-bob">
        <P f={K.tan} d="M50 18 C54 28 74 38 74 60 C74 78 62 86 50 86 C38 86 26 78 26 60 C26 38 46 28 50 18 Z" />
        <P f={K.cream} d="M48 16 C52 26 72 36 72 58 C72 76 60 84 48 84 C36 84 24 76 24 58 C24 36 44 26 48 16 Z" />
        <P f={K.white} d="M48 22 C44 38 40 56 44 82 C34 80 26 72 26 58 C26 40 42 30 48 22 Z" o={0.8} />
        <L c={K.tan} w={1.2} d="M48 28 C50 44 52 62 50 82 M60 40 C64 54 64 68 60 80" />
        <B c={K.tan} w={4} d="M48 18 V8" />
        <L c={K.tan} w={1} d="M40 84 L38 90 M48 84 V90 M56 84 L58 90" />
      </g>
    </>
  ),
  cabbage: (
    <>
      <Shadow y={86} rx={32} />
      <g className="a-bob">
        <C f={K.green} x={48} y={54} r={30} />
        <C f={K.lime} x={48} y={54} r={22} />
        <C f={K.sage} x={48} y={54} r={13} />
        <P f={K.green} d="M18 54 C18 40 26 30 36 28 C30 38 30 50 34 60 C28 62 22 60 18 54 Z" />
        <P f={K.green} d="M78 54 C78 40 70 30 60 28 C66 38 66 50 62 60 C68 62 74 60 78 54 Z" />
        <L c={K.white} w={1.2} o={0.7} d="M48 30 V78 M30 46 Q48 54 66 46" />
      </g>
    </>
  ),
  spinach: (
    <>
      <Shadow y={88} rx={26} />
      <B c={K.sage} w={4} d="M48 88 V58 M48 70 L32 54 M48 66 L66 50" />
      <g className="a-sway">
        <P f={K.greenD} d="M48 60 C34 56 26 36 34 22 C46 22 54 40 48 60 Z" />
        <P f={K.green} d="M32 56 C18 54 10 40 14 30 C24 30 34 42 32 56 Z" />
        <P f={K.green} d="M66 52 C80 50 88 36 84 26 C74 26 64 38 66 52 Z" />
        <L c={K.lime} w={1.2} d="M48 58 L38 28 M30 54 L18 34 M68 50 L80 30" />
      </g>
    </>
  ),
  corn: (
    <>
      <Shadow y={88} rx={22} />
      <g className="a-sway">
        <E f={K.mustard} x={48} y={46} rx={14} ry={32} />
        {[22, 30, 38, 46, 54, 62, 70].map((y) =>
          [40, 48, 56].map((x) => <E key={x + '-' + y} f={K.mustardD} x={x} y={y} rx={2.6} ry={2.6} o={0.6} />),
        )}
        <P f={K.green} d="M48 86 C30 80 24 60 28 40 C34 56 40 70 48 78 Z" />
        <P f={K.greenD} d="M48 86 C66 80 72 60 68 40 C62 56 56 70 48 78 Z" />
      </g>
    </>
  ),
  peas: (
    <>
      <Shadow y={80} rx={36} />
      <g className="a-tilt">
        <P f={K.green} d="M12 52 C24 32 72 32 86 48 C72 64 24 68 12 52 Z" />
        <P f={K.lime} d="M18 52 C30 40 66 40 80 48 C66 58 30 60 18 52 Z" />
        {[28, 40, 52, 64].map((x) => (
          <C key={x} f={K.green} x={x} y={50} r={5.5} className="a-bob" />
        ))}
        <B c={K.greenD} w={3} d="M86 48 C90 44 92 40 90 36" />
      </g>
    </>
  ),
  cauliflower: (
    <>
      <Shadow y={86} rx={32} />
      <P f={K.green} d="M14 60 C14 44 28 50 34 62 L48 86 L62 62 C68 50 82 44 82 60 C82 76 66 86 48 86 C30 86 14 76 14 60 Z" />
      <g className="a-bob">
        {[[34, 46], [48, 38], [62, 46], [40, 58], [56, 58], [48, 50]].map(([x, y]) => (
          <C key={'b' + x + y} f={K.tan} x={x + 1} y={y + 2} r={11.5} />
        ))}
        {[[34, 46], [48, 38], [62, 46], [40, 58], [56, 58], [48, 50]].map(([x, y]) => (
          <C key={x + y} f={K.cream} x={x} y={y} r={10.5} />
        ))}
        <C f={K.white} x={44} y={36} r={3} o={0.8} />
      </g>
    </>
  ),

  tie: (
    <>
      <P f={K.white} d="M24 4 H72 V20 L48 28 L24 20 Z" />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '48px 22px' }}>
        <P f={K.blue} d="M42 18 H54 L56 26 L48 30 L40 26 Z" />
        <P f={K.blue} d="M42 30 H54 L60 74 L48 88 L36 74 Z" />
        {[40, 54, 68].map((y) => (
          <B key={y} c={K.sky} w={3} d={`M40 ${y} L58 ${y - 6}`} />
        ))}
      </g>
    </>
  ),
  sandals: (
    <>
      <Shadow y={84} rx={40} />
      {[28, 64].map((x, i) => (
        <g key={x} className={i ? 'a-step' : ''}>
          <E f={K.tan} x={x} y={52} rx={13} ry={30} />
          <E f={K.brown} x={x} y={52} rx={10} ry={26} o={0.35} />
          <B c={K.orange} w={6} d={`M${x - 11} 40 L${x + 11} 40`} />
          <B c={K.orange} w={5} d={`M${x - 11} 62 L${x + 11} 62`} />
        </g>
      ))}
    </>
  ),
  sunny: (
    <>
      <g className="a-rays" style={{ transformBox: 'view-box', transformOrigin: '48px 48px' }}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <R key={a} f={K.mustardD} x="45" y="8" w="6" h="16" r="3" transform={`rotate(${a} 48 48)`} />
        ))}
      </g>
      <C f={K.mustard} x={48} y={48} r={20} />
      <C f={K.navy} x={42} y={46} r={2} />
      <C f={K.navy} x={54} y={46} r={2} />
      <L c={K.navy} w={1.6} d="M42 54 Q48 58 54 54" />
    </>
  ),
  cloudy: (
    <>
      <C f={K.mustard} x={64} y={30} r={14} />
      <g className="a-float">
        <P f={K.grey} d="M16 66 C10 66 8 56 14 52 C14 42 26 38 32 44 C36 32 54 30 58 44 C68 42 74 50 72 58 C78 60 78 66 72 66 Z" />
      </g>
      <g className="a-drive">
        <P f={K.white} d="M34 82 C28 82 26 74 32 72 C32 64 42 62 46 66 C50 58 64 58 66 68 C74 68 76 76 72 82 Z" />
      </g>
    </>
  ),
  second: (
    <>
      <Shadow y={88} rx={26} />
      <R f={K.coral} x="42" y="6" w="12" h="8" r="2" />
      <C f={K.coral} x={48} y={52} r={32} />
      <C f={K.white} x={48} y={52} r={26} />
      {Array.from({ length: 12 }, (_, i) => (
        <R key={i} f={K.navy} x="47" y="28" w="2" h={i % 3 ? 3 : 6} transform={`rotate(${i * 30} 48 52)`} />
      ))}
      <g className="a-tick">
        <B c={K.red} w={2.5} d="M48 52 V30" />
      </g>
      <C f={K.navy} x={48} y={52} r={3} />
    </>
  ),
  weekend: (
    <>
      <Shadow y={88} rx={32} />
      <R f={K.white} x="14" y="18" w="68" h="66" r="6" />
      <R f={K.red} x="14" y="18" w="68" h="16" r="6" />
      <R f={K.red} x="14" y="28" w="68" h="6" />
      <B c={K.navy} w={4} d="M30 12 V24 M66 12 V24" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <R key={i} f={i > 4 ? K.mustard : K.grey} x={18 + i * 9} y="42" w="7" h="7" r="1.5" className={i > 4 ? 'a-pulse' : ''} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <R key={i} f={i > 4 ? K.mustard : K.grey} x={18 + i * 9} y="54" w="7" h="7" r="1.5" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <R key={i} f={i > 4 ? K.mustard : K.grey} x={18 + i * 9} y="66" w="7" h="7" r="1.5" />
      ))}
    </>
  ),
  now: (
    <>
      <Shadow y={88} rx={30} />
      <C f={K.green} x={48} y={48} r={34} />
      <C f={K.white} x={48} y={48} r={27} />
      <g className="a-pulse">
        <C f={K.green} x={48} y={48} r={10} />
      </g>
      <B c={K.navy} w={3} d="M48 48 V28 M48 48 L62 48" />
      <C f={K.navy} x={48} y={48} r={3} />
    </>
  ),
};
