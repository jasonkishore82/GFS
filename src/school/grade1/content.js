// Everything Grade 1 teaches and asks. Words shared with the rest of the site are looked up
// from the day files and the sections by their English, so there is one translation of each.
// Lines that only Grade 1 uses are in data/school/grade-1.json, which is also what the
// recording script reads.
import { days, sections } from '../../data/index.js';
import own from '../../data/school/grade-1.json';
import { spokenForm } from '../../lib/speech.js';

const bySource = new Map();
for (const s of sections) for (const w of s.words) if (!bySource.has(w.en.toLowerCase())) bySource.set(w.en.toLowerCase(), w);
for (const d of days) for (const w of d.words) bySource.set(w.en.toLowerCase(), w);
const numberByValue = new Map(days.flatMap((d) => d.numbers || []).map((n) => [n.value, n]));
const bodySection = sections.find((s) => s.id === 'body');

const group = (id) => own.groups.find((g) => g.id === id)?.rows || [];
const lines = (id) => Object.fromEntries(group(id).map((r) => [r.id, r]));

const lookUp = (list, kind, extra = () => ({})) =>
  list
    .map((en) => {
      const w = bySource.get(en);
      return w && { ...w, kind, key: `${kind}:${en}`, ...extra(en, w) };
    })
    .filter(Boolean);

export const HEX = {
  red: '#d8433b',
  blue: '#2f6fbf',
  green: '#3f9a58',
  yellow: '#f6c53d',
  white: '#ffffff',
  black: '#1d1d22',
  brown: '#7b4f35',
  orange: '#ee8a2e',
  pink: '#f29ab8',
  purple: '#7a56b8',
  grey: '#9a9ea8',
};

const FACE = new Set(['head', 'hair', 'eye', 'ear', 'nose', 'mouth', 'neck', 'shoulder']);

export const words = {
  greetings: lookUp(
    ['hello', 'good morning', 'my name is anna', 'how are you?', "i'm fine", 'thank you', 'please', 'yes', 'no', 'good night', 'see you later', 'goodbye'],
    'phrase',
  ),
  colours: lookUp(Object.keys(HEX), 'colour', (en) => ({ hex: HEX[en] })),
  numbers: Array.from({ length: 20 }, (_, i) => numberByValue.get(i + 1))
    .filter(Boolean)
    .map((n) => ({ ...n, kind: 'number', key: `number:${n.value}` })),
  family: lookUp(
    ['mother', 'father', 'parents', 'sister', 'brother', 'child', 'baby', 'grandmother', 'grandfather', 'uncle', 'aunt', 'son', 'daughter', 'family'],
    'family',
  ),
  body: lookUp(
    ['head', 'hair', 'eye', 'ear', 'nose', 'mouth', 'neck', 'shoulder', 'arm', 'hand', 'finger', 'stomach', 'leg', 'knee', 'foot'],
    'body',
    (en) => {
      const [x, y] = bodySection?.points?.[en] || [];
      const face = FACE.has(en);
      // The points belong to the full figure; the head-and-shoulders drawing sits 10 higher.
      return { point: x && [x, face ? y - 10 : y], view: face ? 'face' : 'body' };
    },
  ),
};

export const wordOf = (unit, en) => words[unit].find((w) => w.en.toLowerCase() === en);
export const number = (n) => words.numbers[n - 1];
export const sounds = (lang) => group(`sounds-${lang}`).map((s) => ({ ...s, kind: 'sound', key: `sound:${s.id}` }));
export const letters = (lang) => group(`letters-${lang}`).map((l) => ({ ...l, kind: 'letter', key: `letter:${l.letter}` }));
export const names = (lang) => group(`names-${lang}`).map((n) => n[lang]);

// "Mädchen" and "ä" become { before: "M", part: "ä", after: "dchen" }.
export function soundGap(sound, lang) {
  const word = sound[lang];
  const at = word.toLowerCase().indexOf(sound.letters);
  return { before: word.slice(0, at), part: word.slice(at, at + sound.letters.length), after: word.slice(at + sound.letters.length) };
}

// How a word reads on screen: without notes such as "(m)" or "(le matin)".
export const show = (word, lang) => spokenForm(word[lang]);

// "das Baby" becomes { article: "das", noun: "Baby" }; "l'oncle (m)" becomes { "l'", "oncle" }.
export function splitArticle(word, lang) {
  const text = show(word, lang);
  const m = lang === 'fr' && text.startsWith("l'") ? ["l'", text.slice(2)] : [text.slice(0, text.indexOf(' ')), text.slice(text.indexOf(' ') + 1)];
  return { article: m[0], noun: m[1] };
}

// ---------- The six units ----------

const T = (de, fr, es) => ({ de, fr, es });

