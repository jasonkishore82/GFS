// Everything Grade 1 teaches and asks. Words shared with the rest of the site are looked up
// from the day files and the sections by their English, so there is one translation of each.
// Lines that only Grade 1 uses are in data/school/grade-1.json, which is also what the
// recording script reads.
import { days, sections } from '../../data/index.js';
import own from '../../data/school/grade-1.json';
import lessons from '../../data/school/grade-1-lessons.json';
import { spokenForm } from '../../lib/speech.js';
import { tidy } from '../../lib/answer.js';

const bySource = new Map();
for (const s of sections) for (const w of s.words) if (!bySource.has(w.en.toLowerCase())) bySource.set(w.en.toLowerCase(), w);
for (const d of days) for (const w of d.words) bySource.set(w.en.toLowerCase(), w);
const numberByValue = new Map(days.flatMap((d) => d.numbers || []).map((n) => [n.value, n]));
const bodySection = sections.find((s) => s.id === 'body');
// Parts of the body keep the section's form: German hair is plural there (die Haare), as in the lessons.
const bodyWord = new Map((bodySection?.words || []).map((w) => [w.en.toLowerCase(), w]));

export const group = (id) => own.groups.find((g) => g.id === id)?.rows || [];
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

// Measured on the head-and-shoulders drawing, which is 240 wide and 250 high. The parts below
// the shoulders use the points of the full figure in sections/body.json.
const FACE_POINTS = { head: [120, 105], hair: [116, 54], eye: [103, 121], ear: [172, 118], nose: [122, 130], mouth: [121, 155], neck: [119, 189], shoulder: [168, 216] };
const FACE = new Set(Object.keys(FACE_POINTS));

