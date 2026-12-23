// Building blocks for the flat 2D drawings: flat fills from one palette, no outlines,
// shading as hard-edged colour blocks, and at most a few thin straight detail lines.

export const K = {
  navy: '#262b63',
  blue: '#1f5c99',
  sky: '#7db7e8',
  skyL: '#d3e6f7',
  sage: '#7fc6a4',
  green: '#3fa66a',
  greenD: '#2b7d50',
  lime: '#b8d36b',
  mustard: '#f8c249',
  mustardD: '#e0a22b',
  orange: '#f39a3c',
  orangeD: '#d9772b',
  coral: '#f2736d',
  red: '#e8584d',
  redD: '#b83d36',
  rose: '#f5a7b8',
  pink: '#fbd3dc',
  lilac: '#b6a6ea',
  purple: '#7d62c9',
  brown: '#a0694f',
  brownD: '#6b3a2e',
  tan: '#d9a77c',
  cream: '#f6efe2',
  white: '#ffffff',
  grey: '#c5c9d4',
  greyD: '#8a8fa3',
  skin: '#f2c9a5',
  skinD: '#e0a984',
  shade: 'rgba(38,43,99,0.14)',
  shadow: 'rgba(38,43,99,0.10)',
};

export const P = ({ d, f, o, className, style, fillRule }) => (
  <path d={d} fill={f} fillRule={fillRule} opacity={o} className={className} style={style} />
);

export const C = ({ x, y, r, f, o, className, style }) => (
  <circle cx={x} cy={y} r={r} fill={f} opacity={o} className={className} style={style} />
);

export const E = ({ x, y, rx, ry, f, o, className, style }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={f} opacity={o} className={className} style={style} />
);

export const R = ({ x, y, w, h, r = 0, f, o, className, style, transform }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} opacity={o} className={className} style={style} transform={transform} />
);

// A thin straight detail line (whiskers, a fold, a seam). Never used as an outline.
export const L = ({ d, c = K.white, w = 1.2, o, className, style }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} className={className} style={style} />
);

// A bar: a flat stroke used as a solid shape (a leg, a stem, an antler), not as an outline.
export const B = ({ d, c = K.navy, w = 4, o, className, style }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} className={className} style={style} />
);

export const Eye = ({ x, y, r = 3 }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={K.navy} />
    <circle cx={x + r * 0.35} cy={y - r * 0.38} r={r * 0.32} fill={K.white} />
  </>
);

export const Shadow = ({ x = 48, y = 88, rx = 28 }) => <ellipse cx={x} cy={y} rx={rx} ry={3} fill={K.shadow} />;

// Head and shoulders of a person, used by the people words. s scales it, (x, y) is the head's centre.
export function Bust({ x = 48, y = 36, s = 1, skin = K.skin, shirt = K.sky, hair = K.navy, style = 'short', blink = true, mouth = 'smile' }) {
  const t = (v) => v * s;
  const head = t(12);
  const hairShape = {
    short: `M${x - head} ${y - t(1)} C${x - head} ${y - t(15)} ${x + head} ${y - t(15)} ${x + head} ${y - t(1)} C${x + t(7)} ${y - t(7)} ${x - t(7)} ${y - t(7)} ${x - head} ${y - t(1)} Z`,
    long: `M${x - t(14)} ${y + t(18)} V${y - t(2)} C${x - t(14)} ${y - t(16)} ${x + t(14)} ${y - t(16)} ${x + t(14)} ${y - t(2)} V${y + t(18)} Z`,
    bald: `M${x - head} ${y + t(1)} C${x - t(13)} ${y - t(4)} ${x - t(10)} ${y - t(6)} ${x - t(9)} ${y - t(4)} V${y + t(3)} Z M${x + head} ${y + t(1)} C${x + t(13)} ${y - t(4)} ${x + t(10)} ${y - t(6)} ${x + t(9)} ${y - t(4)} V${y + t(3)} Z`,
  }[style];
  return (
    <>
      <P f={shirt} d={`M${x - t(24)} ${y + t(50)} V${y + t(34)} C${x - t(24)} ${y + t(23)} ${x - t(13)} ${y + t(18)} ${x} ${y + t(18)} C${x + t(13)} ${y + t(18)} ${x + t(24)} ${y + t(23)} ${x + t(24)} ${y + t(34)} V${y + t(50)} Z`} />
      {style === 'long' && <P f={hair} d={hairShape} />}
      <R f={skin} x={x - t(4)} y={y + t(9)} w={t(8)} h={t(11)} />
      <C f={skin} x={x} y={y} r={head} />
      {style !== 'long' && <P f={hair} d={hairShape} />}
      {style === 'long' && <P f={hair} d={`M${x - head} ${y - t(1)} C${x - head} ${y - t(15)} ${x + head} ${y - t(15)} ${x + head} ${y - t(1)} C${x + t(5)} ${y - t(8)} ${x - t(5)} ${y - t(8)} ${x - head} ${y - t(1)} Z`} />}
      <g className={blink ? 'a-blink' : undefined}>
        <C f={K.navy} x={x - t(4.5)} y={y + t(0.5)} r={t(1.6)} />
        <C f={K.navy} x={x + t(4.5)} y={y + t(0.5)} r={t(1.6)} />
      </g>
      {mouth === 'smile' && <P f={K.coral} d={`M${x - t(3.5)} ${y + t(5)} H${x + t(3.5)} C${x + t(3.5)} ${y + t(8.5)} ${x - t(3.5)} ${y + t(8.5)} ${x - t(3.5)} ${y + t(5)} Z`} />}
      <C f={K.coral} x={x - t(7.5)} y={y + t(4)} r={t(1.8)} o={0.35} />
      <C f={K.coral} x={x + t(7.5)} y={y + t(4)} r={t(1.8)} o={0.35} />
    </>
  );
}