export const units = [
  {
    id: 'greetings',
    title: 'Greetings',
    plate: 'butter',
    about: 'Say hello, thank someone, give your name and say goodbye.',
    count: '12 phrases',
    words: words.greetings,
    tip: T(
      'Wie geht\'s, Bis später and Mir geht\'s gut are friendly and fine with people your age. In a shop or office, say Guten Tag instead of Hallo.',
      'Bonjour covers most of the day, and French people say it each time they walk into a shop. In the evening it becomes bonsoir.',
      'Questions and exclamations open with an upside-down mark: ¿Cómo estás? ¡Hola! The h in hola is silent.',
    ),
    acts: [
      { id: 'learn', type: 'learn', title: 'Learn the phrases', about: 'Twelve phrases, with a quick check after every four', icon: 'hello' },
      { id: 'situations', type: 'situations', title: 'What do you say?', about: 'Ten everyday moments, one right phrase for each', icon: 'classroom' },
      { id: 'chat', type: 'chat', title: 'Finish the chat', about: 'Talk to Anna, then spend a day with Grandma', icon: 'girl' },
      { id: 'order', type: 'order', title: 'Put it in order', about: 'Build six sentences from loose words', icon: 'to-write' },
    ],
  },
  {
    id: 'colours',
    title: 'Colours',
    plate: 'blush',
    about: 'Name eleven colours, then paint, mix and match with them.',
    count: '11 colours',
    words: words.colours,
    tip: T(
      'After ist, a colour never changes: Das Auto ist rot. In front of a noun it takes an ending: ein rotes Auto.',
      'Most colours change with the noun: un sac vert, une porte verte. Marron and orange never change.',
      'Colours come after the noun and agree with it: el coche rojo, la casa roja. Azul, verde and gris stay the same for el and la.',
    ),
    acts: [
      { id: 'learn', type: 'learn', title: 'Learn the colours', about: 'Eleven paint pots, with quick checks', icon: 'colour:red' },
      { id: 'paint', type: 'paint', title: 'A silly painting', about: 'Finneas wants a blue cat. Or was it green?', icon: 'colour:blue' },
      { id: 'memory', type: 'memory', title: 'Colour pairs', about: 'Turn the cards and match each pot to its name', icon: 'colour:pink' },
      { id: 'mix', type: 'mix', title: 'Mix the paint', about: 'Two pots go in. Which colour comes out?', icon: 'colour:green' },
    ],
  },
  {
    id: 'numbers',
    title: 'Numbers 1 to 20',
    plate: 'sky',
    about: 'Count, add up and run a lift with twenty floors.',
    count: '20 numbers',
    words: words.numbers,
    tip: T(
      'From 13 to 19, say the small number and then zehn: drei, dreizehn. Two of them get shorter: sechzehn and siebzehn.',
      'Up to 16 every number has its own word. Then French adds up: dix-sept is ten-seven, dix-huit ten-eight, dix-neuf ten-nine.',
      'Up to 15 every number has its own word. From 16 they join up: diez y seis became dieciséis.',
    ),
    acts: [
      { id: 'learn-10', type: 'learn', title: '1 to 10', about: 'Hear and see the first ten', icon: 'number:3', from: 0, to: 10 },
      { id: 'learn-20', type: 'learn', title: '11 to 20', about: 'The next ten', icon: 'number:12', from: 10, to: 20 },
      { id: 'count', type: 'count', title: 'How many?', about: 'Count the pictures and pick the number', icon: 'apple' },
      { id: 'lift', type: 'lift', title: 'Run the lift', about: 'Listen to each passenger and take them to their floor', icon: 'number:20' },
      { id: 'sums', type: 'sums', title: 'Sums in words', about: 'Read the sum, type the answer', icon: 'calculator' },
    ],
  },
  {
    id: 'family',
    title: 'Family',
    plate: 'sage',
    about: 'Name the people closest to you, and learn which article each word takes.',
    count: '14 words',
    words: words.family,
    tip: T(
      'Every noun has der, die or das, and starts with a capital letter. Learn the two together: die Mutter, der Vater, das Kind.',
      'Le goes with masculine words and la with feminine ones. In front of a vowel both become l\': l\'oncle, l\'enfant.',
      'El goes with masculine words and la with feminine ones. In a family the ending often tells you: el hermano, la hermana.',
    ),
    acts: [
      { id: 'learn', type: 'learn', title: 'Learn the family', about: 'Fourteen words, each with a portrait', icon: 'mother' },
      { id: 'tree', type: 'tree', title: 'Label the family tree', about: 'Hang each name tag on the right person', icon: 'grandfather' },
      { id: 'riddles', type: 'riddles', title: 'Who is it?', about: 'Nine small riddles about relatives', icon: 'uncle' },
      { id: 'articles', type: 'articles', title: T('der, die or das?', "le, la or l'?", 'el or la?'), about: 'Give each person the right article', icon: 'baby' },
    ],
  },
  {
    id: 'body',
    title: 'Body parts',
    plate: 'sand',
    about: 'Point to fifteen parts of the body, spell them and build monsters.',
    count: '15 words',
    words: words.body,
    tip: T(
      'More than one usually changes the ending: ein Auge, zwei Augen. Some gain dots as well: der Fuß, die Füße.',
      'Most words just add a silent s: un bras, deux bras; une jambe, deux jambes. The eye is the odd one: un œil, deux yeux.',
      'Add s after a vowel and es after a consonant: el ojo, los ojos. La mano is the odd one: it ends in o but takes la.',
    ),
    acts: [
      { id: 'learn-head', type: 'learn', title: 'Head and shoulders', about: 'Eight parts, from hair to shoulder', icon: 'body:ear', from: 0, to: 8 },
      { id: 'learn-body', type: 'learn', title: 'Arms, legs and the rest', about: 'Seven more parts', icon: 'body:hand', from: 8, to: 15 },
      { id: 'touch', type: 'touch', title: 'Finneas says', about: 'Touch the part he names, but never obey the fox', icon: 'animal-fox' },
      { id: 'monster', type: 'monster', title: 'Build a monster', about: 'Three orders to follow, eye by eye', icon: 'monster' },
      { id: 'spell', type: 'spell', title: 'Spell it', about: 'Put the letters of eight words in order', icon: 'pencil' },
    ],
  },
  {
    id: 'sounds',
    title: 'Alphabet sounds',
    plate: 'lilac',
    about: 'Say the alphabet, read the letters that sound new and spell a name.',
    count: T('30 letters, 12 sounds', '26 letters, 12 sounds', '27 letters, 12 sounds'),
    words: [],
    tip: T(
      'German is read almost exactly as it is written, so these twelve sounds let you read nearly any word aloud.',
      'The last consonant of a French word is usually silent: petit, trois, blanc. An accent changes the sound of its letter.',
      'Spanish letters nearly always sound the same, wherever they stand. An accent shows which part of the word is loudest.',
    ),
    acts: [
      { id: 'letters', type: 'letters', title: 'The alphabet', about: 'Tap every letter, then name eight of them', icon: 'letter:A' },
      { id: 'learn', type: 'learn', title: 'Special sounds', about: 'Twelve sounds that differ from English', icon: 'letter:special' },
      { id: 'gap', type: 'gap', title: 'The missing sound', about: 'Hear the word and fill the gap', icon: 'headphones' },
      { id: 'match', type: 'match', title: 'Letters and sounds', about: 'Match each spelling to what it sounds like', icon: 'speaker' },
      { id: 'names', type: 'names', title: 'Write the name tag', about: 'Someone spells a name. Type what you hear', icon: 'my-name-is' },
    ],
  },
];

