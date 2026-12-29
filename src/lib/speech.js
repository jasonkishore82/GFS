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

let currentAudio = null;

function stopAll() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.dispatchEvent(new Event('ended'));
    currentAudio = null;
  }
  if (browserSpeech) window.speechSynthesis.cancel();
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

function speakWithBrowser(text, langCode, { onStart, onEnd, slow }) {
  if (!browserSpeech) {
    onEnd && onEnd();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(spokenForm(text));
  utterance.lang = speechTag[langCode] || langCode;
  const voice = pickVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = slow ? 0.55 : 0.85; // a little slower than normal, for beginners
  utterance.onstart = () => onStart && onStart();
  utterance.onend = () => onEnd && onEnd();
  utterance.onerror = () => onEnd && onEnd();
  window.speechSynthesis.speak(utterance);
}

export function speak(text, langCode, callbacks = {}) {
  const { onStart, onEnd } = callbacks;
  stopAll();

  const src = callbacks.browser ? null : recordingFor(text, langCode);
  if (!src) {
    speakWithBrowser(text, langCode, callbacks);
    return;
  }

  const audio = new Audio(src);
  currentAudio = audio;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (currentAudio === audio) currentAudio = null;
    onEnd && onEnd();
  };
  audio.addEventListener('playing', () => onStart && onStart());
  audio.addEventListener('ended', finish);
  audio.addEventListener('error', () => {
    // The file could not be loaded: use the browser voice instead.
    if (finished || currentAudio !== audio) return;
    finished = true;
    currentAudio = null;
    speakWithBrowser(text, langCode, callbacks);
  });
  audio.play().catch(() => {
    if (finished || currentAudio !== audio) return;
    finished = true;
    currentAudio = null;
    speakWithBrowser(text, langCode, callbacks);
  });
}
