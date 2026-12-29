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
    subtitle: s.pairs ? `${s.pairs.length} pairs` : `${s.count} words`,
    section: s.id,
    lessons: chunk(s.words, s.lessonSize || SIZE).map((items, i) => ({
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

// Topic assessments: one per Words topic. A topic with more than 20 words asks 20 of them,
// picked afresh each time a test is opened (openTest), so every try is a little different.
const TEST_SIZE = 20;
function sample(list, n) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.slice(0, n);
}
export const topicTests = sections.map((section) => {
  const all = section.kind === 'numbers' ? section.numbers : section.words;
  const items = all.slice(0, TEST_SIZE);
  const unit = { id: `assessment-t-${section.id}`, title: section.title, topic: section.id, cover: section.cover, lessons: [] };
  const lesson = {
    id: `t-${section.id}`,
    title: items.length < all.length ? `${items.length} of ${all.length} words` : `${all.length} words`,
    kind: section.kind === 'numbers' ? 'numbers' : 'words',
    test: true,
    items,
    all,
    total: all.length,
    unit,
  };
  unit.lessons.push(lesson);
  return { ...lesson, unitIndex: -1, lessonIndex: 0 };
});
topicTests.forEach((t) => byId.set(t.id, t));

// Where an exam's result is saved: "e-3" for Day 3, "e-t-animals" for the Animals topic.
export const examKey = (testId) => testId.replace(/^a-/, 'e-').replace(/^t-/, 'e-t-');

export function getLesson(id) {
  return byId.get(id) || null;
}

// The test or lesson to show now. A topic with more words than fit gets a new mix.
export function openTest(id) {
  const lesson = getLesson(id);
  return lesson?.all?.length > TEST_SIZE ? { ...lesson, items: sample(lesson.all, TEST_SIZE) } : lesson;
}

export const allLessons = [...byId.values()].filter((l) => !l.test);
