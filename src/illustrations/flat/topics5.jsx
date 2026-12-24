import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Second batch of topic words: places, transport, hobbies, school, home, nature.
const building = (wall, roof, children) => (
  <>
    <Shadow y={86} rx={40} />
    <R f={wall} x="12" y="34" w="72" h="50" r="2" />
    {roof}
    {children}
  </>
);

export default {
  church: (
    <>
      <Shadow y={86} rx={36} />
      <R f={K.cream} x="22" y="44" w="52" h="40" r="2" />
      <P f={K.red} d="M18 46 L48 24 L78 46 Z" />
      <R f={K.cream} x="40" y="14" w="16" h="34" />
      <P f={K.red} d="M38 16 L48 4 L58 16 Z" />
      <g className="a-swing">
        <C f={K.mustard} x={48} y={26} r={4} />
      </g>
      <P f={K.brownD} d="M40 84 V66 C40 58 56 58 56 66 V84 Z" />
      <P f={K.sky} d="M26 70 V58 C26 52 34 52 34 58 V70 Z" />
      <P f={K.sky} d="M62 70 V58 C62 52 70 52 70 58 V70 Z" />
    </>
  ),
  museum: building(
    K.white,
    <>
      <P f={K.tan} d="M8 36 L48 14 L88 36 Z" />
      <C f={K.white} x={48} y={28} r={4} />
    </>,
    <>
      {[18, 32, 58, 72].map((x) => (
        <R key={x} f={K.cream} x={x} y="40" w="7" h="36" r="1" />
      ))}
      <R f={K.tan} x="8" y="76" w="80" h="8" r="1" />
      <g className="a-bob">
        <C f={K.mustard} x={48} y={50} r={6} />
        <R f={K.navy} x="44" y="58" w="8" h="12" r="1" />
      </g>
    </>,
  ),
  'post-office': building(
    K.mustard,
    <R f={K.mustardD} x="8" y="26" w="80" h="10" r="2" />,
    <>
      <R f={K.skyL} x="18" y="44" w="26" h="20" r="2" />
      <R f={K.navy} x="54" y="48" w="20" h="36" r="2" />
      <g className="a-bob">
        <R f={K.white} x="22" y="48" w="18" h="12" r="1" />
        <P f={K.coral} d="M22 48 L31 55 L40 48 Z" />
      </g>
      <R f={K.red} x="20" y="68" w="14" h="16" r="3" />
    </>,
  ),
  cinema: building(
    K.purple,
    <R f={K.navy} x="8" y="22" w="80" h="14" r="2" />,
    <>
      {[16, 26, 36, 46, 56, 66, 76].map((x, i) => (
        <g key={x} className="a-twinkle" style={{ animationDelay: `${-i * 0.3}s` }}>
          <C f={K.mustard} x={x + 2} y={29} r={2} />
        </g>
      ))}
      <R f={K.white} x="20" y="42" w="56" h="18" r="2" />
      <R f={K.coral} x="26" y="47" w="44" h="8" r="2" />
      <R f={K.navy} x="38" y="64" w="20" h="20" r="2" />
    </>,
  ),
  pharmacy: building(
    K.white,
    <R f={K.green} x="8" y="26" w="80" h="10" r="2" />,
    <>
      <g className="a-pulse">
        <R f={K.green} x="58" y="42" w="8" h="22" r="1.5" />
        <R f={K.green} x="51" y="49" w="22" h="8" r="1.5" />
      </g>
      <R f={K.skyL} x="18" y="42" w="26" h="22" r="2" />
      <R f={K.sage} x="22" y="54" w="6" h="8" r="2" />
      <R f={K.coral} x="32" y="52" w="6" h="10" r="2" />
      <R f={K.greenD} x="40" y="68" w="16" h="16" r="2" />
    </>,
  ),
  bakery: building(
    K.cream,
    <P f={K.orange} d="M8 36 H88 L84 24 H12 Z" />,
    <>
      <R f={K.skyL} x="18" y="42" w="34" h="22" r="2" />
      <g className="a-bob">
        <E f={K.tan} x={30} y={58} rx={9} ry={5} />
        <E f={K.orange} x={44} y={58} rx={6} ry={5} />
        <L d="M26 56 L28 60 M30 55 L32 59 M34 56 L36 60" c={K.brown} w={1.2} />
      </g>
      <R f={K.brownD} x="58" y="46" w="18" h="38" r="2" />
    </>,
  ),
  'police-station': building(
    K.sky,
    <R f={K.navy} x="8" y="24" w="80" h="12" r="2" />,
    <>
      <g className="a-pulse">
        <R f={K.sky} x="40" y="14" w="16" h="10" r="3" />
        <C f={K.red} x={44} y={19} r={2.5} />
        <C f={K.blue} x={52} y={19} r={2.5} />
      </g>
      <R f={K.white} x="18" y="42" w="18" h="14" r="1" />
      <R f={K.white} x="60" y="42" w="18" h="14" r="1" />
      <P f={K.mustard} d="M48 42 L51 48 L58 48 L52 52 L54 58 L48 54 L42 58 L44 52 L38 48 L45 48 Z" />
      <R f={K.navy} x="40" y="62" w="16" h="22" r="2" />
    </>,
  ),

  truck: (
    <>
      <Shadow y={80} rx={42} />
      <g className="a-drive">
        <R f={K.white} x="6" y="28" w="54" h="40" r="3" />
        <R f={K.coral} x="6" y="54" w="54" h="6" />
        <P f={K.coral} d="M60 40 H76 L88 54 V68 H60 Z" />
        <R f={K.skyL} x="66" y="45" w="12" h="10" r="1" />
        <C f={K.navy} x={20} y={70} r={7} />
        <C f={K.navy} x={44} y={70} r={7} />
        <C f={K.navy} x={76} y={70} r={7} />
        <C f={K.grey} x={20} y={70} r={2.6} />
        <C f={K.grey} x={44} y={70} r={2.6} />
        <C f={K.grey} x={76} y={70} r={2.6} />
      </g>
    </>
  ),
  tram: (
    <>
      <B d="M8 12 H88" c={K.greyD} w={2} />
      <g className="a-drive">
        <B d="M40 12 L48 24 L56 12" c={K.navy} w={2} />
        <R f={K.green} x="10" y="24" w="76" h="46" r="8" />
        {[16, 34, 52, 70].map((x) => (
          <R key={x} f={K.skyL} x={x} y="32" w="12" h="14" r="2" />
        ))}
        <R f={K.white} x="10" y="52" w="76" h="5" />
        <C f={K.navy} x={26} y={72} r={5} />
        <C f={K.navy} x={70} y={72} r={5} />
      </g>
      <R f={K.greyD} x="6" y="78" w="84" h="3" r="1.5" />
    </>
  ),
  underground: (
    <>
      <P f={K.greyD} d="M6 86 V40 C6 18 26 8 48 8 C70 8 90 18 90 40 V86 Z" />
      <P f={K.navy} d="M12 86 V42 C12 24 28 14 48 14 C68 14 84 24 84 42 V86 Z" />
      <g className="a-arrive">
        <R f={K.red} x="22" y="30" w="52" h="48" r="10" />
        <R f={K.skyL} x="30" y="38" w="36" h="16" r="3" />
        <C f={K.mustard} x={32} y={66} r={4} />
        <C f={K.mustard} x={64} y={66} r={4} />
      </g>
      <R f={K.grey} x="12" y="80" w="72" h="6" />
    </>
  ),
  ship: (
    <>
      <R f={K.blue} x="6" y="66" w="84" h="20" r="4" />
      <g className="a-rock">
        <P f={K.navy} d="M10 58 H86 L76 74 H20 Z" />
        <R f={K.red} x="10" y="58" w="76" h="5" />
        <R f={K.white} x="24" y="40" w="46" h="18" r="2" />
        {[28, 38, 48, 58].map((x) => (
          <C key={x} f={K.sky} x={x + 2} y={49} r={2.5} />
        ))}
        <R f={K.white} x="34" y="28" w="26" h="12" r="2" />
        <R f={K.coral} x="60" y="16" w="8" h="24" />
        <R f={K.navy} x="60" y="16" w="8" h="5" />
      </g>
      <g className="a-smoke">
        <C f={K.grey} x={64} y={10} r={4} />
      </g>
    </>
  ),
  helicopter: (
    <g className="a-float">
      <g className="a-spin" style={{ animationDuration: '0.6s', transformOrigin: '50% 50%' }}>
        <R f={K.navy} x="12" y="14" w="64" h="3" r="1.5" />
      </g>
      <R f={K.navy} x="42" y="16" w="4" h="10" />
      <P f={K.coral} d="M20 46 C20 32 32 26 44 26 C58 26 66 34 66 46 C66 56 58 60 44 60 C32 60 20 56 20 46 Z" />
      <P f={K.skyL} d="M24 44 C24 36 30 32 38 32 V46 H24 Z" />
      <R f={K.coral} x="64" y="40" w="22" h="6" r="3" />
      <R f={K.navy} x="82" y="32" w="4" h="16" r="2" />
      <B d="M30 60 V68 M56 60 V68 M22 68 H64" c={K.navy} w={3} />
    </g>
  ),
  'traffic-light': (
    <>
      <R f={K.greyD} x="44" y="62" w="8" h="26" />
      <R f={K.navy} x="32" y="8" w="32" h="58" r="8" />
      <g className="a-pulse">
        <C f={K.red} x={48} y={21} r={7} />
      </g>
      <C f={K.mustard} x={48} y={37} r={7} o={0.35} />
      <C f={K.green} x={48} y={53} r={7} o={0.35} />
    </>
  ),

  reading: (
    <>
      <Shadow y={82} rx={36} />
      <g className="a-page">
        <P f={K.white} d="M48 30 C38 24 22 24 12 28 V76 C22 72 38 72 48 78 Z" />
        <P f={K.cream} d="M48 30 C58 24 74 24 84 28 V76 C74 72 58 72 48 78 Z" />
      </g>
      <P f={K.blue} d="M48 78 C38 72 22 72 12 76 V80 C22 76 38 76 48 82 C58 76 74 76 84 80 V76 C74 72 58 72 48 78 Z" />
      {[36, 44, 52, 60].map((y) => (
        <g key={y}>
          <R f={K.skyL} x="18" y={y} w="24" h="2.5" r="1.25" />
          <R f={K.tan} x="54" y={y} w="24" h="2.5" r="1.25" o={0.6} />
        </g>
      ))}
    </>
  ),
  cooking: (
    <>
      <R f={K.greyD} x="10" y="70" w="76" h="6" r="2" />
      <P f={K.navy} d="M18 46 H66 V62 C66 68 62 70 56 70 H28 C22 70 18 68 18 62 Z" />
      <R f={K.navy} x="66" y="50" w="20" h="5" r="2.5" />
      <E f={K.orange} x={42} y={46} rx={24} ry={4} />
      <g className="a-bounce">
        <C f={K.mustard} x={36} y={34} r={4} />
        <C f={K.red} x={48} y={28} r={4} />
        <C f={K.green} x={56} y={36} r={3} />
      </g>
      <g className="a-steam">
        <R f={K.grey} x="26" y="12" w="4" h="12" r="2" o={0.7} />
      </g>
    </>
  ),
  gardening: (
    <>
      <R f={K.brown} x="6" y="72" w="84" h="14" r="3" />
      <g className="a-sway">
        <B d="M68 72 V54" c={K.greenD} w={3} />
        <P f={K.green} d="M68 60 C60 56 58 50 60 46 C66 48 68 54 68 60 Z" />
        <P f={K.green} d="M68 56 C76 52 78 46 76 42 C70 44 68 50 68 56 Z" />
      </g>
      <g className="a-tilt">
        <P f={K.sage} d="M14 40 H44 L42 64 H16 Z" />
        <R f={K.sage} x="44" y="44" w="22" h="5" r="2.5" transform="rotate(-20 44 46)" />
        <B d="M20 40 C20 28 38 28 38 40" c={K.greenD} w={3} />
      </g>
      <g className="a-drip">
        <C f={K.sky} x={64} y={44} r={2} />
      </g>
    </>
  ),
  singing: (
    <>
      <R f={K.greyD} x="44" y="44" w="8" h="40" r="2" />
      <R f={K.grey} x="34" y="82" w="28" h="5" r="2.5" />
      <C f={K.navy} x={48} y={30} r={14} />
      <L d="M38 24 H58 M36 30 H60 M38 36 H58" c={K.greyD} w={1.4} />
      <g className="a-float">
        <C f={K.coral} x={74} y={28} r={4} />
        <R f={K.coral} x="76" y="12" w="2.5" h="16" r="1" />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.6s' }}>
        <C f={K.purple} x={20} y={36} r={3.5} />
        <R f={K.purple} x="22" y="22" w="2" h="14" r="1" />
      </g>
    </>
  ),
  'video-games': (
    <g className="a-rock">
      <P f={K.navy} d="M20 36 H76 C86 36 90 46 88 60 C86 72 78 76 70 68 L62 60 H34 L26 68 C18 76 10 72 8 60 C6 46 10 36 20 36 Z" />
      <R f={K.white} x="22" y="45" w="4" h="14" r="1" />
      <R f={K.white} x="17" y="50" w="14" h="4" r="1" />
      <C f={K.red} x={70} y={46} r={3.5} />
      <C f={K.mustard} x={78} y={52} r={3.5} />
      <C f={K.green} x={62} y={52} r={3.5} />
      <C f={K.sky} x={70} y={58} r={3.5} />
      <R f={K.greyD} x="42" y="46" w="12" h="4" r="2" />
    </g>
  ),
  fishing: (
    <>
      <R f={K.sky} x="6" y="56" w="84" h="30" r="4" />
      <B d="M12 56 L60 14" c={K.brownD} w={3} />
      <L d="M60 14 V66" c={K.navy} w={1} />
      <g className="a-bob">
        <C f={K.red} x={60} y={58} r={3} />
      </g>
      <g className="a-swim">
        <P f={K.orange} d="M30 74 C36 68 46 68 50 74 C46 80 36 80 30 74 Z M50 74 L58 68 V80 Z" />
        <C f={K.navy} x={36} y={73} r={1.2} />
      </g>
    </>
  ),

  desk: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.brown} x="8" y="40" w="80" h="8" r="2" />
      <R f={K.brownD} x="12" y="48" w="6" h="36" />
      <R f={K.tan} x="54" y="48" w="30" h="36" r="1" />
      <R f={K.brownD} x="64" y="56" w="10" h="3" r="1.5" />
      <R f={K.brownD} x="64" y="70" w="10" h="3" r="1.5" />
      <g className="a-swing" style={{ transformOrigin: '50% 100%' }}>
        <B d="M24 40 V28 L32 18" c={K.navy} w={2.5} />
        <P f={K.mustard} d="M28 18 L40 12 L42 24 Z" />
      </g>
      <R f={K.white} x="44" y="30" w="16" h="10" r="1" />
    </>
  ),
  glue: (
    <>
      <Shadow y={86} rx={20} />
      <R f={K.white} x="32" y="36" w="32" h="48" r="6" />
      <R f={K.coral} x="32" y="52" w="32" h="16" />
      <P f={K.coral} d="M38 36 L44 20 H52 L58 36 Z" />
      <R f={K.navy} x="44" y="12" w="8" h="10" r="2" />
      <g className="a-drip">
        <P f={K.white} d="M48 22 C46 26 46 28 48 30 C50 28 50 26 48 22 Z" />
      </g>
    </>
  ),
  folder: (
    <>
      <Shadow y={84} rx={32} />
      <P f={K.mustardD} d="M12 26 H38 L44 32 H84 V78 H12 Z" />
      <g className="a-open" style={{ transformOrigin: '50% 100%' }}>
        <R f={K.white} x="20" y="28" w="52" h="40" r="1" />
        <R f={K.skyL} x="26" y="36" w="34" h="3" r="1.5" />
        <R f={K.skyL} x="26" y="44" w="28" h="3" r="1.5" />
      </g>
      <P f={K.mustard} d="M8 42 H88 L84 80 H12 Z" />
    </>
  ),
  stapler: (
    <>
      <Shadow y={78} rx={36} />
      <R f={K.greyD} x="10" y="64" w="76" h="10" r="4" />
      <g className="a-poke" style={{ transformOrigin: '90% 70%' }}>
        <P f={K.red} d="M12 60 C12 50 20 46 30 46 H80 C86 46 88 52 86 58 L84 62 H14 Z" />
        <R f={K.redD} x="14" y="58" w="70" h="4" />
      </g>
      <R f={K.grey} x="22" y="70" w="10" h="2" />
    </>
  ),
  dictionary: (
    <>
      <Shadow y={86} rx={28} />
      <g className="a-tilt">
        <R f={K.blue} x="22" y="12" w="52" h="70" r="4" />
        <R f={K.navy} x="22" y="12" w="8" h="70" r="2" />
        <R f={K.cream} x="70" y="16" w="6" h="62" r="1" />
        <R f={K.mustard} x="38" y="26" w="26" h="16" r="2" />
        <L d="M43 38 L47 30 L51 38 M44.5 35 H49.5 M54 30 V38 H59" c={K.navy} w={1.6} />
        {[0, 1, 2, 3].map((i) => (
          <R key={i} f={[K.red, K.green, K.mustard, K.coral][i]} x="74" y={22 + i * 12} w="6" h="6" r="1" />
        ))}
      </g>
    </>
  ),
  envelope: (
    <>
      <Shadow y={80} rx={36} />
      <g className="a-bob">
        <R f={K.white} x="12" y="26" w="72" h="48" r="3" />
        <P f={K.cream} d="M12 74 L42 48 H54 L84 74 Z" />
        <P f={K.skyL} d="M12 28 L48 56 L84 28 V26 H12 Z" />
        <C f={K.red} x={48} y={54} r={6} />
        <R f={K.coral} x="68" y="30" w="10" h="12" r="1" />
      </g>
    </>
  ),

  shower: (
    <>
      <B d="M20 86 V20 C20 12 28 10 34 14 L44 22" c={K.greyD} w={4} />
      <P f={K.greyD} d="M38 22 L60 34 L54 40 L32 28 Z" />
      <g className="a-fall">
        {[[40, 44], [48, 48], [56, 46], [44, 58], [52, 60], [60, 56]].map(([x, y]) => (
          <R key={`${x}${y}`} f={K.sky} x={x} y={y} w="2.5" h="8" r="1.25" />
        ))}
      </g>
      <R f={K.skyL} x="30" y="80" w="44" h="6" r="3" />
    </>
  ),
  mirror: (
    <>
      <R f={K.brownD} x="44" y="74" w="8" h="12" />
      <R f={K.brown} x="30" y="84" w="36" h="4" r="2" />
      <E f={K.mustard} x={48} y={42} rx={26} ry={34} />
      <E f={K.skyL} x={48} y={42} rx={21} ry={29} />
      <g className="a-twinkle">
        <P f={K.white} d="M36 26 L44 18 L46 20 L38 28 Z M34 36 L50 20 L52 22 L36 38 Z" />
      </g>
    </>
  ),
  towel: (
    <>
      <R f={K.greyD} x="10" y="18" w="76" h="5" r="2.5" />
      <g className="a-sway" style={{ transformOrigin: '50% 0%' }}>
        <P f={K.sky} d="M24 20 H72 V78 H24 Z" />
        <R f={K.blue} x="24" y="62" w="48" h="5" />
        <R f={K.white} x="24" y="68" w="48" h="3" />
        <P f={K.skyL} d="M24 20 H72 V28 H24 Z" />
        <B d="M28 78 V84 M36 78 V84 M44 78 V84 M52 78 V84 M60 78 V84 M68 78 V84" c={K.sky} w={2} />
      </g>
    </>
  ),
  pillow: (
    <>
      <Shadow y={80} rx={38} />
      <g className="a-bob">
        <P f={K.white} d="M14 36 C12 26 20 22 26 26 C40 22 56 22 70 26 C76 22 84 26 82 36 C86 46 86 56 82 64 C84 74 76 78 70 74 C56 78 40 78 26 74 C20 78 12 74 14 64 C10 56 10 46 14 36 Z" />
        <P f={K.skyL} d="M20 40 C34 36 62 36 76 40 V60 C62 64 34 64 20 60 Z" />
        <L d="M30 46 C40 50 56 50 66 46" c={K.white} w={1.6} />
      </g>
    </>
  ),
  oven: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.white} x="16" y="10" w="64" h="76" r="4" />
      <R f={K.grey} x="16" y="10" w="64" h="16" r="4" />
      {[26, 38, 50].map((x) => (
        <C key={x} f={K.navy} x={x} y={18} r={3.5} />
      ))}
      <R f={K.navy} x="62" y="15" w="12" h="6" r="1" />
      <R f={K.greyD} x="24" y="34" w="48" h="3" r="1.5" />
      <R f={K.navy} x="24" y="42" w="48" h="36" r="3" />
      <g className="a-pulse">
        <R f={K.orange} x="28" y="46" w="40" h="28" r="2" o={0.8} />
      </g>
      <E f={K.tan} x={48} y={66} rx={12} ry={4} />
    </>
  ),
  glass: (
    <>
      <Shadow y={86} rx={20} />
      <P f={K.skyL} d="M30 20 H66 L62 84 H34 Z" />
      <R f={K.white} x="34" y="26" w="4" h="50" r="2" o={0.6} />
      <R f={K.grey} x="30" y="20" w="36" h="3" r="1.5" />
    </>
  ),

  island: (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-ripple">
        <E f={K.blue} x={48} y={72} rx={40} ry={8} o={0.5} />
      </g>
      <E f={K.mustard} x={48} y={66} rx={30} ry={8} />
      <B d="M52 66 C50 52 46 40 40 32" c={K.brownD} w={4} />
      <g className="a-sway" style={{ transformOrigin: '50% 100%' }}>
        <P f={K.green} d="M40 32 C32 26 22 28 20 34 C28 32 34 32 40 32 Z" />
        <P f={K.green} d="M40 32 C46 24 56 24 60 28 C52 28 46 30 40 32 Z" />
        <P f={K.greenD} d="M40 32 C38 22 42 16 48 14 C44 22 42 26 40 32 Z" />
      </g>
      <C f={K.mustard} x={74} y={24} r={7} />
    </>
  ),
  desert: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="76" r="6" />
      <C f={K.orange} x={70} y={26} r={9} />
      <P f={K.mustard} d="M6 86 V62 C26 52 46 58 60 64 C72 58 84 58 90 62 V86 Z" />
      <P f={K.mustardD} d="M6 86 V74 C30 66 54 72 90 78 V86 Z" />
      <g className="a-sway">
        <R f={K.green} x="26" y="34" w="8" h="34" r="4" />
        <P f={K.green} d="M26 52 H18 V42 C18 38 22 38 22 42 V48 H26 Z" />
        <P f={K.green} d="M34 46 H40 V36 C40 32 44 32 44 36 V50 H34 Z" />
      </g>
    </>
  ),
  stone: (
    <>
      <Shadow y={80} rx={36} />
      <P f={K.greyD} d="M14 72 C10 60 18 44 30 38 C42 30 62 30 72 38 C84 46 88 62 82 72 Z" />
      <P f={K.grey} d="M22 62 C22 52 32 42 44 40 C38 48 36 58 38 70 H22 Z" />
      <P f={K.navy} d="M60 72 C68 62 76 58 82 60 C84 66 84 70 82 72 Z" o={0.2} />
      <E f={K.grey} x={16} y={76} rx={7} ry={4} />
      <E f={K.greyD} x={86} y={77} rx={5} ry={3} />
    </>
  ),
  leaf: (
    <g className="a-sway">
      <P f={K.green} d="M20 76 C16 44 40 18 80 14 C82 54 58 80 20 76 Z" />
      <P f={K.greenD} d="M20 76 C40 56 56 40 80 14 C82 54 58 80 20 76 Z" o={0.4} />
      <L d="M20 76 C40 56 56 38 76 18 M38 58 L36 44 M48 48 L48 34 M38 58 L52 60 M50 46 L64 48" c={K.lime} w={1.6} />
      <B d="M20 76 L12 86" c={K.greenD} w={3} />
    </g>
  ),
  volcano: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="76" r="6" />
      <P f={K.brown} d="M6 86 L36 36 H60 L90 86 Z" />
      <P f={K.brownD} d="M48 36 H60 L90 86 H66 Z" o={0.4} />
      <P f={K.red} d="M36 36 H60 L56 48 L50 44 L46 52 L42 44 Z" />
      <g className="a-smoke">
        <C f={K.grey} x={44} y={24} r={7} />
      </g>
      <g className="a-smoke" style={{ animationDelay: '-1.2s' }}>
        <C f={K.greyD} x={54} y={16} r={6} />
      </g>
    </>
  ),
  waterfall: (
    <>
      <R f={K.green} x="6" y="10" w="84" h="76" r="6" />
      <P f={K.greyD} d="M6 10 H90 V30 H62 V40 H34 V30 H6 Z" />
      <R f={K.sky} x="34" y="30" w="28" h="46" />
      <g className="a-fall" style={{ animationDuration: '1s' }}>
        <L d="M40 34 V46 M48 40 V52 M56 34 V46 M44 56 V66" c={K.white} w={2} />
      </g>
      <E f={K.sky} x={48} y={78} rx={30} ry={8} />
      <g className="a-ripple">
        <E f={K.white} x={48} y={76} rx={14} ry={3} o={0.7} />
      </g>
    </>
  ),
};
