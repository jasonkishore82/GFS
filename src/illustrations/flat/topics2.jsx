import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Weather and seasons, days, months and time, places in town, transport and travel.

const cloud = (x, y, s = 1, f = K.white) => (
  <P f={f} d={`M${x - 22 * s} ${y + 10 * s} C${x - 32 * s} ${y + 10 * s} ${x - 32 * s} ${y - 6 * s} ${x - 20 * s} ${y - 6 * s} C${x - 18 * s} ${y - 18 * s} ${x - 2 * s} ${y - 20 * s} ${x + 4 * s} ${y - 10 * s} C${x + 14 * s} ${y - 16 * s} ${x + 28 * s} ${y - 8 * s} ${x + 24 * s} ${y + 2 * s} C${x + 32 * s} ${y + 4 * s} ${x + 30 * s} ${y + 10 * s} ${x + 22 * s} ${y + 10 * s} Z`} />
);

// A week strip: seven columns, the day's own column filled in (Monday first).
const weekday = (i) => (
  <>
    <Shadow y={84} rx={34} />
    <R f={K.white} x="12" y="22" w="72" h="58" r="6" />
    <R f={K.coral} x="12" y="22" w="72" h="14" r="6" />
    <R f={K.coral} x="12" y="30" w="72" h="6" />
    <B d="M28 16 V28 M68 16 V28" c={K.navy} w={4} />
    {Array.from({ length: 7 }, (_, d) => (
      <R key={d} f={d === i ? K.coral : d >= 5 ? K.skyL : K.cream} x={17 + d * 9.4} y="42" w="7.4" h="32" r="2" />
    ))}
    <g className="a-pulse">
      <C f={K.navy} x={20.7 + i * 9.4} y={58} r={2.6} />
    </g>
  </>
);

// A year page: twelve squares, three to a row, the month's own square filled in.
// The top band takes the month's season colour.
const SEASON = [K.sky, K.sky, K.lime, K.lime, K.green, K.mustard, K.mustard, K.orange, K.orange, K.coral, K.brown, K.sky];
const month = (i) => (
  <>
    <Shadow y={86} rx={30} />
    <R f={K.white} x="18" y="16" w="60" h="68" r="6" />
    <R f={SEASON[i]} x="18" y="16" w="60" h="14" r="6" />
    <R f={SEASON[i]} x="18" y="24" w="60" h="6" />
    {Array.from({ length: 12 }, (_, m) => (
      <R key={m} f={m === i ? K.navy : K.cream} x={24 + (m % 3) * 17} y={35 + Math.floor(m / 3) * 12} w="14" h="9" r="2" />
    ))}
    <g className="a-pulse">
      <C f={SEASON[i]} x={31 + (i % 3) * 17} y={39.5 + Math.floor(i / 3) * 12} r={2.2} />
    </g>
  </>
);

const clockFace = (hand) => (
  <>
    <C f={K.navy} x={48} y={50} r={34} />
    <C f={K.white} x={48} y={50} r={29} />
    {Array.from({ length: 12 }, (_, h) => {
      const a = (h / 12) * Math.PI * 2;
      return <C key={h} f={K.greyD} x={48 + Math.sin(a) * 24} y={50 - Math.cos(a) * 24} r={h % 3 ? 1.2 : 2} />;
    })}
    {hand}
    <C f={K.coral} x={48} y={50} r={3} />
  </>
);

