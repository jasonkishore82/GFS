import { useEffect, useMemo, useState } from 'react';
import { getGrammarTopic, getSection, grammarTopics } from '../data/index.js';
import { grammarHref, grammarTopicHref, sectionHref, wordsHref } from '../lib/router.js';
import { speak, spokenForm } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import Doodle from '../components/Doodle.jsx';
import { ArrowLeft, SpeakerIcon } from '../components/Icons.jsx';

// Grammar: a section under Words whose subsections are interactive. Each subsection has three parts:
//   1. a table in the language chosen in the pill: tap a row to hear it;
//   2. "Cover the words": hide the column and tap each row to check yourself;
//   3. a short quiz: see the picture or the English and pick the word, or (quiz: "listen")
//      hear it and pick what you heard.
// Groups with langs: [...] only show for those languages, and rows without the chosen
// language's text are skipped.

const shownIn = (lang) => (g) => (!g.langs || g.langs.includes(lang)) && g.rows.some((r) => r[lang]);
export const wordsFor = (topic, lang) => topic.groups.filter(shownIn(lang)).flatMap((g) => g.rows.filter((r) => r[lang]));

export function Grammar() {
  useEffect(() => {
    document.title = 'Grammar · GFS';
  }, []);
  return (
    <main className="wrap page">
      <a className="back" href={wordsHref}>
        <ArrowLeft /> Words
      </a>
      <header className="page-head">
        <h1>Grammar</h1>
        <p className="muted">
          {grammarTopics.length} interactive subsections. Each has a table to listen to, a way to test yourself and a quiz.
        </p>
      </header>
      <ul className="tiles">
        {grammarTopics.map((t) => (
          <li key={t.id}>
            <a className="tile" href={grammarTopicHref(t.id)}>
              <Doodle id={t.cover} size={64} />
              <strong>{t.title}</strong>
              <span className="muted">Table and quiz</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const QUIZ_LENGTH = 8;

// A quiz question: the right word and up to three others whose text differs from it in
// this language (German "sie" is she, her and they, so those never sit side by side).
function makeQuiz(words, lang) {
  return shuffle(words)
    .slice(0, Math.min(QUIZ_LENGTH, words.length))
    .map((item) => {
      const right = spokenForm(item[lang]);
      const seen = new Set([right]);
      const others = [];
      for (const w of shuffle(words)) {
        const text = spokenForm(w[lang]);
        if (seen.has(text)) continue;
        seen.add(text);
        others.push(w);
        if (others.length === 3) break;
      }
      return { item, options: shuffle([item, ...others]) };
    });
}

function Table({ topic, lang, covered, revealed, onRow, playing }) {
  return (
    <div className="gtable">
      {topic.groups.filter(shownIn(lang)).map((g) => (
        <section key={g.title} className="gtable__group">
          <h2 className="gtable__title">{g.title}</h2>
          <p className="muted gtable__hint">{g.hint}</p>
          <ul className="gtable__rows">
            {g.rows.filter((r) => r[lang]).map((w, i) => {
              const hidden = covered && !revealed.has(w.en);
              return (
                <li key={w.en}>
                  <button
                    type="button"
                    className={`grow${w.icon ? '' : ' grow--plain'}${playing === w.en ? ' is-playing' : ''}${hidden ? ' is-hidden' : ''}`}
                    onClick={() => onRow(w)}
                    aria-label={hidden ? `${w.en}: tap to show the word` : `${w[lang]}, ${w.en}. Play`}
                  >
                    {w.icon && (
                      <span className="grow__art">
                        <Doodle id={w.icon} index={i} size={62} />
                      </span>
                    )}
                    <span className="grow__en">{w.en}</span>
                    <span className="grow__word" lang={lang}>
                      {hidden ? 'Tap to show' : w[lang]}
                    </span>
                    <span className="grow__play" aria-hidden="true">
                      <SpeakerIcon active={playing === w.en} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Quiz({ topic, lang, onDone }) {
  const words = wordsFor(topic, lang);
  const listen = topic.quiz === 'listen';
  const [questions, setQuestions] = useState(() => makeQuiz(words, lang));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (!listen || index >= questions.length) return undefined;
    const timer = window.setTimeout(() => speak(questions[index].item[lang], lang), 300);
    return () => window.clearTimeout(timer);
  }, [listen, index, questions, lang]);
  useEffect(() => {
    setQuestions(makeQuiz(wordsFor(topic, lang), lang));
    setIndex(0);
    setPicked(null);
    setScore(0);
  }, [topic, lang]);

  if (index >= questions.length) {
    return (
      <div className="gquiz gquiz--done">
        <p className="gquiz__score" aria-live="polite">
          {score} out of {questions.length}
        </p>
        <p className="muted">{score === questions.length ? 'All right. Well done!' : 'Have another go to get them all.'}</p>
        <div className="gquiz__actions">
          <button
            type="button"
            className="btn btn--go"
            onClick={() => {
              setQuestions(makeQuiz(words, lang));
              setIndex(0);
              setPicked(null);
              setScore(0);
            }}
          >
            Try again
          </button>
          <button type="button" className="btn btn--ghost" onClick={onDone}>
            Back to the table
          </button>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const right = spokenForm(q.item[lang]);
  const isRight = (w) => spokenForm(w[lang]) === right;
  const choose = (w) => {
    if (picked) return;
    setPicked(w);
    if (isRight(w)) setScore((s) => s + 1);
    speak(q.item[lang], lang);
  };
  return (
    <div className="gquiz">
      <p className="muted gquiz__count">
        Question {index + 1} of {questions.length}
      </p>
      {listen ? (
        <div className="ask">
          <button type="button" className="listen" onClick={() => speak(q.item[lang], lang)} aria-label="Play again">
            <SpeakerIcon active />
          </button>
          <span className="ask__en">Listen, then pick what you hear</span>
        </div>
      ) : (
        <div className="ask">
          {q.item.icon && <Doodle id={q.item.icon} size={120} />}
          <span className={`ask__en${q.item.icon ? '' : ' ask__en--big'}`}>{q.item.en}</span>
        </div>
      )}
      <div className="options">
        {q.options.map((w, i) => (
          <button
            key={w.en}
            type="button"
            className={`option${picked && picked.en === w.en ? ' is-picked' : ''}${picked && isRight(w) ? ' is-right' : ''}`}
            onClick={() => choose(w)}
            lang={lang}
          >
            <span className="option__key">{i + 1}</span>
            <span>{w[lang]}</span>
          </button>
        ))}
      </div>
      {picked && (
        <div className={`gquiz__verdict ${isRight(picked) ? 'is-correct' : 'is-wrong'}`}>
          <p>
            {isRight(picked) ? (
              'Correct'
            ) : (
              <>
                Correct answer: <strong lang={lang}>{q.item[lang]}</strong>
                {listen && <span> ({q.item.en})</span>}
              </>
            )}
          </p>
          <button
            type="button"
            className="btn btn--go"
            onClick={() => {
              setIndex((n) => n + 1);
              setPicked(null);
            }}
          >
            {index + 1 < questions.length ? 'Next' : 'See score'}
          </button>
        </div>
      )}
    </div>
  );
}

export function GrammarTopic({ id }) {
  const topic = getGrammarTopic(id);
  const { language } = useLanguage();
  const target = TARGETS.find((t) => t.code === language);
  const [mode, setMode] = useState('table');
  const [covered, setCovered] = useState(false);
  const [revealed, setRevealed] = useState(() => new Set());
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    document.title = topic ? `${topic.title} · Grammar · GFS` : 'Not found · GFS';
    setMode('table');
  }, [topic]);
  useEffect(() => setRevealed(new Set()), [language, covered]);

  const note = useMemo(() => topic?.notes?.[language], [topic, language]);

  if (!topic) {
    return (
      <main className="wrap page">
        <h1>There's no grammar topic called “{id}”.</h1>
        <a className="link" href={grammarHref}>
          See all grammar topics
        </a>
      </main>
    );
  }

  const onRow = (w) => {
    if (covered && !revealed.has(w.en)) {
      setRevealed((r) => new Set(r).add(w.en));
    }
    speak(w[language], language, {
      onStart: () => setPlaying(w.en),
      onEnd: () => setPlaying((p) => (p === w.en ? null : p)),
    });
  };

  return (
    <main className="wrap page">
      <a className="back" href={grammarHref}>
        <ArrowLeft /> Grammar
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>{topic.title}</h1>
          <p className="muted">{topic.blurb}</p>
        </div>
        <LanguagePill />
      </header>

      <div className="gtabs" role="tablist" aria-label={`${topic.title} activities`}>
        <button type="button" role="tab" aria-selected={mode === 'table'} className={`gtab${mode === 'table' ? ' is-on' : ''}`} onClick={() => setMode('table')}>
          Table
        </button>
        <button type="button" role="tab" aria-selected={mode === 'quiz'} className={`gtab${mode === 'quiz' ? ' is-on' : ''}`} onClick={() => setMode('quiz')}>
          Quiz
        </button>
      </div>

      {mode === 'table' ? (
        <>
          {topic.section && getSection(topic.section) && (
            <p className="gnote">
              More words to practise in the{' '}
              <a className="link" href={sectionHref(topic.section)}>
                {getSection(topic.section).title} section
              </a>{' '}
              ({getSection(topic.section).count} words).
            </p>
          )}
          {note && (
            <p className="gnote">
              <strong>{target.english} tip:</strong> {note}
            </p>
          )}
          <label className="gcover">
            <input type="checkbox" checked={covered} onChange={(e) => setCovered(e.target.checked)} />
            <span>Cover the {target.english} words and test yourself</span>
          </label>
          <Table topic={topic} lang={language} covered={covered} revealed={revealed} onRow={onRow} playing={playing} />
          <div className="gquiz__actions">
            <button type="button" className="btn btn--go" onClick={() => setMode('quiz')}>
              Take the quiz
            </button>
          </div>
        </>
      ) : (
        <Quiz topic={topic} lang={language} onDone={() => setMode('table')} />
      )}
    </main>
  );
}
