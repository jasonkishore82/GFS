import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// A small graduation cap seen from the front, used as a symbol on cards, bills and medals.
const Cap = ({ x, y, s = 1, f = K.navy, t = K.mustard }) => (
  <>
    <P f={f} d={`M${x - 14 * s} ${y} L${x} ${y - 6 * s} L${x + 14 * s} ${y} L${x} ${y + 6 * s} Z`} />
    <P f={f} d={`M${x - 8 * s} ${y + 3 * s} V${y + 9 * s} C${x - 4 * s} ${y + 12 * s} ${x + 4 * s} ${y + 12 * s} ${x + 8 * s} ${y + 9 * s} V${y + 3 * s} L${x} ${y + 6 * s} Z`} />
    <B c={t} w={1.6 * s} d={`M${x + 10 * s} ${y + 1.5 * s} V${y + 9 * s}`} />
    <C f={t} x={x + 10 * s} y={y + 10 * s} r={1.8 * s} />
  </>
);

// A mortarboard thrown in the air, tilted.
const Board = ({ x, y, a = 0, f = K.navy }) => (
  <g transform={`rotate(${a} ${x} ${y})`}>
    <P f={f} d={`M${x - 16} ${y} L${x} ${y - 7} L${x + 16} ${y} L${x} ${y + 7} Z`} />
    <P f={f} o={0.85} d={`M${x - 9} ${y + 3} V${y + 10} C${x - 4} ${y + 13} ${x + 4} ${y + 13} ${x + 9} ${y + 10} V${y + 3} L${x} ${y + 7} Z`} />
    <B c={K.mustard} w={1.8} d={`M${x} ${y} L${x + 12} ${y + 2} V${y + 11}`} />
    <C f={K.mustard} x={x + 12} y={y + 12} r={2.2} />
  </g>
);

