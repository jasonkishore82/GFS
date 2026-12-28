import { K, P, C, E, R, L, B, Shadow, Bust } from './kit.jsx';

// Romance section: love, dates and weddings, kept sweet and greeting-card style.

// A heart centred on (x, y), s = 1 is 68 wide and 62 tall.
const heart = (x, y, s = 1) => {
  const a = (dx, dy) => `${x + dx * s} ${y + dy * s}`;
  return `M${a(0, 31)} C${a(-18, 17)} ${a(-34, 5)} ${a(-34, -13)} C${a(-34, -23)} ${a(-26, -31)} ${a(-16, -31)} C${a(-8, -31)} ${a(-3, -26)} ${a(0, -21)} C${a(3, -26)} ${a(8, -31)} ${a(16, -31)} C${a(26, -31)} ${a(34, -23)} ${a(34, -13)} C${a(34, 5)} ${a(18, 17)} ${a(0, 31)} Z`;
};
// The right half of the same heart, for a hard-edged shade.
const heartR = (x, y, s = 1) => {
  const a = (dx, dy) => `${x + dx * s} ${y + dy * s}`;
  return `M${a(0, 31)} C${a(18, 17)} ${a(34, 5)} ${a(34, -13)} C${a(34, -23)} ${a(26, -31)} ${a(16, -31)} C${a(8, -31)} ${a(3, -26)} ${a(0, -21)} Z`;
};
// A four-point sparkle.
const star = (x, y, r) => {
  const i = r / 4;
  return `M${x} ${y - r} L${x + i} ${y - i} L${x + r} ${y} L${x + i} ${y + i} L${x} ${y + r} L${x - i} ${y + i} L${x - r} ${y} L${x - i} ${y - i} Z`;
};
// A flat ring (annulus), drawn with fillRule evenodd.
const ring = (x, y, ro, ri) =>
  `M${x - ro} ${y} A${ro} ${ro} 0 1 0 ${x + ro} ${y} A${ro} ${ro} 0 1 0 ${x - ro} ${y} Z M${x - ri} ${y} A${ri} ${ri} 0 1 0 ${x + ri} ${y} A${ri} ${ri} 0 1 0 ${x - ri} ${y} Z`;
// A piece of a ring between two angles (degrees, y down).
const arc = (x, y, ro, ri, a1, a2) => {
  const pt = (r, a) => `${(x + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(y + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M${pt(ro, a1)} A${ro} ${ro} 0 0 1 ${pt(ro, a2)} L${pt(ri, a2)} A${ri} ${ri} 0 0 0 ${pt(ri, a1)} Z`;
};

