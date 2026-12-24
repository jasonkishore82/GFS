import { K, P, C, E, R, L, B } from './kit.jsx';

// Small flat badges that sit on the corner of a profession's ink portrait, so the job reads
// at a glance: a cross for the nurse, a chef's hat for the cook. Same 96 x 96 grid and
// palette as the word drawings; drawn on a white disc.
export default {
  doctor: (
    <>
      <B d="M30 22 V44 C30 58 52 58 52 44 V22" c={K.greyD} w={5} />
      <B d="M41 54 V66 C41 78 64 78 64 66 V58" c={K.greyD} w={5} />
      <C f={K.sky} x={64} y={54} r={9} />
      <C f={K.white} x={64} y={54} r={4} />
      <C f={K.navy} x={30} y={20} r={4} />
      <C f={K.navy} x={52} y={20} r={4} />
    </>
  ),
  teacher: (
    <>
      <C f={K.red} x={48} y={54} r={24} />
      <P f={K.redD} d="M48 78 C62 78 72 66 72 54 C66 66 58 74 48 78 Z" />
      <C f={K.white} x={38} y={46} r={4} o={0.5} />
      <R f={K.brownD} x="46" y="22" w="4" h="12" r="2" />
      <P f={K.green} d="M50 28 C56 16 70 16 72 20 C66 28 58 30 50 28 Z" />
    </>
  ),
  nurse: (
    <>
      <R f={K.red} x="40" y="20" w="16" h="56" r="3" />
      <R f={K.red} x="20" y="40" w="56" h="16" r="3" />
    </>
  ),
  'police-officer': (
    <>
      <P f={K.mustard} d="M48 14 L58 36 L82 38 L64 54 L70 78 L48 66 L26 78 L32 54 L14 38 L38 36 Z" />
      <C f={K.mustardD} x={48} y={48} r={11} />
      <C f={K.navy} x={48} y={48} r={6} />
    </>
  ),
  cook: (
    <>
      <C f={K.grey} x={34} y={40} r={14} />
      <C f={K.grey} x={62} y={40} r={14} />
      <C f={K.grey} x={48} y={32} r={16} />
      <R f={K.grey} x="30" y="42" w="36" h="24" />
      <R f={K.greyD} x="30" y="64" w="36" h="12" r="2" />
      <L d="M40 46 V62 M48 46 V62 M56 46 V62" c={K.white} w={1.8} />
    </>
  ),
  farmer: (
    <>
      <B d="M48 84 V30" c={K.mustardD} w={4} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <E f={K.mustard} x={40} y={30 + i * 12} rx={6} ry={4} />
          <E f={K.mustard} x={56} y={30 + i * 12} rx={6} ry={4} />
        </g>
      ))}
      <E f={K.mustard} x={48} y={20} rx={4} ry={6} />
      <P f={K.green} d="M48 72 C36 70 28 62 26 56 C36 58 44 64 48 72 Z" />
    </>
  ),
  driver: (
    <>
      <C f={K.navy} x={48} y={48} r={30} />
      <C f={K.white} x={48} y={48} r={22} />
      <C f={K.navy} x={48} y={48} r={8} />
      <R f={K.navy} x="20" y="45" w="56" h="6" r="3" />
      <R f={K.navy} x="45" y="48" w="6" h="28" r="3" />
    </>
  ),
  waiter: (
    <>
      <E f={K.greyD} x={48} y={66} rx={34} ry={6} />
      <P f={K.grey} d="M20 62 C20 40 32 30 48 30 C64 30 76 40 76 62 Z" />
      <C f={K.greyD} x={48} y={26} r={5} />
      <P f={K.white} d="M28 56 C28 46 34 40 42 38 C36 44 34 50 34 56 Z" o={0.6} />
    </>
  ),
  engineer: (
    <>
      <g className="a-spin" style={{ animationDuration: '8s' }}>
        {[0, 45, 90, 135].map((a) => (
          <R key={a} f={K.orange} x="40" y="14" w="16" h="68" r="3" transform={`rotate(${a} 48 48)`} />
        ))}
        <C f={K.orange} x={48} y={48} r={24} />
        <C f={K.white} x={48} y={48} r={10} />
      </g>
    </>
  ),
  firefighter: (
    <>
      <P f={K.red} d="M18 62 C18 34 30 22 48 22 C66 22 78 34 78 62 Z" />
      <R f={K.redD} x="12" y="60" w="72" h="10" r="5" />
      <R f={K.mustard} x="44" y="26" w="8" h="34" r="2" />
      <P f={K.mustard} d="M40 44 H56 L52 54 H44 Z" />
    </>
  ),
  student: (
    <>
      <P f={K.navy} d="M10 40 L48 24 L86 40 L48 56 Z" />
      <P f={K.navy} d="M28 48 V64 C36 72 60 72 68 64 V48 L48 56 Z" />
      <B d="M76 44 V64" c={K.mustard} w={2.5} />
      <C f={K.mustard} x={76} y={66} r={4} />
    </>
  ),
  artist: (
    <>
      <P f={K.tan} d="M48 18 C70 18 84 32 84 48 C84 60 74 62 66 60 C58 58 54 64 58 72 C60 78 54 82 46 82 C26 82 12 68 12 50 C12 30 28 18 48 18 Z" />
      <C f={K.red} x={32} y={40} r={6} />
      <C f={K.mustard} x={48} y={32} r={6} />
      <C f={K.blue} x={66} y={40} r={6} />
      <C f={K.green} x={30} y={60} r={6} />
    </>
  ),
};
