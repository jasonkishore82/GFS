import { K, P, C, R, B, Bust } from './kit.jsx';

// More family members: the person the word means is drawn large; a second, smaller person
// or a badge shows the link (a ring for marriage, a house for a step-parent, a star for a
// godparent).

const Ring = ({ x = 78, y = 20 }) => (
  <>
    <P f={K.mustard} fillRule="evenodd" d={`M${x - 8} ${y + 2} a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 Z M${x - 5} ${y + 2} a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z`} />
    <P f={K.sky} d={`M${x - 3.5} ${y - 6} L${x} ${y - 10} L${x + 3.5} ${y - 6} L${x} ${y - 3} Z`} />
  </>
);

const House = ({ x = 78, y = 20 }) => (
  <>
    <P f={K.coral} d={`M${x - 10} ${y} L${x} ${y - 9} L${x + 10} ${y} Z`} />
    <R f={K.mustard} x={x - 7.5} y={y} w={15} h={11} r={1.5} />
    <R f={K.brownD} x={x - 2.5} y={y + 4} w={5} h={7} r={1} />
  </>
);

const Star = ({ x = 78, y = 20 }) => (
  <P
    f={K.mustard}
    d={`M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y - 2.5} L${x + 4.5} ${y + 2.5} L${x + 6.5} ${y + 9.5} L${x} ${y + 5.5} L${x - 6.5} ${y + 9.5} L${x - 4.5} ${y + 2.5} L${x - 10} ${y - 2.5} L${x - 3} ${y - 3} Z`}
  />
);

const Moustache = ({ x, y, s = 1, f = K.brownD }) => (
  <P f={f} d={`M${x - 7 * s} ${y + 4 * s} C${x - 5 * s} ${y + 1.5 * s} ${x - 1.5 * s} ${y + 1.5 * s} ${x} ${y + 3 * s} C${x + 1.5 * s} ${y + 1.5 * s} ${x + 5 * s} ${y + 1.5 * s} ${x + 7 * s} ${y + 4 * s} C${x + 4 * s} ${y + 6 * s} ${x + 1 * s} ${y + 5.5 * s} ${x} ${y + 4.5 * s} C${x - 1 * s} ${y + 5.5 * s} ${x - 4 * s} ${y + 6 * s} ${x - 7 * s} ${y + 4 * s} Z`} />
);

const Glasses = ({ x, y, s = 1 }) => (
  <>
    <C f={K.white} x={x - 4.5 * s} y={y + 0.5 * s} r={3.8 * s} o={0.45} />
    <C f={K.white} x={x + 4.5 * s} y={y + 0.5 * s} r={3.8 * s} o={0.45} />
    <B
      c={K.navy}
      w={1.1}
      d={`M${x - 8.3 * s} ${y + 0.5 * s} a${3.8 * s} ${3.8 * s} 0 1 0 ${7.6 * s} 0 a${3.8 * s} ${3.8 * s} 0 1 0 ${-7.6 * s} 0 M${x + 0.7 * s} ${y + 0.5 * s} a${3.8 * s} ${3.8 * s} 0 1 0 ${7.6 * s} 0 a${3.8 * s} ${3.8 * s} 0 1 0 ${-7.6 * s} 0`}
    />
  </>
);

const Tie = ({ x, y, f = K.red }) => <P f={f} d={`M${x - 2.5} ${y} H${x + 2.5} L${x + 4} ${y + 16} L${x} ${y + 20} L${x - 4} ${y + 16} Z`} />;

const Bow = ({ x, y }) => (
  <>
    <P f={K.rose} d={`M${x} ${y} L${x - 7} ${y - 4} V${y + 4} Z M${x} ${y} L${x + 7} ${y - 4} V${y + 4} Z`} />
    <C f={K.red} x={x} y={y} r={2} />
  </>
);

const Cane = ({ x = 80 }) => <B c={K.brown} w={3.6} d={`M${x} 88 V56 C${x} 49 ${x + 9} 49 ${x + 9} 55`} />;

const Bun = ({ x, y, s = 1, f }) => <C f={f} x={x} y={y - 15 * s} r={5.5 * s} />;

const Kid = ({ x = 70, y = 58, s = 0.55, shirt = K.mustard, hair = K.brown, style = 'short' }) => (
  <Bust x={x} y={y} s={s} shirt={shirt} hair={hair} style={style} blink={false} />
);

