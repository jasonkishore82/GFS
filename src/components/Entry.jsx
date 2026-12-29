import Doodle from './Doodle.jsx';
import TermList from './TermList.jsx';
import { getIllustration } from '../illustrations/index.jsx';
import { isPerson } from '../ink/people.js';
import { isScene } from '../ink/scenes.jsx';

// One word: its number, its doodle, and the word in six languages.
export function WordEntry({ word, index }) {
  // People words (feel-angry, feel-tired...) are ink portraits with no flat drawing.
  const hasDrawing = Boolean(getIllustration(word.icon)) || isPerson(word.icon) || isScene(word.icon);
  return (
    <article className="entry">
      <div className="entry__art">
        <span className="entry__no">{String(index + 1).padStart(2, '0')}</span>
        {hasDrawing ? (
          <Doodle id={word.icon} label={word.en} index={index} />
        ) : (
          <span className="entry__letter" aria-hidden="true">
            {word.en.trim().charAt(0)}
          </span>
        )}
      </div>
      <TermList entry={word} />
    </article>
  );
}

export function NumberEntry({ number }) {
  return (
    <article className="entry">
      <div className="entry__art entry__art--number" role="img" aria-label={`${number.value}, Roman numeral ${number.roman}`}>
        <span className="numeral">{number.value}</span>
        <span className="roman">{number.roman}</span>
      </div>
      <TermList entry={number} />
    </article>
  );
}
