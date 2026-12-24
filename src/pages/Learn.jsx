import { useEffect, useMemo, useState } from 'react';
import { units } from '../data/lessons.js';

const VIEW_KEY = 'gfs-learn-view';
function initialView() {
  try {
    return window.localStorage.getItem(VIEW_KEY) === 'topic' ? 'topic' : 'routine';
  } catch {
    return 'routine';
  }
}
import { dayHref, lessonHref, sectionHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import Owl from '../components/Owl.jsx';
import Doodle from '../components/Doodle.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import { CheckIcon, StarIcon, BookIcon } from '../components/Icons.jsx';

// The lesson path: each unit (a day or a topic) is a banner followed by its lessons as
// round buttons on one full S-curve, so every unit swings as far left as right.
const swing = (i, n) => (n < 3 ? 0 : Math.round(Math.sin((2 * Math.PI * i) / n) * 100) / 100);
const COLOURS = ['green', 'blue', 'purple', 'orange', 'coral', 'teal'];

export default function Learn() {
  const { isDone, done } = useProgress();
  useEffect(() => {
    document.title = 'GFS · German, French, Spanish, Hindi, Korean';
  }, []);

  const [view, setViewState] = useState(initialView);
  const setView = (v) => {
    setViewState(v);
    try {
      window.localStorage.setItem(VIEW_KEY, v);
    } catch {
      // Not saved; the choice holds for this visit.
    }
  };
  // By routine: the day-by-day units. By topic: the topic units.
  const shown = units.filter((u) => (view === 'routine' ? u.day : !u.day));
  const lessons = shown.flatMap((u) => u.lessons);
  const nextId = useMemo(() => (lessons.find((l) => !isDone(l.id)) || lessons[0])?.id, [lessons, isDone]);
  const finished = lessons.filter((l) => isDone(l.id)).length;

  return (
    <main className="wrap page learn">
      <div className="learn__top">
        <div>
          <h1>Learn</h1>
          <p className="muted">
            {finished} of {lessons.length} lessons finished
          </p>
        </div>
        <LanguagePill />
      </div>

      <div className="viewswitch" role="tablist" aria-label="Learn by">
        <button type="button" role="tab" aria-selected={view === 'routine'} onClick={() => setView('routine')}>
          <strong>By routine</strong>
          <span>Day by day</span>
        </button>
        <button type="button" role="tab" aria-selected={view === 'topic'} onClick={() => setView('topic')}>
          <strong>By topic</strong>
          <span>Topic by topic</span>
        </button>
      </div>

      {shown.map((unit, u) => {
        const colour = COLOURS[(view === 'topic' ? u + 2 : u) % COLOURS.length];
        const unitDone = unit.lessons.every((l) => isDone(l.id));
        const firstItem = unit.lessons[0].items.find((i) => i.icon);
        return (
          <section key={unit.id} className="unit" aria-labelledby={`${unit.id}-title`}>
            <header className={`unit__banner unit__banner--${colour}`}>
              <div>
                <p className="unit__kicker">{unit.day ? `Unit ${u + 1}` : `Topic ${u + 1}`}</p>
                <h2 id={`${unit.id}-title`}>{unit.title}</h2>
                <p className="unit__sub">
                  {unit.subtitle} · {unit.lessons.length} lessons
                </p>
              </div>
              <a className="unit__list" href={unit.day ? dayHref(unit.day) : sectionHref(unit.section)}>
                <BookIcon />
                <span>Word list</span>
              </a>
            </header>

            <ol className="trail">
              {unit.lessons.map((lesson, l) => {
                const state = isDone(lesson.id) ? 'done' : lesson.id === nextId ? 'next' : 'open';
                return (
                  <li key={lesson.id} className="trail__step" style={{ '--k': swing(l, unit.lessons.length) }}>
                    {state === 'next' && <span className="trail__start">Start</span>}
                    <a
                      href={lessonHref(lesson.id)}
                      className={`node node--${colour} is-${state}`}
                      aria-label={`${unit.title}, ${lesson.title}${state === 'done' ? ', finished' : ''}`}
                    >
                      {state === 'done' ? <CheckIcon /> : lesson.kind === 'numbers' ? <span className="node__num">123</span> : <StarIcon />}
                    </a>
                    <span className="trail__label">{lesson.title}</span>
                  </li>
                );
              })}
              {firstItem && (
                <li className="trail__art" aria-hidden="true">
                  <Doodle id={firstItem.icon} size={84} />
                </li>
              )}
            </ol>
            {unitDone && <p className="unit__done">Unit finished</p>}
          </section>
        );
      })}

      <aside className="owl-note">
        <Owl size={72} label="" />
        <p className="muted">New words are added to the sheet every day and show up here as new lessons.</p>
      </aside>
    </main>
  );
}
