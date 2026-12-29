// Tests for the Learning Lab: marking typed answers, sound, saved results and the topic tests.
// Runs before each build (npm test).
import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { createServer } from 'vite';

const store = new Map();
let blocked = false;
globalThis.window = Object.assign(new EventTarget(), {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => {
      if (blocked) throw new Error('blocked');
      store.set(k, String(v));
    },
    removeItem: (k) => store.delete(k),
  },
  speechSynthesis: { cancel() {}, getVoices: () => [], speak: (u) => said.push(u) },
});
// Without recordings every word goes to the browser's voice, so this stands in for the sound.
const said = [];
globalThis.SpeechSynthesisUtterance = class {
  constructor(text) {
    this.text = text;
  }
};
window.SpeechSynthesisUtterance = globalThis.SpeechSynthesisUtterance;

const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
after(() => server.close());
const load = (path) => server.ssrLoadModule(path);
const { mark } = await load('/src/lib/answer.js');
const { speak, stopSpeech, recordingFor } = await load('/src/lib/speech.js');
const progress = await load('/src/lib/progress.js');
const { openTest, topicTests } = await load('/src/data/lessons.js');
const { days, sections } = await load('/src/data/index.js');

beforeEach(() => {
  store.clear();
  blocked = false;
});

const day = (ago) => {
  const d = new Date();
  d.setDate(d.getDate() - ago);
  return progress.localDate(d);
};
const results = (lang) => JSON.parse(store.get(`gfs-lessons-${lang}`));

test('exam: every word on the site is right when typed as shown, with or without its note', () => {
  for (const w of [...days.flatMap((d) => d.words), ...sections.flatMap((s) => s.words)]) {
    for (const lang of ['de', 'fr', 'es']) {
      assert.equal(mark(w[lang], w[lang], lang), 'right', `${lang} ${w[lang]}`);
      for (const part of w[lang].replace(/\s*\([^)]*\)/g, '').split('/')) assert.equal(mark(part, w[lang], lang), 'right', `${lang} ${part}`);
    }
  }
});

test('exam: notes with a slash, œ, and German without its keyboard', () => {
  assert.equal(mark("l'artiste", "l'artiste (m/f)", 'fr'), 'right');
  assert.equal(mark('f)', "l'artiste (m/f)", 'fr'), 'wrong');
  assert.equal(mark('la soeur', 'la sœur', 'fr'), 'accents');
  assert.equal(mark('schoen', 'schön', 'de'), 'accents');
  assert.equal(mark('schon', 'schön', 'de'), 'accents');
  assert.equal(mark('Wasser', 'das Wasser', 'de'), 'article');
  assert.equal(mark('der Koch / die Katze', 'der Koch / die Köchin', 'de'), 'wrong');
  assert.equal(mark('Milch', 'das Wasser', 'de'), 'wrong');
  assert.equal(mark('', 'das Wasser', 'de'), 'wrong');
});

test('sound: a new word stops the one before, and a stopped word starts nothing', () => {
  assert.equal(recordingFor('xyz', 'de'), null);
  said.length = 0;
  const log = [];
  speak('xyz eins', 'de', { onEnd: (stopped) => (stopped ? log.push('stopped') : speak('xyz zwei', 'de')) });
  speak('xyz drei', 'de', { onEnd: (stopped) => log.push(`three ${stopped}`) });
  assert.deepEqual(said.map((u) => u.text), ['xyz eins', 'xyz drei']);
  said[0].onend(); // late news from the stopped word
  assert.deepEqual(log, ['stopped']);
  said[1].onend();
  assert.deepEqual(log, ['stopped', 'three false']);
  speak('xyz eins', 'de', { onEnd: () => speak('xyz zwei', 'de') });
  said.at(-1).onend();
  assert.equal(said.at(-1).text, 'xyz zwei', 'a finished word goes on to the next');
  stopSpeech();
});

test('progress: a retake keeps the run of days and the best score', () => {
  store.set('gfs-lessons-de', JSON.stringify({ 'a-1': { date: day(2), score: 1 }, 'a-2': { date: day(1), score: 1 } }));
  progress.saveLesson('a-3', 1, 'de');
  assert.equal(progress.streakOf(results('de')), 3);
  progress.saveLesson('a-2', 0.5, 'de');
  progress.saveLesson('a-2', 0.7, 'de');
  assert.equal(progress.streakOf(results('de')), 3);
  assert.equal(results('de')['a-2'].score, 0.7);
  assert.equal(results('de')['a-2'].best, 1);
});

test('progress: damaged results are left out', () => {
  store.set('gfs-lessons-fr', JSON.stringify({ 'a-1': null, 'a-2': 5, 'a-3': { score: 1 } }));
  progress.saveLesson('a-4', 1, 'fr');
  assert.deepEqual(Object.keys(results('fr')), ['a-4']);
});

test('topic tests: twenty different words from the topic, a new mix each time', () => {
  for (const t of topicTests) {
    const { items, all } = openTest(t.id);
    assert.equal(items.length, t.items.length, t.id);
    assert.equal(new Set(items).size, items.length, t.id);
    assert.ok(items.every((w) => all.includes(w)), t.id);
  }
  const mixes = new Set(Array.from({ length: 5 }, () => openTest('t-animals').items.map((w) => w.en).join()));
  assert.ok(mixes.size > 1);
});
