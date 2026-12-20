// Hand-drawn doodle illustrations, one per word.
// Every drawing uses the same 96 × 96 grid, a 2.5 px ink line with round ends,
// and two fills: `fill-a` (the tile's tint, a little stronger) and `fill-b` (paper white).
// To add one, draw it here, add its id to ids.json and use that id as a word's "icon".

import ids from './ids.json';

const drawings = {
  hello: {
    tint: 'sand',
    art: (
      <g transform="rotate(-12 50 52)">
        <rect className="fill-a" x="36" y="30" width="9" height="30" rx="4.5" />
        <rect className="fill-a" x="45.5" y="23" width="9" height="37" rx="4.5" />
        <rect className="fill-a" x="55" y="25" width="9" height="35" rx="4.5" />
        <rect className="fill-a" x="64.5" y="33" width="8.5" height="27" rx="4.25" />
        <path className="fill-a" d="M40 60 L28.5 49.5 a5 5 0 0 0 -7 7 L36 71" />
        <path className="fill-a" d="M36 52 V63 a17 17 0 0 0 17 17 h3 a17 17 0 0 0 17 -17 V52" />
        <path className="fill-a no-stroke" d="M37.25 50 H71.75 V58 H37.25 Z" />
        <path d="M22 30 q-5 -7 0 -15" />
        <path d="M30 26 q-3 -5 0 -10" />
      </g>
    ),
  },
  goodbye: {
    tint: 'sky',
    art: (
      <>
        <path className="fill-a" d="M34 16 H66 V80 H34 Z" />
        <path className="fill-b" d="M34 16 L20 22 V86 L34 80 Z" />
        <circle className="ink" cx="25" cy="52" r="1.8" />
        <path d="M12 80 H84" />
        <path d="M46 48 H74" />
        <path d="M66 40 l8 8 l-8 8" />
      </>
    ),
  },
  'thank-you': {
    tint: 'rose',
    art: (
      <>
        <path
          className="fill-a"
          d="M48 76 C24 60 18 44 28 33 C36 25 45 28 48 35 C51 28 60 25 68 33 C78 44 72 60 48 76 Z"
        />
        <path d="M34 40 q2 -5 7 -5" className="soft" />
        <path d="M17 24 l-5 -4" />
        <path d="M20 16 l-1 -6" />
        <path d="M79 24 l5 -4" />
        <path d="M76 16 l1 -6" />
        <path d="M84 52 h6" />
        <path d="M12 52 h-6" />
      </>
    ),
  },
  please: {
    tint: 'lilac',
    art: (
      <>
        <path
          className="fill-b"
          d="M22 22 H74 a8 8 0 0 1 8 8 V58 a8 8 0 0 1 -8 8 H46 L32 78 V66 H22 a8 8 0 0 1 -8 -8 V30 a8 8 0 0 1 8 -8 Z"
        />
        <path
          className="fill-a"
          d="M48 56 C36 48 33 41 38 36 C42 32 46 34 48 38 C50 34 54 32 58 36 C63 41 60 48 48 56 Z"
        />
      </>
    ),
  },
  yes: {
    tint: 'sage',
    art: (
      <>
        <circle className="fill-a" cx="48" cy="48" r="28" />
        <path d="M35 49 l9 9 l18 -20" className="bold" />
      </>
    ),
  },
  no: {
    tint: 'rose',
    art: (
      <>
        <circle className="fill-a" cx="48" cy="48" r="28" />
        <path d="M38 38 l20 20 M58 38 l-20 20" className="bold" />
      </>
    ),
  },
  water: {
    tint: 'sky',
    art: (
      <>
        <path className="fill-b" d="M30 20 H62 L58 78 a4 4 0 0 1 -4 4 H38 a4 4 0 0 1 -4 -4 Z" />
        <path
          className="fill-a no-stroke"
          d="M31.7 45 Q39 41 46 45 T60.3 45 L58 78 a4 4 0 0 1 -4 4 H38 a4 4 0 0 1 -4 -4 Z"
        />
        <path d="M31.7 45 Q39 41 46 45 T60.3 45" />
        <path d="M30 20 H62 L58 78 a4 4 0 0 1 -4 4 H38 a4 4 0 0 1 -4 -4 Z" />
        <path d="M40 54 v14" className="soft" />
        <path className="fill-a" d="M76 22 C76 22 69 31 69 36 a7 7 0 0 0 14 0 C83 31 76 22 76 22 Z" />
      </>
    ),
  },
  bread: {
    tint: 'sand',
    art: (
      <>
        <path
          className="fill-a"
          d="M16 62 C16 42 30 32 48 32 C66 32 80 42 80 62 V68 a7 7 0 0 1 -7 7 H23 a7 7 0 0 1 -7 -7 Z"
        />
        <path d="M33 45 l6 9" />
        <path d="M45 42 l6 9" />
        <path d="M57 44 l6 9" />
        <path d="M10 82 H86" className="soft" />
      </>
    ),
  },
  house: {
    tint: 'sand',
    art: (
      <>
        <path className="fill-b" d="M61 34 V20 h7 v20" />
        <path className="fill-a" d="M28 44 L48 26 L68 44 V80 H28 Z" />
        <path d="M20 50 L48 24 L76 50" />
        <path className="fill-b" d="M42 80 V63 a6 6 0 0 1 12 0 V80" />
        <rect className="fill-b" x="56" y="50" width="8" height="8" rx="1.5" />
        <path d="M12 80 H84" />
      </>
    ),
  },
  friend: {
    tint: 'sage',
    art: (
      <>
        <path className="fill-a" d="M44 80 V69 a15 15 0 0 1 30 0 V80" />
        <circle className="fill-b" cx="59" cy="40" r="9" />
        <path className="fill-b" d="M22 80 V69 a15 15 0 0 1 30 0 V80" />
        <circle className="fill-b" cx="37" cy="40" r="9" />
        <path
          className="fill-a"
          d="M48 26 C42 22 40 18 43 15 C45 13 47 14 48 16 C49 14 51 13 53 15 C56 18 54 22 48 26 Z"
        />
        <path d="M12 80 H84" />
      </>
    ),
  },
  family: {
    tint: 'sky',
    art: (
      <>
        <path className="fill-b" d="M14 80 V67 a14 14 0 0 1 28 0 V80" />
        <circle className="fill-b" cx="28" cy="38" r="8.5" />
        <path className="fill-b" d="M54 80 V67 a14 14 0 0 1 28 0 V80" />
        <circle className="fill-b" cx="68" cy="38" r="8.5" />
        <path className="fill-a" d="M37 80 V73 a11 11 0 0 1 22 0 V80" />
        <circle className="fill-a" cx="48" cy="52" r="7" />
        <path d="M8 80 H88" />
      </>
    ),
  },
  book: {
    tint: 'lilac',
    art: (
      <>
        <path className="fill-b" d="M48 30 C40 24 28 23 16 27 V73 C28 69 40 70 48 76 Z" />
        <path className="fill-a" d="M48 30 C56 24 68 23 80 27 V73 C68 69 56 70 48 76 Z" />
        <path d="M24 37 q8 -2 16 1 M24 46 q8 -2 16 1 M24 55 q8 -2 16 1" className="soft" />
        <path d="M56 38 q8 -3 16 -1 M56 47 q8 -3 16 -1" className="soft" />
      </>
    ),
  },
  school: {
    tint: 'rose',
    art: (
      <>
        <path className="fill-a" d="M48 24 V12 l11 4 l-11 4" />
        <path className="fill-b" d="M24 46 L48 28 L72 46 V80 H24 Z" />
        <path d="M18 50 L48 26 L78 50" />
        <circle className="fill-a" cx="48" cy="44" r="5" />
        <path className="fill-a" d="M42 80 V66 a6 6 0 0 1 12 0 V80" />
        <rect className="fill-a" x="29" y="56" width="7" height="9" rx="1.5" />
        <rect className="fill-a" x="60" y="56" width="7" height="9" rx="1.5" />
        <path d="M10 80 H86" />
      </>
    ),
  },
  work: {
    tint: 'sand',
    art: (
      <>
        <path d="M38 34 V29 a5 5 0 0 1 5 -5 h10 a5 5 0 0 1 5 5 V34" />
        <rect className="fill-a" x="16" y="34" width="64" height="42" rx="7" />
        <path d="M16 52 H80" />
        <rect className="fill-b" x="43" y="47" width="10" height="10" rx="2" />
      </>
    ),
  },
  food: {
    tint: 'sage',
    art: (
      <>
        <path d="M36 40 c-4 -6 4 -9 0 -16" className="soft" />
        <path d="M48 38 c-4 -6 4 -9 0 -16" className="soft" />
        <path d="M60 40 c-4 -6 4 -9 0 -16" className="soft" />
        <path className="fill-b" d="M40 74 v5 h16 v-5" />
        <path className="fill-a" d="M16 50 H80 C80 64 66 75 48 75 C30 75 16 64 16 50 Z" />
        <path d="M24 56 q24 6 48 0" className="soft" />
      </>
    ),
  },
  morning: {
    tint: 'sand',
    art: (
      <>
        <path className="fill-a" d="M28 64 a20 20 0 0 1 40 0 Z" />
        <path d="M48 32 v-10 M27 41 l-7 -7 M69 41 l7 -7 M18 58 h-8 M78 58 h8" />
        <path d="M10 64 H86" />
        <path d="M24 74 H50 M58 74 H72" className="soft" />
      </>
    ),
  },
  night: {
    tint: 'lilac',
    art: (
      <>
        <path className="fill-a" d="M54 18 A30 30 0 1 0 78 62 A24 24 0 0 1 54 18 Z" />
        <path d="M72 22 v8 M68 26 h8" />
        <path d="M80 40 v5 M77.5 42.5 h5" />
        <circle className="ink" cx="22" cy="20" r="1.6" />
        <circle className="ink" cx="84" cy="78" r="1.6" />
      </>
    ),
  },
  today: {
    tint: 'sky',
    art: (
      <>
        <rect className="fill-b" x="18" y="24" width="60" height="56" rx="7" />
        <path className="fill-a" d="M18 31 a7 7 0 0 1 7 -7 H71 a7 7 0 0 1 7 7 V40 H18 Z" />
        <path d="M34 16 V30 M62 16 V30" />
        <circle className="ink" cx="31" cy="52" r="2" />
        <circle className="ink" cx="48" cy="52" r="2" />
        <circle className="ink" cx="65" cy="52" r="2" />
        <circle className="ink" cx="31" cy="67" r="2" />
        <circle className="fill-a" cx="48" cy="67" r="7" />
        <circle className="ink" cx="65" cy="67" r="2" />
      </>
    ),
  },
  tomorrow: {
    tint: 'sage',
    art: (
      <>
        <rect className="fill-b" x="12" y="24" width="56" height="54" rx="7" />
        <path className="fill-a" d="M12 31 a7 7 0 0 1 7 -7 H61 a7 7 0 0 1 7 7 V39 H12 Z" />
        <path d="M27 16 V30 M53 16 V30" />
        <circle className="ink" cx="26" cy="52" r="2" />
        <circle className="ink" cx="40" cy="52" r="2" />
        <circle className="ink" cx="54" cy="52" r="2" />
        <circle className="ink" cx="26" cy="65" r="2" />
        <circle className="ink" cx="40" cy="65" r="2" />
        <circle className="fill-a" cx="70" cy="70" r="15" />
        <path d="M63 70 H77 M71 64 l6 6 l-6 6" />
      </>
    ),
  },
  cat: {
    tint: 'sand',
    art: (
      <>
        <path d="M67 80 C82 80 84 64 75 60" />
        <path className="fill-a" d="M29 84 C27 67 34 57 48 57 C62 57 69 67 67 84 Z" />
        <path
          className="fill-a"
          d="M31 44 L29 21 L42 31 Q48 29 54 31 L67 21 L65 44 C65 54 58 61 48 61 C38 61 31 54 31 44 Z"
        />
        <circle className="ink" cx="41.5" cy="43" r="2" />
        <circle className="ink" cx="54.5" cy="43" r="2" />
        <path className="ink" d="M46 48.5 h4 l-2 2.5 Z" />
        <path d="M48 51 q-2 4 -6 2.5 M48 51 q2 4 6 2.5" className="soft" />
        <path d="M37 49 h-10 M37 52.5 l-9 3 M59 49 h10 M59 52.5 l9 3" className="soft" />
        <path d="M14 84 H82" />
      </>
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

export function hasIllustration(id) {
  return Boolean(id && drawings[id]);
}

export function getIllustration(id) {
  return drawings[id];
}
