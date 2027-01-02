// Tests for GFS School, Grade 1: every answer in the data, the marking, the steps and saved
// progress. Runs before each build (npm test).
import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { createServer } from 'vite';

const store = new Map();
globalThis.window = Object.assign(new EventTarget(), {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  },
});
const server = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
after(() => server.close());
const load = (path) => server.ssrLoadModule(path);
const c = await load('/src/school/grade1/content.js');
const steps = await load('/src/school/grade1/steps.js');
const saved = await load('/src/school/grade1/store.js');
const { standing } = await load('/src/school/grade1/standing.js');

const LANGS = ['de', 'fr', 'es'];
const SEEDS = Array.from({ length: 60 }, (_, i) => 1 + i * 7919);
const spoken = (t) => t.replace(/\s*\([^)]*\)/g, '').trim();
const sorted = (list) => [...list].sort().join('|');
const each = (f) => LANGS.forEach((lang) => SEEDS.forEach((seed) => f(lang, seed)));
beforeEach(() => store.clear());

// ---------- The data ----------

test('every word has a text and an English meaning in every language', () => {
  for (const lang of LANGS) {
    for (const u of c.units) {
      const words = c.unitWords(u, lang);
      assert.ok(words.length >= 10, `${u.id} ${lang}`);
      for (const w of words) {
        assert.ok(w[lang]?.trim(), `${lang} ${w.key} has no text`);
        assert.ok(w.en || w.value, `${w.key} has no meaning`);
      }
      assert.equal(new Set(words.map((w) => w.key)).size, words.length, `${u.id} repeats a key`);
    }
  }
});

test('lesson pages: three for each unit and language, each with one right option', () => {
  for (const lang of LANGS) {
    for (const u of c.units) {
      const pages = c.lessonPages(u.id, lang);
      assert.ok(pages.length >= 3, `${u.id} ${lang} has ${pages.length} pages`);
      for (const p of pages) {
        assert.equal(p.options.filter((o) => o === p.answer).length, 1, `${p.title}: ${p.answer}`);
        assert.equal(new Set(p.options).size, p.options.length, `${p.title} repeats an option`);
      }
    }
  }
});

test('writing tasks accept their own answer, and a gap is really in its sentence', () => {
  each((lang, seed) => {
    for (const u of c.units) {
      for (const { q } of c.writeRounds(u.id)(lang, seed)) {
        assert.ok(q.answer, `${lang} ${u.id} ${q.text}`);
        for (const a of q.answers) assert.ok(c.judge(a, q.answers, lang).ok, `${lang} ${a}`);
        assert.ok(c.judge(` ${q.answer.toLowerCase()} `, q.answers, lang).ok, `${lang} lower case ${q.answer}`);
        assert.ok(!c.judge('xyz', q.answers, lang).ok);
        if (q.mode === 'gap') {
          const { before, after: rest } = c.gapOf(q.item, lang);
          assert.equal(before + q.answer + rest, q.item[lang]);
        }
      }
    }
  });
});

// ---------- The questions ----------

function goodQuestion(q, lang) {
  const id = `${lang} ${q.unit} ${q.kind} ${q.prompt} ${q.answer}`;
  assert.ok(q.right?.text && q.right?.en, `${id}: nothing to go over`);
  if (q.options) {
    assert.equal(q.options.filter((o) => o.key === q.answer).length, 1, `${id}: one right option`);
    const shown = q.options.map((o) => o.text ?? (q.as === 'english' ? o.word.en ?? String(o.word.value) : q.as === 'picture' ? o.key : spoken(o.word[lang])));
    assert.ok(shown.every(Boolean), `${id}: empty option`);
    assert.equal(new Set(shown).size, shown.length, `${id}: two options look the same: ${shown.join(' / ')}`);
    assert.ok(c.isRight(q, q.answer, lang), id);
    q.options.filter((o) => o.key !== q.answer).forEach((o) => assert.ok(!c.isRight(q, o.key, lang), id));
  } else if (q.kind === 'order' || q.kind === 'spell') {
    const want = q.kind === 'order' ? q.answer.split(' ') : [...q.answer];
    assert.equal(sorted(q.tiles), sorted(want), `${id}: tiles`);
    assert.notEqual(q.tiles.join(' '), want.join(' '), `${id}: already solved`);
    const left = q.tiles.map((t, i) => [t, i]);
    const value = want.map((t) => left.splice(left.findIndex(([x]) => x === t), 1)[0][1]);
    assert.ok(c.isRight(q, value, lang) && c.isComplete(q, value), id);
    assert.ok(!c.isComplete(q, value.slice(1)), id);
  } else if (q.kind === 'pad') {
    assert.match(q.answer, /^\d{1,2}$/, id);
    assert.ok(c.isRight(q, q.answer, lang), id);
  } else {
    assert.equal(q.kind, 'type', id);
    assert.ok(c.isRight(q, q.answer, lang), id);
  }
  assert.ok(!c.isRight(q, undefined, lang) && !c.isComplete(q, undefined), id);
}

