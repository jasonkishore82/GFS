import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import { actKey, learnItems, letterRounds, letterWord, letters as lettersOf, noteFor, rng, show, shuffled, soundGap } from './content.js';
import { BigSay, Choice, Finish, Foot, Pic, Quiet, Rounds, Say, Shell, Steps } from './ui.jsx';
import { newSeed, saveDone, useSaved } from './store.js';
import { hush, say } from './voice.js';
import { VERSION, groupsOf, markStep } from './steps.js';

// Words come in small groups. After each group its pictures are laid out together and one word
// after another is said aloud: tap what you hear. Every word and every check is a numbered step
// that can be opened at any time. A word turns pale green once it was opened and full green with
// its group's check; a wrong pick in the check
// turns it red until it is picked right on a clean try.
const learnSteps = (items) =>
  groupsOf(items.length).flatMap(([a, b], g) => [
    ...items.slice(a, b).map((word, i) => ({ word, n: a + i, g })),
    { check: items.slice(a, b), from: a, to: b, g },
  ]);
const upgradeLearn = (run, steps) => {
  if (run.v === VERSION) return run;
  // Saved before the steps existed: everything up to the last place counts as seen.
  const seen = {};
  const checked = {};
  steps.slice(0, run.at || 0).forEach((x) => (x.check ? (checked[x.g] = true) : (seen[x.n] = true)));
  return { v: VERSION, seed: run.seed, at: run.at || 0, seen, checked, marks: {}, finished: false };
};
const stepState = (run, x) => {
  if (x.word) return run.marks[x.n]?.now === 'wrong' ? 'wrong' : run.checked[x.g] ? 'right' : run.seen[x.n] ? 'seen' : 'open';
  if (x.check.some((_, i) => run.marks[x.from + i]?.now === 'wrong')) return 'wrong';
  return run.checked[x.g] ? 'right' : 'open';
};

