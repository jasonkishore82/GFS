import { createContext, useCallback, useContext, useState } from 'react';

// The language picked in the language pill. Shared by every section and remembered on
// this device, so a choice made on one page carries over to the next.
export const TARGETS = [
  { code: 'de', name: 'Deutsch', english: 'German' },
  { code: 'fr', name: 'Français', english: 'French' },
  { code: 'es', name: 'Español', english: 'Spanish' },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi' },
  { code: 'ko', name: '한국어', english: 'Korean' },
];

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

export function useLanguage() {
  return useContext(LanguageContext);
}
