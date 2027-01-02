// Grade 1 results, kept on this device and separately for each language:
//   gfs-school-g1-de          { done: { "colours/paint": { date, right, total } }, test: { best, passedOn, last } }
//   gfs-school-g1-run-de-...  an assignment or test that was left halfway
import { useCallback, useEffect, useRef, useState } from 'react';
import { localDate } from '../../lib/progress.js';
import { CHECK_PASS, EDITION } from './content.js';

const EVENT = 'gfs-school-g1';
const keyFor = (lang) => `gfs-school-g1-${lang}`;
const runKey = (lang, act) => `gfs-school-g1-run-${lang}-${act}`;

function load(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
}
function save(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked: the result lasts for this visit only.
  }
}

export function readGrade(lang) {
  const g = load(keyFor(lang)) || {};
  return { done: g.done || {}, test: g.test || null };
}

const share = (r) => (r.total ? r.right / r.total : 1);

// Keeps the best mark for each assignment.
export function saveDone(lang, act, right, total) {
  const g = readGrade(lang);
  const before = g.done[act];
  if (!before || right / total >= share(before)) g.done[act] = { date: localDate(), right, total };
  save(keyFor(lang), g);
  window.dispatchEvent(new Event(EVENT));
}

// A unit check counts as done from eight right; anything else once it is finished.
export const isDone = (grade, act) => {
  const d = grade.done[act];
  return Boolean(d) && (!act.endsWith('/check') || d.right >= CHECK_PASS);
};

export function saveTest(lang, last) {
  const g = readGrade(lang);
  const best = Math.max(last.score, g.test?.best ?? 0);
  const passedOn = g.test?.passedOn || (last.passed ? last.date : null);
  g.test = { best, passedOn, last };
  save(keyFor(lang), g);
  window.dispatchEvent(new Event(EVENT));
}

export function useGrade(lang) {
  const [grade, setGrade] = useState(() => readGrade(lang));
  useEffect(() => {
    const sync = () => setGrade(readGrade(lang));
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [lang]);
  return grade;
}

export const newSeed = () => 1 + Math.floor(Math.random() * 900000);
// Left halfway: something was answered or viewed, and it was not finished.
export function hasRun(lang, act) {
  const run = load(runKey(lang, act));
  if (!run || run.finished) return false;
  // Answers to other questions than today's are not gone on with (see EDITION).
  if (!run.seen && !run.turns && run.edition !== EDITION) return false;
  return run.marks || run.seen ? Object.keys(run.marks || {}).length + Object.keys(run.seen || {}).length > 0 : true;
}

// Answers that went wrong lately, for the daily review: { "der Hals": 2 }. Right again takes one off.
const weakKey = (lang) => `gfs-school-g1-weak-${lang}`;
export const readWeak = (lang) => Object.keys(load(weakKey(lang)) || {});
export function noteAnswer(lang, text, ok) {
  if (!text) return;
  const w = load(weakKey(lang)) || {};
  const n = (w[text] || 0) + (ok ? -1 : 2);
  if (n > 0) w[text] = Math.min(n, 4);
  else delete w[text];
  // The newest sixty are enough.
  save(weakKey(lang), Object.fromEntries(Object.entries(w).slice(-60)));
}

// A copy of everything kept for the school, to save as a file or carry to another device.
export const copyProgress = () => {
  const items = {};
  for (let i = 0; i < localStorage.length; i += 1) {
    const k = localStorage.key(i);
    if (k.startsWith('gfs-school-')) items[k] = localStorage.getItem(k);
  }
  return JSON.stringify({ gfs: 'school-progress', v: 1, items });
};
// Puts a saved copy back. Only what such a copy can hold is taken; says whether it was one.
export function restoreProgress(text) {
  try {
    const { gfs, v, items } = JSON.parse(text);
    const list = Object.entries(items);
    const fine = ([k, val]) => /^gfs-school-(g1-[\w/-]+|language)$/.test(k) && typeof val === 'string' && (k === 'gfs-school-language' ? /^(de|fr|es)$/.test(val) : (JSON.parse(val), true));
    if (gfs !== 'school-progress' || v !== 1 || !list.length || !list.every(fine)) return false;
    list.forEach(([k, val]) => localStorage.setItem(k, val));
    return true;
  } catch {
    return false;
  }
}

// Throws away what was left halfway.
export const forget = (lang, act) => save(runKey(lang, act), null);

// The part opened last, so that Continue leads back to it.
export const saveLast = (lang, act) => save(`gfs-school-g1-last-${lang}`, act);
export const readLast = (lang) => load(`gfs-school-g1-last-${lang}`);

// State that survives a reload until the assignment is finished.
export function useSaved(lang, act, start) {
  const key = runKey(lang, act);
  const [state, setState] = useState(() => load(key) || start());
  const now = useRef(state);
  const update = useCallback(
    (change) => {
      now.current = typeof change === 'function' ? change(now.current) : { ...now.current, ...change };
      save(key, now.current);
      // The place to go on from: the last part something was done in, not merely looked at.
      if (/^[a-z]+\//.test(act)) saveLast(lang, act.replace(/-(form|board)$/, ''));
      setState(now.current);
    },
    [key, lang, act],
  );
  // Forgets the saved state; with a value, the screen goes on from that one.
  const clear = useCallback(
    (value) => {
      save(key, null);
      if (!value) return;
      now.current = value;
      setState(value);
    },
    [key],
  );
  return [state, update, clear];
}
