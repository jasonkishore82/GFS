// The six languages on every card, in the order they are shown.
export const LANGUAGES = [
  { code: 'en', short: 'EN', name: 'English', speech: 'en-GB' },
  { code: 'de', short: 'DE', name: 'German', speech: 'de-DE' },
  { code: 'fr', short: 'FR', name: 'French', speech: 'fr-FR' },
  { code: 'es', short: 'ES', name: 'Spanish', speech: 'es-ES' },
  { code: 'hi', short: 'HI', name: 'Hindi', speech: 'hi-IN', hidden: true },
  { code: 'ko', short: 'KO', name: 'Korean', speech: 'ko-KR', hidden: true },
];

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

// Hindi and Korean stay in the data and the sheet but are hidden on the site for now.
export const SHOWN_LANGUAGES = LANGUAGES.filter((l) => !l.hidden);