test('unit checks: ten good questions', () => {
  each((lang, seed) => {
    for (const u of c.units) {
      const rounds = c.checkRounds(u.id)(lang, seed);
      assert.equal(rounds.length, 10, `${lang} ${u.id}`);
      rounds.forEach((r) => goodQuestion(r.q, lang));
      const answers = rounds.map((r) => r.q.right.text.toLowerCase());
      assert.equal(new Set(answers).size, 10, `${lang} ${u.id} ${seed} repeats an answer: ${answers}`);
    }
  });
});

test('the Grade 1 test: four good questions from each unit, the same ones for the same seed', () => {
  each((lang, seed) => {
    const qs = c.testQuestions(lang, seed);
    assert.equal(qs.length, c.TEST_SIZE);
    for (const u of c.units) assert.equal(qs.filter((q) => q.unit === u.id).length, 4);
    qs.forEach((q) => goodQuestion(q, lang));
    assert.equal(JSON.stringify(c.testQuestions(lang, seed)), JSON.stringify(qs));
  });
  assert.ok(c.PASS > c.TEST_SIZE * 0.6 && c.PASS < c.TEST_SIZE);
});

test('games: options differ and hold the answer', () => {
  each((lang, seed) => {
    for (const make of [c.situationRounds, c.mixRounds, c.countRounds, c.riddleRounds]) {
      for (const r of make(lang, seed)) {
        assert.equal(new Set(r.options.map((o) => spoken(o.word[lang]))).size, 4);
        assert.equal(r.options.filter((o) => o.key === r.answer).length, 1);
      }
    }
    for (const r of c.chatRounds(['anna', 'grandma', 'leo', 'teacher'])(lang, seed)) {
      assert.equal(new Set(r.options.map((o) => spoken(o.word[lang]))).size, 3);
      r.answers.forEach((a) => assert.ok(r.options.some((o) => o.key === a)));
    }
    for (const r of c.articleRounds(lang, seed)) assert.ok(c.ARTICLES[lang].includes(r.article), r.article);
    for (const r of c.liftRounds(lang, seed)) assert.ok(r.word.value >= 1 && r.word.value <= 20);
    for (const r of c.sumRounds(lang, seed)) assert.ok(r.word.value >= 1 && r.word.value <= 20);
    for (const u of c.units) {
      for (const r of c.orderRounds(u.id)(lang, seed)) {
        assert.equal(sorted(r.tiles), sorted(r.parts));
        assert.notEqual(r.tiles.join(' '), r.parts.join(' '));
      }
    }
    for (const r of c.spellRounds(lang, seed)) assert.equal(sorted(r.tiles), sorted(r.parts));
    for (const r of c.packRounds(lang, seed)) {
      const things = Object.entries(r.row.items);
      assert.ok(things.length && things.every(([k, n]) => c.SHELF.includes(k) && n > 0));
    }
    for (const b of c.matchBoards(lang, seed)) {
      assert.equal(sorted(b.left.map((x) => x.key)), sorted(b.right.map((x) => x.key)));
      assert.equal(new Set(b.right.map((x) => x.like)).size, b.right.length, 'two sounds read the same');
    }
  });
});

// ---------- Marking what is typed ----------

