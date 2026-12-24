// Korean answers can be typed in Hangul or in Roman letters ("goyangi" for 고양이).
// Hangul syllables are spelt out with the Revised Romanization letters, and both sides are
// reduced to a loose key, so common spellings (eo/o, eu/u, ae/e, k/g, t/d, p/b, l/r) all match.

const INITIAL = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const MEDIAL = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const FINAL = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];

export function romanize(text) {
  let out = '';
  for (const ch of String(text)) {
    const code = ch.codePointAt(0) - 0xac00;
    if (code < 0 || code > 11171) {
      out += ch;
      continue;
    }
    const i = Math.floor(code / 588);
    const m = Math.floor((code % 588) / 28);
    const f = code % 28;
    out += INITIAL[i] + MEDIAL[m] + FINAL[f];
  }
  return out;
}

function looseKey(latin) {
  return String(latin)
    .toLowerCase()
    .replace(/[^a-z ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .join('')
    .replace(/eo/g, 'o')
    .replace(/eu/g, 'u')
    .replace(/oo/g, 'u')
    .replace(/ae/g, 'e')
    .replace(/ee/g, 'i')
    .replace(/[kq]/g, 'g')
    .replace(/t/g, 'd')
    .replace(/p/g, 'b')
    .replace(/l/g, 'r')
    .replace(/b(?=[nm])/g, 'm')
    .replace(/g(?=[nm])/g, 'ng')
    .replace(/d(?=[nm])/g, 'n')
    .replace(/ch/g, 'j')
    .replace(/sh/g, 's')
    .replace(/w/g, '')
    .replace(/h/g, '')
    .replace(/(.)\1+/g, '$1');
}

export const isHangul = (text) => /[\uac00-\ud7a3\u3131-\u318e]/.test(text);

export function romanMatches(typed, expectedForms) {
  const given = looseKey(typed);
  if (!given) return false;
  return expectedForms.some((form) => looseKey(romanize(form)) === given);
}

// Spaces don't matter in Hangul answers: "안녕히가세요" counts for "안녕히 가세요".
export const sameHangul = (a, b) => a.replace(/\s+/g, '') === b.replace(/\s+/g, '');
