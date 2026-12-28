import { K, P, C, E, R, B, Shadow, Bust } from './kit.jsx';

// Pronouns and possessive adjectives. One small scene system so the words read as a set:
// the speaker (coral top, navy hair) always has a speech bubble; the people the word means
// stand on a mustard glow; a heart flies to the person in the object forms ("me", "him");
// a red bag (or, for "its", a bowl) beside someone shows whose it is.

const LOOKS = {
  me: { shirt: K.coral, hair: K.navy, style: 'short' },
  friend: { shirt: K.sky, hair: K.brownD, style: 'long' },
  he: { shirt: K.green, hair: K.brown, style: 'short', skin: K.skinD },
  she: { shirt: K.lilac, hair: K.redD, style: 'long' },
  pal: { shirt: K.orange, hair: K.brownD, style: 'short', skin: K.tan },
  pal2: { shirt: K.purple, hair: K.navy, style: 'long', skin: K.skinD },
  pal3: { shirt: K.sage, hair: K.greyD, style: 'short' },
  polite: { shirt: K.navy, hair: K.grey, style: 'bald' },
};

const S = 0.62; // bust scale
const HEAD_Y = 55;

export function Person({ x, look, s = S, y = HEAD_Y }) {
  const l = LOOKS[look];
  return <Bust x={x} y={y} s={s} shirt={l.shirt} hair={l.hair} style={l.style} skin={l.skin || K.skin} />;
}

// The mustard glow behind the people a word means.
function Glow({ from, to, s = S, y = HEAD_Y }) {
  const pad = 14 * s + 4;
  const top = y - 18 * s - 3;
  return <R f={K.mustard} x={from - pad} y={top} w={to - from + pad * 2} h={y + 50 * s - top} r={8} o={0.5} />;
}

// The speaker's speech bubble, up and to the side of the head.
export function Bubble({ x, s = S, y = HEAD_Y, side = 1 }) {
  const bx = x + side * 16 * s + (side > 0 ? 0 : -18);
  const by = y - 30 * s - 4;
  return (
    <g className="a-pulse">
      <R f={K.white} x={bx} y={by} w={18} h={11} r={4} />
      <P f={K.white} d={side > 0 ? `M${bx + 2} ${by + 9} L${bx - 3} ${by + 15} L${bx + 7} ${by + 10} Z` : `M${bx + 16} ${by + 9} L${bx + 21} ${by + 15} L${bx + 11} ${by + 10} Z`} />
      <C f={K.navy} x={bx + 5} y={by + 5.5} r={1.4} />
      <C f={K.navy} x={bx + 9} y={by + 5.5} r={1.4} />
      <C f={K.navy} x={bx + 13} y={by + 5.5} r={1.4} />
    </g>
  );
}

const heartPath = (x, y, r = 4) =>
  `M${x} ${y + r * 1.1} C${x - r * 2.2} ${y - r * 0.2} ${x - r * 1.1} ${y - r * 1.6} ${x} ${y - r * 0.5} C${x + r * 1.1} ${y - r * 1.6} ${x + r * 2.2} ${y - r * 0.2} ${x} ${y + r * 1.1} Z`;

// A heart that flies in an arc from one person to another (the object forms).
function Toss({ from, to, s = S, y = HEAD_Y }) {
  const dir = Math.sign(to - from);
  const a = from + dir * 6;
  const b = to;
  const land = y - 15 * s - 7;
  return (
    <>
      <B c={K.rose} w={2} o={0.8} d={`M${a} ${land + 2} Q${(a + b) / 2} ${land - 26} ${b - dir * 6} ${land - 4}`} />
      <g className="a-bounce">
        <P f={K.red} d={heartPath(b, land, 4.5)} />
      </g>
    </>
  );
}