test('typed answers: kind about accents and keyboards, strict about different letters', () => {
  const ok = (typed, answer, lang) => c.judge(typed, [answer], lang).ok;
  assert.ok(ok('ich habe zwei brueder', 'Ich habe zwei Brüder.', 'de'));
  assert.ok(!ok('ich habe zwei bruder', 'Ich habe zwei Brüder.', 'de'));
  assert.ok(ok('weiss', 'weiß', 'de'));
  assert.ok(ok('J’ai un chien', "J'ai un chien.", 'fr'));
  assert.ok(ok('jai un chien', "J'ai un chien.", 'fr'));
  assert.ok(ok("c'est ma soeur", "C'est ma sœur.", 'fr'));
  assert.ok(ok('como estas', '¿Cómo estás?', 'es'));
  assert.match(c.judge('adios', ['Adiós'], 'es').note, /accent/);
  assert.equal(c.judge('adiós', ['Adiós'], 'es').note, null);
  assert.ok(!ok('el nino', 'el niño', 'es'));
  assert.ok(!ok('', 'Hallo', 'de') && !ok('   ', 'Hallo', 'de') && !ok('...', 'Hallo', 'de'));
  assert.match(c.judge('ich heisse anna'.replace('ss', 'ß'), ['Ich heiße Anna.'], 'de').note, /capitals/);
});

// ---------- Steps ----------

test('steps: red turns green once right, and the mark keeps the first answer', () => {
  let marks = steps.markStep({}, 0, false);
  assert.equal(steps.stateOf(marks, 0), 'wrong');
  marks = steps.markStep(marks, 0, true);
  assert.equal(steps.stateOf(marks, 0), 'right');
  marks = steps.markStep(marks, 1, true);
  assert.equal(steps.stateOf(marks, 2), 'open');
  assert.equal(steps.firstTries(marks, 3), 1);
  marks = steps.markStep(marks, 1, false);
  assert.equal(steps.stateOf(marks, 1), 'wrong', 'green turns red on a new mistake');
});

test('steps: Continue finds what is open, then what is red, then ends', () => {
  let m = {};
  assert.equal(steps.nextStep(m, 3, 0), 1);
  m = steps.markStep(m, 2, false);
  assert.equal(steps.nextStep(m, 3, 2), 0, 'goes round to the start');
  m = steps.markStep(steps.markStep(m, 0, true), 1, true);
  assert.equal(steps.nextStep(m, 3, 1), 2, 'then the red one');
  assert.ok(steps.allAnswered(m, 3));
  m = steps.markStep(m, 2, true);
  assert.equal(steps.nextStep(m, 3, 2), null);
});

test('steps: words are split into groups that cover them all', () => {
  for (let n = 1; n <= 40; n += 1) {
    const g = steps.groupsOf(n);
    assert.equal(g[0][0], 0);
    assert.equal(g.at(-1)[1], n);
    g.forEach(([a, b], i) => {
      assert.ok(b > a && b - a <= 5);
      if (i) assert.equal(a, g[i - 1][1]);
    });
  }
});

test('steps: half-done work goes on only with the same questions', () => {
  const run = steps.markStep && { ...steps.newRun(9), at: 3, marks: steps.markStep({}, 1, false) };
  assert.deepEqual(steps.upgrade({ ...run, edition: 'older' }, 4), steps.newRun(4), 'other questions: afresh');
  assert.equal(steps.upgrade(null, 5).seed, 5);
  assert.equal(steps.upgrade(run, 5), run);
});

// ---------- Saved progress ----------

test('progress: the best mark stays, languages are apart, damaged storage is survived', () => {
  saved.saveDone('de', 'colours/paint', 8, 10);
  saved.saveDone('de', 'colours/paint', 5, 10);
  assert.equal(saved.readGrade('de').done['colours/paint'].right, 8);
  assert.deepEqual(saved.readGrade('fr').done, {});
  store.set('gfs-school-g1-es', '{broken');
  assert.deepEqual(saved.readGrade('es'), { done: {}, test: null });
});

