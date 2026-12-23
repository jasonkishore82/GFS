import { useCallback, useEffect, useState } from 'react';

// Finished lessons, kept on this device only: { "d3-2": { date: "2026-12-22", score: 0.9 } }.
const KEY = 'gfs-lessons';
const EVENT = 'gfs-progress';

function read() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function saveLesson(id, score) {
  const next = { ...read(), [id]: { date: localDate(), score } };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: the result lasts for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useProgress() {
  const [done, setDone] = useState(read);
  useEffect(() => {
    const sync = () => setDone(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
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
