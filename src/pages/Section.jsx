import { getSection } from '../data/index.js';
import { homeHref } from '../lib/router.js';
import { WordEntry } from '../components/Entry.jsx';

// A themed set of words, such as Animals, laid out like a day's word list.
export default function Section({ id }) {
  const section = getSection(id);
  if (!section) {
    return (
      <main className="page day">
        <p className="missing">
          This section isn't here. <a href={homeHref}>Back to all days</a>
        </p>
      </main>
    );
  }
  return (
    <main className="page day section">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href={homeHref}>← Home</a>
      </nav>
      <header className="day__head">
        <h1>{section.title}</h1>
        <p className="day__date">{section.words.length} words</p>
      </header>
      <div className="day__bar">
        <p className="day__hint">Tap a word to hear it.</p>
      </div>
      <ol className="entries" aria-label={section.title}>
        {section.words.map((word, i) => (
          <li key={word.en}>
            <WordEntry word={word} index={i} />
          </li>
        ))}
      </ol>
    </main>
  );
}
