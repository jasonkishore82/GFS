import { useEffect, useMemo, useState } from 'react';
import { units } from '../data/lessons.js';
import { assessmentHref, dayHref, lessonHref, sectionHref } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import { useLanguage } from '../lib/language.jsx';
import { plateOfUnit } from '../lib/plates.js';
import Owl from '../components/Owl.jsx';
import Doodle from '../components/Doodle.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import Tabs from '../components/Tabs.jsx';
import { CheckIcon, MinusIcon, PlusIcon } from '../components/Icons.jsx';

const VIEW_KEY = 'gfs-learn-view';
function initialView() {
  try {
    return window.localStorage.getItem(VIEW_KEY) === 'topic' ? 'topic' : 'routine';
  } catch {
    return 'routine';
  }
}

const wordsOf = (lesson, lang) => lesson.items.map((i) => i[lang]).join(', ');
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// The next lesson, with its pictures and words, at the top of the page.
function NextLesson({ unit, lesson, started }) {
  const { language } = useLanguage();
  const pictures = lesson.items.filter((i) => i.icon).slice(0, 5);
  return (
    <section className="next" data-plate={plateOfUnit(unit)} aria-labelledby="next-title">
      <div className="next__pics" aria-hidden="true">
        {pictures.length ? (
          pictures.map((item, i) => <Doodle key={item.icon + i} id={item.icon} index={i} size={64} />)
        ) : (
          <span className="next__numbers">{lesson.items.map((i) => i.value).join(' ')}</span>
        )}
      </div>
      <div className="next__text">
        <h2 id="next-title">
          {unit.title}, {lower(lesson.title)}
        </h2>
        <p lang={language}>{wordsOf(lesson, language)}</p>
      </div>
      <a className="btn next__go" href={lessonHref(lesson.id)}>
        {started ? 'Next lesson' : 'Start learning'}
      </a>
    </section>
  );
}

// One lesson on the path. Lessons sit left and right in turn, joined by a line.
function Step({ lesson, unit, state, side, last }) {
  const { language } = useLanguage();
  const picture = lesson.items.find((i) => i.icon);
  return (
    <li className={`step step--${side} is-${state}`}>
      {!last && (
        <svg className="step__line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={side === 'l' ? 'M0 0 C0 38 5 50 24 50 H76 C95 50 100 62 100 100' : 'M100 0 C100 38 95 50 76 50 H24 C5 50 0 62 0 100'} />
        </svg>
      )}
      <a className="step__link" href={lessonHref(lesson.id)} aria-label={`${unit.title}, ${lesson.title}${state === 'done' ? ', finished' : ''}`}>
        <span className="step__node">
          {picture ? (
            <Doodle id={picture.icon} size={58} />
          ) : (
            <span className="step__num">{lesson.items[0].value ?? lesson.items[0].en.charAt(0)}</span>
          )}
          {state === 'done' && (
            <span className="step__check">
              <CheckIcon />
            </span>
          )}
        </span>
        <span className="step__text">
          <strong>{lesson.title}</strong>
          <span lang={language}>{wordsOf(lesson, language)}</span>
        </span>
      </a>
    </li>
  );
}

export default function Learn() {
  const { isDone } = useProgress();
  useEffect(() => {
    document.title = 'Learn · GFS';
  }, []);

  const [view, setViewState] = useState(initialView);
  const [toggled, setToggled] = useState({}); // units the reader opened or closed by hand
  const setView = (v) => {
    setViewState(v);
    try {
      window.localStorage.setItem(VIEW_KEY, v);
    } catch {
      // Not saved; the choice holds for this visit.
    }
  };
  // By day: the day-by-day units. By topic: the topic units.
  const shown = useMemo(() => units.filter((u) => (view === 'routine' ? u.day : !u.day)), [view]);
  const lessons = shown.flatMap((u) => u.lessons);
  const finished = lessons.filter((l) => isDone(l.id)).length;
  const nextLesson = lessons.find((l) => !isDone(l.id));
  const nextUnit = shown.find((u) => u.lessons.includes(nextLesson));

  return (
    <main className="wrap page learn">
      <header className="page-head page-head--bar">
        <div>
          <h1>Learn</h1>
          <p className="muted">
            {finished} of {lessons.length} lessons finished
          </p>
        </div>
        <LanguagePill />
      </header>

      <Tabs
        label="Learn by"
        value={view}
        onChange={setView}
        tabs={[
          ['routine', 'By day'],
          ['topic', 'By topic'],
        ]}
      />

      {nextLesson ? (
        <NextLesson unit={nextUnit} lesson={nextLesson} started={finished > 0} />
      ) : (
        <p className="next next--done">
          Every lesson here is finished. Test yourself in{' '}
          <a className="link" href={assessmentHref}>
            Assessment
          </a>
          , or repeat any lesson below.
        </p>
      )}

      <div className="units">
        {shown.map((unit) => {
          const count = unit.lessons.filter((l) => isDone(l.id)).length;
          const open = toggled[unit.id] ?? unit === nextUnit;
          const cover = unit.lessons[0].items.find((i) => i.icon);
          return (
            <section key={unit.id} className={`unit${open ? ' is-open' : ''}`} data-plate={plateOfUnit(unit)}>
              <h2 className="unit__head">
                <button type="button" aria-expanded={open} onClick={() => setToggled((t) => ({ ...t, [unit.id]: !open }))}>
                  <span className="plate unit__pic">
                    {cover && <Doodle id={cover.icon} size={46} />}
                  </span>
                  <span className="unit__title">{unit.title}</span>
                  <span className="unit__count">
                    {count === unit.lessons.length ? 'Finished' : `${count} of ${unit.lessons.length}`}
                  </span>
                  {open ? <MinusIcon /> : <PlusIcon />}
                </button>
              </h2>
              {open && (
                <div className="unit__body">
                  <ol className="trail">
                    {unit.lessons.map((lesson, l) => (
                      <Step
                        key={lesson.id}
                        lesson={lesson}
                        unit={unit}
                        side={l % 2 ? 'r' : 'l'}
                        last={l === unit.lessons.length - 1}
                        state={isDone(lesson.id) ? 'done' : lesson === nextLesson ? 'next' : 'open'}
                      />
                    ))}
                  </ol>
                  <a className="link" href={unit.day ? dayHref(unit.day) : sectionHref(unit.section)}>
                    See the word list ({unit.subtitle})
                  </a>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <aside className="owl-note">
        <span className="brand__owl">
          <Owl size={38} label="" perch={false} />
        </span>
        <p className="muted">New words from your sheet show up here as new lessons.</p>
      </aside>
    </main>
  );
}
