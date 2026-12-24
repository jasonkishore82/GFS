import { days, sections } from './index.js';

// Everything on the Learn path is a lesson of up to five words (or ten numbers).
// Units come from the day files first, then from the topic sections, so new days and new
// section words turn into new lessons without any code change.
const SIZE = 5;

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

const dayUnits = days.map((day) => {
  const wordLessons = chunk(day.words, SIZE).map((items, i) => ({
    id: `d${day.day}-${i + 1}`,
    title: `Words ${i * SIZE + 1}–${i * SIZE + items.length}`,
    kind: 'words',
    items,
  }));
  const numberLessons = day.numbers?.length
    ? [
        {
          id: `d${day.day}-n`,
          title: `Numbers ${day.numbers[0].value}–${day.numbers[day.numbers.length - 1].value}`,
          kind: 'numbers',
          items: day.numbers,
        },
      ]
    : [];
  return {
    id: `day-${day.day}`,
    title: `Day ${day.day}`,
    subtitle: `${day.words.length} words${day.numbers?.length ? `, ${day.numbers.length} numbers` : ''}`,
    day: day.day,
    lessons: [...wordLessons, ...numberLessons],
  };
});

const topicUnits = sections
  .filter((s) => s.kind !== 'numbers')
  .map((s) => ({
    id: `topic-${s.id}`,
    title: s.title,
    subtitle: `${s.count} words`,
    section: s.id,
    lessons: chunk(s.words, SIZE).map((items, i) => ({
      id: `t-${s.id}-${i + 1}`,
      title: `Part ${i + 1}`,
      kind: 'words',
      items,
    })),
  }));

export const units = [...dayUnits, ...topicUnits];
export const dayUnitCount = dayUnits.length;

const byId = new Map();
units.forEach((unit, u) =>
  unit.lessons.forEach((lesson, l) => byId.set(lesson.id, { ...lesson, unit, unitIndex: u, lessonIndex: l })),
);

// Assessments: one per day, a test of all that day's words with no teaching first.
// "Yesterday's work is today's assessment": Assessment N tests Day N.
export const assessments = days.map((day) => {
  const unit = { id: `assessment-${day.day}`, title: `Assessment ${day.day}`, day: day.day, lessons: [] };
  const lesson = { id: `a-${day.day}`, title: `Day ${day.day} words`, kind: 'words', test: true, items: day.words, unit };
  unit.lessons.push(lesson);
  return { ...lesson, unitIndex: -1, lessonIndex: 0 };
});
assessments.forEach((a) => byId.set(a.id, a));

export function getLesson(id) {
  return byId.get(id) || null;
}

export const allLessons = [...byId.values()].filter((l) => !l.test);