test('progress: a pass stays a pass after a worse test', () => {
  saved.saveTest('fr', { score: c.PASS, passed: true, date: '2026-12-29' });
  saved.saveTest('fr', { score: 3, passed: false, date: '2026-12-30' });
  const t = saved.readGrade('fr').test;
  assert.equal(t.best, c.PASS);
  assert.equal(t.passedOn, '2026-12-29');
  assert.equal(t.last.score, 3);
  saved.saveTest('es', { score: c.PASS + 2, passed: false, date: '2026-12-29' });
  assert.equal(saved.readGrade('es').test.passedOn, null);
});

test('progress: what comes next is the part left halfway, then the first one not done', () => {
  const [first, second, third] = standing('de').all;
  assert.equal(standing('de').next.key, first.key);
  saved.saveDone('de', first.key, 1, 1);
  assert.equal(standing('de').next.key, second.key);
  store.set(`gfs-school-g1-run-de-${third.key}`, JSON.stringify({ ...steps.newRun(1), marks: { 0: { first: true, now: 'right' } } }));
  const now = standing('de');
  assert.equal(now.next.key, third.key);
  assert.ok(now.half);
  assert.equal(now.done, 1);
  assert.equal(standing('fr').done, 0);
});

// ---------- Pictures ----------

test('every picture named in Grade 1 has a drawing', async () => {
  const { isPerson } = await load('/src/ink/people.js');
  const { isScene } = await load('/src/ink/scenes.jsx');
  const { getIllustration } = await load('/src/illustrations/index.jsx');
  const drawn = (id) => isPerson(id) || isScene(id) || Boolean(getIllustration(id));
  for (const u of c.units) {
    for (const lang of LANGS) for (const w of c.unitWords(u, lang)) if (w.icon) assert.ok(drawn(w.icon), `${w.key}: ${w.icon}`);
    for (const a of u.acts) if (!a.icon.includes(':') && a.icon !== 'monster') assert.ok(drawn(a.icon), `${u.id}/${a.id}: ${a.icon}`);
  }
});

// ---------- From the review ----------

test('typed answers: other right ones count, and near misses are explained', () => {
  const item = (unit, lang, en) => SEEDS.flatMap((s) => c.writeRounds(unit)(lang, s)).find((r) => r.q.right.en === en).q;
  const ok = (unit, lang, en, text) => c.isRight(item(unit, lang, en), text, lang);
  assert.ok(ok('me', 'de', 'I live in Delhi.', 'lebe'));
  assert.ok(ok('greetings', 'fr', 'Thank you.', 'Merci beaucoup'));
  assert.ok(ok('greetings', 'es', 'Thank you.', 'muchas gracias'));
  assert.ok(ok('me', 'es', 'I come from India.', 'Vengo'));
  assert.ok(!ok('colours', 'es', 'The cat is black.', 'El gato está negro'));
  assert.ok(!ok('body', 'es', 'the ears', 'los oídos'));
  assert.ok(c.judge('j ai un chien', ["J'ai un chien."], 'fr').ok);
  assert.ok(c.judge('l oncle', ["l'oncle"], 'fr').ok);
  assert.match(c.judge('funf', ['fünf'], 'de').hint, /ü needs its dots/);
  assert.match(c.judge('nino', ['niño'], 'es').hint, /ñ/);
  assert.equal(c.judge('acht', ['fünf'], 'de').hint, undefined);
});

test('how it works: the right option moves about', () => {
  for (const lang of LANGS) {
    const at = SEEDS.flatMap((s) => c.units.flatMap((u) => c.pageRounds(u.id)(lang, s).filter((r) => r.options.length === 3).map((r) => r.options.indexOf(r.page.answer))));
    for (const i of [0, 1, 2]) assert.ok(at.filter((x) => x === i).length / at.length > 0.25, `${lang} place ${i}`);
  }
});

test('a saved answer of the wrong kind counts as empty', () => {
  const qs = c.testQuestions('de', 7);
  const order = SEEDS.flatMap((s) => c.testQuestions('de', s)).find((q) => q.kind === 'order');
  assert.equal(c.isRight(order, 'abc', 'de'), false);
  assert.equal(c.isComplete(order, 'abc'), false);
  const type = qs.find((q) => q.kind === 'type');
  assert.equal(c.isRight(type, [0, 1], 'de'), false);
  assert.equal(c.isComplete(type, [0, 1]), false);
});

