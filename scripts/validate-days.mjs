// Checks every lesson file in src/data/days before a build.
// Errors stop the build; warnings are printed and the build goes on.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const daysDir = join(root, 'src', 'data', 'days');
const iconIds = new Set(JSON.parse(readFileSync(join(root, 'src', 'illustrations', 'ids.json'), 'utf8')));
// Ink people and scenes are not in ids.json, but every picture has its rendered copy.
const hasDrawing = (id) => iconIds.has(id) || existsSync(join(root, 'public', 'doodles', `${id}.png`));
const LANGS = ['en', 'de', 'fr', 'es'];

const errors = [];
const warnings = [];
const seenDays = new Map();
const seenWords = new Map();

const isText = (v) => typeof v === 'string' && v.trim().length > 0;

const files = readdirSync(daysDir).filter((f) => f.endsWith('.json')).sort();
if (files.length === 0) errors.push('No lesson files found in src/data/days.');

for (const file of files) {
  const where = `src/data/days/${file}`;
  let data;
  try {
    data = JSON.parse(readFileSync(join(daysDir, file), 'utf8'));
  } catch (e) {
    errors.push(`${where}: not valid JSON (${e.message})`);
    continue;
  }

  const nameMatch = file.match(/^day-(\d{3,})\.json$/);
  if (!nameMatch) errors.push(`${where}: file name must look like day-001.json`);

  if (!Number.isInteger(data.day) || data.day < 1) {
    errors.push(`${where}: "day" must be a whole number from 1 up`);
  } else {
    if (nameMatch && Number(nameMatch[1]) !== data.day) {
      errors.push(`${where}: file name says day ${Number(nameMatch[1])} but "day" is ${data.day}`);
    }
    if (seenDays.has(data.day)) errors.push(`${where}: day ${data.day} is also in ${seenDays.get(data.day)}`);
    seenDays.set(data.day, where);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date || '') || Number.isNaN(Date.parse(data.date))) {
    errors.push(`${where}: "date" must be a date written as YYYY-MM-DD`);
  }

  if (!Array.isArray(data.words) || data.words.length === 0) {
    errors.push(`${where}: "words" must be a list with at least one word`);
  } else {
    const inThisDay = new Set();
    data.words.forEach((w, i) => {
      const label = `${where} words[${i}]`;
      for (const lang of LANGS) {
        if (!isText(w[lang])) errors.push(`${label}: "${lang}" is missing or empty`);
      }
      if (w.icon !== undefined && !hasDrawing(w.icon)) {
        warnings.push(`${label}: icon "${w.icon}" has no drawing yet, so a letter tile is shown`);
      }
      const key = isText(w.en) ? w.en.trim().toLowerCase() : null;
      if (key) {
        if (inThisDay.has(key)) errors.push(`${label}: "${w.en}" appears twice in this day`);
        inThisDay.add(key);
        if (seenWords.has(key) && seenWords.get(key) !== data.day) {
          warnings.push(`${label}: "${w.en}" was already taught on day ${seenWords.get(key)}`);
        } else {
          seenWords.set(key, data.day);
        }
      }
    });
  }

  if (data.numbers !== undefined) {
    if (!Array.isArray(data.numbers)) {
      errors.push(`${where}: "numbers" must be a list`);
    } else {
      data.numbers.forEach((n, i) => {
        const label = `${where} numbers[${i}]`;
        if (!Number.isInteger(n.value) || n.value < 0) errors.push(`${label}: "value" must be a whole number`);
        if (!isText(n.roman)) errors.push(`${label}: "roman" is missing or empty`);
        for (const lang of LANGS) {
          if (!isText(n[lang])) errors.push(`${label}: "${lang}" is missing or empty`);
        }
      });
    }
  }
}

// Sections made of opposite pairs (Antonyms): every word in "pairs" must be found in the
// section's own "words", in a day file or in another section's "words", and each pair once.
const sectionsDir = join(root, 'src', 'data', 'sections');
const sectionFiles = readdirSync(sectionsDir).filter((f) => f.endsWith('.json'));
const sectionData = sectionFiles.map((f) => {
  try {
    return [f, JSON.parse(readFileSync(join(sectionsDir, f), 'utf8'))];
  } catch (e) {
    errors.push(`src/data/sections/${f}: not valid JSON (${e.message})`);
    return [f, {}];
  }
});
const known = new Set(seenWords.keys());
for (const [, data] of sectionData) for (const w of data.words || []) if (isText(w.en)) known.add(w.en.trim().toLowerCase());
let pairCount = 0;
for (const [file, data] of sectionData) {
  if (!data.pairs) continue;
  const where = `src/data/sections/${file}`;
  if (!Array.isArray(data.pairs)) {
    errors.push(`${where}: "pairs" must be a list of [word, opposite] pairs`);
    continue;
  }
  (data.words || []).forEach((w, i) => {
    for (const lang of LANGS) if (!isText(w[lang])) errors.push(`${where} words[${i}]: "${lang}" is missing or empty`);
    if (w.icon !== undefined && !hasDrawing(w.icon)) warnings.push(`${where} words[${i}]: icon "${w.icon}" has no drawing yet`);
  });
  const seenPairs = new Set();
  data.pairs.forEach((p, i) => {
    const label = `${where} pairs[${i}]`;
    if (!Array.isArray(p) || p.length !== 2 || !p.every(isText)) {
      errors.push(`${label}: must be two English words, like ["big", "small"]`);
      return;
    }
    const [a, b] = p.map((x) => x.trim().toLowerCase());
    if (a === b) errors.push(`${label}: a word can't be its own opposite`);
    for (const x of [a, b]) {
      if (!known.has(x)) errors.push(`${label}: "${x}" is not on the site yet; add it to this file's "words"`);
    }
    const key = [a, b].sort().join('|');
    if (seenPairs.has(key)) errors.push(`${label}: the pair "${a}" and "${b}" is listed twice`);
    seenPairs.add(key);
    pairCount += 1;
  });
}

for (const w of warnings) console.warn(`warning  ${w}`);
for (const e of errors) console.error(`error    ${e}`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s) in the lesson files. Fix them and run again.`);
  process.exit(1);
}
console.log(`Lesson files look good: ${files.length} day(s) and ${pairCount} antonym pair(s) checked.`);
