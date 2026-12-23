import { K, P, C, E, R, L, B, Eye, Shadow } from './kit.jsx';

const thermometer = (fill, level) => (
  <>
    <R f={K.white} x="40" y="14" w="16" h="58" r="8" />
    <C f={K.white} x={48} y={72} r={12} />
    <R f={fill} x="44.5" y={level} w="7" h={72 - level} r="3.5" />
    <C f={fill} x={48} y={72} r={8} />
    <R f={K.grey} x="58" y="26" w="6" h="2.5" r="1.25" />
    <R f={K.grey} x="58" y="36" w="6" h="2.5" r="1.25" />
    <R f={K.grey} x="58" y="46" w="6" h="2.5" r="1.25" />
  </>
);

export default {
  train: (
    <>
      <g className="a-drive">
        <R f={K.red} x="14" y="50" w="42" h="22" r="2" />
        <R f={K.red} x="54" y="32" w="24" h="40" r="2" />
        <R f={K.navy} x="51" y="28" w="30" h="5" r="2" />
        <R f={K.skyL} x="59" y="38" w="14" h="11" r="1.5" />
        <R f={K.navy} x="22" y="38" w="9" h="12" />
        <R f={K.redD} x="14" y="62" w="64" h="4" />
        <P f={K.navy} d="M14 72 L8 80 H16 Z" />
        <C f={K.navy} x={26} y={76} r={6.5} />
        <C f={K.navy} x={44} y={76} r={6.5} />
        <C f={K.navy} x={66} y={76} r={6.5} />
        <C f={K.grey} x={26} y={76} r={2.4} />
        <C f={K.grey} x={44} y={76} r={2.4} />
        <C f={K.grey} x={66} y={76} r={2.4} />
      </g>
      <g className="a-smoke">
        <C f={K.grey} x={27} y={30} r={4.5} />
      </g>
      <g className="a-smoke" style={{ animationDelay: '-1.2s' }}>
        <C f={K.grey} x={32} y={21} r={5.5} />
      </g>
      <R f={K.greyD} x="6" y="83" w="84" h="3" r="1.5" />
    </>
  ),
  bus: (
    <>
      <Shadow y={80} rx={40} />
      <g className="a-drive">
        <P f={K.mustard} d="M10 70 V34 C10 30 13 28 17 28 H78 C83 28 86 32 86 38 V70 Z" />
        <R f={K.skyL} x="16" y="35" w="14" h="13" r="1.5" />
        <R f={K.skyL} x="34" y="35" w="14" h="13" r="1.5" />
        <R f={K.skyL} x="52" y="35" w="14" h="13" r="1.5" />
        <R f={K.skyL} x="72" y="35" w="12" h="20" r="1.5" />
        <R f={K.mustardD} x="10" y="56" w="76" h="5" />
        <R f={K.coral} x="80" y="62" w="6" h="4" r="1" />
        <C f={K.navy} x={26} y={72} r={7} />
        <C f={K.navy} x={70} y={72} r={7} />
        <C f={K.grey} x={26} y={72} r={2.6} />
        <C f={K.grey} x={70} y={72} r={2.6} />
      </g>
    </>
  ),
  airport: (
    <>
      <R f={K.greyD} x="6" y="84" w="84" h="4" />
      <R f={K.grey} x="68" y="44" w="10" h="40" />
      <P f={K.sky} d="M62 34 H84 L80 44 H66 Z" />
      <R f={K.navy} x="64" y="30" w="18" h="4" r="2" />
      <g className="a-hop">
        <g transform="rotate(-18 36 50)">
          <P f={K.white} d="M12 50 C12 46 16 45 22 45 H50 C56 45 60 48 60 50 C60 52 56 55 50 55 H22 C16 55 12 54 12 50 Z" />
          <P f={K.blue} d="M32 51 L24 66 H31 L43 53 Z" />
          <P f={K.blue} d="M16 46 L12 35 H18 L25 45 Z" />
          <P f={K.sky} d="M50 45 C56 45 60 48 60 50 H52 Z" />
          <C f={K.sky} x={36} y={49} r={1.4} />
          <C f={K.sky} x={42} y={49} r={1.4} />
          <C f={K.sky} x={48} y={49} r={1.4} />
        </g>
      </g>
    </>
  ),
  hotel: (
    <>
      <R f={K.brown} x="12" y="66" w="72" h="8" r="2" />
      <R f={K.brownD} x="16" y="74" w="64" h="14" />
      <g className="a-hop">
        <P f={K.mustard} d="M22 66 C22 50 33 40 48 40 C63 40 74 50 74 66 Z" />
        <P f={K.mustardD} d="M48 40 C63 40 74 50 74 66 H60 C60 52 56 42 48 40 Z" o={0.6} />
        <R f={K.navy} x="46" y="33" w="4" h="7" />
        <R f={K.navy} x="41" y="31" w="14" h="3" r="1.5" />
        <P f={K.white} d="M30 58 C32 51 37 47 43 45 C38 49 35 53 34 58 Z" o={0.7} />
      </g>
      <g className="a-twinkle">
        <R f={K.mustard} x="22" y="24" w="3" h="9" r="1.5" transform="rotate(-40 23 28)" />
        <R f={K.mustard} x="71" y="24" w="3" h="9" r="1.5" transform="rotate(40 72 28)" />
        <R f={K.mustard} x="46.5" y="14" w="3" h="9" r="1.5" />
      </g>
    </>
  ),
  money: (
    <>
      <R f={K.green} x="10" y="28" w="58" h="32" r="3" />
      <R f={K.sage} x="15" y="33" w="48" h="22" r="2" />
      <C f={K.green} x={39} y={44} r={7} />
      <R f={K.white} x="36" y="41" w="6" h="6" r="1" o={0.7} />
      <g className="a-hop">
        <E f={K.mustardD} x={66} y={76} rx={14} ry={5} />
        <R f={K.mustardD} x="52" y="66" w="28" h="10" />
        <E f={K.mustard} x={66} y={66} rx={14} ry={5} />
        <E f={K.mustardD} x={66} y={66} rx={8} ry={2.5} o={0.6} />
      </g>
    </>
  ),
  time: (
    <>
      <B c={K.coral} w={5} d="M26 22 L34 14 M70 22 L62 14" />
      <C f={K.coral} x={48} y={50} r={32} />
      <C f={K.white} x={48} y={50} r={26} />
      <R f={K.grey} x="46.5" y="27" w="3" h="6" r="1.5" />
      <R f={K.grey} x="46.5" y="67" w="3" h="6" r="1.5" />
      <R f={K.grey} x="25" y="48.5" w="6" h="3" r="1.5" />
      <R f={K.grey} x="65" y="48.5" w="6" h="3" r="1.5" />
      <B c={K.navy} w={4} d="M48 50 L58 56" />
      <R className="a-tick" f={K.navy} x="46.5" y="30" w="3" h="20" r="1.5" />
      <C f={K.mustard} x={48} y={50} r={3.5} />
      <B c={K.coral} w={5} d="M28 80 L24 88 M68 80 L72 88" />
    </>
  ),
  day: (
    <>
      <R f={K.skyL} x="6" y="8" w="84" h="60" r="6" />
      <C f={K.mustard} x={66} y={28} r={10} />
      <g className="a-rays">
        <C f={K.mustard} x={66} y={28} r={15} o={0.3} />
      </g>
      <g className="a-nudge">
        <P f={K.white} d="M16 40 C16 35 22 33 24 36 C26 32 32 33 32 38 C35 38 35 42 32 42 H18 C15 42 14 40 16 40 Z" />
      </g>
      <P f={K.sage} d="M6 64 C22 50 40 50 54 62 C62 54 76 54 90 64 V88 H6 Z" />
      <R f={K.coral} x="22" y="70" w="16" h="14" />
      <P f={K.red} d="M20 72 L30 63 L40 72 Z" />
      <R f={K.green} x="6" y="82" w="84" h="6" />
    </>
  ),
  week: (
    <>
      <R f={K.white} x="8" y="28" w="80" h="44" r="6" />
      <P f={K.lilac} d="M8 34 C8 30.5 10.5 28 14 28 H82 C85.5 28 88 30.5 88 34 V40 H8 Z" />
      <R f={K.navy} x="26" y="20" w="4" h="14" r="2" />
      <R f={K.navy} x="66" y="20" w="4" h="14" r="2" />
      {[15.4, 26.3, 37.1, 48, 58.9, 69.7, 80.6].map((cx, i) => (
        <C key={cx} className="a-step" f={K.purple} x={cx} y={56} r={4} style={{ animationDelay: `${i * 0.34}s` }} />
      ))}
    </>
  ),
  year: (
    <>
      <R f={K.white} x="16" y="22" w="64" h="64" r="5" />
      <R f={K.navy} x="22" y="16" w="4" h="12" r="2" />
      <R f={K.navy} x="36" y="16" w="4" h="12" r="2" />
      <R f={K.navy} x="56" y="16" w="4" h="12" r="2" />
      <R f={K.navy} x="70" y="16" w="4" h="12" r="2" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <R
          key={i}
          className="a-step"
          f={[K.coral, K.mustard, K.sage, K.sky][i % 4]}
          x={22 + (i % 4) * 14}
          y={34 + Math.floor(i / 4) * 16}
          w="10"
          h="11"
          r="2"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </>
  ),
  hot: (
    <>
      {thermometer(K.red, 24)}
      <g className="a-float">
        <B c={K.orange} w={3} d="M24 52 c-4 -4 4 -8 0 -12 M74 52 c-4 -4 4 -8 0 -12" />
      </g>
    </>
  ),
  cold: (
    <>
      <g className="a-shake">{thermometer(K.blue, 60)}</g>
      <g className="a-twinkle">
        <B c={K.sky} w={2.6} d="M22 24 v16 M14 32 h16 M16.5 26.5 l11 11 M27.5 26.5 l-11 11" />
      </g>
      <g className="a-twinkle" style={{ animationDelay: '1.3s' }}>
        <B c={K.sky} w={2.2} d="M76 50 v12 M70 56 h12 M72 52 l8 8 M80 52 l-8 8" />
      </g>
    </>
  ),
  happy: (
    <g className="a-hop">
      <C f={K.mustard} x={48} y={48} r={32} />
      <P f={K.mustardD} d="M80 48 C80 66 66 80 48 80 C62 74 70 62 70 48 C70 34 62 22 48 16 C66 16 80 30 80 48 Z" o={0.5} />
      <B c={K.navy} w={3.4} d="M34 44 q5 -6 10 0 M52 44 q5 -6 10 0" />
      <P f={K.navy} d="M32 54 H64 C64 64 56 70 48 70 C40 70 32 64 32 54 Z" />
      <P f={K.coral} d="M40 66 C44 62 52 62 56 66 C53 69 43 69 40 66 Z" />
      <C f={K.coral} x={28} y={56} r={4} o={0.4} />
      <C f={K.coral} x={68} y={56} r={4} o={0.4} />
    </g>
  ),
  sad: (
    <>
      <C f={K.sky} x={48} y={48} r={32} />
      <P f={K.blue} d="M80 48 C80 66 66 80 48 80 C62 74 70 62 70 48 C70 34 62 22 48 16 C66 16 80 30 80 48 Z" o={0.35} />
      <C f={K.navy} x={38} y={44} r={2.8} />
      <C f={K.navy} x={58} y={44} r={2.8} />
      <B c={K.navy} w={2.4} d="M31 37 l9 -3 M65 37 l-9 -3" />
      <B c={K.navy} w={3.4} d="M38 64 C42 57 54 57 58 64" />
      <g className="a-tear">
        <P f={K.white} d="M58 50 C56 54 55 56 55 57.5 C55 59.5 56.5 61 58 61 C59.5 61 61 59.5 61 57.5 C61 56 60 54 58 50 Z" />
      </g>
    </>
  ),
  'to-want': (
    <>
      <g className="a-pulse">
        <P f={K.mustard} d="M66 10 L70 22 L82 23 L73 31 L76 43 L66 36 L56 43 L59 31 L50 23 L62 22 Z" />
      </g>
      <g className="a-reach">
        <g transform="translate(32 64) rotate(32) scale(0.6) translate(-50 -55)">
          <P f={K.skin} d="M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z" />
          <R f={K.coral} x="38" y="84" w="40" h="24" r="4" />
        </g>
      </g>
      <C className="a-twinkle" f={K.mustard} x={52} y={44} r={2} />
      <C className="a-twinkle" style={{ animationDelay: '0.8s' }} f={K.mustard} x={60} y={52} r={1.6} />
    </>
  ),
  'to-have': (
    <>
      <g className="a-bob">
        <R f={K.rose} x="26" y="40" w="44" h="30" r="2" />
        <R f={K.coral} x="22" y="32" w="52" h="10" r="2" />
        <R f={K.mustard} x="45" y="32" w="6" h="38" />
        <P f={K.mustard} d="M48 32 C40 20 32 26 40 32 Z M48 32 C56 20 64 26 56 32 Z" />
      </g>
      <P f={K.skin} d="M8 84 C14 74 22 70 32 70 H42 V76 H32 C26 76 20 80 16 86 Z" />
      <P f={K.skin} d="M88 84 C82 74 74 70 64 70 H54 V76 H64 C70 76 76 80 80 86 Z" />
    </>
  ),
  ticket: (
    <g className="a-rock">
      <P f={K.coral} d="M12 32 H84 V44 C80 44 78 46 78 50 C78 54 80 56 84 56 V68 H12 V56 C16 56 18 54 18 50 C18 46 16 44 12 44 Z" />
      <R f={K.red} x="62" y="32" w="22" h="36" o={0.4} />
      <C f={K.white} x={62} y={36} r={1.2} />
      <C f={K.white} x={62} y={42} r={1.2} />
      <C f={K.white} x={62} y={48} r={1.2} />
      <C f={K.white} x={62} y={54} r={1.2} />
      <C f={K.white} x={62} y={60} r={1.2} />
      <C f={K.white} x={62} y={66} r={1.2} />
      <R f={K.white} x="24" y="40" w="28" h="3" r="1.5" />
      <R f={K.white} x="24" y="48" w="22" h="3" r="1.5" />
      <R f={K.white} x="24" y="56" w="16" h="3" r="1.5" />
    </g>
  ),
  bicycle: (
    <>
      <Shadow y={80} rx={40} />
      {[26, 70].map((cx) => (
        <g key={cx}>
          <C f={K.navy} x={cx} y={62} r={15} />
          <C f={K.cream} x={cx} y={62} r={11} />
          <g className="a-spin" style={{ animationDuration: '3s' }}>
            <R f={K.greyD} x={cx - 1} y="51" w="2" h="22" />
            <R f={K.greyD} x={cx - 11} y="61" w="22" h="2" />
          </g>
        </g>
      ))}
      <B c={K.sky} w={4} d="M26 62 L40 40 H62 L70 62 M40 40 L48 62 L26 62 M48 62 L62 40" />
      <R f={K.navy} x="33" y="30" w="13" h="4" r="2" />
      <B c={K.navy} w={3} d="M40 34 V40 M62 40 L60 31 H69" />
      <C f={K.mustard} x={48} y={62} r={3} />
    </>
  ),
  boat: (
    <>
      <g className="a-rock">
        <P f={K.brown} d="M14 62 H82 L72 76 H24 Z" />
        <R f={K.brownD} x="14" y="62" w="68" h="4" />
        <R f={K.navy} x="46.5" y="14" w="3" h="48" />
        <P f={K.white} d="M50 16 L74 56 H50 Z" />
        <P f={K.coral} d="M46 24 L28 56 H46 Z" />
        <P f={K.coral} d="M49.5 14 L58 17 L49.5 20 Z" />
      </g>
      <P f={K.sky} d="M6 78 C14 74 22 82 30 78 C38 74 46 82 54 78 C62 74 70 82 78 78 C82 76 86 77 90 78 V88 H6 Z" />
    </>
  ),
  month: (
    <>
      <R f={K.white} x="14" y="22" w="68" h="64" r="5" />
      <P f={K.purple} d="M14 27 C14 24 16 22 19 22 H77 C80 22 82 24 82 27 V36 H14 Z" />
      <R f={K.navy} x="28" y="16" w="4" h="12" r="2" />
      <R f={K.navy} x="64" y="16" w="4" h="12" r="2" />
      {[46, 56, 66, 76].flatMap((cy) =>
        [22, 30.7, 39.3, 48, 56.7, 65.3, 74].map((cx) => <C key={`${cx}-${cy}`} f={K.grey} x={cx} y={cy} r={2} />),
      )}
      <g className="a-pulse">
        <C f={K.mustard} x={56.7} y={66} r={5} />
      </g>
    </>
  ),
  'to-love': (
    <g className="a-pulse">
      <P f={K.red} d="M48 80 C30 66 14 54 14 36 C14 26 22 18 32 18 C40 18 45 23 48 28 C51 23 56 18 64 18 C74 18 82 26 82 36 C82 54 66 66 48 80 Z" />
      <P f={K.redD} d="M48 80 C66 66 82 54 82 36 C82 26 74 18 64 18 C74 24 76 34 72 44 C66 58 56 68 48 74 Z" o={0.5} />
      <E f={K.white} x={28} y={32} rx={4} ry={6} o={0.6} />
    </g>
  ),
};