test('a unit check is done from eight right', () => {
  saved.saveDone('de', 'family/check', 6, 10);
  assert.equal(saved.isDone(saved.readGrade('de'), 'family/check'), false);
  saved.saveDone('de', 'family/check', 8, 10);
  assert.equal(saved.isDone(saved.readGrade('de'), 'family/check'), true);
});

test('monsters: new orders, four different parts each', () => {
  const all = SEEDS.map((s) => JSON.stringify(c.monsterOrders(s)));
  assert.ok(new Set(all).size > 40);
  for (const s of SEEDS) for (const m of c.monsterOrders(s)) assert.equal(new Set(m.lines.map((l) => l.part)).size, 4);
});

test('listening: every text is there, and each question has one right answer', () => {
  each((lang, seed) => {
    for (const u of c.units) {
      const text = c.heardText(u.id);
      assert.ok(text.length >= 5 && text.every((l) => l[lang] && l.en), `${u.id} ${lang}`);
      const rounds = c.listenRounds(u.id)(lang, seed);
      assert.equal(rounds.length, 4);
      for (const r of rounds) {
        assert.equal(r.options.filter((o) => o === r.answer).length, 1);
        assert.equal(new Set(r.options).size, 3);
        assert.ok(text[r.line]);
      }
      assert.equal(c.speakRounds(u.id)(lang, seed).length, 6, `${u.id} speaking`);
    }
    assert.equal(c.testQuestions(lang, seed).filter((q) => q.sayAll && q.long).length, 4);
    assert.ok(c.testQuestions(lang, seed).filter((q) => c.skillOf(q) === 'listening').length >= 4);
  });
});

test('own introduction: every country and language works, digits are fine', () => {
  for (const lang of LANGS) {
    for (const country of c.COUNTRIES) {
      for (const t of c.TONGUES) {
        const form = { name: 'Ravi', age: '34', city: 'Pune', country: country.en, tongues: [...new Set(['English', t.en])] };
        assert.ok(c.goodForm(form));
        for (const { q } of c.mineRounds(form)(lang)) {
          assert.ok(!/undefined/.test(q.answers.join()), q.answers.join());
          q.answers.forEach((a) => assert.ok(c.isRight(q, a, lang), a));
        }
      }
    }
  }
  const es = c.mineRounds({ name: 'Ana', age: '12', city: 'Lima', country: 'India', tongues: ['Spanish', 'English'] })('es');
  assert.equal(es[4].q.answer, 'Hablo español e inglés.');
  assert.ok(c.isRight(es[1].q, 'tengo 12 años', 'es') && c.isRight(es[1].q, 'Tengo doce años', 'es'));
  assert.ok(!c.goodForm({ name: 'A', age: '2', city: 'B', country: 'India', tongues: ['English'] }));
});

test('the message to Leo: its own example has all four parts, an empty one has none', () => {
  for (const lang of LANGS) {
    const { parts } = c.LETTER[lang];
    const whole = parts.map((p) => p[2]).join(' ');
    parts.forEach(([label, find]) => {
      assert.ok(find.test(whole), `${lang} ${label}`);
      assert.ok(!find.test(''), label);
    });
  }
});

test('daily review: ten different questions, weak words first', () => {
  each((lang, seed) => {
    const ids = ['greetings', 'colours', 'family'];
    const some = c.checkRounds('family')(lang, seed + 977).map((r) => r.q).filter((q) => !q.long)[0].right.text;
    const rounds = c.reviewRounds(ids, [some])(lang, seed);
    assert.equal(rounds.length, 10);
    assert.ok(rounds.some((r) => r.q.right.text === some), `${lang} ${some}`);
    assert.equal(new Set(rounds.map((r) => r.q.right.text)).size, 10);
    rounds.forEach((r) => goodQuestion(r.q, lang));
    assert.equal(c.reviewRounds(['greetings'], [])(lang, seed).length, 10);
  });
});

test('no question offers two words that are written the same', () => {
  const flat = (t) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').trim();
  for (const lang of LANGS) {
    for (let seed = 1; seed <= 400; seed += 1) {
      for (const { q } of c.checkRounds('greetings')(lang, seed)) {
        const texts = (q.options || []).filter((o) => o.word).map((o) => flat(c.show(o.word, lang)));
        assert.equal(new Set(texts).size, texts.length, `${lang} ${seed} ${texts}`);
      }
    }
  }
});

