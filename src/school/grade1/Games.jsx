import { useEffect, useMemo, useRef, useState } from 'react';
import { grade1Href } from '../../lib/router.js';
import Doodle from '../../components/Doodle.jsx';
import Owl from '../../components/Owl.jsx';
import InkPerson from '../../ink/InkPerson.jsx';
import InkPortrait, { FigurePaused } from '../../ink/InkPortrait.jsx';
import { BODY_MAN } from '../../ink/people.js';
import { SpeakerIcon } from '../../components/Icons.jsx';
import {
  ARTICLES,
  ARTICLE_TIPS,
  monsterOrders,
  TREE,
  actKey,
  articleRounds,
  chatRounds,
  countRounds,
  gapRounds,
  letters as lettersOf,
  MEN,
  liftRounds,
  matchBoards,
  mixRounds,
  nameRounds,
  number,
  SHELF,
  orderRounds,
  packRounds,
  paintRounds,
  riddleRounds,
  rng,
  show,
  shuffled,
  situationRounds,
  soundGap,
  spellRounds,
  sumRounds,
  touchParts,
  touchRounds,
  treeRounds,
  words,
  digitWord,
  group,
  phoneRounds,
} from './content.js';
import { BigSay, BodyPic, Choice, Finish, Foot, InLanguage, Pad, Pic, Pot, Quiet, Rounds, Say, Shell, Tiles, means } from './ui.jsx';
import { newSeed, saveDone, useSaved } from './store.js';
import { say, sayAll } from './voice.js';
import { Monster, Scene } from './art.jsx';

// ---------- Greetings ----------

export function Situations(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={situationRounds} prompt="Pick the phrase that fits">
      {(r) => <Situation key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function Situation({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <div className="g1-moment">
        <span className="g1-moment__pic">
          <Pic word={{ icon: round.icon }} size={104} />
        </span>
        <h2>{round.text}</h2>
      </div>
      <Choice
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          say(show(ok ? o.word : round.word, lang), lang);
          answer(ok, ok ? 'That fits' : `Better: ${show(round.word, lang)}`, ok ? means(round.word, lang) : means(o.word, lang));
        }}
      />
    </>
  );
}

export function Chat(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={chatRounds(props.act.chats)} prompt="Pick your reply">
      {(r) => <ChatTurn key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function ChatTurn({ round, rounds, index, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const [english, setEnglish] = useState(false);
  const text = round.says[lang];
  const bottom = useRef(null);
  const man = round.says.voice === 'man';
  useEffect(() => {
    say(man ? { text, man } : text, lang);
  }, [text, man, lang]);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: 'nearest' });
  }, [result]);
  // What was said before in this chat.
  const before = rounds.slice(0, index).filter((x) => x.scene === round.scene);
  const reply = result && round.options.find((o) => (result.ok ? o.key === picked : o.key === round.answers[0]));
  return (
    <div className="g1-chat">
      <div className="g1-chat__top">
        <p className="g1-chat__scene">{round.chat.scene}</p>
        <button type="button" className="g1-quiet" aria-pressed={english} onClick={() => setEnglish(!english)}>
          {english ? 'Hide the English' : 'Show the English'}
        </button>
      </div>
      <ol className="g1-chat__log">
        {before.slice(-1).map((b) => (
          <li key={b.says.id} className="g1-chat__past">
            <Bubble row={b.says} lang={lang} who={round.chat.who} english={english} quiet />
            <Bubble row={b.options.find((o) => o.key === b.answers[0]).word} lang={lang} me english={english} quiet />
          </li>
        ))}
        <li>
          <Bubble row={round.says} lang={lang} who={round.chat.who} english={english || Boolean(result)} />
          {result && !result.ok && picked && <Bubble row={round.options.find((o) => o.key === picked).word} lang={lang} me struck english />}
          {reply && <Bubble row={reply.word} lang={lang} me english />}
        </li>
      </ol>
      <div ref={bottom}>
        {!result && (
          <Choice
            options={round.options}
            lang={lang}
            picked={picked}
            onPick={(o) => {
              setPicked(o.key);
              const ok = round.answers.includes(o.key);
              const good = round.options.find((x) => x.key === round.answers[0]).word;
              say(show(ok ? o.word : good, lang), lang);
              answer(ok, ok ? 'Good reply' : `Better: ${show(good, lang)}`, means(o.word, lang));
            }}
          />
        )}
      </div>
    </div>
  );
}
function Bubble({ row, lang, who, me = false, quiet = false, struck = false, english = false }) {
  return (
    <div className={`g1-bubble${me ? ' g1-bubble--me' : ''}${quiet ? ' is-quiet' : ''}${struck ? ' is-struck' : ''}`}>
      {who && (
        <span className="g1-bubble__face">
          <InkPerson id={who} size={56} />
        </span>
      )}
      <Say text={show(row, lang)} man={row.voice === 'man'} lang={lang} className="g1-bubble__text">
        <span>
          <b lang={lang}>{struck ? <s>{show(row, lang)}</s> : show(row, lang)}</b>
          {english && <small>{row.en}</small>}
        </span>
      </Say>
    </div>
  );
}

