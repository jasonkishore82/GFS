// Which plate colour (see tokens.css) a topic or a day has, the same everywhere it appears.
// Topics are grouped so they can be found; a new topic that isn't listed goes under "More topics".
export const PLATES = ['sky', 'butter', 'blush', 'sage', 'lilac', 'sand'];

export const TOPIC_GROUPS = [
  { id: 'people', title: 'People', plate: 'blush', ids: ['greetings', 'family', 'feelings', 'body', 'professions', 'romance'] },
  { id: 'words', title: 'Word types', plate: 'butter', ids: ['verbs', 'adjectives', 'antonyms', 'colours', 'numbers', 'directions'] },
  { id: 'nature', title: 'Nature', plate: 'sage', ids: ['animals', 'birds', 'nature', 'weather'] },
  { id: 'home', title: 'Home and food', plate: 'sand', ids: ['home', 'food', 'fruit-veg', 'restaurant', 'clothes', 'routine', 'time'] },
  { id: 'out', title: 'Out and about', plate: 'sky', ids: ['places', 'transport', 'countries', 'shopping', 'health', 'hobbies'] },
  { id: 'work', title: 'School and work', plate: 'lilac', ids: ['school', 'school-life', 'college-life', 'workplaces', 'work-life', 'technology'] },
];

const plateByTopic = new Map(TOPIC_GROUPS.flatMap((g) => g.ids.map((id) => [id, g.plate])));

export const plateOfTopic = (id) => plateByTopic.get(id) || 'sky';
export const plateOfDay = (day) => PLATES[(day - 1) % PLATES.length];
export const plateOfUnit = (unit) =>
  unit?.day ? plateOfDay(unit.day) : plateOfTopic(unit?.section || unit?.topic);
