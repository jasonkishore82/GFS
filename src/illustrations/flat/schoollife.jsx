import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// The "School life" section: a day at school, from lessons to homework.
export default {
  classroom: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="62" />
      <R f={K.tan} x="0" y="62" w="96" h="34" />
      <R f={K.brown} x="10" y="10" w="58" h="34" r="2" />
      <R f={K.greenD} x="13" y="13" w="52" h="27" />
      <L d="M19 21 H41 M19 28 H35 M19 35 H45" c={K.white} w={1.6} o={0.8} />
      <R f={K.cream} x="50" y="41" w="7" h="2.5" r="1" />
      <C f={K.red} x={82} y={20} r={9} />
      <C f={K.white} x={82} y={20} r={7} />
      <R f={K.navy} x="80.8" y="20" w="2.4" h="5" r="1.2" />
      <R className="a-tick" f={K.navy} x="81" y="14" w="2" h="6" r="1" />
      <R f={K.brown} x="6" y="62" w="38" h="6" r="1.5" />
      <R f={K.brownD} x="9" y="68" w="4" h="20" />
      <R f={K.brownD} x="37" y="68" w="4" h="20" />
      <R f={K.red} x="14" y="57" w="14" h="5" r="1" />
      <R f={K.brown} x="52" y="62" w="38" h="6" r="1.5" />
      <R f={K.brownD} x="55" y="68" w="4" h="20" />
      <R f={K.brownD} x="83" y="68" w="4" h="20" />
      <R f={K.blue} x="62" y="57" w="16" h="5" r="1" />
      <R f={K.shade} x="0" y="62" w="96" h="3" />
    </>
  ),
  playground: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="74" />
      <R f={K.green} x="0" y="74" w="96" h="22" />
      <C f={K.white} x={20} y={16} r={6} o={0.9} />
      <C f={K.white} x={28} y={14} r={7} o={0.9} />
      <C f={K.white} x={35} y={17} r={5} o={0.9} />
      <R f={K.red} x="26" y="44" w="14" h="38" />
      <R f={K.redD} x="26" y="44" w="5" h="38" o={0.6} />
      <P f={K.blue} d="M23 45 L33 32 L43 45 Z" />
      <L d="M30 54 H38 M30 62 H38 M30 70 H38" c={K.white} w={1.6} />
      <P f={K.mustard} d="M26 44 H32 L12 82 H4 Z" />
      <P f={K.mustardD} d="M28 50 H32 L14 82 H10 Z" o={0.6} />
      <B c={K.navy} w={3} d="M56 28 L50 84 M88 28 L94 84 M54 28 H90" />
      <g className="a-swing">
        <L d="M64 28 V64 M80 28 V64" c={K.greyD} w={1.6} />
        <R f={K.coral} x="60" y="63" w="24" h="4" r="2" />
      </g>
    </>
  ),
  lesson: (
    <>
      <R f={K.brown} x="6" y="8" w="58" h="40" r="2" />
      <R f={K.greenD} x="9" y="11" w="52" h="34" />
      <R f={K.white} x="16" y="24" w="3" h="10" r="1" />
      <R f={K.white} x="23" y="27.5" w="9" h="3" r="1" />
      <R f={K.white} x="26" y="24.5" w="3" h="9" r="1" />
      <B c={K.white} w={2.6} d="M36 26 C36 22 44 22 44 26 C44 29 36 32 36 34 H45" />
      <C f={K.mustard} x={52} y={29} r={3} />
      <Bust x={80} y={26} s={0.46} hair={K.brownD} shirt={K.purple} style="long" />
      <B c={K.brownD} w={2} d="M70 44 L50 30" />
      <R f={K.brown} x="64" y="47" w="32" h="5" r="1" />
      <R f={K.cream} x="0" y="62" w="96" h="34" />
      <R f={K.shade} x="0" y="62" w="96" h="3" />
      <C f={K.navy} x={64} y={80} r={10} />
      <P f={K.green} d="M50 96 C50 88 56 86 64 86 C72 86 78 88 78 96 Z" />
      <g className="a-wave">
        <B c={K.skin} w={5} d="M28 86 L22 58" />
        <C f={K.skin} x={21.5} y={56} r={4.5} />
      </g>
      <C f={K.brownD} x={30} y={80} r={10} />
      <P f={K.orange} d="M16 96 C16 88 22 86 30 86 C38 86 44 88 44 96 Z" />
    </>
  ),
  subject: (
    <>
      <Shadow y={86} rx={38} />
      <R f={K.red} x="12" y="66" w="72" h="18" r="2" />
      <R f={K.cream} x="78" y="68" w="4" h="14" />
      <R f={K.white} x="34" y="69" w="26" h="12" r="2" />
      <R f={K.navy} x="38" y="71" w="2.4" h="8" r="1" />
      <R f={K.navy} x="43" y="73.8" w="7" h="2.4" r="1" />
      <R f={K.navy} x="45.3" y="71.5" w="2.4" h="7" r="1" />
      <B c={K.navy} w={2.2} d="M52 72.5 C52 70 57 70 57 72.5 C57 74.5 52 76.5 52 78.5 H57.5" />
      <R f={K.blue} x="18" y="48" w="62" h="18" r="2" />
      <R f={K.cream} x="74" y="50" w="4" h="14" />
      <R f={K.white} x="36" y="50" w="24" h="14" r="2" />
      <C f={K.sky} x={48} y={57} r={5.5} />
      <P f={K.green} d="M44 54 C46 52 49 53 49 55 C48 57 45 57 44 54 Z M49 59 C51 58 53 59 52 61 C50 62 48 61 49 59 Z" />
      <R f={K.green} x="10" y="30" w="66" h="18" r="2" />
      <R f={K.cream} x="70" y="32" w="4" h="14" />
      <R f={K.white} x="30" y="32" w="24" h="14" r="2" />
      <P f={K.lilac} d="M39.5 33.5 H44.5 V37.5 L50 45 H34 L39.5 37.5 Z" />
      <P f={K.purple} d="M36.5 41.5 H47.5 L50 45 H34 Z" />
      <g className="a-bounce">
        <C f={K.red} x={62} y={20} r={8} />
        <C f={K.white} x={59} y={17} r={2} o={0.5} />
        <R f={K.brownD} x="61" y="8" w="2.4" h="6" r="1" />
        <P f={K.green} d="M63 11 C66 6 72 6 73 8 C70 12 66 12 63 11 Z" />
      </g>
    </>
  ),
  homework: (
    <>
      <R f={K.brown} x="0" y="58" w="96" h="38" />
      <R f={K.brownD} x="0" y="58" w="96" h="4" o={0.5} />
      <P f={K.orange} d="M10 28 V46 H34 V28 Z" />
      <P f={K.red} d="M6 30 L22 16 L38 30 Z" />
      <R f={K.mustard} x="14" y="32" w="6" h="6" r="1" />
      <R f={K.brownD} x="25" y="34" w="6" h="12" r="1" />
      <C f={K.mustard} x={80} y={16} r={7} />
      <C f={K.white} x={83} y={14} r={6} />
      <P f={K.white} d="M20 64 L48 60 L76 64 L80 90 L48 86 L16 90 Z" />
      <P f={K.skyL} d="M48 60 L76 64 L80 90 L48 86 Z" />
      <L d="M24 70 L44 67.5 M23 76 L44 73.5 M22 82 L36 80.3" c={K.sky} w={1.6} />
      <B c={K.greyD} w={1.6} d="M48 60 V86" o={0.5} />
      <g className="a-scribble">
        <P f={K.mustard} d="M56 78 L80 48 L86 53 L62 83 Z" />
        <P f={K.tan} d="M56 78 L62 83 L53 86 Z" />
        <P f={K.navy} d="M53.5 84 L55.5 85.5 L53 86 Z" />
        <P f={K.pink} d="M80 48 L83 44 L89 49 L86 53 Z" />
      </g>
    </>
  ),
  test: (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.white} x="16" y="10" w="50" h="78" r="2" />
      <R f={K.grey} x="16" y="10" w="50" h="8" r="2" o={0.6} />
      {[28, 44, 60].map((y, i) => (
        <g key={y}>
          <R f={K.skyL} x="22" y={y} w="9" h="9" r="1.5" />
          <R f={K.grey} x="35" y={y + 3} w="24" h="3" r="1.5" />
          {i < 2 && <B c={K.green} w={2.4} d={`M23.5 ${y + 4.5} L26 ${y + 7} L31.5 ${y + 0.5}`} />}
        </g>
      ))}
      <R f={K.grey} x="22" y="76" w="30" h="3" r="1.5" />
      <P f={K.mustard} d="M50 82 L74 52 L80 57 L56 87 Z" />
      <P f={K.tan} d="M50 82 L56 87 L47 90 Z" />
      <P f={K.pink} d="M74 52 L77 48 L83 53 L80 57 Z" />
      <C f={K.red} x={76} y={24} r={12} />
      <C f={K.white} x={76} y={24} r={9} />
      <R f={K.red} x="72" y="9" w="8" h="4" r="1.5" />
      <R f={K.navy} x="75" y="24" w="5" h="2" r="1" />
      <R className="a-tick" f={K.navy} x="75" y="17" w="2" h="7" r="1" />
    </>
  ),
  mark: (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.white} x="18" y="10" w="56" h="78" r="2" />
      <R f={K.grey} x="26" y="18" w="22" h="3" r="1.5" />
      <R f={K.grey} x="26" y="76" w="38" h="3" r="1.5" />
      <R f={K.grey} x="26" y="82" w="28" h="3" r="1.5" />
      <P f={K.red} fillRule="evenodd" d="M24 70 L38 28 H50 L64 70 H54 L51 60 H37 L34 70 Z M39.5 52 H48.5 L44 37 Z" />
      <g className="a-twinkle">
        <P f={K.mustard} d="M74 14 L78.5 23 L88 24.5 L81 31 L83 40.5 L74 36 L65 40.5 L67 31 L60 24.5 L69.5 23 Z" />
        <P f={K.mustardD} d="M74 14 L78.5 23 L88 24.5 L81 31 L83 40.5 L74 36 Z" o={0.5} />
      </g>
    </>
  ),
  timetable: (
    <>
      <Shadow y={88} rx={36} />
      <R f={K.white} x="10" y="14" w="76" h="72" r="3" />
      <R f={K.navy} x="10" y="14" w="76" h="12" r="3" />
      <R f={K.navy} x="10" y="22" w="76" h="4" />
      {[0, 1, 2, 3, 4].map((c) => (
        <C key={c} f={K.white} x={20 + c * 14} y={20} r={1.8} o={0.7} />
      ))}
      {[
        [K.coral, K.sky, K.green, K.mustard, K.lilac],
        [K.sky, K.mustard, K.coral, K.lilac, K.green],
        [K.green, K.lilac, K.sky, K.coral, K.mustard],
        [K.mustard, K.coral, K.lilac, K.green, K.sky],
      ].map((row, r) =>
        row.map((f, c) => (
          <R key={`${r}-${c}`} f={f} x={14 + c * 14} y={30 + r * 14} w="12" h="12" r="2" className={r === 1 && c === 2 ? 'a-pulse' : undefined} />
        )),
      )}
      <C f={K.red} x={48} y={11} r={4} />
    </>
  ),
  break: (
    <>
      <Shadow y={88} rx={38} />
      <g className="a-shake">
        <R f={K.greyD} x="70" y="8" w="8" h="6" r="1" />
        <P f={K.red} d="M62 30 C62 18 66 13 74 13 C82 13 86 18 86 30 Z" />
        <P f={K.redD} d="M74 13 C82 13 86 18 86 30 H78 C78 20 77 15 74 13 Z" o={0.6} />
        <C f={K.mustard} x={74} y={32} r={3} />
        <B c={K.mustardD} w={2} d="M58 16 L54 12 M58 24 H53 M90 16 L94 12 M90 24 H95" />
      </g>
      <P f={K.orange} d="M18 48 L22 42 H42 L46 48 Z" />
      <R f={K.orange} x="18" y="48" w="28" h="40" r="1" />
      <R f={K.orangeD} x="38" y="48" w="8" h="40" o={0.6} />
      <C f={K.mustard} x={30} y={66} r={7} />
      <P f={K.green} d="M30 60 C33 57 36 58 36 60 C34 62 32 62 30 60 Z" />
      <B c={K.white} w={2.4} d="M38 42 V28 L44 22" />
      <C f={K.red} x={62} y={74} r={13} />
      <P f={K.redD} d="M62 87 C70 87 75 80 75 74 C72 81 67 85 62 87 Z" />
      <C f={K.white} x={56} y={69} r={2.5} o={0.5} />
      <R f={K.brownD} x="61" y="57" w="2.4" h="7" r="1" />
      <P f={K.green} d="M63 61 C66 55 73 55 74 57 C71 62 67 62 63 61 Z" />
    </>
  ),
  'school-uniform': (
    <>
      <g className="a-swing">
        <B c={K.greyD} w={2.5} d="M48 18 V12 C48 8 54 8 54 11" />
        <B c={K.greyD} w={3} d="M24 30 L48 18 L72 30" />
        <P f={K.navy} d="M30 26 L48 22 L66 26 L80 36 L76 84 H20 L16 36 Z" />
        <P f={K.white} d="M38 24 H58 L48 48 Z" />
        <P f={K.red} d="M45 28 H51 L52 32 L50 52 L48 55 L46 52 L44 32 Z" />
        <P f={K.blue} d="M38 24 L48 48 L42 66 L32 34 Z M58 24 L48 48 L54 66 L64 34 Z" />
        <R f={K.blue} x="47" y="60" w="2" h="24" o={0.6} />
        <P f={K.mustard} d="M58 46 H68 V52 C68 56 63 58 63 58 C63 58 58 56 58 52 Z" />
        <C f={K.mustard} x={44} y={66} r={1.8} />
        <C f={K.mustard} x={44} y={74} r={1.8} />
      </g>
    </>
  ),
  'school-bag': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bob">
        <B c={K.redD} w={4} d="M40 26 C40 14 56 14 56 26" />
        <R f={K.red} x="22" y="24" w="52" h="62" r="12" />
        <P f={K.redD} d="M22 36 C22 28 28 24 34 24 H62 C68 24 74 28 74 36 V48 H22 Z" />
        <R f={K.mustard} x="44" y="44" w="8" h="9" r="2" />
        <R f={K.coral} x="30" y="58" w="36" h="22" r="5" />
        <R f={K.white} x="36" y="62" w="24" h="4" r="2" o={0.7} />
        <R f={K.mustard} x="32" y="48" w="4" h="14" r="2" />
        <R f={K.mustard} x="60" y="48" w="4" h="14" r="2" />
      </g>
    </>
  ),
  blackboard: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="96" o={0.6} />
      <R f={K.brown} x="6" y="14" w="84" h="60" r="3" />
      <R f={K.green} x="11" y="19" w="74" h="50" />
      <R f={K.greenD} x="11" y="19" w="74" h="50" o={0.55} />
      <g className="a-draw">
        <B c={K.white} w={2.5} d="M20 52 C24 34 30 34 32 48 C34 60 40 60 44 44 C46 36 50 34 54 40" />
      </g>
      <R f={K.white} x="60" y="31" w="3" h="12" r="1" o={0.9} />
      <R f={K.white} x="66" y="36" w="12" h="3" r="1" o={0.9} />
      <R f={K.white} x="70.5" y="31.5" w="3" h="12" r="1" o={0.9} />
      <R f={K.white} x="60" y="52" w="16" h="3" r="1" o={0.9} />
      <R f={K.brownD} x="6" y="74" w="84" h="6" r="2" />
      <R f={K.white} x="18" y="71" w="12" h="4" r="2" />
      <R f={K.mustard} x="34" y="71" w="9" h="4" r="2" />
      <R f={K.navy} x="64" y="69" w="16" h="6" r="1.5" />
      <R f={K.grey} x="64" y="73" w="16" h="2" />
    </>
  ),
  'school-bus': (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-bob">
        <R f={K.mustard} x="18" y="14" w="60" h="66" r="8" />
        <R f={K.mustardD} x="18" y="58" w="60" h="22" r="6" />
        <R f={K.navy} x="16" y="20" w="64" h="4" r="2" />
        <R f={K.skyL} x="24" y="28" w="48" h="26" r="3" />
        <R f={K.white} x="28" y="31" w="12" h="4" r="2" o={0.7} />
        <R f={K.navy} x="47" y="28" w="2" h="26" o={0.4} />
        <C f={K.white} x={29} y={66} r={5} />
        <C f={K.white} x={67} y={66} r={5} />
        <R f={K.navy} x="38" y="62" w="20" h="10" r="2" />
        <L d="M41 65 H55 M41 69 H55" c={K.grey} w={1.4} />
        <R f={K.navy} x="16" y="74" w="64" h="6" r="2" />
        <R f={K.navy} x="22" y="80" w="10" h="8" r="2" />
        <R f={K.navy} x="64" y="80" w="10" h="8" r="2" />
        <R f={K.red} x="26" y="10" w="8" h="4" r="1.5" />
        <R f={K.red} x="62" y="10" w="8" h="4" r="1.5" />
        <B c={K.greyD} w={2} d="M80 40 H86" />
        <P f={K.red} d="M86 32 H92 L95 35 V41 L92 44 H86 L83 41 V35 Z" />
        <R f={K.white} x="85.5" y="37" w="7" h="2" r="1" />
      </g>
    </>
  ),
  maths: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.sky} x="14" y="12" w="32" h="32" r="5" />
      <R f={K.white} x="27" y="18" w="6" h="20" r="2" />
      <R f={K.white} x="20" y="25" w="20" h="6" r="2" />
      <R f={K.coral} x="50" y="12" w="32" h="32" r="5" />
      <R f={K.white} x="56" y="25" w="20" h="6" r="2" />
      <R f={K.green} x="14" y="48" w="32" h="32" r="5" />
      <g transform="rotate(45 30 64)">
        <R f={K.white} x="27" y="54" w="6" h="20" r="2" />
        <R f={K.white} x="20" y="61" w="20" h="6" r="2" />
      </g>
      <g className="a-pulse">
        <R f={K.mustard} x="50" y="48" w="32" h="32" r="5" />
        <R f={K.white} x="56" y="61" w="20" h="6" r="2" />
        <C f={K.white} x={66} y={55} r={3} />
        <C f={K.white} x={66} y={73} r={3} />
      </g>
    </>
  ),
  science: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.skyL} d="M20 16 H34 V38 L48 74 C50 80 46 86 40 86 H14 C8 86 4 80 6 74 L20 38 Z" />
      <P f={K.green} d="M11 58 H43 L48 74 C50 80 46 86 40 86 H14 C8 86 4 80 6 74 Z" />
      <P f={K.greenD} d="M36 58 H43 L48 74 C50 80 46 86 40 86 H36 Z" o={0.4} />
      <R f={K.greyD} x="17" y="12" w="20" h="5" r="2" />
      <g className="a-float">
        <C f={K.green} x={24} y={46} r={3} />
        <C f={K.green} x={30} y={36} r={2.2} />
        <C f={K.green} x={26} y={26} r={1.6} />
      </g>
      <C f={K.white} x={18} y={72} r={3} o={0.7} />
      <C f={K.white} x={30} y={78} r={2} o={0.7} />
      <R f={K.navy} x="56" y="80" w="34" h="6" r="2" />
      <P f={K.navy} d="M78 80 C78 66 82 56 76 46 L80 44 C88 56 84 68 84 80 Z" />
      <R f={K.greyD} x="58" y="62" w="22" h="4" r="1" />
      <g transform="rotate(-30 70 40)">
        <R f={K.blue} x="64" y="20" w="12" h="30" r="3" />
        <R f={K.navy} x="66" y="50" w="8" h="6" r="1" />
        <R f={K.navy} x="62" y="16" w="16" h="6" r="2" />
      </g>
    </>
  ),
  history: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.mustard} d="M2 80 L28 22 L54 80 Z" />
      <P f={K.mustardD} d="M28 22 L54 80 H36 Z" o={0.6} />
      <R f={K.cream} x="60" y="22" w="22" h="58" />
      <L d="M65 26 V78 M71 26 V78 M77 26 V78" c={K.grey} w={1.6} />
      <R f={K.grey} x="54" y="14" w="34" h="8" r="2" />
      <R f={K.cream} x="56" y="10" w="30" h="5" r="2" />
      <R f={K.grey} x="54" y="78" w="34" h="8" r="2" />
      <g className="a-bob">
        <R f={K.cream} x="16" y="50" w="34" h="30" />
        <R f={K.tan} x="16" y="50" w="34" h="4" o={0.6} />
        <L d="M21 60 H45 M21 66 H45 M21 72 H38" c={K.brown} w={1.4} o={0.7} />
        <R f={K.tan} x="12" y="44" w="42" h="8" r="4" />
        <R f={K.tan} x="12" y="78" w="42" h="8" r="4" />
        <R f={K.brown} x="8" y="45.5" w="4" h="5" r="1.5" />
        <R f={K.brown} x="54" y="45.5" w="4" h="5" r="1.5" />
        <R f={K.brown} x="8" y="79.5" w="4" h="5" r="1.5" />
        <R f={K.brown} x="54" y="79.5" w="4" h="5" r="1.5" />
      </g>
    </>
  ),
  art: (
    <>
      <Shadow y={86} rx={36} />
      <P f={K.tan} d="M46 22 C70 22 86 36 86 52 C86 64 76 66 68 64 C60 62 56 68 60 76 C62 82 56 86 46 86 C24 86 10 72 10 54 C10 34 26 22 46 22 Z" />
      <P f={K.brown} d="M46 86 C24 86 10 72 10 54 C14 70 28 80 46 80 C54 80 58 78 60 76 C62 82 56 86 46 86 Z" o={0.4} />
      <E f={K.cream} x={70} y={54} rx={5} ry={4} />
      <C f={K.red} x={28} y={44} r={6} />
      <C f={K.mustard} x={44} y={34} r={6} />
      <C f={K.blue} x={62} y={38} r={6} />
      <C f={K.green} x={26} y={64} r={6} />
      <C f={K.purple} x={42} y={72} r={5} />
      <g className="a-dab">
        <B c={K.brown} w={4} d="M84 8 L54 48" />
        <R f={K.grey} x="51" y="46" w="6" h="5" transform="rotate(37 54 48)" />
        <P f={K.coral} d="M52 50 C48 54 46 58 46 60 C49 59 53 57 56 53 Z" />
      </g>
    </>
  ),
  pe: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.orange} d="M60 86 L70 44 H78 L88 86 Z" />
      <P f={K.white} d="M66.5 60 H81.5 L83 66 H65 Z M63 74 H85 L86.5 80 H61.5 Z" />
      <R f={K.orangeD} x="56" y="84" w="36" h="4" r="1" />
      <B c={K.blue} w={1.8} d="M16 12 C14 28 24 34 34 30" />
      <R f={K.grey} x="30" y="24" w="18" h="10" r="5" />
      <R f={K.greyD} x="44" y="24" w="8" h="5" r="1" />
      <C f={K.greyD} x={36} y={29} r={2.5} />
      <g className="a-bounce">
        <C f={K.white} x={32} y={66} r={18} />
        <P f={K.navy} d="M32 59 L38.5 63.5 L36 71 H28 L25.5 63.5 Z" />
        <P f={K.navy} d="M17 60 C18 56 21 52 24 50 L26 55 L22 60 Z M47 60 C46 56 43 52 40 50 L38 55 L42 60 Z M24 81 L27 75 H37 L40 81 C36 84 28 84 24 81 Z" />
        <P f={K.grey} d="M32 84 A18 18 0 0 0 50 66 C48 76 41 81 32 81 Z" o={0.5} />
      </g>
    </>
  ),
};

