import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// A five-pointed star centred on (x, y), outer radius r.
const star = (x, y, r) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r * 0.45 : r;
    return `${(x + d * Math.cos(a)).toFixed(2)} ${(y + d * Math.sin(a)).toFixed(2)}`;
  });
  return `M${pts.join(' L')} Z`;
};

// A person seen from above: shoulders and the top of the head.
const above = (x, y, shirt, hair, side) => (
  <>
    <E f={shirt} x={x} y={y} rx={side ? 5 : 10} ry={side ? 10 : 5} />
    <C f={hair} x={x} y={y} r={5.5} />
  </>
);

// The Work life section (jobs, meetings, colleagues and payday).
export default {
  job: (
    <>
      <Shadow y={86} rx={34} />
      <B c={K.greyD} w={4} d="M38 32 V26 C38 23 40 22 43 22 H53 C56 22 58 23 58 26 V32" />
      <R f={K.navy} x="12" y="32" w="72" h="50" r="6" />
      <R f={K.blue} x="12" y="32" w="72" h="22" r="6" />
      <R f={K.blue} x="12" y="46" w="72" h="8" />
      <R f={K.white} x="18" y="37" w="22" h="3" r="1.5" o={0.3} />
      <R f={K.grey} x="24" y="50" w="9" h="9" r="2" />
      <R f={K.grey} x="63" y="50" w="9" h="9" r="2" />
      <g className="a-swing">
        <B c={K.mustardD} w={1.6} d="M56 25 L62 36" />
        <R f={K.mustard} x="54" y="36" w="16" h="20" r="2.5" />
        <P f={K.white} d={star(62, 47, 5.5)} />
      </g>
    </>
  ),
  team: (
    <>
      <E f={K.shadow} x={48} y={80} rx={42} ry={4} />
      <Bust x={22} y={52} s={0.52} shirt={K.coral} hair={K.brownD} style="long" />
      <Bust x={74} y={52} s={0.52} shirt={K.green} hair={K.navy} skin={K.skinD} style="short" />
      <Bust x={48} y={48} s={0.6} shirt={K.blue} hair={K.mustardD} style="short" />
      <g className="a-pulse">
        <P f={K.mustard} d={star(48, 17, 11)} />
      </g>
    </>
  ),
  meeting: (
    <>
      {above(34, 32, K.coral, K.brownD)}
      {above(62, 32, K.green, K.navy)}
      {above(34, 82, K.blue, K.mustardD)}
      {above(62, 82, K.lilac, K.brown)}
      {above(10, 57, K.orange, K.navy, true)}
      {above(86, 57, K.sky, K.brownD, true)}
      <E f={K.brown} x={48} y={60} rx={32} ry={18} />
      <E f={K.tan} x={48} y={57} rx={32} ry={18} />
      <R f={K.greyD} x="29" y="42" w="10" h="7" r="1" />
      <R f={K.greyD} x="57" y="42" w="10" h="7" r="1" />
      <R f={K.white} x="29" y="64" w="9" h="11" r="1" />
      <R f={K.white} x="57" y="64" w="9" h="11" r="1" />
      <C f={K.white} x={48} y={57} r={4} />
      <C f={K.coral} x={48} y={57} r={2.4} />
      <g className="a-bob">
        <R f={K.skyL} x="4" y="4" w="26" h="16" r="5" />
        <P f={K.skyL} d="M20 19 L28 27 L26 19 Z" />
        {[11, 17, 23].map((x) => <C key={x} f={K.blue} x={x} y={12} r={1.8} />)}
        <R f={K.mustard} x="66" y="2" w="26" h="16" r="5" />
        <P f={K.mustard} d="M72 17 L66 25 L78 17 Z" />
        {[73, 79, 85].map((x) => <C key={x} f={K.white} x={x} y={10} r={1.8} />)}
      </g>
    </>
  ),
  project: (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.brown} x="20" y="14" w="56" h="74" r="5" />
      <R f={K.white} x="25" y="22" w="46" h="60" r="2" />
      <R f={K.cream} x="25" y="74" w="46" h="8" r="2" />
      <R f={K.greyD} x="36" y="9" w="24" h="11" r="3" />
      <R f={K.grey} x="42" y="9" w="12" h="4" r="2" />
      {[28, 40, 52].map((y) => (
        <g key={y}>
          <R f={K.skyL} x="30" y={y} w="9" h="9" r="1.5" />
          <R f={K.grey} x="43" y={y + 2.5} w="22" h="4" r="2" />
        </g>
      ))}
      <B c={K.green} w={2.6} d="M31.5 32 L34 35 L38.5 29" />
      <B c={K.green} w={2.6} d="M31.5 44 L34 47 L38.5 41" />
      <B c={K.green} w={2.6} d="M31.5 56 L34 59 L38.5 53" className="a-draw" />
      <R f={K.grey} x="30" y="67" w="36" h="6" r="3" />
      <R f={K.green} x="30" y="67" w="25" h="6" r="3" />
    </>
  ),
  deadline: (
    <>
      <Shadow y={88} rx={38} />
      <B c={K.greyD} w={3.5} d="M22 8 V18 M50 8 V18" />
      <R f={K.white} x="8" y="12" w="56" h="62" r="5" />
      <R f={K.navy} x="8" y="12" w="56" h="13" r="5" />
      <R f={K.navy} x="8" y="19" w="56" h="6" />
      {Array.from({ length: 12 }, (_, i) => (
        <R key={i} f={i === 6 ? K.coral : K.cream} x={13 + (i % 4) * 12} y={31 + Math.floor(i / 4) * 12} w="9" h="8" r="1.5" />
      ))}
      <B c={K.red} w={2.6} d="M41.5 47 m-9 0 a9 8 0 1 0 18 0 a9 8 0 1 0 -18 0" />
      <g className="a-shake">
        <B c={K.red} w={4} d="M58 84 L62 78 M82 84 L78 78" />
        <C f={K.red} x={58} y={52} r={6} />
        <C f={K.red} x={82} y={52} r={6} />
        <C f={K.red} x={70} y={66} r={17} />
        <C f={K.white} x={70} y={66} r={13} />
        <B c={K.navy} w={2.6} d="M70 66 V56 M70 66 L77 69" />
        <C f={K.navy} x={70} y={66} r={2} />
      </g>
    </>
  ),
  presentation: (
    <>
      <Shadow y={88} rx={40} />
      <B c={K.greyD} w={3.5} d="M64 58 V84 M52 87 L64 76 L76 87" />
      <R f={K.greyD} x="34" y="8" w="58" h="52" r="3" />
      <R f={K.white} x="37" y="11" w="52" h="46" r="1.5" />
      <g className="a-grow">
        <R f={K.sky} x="44" y="40" w="9" h="12" r="1" />
        <R f={K.blue} x="57" y="32" w="9" h="20" r="1" />
        <R f={K.green} x="70" y="22" w="9" h="30" r="1" />
      </g>
      <B c={K.coral} w={2.6} d="M44 34 L58 24 L64 27 L80 15 M74 15 H80 V21" />
      <Bust x={18} y={56} s={0.62} shirt={K.purple} hair={K.navy} style="long" />
      <B c={K.brownD} w={2} d="M24 66 L40 48" />
    </>
  ),
  salary: (
    <>
      <Shadow y={88} rx={36} />
      <R f={K.white} x="18" y="8" w="46" h="50" r="3" />
      <R f={K.navy} x="23" y="14" w="22" h="4" r="2" />
      <R f={K.grey} x="23" y="22" w="36" h="3" r="1.5" />
      <R f={K.grey} x="23" y="29" w="30" h="3" r="1.5" />
      <R f={K.green} x="41" y="36" w="18" h="7" r="2" />
      <R f={K.mustard} x="10" y="46" w="62" h="38" r="3" />
      <P f={K.mustardD} d="M10 49 L41 68 L72 49 V81 C72 83 70 84 69 84 H13 C11 84 10 83 10 81 Z" />
      <P f={K.mustard} d="M10 84 L37 64 H45 L72 84 Z" />
      <g className="a-bounce">
        <C f={K.mustardD} x={78} y={72} r={12} />
        <C f={K.mustard} x={77} y={71} r={12} />
        <C f={K.mustardD} x={77} y={71} r={7} o={0.55} />
        <C f={K.mustard} x={77} y={71} r={4.5} />
      </g>
      <C f={K.mustardD} x={86} y={54} r={7} />
      <C f={K.mustard} x={85.5} y={53.5} r={7} />
      <C f={K.mustardD} x={85.5} y={53.5} r={3.5} o={0.55} />
    </>
  ),
  contract: (
    <>
      <Shadow y={90} rx={32} />
      <R f={K.white} x="16" y="8" w="54" h="78" r="3" />
      <R f={K.cream} x="62" y="8" w="8" h="78" r="2" />
      <R f={K.navy} x="24" y="16" w="26" h="5" r="2.5" />
      {[28, 35, 42, 49].map((y, i) => (
        <R key={y} f={K.grey} x="24" y={y} w={i % 2 ? 30 : 38} h="3" r="1.5" />
      ))}
      <C f={K.red} x={56} y={70} r={7} />
      <C f={K.redD} x={56} y={70} r={3.5} />
      <R f={K.greyD} x="22" y="75" w="26" h="1.5" />
      <L c={K.navy} w={1.6} className="a-draw" d="M24 72 C26 62 30 62 29 70 C28 76 33 64 36 66 C38 68 36 72 40 68 C42 66 44 68 46 66" />
      <g transform="rotate(35 70 64)">
        <R f={K.blue} x="66" y="38" w="8" h="30" r="2" />
        <R f={K.navy} x="66" y="38" w="8" h="8" r="2" />
        <P f={K.grey} d="M66 68 H74 L70 77 Z" />
        <P f={K.navy} d="M68.6 74 H71.4 L70 77 Z" />
      </g>
    </>
  ),
  'job-interview': (
    <>
      <Bust x={22} y={44} s={0.6} shirt={K.navy} hair={K.brown} style="short" />
      <P f={K.red} d="M20.5 56 H23.5 L25 66 L22 70 L19 66 Z" />
      <Bust x={74} y={44} s={0.6} shirt={K.sage} hair={K.navy} skin={K.skinD} style="long" />
      <R f={K.tan} x="4" y="62" w="88" h="7" r="2" />
      <R f={K.brown} x="10" y="69" w="76" h="20" />
      <R f={K.brownD} x="10" y="69" w="76" h="4" o={0.5} />
      <R f={K.white} x="40" y="58" w="16" h="5" r="1" />
      <g className="a-pulse">
        <C f={K.mustard} x={48} y={24} r={11} />
        <B c={K.white} w={3} d="M44 21 C44 16 52 16 52 21 C52 24 48 24 48 27.5" />
        <C f={K.white} x={48} y={31} r={1.7} />
      </g>
    </>
  ),
  cv: (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-bob">
        <R f={K.white} x="20" y="8" w="56" h="78" r="3" />
        <R f={K.cream} x="68" y="8" w="8" h="78" r="2" />
        <R f={K.skyL} x="26" y="15" w="18" h="21" r="2" />
        <C f={K.skin} x={35} y={23} r={4.5} />
        <P f={K.brownD} d="M30.5 22 C30.5 16 39.5 16 39.5 22 C37 19.5 33 19.5 30.5 22 Z" />
        <P f={K.blue} d="M27 36 C27 30 31 28.5 35 28.5 C39 28.5 43 30 43 36 Z" />
        <R f={K.navy} x="48" y="17" w="20" h="5" r="2.5" />
        <R f={K.grey} x="48" y="26" w="15" h="3" r="1.5" />
        <R f={K.grey} x="48" y="32" w="18" h="3" r="1.5" />
        {[44, 62].map((y) => (
          <g key={y}>
            <R f={K.coral} x="26" y={y} w="14" h="4" r="2" />
            <R f={K.grey} x="26" y={y + 8} w="38" h="3" r="1.5" />
            <R f={K.grey} x="26" y={y + 14} w="30" h="3" r="1.5" />
          </g>
        ))}
      </g>
    </>
  ),
  promotion: (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.blue} x="8" y="72" w="20" h="16" />
      <R f={K.blue} x="28" y="58" w="20" h="30" />
      <R f={K.blue} x="48" y="44" w="20" h="44" />
      <R f={K.blue} x="68" y="30" w="20" h="58" />
      {[[8, 72], [28, 58], [48, 44], [68, 30]].map(([x, y]) => (
        <R key={x} f={K.sky} x={x} y={y} w="20" h="4" />
      ))}
      <R f={K.navy} x="80" y="30" w="8" h="58" o={0.25} />
      <B c={K.coral} w={4} d="M12 62 L54 24" />
      <P f={K.coral} d="M58 20 L46 22 L56 32 Z" />
      <g className="a-bounce">
        <P f={K.mustard} d={star(78, 16, 10)} />
      </g>
    </>
  ),
  'lunch-break': (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.greyD} x="18" y="10" w="56" h="38" r="3" />
      <R f={K.sky} x="22" y="14" w="48" h="30" r="1.5" />
      <g className="a-pulse">
        <R f={K.white} x="39" y="21" w="5" h="16" r="1.5" />
        <R f={K.white} x="48" y="21" w="5" h="16" r="1.5" />
      </g>
      <P f={K.grey} d="M14 48 H78 L84 54 H8 Z" />
      <R f={K.greyD} x="8" y="54" w="76" h="2" />
      <P f={K.tan} d="M12 84 L28 62 L44 84 Z" />
      <P f={K.green} d="M15 80 L28 63 L41 80 Z" />
      <P f={K.red} d="M17 78 L28 64 L39 78 Z" />
      <P f={K.cream} d="M19 76 L28 66 L37 76 Z" />
      <R f={K.tan} x="12" y="80" w="32" h="5" r="2" />
      <B c={K.coral} w={3} d="M82 70 C88 70 88 78 82 78" />
      <P f={K.coral} d="M60 62 H84 L81 86 H63 Z" />
      <R f={K.redD} x="60" y="62" w="24" h="4" o={0.4} />
      <g className="a-steam">
        <B c={K.grey} w={2.2} o={0.7} d="M67 58 C64 54 70 52 67 48 M76 58 C73 54 79 52 76 48" />
      </g>
    </>
  ),
  'business-trip': (
    <>
      <Shadow y={90} rx={28} />
      <B c={K.greyD} w={3} d="M38 42 V26 H58 V42" />
      <R f={K.orange} x="26" y="40" w="44" h="44" r="6" />
      <R f={K.orangeD} x="58" y="40" w="12" h="44" r="6" o={0.6} />
      <R f={K.orangeD} x="36" y="44" w="4" h="36" r="2" />
      <R f={K.orangeD} x="52" y="44" w="4" h="36" r="2" />
      <C f={K.navy} x={34} y={87} r={3.5} />
      <C f={K.navy} x={62} y={87} r={3.5} />
      <R f={K.mustard} x="18" y="50" w="10" h="13" r="2" />
      <B c={K.mustardD} w={1.4} d="M28 54 L32 50" />
      <L c={K.sky} w={1.6} d="M8 30 H20 M24 26 H30" />
      <g className="a-float">
        <P f={K.blue} d="M54 14 C54 11 57 10 60 10 H88 C91 10 92 12 92 14 C92 16 90 18 88 18 H60 C57 18 54 17 54 14 Z" />
        <P f={K.navy} d="M70 10 L64 0 H69 L80 10 Z M70 18 L64 28 H69 L80 18 Z" />
        <P f={K.navy} d="M54 14 L52 4 H56 L61 12 Z" />
        {[80, 84].map((x) => <C key={x} f={K.skyL} x={x} y={13} r={1.4} />)}
      </g>
    </>
  ),
  holiday: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="54" />
      <C f={K.mustard} x={80} y={16} r={9} />
      <g className="a-rays">
        <B c={K.mustard} w={2.5} d="M80 1 V3 M80 29 V31 M65 16 H67 M93 16 H95 M70 6 L71.5 7.5 M90 6 L88.5 7.5" />
      </g>
      <R f={K.sky} x="0" y="54" w="96" h="12" />
      <R f={K.white} x="10" y="58" w="14" h="2" r="1" o={0.6} />
      <R f={K.cream} x="0" y="66" w="96" h="30" />
      <R f={K.tan} x="0" y="66" w="96" h="3" o={0.4} />
      <B c={K.greyD} w={2.5} d="M30 84 L36 26" />
      <P f={K.coral} d="M8 30 C12 12 52 6 62 22 Z" />
      <P f={K.white} d="M20 26 C24 14 32 11 35 11 C35 14 34 20 32 27 Z" />
      <P f={K.white} d="M46 23 C48 16 50 13 50 12 C54 13 58 16 62 22 Z" />
      <B c={K.brown} w={3} d="M56 90 L68 56 M90 90 L74 74 L88 72" />
      <B c={K.blue} w={9} d="M68 58 C70 72 74 78 88 74" />
      <B c={K.sky} w={3} d="M70.5 66 C72 72 75 75 80 75.5" />
    </>
  ),
  overtime: (
    <>
      <R f={K.purple} x="0" y="0" w="96" h="96" />
      <R f={K.navy} x="8" y="8" w="46" h="42" r="2" />
      <P f={K.mustard} d="M42 14 C36 15 34 22 38 26 C42 30 48 28 50 24 C46 26 41 24 41 20 C41 17 42 15 42 14 Z" />
      <g className="a-twinkle">
        <C f={K.white} x={16} y={16} r={1.4} />
        <C f={K.white} x={26} y={30} r={1.2} />
        <C f={K.white} x={18} y={40} r={1.4} />
        <C f={K.white} x={46} y={42} r={1.2} />
      </g>
      <R f={K.lilac} x="29.5" y="8" w="3" h="42" />
      <R f={K.lilac} x="8" y="27.5" w="46" h="3" />
      <R f={K.lilac} x="6" y="48" w="50" h="4" r="1" />
      <C f={K.white} x={76} y={24} r={13} />
      <C f={K.lilac} x={76} y={24} r={13} o={0.25} />
      <B c={K.navy} w={2.6} d="M76 24 V14 M76 24 L71 18" />
      <C f={K.coral} x={76} y={24} r={1.8} />
      <P f={K.mustard} d="M42 54 H58 L68 74 H32 Z" o={0.35} />
      <R f={K.brown} x="0" y="74" w="96" h="22" />
      <R f={K.brownD} x="0" y="74" w="96" h="4" />
      <R f={K.white} x="36" y="67" w="24" h="7" r="1" />
      <R f={K.skyL} x="38" y="63" w="20" h="5" r="1" />
      <B c={K.navy} w={3} d="M72 72 L76 58 L54 47" />
      <R f={K.navy} x="65" y="70" w="14" h="4" r="1" />
      <P f={K.mustard} d="M42 54 C42 43 58 43 58 54 Z" />
      <R f={K.mustardD} x="42" y="52" w="16" h="2.5" />
    </>
  ),
  retirement: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="70" />
      <R f={K.green} x="0" y="70" w="96" h="26" />
      <C f={K.mustard} x={18} y={18} r={9} className="a-pulse" />
      <g className="a-rock">
        <B c={K.brownD} w={3.5} d="M28 30 L36 62 M60 62 L56 80 M34 62 L32 80" />
        <B c={K.brownD} w={3} d="M18 78 C30 86 56 86 70 76" />
        <R f={K.brown} x="30" y="58" w="34" h="6" r="2" />
        <P f={K.coral} d="M30 34 L36 60 H42 L35 32 Z" />
        <R f={K.coral} x="36" y="54" w="26" h="5" r="2" />
      </g>
      <B c={K.brown} w={3} d="M80 66 V86 M72 86 H88" />
      <R f={K.brown} x="70" y="62" w="20" h="4" r="1" />
      <P f={K.white} d="M74 52 H86 V57 C86 60 83 62 80 62 C77 62 74 60 74 57 Z" />
      <B c={K.white} w={2} d="M86 54 C90 54 90 59 86 59" />
      <g className="a-steam">
        <B c={K.greyD} w={1.8} o={0.6} d="M78 49 C76 46 80 44 78 40 M83 49 C81 46 85 44 83 40" />
      </g>
    </>
  ),
  'to-apply': (
    <>
      <Shadow y={88} rx={34} />
      <P f={K.redD} d="M14 46 L48 22 L82 46 Z" />
      <g className="a-bob">
        <R f={K.white} x="26" y="24" w="44" h="40" r="2" />
        <R f={K.skyL} x="31" y="29" w="12" h="14" r="1.5" />
        <C f={K.skin} x={37} y={34} r={3} />
        <P f={K.blue} d="M32.5 43 C32.5 39 35 38 37 38 C39 38 41.5 39 41.5 43 Z" />
        <R f={K.navy} x="47" y="30" w="16" h="4" r="2" />
        <R f={K.grey} x="47" y="38" w="12" h="3" r="1.5" />
        <R f={K.grey} x="31" y="48" w="32" h="3" r="1.5" />
      </g>
      <R f={K.coral} x="14" y="46" w="68" h="38" r="3" />
      <P f={K.red} d="M14 49 L48 68 L82 49 V81 C82 83 80 84 78 84 H18 C16 84 14 83 14 81 Z" o={0.5} />
      <P f={K.coral} d="M14 84 L44 64 H52 L82 84 Z" />
      <B c={K.green} w={4} d="M86 40 V16 M79 23 L86 15 L93 23" />
    </>
  ),
};

