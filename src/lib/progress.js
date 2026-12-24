import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from './language.jsx';

// Finished lessons, kept on this device only and separately for each language, so a quiz
// taken in German doesn't count for Hindi: "gfs-lessons-de" holds
// { "d3-2": { date: "2026-12-22", score: 0.9 } }. Results saved before languages were kept
// apart (under "gfs-lessons") were all taken in German, so they move to German once.
const OLD_KEY = 'gfs-lessons';
const keyFor = (lang) => `gfs-lessons-${lang}`;
const EVENT = 'gfs-progress';

function migrate() {
  try {
    const old = window.localStorage.getItem(OLD_KEY);
    if (old === null) return;
    if (window.localStorage.getItem(keyFor('de')) === null) window.localStorage.setItem(keyFor('de'), old);
    window.localStorage.removeItem(OLD_KEY);
  } catch {
    // Storage blocked: nothing saved to move.
  }
}

function read(lang) {
  migrate();
  try {
    return JSON.parse(window.localStorage.getItem(keyFor(lang)) || '{}') || {};
  } catch {
    return {};
  }
}

export function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function saveLesson(id, score, lang) {
  const next = { ...read(lang), [id]: { date: localDate(), score } };
  try {
    window.localStorage.setItem(keyFor(lang), JSON.stringify(next));
  } catch {
    // Storage blocked: the result lasts for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useProgress() {
  const { language } = useLanguage();
  const [done, setDone] = useState(() => read(language));
  useEffect(() => {
    const sync = () => setDone(read(language));
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [language]);
  const isDone = useCallback((id) => Boolean(done[id]), [done]);
  return { done, isDone, streak: streakOf(done) };
}

// Days in a row, ending today or yesterday, with at least one finished lesson.
export function streakOf(done) {
  const dates = new Set(Object.values(done).map((d) => d.date));
  if (!dates.size) return 0;
  const cursor = new Date();
  if (!dates.has(localDate(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (dates.has(localDate(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}
