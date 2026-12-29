import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { openTest, allLessons } from '../data/lessons.js';
import { assessmentHref, homeHref, lessonHref } from '../lib/router.js';
import { LEARN } from '../lib/features.js';
import { speak, spokenForm } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import { saveLesson } from '../lib/progress.js';
import Doodle from '../components/Doodle.jsx';
import Owl from '../components/Owl.jsx';
import { plateOfUnit } from '../lib/plates.js';
import { CloseIcon, SpeakerIcon } from '../components/Icons.jsx';

// A lesson: first each new word is shown with its picture and recording, then every word
// comes back as a quick question. A question answered wrongly comes back again at the end.

function shuffle(list, seed) {
  const out = [...list];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const keyOf = (item) => item.en + (item.value ?? '');

function Picture({ item, size = 120, animate = false }) {
  if (item.value !== undefined) return <span className="pic-numeral">{item.value}</span>;
  if (item.icon) return <Doodle id={item.icon} size={size} animate={animate} />;
  return <span className="pic-word">{item.en}</span>;
}

function buildSteps(lesson, pool, seed, language) {
  const items = lesson.items;
  const teach = lesson.test ? [] : items.map((item) => ({ type: 'teach', item }));
  const types = ['pick-picture', 'pick-word', 'listen'];
  const quiz = shuffle(items, seed).map((item, i) => {
    let type = types[i % types.length];
    if (type === 'pick-picture' && !item.icon && item.value === undefined) type = 'pick-meaning';
    // No two answers may read or look the same: "la cuisine" is both kitchen and cooking.
    const same = (a, b) => spokenForm(a[language]).toLowerCase() === spokenForm(b[language]).toLowerCase() || (a.icon && a.icon === b.icon);
    const others = [];
    for (const p of shuffle(pool, seed + i)) {
      if (others.length === 3) break;
      if (type === 'pick-picture' && !p.icon && p.value === undefined) continue;
      if (![item, ...others].some((o) => keyOf(o) === keyOf(p) || same(o, p))) others.push(p);
    }
    return { type, item, options: shuffle([item, ...others], seed + 7 * i) };
  });
  return [...teach, ...quiz];
}

export default function Lesson({ id }) {
  const [lesson] = useState(() => openTest(id));
  const { language } = useLanguage();
  const target = TARGETS.find((t) => t.code === language);
  const pool = useMemo(() => {
    if (!lesson) return [];
    const unitItems = lesson.unit.lessons.flatMap((l) => l.items);
    const sameKind = allLessons.filter((l) => l.kind === lesson.kind).flatMap((l) => l.items);
    const seen = new Set();
    return [...lesson.items, ...unitItems, ...sameKind].filter((i) => {
      const k = keyOf(i);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }, [lesson]);

  const [seed] = useState(() => Math.floor(Math.random() * 100000));
  const [steps, setSteps] = useState(() => (lesson ? buildSteps(lesson, pool, seed, language) : []));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [status, setStatus] = useState('idle');
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const firstTry = useRef(lesson ? lesson.items.length : 0);

  useEffect(() => {
    document.title = lesson ? `${lesson.unit.title}, ${lesson.title} · GFS` : 'Lesson · GFS';
  }, [lesson]);

  const step = steps[index];
  const say = useCallback((item) => speak(item[language], language), [language]);

  useEffect(() => {
    if (!step || finished) return;
    if (step.type === 'teach' || step.type === 'listen') say(step.item);
  }, [index, step, finished, say]);

  const check = useCallback(() => {
    if (!step || choice === null) return;
    const right = keyOf(choice) === keyOf(step.item);
    setStatus(right ? 'correct' : 'wrong');
    if (right) say(step.item);
    if (!right) {
      if (!step.again) setMistakes((m) => m + 1); // only the first try counts
      setSteps((s) => [...s, { ...step, again: true, options: shuffle(step.options, seed + s.length) }]);
    }
  }, [step, choice, say, seed]);

  const next = useCallback(() => {
    if (index + 1 >= steps.length) {
      const score = Math.max(0, (firstTry.current - mistakes) / firstTry.current);
      saveLesson(id, Math.round(score * 100) / 100, language);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
    setStatus('idle');
  }, [index, steps.length, id, mistakes, language]);

  useEffect(() => {
    const onKey = (e) => {
      if (finished || !step || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') {
        // On a link or button, Enter presses that one, but on the picked answer it checks it.
        // A held key doesn't run ahead.
        const on = e.target.closest?.('a, button');
        const picked = on?.classList.contains('option') && (status !== 'idle' || on.getAttribute('aria-pressed') === 'true');
        if (on && !picked) {
          if (e.repeat) e.preventDefault();
          return;
        }
        e.preventDefault();
        if (e.repeat) return;
        if (step.type === 'teach' || status !== 'idle') next();
        else check();
      }
      const n = Number(e.key);
      if (status === 'idle' && step.options && n >= 1 && n <= step.options.length) setChoice(step.options[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, step, status, next, check]);

  if (!lesson) {
    return (
      <main className="wrap page">
        <h1>This lesson doesn't exist.</h1>
        <a className="link" href={LEARN ? homeHref : assessmentHref}>
          {LEARN ? 'Back to the lessons' : 'All assessments'}
        </a>
      </main>
    );
  }

  if (finished) {
    const score = Math.round(Math.max(0, (firstTry.current - mistakes) / firstTry.current) * 100);
    const nextLesson = lesson.test ? null : allLessons[allLessons.findIndex((l) => l.id === id) + 1];
    const right = Math.max(0, firstTry.current - mistakes);
    return (
      <main className="lesson lesson--end">
        <div className="lesson__end">
          <span className="end-owl">
            <Owl size={170} perch={false} />
          </span>
          <h1>{lesson.test ? `${lesson.unit.title} finished` : 'Lesson finished'}</h1>
          <p className="muted">
            {lesson.unit.title}, {lesson.title}
          </p>
          <dl className="end-stats">
            <div>
              <dt>{lesson.test ? 'Score' : lesson.kind === 'numbers' ? 'Numbers' : 'Words'}</dt>
              <dd>{lesson.test ? `${right} / ${lesson.items.length}` : lesson.items.length}</dd>
            </div>
            <div>
              <dt>Right first time</dt>
              <dd>{score}%</dd>
            </div>
          </dl>
        </div>
        <footer className="lesson__foot">
          <div className="lesson__footin">
            <a className="btn btn--ghost" href={lesson.test ? assessmentHref : homeHref}>
              {lesson.test ? 'All assessments' : 'Back to Learn'}
            </a>
            {nextLesson && (
              <a className="btn btn--go" href={lessonHref(nextLesson.id)}>
                Next lesson
              </a>
            )}
          </div>
        </footer>
      </main>
    );
  }

  const progress = (index / steps.length) * 100;
  const prompt = {
    teach: 'New word',
    'pick-picture': `Which one is “${step.item[language]}”?`,
    'pick-meaning': `What does “${step.item[language]}” mean?`,
    'pick-word': `How do you say this in ${target.english}?`,
    listen: 'Listen and choose what you hear',
  }[step.type];

  // The picked answer, the right one and a miss each look different once checked.
  const optionClass = (opt) => {
    const picked = choice && keyOf(choice) === keyOf(opt);
    const right = status !== 'idle' && keyOf(opt) === keyOf(step.item);
    return `${picked ? ' is-picked' : ''}${right ? ' is-right' : ''}${picked && status === 'wrong' ? ' is-miss' : ''}`;
  };

  return (
    <main className="lesson" data-plate={plateOfUnit(lesson.unit)}>
      <header className="lesson__head">
        <a className="lesson__close" href={lesson.test ? assessmentHref : homeHref} aria-label="Leave the lesson">
          <CloseIcon />
        </a>
        <div
          className="bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-label="Lesson progress"
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="lesson__lang">{target.name}</span>
      </header>

      <section className="lesson__body" key={index}>
        <h1 className={`lesson__prompt${step.type === 'teach' ? ' lesson__prompt--quiet' : ''}`}>{prompt}</h1>

        {step.type === 'teach' && (
          <div className="teach">
            <div className="teach__pic">
              <Picture item={step.item} size={190} animate />
            </div>
            <button type="button" className="teach__word" onClick={() => say(step.item)} lang={language}>
              <span>{step.item[language]}</span>
              <SpeakerIcon active />
            </button>
            <p className="teach__en">{step.item.en}</p>
            <dl className="teach__others">
              {TARGETS.filter((t) => t.code !== language).map((t) => (
                <div key={t.code}>
                  <dt>{t.english}</dt>
                  <dd lang={t.code}>{step.item[t.code]}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {step.type === 'pick-picture' && (
          <div className="options options--grid">
            {step.options.map((opt, i) => (
              <button
                key={keyOf(opt)}
                type="button"
                className={`option option--pic${optionClass(opt)}`}
                onClick={() => status === 'idle' && setChoice(opt)}
                aria-pressed={choice ? keyOf(choice) === keyOf(opt) : false}
                aria-label={`${i + 1}: ${opt.en}`}
              >
                <Picture item={opt} size={96} />
                <span className="option__key">{i + 1}</span>
              </button>
            ))}
          </div>
        )}

        {(step.type === 'pick-word' || step.type === 'listen' || step.type === 'pick-meaning') && (
          <>
            {step.type === 'pick-word' && (
              <div className="ask">
                <Picture item={step.item} size={130} />
                {(step.item.icon || step.item.value !== undefined) && <span className="ask__en">{step.item.en}</span>}
              </div>
            )}
            {step.type === 'listen' && (
              <button type="button" className="listen" onClick={() => say(step.item)} aria-label="Play again">
                <SpeakerIcon active />
              </button>
            )}
            <div className="options">
              {step.options.map((opt, i) => (
                <button
                  key={keyOf(opt)}
                  type="button"
                  className={`option${optionClass(opt)}`}
                  onClick={() => status === 'idle' && setChoice(opt)}
                  aria-pressed={choice ? keyOf(choice) === keyOf(opt) : false}
                  lang={step.type === 'pick-meaning' ? 'en' : language}
                >
                  <span className="option__key">{i + 1}</span>
                  <span>{step.type === 'pick-meaning' ? opt.en : opt[language]}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <footer className={`lesson__foot is-${status}`}>
        <div className="lesson__footin">
          {status === 'correct' && <p className="verdict" role="status">Correct</p>}
          {status === 'wrong' && (
            <p className="verdict" role="status">
              <span>Correct answer:</span> <strong lang={language}>{spokenForm(step.item[language])}</strong>
              {step.type !== 'pick-meaning' && <span className="verdict__en"> ({step.item.en})</span>}
            </p>
          )}
          {step.type === 'teach' ? (
            <button type="button" className="btn btn--go" onClick={next}>
              Continue
            </button>
          ) : status === 'idle' ? (
            <button type="button" className="btn btn--go" onClick={check} disabled={choice === null}>
              Check
            </button>
          ) : (
            <button type="button" className={`btn ${status === 'wrong' ? 'btn--stop' : 'btn--go'}`} onClick={next}>
              Continue
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
