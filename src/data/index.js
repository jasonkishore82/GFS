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

function buildSection([path, data]) {
  const id = path.match(/([a-z-]+)\.json$/)[1];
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
// A topic is like a section (title, blurb, cover, words) plus groups (rows of its table)
// and notes (one short tip per language). Its words are not word sections.
const grammarModules = import.meta.glob('./grammar/*.json', { eager: true, import: 'default' });

export const grammarTopics = Object.entries(grammarModules)
  .map(([path, data]) => ({ id: path.match(/([a-z-]+)\.json$/)[1], ...data }))
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export function getGrammarTopic(id) {
  return grammarTopics.find((t) => t.id === id) || null;
}