export const getUnit = (id) => units.find((u) => u.id === id) || null;
export const actKey = (unit, act) => `${unit.id}/${act.id}`;
export const pickText = (value, lang) => (value && typeof value === 'object' && !Array.isArray(value) ? value[lang] : value);
export const unitWords = (unit, lang) => (unit.id === 'sounds' ? sounds(lang) : unit.words);
export const learnItems = (unit, act, lang) => unitWords(unit, lang).slice(act.from ?? 0, act.to ?? undefined);

// ---------- Notes on single words, shown while learning ----------

const NOTES = {
  'phrase:hello': T(null, 'Polite and friendly at once. With close friends you will also hear salut.', 'The h is silent, so it sounds like "ola".'),
  'phrase:good morning': T('Said until about eleven. After that, Guten Tag.', 'French has no separate good morning. Bonjour does both jobs.', 'Used until lunch, which in Spain can be two o\'clock.'),
  'phrase:my name is anna': T('Put your own name at the end. Heiße sounds like "high-suh".', 'Put your own name at the end. Word for word: I call myself Anna.', 'Put your own name at the end. The ll sounds like the y in yes.'),
  'phrase:how are you?': T('Short for Wie geht es dir?', 'The ç sounds like s.', 'For a friend. To a stranger or an older person: ¿Cómo está?'),
  "phrase:i'm fine": T('Word for word: to me it goes well.', 'Word for word: I go well.', 'Estoy is the "I am" for how you feel right now.'),
  'phrase:please': T('Bitte also answers a thank you. Then it means you\'re welcome.', 'With a friend or your family: s\'il te plaît.', null),
  'phrase:good night': T('Only when someone is off to bed.', 'Only when someone is off to bed. Earlier in the evening: bonsoir.', 'Also a greeting once it is dark.'),
  'phrase:see you later': T(null, 'The s in plus is silent here.', 'Works even if you don\'t know when you will meet again.'),
  'phrase:goodbye': T('A little formal. With friends, say Tschüss.', 'Said quickly, the first e almost disappears.', 'Hasta luego is more common in everyday life.'),
  'colour:white': T('The ß sounds like ss.', 'With la words it becomes blanche.', null),
  'colour:green': T(null, 'The t is silent. In verte you hear it.', null),
  'colour:brown': T(null, 'Also the word for a chestnut, so it never changes.', 'In many countries you will hear café instead.'),
  'colour:orange': T(null, 'Also the fruit, so it never changes.', 'Also the fruit: una naranja.'),
  'colour:pink': T('Pink exists too, for a very bright pink.', 'Also the flower: une rose.', 'Also the flower: una rosa.'),
  'number:1': T('Only when counting. Before a noun: ein or eine.', 'Une with la words.', 'Before a noun: un or una.'),
  'number:2': T('On the phone many people say zwo, so it isn\'t mistaken for drei.', 'The x is silent.', null),
  'number:6': T(null, 'The x sounds like an s.', null),
  'number:8': T(null, 'The h is silent and the t is said.', null),
  'number:11': T('Its own word, like eleven in English.', null, null),
  'number:16': T('Sechs loses its last s.', 'The last number with its own word.', 'Diez y seis, run together.'),
  'number:17': T('Sieben loses its en.', 'Ten-seven.', 'Diez y siete, run together.'),
  'number:18': T(null, 'Ten-eight.', null),
  'number:19': T(null, 'Ten-nine.', null),
  'number:20': T(null, 'The g and the t are silent.', null),
  'family:parents': T('Always plural.', 'Plural, so le and la both become les.', 'Los padres can also mean the fathers.'),
  'family:child': T('Das, for a boy and for a girl.', 'The same word for a boy and a girl.', 'For a girl: la niña.'),
  'family:baby': T(null, 'Le, even for a girl.', 'In Spain, el bebé also covers girls.'),
  'family:uncle': T(null, 'L\' because oncle starts with a vowel.', null),
  'family:daughter': T(null, 'La fille means both the daughter and the girl.', null),
  'body:hair': T('Usually plural. One single hair is das Haar.', 'Plural: all the hairs on your head.', null),
  'body:eye': T(null, 'One eye is un œil, two are des yeux.', null),
  'body:hand': T(null, null, 'Ends in o, but takes la.'),
  'body:neck': T('Also the throat.', 'The final sound is just "oo".', null),
  'body:finger': T(null, 'The g and the t are silent.', 'Also a toe: el dedo del pie.'),
  'body:stomach': T('The belly. The organ is der Magen.', 'The belly. The organ is l\'estomac.', 'The belly. The organ is el estómago.'),
  'body:knee': T('Say both letters: k-nee.', null, null),
  'body:foot': T(null, 'The d is silent.', null),
};
export const noteFor = (word, lang) => NOTES[word.key.toLowerCase()]?.[lang] || null;

