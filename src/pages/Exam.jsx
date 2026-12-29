import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { examKey, openTest } from '../data/lessons.js';
import { assessmentHref } from '../lib/router.js';
import { speak, spokenForm } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import { saveLesson } from '../lib/progress.js';
import { EXAM_HINT, mark, SPECIAL_LETTERS } from '../lib/answer.js';
import Doodle from '../components/Doodle.jsx';
import Owl from '../components/Owl.jsx';
import { plateOfUnit } from '../lib/plates.js';
import { CloseIcon, SpeakerIcon } from '../components/Icons.jsx';

// The exam version of an assessment: each word is shown as a picture and its English, and
// the learner types it in the chosen language. One try per word; the score is kept as
// "e-N" next to the quiz's "a-N" (for a topic, "e-t-animals" next to "t-animals").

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

export default function Exam({ id }) {
  const [lesson] = useState(() => openTest(id));
  const day = lesson?.unit.day;
  const { language } = useLanguage();
  const target = TARGETS.find((t) => t.code === language);
  const [seed] = useState(() => Math.floor(Math.random() * 100000));
  const items = useMemo(() => (lesson ? shuffle(lesson.items, seed) : []), [lesson, seed]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState(null);
  const [tally, setTally] = useState({ right: 0, almost: 0 });
  const [finished, setFinished] = useState(false);
  const input = useRef(null);

  useEffect(() => {
    document.title = lesson ? `${lesson.unit.title} exam · GFS` : 'Exam · GFS';
  }, [lesson]);

  const item = items[index];

  useEffect(() => {
    if (!finished && input.current) input.current.focus({ preventScroll: true });
  }, [index, finished]);

  const check = useCallback(() => {
    if (!item || result || !typed.trim()) return;
    const verdict = mark(typed, item[language], language);
    setResult(verdict);
    setTally((t) => ({
      right: t.right + (verdict === 'right' ? 1 : 0),
      almost: t.almost + (verdict === 'article' || verdict === 'accents' ? 1 : 0),
    }));
    speak(item[language], language);
  }, [item, result, typed, language]);

  const next = useCallback(() => {
    if (index + 1 >= items.length) {
      saveLesson(examKey(id), Math.round((tally.right / items.length) * 100) / 100, language);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setTyped('');
    setResult(null);
  }, [index, items.length, id, tally.right, language]);

  const addLetter = (ch) => {
    const el = input.current;
    if (!el || result) return;
    const start = el.selectionStart ?? typed.length;
    const end = el.selectionEnd ?? typed.length;
    const value = typed.slice(0, start) + ch + typed.slice(end);
    setTyped(value);
    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  if (!lesson) {
    return (
      <main className="wrap page">
        <h1>This exam doesn't exist.</h1>
        <a className="link" href={assessmentHref}>
          All assessments
        </a>
      </main>
    );
  }

  if (finished) {
    return (
      <main className="lesson lesson--end">
        <div className="lesson__end">
          <span className="end-owl">
            <Owl size={170} perch={false} />
          </span>
          <h1>{lesson.unit.title} exam finished</h1>
          <p className="muted">
            {day ? `Day ${day} words` : lesson.unit.title}, typed in {target.english}
          </p>
          <dl className="end-stats">
            <div>
              <dt>Score</dt>
              <dd>
                {tally.right} / {items.length}
              </dd>
            </div>
            <div>
              <dt>Almost right</dt>
              <dd>{tally.almost}</dd>
            </div>
          </dl>
        </div>
        <footer className="lesson__foot">
          <div className="lesson__footin">
            <a className="btn btn--go" href={assessmentHref}>
              All assessments
            </a>
          </div>
        </footer>
      </main>
    );
  }

  const progress = (index / items.length) * 100;
  const tone = result === 'right' ? 'correct' : result === 'wrong' ? 'wrong' : result ? 'almost' : 'idle';
  const answer = spokenForm(item[language]);

  return (
    <main className="lesson" data-plate={plateOfUnit(lesson.unit)}>
      <header className="lesson__head">
        <a className="lesson__close" href={assessmentHref} aria-label="Leave the exam">
          <CloseIcon />
        </a>
        <div
          className="bar"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-label="Exam progress"
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="lesson__lang">
          {index + 1}/{items.length}
        </span>
      </header>

      <section className="lesson__body" key={index}>
        <h1 className="lesson__prompt">Type this in {target.english}</h1>
        <div className="ask">
          {item.icon ? <Doodle id={item.icon} size={130} /> : null}
          <span className="ask__en">{item.en}</span>
        </div>

        <form
          className="exam"
          onSubmit={(e) => {
            e.preventDefault();
            if (result) next();
            else check();
          }}
        >
          <input
            ref={input}
            className={`exam__input is-${tone}`}
            value={typed}
            onChange={(e) => !result && setTyped(e.target.value)}
            readOnly={Boolean(result)}
            lang={language}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint={result ? 'next' : 'done'}
            placeholder={`Answer in ${target.english}`}
            aria-label={`${item.en} in ${target.english}`}
          />
          {SPECIAL_LETTERS[language].length > 0 && (
          <div className="exam__letters" aria-label="Special letters">
            {SPECIAL_LETTERS[language].map((ch) => (
              <button
                key={ch}
                type="button"
                className="exam__letter"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => addLetter(ch)}
                disabled={Boolean(result)}
                lang={language}
              >
                {ch}
              </button>
            ))}
          </div>
          )}
          <p className="muted exam__hint">{EXAM_HINT[language]}</p>
        </form>
      </section>

      <footer className={`lesson__foot is-${tone}`}>
        <div className="lesson__footin">
          {result === 'right' && language !== 'hi' && language !== 'ko' && <p className="verdict" role="status">Correct</p>}
          {result === 'right' && (language === 'hi' || language === 'ko') && (
            <p className="verdict" role="status">
              <span>Correct:</span> <strong lang={language}>{answer}</strong>
            </p>
          )}
          {(result === 'article' || result === 'accents') && (
            <p className="verdict" role="status">
              <span>{result === 'article' ? 'Almost, check the article:' : 'Almost, check the accents:'}</span>{' '}
              <strong lang={language}>{answer}</strong>
              <button type="button" className="verdict__say" onClick={() => speak(item[language], language)} aria-label="Play">
                <SpeakerIcon />
              </button>
            </p>
          )}
          {result === 'wrong' && (
            <p className="verdict" role="status">
              <span>Correct answer:</span> <strong lang={language}>{answer}</strong>
              <button type="button" className="verdict__say" onClick={() => speak(item[language], language)} aria-label="Play">
                <SpeakerIcon />
              </button>
            </p>
          )}
          {result ? (
            <button type="button" className={`btn ${result === 'wrong' ? 'btn--stop' : 'btn--go'}`} onClick={next}>
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn--go" onClick={check} disabled={!typed.trim()}>
              Check
            </button>
          )}
        </div>
      </footer>
    </main>
  );
}
