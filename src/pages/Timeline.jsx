import { useEffect } from 'react';
import { days, formatDate, sections, totalWords } from '../data/index.js';
import { cardsHref, dayHref, sectionHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import Owl from '../components/Owl.jsx';
import Doodle from '../components/Doodle.jsx';
import { ArrowRight, CheckIcon } from '../components/Icons.jsx';

export default function Timeline() {
  const { isLearned, learned } = useProgress();
  useEffect(() => {
    document.title = 'GFS · German, French, Spanish';
  }, []);

  const next = days.find((d) => !isLearned(d.day)) || days[days.length - 1];
  const done = Object.keys(learned).filter((n) => days.some((d) => String(d.day) === n)).length;

  return (
    <main className="wrap page">
      <section className="hello card">
        <div className="hello__text">
          <p className="eyebrow">Learning timeline</p>
          <h1>Twenty words a day in German, French and Spanish.</h1>
          <p className="muted">
            {days.length} days so far, {totalWords} words. You've marked {done} of {days.length} days as learned.
          </p>
          <a className="button" href={dayHref(next.day)}>
            {isLearned(next.day) ? `Review Day ${next.day}` : `Start Day ${next.day}`}
            <ArrowRight />
          </a>
        </div>
        <figure className="hello__owl">
          <Owl size={150} />
          <figcaption>Finneas</figcaption>
        </figure>
      </section>

      <section aria-labelledby="path-heading">
        <h2 id="path-heading" className="section-title">
          Days
        </h2>
        <ol className="path">
          {days.map((day, i) => {
            const learnedDay = isLearned(day.day);
            const current = day.day === next.day && !learnedDay;
            return (
              <li key={day.day} className={`path__step${i % 2 ? ' is-right' : ''}`}>
                <a
                  className={`path__node card${learnedDay ? ' is-done' : ''}${current ? ' is-current' : ''}`}
                  href={dayHref(day.day)}
                >
                  <span className="path__badge" aria-hidden="true">
                    {learnedDay ? <CheckIcon /> : day.day}
                  </span>
                  <span className="path__art" aria-hidden="true">
                    {day.words.slice(0, 3).map((w, k) => (
                      <Doodle key={w.icon || w.en} id={w.icon} size={40} index={k} />
                    ))}
                  </span>
                  <span className="path__text">
                    <strong>Day {day.day}</strong>
                    <span className="muted">
                      {formatDate(day.date, 'short')} · {day.words.length} words
                      {day.numbers?.length ? ` · ${day.numbers.length} numbers` : ''}
                    </span>
                  </span>
                  {current && <span className="tag">Up next</span>}
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="sections-heading">
        <div className="section-head">
          <h2 id="sections-heading" className="section-title">
            Word cards
          </h2>
          <a className="link" href={cardsHref}>
            See all
          </a>
        </div>
        <ul className="tiles tiles--row">
          {sections.slice(0, 4).map((s) => (
            <li key={s.id}>
              <a className="tile card" href={sectionHref(s.id)}>
                {s.cover ? <Doodle id={s.cover} size={64} /> : <span className="tile__numeral">1 2 3</span>}
                <strong>{s.title}</strong>
                <span className="muted">{s.count} words</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