export default function Learn({ unit, act, lang }) {
  const key = actKey(unit, act);
  const items = learnItems(unit, act, lang);
  const steps = useMemo(() => learnSteps(items), [unit, act, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  const [saved, setRun] = useSaved(lang, key, () => ({ v: VERSION, seed: newSeed(), at: 0, seen: {}, checked: {}, marks: {}, finished: false }));
  const run = upgradeLearn(saved, steps);
  const change = (f) => setRun((r) => f(upgradeLearn(r, steps)));
  const [showEnd, setShowEnd] = useState(() => run.finished);
  const [turn, setTurn] = useState(0);
  const at = Math.min(run.at, steps.length - 1);
  const step = steps[at];

  // Opening a word is what counts as having seen it.
  const seenNow = showEnd || !step.word || run.seen[step.n];
  useEffect(() => {
    if (!seenNow) change((r) => ({ ...r, seen: { ...r.seen, [step.n]: true } }));
  });

  // Right on the first try in the quick checks.
  const clean = items.filter((_, i) => run.marks[i]?.first !== false).length;
  const go = (i) => {
    hush();
    setShowEnd(false);
    setTurn((t) => t + 1);
    change((r) => ({ ...r, at: i }));
    window.scrollTo(0, 0);
  };
  const next = () => {
    if (at + 1 < steps.length) {
      go(at + 1);
      return;
    }
    const undone = steps.findIndex((x) => !['right', 'seen'].includes(stepState(run, x)));
    if (undone >= 0) {
      go(undone);
      return;
    }
    if (!run.finished) saveDone(lang, key, clean, items.length);
    change((r) => ({ ...r, finished: true }));
    setShowEnd(true);
  };
  const names = (x) => (x.word ? `${x.n + 1}, ${x.word.en ?? x.word.value}` : `Check of ${x.from + 1} to ${x.to}`);
  const bar = (here) => (
    <Steps
      items={steps.map((x) => ({ label: x.word ? x.n + 1 : 'Check', wide: Boolean(x.check), name: names(x), state: stepState(run, x) }))}
      at={here}
      onGo={go}
      label="Words and checks"
    />
  );
  if (showEnd) return <Finish unit={unit} act={act} lang={lang} right={clean} total={items.length} steps={bar(-1)} />;

  const common = { back: grade1Href(lang, unit.id), backTo: unit.title, title: act.title, lang, progress: at / steps.length, steps: bar(at) };
  if (step.check) {
    return (
      <Check
        key={`${at}-${turn}`}
        {...common}
        items={step.check}
        seed={run.seed + at}
        onMark={(i, ok) => change((r) => ({ ...r, marks: markStep(r.marks, step.from + i, ok) }))}
        onAll={() => change((r) => ({ ...r, checked: { ...r.checked, [step.g]: true } }))}
        onDone={next}
      />
    );
  }
  return (
    <Shell
      {...common}
      note={`${step.n + 1} of ${items.length}`}
      footer={
        <Foot>
          {at > 0 && (
            <button type="button" className="btn btn--ghost g1-btn" onClick={() => go(at - 1)}>
              Previous
            </button>
          )}
          <button type="button" className="btn g1-btn" onClick={next}>
            {steps[at + 1]?.check ? 'Quick check' : 'Next'}
          </button>
        </Foot>
      }
    >
      <Card key={`${at}-${turn}`} word={step.word} unit={unit} lang={lang} />
    </Shell>
  );
}

// The picture takes the room that the numbers above, the words below and the bar at the bottom
// leave free. The lesson itself is zoomed on big screens, so that is taken out again.
function usePictureSize(card, words) {
  const [size, setSize] = useState(170);
  useLayoutEffect(() => {
    const measure = () => {
      const zoom = card.current.currentCSSZoom || 1;
      const top = card.current.getBoundingClientRect().top + window.scrollY;
      const foot = document.querySelector('.g1-foot')?.offsetHeight || 80;
      const w = window.innerWidth;
      const beside = window.innerHeight < 520 && w >= 560;
      const below = beside ? 0 : words.current.getBoundingClientRect().height + 16 * zoom;
      const free = window.innerHeight - top - foot - below - 28 * zoom;
      const fit = Math.min(free / 1.12, w * (beside ? 0.32 : 0.62)) / zoom;
      setSize(Math.round(Math.max(120, Math.min(440, fit))));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [card, words]);
  return size;
}

function Card({ word, unit, lang }) {
  const text = show(word, lang);
  const card = useRef(null);
  const words = useRef(null);
  const size = usePictureSize(card, words);
  useEffect(() => {
    say(text, lang);
  }, [text, lang]);
  const note = noteFor(word, lang);
  const sound = word.kind === 'sound';
  const gap = sound && soundGap(word, lang);
  return (
    <div className="g1-card" ref={card}>
      <div className="g1-card__plate" data-plate={unit.plate} style={{ height: size * 1.12 }}>
        <Pic word={word} size={size} animate />
      </div>
      <div className="g1-card__words" ref={words}>
        <Say text={text} lang={lang} className="g1-word">
          {sound ? (
            <span lang={lang}>
              {gap.before}
              <mark>{gap.part}</mark>
              {gap.after}
            </span>
          ) : (
            <span lang={lang}>{text}</span>
          )}
        </Say>
        <p className="g1-card__en">{word.en ?? word.value}</p>
        {sound && (
          <p className="g1-card__note">
            <b>{word.letters}</b> sounds like {word.like}.
          </p>
        )}
        {note && <p className="g1-card__note">{note}</p>}
      </div>
    </div>
  );
}

function Check({ items, seed, lang, onMark, onAll, onDone, ...shell }) {
  const rand = rng(seed);
  const [queue, setQueue] = useState(() => shuffled(items, rand));
  const [laid] = useState(() => shuffled(items, rand));
  const [i, setI] = useState(0);
  const [miss, setMiss] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [hit, setHit] = useState(null);
  const [found, setFound] = useState([]);
  const word = queue[i];
  const done = !word;
  const sound = items[0].kind === 'sound';
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (word) say(show(word, lang), lang);
    // Asked again also when the same word comes up twice in a row.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, lang]);

  const pick = (w) => {
    if (done || hit) return;
    // Two words can read the same (French bonjour), so the text decides.
    if (show(w, lang) !== show(word, lang)) {
      setMiss(w);
      setDirty(true);
      onMark(items.indexOf(word), false);
      say(show(word, lang), lang);
      return;
    }
    setMiss(null);
    setHit(w.key);
    if (dirty) setQueue([...queue, word]);
    else {
      onMark(items.indexOf(word), true);
      setFound([...found, word.key]);
      if (found.length + 1 === items.length) onAll();
    }
    timer.current = window.setTimeout(() => {
      setHit(null);
      setDirty(false);
      setI((n) => n + 1);
    }, 650);
  };
  const left = items.length - found.length;

  return (
    <Shell
      {...shell}
      lang={lang}
      note="quick check"
      footer={
        <Foot>
          <p className={`g1-foot__hint${miss ? ' is-miss' : ''}`} aria-live="polite">
            {done
              ? 'All right. On to the next.'
              : miss
                ? `That one is ${show(miss, lang)}. Listen once more.`
                : hit && dirty
                  ? 'There it is. It comes up once more.'
                  : `${left} to find`}
          </p>
          {done && (
            <button type="button" className="btn g1-btn" onClick={onDone} autoFocus>
              Continue
            </button>
          )}
        </Foot>
      }
    >
      <h2 className="g1-ask">{sound ? 'Which letters are in the word you hear?' : 'Tap what you hear'}</h2>
      <div className="g1-hearrow">
        <BigSay onClick={() => word && say(show(word, lang), lang)} />
        {word && <Quiet key={i}>{show(word, lang)}</Quiet>}
      </div>
      <div className="g1-options g1-options--pics" data-count={items.length}>
        {laid.map((w) => (
          <button
            key={w.key}
            type="button"
            className={`g1-option${hit === w.key || done ? ' is-right' : ''}${miss?.key === w.key ? ' is-wrong' : ''}`}
            onClick={() => pick(w)}
            aria-label={w.kind === 'sound' ? w.letters : w.en ?? String(w.value)}
          >
            <Pic word={w} size={w.kind === 'sound' ? 104 : 100} />
            {/* Two people talking look much alike, so a phrase says what it means as well. */}
            {w.kind === 'phrase' && <small>{w.en}</small>}
          </button>
        ))}
      </div>
    </Shell>
  );
}

// The alphabet: a board of letters to tap, then eight letters to recognise.
export function Letters({ unit, act, lang }) {
  const key = actKey(unit, act);
  const all = lettersOf(lang);
  const [board, setBoard] = useSaved(lang, `${key}-board`, () => ({ heard: [], done: false }));
  const [on, setOn] = useState(null);

  if (board.done) {
    return (
      <Rounds
        unit={unit}
        act={act}
        lang={lang}
        build={letterRounds}
        prompt="Tap the letter you hear"
        extra={
          <button type="button" className="g1-quiet" onClick={() => setBoard((b) => ({ ...b, done: false }))}>
            See the alphabet again
          </button>
        }
      >
        {(r) => <LetterRound key={r.slot} {...r} lang={lang} />}
      </Rounds>
    );
  }
  const tap = (l) => {
    say(l[lang], lang);
    setOn(l);
    setBoard((b) => ({ ...b, heard: b.heard.includes(l.letter) ? b.heard : [...b.heard, l.letter] }));
  };
  return (
    <Shell
      back={grade1Href(lang, unit.id)}
      backTo={unit.title}
      title={act.title}
      lang={lang}
      note={`${board.heard.length} of ${all.length} heard`}
      progress={(board.heard.length / all.length) * 0.5}
      footer={
        <Foot>
          <p className="g1-foot__hint">Tap as many as you like</p>
          <button type="button" className="btn g1-btn" onClick={() => setBoard((b) => ({ ...b, done: true }))}>
            Name eight letters
          </button>
        </Foot>
      }
    >
      <div className="g1-abc__now" aria-live="polite">
        {on ? (
          <>
            <b>{on.letter}</b>
            <span>
              is called <i lang={lang}>{on.name}</i>
            </span>
            {letterWord(on.letter, lang) && (
              <span className="g1-abc__word">
                <Pic word={letterWord(on.letter, lang)} size={64} />
                <small lang={lang}>{show(letterWord(on.letter, lang), lang)}</small>
              </span>
            )}
          </>
        ) : (
          <span>Tap a letter to hear its name.</span>
        )}
      </div>
      <div className="g1-abc" lang={lang}>
        {all.map((l) => (
          <button
            key={l.letter}
            type="button"
            className={`${board.heard.includes(l.letter) ? 'is-heard' : ''}${on?.letter === l.letter ? ' is-on' : ''}`}
            onClick={() => tap(l)}
          >
            {l.letter}
            {board.heard.includes(l.letter) && <span className="sr-only">, heard</span>}
          </button>
        ))}
      </div>
    </Shell>
  );
}

function LetterRound({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const again = () => say(round.word[lang], lang);
  useEffect(() => {
    say(round.word[lang], lang);
  }, [round, lang]);
  return (
    <>
      <h2 className="g1-ask">Which letter is this?</h2>
      <div className="g1-hearrow">
        <BigSay onClick={again} />
        {!result && <Quiet>This letter is called {round.word.name}.</Quiet>}
      </div>
      <Choice
        big
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          const other = lettersOf(lang).find((l) => l.key === o.key);
          answer(ok, ok ? 'Right' : `It was ${round.word.letter}`, ok ? `${round.word.letter} is called ${round.word.name}.` : `${round.word.letter} is called ${round.word.name}. ${other.letter} is called ${other.name}.`);
          if (!ok) again();
        }}
      />
    </>
  );
}
