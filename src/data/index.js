// Days: every file in ./days is picked up at build time. The daily routines add words and
// numbers to these files; adding a lesson needs no code change.
const dayModules = import.meta.glob('./days/*.json', { eager: true, import: 'default' });

export const days = Object.values(dayModules).sort((a, b) => a.day - b.day);

export function getDay(number) {
  return days.find((d) => d.day === number);
}

export function formatDate(isoDate, style = 'long') {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00Z`);
  const options =
    style === 'short'
      ? { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }
      : { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}

// Sections: one file each in ./sections. A section's words are
//   - fromDays: English words pulled from the day files, with their translation and drawing;
//   - words: words that are only in the section;
//   - auto: "verbs" takes every "to ..." word from the days, "numbers" every day number.
const dayWords = new Map();
for (const day of days) {
  for (const word of day.words) {
    const key = word.en.trim().toLowerCase();
    if (!dayWords.has(key)) dayWords.set(key, { ...word, day: day.day });
  }
}

const allNumbers = days
  .flatMap((d) => d.numbers || [])
  .sort((a, b) => a.value - b.value)
  .filter((n, i, list) => i === 0 || list[i - 1].value !== n.value);

const sectionModules = import.meta.glob('./sections/*.json', { eager: true, import: 'default' });

// Every word that a section lists itself, so a section of pairs can borrow it by its English.
const sectionWords = new Map();
for (const data of Object.values(sectionModules)) {
  for (const word of data.words || []) {
    const key = word.en.trim().toLowerCase();
    if (!sectionWords.has(key)) sectionWords.set(key, word);
  }
}

// Antonyms: "pairs" lists opposite pairs by their English. Each word comes from the
// section's own "words" first, then from the days, then from any other section, so a word
// that is already on the site keeps one translation and one picture everywhere.
function buildPairs(id, data) {
  const own = new Map((data.words || []).map((w) => [w.en.trim().toLowerCase(), w]));
  const find = (en) => {
    const key = en.trim().toLowerCase();
    return own.get(key) || dayWords.get(key) || sectionWords.get(key);
  };
  const pairs = data.pairs
    .map(([a, b]) => ({ a: find(a), b: find(b) }))
    .filter((p) => p.a && p.b);
  const words = pairs.flatMap((p) => [p.a, p.b]);
  return { id, ...data, kind: data.page || 'pairs', pairs, words, count: words.length };
}

function buildSection([path, data]) {
  const id = path.match(/([a-z-]+)\.json$/)[1];
  if (data.pairs) return buildPairs(id, data);
  if (data.auto === 'numbers') {
    return { id, ...data, kind: 'numbers', words: [], numbers: allNumbers, count: allNumbers.length };
  }
  const pulled =
    data.auto === 'verbs'
      ? [...dayWords.values()].filter((w) => w.en.startsWith('to '))
      : (data.fromDays || []).map((en) => dayWords.get(en.toLowerCase())).filter(Boolean);
  const seen = new Set();
  const words = [...pulled, ...(data.words || [])].filter((w) => {
    const key = w.en.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  // first: English words to show at the top, in that order (the Verbs section's 20 key verbs).
  if (data.first) {
    const rank = new Map(data.first.map((en, i) => [en.toLowerCase(), i]));
    const at = (w) => rank.get(w.en.toLowerCase()) ?? Infinity;
    words.sort((a, b) => at(a) - at(b));
  }
  return { id, ...data, kind: data.page || 'words', words, count: words.length };
}

export const sections = Object.entries(sectionModules)
  .map(buildSection)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function getSection(id) {
  return sections.find((s) => s.id === id) || null;
}

export const totalWords = dayWords.size;

// Grammar: a section under Words; each file in ./grammar is one of its interactive subsections.
// A subsection has a title, blurb, cover, notes (one tip per language), optional quiz
// ("meaning": picture or English, pick the word; "listen": hear it, pick what you heard),
// and groups. A group has a title, a hint, rows ({ en, de, fr, es, ..., icon? }) and, when it
// only applies to some languages, langs: ["de"]. Rows are not word sections.
const grammarModules = import.meta.glob('./grammar/*.json', { eager: true, import: 'default' });

export const grammarTopics = Object.entries(grammarModules)
  .map(([path, data]) => ({
    id: path.match(/([a-z-]+)\.json$/)[1],
    ...data,
    words: data.groups.flatMap((g) => g.rows.map((r) => ({ ...r, langs: g.langs }))),
  }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function getGrammarTopic(id) {
  return grammarTopics.find((t) => t.id === id) || null;
}
