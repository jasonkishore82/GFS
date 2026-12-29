import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from './language.jsx';

// Finished lessons, kept on this device only and separately for each language, so a quiz
// taken in German doesn't count for Hindi: "gfs-lessons-de" holds
// { "d3-2": { date: "2026-12-22", score: 0.9, best: 1, days: ["2026-12-21"] } }. Results saved before languages were kept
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

// Results when storage is blocked: they last for this visit only.
const visit = {};

// Only whole results count, so a damaged entry can't break a page.
const whole = (r) => r && typeof r === 'object' && typeof r.date === 'string' && Number.isFinite(r.score);
function load(lang) {
  migrate();
  try {
    return JSON.parse(window.localStorage.getItem(keyFor(lang)) || '{}') || {};
  } catch {
    return {};
  }
}
function read(lang) {
  return Object.fromEntries(Object.entries(visit[lang] || load(lang)).filter(([, r]) => whole(r)));
}

export function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function saveLesson(id, score, lang) {
  const saved = read(lang);
  const was = saved[id];
  // A retake keeps the days it was done before, so it can't break a run of days, and the best score.
  const days = was ? [...new Set([...(was.days || []), was.date])].filter((d) => d !== localDate()).slice(-60) : [];
  const best = was ? Math.max(was.best ?? was.score, score) : score;
  const next = { ...saved, [id]: { date: localDate(), score, best, ...(days.length ? { days } : {}) } };
  try {
    window.localStorage.setItem(keyFor(lang), JSON.stringify(next));
    delete visit[lang];
  } catch {
    visit[lang] = next;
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
  const dates = new Set(Object.values(done).flatMap((d) => [d.date, ...(d.days || [])]));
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