export const badges = {
  colleague: (
    <>
      <B c={K.red} w={5} d="M28 14 L44 42 M68 14 L52 42" />
      <R f={K.greyD} x="42" y="36" w="12" h="10" r="2" />
      <R f={K.blue} x="26" y="42" w="44" h="40" r="5" />
      <R f={K.white} x="32" y="50" w="14" h="16" r="2" />
      <C f={K.skin} x={39} y={56} r={3.5} />
      <P f={K.navy} d="M34 66 C34 61 36.5 60 39 60 C41.5 60 44 61 44 66 Z" />
      <R f={K.white} x="50" y="52" w="14" h="4" r="2" />
      <R f={K.sky} x="50" y="60" w="10" h="3" r="1.5" />
      <R f={K.sky} x="32" y="72" w="32" h="4" r="2" />
    </>
  ),
  boss: (
    <>
      <P f={K.grey} d="M30 16 L48 26 L42 36 Z M66 16 L48 26 L54 36 Z" />
      <P f={K.redD} d="M41 22 H55 L52 34 H44 Z" />
      <P f={K.red} d="M44 34 H52 L60 70 L48 84 L36 70 Z" />
      <B c={K.redD} w={3} d="M43 46 L53 40 M41 58 L56 49 M40 70 L58 60" />
    </>
  ),
};