export function Order(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={orderRounds(props.unit.id)}>
      {(r) => <OrderRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function OrderRound({ round, result, answer, lang, foot }) {
  const [placed, setPlaced] = useState([]);
  const check = () => {
    const given = placed.map((t) => round.all[t]).join(' ');
    const ok = given === round.parts.join(' ');
    say(round.row[lang], lang);
    answer(ok, ok ? 'In order' : round.row[lang], ok ? null : 'Listen to it now. Then try it once more later.');
  };
  return (
    <>
      <h2 className="g1-ask">{round.row.en}</h2>
      <p className="g1-small g1-spare">One word is left over.</p>
      <Tiles tiles={round.all} placed={placed} onChange={setPlaced} lang={lang} disabled={Boolean(result)} state={result ? (result.ok ? 'is-right' : 'is-wrong') : ''} />
      {foot(
        <button type="button" className="btn g1-btn" disabled={placed.length < round.parts.length} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}

// ---------- Colours ----------

const ITEM_NAMES = { path: 'garden path' };
export function Paint(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={paintRounds} prompt="Tap a pot to paint">
      {(r) => <PaintRound {...r} lang={lang} />}
    </Rounds>
  );
}
function PaintRound({ round, rounds, isGreen, result, answer, lang, slot }) {
  const text = show(round.word, lang);
  useEffect(() => {
    say(text, lang);
  }, [slot, text, lang]);
  const colours = {};
  rounds.forEach((x, i) => {
    if (isGreen(i)) colours[x.item] = x.word.hex;
  });
  delete colours[round.item];
  const [wrongHex, setWrongHex] = useState(null);
  useEffect(() => setWrongHex(null), [slot]);
  if (result) colours[round.item] = wrongHex || round.word.hex;
  return (
    <div className="g1-paint">
      <h2 className="g1-ask g1-ask--row">
        Paint the {ITEM_NAMES[round.item] || round.item}
        <Say text={text} lang={lang} className="g1-say g1-say--word">
          <span lang={lang}>{text}</span>
        </Say>
      </h2>
      <Scene colours={colours} active={result ? null : round.item} />
      <div className="g1-pots" role="group" aria-label="Paint pots">
        {words.colours.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-label={c.en}
            disabled={Boolean(result)}
            className={result && c.key === round.word.key ? 'is-right' : ''}
            onClick={() => {
              const ok = c.key === round.word.key;
              if (!ok) setWrongHex(c.hex);
              answer(ok, ok ? 'Painted' : `That was ${show(c, lang)}`, ok ? means(round.word, lang) : `${means(c, lang)} ${means(round.word, lang)}`);
              say(text, lang);
            }}
          >
            <Pot hex={c.hex} size={50} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Memory({ unit, act, lang }) {
  const key = actKey(unit, act);
  const [run, setRun, clearRun] = useSaved(lang, key, () => ({ seed: newSeed(), found: [], turns: 0 }));
  const [open, setOpen] = useState([]);
  const [end, setEnd] = useState(null);
  const again = () => {
    setRun({ seed: newSeed(), found: [], turns: 0 });
    setEnd(null);
  };
  const cards = useMemo(() => {
    const rand = rng(run.seed);
    const six = shuffled(words.colours, rand).slice(0, 6);
    return shuffled(six.flatMap((w) => [{ id: `${w.key}-pot`, w }, { id: `${w.key}-word`, w, text: true }]), rand);
  }, [run.seed]);
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (end) return <Finish unit={unit} act={act} lang={lang} right={6} total={null} line={`All six pairs in ${end} turns. Fewer than 12 is quick work.`} onAgain={again} />;

  const all = run.found.length === 6;
  const flip = (c) => {
    if (open.length === 2 || open.includes(c.id) || run.found.includes(c.w.key)) return;
    if (c.text) say(show(c.w, lang), lang);
    const now = [...open, c.id];
    setOpen(now);
    if (now.length < 2) return;
    const [a, b] = now.map((id) => cards.find((x) => x.id === id));
    const pair = a.w.key === b.w.key;
    if (pair) say(show(a.w, lang), lang);
    setRun((r) => ({ ...r, turns: r.turns + 1, found: pair ? [...r.found, a.w.key] : r.found }));
    timer.current = window.setTimeout(() => setOpen([]), pair ? 450 : 1300);
  };
  return (
    <Shell
      back={grade1Href(lang, unit.id)}
      backTo={unit.title}
      title={act.title}
      lang={lang}
      note={`${run.turns} ${run.turns === 1 ? 'turn' : 'turns'}`}
      progress={run.found.length / 6}
      footer={
        <Foot>
          <p className="g1-foot__hint" aria-live="polite">
            {all ? 'All six pairs found' : `${6 - run.found.length} ${run.found.length === 5 ? 'pair' : 'pairs'} left`}
          </p>
          {all && (
            <button
              type="button"
              className="btn g1-btn"
              autoFocus
              onClick={() => {
                saveDone(lang, key, 6, 6);
                clearRun();
                setEnd(run.turns);
              }}
            >
              Finish
            </button>
          )}
        </Foot>
      }
    >
      <h2 className="g1-ask">Find each pot and its name</h2>
      <div className="g1-memory">
        {cards.map((c, i) => {
          const found = run.found.includes(c.w.key);
          const up = found || open.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              className={`g1-flip${up ? ' is-up' : ''}${found ? ' is-found' : ''}`}
              onClick={() => flip(c)}
              aria-label={up ? (c.text ? show(c.w, lang) : `${c.w.en} paint`) : `Card ${i + 1}, face down`}
            >
              <span className="g1-flip__in">
                <span className="g1-flip__back" aria-hidden="true">
                  <svg viewBox="0 0 40 40" width="30" height="30">
                    <circle cx="13" cy="20" r="9" />
                    <circle cx="27" cy="20" r="9" />
                    <circle cx="13" cy="20" r="3.4" className="dot" />
                    <circle cx="27" cy="20" r="3.4" className="dot" />
                    <path d="M16 27 H24 L20 34 Z" fill="#f2736d" />
                  </svg>
                </span>
                <span className="g1-flip__front" aria-hidden="true">
                  {up && (c.text ? <b lang={lang}>{show(c.w, lang)}</b> : <Pot hex={c.w.hex} size={62} />)}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

export function Mix(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={mixRounds} prompt="Pick the colour you get">
      {(r) => <MixRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
export function MixPots({ a, b, lang, result }) {
  return (
    <div className="g1-mix">
      {[a, b].map((c, i) => (
        <div key={c.key} className="g1-mix__pot">
          <Pot hex={c.hex} size={92} open={Boolean(result)} />
          <Say text={show(c, lang)} lang={lang} className="g1-say g1-say--word">
            <span lang={lang}>{show(c, lang)}</span>
          </Say>
          {i === 0 && <span className="g1-mix__plus" aria-label="and">+</span>}
        </div>
      ))}
    </div>
  );
}
function MixRound({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <h2 className="g1-ask">Read the two lids. What comes out?</h2>
      <MixPots a={round.a} b={round.b} lang={lang} result={result} />
      <div className="g1-mix__out" style={{ '--out': result ? round.word.hex : 'transparent' }} aria-hidden="true" />
      <Choice
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          say(show(round.word, lang), lang);
          const sum = `${round.a.en} and ${round.b.en} make ${round.word.en}`;
          answer(ok, ok ? 'Mixed' : `You get ${show(round.word, lang)}`, `${sum.charAt(0).toUpperCase()}${sum.slice(1)}.${ok ? '' : ` ${means(o.word, lang)}`}`);
        }}
      />
    </>
  );
}

// ---------- Numbers ----------

export function CountPics({ icon, n }) {
  const size = n > 15 ? 44 : n > 10 ? 50 : 56;
  return (
    <div className="g1-count" style={{ '--w': `${size}px`, '--cols': Math.min(n, 5) }}>
      {Array.from({ length: n }, (_, i) => (
        <Doodle key={i} id={icon} size={size} index={i} />
      ))}
    </div>
  );
}
export function Count(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={countRounds} prompt="They stand in rows of five">
      {(r) => <CountRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function CountRound({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const n = round.word.value;
  return (
    <>
      <h2 className="g1-ask">How many {round.plural}?</h2>
      <CountPics icon={round.icon} n={n} />
      <Choice
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          say(show(round.word, lang), lang);
          answer(ok, ok ? `${n}, counted` : `There are ${n}: ${show(round.word, lang)}`, ok ? null : means(o.word, lang));
        }}
      />
    </>
  );
}

export function Lift(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={liftRounds} prompt="Tap the floor you hear">
      {(r) => <LiftRound {...r} lang={lang} />}
    </Rounds>
  );
}
function LiftRound({ round, result, answer, lang, slot }) {
  const [floor, setFloor] = useState(1);
  const [read, setRead] = useState(false);
  const text = show(round.word, lang);
  const man = MEN.includes(round.who);
  useEffect(() => {
    setRead(false);
    say({ text, man }, lang);
  }, [slot, text, man, lang]);
  const go = (f) => {
    if (result) return;
    setFloor(f);
    const ok = f === round.word.value;
    say({ text, man }, lang);
    answer(ok, ok ? `Floor ${f}` : `This is floor ${f}, ${show(number(f), lang)}`, ok ? means(round.word, lang) : `Your passenger asked for ${text}, floor ${round.word.value}.`);
  };
  return (
    <div className="g1-lift">
      <div className="g1-lift__who">
        <span className="g1-lift__face">
          <InkPerson id={round.who} size={76} />
        </span>
        <div>
          <h2 className="g1-ask">Which floor?</h2>
          <div className="g1-lift__say">
            <Say text={text} man={man} lang={lang} className="g1-say g1-say--word">
              <span lang={lang}>{read || result ? text : 'Listen'}</span>
            </Say>
            {!read && !result && (
              <button type="button" className="g1-quiet" onClick={() => setRead(true)}>
                Read it
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="g1-lift__house">
        <div className="g1-shaft" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className={20 - i === floor ? 'is-here' : ''}>
              {(20 - i) % 5 === 0 || i === 19 ? 20 - i : ''}
            </span>
          ))}
          <i style={{ transform: `translateY(${(20 - floor) * 100}%)` }} />
        </div>
        <div className="g1-panel" role="group" aria-label="Lift buttons">
          {Array.from({ length: 20 }, (_, i) => i + 1).map((f) => (
            <button
              key={f}
              type="button"
              disabled={Boolean(result)}
              className={`${result && f === round.word.value ? 'is-right' : ''}${result && !result.ok && f === floor ? ' is-wrong' : ''}`}
              onClick={() => go(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Sums(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={sumRounds}>
      {(r) => <SumRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function SumRound({ round, result, answer, lang, foot }) {
  const [value, setValue] = useState('');
  const { a, b, minus, word } = round;
  const check = () => {
    const ok = Number(value) === word.value;
    // The whole sum, aloud: drei plus vier ist sieben.
    const [plus, less, is] = ['plus', 'minus', 'is'].map((k) => group('sum-words').find((x) => x.id === `sum-${k}`)[lang]);
    const whole = [show(a, lang), minus ? less : plus, show(b, lang), is, show(word, lang)];
    sayAll(whole, lang, { gap: 60 });
    answer(ok, ok ? whole.join(' ') : `${word.value}, ${show(word, lang)}`, `${ok ? '' : `${whole.join(' ')}. `}${a.value} ${minus ? 'minus' : 'plus'} ${b.value} is ${word.value}.`);
  };
  return (
    <>
      <div className="g1-sum">
        <Say text={show(a, lang)} lang={lang} className="g1-sum__n">
          <span lang={lang}>{show(a, lang)}</span>
        </Say>
        <b aria-label={minus ? 'minus' : 'plus'}>{minus ? '−' : '+'}</b>
        <Say text={show(b, lang)} lang={lang} className="g1-sum__n">
          <span lang={lang}>{show(b, lang)}</span>
        </Say>
        <b aria-label="equals">=</b>
        <output className={`g1-sum__out${result ? (result.ok ? ' is-right' : ' is-wrong') : ''}`}>{value || ' '}</output>
      </div>
      <Pad value={value} onChange={setValue} onEnter={check} disabled={Boolean(result)} />
      {foot(
        <button type="button" className="btn g1-btn" disabled={!value} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}

// A number is read out digit by digit, zero among them, and written down.
export function Phone(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={phoneRounds}>
      {(r) => <PhoneRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function PhoneRound({ round, result, answer, lang, foot }) {
  const [value, setValue] = useState('');
  const play = () => sayAll(round.spoken, lang, { gap: 380 });
  useEffect(() => {
    sayAll(round.spoken, lang, { gap: 380 });
  }, [round, lang]);
  const full = value.length === round.number.length;
  const check = () => {
    if (!full) return;
    const ok = value === round.number;
    answer(ok, ok ? 'Right number' : `It is ${[...round.number].join(' ')}`, ok ? null : `You heard: ${round.spoken.join(', ')}`);
    if (!ok) play();
  };
  return (
    <>
      <h2 className="g1-ask">Write down the phone number</h2>
      <p className="g1-small g1-phone__zero">
        {round.number.length} digits. Zero is <Say text={digitWord(0, lang)} lang={lang} className="g1-tag"><span lang={lang}>{digitWord(0, lang)}</span></Say>
      </p>
      <div className="g1-hearrow">
        <BigSay onClick={play} />
        {!result && <Quiet>{round.spoken.join(', ')}</Quiet>}
      </div>
      <output className={`g1-sum__out g1-sum__out--alone g1-phone${result ? (result.ok ? ' is-right' : ' is-wrong') : ''}`} aria-label="The number so far">
        {value || ' '}
      </output>
      <Pad value={value} onChange={setValue} onEnter={check} disabled={Boolean(result)} max={round.number.length} />
      {foot(
        <button type="button" className="btn g1-btn" disabled={!full} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}

// ---------- Family ----------

const ROW = 33.4;
export function Tree(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={treeRounds} prompt="Tap the right person">
      {(r) => <TreeRound {...r} lang={lang} />}
    </Rounds>
  );
}
function TreeRound({ round, rounds, isGreen, result, answer, lang, slot }) {
  const [picked, setPicked] = useState(null);
  const text = show(round.word, lang);
  useEffect(() => {
    setPicked(null);
    say(text, lang);
  }, [slot, text, lang]);
  const named = new Set(rounds.filter((x, i) => isGreen(i)).map((x) => x.en));
  if (!result) named.delete(round.en);
  if (result) named.add(round.en);
  return (
    <div className="g1-tree">
      <h2 className="g1-ask g1-ask--row">
        Who is
        <Say text={text} lang={lang} className="g1-tag">
          <span lang={lang}>{text}</span>
        </Say>
        ?
      </h2>
      <div className="g1-tree__stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M28 15 H54 M41 15 V37 M12 48 V37 H62 V48 M36 37 V48 M62 48 H87 M75 48 V71 M26 82 V71 H82 V82 M54 71 V82" />
        </svg>
        {TREE.map((p) => {
          const w = words.family.find((x) => x.en === p.en);
          const has = named.has(p.en);
          const right = result && p.en === round.en;
          const wrong = result && !result.ok && picked === p.en;
          return (
            <button
              key={p.en}
              type="button"
              disabled={Boolean(result) || has}
              className={`g1-frame${right ? ' is-right' : ''}${wrong ? ' is-wrong' : ''}${has ? ' has-name' : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y * ROW}%` }}
              aria-label={has ? `${p.en}: ${show(w, lang)}` : `Portrait: ${p.en}`}
              onClick={() => {
                setPicked(p.en);
                const ok = p.en === round.en;
                say(text, lang);
                answer(ok, ok ? 'Named' : `That is your ${p.en}`, means(round.word, lang));
              }}
            >
              <span className="g1-frame__pic">
                <InkPerson id={p.en} size={62} />
              </span>
              <span className="g1-frame__name" lang={lang}>
                {has ? show(w, lang) : ''}
              </span>
            </button>
          );
        })}
        <div className="g1-frame g1-frame--me" style={{ left: '54%', top: `${2 * ROW}%` }}>
          <span className="g1-frame__pic">
            <InkPerson id="kid" size={62} />
          </span>
          <span className="g1-frame__name">you</span>
        </div>
      </div>
    </div>
  );
}

export function Riddles(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={riddleRounds} prompt="Pick the relative">
      {(r) => <Riddle key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function Riddle({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  return (
    <>
      <div className="g1-riddle">
        <div className={`g1-riddle__frame${result ? ' is-open' : ''}`}>{result ? <Pic word={round.word} size={132} /> : <b aria-hidden="true">?</b>}</div>
        <InLanguage said={round.said} en={round.text} lang={lang} open={Boolean(result)} />
      </div>
      <Choice
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          say(show(round.word, lang), lang);
          answer(ok, ok ? 'Solved' : `It is ${show(round.word, lang)}`, ok ? means(round.word, lang) : means(o.word, lang));
        }}
      />
    </>
  );
}

export function Articles(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={articleRounds} prompt="Pick the article">
      {(r) => <ArticleRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function ArticleRound({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const full = show(round.word, lang);
  return (
    <>
      <div className="g1-article">
        <div className="g1-article__pic">
          <Pic word={round.word} size={150} />
        </div>
        <h2 lang={lang}>
          <span className={`g1-article__gap${result ? ' is-full' : ''}`}>{result ? round.article : ''}</span>
          {round.article === "l'" && result ? '' : ' '}
          {round.noun}
        </h2>
        <p>{round.word.en}</p>
      </div>
      <Choice
        big
        options={ARTICLES[lang].map((a) => ({ key: a, text: a }))}
        lang={lang}
        picked={picked}
        answers={result ? [round.article] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.article;
          say(full, lang);
          answer(ok, ok ? full : `It is ${full}`, ARTICLE_TIPS[lang][round.article]);
        }}
      />
    </>
  );
}

// ---------- Body ----------

export function Touch(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={touchRounds}>
      {(r) => <TouchRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function TouchRound({ round, result, answer, lang, foot }) {
  const [picked, setPicked] = useState(null);
  const stage = useRef(null);
  const { word, fox } = round;
  const text = show(word, lang);
  useEffect(() => {
    say(text, lang);
  }, [text, lang]);
  const full = word.view === 'body';
  const box = full ? { x: -40, y: 170, w: 320, h: 378 } : { x: 0, y: 0, w: 240, h: 250 };
  const parts = touchParts(word.view);
  const choose = (p) => {
    if (result) return;
    setPicked(p.en);
    say(text, lang);
    if (fox) answer(false, 'That was the fox', 'Only move when Finneas says so.');
    else if (p.key === word.key) answer(true, 'Touched', means(word, lang));
    else answer(false, `That is ${show(p, lang)}`, means(word, lang));
  };
  const still = () => {
    setPicked('still');
    if (fox) answer(true, 'Well spotted', `The fox said it, so you stay still. ${means(word, lang)}`);
    else answer(false, 'Finneas did say it', means(word, lang));
  };
  // The dots are small, so a tap goes to the nearest one.
  const near = (e) => {
    const r = stage.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * box.w + box.x;
    const y = ((e.clientY - r.top) / r.height) * box.h + box.y;
    const best = parts.map((p) => [Math.hypot(p.point[0] - x, p.point[1] - y), p]).sort((a, b) => a[0] - b[0])[0];
    if (best[0] < (full ? 46 : 30)) choose(best[1]);
  };
  return (
    <div className="g1-touch">
      <div className="g1-touch__who">
        {fox ? <Doodle id="animal-fox" size={64} /> : <Owl size={64} label="" />}
        <div>
          <p>{fox ? 'The fox says: touch' : 'Finneas says: touch'}</p>
          <Say text={text} lang={lang} className="g1-say g1-say--word">
            <span lang={lang}>{text}</span>
          </Say>
        </div>
      </div>
      <div ref={stage} className={`g1-man g1-man--${word.view}`} style={{ aspectRatio: `${box.w} / ${box.h}` }} onClick={near}>
        <div className="g1-man__pic" style={{ top: full ? `${(-(box.y + 4) / box.h) * 100}%` : 0 }}>
          <FigurePaused.Provider value={true}>
            <InkPortrait body={full ? 'full' : 'bust'} mood="idle" label={false} follow={false} size={1000} style={{ width: '100%' }} {...BODY_MAN} />
          </FigurePaused.Provider>
        </div>
        {parts.map((p) => {
          const right = result && p.key === word.key && !fox;
          const wrong = result && !result.ok && picked === p.en;
          return (
            <button
              key={p.key}
              type="button"
              disabled={Boolean(result)}
              className={`g1-dot${right ? ' is-right' : ''}${wrong ? ' is-wrong' : ''}`}
              style={{ left: `${((p.point[0] - box.x) / box.w) * 100}%`, top: `${((p.point[1] - box.y) / box.h) * 100}%` }}
              aria-label={p.en}
              onClick={(e) => {
                e.stopPropagation();
                if (e.detail === 0) choose(p);
                else near(e);
              }}
            />
          );
        })}
      </div>
      {foot(
        <button type="button" className="btn btn--ghost g1-btn" onClick={still}>
          Stay still
        </button>,
      )}
    </div>
  );
}

const PARTS = [
  ['eyes', 'Eyes', 6],
  ['ears', 'Ears', 4],
  ['noses', 'Noses', 3],
  ['mouths', 'Mouths', 3],
  ['arms', 'Arms', 6],
  ['legs', 'Legs', 6],
];
const BARE = { colour: null, eyes: 0, ears: 0, noses: 0, mouths: 0, arms: 0, legs: 0 };
const monsterRounds = (lang, seed) =>
  monsterOrders(seed).map((m) => ({ ...m, review: { text: [m.colour, ...m.lines.map((l) => l.row)].map((e) => show(e, lang)).join(', '), en: [m.colour, ...m.lines.map((l) => l.row)].map((e) => e.en).join(', ') } }));
export function MonsterGame(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={monsterRounds} names={(i) => `Monster ${i + 1}`}>
      {(r) => <MonsterRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function MonsterRound({ round: order, index, result, answer, draft, setDraft, lang, foot }) {
  // The half-built monster is saved too.
  const [body, setBody] = useState(() => (draft?.m === index ? draft.body : BARE));
  const set = (part, value) => {
    if (result) return;
    const next = { ...body, [part]: value };
    setBody(next);
    setDraft({ m: index, body: next });
  };
  const hex = words.colours.find((c) => c.key === body.colour)?.hex;
  const marks = [body.colour === order.colour.key, ...order.lines.map((l) => body[l.part] === l.n)];
  const good = marks.filter(Boolean).length;
  const checked = result ? marks : null;
  const check = () => {
    answer(good === 5, good === 5 ? 'Exactly as ordered' : `${good} of 5 lines are right`, good === 5 ? null : 'The order now shows what each line means.');
    window.scrollTo({ top: 0 });
  };
  return (
    <>
      <div className="g1-monster">
        <div className="g1-monster__order">
          <h2>The order</h2>
          <ul>
            {[{ row: order.colour }, ...order.lines].map((l, i) => (
              <li key={l.row.en} className={checked ? (checked[i] ? 'is-right' : 'is-wrong') : ''}>
                <Say text={show(l.row, lang)} lang={lang} className="g1-say g1-say--row">
                  <span lang={lang}>{show(l.row, lang)}</span>
                </Say>
                {checked && <small>{l.row.en}</small>}
              </li>
            ))}
          </ul>
        </div>
        <div className="g1-monster__pic">
          <Monster hex={hex} parts={body} />
        </div>
        <div className="g1-monster__tools">
          <div className="g1-swatches" role="radiogroup" aria-label="Colour">
            {words.colours.map((c) => (
              <button
                key={c.key}
                type="button"
                role="radio"
                aria-checked={body.colour === c.key}
                aria-label={c.en}
                disabled={Boolean(checked)}
                style={{ background: c.hex }}
                onClick={() => set('colour', c.key)}
              />
            ))}
          </div>
          <div className="g1-steppers">
            {PARTS.map(([id, label, max]) => (
              <div key={id} className="g1-stepper">
                <span>{label}</span>
                <button type="button" aria-label={`Fewer ${id}`} disabled={Boolean(checked) || body[id] === 0} onClick={() => set(id, body[id] - 1)}>
                  −
                </button>
                <b aria-live="polite">{body[id]}</b>
                <button type="button" aria-label={`More ${id}`} disabled={Boolean(checked) || body[id] === max} onClick={() => set(id, body[id] + 1)}>
                  +
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {foot(
        <button type="button" className="btn g1-btn" onClick={check} disabled={!body.colour}>
          {body.colour ? 'Check the order' : 'Pick a colour first'}
        </button>,
      )}
    </>
  );
}

export function Spell(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={spellRounds}>
      {(r) => <SpellRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function SpellRound({ round, result, answer, lang, foot }) {
  const [placed, setPlaced] = useState([]);
  const text = show(round.word, lang);
  useEffect(() => {
    say(text, lang);
  }, [text, lang]);
  const check = () => {
    const given = placed.map((t) => round.tiles[t]);
    const off = given.filter((c, i) => c !== round.parts[i]).length;
    say(text, lang);
    answer(off === 0, off === 0 ? text : `It is ${text}`, off === 0 ? means(round.word, lang) : `${off} letters stood in the wrong place.`);
  };
  return (
    <>
      <div className="g1-spell">
        <BodyPic word={round.word} size={140} />
        <div>
          <h2 className="g1-ask">{round.word.en}</h2>
          <BigSay onClick={() => say(text, lang)} />
        </div>
      </div>
      <p className="g1-spell__article" lang={lang}>
        {round.article}
      </p>
      <Tiles letters tiles={round.tiles} placed={placed} onChange={setPlaced} lang={lang} disabled={Boolean(result)} state={result ? (result.ok ? 'is-right' : 'is-wrong') : ''} />
      {foot(
        <button type="button" className="btn g1-btn" disabled={placed.length < round.tiles.length} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}

// ---------- In class ----------

// Hear a list, then put the right number of each thing in the bag.
export function Pack(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={packRounds}>
      {(r) => <PackRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function PackRound({ round, result, answer, lang, foot }) {
  const [bag, setBag] = useState([]);
  const [read, setRead] = useState(false);
  const text = round.row[lang];
  useEffect(() => {
    say(text, lang);
  }, [text, lang]);
  const check = () => {
    const off = SHELF.filter((k) => bag.filter((x) => x.k === k).length !== (round.row.items[k] || 0));
    say(text, lang);
    answer(off.length === 0, off.length === 0 ? 'Packed' : 'Not quite the list', `It was ${round.row.en}.`);
  };
  return (
    <div className="g1-pack">
      <h2 className="g1-ask">What goes in the bag?</h2>
      <div className="g1-lift__say">
        <Say text={text} lang={lang} className="g1-say g1-say--word">
          <span lang={lang}>{read || result ? text : 'Listen'}</span>
        </Say>
        {!read && !result && (
          <button type="button" className="g1-quiet" onClick={() => setRead(true)}>
            Read it
          </button>
        )}
      </div>
      <div className="g1-bag" role="group" aria-label={`In the bag: ${bag.length} things`}>
        {bag.length === 0 && <p>The bag is empty.</p>}
        {bag.map((x) => (
          <button key={x.id} type="button" disabled={Boolean(result)} aria-label={`Take out the ${x.k}`} onClick={() => setBag(bag.filter((y) => y !== x))}>
            <Doodle id={x.k} size={46} />
          </button>
        ))}
      </div>
      <p className="g1-small">Tap to put something in. Tap it in the bag to take it out.</p>
      <div className="g1-shelf" role="group" aria-label="Shelf">
        {SHELF.map((k) => (
          <button key={k} type="button" disabled={Boolean(result) || bag.length >= 10} aria-label={`Put in ${/^[aeiou]/.test(k) ? 'an' : 'a'} ${k}`} onClick={() => setBag([...bag, { k, id: (bag.at(-1)?.id || 0) + 1 }])}>
            <Doodle id={k} size={62} />
          </button>
        ))}
      </div>
      {foot(
        <button type="button" className="btn g1-btn" disabled={!bag.length} onClick={check}>
          Check
        </button>,
      )}
    </div>
  );
}

// ---------- Alphabet sounds ----------

export function GapWord({ sound, lang, filled, state = '' }) {
  const g = soundGap(sound, lang);
  return (
    <p className="g1-gap" lang={lang} role="group" aria-label={filled ? `${g.before}${g.part}${g.after}` : `A word with a gap: ${g.before} blank ${g.after}`}>
      {g.before}
      <span className={`g1-gap__hole ${state}`}>{filled ? g.part : ''}</span>
      {g.after}
    </p>
  );
}
export function Gap(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={gapRounds} prompt="Pick the missing letters">
      {(r) => <GapRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function GapRound({ round, result, answer, lang }) {
  const [picked, setPicked] = useState(null);
  const s = round.word;
  useEffect(() => {
    say(s[lang], lang);
  }, [s, lang]);
  return (
    <>
      <h2 className="g1-ask">Listen, then fill the gap</h2>
      <BigSay onClick={() => say(s[lang], lang)} />
      <GapWord sound={s} lang={lang} filled={Boolean(result)} state={result ? (result.ok ? 'is-right' : 'is-wrong') : ''} />
      <p className="g1-gap__en">{s.en}</p>
      <Choice
        big
        options={round.options}
        lang={lang}
        picked={picked}
        answers={result ? [round.answer] : undefined}
        onPick={(o) => {
          setPicked(o.key);
          const ok = o.key === round.answer;
          say(s[lang], lang);
          answer(ok, ok ? s[lang] : `It is ${s[lang]}`, `${s.letters} sounds like ${s.like}.`);
        }}
      />
    </>
  );
}

// Each board is one step. A board with a wrong pair is red until it is matched again without one.
const matchRounds = (lang, seed) => matchBoards(lang, seed).map((b) => ({ ...b, review: { text: b.left.map((x) => x.letters).join(', '), en: 'the sounds on this board' } }));
export function Match(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={matchRounds} names={(i) => `Board ${i + 1}`}>
      {(r) => <Board key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function Board({ round: board, index, result, answer, draft, setDraft, lang, foot }) {
  // Sounds that are no longer on this board are passed over.
  const known = (list) => list.filter((k) => board.left.some((x) => x.key === k));
  const start = draft?.m === index ? { found: known(draft.found), missed: known(draft.missed) } : { found: [], missed: [] };
  const [found, setFound] = useState(start.found);
  const [missed, setMissed] = useState(start.missed);
  const [left, setLeft] = useState(null);
  const [right, setRight] = useState(null);
  const [wrong, setWrong] = useState(null);
  const byKey = (k) => board.left.find((x) => x.key === k);
  const join = (l, r) => {
    if (!l || !r) return;
    setLeft(null);
    setRight(null);
    if (l === r) {
      const now = [...found, l];
      setWrong(null);
      setFound(now);
      setDraft({ m: index, found: now, missed });
      if (now.length === board.left.length) {
        answer(missed.length === 0, missed.length === 0 ? 'Every pair on the first try' : 'Board finished', missed.length === 0 ? null : `Look again at ${missed.map((k) => byKey(k).letters).join(', ')}.`);
      }
      return;
    }
    const now = missed.includes(l) ? missed : [...missed, l];
    setWrong([l, r]);
    setMissed(now);
    setDraft({ m: index, found, missed: now });
  };
  const cls = (x, side, on) => `${found.includes(x.key) ? 'is-found' : ''}${on ? ' is-on' : ''}${wrong && wrong[side] === x.key ? ' is-wrong' : ''}`;
  return (
    <>
      <h2 className="g1-ask">Match the letters to their sound</h2>
      <div className="g1-match">
        <div>
          {board.left.map((x) => (
            <button
              key={x.key}
              type="button"
              className={`g1-match__l ${cls(x, 0, left === x.key)}`}
              disabled={found.includes(x.key)}
              onClick={() => {
                say(x[lang], lang);
                setWrong(null);
                setLeft(x.key);
                join(x.key, right);
              }}
            >
              <b>{x.letters}</b>
              <small lang={lang}>{x[lang]}</small>
            </button>
          ))}
        </div>
        <div>
          {board.right.map((x) => (
            <button
              key={x.key}
              type="button"
              className={`g1-match__r ${cls(x, 1, right === x.key)}`}
              disabled={found.includes(x.key)}
              onClick={() => {
                setWrong(null);
                setRight(x.key);
                join(left, x.key);
              }}
            >
              {x.like}
            </button>
          ))}
        </div>
      </div>
      {foot(
        <p className={`g1-foot__hint${wrong ? ' is-miss' : ''}`} aria-live="polite">
          {wrong ? `${byKey(wrong[0]).letters} doesn't sound like that. Tap it to hear ${byKey(wrong[0])[lang]}.` : 'Tap letters to hear them in a word'}
        </p>,
      )}
    </>
  );
}

// At the end the learner's own name, spelled aloud letter by letter.
function OwnName({ lang }) {
  const [name, setName] = useState('');
  const known = [...name.toUpperCase()].map((ch) => lettersOf(lang).find((l) => l.letter === ch) || lettersOf(lang).find((l) => l.letter === ch.normalize('NFD')[0])).filter(Boolean);
  return (
    <section className="g1-heard" aria-label="Your own name">
      <label className="g1-ownname">
        <span>Now spell your own name</span>
        <input type="text" value={name} maxLength={20} autoComplete="off" spellCheck={false} onChange={(e) => setName(e.target.value)} />
      </label>
      {known.length > 0 && (
        <>
          <BigSay onClick={() => sayAll(known.map((l) => l[lang]), lang, { gap: 420 })} label="Hear it spelled" />
          <p lang={lang}>{known.map((l) => l.name).join(', ')}</p>
        </>
      )}
      <p className="g1-small">Listen, then spell it aloud yourself.</p>
    </section>
  );
}

export function Names(props) {
  const { lang } = props;
  return (
    <Rounds {...props} build={nameRounds} finale={<OwnName lang={lang} />}>
      {(r) => <NameRound key={r.slot} {...r} lang={lang} />}
    </Rounds>
  );
}
function NameRound({ round, result, answer, lang, foot }) {
  const [typed, setTyped] = useState([]);
  const [on, setOn] = useState(-1);
  const spell = () => sayAll(round.spoken, lang, { onStep: setOn, gap: 420 });
  useEffect(() => {
    sayAll(round.spoken, lang, { onStep: setOn, gap: 420 });
  }, [round, lang]);
  const n = round.letters.length;
  const put = (l) => !result && typed.length < n && setTyped((t) => (t.length < n ? [...t, l] : t));
  const keys = lettersOf(lang).map((l) => l.letter);
  useEffect(() => {
    if (result) return undefined;
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLocaleUpperCase() : e.key;
      if (keys.includes(k)) setTyped((t) => (t.length < n ? [...t, k] : t));
      if (e.key === 'Backspace') setTyped((t) => t.slice(0, -1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const check = () => {
    const wrongAt = round.letters.findIndex((l, i) => typed[i] !== l);
    if (wrongAt < 0) {
      answer(true, `${round.name}, spelled right`, null);
      say(round.name, lang);
      return;
    }
    const called = (l) => lettersOf(lang).find((x) => x.letter === l)?.name || l;
    answer(false, `The name is ${round.name}`, `Letter ${wrongAt + 1} was ${called(round.letters[wrongAt])}, which is ${round.letters[wrongAt]}. You typed ${typed[wrongAt]}, which is called ${called(typed[wrongAt])}.`);
    spell();
  };
  return (
    <>
      <h2 className="g1-ask">Write the name you hear</h2>
      <div className="g1-badge">
        <small lang={lang}>{{ de: 'Ich heiße', fr: "Je m'appelle", es: 'Me llamo' }[lang]}</small>
        <div className="g1-badge__name" role="group" aria-label={`${typed.length} of ${n} letters`}>
          {round.letters.map((l, i) => (
            <span key={i} className={`${on === i ? 'is-now' : ''}${result ? (typed[i] === l ? ' is-right' : ' is-wrong') : ''}`}>
              {typed[i] || ''}
            </span>
          ))}
        </div>
      </div>
      <button type="button" className="g1-bigsay" onClick={spell}>
        <SpeakerIcon active />
        <span>Spell it again</span>
      </button>
      {!result && <Quiet>{round.called}</Quiet>}
      <div className="g1-keys" role="group" aria-label="Letters">
        {keys.map((l) => (
          <button key={l} type="button" disabled={Boolean(result)} onClick={() => put(l)}>
            {l}
          </button>
        ))}
        <button type="button" className="g1-keys__del" disabled={Boolean(result) || !typed.length} onClick={() => setTyped((t) => t.slice(0, -1))}>
          Delete
        </button>
      </div>
      {foot(
        <button type="button" className="btn g1-btn" disabled={typed.length < n} onClick={check}>
          Check
        </button>,
      )}
    </>
  );
}
