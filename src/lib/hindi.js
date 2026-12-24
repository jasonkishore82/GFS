// Hindi answers can be typed in Hindi script or in Roman letters ("billi" for बिल्ली).
// Roman spellings of Hindi vary a lot (billi, billee; ghar, ghara), so both sides are
// reduced to a loose key: no h after a letter, no short a inside a word, doubled letters
// once, and ee/oo read as i/u. Nasal marks may be typed or left out.

const VOWELS = { अ: 'a', आ: 'aa', इ: 'i', ई: 'ee', उ: 'u', ऊ: 'oo', ऋ: 'ri', ए: 'e', ऐ: 'ai', ओ: 'o', औ: 'au', ऑ: 'o' };
const SIGNS = { 'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'o' };
const CONSONANTS = {
  क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'n', च: 'ch', छ: 'chh', ज: 'j', झ: 'jh', ञ: 'n',
  ट: 't', ठ: 'th', ड: 'd', ढ: 'dh', ण: 'n', त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n',
  प: 'p', फ: 'ph', ब: 'b', भ: 'bh', म: 'm', य: 'y', र: 'r', ल: 'l', व: 'v',
  श: 'sh', ष: 'sh', स: 's', ह: 'h',
};
const NUKTA_FORMS = { क: 'q', ख: 'kh', ग: 'g', ज: 'z', फ: 'f', ड: 'r', ढ: 'rh' };
const VIRAMA = '्';
const NUKTA = '़';

export function romanize(text, { nasal = true } = {}) {
  const chars = [...String(text).normalize('NFD')];
  let out = '';
  for (let i = 0; i < chars.length; i += 1) {
    const c = chars[i];
    if (CONSONANTS[c]) {
      let sound = CONSONANTS[c];
      if (chars[i + 1] === NUKTA) {
        sound = NUKTA_FORMS[c] || sound;
        i += 1;
      }
      out += sound;
      const next = chars[i + 1];
      if (next === VIRAMA) i += 1;
      else if (SIGNS[next]) {
        out += SIGNS[next];
        i += 1;
      } else out += 'a';
    } else if (VOWELS[c]) out += VOWELS[c];
    else if (c === 'ं' || c === 'ँ') out += nasal ? 'n' : '';
    else if (c === 'ः') out += 'h';
    else if (c === NUKTA) continue;
    else out += c;
  }
  return out;
}

function looseKey(latin) {
  return String(latin)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      word
        .replace(/ee/g, 'i')
        .replace(/oo/g, 'u')
        .replace(/y/g, 'i')
        .replace(/w/g, 'v')
        .replace(/z/g, 'j')
        .replace(/q/g, 'k')
        .replace(/ph/g, 'f')
        .replace(/(?!^)h/g, '')
        .replace(/(.)\1+/g, '$1')
        .replace(/(?!^)a/g, ''),
    )
    .join(' ');
}

export const isDevanagari = (text) => /[\u0900-\u097f]/.test(text);

// True when a Roman spelling matches one of the expected Hindi forms.
export function romanMatches(typed, expectedForms) {
  const given = looseKey(typed);
  if (!given) return false;
  return expectedForms.some(
    (form) => looseKey(romanize(form)) === given || looseKey(romanize(form, { nasal: false })) === given,
  );
}

// Hindi script typed without the dot (nukta) or with ं for ँ still counts.
export function sameScript(a, b) {
  const norm = (t) => t.normalize('NFD').replace(/\u093c/g, '').replace(/ँ/g, 'ं');
  return norm(a) === norm(b);
}
