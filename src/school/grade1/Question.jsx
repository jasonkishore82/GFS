import { useEffect, useRef } from 'react';
import { SPECIAL_LETTERS } from '../../lib/answer.js';
import { gapOf, quietText } from './content.js';
import { BigSay, Choice, Pad, Pic, Quiet, Tiles } from './ui.jsx';
import { CountPics, GapWord, MixPots } from './Games.jsx';
import { hush, say, sayAll } from './voice.js';

// One question of a unit check, the written classwork or the Grade 1 test. The answer lives with
// whoever shows it: `value` and `put`. Once it is marked, `result` locks it and shows the right one.
export default function Question({ q, value, put, lang, result, onEnter }) {
  const play = () => (q.sayAll ? sayAll(q.sayAll, lang, { gap: 420 }) : q.say && say(q.say, lang));
  useEffect(() => {
    hush();
    play();
    // Only when the question appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Enter checks a picked answer, so a question can be done from the keyboard alone.
  const enter = useRef(null);
  enter.current = q.options && value !== undefined && !result ? onEnter : null;
  useEffect(() => {
    const onKey = (e) => {
      const on = document.activeElement;
      if (e.key !== 'Enter' || !enter.current || /^(A|INPUT|TEXTAREA)$/.test(on?.tagName) || (on?.tagName === 'BUTTON' && !on.closest('.g1-options'))) return;
      e.preventDefault();
      enter.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const state = result ? (result.ok ? 'is-right' : 'is-wrong') : '';
  return (
    <div className="g1-paper">
      <h2 className={`g1-ask${q.long ? ' g1-ask--long' : ''}`}>{q.prompt}</h2>
      {(q.say || q.sayAll) && (
        <div className="g1-hearrow">
          <BigSay onClick={play} />
          {!q.show && !result && <Quiet>{quietText(q, lang)}</Quiet>}
        </div>
      )}
      {q.icon && q.kind === 'choice' && (
        <div className="g1-paper__pic">
          <Pic word={{ icon: q.icon }} size={96} />
        </div>
      )}
      {q.text && <p className={`g1-paper__text${q.mode === 'figure' ? ' g1-paper__text--figure' : ''}`}>{q.text}</p>}
      {q.picture && (
        <div className="g1-paper__pic">
          <Pic word={q.picture} size={132} />
          {q.caption && <span>{q.caption}</span>}
        </div>
      )}
      {q.show && (
        <p className="g1-paper__show" lang={lang}>
          {q.kind === 'article' && <span className="g1-article__gap" />} {q.show}
        </p>
      )}
      {q.kind === 'mix' && <MixPots a={q.a} b={q.b} lang={lang} result={result} />}
      {q.kind === 'count' && <CountPics icon={q.icon} n={q.n} />}
      {q.kind === 'gap' && <GapWord sound={q.sound} lang={lang} filled={Boolean(result)} state={state} />}
      {q.kind === 'spell' && (
        <p className="g1-spell__article" lang={lang}>
          {q.article}
        </p>
      )}
      {q.kind === 'type' && <Write q={q} value={value || ''} put={put} lang={lang} result={result} state={state} onEnter={onEnter} />}
      {q.options && (
        <Choice
          options={q.options}
          lang={q.long && !q.options.some((o) => /[^\x00-\x7f]/.test(o.text)) ? undefined : lang}
          as={q.as}
          picked={value}
          answers={result ? [q.answer] : undefined}
          big={!q.long && q.options.every((o) => o.text)}
          onPick={(o) => put(o.key)}
        />
      )}
      {(q.kind === 'order' || q.kind === 'spell') && (
        <Tiles tiles={q.tiles} placed={value || []} letters={q.kind === 'spell'} lang={lang} onChange={put} disabled={Boolean(result)} state={state} />
      )}
      {q.kind === 'pad' && (
        <>
          <output className={`g1-sum__out g1-sum__out--alone ${state}`}>{value || ' '}</output>
          <Pad value={value || ''} onChange={put} onEnter={onEnter} disabled={Boolean(result)} />
        </>
      )}
    </div>
  );
}

// The letters an English keyboard lacks, put in where the cursor is.
export function LetterKeys({ field, value, put, lang, disabled = false }) {
  const add = (letter) => {
    const el = field.current;
    const at = el.selectionStart ?? value.length;
    put(value.slice(0, at) + letter + value.slice(el.selectionEnd ?? at));
    el.focus();
    window.requestAnimationFrame(() => el.setSelectionRange(at + letter.length, at + letter.length));
  };
  return (
    <div className="g1-write__letters" role="group" aria-label="Special letters">
      {SPECIAL_LETTERS[lang]
        .filter((l) => l === l.toLowerCase())
        .map((l) => (
          <button key={l} type="button" disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={() => add(l)}>
            {l}
          </button>
        ))}
    </div>
  );
}

// A line to write on. For a gap, the line sits inside its sentence.
function Write({ q, value, put, lang, result, state, onEnter }) {
  const field = useRef(null);
  const gap = q.mode === 'gap' && gapOf(q.item, lang);
  const input = (
    <input
      ref={field}
      className={`g1-write__line ${state}`}
      type="text"
      value={value}
      lang={lang}
      autoFocus={window.matchMedia('(hover: hover)').matches}
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      enterKeyHint="done"
      readOnly={Boolean(result)}
      aria-label={gap ? 'The missing word' : 'Your answer'}
      style={gap ? { width: `${Math.max(q.answer.length + 2, 5)}ch` } : undefined}
      onChange={(e) => put(e.target.value)}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' || !value.trim() || result) return;
        e.preventDefault();
        e.stopPropagation();
        // On the last question of the test there is nothing to go on to: put the phone's keyboard away.
        if (onEnter) onEnter();
        else e.currentTarget.blur();
      }}
    />
  );
  return (
    <div className="g1-write">
      {gap ? (
        <p className="g1-write__gap" lang={lang}>
          {gap.before}
          {input}
          {gap.after}
        </p>
      ) : (
        input
      )}
      <LetterKeys field={field} value={value} put={put} lang={lang} disabled={Boolean(result)} />
    </div>
  );
}
