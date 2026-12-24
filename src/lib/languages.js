// The five languages on every card, in the order they are shown.
export const LANGUAGES = [
  { code: 'en', short: 'EN', name: 'English', speech: 'en-GB' },
  { code: 'de', short: 'DE', name: 'German', speech: 'de-DE' },
  { code: 'fr', short: 'FR', name: 'French', speech: 'fr-FR' },
  { code: 'es', short: 'ES', name: 'Spanish', speech: 'es-ES' },
  { code: 'hi', short: 'HI', name: 'Hindi', speech: 'hi-IN' },
];

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);
