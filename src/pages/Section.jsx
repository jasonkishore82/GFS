import { useEffect, useState } from 'react';

// Topic pages show ten cards at a time; the button under them adds the next ten.
const PAGE = 10;
import { getSection } from '../data/index.js';
import { cardsHref } from '../lib/router.js';
import LanguagePill from '../components/LanguagePill.jsx';
import WordCard from '../components/WordCard.jsx';
import { ArrowLeft } from '../components/Icons.jsx';

export default function Section({ id }) {
  const section = getSection(id);
  const [shown, setShown] = useState(PAGE);
  useEffect(() => setShown(PAGE), [id]);
  useEffect(() => {
    document.title = section ? `${section.title} · GFS` : 'Not found · GFS';
  }, [section]);

  if (!section) {
    return (
      <main className="wrap page">
        <h1>There's no section called “{id}”.</h1>
        <a className="link" href={cardsHref}>
          See all topics
        </a>
      </main>
    );
  }

  const items = section.kind === 'numbers' ? section.numbers : section.words;
  return (
    <main className="wrap page">
      <a className="back" href={cardsHref}>
        <ArrowLeft /> Words
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>{section.title}</h1>
          <p className="muted">
            {items.length} {section.kind === 'numbers' ? 'numbers' : 'words'}. Tap a card to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>
      <ul className="cardgrid">
        {items.slice(0, shown).map((word, i) => (
          <li key={`${word.en}-${i}`}>
            <WordCard word={word} index={i} />
          </li>
        ))}
      </ul>

      {items.length > PAGE && (
        <div className="more">
          <span className="more__count" aria-live="polite">
            {Math.min(shown, items.length)}/{items.length}
          </span>
          {shown < items.length ? (
            <button type="button" className="btn btn--ghost" onClick={() => setShown((n) => n + PAGE)}>
              Next {Math.min(PAGE, items.length - shown)}
            </button>
          ) : (
            <span className="muted">All {items.length} shown</span>
          )}
        </div>
      )}
    </main>
  );
}