// ---------- Questions ----------

// The same seed always gives the same questions, so an unfinished assignment can go on after a reload.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffled(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// n other words that don't read the same as the answer or each other in this language.
export function others(pool, word, lang, n, rand) {
  const used = new Set([show(word, lang)]);
  const out = [];
  for (const w of shuffled(pool, rand)) {
    if (out.length === n) break;
    if (w.key === word.key || used.has(show(w, lang))) continue;
    used.add(show(w, lang));
    out.push(w);
  }
  return out;
}

const review = (word, lang) => ({ text: show(word, lang), en: word.en ?? String(word.value) });
const option = (w) => ({ key: w.key, word: w });
const G = (en) => wordOf('greetings', en);

const SITUATIONS = [
  ['It\'s eight in the morning. You walk into class.', 'good morning', ['good night', 'goodbye', 'thank you'], 'classroom'],
  ['Your friend is going to bed.', 'good night', ['hello', 'how are you?', 'please'], 'moon'],
  ['Someone gives you a present.', 'thank you', ['please', 'goodbye', 'my name is anna'], 'gift'],
  ['You ask for a glass of water and want to be polite.', 'please', ['thank you', 'hello', 'good night'], 'glass'],
  ['You want to know if your friend is well.', 'how are you?', ["i'm fine", 'goodbye', 'yes'], 'friend'],
  ['A friend asks how you are. You feel great.', "i'm fine", ['how are you?', 'please', 'see you later'], 'boy'],
  ['A new classmate wants to know who you are.', 'my name is anna', ['how are you?', 'thank you', 'good night'], 'girl'],
  ['You leave the bakery and won\'t be back today.', 'goodbye', ['hello', 'please', 'how are you?'], 'bakery'],
  ['The bus is here. You and your friend meet again this afternoon.', 'see you later', ['good night', 'hello', 'thank you'], 'bus-stop'],
  ['Would you like some cake? You would love some.', 'yes', ['no', 'goodbye', 'hello'], 'cake'],
];

