import { K, P, C, E, R, L, B, Eye, Shadow } from './kit.jsx';

// More places, transport, hobbies, school, home and nature words.
const wheel = (x, y, r = 8) => (
  <>
    <C f={K.navy} x={x} y={y} r={r} />
    <C f={K.grey} x={x} y={y} r={r * 0.4} />
  </>
);
const sky = (f = K.skyL) => <R f={f} x="0" y="0" w="96" h="96" r="0" o={0.6} />;

export default {
  market: (
    <>
      <Shadow y={88} rx={40} />
      <B c={K.brownD} w={4} d="M14 40 V86 M82 40 V86" />
      <g className="a-sway">
        <P f={K.red} d="M8 24 H88 L84 40 H12 Z" />
        {[16, 32, 48, 64].map((x) => (
          <P key={x} f={K.white} d={`M${x} 24 H${x + 8} L${x + 7} 40 H${x + 1} Z`} />
        ))}
      </g>
      <R f={K.tan} x="10" y="60" w="76" h="10" r="2" />
      {[[22, 56, K.orange], [34, 56, K.red], [46, 56, K.mustard], [60, 56, K.green], [72, 56, K.purple]].map(([x, y, f]) => (
        <C key={x} f={f} x={x} y={y} r={6} />
      ))}
      <R f={K.brown} x="14" y="70" w="68" h="16" r="2" o={0.6} />
    </>
  ),
  temple: (
    <>
      <Shadow y={88} rx={40} />
      <g transform="translate(0 8)">
      <R f={K.cream} x="14" y="60" w="68" h="26" r="1" />
      <P f={K.orange} d="M26 60 L34 30 H62 L70 60 Z" />
      <P f={K.orangeD} d="M36 30 L42 10 H54 L60 30 Z" />
      <C f={K.mustard} x={48} y={8} r={4} />
      <g className="a-flag">
        <B c={K.navy} w={1.5} d="M48 4 V-6" />
        <P f={K.orange} d="M48 -6 L60 -2 L48 2 Z" />
      </g>
      <R f={K.cream} x="8" y="84" w="80" h="4" />
      <P f={K.brownD} d="M42 86 V72 C42 66 54 66 54 72 V86 Z" />
      <R f={K.white} x="20" y="66" w="8" h="10" r="1" />
      <R f={K.white} x="68" y="66" w="8" h="10" r="1" />
      </g>
    </>
  ),
  mosque: (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.white} x="20" y="52" w="56" h="34" r="1" />
      <P f={K.green} d="M24 52 C24 30 72 30 72 52 Z" />
      <B c={K.mustard} w={2} d="M48 32 V22" />
      <C f={K.mustard} x={48} y={20} r={3} />
      {[10, 80].map((x) => (
        <g key={x}>
          <R f={K.white} x={x} y="30" w="8" h="56" />
          <P f={K.green} d={`M${x} 30 L${x + 4} 18 L${x + 8} 30 Z`} />
        </g>
      ))}
      <P f={K.navy} d="M42 86 V70 C42 62 54 62 54 70 V86 Z" />
      <g className="a-twinkle">
        <P f={K.mustard} d="M84 8 C78 10 78 18 84 20 C80 22 74 18 74 14 C74 8 80 6 84 8 Z" />
      </g>
    </>
  ),
  university: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.blue} d="M8 34 L48 14 L88 34 Z" />
      <R f={K.cream} x="12" y="34" w="72" h="6" />
      {[18, 32, 58, 72].map((x) => (
        <R key={x} f={K.white} x={x} y="40" w="7" h="38" />
      ))}
      <R f={K.cream} x="8" y="78" w="80" h="8" />
      <g className="a-bob">
        <P f={K.navy} d="M34 56 L48 50 L62 56 L48 62 Z" />
        <R f={K.navy} x="42" y="58" w="12" h="6" r="1" />
        <B c={K.mustard} w={1.5} d="M60 56 V66" />
      </g>
    </>
  ),
  zoo: (
    <>
      <Shadow y={88} rx={40} />
      <R f={K.green} x="8" y="30" w="80" h="56" r="3" o={0.3} />
      <C f={K.mustard} x={48} y={56} r={16} />
      <C f={K.mustardD} x={36} y={44} r={5} />
      <C f={K.mustardD} x={60} y={44} r={5} />
      <C f={K.navy} x={42} y={54} r={2} />
      <C f={K.navy} x={54} y={54} r={2} />
      <P f={K.brownD} d="M45 60 H51 L48 64 Z" />
      {[14, 26, 38, 50, 62, 74, 86].map((x) => (
        <R key={x} f={K.greyD} x={x - 2} y="26" w="4" h="62" r="2" />
      ))}
      <R f={K.brown} x="8" y="20" w="80" h="10" r="2" />
    </>
  ),
  stadium: (
    <>
      <Shadow y={84} rx={44} />
      <E f={K.greyD} x={48} y={58} rx={44} ry={24} />
      <E f={K.green} x={48} y={58} rx={32} ry={15} />
      <L c={K.white} w={1.5} d="M48 43 V73 M16 58 H80" />
      <E f="none" x={48} y={58} rx={8} ry={4} />
      <C f={K.white} x={48} y={58} r={2} />
      {[12, 84].map((x) => (
        <g key={x} className="a-pulse">
          <B c={K.navy} w={2} d={`M${x} 48 V14`} />
          <R f={K.mustard} x={x - 6} y="8" w="12" h="8" r="2" />
        </g>
      ))}
    </>
  ),
  gym: (
    <>
      <Shadow y={84} rx={36} />
      <g className="a-bob">
        <B c={K.greyD} w={5} d="M24 52 H72" />
        <R f={K.navy} x="14" y="34" w="10" h="36" r="3" />
        <R f={K.navy} x="72" y="34" w="10" h="36" r="3" />
        <R f={K.blue} x="6" y="40" w="8" h="24" r="3" />
        <R f={K.blue} x="82" y="40" w="8" h="24" r="3" />
      </g>
    </>
  ),
  'bus-stop': (
    <>
      <Shadow y={88} rx={34} />
      <B c={K.greyD} w={4} d="M20 30 V86 M70 30 V86" />
      <R f={K.skyL} x="22" y="30" w="46" h="40" r="1" o={0.8} />
      <R f={K.navy} x="16" y="24" w="58" h="8" r="2" />
      <R f={K.brown} x="28" y="64" w="34" h="5" r="2" />
      <B c={K.greyD} w={3} d="M84 40 V86" />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '84px 40px' }}>
        <C f={K.green} x={84} y={30} r={10} />
        <R f={K.white} x="78" y="26" w="12" h="8" r="2" />
      </g>
    </>
  ),
  bridge: (
    <>
      <P f={K.sky} d="M0 70 H96 V96 H0 Z" />
      <L c={K.white} w={2} d="M10 80 Q16 76 22 80 M60 86 Q66 82 72 86" />
      <R f={K.red} x="18" y="16" w="8" h="66" />
      <R f={K.red} x="70" y="16" w="8" h="66" />
      <B c={K.redD} w={2.5} d="M0 30 C10 50 18 22 22 18 C40 54 56 54 74 18 C78 22 86 50 96 30" />
      {[30, 38, 48, 58, 66].map((x) => (
        <L key={x} c={K.redD} w={1.2} d={`M${x} ${x === 48 ? 44 : 38} V58`} />
      ))}
      <R f={K.navy} x="0" y="56" w="96" h="6" />
      <g className="a-drive">
        <R f={K.mustard} x="4" y="48" w="14" h="8" r="2" />
      </g>
    </>
  ),
  factory: (
    <>
      <Shadow y={88} rx={40} />
      <P f={K.greyD} d="M8 86 V50 L28 38 V50 L48 38 V50 L68 38 V86 Z" />
      <R f={K.red} x="70" y="18" w="12" h="68" />
      <R f={K.white} x="70" y="30" w="12" h="4" />
      <g className="a-smoke">
        <C f={K.grey} x={76} y={12} r={6} />
        <C f={K.grey} x={84} y={4} r={5} o={0.7} />
      </g>
      {[14, 34, 54].map((x) => (
        <R key={x} f={K.mustard} x={x} y="60" w="10" h="10" r="1" />
      ))}
    </>
  ),

  ambulance: (
    <>
      <Shadow y={84} rx={40} />
      <g className="a-drive">
        <R f={K.white} x="8" y="34" w="56" h="40" r="4" />
        <P f={K.white} d="M64 46 H78 L88 60 V74 H64 Z" />
        <P f={K.skyL} d="M68 50 H77 L84 60 H68 Z" />
        <R f={K.red} x="8" y="56" w="80" h="5" />
        <R f={K.red} x="30" y="40" w="12" h="4" />
        <R f={K.red} x="34" y="36" w="4" h="12" />
        <g className="a-pulse">
          <R f={K.blue} x="54" y="28" w="10" h="6" r="2" />
        </g>
        {wheel(24, 76)}
        {wheel(72, 76)}
      </g>
    </>
  ),
  'fire-engine': (
    <>
      <Shadow y={84} rx={42} />
      <g className="a-drive">
        <R f={K.red} x="6" y="42" w="60" h="32" r="3" />
        <P f={K.red} d="M66 36 H80 L90 52 V74 H66 Z" />
        <P f={K.skyL} d="M70 40 H79 L86 52 H70 Z" />
        <B c={K.grey} w={3} d="M10 34 L60 28 M10 38 L60 32" />
        <L c={K.grey} w={1.5} d="M18 33 V37 M28 32 V36 M38 31 V35 M48 30 V34" />
        <R f={K.white} x="10" y="56" w="52" h="4" />
        <g className="a-pulse">
          <R f={K.blue} x="70" y="30" w="10" h="6" r="2" />
        </g>
        {wheel(22, 76)}
        {wheel(76, 76)}
      </g>
    </>
  ),
  scooter: (
    <>
      <Shadow y={84} rx={36} />
      <g className="a-drive">
        <P f={K.sage} d="M24 70 C24 56 40 54 50 54 H66 L72 34 H80 L74 58 C80 62 82 68 82 72 H24 Z" />
        <R f={K.navy} x="34" y="48" w="22" h="6" r="3" />
        <B c={K.greyD} w={3} d="M74 34 H84" />
        <C f={K.mustard} x={80} y={44} r={3} />
        {wheel(30, 76, 9)}
        {wheel(76, 76, 9)}
      </g>
    </>
  ),
  van: (
    <>
      <Shadow y={84} rx={40} />
      <g className="a-drive">
        <P f={K.mustard} d="M8 32 C8 28 10 26 14 26 H64 C72 26 78 32 82 40 L88 52 V72 H8 Z" />
        <P f={K.skyL} d="M64 32 H70 C74 32 78 38 80 44 H64 Z" />
        <R f={K.skyL} x="16" y="32" w="18" h="12" r="2" />
        <R f={K.skyL} x="40" y="32" w="18" h="12" r="2" />
        <R f={K.mustardD} x="8" y="56" w="80" h="4" />
        {wheel(24, 74)}
        {wheel(72, 74)}
      </g>
    </>
  ),
  'auto-rickshaw': (
    <>
      <Shadow y={84} rx={36} />
      <g className="a-drive">
        <P f={K.green} d="M18 30 C18 22 26 18 40 18 H58 C68 18 74 24 76 34 H18 Z" />
        <P f={K.mustard} d="M18 34 H76 L84 58 V70 H14 V44 Z" />
        <R f={K.skyL} x="62" y="36" w="14" h="14" r="2" />
        <R f={K.navy} x="22" y="38" w="34" h="16" r="2" o={0.85} />
        <R f={K.mustardD} x="14" y="58" w="70" h="4" />
        {wheel(24, 74)}
        {wheel(74, 74)}
      </g>
    </>
  ),
  ferry: (
    <>
      <P f={K.sky} d="M0 66 H96 V96 H0 Z" />
      <g className="a-rock">
        <P f={K.white} d="M8 60 H88 L78 76 H18 Z" />
        <R f={K.red} x="14" y="68" w="68" h="4" />
        <R f={K.white} x="22" y="40" w="50" h="20" r="2" />
        <R f={K.white} x="32" y="28" w="30" h="12" r="2" />
        {[28, 40, 52, 64].map((x) => (
          <C key={x} f={K.sky} x={x} y={50} r={3} />
        ))}
        <R f={K.red} x="44" y="18" w="8" h="10" />
      </g>
      <P f={K.blue} d="M0 76 C14 72 22 80 36 76 C50 72 58 80 72 76 C84 72 90 76 96 76 V96 H0 Z" o={0.5} />
    </>
  ),
  tractor: (
    <>
      <Shadow y={86} rx={40} />
      <g className="a-drive">
        <R f={K.green} x="40" y="48" w="44" h="20" r="3" />
        <P f={K.green} d="M16 32 H44 V68 H16 Z" />
        <R f={K.skyL} x="20" y="36" w="20" h="14" r="1" />
        <R f={K.greyD} x="66" y="34" w="4" h="14" />
        <C f={K.navy} x={28} y={70} r={16} />
        <C f={K.mustard} x={28} y={70} r={7} />
        <C f={K.navy} x={74} y={76} r={9} />
        <C f={K.mustard} x={74} y={76} r={4} />
      </g>
    </>
  ),
  submarine: (
    <>
      <R f={K.blue} x="0" y="0" w="96" h="96" o={0.3} />
      <g className="a-float">
        <E f={K.mustard} x={46} y={56} rx={36} ry={16} />
        <R f={K.mustard} x="36" y="30" w="22" h="16" r="4" />
        <B c={K.greyD} w={3} d="M52 30 V18 H62" />
        {[28, 46, 64].map((x) => (
          <C key={x} f={K.sky} x={x} y={56} r={5} />
        ))}
        <P f={K.mustardD} d="M80 56 L92 44 V68 Z" />
      </g>
      <g className="a-float">
        <C f={K.white} x={18} y={30} r={3} o={0.6} />
        <C f={K.white} x={12} y={20} r={2} o={0.6} />
      </g>
    </>
  ),
  'hot-air-balloon': (
    <>
      {sky()}
      <g className="a-float">
        <P f={K.red} d="M48 8 C70 8 80 26 74 44 C70 54 58 62 54 66 H42 C38 62 26 54 22 44 C16 26 26 8 48 8 Z" />
        <P f={K.mustard} d="M48 8 C58 8 62 30 58 50 L54 66 H42 L38 50 C34 30 38 8 48 8 Z" />
        <P f={K.red} d="M48 8 C51 8 53 30 52 50 L50 66 H46 L44 50 C43 30 45 8 48 8 Z" />
        <L c={K.brownD} w={1.2} d="M42 66 L40 76 M54 66 L56 76" />
        <R f={K.brown} x="38" y="74" w="20" h="12" r="2" />
      </g>
    </>
  ),
  skateboard: (
    <>
      <Shadow y={74} rx={40} />
      <g className="a-drive">
        <P f={K.coral} d="M10 54 C10 48 16 48 20 52 H76 C80 48 86 48 86 54 C86 60 80 60 76 58 H20 C16 60 10 60 10 54 Z" />
        <R f={K.greyD} x="22" y="58" w="10" h="4" />
        <R f={K.greyD} x="64" y="58" w="10" h="4" />
        <C f={K.mustard} x={24} y={66} r={5} />
        <C f={K.mustard} x={72} y={66} r={5} />
      </g>
    </>
  ),
  wheel: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-spin" style={{ animationDuration: '4s', transformBox: 'view-box', transformOrigin: '48px 50px' }}>
        <C f={K.navy} x={48} y={50} r={34} />
        <C f={K.grey} x={48} y={50} r={24} />
        {[0, 60, 120].map((a) => (
          <R key={a} f={K.greyD} x="45" y="28" w="6" h="44" r="3" transform={`rotate(${a} 48 50)`} />
        ))}
        <C f={K.navy} x={48} y={50} r={6} />
      </g>
    </>
  ),

  hiking: (
    <>
      <P f={K.green} d="M0 86 L30 30 L52 60 L66 40 L96 86 Z" />
      <P f={K.white} d="M24 42 L30 30 L36 42 L32 46 Z" />
      <g className="a-step">
        <C f={K.skin} x={60} y={54} r={5} />
        <R f={K.orange} x="55" y="60" w="10" h="12" r="3" />
        <R f={K.brown} x="50" y="60" w="7" h="11" r="2" />
        <B c={K.navy} w={3} d="M58 72 L54 82 M62 72 L66 82" />
        <B c={K.brownD} w={1.5} d="M66 64 L70 82" />
      </g>
    </>
  ),
  cricket: (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '30px 20px' }}>
        <R f={K.tan} x="24" y="30" w="14" h="52" r="4" transform="rotate(-20 30 50)" />
        <R f={K.navy} x="26" y="10" w="6" h="22" r="2" transform="rotate(-20 30 50)" />
      </g>
      {[60, 70, 80].map((x) => (
        <R key={x} f={K.cream} x={x} y="46" w="4" h="40" r="1" />
      ))}
      <R f={K.cream} x="60" y="42" w="24" h="3" r="1" />
      <g className="a-bounce">
        <C f={K.red} x={50} y={30} r={6} />
        <L c={K.white} w={1} d="M45 28 Q50 32 55 28" />
      </g>
    </>
  ),
  whiteboard: (
    <>
      <Shadow y={88} rx={30} />
      <B c={K.greyD} w={3} d="M28 70 L20 88 M68 70 L76 88" />
      <R f={K.greyD} x="12" y="14" w="72" h="56" r="3" />
      <R f={K.white} x="16" y="18" w="64" h="48" r="1" />
      <g className="a-draw">
        <B c={K.blue} w={2.5} d="M24 32 L36 42 L46 30 L58 44" />
        <B c={K.red} w={2.5} d="M24 54 H54" />
      </g>
      <R f={K.red} x="62" y="66" w="14" h="4" r="2" />
    </>
  ),
  sharpener: (
    <>
      <Shadow y={84} rx={30} />
      <R f={K.blue} x="40" y="38" w="34" h="40" r="4" />
      <R f={K.sky} x="40" y="38" w="34" h="10" r="4" />
      <C f={K.navy} x={57} y={58} r={6} />
      <g className="a-poke">
        <R f={K.mustard} x="6" y="52" w="40" h="12" r="1" />
        <P f={K.tan} d="M46 52 L56 58 L46 64 Z" />
        <P f={K.navy} d="M53 56 L56 58 L53 60 Z" />
        <R f={K.pink} x="2" y="52" w="6" h="12" r="2" />
      </g>
      <P f={K.mustardD} d="M60 82 C64 78 68 82 66 86 Z M48 84 C52 80 56 84 52 88 Z" />
    </>
  ),
  wardrobe: (
    <>
      <Shadow y={90} rx={34} />
      <R f={K.brown} x="18" y="8" w="60" h="78" r="3" />
      <R f={K.brownD} x="18" y="80" w="60" h="6" />
      <R f={K.tan} x="22" y="12" w="25" h="66" r="1" />
      <g className="a-open" style={{ transformBox: 'view-box', transformOrigin: '74px 45px' }}>
        <R f={K.tan} x="49" y="12" w="25" h="66" r="1" />
        <C f={K.mustard} x={53} y={46} r={2} />
      </g>
      <C f={K.mustard} x={43} y={46} r={2} />
    </>
  ),
  curtain: (
    <>
      <R f={K.skyL} x="18" y="12" w="60" h="70" />
      <C f={K.mustard} x={60} y={30} r={8} />
      <R f={K.brownD} x="10" y="8" w="76" h="5" r="2" />
      <g className="a-sway">
        <P f={K.red} d="M12 12 H34 C30 40 34 60 40 86 H12 Z" />
        <L c={K.redD} w={1.5} d="M18 14 V84 M26 14 C24 40 28 62 32 84" />
      </g>
      <g className="a-sway">
        <P f={K.red} d="M84 12 H62 C66 40 62 60 56 86 H84 Z" />
        <L c={K.redD} w={1.5} d="M78 14 V84 M70 14 C72 40 68 62 64 84" />
      </g>
    </>
  ),
  carpet: (
    <>
      <P f={K.coral} d="M10 46 L30 30 H86 L66 46 Z" o={0} />
      <P f={K.red} d="M6 70 L26 40 H90 L70 70 Z" />
      <P f={K.mustard} d="M16 66 L32 44 H80 L64 66 Z" />
      <P f={K.red} d="M28 62 L38 48 H68 L58 62 Z" />
      <C f={K.mustard} x={48} y={55} r={4} className="a-pulse" />
      <L c={K.cream} w={1.5} d="M6 70 L4 76 M14 70 L12 76 M22 70 L20 76 M30 70 L28 76 M38 70 L36 76 M46 70 L44 76 M54 70 L52 76 M62 70 L60 76 M70 70 L68 76" />
    </>
  ),
  fan: (
    <>
      <Shadow y={90} rx={22} />
      <R f={K.greyD} x="46" y="50" w="4" h="34" />
      <R f={K.navy} x="32" y="82" w="32" h="6" r="3" />
      <C f={K.grey} x={48} y={40} r={28} o={0.6} />
      <g className="a-spin" style={{ transformBox: 'view-box', transformOrigin: '48px 40px' }}>
        {[0, 120, 240].map((a) => (
          <g key={a} transform={`rotate(${a} 48 40)`}><E f={K.sky} x={48} y={26} rx={8} ry={14} /></g>
        ))}
      </g>
      <C f={K.navy} x={48} y={40} r={5} />
    </>
  ),
  'washing-machine': (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.white} x="18" y="10" w="60" h="78" r="5" />
      <R f={K.grey} x="18" y="10" w="60" h="14" r="5" />
      <C f={K.navy} x={64} y={17} r={3} />
      <R f={K.greyD} x="24" y="15" w="18" h="4" r="2" />
      <C f={K.greyD} x={48} y={56} r={22} />
      <C f={K.sky} x={48} y={56} r={16} />
      <g className="a-spin" style={{ animationDuration: '3s', transformBox: 'view-box', transformOrigin: '48px 56px' }}>
        <P f={K.coral} d="M38 56 C38 48 48 46 52 52 C56 58 50 66 44 64 Z" />
        <C f={K.mustard} x={56} y={60} r={4} />
      </g>
    </>
  ),
  bathtub: (
    <>
      <Shadow y={88} rx={38} />
      <B c={K.greyD} w={3} d="M18 50 V26 C18 18 30 18 30 26" />
      <g className="a-float">
        <C f={K.white} x={36} y={40} r={7} />
        <C f={K.white} x={50} y={36} r={9} />
        <C f={K.white} x={64} y={40} r={7} />
        <C f={K.skyL} x={74} y={30} r={4} />
      </g>
      <P f={K.white} d="M8 48 H88 V58 C88 70 78 78 66 78 H30 C18 78 8 70 8 58 Z" />
      <R f={K.sky} x="8" y="48" w="80" h="6" />
      <B c={K.greyD} w={3} d="M24 78 L20 86 M72 78 L76 86" />
    </>
  ),
  toilet: (
    <>
      <Shadow y={90} rx={26} />
      <R f={K.white} x="54" y="14" w="26" h="38" r="4" />
      <R f={K.grey} x="54" y="14" w="26" h="6" r="3" />
      <R f={K.greyD} x="60" y="24" w="10" h="3" r="1.5" />
      <P f={K.white} d="M16 50 H80 C80 64 70 72 58 74 L60 88 H34 L36 74 C24 72 16 64 16 50 Z" />
      <E f={K.grey} x={46} y={50} rx={30} ry={5} />
      <E f={K.sky} x={46} y={50} rx={20} ry={3} className="a-ripple" />
    </>
  ),
  roof: (
    <>
      {sky()}
      <R f={K.cream} x="18" y="52" w="60" h="36" />
      <g className="a-bob">
        <P f={K.red} d="M6 56 L48 18 L90 56 Z" />
        {[30, 38, 46].map((y) => (
          <L key={y} c={K.redD} w={1.5} d={`M${48 - (y - 18) * 1.1} ${y} H${48 + (y - 18) * 1.1}`} />
        ))}
        <R f={K.brownD} x="64" y="22" w="10" h="18" />
      </g>
      <R f={K.skyL} x="40" y="64" w="16" h="14" r="1" />
    </>
  ),

  hill: (
    <>
      {sky()}
      <P f={K.green} d="M0 96 V70 C20 40 56 36 96 66 V96 Z" />
      <P f={K.greenD} d="M40 96 C50 70 76 62 96 72 V96 Z" />
      <g className="a-sway">
        <B c={K.brownD} w={3} d="M44 50 V40" />
        <C f={K.greenD} x={44} y={36} r={7} />
      </g>
      <C f={K.mustard} x={78} y={20} r={8} />
    </>
  ),
  cave: (
    <>
      <P f={K.greyD} d="M0 96 V60 C6 30 30 12 50 14 C74 16 92 36 96 60 V96 Z" />
      <P f={K.grey} d="M0 96 V60 C10 36 24 24 40 22 C26 34 20 54 20 96 Z" o={0.6} />
      <P f={K.navy} d="M26 96 C26 70 36 50 50 50 C64 50 72 70 72 96 Z" />
      <g className="a-blink">
        <C f={K.mustard} x={44} y={70} r={2.5} />
        <C f={K.mustard} x={54} y={70} r={2.5} />
      </g>
    </>
  ),
  valley: (
    <>
      {sky()}
      <P f={K.greenD} d="M0 96 V20 L36 70 C42 78 54 78 60 70 L96 20 V96 Z" />
      <P f={K.green} d="M0 96 V44 L30 76 C40 86 56 86 66 76 L96 44 V96 Z" />
      <P f={K.sky} d="M44 96 C46 86 50 82 52 76 C54 82 56 88 58 96 Z" className="a-ripple" />
    </>
  ),
  sand: (
    <>
      <C f={K.mustard} x={74} y={20} r={10} />
      <P f={K.tan} d="M0 96 V58 C30 50 60 70 96 54 V96 Z" />
      <P f={K.mustard} d="M0 96 V70 C30 62 60 80 96 66 V96 Z" o={0.6} />
      <g className="a-bob">
        <P f={K.red} d="M26 64 H44 L40 80 H30 Z" />
        <B c={K.redD} w={1.5} d="M28 64 C28 56 42 56 42 64" />
      </g>
      {[[60, 82], [70, 76], [82, 86], [14, 84]].map(([x, y]) => (
        <C key={x} f={K.brown} x={x} y={y} r={1.2} />
      ))}
    </>
  ),
  wave: (
    <>
      <g className="a-ripple">
        <P f={K.blue} d="M0 96 V60 C10 40 30 20 54 22 C74 24 84 40 80 52 C76 44 66 40 60 46 C70 48 72 60 64 66 C82 64 92 58 96 56 V96 Z" />
        <P f={K.sky} d="M54 22 C74 24 84 40 80 52 C76 44 66 40 60 46 C56 38 54 30 54 22 Z" />
        <P f={K.white} d="M54 22 C64 22 72 28 76 34 C70 30 62 30 58 34 Z" />
      </g>
      <P f={K.sky} d="M0 80 C20 74 40 86 60 80 C76 76 88 82 96 80 V96 H0 Z" o={0.6} />
    </>
  ),
  field: (
    <>
      {sky()}
      <P f={K.lime} d="M0 50 H96 V96 H0 Z" />
      {[0, 1, 2, 3, 4].map((i) => (
        <P key={i} f={i % 2 ? K.green : K.mustard} d={`M${i * 24 - 12} 96 L${40 + i * 4} 50 H${44 + i * 4} L${i * 24 + 12} 96 Z`} o={0.7} />
      ))}
      <g className="a-sway">
        <B c={K.greenD} w={2} d="M80 60 V40 M86 62 V44" />
        <E f={K.mustard} x={80} y={38} rx={2.5} ry={5} />
        <E f={K.mustard} x={86} y={42} rx={2.5} ry={5} />
      </g>
    </>
  ),
  pond: (
    <>
      <P f={K.lime} d="M0 30 H96 V96 H0 Z" />
      <E f={K.sky} x={48} y={62} rx={40} ry={20} />
      <E f={K.blue} x={48} y={62} rx={28} ry={12} o={0.4} className="a-ripple" />
      <g className="a-float">
        <P f={K.green} d="M28 58 C28 52 40 52 40 58 C40 64 28 64 28 58 Z M34 58 L40 56 V60 Z" />
        <C f={K.pink} x={62} y={64} r={4} />
        <P f={K.green} d="M56 68 C56 64 68 64 68 68 Z" />
      </g>
      <B c={K.greenD} w={2} d="M14 50 V30 M18 50 V34" />
      <E f={K.brown} x={14} y={30} rx={2} ry={5} />
      <E f={K.brown} x={18} y={34} rx={2} ry={5} />
    </>
  ),
  earth: (
    <>
      <g className="a-spin" style={{ animationDuration: '30s', transformBox: 'view-box', transformOrigin: '48px 48px' }}>
        <C f={K.blue} x={48} y={48} r={36} />
        <P f={K.green} d="M30 26 C40 20 50 26 46 36 C42 44 30 40 26 50 C22 44 22 32 30 26 Z" />
        <P f={K.green} d="M56 50 C64 46 74 52 72 62 C70 72 60 76 54 70 C50 64 50 54 56 50 Z" />
        <P f={K.green} d="M62 22 C68 22 74 28 72 32 C66 32 62 28 62 22 Z" />
      </g>
      <C f={K.white} x={36} y={32} r={4} o={0.25} />
    </>
  ),
  sunrise: (
    <>
      <R f={K.pink} x="0" y="0" w="96" h="70" o={0.6} />
      <g className="a-arrive">
        <C f={K.orange} x={48} y={70} r={22} />
        {[200, 230, 260, 290, 320, 340].map((a) => (
          <R key={a} f={K.mustard} x="46" y="30" w="4" h="10" r="2" transform={`rotate(${a - 270} 48 70)`} />
        ))}
      </g>
      <P f={K.greenD} d="M0 70 H96 V96 H0 Z" />
      <B c={K.navy} w={1.5} d="M14 24 L18 20 L22 24 M26 32 L30 28 L34 32" />
    </>
  ),
  sunset: (
    <>
      <R f={K.purple} x="0" y="0" w="96" h="66" o={0.5} />
      <R f={K.orange} x="0" y="36" w="96" h="30" o={0.5} />
      <g className="a-fall">
        <C f={K.red} x={48} y={62} r={20} />
      </g>
      <P f={K.blue} d="M0 66 H96 V96 H0 Z" />
      <L c={K.orange} w={3} d="M34 72 H62 M38 78 H58 M42 84 H54" />
    </>
  ),
  branch: (
    <>
      <B c={K.brown} w={8} d="M0 70 C30 62 50 52 86 30" />
      <B c={K.brown} w={4} d="M40 56 C44 44 52 38 60 36 M62 44 C70 48 76 56 78 64" />
      <g className="a-sway">
        <P f={K.green} d="M60 36 C64 24 76 22 78 26 C74 34 66 38 60 36 Z" />
        <P f={K.greenD} d="M78 64 C88 66 92 76 88 78 C80 76 76 70 78 64 Z" />
        <P f={K.green} d="M86 30 C92 20 96 24 96 28 C94 32 90 32 86 30 Z" />
        <P f={K.greenD} d="M24 64 C22 54 30 48 34 50 C34 58 30 62 24 64 Z" />
      </g>
    </>
  ),
};
