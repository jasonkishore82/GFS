// Two drawings that change as you play: the scene to paint and the monster to build.
// Flat fills and no outlines, like the other GFS pictures; a part not painted yet is
// hatched paper with a pencil edge.

const NAVY = '#262b63';

const SHAPES = {
  sun: <circle cx="46" cy="44" r="25" />,
  cloud: <path d="M112 58 a15 15 0 0 1 3 -29 a20 20 0 0 1 37 -5 a17 17 0 0 1 26 13 a11 11 0 0 1 -3 21 Z" />,
  balloon: <path d="M306 18 C328 18 338 36 334 54 C331 70 318 82 306 88 C294 82 281 70 278 54 C274 36 284 18 306 18 Z" />,
  roof: <path d="M104 128 L172 72 L240 128 Z" />,
  door: <path d="M156 224 V180 a16 16 0 0 1 32 0 V224 Z" />,
  tree: <path d="M48 118 a24 24 0 0 1 24 28 a23 23 0 0 1 -10 43 H34 a23 23 0 0 1 -10 -43 a24 24 0 0 1 24 -28 Z" />,
  car: <path d="M236 246 C236 234 243 230 254 229 L266 211 C268 208 271 207 275 207 H306 C310 207 313 208 315 211 L327 229 C340 230 346 234 346 246 V254 H236 Z" />,
  cat: <path d="M74 286 C70 262 78 248 88 244 C83 238 83 230 85 222 L93 229 H103 L111 222 C113 230 113 238 108 244 C120 250 124 268 121 286 Z M122 284 C136 282 138 268 130 262 C127 260 124 263 126 266 C130 272 126 277 119 277 Z" />,
  flower: (
    <path d="M214 262 a9 9 0 0 1 16 -6 a9 9 0 0 1 16 6 a9 9 0 0 1 -2 16 a9 9 0 0 1 -14 5 a9 9 0 0 1 -14 -5 a9 9 0 0 1 -2 -16 Z" />
  ),
  path: <path d="M156 226 H188 L206 320 H134 Z" />,
};

export function Scene({ colours, active }) {
  return (
    <svg viewBox="0 0 360 320" className="g1-scene" role="img" aria-label="A house with a garden, a car, a cat and a balloon, to be painted">
      <defs>
        <pattern id="g1-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#fbfaf6" />
          <path d="M0 0 V7" stroke="#d9d6cb" strokeWidth="1.6" />
        </pattern>
        <pattern id="g1-hatch-on" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#fff3c9" />
          <path d="M0 0 V7" stroke="#f0c955" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="360" height="320" fill="#dfeaf4" />
      <path d="M0 206 C60 190 120 206 180 204 C250 200 300 192 360 204 V320 H0 Z" fill="#d5dfc4" />
      <rect x="44" y="184" width="9" height="42" fill="#a58c74" />
      <path d="M306 88 C300 104 314 116 305 134" fill="none" stroke={NAVY} strokeWidth="1.6" />
      <rect x="118" y="126" width="108" height="100" fill="#f6eedd" />
      <rect x="199" y="126" width="27" height="100" fill="#e9dec6" />
      <g fill={NAVY}>
        <rect x="128" y="142" width="20" height="24" rx="2" />
        <rect x="196" y="142" width="20" height="24" rx="2" />
      </g>
      <path d="M138 142 V166 M128 154 H148 M206 142 V166 M196 154 H216" stroke="#f6eedd" strokeWidth="2" />
      <path d="M230 282 V306 M230 300 C238 300 242 295 242 290" stroke="#5c7a4a" strokeWidth="4" fill="none" strokeLinecap="round" />
      {Object.entries(SHAPES).map(([id, shape]) => {
        const hex = colours[id];
        const on = active === id;
        return (
          <g
            key={id}
            className={`g1-scene__part${on ? ' is-active' : ''}`}
            fill={hex || (on ? 'url(#g1-hatch-on)' : 'url(#g1-hatch)')}
            stroke={hex ? 'none' : NAVY}
            strokeWidth={on ? 2.6 : 1.3}
            strokeDasharray={hex ? undefined : '5 4'}
            strokeLinejoin="round"
          >
            {shape}
          </g>
        );
      })}
      <g fill={NAVY}>
        <circle cx="262" cy="255" r="12" />
        <circle cx="320" cy="255" r="12" />
        <path d="M264 228 L273 214 H288 V228 Z M293 214 H306 L316 228 H293 Z" />
      </g>
      <g fill="#c9cdd8">
        <circle cx="262" cy="255" r="5" />
        <circle cx="320" cy="255" r="5" />
      </g>
      <circle cx="181" cy="204" r="2.4" fill="#f8c249" stroke={NAVY} strokeWidth="1" />
      <circle cx="230" cy="268" r="6" fill="#f8c249" stroke={NAVY} strokeWidth="1" />
      <g fill="#fff" stroke={NAVY} strokeWidth="1">
        <circle cx="93" cy="235" r="2.8" />
        <circle cx="103" cy="235" r="2.8" />
      </g>
      <path d="M96 239 h4 l-2 2.6 Z" fill="#f2736d" />
    </svg>
  );
}

