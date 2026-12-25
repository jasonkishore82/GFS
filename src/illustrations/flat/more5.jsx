import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Shopping, health, technology, countries and languages, restaurant and daily routine.
// A country is its flag on a pole; a language is a speech bubble in that flag's colours.
const flagPole = (body) => (
  <>
    <Shadow y={90} rx={18} />
    <R f={K.greyD} x="14" y="10" w="4" h="80" r="2" />
    <C f={K.mustard} x={16} y={10} r={3.5} />
    <g className="a-flag" style={{ transformBox: 'view-box', transformOrigin: '18px 40px' }}>
      <svg x="18" y="16" width="66" height="44" viewBox="0 0 66 44" overflow="hidden">
        {body}
      </svg>
    </g>
  </>
);
const bands = (dir, cols) =>
  cols.map((f, i) =>
    dir === 'h' ? (
      <R key={i} f={f} x="0" y={(44 / cols.length) * i} w="66" h={44 / cols.length + 0.5} />
    ) : (
      <R key={i} f={f} x={(66 / cols.length) * i} y="0" w={66 / cols.length + 0.5} h="44" />
    ),
  );
const speech = (body) => (
  <>
    <Shadow y={90} rx={26} />
    <g className="a-bob">
      <svg x="8" y="10" width="80" height="56" viewBox="0 0 80 56" overflow="hidden">
        <defs>
          <clipPath id="speech-clip">
            <rect x="0" y="0" width="80" height="56" rx="10" />
          </clipPath>
        </defs>
        <g clipPath="url(#speech-clip)">{body}</g>
      </svg>
      <P f={K.white} d="M30 66 L22 82 L44 66 Z" />
      <R f={K.white} x="26" y="30" w="44" h="16" r="8" o={0.92} />
      <C f={K.navy} x={38} y={38} r={2.4} />
      <C f={K.navy} x={48} y={38} r={2.4} />
      <C f={K.navy} x={58} y={38} r={2.4} />
    </g>
  </>
);
const DE = ['#1d1d1b', '#d22f27', '#f6c343'];
const FR = ['#2b4c9b', '#ffffff', '#e1363b'];
const ES = ['#c8202f', '#f6c343', '#f6c343', '#c8202f'];
const IN = ['#f39a3c', '#ffffff', '#3fa66a'];
const IT = ['#3fa66a', '#ffffff', '#e1363b'];
const korea = (
  <>
    <R f="#ffffff" x="0" y="0" w="66" h="44" />
    <C f="#d22f27" x={33} y={22} r={10} />
    <P f="#2b4c9b" d="M23 22 A10 10 0 0 0 43 22 Z" />
    <C f="#d22f27" x={28} y={22} r={5} />
    <C f="#2b4c9b" x={38} y={22} r={5} />
    {[[10, 8, -35], [56, 8, 35], [10, 36, 35], [56, 36, -35]].map(([x, y, a]) => (
      <g key={x + y} transform={`rotate(${a} ${x} ${y})`}>
        {[-3, 0, 3].map((d) => (
          <R key={d} f="#1d1d1b" x={x - 5} y={y + d - 1} w="10" h="2" />
        ))}
      </g>
    ))}
  </>
);
const uk = (
  <>
    <R f="#2b4c9b" x="0" y="0" w="66" h="44" />
    <B c="#ffffff" w={9} d="M0 0 L66 44 M66 0 L0 44" />
    <B c="#e1363b" w={3} d="M0 0 L66 44 M66 0 L0 44" />
    <R f="#ffffff" x="27" y="0" w="12" h="44" />
    <R f="#ffffff" x="0" y="16" w="66" h="12" />
    <R f="#e1363b" x="29.5" y="0" w="7" h="44" />
    <R f="#e1363b" x="0" y="18.5" w="66" h="7" />
  </>
);
const usa = (
  <>
    {Array.from({ length: 7 }, (_, i) => (
      <R key={i} f={i % 2 ? '#ffffff' : '#e1363b'} x="0" y={i * 6.3} w="66" h="6.4" />
    ))}
    <R f="#2b4c9b" x="0" y="0" w="28" h="22" />
    {[[5, 5], [12, 5], [19, 5], [8.5, 11], [15.5, 11], [5, 17], [12, 17], [19, 17]].map(([x, y]) => (
      <C key={x + '-' + y} f="#ffffff" x={x + 2} y={y} r={1.3} />
    ))}
  </>
);
const japan = (
  <>
    <R f="#ffffff" x="0" y="0" w="66" h="44" />
    <C f="#d22f27" x={33} y={22} r={12} />
  </>
);
const china = (
  <>
    <R f="#d22f27" x="0" y="0" w="66" h="44" />
    <P f="#f6c343" d="M12 6 L14.4 12.6 L21.4 12.6 L15.8 16.8 L17.9 23.4 L12 19.3 L6.1 23.4 L8.2 16.8 L2.6 12.6 L9.6 12.6 Z" />
    {[[26, 5], [30, 10], [30, 17], [26, 22]].map(([x, y]) => (
      <C key={x + y} f="#f6c343" x={x} y={y} r={1.6} />
    ))}
  </>
);
const india = (
  <>
    {bands('h', IN)}
    <C f="#262b63" x={33} y={22} r={5} />
    <C f="#ffffff" x={33} y={22} r={3.8} />
    <C f="#262b63" x={33} y={22} r={1} />
  </>
);
const arabic = (
  <>
    <R f="#2b7d50" x="0" y="0" w="80" h="56" />
    <B c="#ffffff" w={2} o={0.5} d="M10 12 C20 6 30 18 40 12 C50 6 60 18 70 12" />
  </>
);