export default {
  love: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bob">
        <P f={K.red} d={heart(38, 44, 0.78)} />
        <P f={K.redD} d={heartR(38, 44, 0.78)} o={0.45} />
        <P f={K.rose} d={heart(58, 56, 0.66)} />
        <P f={K.coral} d={heartR(58, 56, 0.66)} o={0.45} />
        <E f={K.white} x={24} y={34} rx={3} ry={5} o={0.6} />
        <E f={K.white} x={46} y={48} rx={2.5} ry={4} o={0.6} />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d={star(80, 18, 8)} />
        <P f={K.mustardD} d={star(14, 70, 5)} />
        <P f={K.mustard} d={star(66, 10, 4)} />
      </g>
    </>
  ),
  heart: (
    <>
      <C f={K.pink} x={48} y={46} r={40} />
      <Shadow y={90} rx={24} />
      <g className="a-pulse">
        <P f={K.red} d={heart(48, 48, 0.92)} />
        <P f={K.redD} d={heartR(48, 48, 0.92)} />
        <E f={K.white} x={30} y={34} rx={4} ry={7} o={0.6} />
        <C f={K.white} x={30} y={46} r={2} o={0.6} />
      </g>
    </>
  ),
  date: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="58" />
      <R f={K.white} x="62" y="8" w="26" h="24" r="2" />
      <R f={K.sky} x="65" y="11" w="20" h="18" />
      <R f={K.white} x="74" y="11" w="2" h="18" />
      <B d="M48 64 V88" c={K.brownD} w={5} />
      <E f={K.brownD} x={48} y={89} rx={12} ry={3} />
      <E f={K.brown} x={48} y={62} rx={40} ry={7} />
      <E f={K.tan} x={48} y={60} rx={40} ry={6} />
      <E f={K.white} x={30} y={58} rx={11} ry={3} />
      <R f={K.coral} x="23" y="42" w="14" h="15" r="3" />
      <B d="M37 46 C42 46 42 53 37 53" c={K.coral} w={2.5} />
      <E f={K.brownD} x={30} y={43} rx={6} ry={1.6} />
      <E f={K.white} x={66} y={58} rx={11} ry={3} />
      <R f={K.sky} x="59" y="42" w="14" h="15" r="3" />
      <B d="M59 46 C54 46 54 53 59 53" c={K.sky} w={2.5} />
      <E f={K.brownD} x={66} y={43} rx={6} ry={1.6} />
      <g className="a-steam">
        <B c={K.white} w={2} d="M30 38 C28 34 32 32 30 28 M66 38 C64 34 68 32 66 28" />
      </g>
      <g className="a-float">
        <P f={K.red} d={heart(48, 26, 0.26)} />
      </g>
    </>
  ),
  hug: (
    <>
      <g transform="rotate(10 34 84)">
        <Bust x={34} y={46} s={0.78} hair={K.brownD} shirt={K.sage} style="long" blink={false} />
      </g>
      <g transform="rotate(-10 62 84)">
        <Bust x={62} y={46} s={0.78} hair={K.navy} shirt={K.blue} style="short" blink={false} />
      </g>
      <B d="M70 76 C58 72 44 70 26 72" c={K.blue} w={6} />
      <C f={K.skin} x={25} y={72} r={3.5} />
      <g className="a-pulse">
        <P f={K.red} d={heart(48, 18, 0.3)} />
        <P f={K.redD} d={heartR(48, 18, 0.3)} o={0.45} />
      </g>
    </>
  ),
  kiss: (
    <>
      <Shadow y={88} rx={28} />
      <P f={K.redD} d="M16 58 C22 46 30 42 36 43 C41 44 44 46 46 48 C48 46 51 44 56 43 C62 42 70 46 76 58 Z" />
      <P f={K.red} d="M16 58 H76 C70 72 60 78 46 78 C32 78 22 72 16 58 Z" />
      <L d="M18 58 C32 60 60 60 74 58" c={K.redD} w={2} />
      <E f={K.white} x={38} y={67} rx={7} ry={2.5} o={0.45} />
      <g className="a-float">
        <P f={K.rose} d={heart(74, 26, 0.3)} />
        <P f={K.coral} d={heartR(74, 26, 0.3)} o={0.5} />
        <P f={K.pink} d={heart(58, 14, 0.18)} />
      </g>
    </>
  ),
  bouquet: (
    <>
      <Shadow y={90} rx={18} />
      <P f={K.green} d="M28 40 C22 30 24 22 30 20 C32 28 34 34 34 42 Z" />
      <P f={K.green} d="M68 40 C74 30 72 22 66 20 C64 28 62 34 62 42 Z" />
      <g className="a-sway">
        <C f={K.coral} x={36} y={30} r={9} />
        <C f={K.red} x={36} y={30} r={3.5} />
        <C f={K.lilac} x={60} y={30} r={9} />
        <C f={K.purple} x={60} y={30} r={3.5} />
        <C f={K.rose} x={48} y={20} r={9} />
        <C f={K.coral} x={48} y={20} r={3.5} />
        <C f={K.mustard} x={48} y={38} r={8} />
        <C f={K.mustardD} x={48} y={38} r={3} />
        <C f={K.white} x={28} y={42} r={5} />
        <C f={K.white} x={68} y={42} r={5} />
      </g>
      <P f={K.skyL} d="M22 44 H74 L54 88 H42 Z" />
      <P f={K.sky} d="M48 44 H74 L54 88 H48 Z" o={0.6} />
      <P f={K.red} d="M48 62 C40 54 32 56 34 62 C32 68 40 70 48 62 Z" />
      <P f={K.red} d="M48 62 C56 54 64 56 62 62 C64 68 56 70 48 62 Z" />
      <B d="M46 64 L40 76 M50 64 L56 76" c={K.redD} w={3} />
      <C f={K.redD} x={48} y={62} r={3.5} />
    </>
  ),
  rose: (
    <>
      <Shadow y={90} rx={16} />
      <g className="a-sway">
        <B d="M48 44 C46 58 50 70 48 88" c={K.greenD} w={4} />
        <P f={K.green} d="M47 62 C38 52 26 54 22 58 C30 66 40 66 47 62 Z" />
        <P f={K.green} d="M49 74 C58 64 70 66 74 70 C66 78 56 78 49 74 Z" />
        <P f={K.greenD} d="M47 62 C38 58 30 58 22 58 C30 66 40 66 47 62 Z" o={0.5} />
        <P f={K.greenD} d="M44 48 L36 40 L44 44 Z M52 48 L60 40 L52 44 Z" />
        <P f={K.red} d="M30 26 C30 12 40 8 48 14 C56 8 66 12 66 26 C66 40 58 48 48 48 C38 48 30 40 30 26 Z" />
        <P f={K.redD} d="M48 48 C58 48 66 40 66 26 C66 18 62 14 58 13 C62 24 58 38 48 48 Z" o={0.6} />
        <P f={K.redD} d="M38 26 C38 18 46 16 50 20 C44 20 42 24 44 30 C46 34 52 34 54 28 C56 34 50 40 44 38 C40 36 38 32 38 26 Z" />
        <P f={K.coral} d="M33 30 C34 40 40 46 48 47 C40 42 36 36 33 30 Z" o={0.7} />
      </g>
    </>
  ),
  'love-letter': (
    <>
      <Shadow y={88} rx={34} />
      <g className="a-bob">
        <R f={K.white} x="12" y="28" w="72" h="50" r="3" />
        <P f={K.grey} d="M12 78 L44 54 H52 L84 78 Z" o={0.5} />
        <P f={K.rose} d="M12 31 C12 29 13 28 15 28 H81 C83 28 84 29 84 31 L48 60 Z" />
        <P f={K.coral} d="M84 31 L48 60 V52 L80 28 H81 C83 28 84 29 84 31 Z" o={0.4} />
        <P f={K.red} d={heart(48, 56, 0.3)} />
        <P f={K.redD} d={heartR(48, 56, 0.3)} o={0.5} />
      </g>
      <g className="a-float">
        <P f={K.rose} d={heart(78, 16, 0.18)} />
        <P f={K.coral} d={heart(66, 8, 0.12)} />
      </g>
    </>
  ),
  gift: (
    <>
      <Shadow y={88} rx={32} />
      <g className="a-bounce">
        <R f={K.purple} x="20" y="46" w="56" h="40" r="2" />
        <R f={K.navy} x="48" y="46" w="28" h="40" o={0.2} />
        <R f={K.lilac} x="16" y="36" w="64" h="14" r="2" />
        <R f={K.purple} x="48" y="36" w="32" h="14" o={0.25} />
        <R f={K.mustard} x="43" y="36" w="10" h="50" />
        <P f={K.mustard} d="M48 36 C40 22 26 22 28 30 C30 36 40 36 48 36 Z" />
        <P f={K.mustard} d="M48 36 C56 22 70 22 68 30 C66 36 56 36 48 36 Z" />
        <P f={K.mustardD} d="M48 36 C42 28 34 27 33 30 C38 31 43 33 48 36 Z" />
        <P f={K.mustardD} d="M48 36 C54 28 62 27 63 30 C58 31 53 33 48 36 Z" />
        <C f={K.mustardD} x={48} y={36} r={4} />
      </g>
    </>
  ),
  ring: (
    <>
      <Shadow y={90} rx={22} />
      <g className="a-bob">
        <P f={K.mustard} d={ring(48, 62, 24, 17)} fillRule="evenodd" />
        <P f={K.mustardD} d={arc(48, 62, 24, 17, 20, 160)} />
        <P f={K.white} d={arc(48, 62, 24, 17, 200, 235)} o={0.5} />
        <R f={K.mustardD} x="42" y="34" w="12" h="6" r="1" />
        <P f={K.skyL} d="M34 24 L40 14 H56 L62 24 L48 40 Z" />
        <P f={K.sky} d="M48 40 L62 24 H48 Z" />
        <P f={K.white} d="M40 14 H48 L44 24 H34 Z" />
        <L d="M34 24 H62" c={K.blue} w={1} o={0.5} />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d={star(72, 14, 7)} />
        <P f={K.mustard} d={star(22, 20, 4)} />
      </g>
    </>
  ),
  engagement: (
    <>
      <Shadow y={88} rx={34} />
      <P f={K.redD} d="M18 50 L24 18 C24 16 26 14 28 14 H68 C70 14 72 16 72 18 L78 50 Z" />
      <P f={K.coral} d="M24 46 L28 22 H68 L72 46 Z" />
      <R f={K.red} x="16" y="50" w="64" h="34" r="3" />
      <R f={K.redD} x="16" y="50" w="64" h="10" r="3" />
      <R f={K.redD} x="48" y="60" w="32" h="24" o={0.35} />
      <C f={K.mustardD} x={48} y={72} r={2.5} />
      <g className="a-bob">
        <P f={K.mustard} d={ring(48, 50, 11, 7.5)} fillRule="evenodd" />
        <P f={K.mustardD} d={arc(48, 50, 11, 7.5, 20, 160)} />
        <P f={K.skyL} d="M41 34 L44 29 H52 L55 34 L48 41 Z" />
        <P f={K.sky} d="M48 41 L55 34 H48 Z" />
        <P f={K.white} d="M44 29 H48 L46 34 H41 Z" />
      </g>
      <R f={K.redD} x="22" y="54" w="52" h="4" r="2" />
      <g className="a-twinkle">
        <P f={K.mustard} d={star(84, 22, 7)} />
        <P f={K.mustard} d={star(12, 30, 5)} />
        <P f={K.mustardD} d={star(64, 6, 4)} />
      </g>
    </>
  ),
  wedding: (
    <>
      <E f={K.grey} x={48} y={86} rx={38} ry={5} />
      <R f={K.greyD} x="12" y="80" w="72" h="5" r="2" />
      <R f={K.white} x="18" y="54" w="60" h="27" r="3" />
      <R f={K.grey} x="54" y="54" w="24" h="27" o={0.35} />
      <R f={K.rose} x="18" y="68" w="60" h="5" />
      {[24, 34, 44, 54, 64, 72].map((x) => (
        <C key={x} f={K.cream} x={x} y={58} r={2} />
      ))}
      <R f={K.white} x="30" y="34" w="36" h="21" r="3" />
      <R f={K.grey} x="52" y="34" w="14" h="21" o={0.35} />
      <R f={K.rose} x="30" y="45" w="36" h="4" />
      {[36, 44, 52, 60].map((x) => (
        <C key={x} f={K.cream} x={x} y={38} r={1.8} />
      ))}
      <g className="a-bob">
        <P f={K.red} d={heart(41, 24, 0.24)} />
        <P f={K.rose} d={heart(55, 22, 0.24)} />
        <P f={K.coral} d={heartR(55, 22, 0.24)} o={0.5} />
      </g>
    </>
  ),
  honeymoon: (
    <>
      <R f={K.coral} x="0" y="0" w="96" h="24" />
      <R f={K.orange} x="0" y="24" w="96" h="18" />
      <R f={K.mustard} x="0" y="42" w="96" h="14" />
      <C f={K.cream} x={40} y={56} r={14} className="a-pulse" />
      <R f={K.sky} x="0" y="56" w="96" h="14" />
      <B d="M10 61 H24 M50 64 H66" c={K.white} w={1.5} o={0.7} />
      <R f={K.tan} x="0" y="70" w="96" h="26" />
      <B d="M80 88 C80 70 76 50 70 34" c={K.brown} w={5} />
      <g className="a-sway">
        <P f={K.green} d="M70 34 C60 26 48 30 44 38 C54 34 62 34 70 34 Z" />
        <P f={K.green} d="M70 34 C80 24 92 26 94 34 C86 32 78 32 70 34 Z" />
        <P f={K.greenD} d="M70 34 C64 22 66 14 72 10 C72 18 72 26 70 34 Z" />
        <P f={K.greenD} d="M70 34 C78 38 84 46 84 52 C78 46 74 40 70 34 Z" />
        <P f={K.green} d="M70 34 C62 40 58 48 58 54 C64 46 66 40 70 34 Z" />
      </g>
      <R f={K.navy} x="18" y="62" w="12" h="6" r="2" />
      <R f={K.purple} x="10" y="66" w="38" h="24" r="4" />
      <R f={K.navy} x="29" y="66" w="19" h="24" r="4" o={0.2} />
      <R f={K.navy} x="16" y="66" w="3" h="24" o={0.5} />
      <R f={K.navy} x="39" y="66" w="3" h="24" o={0.5} />
      <C f={K.white} x={29} y={78} r={6} />
      <P f={K.red} d={heart(29, 78, 0.13)} />
    </>
  ),
  anniversary: (
    <>
      <Shadow y={90} rx={30} />
      <R f={K.white} x="18" y="22" w="60" h="64" r="4" />
      <R f={K.grey} x="18" y="76" w="60" h="10" r="4" o={0.5} />
      <R f={K.red} x="18" y="22" w="60" h="16" r="4" />
      <R f={K.red} x="18" y="32" w="60" h="6" />
      <R f={K.greyD} x="30" y="14" w="5" h="14" r="2.5" />
      <R f={K.greyD} x="61" y="14" w="5" h="14" r="2.5" />
      {[26, 38, 50, 62].map((x) => (
        <R key={x} f={K.grey} x={x} y="44" w="7" h="5" r="1" />
      ))}
      <g className="a-pulse">
        <P f={K.red} d={heart(41, 63, 0.32)} />
        <P f={K.rose} d={heart(55, 63, 0.32)} />
        <P f={K.coral} d={heartR(55, 63, 0.32)} o={0.5} />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d={star(84, 16, 6)} />
        <P f={K.mustardD} d={star(10, 46, 4)} />
      </g>
    </>
  ),
  'to-fall-in-love': (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-bounce">
        <C f={K.mustard} x={48} y={50} r={34} />
        <P f={K.mustardD} d="M48 84 C66 84 82 70 82 50 C82 46 81 42 80 39 C80 62 66 78 48 80 C36 80 26 74 20 66 C26 77 36 84 48 84 Z" o={0.5} />
        <g className="a-pulse">
          <P f={K.red} d={heart(35, 42, 0.3)} />
          <P f={K.red} d={heart(61, 42, 0.3)} />
          <E f={K.white} x={30} y={38} rx={1.6} ry={2.4} o={0.6} />
          <E f={K.white} x={56} y={38} rx={1.6} ry={2.4} o={0.6} />
        </g>
        <P f={K.navy} d="M34 60 H62 C62 70 56 74 48 74 C40 74 34 70 34 60 Z" />
        <P f={K.coral} d="M40 70 C44 66 52 66 56 70 C52 74 44 74 40 70 Z" />
        <C f={K.coral} x={24} y={56} r={4} o={0.6} />
        <C f={K.coral} x={72} y={56} r={4} o={0.6} />
      </g>
      <g className="a-float">
        <P f={K.rose} d={heart(82, 12, 0.16)} />
        <P f={K.coral} d={heart(14, 14, 0.12)} />
      </g>
    </>
  ),
  'to-get-married': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-bob">
        <P f={K.mustard} d={ring(37, 54, 20, 14)} fillRule="evenodd" />
        <P f={K.mustardD} d={arc(37, 54, 20, 14, 30, 150)} o={0.6} />
        <P f={K.grey} d={ring(59, 54, 20, 14)} fillRule="evenodd" />
        <P f={K.greyD} d={arc(59, 54, 20, 14, 30, 150)} o={0.6} />
        <P f={K.mustard} d={arc(37, 54, 20, 14, -72, -28)} />
        <P f={K.white} d={arc(37, 54, 20, 14, 200, 235)} o={0.5} />
        <P f={K.white} d={arc(59, 54, 20, 14, 290, 325)} o={0.5} />
      </g>
      <g className="a-pulse">
        <P f={K.red} d={heart(48, 18, 0.22)} />
      </g>
      <g className="a-twinkle">
        <P f={K.mustard} d={star(84, 26, 7)} />
        <P f={K.mustard} d={star(12, 30, 5)} />
      </g>
    </>
  ),
  'valentines-day': (
    <>
      <Shadow y={90} rx={30} />
      <g className="a-tilt">
        <R f={K.pink} x="16" y="14" w="64" h="72" r="4" />
        <R f={K.rose} x="48" y="14" w="32" h="72" o={0.4} />
        <B d="M20 72 L76 28" c={K.brownD} w={3} />
        <P f={K.red} d={heart(48, 50, 0.6)} />
        <P f={K.redD} d={heartR(48, 50, 0.6)} o={0.45} />
        <B d="M60 41 L76 28" c={K.brownD} w={3} />
        <P f={K.navy} d="M80 25 L72 26 L77 32 Z" />
        <P f={K.mustard} d="M22 70 L18 64 L26 66 Z M22 70 L16 72 L24 76 Z" />
        <E f={K.white} x={36} y={42} rx={3} ry={5} o={0.55} />
      </g>
    </>
  ),
};

