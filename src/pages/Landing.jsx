import { days, formatDate } from '../data/index.js';
import { dayHref } from '../lib/router.js';
import WordCard from '../components/WordCard.jsx';
import { ArrowRight } from '../components/Icons.jsx';

function preview(day) {
  const words = day.words.slice(0, 4).map((w) => w.en);
  return `${words.join(', ')}${day.words.length > 4 ? ' …' : ''}`;
}

function counts(day) {
  const parts = [`${day.words.length} words`];
  if (day.numbers?.length) parts.push(`${day.numbers.length} numbers`);
  return parts.join(' · ');
}

export default function Landing() {
  const first = days[0];
  const latest = days[days.length - 1];
  const sample = first?.words.find((w) => w.icon === 'hello') || first?.words[0];

  return (
    <main>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">For complete beginners</p>
            <h1>
              Learn German, French and Spanish, <em>one word at a time.</em>
            </h1>
            <p className="lede">
              Each day brings a short set of everyday words. Every card shows a picture, the English word, and the
              same word in German, French and Spanish. Tap any word to hear it.
            </p>
            {first && (
              <div className="hero__actions">
                <a className="button button--primary" href={dayHref(latest.day)}>
                  {days.length > 1 ? `Open Day ${latest.day}` : 'Start Day 1'}
                  <ArrowRight />
                </a>
                <a className="button button--quiet" href="#lessons" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('lessons')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  See all lessons
                </a>
              </div>
            )}
          </div>
          {sample && (
            <div className="hero__sample" aria-label="Example word card">
              <WordCard word={sample} />
              <p className="hero__caption">Tap a row to hear it spoken.</p>
            </div>
          )}
        </div>
      </section>

      <section className="steps">
        <div className="container">
          <ol className="steps__list">
            <li>
              <span className="steps__num">1</span>
              <div>
                <h3>Look</h3>
                <p>A simple drawing ties each word to its meaning, so you are not memorising a list.</p>
              </div>
            </li>
            <li>
              <span className="steps__num">2</span>
              <div>
                <h3>Compare</h3>
                <p>See one idea in four languages side by side and notice what they share.</p>
              </div>
            </li>
            <li>
              <span className="steps__num">3</span>
              <div>
                <h3>Listen</h3>
                <p>Hear each word at a slower pace, then say it back out loud.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="lessons" id="lessons">
        <div className="container">
          <div className="section-head">
            <h2>Lessons</h2>
            <p>
              {days.length} {days.length === 1 ? 'day' : 'days'} so far. A new set is added each day.
            </p>
          </div>
          <ul className="day-grid">
            {[...days].reverse().map((day) => (
              <li key={day.day}>
                <a className="day-tile" href={dayHref(day.day)}>
                  <span className="day-tile__top">
                    <span className="day-tile__label">Day {day.day}</span>
                    <span className="day-tile__date">{formatDate(day.date, 'short')}</span>
                  </span>
                  <span className="day-tile__preview">{preview(day)}</span>
                  <span className="day-tile__meta">
                    {counts(day)}
                    <ArrowRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
