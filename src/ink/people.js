// Which words are drawn as ink portraits, and how each person looks. A look is the props
// of InkPortrait (see InkPortrait.jsx for every option); an array draws people side by side.
// The PNG pictures used by the assessment docs still come from the flat drawings.

const SKIN = { light: '#f6d2b5', fair: '#fbdcc4', warm: '#f3cba6', tan: '#e8b48c', brown: '#c98f64', deep: '#8d5a3e', amber: '#d9935f' };
const GREY = '#b9b4ba';
const WHITE = '#f1eeec';

const mother = { hair: 'waves', top: 'dots', neck: 'scoop', lashes: true, earrings: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.warm, topColor: '#e0625c', patternColor: '#fff1e2' };
const father = { hair: 'parted', top: 'checks', neck: 'collar', beard: 'moustache', nose: 'straight', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.tan, topColor: '#2f78c4', patternColor: '#dbe8ff' };
const child = { young: true, hair: 'curls', top: 'stripes', neck: 'crew', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.fair, topColor: '#f5b700', patternColor: '#fff4cf' };
const baby = { baby: true, hair: 'tuft', top: 'plain', neck: 'crew', nose: 'small', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.fair, topColor: '#9cc8f5', innerColor: '#fffaf0' };

export const PEOPLE = {
  family: [father, mother, child],
  parents: [father, mother],
  grandparents: 'GRANDPARENTS',
  siblings: 'SIBLINGS',
  relatives: 'RELATIVES',
  mother,
  father,
  sister: { young: true, hair: 'bob', top: 'hearts', neck: 'crew', freckles: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.warm, topColor: '#b6a6ea', patternColor: '#7d62c9' },
  brother: { young: true, hair: 'quiff', top: 'bars', neck: 'crew', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.tan, topColor: '#3fa66a', patternColor: '#e3f5e9' },
  child,
  baby,
  man: { hair: 'brushed', beard: 'full', boldBrows: true, top: 'plain', neck: 'crew', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#5d8fd6' },
  woman: { hair: 'long', top: 'plain', neck: 'scoop', lashes: true, nose: 'small', hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.light, topColor: '#e8508a' },
  friend: [
    { hair: 'sideswept', top: 'stipple', neck: 'crew', nose: 'small', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.warm, topColor: '#58a86e', patternColor: '#e6f6d8' },
    { hair: 'afro', top: 'speckle', neck: 'crew', earrings: true, earringColor: '#ffd35c', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#e8508a', patternColor: '#ffd9e6' },
  ],
  grandmother: { hair: 'bun', glasses: true, wrinkles: 'some', top: 'knit', neck: 'cardigan', hairColor: GREY, shineColor: '#e6e2e6', skinColor: SKIN.fair, topColor: '#7d62c9', patternColor: '#e8e0ff' },
  grandfather: { hair: 'thinning', beard: 'moustache', glasses: true, wrinkles: 'some', boldBrows: true, top: 'plain', neck: 'cardigan', hairColor: WHITE, shineColor: '#aaa5a8', beardColor: WHITE, browColor: '#d8d4d2', skinColor: SKIN.tan, topColor: '#a0694f', innerColor: '#a9cbf0' },
  son: { young: true, hair: 'buzz', top: 'plain', neck: 'crew', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.brown, topColor: '#e0625c' },
  daughter: { young: true, hair: 'layered', top: 'leaves', neck: 'crew', lashes: true, hairColor: '#2b2233', shineColor: '#6d5a80', skinColor: SKIN.amber, topColor: '#58a86e', patternColor: '#e6f6d8' },
  uncle: { hair: 'buzz', beard: 'full', top: 'checks', neck: 'collar', hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.tan, topColor: '#d9483b', patternColor: '#ffe3c2' },
  aunt: { hair: 'straight', glasses: true, glassesShape: 'large', earrings: true, top: 'bands', neck: 'cardigan', hairColor: '#a8432a', shineColor: '#e08a62', skinColor: SKIN.fair, topColor: '#f2a33c', patternColor: '#fff0d0' },
  cousin: [
    { young: true, hair: 'sideswept', top: 'stripes', neck: 'crew', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.warm, topColor: '#2f78c4', patternColor: '#e5f0fb' },
    { young: true, hair: 'bob', top: 'dots', neck: 'crew', hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#e0625c', patternColor: '#fff1e2' },
  ],
  nephew: { young: true, hair: 'swept', top: 'bars', neck: 'crew', nose: 'round', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.amber, topColor: '#4a90e2', patternColor: '#f4f8ff' },
  niece: { young: true, hair: 'waves', top: 'dots', neck: 'crew', freckles: true, hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.fair, topColor: '#e8508a', patternColor: '#ffd9e6' },
  grandson: { young: true, hair: 'parted', top: 'fairisle', neck: 'ribbed', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#2f7f86', patternColor: '#ffe7b8' },
  granddaughter: { young: true, hair: 'curls', top: 'hearts', neck: 'collar', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#ffd45e', patternColor: '#e8476a' },
  husband: { hair: 'quiff', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.warm, topColor: '#262b63' },
  wife: { hair: 'layered', top: 'plain', neck: 'wrap', lashes: true, earrings: true, hairColor: '#2b2233', shineColor: '#6d5a80', skinColor: SKIN.tan, topColor: '#e0625c' },
  'father-in-law': { hair: 'thinning', beard: 'full', wrinkles: 'some', top: 'checks', neck: 'collar', hairColor: '#8f898d', shineColor: '#c9c4c7', beardColor: '#9a9599', skinColor: SKIN.light, topColor: '#5f7d4a', patternColor: '#e9f2dc' },
  'mother-in-law': { hair: 'bob', glasses: true, wrinkles: 'some', top: 'leaves', neck: 'wrap', hairColor: GREY, shineColor: '#e6e2e6', skinColor: SKIN.brown, topColor: '#2f6f78', patternColor: '#dff3f5' },
  'brother-in-law': { hair: 'brushed', beard: 'moustache', top: 'stipple', neck: 'crew', hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#e08a2b', patternColor: '#ffe9cc' },
  'sister-in-law': { hair: 'afro', earrings: true, top: 'speckle', neck: 'cardigan', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#1f9a90', patternColor: '#d8f4f1', innerColor: '#fff0c2' },
  'son-in-law': { hair: 'sideswept', glasses: true, glassesShape: 'square', top: 'plain', neck: 'collar', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.warm, topColor: '#4a4955' },
  'daughter-in-law': { hair: 'straight', lashes: true, top: 'plain', neck: 'scoop', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.tan, topColor: '#f6f3ee' },
  stepfather: { hair: 'crop', beard: 'full', top: 'knit', neck: 'ribbed', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.brown, topColor: '#2f5f9e', patternColor: '#a9c8ee' },
  stepmother: { hair: 'wavy', top: 'stripes', neck: 'scoop', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.light, topColor: '#e8663d', patternColor: '#ffe9d2' },
  twin: [
    { young: true, hair: 'curls', top: 'bars', neck: 'crew', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.tan, topColor: '#f5b700', patternColor: '#fff4cf' },
    { young: true, hair: 'curls', top: 'bars', neck: 'crew', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.tan, topColor: '#f5b700', patternColor: '#fff4cf' },
  ],
  'great-grandfather': { hair: 'thinning', beard: 'full', wrinkles: 'many', glasses: true, boldBrows: true, top: 'plain', neck: 'cardigan', hairColor: WHITE, shineColor: '#aaa5a8', beardColor: '#f6f3f0', browColor: '#f6f3f0', skinColor: SKIN.fair, topColor: '#8a7d6a', innerColor: '#dfe8f2' },
  'great-grandmother': { hair: 'bun', wrinkles: 'many', glasses: true, glassesShape: 'large', top: 'knit', neck: 'cardigan', hairColor: WHITE, shineColor: '#c9c4c7', skinColor: SKIN.brown, topColor: '#b6a6ea', patternColor: '#f1e6ff' },
  godfather: [{ hair: 'parted', beard: 'moustache', top: 'plain', neck: 'collar', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#262b63' }, baby],
  godmother: [{ hair: 'bun', earrings: true, top: 'plain', neck: 'wrap', hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.warm, topColor: '#e0625c' }, baby],
  teacher: { hair: 'bun', glasses: true, glassesShape: 'square', top: 'plain', neck: 'cardigan', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.tan, topColor: '#2f7f86', innerColor: '#ffffff', badge: 'teacher' },
  doctor: { hair: 'crop', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.amber, topColor: '#ffffff', accentColor: '#2f78c4', badge: 'doctor' },

  // Professions. `badge` names a small flat drawing (illustrations/flat/badges.jsx) shown on the
  // portrait's corner, so the job reads at a glance.
  nurse: { hair: 'bun', top: 'plain', neck: 'scoop', lashes: true, nose: 'small', hairColor: '#2b2233', shineColor: '#6d5a80', skinColor: SKIN.brown, topColor: '#7fc6d8', badge: 'nurse' },
  'police-officer': { hair: 'crop', top: 'pocket', neck: 'collar', boldBrows: true, hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.light, topColor: '#262b63', patternColor: '#3b4290', badge: 'police-officer' },
  cook: { hair: 'buzz', beard: 'moustache', top: 'plain', neck: 'wrap', nose: 'round', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.tan, topColor: '#f6f3ee', badge: 'cook' },
  farmer: { hair: 'thinning', beard: 'full', wrinkles: 'some', top: 'checks', neck: 'collar', hairColor: '#8f5a3a', shineColor: '#c9905f', beardColor: '#8f5a3a', skinColor: SKIN.warm, topColor: '#c0392b', patternColor: '#ffd9c2', badge: 'farmer' },
  driver: { hair: 'swept', top: 'plain', neck: 'collar', glasses: true, glassesShape: 'square', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.amber, topColor: '#4a4955', badge: 'driver' },
  waiter: { hair: 'parted', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#1d1a1f', innerColor: '#ffffff', badge: 'waiter' },
  engineer: { hair: 'straight', glasses: true, top: 'pocket', neck: 'collar', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.fair, topColor: '#f39a3c', patternColor: '#ffd6a8', badge: 'engineer' },
  firefighter: { hair: 'crop', beard: 'moustache', top: 'bands', neck: 'ribbed', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.light, topColor: '#3a3a46', patternColor: '#f8c249', badge: 'firefighter' },
  student: { young: true, hair: 'afro', top: 'stripes', neck: 'crew', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#3fa66a', patternColor: '#e3f5e9', badge: 'student' },
  artist: { hair: 'waves', top: 'speckle', neck: 'scoop', earrings: true, earringColor: '#f2736d', hairColor: '#a8432a', shineColor: '#e08a62', skinColor: SKIN.fair, topColor: '#7d62c9', patternColor: '#f8c249', badge: 'artist' },

  pilot: { hair: 'parted', top: 'pocket', neck: 'collar', nose: 'straight', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.warm, topColor: '#f6f3ee', patternColor: '#262b63', badge: 'pilot' },
  dentist: { hair: 'bob', glasses: true, glassesShape: 'large', top: 'plain', neck: 'scoop', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.amber, topColor: '#9cc8f5', badge: 'dentist' },
  mechanic: { hair: 'buzz', beard: 'full', boldBrows: true, top: 'pocket', neck: 'collar', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#1f5c99', patternColor: '#7db7e8', badge: 'mechanic' },
  baker: { hair: 'curls', top: 'plain', neck: 'wrap', freckles: true, hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#f6efe2', badge: 'baker' },
  hairdresser: { hair: 'quiff', top: 'stripes', neck: 'scoop', earrings: true, hairColor: '#7d62c9', shineColor: '#b6a6ea', skinColor: SKIN.tan, topColor: '#262b63', patternColor: '#f5a7b8', badge: 'hairdresser' },
  lawyer: { hair: 'straight', glasses: true, glassesShape: 'square', top: 'plain', neck: 'collar', hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.light, topColor: '#3a3a46', innerColor: '#ffffff', badge: 'lawyer' },
  scientist: { hair: 'thinning', glasses: true, wrinkles: 'some', top: 'plain', neck: 'collar', hairColor: '#8f898d', shineColor: '#c9c4c7', skinColor: SKIN.brown, topColor: '#ffffff', innerColor: '#7fc6a4', badge: 'scientist' },
  journalist: { hair: 'layered', top: 'bands', neck: 'crew', lashes: true, hairColor: '#2b2233', shineColor: '#6d5a80', skinColor: SKIN.warm, topColor: '#f39a3c', patternColor: '#fff0d0', badge: 'journalist' },
  architect: { hair: 'swept', beard: 'moustache', glasses: true, top: 'plain', neck: 'ribbed', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.tan, topColor: '#4a4955', badge: 'architect' },
  gardener: { hair: 'brushed', top: 'checks', neck: 'collar', freckles: true, hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.light, topColor: '#3fa66a', patternColor: '#e3f5e9', badge: 'gardener' },

  // Feelings and emotions: one look per word with its own mood. The ones that need a
  // pose, a prop or movement are scenes in src/ink/scenes/, which win over a look here.
  pharmacist: { hair: 'bun', glasses: true, top: 'plain', neck: 'collar', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.warm, topColor: '#f1eeec', badge: 'pharmacist' },
  plumber: { hair: 'crop', beard: 'stubble', top: 'plain', neck: 'crew', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.brown, topColor: '#2f78c4', badge: 'plumber' },
  electrician: { hair: 'brushed', top: 'checks', neck: 'collar', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.fair, topColor: '#f39a3c', patternColor: '#ffe0bd', badge: 'electrician' },
  tailor: { hair: 'waves', top: 'knit', neck: 'cardigan', lashes: true, hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.amber, topColor: '#7d62c9', patternColor: '#e8e0ff', badge: 'tailor' },
  photographer: { hair: 'sideswept', top: 'plain', neck: 'crew', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.light, topColor: '#262b63', badge: 'photographer' },
  singer: { hair: 'long', top: 'dots', neck: 'scoop', earrings: true, lashes: true, hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#e8508a', patternColor: '#ffffff', mood: 'happy', badge: 'singer' },
  carpenter: { hair: 'parted', beard: 'full', top: 'checks', neck: 'collar', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.tan, topColor: '#b83d36', patternColor: '#ffd6cf', badge: 'carpenter' },
  shopkeeper: { hair: 'afro', top: 'stripes', neck: 'collar', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#3fa66a', patternColor: '#ffffff', badge: 'shopkeeper' },
  customer: { hair: 'bob', top: 'plain', neck: 'scoop', earrings: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.warm, topColor: '#f8c249', badge: 'customer' },
  boy: { young: true, hair: 'crop', top: 'stripes', neck: 'crew', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#2f78c4', patternColor: '#ffffff' },
  girl: { young: true, hair: 'pigtails', top: 'dots', neck: 'crew', nose: 'small', freckles: true, hairColor: '#6b3f26', shineColor: '#ffd23f', skinColor: SKIN.light, topColor: '#f2736d', patternColor: '#ffffff' },
  kid: { young: true, hair: 'curls', top: 'plain', neck: 'crew', freckles: true, hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.fair, topColor: '#3fa66a', mood: 'happy' },
  teenager: { young: true, hair: 'sideswept', top: 'plain', neck: 'crew', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.tan, topColor: '#262b63' },
  toddler: { baby: true, hair: 'curls', top: 'stripes', neck: 'crew', nose: 'small', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.warm, topColor: '#f8c249', patternColor: '#ffffff' },
  adult: { hair: 'parted', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#5a3a2a', shineColor: '#8c5a44', skinColor: SKIN.amber, topColor: '#7d62c9' },
  'only-child': { young: true, hair: 'bob', top: 'hearts', neck: 'crew', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.deep, topColor: '#f8c249', patternColor: '#e8508a', mood: 'happy' },
  partner: [
    { hair: 'waves', top: 'plain', neck: 'scoop', lashes: true, hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#e8508a', mood: 'love' },
    { hair: 'brushed', beard: 'moustache', top: 'checks', neck: 'collar', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#2f78c4', patternColor: '#dbe8ff', mood: 'love' },
  ],
  neighbour: { hair: 'thinning', glasses: true, top: 'knit', neck: 'cardigan', hairColor: GREY, shineColor: '#e6e2e6', skinColor: SKIN.tan, topColor: '#3fa66a', patternColor: '#e3f5e9', mood: 'happy' },
  guest: { hair: 'long', top: 'dots', neck: 'scoop', earrings: true, hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#7fc6d8', patternColor: '#ffffff', mood: 'happy' },
  'feel-angry': { hair: 'brushed', beard: 'full', top: 'plain', neck: 'crew', boldBrows: true, hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.tan, topColor: '#e8584d', mood: 'angry' },
  'feel-tired': { hair: 'long', top: 'stripes', neck: 'scoop', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#9cc8f5', patternColor: '#ffffff', mood: 'sleepy' },
  'feel-scared': { young: true, hair: 'curls', top: 'plain', neck: 'crew', hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.fair, topColor: '#b6a6ea', mood: 'scared' },
  'feel-surprised': { hair: 'bob', top: 'dots', neck: 'crew', earrings: true, hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#f8c249', patternColor: '#ffffff', mood: 'surprised' },
  'feel-calm': { hair: 'bun', top: 'leaves', neck: 'wrap', hairColor: '#5a2a27', shineColor: '#8c524a', skinColor: SKIN.warm, topColor: '#7fc6a4', patternColor: '#e6f6d8', mood: 'calm' },
  'feel-bored': { young: true, hair: 'sideswept', top: 'plain', neck: 'crew', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.amber, topColor: '#8a8fa3', mood: 'bored' },
  'feel-excited': { young: true, hair: 'waves', top: 'hearts', neck: 'crew', freckles: true, hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#f2736d', patternColor: '#ffffff', mood: 'excited' },
  'feel-worried': { hair: 'parted', glasses: true, top: 'knit', neck: 'cardigan', hairColor: '#8f898d', shineColor: '#c9c4c7', skinColor: SKIN.brown, topColor: '#2f7f86', patternColor: '#a9dfe4', mood: 'worried' },
  'feel-happy': { hair: 'sideswept', top: 'stripes', neck: 'crew', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.warm, topColor: '#f8c249', patternColor: '#ffffff', mood: 'happy' },
  'feel-sad': { hair: 'long', top: 'plain', neck: 'scoop', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.brown, topColor: '#7db7e8', mood: 'sad' },
  'feel-proud': { hair: 'quiff', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#7d62c9', mood: 'proud' },
  'feel-shy': { young: true, hair: 'bob', top: 'dots', neck: 'crew', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.amber, topColor: '#f5a7b8', patternColor: '#ffffff', mood: 'shy' },
  'feel-nervous': { hair: 'crop', top: 'knit', neck: 'ribbed', hairColor: '#7a3b2a', shineColor: '#c98058', skinColor: SKIN.fair, topColor: '#f39a3c', patternColor: '#ffd6a8', mood: 'nervous' },
  'feel-confused': { hair: 'afro', top: 'plain', neck: 'crew', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.deep, topColor: '#3fa66a', mood: 'confused' },
  'feel-lonely': { hair: 'waves', top: 'plain', neck: 'cardigan', hairColor: '#8f5a3a', shineColor: '#c9905f', skinColor: SKIN.warm, topColor: '#8a8fa3', mood: 'lonely' },
  'feel-embarrassed': { hair: 'bob', top: 'stripes', neck: 'crew', hairColor: '#33211b', shineColor: '#7a5444', skinColor: SKIN.light, topColor: '#f2736d', patternColor: '#ffffff', mood: 'embarrassed' },
  'feel-disappointed': { hair: 'crop', top: 'plain', neck: 'crew', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.tan, topColor: '#8a8fa3', mood: 'disappointed' },
  'feel-sick': { hair: 'tuft', top: 'stripes', neck: 'crew', young: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: '#d9d9a8', topColor: '#b6a6ea', patternColor: '#ffffff', mood: 'sick' },

  // School life, College life, Work life and Romance people.
  pupil: { young: true, hair: 'bob', top: 'plain', neck: 'collar', freckles: true, hairColor: '#e0a13a', shineColor: '#ffd98a', skinColor: SKIN.light, topColor: '#262b63', innerColor: '#ffffff', badge: 'pupil' },
  classmate: { young: true, hair: 'quiff', top: 'stripes', neck: 'crew', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.deep, topColor: '#f39a3c', patternColor: '#ffffff', mood: 'happy', badge: 'classmate' },
  'head-teacher': { hair: 'parted', beard: 'moustache', glasses: true, glassesShape: 'square', wrinkles: 'some', top: 'plain', neck: 'collar', hairColor: '#8f898d', shineColor: '#c9c4c7', skinColor: SKIN.amber, topColor: '#7a2e3a', innerColor: '#ffffff', badge: 'head-teacher' },
  professor: { hair: 'swept', beard: 'full', glasses: true, wrinkles: 'some', top: 'knit', neck: 'cardigan', hairColor: '#8f898d', shineColor: '#c9c4c7', beardColor: '#9a9599', skinColor: SKIN.deep, topColor: '#a0694f', patternColor: '#e8d2b8', innerColor: '#f1eeec', badge: 'professor' },
  roommate: { hair: 'curls', freckles: true, top: 'stripes', neck: 'crew', hairColor: '#1f2230', shineColor: '#5f6780', skinColor: SKIN.amber, topColor: '#7fc6a4', patternColor: '#ffffff', mood: 'happy', badge: 'roommate' },
  colleague: { hair: 'bob', top: 'pocket', neck: 'collar', lashes: true, nose: 'small', earrings: true, earringColor: '#f8c249', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.brown, topColor: '#7fc6a4', patternColor: '#5fa686', badge: 'colleague' },
  boss: { hair: 'thinning', beard: 'moustache', glasses: true, glassesShape: 'square', wrinkles: 'some', boldBrows: true, top: 'plain', neck: 'collar', hairColor: '#6e6a70', shineColor: '#b3aeb2', beardColor: '#6e6a70', skinColor: SKIN.light, topColor: '#2f3550', innerColor: '#ffffff', badge: 'boss' },
  boyfriend: { hair: 'swept', top: 'stripes', neck: 'crew', nose: 'small', hairColor: '#c8622e', shineColor: '#f2a66e', skinColor: SKIN.fair, topColor: '#4a90e2', patternColor: '#ffffff', mood: 'love', badge: 'boyfriend' },
  girlfriend: { hair: 'curls', top: 'dots', neck: 'scoop', lashes: true, earrings: true, hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.amber, topColor: '#f5a7b8', patternColor: '#ffffff', mood: 'love', badge: 'girlfriend' },
  bride: { hair: 'bun', top: 'plain', neck: 'scoop', lashes: true, earrings: true, hairColor: '#6b3f26', shineColor: '#a9663f', skinColor: SKIN.light, topColor: '#f6f3ee', mood: 'happy', badge: 'bride' },
  groom: { hair: 'crop', top: 'plain', neck: 'collar', nose: 'straight', hairColor: '#1d1a1f', shineColor: '#8a7d80', skinColor: SKIN.deep, topColor: '#2b2d3a', mood: 'happy', badge: 'groom' },
};

// The family on the Family portrait page, posed like a photograph: adults at the back,
// children in front. x is the middle of each person in the photo's grid (each full-body
// portrait is 320 wide); front people are drawn last, a little lower. is lists the words for what each person is, besides their role.
export const FAMILY_PORTRAIT = [
  { en: 'grandfather', is: ['man'], x: 180, look: { ...PEOPLE.grandfather, bottoms: 'trousers', bottomColor: '#6b5a4a', shoeColor: '#3a2a22', mood: 'happy' } },
  { en: 'father', is: ['man'], x: 400, look: { ...father, bottoms: 'trousers', bottomColor: '#3a3f6b', shoeColor: '#5a3a2a', mood: 'happy' } },
  { en: 'mother', is: ['woman'], x: 640, look: { ...mother, bottoms: 'skirt', bottomColor: '#2f5f9e', shoeColor: '#262b63', mood: 'happy' } },
  { en: 'grandmother', is: ['woman'], x: 860, look: { ...PEOPLE.grandmother, bottoms: 'skirt', bottomColor: '#5a4a7a', shoeColor: '#3a2a22', mood: 'happy' } },
  { en: 'brother', is: ['boy', 'son'], x: 290, front: true, look: { ...PEOPLE.brother, bottoms: 'shorts', bottomColor: '#2f5f9e', shoeColor: '#e8584d' } },
  { en: 'baby', is: ['kid'], x: 520, front: true, look: { ...baby, bottoms: 'trousers', bottomColor: '#9cc8f5', shoeColor: '#9cc8f5' } },
  { en: 'sister', is: ['girl', 'daughter'], x: 750, front: true, look: { ...PEOPLE.sister, bottoms: 'skirt', bottomColor: '#e8508a', shoeColor: '#262b63' } },
];

// Game assets (the Images page), full body, keyed by the asset's id.
export const ASSET_LOOKS = {
  me: { hair: 'quiff', top: 'plain', neck: 'crew', nose: 'straight', hairColor: '#2a1a1c', shineColor: '#7a4c4c', skinColor: SKIN.tan, topColor: '#3fa66a', bottoms: 'trousers', bottomColor: '#2f5f9e', shoeColor: '#262b63', mood: 'happy' },
};

// The man on the Parts of the body page.
export const BODY_MAN = { hair: 'parted', top: 'plain', neck: 'crew', bottoms: 'shorts', nose: 'straight', hairColor: '#5a3a2a', shineColor: '#8c5a44', skinColor: '#f2c9a5', topColor: '#e0625c', bottomColor: '#2f5f9e', shoeColor: '#262b63' };

PEOPLE.grandparents = [PEOPLE.grandfather, PEOPLE.grandmother];
PEOPLE.siblings = [PEOPLE.brother, PEOPLE.sister];
PEOPLE.relatives = [PEOPLE.aunt || PEOPLE.woman, PEOPLE.uncle || PEOPLE.man, Array.isArray(PEOPLE.cousin) ? PEOPLE.cousin[0] : PEOPLE.cousin];

export const isPerson = (id) => Boolean(PEOPLE[id]);
