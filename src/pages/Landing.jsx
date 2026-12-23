import { days, formatDate, sections } from '../data/index.js';
import { dayHref, sectionHref } from '../lib/router.js';
import Owl from '../components/Owl.jsx';

function preview(day) {
  const words = day.words.slice(0, 6).map((w) => w.en);
  return words.join(', ') + (day.words.length > 6 ? ' …' : '');
}

export default function Landing() {
  return (
    <main className="page landing">
      <section className="intro">
        <div className="intro__text">
          <h1>Twenty words a day in German, French and Spanish.</h1>
          <p>
            Each word comes with its English meaning, a drawing and a recording. Tap a word on a day's page to hear it.
          </p>
        </div>
        <figure className="mascot">
          <Owl size={168} />
          <figcaption>Finneas</figcaption>
        </figure>
      </section>

      <section className="contents" aria-labelledby="sections-heading">
        <h2 id="sections-heading" className="label">
          Sections
        </h2>
        <ol className="contents__list">
          {sections.map((section) => (
            <li key={section.id}>
              <a className="contents__row" href={sectionHref(section.id)}>
                <span className="contents__day">{section.title}</span>
                <span className="contents__words">{preview(section)}</span>
                <span className="contents__leader" aria-hidden="true" />
                <span className="contents__meta">{section.words.length} words</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="contents" aria-labelledby="days-heading">
        <h2 id="days-heading" className="label">
          Days
        </h2>
        <ol className="contents__list">
          {[...days].reverse().map((day) => (
            <li key={day.day}>
              <a className="contents__row" href={dayHref(day.day)}>
                <span className="contents__day">Day {day.day}</span>
                <span className="contents__words">{preview(day)}</span>
                <span className="contents__leader" aria-hidden="true" />
                <span className="contents__meta">
                  {day.words.length} words
                  {day.numbers?.length ? ` · ${day.numbers.length} numbers` : ''}
                </span>
                <time className="contents__date" dateTime={day.date}>
                  {formatDate(day.date, 'short')}
                </time>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
