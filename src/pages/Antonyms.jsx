import { useEffect, useMemo, useState } from 'react';
import { cardsHref, homeHref, topicExamHref, topicTestHref } from '../lib/router.js';
import { speak, spokenForm } from '../lib/speech.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import Doodle from '../components/Doodle.jsx';
import { ArrowLeft, SpeakerIcon } from '../components/Icons.jsx';

// Antonyms: words learned in opposite pairs (src/data/sections/antonyms.json). Three parts:
//   1. Pairs: every pair side by side, with pictures; tap a word to hear it;
//   2. Match: five pairs at a time, tap a word and then its opposite;
//   3. Quiz: see a word and pick its opposite from four.

const PAGE = 10;
const ROUND = 5;
const QUIZ_LENGTH = 10;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Up to n pairs whose words all read differently in this language, so no word on the
// board could be the opposite of two others.
function pickPairs(pairs, lang, n) {
  const seen = new Set();
  const out = [];
  for (const p of shuffle(pairs)) {
    const a = spokenForm(p.a[lang]);
    const b = spokenForm(p.b[lang]);
    if (seen.has(a) || seen.has(b)) continue;
    seen.add(a);
    seen.add(b);
    out.push(p);
    if (out.length === n) break;
  }
  return out;
}

// Plays a word, then its opposite.
function speakPair(first, second, lang, setPlaying) {
  speak(first[lang], lang, {
    onStart: () => setPlaying?.(first.en),
    onEnd: () =>
      speak(second[lang], lang, {
        onStart: () => setPlaying?.(second.en),
        onEnd: () => setPlaying?.(null),
      }),
  });
}

function Side({ word, lang, playing, onPlay, index }) {
  return (
    <button
      type="button"
      className={`pair__side${playing === word.en ? ' is-playing' : ''}`}
      onClick={() => onPlay(word)}
      aria-label={`${word[lang]}, ${word.en}. Play`}
    >
      <span className="pair__art">
        <Doodle id={word.icon} index={index} size={72} />
      </span>
      <span className="pair__word" lang={lang}>
        {word[lang]}
      </span>
      <span className="pair__en">{word.en}</span>
      <span className="pair__play" aria-hidden="true">
        <SpeakerIcon active={playing === word.en} />
      </span>
    </button>
  );
}

function PairList({ section, lang, onMatch, onQuiz }) {
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(null);
  const pairs = section.pairs;
  const start = page * PAGE;
  const end = Math.min(start + PAGE, pairs.length);
  const lastPage = Math.ceil(pairs.length / PAGE) - 1;
  const play = (w) =>
    speak(w[lang], lang, {
      onStart: () => setPlaying(w.en),
      onEnd: () => setPlaying((p) => (p === w.en ? null : p)),
    });
  const goTo = (n) => {
    setPage(n);
    window.scrollTo({ top: 0 });
  };
  return (
    <>
      <ul className="pairs">
        {pairs.slice(start, end).map((p, i) => (
          <li key={`${p.a.en}-${p.b.en}`} className="pair">
            <Side word={p.a} lang={lang} playing={playing} onPlay={play} index={i * 2} />
            <button
              type="button"
              className="pair__vs"
              onClick={() => speakPair(p.a, p.b, lang, setPlaying)}
              aria-label={`Play ${p.a.en} and ${p.b.en}`}
              title="Play both"
            >
              <span aria-hidden="true">⇄</span>
            </button>
            <Side word={p.b} lang={lang} playing={playing} onPlay={play} index={i * 2 + 1} />
          </li>
        ))}
      </ul>
      {pairs.length > PAGE && (
        <nav className="more" aria-label="Pages">
          <button type="button" className="btn btn--ghost" onClick={() => goTo(page - 1)} disabled={page === 0}>
            Previous
          </button>
          <span className="more__count" aria-live="polite">
            Pairs {start + 1}–{end} of {pairs.length}
          </span>
          <button type="button" className="btn btn--ghost" onClick={() => goTo(page + 1)} disabled={page >= lastPage}>
            Next
          </button>
        </nav>
      )}
      <div className="gquiz__actions">
        <button type="button" className="btn btn--go" onClick={onMatch}>
          Match the pairs
        </button>
        <button type="button" className="btn btn--ghost" onClick={onQuiz}>
          Take the quiz
        </button>
      </div>
    </>
  );
}