test('ages in words, as they stand before the word for years', () => {
  const right = {
    de: { 21: 'einundzwanzig', 34: 'vierunddreißig', 40: 'vierzig', 76: 'sechsundsiebzig', 100: 'hundert', 101: 'hunderteins', 110: 'hundertzehn' },
    fr: { 21: 'vingt et un', 22: 'vingt-deux', 70: 'soixante-dix', 71: 'soixante et onze', 77: 'soixante-dix-sept', 80: 'quatre-vingts', 81: 'quatre-vingt-un', 91: 'quatre-vingt-onze', 99: 'quatre-vingt-dix-neuf', 100: 'cent', 104: 'cent quatre' },
    es: { 21: 'veintiún', 22: 'veintidós', 24: 'veinticuatro', 26: 'veintiséis', 31: 'treinta y un', 45: 'cuarenta y cinco', 100: 'cien', 103: 'ciento tres' },
  };
  for (const [lang, list] of Object.entries(right)) for (const [n, w] of Object.entries(list)) assert.equal(c.ageInWords(Number(n), lang), w);
  for (const lang of LANGS) for (let n = 3; n <= 110; n += 1) assert.ok(!/undefined/.test(c.ageInWords(n, lang)), `${lang} ${n}`);
});

test('own introduction: a country off the list, accents in names, articles in Spanish', () => {
  const base = { name: 'José', age: '34', city: 'São Paulo', country: 'India', tongues: ['Hindi'] };
  const ok = (form, lang, i, typed) => c.isRight(c.mineRounds(form)(lang)[i].q, typed, lang);
  assert.ok(ok(base, 'de', 0, 'Ich heiße Jose') && ok(base, 'es', 3, 'Vivo en Sao Paulo'));
  assert.ok(ok(base, 'de', 1, 'Ich bin vierunddreißig Jahre alt') && ok(base, 'fr', 1, "J'ai trente-quatre ans"));
  assert.ok(ok(base, 'es', 2, 'Soy de la India') && ok(base, 'es', 2, 'Soy de India'));
  assert.ok(!ok(base, 'de', 0, 'Ich heiße Anna'));
  const other = { ...base, country: c.OTHER, countryOwn: 'aus Georgien', tongues: [c.OTHER], tongueOwn: 'Georgisch' };
  assert.ok(c.goodForm(other) && !c.goodForm({ ...other, countryOwn: ' ' }) && !c.goodForm({ ...other, tongueOwn: '' }));
  assert.ok(ok(other, 'de', 2, 'Ich komme aus Georgien') && ok(other, 'de', 4, 'Ich spreche Georgisch'));
});

test('the message to Leo: everyday words and plain spellings count', () => {
  const has = (lang, i, t) => c.LETTER[lang].parts[i][1].test(t);
  assert.ok(has('es', 1, 'Hola Leo. Mi mamá se llama Rita.') && has('es', 1, 'Tengo dos primos') && has('es', 2, 'Tiene cinco anos') && has('es', 3, 'Chau') && has('es', 3, 'Hasta la vista'));
  assert.ok(has('de', 1, 'Meine Mama heisst Rita') && has('de', 1, 'Ich habe zwei Brueder') && has('de', 3, 'Tschuess') && has('de', 3, 'Ciao Leo') && has('de', 3, 'Viele Gruesse'));
  assert.ok(has('fr', 1, "J’ai une sœur") && has('fr', 1, 'Ma maman est Rita') && has('fr', 1, 'Mon papa est gentil') && has('fr', 3, 'Bises'));
  assert.ok(!has('de', 1, 'Ich habe ein Buch') && !has('es', 1, 'Tengo un libro') && !has('fr', 3, 'Salut Leo ! Ça va ?'));
});

