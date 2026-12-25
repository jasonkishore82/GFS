import { flagPole, bands } from './more5.jsx';

// Thirty more flags, simplified to the shapes that make each one recognisable. Each body is
// drawn on a 66 x 44 flag.
const star = (cx, cy, r, f) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.42 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`;
  });
  return <path d={`M${pts.join(' L')} Z`} fill={f} />;
};
const rect = (x, y, w, h, f) => <rect x={x} y={y} width={w} height={h} fill={f} />;
const nordic = (bg, cross, inner) => (
  <>
    {rect(0, 0, 66, 44, bg)}
    {rect(18, 0, inner ? 12 : 8, 44, cross)}
    {rect(0, inner ? 16 : 18, 66, inner ? 12 : 8, cross)}
    {inner && rect(21, 0, 6, 44, inner)}
    {inner && rect(0, 19, 66, 6, inner)}
  </>
);
const crescent = (cx, cy, r, bg, f = '#ffffff') => (
  <>
    <circle cx={cx} cy={cy} r={r} fill={f} />
    <circle cx={cx + r * 0.3} cy={cy} r={r * 0.8} fill={bg} />
  </>
);
const RED = '#d22f27';
const WHITE = '#ffffff';
const BLUE = '#2b4c9b';
const GREEN = '#3fa66a';
const YELLOW = '#f6c343';
const BLACK = '#1d1d1b';

export default {
  'country-brazil': flagPole(
    <>
      {rect(0, 0, 66, 44, '#2c9a4b')}
      <path d="M33 5 L61 22 L33 39 L5 22 Z" fill={YELLOW} />
      <circle cx={33} cy={22} r={10} fill="#22397a" />
      <path d="M23.5 19 C30 17 38 19 42.5 24" stroke={WHITE} strokeWidth={2} fill="none" />
    </>,
  ),
  'country-mexico': flagPole(
    <>
      {bands('v', ['#1f7a45', WHITE, '#c8202f'])}
      <circle cx={33} cy={22} r={5} fill="#8a5a2b" />
      <path d="M28 25 C30 29 36 29 38 25" stroke="#3fa66a" strokeWidth={1.5} fill="none" />
    </>,
  ),
  'country-canada': flagPole(
    <>
      {bands('v', [RED, WHITE, WHITE, RED])}
      <path d="M33 9 L35.5 14 L39 12.5 L37.5 20 L42 17 L43 20 L46 19.5 L44 24 L46 25 L38 31 L34 30 V35 H32 V30 L28 31 L20 25 L22 24 L20 19.5 L23 20 L24 17 L28.5 20 L27 12.5 L30.5 14 Z" fill={RED} />
    </>,
  ),
  'country-australia': flagPole(
    <>
      {rect(0, 0, 66, 44, '#1f2f6b')}
      {rect(0, 0, 33, 22, '#1f2f6b')}
      <path d="M0 0 L33 22 M33 0 L0 22" stroke={WHITE} strokeWidth={4} />
      <path d="M0 0 L33 22 M33 0 L0 22" stroke={RED} strokeWidth={1.5} />
      {rect(13.5, 0, 6, 22, WHITE)}
      {rect(0, 8, 33, 6, WHITE)}
      {rect(15, 0, 3, 22, RED)}
      {rect(0, 9.5, 33, 3, RED)}
      {star(16.5, 33, 5, WHITE)}
      {star(50, 10, 3, WHITE)}
      {star(58, 20, 3, WHITE)}
      {star(44, 24, 2.5, WHITE)}
      {star(50, 36, 3, WHITE)}
    </>,
  ),
  'country-russia': flagPole(bands('h', [WHITE, '#1c57a5', RED])),
  'country-egypt': flagPole(
    <>
      {bands('h', ['#c8202f', WHITE, BLACK])}
      <circle cx={33} cy={22} r={4.5} fill="#c9a227" />
    </>,
  ),
  'country-nigeria': flagPole(bands('v', ['#1f8a4c', WHITE, '#1f8a4c'])),
  'country-south-africa': flagPole(
    <>
      {rect(0, 0, 66, 22, '#e0393e')}
      {rect(0, 22, 66, 22, '#1e3b8f')}
      <path d="M0 0 L26 22 L0 44 Z" fill={WHITE} />
      <path d="M0 4 L22 22 L0 40 Z" fill="#1f8a4c" />
      {rect(22, 16, 44, 12, WHITE)}
      {rect(24, 18, 42, 8, '#1f8a4c')}
      <path d="M0 9 L16 22 L0 35 Z" fill={YELLOW} />
      <path d="M0 12 L12 22 L0 32 Z" fill={BLACK} />
    </>,
  ),
  'country-argentina': flagPole(
    <>
      {bands('h', ['#6cace4', WHITE, '#6cace4'])}
      <circle cx={33} cy={22} r={5} fill={YELLOW} />
    </>,
  ),
  'country-colombia': flagPole(
    <>
      {rect(0, 0, 66, 22, '#f6c343')}
      {rect(0, 22, 66, 11, '#1e3b8f')}
      {rect(0, 33, 66, 11, '#c8202f')}
    </>,
  ),
  'country-portugal': flagPole(
    <>
      {rect(0, 0, 26, 44, '#1f7a45')}
      {rect(26, 0, 40, 44, '#d22f27')}
      <circle cx={26} cy={22} r={9} fill={YELLOW} />
      <circle cx={26} cy={22} r={5} fill={RED} />
      <circle cx={26} cy={22} r={3} fill={WHITE} />
    </>,
  ),
  'country-netherlands': flagPole(bands('h', ['#ae1c28', WHITE, '#21468b'])),
  'country-belgium': flagPole(bands('v', [BLACK, '#f6d03f', '#e0393e'])),
  'country-switzerland': flagPole(
    <>
      {rect(0, 0, 66, 44, RED)}
      {rect(29, 10, 8, 24, WHITE)}
      {rect(21, 18, 24, 8, WHITE)}
    </>,
  ),
  'country-austria': flagPole(bands('h', ['#c8202f', WHITE, '#c8202f'])),
  'country-sweden': flagPole(nordic('#1f5fa8', '#f6c343')),
  'country-norway': flagPole(nordic('#c8202f', WHITE, '#1e3b8f')),
  'country-denmark': flagPole(nordic('#c8202f', WHITE)),
  'country-finland': flagPole(nordic(WHITE, '#1e4b9b')),
  'country-ireland': flagPole(bands('v', ['#169b62', WHITE, '#f39a3c'])),
  'country-poland': flagPole(bands('h', [WHITE, '#dc143c'])),
  'country-greece': flagPole(
    <>
      {Array.from({ length: 9 }, (_, i) => rect(0, i * 4.9, 66, 5, i % 2 ? WHITE : '#1f5fa8'))}
      {rect(0, 0, 24.5, 24.5, '#1f5fa8')}
      {rect(9.8, 0, 4.9, 24.5, WHITE)}
      {rect(0, 9.8, 24.5, 4.9, WHITE)}
    </>,
  ),
  'country-turkey': flagPole(
    <>
      {rect(0, 0, 66, 44, '#e30a17')}
      {crescent(24, 22, 11, '#e30a17')}
      {star(39, 22, 5, WHITE)}
    </>,
  ),
  'country-thailand': flagPole(
    <>
      {rect(0, 0, 66, 44, '#c8202f')}
      {rect(0, 7.3, 66, 29.4, WHITE)}
      {rect(0, 14.7, 66, 14.6, '#2d2a6e')}
    </>,
  ),
  'country-vietnam': flagPole(
    <>
      {rect(0, 0, 66, 44, '#da251d')}
      {star(33, 22, 12, '#ffde00')}
    </>,
  ),
  'country-indonesia': flagPole(bands('h', ['#ce1126', WHITE])),
  'country-pakistan': flagPole(
    <>
      {rect(0, 0, 66, 44, '#01411c')}
      {rect(0, 0, 16, 44, WHITE)}
      {crescent(40, 22, 11, '#01411c')}
      {star(46, 17, 4, WHITE)}
    </>,
  ),
  'country-bangladesh': flagPole(
    <>
      {rect(0, 0, 66, 44, '#006a4e')}
      <circle cx={29} cy={22} r={12} fill="#f42a41" />
    </>,
  ),
  'country-nepal': flagPole(
    <>
      <path d="M2 2 L44 22 H16 L44 42 H2 Z" fill="#1e3b8f" />
      <path d="M5 7 L36 20 H11 L36 39 H5 Z" fill="#dc143c" />
      {crescent(14, 16, 4, '#dc143c')}
      {star(14, 30, 4, WHITE)}
    </>,
  ),
  'country-kenya': flagPole(
    <>
      {rect(0, 0, 66, 13, BLACK)}
      {rect(0, 13, 66, 18, WHITE)}
      {rect(0, 15, 66, 14, '#bb0000')}
      {rect(0, 31, 66, 13, '#006600')}
      <ellipse cx={33} cy={22} rx={6} ry={13} fill="#bb0000" />
      <ellipse cx={33} cy={22} rx={6} ry={13} fill="none" stroke={BLACK} strokeWidth={1.2} />
      <path d="M33 12 V32" stroke={WHITE} strokeWidth={1.5} />
    </>,
  ),
};