export const situationRounds = (lang, seed) => {
  const rand = rng(seed);
  return shuffled(SITUATIONS, rand).map(([text, en, wrong, icon]) => ({
    text,
    icon,
    word: G(en),
    options: shuffled([en, ...wrong].map((e) => option(G(e))), rand),
    answer: G(en).key,
    review: review(G(en), lang),
  }));
};

const chat = lines('chat');
const asOption = (row) => ({ key: `chat:${row.id}`, word: { ...row, key: `chat:${row.id}` } });
const CHATS = [
  {
    who: 'girl',
    name: 'Anna',
    scene: 'Anna is new in your class.',
    turns: [
      { says: 'a-hello', right: ['u-hello'], wrong: ['good night', 'see you later'] },
      { says: 'a-how', right: ['u-fine'], wrong: ['u-hello', 'please'] },
      { says: 'a-apple', right: ['u-yes', 'u-no'], wrong: ['good night'] },
      { says: 'a-later', right: ['see you later'], wrong: ["i'm fine", 'please'] },
    ],
  },
  {
    who: 'grandmother',
    name: 'Grandma',
    scene: 'You are staying with Grandma for the day.',
    turns: [
      { says: 'g-morning', right: ['u-yes'], wrong: ['goodbye', 'good night'] },
      { says: 'g-cake', right: ['thank you'], wrong: ['how are you?', 'see you later'] },
      { says: 'g-milk', right: ['u-please', 'u-no'], wrong: ['my name is anna'] },
      { says: 'g-late', right: ['good night'], wrong: ['good morning', 'please'] },
    ],
  },
];
export const chatRounds = (lang, seed) => {
  const rand = rng(seed);
  const opt = (id) => (chat[id] ? asOption(chat[id]) : option(G(id)));
  return CHATS.flatMap((c, scene) =>
    c.turns.map((t, i) => {
      const right = t.right.map(opt);
      return {
        scene,
        first: i === 0,
        chat: c,
        says: chat[t.says],
        options: shuffled([...right, ...t.wrong.map(opt)], rand),
        answers: right.map((o) => o.key),
        review: review(right[0].word, lang),
      };
    }),
  );
};

export const orderRounds = (lang, seed) => {
  const rand = rng(seed);
  return shuffled(group('order'), rand).map((row) => {
    // French puts a space before ? and !, which stays with the word in front of it.
    const parts = row[lang].replace(/ ([?!])/g, '\u00a0$1').split(' ');
    let tiles = shuffled(parts, rand);
    if (tiles.join(' ') === parts.join(' ')) tiles = [...tiles.slice(1), tiles[0]];
    return { row, parts, tiles, review: review(row, lang) };
  });
};

export const PAINT_ITEMS = ['sun', 'cloud', 'balloon', 'roof', 'door', 'tree', 'car', 'cat', 'flower', 'path'];
export const paintRounds = (lang, seed) => {
  const rand = rng(seed);
  const pots = shuffled(words.colours, rand);
  return shuffled(PAINT_ITEMS, rand).map((item, i) => ({ item, word: pots[i], review: review(pots[i], lang) }));
};

const MIXES = [
  ['red', 'yellow', 'orange', ['purple', 'green', 'pink']],
  ['blue', 'yellow', 'green', ['orange', 'brown', 'purple']],
  ['red', 'white', 'pink', ['orange', 'grey', 'purple']],
  ['black', 'white', 'grey', ['brown', 'blue', 'pink']],
  ['blue', 'red', 'purple', ['green', 'orange', 'grey']],
  ['red', 'green', 'brown', ['pink', 'yellow', 'blue']],
];
const C = (en) => wordOf('colours', en);
export const mixRounds = (lang, seed) => {
  const rand = rng(seed);
  return shuffled(MIXES, rand).map(([a, b, c, wrong]) => ({
    a: C(a),
    b: C(b),
    word: C(c),
    options: shuffled([c, ...wrong].map((e) => option(C(e))), rand),
    answer: C(c).key,
    review: review(C(c), lang),
  }));
};

const near = (value, rand) => {
  const pool = [];
  for (let d = 1; d <= 6; d += 1) for (const v of [value - d, value + d]) if (v >= 1 && v <= 20) pool.push(v);
  return shuffled(pool.slice(0, 6), rand).slice(0, 3);
};
const COUNTED = [
  ['apple', 'apples'],
  ['star', 'stars'],
  ['fish', 'fish'],
  ['flower', 'flowers'],
  ['egg', 'eggs'],
  ['leaf', 'leaves'],
  ['cup', 'cups'],
  ['key', 'keys'],
];
export const countRounds = (lang, seed) => {
  const rand = rng(seed);
  const values = [...shuffled([2, 3, 4, 5, 6, 7, 8, 9, 10], rand).slice(0, 4), ...shuffled([11, 12, 13, 14, 15, 16, 17, 18, 19, 20], rand).slice(0, 4)];
  return shuffled(COUNTED, rand).map(([icon, plural], i) => ({
    icon,
    plural,
    word: number(values[i]),
    options: shuffled([values[i], ...near(values[i], rand)].map((v) => option(number(v))), rand),
    answer: number(values[i]).key,
    review: review(number(values[i]), lang),
  }));
};

