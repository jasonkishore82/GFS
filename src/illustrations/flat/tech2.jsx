import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Twenty more technology words.
const phone = (screen) => (
  <>
    <Shadow y={90} rx={22} />
    <R f={K.navy} x="28" y="8" w="40" h="78" r="7" />
    <R f={K.skyL} x="31" y="15" w="34" h="62" r="2" />
    {screen}
    <R f={K.greyD} x="42" y="80" w="12" h="2.5" r="1.2" />
  </>
);

export default {
  screen: (
    <>
      <Shadow y={88} rx={26} />
      <R f={K.navy} x="10" y="14" w="76" h="50" r="4" />
      <R f={K.sky} x="14" y="18" w="68" h="42" r="2" />
      <g className="a-pulse">
        <P f={K.green} d="M14 60 L36 38 L50 50 L62 40 L82 56 V60 Z" />
        <C f={K.mustard} x={68} y={28} r={5} />
      </g>
      <R f={K.greyD} x="42" y="64" w="12" h="14" />
      <R f={K.greyD} x="30" y="78" w="36" h="6" r="3" />
    </>
  ),
  'computer-mouse': (
    <>
      <Shadow y={88} rx={22} />
      <B c={K.greyD} w={3} d="M48 20 C48 10 60 8 64 4" />
      <g className="a-nudge">
        <R f={K.white} x="30" y="20" w="36" h="64" r="18" />
        <R f={K.grey} x="30" y="20" w="36" h="64" r="18" o={0.35} />
        <P f={K.white} d="M30 44 V38 C30 28 38 20 47 20 V44 Z" />
        <B c={K.greyD} w={1.5} d="M48 20 V44 M30 44 H66" />
        <R f={K.navy} x="45" y="28" w="6" h="10" r="3" />
      </g>
    </>
  ),
  printer: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.white} x="28" y="10" w="40" h="22" r="1" />
      <R f={K.greyD} x="12" y="30" w="72" h="34" r="5" />
      <R f={K.grey} x="12" y="30" w="72" h="8" r="4" />
      <C f={K.green} x={74} y={44} r={3} className="a-pulse" />
      <R f={K.navy} x="22" y="54" w="52" h="6" r="2" />
      <g className="a-arrive">
        <R f={K.white} x="28" y="58" w="40" h="28" r="1" />
        <B c={K.sky} w={2.5} d="M34 66 H60 M34 72 H54 M34 78 H58" />
      </g>
    </>
  ),
  headphones: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bob">
        <B c={K.navy} w={7} d="M20 62 V48 C20 26 76 26 76 48 V62" />
        <R f={K.coral} x="12" y="52" w="18" h="30" r="7" />
        <R f={K.coral} x="66" y="52" w="18" h="30" r="7" />
        <R f={K.redD} x="24" y="56" w="6" h="22" r="3" />
        <R f={K.redD} x="66" y="56" w="6" h="22" r="3" />
      </g>
    </>
  ),
  speaker: (
    <>
      <Shadow y={88} rx={26} />
      <R f={K.navy} x="26" y="10" w="44" h="76" r="6" />
      <C f={K.greyD} x={48} y={30} r={9} />
      <C f={K.navy} x={48} y={30} r={4} />
      <g className="a-pulse">
        <C f={K.greyD} x={48} y={62} r={16} />
        <C f={K.grey} x={48} y={62} r={10} />
        <C f={K.navy} x={48} y={62} r={4} />
      </g>
      <g className="a-ripple">
        <B c={K.sky} w={2.5} d="M76 50 C82 56 82 68 76 74 M82 44 C92 54 92 70 82 80" />
      </g>
    </>
  ),
  battery: (
    <>
      <Shadow y={84} rx={34} />
      <R f={K.navy} x="12" y="30" w="66" h="38" r="6" />
      <R f={K.navy} x="78" y="41" w="8" h="16" r="2" />
      <R f={K.white} x="17" y="35" w="56" h="28" r="3" />
      <g className="a-grow" style={{ transformBox: 'view-box', transformOrigin: '19px 49px' }}>
        <R f={K.green} x="19" y="37" w="38" h="24" r="2" />
      </g>
      <P f={K.white} d="M38 38 L30 51 H36 L33 60 L43 46 H37 Z" />
    </>
  ),
  cable: (
    <>
      <g className="a-sway">
        <B c={K.navy} w={5} d="M10 80 C30 80 20 40 48 46 C70 50 58 20 74 18" />
      </g>
      <R f={K.greyD} x="70" y="6" w="14" h="16" r="3" transform="rotate(20 77 14)" />
      <R f={K.grey} x="74" y="0" w="6" h="8" r="1" transform="rotate(20 77 14)" />
      <R f={K.greyD} x="2" y="74" w="12" h="12" r="3" />
    </>
  ),
  website: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.white} x="10" y="14" w="76" h="66" r="5" />
      <R f={K.grey} x="10" y="14" w="76" h="12" r="5" />
      <R f={K.grey} x="10" y="22" w="76" h="4" />
      <C f={K.red} x={18} y={20} r={2.5} />
      <C f={K.mustard} x={26} y={20} r={2.5} />
      <C f={K.green} x={34} y={20} r={2.5} />
      <R f={K.white} x="42" y="17" w="38" h="6" r="3" />
      <g className="a-pulse">
        <R f={K.sky} x="16" y="32" w="64" h="18" r="2" />
      </g>
      <R f={K.coral} x="16" y="56" w="20" h="18" r="2" />
      <B c={K.grey} w={3} d="M42 58 H78 M42 66 H72 M42 72 H76" />
    </>
  ),
  app: phone(
    <>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <R
            key={r + '-' + c}
            f={[K.coral, K.green, K.mustard, K.purple, K.sky, K.orange, K.blue, K.red, K.sage][r * 3 + c]}
            x={34 + c * 10}
            y={20 + r * 11}
            w="8"
            h="8"
            r="2.5"
            className={r === 1 && c === 1 ? 'a-bounce' : ''}
          />
        )),
      )}
    </>,
  ),
  video: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.red} x="10" y="18" w="76" h="56" r="12" />
      <g className="a-pulse">
        <P f={K.white} d="M40 32 L62 46 L40 60 Z" />
      </g>
    </>
  ),
  photo: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-tilt">
        <R f={K.white} x="16" y="14" w="64" h="70" r="3" />
        <R f={K.skyL} x="22" y="20" w="52" h="46" r="1" />
        <P f={K.green} d="M22 66 L38 44 L50 58 L58 50 L74 66 Z" />
        <C f={K.mustard} x={62} y={32} r={6} />
      </g>
    </>
  ),
  file: (
    <>
      <Shadow y={90} rx={24} />
      <P f={K.white} d="M24 8 H58 L74 24 V86 H24 Z" />
      <P f={K.grey} d="M58 8 V24 H74 Z" />
      <B c={K.sky} w={3} d="M32 40 H64 M32 50 H60 M32 60 H64 M32 70 H52" />
      <g className="a-bob">
        <R f={K.blue} x="44" y="72" w="40" h="16" r="4" />
        <B c={K.white} w={2.5} d="M52 80 H76" />
      </g>
    </>
  ),
  wifi: (
    <>
      <Shadow y={88} rx={24} />
      <C f={K.blue} x={48} y={74} r={6} />
      <g className="a-pulse">
        <B c={K.blue} w={7} d="M34 60 C42 52 54 52 62 60" />
      </g>
      <g className="a-pulse" style={{ animationDelay: '0.3s' }}>
        <B c={K.sky} w={7} d="M22 48 C36 34 60 34 74 48" />
      </g>
      <g className="a-pulse" style={{ animationDelay: '0.6s' }}>
        <B c={K.skyL} w={7} d="M10 36 C30 16 66 16 86 36" />
      </g>
    </>
  ),
  robot: (
    <>
      <Shadow y={90} rx={26} />
      <g className="a-bob">
        <B c={K.greyD} w={3} d="M48 16 V8" />
        <C f={K.red} x={48} y={7} r={3.5} className="a-pulse" />
        <R f={K.grey} x="28" y="16" w="40" h="28" r="6" />
        <R f={K.navy} x="32" y="22" w="32" h="14" r="5" />
        <C f={K.sky} x={41} y={29} r={3.5} />
        <C f={K.sky} x={55} y={29} r={3.5} />
        <R f={K.greyD} x="22" y="26" w="6" h="10" r="2" />
        <R f={K.greyD} x="68" y="26" w="6" h="10" r="2" />
        <R f={K.sky} x="30" y="48" w="36" h="28" r="5" />
        <R f={K.white} x="38" y="54" w="20" h="10" r="2" />
        <C f={K.mustard} x={42} y={70} r={2.5} />
        <C f={K.coral} x={54} y={70} r={2.5} />
        <B c={K.greyD} w={5} d="M30 54 L18 66 M66 54 L78 46" />
        <B c={K.greyD} w={5} d="M40 76 V86 M56 76 V86" />
      </g>
    </>
  ),
  smartwatch: (
    <>
      <Shadow y={90} rx={18} />
      <R f={K.purple} x="36" y="4" w="24" h="88" r="6" />
      <R f={K.navy} x="26" y="28" w="44" h="40" r="10" />
      <R f={K.green} x="31" y="33" w="34" h="30" r="6" />
      <g className="a-pulse">
        <B c={K.white} w={2.5} d="M34 48 H40 L44 40 L50 56 L54 48 H62" />
      </g>
      <R f={K.greyD} x="70" y="42" w="4" h="12" r="2" />
    </>
  ),
  microphone: (
    <>
      <Shadow y={90} rx={22} />
      <R f={K.greyD} x="46" y="62" w="4" h="22" />
      <R f={K.navy} x="32" y="82" w="32" h="6" r="3" />
      <B c={K.greyD} w={3} d="M30 44 C30 66 66 66 66 44" />
      <g className="a-bob">
        <R f={K.navy} x="36" y="10" w="24" h="44" r="12" />
        <L c={K.greyD} w={1.5} d="M38 22 H58 M38 28 H58 M38 34 H58" />
      </g>
    </>
  ),
  'video-call': (
    <>
      <Shadow y={88} rx={36} />
      <R f={K.navy} x="8" y="14" w="80" h="56" r="5" />
      <R f={K.skyL} x="12" y="18" w="72" h="48" r="2" />
      <g className="a-wave">
        <C f={K.skin} x={48} y={36} r={10} />
        <P f={K.brownD} d="M38 34 C38 22 58 22 58 34 C54 30 42 30 38 34 Z" />
        <P f={K.coral} d="M30 66 C30 54 38 50 48 50 C58 50 66 54 66 66 Z" />
      </g>
      <R f={K.white} x="64" y="46" w="16" h="16" r="2" />
      <C f={K.skin} x={72} y={52} r={3.5} />
      <R f={K.sage} x="67" y="56" w="10" h="6" r="2" />
      <R f={K.red} x="40" y="74" w="16" h="8" r="4" />
    </>
  ),
  selfie: (
    <>
      <Shadow y={90} rx={30} />
      <C f={K.skin} x={34} y={44} r={12} />
      <P f={K.brownD} d="M22 42 C22 28 46 28 46 42 C42 36 26 36 22 42 Z" />
      <C f={K.navy} x={30} y={45} r={1.5} />
      <C f={K.navy} x={38} y={45} r={1.5} />
      <L c={K.navy} w={1.5} d="M30 50 Q34 53 38 50" />
      <P f={K.green} d="M14 88 C14 66 22 60 34 60 C46 60 54 66 54 88 Z" />
      <B c={K.skin} w={6} d="M50 70 L66 48" />
      <g className="a-tilt">
        <R f={K.navy} x="60" y="18" w="20" h="34" r="4" />
        <R f={K.sky} x="62" y="22" w="16" h="24" r="1" />
        <C f={K.mustard} x={70} y={20} r={1.5} className="a-twinkle" />
      </g>
    </>
  ),
  'to-download': (
    <>
      <Shadow y={88} rx={30} />
      <P f={K.sky} d="M24 52 C12 52 10 36 22 34 C22 20 40 16 46 26 C52 14 72 16 72 30 C84 30 86 52 72 52 Z" />
      <g className="a-bob">
        <R f={K.blue} x="44" y="32" w="8" h="26" r="2" />
        <P f={K.blue} d="M34 56 L48 72 L62 56 Z" />
      </g>
      <R f={K.navy} x="28" y="78" w="40" h="6" r="3" />
    </>
  ),
  'to-search': (
    <>
      <Shadow y={88} rx={32} />
      <R f={K.white} x="8" y="20" w="80" h="18" r="9" />
      <R f={K.grey} x="8" y="20" w="80" h="18" r="9" o={0.4} />
      <B c={K.greyD} w={3} d="M18 29 H50" />
      <g className="a-nudge">
        <C f={K.skyL} x={60} y={60} r={14} />
        <C f="none" x={60} y={60} r={14} />
        <B c={K.navy} w={5} d="M60 60 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0" />
        <B c={K.navy} w={7} d="M70 70 L82 82" />
      </g>
    </>
  ),
};
