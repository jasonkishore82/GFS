import { useEffect } from 'react';
import { days, totalWords } from '../data/index.js';
import { dayHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import Owl from '../components/Owl.jsx';
import { CheckIcon } from '../components/Icons.jsx';

export default function Progress() {
  const { isLearned, streak } = useProgress();
  useEffect(() => {
    document.title = 'Progress · GFS';
  }, []);

  const learnedDays = days.filter((d) => isLearned(d.day));
  const words = learnedDays.reduce((n, d) => n + d.words.length, 0);
  const numbers = learnedDays.reduce((n, d) => n + (d.numbers?.length || 0), 0);
  const share = totalWords ? Math.round((words / totalWords) * 100) : 0;

  return (
    <main className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Progress</p>
        <h1>What you've learned so far.</h1>
        <p className="muted">Saved on this device only. Mark a day as learned on its page.</p>
      </header>

      <section className="stats">
        <div className="stat card">
          <span className="stat__value">{learnedDays.length}</span>
          <span className="muted">of {days.length} days learned</span>
        </div>
        <div className="stat card">
          <span className="stat__value">{words}</span>
          <span className="muted">of {totalWords} words</span>
          <span className="meter" aria-hidden="true">
            <span style={{ width: `${share}%` }} />
          </span>
        </div>
        <div className="stat card">
          <span className="stat__value">{numbers}</span>
          <span className="muted">numbers</span>
        </div>
        <div className="stat card stat--owl">
          <Owl size={64} label="" />
          <span>
            <span className="stat__value">{streak}</span>
            <span className="muted"> {streak === 1 ? 'day' : 'days'} in a row</span>
          </span>
        </div>
      </section>

      <h2 className="section-title">Days</h2>
      <ul className="daygrid">
        {days.map((d) => (
          <li key={d.day}>
            <a className={`daychip${isLearned(d.day) ? ' is-done' : ''}`} href={dayHref(d.day)}>
              {isLearned(d.day) ? <CheckIcon /> : null}
              Day {d.day}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