const PASSENGERS = ['aunt', 'teacher', 'boy', 'cook', 'grandfather', 'doctor', 'girl', 'farmer', 'artist', 'pilot'];
export const liftRounds = (lang, seed) => {
  const rand = rng(seed);
  const low = shuffled([2, 3, 4, 5, 6, 7, 8, 9, 10], rand).slice(0, 3);
  const high = shuffled([11, 12, 13, 14, 15, 16, 17, 18, 19, 20], rand).slice(0, 5);
  const who = shuffled(PASSENGERS, rand);
  return shuffled([...low, ...high], rand).map((v, i) => ({ who: who[i], word: number(v), review: review(number(v), lang) }));
};

export const sumRounds = (lang, seed) => {
  const rand = rng(seed);
  const out = [];
  const seen = new Set();
  while (out.length < 8) {
    const minus = out.length % 3 === 2;
    const x = 2 + Math.floor(rand() * 9);
    const y = 1 + Math.floor(rand() * 9);
    const a = minus ? x + y : x;
    const total = minus ? x : x + y;
    const id = `${a}${minus ? '-' : '+'}${y}`;
    if (a > 20 || total > 20 || seen.has(id)) continue;
    seen.add(id);
    out.push({ a: number(a), b: number(y), minus, word: number(total), review: review(number(total), lang) });
  }
  return out;
};

const F = (en) => wordOf('family', en);
export const TREE = [
  { en: 'grandfather', x: 28, y: 0 },
  { en: 'grandmother', x: 54, y: 0 },
  { en: 'uncle', x: 14, y: 1 },
  { en: 'mother', x: 50, y: 1 },
  { en: 'father', x: 84, y: 1 },
  { en: 'brother', x: 26, y: 2 },
  { en: 'sister', x: 82, y: 2 },
];
export const treeRounds = (lang, seed) => shuffled(TREE, rng(seed)).map((p) => ({ en: p.en, word: F(p.en), review: review(F(p.en), lang) }));

const RIDDLES = [
  ['Your mother\'s mother', 'grandmother', ['aunt', 'daughter', 'sister']],
  ['Your father\'s father', 'grandfather', ['uncle', 'son', 'brother']],
  ['Your mother\'s brother', 'uncle', ['father', 'grandfather', 'son']],
  ['Your father\'s sister', 'aunt', ['mother', 'grandmother', 'daughter']],
  ['Your mother and father together', 'parents', ['uncle', 'grandmother', 'brother']],
  ['A boy with the same parents as you', 'brother', ['uncle', 'father', 'grandfather']],
  ['A girl with the same parents as you', 'sister', ['aunt', 'mother', 'grandmother']],
  ['Your uncle\'s boy is his...', 'son', ['brother', 'father', 'grandfather']],
  ['Your aunt\'s girl is her...', 'daughter', ['sister', 'mother', 'grandmother']],
];
export const riddleRounds = (lang, seed) => {
  const rand = rng(seed);
  return shuffled(RIDDLES, rand).map(([text, en, wrong]) => ({
    text,
    word: F(en),
    options: shuffled([en, ...wrong].map((e) => option(F(e))), rand),
    answer: F(en).key,
    review: review(F(en), lang),
  }));
};

export const ARTICLES = { de: ['der', 'die', 'das'], fr: ['le', 'la', "l'"], es: ['el', 'la'] };
export const articleRounds = (lang, seed) => {
  const rand = rng(seed);
  const all = words.family.filter((w) => w.en !== 'parents' && ARTICLES[lang].includes(splitArticle(w, lang).article));
  // The rarer articles always come up: das Kind, das Baby, l'oncle, l'enfant.
  const rare = all.filter((w) => ['das', "l'"].includes(splitArticle(w, lang).article));
  const rest = shuffled(all.filter((w) => !rare.includes(w)), rand).slice(0, 10 - rare.length);
  return shuffled([...rare, ...rest], rand).map((w) => ({ word: w, ...splitArticle(w, lang), review: review(w, lang) }));
};
export const ARTICLE_TIPS = {
  de: { der: 'Men and boys take der.', die: 'Women take die, and so do daughters, sisters and die Familie.', das: 'Das Kind and das Baby can be a boy or a girl, so they take das.' },
  fr: { le: 'Men and boys take le, and so does le bébé.', la: 'Women and girls take la, and so does la famille.', "l'": "In front of a vowel, le and la shrink to l'." },
  es: { el: 'Men and boys take el, and so does el bebé.', la: 'Women and girls take la, and so does la familia.' },
};

