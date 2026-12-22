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
