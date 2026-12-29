// Plays Grade 1's recordings through one audio element. Phones only let a page play sound
// after a tap; once this element has played, it may play the next letter of a name as well.
import { recordingFor, speak } from '../../lib/speech.js';

let element = null;
let turn = 0;

// iPhones let an audio element play by itself only after it has played inside a tap. The first
// tap anywhere on the site plays a moment of silence, so the first word of a lesson is heard.
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function unlock() {
  window.removeEventListener('click', unlock, true);
  if (element) return;
  element = new Audio(SILENCE);
  element.play().catch(() => {});
}
if (typeof window !== 'undefined') window.addEventListener('click', unlock, true);

function play(src, onEnd) {
  if (!element) element = new Audio();
  element.onended = onEnd;
  element.onerror = onEnd;
  element.src = src;
  element.play().catch((e) => {
    // Interrupted by the next word, or not allowed to play before the first tap.
    if (e.name !== 'AbortError') onEnd();
  });
}

export function hush() {
  turn += 1;
  if (element) {
    element.onended = null;
    element.onerror = null;
    element.pause();
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// Says each text in turn. onStep(i) runs as text i starts, onStep(-1) at the end.
export function sayAll(texts, lang, { onStep, gap = 260 } = {}) {
  hush();
  const mine = turn;
  const step = (i) => {
    if (mine !== turn) return;
    if (i >= texts.length) {
      onStep?.(-1);
      return;
    }
    onStep?.(i);
    const next = () => {
      if (mine === turn) window.setTimeout(() => step(i + 1), i + 1 < texts.length ? gap : 0);
    };
    const src = recordingFor(texts[i], lang);
    if (src) play(src, next);
    else speak(texts[i], lang, { onEnd: next });
  };
  step(0);
}

export const say = (text, lang, options) => sayAll([text], lang, options);
