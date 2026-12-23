// Doodles, one per word, on a 96 × 96 grid.
//
// Each drawing is one SVG tree that <Doodle> draws twice:
//   1. a colour pass, shifted a little down and right, where only shapes with the
//      class `f` or `fo` are painted in the drawing's spot colour, like colouring in by hand;
//   2. an ink pass on top, where every shape except `fo` is drawn as a pencil line.
// Both passes go through a small "wobble" filter so the lines look hand drawn.
//
// Classes inside a drawing:
//   f      coloured in the colour pass and outlined in the ink pass
//   fo     coloured in the colour pass only (no outline)
//   dot    solid ink (eyes, knobs, stars)
//   thin   lighter, thinner line (steam, motion marks)
//   bold   heavier line
//   a-*    animation, defined in styles.css. Moving parts carry the class in both
//          passes, so colour and line move together.
//
// To add a drawing: add it here, add its id to ids.json, use the id as a word's "icon".

import ids from './ids.json';

export const SPOTS = {
  mustard: '#f2c35b',
  coral: '#f0a08a',
  sky: '#a9cde6',
  sage: '#b5d1a4',
  lilac: '#cbbfe6',
  rose: '#eab3c0',
  red: '#e8826f',
  brown: '#c9a27a',
};

const drawings = {
  hello: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-wave">
          <path
            className="f"
            d="M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z"
          />
          <path d="M50 31 V48 M59 29 V47 M68 37 V49" />
        </g>
        <g className="a-twinkle thin">
          <path d="M23 34 q-5 -7 0 -15" />
          <path d="M31 30 q-3 -5 0 -10" />
        </g>
      </>
    ),
  },
  goodbye: {
    spot: 'sky',
    art: (
      <>
        <rect className="f" x="36" y="16" width="32" height="64" />
        <path d="M36 16 L22 22 L22 86 L36 80" />
        <circle className="dot" cx="27" cy="53" r="1.8" />
        <path d="M12 80 H86" />
        <g className="a-nudge">
          <path d="M48 48 H74 M66 40 l8 8 l-8 8" />
        </g>
      </>
    ),
  },
  'thank-you': {
    spot: 'coral',
    art: (
      <>
        <g className="a-pulse">
          <path
            className="f"
            d="M48 76 C24 60 18 44 28 33 C36 25 45 28 48 35 C51 28 60 25 68 33 C78 44 72 60 48 76 Z"
          />
          <path className="thin" d="M34 41 q2 -5 7 -6" />
        </g>
        <g className="a-twinkle thin">
          <path d="M16 25 l-5 -4 M20 16 l-1 -6 M80 25 l5 -4 M76 16 l1 -6 M84 52 h6 M12 52 h-6" />
        </g>
      </>
    ),
  },
  please: {
    spot: 'lilac',
    art: (
      <g className="a-bob">
        <path
          className="f"
          d="M22 22 H74 C79 22 82 25 82 30 V57 C82 62 79 65 74 65 H47 L32 78 L34 65 H22 C17 65 14 62 14 57 V30 C14 25 17 22 22 22 Z"
        />
        <path d="M48 55 C37 48 34 41 38.5 36.5 C42 33 46 34.5 48 38 C50 34.5 54 33 57.5 36.5 C62 41 59 48 48 55 Z" />
      </g>
    ),
  },
  yes: {
    spot: 'sage',
    art: (
      <>
        <circle className="f" cx="48" cy="48" r="29" />
        <path className="a-draw bold" pathLength="100" d="M34 49 l10 10 l19 -21" />
      </>
    ),
  },
  no: {
    spot: 'coral',
    art: (
      <g className="a-shake">
        <circle className="f" cx="48" cy="48" r="29" />
        <path className="bold" d="M37.5 37.5 l21 21 M58.5 37.5 l-21 21" />
      </g>
    ),
  },
  water: {
    spot: 'sky',
    art: (
      <>
        <path
          className="fo"
          d="M33.5 46 C40 42 45 49 52 45 C56 43 59 44 60.4 45 L58 78 C57.8 80 56 82 54 82 H38 C36 82 34.2 80 34 78 Z"
        />
        <path d="M30 20 H62 L58 78 C57.8 80 56 82 54 82 H38 C36 82 34.2 80 34 78 Z" />
        <path className="a-ripple" d="M33.5 46 C40 42 45 49 52 45 C56 43 59 44 60.4 45" />
        <path className="thin" d="M40 55 v14" />
        <g className="a-drip">
          <path className="f" d="M46 2 C46 2 41 9 41 12.5 a5 5 0 0 0 10 0 C51 9 46 2 46 2 Z" />
        </g>
      </>
    ),
  },
  bread: {
    spot: 'mustard',
    art: (
      <>
        <path
          className="f"
          d="M16 64 C16 46 29 38 48 38 C67 38 80 46 80 64 V69 C80 73 77 76 73 76 H23 C19 76 16 73 16 69 Z"
        />
        <path d="M33 50 l6 9 M45 47 l6 9 M57 49 l6 9" />
        <path className="thin" d="M10 83 H86" />
        <g className="thin">
          <path className="a-steam" d="M38 30 c-4 -5 4 -8 0 -14" />
          <path className="a-steam" d="M50 28 c-4 -5 4 -8 0 -14" style={{ animationDelay: '0.5s' }} />
          <path className="a-steam" d="M62 30 c-4 -5 4 -8 0 -14" style={{ animationDelay: '1s' }} />
        </g>
      </>
    ),
  },
  house: {
    spot: 'mustard',
    art: (
      <>
        <path className="fo" d="M28 45 L48 27 L68 45 V80 H28 Z" />
        <path d="M18 51 L48 24 L78 51 M28 43 V80 M68 43 V80" />
        <path d="M61 36 V21 H68 V42" />
        <path d="M42 80 V64 C42 60 54 60 54 64 V80" />
        <rect x="56" y="51" width="8" height="8" rx="1" />
        <path d="M10 80 H86" />
        <g className="thin">
          <circle className="a-smoke" cx="64.5" cy="14" r="2.5" />
          <circle className="a-smoke" cx="68" cy="8" r="3" style={{ animationDelay: '0.9s' }} />
        </g>
      </>
    ),
  },
  friend: {
    spot: 'sage',
    art: (
      <>
        <path d="M17 80 V70 C17 62 23 56 30 56 C37 56 43 62 43 70 V80" />
        <circle cx="30" cy="41" r="9" />
        <path className="f" d="M53 80 V70 C53 62 59 56 66 56 C73 56 79 62 79 70 V80" />
        <circle className="f" cx="66" cy="41" r="9" />
        <g className="a-arm">
          <path d="M76 63 L84 47" />
          <circle className="f" cx="85.5" cy="43.5" r="3.5" />
        </g>
        <path className="thin a-twinkle" d="M90 33 q3 3 2.5 7" />
        <path d="M8 80 H88" />
      </>
    ),
  },
  family: {
    spot: 'sky',
    art: (
      <>
        <path d="M13 80 V68 C13 60 19 54 27 54 C35 54 41 60 41 68" />
        <circle cx="27" cy="38" r="8.5" />
        <path d="M55 68 C55 60 61 54 69 54 C77 54 83 60 83 68 V80" />
        <circle cx="69" cy="38" r="8.5" />
        <g className="a-hop">
          <path className="f" d="M37 80 V74 C37 68 42 63 48 63 C54 63 59 68 59 74 V80" />
          <circle className="f" cx="48" cy="52" r="7" />
        </g>
        <path d="M6 80 H90" />
      </>
    ),
  },
  book: {
    spot: 'lilac',
    art: (
      <>
        <path d="M48 30 C40 24 28 23 16 27 V73 C28 69 40 70 48 76" />
        <path className="f" d="M48 30 C56 24 68 23 80 27 V73 C68 69 56 70 48 76 Z" />
        <path className="thin" d="M24 37 q8 -2 16 1 M24 46 q8 -2 16 1 M24 55 q8 -2 16 1" />
        <path className="a-page" d="M48 30 C55 25 64 24 72 25.5 V70 C64 69 55 70 48 76" />
      </>
    ),
  },
  school: {
    spot: 'coral',
    art: (
      <>
        <path d="M24 46 L48 28 L72 46 V80 H24 Z" />
        <path d="M17 51 L48 26 L79 51" />
        <path d="M48 27 V12" />
        <g className="a-flag">
          <path className="f" d="M48 12 L61 15.5 L48 20" />
        </g>
        <circle className="f" cx="48" cy="44" r="5" />
        <path className="f" d="M42 80 V67 C42 63 54 63 54 67 V80" />
        <rect className="f" x="29" y="56" width="7" height="9" />
        <rect className="f" x="60" y="56" width="7" height="9" />
        <path d="M8 80 H88" />
      </>
    ),
  },
  work: {
    spot: 'mustard',
    art: (
      <g className="a-swing">
        <path d="M38 35 V30 C38 27 40 25 43 25 H53 C56 25 58 27 58 30 V35" />
        <rect className="f" x="16" y="35" width="64" height="42" rx="6" />
        <path d="M16 53 H80" />
        <rect x="43" y="48" width="10" height="10" rx="1.5" />
      </g>
    ),
  },
  food: {
    spot: 'sage',
    art: (
      <>
        <g className="thin">
          <path className="a-steam" d="M36 38 c-4 -6 4 -9 0 -16" />
          <path className="a-steam" d="M48 36 c-4 -6 4 -9 0 -16" style={{ animationDelay: '0.5s' }} />
          <path className="a-steam" d="M60 38 c-4 -6 4 -9 0 -16" style={{ animationDelay: '1s' }} />
        </g>
        <path d="M40 75 v5 h16 v-5" />
        <path className="f" d="M15 48 H81 C81 63 67 75 48 75 C29 75 15 63 15 48 Z" />
        <path className="thin" d="M23 55 q25 6 50 0" />
      </>
    ),
  },
  morning: {
    spot: 'mustard',
    art: (
      <>
        <path className="f" d="M27 66 C27 54 36 45 48 45 C60 45 69 54 69 66" />
        <g className="a-rays">
          <path d="M48 36 v-10 M25 43 l-7 -7 M71 43 l7 -7 M17 57 h-8 M79 57 h8" />
        </g>
        <path d="M8 66 H88" />
        <path className="thin" d="M22 75 H50 M58 75 H74" />
      </>
    ),
  },
  night: {
    spot: 'lilac',
    art: (
      <>
        <g className="a-rock">
          <path
            className="f"
            d="M55 17 C35 17 20 31 20 50 C20 68 35 81 53 81 C64 81 73 76 79 67 C62 69 48 57 48 41 C48 31 51 23 55 17 Z"
          />
        </g>
        <path className="a-twinkle" d="M72 20 v9 M67.5 24.5 h9" />
        <path className="a-twinkle" d="M82 40 v6 M79 43 h6" style={{ animationDelay: '1.2s' }} />
        <circle className="dot a-twinkle" cx="24" cy="18" r="1.6" style={{ animationDelay: '0.6s' }} />
        <circle className="dot" cx="84" cy="78" r="1.6" />
      </>
    ),
  },
  today: {
    spot: 'sky',
    art: (
      <>
        <rect x="18" y="24" width="60" height="56" rx="6" />
        <path className="f" d="M18 30 C18 26.5 20.5 24 24 24 H72 C75.5 24 78 26.5 78 30 V40 H18 Z" />
        <path d="M34 16 V30 M62 16 V30" />
        <circle className="dot" cx="31" cy="52" r="2" />
        <circle className="dot" cx="48" cy="52" r="2" />
        <circle className="dot" cx="65" cy="52" r="2" />
        <circle className="dot" cx="31" cy="67" r="2" />
        <circle className="dot" cx="65" cy="67" r="2" />
        <g className="a-pulse">
          <circle className="f" cx="48" cy="67" r="7" />
        </g>
      </>
    ),
  },
  tomorrow: {
    spot: 'sage',
    art: (
      <>
        <rect x="12" y="24" width="56" height="54" rx="6" />
        <path className="f" d="M12 30 C12 26.5 14.5 24 18 24 H62 C65.5 24 68 26.5 68 30 V39 H12 Z" />
        <path d="M27 16 V30 M53 16 V30" />
        <circle className="dot" cx="26" cy="52" r="2" />
        <circle className="dot" cx="40" cy="52" r="2" />
        <circle className="dot" cx="54" cy="52" r="2" />
        <circle className="dot" cx="26" cy="65" r="2" />
        <circle className="dot" cx="40" cy="65" r="2" />
        <circle className="f" cx="70" cy="70" r="15" />
        <g className="a-nudge">
          <path d="M63 70 H77 M71 64 l6 6 l-6 6" />
        </g>
      </>
    ),
  },
  cat: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-tail">
          <path d="M66 80 C80 81 84 66 76 61" />
        </g>
        <path className="fo" d="M30 84 C28 69 34 58 48 58 C62 58 68 69 66 84 Z" />
        <path d="M30 84 C28.5 72 33 63 40 59.5 M56 59.5 C63 63 67.5 72 66 84" />
        <path
          className="f"
          d="M31 44 L29 20 L42 31 C46 29.5 50 29.5 54 31 L67 20 L65 44 C65 54 58 61 48 61 C38 61 31 54 31 44 Z"
        />
        <g className="a-blink">
          <circle className="dot" cx="41.5" cy="43" r="2" />
          <circle className="dot" cx="54.5" cy="43" r="2" />
        </g>
        <path className="dot" d="M46 48.5 h4 l-2 2.5 Z" />
        <path className="thin" d="M48 51 q-2 4 -6 2.5 M48 51 q2 4 6 2.5" />
        <path className="thin" d="M37 49 h-10 M37 52.5 l-9 3 M59 49 h10 M59 52.5 l9 3" />
        <path d="M14 84 H82" />
      </>
    ),
  },
  dog: {
    spot: 'coral',
    art: (
      <>
        <g className="a-wag">
          <path d="M63 79 C73 78 79 71 81 63" />
        </g>
        <path className="fo" d="M32 84 C30 70 36 60 48 60 C60 60 66 70 64 84 Z" />
        <path d="M32 84 C30.5 72 35 64 41 61 M55 61 C61 64 65.5 72 64 84" />
        <path
          className="f"
          d="M30 40 C30 28 38 22 48 22 C58 22 66 28 66 40 C66 52 58 61 48 61 C38 61 30 52 30 40 Z"
        />
        <g className="a-ear">
          <path d="M33 29 C25 29 20 39 23 50 C26 53 30 49 31 44" />
        </g>
        <path d="M63 29 C71 29 76 39 73 50 C70 53 66 49 65 44" />
        <g className="a-blink">
          <circle className="dot" cx="41.5" cy="39" r="2" />
          <circle className="dot" cx="54.5" cy="39" r="2" />
        </g>
        <ellipse className="dot" cx="48" cy="47" rx="3.4" ry="2.6" />
        <path className="thin" d="M48 50 q-3 4 -6.5 2 M48 50 q3 4 6.5 2" />
        <path d="M14 84 H86" />
      </>
    ),
  },
  mother: {
    spot: 'rose',
    art: (
      <>
        <circle className="f" cx="38" cy="17.5" r="4.5" />
        <circle cx="38" cy="31" r="9" />
        <path d="M29 32 C28 24 32 21.5 38 21.5 C44 21.5 48 24 47 32" />
        <path className="f" d="M38 41 L26 74 H50 Z" />
        <path d="M33 74 V84 M43 74 V84" />
        <path d="M45 51 L57 62" />
        <g className="a-hop">
          <circle cx="66" cy="52" r="6.5" />
          <path d="M66 59 L59 76 H73 Z" />
          <path d="M62 64 L57 62" />
          <path d="M63 76 V84 M69 76 V84" />
        </g>
        <path d="M14 84 H86" />
      </>
    ),
  },
  father: {
    spot: 'sky',
    art: (
      <>
        <path
          className="f"
          d="M22 84 V67 C22 57 30 50 42 50 C54 50 62 57 62 67 V84"
        />
        <path className="dot" d="M42 55 L39.5 59 L42 72 L44.5 59 Z" />
        <path d="M36 51 L42 56 L48 51" />
        <circle cx="42" cy="32" r="10.5" />
        <path className="dot" d="M31.5 31 C31 22 36 19 42 19 C48 19 53 22 52.5 31 C50 26 46 24.5 42 25 C38 24.5 34 26 31.5 31 Z" />
        <circle className="dot" cx="38" cy="33" r="1.6" />
        <circle className="dot" cx="46" cy="33" r="1.6" />
        <path className="thin" d="M38.5 38 q3.5 2.5 7 0" />
        <g className="a-arm">
          <path d="M60 64 L71 47" />
          <circle className="f" cx="72.5" cy="43.5" r="3.6" />
        </g>
        <path className="thin a-twinkle" d="M78 34 q3 3 2.5 7" />
        <path d="M12 84 H86" />
      </>
    ),
  },
  'to-eat': {
    spot: 'mustard',
    art: (
      <>
        <circle className="f" cx="38" cy="48" r="25" />
        <path d="M27 42 q3.5 -3.5 7 0 M42 42 q3.5 -3.5 7 0" />
        <path d="M32 57 C32 63 44 63 44 57 Z" />
        <path className="thin" d="M21 52 q2 1.5 4 0 M51 52 q2 1.5 4 0" />
        <g className="a-feed">
          <path d="M88 76 L63 62" />
          <ellipse cx="55" cy="58.5" rx="8.5" ry="4.5" transform="rotate(28 55 58.5)" />
          <circle className="f" cx="54" cy="56" r="3" />
        </g>
      </>
    ),
  },
  'to-drink': {
    spot: 'sky',
    art: (
      <>
        <circle className="f" cx="36" cy="46" r="25" />
        <path d="M25 40 q3.5 -3.5 7 0 M40 40 q3.5 -3.5 7 0" />
        <path className="thin" d="M19 50 q2 1.5 4 0 M49 50 q2 1.5 4 0" />
        <g className="a-sip">
          <g transform="rotate(-28 70 62)">
            <path className="fo" d="M59.6 52 H78.4 L76.5 76 H61.5 Z" />
            <path d="M58 40 H80 L76.5 76 H61.5 Z" />
            <path className="thin" d="M59.6 52 H78.4" />
          </g>
        </g>
        <path d="M44 57 q3 2 6 0" />
        <circle className="thin a-smoke" cx="83" cy="40" r="2" />
      </>
    ),
  },
  red: {
    spot: 'red',
    art: (
      <>
        <path
          className="f"
          d="M26 56 C22 44 34 35 45 39 C56 33 70 40 66 52 C73 62 62 75 49 70 C38 77 22 69 26 56 Z"
        />
        <path className="thin" d="M36 56 q6 -6 14 -4" />
        <g className="a-dab">
          <path d="M84 10 L68 34" />
          <path d="M66 31 L72 35 L69 40 L63 36 Z" />
          <path className="f" d="M63 36 L69 40 C67 46 61 49 57 48 C57 44 59 39 63 36 Z" />
        </g>
      </>
    ),
  },
  big: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-grow">
          <circle className="f" cx="40" cy="52" r="26" />
        </g>
        <circle className="thin" cx="80" cy="70" r="7" />
        <path d="M6 82 H90" />
        <path className="thin" d="M14 22 l-6 -6 M8 16 h6 M8 16 v6 M66 22 l6 -6 M72 16 h-6 M72 16 v6" />
      </>
    ),
  },
  small: {
    spot: 'sky',
    art: (
      <>
        <circle className="thin" cx="40" cy="52" r="26" strokeDasharray="4 5" />
        <g className="a-shrink">
          <circle className="f" cx="80" cy="70" r="8" />
        </g>
        <path d="M6 82 H90" />
        <path className="thin" d="M68 50 l5 5 M73 55 h-5 M73 55 v-5 M92 50 l-5 5 M87 55 h5 M87 55 v-5" />
      </>
    ),
  },
  'to-go': {
    spot: 'sage',
    art: (
      <>
        <g className="a-step">
          <g transform="translate(22 74) rotate(20)">
            <path className="f" d="M0 -9 C5 -9 6.5 -3 5 3 C4 8 2 11 -1 11 C-4.5 11 -5.5 6 -5 0 C-4.5 -6 -3.5 -9 0 -9 Z" />
            <circle className="dot" cx="-4" cy="-13" r="1.6" />
            <circle className="dot" cx="-0.8" cy="-14.5" r="1.7" />
            <circle className="dot" cx="2.6" cy="-13.8" r="1.5" />
            <circle className="dot" cx="5.2" cy="-11.4" r="1.3" />
          </g>
        </g>
        <g className="a-step" style={{ animationDelay: "'0.5s'" }}>
          <g transform="translate(42 66) rotate(30)">
            <path className="f" d="M0 -9 C5 -9 6.5 -3 5 3 C4 8 2 11 -1 11 C-4.5 11 -5.5 6 -5 0 C-4.5 -6 -3.5 -9 0 -9 Z" />
            <circle className="dot" cx="-4" cy="-13" r="1.6" />
            <circle className="dot" cx="-0.8" cy="-14.5" r="1.7" />
            <circle className="dot" cx="2.6" cy="-13.8" r="1.5" />
            <circle className="dot" cx="5.2" cy="-11.4" r="1.3" />
          </g>
        </g>
        <g className="a-step" style={{ animationDelay: "'1s'" }}>
          <g transform="translate(48 44) rotate(20)">
            <path className="f" d="M0 -9 C5 -9 6.5 -3 5 3 C4 8 2 11 -1 11 C-4.5 11 -5.5 6 -5 0 C-4.5 -6 -3.5 -9 0 -9 Z" />
            <circle className="dot" cx="-4" cy="-13" r="1.6" />
            <circle className="dot" cx="-0.8" cy="-14.5" r="1.7" />
            <circle className="dot" cx="2.6" cy="-13.8" r="1.5" />
            <circle className="dot" cx="5.2" cy="-11.4" r="1.3" />
          </g>
        </g>
        <g className="a-step" style={{ animationDelay: "'1.5s'" }}>
          <g transform="translate(68 36) rotate(30)">
            <path className="f" d="M0 -9 C5 -9 6.5 -3 5 3 C4 8 2 11 -1 11 C-4.5 11 -5.5 6 -5 0 C-4.5 -6 -3.5 -9 0 -9 Z" />
            <circle className="dot" cx="-4" cy="-13" r="1.6" />
            <circle className="dot" cx="-0.8" cy="-14.5" r="1.7" />
            <circle className="dot" cx="2.6" cy="-13.8" r="1.5" />
            <circle className="dot" cx="5.2" cy="-11.4" r="1.3" />
          </g>
        </g>
        <g className="a-nudge">
          <path d="M78 22 L90 10 M82 10 H90 V18" />
        </g>
      </>
    ),
  },
  car: {
    spot: 'coral',
    art: (
      <>
        <g className="a-drive">
          <path
            className="f"
            d="M10 64 V54 C10 50 13 48 17 48 H26 L36 35 C38 33 40 32 43 32 H62 C65 32 67 33 69 35 L78 48 H82 C85 48 87 50 87 53 V64 H80 A10 10 0 0 0 60 64 H38 A10 10 0 0 0 18 64 Z"
          />
          <path d="M33 48 L41 38 H50 V48 Z M55 38 H63 L70 48 H55 Z" />
          <path d="M10 56 H15 M82 56 H87" />
        </g>
        <g className="a-spin">
          <circle cx="28" cy="66" r="8" />
          <path className="thin" d="M28 60 V72 M22 66 H34" />
        </g>
        <g className="a-spin">
          <circle cx="70" cy="66" r="8" />
          <path className="thin" d="M70 60 V72 M64 66 H76" />
        </g>
        <path d="M4 74 H92" />
        <path className="thin a-twinkle" d="M2 46 H8 M0 54 H5" />
      </>
    ),
  },
  blue: {
    spot: 'sky',
    art: (
      <>
        <path
          className="f"
          d="M24 52 C18 38 30 26 44 30 C56 24 70 34 64 48 C72 58 62 74 48 70 C36 78 18 68 24 52 Z"
        />
        <path className="thin" d="M30 50 L40 38 L36 54 L48 36 L42 60 L56 40 L48 64 L60 50" />
        <g className="a-scribble">
          <path d="M62 62 L80 26 L88 30 L70 66 Z" />
          <path className="f" d="M62 62 L70 66 L63 74 Z" />
          <path className="thin" d="M77 32 L85 36" />
        </g>
      </>
    ),
  },
  sister: {
    spot: 'lilac',
    art: (
      <>
        <g className="a-swish">
          <path d="M56 22 C66 20 71 28 68 40" />
          <circle className="f" cx="57" cy="21" r="2.8" />
        </g>
        <circle cx="48" cy="30" r="10" />
        <path className="dot" d="M38 29 C37.5 21 42 18 48 18 C54 18 58.5 21 58 29 C55 24.5 52 23.5 48 24 C44 23.5 41 24.5 38 29 Z" />
        <circle className="dot" cx="44.5" cy="31" r="1.5" />
        <circle className="dot" cx="51.5" cy="31" r="1.5" />
        <path className="thin" d="M45 35.5 q3 2.5 6 0" />
        <path className="f" d="M48 41 L34 70 H62 Z" />
        <path d="M40 48 L30 60 M56 48 L66 60" />
        <path d="M43 70 V84 M53 70 V84" />
        <path d="M14 84 H82" />
      </>
    ),
  },
  brother: {
    spot: 'mustard',
    art: (
      <>
        <circle cx="38" cy="28" r="10" />
        <path className="dot" d="M28 27 C27 19 32 16 38 16 C44 16 49 19 48 27 L45 22 L42 25 L39 21 L36 25 L33 21 Z" />
        <circle className="dot" cx="34.5" cy="29" r="1.5" />
        <circle className="dot" cx="41.5" cy="29" r="1.5" />
        <path className="thin" d="M35 33.5 q3 2.5 6 0" />
        <path className="f" d="M26 42 H50 L54 54 L48 56 V64 H28 V56 L22 54 Z" />
        <path d="M28 64 H48 V72 H40 V84 M36 72 V84 M28 64 V72 H36" />
        <path d="M54 54 L64 62" />
        <g className="a-bounce">
          <circle className="f" cx="70" cy="74" r="7" />
          <path className="thin" d="M63.5 72 q6.5 4 13 0" />
        </g>
        <path d="M12 84 H86" />
      </>
    ),
  },
  hand: {
    spot: 'coral',
    art: (
      <g className="a-bob">
        <path
          className="f"
          d="M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z"
        />
        <path d="M50 31 V48 M59 29 V47 M68 37 V49" />
        <path className="thin" d="M48 60 C54 63 62 62 68 57 M47 70 C52 71 58 70 62 66" />
      </g>
    ),
  },
  'to-sleep': {
    spot: 'lilac',
    art: (
      <>
        <path d="M22 50 C14 50 10 53 10 57 C10 62 14 64 20 64 H24" />
        <circle className="f" cx="34" cy="48" r="13" />
        <path className="thin" d="M27 47 q3 2.5 6 0 M37 47 q3 2.5 6 0" />
        <path className="thin" d="M32.5 54 q2 1 4 0" />
        <path className="f" d="M22 60 C40 56 70 56 88 62 V80 H22 Z" />
        <path className="thin" d="M30 68 H80" />
        <path className="a-float" d="M60 30 h7 l-7 7 h7" />
        <path className="a-float" style={{ animationDelay: '0.8s' }} d="M70 20 h8 l-8 8 h8" />
        <path className="a-float" style={{ animationDelay: '1.6s' }} d="M81 8 h9 l-9 9 h9" />
      </>
    ),
  },
  green: {
    spot: 'sage',
    art: (
      <>
        <g className="a-sway">
          <path
            className="f"
            d="M48 80 C30 70 22 50 30 32 C36 20 50 14 66 14 C72 32 70 52 60 66 C56 72 52 76 48 80 Z"
          />
          <path d="M48 80 C50 60 56 38 64 18" />
          <path className="thin" d="M52 56 L40 48 M55 44 L44 36 M58 33 L50 26 M54 60 L64 52 M57 46 L66 40" />
        </g>
        <path d="M48 80 V88" />
        <path className="thin" d="M30 88 H66" />
      </>
    ),
  },
  apple: {
    spot: 'coral',
    art: (
      <>
        <g className="a-bob">
          <path
            className="f"
            d="M48 34 C40 28 24 30 22 48 C20 66 32 82 42 82 C45 82 46 80 48 80 C50 80 51 82 54 82 C64 82 76 66 74 48 C72 30 56 28 48 34 Z"
          />
          <path d="M48 34 C48 28 50 22 54 18" />
          <g className="a-flutter">
            <path className="f" d="M52 24 C56 16 66 14 70 18 C66 24 58 26 52 24 Z" />
          </g>
          <path className="thin" d="M32 48 q2 -8 9 -10" />
        </g>
      </>
    ),
  },
  head: {
    spot: 'mustard',
    art: (
      <>
        <path d="M26 88 V82 C26 72 34 66 44 66 C54 66 62 72 62 82 V88" />
        <circle className="f" cx="44" cy="44" r="18" />
        <path className="dot" d="M26 42 C25 30 33 25 44 25 C55 25 63 30 62 42 C58 35 52 33 44 33.5 C36 33 30 35 26 42 Z" />
        <circle className="dot" cx="38" cy="46" r="1.8" />
        <circle className="dot" cx="50" cy="46" r="1.8" />
        <path className="thin" d="M39 53 q5 3.5 10 0" />
        <g className="a-poke">
          <path d="M82 10 L68 24 M68 15 V24 H77" />
        </g>
      </>
    ),
  },
  'to-come': {
    spot: 'mustard',
    art: (
      <>
        <rect className="f" x="28" y="16" width="32" height="64" />
        <path d="M60 16 L74 22 L74 86 L60 80" />
        <circle className="dot" cx="69" cy="53" r="1.8" />
        <path d="M10 80 H86" />
        <g className="a-arrive">
          <path d="M84 48 H40 M48 40 l-8 8 l8 8" />
        </g>
      </>
    ),
  },
  good: {
    spot: 'sage',
    art: (
      <g className="a-pulse">
        <path
          className="f"
          d="M30 48 H40 L48 30 C50 24 54 20 58 22 C62 24 61 30 59 36 L56 46 H72 C77 46 80 50 79 55 L75 76 C74 80 71 82 67 82 H30 Z"
        />
        <path d="M30 46 H20 V84 H30" />
        <path className="thin" d="M56 58 H76 M56 68 H74" />
      </g>
    ),
  },
  bad: {
    spot: 'coral',
    art: (
      <g className="a-shake">
        <g transform="matrix(1 0 0 -1 0 104)">
          <path
            className="f"
            d="M30 48 H40 L48 30 C50 24 54 20 58 22 C62 24 61 30 59 36 L56 46 H72 C77 46 80 50 79 55 L75 76 C74 80 71 82 67 82 H30 Z"
          />
          <path d="M30 46 H20 V84 H30" />
          <path className="thin" d="M56 58 H76 M56 68 H74" />
        </g>
      </g>
    ),
  },
  yellow: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-bob">
          <path
            className="f"
            d="M24 64 C18 58 17 50 20 45 C25 50 32 51 40 50 C38 44 38 36 44 30 C50 24 62 25 66 33 C69 39 67 45 63 48 C72 47 78 50 80 56 C82 66 74 76 58 76 H38 C29 76 24 71 24 64 Z"
          />
          <path d="M66 36 L77 38 L67 43" />
          <circle className="dot" cx="57" cy="35" r="2" />
          <path className="thin" d="M40 60 C46 67 56 67 62 60" />
        </g>
        <path className="thin a-ripple" d="M12 82 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" />
      </>
    ),
  },
  milk: {
    spot: 'sky',
    art: (
      <>
        <g className="a-hop">
          <path className="f" d="M30 38 H62 V84 H30 Z" />
          <path d="M30 38 L36 24 H56 L62 38" />
          <path d="M36 24 V17 H56 V24" />
          <path className="thin" d="M36 24 L46 38 L56 24" />
          <path d="M46 50 C42 56 40 60 40 63 C40 67 43 70 46 70 C49 70 52 67 52 63 C52 60 50 56 46 50 Z" />
        </g>
        <path d="M14 84 H82" />
      </>
    ),
  },
  eye: {
    spot: 'sky',
    art: (
      <>
        <path d="M12 50 C24 32 72 32 84 50 C72 68 24 68 12 50 Z" />
        <g className="a-blink">
          <circle className="f" cx="48" cy="50" r="13" />
          <circle className="dot" cx="48" cy="50" r="5.5" />
        </g>
        <path className="thin" d="M24 36 l-4 -6 M36 31 l-2 -7 M48 29 v-7 M60 31 l2 -7 M72 36 l4 -6" />
      </>
    ),
  },
  'to-see': {
    spot: 'lilac',
    art: (
      <>
        <g className="a-bob">
          <path d="M22 50 L27 32 H39 L42 48 M74 50 L69 32 H57 L54 48" />
          <circle className="f" cx="31" cy="62" r="14" />
          <circle className="f" cx="65" cy="62" r="14" />
          <circle cx="31" cy="62" r="7" />
          <circle cx="65" cy="62" r="7" />
          <path d="M42 52 H54 M43 60 H53" />
        </g>
        <path className="thin a-twinkle" d="M27 22 l-3 -7 M48 20 v-8 M69 22 l3 -7" />
      </>
    ),
  },
  white: {
    spot: 'coral',
    art: (
      <>
        <circle cx="48" cy="66" r="17" />
        <circle cx="48" cy="36" r="12" />
        <circle className="dot" cx="44" cy="33" r="1.6" />
        <circle className="dot" cx="52" cy="33" r="1.6" />
        <path className="f" d="M48 37 L61 39.5 L48 42 Z" />
        <circle className="dot" cx="48" cy="58" r="1.6" />
        <circle className="dot" cx="48" cy="67" r="1.6" />
        <path d="M33 59 L21 50 M63 59 L75 50" />
        <path className="thin a-twinkle" d="M18 20 v10 M13 25 h10 M14.5 21.5 l7 7 M21.5 21.5 l-7 7" />
        <path
          className="thin a-twinkle"
          d="M80 28 v8 M76 32 h8"
          style={{ animationDelay: '1.4s' }}
        />
        <path d="M14 84 H82" />
      </>
    ),
  },
  black: {
    spot: 'coral',
    art: (
      <g className="a-hop">
        <path className="dot" d="M32 24 H64 V54 H32 Z" />
        <path className="f" d="M32 54 H64 V62 H32 Z" />
        <path
          className="dot"
          d="M16 67 C16 62 25 62 32 62 H64 C71 62 80 62 80 67 C80 71 70 71 48 71 C26 71 16 71 16 67 Z"
        />
      </g>
    ),
  },
  coffee: {
    spot: 'coral',
    art: (
      <>
        <path className="f" d="M26 44 H64 V60 C64 71 56 78 45 78 C34 78 26 71 26 60 Z" />
        <path d="M64 49 C75 47 77 62 64 64" />
        <path d="M18 80 C26 86 64 86 72 80" />
        <g className="a-steam">
          <path className="thin" d="M36 36 c-4 -5 4 -8 0 -14" />
        </g>
        <g className="a-steam" style={{ animationDelay: '-1.1s' }}>
          <path className="thin" d="M46 34 c-4 -5 4 -8 0 -14" />
        </g>
        <g className="a-steam" style={{ animationDelay: '-2.2s' }}>
          <path className="thin" d="M55 36 c-4 -5 4 -8 0 -14" />
        </g>
      </>
    ),
  },
  'to-speak': {
    spot: 'sky',
    art: (
      <>
        <path
          className="f"
          d="M50 18 H80 C84 18 86 20 86 24 V42 C86 46 84 48 80 48 H62 L52 56 L54 48 H50 C46 48 44 46 44 42 V24 C44 20 46 18 50 18 Z"
        />
        <circle className="dot a-twinkle" cx="56" cy="33" r="2.2" />
        <circle className="dot a-twinkle" cx="65" cy="33" r="2.2" style={{ animationDelay: '0.4s' }} />
        <circle className="dot a-twinkle" cx="74" cy="33" r="2.2" style={{ animationDelay: '0.8s' }} />
        <circle cx="28" cy="54" r="13" />
        <circle className="dot" cx="32" cy="51" r="1.6" />
        <ellipse cx="36" cy="59" rx="2.6" ry="1.9" />
        <path d="M12 84 C12 74 18 68 28 68 C38 68 44 74 44 84" />
      </>
    ),
  },
  new: {
    spot: 'sky',
    art: (
      <>
        <path
          className="f"
          d="M16 70 V50 C24 50 28 54 34 54 C40 54 42 48 46 46 H52 C58 56 70 58 78 62 C82 64 82 67 82 70 Z"
        />
        <path d="M12 70 H84 C84 75 81 77 77 77 H19 C15 77 12 75 12 70 Z" />
        <path className="thin" d="M44 52 l6 -2 M47 57 l6 -2 M50 62 l6 -2" />
        <path className="a-twinkle" d="M68 18 v12 M62 24 h12" />
        <path className="a-twinkle" d="M84 38 v7 M80.5 41.5 h7" style={{ animationDelay: '0.9s' }} />
        <path className="a-twinkle" d="M24 26 v7 M20.5 29.5 h7" style={{ animationDelay: '1.8s' }} />
      </>
    ),
  },
  old: {
    spot: 'lilac',
    art: (
      <>
        <path className="f" d="M28 84 V62 C28 50 34 44 44 45 C52 46 56 52 56 60 V84 Z" />
        <g className="a-rock">
          <circle cx="42" cy="30" r="10" />
          <path className="thin" d="M32 31 q-2 -4 1 -7 M52 31 q2 -4 -1 -7" />
          <circle cx="38" cy="31" r="3" />
          <circle cx="46.5" cy="31" r="3" />
          <path d="M41 31 h2.5" />
          <path className="thin" d="M39 37 q3 2 6 0" />
        </g>
        <path d="M50 54 L64 60" />
        <path d="M64 84 V60 C64 54 71 54 71 59" />
        <path d="M12 84 H84" />
      </>
    ),
  },
  tea: {
    spot: 'sage',
    art: (
      <>
        <path
          className="f"
          d="M28 52 C28 44 38 40 48 40 C58 40 68 44 68 52 V64 C68 74 60 80 48 80 C36 80 28 74 28 64 Z"
        />
        <path d="M40 40 C40 34 56 34 56 40" />
        <circle className="dot" cx="48" cy="32.5" r="2.4" />
        <path d="M28 55 C20 53 16 46 11 43 C13 52 18 62 28 66" />
        <path d="M68 50 C80 48 82 68 68 68" />
        <g className="a-steam">
          <path className="thin" d="M12 36 c-3 -4 3 -7 0 -12" />
        </g>
        <g className="a-steam" style={{ animationDelay: '-1.5s' }}>
          <path className="thin" d="M18 34 c-3 -4 3 -7 0 -12" />
        </g>
        <path d="M16 84 H80" />
      </>
    ),
  },
  egg: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-rock">
          <path d="M32 46 C32 34 38 18 48 18 C58 18 64 34 64 46" />
          <path className="thin" d="M55 26 q3 4 3 9" />
          <path className="f" d="M30 46 H66 C66 58 58 64 48 64 C38 64 30 58 30 46 Z" />
          <path d="M44 64 V72 M52 64 V72" />
          <path className="f" d="M34 72 H62 L64 78 H32 Z" />
        </g>
        <path d="M14 82 H82" />
      </>
    ),
  },
  mouth: {
    spot: 'red',
    art: (
      <g className="a-pulse">
        <path className="f" d="M14 46 C24 34 38 36 48 41 C58 36 72 34 82 46 C72 64 24 64 14 46 Z" />
        <path d="M14 46 C30 53 66 53 82 46" />
        <path className="thin" d="M26 42 q4 -2 8 -1" />
      </g>
    ),
  },
  nose: {
    spot: 'coral',
    art: (
      <>
        <circle cx="48" cy="48" r="30" />
        <circle className="dot" cx="37" cy="40" r="2" />
        <circle className="dot" cx="59" cy="40" r="2" />
        <path className="f" d="M48 40 C44 48 40 54 41 58 C42 62 54 62 55 58 C56 54 52 48 48 40 Z" />
        <path className="thin" d="M40 68 q8 4 16 0" />
        <g className="a-float">
          <path className="thin" d="M30 58 q-4 -2 -8 0 M66 58 q4 -2 8 0" />
        </g>
      </>
    ),
  },
  'to-read': {
    spot: 'lilac',
    art: (
      <>
        <path d="M24 60 C24 52 34 47 48 47 C62 47 72 52 72 60" />
        <circle cx="48" cy="30" r="11" />
        <path className="dot" d="M37 29 C36.5 21 41 18 48 18 C55 18 59.5 21 59 29 C56 24 52 23 48 23.5 C44 23 40 24 37 29 Z" />
        <circle cx="44" cy="32" r="3" />
        <circle cx="52" cy="32" r="3" />
        <path d="M47 32 h2" />
        <g className="a-blink">
          <circle className="dot" cx="44" cy="33" r="1.1" />
          <circle className="dot" cx="52" cy="33" r="1.1" />
        </g>
        <path className="f" d="M48 62 C40 57 30 56 22 58 V82 C30 80 40 81 48 85 C56 81 66 80 74 82 V58 C66 56 56 57 48 62 Z" />
        <path d="M48 62 V85" />
        <path className="thin" d="M28 65 q8 -1 15 1 M28 71 q8 -1 15 1 M53 66 q7 -2 15 -1 M53 72 q7 -2 15 -1" />
      </>
    ),
  },
  'to-write': {
    spot: 'mustard',
    art: (
      <>
        <path d="M16 22 H60 V84 H16 Z" />
        <path className="thin" d="M22 34 H52 M22 44 H48" />
        <path className="a-draw" pathLength="100" d="M22 58 c4 -6 6 6 10 0 s6 6 10 0 s6 6 10 0" />
        <g className="a-feed">
          <path className="f" d="M58 52 L80 30 L86 36 L64 58 Z" />
          <path d="M58 52 L54 62 L64 58" />
          <path className="dot" d="M55.5 58.5 L54 62 L57.5 60.5 Z" />
          <path d="M77 33 l6 6" />
        </g>
      </>
    ),
  },
  door: {
    spot: 'coral',
    art: (
      <>
        <path d="M26 84 V18 H70 V84" />
        <g className="a-open">
          <path className="f" d="M30 84 V22 H66 V84 Z" />
          <path className="thin" d="M36 30 H56 V48 H36 Z M36 56 H56 V76 H36 Z" />
          <circle className="dot" cx="61" cy="54" r="2.2" />
        </g>
        <path d="M12 84 H84" />
      </>
    ),
  },
  window: {
    spot: 'sky',
    art: (
      <>
        <rect className="f" x="22" y="18" width="52" height="56" />
        <g className="a-nudge">
          <path className="thin" d="M28 38 C28 33 34 31 36 34 C38 30 44 31 44 36 C47 36 47 40 44 40 H30 C27 40 26 38 28 38 Z" />
        </g>
        <path d="M48 18 V74 M22 46 H74" />
        <path d="M16 74 H80 V81 H16 Z" />
      </>
    ),
  },
  table: {
    spot: 'mustard',
    art: (
      <>
        <path className="f" d="M12 46 H84 V54 H12 Z" />
        <path d="M18 54 V84 M78 54 V84" />
        <path d="M40 34 H54 V40 C54 44 51 46 47 46 C43 46 40 44 40 40 Z" />
        <path d="M54 36 C59 36 59 42 54 42" />
        <g className="a-steam">
          <path className="thin" d="M47 28 c-3 -4 3 -6 0 -11" />
        </g>
        <path d="M8 84 H88" />
      </>
    ),
  },
  chair: {
    spot: 'coral',
    art: (
      <g className="a-rock">
        <path className="f" d="M24 20 C28 17 34 17 36 20 L42 56 L34 58 Z" />
        <path className="f" d="M34 56 H70 V62 H34 Z" />
        <path d="M39 40 H64 V56" />
        <path d="M38 62 L36 77 M66 62 L68 77" />
        <path d="M16 74 C32 84 62 84 82 72" />
      </g>
    ),
  },
  bed: {
    spot: 'sky',
    art: (
      <>
        <path d="M14 84 V40 C14 34 24 34 24 40 V60" />
        <path d="M24 60 H82 V72 H14" />
        <path d="M18 72 V84 M78 72 V84" />
        <path d="M26 54 C26 48 38 48 38 54 C38 60 26 60 26 54 Z" />
        <g className="a-bob">
          <path className="f" d="M36 60 V50 C50 46 68 46 80 50 V60 Z" />
        </g>
      </>
    ),
  },
  city: {
    spot: 'lilac',
    art: (
      <>
        <path className="f" d="M12 84 V48 H28 V84 Z" />
        <path className="f" d="M31 84 V26 H49 V84 Z" />
        <path className="f" d="M52 84 V40 H66 V84 Z" />
        <path className="f" d="M69 84 V56 H83 V84 Z" />
        <path d="M40 26 V16" />
        <path className="dot a-twinkle" d="M17 55 h4 v4 h-4 Z M36 33 h4 v4 h-4 Z M36 51 h4 v4 h-4 Z M57 47 h4 v4 h-4 Z M73 63 h4 v4 h-4 Z" />
        <path
          className="dot a-twinkle"
          d="M17 68 h4 v4 h-4 Z M40 42 h4 v4 h-4 Z M40 62 h4 v4 h-4 Z M57 60 h4 v4 h-4 Z M73 73 h4 v4 h-4 Z"
          style={{ animationDelay: '-1.6s' }}
        />
        <path d="M8 84 H88" />
      </>
    ),
  },
  street: {
    spot: 'mustard',
    art: (
      <>
        <path d="M8 40 H88" />
        <path d="M26 84 L44 40 M68 84 L52 40" />
        <path className="bold a-step" d="M48 45 v3" />
        <path className="bold a-step" d="M48 55 v5" style={{ animationDelay: '0.8s' }} />
        <path className="bold a-step" d="M48 70 v8" style={{ animationDelay: '1.6s' }} />
        <path d="M78 84 V28 C78 22 70 22 68 26" />
        <path className="f" d="M64 26 H72 L70 32 H66 Z" />
        <path className="thin a-twinkle" d="M62 38 l-3 4 M68 38 v5 M74 38 l3 4" />
        <path className="thin" d="M14 52 C14 46 22 46 22 52 C25 52 25 57 22 57 H14 C11 57 11 52 14 52 Z M18 57 V64" />
      </>
    ),
  },
  'to-buy': {
    spot: 'coral',
    art: (
      <g className="a-drive">
        <path d="M44 34 V24 H56 V34 M30 34 C30 26 34 22 40 24 V34" />
        <path className="f" d="M23 34 H78 L70 62 H28 Z" />
        <path d="M10 22 H20 L28 62" />
        <path d="M28 62 L26 70 H72" />
        <circle cx="34" cy="76" r="4.5" />
        <circle cx="66" cy="76" r="4.5" />
      </g>
    ),
  },
  train: {
    spot: 'red',
    art: (
      <>
        <g className="a-drive">
          <path className="f" d="M16 52 H54 V72 H16 Z" />
          <path className="f" d="M54 34 H76 V72 H54 Z" />
          <path d="M60 40 H70 V50 H60 Z" />
          <path d="M51 34 H79" />
          <path d="M24 52 V40 H32 V52" />
          <path d="M16 72 L10 78 H16" />
          <circle cx="26" cy="76" r="6" />
          <circle cx="44" cy="76" r="6" />
          <circle cx="66" cy="76" r="6" />
        </g>
        <g className="a-smoke">
          <circle className="thin" cx="28" cy="31" r="4" />
        </g>
        <g className="a-smoke" style={{ animationDelay: '-1.2s' }}>
          <circle className="thin" cx="33" cy="22" r="5" />
        </g>
        <g className="a-smoke" style={{ animationDelay: '-2.4s' }}>
          <circle className="thin" cx="40" cy="13" r="5.5" />
        </g>
        <path d="M6 83 H90" />
      </>
    ),
  },
  bus: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-drive">
          <path className="f" d="M12 68 V34 C12 30 15 28 19 28 H76 C81 28 84 32 84 38 V68 Z" />
          <path d="M18 36 H32 V48 H18 Z M36 36 H50 V48 H36 Z M54 36 H68 V48 H54 Z" />
          <path d="M73 36 H84" />
          <path className="thin" d="M12 56 H84" />
          <circle className="dot" cx="28" cy="70" r="6" />
          <circle className="dot" cx="68" cy="70" r="6" />
        </g>
        <path d="M8 77 H88" />
      </>
    ),
  },
  airport: {
    spot: 'sky',
    art: (
      <>
        <path d="M70 84 V44 M78 84 V44" />
        <path className="f" d="M64 34 H84 L80 44 H68 Z" />
        <path d="M66 34 C66 28 82 28 82 34" />
        <g className="a-hop">
          <g transform="rotate(-18 36 50)">
            <path
              className="f"
              d="M12 50 C12 46 16 45 22 45 H50 C56 45 60 48 60 50 C60 52 56 55 50 55 H22 C16 55 12 54 12 50 Z"
            />
            <path d="M32 51 L24 65 H30 L42 53" />
            <path d="M16 46 L12 36 H18 L25 45" />
            <path className="thin" d="M36 49 h2 M42 49 h2 M48 49 h2" />
          </g>
        </g>
        <path d="M8 84 H88" />
      </>
    ),
  },
  hotel: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-hop">
          <path className="f" d="M22 66 C22 50 33 40 48 40 C63 40 74 50 74 66 Z" />
          <path d="M48 40 V35 M42 35 H54" />
          <path d="M44 35 C44 31 52 31 52 35" />
          <path className="thin" d="M31 59 C33 52 38 48 44 46" />
        </g>
        <path d="M16 66 H80 V72 H16 Z" />
        <path className="thin a-twinkle" d="M28 34 l-6 -5 M68 34 l6 -5 M48 25 v-8" />
      </>
    ),
  },
  money: {
    spot: 'sage',
    art: (
      <>
        <path className="f" d="M12 30 H68 V60 H12 Z" />
        <circle cx="40" cy="45" r="8" />
        <path className="thin" d="M18 36 h6 M56 54 h6" />
        <g className="a-hop">
          <path d="M52 66 V76 C52 79 58 81 66 81 C74 81 80 79 80 76 V66" />
          <ellipse className="f" cx="66" cy="66" rx="14" ry="4.5" />
          <path className="thin" d="M52 71 C52 74 58 76 66 76 C74 76 80 74 80 71" />
        </g>
      </>
    ),
  },
  time: {
    spot: 'sky',
    art: (
      <>
        <circle className="f" cx="48" cy="50" r="30" />
        <path className="thin" d="M48 24 v5 M48 71 v5 M22 50 h5 M69 50 h5" />
        <path className="bold" d="M48 50 L59 56" />
        <path className="a-tick" d="M48 50 V30" />
        <circle className="dot" cx="48" cy="50" r="2.5" />
        <path d="M30 76 L25 84 M66 76 L71 84" />
      </>
    ),
  },
  day: {
    spot: 'mustard',
    art: (
      <>
        <circle className="f" cx="66" cy="28" r="10" />
        <g className="a-rays">
          <path className="thin" d="M66 12 v-5 M82 28 h5 M77 17 l4 -4 M55 17 l-4 -4 M77 39 l4 4" />
        </g>
        <g className="a-nudge">
          <path className="thin" d="M16 38 C16 33 22 31 24 34 C26 30 32 31 32 36 C35 36 35 40 32 40 H18 C15 40 14 38 16 38 Z" />
        </g>
        <path d="M8 70 C24 54 40 54 54 66 C62 58 76 58 88 68" />
        <path d="M24 84 V72 L32 65 L40 72 V84" />
        <path d="M8 84 H88" />
      </>
    ),
  },
  week: {
    spot: 'lilac',
    art: (
      <>
        <rect x="10" y="30" width="76" height="40" rx="5" />
        <path d="M10 42 H86" />
        <path d="M28 24 V35 M68 24 V35" />
        {[15.4, 26.3, 37.1, 48, 58.9, 69.7, 80.6].map((cx, i) => (
          <circle
            key={cx}
            className="f a-step"
            cx={cx}
            cy="56"
            r="4"
            style={{ animationDelay: `${i * 0.34}s` }}
          />
        ))}
      </>
    ),
  },
  year: {
    spot: 'coral',
    art: (
      <>
        <rect x="16" y="22" width="64" height="62" rx="4" />
        <path className="thin" d="M26 17 v9 M36 17 v9 M46 17 v9 M56 17 v9 M66 17 v9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <rect
            key={i}
            className="f a-step"
            x={22 + (i % 4) * 14}
            y={32 + Math.floor(i / 4) * 16}
            width="10"
            height="11"
            rx="1.5"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </>
    ),
  },
  hot: {
    spot: 'red',
    art: (
      <>
        <path d="M42 63 V22 C42 15 54 15 54 22 V63" />
        <path className="f" d="M45 64 V26 H51 V64 Z" />
        <circle className="f" cx="48" cy="70" r="10" />
        <path className="thin" d="M57 30 h4 M57 40 h4 M57 50 h4" />
        <g className="a-float">
          <path className="thin" d="M26 52 c-4 -4 4 -8 0 -12 M72 52 c-4 -4 4 -8 0 -12" />
        </g>
      </>
    ),
  },
  cold: {
    spot: 'sky',
    art: (
      <>
        <g className="a-shake">
          <path d="M42 63 V22 C42 15 54 15 54 22 V63" />
          <path className="f" d="M45 64 V54 H51 V64 Z" />
          <circle className="f" cx="48" cy="70" r="10" />
          <path className="thin" d="M57 30 h4 M57 40 h4 M57 50 h4" />
        </g>
        <path className="thin a-twinkle" d="M24 26 v14 M17 33 h14 M19 28 l10 10 M29 28 l-10 10" />
        <path
          className="thin a-twinkle"
          d="M74 50 v10 M69 55 h10 M70.5 51.5 l7 7 M77.5 51.5 l-7 7"
          style={{ animationDelay: '1.3s' }}
        />
      </>
    ),
  },
  happy: {
    spot: 'mustard',
    art: (
      <g className="a-hop">
        <circle className="f" cx="48" cy="48" r="28" />
        <path d="M35 44 q4.5 -6 9 0 M52 44 q4.5 -6 9 0" />
        <path d="M34 54 C38 67 58 67 62 54" />
      </g>
    ),
  },
  sad: {
    spot: 'sky',
    art: (
      <>
        <circle className="f" cx="48" cy="48" r="28" />
        <circle className="dot" cx="39" cy="44" r="2" />
        <circle className="dot" cx="57" cy="44" r="2" />
        <path className="thin" d="M33 38 l9 -3 M63 38 l-9 -3" />
        <path d="M38 63 C42 56 54 56 58 63" />
        <g className="a-tear">
          <path d="M57 50 C55 54 54 56 54 57.5 C54 59.5 55.5 61 57 61 C58.5 61 60 59.5 60 57.5 C60 56 59 54 57 50 Z" />
        </g>
      </>
    ),
  },
  'to-want': {
    spot: 'mustard',
    art: (
      <>
        <g className="a-pulse">
          <path
            className="f"
            d="M66 12 L70 23 L81 24 L73 31 L75 42 L66 36 L57 42 L59 31 L51 24 L62 23 Z"
          />
        </g>
        <g className="a-reach">
          <g transform="translate(32 64) rotate(32) scale(0.6) translate(-50 -55)">
            <path d="M40 84 C37 76 36 68 37 61 L27 52 C23.5 48.5 27 43.5 31 46 L41 54 L41 31 C41 26 50 26 50 31 L50 26 C50 21 59 21 59 26 L59 29 C59 24 68 24 68 29 L68 37 C68 32 76 32 76 37 L76 62 C76 75 69 84 58 85 L46 85 C43 85 41 84.5 40 84 Z" />
            <path d="M50 31 V48 M59 29 V47 M68 37 V49" />
            <path d="M42 85 V104 M74 76 V104" />
          </g>
        </g>
        <path className="thin a-twinkle" d="M56 50 l4 -4 M64 56 l5 -2 M50 44 l2 -5" />
      </>
    ),
  },
  'to-have': {
    spot: 'rose',
    art: (
      <>
        <g className="a-bob">
          <path className="f" d="M28 40 H68 V68 H28 Z" />
          <path className="f" d="M24 32 H72 V40 H24 Z" />
          <path d="M48 32 V68" />
          <path d="M48 32 C40 21 33 27 40 32 M48 32 C56 21 63 27 56 32" />
        </g>
        <path d="M12 82 C18 74 26 69 34 69 H40 M84 82 C78 74 70 69 62 69 H56" />
        <path className="thin" d="M24 76 C28 72 32 71 36 72 M72 76 C68 72 64 71 60 72" />
      </>
    ),
  },
  'to-be': {
    spot: 'sky',
    art: (
      <>
        <path className="f" d="M48 12 C62 12 70 24 70 40 C70 56 62 68 48 68 C34 68 26 56 26 40 C26 24 34 12 48 12 Z" />
        <circle cx="48" cy="36" r="9" />
        <circle className="dot" cx="45" cy="35" r="1.4" />
        <circle className="dot" cx="51" cy="35" r="1.4" />
        <path className="thin" d="M45 40 q3 2.5 6 0" />
        <path d="M35 63 C35 54 40 49 48 49 C56 49 61 54 61 63" />
        <path d="M48 68 V80 M36 84 H60" />
        <path className="thin a-twinkle" d="M33 24 l4 -4 M32 31 l8 -8" />
      </>
    ),
  },
  'to-do': {
    spot: 'mustard',
    art: (
      <>
        <g className="a-arm">
          <path className="f" d="M26 74 L52 42 L57 46 L31 78 Z" />
          <path className="dot" d="M46 32 L62 46 L68 40 L52 26 Z" />
        </g>
        <path d="M72 62 V82 M66 62 H78" />
        <path className="thin a-twinkle" d="M82 58 l4 -3 M64 56 l-3 -4" />
        <path d="M12 84 H86" />
      </>
    ),
  },
  'to-know': {
    spot: 'mustard',
    art: (
      <>
        <g className="a-pulse">
          <path
            className="f"
            d="M64 12 C72 12 78 18 78 26 C78 31 75 34 72 37 V42 H56 V37 C53 34 50 31 50 26 C50 18 56 12 64 12 Z"
          />
          <path d="M57 46 H71 M59 50 H69" />
        </g>
        <path className="thin a-twinkle" d="M64 4 v4 M84 26 h4 M44 26 h-4 M80 11 l3 -3 M48 11 l-3 -3" />
        <circle cx="36" cy="62" r="14" />
        <circle className="dot" cx="31" cy="60" r="1.6" />
        <circle className="dot" cx="41" cy="60" r="1.6" />
        <path className="thin" d="M31 67 q5 3 10 0" />
        <path className="thin" d="M44 48 q4 -3 8 -6" />
      </>
    ),
  },
  'to-give': {
    spot: 'rose',
    art: (
      <>
        <g className="a-nudge">
          <path className="f" d="M26 38 H50 V62 H26 Z" />
          <path d="M38 38 V62 M26 50 H50" />
          <path d="M38 38 C33 31 28 33 32 38 M38 38 C43 31 48 33 44 38" />
          <path d="M8 62 H40 C44 62 46 58 42 56" />
          <path d="M8 68 H38" />
        </g>
        <path d="M88 60 H68 C64 60 62 56 65 54 H72 M88 66 H66" />
      </>
    ),
  },
  'to-take': {
    spot: 'coral',
    art: (
      <>
        <g className="a-hop">
          <path d="M42 8 V44 M54 8 V44" />
          <path d="M36 44 H60 M36 44 V62 M60 44 V62" />
          <path className="f" d="M34 56 H62 V80 H34 Z" />
        </g>
        <path className="thin" d="M78 72 V46 M72 52 l6 -6 l6 6" />
        <path d="M12 84 H84" />
      </>
    ),
  },
  child: {
    spot: 'rose',
    art: (
      <>
        <g className="a-bob">
          <path
            className="f"
            d="M66 12 C74 12 78 18 78 25 C78 33 71 39 66 40 C61 39 54 33 54 25 C54 18 58 12 66 12 Z"
          />
          <path className="thin" d="M66 40 l-2 3 h4 Z" />
        </g>
        <path className="thin" d="M66 43 C62 52 68 58 57 65" />
        <circle cx="40" cy="50" r="9" />
        <path d="M35 42 q5 -5 9 -1" />
        <circle className="dot" cx="37" cy="50" r="1.4" />
        <circle className="dot" cx="43" cy="50" r="1.4" />
        <path className="thin" d="M37.5 54 q2.5 2 5 0" />
        <path d="M32 84 V67 C32 62 36 60 40 60 C44 60 48 62 48 67 V84" />
        <path d="M47 65 L57 65 M33 65 L27 73" />
        <path d="M14 84 H82" />
      </>
    ),
  },
  man: {
    spot: 'sky',
    art: (
      <>
        <path className="f" d="M24 84 V70 C24 60 34 54 48 54 C62 54 72 60 72 70 V84 Z" />
        <path d="M40 55 C42 60 54 60 56 55" />
        <circle cx="48" cy="34" r="12" />
        <path className="dot" d="M36 32 C35 24 40 20 48 20 C56 20 61 24 60 32 C58 27 54 26 48 26.5 C42 26 38 27 36 32 Z" />
        <path className="thin" d="M37 38 C39 45 43 47 48 47 C53 47 57 45 59 38" />
        <g className="a-blink">
          <circle className="dot" cx="43.5" cy="34" r="1.6" />
          <circle className="dot" cx="52.5" cy="34" r="1.6" />
        </g>
        <path className="thin" d="M45 41 q3 1.5 6 0" />
      </>
    ),
  },
  woman: {
    spot: 'rose',
    art: (
      <>
        <path className="f" d="M26 84 V70 C26 61 36 56 48 56 C60 56 70 61 70 70 V84 Z" />
        <path d="M42 57 L48 64 L54 57" />
        <path d="M36 36 C34 24 40 18 48 18 C56 18 62 24 60 36 C60 44 62 52 66 56 M36 36 C36 44 34 52 30 56" />
        <circle cx="48" cy="34" r="11" />
        <path className="thin" d="M38 30 C42 25 52 24 58 30" />
        <g className="a-blink">
          <circle className="dot" cx="44" cy="35" r="1.5" />
          <circle className="dot" cx="52" cy="35" r="1.5" />
        </g>
        <path className="thin" d="M45 40 q3 2 6 0" />
      </>
    ),
  },
  teacher: {
    spot: 'sage',
    art: (
      <>
        <path className="f" d="M36 16 H86 V54 H36 Z" />
        <path className="thin a-draw" pathLength="100" d="M44 28 H64 M44 37 H76 M44 46 H58" />
        <path d="M70 54 L74 66 M52 54 L48 66" />
        <circle cx="20" cy="50" r="8" />
        <path className="dot" d="M12 49 C12 43 15 41 20 41 C25 41 28 43 28 49 C26 45 23 44.5 20 45 C17 44.5 14 45 12 49 Z" />
        <circle className="dot" cx="23" cy="51" r="1.3" />
        <path d="M10 84 V67 C10 62 14 60 20 60 C26 60 30 62 30 67 V84" />
        <path d="M28 66 L36 60" />
        <path className="thin" d="M36 60 L50 46" />
        <path d="M6 84 H90" />
      </>
    ),
  },
  doctor: {
    spot: 'sky',
    art: (
      <>
        <path d="M24 84 V68 C24 59 34 54 48 54 C62 54 72 59 72 68 V84" />
        <path d="M42 55 L48 66 L54 55 M48 66 V84" />
        <circle cx="48" cy="34" r="11" />
        <path className="dot" d="M37 33 C36.5 25 41 22 48 22 C55 22 59.5 25 59 33 C56 28 52 27 48 27.5 C44 27 40 28 37 33 Z" />
        <circle className="dot" cx="44" cy="35" r="1.5" />
        <circle className="dot" cx="52" cy="35" r="1.5" />
        <path className="thin" d="M45 40 q3 2 6 0" />
        <path className="thin" d="M40 56 C36 64 38 70 46 72 M56 56 C60 64 58 70 50 72 M46 72 H50 M48 72 V76" />
        <circle className="f" cx="48" cy="79" r="3" />
        <g className="a-pulse">
          <path className="f" d="M30 68 h4 v-4 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4 Z" />
        </g>
      </>
    ),
  },
  sun: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-turn">
          <path d="M48 10 v10 M48 76 v10 M10 48 h10 M76 48 h10 M21 21 l7 7 M68 68 l7 7 M75 21 l-7 7 M28 68 l-7 7" />
        </g>
        <circle className="f" cx="48" cy="48" r="18" />
        <circle className="dot" cx="42" cy="45" r="1.8" />
        <circle className="dot" cx="54" cy="45" r="1.8" />
        <path className="thin" d="M42 53 q6 5 12 0" />
      </>
    ),
  },
  rain: {
    spot: 'sky',
    art: (
      <>
        <path
          className="f"
          d="M22 46 C14 46 12 34 20 31 C20 22 32 18 38 24 C42 14 60 14 62 26 C70 24 78 30 76 38 C82 40 80 46 74 46 Z"
        />
        {[
          [30, 54, 0],
          [44, 54, 0.5],
          [58, 54, 1],
          [72, 54, 0.25],
          [37, 66, 0.75],
          [51, 66, 1.25],
          [65, 66, 0.1],
        ].map(([x, y, d]) => (
          <path key={`${x}-${y}`} className="a-fall" d={`M${x} ${y} l-3 7`} style={{ animationDelay: `${d}s` }} />
        ))}
      </>
    ),
  },
  tree: {
    spot: 'sage',
    art: (
      <>
        <path d="M44 84 V58 M52 84 V58" />
        <path className="thin" d="M48 70 L41 62" />
        <g className="a-sway">
          <path
            className="f"
            d="M48 12 C60 12 66 20 66 28 C74 30 78 38 74 46 C76 54 68 60 60 58 C56 62 40 62 36 58 C28 60 20 54 22 46 C18 38 22 30 30 28 C30 20 36 12 48 12 Z"
          />
        </g>
        <path d="M14 84 H82" />
      </>
    ),
  },
  flower: {
    spot: 'rose',
    art: (
      <>
        <g className="a-sway">
          <path d="M48 84 V42" />
          <path d="M48 68 C56 60 64 62 66 64 C60 70 54 70 48 68" />
          <circle className="f" cx="48" cy="21" r="7" />
          <circle className="f" cx="60" cy="30" r="7" />
          <circle className="f" cx="56" cy="44" r="7" />
          <circle className="f" cx="40" cy="44" r="7" />
          <circle className="f" cx="36" cy="30" r="7" />
          <circle className="dot" cx="48" cy="34" r="5" />
        </g>
        <path d="M18 84 H78" />
      </>
    ),
  },
  fish: {
    spot: 'coral',
    art: (
      <>
        <g className="a-swim">
          <path className="f" d="M66 48 L80 36 V60 Z" />
          <path className="f" d="M20 48 C30 34 54 32 66 48 C54 64 30 62 20 48 Z" />
          <circle className="dot" cx="30" cy="45" r="2" />
          <path className="thin" d="M44 40 C48 44 48 52 44 56" />
          <path className="thin" d="M20 48 l4 1" />
        </g>
        <g className="a-float">
          <circle className="thin" cx="14" cy="36" r="2.5" />
        </g>
        <g className="a-float" style={{ animationDelay: '-1.6s' }}>
          <circle className="thin" cx="10" cy="26" r="1.8" />
        </g>
        <path className="thin" d="M8 78 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0" />
      </>
    ),
  },
  bird: {
    spot: 'sky',
    art: (
      <>
        <g className="a-hop">
          <path
            className="f"
            d="M24 56 C24 42 36 34 50 36 C56 28 68 28 72 36 C74 40 72 44 70 46 C72 58 62 70 46 70 C32 70 24 64 24 56 Z"
          />
          <path d="M72 38 L82 40 L72 43" />
          <circle className="dot" cx="64" cy="37" r="1.8" />
          <path d="M24 56 L12 50 L14 60 L24 62" />
          <g className="a-flutter">
            <path d="M36 50 C42 44 54 46 56 56 C48 60 40 58 36 50 Z" />
          </g>
          <path d="M44 70 V80 M52 70 V80 M40 80 h8 M48 80 h8" />
        </g>
        <path d="M10 82 H86" />
      </>
    ),
  },
  foot: {
    spot: 'coral',
    art: (
      <>
        {[
          ['translate(34 62) rotate(-10)', '0s'],
          ['translate(62 34) rotate(10) scale(-1 1)', '1.2s'],
        ].map(([t, delay]) => (
          <g key={t} transform={t}>
            <g className="a-step" style={{ animationDelay: delay }}>
              <path
                className="f"
                d="M0 16 C-7 16 -9 8 -8 0 C-7 -8 -3 -12 2 -12 C7 -12 9 -6 8 2 C7 9 6 16 0 16 Z"
              />
              <circle className="f" cx="-5" cy="-17" r="2.8" />
              <circle className="f" cx="0.5" cy="-19.5" r="2.2" />
              <circle className="f" cx="5" cy="-19" r="1.9" />
              <circle className="f" cx="8.5" cy="-16" r="1.6" />
              <circle className="f" cx="10.5" cy="-12" r="1.4" />
            </g>
          </g>
        ))}
      </>
    ),
  },
  key: {
    spot: 'mustard',
    art: (
      <>
        <circle className="dot" cx="48" cy="12" r="2.2" />
        <g className="a-swing">
          <circle className="f" cx="48" cy="28" r="12" />
          <circle cx="48" cy="28" r="4.5" />
          <path d="M48 40 V82" />
          <path d="M48 66 H57 V71 M48 75 H59 V82 H48" />
        </g>
      </>
    ),
  },
  'to-run': {
    spot: 'sage',
    art: (
      <>
        <g className="a-hop">
          <circle className="f" cx="57" cy="22" r="8" />
          <path className="bold" d="M54 31 L45 54" />
          <path className="bold" d="M51 37 L62 45 L69 39 M51 37 L39 40 L32 48" />
          <path className="bold" d="M45 54 L57 63 L55 77 M45 54 L35 66 L23 64" />
        </g>
        <path className="thin a-nudge" d="M8 30 H22 M4 42 H20 M10 54 H22" />
        <path d="M12 84 H84" />
      </>
    ),
  },
  phone: {
    spot: 'lilac',
    art: (
      <>
        <g className="a-shake">
          <rect className="f" x="32" y="14" width="32" height="66" rx="6" />
          <path d="M37 24 H59 V64 H37 Z" />
          <path d="M44 72 h8" />
        </g>
        <path
          className="thin a-twinkle"
          d="M72 30 c4 4 4 12 0 16 M78 25 c6 6 6 20 0 26 M24 30 c-4 4 -4 12 0 16 M18 25 c-6 6 -6 20 0 26"
        />
      </>
    ),
  },
  cheese: {
    spot: 'mustard',
    art: (
      <g className="a-bob">
        <path className="f" d="M14 56 L62 28 C72 32 80 42 82 56 Z" />
        <path className="f" d="M14 56 H82 V80 H14 Z" />
        <circle cx="30" cy="68" r="4" />
        <circle cx="56" cy="65" r="3" />
        <circle cx="70" cy="73" r="2.5" />
        <ellipse cx="54" cy="46" rx="4" ry="2.4" />
      </g>
    ),
  },
  ear: {
    spot: 'coral',
    art: (
      <>
        <path
          className="f"
          d="M38 74 C30 70 32 60 38 58 C30 50 26 40 30 30 C34 20 46 14 56 18 C66 22 70 34 66 46 C63 54 56 58 54 66 C52 74 44 78 38 74 Z"
        />
        <path className="thin" d="M44 54 C38 46 40 34 48 30 C56 28 60 36 56 42 C52 46 48 44 48 40" />
        <g className="a-twinkle">
          <path className="thin" d="M76 34 c4 4 4 12 0 16 M82 28 c7 7 7 21 0 28" />
        </g>
      </>
    ),
  },
  'to-listen': {
    spot: 'sky',
    art: (
      <>
        <path className="bold" d="M22 54 V46 C22 30 34 20 48 20 C62 20 74 30 74 46 V54" />
        <rect className="f" x="15" y="50" width="14" height="24" rx="5" />
        <rect className="f" x="67" y="50" width="14" height="24" rx="5" />
        <g className="a-float">
          <path d="M44 66 V46 L56 43 V60" />
          <circle className="dot" cx="41" cy="66" r="3.2" />
          <circle className="dot" cx="53" cy="60" r="3.2" />
        </g>
      </>
    ),
  },
  brown: {
    spot: 'brown',
    art: (
      <g className="a-sway">
        <path d="M48 33 C48 27 52 23 56 21" />
        <path className="f" d="M33 44 C33 62 40 74 48 78 C56 74 63 62 63 44 Z" />
        <path className="f" d="M29 42 C29 30 67 30 67 42 C67 47 29 47 29 42 Z" />
        <path className="thin" d="M36 37 l4 5 M44 34 l4 6 M52 34 l4 6 M60 37 l3 4" />
        <path className="thin" d="M54 54 q2 8 -2 14" />
      </g>
    ),
  },
  cake: {
    spot: 'rose',
    art: (
      <>
        <path className="f" d="M22 50 H74 V78 H22 Z" />
        <path d="M22 58 C26 63 30 63 32 58 C34 64 40 64 42 58 C46 63 50 63 52 58 C56 64 62 64 64 58 C68 63 72 63 74 58" />
        <path d="M14 80 H82" />
        <path d="M46 50 V36 H50 V50" />
        <g className="a-twinkle">
          <path d="M48 33 C44 29 46 25 48 21 C50 25 52 29 48 33 Z" />
        </g>
      </>
    ),
  },
  kitchen: {
    spot: 'sage',
    art: (
      <>
        <path className="f" d="M18 52 H78 V84 H18 Z" />
        <path d="M26 62 H70 V78 H26 Z" />
        <circle className="dot" cx="30" cy="57" r="1.6" />
        <circle className="dot" cx="38" cy="57" r="1.6" />
        <circle className="dot" cx="66" cy="57" r="1.6" />
        <path d="M30 32 H58 V46 C58 50 55 52 52 52 H36 C33 52 30 50 30 46 Z" />
        <path d="M30 36 h-5 M58 36 h5 M28 32 H60 M42 32 C42 28 46 28 46 32" />
        <g className="a-steam">
          <path className="thin" d="M38 24 c-3 -4 3 -6 0 -10" />
        </g>
        <g className="a-steam" style={{ animationDelay: '-1.6s' }}>
          <path className="thin" d="M50 24 c-3 -4 3 -6 0 -10" />
        </g>
        <path d="M10 84 H86" />
      </>
    ),
  },
  lamp: {
    spot: 'mustard',
    art: (
      <>
        <path className="f" d="M34 20 H62 L72 48 H24 Z" />
        <path d="M48 48 V76" />
        <path d="M34 82 H62 C62 78 56 76 48 76 C40 76 34 78 34 82 Z" />
        <path className="thin" d="M58 48 V58" />
        <circle className="dot" cx="58" cy="59.5" r="1.5" />
        <path className="thin a-twinkle" d="M24 56 l-6 6 M34 58 l-3 8 M66 58 l3 8 M72 56 l6 6" />
      </>
    ),
  },
  shop: {
    spot: 'coral',
    art: (
      <>
        <path d="M14 20 H82 V31 H14 Z" />
        <path d="M18 84 V44 M78 84 V44" />
        <path className="f" d="M12 31 H84 L80 44 H16 Z" />
        <path d="M30 31 L28 44 M45 31 L44 44 M60 31 L60 44 M74 31 L76 44" />
        <path d="M22 52 H48 V72 H22 Z" />
        <path className="thin" d="M26 66 h8 M37 62 h8" />
        <path d="M56 84 V52 H72 V84" />
        <g className="a-swing">
          <path className="thin" d="M61 58 L64 54 L67 58" />
          <rect x="58" y="58" width="12" height="7" />
        </g>
        <path d="M10 84 H86" />
      </>
    ),
  },
  'to-open': {
    spot: 'sky',
    art: (
      <>
        <path className="f" d="M22 48 H74 V80 H22 Z" />
        <g className="a-flutter">
          <path className="f" d="M20 40 H76 V48 H20 Z" />
        </g>
        <path className="thin a-twinkle" d="M48 34 v-10 M36 36 l-5 -7 M60 36 l5 -7" />
      </>
    ),
  },
  bag: {
    spot: 'lilac',
    art: (
      <g className="a-swing">
        <path d="M36 40 C36 24 60 24 60 40" />
        <path className="f" d="M24 40 H72 L78 80 H18 Z" />
        <path className="thin" d="M24 40 L48 56 L72 40" />
        <path d="M44 52 h8 v6 h-8 Z" />
      </g>
    ),
  },
  ticket: {
    spot: 'coral',
    art: (
      <g className="a-rock">
        <path
          className="f"
          d="M14 32 H82 V44 C78 44 76 46 76 50 C76 54 78 56 82 56 V68 H14 V56 C18 56 20 54 20 50 C20 46 18 44 14 44 Z"
        />
        <path className="thin" d="M62 34 v4 M62 42 v4 M62 50 v4 M62 58 v4 M62 64 v2" />
        <path className="thin" d="M26 42 H52 M26 50 H48 M26 58 H44" />
      </g>
    ),
  },
  bicycle: {
    spot: 'sky',
    art: (
      <>
        <g className="a-spin" style={{ animationDuration: '3s' }}>
          <circle cx="26" cy="62" r="14" />
          <path className="thin" d="M26 48 V76 M12 62 H40" />
        </g>
        <g className="a-spin" style={{ animationDuration: '3s' }}>
          <circle cx="70" cy="62" r="14" />
          <path className="thin" d="M70 48 V76 M56 62 H84" />
        </g>
        <path className="f" d="M40 40 H62 L48 62 Z" />
        <path d="M26 62 L40 40 M62 40 L70 62 M26 62 H48" />
        <path d="M36 33 H46 M40 33 V40 M62 40 L60 31 H68" />
        <circle className="dot" cx="48" cy="62" r="2.5" />
        <path d="M6 78 H90" />
      </>
    ),
  },
  boat: {
    spot: 'coral',
    art: (
      <>
        <g className="a-rock">
          <path d="M16 62 H80 L72 74 H24 Z" />
          <path d="M48 62 V16" />
          <path className="f" d="M50 18 L72 56 H50 Z" />
          <path className="f" d="M46 26 L30 56 H46 Z" />
        </g>
        <path className="thin a-ripple" d="M8 80 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0" />
      </>
    ),
  },
  month: {
    spot: 'lilac',
    art: (
      <>
        <rect x="14" y="22" width="68" height="62" rx="4" />
        <path className="f" d="M14 26 C14 24 16 22 18 22 H78 C80 22 82 24 82 26 V36 H14 Z" />
        <path d="M30 16 V28 M66 16 V28" />
        {[46, 56, 66, 76].flatMap((cy) =>
          [22, 30.7, 39.3, 48, 56.7, 65.3, 74].map((cx) => (
            <circle key={`${cx}-${cy}`} className="dot" cx={cx} cy={cy} r="1.5" />
          )),
        )}
        <g className="a-pulse">
          <circle cx="56.7" cy="66" r="5" />
        </g>
      </>
    ),
  },
  'to-love': {
    spot: 'red',
    art: (
      <g className="a-pulse">
        <path
          className="f"
          d="M48 78 C30 64 14 52 14 36 C14 26 22 18 32 18 C40 18 45 23 48 28 C51 23 56 18 64 18 C74 18 82 26 82 36 C82 52 66 64 48 78 Z"
        />
        <path className="thin" d="M24 36 C25 30 28 27 33 26" />
      </g>
    ),
  },
  snow: {
    spot: 'sky',
    art: (
      <>
        {[
          [22, 22, 0],
          [44, 14, 1.1],
          [68, 24, 2.2],
          [32, 42, 0.6],
          [56, 38, 1.7],
          [78, 46, 2.7],
        ].map(([x, y, d]) => (
          <path
            key={`${x}-${y}`}
            className="thin a-fall"
            d={`M${x} ${y - 4} v8 M${x - 4} ${y} h8 M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6`}
            style={{ animationDuration: '3.3s', animationDelay: `${d}s` }}
          />
        ))}
        <path className="f" d="M8 84 C14 70 30 68 40 75 C50 64 70 64 88 78 V84 Z" />
      </>
    ),
  },
  moon: {
    spot: 'lilac',
    art: (
      <>
        <g className="a-rock">
          <circle className="f" cx="46" cy="50" r="26" />
          <circle cx="38" cy="42" r="5" />
          <circle cx="56" cy="58" r="7" />
          <circle cx="53" cy="37" r="3" />
          <circle cx="34" cy="60" r="3" />
        </g>
        <path className="thin a-twinkle" d="M80 16 v8 M76 20 h8" />
        <circle className="dot a-twinkle" cx="16" cy="20" r="1.6" style={{ animationDelay: '1.1s' }} />
        <circle className="dot a-twinkle" cx="84" cy="74" r="1.4" style={{ animationDelay: '2s' }} />
      </>
    ),
  },
  star: {
    spot: 'mustard',
    art: (
      <>
        <g className="a-pulse">
          <path className="f" d="M48 12 L57 34 L81 36 L63 52 L69 76 L48 63 L27 76 L33 52 L15 36 L39 34 Z" />
        </g>
        <path className="thin a-twinkle" d="M82 68 v8 M78 72 h8" />
        <path className="thin a-twinkle" d="M14 66 v6 M11 69 h6" style={{ animationDelay: '1.4s' }} />
      </>
    ),
  },
  'to-help': {
    spot: 'coral',
    art: (
      <>
        <g className="a-rock">
          <path
            className="f"
            fillRule="evenodd"
            d="M24 44 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 Z M37 44 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 Z"
          />
          <path className="bold" d="M31 27 L40 36 M65 27 L56 36 M31 61 L40 52 M65 61 L56 52" />
          <path className="thin" d="M70 34 C78 30 84 34 86 42" />
        </g>
        <path className="thin a-ripple" d="M8 80 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0" />
      </>
    ),
  },
  baby: {
    spot: 'rose',
    art: (
      <g className="a-rock">
        <path
          className="f"
          d="M20 56 C18 32 32 16 48 16 C64 16 78 32 76 56 C72 54 68 54 66 56 C66 40 58 30 48 30 C38 30 30 40 30 56 C28 54 24 54 20 56 Z"
        />
        <circle cx="48" cy="52" r="18" />
        <g className="a-blink">
          <circle className="dot" cx="42" cy="50" r="1.6" />
          <circle className="dot" cx="54" cy="50" r="1.6" />
        </g>
        <ellipse cx="48" cy="60" rx="6" ry="2.6" />
        <circle cx="48" cy="64" r="2.2" />
        <path className="thin" d="M30 62 C30 70 34 74 40 76 M66 62 C66 70 62 74 56 76" />
      </g>
    ),
  },
};

if (import.meta.env.DEV) {
  const missing = ids.filter((id) => !drawings[id]);
  const unlisted = Object.keys(drawings).filter((id) => !ids.includes(id));
  if (missing.length || unlisted.length) {
    console.warn('Illustration ids out of sync', { missing, unlisted });
  }
}

export function getIllustration(id) {
  return drawings[id];
}