// A small red bag that belongs to someone (the possessive forms).
function Bag({ x, y = 80 }) {
  return (
    <g className="a-bob">
      <B c={K.redD} w={2.2} d={`M${x - 4} ${y - 8} C${x - 4} ${y - 14} ${x + 4} ${y - 14} ${x + 4} ${y - 8}`} />
      <R f={K.red} x={x - 8} y={y - 9} w={16} h={14} r={3} />
      <R f={K.redD} x={x - 8} y={y - 9} w={16} h={4} r={2} />
      <R f={K.mustard} x={x - 2} y={y - 6} w={4} h={4} r={1} />
    </g>
  );
}

// A puppy, for "it" and "its".
function Puppy({ x, y = 66 }) {
  return (
    <>
      <E f={K.tan} x={x} y={y + 4} rx={12} ry={8} />
      <R f={K.tan} x={x - 9} y={y + 8} w={4} h={8} r={2} />
      <R f={K.tan} x={x + 5} y={y + 8} w={4} h={8} r={2} />
      <B c={K.tan} w={3} d={`M${x + 11} ${y + 1} L${x + 16} ${y - 5}`} />
      <C f={K.tan} x={x - 11} y={y - 4} r={8} />
      <E f={K.brown} x={x - 17} y={y - 4} rx={3} ry={6} />
      <E f={K.brown} x={x - 5} y={y - 6} rx={3} ry={5} />
      <C f={K.navy} x={x - 13} y={y - 5} r={1.3} />
      <C f={K.navy} x={x - 17.5} y={y - 1} r={1.6} />
    </>
  );
}

function Bowl({ x, y = 82 }) {
  return (
    <g className="a-bob">
      <P f={K.blue} d={`M${x - 10} ${y - 6} H${x + 10} L${x + 7} ${y + 2} H${x - 7} Z`} />
      <R f={K.sky} x={x - 11} y={y - 8} w={22} h={3} r={1.5} />
      <B c={K.cream} w={3} d={`M${x - 5} ${y - 10} H${x + 5}`} />
      <C f={K.cream} x={x - 6} y={y - 11} r={2} />
      <C f={K.cream} x={x - 6} y={y - 8.5} r={2} />
      <C f={K.cream} x={x + 6} y={y - 11} r={2} />
      <C f={K.cream} x={x + 6} y={y - 8.5} r={2} />
    </g>
  );
}

// A scene: people at x positions; `on` names the ones the word means (glow);
// the first person listed as 'me' gets the speech bubble.
function Scene({ people, on = [], toss, bags = [], extra, s = 0.62 }) {
  const y = 86 - 50 * s;
  const lit = people.filter((p) => on.includes(p.key));
  const xs = lit.map((p) => p.x);
  return (
    <>
      <Shadow y={88} rx={42} />
      {lit.length > 0 && <Glow from={Math.min(...xs)} to={Math.max(...xs)} s={s} y={y} />}
      {people.map((p) => (
        <Person key={p.key} x={p.x} look={p.look} s={s} y={y} />
      ))}
      {people
        .filter((p) => p.look === 'me')
        .map((p) => (
          <Bubble key="b" x={p.x} side={p.x > 60 ? -1 : 1} s={s} y={y} />
        ))}
      {toss && <Toss from={toss[0]} to={toss[1]} s={s} y={y} />}
      {bags.map((x) => (
        <Bag key={x} x={x} />
      ))}
      {extra}
    </>
  );
}

const me = (x) => ({ key: 'me', look: 'me', x });
const p = (key, x, look = key) => ({ key, look, x });

