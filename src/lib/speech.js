import { LANGUAGES } from './languages.js';

// Pronunciation uses the browser's built-in voices (Web Speech API),
// so there is no audio file to host and nothing is sent to a server.

export const speechSupported =
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  'SpeechSynthesisUtterance' in window;

const speechTag = Object.fromEntries(LANGUAGES.map((l) => [l.code, l.speech]));

// Grammar notes such as "(f)" or "(m)" are for reading, not for saying aloud.
export function spokenForm(text) {
  return text.replace(/\s*\([^)]*\)/g, '').trim();
}

function pickVoice(tag) {
  const voices = window.speechSynthesis.getVoices();
  const base = tag.slice(0, 2);
  return (
    voices.find((v) => v.lang === tag && v.localService) ||
    voices.find((v) => v.lang === tag) ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(base))
  );
}

// Some browsers load their voice list lazily; asking once warms it up.
if (speechSupported) {
  window.speechSynthesis.getVoices();
}

export function speak(text, langCode, { onStart, onEnd } = {}) {
  if (!speechSupported) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(spokenForm(text));
  utterance.lang = speechTag[langCode] || langCode;
  const voice = pickVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.85; // a little slower than normal, for beginners
  utterance.onstart = () => onStart && onStart();
  utterance.onend = () => onEnd && onEnd();
  utterance.onerror = () => onEnd && onEnd();
  synth.speak(utterance);
}