export const badges = {
  pupil: (
    <>
      <g transform="rotate(45 48 48)">
        <R f={K.mustard} x="38" y="22" w="20" h="44" />
        <R f={K.mustardD} x="50" y="22" w="8" h="44" />
        <R f={K.grey} x="38" y="14" w="20" h="9" />
        <R f={K.pink} x="38" y="6" w="20" h="9" r="3" />
        <P f={K.tan} d="M38 66 H58 L48 84 Z" />
        <P f={K.navy} d="M44.5 78 H51.5 L48 84 Z" />
      </g>
    </>
  ),
  classmate: (
    <>
      <g transform="rotate(-18 36 52)">
        <R f={K.skin} x="24" y="44" w="24" h="26" r="8" />
        <R f={K.skin} x="24" y="26" w="5.5" h="24" r="2.75" />
        <R f={K.skin} x="30" y="22" w="5.5" h="26" r="2.75" />
        <R f={K.skin} x="36" y="24" w="5.5" h="24" r="2.75" />
        <R f={K.skin} x="42" y="30" w="5.5" h="20" r="2.75" />
        <R f={K.sky} x="26" y="68" w="20" h="14" r="2" />
      </g>
      <g transform="rotate(18 60 52)">
        <R f={K.skinD} x="48" y="44" w="24" h="26" r="8" />
        <R f={K.skinD} x="48.5" y="30" w="5.5" h="20" r="2.75" />
        <R f={K.skinD} x="54.5" y="24" w="5.5" h="24" r="2.75" />
        <R f={K.skinD} x="60.5" y="22" w="5.5" h="26" r="2.75" />
        <R f={K.skinD} x="66.5" y="26" w="5.5" h="24" r="2.75" />
        <R f={K.coral} x="50" y="68" w="20" h="14" r="2" />
      </g>
      <B c={K.mustard} w={3} d="M48 8 V16 M34 12 L38 18 M62 12 L58 18" />
    </>
  ),
  'head-teacher': (
    <>
      <R f={K.brown} x="42" y="12" w="12" h="26" r="5" />
      <R f={K.brownD} x="48" y="12" w="6" h="26" r="3" o={0.5} />
      <R f={K.mustardD} x="40" y="36" w="16" h="6" r="2" />
      <P f={K.mustard} d="M48 40 C34 40 30 50 30 62 C30 68 24 70 22 74 H74 C72 70 66 68 66 62 C66 50 62 40 48 40 Z" />
      <P f={K.mustardD} d="M48 40 C62 40 66 50 66 62 C66 68 72 70 74 74 H60 C58 70 56 66 56 60 C56 48 54 42 48 40 Z" o={0.6} />
      <C f={K.white} x={39} y={54} r={3} o={0.5} />
      <C f={K.greyD} x={48} y={80} r={5} />
    </>
  ),
};