test('rules are asked anew in the checks, with one right answer', () => {
  for (const lang of LANGS) {
    for (const u of c.units) {
      for (const p of c.lessonPages(u.id, lang)) {
        assert.notEqual(p.again.ask, p.ask);
        assert.ok(p.again.options.length === 3 && new Set(p.again.options).size === 3 && p.again.options.includes(p.again.answer) && p.again.why, `${lang} ${p.title}`);
        assert.ok(p.options.includes(p.answer) && new Set(p.options).size === p.options.length, `${lang} ${p.title}`);
      }
    }
  }
});

test('phone numbers, riddles and statements in every language', () => {
  each((lang, seed) => {
    for (const r of c.phoneRounds(lang, seed)) {
      assert.match(r.number, /^[1-9]\d{4,5}$/);
      assert.ok(r.number.includes('0') && r.spoken.length === r.number.length && r.spoken.every(Boolean));
    }
    for (const r of c.riddleRounds(lang, seed)) assert.ok(r.said);
    for (const u of ['class', 'family']) for (const r of c.readRounds(u)(lang, seed)) assert.ok(r.said && r.text);
    for (const q of c.testQuestions(lang, seed)) if (q.say || q.sayAll) assert.ok(c.quietText(q, lang), q.prompt);
  });
});

test('reasons for a wrong line', () => {
  const w = c.whyWrong;
  assert.match(w('Ich Anna bin', ['Ich bin Anna.'], 'de'), /order/);
  assert.match(w('Ich Anna', ['Ich bin Anna.'], 'de'), /missing: bin/);
  assert.match(w('das Schwester', ['die Schwester'], 'de'), /die, not das/);
  assert.match(w('Ich kommst aus Indien', ['Ich komme aus Indien.'], 'de'), /ending.*komme/);
  assert.match(w('Ich habe Anna', ['Ich bin Anna.'], 'de'), /one word: bin/);
  assert.match(w('Je suis le Anna', ['Je suis Anna.'], 'fr'), /too many: le/);
  assert.equal(w('xyz', ['Soy Anna.'], 'es'), null);
});

test('put it in order: one spare word that the sentence does not have', () => {
  each((lang, seed) => {
    for (const u of c.units) {
      for (const r of c.orderRounds(u.id)(lang, seed)) {
        assert.ok(r.extra && r.all.length === r.parts.length + 1, `${lang} ${r.parts}`);
        assert.ok(!r.parts.some((p) => p.toLowerCase().replace(/[^\p{L}]/gu, '') === r.extra), `${lang} ${r.parts} ${r.extra}`);
      }
    }
  });
});

test("the man's numbers read the same as the numbers of Grade 1", () => {
  const his = c.group('man-numbers');
  for (const lang of LANGS) assert.deepEqual(his.map((r) => r[lang]), c.words.numbers.map((w) => c.show(w, lang)));
  for (const who of c.MEN) assert.ok(who !== 'girl' && who !== 'aunt');
});

test('a name spelled as it sounds is right, the rest of the line still counts', () => {
  const line = { es: 'Mi madre se llama Maya.', fr: "Ma mère s'appelle Maya.", de: 'Meine Mutter heißt Maya.' };
  for (const lang of LANGS) {
    const r = c.judge(line[lang].replace('Maya', 'Maia'), [line[lang]], lang);
    assert.ok(r.ok && /Maya/.test(r.note), lang);
    assert.ok(!c.judge(line[lang].replace('Maya', 'Tom'), [line[lang]], lang).ok);
  }
  // Together with a small slip that is forgiven on its own.
  for (const typed of ["Ma mere s'appelle Maia", 'Ma mere s appelle Maïa', 'ma mère s appelle maia.']) assert.ok(c.judge(typed, [line.fr], 'fr').ok, typed);
  assert.match(c.judge("Ma mere s'appelle Maia", [line.fr], 'fr').note, /accent.*Maya/);
  assert.equal(c.judge('meine Mutter heisst Maia', [line.de], 'de').ok, c.judge('meine Mutter heisst Maya', [line.de], 'de').ok);
  assert.ok(!c.judge("Ma mere s'appelle Tom", [line.fr], 'fr').ok);
  assert.ok(!c.judge('Mi madre es Maia', [line.es], 'es').ok);
  assert.ok(!c.judge('Mi padre se llama Maia', [line.es], 'es').ok);
});
