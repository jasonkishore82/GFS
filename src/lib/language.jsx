import { createContext, useCallback, useContext, useState } from 'react';

// The language picked in the language pill. Shared by every section and remembered on
// this device, so a choice made on one page carries over to the next.
// Hindi and Korean stay in the data, the recordings and the sheet, but are hidden from the
// site for now: set shown to true to bring one back.
export const ALL_TARGETS = [
  { code: 'de', name: 'Deutsch', english: 'German', shown: true },
  { code: 'fr', name: 'Français', english: 'French', shown: true },
  { code: 'es', name: 'Español', english: 'Spanish', shown: true },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi', shown: false },
  { code: 'ko', name: '한국어', english: 'Korean', shown: false },
];
export const TARGETS = ALL_TARGETS.filter((t) => t.shown);

const KEY = 'gfs-language';
const LanguageContext = createContext(null);

function initial() {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (TARGETS.some((t) => t.code === saved)) return saved;
  } catch {
    // Storage can be blocked; German is the default.
  }
  return 'de';
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(initial);
  const setLanguage = useCallback((code) => {
    setLanguageState(code);
    try {
      window.localStorage.setItem(KEY, code);
    } catch {
      // Not saved, but the choice still holds for this visit.
    }
  }, []);
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

// GFS School keeps its own language, one school for each: the Learning Lab's switch leaves it alone.
const SCHOOL_KEY = 'gfs-school-language';
export function saveSchoolLanguage(code) {
  try {
    window.localStorage.setItem(SCHOOL_KEY, code);
  } catch {
    // Not saved: old addresses then open the choice of language.
  }
}
// The school opened last. Before the schools were separate, the language switch decided.
export function lastSchoolLanguage() {
  try {
    const saved = window.localStorage.getItem(SCHOOL_KEY) || window.localStorage.getItem(KEY);
    return TARGETS.some((t) => t.code === saved) ? saved : null;
  } catch {
    return null;
  }
}

export function useLanguage() {
  return useContext(LanguageContext);
}
