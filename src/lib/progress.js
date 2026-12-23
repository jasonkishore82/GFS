import { useCallback, useEffect, useState } from 'react';

// Which days are marked as learned, kept on this device only.
// Stored as { "3": "2026-12-22", ... }: day number to the local date it was marked.
const KEY = 'gfs-learned';
const EVENT = 'gfs-progress';

function read() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function useProgress() {
  const [learned, setLearned] = useState(read);

  useEffect(() => {
    const sync = () => setLearned(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggle = useCallback((day) => {
    const next = { ...read() };
    if (next[day]) delete next[day];
    else next[day] = today();
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // Storage blocked: the change lasts for this visit only.
    }
    setLearned(next);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { learned, toggle, isLearned: (day) => Boolean(learned[day]), streak: streakOf(learned) };
}

// Days in a row, ending today or yesterday, on which at least one day was marked learned.
export function streakOf(learned) {
  const dates = new Set(Object.values(learned));
  if (!dates.size) return 0;
  const cursor = new Date();
  const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  if (!dates.has(fmt(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (dates.has(fmt(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}
