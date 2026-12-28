import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// Verbs added on Dec 28: to need, to make, to live, to like (Verbs section) and to ask (Day 9).
export default {
  'to-need': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.navy} x="26" y="14" w="34" h="66" r="6" />
      <R f={K.skyL} x="29" y="20" w="28" h="52" r="2" />
      <R f={K.white} x="34" y="34" w="18" h="26" r="2" />
      <R f={K.white} x="40" y="31" w="6" h="4" r="1" />
      <g className="a-pulse">
        <R f={K.red} x="36" y="53" w="14" h="5" r="1" />
      </g>
      <B c={K.greyD} w={4} d="M86 86 C86 70 74 70 70 62" />
      <R f={K.grey} x="62" y="52" w="14" h="12" r="2" />
      <R f={K.greyD} x="65" y="46" w="3" h="7" />
      <R f={K.greyD} x="71" y="46" w="3" h="7" />
    </>
  ),
  'to-make': (
    <>
      <Shadow y={88} rx={34} />
      <P f={K.coral} d="M22 54 L48 34 L74 54 Z" />
      <R f={K.tan} x="28" y="54" w="40" h="30" r="2" />
      <C f={K.brownD} x={48} y={66} r={6} />
      <R f={K.brown} x="46" y="84" w="4" h="4" />
      <B c={K.brownD} w={2} d="M54 74 H62" />
      <g className="a-poke">
        <R f={K.brown} x="70" y="22" w="5" h="30" r="2" transform="rotate(35 72 37)" />
        <R f={K.greyD} x="66" y="14" w="20" h="9" r="2" transform="rotate(35 76 18)" />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d="M80 46 L82 50 L86 51 L82 52 L80 56 L78 52 L74 51 L78 50 Z" />
      </g>
    </>
  ),
  'to-live': (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.green} x="8" y="80" w="80" h="6" r="3" />
      <R f={K.brownD} x="62" y="20" w="8" h="16" />
      <g className="a-smoke">
        <C f={K.grey} x={66} y={14} r={3} o={0.7} />
        <C f={K.grey} x={70} y={8} r={2.4} o={0.5} />
      </g>
      <P f={K.red} d="M14 46 L48 18 L82 46 Z" />
      <R f={K.cream} x="20" y="44" w="56" h="38" />
      <R f={K.mustard} x="26" y="52" w="20" h="16" r="1" />
      <Bust x={36} y={58} s={0.3} hair={K.navy} shirt={K.coral} blink={false} />
      <R f={K.brown} x="54" y="56" w="14" h="26" r="1" />
      <C f={K.mustard} x={64} y={70} r={1.4} />
      <g className="a-pulse">
        <P f={K.coral} d="M48 40 C42 35 44 30 48 33 C52 30 54 35 48 40 Z" />
      </g>
    </>
  ),
  'to-like': (
    <>
      <Shadow y={88} rx={26} />
      <g className="a-bounce">
        <R f={K.skin} x="28" y="44" w="36" h="34" r="8" />
        <R f={K.skinD} x="28" y="52" w="10" h="6" r="3" />
        <R f={K.skinD} x="28" y="60" w="10" h="6" r="3" />
        <R f={K.skinD} x="28" y="68" w="10" h="6" r="3" />
        <P f={K.skin} d="M46 46 L50 22 C51 16 60 16 60 24 L58 46 Z" />
        <R f={K.blue} x="60" y="46" w="12" h="34" r="3" />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d="M24 22 L26 27 L31 28 L26 29 L24 34 L22 29 L17 28 L22 27 Z" />
        <P f={K.mustardD} d="M76 24 L77.5 28 L81 29 L77.5 30 L76 34 L74.5 30 L71 29 L74.5 28 Z" />
      </g>
    </>
  ),
  'to-ask': (
    <>
      <Shadow y={88} rx={30} />
      <Bust x={36} y={52} s={0.68} hair={K.brownD} shirt={K.sage} style="long" />
      <g className="a-bob">
        <R f={K.white} x="54" y="12" w="34" h="28" r="8" />
        <P f={K.white} d="M58 36 L52 46 L66 38 Z" />
        <B c={K.blue} w={4.5} d="M65 21 C65 15 77 15 77 21 C77 26 71 26 71 31" />
        <C f={K.blue} x={71} y={36} r={2.4} />
      </g>
    </>
  ),
  'to-pay': (
    <>
      <Shadow y={88} rx={30} />
      <R f={K.navy} x="30" y="30" w="36" h="54" r="6" />
      <R f={K.skyL} x="35" y="36" w="26" h="16" r="2" />
      <g className="a-pulse">
        <C f={K.green} x={48} y={44} r={6} />
        <B c={K.white} w={2.4} d="M45 44 L47.5 46.5 L51.5 41.5" />
      </g>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <R key={`${r}${c}`} f={K.greyD} x={36 + c * 9} y={58 + r * 8} w={6} h={5} r={1} />))}
      <g className="a-nudge">
        <R f={K.mustard} x="56" y="14" w="32" h="20" r="3" transform="rotate(-18 72 24)" />
        <R f={K.mustardD} x="58" y="18" w="28" h="4" transform="rotate(-18 72 24)" />
        <R f={K.white} x="60" y="26" w="8" h="5" r="1" transform="rotate(-18 72 24)" />
      </g>
    </>
  ),
};

export const badges = {};