export default {
  price: (
    <>
      <Shadow y={88} rx={28} />
      <B c={K.navy} w={2} d="M22 14 C30 14 30 26 36 30" />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '36px 30px' }}>
        <P f={K.mustard} d="M30 30 H62 L82 54 L62 78 H30 Z" transform="rotate(10 50 54)" />
        <C f={K.white} x={38} y={36} r={4} />
        <B c={K.navy} w={3} d="M44 54 H64 M44 62 H58" transform="rotate(10 50 54)" />
      </g>
    </>
  ),
  receipt: (
    <>
      <Shadow y={90} rx={22} />
      <g className="a-arrive">
        <P f={K.white} d="M26 8 H70 V86 L64 82 L58 86 L52 82 L46 86 L40 82 L34 86 L26 82 Z" />
        {[20, 28, 36, 44, 52].map((y) => (
          <B key={y} c={K.grey} w={2.5} d={`M32 ${y} H${y % 16 ? 54 : 50} M58 ${y} H64`} />
        ))}
        <B c={K.navy} w={3} d="M32 66 H50 M56 66 H64" />
      </g>
    </>
  ),
  cash: (
    <>
      <Shadow y={84} rx={36} />
      <R f={K.greenD} x="10" y="30" w="70" h="40" r="4" transform="rotate(-8 45 50)" />
      <g className="a-bob">
        <R f={K.green} x="16" y="32" w="70" h="40" r="4" />
        <R f={K.sage} x="22" y="38" w="58" h="28" r="2" />
        <C f={K.green} x={51} y={52} r={9} />
        <C f={K.sage} x={51} y={52} r={5} />
        <C f={K.green} x={30} y={52} r={3} />
        <C f={K.green} x={72} y={52} r={3} />
      </g>
    </>
  ),
  'credit-card': (
    <>
      <Shadow y={84} rx={36} />
      <g className="a-tilt">
        <R f={K.blue} x="12" y="24" w="72" h="46" r="6" />
        <R f={K.navy} x="12" y="32" w="72" h="8" />
        <R f={K.mustard} x="20" y="46" w="14" h="10" r="2" />
        <B c={K.skyL} w={3} d="M20 62 H40 M46 62 H56" />
        <C f={K.coral} x={68} y={58} r={6} />
        <C f={K.mustard} x={74} y={58} r={6} o={0.85} />
      </g>
    </>
  ),
  coin: (
    <>
      <Shadow y={88} rx={26} />
      <g className="a-spin" style={{ animationDuration: '6s', transformBox: 'view-box', transformOrigin: '48px 50px' }}>
        <C f={K.mustardD} x={48} y={50} r={30} />
        <C f={K.mustard} x={48} y={48} r={28} />
        <C f={K.mustardD} x={48} y={48} r={20} />
        <C f={K.mustard} x={48} y={48} r={16} />
        <P f={K.mustardD} d="M48 38 L51 45 L58 46 L53 51 L54 58 L48 54 L42 58 L43 51 L38 46 L45 45 Z" />
      </g>
    </>
  ),
  discount: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-pulse">
        {Array.from({ length: 16 }, (_, i) => (
          <R key={i} f={K.red} x="38" y="12" w="20" h="20" r="2" transform={`rotate(${i * 22.5} 48 48)`} />
        ))}
        <C f={K.red} x={48} y={48} r={30} />
        <C f={K.white} x={38} y={38} r={6} />
        <C f={K.white} x={58} y={58} r={6} />
        <B c={K.white} w={4} d="M60 34 L36 62" />
      </g>
    </>
  ),
  checkout: (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.greyD} x="8" y="52" w="80" h="34" r="2" />
      <R f={K.navy} x="8" y="52" w="80" h="8" />
      <R f={K.grey} x="56" y="26" w="28" h="26" r="2" />
      <R f={K.green} x="60" y="30" w="20" h="10" r="1" className="a-pulse" />
      <g className="a-drive">
        <R f={K.orange} x="14" y="40" w="14" h="12" r="2" />
        <C f={K.red} x={38} y={46} r={6} />
      </g>
    </>
  ),

  fever: (
    <>
      <Shadow y={88} rx={28} />
      <C f={K.mustard} x={42} y={52} r={24} />
      <C f={K.red} x={30} y={60} r={5} o={0.5} />
      <C f={K.red} x={54} y={60} r={5} o={0.5} />
      <L c={K.navy} w={1.8} d="M32 48 L38 50 M52 48 L46 50" />
      <C f={K.navy} x={42} y={64} r={3} />
      <g className="a-tilt">
        <R f={K.white} x="60" y="16" w="10" h="38" r="5" transform="rotate(25 65 35)" />
        <R f={K.red} x="62.5" y="30" w="5" h="22" r="2.5" transform="rotate(25 65 35)" />
      </g>
      <P f={K.sky} d="M24 30 C22 34 22 38 24 40 C26 38 26 34 24 30 Z" className="a-drip" />
    </>
  ),
  medicine: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.white} x="22" y="30" w="30" h="52" r="4" />
      <R f={K.orange} x="20" y="22" w="34" h="12" r="3" />
      <R f={K.sky} x="26" y="44" w="22" h="22" r="2" />
      <R f={K.red} x="34" y="48" w="6" h="14" />
      <R f={K.red} x="30" y="52" w="14" h="6" />
      <g className="a-bounce">
        <R f={K.coral} x="58" y="58" w="26" h="12" r="6" transform="rotate(-30 71 64)" />
        <R f={K.white} x="71" y="58" w="13" h="12" r="6" transform="rotate(-30 71 64)" />
      </g>
    </>
  ),
  pain: (
    <>
      <Shadow y={88} rx={28} />
      <C f={K.skin} x={42} y={50} r={24} />
      <L c={K.navy} w={1.8} d="M32 44 L38 48 L32 50 M52 44 L46 48 L52 50" />
      <L c={K.navy} w={1.8} d="M34 62 L38 60 L42 62 L46 60 L50 62" />
      <g className="a-pulse">
        <P f={K.red} d="M74 18 L80 30 L72 30 L80 46 L64 28 L72 28 L66 18 Z" />
      </g>
    </>
  ),
  cough: (
    <>
      <Shadow y={88} rx={28} />
      <C f={K.mustard} x={36} y={52} r={22} />
      <L c={K.navy} w={1.8} d="M26 46 L32 48 M46 46 L40 48" />
      <E f={K.navy} x={44} y={60} rx={4} ry={3} />
      <g className="a-float">
        <C f={K.grey} x={60} y={56} r={4} />
        <C f={K.grey} x={70} y={50} r={6} />
        <C f={K.grey} x={82} y={44} r={8} o={0.7} />
      </g>
    </>
  ),
  headache: (
    <>
      <Shadow y={88} rx={28} />
      <C f={K.skin} x={48} y={56} r={24} />
      <P f={K.brownD} d="M24 52 C24 30 72 30 72 52 C66 42 30 42 24 52 Z" />
      <L c={K.navy} w={1.8} d="M38 56 L44 58 M58 56 L52 58" />
      <L c={K.navy} w={1.8} d="M42 68 Q48 64 54 68" />
      <g className="a-spin" style={{ animationDuration: '5s', transformBox: 'view-box', transformOrigin: '48px 22px' }}>
        <P f={K.mustard} d="M30 18 L32 22 L36 22 L33 25 L34 29 L30 27 L26 29 L27 25 L24 22 L28 22 Z" />
        <P f={K.mustard} d="M66 18 L68 22 L72 22 L69 25 L70 29 L66 27 L62 29 L63 25 L60 22 L64 22 Z" />
      </g>
    </>
  ),
  injection: (
    <>
      <Shadow y={84} rx={34} />
      <g className="a-poke">
        <R f={K.skyL} x="22" y="40" w="44" h="16" r="2" />
        <R f={K.sky} x="22" y="40" w="26" h="16" r="2" />
        <L c={K.navy} w={1.2} d="M30 40 V46 M38 40 V46 M46 40 V46 M54 40 V46" />
        <R f={K.greyD} x="66" y="44" w="6" h="8" />
        <B c={K.greyD} w={1.5} d="M72 48 H90" />
        <R f={K.greyD} x="16" y="38" w="6" h="20" r="1" />
        <B c={K.greyD} w={4} d="M8 48 H16 M8 40 V56" />
      </g>
    </>
  ),
  plaster: (
    <>
      <Shadow y={84} rx={36} />
      <g className="a-tilt">
        <R f={K.tan} x="12" y="36" w="72" h="24" r="12" transform="rotate(-20 48 48)" />
        <R f={K.cream} x="36" y="38" w="24" h="20" r="2" transform="rotate(-20 48 48)" />
        {[[22, 52], [26, 46], [70, 44], [74, 38]].map(([x, y]) => (
          <C key={x + y} f={K.brown} x={x} y={y} r={1.2} o={0.6} />
        ))}
      </g>
    </>
  ),
  thermometer: (
    <>
      <Shadow y={88} rx={18} />
      <R f={K.white} x="40" y="10" w="16" h="64" r="8" />
      <C f={K.white} x={48} y={74} r={12} />
      <C f={K.red} x={48} y={74} r={8} />
      <g className="a-grow" style={{ transformBox: 'view-box', transformOrigin: '48px 74px' }}>
        <R f={K.red} x="45" y="30" w="6" h="44" r="3" />
      </g>
      <L c={K.greyD} w={1.5} d="M56 22 H62 M56 32 H60 M56 42 H62 M56 52 H60 M56 62 H62" />
    </>
  ),
  appointment: (
    <>
      <Shadow y={88} rx={32} />
      <R f={K.white} x="12" y="18" w="60" h="64" r="5" />
      <R f={K.red} x="12" y="18" w="60" h="14" r="5" />
      <B c={K.navy} w={4} d="M26 12 V24 M58 12 V24" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => <R key={r + '-' + c} f={r === 1 && c === 2 ? K.red : K.grey} x={18 + c * 13} y={40 + r * 13} w="9" h="9" r="2" />),
      )}
      <g className="a-bob">
        <C f={K.white} x={74} y={70} r={14} />
        <C f={K.sky} x={74} y={70} r={11} />
        <B c={K.navy} w={2.5} d="M74 70 V63 M74 70 L79 72" />
      </g>
    </>
  ),

  charger: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.white} x="14" y="20" w="30" h="34" r="5" />
      <R f={K.greyD} x="22" y="10" w="4" h="12" r="1" />
      <R f={K.greyD} x="32" y="10" w="4" h="12" r="1" />
      <B c={K.white} w={4} d="M29 54 C29 80 60 84 64 70" />
      <R f={K.navy} x="56" y="30" w="26" h="44" r="5" />
      <R f={K.sky} x="59" y="34" w="20" h="34" r="2" />
      <g className="a-pulse">
        <P f={K.green} d="M70 40 L64 52 H69 L66 62 L74 48 H69 Z" />
      </g>
    </>
  ),
  message: (
    <>
      <Shadow y={88} rx={28} />
      <R f={K.navy} x="26" y="8" w="44" h="80" r="8" />
      <R f={K.skyL} x="30" y="16" w="36" h="64" r="3" />
      <R f={K.white} x="34" y="22" w="24" h="10" r="5" />
      <g className="a-arrive">
        <R f={K.green} x="38" y="38" w="24" h="10" r="5" />
      </g>
      <g className="a-arrive">
        <R f={K.white} x="34" y="54" w="20" h="10" r="5" />
      </g>
      <C f={K.red} x={70} y={10} r={7} className="a-pulse" />
    </>
  ),
  internet: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-rock" style={{ transformBox: 'view-box', transformOrigin: '48px 46px' }}>
        <C f={K.blue} x={48} y={46} r={32} />
        <E f={K.sky} x={48} y={46} rx={14} ry={32} />
        <E f={K.blue} x={48} y={46} rx={6} ry={32} />
        <R f={K.sky} x="16" y="44" w="64" h="4" />
        <R f={K.sky} x="20" y="28" w="56" h="3" />
        <R f={K.sky} x="20" y="62" w="56" h="3" />
      </g>
    </>
  ),
  laptop: (
    <>
      <Shadow y={84} rx={40} />
      <R f={K.navy} x="18" y="18" w="60" h="44" r="4" />
      <R f={K.sky} x="22" y="22" w="52" h="36" r="2" />
      <g className="a-pulse">
        <R f={K.white} x="28" y="28" w="24" h="4" r="2" />
        <R f={K.white} x="28" y="36" w="36" h="4" r="2" o={0.7} />
        <R f={K.mustard} x="28" y="44" w="16" h="8" r="2" />
      </g>
      <P f={K.greyD} d="M8 64 H88 L84 74 H12 Z" />
      <R f={K.grey} x="40" y="64" w="16" h="3" r="1" />
    </>
  ),
  tablet: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-tilt">
        <R f={K.navy} x="18" y="10" w="60" h="76" r="7" />
        <R f={K.skyL} x="22" y="16" w="52" h="62" r="2" />
        <C f={K.coral} x={36} y={30} r={6} />
        <R f={K.mustard} x="48" y="26" w="20" h="8" r="2" />
        <R f={K.sage} x="28" y="42" w="40" h="28" r="2" />
        <C f={K.grey} x={48} y={82} r={2} />
      </g>
    </>
  ),
  camera: (
    <>
      <Shadow y={84} rx={36} />
      <R f={K.navy} x="12" y="30" w="72" h="46" r="6" />
      <R f={K.navy} x="32" y="22" w="22" h="12" r="3" />
      <C f={K.greyD} x={48} y={53} r={18} />
      <C f={K.blue} x={48} y={53} r={12} />
      <C f={K.white} x={44} y={49} r={3} o={0.6} />
      <g className="a-pulse">
        <R f={K.mustard} x="66" y="36" w="12" h="6" r="2" />
      </g>
      <C f={K.red} x={22} y={38} r={3} />
    </>
  ),
  keyboard: (
    <>
      <Shadow y={82} rx={42} />
      <R f={K.greyD} x="6" y="32" w="84" h="40" r="5" />
      {[0, 1, 2].map((r) =>
        Array.from({ length: 8 }, (_, c) => (
          <R key={r + '-' + c} f={K.white} x={11 + c * 10} y={37 + r * 10} w="8" h="7" r="1.5" className={r === 1 && c === 3 ? 'a-pulse' : ''} />
        )),
      )}
      <R f={K.white} x="26" y="64" w="44" h="5" r="1.5" />
    </>
  ),
  email: (
    <>
      <Shadow y={86} rx={36} />
      <g className="a-float">
        <R f={K.white} x="12" y="26" w="72" h="48" r="4" />
        <P f={K.skyL} d="M12 30 L48 56 L84 30 V70 C84 72 82 74 80 74 H16 C14 74 12 72 12 70 Z" />
        <P f={K.sky} d="M12 30 C12 28 14 26 16 26 H80 C82 26 84 28 84 30 L48 56 Z" />
      </g>
      <C f={K.coral} x={80} y={24} r={8} className="a-pulse" />
    </>
  ),
  password: (
    <>
      <Shadow y={88} rx={30} />
      <B c={K.greyD} w={6} d="M34 44 V32 C34 18 62 18 62 32 V44" />
      <R f={K.mustard} x="24" y="42" w="48" h="40" r="6" />
      <g className="a-twinkle">
        {[36, 48, 60].map((x) => (
          <C key={x} f={K.navy} x={x} y={62} r={3.5} />
        ))}
      </g>
    </>
  ),

  'country-germany': flagPole(bands('h', DE)),
  'country-france': flagPole(bands('v', FR)),
  'country-spain': flagPole(bands('h', ES)),
  'country-india': flagPole(india),
  'country-korea': flagPole(korea),
  'country-uk': flagPole(uk),
  'country-japan': flagPole(japan),
  'country-china': flagPole(china),
  'country-usa': flagPole(usa),
  'country-italy': flagPole(bands('v', IT)),
  'lang-german': speech(<>{DE.map((f, i) => <R key={i} f={f} x="0" y={i * 18.7} w="80" h="19" />)}</>),
  'lang-french': speech(<>{FR.map((f, i) => <R key={i} f={f} x={i * 26.7} y="0" w="27" h="56" />)}</>),
  'lang-spanish': speech(<>{['#c8202f', '#f6c343', '#c8202f'].map((f, i) => <R key={i} f={f} x="0" y={[0, 14, 42][i]} w="80" h={[14, 28, 14][i]} />)}</>),
  'lang-hindi': speech(<>{IN.map((f, i) => <R key={i} f={f} x="0" y={i * 18.7} w="80" h="19" />)}</>),
  'lang-korean': speech(
    <>
      <R f="#ffffff" x="0" y="0" w="80" h="56" />
      <C f="#d22f27" x={14} y={14} r={7} />
      <C f="#2b4c9b" x={66} y={44} r={7} />
    </>,
  ),
  'lang-english': speech(
    <>
      <R f="#2b4c9b" x="0" y="0" w="80" h="56" />
      <B c="#ffffff" w={10} d="M0 0 L80 56 M80 0 L0 56" />
      <B c="#e1363b" w={3} d="M0 0 L80 56 M80 0 L0 56" />
    </>,
  ),
  'lang-japanese': speech(
    <>
      <R f="#ffffff" x="0" y="0" w="80" h="56" />
      <C f="#d22f27" x={14} y={14} r={8} />
      <R f="#d22f27" x="0" y="50" w="80" h="6" />
    </>,
  ),
  'lang-chinese': speech(
    <>
      <R f="#d22f27" x="0" y="0" w="80" h="56" />
      <P f="#f6c343" d="M13 4 L15 10 L21 10 L16 14 L18 20 L13 16 L8 20 L10 14 L5 10 L11 10 Z" />
    </>,
  ),
  'lang-italian': speech(<>{IT.map((f, i) => <R key={i} f={f} x={i * 26.7} y="0" w="27" h="56" />)}</>),
  'lang-arabic': speech(arabic),

  menu: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-page" style={{ transformBox: 'view-box', transformOrigin: '48px 48px' }}>
        <R f={K.red} x="20" y="10" w="56" h="76" r="4" />
        <R f={K.cream} x="26" y="16" w="44" h="64" r="2" />
        <C f={K.mustard} x={48} y={28} r={6} />
        {[42, 52, 62, 72].map((y) => (
          <B key={y} c={K.grey} w={2.5} d={`M32 ${y} H54 M60 ${y} H64`} />
        ))}
      </g>
    </>
  ),
  bill: (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.navy} x="16" y="20" w="52" h="66" r="4" />
      <g className="a-arrive">
        <R f={K.white} x="30" y="10" w="44" h="62" r="2" />
        {[22, 30, 38, 46].map((y) => (
          <B key={y} c={K.grey} w={2.5} d={`M36 ${y} H54 M60 ${y} H68`} />
        ))}
        <B c={K.navy} w={3} d="M36 60 H50 M58 60 H68" />
      </g>
    </>
  ),
  tip: (
    <>
      <Shadow y={88} rx={30} />
      <P f={K.sky} d="M24 40 H72 L66 84 H30 Z" o={0.7} />
      <R f={K.sky} x="20" y="36" w="56" h="6" r="3" />
      <g className="a-fall">
        <C f={K.mustardD} x={48} y={18} r={10} />
        <C f={K.mustard} x={48} y={17} r={8} />
      </g>
      <C f={K.mustard} x={40} y={74} r={7} />
      <C f={K.mustard} x={54} y={76} r={7} />
      <R f={K.green} x="36" y="58" w="24" h="12" r="2" />
    </>
  ),
  reservation: (
    <>
      <Shadow y={88} rx={36} />
      <E f={K.white} x={48} y={60} rx={38} ry={14} />
      <R f={K.brown} x="44" y="64" w="8" h="22" />
      <g className="a-bob">
        <P f={K.mustard} d="M30 48 L48 30 H70 V48 Z" />
        <R f={K.mustard} x="30" y="48" w="40" h="8" />
        <C f={K.navy} x={60} y={40} r={3} />
      </g>
    </>
  ),
  starter: (
    <>
      <Shadow y={88} rx={34} />
      <E f={K.white} x={48} y={66} rx={36} ry={12} />
      <E f={K.grey} x={48} y={64} rx={26} ry={8} />
      <g className="a-bob">
        <P f={K.green} d="M30 62 C30 50 42 46 48 52 C54 46 66 50 66 62 Z" />
        <C f={K.red} x={40} y={56} r={4} />
        <C f={K.red} x={56} y={56} r={4} />
        <C f={K.mustard} x={48} y={50} r={3} />
      </g>
    </>
  ),
  'main-course': (
    <>
      <Shadow y={88} rx={38} />
      <E f={K.white} x={48} y={64} rx={40} ry={14} />
      <B c={K.greyD} w={3} d="M8 50 V80 M4 50 V60 M12 50 V60" />
      <B c={K.greyD} w={3} d="M88 50 V80" />
      <g className="a-steam">
        <B c={K.grey} w={3} o={0.6} d="M40 40 C36 34 44 30 40 24 M56 40 C52 34 60 30 56 24" />
      </g>
      <E f={K.brownD} x={42} y={60} rx={16} ry={8} />
      <E f={K.mustard} x={62} y={62} rx={10} ry={6} />
      <C f={K.green} x={30} y={64} r={4} />
      <C f={K.green} x={36} y={68} r={4} />
    </>
  ),
  dessert: (
    <>
      <Shadow y={88} rx={26} />
      <P f={K.skyL} d="M28 50 H68 L60 76 H36 Z" o={0.8} />
      <R f={K.skyL} x="44" y="76" w="8" h="8" />
      <R f={K.skyL} x="34" y="84" w="28" h="4" r="2" />
      <g className="a-bob">
        <C f={K.pink} x={40} y={44} r={10} />
        <C f={K.cream} x={56} y={44} r={10} />
        <C f={K.brown} x={48} y={34} r={10} />
        <C f={K.red} x={50} y={22} r={4} />
        <B c={K.greenD} w={1.5} d="M50 18 L54 12" />
      </g>
    </>
  ),
  drink: (
    <>
      <Shadow y={88} rx={20} />
      <P f={K.skyL} d="M30 26 H66 L62 84 H34 Z" />
      <g className="a-ripple">
        <P f={K.orange} d="M31 38 H65 L62 84 H34 Z" />
      </g>
      <B c={K.coral} w={4} d="M56 84 L60 30 L72 10" />
      <C f={K.mustard} x={36} y={30} r={7} />
      <C f={K.white} x={36} y={30} r={4} />
      <R f={K.white} x="38" y="44" w="8" h="8" r="2" o={0.6} />
    </>
  ),
  napkin: (
    <>
      <Shadow y={86} rx={34} />
      <g className="a-tilt">
        <P f={K.coral} d="M14 34 L48 20 L82 34 L48 76 Z" />
        <P f={K.red} d="M14 34 L48 48 L82 34 L48 76 Z" />
        <L c={K.white} w={1.5} d="M24 38 L48 48 L72 38" />
      </g>
      <B c={K.greyD} w={3} d="M86 40 V80" />
    </>
  ),

  'to-wake-up': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.brown} x="8" y="56" w="80" h="20" r="3" />
      <R f={K.sky} x="22" y="50" w="66" h="12" r="3" />
      <R f={K.white} x="10" y="48" w="16" h="10" r="4" />
      <g className="a-shake">
        <C f={K.red} x={66} y={26} r={14} />
        <C f={K.white} x={66} y={26} r={10} />
        <B c={K.navy} w={2} d="M66 26 V20 M66 26 L70 28" />
        <C f={K.red} x={56} y={14} r={4} />
        <C f={K.red} x={76} y={14} r={4} />
      </g>
      <C f={K.skin} x={20} y={42} r={8} />
      <C f={K.navy} x={18} y={41} r={1.2} />
      <C f={K.navy} x={23} y={41} r={1.2} />
    </>
  ),
  'to-get-up': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.brown} x="8" y="62" w="60" h="16" r="3" />
      <R f={K.sky} x="8" y="56" w="44" h="10" r="3" />
      <g className="a-arrive">
        <C f={K.skin} x={70} y={26} r={9} />
        <R f={K.coral} x="62" y="36" w="16" h="26" r="6" />
        <B c={K.skin} w={4} d="M62 42 L54 34 M78 42 L86 30" />
        <B c={K.navy} w={5} d="M66 62 V84 M74 62 V84" />
      </g>
    </>
  ),
  'to-brush-teeth': (
    <>
      <Shadow y={88} rx={28} />
      <C f={K.skin} x={40} y={50} r={24} />
      <C f={K.navy} x={32} y={44} r={2} />
      <C f={K.navy} x={48} y={44} r={2} />
      <R f={K.white} x="30" y="58" w="20" h="8" r="3" />
      <g className="a-scribble">
        <R f={K.sky} x="48" y="58" w="40" h="6" r="3" />
        <R f={K.white} x="46" y="54" w="10" h="6" r="1" />
      </g>
      <g className="a-float">
        <C f={K.white} x={62} y={44} r={4} o={0.8} />
        <C f={K.white} x={70} y={36} r={3} o={0.8} />
      </g>
    </>
  ),
  'to-shower': (
    <>
      <B c={K.greyD} w={4} d="M20 90 V14 H56 V22" />
      <P f={K.greyD} d="M44 22 H68 L64 30 H48 Z" />
      <g className="a-drip">
        {[50, 56, 62].map((x) => (
          <R key={x} f={K.sky} x={x - 1.5} y="34" w="3" h="10" r="1.5" />
        ))}
        {[47, 53, 59, 65].map((x) => (
          <R key={x} f={K.sky} x={x - 1.5} y="50" w="3" h="10" r="1.5" />
        ))}
      </g>
      <C f={K.white} x={50} y={78} r={5} />
      <C f={K.white} x={60} y={76} r={7} />
      <C f={K.white} x={70} y={80} r={5} />
    </>
  ),
  'to-get-dressed': (
    <>
      <B c={K.greyD} w={3} d="M48 8 V16" />
      <B c={K.greyD} w={3} d="M48 16 L22 30 H74 Z" />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '48px 16px' }}>
        <P f={K.blue} d="M30 30 L22 40 L30 46 V82 H66 V46 L74 40 L66 30 H58 C58 36 38 36 38 30 Z" />
        <R f={K.sky} x="44" y="40" w="8" h="42" />
        {[48, 58, 68].map((y) => (
          <C key={y} f={K.white} x={48} y={y} r={1.8} />
        ))}
      </g>
    </>
  ),
  'to-have-breakfast': (
    <>
      <Shadow y={88} rx={38} />
      <E f={K.white} x={40} y={66} rx={30} ry={12} />
      <g className="a-bob">
        <E f={K.white} x={36} y={62} rx={14} ry={9} />
        <C f={K.mustard} x={36} y={62} r={5} />
        <R f={K.tan} x="52" y="54" w="16" h="14" r="3" />
      </g>
      <R f={K.coral} x="72" y="46" w="16" h="22" r="3" />
      <B c={K.coral} w={3} d="M88 52 C94 52 94 62 88 62" />
      <g className="a-steam">
        <B c={K.grey} w={2.5} o={0.6} d="M78 40 C76 36 80 34 78 30" />
      </g>
    </>
  ),
  'to-go-to-work': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.greyD} x="56" y="16" w="30" h="72" r="2" />
      {[24, 36, 48, 60].map((y) =>
        [62, 74].map((x) => <R key={x + '-' + y} f={K.mustard} x={x} y={y} w="7" h="7" r="1" />),
      )}
      <g className="a-step">
        <C f={K.skin} x={28} y={34} r={8} />
        <R f={K.navy} x="20" y="42" w="16" h="24" r="6" />
        <B c={K.navy} w={4} d="M24 66 L20 84 M32 66 L36 84" />
        <R f={K.brown} x="36" y="56" w="12" h="10" r="2" />
      </g>
    </>
  ),
  'to-come-home': (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.cream} x="44" y="44" w="44" h="42" />
      <P f={K.red} d="M38 46 L66 20 L94 46 Z" />
      <R f={K.brownD} x="58" y="62" w="14" h="24" />
      <R f={K.mustard} x="76" y="54" w="8" h="8" r="1" className="a-pulse" />
      <g className="a-arrive">
        <C f={K.skin} x={24} y={44} r={8} />
        <R f={K.green} x="16" y="52" w="16" h="22" r="6" />
        <B c={K.navy} w={4} d="M20 74 L18 86 M28 74 L30 86" />
      </g>
    </>
  ),
  'to-cook-dinner': (
    <>
      <R f={K.navy} x="0" y="0" w="96" h="40" o={0.25} />
      <P f={K.mustard} d="M80 8 C74 10 74 18 80 20 C76 22 70 18 70 14 C70 8 76 6 80 8 Z" />
      <R f={K.greyD} x="10" y="68" w="76" h="20" r="2" />
      <C f={K.navy} x={32} y={70} r={8} />
      <C f={K.navy} x={64} y={70} r={8} />
      <g className="a-rock">
        <P f={K.red} d="M18 50 H48 V62 C48 66 44 68 40 68 H26 C22 68 18 66 18 62 Z" />
        <R f={K.redD} x="16" y="46" w="34" h="6" r="2" />
      </g>
      <g className="a-steam">
        <B c={K.grey} w={3} o={0.6} d="M28 40 C24 34 32 30 28 24 M40 40 C36 34 44 30 40 24" />
      </g>
    </>
  ),
  'to-go-to-bed': (
    <>
      <R f={K.navy} x="0" y="0" w="96" h="96" o={0.15} />
      <Shadow y={88} rx={40} />
      <R f={K.brown} x="6" y="46" w="10" h="40" r="2" />
      <R f={K.brown} x="80" y="58" w="10" h="28" r="2" />
      <R f={K.white} x="16" y="58" w="64" h="16" r="3" />
      <R f={K.purple} x="34" y="54" w="46" h="20" r="4" />
      <R f={K.white} x="18" y="50" w="18" h="10" r="4" />
      <C f={K.skin} x={28} y={50} r={7} />
      <g className="a-float">
        <B c={K.navy} w={2} d="M44 30 H52 L44 38 H52 M58 20 H64 L58 26 H64" />
      </g>
    </>
  ),
};

export { flagPole, bands };