export default {
  // Subject pronouns: the speaker has the speech bubble; the glow shows who the word means.
  'pronoun-i': <Scene people={[me(48)]} on={['me']} s={0.78} />,
  'pronoun-you': <Scene people={[me(26), p('friend', 70)]} on={['friend']} />,
  'pronoun-he': <Scene people={[me(26), p('he', 70)]} on={['he']} />,
  'pronoun-she': <Scene people={[me(26), p('she', 70)]} on={['she']} />,
  'pronoun-it': (
    <>
      <Shadow y={88} rx={42} />
      <R f={K.mustard} x={46} y={52} w={46} h={36} r={8} o={0.5} />
      <Person x={22} look="me" s={0.62} y={55} />
      <Bubble x={22} s={0.62} y={55} />
      <Puppy x={73} y={68} />
    </>
  ),
  'pronoun-we': <Scene people={[me(28), p('pal', 68)]} on={['me', 'pal']} />,
  'pronoun-you-plural': <Scene people={[me(16), p('friend', 48), p('pal', 80)]} on={['friend', 'pal']} s={0.5} />,
  'pronoun-they': <Scene people={[p('he', 16), p('she', 48), p('pal2', 80)]} on={['he', 'she', 'pal2']} s={0.5} />,
  'pronoun-you-polite': <Scene people={[me(26), p('polite', 70)]} on={['polite']} />,

  // Object pronouns: a heart flies to the person the word means.
  'pronoun-me': <Scene people={[me(26), p('friend', 70)]} on={['me']} toss={[70, 26]} />,
  'pronoun-you-object': <Scene people={[me(26), p('friend', 70)]} on={['friend']} toss={[26, 70]} />,
  'pronoun-him': <Scene people={[me(26), p('he', 70)]} on={['he']} toss={[26, 70]} />,
  'pronoun-her': <Scene people={[me(26), p('she', 70)]} on={['she']} toss={[26, 70]} />,
  'pronoun-us': <Scene people={[me(16), p('pal', 48), p('friend', 80)]} on={['me', 'pal']} toss={[80, 32]} s={0.5} />,
  'pronoun-them': <Scene people={[me(16), p('he', 48), p('she', 80)]} on={['he', 'she']} toss={[16, 64]} s={0.5} />,

  // Possessive adjectives: the red bag beside the people it belongs to.
  'possessive-my': <Scene people={[me(38)]} on={['me']} bags={[76]} s={0.72} />,
  'possessive-your': <Scene people={[me(20), p('friend', 56)]} on={['friend']} bags={[84]} s={0.56} />,
  'possessive-his': <Scene people={[me(20), p('he', 56)]} on={['he']} bags={[84]} s={0.56} />,
  'possessive-her': <Scene people={[me(20), p('she', 56)]} on={['she']} bags={[84]} s={0.56} />,
  'possessive-its': (
    <>
      <Shadow y={88} rx={42} />
      <R f={K.mustard} x={32} y={52} w={40} h={36} r={8} o={0.5} />
      <Person x={16} look="me" s={0.5} y={61} />
      <Bubble x={16} s={0.5} y={61} />
      <Puppy x={56} y={68} />
      <Bowl x={84} y={84} />
    </>
  ),
  'possessive-our': <Scene people={[me(20), p('pal', 52)]} on={['me', 'pal']} bags={[82]} s={0.56} />,
  'possessive-your-plural': <Scene people={[me(12), p('friend', 38), p('pal', 64)]} on={['friend', 'pal']} bags={[86]} s={0.44} />,
  'possessive-their': <Scene people={[p('he', 12), p('she', 38), p('pal2', 64)]} on={['he', 'she', 'pal2']} bags={[86]} s={0.44} />,
  'possessive-your-polite': <Scene people={[me(20), p('polite', 56)]} on={['polite']} bags={[84]} s={0.56} />,
  whose: (
    <>
      <Shadow y={88} rx={40} />
      <Person x={16} look="pal" s={0.5} y={61} />
      <Person x={80} look="she" s={0.5} y={61} />
      <Bag x={48} y={82} />
      <g className="a-bounce">
        <B c={K.mustardD} w={5} d="M40 32 C40 22 56 22 56 32 C56 40 48 40 48 48" />
        <C f={K.mustardD} x={48} y={57} r={3.2} />
      </g>
    </>
  ),
};

export const badges = {};
