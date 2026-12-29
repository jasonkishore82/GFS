import { K, P, C, E, R, L, B, Shadow } from './kit.jsx';

// Greetings and phrases, questions and directions. Phrases are a speech bubble with a
// small picture of what the words mean; directions are arrows and a marker.
const bubble = (f, inner, cls = 'a-bob') => (
  <>
    <g className={cls}>
      <P f={f} d="M14 16 H82 C86 16 88 18 88 22 V60 C88 64 86 66 82 66 H40 L24 80 L28 66 H14 C10 66 8 64 8 60 V22 C8 18 10 16 14 16 Z" />
      {inner}
    </g>
  </>
);
const face = (x, y, f = K.mustard, mouth = 'smile', r = 14) => (
  <>
    <C f={f} x={x} y={y} r={r} />
    <C f={K.navy} x={x - r * 0.35} y={y - r * 0.15} r={r * 0.11} />
    <C f={K.navy} x={x + r * 0.35} y={y - r * 0.15} r={r * 0.11} />
    {mouth === 'smile' && <L c={K.navy} w={1.6} d={`M${x - r * 0.4} ${y + r * 0.3} Q${x} ${y + r * 0.65} ${x + r * 0.4} ${y + r * 0.3}`} />}
    {mouth === 'sad' && <L c={K.navy} w={1.6} d={`M${x - r * 0.4} ${y + r * 0.5} Q${x} ${y + r * 0.2} ${x + r * 0.4} ${y + r * 0.5}`} />}
    {mouth === 'o' && <C f={K.navy} x={x} y={y + r * 0.4} r={r * 0.15} />}
  </>
);
const arrow = (rot, f = K.blue, cls = 'a-nudge') => (
  <>
    <Shadow y={88} rx={28} />
    <C f={K.skyL} x={48} y={48} r={36} />
    <g transform={`rotate(${rot} 48 48)`}>
      <g className={cls}>
        <R f={f} x="42" y="34" w="12" h="38" r="3" />
        <P f={f} d="M30 38 L48 16 L66 38 Z" />
      </g>
    </g>
  </>
);
const ask = (f, inner) => (
  <>
    <Shadow y={88} rx={30} />
    <C f={f} x={48} y={46} r={34} />
    {inner}
    <g className="a-bob">
      <C f={K.white} x={76} y={18} r={12} />
      <P f={K.navy} d="M71 15 C71 9 81 9 81 15 C81 19 77 19 77 23 H75 C75 17 79 18 79 15 C79 12 73 12 73 15 Z" />
      <C f={K.navy} x={76} y={27} r={1.6} />
    </g>
  </>
);
const pin = (x, y, f = K.red, cls = 'a-bounce') => (
  <g className={cls}>
    <P f={f} d={`M${x} ${y} C${x - 10} ${y - 12} ${x - 10} ${y - 24} ${x} ${y - 24} C${x + 10} ${y - 24} ${x + 10} ${y - 12} ${x} ${y} Z`} />
    <C f={K.white} x={x} y={y - 16} r={3.5} />
  </g>
);
const box = (x, y, f = K.mustard) => (
  <>
    <R f={f} x={x} y={y} w="22" h="22" r="3" />
    <R f={K.mustardD} x={x} y={y} w="22" h="6" r="3" o={0.6} />
  </>
);

