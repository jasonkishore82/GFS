// Marking typed answers in the exam. Lenient about capitals, extra spaces, bracketed notes
// like "(f)" and end punctuation, and about a missing article ("Wasser" for "das Wasser").
// Accents still count, because "a" and "ä" are different letters. Hindi may be typed
// in Hindi script or in Roman letters (see hindi.js), and Korean in Hangul or Roman letters
// (see korean.js).
import { isDevanagari, romanMatches, sameScript } from './hindi.js';
import * as ko from './korean.js';

const ARTICLES = {
  de: ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine'],
  fr: ['le', 'la', 'les', "l'", 'un', 'une', 'des'],
  es: ['el', 'la', 'los', 'las', 'un', 'una'],
  en: ['the', 'a', 'an', 'to'],
};

export function tidy(text) {
  return String(text)
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/[’`´]/g, "'")
    .replace(/[.!?¡¿,;:]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .normalize('NFC')
    .toLowerCase();
}

function dropArticle(text, lang) {
  for (const a of ARTICLES[lang] || []) {
    if (a.endsWith("'") && text.startsWith(a)) return text.slice(a.length).trim();
    if (text.startsWith(`${a} `)) return text.slice(a.length + 1).trim();
  }
  return text;
}

const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
// German without its keyboard: "schoen" for "schön".
const spelledOut = (text) => text.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');

// Every way the expected answer may be written: "der Cousin / die Cousine" accepts either.
// Notes in brackets go first, because one can hold a slash itself: "l'artiste (m/f)".
const splitForms = (text) => String(text).replace(/\s*\([^)]*\)/g, '').split('/').map((part) => tidy(part)).filter(Boolean);

// Returns 'right', 'article' (right word, article missing or wrong), 'accents'
// (right but for accents) or 'wrong'.
export function mark(typed, expected, lang) {
  const options = splitForms(expected);
  // Both forms typed out, "der Koch / die Köchin": as good as the weaker of the two.
  const parts = splitForms(typed);
  if (parts.length > 1 && options.length > 1) {
    const marks = parts.map((part) => mark(part, expected, lang));
    return ['wrong', 'accents', 'article', 'right'].find((m) => marks.includes(m));
  }
  const given = tidy(typed);
  if (!given) return 'wrong';
  if (options.includes(given)) return 'right';
  if (lang === 'hi') {
    if (isDevanagari(given)) return options.some((o) => sameScript(o, given)) ? 'right' : 'wrong';
    return romanMatches(given, options) ? 'right' : 'wrong';
  }
  if (lang === 'ko') {
    if (ko.isHangul(given)) return options.some((o) => ko.sameHangul(o, given)) ? 'right' : 'wrong';
    return ko.romanMatches(given, options) ? 'right' : 'wrong';
  }
  const bare = dropArticle(given, lang);
  if (options.some((o) => dropArticle(o, lang) === bare)) return 'article';
  if (options.some((o) => plain(dropArticle(o, lang)) === plain(bare))) return 'accents';
  if (lang === 'de' && options.some((o) => spelledOut(dropArticle(o, lang)) === bare)) return 'accents';
  return 'wrong';
}

export const SPECIAL_LETTERS = {
  de: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
  fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'ù', 'û', 'ë', 'ï', 'œ'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  hi: [],
  ko: [],
};

// The line under the answer box in the exam.
export const EXAM_HINT = {
  de: 'Include the article, like der, die or das. Capitals don\'t matter.',
  fr: 'Include the article, like le, la or l\'. Capitals don\'t matter.',
  es: 'Include the article, like el or la. Capitals don\'t matter.',
  hi: 'Type in Hindi script, or in Roman letters like "billi" for बिल्ली.',
  ko: 'Type in Hangul, or in Roman letters like "goyangi" for 고양이.',
};
