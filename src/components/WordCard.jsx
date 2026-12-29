import { useState } from 'react';
import Doodle from './Doodle.jsx';
import { SpeakerIcon } from './Icons.jsx';
import { speak } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';

// One word in a section: its picture, the word in the language chosen in the pill, and the
// English underneath. Tapping the card plays the word.
export default function WordCard({ word, index = 0 }) {
  const { language } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const target = TARGETS.find((t) => t.code === language);
  const text = word[language];
  return (
    <button
      type="button"
      className={`wordcard${playing ? ' is-playing' : ''}`}
      onClick={() => speak(text, language, { onStart: () => setPlaying(true), onEnd: () => setPlaying(false) })}
      aria-label={`${text}, ${word.en}. Play in ${target.english}`}
    >
      <span className="wordcard__art">
        {word.value !== undefined ? (
          <span className="wordcard__numeral">{word.value}</span>
        ) : (
          <Doodle id={word.icon} index={index} size={112} />
        )}
      </span>
      <span className="wordcard__word" lang={language}>
        {text}
      </span>
      <span className="wordcard__en">{word.en}</span>
      <span className="wordcard__play" aria-hidden="true">
        <SpeakerIcon active={playing} />
      </span>
    </button>
  );
}
