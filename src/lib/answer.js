// Marking typed answers in the exam. Lenient about capitals, extra spaces, bracketed notes
// like "(f)" and end punctuation, and about a missing article ("Wasser" for "das Wasser").
// Accents still count, because "a" and "ä" are different letters.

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
    .toLocaleLowerCase();
}

function dropArticle(text, lang) {
  for (const a of ARTICLES[lang] || []) {
    if (a.endsWith("'") && text.startsWith(a)) return text.slice(a.length).trim();
    if (text.startsWith(`${a} `)) return text.slice(a.length + 1).trim();
  }
  return text;
}

const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');

// Every way the expected answer may be written: "der Cousin / die Cousine" accepts either.
function forms(expected) {
  return String(expected)
    .split('/')
    .map((part) => tidy(part))
    .filter(Boolean);
}

// Returns 'right', 'article' (right word, article missing or wrong), 'accents'
// (right but for accents) or 'wrong'.
export function mark(typed, expected, lang) {
  const given = tidy(typed);
  if (!given) return 'wrong';
  const options = forms(expected);
  if (options.includes(given)) return 'right';
  const bare = dropArticle(given, lang);
  if (options.some((o) => dropArticle(o, lang) === bare)) return 'article';
  if (options.some((o) => plain(dropArticle(o, lang)) === plain(bare))) return 'accents';
  return 'wrong';
}

export const SPECIAL_LETTERS = {
  de: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
  fr: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'ù', 'û', 'ë', 'ï', 'œ'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
};