function newBoard(pairs, lang) {
  // Each pair is shown either way round, so a word isn't always on the same side.
  const round = pickPairs(pairs, lang, ROUND).map((p, i) =>
    Math.random() < 0.5 ? { id: i, left: p.a, right: p.b } : { id: i, left: p.b, right: p.a },
  );
  return { round, right: shuffle(round) };
}

function Match({ section, lang, onDone }) {
  const [board, setBoard] = useState(() => newBoard(section.pairs, lang));
  const [picked, setPicked] = useState(null); // { side, id }
  const [done, setDone] = useState(() => new Set());
  const [wrong, setWrong] = useState(null); // [leftId, rightId]
  const [mistakes, setMistakes] = useState(0);
  const [rounds, setRounds] = useState(0);

  const restart = () => {
    setBoard(newBoard(section.pairs, lang));
    setPicked(null);
    setDone(new Set());
    setWrong(null);
    setMistakes(0);
  };
  useEffect(restart, [section, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const finished = done.size === board.round.length;

  const tap = (side, item) => {
    if (done.has(item.id) || wrong) return;
    const word = side === 'left' ? item.left : item.right;
    if (!picked || picked.side === side) {
      setPicked({ side, id: item.id });
      speak(word[lang], lang);
      return;
    }
    const leftId = side === 'left' ? item.id : picked.id;
    const rightId = side === 'right' ? item.id : picked.id;
    setPicked(null);
    if (leftId === rightId) {
      const next = new Set(done).add(item.id);
      setDone(next);
      speakPair(item.left, item.right, lang);
      if (next.size === board.round.length) setRounds((r) => r + 1);
    } else {
      setMistakes((m) => m + 1);
      setWrong([leftId, rightId]);
      window.setTimeout(() => setWrong(null), 700);
    }
  };

  const cell = (side, item) => {
    const word = side === 'left' ? item.left : item.right;
    const isPicked = picked && picked.side === side && picked.id === item.id;
    const isWrong = wrong && wrong[side === 'left' ? 0 : 1] === item.id;
    const isDone = done.has(item.id);
    return (
      <button
        key={`${side}-${item.id}`}
        type="button"
        className={`mcell${isPicked ? ' is-picked' : ''}${isWrong ? ' is-wrong' : ''}${isDone ? ' is-done' : ''}`}
        onClick={() => tap(side, item)}
        disabled={isDone}
        lang={lang}
      >
        <span className="mcell__art">
          <Doodle id={word.icon} size={44} />
        </span>
        <span className="mcell__word">{word[lang]}</span>
      </button>
    );
  };

  return (
    <div className="match">
      <p className="muted gquiz__count">
        Tap a word, then tap its opposite. {done.size} of {board.round.length} matched
        {mistakes ? `, ${mistakes} ${mistakes === 1 ? 'miss' : 'misses'}` : ''}.
      </p>
      <div className="match__board">
        <div className="match__col">{board.round.map((item) => cell('left', item))}</div>
        <div className="match__col">{board.right.map((item) => cell('right', item))}</div>
      </div>
      {finished && (
        <div className="gquiz__verdict is-correct" aria-live="polite">
          <p>
            {mistakes === 0 ? 'All five matched with no misses. Well done!' : `All five matched, with ${mistakes} ${mistakes === 1 ? 'miss' : 'misses'}.`}
            {rounds > 1 && <span> Round {rounds}.</span>}
          </p>
          <button type="button" className="btn btn--go" onClick={restart}>
            Next five pairs
          </button>
        </div>
      )}
      <div className="gquiz__actions">
        <button type="button" className="btn btn--ghost" onClick={onDone}>
          Back to the pairs
        </button>
      </div>
    </div>
  );
}

// A quiz question: a word from a pair, its opposite and three other words that read
// differently in this language.
function makeQuiz(pairs, lang) {
  const all = pairs.flatMap((p) => [p.a, p.b]);
  return pickPairs(pairs, lang, QUIZ_LENGTH).map((p) => {
    const [item, answer] = Math.random() < 0.5 ? [p.a, p.b] : [p.b, p.a];
    const seen = new Set([spokenForm(item[lang]), spokenForm(answer[lang])]);
    const others = [];
    for (const w of shuffle(all)) {
      const text = spokenForm(w[lang]);
      if (seen.has(text)) continue;
      seen.add(text);
      others.push(w);
      if (others.length === 3) break;
    }
    return { item, answer, options: shuffle([answer, ...others]) };
  });
}

function Quiz({ section, lang, onDone }) {
  const [questions, setQuestions] = useState(() => makeQuiz(section.pairs, lang));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const restart = () => {
    setQuestions(makeQuiz(section.pairs, lang));
    setIndex(0);
    setPicked(null);
    setScore(0);
  };
  useEffect(restart, [section, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  if (index >= questions.length) {
    return (
      <div className="gquiz gquiz--done">
        <p className="gquiz__score" aria-live="polite">
          {score} out of {questions.length}
        </p>
        <p className="muted">{score === questions.length ? 'Every opposite right. Well done!' : 'Have another go to get them all.'}</p>
        <div className="gquiz__actions">
          <button type="button" className="btn btn--go" onClick={restart}>
            Try again
          </button>
          <button type="button" className="btn btn--ghost" onClick={onDone}>
            Back to the pairs
          </button>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const right = spokenForm(q.answer[lang]);
  const isRight = (w) => spokenForm(w[lang]) === right;
  const choose = (w) => {
    if (picked) return;
    setPicked(w);
    if (isRight(w)) setScore((s) => s + 1);
    speakPair(q.item, q.answer, lang);
  };
  return (
    <div className="gquiz">
      <p className="muted gquiz__count">
        Question {index + 1} of {questions.length}
      </p>
      <div className="oask">
        <span className="oask__art">
          <Doodle id={q.item.icon} size={110} />
        </span>
        <button type="button" className="teach__word" onClick={() => speak(q.item[lang], lang)} lang={lang}>
          {q.item[lang]} <SpeakerIcon />
        </button>
        <span className="oask__q">What is the opposite of “{q.item.en}”?</span>
      </div>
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
            {isRight(picked) ? 'Correct:' : 'The opposite is'}{' '}
            <strong lang={lang}>{q.answer[lang]}</strong> ({q.answer.en})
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

export default function Antonyms({ section }) {
  const { language } = useLanguage();
  const target = TARGETS.find((t) => t.code === language);
  const [mode, setMode] = useState('pairs');
  useEffect(() => {
    document.title = 'Antonyms · GFS';
  }, []);
  const tabs = useMemo(
    () => [
      ['pairs', 'Pairs'],
      ['match', 'Match'],
      ['quiz', 'Quiz'],
    ],
    [],
  );
  const show = (m) => {
    setMode(m);
    window.scrollTo({ top: 0 });
  };

  return (
    <main className="wrap page">
      <a className="back" href={cardsHref}>
        <ArrowLeft /> Words
      </a>
      <header className="page-head page-head--bar">
        <div>
          <h1>{section.title}</h1>
          <p className="muted">
            {section.pairs.length} opposite pairs in {target.english}. Tap a word to hear it, or ⇄ to hear both.
          </p>
        </div>
        <LanguagePill />
      </header>

      <div className="gtabs" role="tablist" aria-label="Antonyms activities">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            className={`gtab${mode === id ? ' is-on' : ''}`}
            onClick={() => show(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'pairs' && (
        <>
          <p className="gnote">
            Learning a word with its opposite makes both easier to remember. The pairs are also lessons on{' '}
            <a className="link" href={homeHref}>
              Learn
            </a>{' '}
            and a test under Assessment (
            <a className="link" href={topicTestHref(section.id)}>
              quiz
            </a>{' '}
            or{' '}
            <a className="link" href={topicExamHref(section.id)}>
              exam
            </a>
            ).
          </p>
          <PairList section={section} lang={language} onMatch={() => show('match')} onQuiz={() => show('quiz')} />
        </>
      )}
      {mode === 'match' && <Match section={section} lang={language} onDone={() => show('pairs')} />}
      {mode === 'quiz' && <Quiz section={section} lang={language} onDone={() => show('pairs')} />}
    </main>
  );
}
