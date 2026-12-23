import { useEffect, useState } from 'react';
import { days, getDay, formatDate } from '../data/index.js';
import { dayHref, homeHref, lessonHref, wordsHref } from '../lib/router.js';
import { units } from '../data/lessons.js';
import { WordEntry, NumberEntry } from '../components/Entry.jsx';
import { ArrowLeft, ArrowRight } from '../components/Icons.jsx';

export default function Day({ number }) {
  const day = getDay(number);
  const [tab, setTab] = useState('words');

  useEffect(() => {
    setTab('words');
    document.title = day ? `Day ${day.day} · GFS` : 'Not found · GFS';
  }, [number, day]);

  if (!day) {
    return (
      <main className="wrap page">
        <h1>There is no Day {number} yet.</h1>
        <a className="link" href={homeHref}>
          See all days
        </a>
      </main>
    );
  }

  const index = days.indexOf(day);
  const prev = days[index - 1];
  const next = days[index + 1];
  const hasNumbers = Boolean(day.numbers?.length);
  const showNumbers = hasNumbers && tab === 'numbers';
  const unit = units.find((u) => u.day === day.day);

  return (
    <main className="wrap page">
      <a className="back" href={wordsHref}>
        <ArrowLeft /> Words
      </a>

      <header className="page-head page-head--bar">
        <div>
          <h1>Day {day.day}</h1>
          <p className="muted">{formatDate(day.date)}</p>
        </div>
        {unit && (
          <a className="btn btn--go" href={lessonHref(unit.lessons[0].id)}>
            Practise this day
          </a>
        )}
      </header>

      <div className="toolbar">
        {hasNumbers && (
          <div className="segmented" role="tablist" aria-label="Show">
            <button type="button" role="tab" aria-selected={!showNumbers} onClick={() => setTab('words')}>
              Words <span>{day.words.length}</span>
            </button>
            <button type="button" role="tab" aria-selected={showNumbers} onClick={() => setTab('numbers')}>
              Numbers <span>{day.numbers.length}</span>
            </button>
          </div>
        )}
        <p className="muted">Tap a word to hear it.</p>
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
          <a className="btn btn--ghost" href={dayHref(prev.day)}>
            <ArrowLeft /> Day {prev.day}
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="btn btn--ghost" href={dayHref(next.day)}>
            Day {next.day} <ArrowRight />
          </a>
        ) : (
          <span className="muted">This is the latest day.</span>
        )}
      </nav>
    </main>
  );
}