export default {
  uncle: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.green} hair={K.brownD} style="short" />
      <Moustache x={40} y={36} s={0.92} />
      <Kid x={72} y={58} shirt={K.mustard} hair={K.navy} />
    </>
  ),
  aunt: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.purple} hair={K.orangeD} style="long" />
      <Kid x={72} y={58} shirt={K.sage} hair={K.navy} />
    </>
  ),
  cousin: (
    <>
      <Bust x={32} y={46} s={0.72} shirt={K.sky} hair={K.navy} style="short" />
      <Bust x={64} y={46} s={0.72} shirt={K.coral} hair={K.brownD} style="long" />
    </>
  ),
  nephew: (
    <>
      <Bust x={30} y={32} s={0.7} shirt={K.grey} hair={K.greyD} style="short" blink={false} />
      <Bust x={56} y={50} s={0.75} shirt={K.blue} hair={K.brown} style="short" />
    </>
  ),
  niece: (
    <>
      <Bust x={30} y={32} s={0.7} shirt={K.grey} hair={K.greyD} style="long" blink={false} />
      <Bust x={56} y={50} s={0.75} shirt={K.rose} hair={K.brownD} style="long" />
      <Bow x={56} y={37} />
    </>
  ),
  grandson: (
    <>
      <Bust x={30} y={32} s={0.7} shirt={K.lilac} hair={K.grey} style="short" blink={false} />
      <Glasses x={30} y={32} s={0.7} />
      <Bust x={58} y={52} s={0.7} shirt={K.green} hair={K.navy} style="short" />
    </>
  ),
  granddaughter: (
    <>
      <Bust x={30} y={32} s={0.7} shirt={K.sky} hair={K.grey} style="bald" blink={false} />
      <Glasses x={30} y={32} s={0.7} />
      <Bust x={58} y={52} s={0.7} shirt={K.mustard} hair={K.orangeD} style="long" />
    </>
  ),
  husband: (
    <>
      <Bust x={42} y={34} s={0.95} shirt={K.navy} hair={K.brownD} style="short" />
      <P f={K.white} d="M36 52 L42 60 L48 52 Z" />
      <Tie x={42} y={55} />
      <Ring />
    </>
  ),
  wife: (
    <>
      <Bust x={42} y={34} s={0.95} shirt={K.rose} hair={K.navy} style="long" />
      <Ring />
    </>
  ),
  'father-in-law': (
    <>
      <Bust x={42} y={34} s={0.92} shirt={K.brown} hair={K.grey} style="bald" />
      <Moustache x={42} y={36} s={0.92} f={K.greyD} />
      <Ring />
    </>
  ),
  'mother-in-law': (
    <>
      <Bun x={42} y={34} s={0.92} f={K.grey} />
      <Bust x={42} y={34} s={0.92} shirt={K.green} hair={K.grey} style="short" />
      <Glasses x={42} y={34} s={0.92} />
      <Ring />
    </>
  ),
  'brother-in-law': (
    <>
      <Bust x={42} y={34} s={0.92} shirt={K.orange} hair={K.navy} style="short" />
      <Ring />
    </>
  ),
  'sister-in-law': (
    <>
      <Bust x={42} y={34} s={0.92} shirt={K.sage} hair={K.brown} style="long" />
      <Ring />
    </>
  ),
  'son-in-law': (
    <>
      <Bust x={42} y={34} s={0.92} shirt={K.greyD} hair={K.brown} style="short" />
      <P f={K.white} d="M36 51 L42 59 L48 51 Z" />
      <Tie x={42} y={54} f={K.blue} />
      <Ring />
    </>
  ),
  'daughter-in-law': (
    <>
      <P f={K.white} d="M22 30 C22 6 62 6 62 30 L66 80 H18 Z" o={0.9} />
      <Bust x={42} y={34} s={0.92} shirt={K.white} hair={K.brownD} style="long" />
      <Ring />
    </>
  ),
  stepfather: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.blue} hair={K.navy} style="short" />
      <Kid x={72} y={60} shirt={K.coral} hair={K.brown} />
      <House x={78} y={20} />
    </>
  ),
  stepmother: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.red} hair={K.brown} style="long" />
      <Kid x={72} y={60} shirt={K.sky} hair={K.navy} />
      <House x={78} y={20} />
    </>
  ),
  twin: (
    <>
      <Bust x={32} y={46} s={0.72} shirt={K.mustard} hair={K.brownD} style="short" />
      <Bust x={64} y={46} s={0.72} shirt={K.mustard} hair={K.brownD} style="short" />
    </>
  ),
  'great-grandfather': (
    <>
      <Bust x={42} y={36} s={0.9} shirt={K.tan} hair={K.grey} style="bald" />
      <Glasses x={42} y={36} s={0.9} />
      <P f={K.grey} d="M33 42 C34 54 50 54 51 42 C48 46 36 46 33 42 Z" />
      <Cane x={76} />
    </>
  ),
  'great-grandmother': (
    <>
      <Bun x={42} y={36} s={0.9} f={K.grey} />
      <Bust x={42} y={36} s={0.9} shirt={K.lilac} hair={K.grey} style="short" />
      <Glasses x={42} y={36} s={0.9} />
      <P f={K.purple} d="M24 66 H60 V72 H24 Z" o={0.6} />
      <Cane x={76} />
    </>
  ),
  godfather: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.navy} hair={K.brown} style="short" />
      <Bust x={72} y={62} s={0.5} shirt={K.white} hair={K.tan} style="bald" blink={false} />
      <Star x={78} y={18} />
    </>
  ),
  godmother: (
    <>
      <Bust x={40} y={34} s={0.92} shirt={K.coral} hair={K.navy} style="long" />
      <Bust x={72} y={62} s={0.5} shirt={K.white} hair={K.tan} style="bald" blink={false} />
      <Star x={78} y={18} />
    </>
  ),
};
