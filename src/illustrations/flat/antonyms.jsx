import { K, P, C, R, B, Shadow } from './kit.jsx';

// Drawings for the words that came with the Antonyms section (each one's opposite already
// had a picture). Same flat style as the rest: solid shapes, no outlines.

// A small house front with a wide open doorway, used by inside and outside.
const House = () => (
  <>
    <P f={K.coral} d="M10 44 L42 16 L74 44 Z" />
    <P f={K.redD} d="M42 16 L74 44 H62 Z" o={0.35} />
    <R f={K.cream} x="16" y="42" w="52" h="46" r="2" />
    <R f={K.shade} x="54" y="42" w="14" h="46" />
    <R f={K.navy} x="28" y="54" w="28" h="34" r="3" o={0.85} />
  </>
);

// A green arrow, pointing up (dir = -1) or down (dir = 1), centred on x.
const Arrow = ({ x, y, dir = 1, f = K.green }) => (
  <>
    <R f={f} x={x - 3} y={dir > 0 ? y : y - 14} w="6" h="16" r="2" />
    <P f={f} d={`M${x - 9} ${y + dir * 14} L${x} ${y + dir * 24} L${x + 9} ${y + dir * 14} Z`} />
  </>
);

export default {
  low: (
    <>
      <Shadow y={90} rx={40} />
      <R f={K.greyD} x="12" y="68" w="72" h="22" r="2" />
      {[18, 34, 50, 66].map((x) => (
        <R key={x} f={K.mustard} x={x} y="74" w="10" h="6" r="1" />
      ))}
      <R f={K.cream} x="80" y="52" w="10" h="38" r="2" o={0.7} />
      <g className="a-bob">
        <Arrow x={48} y={22} dir={1} />
      </g>
    </>
  ),
  thick: (
    <>
      <Shadow y={88} rx={32} />
      <R f={K.grey} x="12" y="18" w="6" h="66" r="3" o={0.6} />
      <g className="a-sway">
        <R f={K.coral} x="32" y="18" w="46" h="66" r="8" />
        <R f={K.redD} x="64" y="18" w="14" h="66" r="0" o={0.25} />
      </g>
      <B c={K.navy} w={1.5} d="M32 10 H78 M32 7 V13 M78 7 V13" />
    </>
  ),
  inside: (
    <>
      <Shadow y={90} rx={40} />
      <House />
      <g className="a-bounce">
        <C f={K.mustard} x={42} y={78} r={9} />
        <C f={K.white} x={39} y={75} r={2.5} o={0.5} />
      </g>
    </>
  ),
  outside: (
    <>
      <Shadow y={90} rx={42} />
      <House />
      <g className="a-bounce">
        <C f={K.mustard} x={83} y={79} r={9} />
        <C f={K.white} x={80} y={76} r={2.5} o={0.5} />
      </g>
    </>
  ),
  'to-cry': (
    <>
      <Shadow y={90} rx={30} />
      <C f={K.mustard} x={48} y={46} r={34} />
      <R f={K.navy} x="30" y="34" w="10" h="3.5" r="1.75" transform="rotate(-16 35 36)" />
      <R f={K.navy} x="56" y="34" w="10" h="3.5" r="1.75" transform="rotate(16 61 36)" />
      <C f={K.navy} x={36} y={44} r={3.2} />
      <C f={K.navy} x={60} y={44} r={3.2} />
      <P f={K.navy} d="M34 68 C38 58 58 58 62 68 C58 64 38 64 34 68 Z" />
      <g className="a-drip">
        <P f={K.sky} d="M34 50 C30 58 30 62 34 62 C38 62 38 58 34 50 Z" />
        <P f={K.sky} d="M62 50 C58 58 58 62 62 62 C66 62 66 58 62 50 Z" />
      </g>
    </>
  ),
  'to-win': (
    <>
      <Shadow y={90} rx={26} />
      <P f={K.mustard} d="M28 12 H68 V34 C68 48 58 56 48 56 C38 56 28 48 28 34 Z" />
      <P f={K.mustardD} d="M56 12 H68 V34 C68 46 60 54 52 56 C58 48 58 40 56 12 Z" />
      <B c={K.mustard} w={5} d="M28 20 C14 20 14 38 30 40 M68 20 C82 20 82 38 66 40" />
      <R f={K.mustardD} x="44" y="54" w="8" h="16" />
      <R f={K.navy} x="32" y="70" w="32" h="14" r="3" />
      <R f={K.mustard} x="40" y="74" w="16" h="5" r="1.5" />
      <g className="a-twinkle">
        <P f={K.white} d="M40 22 L42 28 L48 30 L42 32 L40 38 L38 32 L32 30 L38 28 Z" o={0.8} />
        <P f={K.mustard} d="M84 8 L86 13 L91 15 L86 17 L84 22 L82 17 L77 15 L82 13 Z" />
        <P f={K.mustard} d="M12 52 L13.5 56 L17.5 57.5 L13.5 59 L12 63 L10.5 59 L6.5 57.5 L10.5 56 Z" />
      </g>
    </>
  ),
  'to-push': (
    <>
      <Shadow y={90} rx={42} />
      <g className="a-nudge">
        <R f={K.tan} x="40" y="44" w="44" h="44" r="3" />
        <R f={K.brown} x="40" y="44" w="44" h="8" o={0.5} />
        <B c={K.brownD} w={1.5} d="M44 56 L80 84 M80 56 L44 84" o={0.5} />
        <R f={K.skin} x="20" y="58" w="20" h="20" r="7" />
        <R f={K.skinD} x="22" y="54" w="8" h="10" r="4" />
        <R f={K.sky} x="4" y="62" w="18" h="12" r="3" />
      </g>
      <R f={K.green} x="44" y="20" w="26" h="6" r="2" />
      <P f={K.green} d="M68 13 L80 23 L68 33 Z" />
    </>
  ),
  'to-pull': (
    <>
      <Shadow y={90} rx={42} />
      <g className="a-nudge">
        <R f={K.red} x="44" y="56" w="44" h="22" r="3" />
        <R f={K.redD} x="44" y="56" w="44" h="6" o={0.4} />
        <C f={K.navy} x={54} y={82} r={6} />
        <C f={K.navy} x={78} y={82} r={6} />
        <C f={K.grey} x={54} y={82} r={2} />
        <C f={K.grey} x={78} y={82} r={2} />
        <B c={K.brown} w={3} d="M44 64 C34 64 28 58 18 58" />
        <R f={K.skin} x="6" y="50" w="16" h="16" r="6" />
      </g>
      <R f={K.green} x="26" y="20" w="26" h="6" r="2" />
      <P f={K.green} d="M28 13 L16 23 L28 33 Z" />
    </>
  ),
  'to-finish': (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.greyD} x="20" y="10" w="5" h="80" r="2" />
      <g className="a-flag">
        <R f={K.white} x="25" y="12" w="54" h="36" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) =>
            (row + col) % 2 === 0 ? (
              <R key={`${row}-${col}`} f={K.navy} x={25 + col * 9} y={12 + row * 12} w="9" h="12" />
            ) : null,
          ),
        )}
      </g>
      <C f={K.green} x={66} y={70} r={14} />
      <B c={K.white} w={4} d="M59 70 L64 75 L73 64" />
    </>
  ),
};