const B = (en) => wordOf('body', en);
// A finger is part of a hand, and hair is on the head, so taps there could mean either: these two are left out.
const TOUCH = ['head', 'eye', 'ear', 'nose', 'mouth', 'neck', 'shoulder', 'arm', 'hand', 'stomach', 'leg', 'knee', 'foot'];
export const touchRounds = (lang, seed) => {
  const rand = rng(seed);
  const parts = shuffled(TOUCH, rand).slice(0, 10).map(B);
  const foxAt = new Set([2 + Math.floor(rand() * 2), 6 + Math.floor(rand() * 3)]);
  return parts.map((word, i) => ({ word, fox: foxAt.has(i), review: review(word, lang) }));
};
export const touchParts = (view) => TOUCH.map(B).filter((w) => w.view === view);

const monster = lines('monster');
const order = (id) => {
  const [part, n] = id.split('-');
  return { part, n: Number(n), row: monster[id] };
};
export const MONSTERS = [
  { colour: C('blue'), lines: ['eyes-3', 'ears-2', 'arms-4', 'legs-2'].map(order) },
  { colour: C('green'), lines: ['eyes-1', 'mouths-2', 'ears-4', 'legs-6'].map(order) },
  { colour: C('purple'), lines: ['eyes-5', 'noses-1', 'arms-3', 'ears-1'].map(order) },
];

export const spellRounds = (lang, seed) => {
  const rand = rng(seed);
  const list = words.body.filter((w) => [...splitArticle(w, lang).noun].length <= 9);
  return shuffled(list, rand)
    .slice(0, 8)
    .map((word) => {
      const { article, noun } = splitArticle(word, lang);
      const parts = [...noun];
      let tiles = shuffled(parts, rand);
      if (tiles.join('') === noun) tiles = [...tiles.slice(1), tiles[0]];
      return { word, article, parts, tiles, review: review(word, lang) };
    });
};

export const gapRounds = (lang, seed) => {
  const rand = rng(seed);
  return shuffled(sounds(lang), rand)
    .slice(0, 10)
    .map((s) => ({
      word: s,
      options: shuffled([s.letters, ...s.options].map((x) => ({ key: x, text: x })), rand),
      answer: s.letters,
      review: { text: s[lang], en: s.en },
    }));
};

export const letterRounds = (lang, seed, n = 8) => {
  const rand = rng(seed);
  const all = letters(lang);
  return shuffled(all, rand)
    .slice(0, n)
    .map((l) => ({
      word: l,
      options: shuffled([l, ...shuffled(all.filter((x) => x.key !== l.key), rand).slice(0, 3)].map((x) => ({ key: x.key, text: x.letter })), rand),
      answer: l.key,
      review: { text: l[lang], en: `the letter ${l.letter}` },
    }));
};

export const nameRounds = (lang, seed) =>
  shuffled(names(lang), rng(seed)).map((name) => ({
    name,
    letters: [...name.toUpperCase()],
    spoken: [...name.toUpperCase()].map((c) => letters(lang).find((l) => l.letter === c)[lang]),
    review: { text: name, en: 'a name' },
  }));

export const matchBoards = (lang, seed) => {
  const rand = rng(seed);
  const all = shuffled(sounds(lang), rand);
  return [all.slice(0, 6), all.slice(6, 12)].map((list) => ({ left: list, right: shuffled(list, rand) }));
};

// ---------- The Grade 1 test: 24 questions, four from each unit ----------

export const PASS = 17;
export const TEST_SIZE = 24;

