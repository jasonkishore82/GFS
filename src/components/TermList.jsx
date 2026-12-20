import { useState } from 'react';
import { LANGUAGES } from '../lib/languages.js';
import { speak, speechSupported } from '../lib/speech.js';
import { SpeakerIcon } from './Icons.jsx';

function TermRow({ lang, text }) {
  const [playing, setPlaying] = useState(false);
  const content = (
    <>
      <span className={`lang lang--${lang.code}`} title={lang.name}>
        {lang.short}
      </span>
      <span className="term__word" lang={lang.code}>
        {text}
      </span>
    </>
  );

  if (!speechSupported) {
    return <div className="term term--static">{content}</div>;
  }

  return (
    <button
      type="button"
      className={`term${playing ? ' is-playing' : ''}`}
      onClick={() =>
        speak(text, lang.code, {
          onStart: () => setPlaying(true),
          onEnd: () => setPlaying(false),
        })
      }
      aria-label={`Hear “${text}” in ${lang.name}`}
    >
      {content}
      <span className="term__audio">
        <SpeakerIcon active={playing} />
      </span>
    </button>
  );
}

export default function TermList({ entry }) {
  return (
    <ul className="terms">
      {LANGUAGES.map((lang) => (
        <li key={lang.code} className={lang.code === 'en' ? 'terms__en' : undefined}>
          <TermRow lang={lang} text={entry[lang.code]} />
        </li>
      ))}
    </ul>
  );
}
