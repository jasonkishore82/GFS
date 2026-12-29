import { useEffect, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import { actKey, learnItems, letterRounds, letters as lettersOf, noteFor, rng, show, shuffled, soundGap } from './content.js';
import { Choice, Finish, Foot, Pic, Rounds, Say, Shell, BigSay } from './ui.jsx';
import { newSeed, saveDone, useSaved } from './store.js';
import { say } from './voice.js';

// Words come in small groups. After each group its pictures are laid out together and one word
// after another is said aloud: tap what you hear.
const groupsOf = (n) => {
  const out = [];
  for (let i = 0; i < n; ) {
    const left = n - i;
    const take = left <= 5 ? left : left === 6 ? 3 : 4;
    out.push([i, i + take]);
    i += take;
  }
  return out;
};

export default function Learn({ unit, act, lang }) {
  const key = actKey(unit, act);
  const items = learnItems(unit, act, lang);
  const [run, setRun, clearRun] = useSaved(lang, key, () => ({ seed: newSeed(), at: 0 }));
  const [end, setEnd] = useState(false);
  // One step for each word, and one step for each group's check.
  const steps = groupsOf(items.length).flatMap(([a, b]) => [
    ...items.slice(a, b).map((word, i) => ({ word, n: a + i + 1 })),
    { check: items.slice(a, b), id: a },
  ]);
  const at = Math.min(run.at, steps.length - 1);
  const step = steps[at];

  if (end) return <Finish unit={unit} act={act} lang={lang} right={items.length} total={items.length} />;

  const next = () => {
    if (at + 1 < steps.length) {
      setRun((r) => ({ ...r, at: at + 1 }));
      return;
    }
    saveDone(lang, key, items.length, items.length);
    clearRun();
    setEnd(true);
  };
  const common = { back: grade1Href(unit.id), title: act.title, lang, progress: at / steps.length };

  if (step.check) return <Check key={at} {...common} items={step.check} seed={run.seed + at} onDone={next} />;
  return (
    <Shell
      {...common}
      note={`${step.n} of ${items.length}`}
      footer={
        <Foot>
          {at > 0 && (
            <button type="button" className="btn btn--ghost g1-btn" onClick={() => setRun((r) => ({ ...r, at: at - 1 }))}>
              Back
            </button>
          )}
          <button type="button" className="btn g1-btn" onClick={next}>
            {steps[at + 1]?.check ? 'Quick check' : 'Next'}
          </button>
        </Foot>
      }
    >
      <Card key={at} word={step.word} unit={unit} lang={lang} />
    </Shell>
  );
}

function Card({ word, unit, lang }) {
  const text = show(word, lang);
  useEffect(() => {
    say(text, lang);
  }, [text, lang]);
  const note = noteFor(word, lang);
  const sound = word.kind === 'sound';
  const gap = sound && soundGap(word, lang);
  return (
    <div className="g1-card">
      <div className="g1-card__plate plate-like" data-plate={unit.plate}>
        <Pic word={word} size={sound ? 220 : 190} animate />
      </div>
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
  );
}

function Check({ items, seed, lang, onDone, ...shell }) {
  const rand = rng(seed);
  const [asked] = useState(() => shuffled(items, rand));
  const [laid] = useState(() => shuffled(items, rand));
  const [i, setI] = useState(0);
  const [miss, setMiss] = useState(null);
  const [found, setFound] = useState([]);
  const word = asked[i];
  const done = !word;
  const sound = items[0].kind === 'sound';

  useEffect(() => {
    if (word) say(show(word, lang), lang);
  }, [word, lang]);

  const pick = (w) => {
    if (done || found.includes(w.key)) return;
    if (w.key === word.key || show(w, lang) === show(word, lang)) {
      setMiss(null);
      setFound([...found, w.key]);
      // Two words can sound the same (French bonjour): the other one is asked next.
      if (w.key !== word.key) asked.splice(asked.indexOf(w), 1, word);
      window.setTimeout(() => setI((n) => n + 1), 550);
    } else {
      setMiss(w);
      say(show(word, lang), lang);
    }
  };

  return (
    <Shell
      {...shell}
      lang={lang}
      note="quick check"
      footer={
        <Foot>
          <p className={`g1-foot__hint${miss ? ' is-miss' : ''}`} aria-live="polite">
            {done ? 'That group is done.' : miss ? `That one is ${show(miss, lang)}. Listen once more.` : `${items.length - found.length} to find`}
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
      <BigSay onClick={() => word && say(show(word, lang), lang)} />
      <div className="g1-options g1-options--pics" data-count={items.length}>
        {laid.map((w) => (
          <button
            key={w.key}
            type="button"
            className={`g1-option${found.includes(w.key) ? ' is-right' : ''}${miss?.key === w.key ? ' is-wrong' : ''}`}
            onClick={() => pick(w)}
            aria-label={w.kind === 'sound' ? w.letters : w.en ?? String(w.value)}
          >
            <Pic word={w} size={w.kind === 'sound' ? 104 : 92} />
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
  const [board, setBoard, clearBoard] = useSaved(lang, `${key}-board`, () => ({ heard: [], done: false }));
  const [on, setOn] = useState(null);

  if (board.done) {
    return (
      <Rounds unit={unit} act={act} lang={lang} build={letterRounds} prompt="Tap the letter you hear">
        {(r) => <LetterRound key={r.slot} {...r} lang={lang} onLeave={clearBoard} />}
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
      back={grade1Href(unit.id)}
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
          </button>
        ))}
      </div>
    </Shell>
  );
}

function LetterRound({ round, result, answer, rounds, at, lang, onLeave }) {
  const [picked, setPicked] = useState(null);
  const again = () => say(round.word[lang], lang);
  useEffect(() => {
    say(round.word[lang], lang);
  }, [round, lang]);
  useEffect(() => {
    if (result && at >= rounds.length - 1) onLeave();
  }, [result, at, rounds.length, onLeave]);
  return (
    <>
      <h2 className="g1-ask">Which letter is this?</h2>
      <BigSay onClick={again} />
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