export function testQuestions(lang, seed) {
  const rand = rng(seed);
  const pick = (list, n) => shuffled(list, rand).slice(0, n);
  const opts = (pool, w, n = 3) => shuffled([w, ...others(pool, w, lang, n, rand)], rand);
  const q = (unit, kind, rest) => ({ unit, kind, ...rest });
  const byText = (w, pool) => ({ options: opts(pool, w).map(option), answer: w.key, right: review(w, lang) });
  const out = [];

  // Greetings
  const [s1, s2] = situationRounds(lang, seed + 1);
  for (const s of [s1, s2]) out.push(q('greetings', 'choice', { prompt: 'What do you say?', text: s.text, icon: s.icon, options: s.options, answer: s.answer, right: s.review }));
  const [g] = pick(words.greetings.filter((w) => !['hello', 'good morning'].includes(w.en.toLowerCase())), 1);
  out.push(q('greetings', 'choice', { prompt: 'What does it mean?', say: show(g, lang), as: 'english', ...byText(g, words.greetings.filter((w) => w.en !== 'hello')) }));
  const [o] = orderRounds(lang, seed + 2);
  out.push(q('greetings', 'order', { prompt: 'Put the words in order.', text: o.row.en, tiles: o.tiles, answer: o.parts.join(' '), right: o.review }));

  // Colours
  const cs = pick(words.colours, 3);
  out.push(q('colours', 'choice', { prompt: 'Which colour do you hear?', say: show(cs[0], lang), as: 'picture', ...byText(cs[0], words.colours) }));
  out.push(q('colours', 'choice', { prompt: 'What colour is this paint?', picture: cs[1], ...byText(cs[1], words.colours) }));
  out.push(q('colours', 'choice', { prompt: 'Find the right pot.', show: show(cs[2], lang), as: 'picture', ...byText(cs[2], words.colours) }));
  const [m] = mixRounds(lang, seed + 3);
  out.push(q('colours', 'mix', { prompt: 'Which colour comes out?', a: m.a, b: m.b, options: m.options, answer: m.answer, right: m.review }));

  // Numbers
  const ns = pick(words.numbers.slice(2), 3);
  const numeric = (w) => ({ options: shuffled([w.value, ...near(w.value, rand)].map((v) => option(number(v))), rand), answer: w.key, right: review(w, lang) });
  out.push(q('numbers', 'choice', { prompt: 'Which number do you hear?', say: show(ns[0], lang), as: 'picture', ...numeric(ns[0]) }));
  out.push(q('numbers', 'pad', { prompt: 'Write this number in figures.', show: show(ns[1], lang), answer: String(ns[1].value), right: review(ns[1], lang) }));
  const [c] = countRounds(lang, seed + 4);
  out.push(q('numbers', 'count', { prompt: `How many ${c.plural}?`, icon: c.icon, n: c.word.value, options: c.options, answer: c.answer, right: c.review }));
  const [sum] = sumRounds(lang, seed + 5);
  out.push(q('numbers', 'pad', { prompt: 'Work out the sum.', show: `${show(sum.a, lang)} ${sum.minus ? '−' : '+'} ${show(sum.b, lang)}`, answer: String(sum.word.value), right: sum.review }));

  // Family
  const people = words.family.filter((w) => !['family', 'child', 'son', 'daughter'].includes(w.en));
  const fs = pick(people, 2);
  out.push(q('family', 'choice', { prompt: 'Who is this?', picture: fs[0], caption: fs[0].en, ...byText(fs[0], people) }));
  out.push(q('family', 'choice', { prompt: 'Who do you hear?', say: show(fs[1], lang), as: 'english', ...byText(fs[1], people) }));
  const [r] = riddleRounds(lang, seed + 6);
  out.push(q('family', 'choice', { prompt: 'Who is it?', text: r.text, options: r.options, answer: r.answer, right: r.review }));
  const [a] = articleRounds(lang, seed + 7);
  out.push(q('family', 'choice', { prompt: 'Which article fits?', picture: a.word, show: a.noun, options: ARTICLES[lang].map((x) => ({ key: x, text: x })), answer: a.article, right: a.review }));

  // Body
  const bs = pick(words.body, 2);
  out.push(q('body', 'choice', { prompt: 'Which part is marked?', picture: bs[0], ...byText(bs[0], words.body) }));
  out.push(q('body', 'choice', { prompt: 'Which part do you hear?', say: show(bs[1], lang), as: 'english', ...byText(bs[1], words.body) }));
  const [sp] = spellRounds(lang, seed + 8).filter((x) => !bs.includes(x.word));
  out.push(q('body', 'spell', { prompt: 'Spell the marked part.', picture: sp.word, article: sp.article, tiles: sp.tiles, answer: sp.parts.join(''), right: sp.review }));
  const mline = pick(group('monster'), 4).map((row) => ({ key: row.id, word: { ...row, key: row.id } }));
  out.push(q('body', 'choice', { prompt: 'What does the monster have?', say: mline[0].word[lang], show: mline[0].word[lang], as: 'english', options: shuffled(mline, rand), answer: mline[0].key, right: review(mline[0].word, lang) }));

  // Sounds
  for (const x of gapRounds(lang, seed + 9).slice(0, 2)) out.push(q('sounds', 'gap', { prompt: 'Which letters are missing?', say: x.word[lang], sound: x.word, options: x.options, answer: x.answer, right: x.review }));
  const [l] = letterRounds(lang, seed + 10, 1);
  out.push(q('sounds', 'choice', { prompt: 'Which letter do you hear?', say: l.word[lang], options: l.options, answer: l.answer, right: l.review }));
  const [n1, ...rest] = nameRounds(lang, seed + 11);
  out.push(q('sounds', 'choice', { prompt: 'Which name is being spelled?', sayAll: n1.spoken, options: shuffled([n1, ...rest.slice(0, 3)], rand).map((x) => ({ key: x.name, text: x.name })), answer: n1.name, right: n1.review }));

  return out;
}
