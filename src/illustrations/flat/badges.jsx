import { K, P, C, E, R, L, B } from './kit.jsx';
import { badges as schoolBadges } from './schoollife.jsx';
import { badges as collegeBadges } from './collegelife.jsx';
import { badges as workBadges } from './worklife.jsx';
import { badges as romanceBadges } from './romance.jsx';

// Small flat badges that sit on the corner of a profession's ink portrait, so the job reads
// at a glance: a cross for the nurse, a chef's hat for the cook. Same 96 x 96 grid and
// palette as the word drawings; drawn on a white disc.
const base = {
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
  pilot: (
    <>
      <P f={K.mustard} d="M48 40 C40 40 26 36 10 30 C14 40 26 46 40 48 Z" />
      <P f={K.mustard} d="M48 40 C56 40 70 36 86 30 C82 40 70 46 56 48 Z" />
      <C f={K.navy} x={48} y={46} r={10} />
      <C f={K.mustard} x={48} y={46} r={5} />
      <R f={K.navy} x="40" y="58" w="16" h="6" r="2" />
    </>
  ),
  dentist: (
    <>
      <C f={K.sky} x={48} y={48} r={40} />
      <P f={K.white} d="M26 30 C26 18 40 16 48 22 C56 16 70 18 70 30 C70 44 64 50 62 62 C60 76 54 80 52 70 C50 62 46 62 44 70 C42 80 36 76 34 62 C32 50 26 44 26 30 Z" />
      <E f={K.skyL} x={60} y={34} rx={4} ry={6} />
    </>
  ),
  mechanic: (
    <>
      <R f={K.greyD} x="42" y="26" w="12" h="54" r="4" transform="rotate(40 48 53)" />
      <P f={K.greyD} d="M48 14 C38 14 32 22 34 30 L44 30 L48 22 L52 30 L62 30 C64 22 58 14 48 14 Z" transform="rotate(40 48 40)" />
      <C f={K.red} x={30} y={72} r={6} />
    </>
  ),
  baker: (
    <>
      <E f={K.tan} x={48} y={54} rx={34} ry={18} />
      <E f={K.orange} x={48} y={50} rx={32} ry={14} />
      <L d="M30 44 L36 56 M44 40 L50 54 M58 40 L64 54" c={K.tan} w={3} />
    </>
  ),
  hairdresser: (
    <>
      <B d="M30 68 L66 22" c={K.greyD} w={5} />
      <B d="M66 68 L30 22" c={K.grey} w={5} />
      <C f={K.purple} x={30} y={72} r={9} />
      <C f={K.white} x={30} y={72} r={4} />
      <C f={K.purple} x={66} y={72} r={9} />
      <C f={K.white} x={66} y={72} r={4} />
    </>
  ),
  lawyer: (
    <>
      <R f={K.brown} x="45" y="16" w="6" h="60" r="2" />
      <R f={K.brown} x="30" y="74" w="36" h="6" r="2" />
      <R f={K.brown} x="18" y="24" w="60" h="4" r="2" />
      <B d="M22 28 L14 52 M22 28 L30 52 M74 28 L66 52 M74 28 L82 52" c={K.greyD} w={1.5} />
      <P f={K.mustard} d="M10 52 H34 C34 60 10 60 10 52 Z" />
      <P f={K.mustard} d="M62 52 H86 C86 60 62 60 62 52 Z" />
    </>
  ),
  scientist: (
    <>
      <P f={K.skyL} d="M40 16 H56 V40 L74 74 C76 80 72 84 66 84 H30 C24 84 20 80 22 74 L40 40 Z" />
      <P f={K.green} d="M30 60 H66 L74 74 C76 80 72 84 66 84 H30 C24 84 20 80 22 74 Z" />
      <R f={K.greyD} x="36" y="12" w="24" h="6" r="2" />
      <C f={K.white} x={40} y={70} r={3} />
      <C f={K.white} x={52} y={76} r={2} />
    </>
  ),
  journalist: (
    <>
      <R f={K.navy} x="36" y="14" w="24" h="40" r="12" />
      <L d="M40 26 H56 M40 34 H56 M40 42 H56" c={K.greyD} w={1.6} />
      <B d="M28 42 C28 60 68 60 68 42" c={K.greyD} w={4} />
      <R f={K.greyD} x="45" y="58" w="6" h="16" />
      <R f={K.greyD} x="34" y="74" w="28" h="6" r="3" />
    </>
  ),
  architect: (
    <>
      <P f={K.sky} d="M14 80 V16 L80 80 Z" />
      <P f={K.white} d="M26 68 V44 L50 68 Z" />
      <L d="M18 30 H24 M18 42 H22 M18 54 H24 M18 66 H22" c={K.navy} w={1.6} />
      <B d="M58 14 L82 38" c={K.mustard} w={5} />
    </>
  ),
  gardener: (
    <>
      <P f={K.green} d="M20 40 H58 L56 76 H22 Z" />
      <R f={K.green} x="56" y="46" w="26" h="6" r="3" transform="rotate(-25 56 49)" />
      <B d="M26 40 C26 24 52 24 52 40" c={K.greenD} w={4} />
      <C f={K.sky} x={84} y={34} r={3} />
      <C f={K.sky} x={86} y={44} r={2.5} />
    </>
  ),
  pharmacist: (
    <>
      <R f={K.white} x="28" y="30" w="40" h="50" r="5" />
      <R f={K.green} x="26" y="20" w="44" h="14" r="4" />
      <R f={K.green} x="44" y="42" w="8" h="28" r="2" />
      <R f={K.green} x="34" y="52" w="28" h="8" r="2" />
    </>
  ),
  plumber: (
    <>
      <B c={K.greyD} w={10} d="M30 70 L58 42" />
      <P f={K.greyD} d="M52 30 C58 22 72 22 76 30 L66 34 L70 44 L80 40 C82 50 72 58 62 54 Z" />
      <C f={K.red} x={28} y={72} r={8} />
    </>
  ),
  electrician: (
    <>
      <P f={K.mustard} d="M56 14 L30 54 H46 L38 82 L68 40 H52 Z" />
    </>
  ),
  tailor: (
    <>
      <B c={K.greyD} w={4} d="M26 26 L70 70 M70 26 L26 70" />
      <C f={K.red} x={24} y={24} r={8} />
      <C f={K.white} x={24} y={24} r={4} />
      <C f={K.red} x={72} y={24} r={8} />
      <C f={K.white} x={72} y={24} r={4} />
      <C f={K.navy} x={48} y={48} r={3} />
    </>
  ),
  photographer: (
    <>
      <R f={K.navy} x="16" y="32" w="64" h="42" r="6" />
      <R f={K.navy} x="34" y="24" w="20" h="10" r="3" />
      <C f={K.greyD} x={48} y={53} r={14} />
      <C f={K.blue} x={48} y={53} r={9} />
      <R f={K.mustard} x="64" y="38" w="10" h="5" r="2" />
    </>
  ),
  singer: (
    <>
      <R f={K.greyD} x="44" y="44" w="8" h="34" r="3" />
      <C f={K.navy} x={48} y={34} r={14} />
      <L c={K.greyD} w={1.5} d="M38 30 H58 M36 36 H60" />
    </>
  ),
  carpenter: (
    <>
      <R f={K.brown} x="42" y="40" w="10" h="42" r="3" transform="rotate(-30 48 60)" />
      <P f={K.greyD} d="M26 22 H62 C66 22 68 26 66 30 L60 36 H30 C26 36 24 32 24 28 Z" transform="rotate(-30 48 60)" />
    </>
  ),
  shopkeeper: (
    <>
      <R f={K.cream} x="20" y="40" w="56" h="38" r="2" />
      <P f={K.red} d="M16 26 H80 L76 42 H20 Z" />
      <P f={K.white} d="M30 26 H40 L39 42 H31 Z M56 26 H66 L65 42 H57 Z" />
      <R f={K.brownD} x="42" y="54" w="12" h="24" />
    </>
  ),
  customer: (
    <>
      <B c={K.navy} w={4} d="M14 22 H24 L32 60 H70 L76 34 H28" />
      <C f={K.navy} x={36} y={72} r={5} />
      <C f={K.navy} x={66} y={72} r={5} />
      <R f={K.orange} x="36" y="38" w="14" h="16" r="2" />
      <R f={K.green} x="52" y="40" w="14" h="14" r="2" />
    </>
  ),
};

// Badges for the people words of the School life, College life, Work life and Romance sections.
export default { ...base, ...schoolBadges, ...collegeBadges, ...workBadges, ...romanceBadges };
