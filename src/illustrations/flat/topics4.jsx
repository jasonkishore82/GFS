import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Second batch of topic words: food, fruit and vegetables, clothes, weather, time.
export default {
  sugar: (
    <>
      <Shadow y={82} rx={28} />
      <P f={K.skyL} d="M24 30 H72 L68 80 H28 Z" />
      <P f={K.white} d="M27 44 H69 L68 80 H28 Z" />
      <R f={K.white} x="30" y="20" w="14" h="14" r="2" transform="rotate(-10 37 27)" />
      <R f={K.white} x="50" y="18" w="14" h="14" r="2" transform="rotate(12 57 25)" />
      <R f={K.grey} x="30" y="20" w="14" h="4" r="1" transform="rotate(-10 37 27)" o={0.6} />
      <g className="a-bob">
        <R f={K.white} x="42" y="6" w="12" h="12" r="2" />
      </g>
      <R f={K.sky} x="27" y="56" w="41" h="8" o={0.6} />
    </>
  ),
  butter: (
    <>
      <Shadow y={80} rx={34} />
      <P f={K.skyL} d="M8 66 L18 76 H78 L88 66 Z" />
      <P f={K.mustard} d="M22 44 L56 34 L78 44 V64 L44 74 L22 64 Z" />
      <P f={K.mustardD} d="M44 54 L78 44 V64 L44 74 Z" />
      <P f={K.white} d="M22 44 L56 34 L78 44 L44 54 Z" o={0.5} />
      <g className="a-tilt">
        <R f={K.grey} x="56" y="14" w="6" h="28" r="2" transform="rotate(30 59 28)" />
        <R f={K.brownD} x="62" y="6" w="6" h="14" r="2" transform="rotate(30 65 13)" />
      </g>
    </>
  ),
  pizza: (
    <g className="a-rock">
      <C f={K.tan} x={48} y={50} r={36} />
      <C f={K.orange} x={48} y={50} r={30} />
      <C f={K.mustard} x={48} y={50} r={27} o={0.85} />
      {[[36, 38], [58, 36], [64, 56], [42, 62], [50, 48], [30, 54]].map(([x, y]) => (
        <C key={`${x}${y}`} f={K.red} x={x} y={y} r={5} />
      ))}
      <C f={K.green} x={46} y={30} r={2.5} />
      <C f={K.green} x={66} y={44} r={2.5} />
      <L d="M48 14 V86 M14 50 H82 M23 25 L73 75 M73 25 L23 75" c={K.tan} w={1.4} o={0.8} />
    </g>
  ),
  sandwich: (
    <>
      <Shadow y={80} rx={34} />
      <P f={K.tan} d="M12 64 L48 30 L84 64 Z" />
      <P f={K.green} d="M14 58 C20 54 26 60 32 56 C38 52 44 58 50 54 C56 50 62 56 68 52 C74 48 80 54 84 58 L82 62 H14 Z" />
      <P f={K.red} d="M18 56 H80 L78 60 H20 Z" o={0.9} />
      <P f={K.mustard} d="M20 52 H76 L74 56 H22 Z" />
      <P f={K.cream} d="M12 52 L48 18 L84 52 Z" />
      <P f={K.tan} d="M12 52 L48 18 L50 20 L16 52 Z" />
      <P f={K.tan} d="M12 64 H84 V70 H12 Z" />
    </>
  ),
  chocolate: (
    <>
      <Shadow y={84} rx={30} />
      <g className="a-tilt">
        <R f={K.brownD} x="22" y="18" w="52" h="64" r="3" />
        {Array.from({ length: 6 }, (_, i) => (
          <R key={i} f={K.brown} x={26 + (i % 2) * 24} y={22 + Math.floor(i / 2) * 20} w="20" h="16" r="2" />
        ))}
        <P f={K.red} d="M22 50 H74 V82 H22 Z" />
        <P f={K.white} d="M22 50 L74 46 V52 L22 56 Z" o={0.5} />
        <R f={K.mustard} x="34" y="62" w="28" h="8" r="2" />
      </g>
    </>
  ),
  'ice-cream': (
    <>
      <P f={K.tan} d="M30 46 H66 L48 88 Z" />
      <L d="M36 52 L56 76 M44 50 L60 64 M60 52 L40 76 M52 50 L36 64" c={K.brown} w={1.4} />
      <g className="a-bob">
        <C f={K.pink} x={36} y={38} r={12} />
        <C f={K.cream} x={60} y={38} r={12} />
        <C f={K.brownD} x={48} y={24} r={13} />
        <C f={K.red} x={50} y={10} r={4} />
        <P f={K.pink} d="M30 46 C32 54 36 52 36 46 Z" />
      </g>
    </>
  ),
  pasta: (
    <>
      <Shadow y={82} rx={34} />
      <E f={K.white} x={48} y={62} rx={38} ry={16} />
      <E f={K.mustard} x={48} y={56} rx={24} ry={12} />
      <L d="M28 56 C34 46 42 64 48 54 C54 44 60 62 68 52 M30 62 C38 54 44 68 52 60 C58 54 62 64 66 58" c={K.mustardD} w={2} />
      <C f={K.red} x={42} y={50} r={5} />
      <C f={K.red} x={56} y={58} r={5} />
      <C f={K.green} x={50} y={46} r={2.5} />
      <g className="a-steam">
        <R f={K.grey} x="46" y="16" w="4" h="14" r="2" o={0.7} />
      </g>
    </>
  ),

  cherry: (
    <g className="a-swing">
      <B d="M48 10 C42 22 36 40 30 56 M48 10 C54 26 62 42 66 52" c={K.greenD} w={3} />
      <P f={K.green} d="M48 10 C56 4 68 6 72 12 C62 16 54 16 48 10 Z" />
      <C f={K.red} x={30} y={66} r={14} />
      <C f={K.red} x={66} y={62} r={14} />
      <C f={K.redD} x={34} y={70} r={9} o={0.4} />
      <C f={K.white} x={24} y={60} r={3} o={0.6} />
      <C f={K.white} x={60} y={56} r={3} o={0.6} />
    </g>
  ),
  peach: (
    <>
      <Shadow y={84} rx={26} />
      <C f={K.orange} x={48} y={54} r={30} />
      <C f={K.coral} x={58} y={58} r={22} o={0.7} />
      <L d="M48 26 C42 42 42 66 48 82" c={K.orangeD} w={1.6} />
      <R f={K.brownD} x="46" y="16" w="4" h="10" r="2" />
      <g className="a-flutter">
        <P f={K.green} d="M50 22 C56 10 70 10 72 14 C66 22 58 24 50 22 Z" />
      </g>
    </>
  ),
  pineapple: (
    <g className="a-sway">
      <P f={K.green} d="M48 30 L40 6 L48 16 L52 2 L56 16 L66 8 L58 30 Z" />
      <P f={K.greenD} d="M48 30 L32 12 L44 24 Z M56 30 L70 16 L60 30 Z" />
      <E f={K.mustard} x={52} y={60} rx={22} ry={28} />
      <L d="M34 44 L66 76 M30 58 L56 84 M40 34 L72 66 M70 44 L38 76 M74 58 L48 84 M64 34 L32 66" c={K.mustardD} w={1.6} />
    </g>
  ),
  watermelon: (
    <g className="a-rock">
      <P f={K.green} d="M10 40 A38 38 0 0 0 86 40 Z" />
      <P f={K.white} d="M14 40 A34 34 0 0 0 82 40 Z" />
      <P f={K.red} d="M18 40 A30 30 0 0 0 78 40 Z" />
      {[[34, 50], [48, 56], [62, 50], [42, 64], [56, 64], [48, 46]].map(([x, y]) => (
        <E key={`${x}${y}`} f={K.navy} x={x} y={y} rx={1.6} ry={2.8} />
      ))}
    </g>
  ),
  cucumber: (
    <>
      <Shadow y={78} rx={34} />
      <g className="a-tilt">
        <P f={K.greenD} d="M14 60 C12 50 20 44 30 42 L70 32 C80 30 86 36 86 44 C86 52 80 56 70 58 L30 68 C20 70 16 66 14 60 Z" />
        <L d="M24 56 L76 42" c={K.lime} w={2} o={0.7} />
        {[[30, 50], [44, 46], [58, 42], [36, 60], [52, 56], [68, 50]].map(([x, y]) => (
          <C key={`${x}${y}`} f={K.lime} x={x} y={y} r={1.2} />
        ))}
      </g>
      <C f={K.lime} x={78} y={70} r={10} />
      <C f={K.white} x={78} y={70} r={7} o={0.8} />
    </>
  ),
  pepper: (
    <>
      <Shadow y={86} rx={24} />
      <P f={K.red} d="M24 40 C24 28 36 24 48 28 C60 24 72 28 72 40 C72 58 66 82 56 84 C50 86 50 80 48 80 C46 80 46 86 40 84 C30 82 24 58 24 40 Z" />
      <P f={K.redD} d="M48 30 C46 46 46 66 48 80 C50 66 50 46 48 30 Z" o={0.5} />
      <E f={K.white} x={34} y={44} rx={3} ry={8} o={0.5} />
      <P f={K.green} d="M38 30 C40 22 56 22 58 30 C52 32 44 32 38 30 Z" />
      <g className="a-sway">
        <B d="M48 24 C48 16 52 10 58 10" c={K.greenD} w={4} />
      </g>
    </>
  ),
  mushroom: (
    <>
      <Shadow y={86} rx={28} />
      <P f={K.cream} d="M38 50 H58 L60 84 H36 Z" />
      <g className="a-bob">
        <P f={K.red} d="M12 52 C12 26 30 14 48 14 C66 14 84 26 84 52 Z" />
        <C f={K.white} x={32} y={34} r={6} />
        <C f={K.white} x={56} y={26} r={5} />
        <C f={K.white} x={68} y={42} r={5} />
        <C f={K.white} x={44} y={46} r={3} />
      </g>
    </>
  ),

  sweater: (
    <g className="a-sway">
      <P f={K.purple} d="M36 16 L20 20 L8 40 L10 74 H22 V40 L26 84 H70 L74 40 V74 H86 L88 40 L76 20 L60 16 C56 22 40 22 36 16 Z" />
      <P f={K.lilac} d="M36 16 C40 24 56 24 60 16 L58 14 C54 18 42 18 38 14 Z" />
      <R f={K.lilac} x="26" y="78" w="44" h="6" />
      <R f={K.lilac} x="10" y="68" w="12" h="6" />
      <R f={K.lilac} x="74" y="68" w="12" h="6" />
      <P f={K.white} d="M36 46 L42 40 L48 46 L54 40 L60 46 L54 52 L48 46 L42 52 Z" o={0.7} />
    </g>
  ),
  shorts: (
    <g className="a-sway">
      <R f={K.navy} x="22" y="22" w="52" h="8" r="2" />
      <P f={K.coral} d="M22 30 H74 L80 70 H54 L48 46 L42 70 H16 Z" />
      <L d="M48 30 V44" c={K.red} w={1.6} />
      <R f={K.white} x="16" y="64" w="26" h="6" o={0.5} />
      <R f={K.white} x="54" y="64" w="26" h="6" o={0.5} />
    </g>
  ),
  boots: (
    <>
      <Shadow y={86} rx={38} />
      <g className="a-step">
        <P f={K.brown} d="M14 16 H34 V58 C42 60 48 64 48 72 V80 H12 V72 C12 64 14 58 14 50 Z" />
        <R f={K.brownD} x="12" y="76" w="36" h="6" r="2" />
        <R f={K.brownD} x="14" y="16" w="20" h="6" />
      </g>
      <g className="a-step" style={{ animationDelay: '-0.8s' }}>
        <P f={K.brown} d="M50 20 H70 V58 C78 60 84 64 84 72 V80 H48 V72 C48 64 50 58 50 50 Z" />
        <R f={K.brownD} x="48" y="76" w="36" h="6" r="2" />
        <R f={K.brownD} x="50" y="20" w="20" h="6" />
      </g>
    </>
  ),
  belt: (
    <g className="a-tilt">
      <R f={K.brownD} x="6" y="42" w="84" h="12" r="3" />
      {[20, 28, 36].map((x) => (
        <C key={x} f={K.brown} x={x} y={48} r={1.5} />
      ))}
      <R f={K.mustard} x="50" y="36" w="24" h="24" r="4" />
      <R f={K.brownD} x="55" y="41" w="14" h="14" r="2" />
      <R f={K.mustardD} x="60" y="46" w="12" h="4" r="1" />
    </g>
  ),
  cap: (
    <>
      <Shadow y={74} rx={36} />
      <g className="a-tilt">
        <P f={K.blue} d="M16 62 C16 36 30 24 48 24 C66 24 76 36 76 62 Z" />
        <P f={K.navy} d="M52 62 H92 C92 70 84 72 70 72 H52 Z" />
        <C f={K.navy} x={46} y={24} r={4} />
        <L d="M46 26 V62 M32 32 C30 42 30 52 32 62 M60 32 C62 42 62 52 60 62" c={K.navy} w={1.2} />
      </g>
    </>
  ),
  pyjamas: (
    <g className="a-sway">
      <P f={K.skyL} d="M36 10 L22 14 L10 30 L18 38 L24 32 V56 H72 V32 L78 38 L86 30 L74 14 L60 10 C56 16 40 16 36 10 Z" />
      <P f={K.skyL} d="M24 58 H72 L74 88 H54 L48 70 L42 88 H22 Z" />
      {[[30, 24], [48, 30], [64, 22], [36, 44], [58, 46], [32, 70], [62, 74], [48, 62]].map(([x, y]) => (
        <P key={`${x}${y}`} f={K.mustard} d={`M${x} ${y - 3} L${x + 1} ${y - 1} L${x + 3} ${y} L${x + 1} ${y + 1} L${x} ${y + 3} L${x - 1} ${y + 1} L${x - 3} ${y} L${x - 1} ${y - 1} Z`} />
      ))}
      <C f={K.navy} x={48} y={24} r={1.5} />
      <C f={K.navy} x={48} y={36} r={1.5} />
      <C f={K.navy} x={48} y={48} r={1.5} />
    </g>
  ),

  fog: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="76" r="6" />
      <P f={K.greyD} d="M20 60 L32 34 L44 60 Z" o={0.4} />
      <P f={K.greyD} d="M54 60 L66 30 L78 60 Z" o={0.4} />
      <g className="a-nudge">
        <R f={K.white} x="10" y="40" w="56" h="7" r="3.5" o={0.9} />
        <R f={K.white} x="28" y="54" w="58" h="7" r="3.5" o={0.9} />
        <R f={K.white} x="14" y="68" w="50" h="7" r="3.5" o={0.9} />
      </g>
    </>
  ),
  rainbow: (
    <>
      {[[K.red, 38], [K.orange, 33], [K.mustard, 28], [K.green, 23], [K.sky, 18], [K.purple, 13]].map(([f, r]) => (
        <P key={r} f={f} d={`M${48 - r} 70 A${r} ${r} 0 0 1 ${48 + r} 70 H${48 + r - 5} A${r - 5} ${r - 5} 0 0 0 ${48 - r + 5} 70 Z`} />
      ))}
      <g className="a-float">
        <P f={K.white} d="M8 74 C2 74 2 64 8 64 C10 56 22 56 24 64 C30 64 30 74 24 74 Z" />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.6s' }}>
        <P f={K.white} d="M72 74 C66 74 66 64 72 64 C74 56 86 56 88 64 C94 64 94 74 88 74 Z" />
      </g>
    </>
  ),
  ice: (
    <>
      <R f={K.sky} x="6" y="62" w="84" h="24" r="4" />
      <g className="a-shake">
        <P f={K.skyL} d="M20 62 L28 30 H56 L64 46 L60 62 Z" />
        <P f={K.white} d="M28 30 H56 L50 38 H32 Z" o={0.8} />
        <L d="M34 42 L30 58 M44 44 L42 54" c={K.white} w={2} />
      </g>
      <P f={K.skyL} d="M62 62 L68 46 L80 50 L82 62 Z" />
    </>
  ),
  lightning: (
    <>
      <R f={K.navy} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-pulse">
        <P f={K.mustard} d="M52 12 L30 52 H46 L38 86 L68 40 H52 L62 12 Z" />
      </g>
    </>
  ),
  umbrella: (
    <>
      <g className="a-fall">
        <R f={K.sky} x="16" y="8" w="3" h="9" r="1.5" />
        <R f={K.sky} x="78" y="12" w="3" h="9" r="1.5" />
      </g>
      <g className="a-sway">
        <P f={K.red} d="M8 46 C8 24 26 12 48 12 C70 12 88 24 88 46 C82 42 76 42 72 46 C66 42 58 42 54 46 C48 42 40 42 34 46 C28 42 20 42 16 46 C14 44 10 44 8 46 Z" />
        <P f={K.redD} d="M48 12 C38 22 34 34 34 46 C40 42 46 42 48 44 Z" o={0.5} />
        <B d="M48 44 V76 C48 84 38 84 38 78" c={K.navy} w={4} />
      </g>
    </>
  ),
  season: (
    <>
      <C f={K.lime} x={48} y={48} r={36} />
      <P f={K.lime} d="M48 48 V12 A36 36 0 0 0 12 48 Z" />
      <P f={K.mustard} d="M48 48 V12 A36 36 0 0 1 84 48 Z" />
      <P f={K.orange} d="M48 48 H84 A36 36 0 0 1 48 84 Z" />
      <P f={K.skyL} d="M48 48 V84 A36 36 0 0 1 12 48 Z" />
      <P f={K.green} d="M32 22 C26 26 24 34 28 38 C34 34 36 28 32 22 Z" />
      <C f={K.white} x={64} y={30} r={7} />
      <P f={K.brownD} d="M62 64 C66 58 74 58 76 62 C72 68 66 70 62 64 Z" />
      <C f={K.white} x={30} y={64} r={4} />
      <C f={K.white} x={38} y={72} r={2.5} />
      <g className="a-spin" style={{ animationDuration: '20s' }}>
        <R f={K.navy} x="46.5" y="20" w="3" h="28" r="1.5" />
      </g>
      <C f={K.navy} x={48} y={48} r={4} />
    </>
  ),

  afternoon: (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-rays">
        <C f={K.mustard} x={64} y={36} r={12} />
      </g>
      <R f={K.green} x="6" y="66" w="84" h="20" r="4" />
      <P f={K.greenD} d="M10 66 L22 54 L34 66 Z" />
      <P f={K.white} d="M18 32 C12 32 12 24 18 24 C20 18 30 18 32 24 C38 24 38 32 32 32 Z" />
    </>
  ),
  noon: (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-rays">
        <C f={K.mustard} x={48} y={36} r={14} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <R key={a} f={K.mustardD} x="46.5" y="12" w="3" h="7" r="1.5" transform={`rotate(${a} 48 36)`} />
        ))}
      </g>
      <R f={K.mustard} x="6" y="70" w="84" h="16" r="4" />
      <B d="M48 70 V56" c={K.greenD} w={3} />
      <E f={K.shade} x={48} y={71} rx={4} ry={1.5} />
    </>
  ),
  midnight: (
    <>
      <R f={K.navy} x="6" y="10" w="84" h="76" r="6" />
      <C f={K.white} x={48} y={50} r={24} />
      {Array.from({ length: 12 }, (_, h) => {
        const a = (h / 12) * Math.PI * 2;
        return <C key={h} f={K.greyD} x={48 + Math.sin(a) * 18} y={50 - Math.cos(a) * 18} r={1.2} />;
      })}
      <R f={K.navy} x="46" y="32" w="4" h="18" r="2" />
      <R f={K.coral} x="47" y="29" w="2" h="21" r="1" />
      <P f={K.mustard} d="M78 18 C70 20 68 30 74 34 C68 34 64 28 66 22 C68 18 74 16 78 18 Z" />
      <g className="a-twinkle">
        <C f={K.white} x={16} y={20} r={1.5} />
        <C f={K.white} x={80} y={76} r={1.5} />
      </g>
    </>
  ),
  calendar: (
    <>
      <Shadow y={86} rx={32} />
      <R f={K.white} x="14" y="18" w="68" h="64" r="6" />
      <R f={K.blue} x="14" y="18" w="68" h="14" r="6" />
      <R f={K.blue} x="14" y="26" w="68" h="6" />
      <B d="M30 12 V24 M66 12 V24" c={K.navy} w={4} />
      {Array.from({ length: 20 }, (_, i) => (
        <R key={i} f={i === 13 ? K.coral : K.cream} x={20 + (i % 5) * 11.6} y={38 + Math.floor(i / 5) * 10.4} w="8.6" h="7.4" r="1.5" />
      ))}
      <g className="a-page">
        <P f={K.skyL} d="M66 82 L82 66 V82 Z" />
      </g>
    </>
  ),
  clock: (
    <>
      <R f={K.brown} x="30" y="70" w="36" h="16" r="3" />
      <g className="a-shake">
        <C f={K.coral} x={48} y={46} r={28} />
        <C f={K.white} x={48} y={46} r={22} />
        <C f={K.coral} x={28} y={20} r={7} />
        <C f={K.coral} x={68} y={20} r={7} />
        <B d="M48 46 V32 M48 46 L58 50" c={K.navy} w={3} />
        <C f={K.navy} x={48} y={46} r={2.5} />
        <B d="M30 72 L26 80 M66 72 L70 80" c={K.coral} w={3} />
      </g>
    </>
  ),
};
