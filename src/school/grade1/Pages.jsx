import { useEffect, useState } from 'react';
import { Footer, SchoolBar, SidePanel } from '../../components/AppShell.jsx';
import InkPerson from '../../ink/InkPerson.jsx';
import Doodle from '../../components/Doodle.jsx';
import { TARGETS, saveSchoolLanguage } from '../../lib/language.jsx';
import { grade1Href, gradesHref } from '../../lib/router.js';
import { HEX, PARTS, PASS, TEST_SIZE, WRITTEN, WRITTEN_PASS, actKey, getUnit, pickText, show, unitWords, units, wordOf } from './content.js';
import { NamedPic, Pic, Pot, Say } from './ui.jsx';
import Learn, { Letters } from './Learn.jsx';
import { Explain, Read, UnitCheck, Write } from './Study.jsx';
import * as Games from './Games.jsx';
import { Letter, Listen, Mine, Review, Speak, begunUnits, reviewedToday } from './Practice.jsx';
import Test from './Test.jsx';
import { standing } from './standing.js';
import { copyProgress, hasRun, isDone, restoreProgress, useGrade } from './store.js';
import { hush } from './voice.js';
import './grade1.css';

const TYPES = {
  learn: Learn,
  letters: Letters,
  explain: Explain,
  write: Write,
  read: Read,
  check: UnitCheck,
  listen: Listen,
  speak: Speak,
  mine: Mine,
  letter: Letter,
  pack: Games.Pack,
  situations: Games.Situations,
  chat: Games.Chat,
  order: Games.Order,
  paint: Games.Paint,
  memory: Games.Memory,
  mix: Games.Mix,
  count: Games.Count,
  lift: Games.Lift,
  sums: Games.Sums,
  tree: Games.Tree,
  riddles: Games.Riddles,
  articles: Games.Articles,
  touch: Games.Touch,
  monster: Games.MonsterGame,
  spell: Games.Spell,
  gap: Games.Gap,
  match: Games.Match,
  names: Games.Names,
  phone: Games.Phone,
};

//   #/school/de/1                Grade 1: its eight units and the test
//   #/school/de/1/colours        one unit: its lessons, assignments and words
//   #/school/de/1/colours/paint  one lesson or assignment
//   #/school/de/1/test           the Grade 1 test
export default function Grade1({ lang: language, unit: unitId, act: actId }) {
  const { english } = TARGETS.find((t) => t.code === language);
  const unit = getUnit(unitId);
  const act = unit?.acts.find((a) => a.id === actId);
  const page = unitId === 'test' ? 'Grade 1 test' : unitId === 'review' ? 'Daily review' : act ? pickText(act.title, language) : unit ? unit.title : 'Grade 1';
  useEffect(() => {
    document.title = `${page} · ${english} · GFS School`;
    saveSchoolLanguage(language);
    return hush;
  }, [page, english, language, unit, act]);

  if (unitId === 'test') return <Test key={language} lang={language} />;
  if (unitId === 'review') return <Review key={language} lang={language} />;
  if (act) {
    const Act = TYPES[act.type];
    return <Act key={`${language}-${unit.id}-${act.id}`} unit={unit} act={act} lang={language} />;
  }
  return (
    <div className="app app--school">
      <SidePanel school="grade1" lang={language} />
      {unit ? <Unit unit={unit} lang={language} /> : <Home lang={language} />}
      <Footer />
      <SchoolBar here="grade1" lang={language} />
    </div>
  );
}

// ---------- Grade 1 ----------

const doneIn = (unit, grade) => unit.acts.filter((a) => isDone(grade, actKey(unit, a))).length;

