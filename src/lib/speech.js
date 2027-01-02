import { LANGUAGES } from './languages.js';

// Pronunciation comes from recordings made with Edge TTS (scripts/record_audio.py).
// The manifest only exists after that script has run, so it is loaded through a glob:
// when it is missing, every word falls back to the browser's own voice.
const manifestModules = import.meta.glob('../data/audio-manifest.json', { eager: true, import: 'default' });
const manifest = Object.values(manifestModules)[0] || {};

const browserSpeech =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

export const speechSupported = browserSpeech || Object.keys(manifest).length > 0;

const speechTag = Object.fromEntries(LANGUAGES.map((l) => [l.code, l.speech]));

// Grammar notes such as "(f)" or "(m)" are for reading, not for saying aloud.
export function spokenForm(text) {
  return text.replace(/\s*\([^)]*\)/g, '').trim();
}

export function recordingFor(text, langCode) {
  const file = manifest[langCode]?.[spokenForm(text)];
  return file ? `${import.meta.env.BASE_URL}${file}` : null;
}

// One audio element plays everything: iPhones let an element that has played inside a tap play
// again by itself, which the second word of a pair needs.
let element = null;
let current = null; // { onStart, onEnd } of the word being said

// Ends the word being said. Its button goes quiet (onEnd), unless a new word is about to start
// the next step itself: a stopped word must not go on to the word after it.
export function stopSpeech() {
  const was = current;
  current = null;
  if (element) element.pause();
  if (browserSpeech) window.speechSynthesis.cancel();
  was?.onEnd?.(true);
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
if (browserSpeech) {
  window.speechSynthesis.getVoices();
}

function finish(mine) {
  if (current !== mine) return;
  current = null;
  mine.onEnd?.(false);
}

function speakWithBrowser(text, langCode, mine) {
  if (!browserSpeech) {
    finish(mine);
    return;
  }
  const utterance = new SpeechSynthesisUtterance(spokenForm(text));
  utterance.lang = speechTag[langCode] || langCode;
  const voice = pickVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = mine.slow ? 0.55 : 0.85; // a little slower than normal, for beginners
  utterance.onstart = () => current === mine && mine.onStart?.();
  utterance.onend = () => finish(mine);
  utterance.onerror = () => finish(mine);
  window.speechSynthesis.speak(utterance);
}

// Says one word. onStart runs as it is heard; onEnd(stopped) once it is over, with stopped true
// when another word or another page cut it short. browser skips the recording, slow is for the
// browser's own voice.
export function speak(text, langCode, { onStart, onEnd, browser, slow } = {}) {
  stopSpeech();
  const mine = { onStart, onEnd, slow };
  current = mine;

  const src = browser ? null : recordingFor(text, langCode);
  if (!src) {
    speakWithBrowser(text, langCode, mine);
    return;
  }

  if (!element) element = new Audio();
  let fellBack = false;
  const fallBack = () => {
    // The file could not be loaded or played: use the browser voice instead.
    if (fellBack || current !== mine) return;
    fellBack = true;
    speakWithBrowser(text, langCode, mine);
  };
  element.onplaying = () => current === mine && mine.onStart?.();
  element.onended = () => finish(mine);
  element.onerror = fallBack;
  element.src = src;
  element.play().catch(fallBack);
}
