import { useEffect, useState } from 'react';
import { getSection } from '../data/index.js';
import { cardsHref, grammarTopicHref } from '../lib/router.js';
import { getGrammarTopic } from '../data/index.js';
import LanguagePill from '../components/LanguagePill.jsx';
import WordCard from '../components/WordCard.jsx';
import Antonyms from './Antonyms.jsx';
import { plateOfTopic } from '../lib/plates.js';

// Topic pages show ten cards per page; Previous and Next swap the page in place.
const PAGE = 10;

export default function Section({ id }) {
  const section = getSection(id);
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [id]);
  const goTo = (n) => {
    setPage(n);
    window.scrollTo({ top: 0 });
  };
  useEffect(() => {
    document.title = section ? `${section.title} · GFS` : 'Not found · GFS';
  }, [section]);

  if (section?.kind === 'antonyms') return <Antonyms section={section} />;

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
  const start = page * PAGE;
  const end = Math.min(start + PAGE, items.length);
  const lastPage = Math.ceil(items.length / PAGE) - 1;
  return (
    <main className="wrap page">
      <a className="back" href={cardsHref}>
        Back to Words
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
      {section.grammar && getGrammarTopic(section.grammar) && (
        <p className="gnote">
          See how these verbs change for I, you, he and she in{' '}
          <a className="link" href={grammarTopicHref(section.grammar)}>
            Grammar: {getGrammarTopic(section.grammar).title}
          </a>
          .
        </p>
      )}
      <ul className="cardgrid" data-plate={plateOfTopic(section.id)}>
        {items.slice(start, end).map((word, i) => (
          <li key={`${word.en}-${start + i}`}>
            <WordCard word={word} index={start + i} />
          </li>
        ))}
      </ul>

      {items.length > PAGE && (
        <nav className="more" aria-label="Pages">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
          >
            Previous
          </button>
          <span className="more__count" aria-live="polite">
            {start + 1} to {end} of {items.length}
          </span>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => goTo(page + 1)}
            disabled={page >= lastPage}
          >
            Next {page < lastPage ? Math.min(PAGE, items.length - end) : ''}
          </button>
        </nav>
      )}
    </main>
  );
}
