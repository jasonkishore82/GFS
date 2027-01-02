// Plays Grade 1's recordings through one audio element. Phones only let a page play sound
// after a tap; once this element has played, it may play the next letter of a name as well.
import { recordingFor, speak } from '../../lib/speech.js';

let element = null;
let turn = 0;
let stopped = null; // tells the button of the word that is playing that it was cut off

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

// Asked for by a second tap: the next thing said is slower.
let slowly = false;
export const slowNext = () => {
  slowly = true;
};

function play(src, onEnd, onFail, slow) {
  if (!element) element = new Audio();
  // Each word ends once, whichever of these comes first.
  let over = false;
  const once = (f) => () => {
    if (over) return;
    over = true;
    f();
  };
  element.onended = once(onEnd);
  element.onerror = once(onFail);
  element.src = src;
  element.playbackRate = slow ? 0.7 : 1;
  element.play().catch((e) => {
    // Not allowed to play before the first tap: go on. A file that didn't load comes through
    // onerror as well, and an interrupted one belongs to the next word.
    if (e.name === 'NotAllowedError') once(onEnd)();
    else if (e.name !== 'AbortError') once(onFail)();
  });
}

export function hush() {
  turn += 1;
  const tell = stopped;
  stopped = null;
  tell?.(-1);
  if (element) {
    element.onended = null;
    element.onerror = null;
    element.pause();
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// A line marked for the man's voice is recorded only in it; numbers are recorded in both.
const fileFor = (text, lang, man) => {
  const his = recordingFor(text, `${lang}-man`);
  return man ? his || recordingFor(text, lang) : recordingFor(text, lang) || his;
};

// Says each text in turn. A text can also be { text, man: true }. onStep(i) runs as text i starts, onStep(-1) at the end.
export function sayAll(texts, lang, { onStep, gap = 260, slow = slowly } = {}) {
  slowly = false;
  hush();
  const mine = turn;
  stopped = onStep || null;
  const step = (i) => {
    if (mine !== turn) return;
    if (i >= texts.length) {
      stopped = null;
      onStep?.(-1);
      return;
    }
    onStep?.(i);
    const next = () => {
      if (mine === turn) window.setTimeout(() => step(i + 1), i + 1 < texts.length ? gap : 0);
    };
    const { text, man } = typeof texts[i] === 'string' ? { text: texts[i] } : texts[i];
    const src = fileFor(text, lang, man);
    if (src) play(src, next, () => mine === turn && speak(text, lang, { onEnd: next, browser: true, slow }), slow);
    else speak(text, lang, { onEnd: next, slow });
  };
  step(0);
}

export const say = (text, lang, options) => sayAll([text], lang, options);
