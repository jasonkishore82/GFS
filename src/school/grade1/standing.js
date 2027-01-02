import { actKey, units } from './content.js';
import { hasRun, isDone, readGrade, readLast } from './store.js';

// How far a learner is in Grade 1 of one language, and what comes next: the part opened last
// if it isn't done, then whatever was left halfway, then the first part not done.
export function standing(lang, grade = readGrade(lang)) {
  const all = units.flatMap((unit) => unit.acts.map((act) => ({ unit, act, key: actKey(unit, act) })));
  const open = all.filter((x) => !isDone(grade, x.key));
  const last = readLast(lang);
  const next = open.find((x) => x.key === last) || open.find((x) => hasRun(lang, x.key)) || open[0] || null;
  return { all, done: all.length - open.length, next, half: Boolean(next && hasRun(lang, next.key)), test: grade.test || null };
}
