import { getIllustration } from '../illustrations/index.jsx';
import TermList from './TermList.jsx';

function Art({ word, index }) {
  const badge = index !== undefined && <span className="card__index">{String(index + 1).padStart(2, '0')}</span>;
  const drawing = getIllustration(word.icon);
  if (!drawing) {
    // Words without a drawing yet get a clean letter tile instead.
    return (
      <div className="card__art tint-stone" aria-hidden="true">
        {badge}
        <span className="card__monogram">{word.en.trim().charAt(0).toUpperCase()}</span>
      </div>
    );
  }
  return (
    <div className={`card__art tint-${drawing.tint}`}>
      {badge}
      <svg className="art" viewBox="0 0 96 96" role="img" aria-label={word.en}>
        {drawing.art}
      </svg>
    </div>
  );
}

export default function WordCard({ word, index }) {
  return (
    <article className="card">
      <Art word={word} index={index} />
      <div className="card__body">
        <TermList entry={word} />
      </div>
    </article>
  );
}