export default {
  campus: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="62" />
      <R f={K.green} x="0" y="62" w="96" h="34" />
      <P f={K.lime} d="M40 96 L46 62 H50 L56 96 Z" />
      {/* left building */}
      <R f={K.coral} x="6" y="36" w="26" h="28" />
      <R f={K.red} x="6" y="32" w="26" h="5" />
      {[10, 18, 26].map((x) => [40, 50].map((y) => <R key={`${x}-${y}`} f={K.skyL} x={x - 1} y={y} w="4" h="6" r="1" />))}
      {/* middle building with tower */}
      <R f={K.cream} x="34" y="30" w="28" h="34" />
      <R f={K.tan} x="44" y="12" w="8" h="20" />
      <P f={K.blue} d="M42 13 L48 4 L54 13 Z" />
      <C f={K.white} x={48} y={20} r={2.8} />
      <P f={K.blue} d="M32 31 L48 22 L64 31 Z" />
      {[38, 44, 50, 56].map((x) => <R key={x} f={K.tan} x={x} y="36" w="3" h="22" />)}
      <R f={K.brownD} x="45" y="54" w="6" h="10" r="1" />
      {/* right building */}
      <R f={K.lilac} x="64" y="40" w="26" h="24" />
      <R f={K.purple} x="64" y="36" w="26" h="5" />
      {[68, 76, 84].map((x) => [44, 53].map((y) => <R key={`${x}-${y}`} f={K.skyL} x={x - 1} y={y} w="4" h="6" r="1" />))}
      {/* trees */}
      <g className="a-sway">
        <R f={K.brownD} x="12" y="70" w="3" h="12" />
        <C f={K.greenD} x={13.5} y={68} r={8} />
      </g>
      <g className="a-sway" style={{ animationDelay: '-2s' }}>
        <R f={K.brownD} x="78" y="70" w="3" h="12" />
        <C f={K.greenD} x={79.5} y={68} r={8} />
      </g>
    </>
  ),
  'lecture-hall': (
    <>
      <R f={K.cream} x="0" y="0" w="96" h="96" />
      <R f={K.navy} x="16" y="6" w="64" h="34" r="2" />
      <R f={K.skyL} x="19" y="9" w="58" h="28" />
      <g className="a-pulse">
        <R f={K.blue} x="26" y="24" w="6" h="10" />
        <R f={K.coral} x="36" y="18" w="6" h="16" />
        <R f={K.mustard} x="46" y="14" w="6" h="20" />
        <R f={K.green} x="56" y="20" w="6" h="14" />
        <C f={K.purple} x={69} y={22} r={5} />
      </g>
      {/* tiered rows, nearest at the bottom */}
      {[
        [48, 30],
        [60, 38],
        [74, 46],
      ].map(([y, hw], i) => (
        <g key={i}>
          {Array.from({ length: 3 + i * 2 }, (_, j) => {
            const n = 3 + i * 2;
            const cx = 48 - hw + (j + 0.5) * ((hw * 2) / n);
            return <C key={j} f={[K.brownD, K.navy, K.orangeD, K.brown, K.navy, K.brownD, K.navy][j]} x={cx} y={y - 2} r={3 + i * 0.8} />;
          })}
          <R f={K.red} x={48 - hw} y={y} w={hw * 2} h={6 + i} r="2" />
          <R f={K.redD} x={48 - hw} y={y + 5 + i} w={hw * 2} h={4 + i} />
        </g>
      ))}
    </>
  ),
  lecture: (
    <>
      <R f={K.cream} x="0" y="0" w="96" h="96" />
      <R f={K.tan} x="0" y="82" w="96" h="14" />
      <R f={K.white} x="8" y="8" w="56" h="38" r="2" />
      <R f={K.greyD} x="34" y="46" w="4" h="6" />
      <B c={K.blue} w={2.5} d="M14 38 L26 28 L36 33 L50 18 L58 22" />
      <C f={K.coral} x={50} y={18} r={3} />
      <R f={K.grey} x="14" y="40" w="44" h="2" />
      <Bust x={70} y={44} s={0.42} hair={K.greyD} shirt={K.purple} style="bald" />
      <g className="a-wave">
        <B c={K.brownD} w={2} d="M62 58 L46 30" />
      </g>
      <P f={K.brown} d="M56 58 H86 L82 86 H60 Z" />
      <R f={K.brownD} x="54" y="56" w="34" h="5" r="1" />
      <R f={K.white} x="64" y="53" w="12" h="3" o={0.9} />
    </>
  ),
  semester: (
    <>
      <Shadow y={88} rx={36} />
      <R f={K.white} x="8" y="20" w="80" h="64" r="5" />
      <R f={K.navy} x="8" y="20" w="80" h="14" r="5" />
      <R f={K.navy} x="8" y="28" w="80" h="6" />
      <B d="M22 14 V26 M48 14 V26 M74 14 V26" c={K.greyD} w={4} />
      {Array.from({ length: 24 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return <R key={i} f={col < 3 ? K.sky : K.orange} x={13 + col * 12.4 + (col >= 3 ? 2 : 0)} y={39 + row * 11} w="9.4" h="8" r="1.5" />;
      })}
      <R f={K.navy} x="47" y="38" w="2" h="44" r="1" />
      <B c={K.sky} w={2.4} d="M32 23 V31" />
      <B c={K.orange} w={2.2} d="M60 23 H66 V27 H60 V31 H66" />
      <g className="a-pulse">
        <C f={K.navy} x={82} y={84} r={7} />
        <B c={K.white} w={2.4} d="M78.5 84 L81 86.5 L85.5 81.5" />
      </g>
    </>
  ),
  seminar: (
    <>
      <R f={K.cream} x="0" y="0" w="96" h="96" />
      <Bust x={36} y={30} s={0.4} hair={K.brownD} shirt={K.green} />
      <g className="a-bob">
        <Bust x={60} y={30} s={0.4} hair={K.mustardD} shirt={K.coral} style="long" skin={K.skinD} />
      </g>
      <Bust x={16} y={48} s={0.4} hair={K.navy} shirt={K.blue} skin={K.tan} />
      <Bust x={80} y={48} s={0.4} hair={K.brownD} shirt={K.purple} style="long" />
      <R f={K.brownD} x="44" y="70" w="8" h="18" />
      <E f={K.shadow} x={48} y={89} rx={20} ry={3} />
      <E f={K.brown} x={48} y={68} rx={36} ry={12} />
      <E f={K.tan} x={48} y={65} rx={36} ry={12} />
      <R f={K.white} x="30" y="60" w="12" h="8" r="1" transform="rotate(-10 36 64)" />
      <R f={K.white} x="54" y="60" w="12" h="8" r="1" transform="rotate(8 60 64)" />
      <R f={K.mustard} x="44" y="58" w="8" h="9" r="1" />
    </>
  ),
  exam: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.white} x="14" y="12" w="50" h="74" r="3" />
      <R f={K.grey} x="20" y="18" w="26" h="4" r="2" />
      {[30, 42, 54, 66, 78].map((y, row) => (
        <g key={y}>
          <R f={K.navy} x="20" y={y - 1.2} w="4" h="2.4" r="1" />
          {[0, 1, 2, 3].map((j) => (
            <C key={j} f={j === [1, 3, 0, 2, 1][row] ? K.navy : K.skyL} x={31 + j * 8.5} y={y} r={3} />
          ))}
        </g>
      ))}
      <C f={K.red} x={74} y={26} r={16} />
      <C f={K.white} x={74} y={26} r={12} />
      <R f={K.red} x="70" y="6" w="8" h="5" r="1" />
      <R f={K.navy} x="73" y="18" w="2" h="8" r="1" />
      <g className="a-tick">
        <R f={K.red} x="73.4" y="15" w="1.2" h="11" r="0.6" />
      </g>
      <C f={K.navy} x={74} y={26} r={1.6} />
      <g transform="rotate(35 74 66)">
        <R f={K.mustard} x="70" y="44" w="8" h="32" />
        <R f={K.coral} x="70" y="40" w="8" h="5" r="1" />
        <P f={K.tan} d="M70 76 H78 L74 84 Z" />
        <P f={K.navy} d="M72.6 81 H75.4 L74 84 Z" />
      </g>
    </>
  ),
  essay: (
    <>
      <Shadow y={88} rx={32} />
      <R f={K.skyL} x="24" y="10" w="50" h="70" r="2" transform="rotate(6 49 45)" />
      <R f={K.white} x="16" y="14" w="50" h="70" r="2" />
      <R f={K.navy} x="23" y="22" w="22" h="3" r="1.5" />
      {[32, 39, 46, 53, 60, 67].map((y, i) => (
        <R key={y} f={K.grey} x="23" y={y} w={i === 5 ? 20 : 36} h="2" r="1" />
      ))}
      <g className="a-scribble">
        <g transform="rotate(40 66 64)">
          <R f={K.blue} x="62" y="36" w="8" h="30" r="2" />
          <R f={K.mustard} x="62" y="40" w="8" h="3" />
          <B c={K.mustard} w={1.6} d="M69 37 V50" />
          <P f={K.grey} d="M62 66 H70 L66 76 Z" />
          <P f={K.navy} d="M64.8 72 H67.2 L66 76 Z" />
        </g>
      </g>
    </>
  ),
  thesis: (
    <>
      <Shadow y={86} rx={38} />
      {/* thick book lying down, seen from the front-top */}
      <P f={K.navy} d="M14 38 L58 30 L84 40 L40 50 Z" />
      <P f={K.cream} d="M40 50 L84 40 V62 L40 74 Z" />
      {[46, 52, 58, 64].map((y) => (
        <L key={y} c={K.grey} w={1} d={`M42 ${y + 6} L82 ${y - 4}`} />
      ))}
      <P f={K.blue} d="M14 38 L40 50 V74 L14 62 Z" />
      <P f={K.navy} d="M14 62 L40 74 L84 62 V66 L40 78 L14 66 Z" />
      <P f={K.mustard} d="M20 46 L34 52 V55 L20 49 Z" />
      <P f={K.mustard} d="M20 56 L34 62 V64 L20 58 Z" />
      <P f={K.mustard} d="M34 40 L56 36 L62 38 L40 42 Z" />
      <g className="a-sway" style={{ transformOrigin: '50% 0%' }}>
        <P f={K.red} d="M60 66 H65 V84 L62.5 81 L60 84 Z" />
      </g>
    </>
  ),
  research: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.skyL} x="14" y="16" w="48" h="62" r="2" transform="rotate(-8 38 47)" />
      <R f={K.white} x="22" y="18" w="50" h="64" r="2" />
      <R f={K.green} x="30" y="56" w="7" h="18" />
      <R f={K.mustard} x="40" y="46" w="7" h="28" />
      <R f={K.coral} x="50" y="38" w="7" h="36" />
      <R f={K.navy} x="28" y="74" w="38" h="2" />
      {[26, 32].map((y) => <R key={y} f={K.grey} x="28" y={y} w="30" h="2" r="1" />)}
      <g className="a-nudge">
        <C f={K.navy} x={58} y={46} r={16} />
        <C f={K.skyL} x={58} y={46} r={12} o={0.75} />
        <P f={K.white} d="M50 42 C52 37 56 35 60 35 C56 37 53 39 52 44 Z" o={0.8} />
        <B c={K.navy} w={7} d="M70 58 L84 72" />
        <B c={K.brownD} w={7} d="M76 64 L84 72" />
      </g>
    </>
  ),
  degree: (
    <>
      <Shadow y={84} rx={36} />
      <g transform="rotate(-14 48 50)">
        <E f={K.grey} x={12} y={50} rx={5} ry={12} />
        <R f={K.white} x="12" y="38" w="72" h="24" />
        <R f={K.grey} x="12" y="55" w="72" h="7" o={0.6} />
        <E f={K.skyL} x={84} y={50} rx={5} ry={12} />
        <E f={K.tan} x={84} y={50} rx={2.5} ry={6} />
        <R f={K.red} x="44" y="38" w="7" h="24" />
      </g>
      <P f={K.red} d="M48 50 L36 38 L34 50 Z" />
      <P f={K.red} d="M48 50 L60 38 L62 50 Z" />
      <g className="a-sway" style={{ transformOrigin: '50% 0%' }}>
        <P f={K.redD} d="M46 52 L40 76 L44 74 L48 78 L50 54 Z" />
        <P f={K.red} d="M49 52 L58 74 L54 74 L52 78 L47 54 Z" />
        <C f={K.mustardD} x={50} y={64} r={9} />
        <C f={K.mustard} x={50} y={64} r={6.5} />
        <P f={K.mustardD} d="M50 59.5 L51.4 62.6 L54.6 63 L52.2 65.2 L52.8 68.4 L50 66.8 L47.2 68.4 L47.8 65.2 L45.4 63 L48.6 62.6 Z" />
      </g>
      <C f={K.redD} x={48} y={50} r={4} />
    </>
  ),
  'hall-of-residence': (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="84" />
      <R f={K.sage} x="0" y="84" w="96" h="12" />
      <R f={K.orange} x="10" y="10" w="54" h="76" />
      <R f={K.orangeD} x="10" y="6" w="54" h="6" />
      {Array.from({ length: 20 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        if (row === 4 && (col === 1 || col === 2)) return null;
        const lit = [1, 6, 11, 12, 17].includes(i);
        return <R key={i} f={lit ? K.mustard : K.skyL} x={15 + col * 12} y={16 + row * 13} w="8" h="8" r="1" />;
      })}
      <R f={K.brownD} x="30" y="70" w="14" h="16" r="1" />
      <R f={K.cream} x="28" y="67" w="18" h="3" />
      <g className="a-swing">
        <C f={K.mustard} x={78} y={30} r={4} />
        <C f={K.skyL} x={78} y={30} r={2} />
        <C f={K.mustardD} x={78} y={46} r={10} />
        <C f={K.skyL} x={78} y={46} r={4} />
        <R f={K.mustardD} x="75" y="54" w="6" h="26" />
        <R f={K.mustardD} x="81" y="68" w="6" h="4" />
        <R f={K.mustardD} x="81" y="74" w="5" h="4" />
        <R f={K.mustard} x="75" y="54" w="2" h="26" o={0.7} />
      </g>
    </>
  ),
  canteen: (
    <>
      <Shadow y={86} rx={42} />
      <P f={K.greyD} d="M6 52 L22 30 H86 L92 52 L82 78 H14 Z" o={0.6} />
      <P f={K.grey} d="M8 50 L24 28 H84 L90 50 L80 74 H16 Z" />
      <E f={K.white} x={38} y={52} rx={20} ry={11} />
      <E f={K.cream} x={38} y={52} rx={14} ry={7} />
      <E f={K.orange} x={34} y={52} rx={7} ry={4} />
      <C f={K.green} x={42} y={50} r={3} />
      <C f={K.green} x={44} y={54} r={2.5} />
      <R f={K.white} x="62" y="38" w="12" h="16" r="2" />
      <R f={K.brown} x="62" y="38" w="12" h="4" r="1" />
      <B c={K.white} w={2.5} d="M74 42 C79 42 79 50 74 50" />
      <g className="a-steam">
        <B c={K.white} w={2} o={0.8} d="M66 34 C64 30 68 28 66 24 M71 34 C69 30 73 28 71 24" />
      </g>
      <B c={K.greyD} w={2.5} d="M64 72 L72 56" />
      <B c={K.greyD} w={2} d="M70 58 L72 52 M72 59 L75 53 M74 60 L77 54" />
      <B c={K.greyD} w={3} d="M78 72 L84 58" />
    </>
  ),
  scholarship: (
    <>
      <Shadow y={90} rx={22} />
      <P f={K.blue} d="M34 6 H46 L54 38 H42 Z" />
      <P f={K.red} d="M62 6 H50 L42 38 H54 Z" />
      <g className="a-swing" style={{ animationDuration: '5s' }}>
        <R f={K.mustardD} x="42" y="36" w="12" h="8" r="2" />
        <C f={K.mustardD} x={48} y={62} r={24} />
        <C f={K.mustard} x={48} y={60} r={22} />
        <C f={K.mustardD} x={48} y={60} r={16} o={0.5} />
        <Cap x={48} y={56} s={1} f={K.navy} t={K.white} />
        <P f={K.white} d="M34 52 C36 46 40 42 44 40 C40 44 38 48 37 53 Z" o={0.5} />
      </g>
    </>
  ),
  'tuition-fees': (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.white} x="10" y="10" w="44" h="66" r="2" />
      <Cap x={32} y={20} s={0.9} />
      {[38, 46, 54].map((y) => (
        <g key={y}>
          <R f={K.grey} x="16" y={y} w="18" h="2.5" r="1" />
          <R f={K.grey} x="40" y={y} w="8" h="2.5" r="1" />
        </g>
      ))}
      <R f={K.navy} x="16" y="62" w="32" h="2" />
      <R f={K.coral} x="36" y="66" w="12" h="5" r="1" />
      <P f={K.white} d="M10 76 L16 82 L22 76 L28 82 L34 76 L40 82 L46 76 L54 82 V76 Z" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <E f={K.mustardD} x={70} y={84 - i * 8} rx={14} ry={5} />
          <R f={K.mustardD} x="56" y={78 - i * 8} w="28" h="6" />
          <E f={K.mustard} x={70} y={78 - i * 8} rx={14} ry={5} />
        </g>
      ))}
      <g className="a-hop">
        <E f={K.mustardD} x={70} y={46} rx={14} ry={5} />
        <R f={K.mustardD} x="56" y="40" w="28" h="6" />
        <E f={K.mustard} x={70} y={40} rx={14} ry={5} />
        <E f={K.mustardD} x={70} y={40} rx={8} ry={2.5} o={0.6} />
      </g>
    </>
  ),
  graduation: (
    <>
      <R f={K.sky} x="0" y="0" w="96" h="96" />
      <C f={K.white} x={14} y={18} r={6} o={0.6} />
      <C f={K.white} x={22} y={16} r={8} o={0.6} />
      <g className="a-float">
        <Board x={24} y={34} a={-18} />
        <Board x={66} y={20} a={14} />
      </g>
      <g className="a-float" style={{ animationDelay: '-1.9s' }}>
        <Board x={48} y={44} a={4} f={K.purple} />
        <Board x={80} y={48} a={-10} />
      </g>
      <g className="a-twinkle">
        <R f={K.mustard} x="40" y="14" w="4" h="4" transform="rotate(30 42 16)" />
        <R f={K.coral} x="10" y="52" w="4" h="4" transform="rotate(20 12 54)" />
        <R f={K.lime} x="86" y="30" w="4" h="4" transform="rotate(45 88 32)" />
        <R f={K.white} x="60" y="58" w="3" h="3" />
      </g>
      <Bust x={20} y={80} s={0.42} hair={K.brownD} shirt={K.navy} />
      <Bust x={48} y={78} s={0.42} hair={K.navy} shirt={K.navy} style="long" skin={K.tan} />
      <Bust x={76} y={80} s={0.42} hair={K.mustardD} shirt={K.navy} skin={K.skinD} />
      <B c={K.skin} w={4} d="M10 96 L4 72" />
      <B c={K.tan} w={4} d="M39 96 L38 66 M57 96 L58 66" />
      <B c={K.skinD} w={4} d="M86 96 L92 72" />
    </>
  ),
  internship: (
    <>
      <Shadow y={88} rx={38} />
      <g className="a-swing">
        <B c={K.blue} w={4} d="M10 4 L28 38 M46 4 L28 38" />
        <R f={K.greyD} x="25" y="36" w="6" h="6" r="1" />
        <R f={K.white} x="12" y="40" w="32" h="42" r="3" />
        <R f={K.blue} x="12" y="40" w="32" h="8" r="3" />
        <R f={K.navy} x="23" y="43" w="10" h="2" r="1" />
        <R f={K.skyL} x="19" y="51" w="18" h="16" r="2" />
        <Bust x={28} y={58} s={0.22} hair={K.brownD} shirt={K.coral} />
        <R f={K.grey} x="18" y="71" w="20" h="2.5" r="1" />
        <R f={K.grey} x="21" y="76" w="14" h="2.5" r="1" />
      </g>
      <R f={K.brownD} x="62" y="46" w="16" h="10" r="3" />
      <R f={K.cream} x="66" y="50" w="8" h="6" />
      <R f={K.brown} x="50" y="54" w="40" h="32" r="3" />
      <R f={K.brownD} x="50" y="64" w="40" h="4" />
      <R f={K.mustard} x="66" y="62" w="8" h="8" r="1" />
    </>
  ),
  'student-card': (
    <>
      <Shadow y={84} rx={40} />
      <g className="a-tilt">
        <R f={K.white} x="6" y="20" w="84" h="56" r="5" />
        <R f={K.green} x="6" y="20" w="84" h="14" r="5" />
        <R f={K.green} x="6" y="28" w="84" h="6" />
        <Cap x={22} y={25} s={0.8} f={K.white} t={K.mustard} />
        <R f={K.white} x="38" y="25" w="30" h="3" r="1.5" o={0.8} />
        <R f={K.skyL} x="12" y="40" w="24" h="30" r="2" />
        <Bust x={24} y={51} s={0.36} hair={K.navy} shirt={K.purple} />
        <R f={K.navy} x="42" y="42" w="34" h="4" r="2" />
        <R f={K.grey} x="42" y="51" w="26" h="3" r="1.5" />
        <R f={K.grey} x="42" y="58" w="30" h="3" r="1.5" />
        {[42, 45, 47, 50, 53, 55, 58, 61, 63, 66, 69, 72].map((x, i) => (
          <R key={x} f={K.navy} x={x} y="64" w={i % 3 === 0 ? 2 : 1.2} h="7" />
        ))}
      </g>
    </>
  ),
};

