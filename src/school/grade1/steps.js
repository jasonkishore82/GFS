// The numbered steps of a lesson or assignment. Any step can be opened at any time.
//   run.marks[i] = { first: true or false, now: 'right' or 'wrong' }
// `first` is the answer the mark counts; `now` is the latest one and gives the step its colour:
// green when right, red when wrong, and red turns green once it is answered right.

import { EDITION } from './content.js';

export const VERSION = 2;

export const newRun = (seed) => ({ v: VERSION, edition: EDITION, seed, at: 0, marks: {}, finished: false });

// Work saved under other questions can't be matched to these ones, so it starts afresh.
export const upgrade = (run, seed) => (run?.seed && run.edition === EDITION && run.marks ? run : newRun(seed));

export function markStep(marks, i, ok) {
  const before = marks[i];
  return { ...marks, [i]: { first: before ? before.first : ok, now: ok ? 'right' : 'wrong' } };
}

export const stateOf = (marks, i) => marks[i]?.now || 'open';
export const isStarted = (run) => Boolean(run) && !run.finished && Object.keys(run.marks || {}).length > 0;

// Where Continue leads: the next step not answered yet, going round to the start; then the next
// red one; null when everything is green.
export function nextStep(marks, n, from) {
  const round = Array.from({ length: n }, (_, k) => (from + 1 + k) % n);
  const open = round.find((i) => !marks[i]);
  if (open !== undefined) return open;
  const red = round.find((i) => marks[i].now === 'wrong');
  return red === undefined ? null : red;
}

export const allAnswered = (marks, n) => Array.from({ length: n }, (_, i) => marks[i]).every(Boolean);
export const firstTries = (marks, n) => Array.from({ length: n }, (_, i) => marks[i]).filter((m) => m?.first).length;

// A lesson's words in small groups, each with its own check: [[0, 4], [4, 8], [8, 12]].
export function groupsOf(n) {
  const out = [];
  for (let i = 0; i < n; ) {
    const left = n - i;
    const take = left <= 5 ? left : left === 6 ? 3 : 4;
    out.push([i, i + take]);
    i += take;
  }
  return out;
}