export const words = {
  me: group('me').map((r) => ({ ...r, kind: 'phrase', key: `me:${r.id}` })),
  class: lookUp(['book', 'notebook', 'pen', 'pencil', 'eraser', 'ruler', 'school bag', 'chair', 'table', 'window', 'door', 'blackboard'], 'thing'),
  greetings: [
    ...lookUp(
    ['hello', 'good morning', 'my name is anna', 'how are you?', "i'm fine", 'thank you', 'please', 'yes', 'no', 'good night', 'see you later', 'goodbye'],
    'phrase',
    // The shared drawing for this phrase shows Leo with his card. Here it is Anna.
    (en) => (en === 'my name is anna' ? { icon: 'name-anna' } : {}),
    ),
    ...group('greetings-more').map((r) => ({ ...r, kind: 'phrase', key: `phrase:${r.id}` })),
    ...lookUp(['sorry', 'excuse me', 'nice to meet you'], 'phrase'),
  ],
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
      return { ...bodyWord.get(en), point: FACE_POINTS[en] || (x && [x, y]), view: face ? 'face' : 'body' };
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

// ---------- The eight units ----------
// A unit runs like a week at school. Its parts, in order: lessons (new words, then how the
// language works), classwork (writing, building sentences, reading), assignments (games) and a check.

const T = (de, fr, es) => ({ de, fr, es });
const how = (about) => ({ id: 'how', type: 'explain', part: 'learn', title: 'How it works', about, icon: 'to-think' });
const write = (about) => ({ id: 'write', type: 'write', part: 'class', title: 'Write it', about, icon: 'pencil' });
const order = (about) => ({ id: 'order', type: 'order', part: 'class', title: 'Put it in order', about, icon: 'to-write' });
const read = (title, about, icon) => ({ id: 'read', type: 'read', part: 'class', title, about, icon });
const listen = (about) => ({ id: 'listen', type: 'listen', part: 'class', title: 'Listen', about, icon: 'headphones' });
const speak = (about) => ({ id: 'speak', type: 'speak', part: 'class', title: 'Say it aloud', about, icon: 'microphone' });
const check = { id: 'check', type: 'check', part: 'check', title: 'Unit check', about: 'Ten questions on everything in this unit. With 8 right you are ready for the next one', icon: 'test' };

export const PARTS = [
  ['learn', 'Lessons'],
  ['class', 'Classwork'],
  ['play', 'Assignments'],
  ['check', 'Check'],
];

export const units = [
  {
    id: 'greetings',
    title: 'Greetings',
    plate: 'butter',
    about: 'Greet people the right way, ask how they are and say goodbye.',
    count: '18 phrases',
    words: words.greetings,
    acts: [
      { id: 'learn', type: 'learn', part: 'learn', title: 'Eighteen phrases', about: 'See and hear them, with a quick check after every four', icon: 'hello' },
      how(T('du or Sie, greetings by the clock, ways to say goodbye', 'tu or vous, greetings by the clock, ways to say goodbye', 'tú or usted, greetings by the clock, ways to say goodbye')),
      write('Eight phrases to complete, translate or take down by ear'),
      order('Build six sentences from loose words'),
      listen('Tom meets his teacher. Four questions, then the text'),
      speak('Six phrases to hear, repeat and compare'),
      { id: 'situations', type: 'situations', part: 'play', title: 'What do you say?', about: 'Ten everyday moments, one right phrase for each', icon: 'classroom' },
      { id: 'chat', type: 'chat', part: 'play', title: 'Finish the chat', about: 'Talk to Anna, then spend a day with Grandma', icon: 'girl', chats: ['anna', 'grandma'] },
      check,
    ],
  },
  {
    id: 'sounds',
    title: 'Letters and sounds',
    plate: 'lilac',
    about: 'Say the alphabet, spell a name and read new words aloud.',
    count: T('30 letters, 18 sounds', '26 letters, 18 sounds', '27 letters, 16 sounds'),
    words: [],
    acts: [
      { id: 'letters', type: 'letters', part: 'learn', title: 'The alphabet', about: 'Tap every letter, then name eight of them', icon: 'letter:A' },
      { id: 'learn', type: 'learn', part: 'learn', title: 'Special sounds', about: 'Spellings that sound different from English', icon: 'letter:special' },
      how(T('Letters that fool you, vowel pairs, capital letters', 'Silent letters, accents, sounds through the nose', 'One letter, one sound, and which part is loud')),
      write('Dictation: hear eight words and write them down'),
      listen('Nina and Paul spell their names'),
      speak('Six words full of special sounds'),
      { id: 'gap', type: 'gap', part: 'play', title: 'The missing sound', about: 'Hear the word and fill the gap', icon: 'headphones' },
      { id: 'match', type: 'match', part: 'play', title: 'Sound pairs', about: 'Match each spelling to what it sounds like', icon: 'speaker' },
      { id: 'names', type: 'names', part: 'play', title: 'Write the name tag', about: 'Someone spells a name. Type what you hear', icon: 'my-name-is' },
      check,
    ],
  },
  {
    id: 'numbers',
    title: 'Numbers 1 to 20',
    plate: 'sky',
    about: 'Count, add up, say how many and run a lift with twenty floors.',
    count: '20 numbers',
    words: words.numbers,
    acts: [
      { id: 'learn-10', type: 'learn', part: 'learn', title: '1 to 10', about: 'Hear and see the first ten', icon: 'number:3', from: 0, to: 10 },
      { id: 'learn-20', type: 'learn', part: 'learn', title: '11 to 20', about: 'The next ten', icon: 'number:12', from: 10, to: 20 },
      how(T('How the teens are built, ein or eine, more than one', 'Why 17 is ten-seven, un or une, more than one', 'Why 16 is ten and six, un or una, more than one')),
      write('Eight figures to write out as words'),
      { id: 'sums', type: 'sums', part: 'class', title: 'Sums in words', about: 'Read the sum, type the answer', icon: 'calculator' },
      listen('A phone call with numbers in it'),
      speak('Six numbers from 6 to 20'),
      { id: 'count', type: 'count', part: 'play', title: 'How many?', about: 'Count the pictures and pick the number', icon: 'apple' },
      { id: 'phone', type: 'phone', part: 'play', title: 'Phone numbers', about: 'Zero joins in. Write down the number you hear', icon: 'phone' },
      { id: 'lift', type: 'lift', part: 'play', title: 'Run the lift', about: 'Listen to each passenger and take them to their floor', icon: 'number:20' },
      check,
    ],
  },
  {
    id: 'me',
    title: 'About me',
    plate: 'sage',
    about: 'Say who you are, how old you are, where you live and what you like.',
    count: '10 sentences and words',
    words: words.me,
    acts: [
      { id: 'learn', type: 'learn', part: 'learn', title: 'Introduce yourself', about: 'Eight sentences and two words', icon: 'my-name-is' },
      how(T('I am, I have, and the endings of verbs', 'I am, I have, and the endings of verbs', 'I am, I have, and the endings of verbs')),
      write('Eight sentences about yourself and others'),
      order('Questions and answers from loose words'),
      read('A letter from Leo', 'Read it, then say what is true', 'envelope'),
      listen('Sofia is new next door'),
      speak('Six sentences about you'),
      { id: 'mine', type: 'mine', part: 'class', title: 'Now you', about: 'Fill in a form, then write your own introduction', icon: 'student-card' },
      { id: 'chat', type: 'chat', part: 'play', title: 'Video call with Leo', about: 'Leo has questions. Answer them', icon: 'boy', chats: ['leo'] },
      check,
    ],
  },
  {
    id: 'class',
    title: 'In class',
    plate: 'sand',
    about: 'Name what is on your desk, ask what something is and get help from the teacher.',
    count: '12 things',
    words: words.class,
    acts: [
      { id: 'learn', type: 'learn', part: 'learn', title: 'Twelve things in the room', about: 'From the book to the blackboard', icon: 'book' },
      how(T('This is a ..., this is not a ..., and what the teacher says', 'This is a ..., this is not a ..., and what the teacher says', 'This is a ..., this is not a ..., and what the teacher says')),
      write('Eight sentences and words for the classroom'),
      order('Six sentences you need in every lesson'),
      read('Our classroom', 'Read the text and find what is where', 'classroom'),
      listen('Where is the ruler?'),
      speak('Six sentences for the classroom'),
      { id: 'pack', type: 'pack', part: 'play', title: 'Pack the bag', about: 'Listen to the list and put the right things in', icon: 'school-bag' },
      { id: 'chat', type: 'chat', part: 'play', title: 'First lesson', about: 'The teacher speaks. Pick a good answer', icon: 'teacher', chats: ['teacher'] },
      check,
    ],
  },
  {
    id: 'colours',
    title: 'Colours',
    plate: 'blush',
    about: 'Name eleven colours and say what colour things are.',
    count: '11 colours',
    words: words.colours,
    acts: [
      { id: 'learn', type: 'learn', part: 'learn', title: 'Eleven colours', about: 'Eleven paint pots, with quick checks', icon: 'colour:red' },
      how(T('The ball is red, asking about colours, a red ball', 'Colours that change, colours that don\'t, and where they stand', 'Colours that change, plurals, and where they stand')),
      write('Say what colour the car, the cat and the house are'),
      listen('Someone has lost a bag'),
      speak('Six sentences with colours'),
      { id: 'paint', type: 'paint', part: 'play', title: 'A silly painting', about: 'Finneas wants a blue cat. Or was it green?', icon: 'colour:blue' },
      { id: 'memory', type: 'memory', part: 'play', title: 'Colour pairs', about: 'Turn the cards and match each pot to its name', icon: 'colour:pink' },
      { id: 'mix', type: 'mix', part: 'play', title: 'Mix the paint', about: 'Two pots go in. Which colour comes out?', icon: 'colour:green' },
      check,
    ],
  },
  {
    id: 'family',
    title: 'Family',
    plate: 'butter',
    about: 'Introduce your family, say who you have and what they are called.',
    count: '14 words',
    words: words.family,
    acts: [
      { id: 'learn', type: 'learn', part: 'learn', title: 'Fourteen relatives', about: 'Each with a portrait', icon: 'mother' },
      how(T('Der, die, das, my mother and my father, I have two brothers', "Le, la and l', my mother and my father, I have two brothers", 'El and la, my mother and my father, I have two brothers')),
      write('Introduce your sister, your parents and your uncle'),
      order('Five sentences about brothers, sisters and a grandfather'),
      read("Maya's family", 'Read about Maya, then say what is true', 'parents'),
      listen('A family photo'),
      speak('Six sentences about a family'),
      { id: 'letter', type: 'letter', part: 'class', title: 'Write to Leo', about: 'A short message about your family', icon: 'envelope' },
      { id: 'tree', type: 'tree', part: 'play', title: 'Label the family tree', about: 'Hang each name tag on the right person', icon: 'grandfather' },
      { id: 'riddles', type: 'riddles', part: 'play', title: 'Who is it?', about: 'Nine small riddles about relatives', icon: 'uncle' },
      { id: 'articles', type: 'articles', part: 'play', title: T('der, die or das?', "le, la or l'?", 'el or la?'), about: 'Give each person the right article', icon: 'baby' },
      check,
    ],
  },
  {
    id: 'body',
    title: 'Body parts',
    plate: 'sky',
    about: 'Name fifteen parts of the body, say what hurts and describe a face.',
    count: '15 words',
    words: words.body,
    acts: [
      { id: 'learn-head', type: 'learn', part: 'learn', title: 'Head and shoulders', about: 'Eight parts, from hair to shoulder', icon: 'body:ear', from: 0, to: 8 },
      { id: 'learn-body', type: 'learn', part: 'learn', title: 'Arms, legs and the rest', about: 'Seven more parts', icon: 'body:hand', from: 8, to: 15 },
      how(T('One hand, two hands, what hurts, describing a face', 'One hand, two hands, what hurts, describing a face', 'One hand, two hands, what hurts, describing a face')),
      write('Parts of the body, alone and in sentences'),
      listen('A visit to the doctor'),
      speak('Six sentences about the body'),
      { id: 'touch', type: 'touch', part: 'play', title: 'Finneas says', about: 'Touch the part he names, but never obey the fox', icon: 'animal-fox' },
      { id: 'monster', type: 'monster', part: 'play', title: 'Build a monster', about: 'Three orders to follow, eye by eye', icon: 'monster' },
      { id: 'spell', type: 'spell', part: 'play', title: 'Spell it', about: 'Put the letters of eight words in order', icon: 'letter:B' },
      check,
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
  'phrase:hello': T('Friendly and informal, fine with most people. Guten Tag is more formal.', 'Polite and friendly at once. With close friends you will also hear salut.', 'The h is silent, so it sounds like "ola".'),
  'phrase:good morning': T('Said until about eleven. After that, Guten Tag.', 'French has no separate good morning. Bonjour does both jobs.', 'Used until lunch, which in Spain can be two o\'clock.'),
  'phrase:my name is anna': T('Put your own name at the end. Heiße sounds like "high-suh".', 'Put your own name at the end. Word for word: I call myself Anna.', 'Put your own name at the end. The ll sounds like the y in yes.'),
  'phrase:how are you?': T('Short for Wie geht es dir?', 'The ç sounds like s.', 'For a friend. To a stranger or an older person: ¿Cómo está?'),
  "phrase:i'm fine": T('Word for word: to me it goes well.', 'Word for word: I go well.', 'Estoy is the "I am" for how you feel right now.'),
  'phrase:please': T('Bitte also answers a thank you. Then it means you\'re welcome.', 'With a friend or your family: s\'il te plaît.', null),
  'phrase:good night': T('Only when someone is off to bed.', 'Only when someone is off to bed. Earlier in the evening: bonsoir.', 'Also a greeting once it is dark.'),
  'phrase:see you later': T(null, 'The s in plus is silent here.', 'Works even if you don\'t know when you will meet again.'),
  'phrase:goodbye': T('A little formal. With friends, say Tschüss.', 'Said quickly, the first e almost disappears.', 'Hasta luego is more common in everyday life.'),
  'phrase:good afternoon': T('For the whole day, and more formal than Hallo.', 'French says bonjour until early evening.', 'From lunch until it gets dark.'),
  'phrase:good evening': T('From about six in the evening.', 'From early evening on.', 'The same words as good night.'),
  'phrase:bye': T('With friends and family.', 'Hi and bye in one word. The t is silent.', 'With friends and family. You will also hear adiós.'),
  'phrase:sorry': T('Word for word: it does me harm.', 'A girl or a woman writes désolée.', 'Word for word: I feel it.'),
  'phrase:excuse me': T('To get past, or to ask someone something.', 'To someone you call tu: excuse-moi.', 'To someone you call tú: disculpa.'),
  'phrase:nice to meet you': T('Word for word: it makes me glad.', 'A girl or a woman writes enchantée.', 'A girl or a woman says encantada.'),
  'colour:white': T('The ß sounds like ss.', 'With la words it becomes blanche.', null),
  'colour:green': T(null, 'The t is silent. In verte you hear it.', null),
  'colour:brown': T(null, 'Also the word for a chestnut, so it never changes.', 'In many countries you will hear café instead.'),
  'colour:orange': T(null, 'Also the fruit, so it never changes.', 'Also the fruit: una naranja.'),
  'colour:pink': T('Pink exists too, for a very bright pink.', 'Also the flower: une rose.', 'Also the flower: una rosa.'),
  'number:1': T('Only when counting. Before a noun: ein or eine.', 'Une with la words.', 'Before a noun: un or una.'),
  'number:2': T('On the phone many people say zwo, so it isn\'t mistaken for drei.', 'The x is silent.', null),
  'number:6': T(null, 'The x sounds like an s, but it is silent before a consonant: six livres.', null),
  'number:8': T(null, 'The h is silent and the t is said, except before a consonant: huit livres.', null),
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
  // "Buenas noches" is good evening and good night: only one of the two may stand among the options.
  // Nor may Anna stand beside the girl: she is one.
  const pic = (w) => (w.icon === 'name-anna' ? 'girl' : w.icon) || w.key;
  const used = new Set([bareText(show(word, lang)), pic(word)]);
  const out = [];
  for (const w of shuffled(pool, rand)) {
    if (out.length === n) break;
    if (w.key === word.key || used.has(bareText(show(w, lang))) || used.has(pic(w))) continue;
    used.add(bareText(show(w, lang)));
    used.add(pic(w));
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
    id: 'anna',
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
    id: 'grandma',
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
  {
    id: 'leo',
    who: 'boy',
    name: 'Leo',
    scene: 'Leo calls from Rome. He wants to know who you are.',
    turns: [
      { says: 'l-from', right: ['me:from'], wrong: ['me:age', 'goodbye'] },
      { says: 'l-old', right: ['me:age'], wrong: ['me:live', 'me:music'] },
      { says: 'l-speak', right: ['me:speak'], wrong: ['me:dog', 'me:age'] },
      { says: 'l-pet', right: ['me:dog'], wrong: ['me:from', 'me:speak'] },
      { says: 'l-later', right: ['see you later'], wrong: ['good morning', 'me:name'] },
    ],
  },
  {
    id: 'teacher',
    who: 'teacher',
    name: 'The teacher',
    scene: 'It is your first lesson.',
    turns: [
      { says: 't-name', right: ['me:name'], wrong: ['me:age', 'u-here'] },
      { says: 't-understand', right: ['u-once'], wrong: ['see you later', 'me:dog'] },
      { says: 't-pencil', right: ['u-here'], wrong: ['good night', 'me:speak'] },
      { says: 't-bye', right: ['goodbye'], wrong: ['good morning', 'please'] },
    ],
  },
];
export const chatRounds = (ids) => (lang, seed) => {
  const rand = rng(seed);
  const mine = (id) => words.me.find((w) => w.key === id);
  const opt = (id) => (chat[id] ? asOption(chat[id]) : option(id.startsWith('me:') ? mine(id) : G(id)));
  return CHATS.filter((c) => ids.includes(c.id)).flatMap((c, scene) =>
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

const SPARE = { de: ['sind', 'hat', 'der'], fr: ['es', 'suis', 'le'], es: ['eres', 'está', 'los'] };
export const orderRounds = (unitId) => (lang, seed) => {
  const rand = rng(seed);
  return shuffled(group(`order-${unitId}`), rand).map((row) => {
    // French puts a space before ? and !, which stays with the word in front of it.
    const parts = row[lang].replace(/ ([?!])/g, '\u00a0$1').split(' ');
    let tiles = shuffled(parts, rand);
    if (tiles.join(' ') === parts.join(' ')) tiles = [...tiles.slice(1), tiles[0]];
    // In the game one word more lies among the tiles than the sentence needs.
    const has = parts.map(bareText);
    const extra = shuffled(SPARE[lang], rand).find((w) => !has.includes(w));
    return { row, parts, tiles, extra, all: shuffled([...tiles, extra], rand), review: review(row, lang) };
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

// Passengers who ask in the man's voice.
export const MEN = ['boy', 'cook', 'grandfather', 'doctor', 'farmer', 'pilot'];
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
  { en: 'uncle', x: 12, y: 1 },
  { en: 'aunt', x: 36, y: 1 },
  { en: 'mother', x: 62, y: 1 },
  { en: 'father', x: 87, y: 1 },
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
    said: group('ask-riddles').find((r) => r.en === text)[lang],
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
  de: { der: 'Men and boys take der.', die: 'Women take die, and so do daughters, sisters and die Familie.', das: 'Das Kind and das Baby can be a boy or a girl, so they take das. So does das Mädchen, because of its ending -chen.' },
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
const orderLine = (id) => {
  const [part, n] = id.split('-');
  return { part, n: Number(n), row: monster[id] };
};
// Three new orders each time: a colour and four different parts each.
const PARTS_OF = ['eyes', 'ears', 'arms', 'legs', 'noses', 'mouths'];
export const monsterOrders = (seed) => {
  const rand = rng(seed + 3);
  const colours = shuffled(['blue', 'green', 'purple', 'red', 'yellow', 'orange', 'pink'], rand);
  return [0, 1, 2].map((i) => ({
    colour: C(colours[i]),
    lines: shuffled(PARTS_OF, rand)
      .slice(0, 4)
      .map((part) => orderLine(shuffled(Object.keys(monster).filter((id) => id.startsWith(`${part}-`)), rand)[0])),
  }));
};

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

// A picture for a letter, from the words of Grade 1 that start with it.
export function letterWord(letter, lang) {
  const l = letter.toLowerCase();
  const list = [...words.class, ...words.family, ...sounds(lang), ...words.body, ...words.colours, ...words.numbers, ...Object.values(words).flat()].filter((w) => w?.icon && w[lang]);
  return list.find((w) => nounOnly(w[lang], lang).toLowerCase().startsWith(l)) || null;
}
const nounOnly = (t, lang) => t.replace({ de: /^(der|die|das) /, fr: /^(le |la |les |l['’])/, es: /^(el|la|los|las) / }[lang], '');

export const nameRounds = (lang, seed) =>
  shuffled(names(lang), rng(seed)).slice(0, 6).map((name) => ({
    name,
    letters: [...name.toUpperCase()],
    spoken: [...name.toUpperCase()].map((c) => letters(lang).find((l) => l.letter === c)[lang]),
    called: [...name.toUpperCase()].map((c) => letters(lang).find((l) => l.letter === c).name).join(', '),
    review: { text: name, en: 'a name' },
  }));

export const matchBoards = (lang, seed) => {
  const rand = rng(seed);
  const all = shuffled(sounds(lang), rand);
  return [all.slice(0, 6), all.slice(6, 12), all.slice(12)].map((list) => ({ left: list, right: shuffled(list, rand) }));
};

// ---------- How it works ----------

export const lessonPages = (unitId, lang) => lessons.groups.filter((g) => g.unit === unitId && g.langs[0] === lang);
// The options come in a new order each time.
export const pageRounds = (unitId) => (lang, seed) => {
  const rand = rng(seed + 5);
  return lessonPages(unitId, lang).map((page) => ({ page, options: shuffled(page.options, rand), review: { text: page.answer, en: page.ask, asked: true } }));
};

// ---------- Reading ----------

// Each statement names the line of the text that settles it.
const STATEMENTS = {
  me: [
    ['Leo is eighteen years old.', false, 1],
    ['Leo lives in Rome.', true, 2],
    ['Leo speaks no English at all.', false, 3],
    ['Mimi is a dog.', false, 4],
    ['Leo likes music.', true, 5],
    ['Leo is eight years old.', true, 1],
  ],
  class: [
    ['There are more tables than chairs.', false, 1],
    ['There are fifteen chairs.', true, 1],
    ['The school bag is under the table.', false, 2],
    ['There are two books in the bag.', true, 3],
    ['There are three pens in the bag.', false, 3],
    ['The ruler is on the table.', true, 5],
  ],
  family: [
    ["The mother's name is Sara.", true, 1],
    ['Maya has three brothers.', false, 2],
    ['There are four children in the family.', true, 2],
    ['The sister is fourteen years old.', false, 3],
    ['The grandmother lives in another city.', false, 4],
    ['The cat is black.', true, 5],
  ],
};
export const readText = (unitId) => group(`read-${unitId}`);
export const readRounds = (unitId) => (lang, seed) =>
  shuffled(STATEMENTS[unitId], rng(seed)).map(([text, truth, line]) => ({
    text: group(`ask-read-${unitId}`).find((r) => r.en === text)?.[`en-${lang}`] || text,
    // From the fifth unit on the statements are in the language, with the English on tap.
    said: group(`ask-read-${unitId}`).find((r) => r.en === text)?.[lang],
    truth,
    line,
    review: { text: readText(unitId)[line][lang], en: readText(unitId)[line].en },
  }));

// ---------- Listening ----------

// One short text for each unit, heard before it is read. The right option stands first here and
// is moved about when asked; the last number is the line that says so.
const HEARD = {
  greetings: [
    ['When do they meet?', ['In the morning', 'In the afternoon', 'In the evening'], 0],
    ['How does Tom ask Mrs Sala back?', ['With the polite you', 'With the friendly you', 'He does not ask'], 2],
    ['Who is new here?', ['Anna', 'Tom', 'Mrs Sala'], 3],
    ['What does Mrs Sala say at the end?', ['See you later', 'Good night', 'Thank you'], 4],
  ],
  sounds: [
    ['What is the girl called?', ['Nina', 'Lina', 'Mina'], 2],
    ['What does the boy ask her to do?', ['Spell her name', 'Say her age', 'Say goodbye'], 1],
    ['Which letter does the boy\'s name start with?', ['P', 'B', 'T'], 3],
    ['What does the girl say at the end?', ['Nice to meet you', 'See you tomorrow', 'How are you?'], 4],
  ],
  numbers: [
    ['What is Mia\'s number?', ['7 3 9 2 8', '7 3 9 8 2', '3 7 9 2 8'], 1],
    ['How old is Mia?', ['12', '2', '20'], 3],
    ['How old is her brother?', ['16', '6', '14'], 3],
    ['At which house is the party?', ['Number 13', 'Number 3', 'Number 14'], 4],
  ],
  me: [
    ['Where does Sofia come from?', ['Spain', 'Italy', 'Germany'], 0],
    ['How old is she?', ['9', '19', '5'], 1],
    ['Where does she live now?', ['In Berlin', 'In Madrid', 'In Rome'], 2],
    ['What pets does she have?', ['Two cats', 'Two dogs', 'One cat'], 4],
  ],
  class: [
    ['What does the teacher ask everyone to do?', ['Open the books', 'Close the door', 'Write a word'], 0],
    ['What is missing at first?', ['A pencil', 'A book', 'A notebook'], 1],
    ['How many pencils are on the table?', ['Two', 'Three', 'One'], 2],
    ['Where is the ruler?', ['Under the chair', 'On the table', 'In the bag'], 4],
  ],
  colours: [
    ['What is the person looking for?', ['A bag', 'A cat', 'A book'], 0],
    ['What colour is it?', ['Blue and white', 'Blue and black', 'Red and white'], 2],
    ['Which other bags are there?', ['A red and a green one', 'A red and a yellow one', 'A grey and a green one'], 3],
    ['What colour is the door?', ['Black', 'Brown', 'Blue'], 4],
  ],
  family: [
    ['Who is Otto?', ['The grandfather', 'The uncle', 'The brother'], 1],
    ['How many children does the aunt have?', ['3', '2', '13'], 2],
    ['Who is with the baby?', ['The sister', 'The mother', 'The aunt'], 3],
    ['Who stands next to the speaker?', ['The father', 'The grandfather', 'The sister'], 4],
  ],
  body: [
    ['What hurts first of all?', ['The head', 'The neck', 'The stomach'], 0],
    ['How is the neck?', ['It does not hurt', 'It hurts too', 'It hurts at night'], 2],
    ['What else hurts?', ['The knee', 'The foot', 'The hand'], 2],
    ['What does the doctor want to see?', ['The mouth', 'The eyes', 'The hand'], 3],
  ],
};
export const heardText = (unitId) => group(`listen-${unitId}`);
export const listenRounds = (unitId) => (lang, seed) => {
  const rand = rng(seed + 11);
  return HEARD[unitId].map(([ask, options, line]) => ({
    ask,
    line,
    options: shuffled(options, rand),
    answer: options[0],
    review: { text: heardText(unitId)[line][lang], en: `${ask} ${options[0]}`, asked: true },
  }));
};
// The same questions inside the Grade 1 test, where the text is only heard.
const heardQuestion = (unitId, lang, rand) => {
  const r = shuffled(listenRounds(unitId)(lang, 1 + Math.floor(rand() * 9999)), rand)[0];
  return {
    unit: unitId,
    kind: 'choice',
    prompt: r.ask,
    sayAll: heardText(unitId).map((l) => l[lang]),
    options: r.options.map((t) => ({ key: t, text: t })),
    answer: r.answer,
    long: true,
    right: { text: r.review.text, en: heardText(unitId)[r.line].en },
  };
};

// ---------- Phone numbers ----------

export const digitWord = (d, lang) => (d === 0 ? group('zero')[0][lang] : show(number(d), lang));
export const phoneRounds = (lang, seed) => {
  const rand = rng(seed + 29);
  return Array.from({ length: 6 }, (_, i) => {
    // Five digits at first, six later on. A zero is always among them, though never in front.
    const n = i < 3 ? 5 : 6;
    const digits = Array.from({ length: n }, () => 1 + Math.floor(rand() * 9));
    digits[1 + Math.floor(rand() * (n - 1))] = 0;
    const spoken = digits.map((d) => digitWord(d, lang));
    return { number: digits.join(''), spoken, review: { text: spoken.join(', '), en: digits.join(' '), asked: true } };
  });
};

// What stands in for the sound when someone can't listen: the text of a long recording, the
// meaning of a dictation, and otherwise the words that would be heard.
export const quietText = (q, lang) => {
  if (q.quiet) return q.quiet;
  if (q.sayAll) return q.sayAll.join(' ');
  return q.kind === 'type' ? `Write it in ${inLang[lang]}: ${q.right.en}` : q.say;
};

// A short reason for a wrong line: the order, one word too many or too few, the article, an ending.
const LITTLE = { de: /^(der|die|das|ein|eine|einen|mein|meine|meinen|kein|keine)$/, fr: /^(le|la|les|un|une|des|mon|ma|mes)$/, es: /^(el|la|los|las|un|una|mi|mis)$/ };
export function whyWrong(typed, answers, lang) {
  const given = bareText(typed).split(' ').filter(Boolean);
  const reasons = answers.map((a) => {
    const want = bareText(a).split(' ');
    const shown = a.replace(/[.!?¡¿,]/g, '').split(' ').filter(Boolean);
    const lost = want.filter((w) => !given.includes(w));
    const extra = given.filter((w) => !want.includes(w));
    const as = (w) => shown.find((x) => bareText(x) === w) || w;
    if (!lost.length && !extra.length && given.length === want.length && given.length > 1) return [0, 'The words are right, but their order is not.'];
    if (lost.length === 1 && !extra.length && given.length > 0) return [1, `One word is missing: ${as(lost[0])}.`];
    if (!lost.length && extra.length === 1) return [1, `One word too many: ${extra[0]}.`];
    if (lost.length === 1 && extra.length === 1 && given.length === want.length) {
      const [w, g] = [lost[0], extra[0]];
      if (LITTLE[lang].test(w) && LITTLE[lang].test(g)) return [2, `Here it is ${as(w)}, not ${g}.`];
      if (w.length > 3 && w.slice(0, 3) === g.slice(0, 3)) return [2, `Look at the ending or the spelling: ${as(w)}, not ${g}.`];
      if (want.length > 1) return [3, `All right but one word: ${as(w)}, not ${g}.`];
    }
    return [9, null];
  });
  return reasons.sort((a, b) => a[0] - b[0])[0]?.[1] || null;
}

// ---------- Speaking ----------

export const speakRounds = (unitId) => (lang, seed) => {
  const rand = rng(seed + 17);
  const seen = new Set();
  const own = [...group(`order-${unitId}`), ...group(`write-${unitId}`).filter((r) => r.en.includes(' '))].filter((r) => {
    const key = bareText(r[lang]);
    return !seen.has(key) && seen.add(key);
  });
  const list = { greetings: words.greetings, sounds: sounds(lang), numbers: words.numbers.slice(5) }[unitId] || own;
  return shuffled(list, rand)
    .slice(0, 6)
    .map((w) => ({ text: show(w, lang), en: w.en ?? String(w.value), review: { text: show(w, lang), en: w.en ?? String(w.value) } }));
};

// ---------- The learner's own introduction ----------

// Countries with the words that go in front of them: I come from ...
export const COUNTRIES = [
  ['India', 'aus Indien', "d'Inde", 'de India'],
  ['Bangladesh', 'aus Bangladesch', 'du Bangladesh', 'de Bangladés'],
  ['Brazil', 'aus Brasilien', 'du Brésil', 'de Brasil'],
  ['Canada', 'aus Kanada', 'du Canada', 'de Canadá'],
  ['China', 'aus China', 'de Chine', 'de China'],
  ['England', 'aus England', "d'Angleterre", 'de Inglaterra'],
  ['France', 'aus Frankreich', 'de France', 'de Francia'],
  ['Germany', 'aus Deutschland', "d'Allemagne", 'de Alemania'],
  ['Indonesia', 'aus Indonesien', "d'Indonésie", 'de Indonesia'],
  ['Italy', 'aus Italien', "d'Italie", 'de Italia'],
  ['Japan', 'aus Japan', 'du Japon', 'de Japón'],
  ['Kenya', 'aus Kenia', 'du Kenya', 'de Kenia'],
  ['Mexico', 'aus Mexiko', 'du Mexique', 'de México'],
  ['Nepal', 'aus Nepal', 'du Népal', 'de Nepal'],
  ['Nigeria', 'aus Nigeria', 'du Nigeria', 'de Nigeria'],
  ['Pakistan', 'aus Pakistan', 'du Pakistan', 'de Pakistán'],
  ['Spain', 'aus Spanien', "d'Espagne", 'de España'],
  ['Sri Lanka', 'aus Sri Lanka', 'du Sri Lanka', 'de Sri Lanka'],
  ['the United States', 'aus den USA', 'des États-Unis', 'de Estados Unidos'],
  ['Afghanistan', 'aus Afghanistan', "d'Afghanistan", 'de Afganistán'],
  ['Argentina', 'aus Argentinien', "d'Argentine", 'de Argentina'],
  ['Australia', 'aus Australien', "d'Australie", 'de Australia'],
  ['Austria', 'aus Österreich', "d'Autriche", 'de Austria'],
  ['Belgium', 'aus Belgien', 'de Belgique', 'de Bélgica'],
  ['Chile', 'aus Chile', 'du Chili', 'de Chile'],
  ['Colombia', 'aus Kolumbien', 'de Colombie', 'de Colombia'],
  ['Croatia', 'aus Kroatien', 'de Croatie', 'de Croacia'],
  ['Cuba', 'aus Kuba', 'de Cuba', 'de Cuba'],
  ['Czechia', 'aus Tschechien', 'de Tchéquie', 'de Chequia'],
  ['Denmark', 'aus Dänemark', 'du Danemark', 'de Dinamarca'],
  ['Egypt', 'aus Ägypten', "d'Égypte", 'de Egipto'],
  ['Ethiopia', 'aus Äthiopien', "d'Éthiopie", 'de Etiopía'],
  ['Finland', 'aus Finnland', 'de Finlande', 'de Finlandia'],
  ['Ghana', 'aus Ghana', 'du Ghana', 'de Ghana'],
  ['Greece', 'aus Griechenland', 'de Grèce', 'de Grecia'],
  ['Hungary', 'aus Ungarn', 'de Hongrie', 'de Hungría'],
  ['Iran', 'aus dem Iran', "d'Iran", 'de Irán'],
  ['Iraq', 'aus dem Irak', "d'Irak", 'de Irak'],
  ['Ireland', 'aus Irland', "d'Irlande", 'de Irlanda'],
  ['Israel', 'aus Israel', "d'Israël", 'de Israel'],
  ['Jamaica', 'aus Jamaika', 'de Jamaïque', 'de Jamaica'],
  ['Malaysia', 'aus Malaysia', 'de Malaisie', 'de Malasia'],
  ['Morocco', 'aus Marokko', 'du Maroc', 'de Marruecos'],
  ['the Netherlands', 'aus den Niederlanden', 'des Pays-Bas', 'de los Países Bajos'],
  ['New Zealand', 'aus Neuseeland', 'de Nouvelle-Zélande', 'de Nueva Zelanda'],
  ['Norway', 'aus Norwegen', 'de Norvège', 'de Noruega'],
  ['Peru', 'aus Peru', 'du Pérou', 'de Perú'],
  ['the Philippines', 'aus den Philippinen', 'des Philippines', 'de Filipinas'],
  ['Poland', 'aus Polen', 'de Pologne', 'de Polonia'],
  ['Portugal', 'aus Portugal', 'du Portugal', 'de Portugal'],
  ['Romania', 'aus Rumänien', 'de Roumanie', 'de Rumanía'],
  ['Russia', 'aus Russland', 'de Russie', 'de Rusia'],
  ['Saudi Arabia', 'aus Saudi-Arabien', "d'Arabie saoudite", 'de Arabia Saudí'],
  ['Scotland', 'aus Schottland', "d'Écosse", 'de Escocia'],
  ['Senegal', 'aus dem Senegal', 'du Sénégal', 'de Senegal'],
  ['Singapore', 'aus Singapur', 'de Singapour', 'de Singapur'],
  ['South Africa', 'aus Südafrika', "d'Afrique du Sud", 'de Sudáfrica'],
  ['South Korea', 'aus Südkorea', 'de Corée du Sud', 'de Corea del Sur'],
  ['Sweden', 'aus Schweden', 'de Suède', 'de Suecia'],
  ['Switzerland', 'aus der Schweiz', 'de Suisse', 'de Suiza'],
  ['Syria', 'aus Syrien', 'de Syrie', 'de Siria'],
  ['Tanzania', 'aus Tansania', 'de Tanzanie', 'de Tanzania'],
  ['Thailand', 'aus Thailand', 'de Thaïlande', 'de Tailandia'],
  ['Tunisia', 'aus Tunesien', 'de Tunisie', 'de Túnez'],
  ['Turkey', 'aus der Türkei', 'de Turquie', 'de Turquía'],
  ['Uganda', 'aus Uganda', "d'Ouganda", 'de Uganda'],
  ['Ukraine', 'aus der Ukraine', "d'Ukraine", 'de Ucrania'],
  ['the United Arab Emirates', 'aus den Vereinigten Arabischen Emiraten', 'des Émirats arabes unis', 'de los Emiratos Árabes Unidos'],
  ['Venezuela', 'aus Venezuela', 'du Venezuela', 'de Venezuela'],
  ['Vietnam', 'aus Vietnam', 'du Vietnam', 'de Vietnam'],
  ['Wales', 'aus Wales', 'du pays de Galles', 'de Gales'],
].map(([en, de, fr, es]) => ({ en, de, fr, es }))
  .sort((a, b) => a.en.replace(/^the /, '').localeCompare(b.en.replace(/^the /, '')));
export const TONGUES = [
  ['English', 'Englisch', 'anglais', 'inglés'],
  ['Arabic', 'Arabisch', 'arabe', 'árabe'],
  ['Bengali', 'Bengalisch', 'bengali', 'bengalí'],
  ['Chinese', 'Chinesisch', 'chinois', 'chino'],
  ['French', 'Französisch', 'français', 'francés'],
  ['German', 'Deutsch', 'allemand', 'alemán'],
  ['Hindi', 'Hindi', 'hindi', 'hindi'],
  ['Italian', 'Italienisch', 'italien', 'italiano'],
  ['Marathi', 'Marathi', 'marathi', 'maratí'],
  ['Portuguese', 'Portugiesisch', 'portugais', 'portugués'],
  ['Punjabi', 'Punjabi', 'pendjabi', 'panyabí'],
  ['Spanish', 'Spanisch', 'espagnol', 'español'],
  ['Tamil', 'Tamil', 'tamoul', 'tamil'],
  ['Telugu', 'Telugu', 'télougou', 'telugu'],
  ['Urdu', 'Urdu', 'ourdou', 'urdu'],
  ['Dutch', 'Niederländisch', 'néerlandais', 'neerlandés'],
  ['Filipino', 'Filipino', 'filipino', 'filipino'],
  ['Greek', 'Griechisch', 'grec', 'griego'],
  ['Gujarati', 'Gujarati', 'gujarati', 'guyaratí'],
  ['Indonesian', 'Indonesisch', 'indonésien', 'indonesio'],
  ['Japanese', 'Japanisch', 'japonais', 'japonés'],
  ['Kannada', 'Kannada', 'kannada', 'canarés'],
  ['Korean', 'Koreanisch', 'coréen', 'coreano'],
  ['Malayalam', 'Malayalam', 'malayalam', 'malayalam'],
  ['Nepali', 'Nepali', 'népalais', 'nepalí'],
  ['Persian', 'Persisch', 'persan', 'persa'],
  ['Polish', 'Polnisch', 'polonais', 'polaco'],
  ['Romanian', 'Rumänisch', 'roumain', 'rumano'],
  ['Russian', 'Russisch', 'russe', 'ruso'],
  ['Sinhala', 'Singhalesisch', 'cingalais', 'cingalés'],
  ['Swahili', 'Suaheli', 'swahili', 'suajili'],
  ['Swedish', 'Schwedisch', 'suédois', 'sueco'],
  ['Thai', 'Thailändisch', 'thaï', 'tailandés'],
  ['Turkish', 'Türkisch', 'turc', 'turco'],
  ['Ukrainian', 'Ukrainisch', 'ukrainien', 'ucraniano'],
  ['Vietnamese', 'Vietnamesisch', 'vietnamien', 'vietnamita'],
].map(([en, de, fr, es]) => ({ en, de, fr, es }))
  .sort((a, b) => a.en.replace(/^the /, '').localeCompare(b.en.replace(/^the /, '')));

// "aus Georgien": what a learner writes for a country or language that is not on the list.
export const OTHER = 'other';
// Ages in words, from 3 to 110, each way they are written.
const TENS = {
  de: ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'],
  fr: ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'],
  es: ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'],
};
export function ageInWords(n, lang) {
  if (n <= 20) return n ? show(number(n), lang) : '';
  const rest = ageInWords;
  if (n >= 100) {
    const r = rest(n - 100, lang);
    if (lang === 'de') return `hundert${n === 101 ? 'eins' : r}`;
    if (lang === 'fr') return r ? `cent ${r}` : 'cent';
    return r ? `ciento ${n === 101 ? 'un' : r}` : 'cien';
  }
  const t = Math.floor(n / 10);
  const u = n % 10;
  const ten = TENS[lang][t];
  if (lang === 'de') return u ? `${u === 1 ? 'ein' : rest(u, lang)}und${ten}` : ten;
  if (lang === 'es') {
    if (!u) return ten;
    if (t === 2) return { 1: 'veintiún', 2: 'veintidós', 3: 'veintitrés', 6: 'veintiséis' }[u] || `veinti${rest(u, lang)}`;
    return `${ten} y ${u === 1 ? 'un' : rest(u, lang)}`;
  }
  const add = t === 7 || t === 9 ? u + 10 : u; // soixante-dix, quatre-vingt-dix
  if (!add) return t === 8 ? 'quatre-vingts' : ten;
  return t < 8 && (add === 1 || add === 11) ? `${ten} et ${rest(add, lang)}` : `${ten}-${rest(add, lang)}`;
}

export function mineRounds(form) {
  return (lang) => {
    const { name, city } = form;
    const age = Number(form.age);
    const word = ageInWords(age, lang);
    const n = age <= 20 ? word : String(age);
    const from = form.country === OTHER ? form.countryOwn?.trim() : COUNTRIES.find((x) => x.en === form.country)[lang];
    const [a, b] = form.tongues.map((t) => (t === OTHER ? form.tongueOwn?.trim() : TONGUES.find((x) => x.en === t)[lang])).filter(Boolean);
    const joint = (x) => ({ de: 'und', fr: 'et', es: /^h?i/i.test(x) ? 'e' : 'y' })[lang];
    const talk = b ? `${a} ${joint(b)} ${b}` : a;
    const both = (f) => (b ? [f(talk), f(`${b} ${joint(a)} ${a}`)] : [f(talk)]);
    const years = [...new Set([n, String(age), word, word.replace(/-/g, ' '), word.replace(/ /g, '-')])];
    // Some countries are also said with their article in Spanish: de la India, del Perú.
    const land = { India: 'de la India', Argentina: 'de la Argentina', Brazil: 'del Brasil', Canada: 'del Canadá', China: 'de la China', Japan: 'del Japón', Pakistan: 'del Pakistán', Peru: 'del Perú', 'the Philippines': 'de las Filipinas', 'the United States': 'de los Estados Unidos' }[form.country];
    const home = from && (lang === 'es' && land ? [from, land] : [from]);
    const lines = {
      de: [
        [`Ich heiße ${name}.`, `Ich bin ${name}.`, `Mein Name ist ${name}.`],
        years.flatMap((y) => [`Ich bin ${y} Jahre alt.`, `Ich bin ${y}.`]),
        home?.flatMap((h) => [`Ich komme ${h}.`, `Ich bin ${h}.`]),
        [`Ich wohne in ${city}.`, `Ich lebe in ${city}.`],
        talk && both((t) => `Ich spreche ${t}.`),
      ],
      fr: [
        [`Je m'appelle ${name}.`, `Je suis ${name}.`, `Mon nom est ${name}.`, `Moi, c'est ${name}.`],
        years.map((y) => `J'ai ${y} ans.`),
        home?.map((h) => `Je viens ${h}.`),
        [`J'habite à ${city}.`, `J'habite ${city}.`, `Je vis à ${city}.`],
        talk && both((t) => `Je parle ${t}.`),
      ],
      es: [
        [`Me llamo ${name}.`, `Soy ${name}.`, `Yo soy ${name}.`, `Mi nombre es ${name}.`, `Yo me llamo ${name}.`],
        years.flatMap((y) => [`Tengo ${y} años.`, `Yo tengo ${y} años.`]),
        home?.flatMap((h) => [`Soy ${h}.`, `Vengo ${h}.`, `Yo soy ${h}.`]),
        [`Vivo en ${city}.`, `Yo vivo en ${city}.`],
        talk && both((t) => `Hablo ${t}.`),
      ],
    }[lang];
    const en = [`My name is ${name}.`, `I am ${age} years old.`, form.country === OTHER ? 'Say which country you come from.' : `I come from ${form.country}.`, `I live in ${city}.`, form.tongues.includes(OTHER) ? 'Say which languages you speak.' : `I speak ${form.tongues.join(' and ')}.`];
    // A name or a town may be typed without its accents; a sentence with nothing to say is left out.
    const loose = (t) => [name, city].reduce((x, w) => x.replace(w, dotsOut(w)), t);
    return lines.flatMap((said, i) => {
      if (!said) return [];
      const answers = [...new Set(said.flatMap((t) => [t, loose(t)]))];
      return asRound({
        unit: 'me',
        kind: 'type',
        mode: 'type',
        prompt: `Write it in ${inLang[lang]}`,
        text: en[i],
        speak: answers[0],
        answer: answers[0],
        answers,
        right: { text: answers[0], en: en[i] },
      });
    });
  };
}
export const goodForm = (f) =>
  Boolean(f?.name?.trim() && f.city?.trim() && f.country && f.tongues?.length && f.tongues.every(Boolean) && (f.country !== OTHER || f.countryOwn?.trim()) && (!f.tongues.includes(OTHER) || f.tongueOwn?.trim())) && Number.isInteger(Number(f.age)) && Number(f.age) >= 3 && Number(f.age) <= 110;

// ---------- A message of the learner's own ----------

// Four things a message to Leo needs. Each is looked for, not marked letter by letter.
// The patterns are held against plain text: small letters, no accents, ss for ß, and u for ue.
const LETTER_ASKS = ['Greet Leo', 'Say who is in your family', 'Say what one of them is called, or how old they are', 'Say goodbye'];
const LETTER_PATTERNS = {
  de: [
    [/\b(hallo|hi|hey|lieber|moin|servus|guten (tag|morgen|abend))\b/, 'Hallo Leo!'],
    [/\b(ich hab|das ist|das sind|mein|wir sind|es gibt)[^.!?]*(mutter|mutti|mama|vater|vati|papa|eltern|schwester|geschwister|bruder|oma|opa|tante|onkel|cousin|kusine|familie|kind|sohn|tochter)/, 'Ich habe eine Schwester und zwei Brüder.'],
    [/\b(heisst|heissen|jahre? alt)\b/, 'Meine Schwester heißt Mira.'],
    [/\b(tschuss|tschus|tschau|ciao|bis (bald|spater|morgen|dann)|(viele|liebe|herzliche|schone) grusse|auf wiedersehen|gute nacht|deine?)\b/, 'Bis bald!'],
  ],
  fr: [
    [/\b(bonjour|salut|coucou|cher|bonsoir)\b/, 'Salut Leo !'],
    [/(\bj.?ai|voici|c.est|ce sont|il y a|\bmon\b|\bma\b|\bmes\b|\bnous sommes)[^.!?]*(mere|maman|pere|papa|parents|soeur|frere|mamie|papi|papy|tante|tata|oncle|tonton|cousin|famille|enfant|fils|fille)/, "J'ai une sœur et deux frères."],
    [/(s.appelle|\bans?\b)/, "Ma sœur s'appelle Mira."],
    [/(au revoir|\ba (bientot|plus|demain|tout a l.heure)|bisous?|\bbises?\b|amities|ciao|adieu|bonne (journee|soiree|nuit)|salut\s*[!.]*\s*$)/, 'À bientôt !'],
  ],
  es: [
    [/\b(hola|querido|buenos dias|buenas)\b/, '¡Hola, Leo!'],
    [/\b(tengo|est[aeo]s?|mis?|somos|hay)\b[^.!?]*(madre|mama|padre|papa|herman|abuel|\bti[ao]s?\b|prim[ao]|famili|\bhij)/, 'Tengo una hermana y dos hermanos.'],
    [/(se llaman?|\banos?\b)/, 'Mi hermana se llama Mira.'],
    [/\b(adios|hasta (luego|pronto|manana|la vista)|abrazos?|saludos?|chao|chau|ciao|besos?|nos vemos)\b/, '¡Hasta pronto!'],
  ],
};
const plainLetter = (t, lang) => {
  const x = dotsOut(t.toLowerCase().replace(/ß/g, 'ss').replace(/œ/g, 'oe'));
  return lang === 'de' ? x.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u') : x;
};
export const LETTER = Object.fromEntries(
  Object.entries(LETTER_PATTERNS).map(([lang, list]) => [
    lang,
    { parts: list.map(([find, example], i) => [LETTER_ASKS[i], { test: (t) => find.test(plainLetter(t, lang)) }, example]) },
  ]),
);

// ---------- The daily review ----------

// Ten questions from the units already begun, the words that went wrong lately first.
export const reviewRounds = (unitIds, weak) => (lang, seed) => {
  const rand = rng(seed + 23);
  const used = new Set();
  const all = shuffled([0, 1, 2].flatMap((k) => unitIds.flatMap((id) => checkRounds(id)(lang, seed + k * 977))), rand).filter((r) => {
    const key = bareText(r.q.right.text);
    if (used.has(key)) return false;
    used.add(key);
    return true;
  });
  const hard = new Set(weak.map(bareText));
  const first = all.filter((r) => hard.has(bareText(r.q.right.text)));
  // One from each unit in turn after that, so older units come back as well.
  const rest = all.filter((r) => !first.includes(r));
  const turns = shuffled(unitIds, rand).map((id) => rest.filter((r) => r.q.unit === id));
  const mixedUp = Array.from({ length: 10 }, (_, i) => turns.map((t) => t[i])).flat().filter(Boolean);
  return shuffled([...first.slice(0, 6), ...mixedUp].slice(0, 10), rand);
};

// ---------- Pack the bag ----------

export const SHELF = ['book', 'notebook', 'pen', 'pencil', 'eraser', 'ruler'];
export const packRounds = (lang, seed) => shuffled(group('pack'), rng(seed)).map((row) => ({ row, review: review(row, lang) }));

// ---------- Typed answers ----------

const bareText = (t) =>
  tidy(t)
    .replace(/œ/g, 'oe')
    .replace(/ß/g, 'ss')
    .replace(/'/g, '')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const umlautsOut = (t) => t.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
const accentsOut = (t) => t.normalize('NFD').replace(/[\u0300\u0301\u0302\u0308\u0327]/g, '').normalize('NFC');

const ELIDED = /\b(qu|[cdjlmnst]) (?=[aeiouyhéèêàâîôûœæ])/g;
const dotsOut = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Capitals, punctuation, ß for ss and ae for ä are all fine. In French and Spanish a missing
// accent is let through with a note. In German the dots are letters, so they have to be there,
// and so does ñ.
const NAMES = /\b(Anna|Maya|Leo|Karl|Sara|Tom)\b/;
const BY_EAR = { anna: /^ana$/, maya: /^(maia|maïa|maja|mayah)$/, leo: /^(léo|leó)$/, karl: /^carl$/, sara: /^sarah$/, tom: /^thom$/ };
// The typed line with each name written as in the answer, or null if no name was spelled by ear.
const nameMended = (typed, answer) => {
  const names = Object.keys(BY_EAR).filter((n) => new RegExp(`\\b${n}\\b`, 'i').test(answer));
  const out = typed.replace(/\p{L}+/gu, (word) => names.find((n) => BY_EAR[n].test(word.toLowerCase())) || word);
  return out === typed ? null : out;
};
export function judge(typed, answers, lang) {
  const given = bareText(typed);
  if (!given) return { ok: false };
  for (const a of answers) {
    const want = bareText(a);
    if (given === want || (lang === 'de' && given === umlautsOut(want))) {
      // German nouns: right without the capital, but worth a word.
      const bare = a.replace(/[.!?]+$/, '');
      const small = lang === 'de' && typed.toLowerCase().includes(bare.toLowerCase()) && !typed.includes(bare);
      return { ok: true, note: small ? `Written with its capitals: ${a}` : null };
    }
    if (lang !== 'de' && accentsOut(given) === accentsOut(want)) return { ok: true, note: `Mind the accent: ${a}` };
    // "j ai" for "j'ai": the space stands where the apostrophe belongs.
    if (lang === 'fr' && /['’]/.test(a) && accentsOut(given.replace(ELIDED, '$1')) === accentsOut(want)) return { ok: true, note: `With an apostrophe: ${a}` };
  }
  // A name can't be spelled by ear: Maia for Maya, Ana for Anna.
  for (const a of answers) {
    const mended = nameMended(typed, a);
    const again = mended && judge(mended, [a], lang);
    if (again?.ok) return { ok: true, note: `${/^(Mind|With an)/.test(again.note || '') ? `${again.note} ` : ''}The name here is written ${a.match(NAMES)[0]}.` };
  }
  const near = answers.map(bareText).find((want) => dotsOut(given) === dotsOut(want));
  if (near) {
    const lost = [...near].filter((ch) => /[äöüñ]/.test(ch) && !given.includes(ch));
    if (lost.length) return { ok: false, hint: `The letters are right, but ${lost[0]} needs its ${lost[0] === 'ñ' ? 'wave: ñ is a letter of its own' : 'dots: they change the sound'}.` };
  }
  return { ok: false };
}

// "Ich [heiße] Anna." for a gap: the words before and after it.
export function gapOf(item, lang) {
  const at = item[lang].indexOf(item.gap[lang]);
  return { before: item[lang].slice(0, at), after: item[lang].slice(at + item.gap[lang].length) };
}

const PROMPT = { type: 'Write it in', gap: 'Fill the gap', hear: 'Write what you hear', figure: 'Write this number as a word' };
const inLang = { de: 'German', fr: 'French', es: 'Spanish' };
const typed = (unitId, item, lang) => {
  const answer = item.mode === 'gap' ? item.gap[lang] : item[lang];
  return {
    unit: unitId,
    kind: 'type',
    mode: item.mode,
    item,
    prompt: item.mode === 'type' ? `${PROMPT.type} ${inLang[lang]}` : PROMPT[item.mode],
    // Words such as mère and mer sound the same, so a single word comes with its meaning.
    text: item.mode !== 'hear' ? item.en : unitId === 'sounds' ? `It means: ${item.en}` : undefined,
    say: item.mode === 'hear' ? item[lang] : undefined,
    speak: item[lang],
    answer,
    answers: [answer, ...((item.mode === 'gap' ? item.gapAlt?.[lang] : item.alt?.[lang]) || [])],
    nope: item.nope?.[lang],
    right: { text: item[lang], en: item.en },
  };
};
function writeItems(unitId, lang, rand) {
  if (unitId === 'sounds') return shuffled(sounds(lang), rand).slice(0, 8).map((s) => ({ mode: 'hear', en: s.en, [lang]: s[lang] }));
  if (unitId === 'numbers') {
    const values = [...shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], rand).slice(0, 3), ...shuffled([11, 12, 13, 14, 15, 16, 17, 18, 19, 20], rand).slice(0, 5)];
    return values.map((v) => ({ mode: 'figure', en: String(v), [lang]: show(number(v), lang) }));
  }
  return shuffled(group(`write-${unitId}`), rand);
}
const asRound = (q) => ({ q, review: q.right });
export const writeRounds = (unitId) => (lang, seed) => writeItems(unitId, lang, rng(seed)).map((i) => asRound(typed(unitId, i, lang)));

// Is this answer right? Used by the classwork, the unit checks and the test.
export function answerText(q, value) {
  if (value === undefined) return '';
  // A saved answer that belongs to another kind of question counts as empty.
  if (['order', 'spell'].includes(q.kind) !== Array.isArray(value)) return '';
  if (q.kind === 'order') return value.map((t) => q.tiles[t]).join(' ');
  if (q.kind === 'spell') return value.map((t) => q.tiles[t]).join('');
  return value;
}
export function isRight(q, value, lang) {
  if (value === undefined || answerText(q, value) === '') return false;
  return q.kind === 'type' ? judge(value, q.answers, lang).ok : answerText(q, value) === q.answer;
}
export function isComplete(q, value) {
  if (value === undefined || answerText(q, value) === '') return false;
  if (q.kind === 'order' || q.kind === 'spell') return value.length === q.tiles.length;
  return value.trim() !== '';
}

// ---------- Unit checks and the Grade 1 test ----------

// Four mixed questions from one unit.
function mixed(unitId, lang, seed) {
  const rand = rng(seed);
  const pick = (list, n) => shuffled(list, rand).slice(0, n);
  const q = (kind, rest) => ({ unit: unitId, kind, ...rest });
  const byText = (w, pool) => ({ options: shuffled([w, ...others(pool, w, lang, 3, rand)], rand).map(option), answer: w.key, right: review(w, lang) });
  const orderQ = (o) => q('order', { prompt: 'Put the words in order', text: o.row.en, tiles: o.tiles, answer: o.parts.join(' '), right: o.review, speak: o.row[lang] });
  const replyQ = (ids) => {
    const [t] = pick(chatRounds(ids)(lang, seed + 1).filter((x) => x.answers.length === 1), 1);
    return q('choice', { prompt: 'Which reply fits?', say: t.says[lang], show: t.says[lang], options: t.options, answer: t.answers[0], right: t.review });
  };
  switch (unitId) {
    case 'greetings': {
      const [s1, s2] = situationRounds(lang, seed + 1);
      const [g] = pick(words.greetings.filter((w) => !['hello', 'good morning'].includes(w.en.toLowerCase())), 1);
      const [o] = orderRounds('greetings')(lang, seed + 2);
      return [
        ...[s1, s2].map((s) => q('choice', { prompt: 'What do you say?', text: s.text, icon: s.icon, options: s.options, answer: s.answer, right: s.review })),
        q('choice', { prompt: 'What does it mean?', say: show(g, lang), as: 'english', ...byText(g, words.greetings.filter((w) => w.en !== 'hello')) }),
        orderQ(o),
      ];
    }
    case 'sounds': {
      const [l] = letterRounds(lang, seed + 10, 1);
      const [n1, ...rest] = nameRounds(lang, seed + 11);
      return [
        ...gapRounds(lang, seed + 9)
          .slice(0, 2)
          .map((x) => q('gap', { prompt: 'Which letters are missing?', say: x.word[lang], quiet: `The word means: ${x.word.en}.`, sound: x.word, options: x.options, answer: x.answer, right: x.review })),
        q('choice', { prompt: 'Which letter do you hear?', say: l.word[lang], quiet: `This letter is called ${l.word.name}.`, options: l.options, answer: l.answer, right: l.review }),
        q('choice', {
          prompt: 'Which name is being spelled?',
          sayAll: n1.spoken,
          quiet: n1.called,
          options: shuffled([n1, ...rest.slice(0, 3)], rand).map((x) => ({ key: x.name, text: x.name })),
          answer: n1.name,
          right: n1.review,
        }),
      ];
    }
    case 'numbers': {
      const [n1, n2] = pick(words.numbers.slice(2), 2);
      const [c] = countRounds(lang, seed + 4);
      const [sum] = sumRounds(lang, seed + 5);
      return [
        q('choice', {
          prompt: 'Which number do you hear?',
          say: show(n1, lang),
          as: 'picture',
          options: shuffled([n1.value, ...near(n1.value, rand)].map((v) => option(number(v))), rand),
          answer: n1.key,
          right: review(n1, lang),
        }),
        q('pad', { prompt: 'Work out the sum', show: `${show(sum.a, lang)} ${sum.minus ? '−' : '+'} ${show(sum.b, lang)}`, answer: String(sum.word.value), right: sum.review }),
        q('count', { prompt: `How many ${c.plural}?`, icon: c.icon, n: c.word.value, options: c.options, answer: c.answer, right: c.review }),
        q('pad', { prompt: 'Write this number in figures', show: show(n2, lang), answer: String(n2.value), right: review(n2, lang) }),
      ];
    }
    case 'me': {
      const list = words.me.filter((w) => !['boy', 'girl'].includes(w.id));
      const [a, b] = pick(list, 2);
      const [o] = orderRounds('me')(lang, seed + 2);
      return [
        replyQ(['leo']),
        orderQ(o),
        q('choice', { prompt: 'What did you hear?', say: show(a, lang), as: 'english', ...byText(a, list) }),
        q('choice', { prompt: 'How do you say it?', text: b.en, ...byText(b, list) }),
      ];
    }
    case 'class': {
      const [a, b] = pick(words.class, 2);
      const [o] = orderRounds('class')(lang, seed + 2);
      return [
        q('choice', { prompt: 'What is this?', picture: a, ...byText(a, words.class) }),
        orderQ(o),
        replyQ(['teacher']),
        q('choice', { prompt: 'Which thing do you hear?', say: show(b, lang), as: 'english', ...byText(b, words.class) }),
      ];
    }
    case 'colours': {
      const cs = pick(words.colours, 3);
      const [m] = mixRounds(lang, seed + 3);
      return [
        q('choice', { prompt: 'Which colour do you hear?', say: show(cs[0], lang), as: 'picture', ...byText(cs[0], words.colours) }),
        q('mix', { prompt: 'Which colour comes out?', a: m.a, b: m.b, options: m.options, answer: m.answer, right: m.review }),
        q('choice', { prompt: 'What colour is this paint?', picture: cs[1], ...byText(cs[1], words.colours) }),
        q('choice', { prompt: 'Find the right pot', show: show(cs[2], lang), as: 'picture', ...byText(cs[2], words.colours) }),
      ];
    }
    case 'family': {
      const people = words.family.filter((w) => !['family', 'child', 'son', 'daughter'].includes(w.en));
      const [p1, p2] = pick(people, 2);
      const [r] = riddleRounds(lang, seed + 6);
      const [a] = articleRounds(lang, seed + 7);
      return [
        q('choice', { prompt: 'Who is it?', text: r.text, options: r.options, answer: r.answer, right: r.review }),
        q('article', { prompt: 'Which article fits?', picture: a.word, show: a.noun, options: ARTICLES[lang].map((x) => ({ key: x, text: x })), answer: a.article, right: a.review }),
        q('choice', { prompt: 'Who do you hear?', say: show(p2, lang), as: 'english', ...byText(p2, people) }),
        q('choice', { prompt: 'Who is this?', picture: p1, caption: p1.en, ...byText(p1, people) }),
      ];
    }
    default: {
      const [b1, b2] = pick(words.body, 2);
      const [sp] = spellRounds(lang, seed + 8).filter((x) => x.word !== b1 && x.word !== b2);
      const lines4 = pick(group('monster'), 4).map((row) => ({ key: row.id, word: { ...row, key: row.id } }));
      return [
        q('choice', { prompt: 'Which part is marked?', picture: b1, ...byText(b1, words.body) }),
        q('spell', { prompt: 'Spell the marked part', picture: sp.word, article: sp.article, tiles: sp.tiles, answer: sp.parts.join(''), right: sp.review }),
        q('choice', {
          prompt: 'What does the monster have?',
          say: lines4[0].word[lang],
          show: lines4[0].word[lang],
          as: 'english',
          options: shuffled(lines4, rand),
          answer: lines4[0].key,
          right: review(lines4[0].word, lang),
        }),
        q('choice', { prompt: 'Which part do you hear?', say: show(b2, lang), as: 'english', ...byText(b2, words.body) }),
      ];
    }
  }
}

// Questions about how the language works come from the lesson pages.
const pageQuestions = (unitId, lang, rand) =>
  // The same rules as in the lesson, asked with other words.
  shuffled(lessonPages(unitId, lang).map((p) => p.again), rand).map((p) => ({
    unit: unitId,
    kind: 'choice',
    prompt: p.ask,
    options: shuffled(p.options, rand).map((t) => ({ key: t, text: t })),
    answer: p.answer,
    why: p.why,
    long: true,
    right: { text: p.answer, en: p.ask, asked: true },
  }));

export const checkRounds = (unitId) => (lang, seed) => {
  const rand = rng(seed);
  // No answer comes twice, or one question would give away another.
  const used = new Set();
  const fresh = (list, n) => {
    const out = [];
    for (const q of list) {
      const key = bareText(q.right.text);
      if (out.length < n && !used.has(key)) {
        used.add(key);
        out.push(q);
      }
    }
    return out;
  };
  const pages = fresh(pageQuestions(unitId, lang, rand), 3);
  const written = fresh(writeItems(unitId, lang, rand).map((i) => typed(unitId, i, lang)), 3);
  // Four tapped questions of four different kinds: one that clashes is looked for again.
  const kinds = new Set();
  const tapped = [];
  for (let k = 0; tapped.length < 4 && k < 40; k += 1) {
    for (const q of mixed(unitId, lang, seed + 20 + k * 101)) {
      const kind = `${q.kind} ${q.kind === 'count' ? '' : q.prompt}${k < 30 ? '' : k}`;
      if (tapped.length === 4 || (kinds.has(kind) && !(unitId === 'greetings' || unitId === 'sounds'))) continue;
      const got = fresh([q], 1);
      if (!got.length) continue;
      kinds.add(kind);
      tapped.push(got[0]);
    }
  }
  return shuffled([...tapped, ...pages, ...written], rand).map(asRound);
};
export const CHECK_PASS = 8;

export const TEST_SIZE = units.length * 4;
export const PASS = 23;
// A pass also asks for half of the written answers.
export const WRITTEN = units.length;
export const WRITTEN_PASS = units.length / 2;
// The skill a question tests, for the result.
export const skillOf = (q) => (['type', 'order', 'spell'].includes(q.kind) ? 'writing' : (q.say || q.sayAll) && !q.show ? 'listening' : 'reading');

// Four from each unit: two mixed, one on how the language works, one to write.
// In four of the units one of them is a short text to listen to.
export function testQuestions(lang, seed) {
  const rand = rng(seed);
  const heard = shuffled(units.map((u) => u.id), rand).slice(0, 4);
  return units.flatMap((u, i) => [
    ...shuffled(mixed(u.id, lang, seed + 30 + i), rand).slice(0, heard.includes(u.id) ? 1 : 2),
    ...(heard.includes(u.id) ? [heardQuestion(u.id, lang, rand)] : []),
    pageQuestions(u.id, lang, rand)[0],
    typed(u.id, writeItems(u.id, lang, rand)[0], lang),
  ]);
}

// ---------- Edition ----------

// A short mark of everything the questions are built from. Work saved half done under another
// edition starts afresh, so an old answer never lands on a new question.
const mark = (text) => {
  let h = 5381;
  for (let i = 0; i < text.length; i += 1) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
export const EDITION = `2-${mark(JSON.stringify([own.groups, lessons.groups, units.map((u) => [u.words, u.acts]), words.numbers, words.body]))}`;