export const badges = {
  boyfriend: (
    <>
      <P f={K.blue} d={heart(48, 50, 0.95)} />
      <P f={K.navy} d={heartR(48, 50, 0.95)} o={0.3} />
      <E f={K.sky} x={30} y={38} rx={4} ry={7} />
    </>
  ),
  girlfriend: (
    <>
      <P f={K.coral} d={heart(48, 50, 0.95)} />
      <P f={K.red} d={heartR(48, 50, 0.95)} o={0.6} />
      <E f={K.pink} x={30} y={38} rx={4} ry={7} />
    </>
  ),
  bride: (
    <>
      <P f={K.green} d="M24 46 C14 36 16 24 24 22 C27 32 30 38 32 46 Z" />
      <P f={K.green} d="M72 46 C82 36 80 24 72 22 C69 32 66 38 64 46 Z" />
      <C f={K.rose} x={34} y={36} r={12} />
      <C f={K.coral} x={34} y={36} r={5} />
      <C f={K.lilac} x={62} y={36} r={12} />
      <C f={K.purple} x={62} y={36} r={5} />
      <C f={K.pink} x={48} y={26} r={12} />
      <C f={K.rose} x={48} y={26} r={5} />
      <C f={K.mustard} x={48} y={44} r={9} />
      <P f={K.skyL} d="M24 48 H72 L54 84 H42 Z" />
      <P f={K.sky} d="M48 48 H72 L54 84 H48 Z" o={0.6} />
      <P f={K.red} d="M48 62 C40 54 32 58 34 62 C32 68 40 70 48 62 Z M48 62 C56 54 64 58 62 62 C64 68 56 70 48 62 Z" />
      <C f={K.redD} x={48} y={62} r={3.5} />
    </>
  ),
  groom: (
    <>
      <P f={K.navy} d="M44 48 L16 30 C13 28 12 30 12 33 V63 C12 66 13 68 16 66 L44 48 Z" />
      <P f={K.navy} d="M52 48 L80 30 C83 28 84 30 84 33 V63 C84 66 83 68 80 66 L52 48 Z" />
      <P f={K.blue} d="M44 48 L16 30 C13 28 12 30 12 33 V40 L44 48 Z M52 48 L80 30 C83 28 84 30 84 33 V40 L52 48 Z" o={0.6} />
      <R f={K.navy} x="38" y="38" w="20" h="20" r="5" />
      <R f={K.blue} x="38" y="38" w="20" h="7" r="3" o={0.6} />
    </>
  ),
};