export const badges = {
  professor: (
    <>
      <P f={K.purple} d="M12 42 L50 26 L86 44 L48 60 Z" />
      <P f={K.lilac} d="M12 42 L50 26 L54 28 L18 44 Z" o={0.6} />
      <P f={K.purple} d="M28 50 V66 C38 76 60 76 70 66 V50 L48 60 Z" />
      <P f={K.navy} d="M28 62 C38 72 60 72 70 62 V66 C60 76 38 76 28 66 Z" o={0.5} />
      <C f={K.mustard} x={49} y={43} r={4} />
      <B d="M49 43 L72 52 V70" c={K.mustard} w={3} />
      <P f={K.mustard} d="M68 68 H76 L78 80 H66 Z" />
    </>
  ),
  roommate: (
    <>
      <C f={K.greyD} x={48} y={30} r={12} />
      <C f={K.white} x={48} y={30} r={8} />
      <g transform="rotate(-22 40 40)">
        <C f={K.mustard} x={38} y={46} r={9} />
        <C f={K.white} x={38} y={44} r={3} />
        <R f={K.mustard} x="35" y="52" w="6" h="26" r="1" />
        <R f={K.mustard} x="41" y="64" w="6" h="4" />
        <R f={K.mustard} x="41" y="71" w="5" h="4" />
      </g>
      <g transform="rotate(22 56 40)">
        <C f={K.sky} x={58} y={46} r={9} />
        <C f={K.white} x={58} y={44} r={3} />
        <R f={K.blue} x="55" y="52" w="6" h="26" r="1" />
        <R f={K.blue} x="49" y="64" w="6" h="4" />
        <R f={K.blue} x="50" y="71" w="5" h="4" />
      </g>
    </>
  ),
};