export default {
  'good-morning': (
    <>
      <R f={K.sky} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-arrive">
        <C f={K.mustard} x={48} y={62} r={20} />
        {[200, 235, 270, 305, 340].map((a) => (
          <R key={a} f={K.orange} x="46" y="24" w="4" h="10" r="2" transform={`rotate(${a - 270} 48 62)`} />
        ))}
        <C f={K.navy} x={41} y={60} r={2} />
        <C f={K.navy} x={55} y={60} r={2} />
        <L c={K.navy} w={1.6} d="M42 68 Q48 72 54 68" />
      </g>
      <P f={K.green} d="M6 72 C32 64 60 78 90 68 V80 A6 6 0 0 1 84 86 H12 A6 6 0 0 1 6 80 Z" />
    </>
  ),
  'good-night': (
    <>
      <R f={K.navy} x="6" y="10" w="84" h="76" r="6" />
      <g className="a-rock">
        <P f={K.mustard} d="M56 16 C38 18 28 36 34 54 C40 72 62 78 78 66 C60 68 46 54 48 38 C49 28 52 20 56 16 Z" />
        <C f={K.navy} x={44} y={46} r={1.6} />
        <L c={K.navy} w={1.5} d="M40 54 Q44 56 48 54" />
      </g>
      {[[18, 20], [76, 26], [70, 80], [20, 72], [84, 50]].map(([x, y]) => (
        <C key={x} f={K.white} x={x} y={y} r={1.8} className="a-twinkle" />
      ))}
    </>
  ),
  'how-are-you': (
    <>
      <Shadow y={88} rx={30} />
      {face(32, 60, K.mustard, 'smile', 16)}
      <g className="a-bob">
        <P f={K.sky} d="M46 12 H86 C88 12 90 14 90 16 V38 C90 40 88 42 86 42 H62 L52 50 L54 42 H46 C44 42 42 40 42 38 V16 C42 14 44 12 46 12 Z" />
        <P f={K.navy} d="M61 22 C61 16 71 16 71 22 C71 26 67 26 67 30 H65 C65 24 69 25 69 22 C69 19 63 19 63 22 Z" />
        <C f={K.navy} x={66} y={34} r={1.6} />
      </g>
    </>
  ),
  'im-fine': (
    <>
      <Shadow y={88} rx={30} />
      {face(40, 50, K.mustard, 'smile', 22)}
      <g className="a-bounce">
        <R f={K.skinD} x="64" y="44" w="22" h="24" r="5" />
        <R f={K.skin} x="66" y="42" w="20" h="24" r="5" />
        <R f={K.skin} x="68" y="24" w="8" h="22" r="4" />
        <L c={K.skinD} w={1.5} d="M72 50 H86 M72 56 H86 M72 62 H85" />
        <R f={K.blue} x="62" y="64" w="26" h="10" r="2" />
      </g>
    </>
  ),
  sorry: (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-tilt">
        {face(42, 46, K.mustard, 'sad', 22)}
        <P f={K.sky} d="M28 46 C26 50 26 54 28 56 C30 54 30 50 28 46 Z" className="a-tear" />
      </g>
      <g className="a-pulse">
        <P f={K.coral} d="M76 30 C70 22 60 28 66 36 L76 46 L86 36 C92 28 82 22 76 30 Z" />
      </g>
    </>
  ),
  'excuse-me': (
    <>
      <Shadow y={88} rx={30} />
      <C f={K.skin} x={34} y={58} r={14} />
      <R f={K.blue} x="18" y="72" w="32" h="16" r="6" />
      <g className="a-wave">
        <B c={K.skin} w={6} d="M48 74 L60 54 L62 30" />
        <C f={K.skin} x={62} y={28} r={5} />
      </g>
      <C f={K.navy} x={30} y={56} r={1.6} />
      <C f={K.navy} x={38} y={56} r={1.6} />
      <C f={K.navy} x={34} y={64} r={1.8} />
    </>
  ),
  'youre-welcome': bubble(
    K.sage,
    <>
      <P f={K.white} d="M48 30 C42 22 30 26 34 36 L48 52 L62 36 C66 26 54 22 48 30 Z" />
    </>,
  ),
  'nice-to-meet-you': (
    <>
      <Shadow y={88} rx={36} />
      <g className="a-shake">
        <B c={K.blue} w={10} d="M8 70 L34 52" />
        <B c={K.coral} w={10} d="M88 70 L62 52" />
        <P f={K.skin} d="M30 46 C34 40 46 40 52 44 L66 50 C68 52 66 56 62 56 L50 54 C46 60 36 62 30 58 Z" />
        <P f={K.skinD} d="M44 44 L58 48 C62 50 62 54 58 54 L46 52 Z" />
      </g>
    </>
  ),
  'see-you-later': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-wave">
        <P f={K.skin} d="M36 80 V44 C36 40 42 40 42 44 V34 C42 30 48 30 48 34 V30 C48 26 54 26 54 30 V36 C54 32 60 32 60 36 V62 C60 74 52 80 44 80 Z" />
      </g>
      <C f={K.white} x={74} y={30} r={14} />
      <C f={K.white} x={74} y={30} r={11} />
      <B c={K.navy} w={2.5} d="M74 30 V22 M74 30 L80 32" />
      <P f={K.navy} d="M74 18 a12 12 0 1 1 -0.1 0 Z" o={0} />
      <C f={K.coral} x={74} y={30} r={14} o={0.25} />
    </>
  ),
  'my-name-is': (
    <>
      <Shadow y={88} rx={30} />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '48px 10px' }}>
        <B c={K.navy} w={2} d="M48 10 L30 28 M48 10 L66 28" />
        <R f={K.red} x="14" y="26" w="68" h="48" r="6" />
        <R f={K.white} x="18" y="40" w="60" h="28" r="3" />
        <C f={K.skin} x={34} y={54} r={8} />
        <B c={K.navy} w={3} d="M48 50 H70 M48 58 H64" />
      </g>
    </>
  ),
  welcome: (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.cream} x="16" y="10" w="64" h="76" r="2" />
      <g className="a-open" style={{ transformBox: 'view-box', transformOrigin: '22px 48px' }}>
        <R f={K.brown} x="22" y="16" w="44" h="70" r="2" />
        <C f={K.mustard} x={58} y={52} r={3} />
      </g>
      <R f={K.coral} x="10" y="82" w="76" h="8" r="2" />
      <L c={K.white} w={1.5} d="M18 86 H78" />
    </>
  ),
  congratulations: (
    <>
      <g className="a-arrive">
        <P f={K.purple} d="M14 86 L30 40 L60 70 Z" />
        <P f={K.mustard} d="M24 58 L42 52 L36 62 Z" />
      </g>
      <g className="a-float">
        {[[54, 24, K.red], [70, 34, K.mustard], [80, 16, K.sky], [62, 46, K.green], [44, 14, K.coral], [84, 44, K.purple]].map(([x, y, f]) => (
          <R key={x + y} f={f} x={x} y={y} w="6" h="4" r="1" transform={`rotate(${x} ${x} ${y})`} />
        ))}
      </g>
      <B c={K.mustard} w={2} d="M34 36 C40 20 50 20 52 10" />
    </>
  ),
  'happy-birthday': (
    <>
      <Shadow y={88} rx={34} />
      <R f={K.pink} x="16" y="54" w="64" h="32" r="4" />
      <P f={K.white} d="M16 58 C22 66 28 58 34 64 C40 58 46 66 52 60 C58 66 64 58 70 64 C74 60 78 62 80 60 V58 H16 Z" />
      <R f={K.coral} x="20" y="74" w="56" h="4" r="2" />
      {[34, 48, 62].map((x) => (
        <g key={x}>
          <R f={K.sky} x={x - 2} y="38" w="4" h="16" r="1" />
          <g className="a-twinkle">
            <P f={K.mustard} d={`M${x} 26 C${x - 4} 32 ${x - 3} 36 ${x} 36 C${x + 3} 36 ${x + 4} 32 ${x} 26 Z`} />
          </g>
        </g>
      ))}
    </>
  ),
  'good-luck': (
    <>
      <B c={K.greenD} w={3} d="M48 86 C48 74 44 66 48 56" />
      <g className="a-spin" style={{ animationDuration: '10s', transformBox: 'view-box', transformOrigin: '48px 44px' }}>
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a} 48 44)`}><P f={K.green} d="M48 44 C40 36 40 22 48 26 C56 22 56 36 48 44 Z" /></g>
        ))}
        <C f={K.greenD} x={48} y={44} r={3} />
      </g>
      <P f={K.mustard} d="M80 14 L82 20 L88 22 L82 24 L80 30 L78 24 L72 22 L78 20 Z" className="a-twinkle" />
    </>
  ),

  what: ask(K.skyL, (
    <g className="a-tilt">
      <R f={K.mustard} x="30" y="34" w="36" h="30" r="4" />
      <R f={K.mustardD} x="30" y="34" w="36" h="8" r="4" />
      <B c={K.coral} w={3} d="M48 34 V64 M30 48 H66" />
    </g>
  )),
  where: (
    <>
      <Shadow y={88} rx={34} />
      <P f={K.sage} d="M10 30 L34 22 L62 30 L86 22 V78 L62 86 L34 78 L10 86 Z" />
      <P f={K.green} d="M34 22 V78 L10 86 V30 Z M62 30 V86 L86 78 V22 Z" o={0.4} />
      <B c={K.white} w={2} o={0.7} d="M16 60 C30 50 44 66 60 52 C70 44 78 50 82 46" />
      {pin(52, 52)}
    </>
  ),
  when: ask(K.skyL, (
    <>
      <C f={K.white} x={46} y={48} r={20} />
      <B c={K.navy} w={3} d="M46 48 L55 53" />
      <g className="a-tick">
        <B c={K.red} w={2.5} d="M46 48 V31" />
      </g>
      <C f={K.navy} x={46} y={48} r={2.5} />
    </>
  )),
  who: ask(K.skyL, (
    <>
      <C f={K.greyD} x={46} y={40} r={12} />
      <P f={K.greyD} d="M24 74 C24 58 34 54 46 54 C58 54 68 58 68 74 Z" />
    </>
  )),
  why: ask(K.pink, (
    <g className="a-tilt">
      <C f={K.mustard} x={46} y={48} r={18} />
      <L c={K.navy} w={1.6} d="M38 42 L42 44 M54 42 L50 44" />
      <C f={K.navy} x={40} y={47} r={1.6} />
      <C f={K.navy} x={52} y={47} r={1.6} />
      <L c={K.navy} w={1.6} d="M40 57 Q46 54 52 57" />
    </g>
  )),
  how: ask(K.skyL, (
    <g className="a-rock">
      <C f={K.greyD} x={40} y={52} r={14} />
      <C f={K.skyL} x={40} y={52} r={6} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <R key={a} f={K.greyD} x="37" y="34" w="6" h="6" transform={`rotate(${a} 40 52)`} />
      ))}
      <B c={K.coral} w={5} d="M52 40 L64 28" />
    </g>
  )),
  'how-much': ask(K.skyL, (
    <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '30px 32px' }}>
      <P f={K.mustard} d="M24 36 H50 L66 52 L50 68 H24 Z" />
      <C f={K.white} x={30} y={52} r={3} />
      <B c={K.navy} w={2.5} d="M40 46 H54 M40 52 H50 M40 58 H54" />
    </g>
  )),
  which: (
    <>
      <Shadow y={88} rx={36} />
      {[[24, K.red], [48, K.green], [72, K.blue]].map(([x, f], i) => (
        <g key={x} className={i === 1 ? 'a-bounce' : ''}>
          <C f={f} x={x} y={60} r={12} />
          <R f={K.cream} x={x - 3} y="72" w="6" h="12" r="1" />
        </g>
      ))}
      <g className="a-bob">
        <C f={K.white} x={48} y={24} r={12} />
        <P f={K.navy} d="M43 21 C43 15 53 15 53 21 C53 25 49 25 49 29 H47 C47 23 51 24 51 21 C51 18 45 18 45 21 Z" />
        <C f={K.navy} x={48} y={33} r={1.6} />
      </g>
    </>
  ),
  left: arrow(-90),
  right: arrow(90),
  'straight-ahead': arrow(0, K.green),
  near: (
    <>
      <Shadow y={88} rx={38} />
      <R f={K.grey} x="8" y="76" w="80" h="6" r="3" />
      <C f={K.coral} x={30} y={60} r={10} />
      <R f={K.coral} x="22" y="70" w="16" h="8" r="3" />
      <g className="a-nudge">
        <C f={K.sky} x={56} y={60} r={10} />
        <R f={K.sky} x="48" y="70" w="16" h="8" r="3" />
      </g>
    </>
  ),
  far: (
    <>
      <R f={K.skyL} x="0" y="0" w="96" h="96" o={0.6} />
      <P f={K.green} d="M0 96 L44 50 H52 L96 96 Z" />
      <P f={K.grey} d="M28 96 L46 50 H50 L68 96 Z" />
      <L c={K.white} w={2} d="M48 90 V82 M48 74 V68 M48 62 V58" />
      {pin(48, 48, K.red, 'a-float')}
      <C f={K.navy} x={20} y={84} r={4} />
    </>
  ),
  here: (
    <>
      <Shadow y={88} rx={30} />
      <E f={K.red} x={48} y={78} rx={28} ry={8} o={0.25} />
      <E f={K.red} x={48} y={78} rx={16} ry={4.5} o={0.5} />
      <g className="a-bounce">
        <R f={K.blue} x="42" y="16" w="12" h="38" r="3" />
        <P f={K.blue} d="M30 50 L48 72 L66 50 Z" />
      </g>
    </>
  ),
  there: (
    <>
      <Shadow y={88} rx={34} />
      <C f={K.skin} x={20} y={46} r={10} />
      <R f={K.purple} x="10" y="56" w="20" h="28" r="6" />
      <g className="a-poke">
        <B c={K.skin} w={5} d="M28 62 L52 50" />
      </g>
      <R f={K.cream} x="62" y="40" w="26" h="40" r="2" />
      <P f={K.red} d="M58 42 L75 26 L92 42 Z" />
      <R f={K.brownD} x="70" y="62" w="10" h="18" />
    </>
  ),
  up: (
    <>
      <B c={K.greyD} w={4} d="M16 90 H34 V70 H52 V50 H70 V30 H88" />
      <g className="a-bob">
        <R f={K.green} x="42" y="28" w="12" h="32" r="3" />
        <P f={K.green} d="M30 32 L48 10 L66 32 Z" />
      </g>
    </>
  ),
  down: (
    <>
      <B c={K.greyD} w={4} d="M8 30 H26 V50 H44 V70 H62 V90 H80" />
      <g className="a-bob">
        <R f={K.coral} x="56" y="10" w="12" h="32" r="3" />
        <P f={K.coral} d="M44 38 L62 60 L80 38 Z" />
      </g>
    </>
  ),
  'in-front-of': (
    <>
      <Shadow y={88} rx={38} />
      {box(46, 44, K.tan)}
      <g className="a-bob">
        <C f={K.red} x={30} y={66} r={14} />
        <C f={K.white} x={26} y={62} r={3} o={0.6} />
      </g>
    </>
  ),
  behind: (
    <>
      <Shadow y={88} rx={38} />
      <g className="a-bob">
        <C f={K.red} x={56} y={46} r={14} />
      </g>
      {box(34, 52, K.tan)}
    </>
  ),
  'next-to': (
    <>
      <Shadow y={88} rx={38} />
      {box(18, 52, K.tan)}
      <g className="a-nudge">
        <C f={K.red} x={62} y={70} r={14} />
        <C f={K.white} x={58} y={66} r={3} o={0.6} />
      </g>
    </>
  ),
};
