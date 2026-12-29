import { useState } from 'react';
import { SHOWN_LANGUAGES as LANGUAGES } from '../lib/languages.js';
import { speak, speechSupported } from '../lib/speech.js';
import { SpeakerIcon } from './Icons.jsx';

function TermRow({ lang, text }) {
  const [playing, setPlaying] = useState(false);
  const content = (
    <>
      <abbr className="term__lang" title={lang.name}>
        {lang.short}
      </abbr>
      <span className="term__word" lang={lang.code}>
        {text}
      </span>
    </>
  );

  if (!speechSupported) {
    return <div className="term">{content}</div>;
  }

  return (
    <button
      type="button"
      className={`term term--button${playing ? ' is-playing' : ''}`}
      onClick={() =>
        speak(text, lang.code, {
          onStart: () => setPlaying(true),
          onEnd: () => setPlaying(false),
        })
      }
      aria-label={`Play “${text}” in ${lang.name}`}
    >
      {content}
      <span className="term__play">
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
