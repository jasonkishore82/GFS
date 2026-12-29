import { useEffect } from 'react';
import { Footer, SchoolBar, SidePanel } from '../../components/AppShell.jsx';
import LanguagePill from '../../components/LanguagePill.jsx';
import InkPerson from '../../ink/InkPerson.jsx';
import Doodle from '../../components/Doodle.jsx';
import { TARGETS, useLanguage } from '../../lib/language.jsx';
import { grade1Href, schoolHref } from '../../lib/router.js';
import { HEX, PARTS, PASS, TEST_SIZE, actKey, getUnit, pickText, show, unitWords, units, wordOf } from './content.js';
import { NamedPic, Pic, Pot, Say } from './ui.jsx';
import Learn, { Letters } from './Learn.jsx';
import { Explain, Read, UnitCheck, Write } from './Study.jsx';
import * as Games from './Games.jsx';
import Test from './Test.jsx';
import { hasRun, useGrade } from './store.js';
import { hush } from './voice.js';
import './grade1.css';

const TYPES = {
  learn: Learn,
  letters: Letters,
  explain: Explain,
  write: Write,
  read: Read,
  check: UnitCheck,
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
};

//   #/school/1                Grade 1: its eight units and the test
//   #/school/1/colours        one unit: its lessons, assignments and words
//   #/school/1/colours/paint  one lesson or assignment
//   #/school/1/test           the Grade 1 test
export default function Grade1({ unit: unitId, act: actId }) {
  const { language } = useLanguage();
  const unit = getUnit(unitId);
  const act = unit?.acts.find((a) => a.id === actId);
  const page = unitId === 'test' ? 'Grade 1 test' : act ? pickText(act.title, language) : unit ? unit.title : 'Grade 1';
  useEffect(() => {
    document.title = `${page} · GFS School`;
    return hush;
  }, [page, language]);

  if (unitId === 'test') return <Test key={language} lang={language} />;
  if (act) {
    const Act = TYPES[act.type];
    return <Act key={`${language}-${unit.id}-${act.id}`} unit={unit} act={act} lang={language} />;
  }
  return (
    <div className="app app--school">
      <SidePanel school="grade1" />
      {unit ? <Unit unit={unit} lang={language} /> : <Home lang={language} />}
      <Footer />
      <SchoolBar here="grade1" />
    </div>
  );
}

// ---------- Grade 1 ----------

const doneIn = (unit, grade) => unit.acts.filter((a) => grade.done[actKey(unit, a)]).length;

function Home({ lang }) {
  const grade = useGrade(lang);
  const target = TARGETS.find((t) => t.code === lang);
  const all = units.flatMap((u) => u.acts.map((a) => ({ unit: u, act: a, key: actKey(u, a) })));
  const done = all.filter((x) => grade.done[x.key]).length;
  // First whatever was left halfway, then the first one not done.
  const next = all.find((x) => hasRun(lang, x.key) && !grade.done[x.key]) || all.find((x) => !grade.done[x.key]);
  const half = next && hasRun(lang, next.key);
  const testHalf = hasRun(lang, 'test');
  const test = grade.test;
  return (
    <main className="wrap page g1 g1-home">
      <a className="back g1-back" href={schoolHref}>
        All grades
      </a>
      <header className="g1-head">
        <div>
          <h1>Grade 1</h1>
          <p>
            Your first words in {target.english}: eight units, then a test.{' '}
            {done > 0 && `${done} of ${all.length} parts done.`}
          </p>
        </div>
        <LanguagePill />
      </header>

      {next && (
        <a className="g1-next" href={grade1Href(next.unit.id, next.act.id)} data-plate={next.unit.plate}>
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

      <div className="g1-unitlist">
        <ul className="g1-units">
          {units.map((u, i) => {
            const n = doneIn(u, grade);
            return (
              <li key={u.id}>
                <a href={grade1Href(u.id)} className="g1-unit" data-plate={u.plate}>
                  <span className="g1-unit__plate">
                    <Cover unit={u} lang={lang} />
                  </span>
                  <strong>
                    {i + 1}. {u.title}
                  </strong>
                  <span className="g1-unit__count">{n === 0 ? pickText(u.count, lang) : n === u.acts.length ? 'All done' : `${n} of ${u.acts.length} done`}</span>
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
              : `${TEST_SIZE} questions, four from each unit. ${PASS} right is a pass.${done < all.length ? ' Best taken after the eight units, but the door is open.' : ''}`}
          </p>
        </div>
        <a className={`btn g1-btn${done < all.length && !testHalf ? ' btn--ghost' : ''}`} href={grade1Href('test')}>
          {testHalf ? 'Continue the test' : test ? 'See the result' : 'Take the test'}
        </a>
      </section>
      <p className="g1-small">Progress is kept on this device, separately for each language.</p>
    </main>
  );
}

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
  const first = unit.acts.find((a) => !grade.done[actKey(unit, a)]);
  return (
    <main className="wrap page g1 g1-unitpage" data-plate={unit.plate}>
      <a className="back g1-back" href={grade1Href()}>
        Back to Grade 1
      </a>
      <header className="g1-head">
        <div>
          <h1>{unit.title}</h1>
          <p>{unit.about}</p>
        </div>
        <LanguagePill />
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
                    <a href={grade1Href(unit.id, a.id)}>
                      <span className="g1-acts__pic">
                        <NamedPic name={a.icon} lang={lang} size={58} />
                      </span>
                      <span className="g1-acts__text">
                        <strong>{pickText(a.title, lang)}</strong>
                        <span>{pickText(a.about, lang)}</span>
                      </span>
                      <span className={`g1-acts__state${d ? ' is-done' : ''}`}>
                        {half ? 'Continue' : d ? (plain ? 'Done' : `${d.right} of ${d.total}`) : a === first ? 'Start' : ''}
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
          {unit.id === 'sounds' ? 'The twelve sounds' : unit.id === 'me' || unit.id === 'greetings' ? 'Every phrase in this unit' : 'Every word in this unit'}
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