const across = (n, from, to) => Array.from({ length: n }, (_, i) => (n === 1 ? (from + to) / 2 : from + ((to - from) * i) / (n - 1)));

export function Monster({ hex, parts }) {
  const fill = hex || '#e6e4dc';
  const dark = hex === '#1d1d22' || hex === '#7b4f35' || hex === '#2f6fbf' || hex === '#7a56b8';
  const line = dark ? '#f6eedd' : NAVY;
  const legs = across(parts.legs, 138 - Math.min(48, parts.legs * 11), 138 + Math.min(48, parts.legs * 11));
  const arms = Array.from({ length: parts.arms }, (_, i) => ({ side: i % 2 ? 1 : -1, row: Math.floor(i / 2) }));
  const ears = across(parts.ears, parts.ears > 2 ? 86 : 100, parts.ears > 2 ? 190 : 176);
  const eyeR = parts.eyes > 4 ? 11 : 14;
  const eyes = parts.eyes > 3
    ? [...across(Math.ceil(parts.eyes / 2), 104, 172).map((x) => [x, 92]), ...across(Math.floor(parts.eyes / 2), 116, 160).map((x) => [x, 120])]
    : across(parts.eyes, parts.eyes === 2 ? 116 : 100, parts.eyes === 2 ? 160 : 176).map((x) => [x, 104]);
  const noses = across(parts.noses, 112, 164);
  const mouths = across(parts.mouths, parts.mouths === 3 ? 100 : 112, parts.mouths === 3 ? 176 : 164);
  const mw = parts.mouths > 1 ? 15 : 28;
  const edge = hex === '#ffffff' || !hex ? { stroke: NAVY, strokeWidth: 1.4, strokeDasharray: hex ? undefined : '5 4' } : {};
  return (
    <svg viewBox="0 0 276 262" className="g1-beast" role="img" aria-label="Your monster">
      <ellipse cx="138" cy="246" rx="86" ry="9" fill="#262b63" opacity="0.12" />
      {legs.map((x, i) => (
        <path key={i} d={`M${x - 8} 196 H${x + 8} V236 C${x + 16} 238 ${x + 16} 247 ${x + 8} 247 H${x - 8} Z`} fill={fill} {...edge} />
      ))}
      {arms.map(({ side, row }, i) => {
        const y = 128 + row * 24;
        const x = 138 + side * 66;
        return (
          <g key={i}>
            <path d={`M${x - side * 10} ${y} C${x + side * 22} ${y + 4} ${x + side * 30} ${y - 8} ${x + side * 40} ${y - 24 + row * 14}`} fill="none" stroke={fill} strokeWidth="13" strokeLinecap="round" />
            <circle cx={x + side * 42} cy={y - 27 + row * 14} r="9" fill={fill} />
          </g>
        );
      })}
      {ears.map((x, i) => {
        const lean = (x - 138) / 4;
        const y = 62 + Math.abs(x - 138) * 0.24;
        return <path key={i} d={`M${x - 13} ${y + 10} C${x - 12 + lean} ${y - 34} ${x + 12 + lean} ${y - 34} ${x + 13} ${y + 10} Z`} fill={fill} {...edge} />;
      })}
      <path d="M138 52 C186 52 208 88 208 134 C208 186 184 212 138 212 C92 212 68 186 68 134 C68 88 90 52 138 52 Z" fill={fill} {...edge} />
      {eyes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={eyeR} fill="#fff" stroke={hex === '#ffffff' ? NAVY : 'none'} />
          <circle cx={x + 1} cy={y + 2} r={eyeR * 0.46} fill={NAVY} />
        </g>
      ))}
      {noses.map((x, i) => (
        <path key={i} d={`M${x - 8} 136 H${x + 8} L${x} 148 Z`} fill="#f2736d" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      ))}
      {mouths.map((x, i) => (
        <g key={i}>
          <path d={`M${x - mw} 162 H${x + mw} C${x + mw} 182 ${x - mw} 182 ${x - mw} 162 Z`} fill={line} />
          <path d={`M${x - mw * 0.5} 162 h${mw * 0.42} l${-mw * 0.21} 6 Z M${x + mw * 0.1} 162 h${mw * 0.42} l${-mw * 0.21} 6 Z`} fill={dark ? NAVY : '#fff'} />
        </g>
      ))}
    </svg>
  );
}
