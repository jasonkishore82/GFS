import { useEffect, useState } from 'react';
import { days, getDay, formatDate } from '../data/index.js';
import { dayHref, homeHref } from '../lib/router.js';
import WordCard from '../components/WordCard.jsx';
import NumberCard from '../components/NumberCard.jsx';
import { ArrowLeft, ArrowRight } from '../components/Icons.jsx';

export default function Day({ number }) {
  const day = getDay(number);
  const [tab, setTab] = useState('words');

  useEffect(() => {
    setTab('words');
    document.title = day ? `Day ${day.day} · GFS` : 'Lesson not found · GFS';
    return () => {
      document.title = 'GFS · German, French, Spanish';
    };
  }, [number, day]);

  if (!day) {
    return (
      <main className="container empty">
        <h1>There is no Day {number} yet.</h1>
        <p>New lessons are added each day.</p>
        <a className="button button--primary" href={homeHref}>
          Back to all lessons
        </a>
      </main>
    );
  }

  const index = days.indexOf(day);
  const prev = days[index - 1];
  const next = days[index + 1];
  const hasNumbers = Boolean(day.numbers?.length);

  return (
    <main className="day">
      <div className="container">
        <a className="back-link" href={homeHref}>
          <ArrowLeft /> All lessons
        </a>

        <header className="day__head">
          <div>
            <p className="eyebrow">{formatDate(day.date)}</p>
            <h1>Day {day.day}</h1>
          </div>
          {hasNumbers && (
            <div className="tabs" role="tablist" aria-label="Lesson sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'words'}
                className={tab === 'words' ? 'is-active' : undefined}
                onClick={() => setTab('words')}
              >
                Words <span className="tabs__count">{day.words.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'numbers'}
                className={tab === 'numbers' ? 'is-active' : undefined}
                onClick={() => setTab('numbers')}
              >
                Numbers <span className="tabs__count">{day.numbers.length}</span>
              </button>
            </div>
          )}
        </header>

        {tab === 'words' || !hasNumbers ? (
          <ul className="card-grid" aria-label={`Day ${day.day} words`}>
            {day.words.map((word, i) => (
              <li key={`${word.en}-${i}`}>
                <WordCard word={word} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="card-grid" aria-label={`Day ${day.day} numbers`}>
            {day.numbers.map((n) => (
              <li key={n.value}>
                <NumberCard number={n} />
              </li>
            ))}
          </ul>
        )}

        <nav className="pager" aria-label="Other lessons">
          {prev ? (
            <a className="pager__link" href={dayHref(prev.day)}>
              <ArrowLeft />
              <span>
                <small>Previous</small>Day {prev.day}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="pager__link pager__link--next" href={dayHref(next.day)}>
              <span>
                <small>Next</small>Day {next.day}
              </span>
              <ArrowRight />
            </a>
          ) : (
            <span className="pager__note">This is the newest lesson.</span>
          )}
        </nav>
      </div>
    </main>
  );
}
