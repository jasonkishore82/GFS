import { useEffect } from 'react';
import { getSection } from '../data/index.js';
import { cardsHref } from '../lib/router.js';
import LanguagePill from '../components/LanguagePill.jsx';
import WordCard from '../components/WordCard.jsx';
import { ArrowLeft } from '../components/Icons.jsx';

export default function Section({ id }) {
  const section = getSection(id);
  useEffect(() => {
    document.title = section ? `${section.title} · GFS` : 'Not found · GFS';
  }, [section]);

  if (!section) {
    return (
      <main className="wrap page">
        <h1>There's no section called “{id}”.</h1>
        <a className="link" href={cardsHref}>
          See all word cards
        </a>
      </main>
    );
  }

  const items = section.kind === 'numbers' ? section.numbers : section.words;
  return (
    <main className="wrap page">
      <a className="back" href={cardsHref}>
        <ArrowLeft /> Word cards
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>{section.title}</h1>
          <p className="muted">
            {section.blurb} {items.length} {section.kind === 'numbers' ? 'numbers' : 'words'}. Tap a card to hear it.
          </p>
        </div>
        <LanguagePill />
      </header>
      <ul className="cardgrid">
        {items.map((word, i) => (
          <li key={`${word.en}-${i}`}>
            <WordCard word={word} index={i} />
          </li>
        ))}
      </ul>
    </main>
  );
}
