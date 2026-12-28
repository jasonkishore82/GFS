import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// Places of work. Buildings keep the scale of factory, hospital and bank (ground at 86,
// about 72 wide); the indoor ones are small rooms with one clear main object.
export default {
  office: (
    <>
      <R f={K.skyL} x="6" y="10" w="84" h="62" r="2" />
      <R f={K.grey} x="6" y="72" w="84" h="16" />
      <R f={K.white} x="56" y="16" w="26" h="22" r="1" />
      <R f={K.sky} x="59" y="19" w="20" h="16" />
      <R f={K.white} x="68" y="19" w="2" h="16" />
      <C f={K.white} x={22} y={22} r={7} />
      <g className="a-tick">
        <R f={K.navy} x="21.2" y="16.5" w="1.6" h="5.5" r="0.8" />
      </g>
      <R f={K.navy} x="21" y="21" w="5" h="1.6" r="0.8" />
      <R f={K.brown} x="14" y="56" w="58" h="5" r="1" />
      <R f={K.brownD} x="18" y="61" w="4" h="22" />
      <R f={K.brown} x="50" y="61" w="20" h="22" r="1" />
      <R f={K.mustard} x="58" y="66" w="5" h="2" r="1" />
      <R f={K.mustard} x="58" y="75" w="5" h="2" r="1" />
      <R f={K.navy} x="24" y="34" w="30" h="20" r="2" />
      <R f={K.white} x="27" y="37" w="24" h="14" r="1" />
      <g className="a-pulse">
        <R f={K.green} x="30" y="45" w="4" h="4" />
        <R f={K.mustard} x="36" y="42" w="4" h="7" />
        <R f={K.coral} x="42" y="39" w="4" h="10" />
      </g>
      <R f={K.navy} x="37" y="54" w="4" h="3" />
      <R f={K.greyD} x="30" y="55" w="18" h="2" r="1" />
      <R f={K.orange} x="76" y="64" w="10" h="12" r="2" />
      <P f={K.green} d="M81 64 C74 58 74 50 78 46 C80 52 81 58 81 64 Z" />
      <P f={K.greenD} d="M81 64 C88 58 88 50 84 46 C82 52 81 58 81 64 Z" />
    </>
  ),

  farm: (
    <>
      <R f={K.lime} x="0" y="68" w="96" h="20" />
      <Shadow y={88} rx={44} />
      <R f={K.grey} x="70" y="30" w="16" h="52" />
      <P f={K.greyD} d="M70 30 C70 20 86 20 86 30 Z" />
      <R f={K.greyD} x="70" y="44" w="16" h="2" />
      <R f={K.greyD} x="70" y="60" w="16" h="2" />
      <R f={K.red} x="14" y="42" w="54" h="40" />
      <P f={K.redD} d="M10 44 L24 24 H58 L72 44 Z" />
      <R f={K.white} x="34" y="30" w="14" h="8" r="1" />
      <R f={K.redD} x="40" y="30" w="2" h="8" />
      <R f={K.white} x="28" y="56" w="26" h="26" />
      <R f={K.redD} x="31" y="59" w="20" h="20" />
      <B c={K.white} w={3} d="M32 60 L50 78 M50 60 L32 78" />
      <R f={K.brown} x="4" y="72" w="3" h="14" />
      <R f={K.brown} x="88" y="72" w="3" h="14" />
      <R f={K.tan} x="0" y="75" w="12" h="3" />
      <R f={K.tan} x="84" y="75" w="12" h="3" />
      <g className="a-flag">
        <R f={K.navy} x="41" y="14" w="1.6" h="10" />
        <P f={K.mustard} d="M42.6 14 H52 L49 17 L52 20 H42.6 Z" />
      </g>
    </>
  ),

  laboratory: (
    <>
      <R f={K.skyL} x="6" y="8" w="84" h="56" r="2" />
      <R f={K.white} x="12" y="16" w="34" h="3" r="1" />
      <R f={K.sage} x="16" y="9" w="5" h="7" r="1" />
      <R f={K.lilac} x="26" y="10" w="5" h="6" r="1" />
      <R f={K.coral} x="36" y="9" w="5" h="7" r="1" />
      <R f={K.white} x="4" y="62" w="88" h="6" r="1" />
      <R f={K.grey} x="8" y="68" w="80" h="18" />
      <R f={K.greyD} x="46" y="68" w="2" h="18" />
      <R f={K.white} x="24" y="72" w="12" h="2" r="1" />
      <R f={K.white} x="60" y="72" w="12" h="2" r="1" />
      <Shadow y={88} rx={44} />
      <R f={K.white} x="34" y="28" w="10" h="12" />
      <P f={K.white} d="M34 38 H44 L56 60 C57 62 56 62 54 62 H24 C22 62 21 62 22 60 Z" />
      <P f={K.green} d="M28 50 H50 L55 60 C56 61 55 62 54 62 H24 C23 62 22 61 23 60 Z" />
      <R f={K.sage} x="28" y="50" w="22" h="3" />
      <R f={K.greyD} x="32" y="26" w="14" h="3" r="1" />
      <g className="a-float">
        <C f={K.sage} x={40} y={22} r={3} />
        <C f={K.sage} x={46} y={14} r={2} />
      </g>
      <R f={K.navy} x="62" y="54" w="22" h="8" r="1" />
      {[[65, K.coral, 40], [71, K.mustard, 44], [77, K.sky, 38]].map(([x, f, y]) => (
        <g key={x}>
          <R f={K.white} x={x} y={y} w="5" h={60 - y} r="2.5" />
          <R f={f} x={x} y={y + 8} w="5" h={52 - y} r="2.5" />
        </g>
      ))}
      <R f={K.navy} x="62" y="50" w="22" h="4" />
    </>
  ),

  'building-site': (
    <>
      <Shadow y={88} rx={44} />
      <R f={K.mustardD} x="16" y="16" w="6" h="70" />
      {[22, 34, 46, 58, 70].map((y) => (
        <B key={y} c={K.mustard} w={1.5} d={`M17 ${y} L21 ${y + 6}`} />
      ))}
      <R f={K.mustard} x="6" y="10" w="80" h="6" />
      <R f={K.navy} x="6" y="16" w="10" h="6" />
      <R f={K.mustardD} x="14" y="4" w="10" h="6" />
      <g className="a-swing">
        <R f={K.navy} x="69" y="16" w="1.5" h="16" />
        <R f={K.greyD} x="62" y="32" w="16" h="6" r="1" />
      </g>
      <R f={K.redD} x="34" y="52" w="44" h="34" />
      {[56, 64, 72, 80].map((y, i) => (
        <g key={y}>
          <L c={K.coral} w={1} d={`M34 ${y} H78`} />
          {[0, 1, 2].map((j) => (
            <L key={j} c={K.coral} w={1} d={`M${42 + j * 14 + (i % 2) * 7} ${y - 4} V${y}`} />
          ))}
        </g>
      ))}
      <B c={K.blue} w={2.5} d="M30 86 V42 M82 86 V42 M30 44 H82 M30 64 H82" />
      <P f={K.orange} d="M8 86 L13 68 H17 L22 86 Z" />
      <R f={K.white} x="11" y="75" w="8" h="3" />
      <R f={K.orangeD} x="6" y="84" w="18" h="3" r="1" />
    </>
  ),

  warehouse: (
    <>
      <Shadow y={86} rx={42} />
      <P f={K.greyD} d="M6 40 L48 20 L90 40 Z" />
      <R f={K.grey} x="10" y="38" w="76" h="46" />
      {[16, 22, 28, 68, 74, 80].map((x) => (
        <R key={x} f={K.greyD} x={x} y="40" w="1.4" h="44" o={0.5} />
      ))}
      <R f={K.navy} x="32" y="44" w="32" h="40" />
      <R f={K.greyD} x="32" y="44" w="32" h="10" />
      <L c={K.grey} w={1} d="M32 47 H64 M32 50.5 H64" />
      <R f={K.brownD} x="34" y="68" w="28" h="2" />
      <R f={K.tan} x="36" y="58" w="10" h="10" />
      <R f={K.tan} x="48" y="60" w="10" h="8" />
      <R f={K.brown} x="40" y="58" w="2" h="4" />
      <R f={K.tan} x="36" y="72" w="12" h="12" />
      <R f={K.tan} x="50" y="74" w="10" h="10" />
      <R f={K.brown} x="41" y="72" w="2" h="4" />
      <g className="a-bob">
        <R f={K.tan} x="66" y="62" w="14" h="12" />
        <R f={K.brown} x="72" y="62" w="2" h="5" />
        <R f={K.brownD} x="64" y="74" w="18" h="2" />
      </g>
      <R f={K.mustard} x="16" y="50" w="10" h="4" />
    </>
  ),

  'fire-station': (
    <>
      <Shadow y={86} rx={40} />
      <R f={K.red} x="10" y="30" w="76" h="54" r="2" />
      <R f={K.redD} x="6" y="24" w="84" h="10" r="2" />
      <R f={K.redD} x="38" y="4" w="20" h="4" r="1" />
      <R f={K.redD} x="39" y="6" w="3" h="18" />
      <R f={K.redD} x="54" y="6" w="3" h="18" />
      <g className="a-swing">
        <R f={K.mustardD} x="47" y="8" w="2" h="3" />
        <P f={K.mustard} d="M42 21 C42 13 54 13 54 21 L56 23 H40 Z" />
        <C f={K.mustardD} x={48} y={24.5} r={2} />
      </g>
      <P f={K.navy} d="M16 84 V52 C16 42 44 42 44 52 V84 Z" />
      <P f={K.white} d="M52 84 V52 C52 42 80 42 80 52 V84 Z" />
      {[56, 62, 68, 74].map((y) => (
        <R key={y} f={K.grey} x="52" y={y} w="28" h="1.5" />
      ))}
      <R f={K.grey} x="20" y="52" w="20" h="3" />
      <R f={K.sky} x="27" y="49" w="6" h="3" r="1.5" />
      <R f={K.red} x="17" y="55" w="26" h="25" r="2" />
      <R f={K.skyL} x="20" y="58" w="20" h="9" r="1" />
      <R f={K.navy} x="25" y="70" w="10" h="6" r="1" />
      <L c={K.greyD} w={1} d="M25 72 H35 M25 74 H35" />
      <C f={K.white} x={21} y={73} r={2.2} />
      <C f={K.white} x={39} y={73} r={2.2} />
      <R f={K.grey} x="16" y="78" w="28" h="3" r="1" />
      <R f={K.navy} x="18" y="81" w="5" h="3" />
      <R f={K.navy} x="37" y="81" w="5" h="3" />
    </>
  ),

  court: (
    <>
      <Shadow y={86} rx={40} />
      <P f={K.tan} d="M10 42 L48 22 L86 42 Z" />
      <R f={K.cream} x="12" y="42" w="72" h="6" />
      <R f={K.white} x="14" y="48" w="68" h="28" />
      {[18, 30, 60, 72].map((x) => (
        <R key={x} f={K.cream} x={x} y="50" w="6" h="26" r="1" />
      ))}
      <R f={K.brownD} x="40" y="56" w="16" h="20" r="1" />
      <R f={K.tan} x="10" y="76" w="76" h="5" />
      <R f={K.tan} x="6" y="81" w="84" h="5" r="1" />
      <R f={K.mustardD} x="46.5" y="10" w="3" h="26" />
      <R f={K.mustardD} x="40" y="34" w="16" h="4" r="1" />
      <C f={K.mustardD} x={48} y={9} r={2.5} />
      <g className="a-rock">
        <R f={K.mustard} x="28" y="12" w="40" h="3" r="1.5" />
        <L c={K.mustardD} w={1} d="M30 14 L25 26 M30 14 L35 26 M66 14 L61 26 M66 14 L71 26" />
        <P f={K.mustard} d="M22 26 H38 C38 31 22 31 22 26 Z" />
        <P f={K.mustard} d="M58 26 H74 C74 31 58 31 58 26 Z" />
      </g>
    </>
  ),

  garage: (
    <>
      <R f={K.grey} x="4" y="14" w="88" h="72" />
      <P f={K.greyD} d="M0 18 L48 4 L96 18 V22 H0 Z" />
      <R f={K.cream} x="10" y="26" w="76" h="60" />
      <R f={K.greyD} x="10" y="80" w="76" h="6" />
      <Shadow y={88} rx={44} />
      <R f={K.navy} x="16" y="40" w="5" h="42" />
      <R f={K.navy} x="75" y="40" w="5" h="42" />
      <g className="a-bob">
        <R f={K.mustardD} x="14" y="58" w="68" h="4" />
        <P f={K.blue} d="M22 52 C22 46 24 44 30 44 L36 36 H58 L66 44 C72 44 76 46 76 52 V56 H22 Z" />
        <P f={K.skyL} d="M38 38.5 H47 V44 H33.5 Z" />
        <P f={K.skyL} d="M49 38.5 H57 L62 44 H49 Z" />
        <R f={K.mustard} x="72" y="47" w="4" h="3" r="1" />
        <C f={K.navy} x={34} y={56} r={5} />
        <C f={K.grey} x={34} y={56} r={2} />
        <C f={K.navy} x={64} y={56} r={5} />
        <C f={K.grey} x={64} y={56} r={2} />
      </g>
      <B c={K.greyD} w={4} d="M28 74 L46 68" />
      <P f={K.greyD} d="M46 63 C52 63 54 69 50 72 L48 70 L50 68 L47 66 L45 68 L43 66 C43 64 44 63 46 63 Z" />
      <C f={K.greyD} x={28} y={74} r={3.5} />
      <C f={K.cream} x={28} y={74} r={1.5} />
      <E f={K.navy} x={64} y={78} rx={8} ry={3} />
      <E f={K.navy} x={64} y={74} rx={8} ry={3} />
      <E f={K.greyD} x={64} y={74} rx={3.5} ry={1.3} />
    </>
  ),

  studio: (
    <>
      <R f={K.purple} x="6" y="8" w="84" h="80" r="2" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <R key={`${r}${c}`} f={K.navy} x={10 + c * 13.5} y={24 + r * 13} w="10" h="10" r="1" o={(r + c) % 2 ? 0.25 : 0.45} />
        )),
      )}
      <R f={K.navy} x="30" y="11" w="36" h="10" r="3" />
      <g className="a-pulse">
        <R f={K.red} x="33" y="13" w="30" h="6" r="2" />
        <C f={K.white} x={38} y={16} r={1.5} />
      </g>
      <Shadow y={88} rx={22} />
      <R f={K.greyD} x="46" y="58" w="4" h="26" />
      <P f={K.navy} d="M34 86 L48 80 L62 86 Z" />
      <B c={K.grey} w={2.5} d="M38 40 V50 C38 58 58 58 58 50 V40" />
      <R f={K.greyD} x="46" y="54" w="4" h="6" />
      <R f={K.grey} x="40" y="24" w="16" h="30" r="8" />
      {[30, 34, 38, 42, 46].map((y) => (
        <L key={y} c={K.greyD} w={1.2} d={`M42 ${y} H54`} />
      ))}
      <R f={K.greyD} x="40" y="38" w="16" h="3" />
    </>
  ),

  'hair-salon': (
    <>
      <R f={K.pink} x="6" y="8" w="84" h="64" r="2" />
      <R f={K.white} x="6" y="72" w="84" h="16" />
      {[14, 30, 46, 62, 78].map((x) => (
        <R key={x} f={K.rose} x={x} y="72" w="8" h="16" o={0.5} />
      ))}
      <E f={K.mustard} x={44} y={32} rx={20} ry={23} />
      <E f={K.skyL} x={44} y={32} rx={16} ry={19} />
      <P f={K.white} d="M34 22 L40 16 L42 18 L36 24 Z" o={0.8} />
      <Shadow y={88} rx={22} />
      <R f={K.greyD} x="42" y="74" w="5" h="10" />
      <E f={K.grey} x={44.5} y={85} rx={12} ry={3} />
      <R f={K.redD} x="39" y="36" w="11" h="7" r="3" />
      <R f={K.greyD} x="43" y="42" w="3" h="4" />
      <R f={K.coral} x="33" y="45" w="23" h="20" r="5" />
      <R f={K.red} x="29" y="62" w="31" h="9" r="4" />
      <R f={K.navy} x="26" y="58" w="8" h="4" r="2" />
      <R f={K.navy} x="55" y="58" w="8" h="4" r="2" />
      <R f={K.greyD} x="28" y="61" w="3" h="7" />
      <R f={K.greyD} x="58" y="61" w="3" h="7" />
      <g className="a-swish">
        <B c={K.greyD} w={2.5} d="M70 24 L84 46 M84 24 L70 46" />
        <C f={K.navy} x={70} y={50} r={4} />
        <C f={K.pink} x={70} y={50} r={1.8} />
        <C f={K.navy} x={84} y={50} r={4} />
        <C f={K.pink} x={84} y={50} r={1.8} />
      </g>
      <R f={K.white} x="68" y="62" w="20" h="4" r="1" />
      <R f={K.purple} x="72" y="54" w="5" h="8" r="1.5" />
      <R f={K.mustard} x="80" y="56" w="4" h="6" r="1.5" />
    </>
  ),

  port: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="62" />
      <R f={K.blue} x="0" y="62" w="96" h="34" />
      <R f={K.greyD} x="66" y="54" w="30" h="12" />
      <B c={K.red} w={3.5} d="M72 54 V12 M88 54 V12 M72 30 H88" />
      <R f={K.red} x="34" y="8" w="62" h="5" />
      <R f={K.redD} x="84" y="4" w="10" h="6" />
      <g className="a-swing">
        <R f={K.navy} x="47.5" y="13" w="1.2" h="9" />
        <R f={K.mustard} x="40" y="22" w="16" h="7" />
      </g>
      <g className="a-bob">
        <R f={K.orange} x="10" y="40" w="12" h="8" />
        <R f={K.green} x="22" y="40" w="12" h="8" />
        <R f={K.sky} x="34" y="40" w="12" h="8" />
        <R f={K.coral} x="16" y="32" w="12" h="8" />
        <R f={K.mustard} x="28" y="32" w="12" h="8" />
        <R f={K.white} x="50" y="30" w="10" h="18" r="1" />
        <R f={K.sky} x="52" y="33" w="6" h="3" />
        <P f={K.navy} d="M4 48 H66 L60 64 H10 Z" />
        <R f={K.red} x="8" y="58" w="54" h="3" />
      </g>
      <L c={K.white} w={1.4} o={0.6} d="M8 72 H22 M40 78 H58 M70 72 H86 M18 86 H34" />
    </>
  ),
};

export const badges = {};
