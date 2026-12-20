import { useEffect, useState } from 'react';
import { days, getDay, formatDate } from '../data/index.js';
import { dayHref, homeHref } from '../lib/router.js';
import { WordEntry, NumberEntry } from '../components/Entry.jsx';

export default function Day({ number }) {
  const day = getDay(number);
  const [tab, setTab] = useState('words');

  useEffect(() => {
    setTab('words');
    document.title = day ? `Day ${day.day} · GFS` : 'Not found · GFS';
    return () => {
      document.title = 'GFS · German, French, Spanish';
    };
  }, [number, day]);

  if (!day) {
    return (
      <main className="page missing">
        <h1>There is no Day {number} yet.</h1>
        <p>
          <a href={homeHref}>See all days</a>
        </p>
      </main>
    );
  }

  const index = days.indexOf(day);
  const prev = days[index - 1];
  const next = days[index + 1];
  const hasNumbers = Boolean(day.numbers?.length);
  const showNumbers = hasNumbers && tab === 'numbers';

  return (
    <main className="page day">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={homeHref}>All days</a>
      </nav>

      <header className="day__head">
        <h1>Day {day.day}</h1>
        <p className="day__meta">
          <time dateTime={day.date}>{formatDate(day.date)}</time>
        </p>
      </header>

      <div className="day__bar">
        {hasNumbers ? (
          <div className="tabs" role="tablist" aria-label="Sections">
            <button
              type="button"
              role="tab"
              aria-selected={!showNumbers}
              className={!showNumbers ? 'is-active' : undefined}
              onClick={() => setTab('words')}
            >
              Words <span>{day.words.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showNumbers}
              className={showNumbers ? 'is-active' : undefined}
              onClick={() => setTab('numbers')}
            >
              Numbers <span>{day.numbers.length}</span>
            </button>
          </div>
        ) : (
          <p className="label">{day.words.length} words</p>
        )}
        <p className="day__hint">Tap a word to hear it.</p>
      </div>

      <ol className="entries" aria-label={showNumbers ? 'Numbers' : 'Words'}>
        {showNumbers
          ? day.numbers.map((n) => (
              <li key={n.value}>
                <NumberEntry number={n} />
              </li>
            ))
          : day.words.map((word, i) => (
              <li key={`${word.en}-${i}`}>
                <WordEntry word={word} index={i} />
              </li>
            ))}
      </ol>

      <nav className="pager" aria-label="Other days">
        {prev ? (
          <a href={dayHref(prev.day)}>← Day {prev.day}</a>
        ) : (
          <span />
        )}
        {next ? <a href={dayHref(next.day)}>Day {next.day} →</a> : <span className="pager__end">Latest day</span>}
      </nav>
    </main>
  );
}