export default {
  wind: (
    <>
      <g className="a-nudge">
        <B d="M10 34 H58 C66 34 70 28 68 22 C66 16 58 16 56 22" c={K.sky} w={5} />
        <B d="M18 52 H74 C82 52 86 58 84 64 C82 70 74 70 72 64" c={K.blue} w={5} />
        <B d="M10 70 H44" c={K.skyL} w={5} />
      </g>
      <g className="a-fall" style={{ animationDuration: '2.6s' }}>
        <P f={K.orange} d="M70 80 C74 72 82 72 84 76 C80 82 74 84 70 80 Z" />
      </g>
    </>
  ),
  cloud: (
    <>
      <g className="a-float">{cloud(48, 46, 1.25, K.skyL)}</g>
      <g className="a-float" style={{ animationDelay: '-1.8s' }}>{cloud(56, 60, 0.8, K.white)}</g>
    </>
  ),
  storm: (
    <>
      {cloud(48, 34, 1.2, K.greyD)}
      {cloud(54, 40, 0.8, K.navy)}
      <g className="a-pulse">
        <P f={K.mustard} d="M46 48 H60 L52 62 H62 L40 88 L46 68 H36 Z" />
      </g>
      <g className="a-fall">
        <R f={K.sky} x="22" y="54" w="3" h="9" r="1.5" />
        <R f={K.sky} x="72" y="56" w="3" h="9" r="1.5" />
      </g>
    </>
  ),
  spring: (
    <>
      <R f={K.green} x="6" y="74" w="84" h="12" r="4" />
      <g className="a-sway">
        <B d="M30 74 V46" c={K.greenD} w={3} />
        <P f={K.green} d="M30 60 C22 56 18 50 20 46 C26 48 30 54 30 60 Z" />
        {[0, 72, 144, 216, 288].map((a) => (
          <C key={a} f={K.rose} x={30 + Math.sin((a * Math.PI) / 180) * 6} y={40 - Math.cos((a * Math.PI) / 180) * 6} r={5} />
        ))}
        <C f={K.mustard} x={30} y={40} r={3.5} />
      </g>
      <g className="a-sway" style={{ animationDelay: '-1.6s' }}>
        <B d="M64 74 V36" c={K.greenD} w={3} />
        <P f={K.green} d="M64 56 C72 52 76 46 74 42 C68 44 64 50 64 56 Z" />
        <P f={K.coral} d="M56 26 L60 34 L64 24 L68 34 L72 26 C74 36 70 40 64 40 C58 40 54 36 56 26 Z" />
      </g>
      <g className="a-flutter">
        <P f={K.mustard} d="M44 20 C40 12 34 14 36 20 C34 26 40 28 44 20 C48 28 54 26 52 20 C54 14 48 12 44 20 Z" />
      </g>
    </>
  ),
  summer: (
    <>
      <R f={K.sky} x="6" y="50" w="84" h="20" />
      <R f={K.mustard} x="6" y="68" w="84" h="18" r="2" />
      <g className="a-rays">
        <C f={K.mustard} x={64} y={28} r={13} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <R key={a} f={K.mustardD} x="62.5" y="6" w="3" h="7" r="1.5" transform={`rotate(${a} 64 28)`} />
        ))}
      </g>
      <B d="M26 84 L34 40" c={K.brownD} w={3} />
      <P f={K.coral} d="M10 46 C14 30 52 28 58 42 Z" />
      <P f={K.white} d="M24 42 C26 34 34 32 34 40 Z" />
      <g className="a-ripple">
        <L d="M44 60 C48 58 52 62 56 60 M66 64 C70 62 74 66 78 64" c={K.white} w={1.6} />
      </g>
    </>
  ),
  autumn: (
    <>
      <B d="M48 86 V50" c={K.brownD} w={6} />
      <B d="M48 62 L36 52 M48 56 L60 46" c={K.brownD} w={3} />
      <C f={K.orange} x={48} y={34} r={22} />
      <C f={K.coral} x={34} y={44} r={12} />
      <C f={K.mustard} x={62} y={42} r={12} />
      <g className="a-fall" style={{ animationDuration: '3.2s' }}>
        <P f={K.orangeD} d="M22 70 C26 62 34 62 36 66 C32 72 26 74 22 70 Z" />
      </g>
      <g className="a-fall" style={{ animationDuration: '3.8s', animationDelay: '-1.5s' }}>
        <P f={K.coral} d="M68 72 C72 64 80 64 82 68 C78 74 72 76 68 72 Z" />
      </g>
    </>
  ),
  winter: (
    <>
      <R f={K.skyL} x="6" y="70" w="84" h="16" r="4" />
      <C f={K.white} x={48} y={64} r={16} />
      <C f={K.white} x={48} y={38} r={11} />
      <C f={K.navy} x={44} y={36} r={1.6} />
      <C f={K.navy} x={52} y={36} r={1.6} />
      <P f={K.orange} d="M48 40 L58 42 L48 43 Z" />
      <R f={K.red} x="38" y="46" w="20" h="5" r="2" />
      <R f={K.red} x="52" y="48" w="5" h="12" r="2" />
      <P f={K.navy} d="M38 30 H58 V24 C58 18 38 18 38 24 Z" />
      <R f={K.navy} x="34" y="28" w="28" h="4" r="2" />
      <C f={K.navy} x={48} y={60} r={1.6} />
      <C f={K.navy} x={48} y={68} r={1.6} />
      <g className="a-fall">
        <C f={K.white} x={18} y={20} r={2.5} />
        <C f={K.white} x={78} y={14} r={2} />
        <C f={K.white} x={74} y={40} r={2.5} />
      </g>
    </>
  ),

  yesterday: (
    <>
      <Shadow y={84} rx={34} />
      <R f={K.white} x="34" y="22" w="50" h="58" r="6" />
      <R f={K.sky} x="34" y="22" w="50" h="12" r="6" />
      <R f={K.sky} x="34" y="28" w="50" h="6" />
      <R f={K.skyL} x="42" y="42" w="34" h="30" r="3" />
      <g className="a-nudge">
        <P f={K.coral} d="M6 52 L22 38 V46 H34 V58 H22 V66 Z" />
      </g>
    </>
  ),
  evening: (
    <>
      <R f={K.purple} x="6" y="12" w="84" h="56" r="6" />
      <R f={K.coral} x="6" y="44" w="84" h="24" o={0.8} />
      <g className="a-bob">
        <P f={K.mustard} d="M30 68 C30 52 42 44 48 44 C54 44 66 52 66 68 Z" />
      </g>
      <R f={K.navy} x="6" y="66" w="84" h="20" r="2" />
      <C f={K.white} x={20} y={24} r={1.5} />
      <C f={K.white} x={72} y={20} r={1.5} />
      <g className="a-twinkle">
        <C f={K.white} x={52} y={22} r={1.5} />
      </g>
    </>
  ),
  hour: clockFace(
    <>
      <R f={K.greyD} x="46.5" y="26" w="3" h="25" r="1.5" />
      <g className="a-tick" style={{ animationDuration: '24s' }}>
        <R f={K.navy} x="45.5" y="34" w="5" h="18" r="2.5" transform="rotate(90 48 50)" />
      </g>
    </>,
  ),
  minute: clockFace(
    <>
      <R f={K.navy} x="45.5" y="36" w="5" h="16" r="2.5" transform="rotate(120 48 50)" />
      <g className="a-tick" style={{ animationDuration: '6s' }}>
        <R f={K.coral} x="46.5" y="24" w="3" h="27" r="1.5" />
      </g>
    </>,
  ),
  monday: weekday(0),
  tuesday: weekday(1),
  wednesday: weekday(2),
  thursday: weekday(3),
  friday: weekday(4),
  saturday: weekday(5),
  sunday: weekday(6),
  january: month(0),
  february: month(1),
  march: month(2),
  april: month(3),
  may: month(4),
  june: month(5),
  july: month(6),
  august: month(7),
  september: month(8),
  october: month(9),
  november: month(10),
  december: month(11),

  hospital: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.white} x="14" y="26" w="68" h="58" r="3" />
      <R f={K.skyL} x="14" y="26" w="68" h="8" />
      <g className="a-pulse">
        <R f={K.red} x="42" y="10" w="12" h="28" r="2" />
        <R f={K.red} x="34" y="18" w="28" h="12" r="2" />
      </g>
      {[20, 34, 56, 70].map((x) => (
        <R key={x} f={K.sky} x={x} y="44" w="8" h="10" r="1" />
      ))}
      {[20, 70].map((x) => (
        <R key={`b${x}`} f={K.sky} x={x} y="62" w="8" h="10" r="1" />
      ))}
      <R f={K.blue} x="38" y="62" w="20" h="22" r="2" />
    </>
  ),
  bank: (
    <>
      <Shadow y={86} rx={40} />
      <P f={K.greyD} d="M10 34 L48 12 L86 34 Z" />
      <C f={K.mustard} x={48} y={26} r={4} />
      <R f={K.grey} x="12" y="34" w="72" h="6" />
      {[18, 34, 56, 72].map((x) => (
        <R key={x} f={K.white} x={x} y="42" w="7" h="32" r="1" />
      ))}
      <R f={K.grey} x="10" y="74" w="76" h="10" r="1" />
      <R f={K.navy} x="42" y="50" w="12" h="24" r="2" />
    </>
  ),
  restaurant: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.cream} x="12" y="30" w="72" h="54" r="2" />
      <P f={K.red} d="M8 30 H88 L84 18 H12 Z" />
      {[12, 28, 44, 60, 76].map((x) => (
        <P key={x} f={K.white} d={`M${x} 30 C${x} 36 ${x + 8} 36 ${x + 8} 30 Z`} />
      ))}
      <R f={K.skyL} x="20" y="44" w="26" h="20" r="2" />
      <R f={K.brownD} x="56" y="46" w="18" h="38" r="2" />
      <g className="a-swing">
        <R f={K.mustard} x="24" y="68" w="18" h="12" r="2" />
      </g>
      <L d="M28 72 V77 M33 72 V77 M38 72 V77" c={K.brownD} w={1.4} />
    </>
  ),
  park: (
    <>
      <R f={K.green} x="6" y="62" w="84" h="24" r="4" />
      <g className="a-sway">
        <B d="M26 70 V44" c={K.brownD} w={5} />
        <C f={K.greenD} x={26} y={34} r={16} />
        <C f={K.green} x={20} y={30} r={8} />
      </g>
      <R f={K.brown} x="46" y="58" w="38" h="5" r="2" />
      <R f={K.brown} x="46" y="48" w="38" h="4" r="2" />
      <B d="M50 63 V72 M80 63 V72" c={K.navy} w={3} />
      <g className="a-flutter">
        <P f={K.mustard} d="M68 26 C64 18 58 20 60 26 C58 32 64 34 68 26 C72 34 78 32 76 26 C78 20 72 18 68 26 Z" />
      </g>
    </>
  ),
  station: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.brown} x="12" y="34" w="72" h="50" r="2" />
      <P f={K.brownD} d="M6 36 L48 14 L90 36 Z" />
      <C f={K.white} x={48} y={28} r={7} />
      <g className="a-tick" style={{ animationDuration: '12s' }}>
        <B d="M48 28 V23" c={K.navy} w={1.6} />
      </g>
      <B d="M48 28 L52 30" c={K.navy} w={1.6} />
      <P f={K.skyL} d="M18 70 V54 C18 48 30 48 30 54 V70 Z" />
      <P f={K.navy} d="M42 84 V54 C42 46 54 46 54 54 V84 Z" />
      <P f={K.skyL} d="M66 70 V54 C66 48 78 48 78 54 V70 Z" />
    </>
  ),
  library: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.cream} x="12" y="16" w="72" h="68" r="3" />
      {[30, 52, 74].map((y) => (
        <R key={y} f={K.brownD} x="12" y={y} w="72" h="4" />
      ))}
      {[
        [16, K.red, 12], [22, K.blue, 14], [28, K.mustard, 11], [34, K.green, 13], [40, K.purple, 12], [48, K.coral, 14], [54, K.sky, 10], [60, K.navy, 13], [68, K.orange, 12], [74, K.greenD, 14],
      ].map(([x, f, h], i) => (
        <g key={i}>
          <R f={f} x={x} y={30 - h} w="5" h={h} />
          <R f={f} x={x + 2} y={52 - h + 1} w="5" h={h - 1} />
          <R f={f} x={x + 1} y={74 - h + 2} w="5" h={h - 2} />
        </g>
      ))}
      <g className="a-page">
        <P f={K.white} d="M30 80 L48 76 L66 80 V86 H30 Z" />
      </g>
    </>
  ),
  supermarket: (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.white} x="10" y="32" w="76" h="52" r="2" />
      <R f={K.green} x="8" y="20" w="80" h="14" r="2" />
      <R f={K.skyL} x="16" y="42" w="64" h="26" r="2" />
      <g className="a-drive" style={{ animationDuration: '5s' }}>
        <P f={K.coral} d="M26 52 H54 L50 64 H30 Z" />
        <B d="M20 48 H26 L30 64" c={K.navy} w={2} />
        <C f={K.navy} x={32} y={68} r={2.5} />
        <C f={K.navy} x={48} y={68} r={2.5} />
        <C f={K.mustard} x={36} y={50} r={4} />
        <C f={K.green} x={44} y={50} r={4} />
      </g>
      <R f={K.grey} x="16" y="72" w="64" h="12" />
      <R f={K.greyD} x="46" y="72" w="4" h="12" />
    </>
  ),

  plane: (
    <g className="a-float">
      <P f={K.white} d="M10 50 C10 44 16 42 24 42 H72 C82 42 88 46 88 50 C88 54 82 58 72 58 H24 C16 58 10 56 10 50 Z" />
      <P f={K.sky} d="M40 44 L54 14 H62 L56 44 Z" />
      <P f={K.sky} d="M40 56 L54 82 H62 L56 56 Z" />
      <P f={K.coral} d="M14 44 L10 28 H18 L26 44 Z" />
      <R f={K.skyL} x="66" y="45" w="12" h="6" r="3" />
      {[30, 38, 46].map((x) => (
        <C key={x} f={K.blue} x={x} y={49} r={2} />
      ))}
    </g>
  ),
  taxi: (
    <>
      <Shadow y={80} rx={40} />
      <g className="a-drive">
        <P f={K.mustard} d="M8 70 V56 C8 52 12 50 16 50 L26 36 C28 33 32 32 36 32 H60 C64 32 68 34 70 37 L78 50 C84 50 88 52 88 56 V70 Z" />
        <R f={K.navy} x="40" y="24" w="16" h="8" r="2" />
        <R f={K.skyL} x="30" y="38" w="16" h="12" r="1" />
        <R f={K.skyL} x="50" y="38" w="16" h="12" r="1" />
        {[16, 28, 40, 52, 64, 76].map((x) => (
          <R key={x} f={x % 24 === 16 ? K.navy : K.white} x={x} y="56" w="6" h="5" />
        ))}
        <C f={K.navy} x={26} y={72} r={7} />
        <C f={K.navy} x={70} y={72} r={7} />
        <C f={K.grey} x={26} y={72} r={2.6} />
        <C f={K.grey} x={70} y={72} r={2.6} />
      </g>
    </>
  ),
  motorbike: (
    <>
      <Shadow y={82} rx={38} />
      <g className="a-drive">
        <C f={K.navy} x={22} y={66} r={13} />
        <C f={K.navy} x={74} y={66} r={13} />
        <C f={K.grey} x={22} y={66} r={5} />
        <C f={K.grey} x={74} y={66} r={5} />
        <P f={K.red} d="M30 50 C34 40 52 38 60 44 L66 54 H40 Z" />
        <R f={K.navy} x="26" y="44" w="20" h="6" r="3" />
        <B d="M60 44 L68 30 H76" c={K.navy} w={3} />
        <B d="M68 44 L74 66" c={K.greyD} w={3} />
        <R f={K.greyD} x="38" y="54" w="20" h="8" r="2" />
        <R f={K.mustard} x="76" y="38" w="6" h="5" r="2" />
      </g>
    </>
  ),
  suitcase: (
    <>
      <Shadow y={86} rx={30} />
      <g className="a-rock">
        <R f={K.navy} x="38" y="12" w="20" h="14" r="4" />
        <R f={K.cream} x="42" y="16" w="12" h="10" r="2" />
        <R f={K.coral} x="20" y="24" w="56" h="58" r="6" />
        <R f={K.red} x="30" y="24" w="5" h="58" />
        <R f={K.red} x="61" y="24" w="5" h="58" />
        <R f={K.mustard} x="44" y="48" w="10" h="8" r="2" />
        <C f={K.navy} x={30} y={86} r={3} />
        <C f={K.navy} x={66} y={86} r={3} />
      </g>
    </>
  ),
  passport: (
    <>
      <Shadow y={86} rx={28} />
      <g className="a-tilt">
        <R f={K.navy} x="24" y="12" w="48" h="70" r="5" />
        <R f={K.blue} x="24" y="12" w="6" h="70" r="2" />
        <C f={K.mustard} x={50} y={40} r={11} />
        <C f={K.navy} x={50} y={40} r={8} />
        <L d="M42 40 H58 M50 32 V48 M44 34 C48 38 52 38 56 34 M44 46 C48 42 52 42 56 46" c={K.mustard} w={1.2} />
        <R f={K.mustard} x="38" y="60" w="24" h="3" r="1.5" />
        <R f={K.mustard} x="42" y="66" w="16" h="3" r="1.5" />
      </g>
    </>
  ),
  map: (
    <>
      <Shadow y={84} rx={38} />
      <P f={K.cream} d="M10 22 L34 16 L62 24 L86 18 V74 L62 80 L34 72 L10 78 Z" />
      <P f={K.tan} d="M34 16 L62 24 V80 L34 72 Z" o={0.5} />
      <P f={K.sage} d="M14 40 C22 34 30 42 26 52 C22 60 14 56 14 48 Z" />
      <P f={K.sky} d="M66 54 C74 50 84 54 82 64 C76 70 66 68 66 60 Z" />
      <L d="M18 66 C30 60 38 50 48 48 C58 46 62 36 72 32" c={K.coral} w={2} />
      <g className="a-bounce">
        <P f={K.red} d="M72 34 C64 26 64 14 72 14 C80 14 80 26 72 34 Z" />
        <C f={K.white} x={72} y={21} r={3} />
      </g>
    </>
  ),
};