function Home({ lang }) {
  const grade = useGrade(lang);
  const target = TARGETS.find((t) => t.code === lang);
  const { all, done, next, half } = standing(lang, grade);
  const failed = (u) => {
    const k = `${u.id}/check`;
    return Boolean(grade.done[k]) && !isDone(grade, k);
  };
  const begun = begunUnits(lang);
  const fresh = !reviewedToday(lang);
  const testHalf = hasRun(lang, 'test');
  const test = grade.test;
  return (
    <main className="wrap page g1 g1-home">
      <a className="back g1-back" href={gradesHref(lang)}>
        All {target.english} grades
      </a>
      <header className="g1-head">
        <div>
          <h1>{target.english}, Grade 1</h1>
          <p>
            Your first school year: eight units, then a test.{' '}
            {done > 0 && `${done} of ${all.length} parts done.`}
          </p>
        </div>
      </header>

      {next && (
        <a className="g1-next" href={grade1Href(lang, next.unit.id, next.act.id)} data-plate={next.unit.plate}>
          <span className="g1-next__pic">
            <NamedPic name={next.act.icon} lang={lang} size={92} />
          </span>
          <span className="g1-next__text">
            <span>{next.unit.title}</span>
            <strong>{pickText(next.act.title, lang)}</strong>
            <span>{pickText(next.act.about, lang)}</span>
          </span>
          <span className="btn g1-btn">{half ? 'Continue' : done ? 'Go on' : 'Start here'}</span>
        </a>
      )}

      {begun.length > 0 && (
        <section className="g1-testrow g1-daily" aria-labelledby="g1-daily">
          <div>
            <h2 id="g1-daily">Daily review</h2>
            <p>{fresh ? 'Ten questions from the units you have begun, with the words that went wrong first.' : 'Done for today. Ten new questions come tomorrow.'}</p>
          </div>
          <a className="btn btn--ghost g1-btn" href={grade1Href(lang, 'review')}>
            {fresh ? 'Start the review' : 'See it again'}
          </a>
        </section>
      )}

      <div className="g1-unitlist">
        <ul className="g1-units">
          {units.map((u, i) => {
            const n = doneIn(u, grade);
            return (
              <li key={u.id}>
                <a href={grade1Href(lang, u.id)} className="g1-unit" data-plate={u.plate}>
                  <span className="g1-unit__plate">
                    <Cover unit={u} lang={lang} />
                  </span>
                  <strong>
                    {i + 1}. {u.title}
                    {n === u.acts.length && <Tick />}
                  </strong>
                  <span className="g1-unit__bar" aria-hidden="true">
                    <i style={{ width: `${(n / u.acts.length) * 100}%` }} />
                  </span>
                  <span className={`g1-unit__count${n === u.acts.length ? ' is-done' : failed(u) ? ' is-red' : ''}`}>
                    {n === u.acts.length ? 'All done' : failed(u) ? 'Try the check again' : n === 0 ? pickText(u.count, lang) : `${n} of ${u.acts.length} done`}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <section className="g1-testrow" aria-labelledby="g1-test">
        <div>
          <h2 id="g1-test">Grade 1 test</h2>
          <p>
            {test
              ? `${test.passedOn ? 'Passed' : 'Not passed yet'}. Best mark: ${test.best} of ${TEST_SIZE}.`
              : `${TEST_SIZE} questions, four from each unit. To pass: ${PASS} right, and at least ${WRITTEN_PASS} of the ${WRITTEN} written answers.${done < all.length ? ' Best taken after the eight units, but the door is open.' : ''}`}
          </p>
        </div>
        <a className={`btn g1-btn${done < all.length && !testHalf ? ' btn--ghost' : ''}`} href={grade1Href(lang, 'test')}>
          {testHalf ? 'Continue the test' : test ? 'See the result' : 'Take the test'}
        </a>
      </section>
      {lang === 'es' && <p className="g1-small">This is the Spanish of Spain. In Latin America some words and sounds differ, such as carro for coche, and it is understood everywhere.</p>}
      <Keep english={target.english} />
    </main>
  );
}

// Progress stays in this browser. A copy can be saved as a file and loaded on another device.
function Keep({ english }) {
  const [says, setSays] = useState('');
  const save = () => {
    const url = URL.createObjectURL(new Blob([copyProgress()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gfs-school-progress.json';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSays('Saved as gfs-school-progress.json.');
  };
  const open = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!window.confirm('Load this copy? It replaces the marks of the same parts on this device.')) return;
    if (restoreProgress(await file.text())) window.location.reload();
    else setSays('That file is not a copy of your progress. Nothing was changed.');
  };
  return (
    <div className="g1-keep">
      <p className="g1-small">Progress in {english} is kept in this browser only. Save a copy to use it on another device.</p>
      <div>
        <button type="button" className="g1-quiet" onClick={save}>
          Save a copy
        </button>
        <label className="g1-quiet">
          Load a copy
          <input type="file" accept="application/json,.json" className="sr-only" onChange={open} />
        </label>
      </div>
      <p className="g1-small" role="status">
        {says}
      </p>
    </div>
  );
}

const Tick = () => (
  <svg className="g1-unit__tick" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.5 5 9 9.5 3.5" />
  </svg>
);

// Each unit has its own picture.
function Cover({ unit, lang }) {
  switch (unit.id) {
    case 'me':
      return (
        <span className="g1-cover g1-cover--people">
          <InkPerson id="boy" size={104} />
          <InkPerson id="girl" size={104} />
        </span>
      );
    case 'class':
      return (
        <span className="g1-cover g1-cover--things">
          {['book', 'pencil', 'school-bag'].map((id) => (
            <Doodle key={id} id={id} size={66} />
          ))}
        </span>
      );
    case 'greetings':
      return (
        <span className="g1-cover g1-cover--hello">
          <b lang={lang}>{show(wordOf('greetings', 'hello'), lang)}</b>
          <InkPerson id="grandmother" size={112} />
        </span>
      );
    case 'colours':
      return (
        <span className="g1-cover g1-cover--pots">
          {['yellow', 'red', 'blue'].map((c) => (
            <Pot key={c} hex={HEX[c]} size={64} />
          ))}
        </span>
      );
    case 'numbers':
      return (
        <span className="g1-cover g1-cover--numbers">
          {[3, 7, 12, 20].map((n) => (
            <b key={n}>{n}</b>
          ))}
        </span>
      );
    case 'family':
      return (
        <span className="g1-cover g1-cover--people">
          <InkPerson id="grandfather" size={84} />
          <InkPerson id="mother" size={92} />
          <InkPerson id="baby" size={76} />
        </span>
      );
    case 'body':
      return (
        <span className="g1-cover">
          <Doodle id="hand" size={150} />
        </span>
      );
    default:
      return (
        <span className="g1-cover g1-cover--letters">
          {{ de: ['ä', 'ß', 'eu'], fr: ['é', 'ç', 'ou'], es: ['ñ', 'rr', 'á'] }[lang].map((l) => (
            <b key={l}>{l}</b>
          ))}
        </span>
      );
  }
}

// ---------- One unit ----------

function Unit({ unit, lang }) {
  const grade = useGrade(lang);
  const list = unitWords(unit, lang);
  const first = unit.acts.find((a) => !isDone(grade, actKey(unit, a)));
  return (
    <main className="wrap page g1 g1-unitpage" data-plate={unit.plate}>
      <a className="back g1-back" href={grade1Href(lang)}>
        Back to {TARGETS.find((t) => t.code === lang).english}, Grade 1
      </a>
      <header className="g1-head">
        <div>
          <h1>{unit.title}</h1>
          <p>{unit.about}</p>
        </div>
      </header>

      {PARTS.map(([part, title]) => (
        <section key={part} aria-labelledby={`g1-${part}`}>
          <h2 id={`g1-${part}`} className="g1-h2">
            {title}
          </h2>
          <ol className="g1-acts">
            {unit.acts
              .filter((a) => a.part === part)
              .map((a) => {
                const key = actKey(unit, a);
                const d = grade.done[key];
                const half = hasRun(lang, key);
                const plain = ['learn', 'memory', 'explain'].includes(a.type);
                return (
                  <li key={a.id}>
                    <a href={grade1Href(lang, unit.id, a.id)}>
                      <span className="g1-acts__pic">
                        <NamedPic name={a.icon} lang={lang} size={58} />
                      </span>
                      <span className="g1-acts__text">
                        <strong>{pickText(a.title, lang)}</strong>
                        <span>{pickText(a.about, lang)}</span>
                      </span>
                      <span className={`g1-acts__state${isDone(grade, key) ? ' is-done' : d ? ' is-red' : ''}`}>
                        {half ? 'Continue' : d ? (plain ? 'Done' : `${d.right} of ${d.total}${isDone(grade, key) ? '' : ', try again'}`) : a === first ? 'Start' : ''}
                      </span>
                    </a>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}

      <section aria-labelledby="g1-words">
        <h2 id="g1-words" className="g1-h2">
          {unit.id === 'sounds' ? 'The special sounds' : unit.id === 'me' || unit.id === 'greetings' ? 'Every phrase in this unit' : 'Every word in this unit'}
        </h2>
        <ul className={`g1-words g1-words--${unit.id}`}>
          {list.map((w) => (
            <li key={w.key}>
              <Say text={show(w, lang)} lang={lang} className="g1-wordtile">
                <span className="g1-wordtile__pic">
                  <Pic word={w} size={74} />
                </span>
                <b lang={lang}>{show(w, lang)}</b>
                <small>{w.en ?? w.value}</small>
              </Say>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
