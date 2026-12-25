import { useEffect, useMemo, useState } from 'react';
import assets from '../data/assets.json';
import { getSection, sections } from '../data/index.js';
import { speak } from '../lib/speech.js';
import { mark } from '../lib/answer.js';
import { TARGETS, useLanguage } from '../lib/language.jsx';
import LanguagePill from '../components/LanguagePill.jsx';
import InkPortrait from '../ink/InkPortrait.jsx';
import Doodle from '../components/Doodle.jsx';
import { ASSET_LOOKS, isPerson } from '../ink/people.js';

// Game assets: charts drawn from "my" point of view (me, then arrows out to my family),
// covering every Family members word, where each person can be filled in in German, French
// and Spanish and each chart prints on its own page, and below them a library
// of every picture on the site, grouped by topic. Charts are in src/data/assets.json; the
// family words come from the Family members topic. Reachable at #/images and at /images/.
const NAME_KEY = 'gfs-images-name';
const FILL_KEY = 'gfs-images-fill';

function load(key, fallback) {
  try {
    return JSON.parse(window.localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked: the answers still hold for this visit.
  }
}

const VERDICT = { right: 'Right', article: 'Check the article', accents: 'Check the accents', wrong: 'Not yet' };

function MeNode({ name, setName, language }) {
  const me = assets.words.find((w) => w.asset === 'me');
  return (
    <div className="dag__node dag__node--me">
      <div className="dag__pic">
        <InkPortrait body="bust" mood="happy" label={false} size={88} {...ASSET_LOOKS.me} />
      </div>
      <strong lang={language}>{me?.[language] || 'me'}</strong>
      <span className="muted">me</span>
      <input
        className="dag__input dag__input--name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        aria-label="Your name"
      />
    </div>
  );
}

function PersonNode({ word, fills, setFill, language, onPlay }) {
  return (
    <div className="dag__node">
      <button type="button" className="dag__pic" onClick={() => onPlay(word)} aria-label={`Hear ${word[language]}`}>
        <Doodle id={word.icon} size={80} />
      </button>
      <button type="button" className="dag__word" onClick={() => onPlay(word)} lang={language}>
        {word[language]}
      </button>
      <span className="muted">{word.en}</span>
      <div className="dag__fills">
        {TARGETS.map((t) => {
          const value = fills[`${word.en}:${t.code}`] || '';
          const verdict = value.trim() ? mark(value, word[t.code], t.code) : null;
          return (
            <label key={t.code} className={`dag__fill${verdict ? ` is-${verdict === 'right' ? 'right' : verdict === 'wrong' ? 'wrong' : 'almost'}` : ''}`}>
              <span className="dag__lang">{t.code.toUpperCase()}</span>
              <input
                className="dag__input"
                value={value}
                lang={t.code}
                onChange={(e) => setFill(`${word.en}:${t.code}`, e.target.value)}
                placeholder={t.english}
                aria-label={`${word.en} in ${t.english}`}
                title={verdict ? VERDICT[verdict] : ''}
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}

function Connector({ from, to, dir, id }) {
  // One tier to the next: a fork when one node leads to several (or several to one), else a
  // single arrow. Arrows point away from "me": up to ancestors, down to everyone else.
  const headId = `${id}-head`;
  const xs = (n) => Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);
  let paths;
  if (from === 1 && to > 1) paths = xs(to).map((x) => `M50 0 V14 H${x} V34`);
  else if (from > 1 && to === 1) paths = xs(from).map((x) => `M${x} 0 V14 H50 V34`);
  else paths = ['M50 0 V34'];
  const up = dir === 'up';
  return (
    <svg className={`dag__fork${up ? ' dag__fork--up' : ''}`} viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id={headId} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" className="dag__head" />
        </marker>
      </defs>
      {paths.map((d) => (
        <path key={d} d={d} className="dag__link" {...(up ? { markerStart: `url(#${headId})` } : { markerEnd: `url(#${headId})` })} />
      ))}
    </svg>
  );
}

function WordChart({ word, fills, setFill, language, onPlay, id }) {
  return (
    <div className="dag__tiers">
      <div className="dag__tier dag__tier--1">
        <div className="dag__node">
          <button type="button" className="dag__pic" onClick={() => onPlay(word)} aria-label={`Hear ${word[language]}`}>
            <Doodle id={word.icon} size={80} />
          </button>
          <strong>{word.en}</strong>
        </div>
      </div>
      <Connector from={1} to={TARGETS.length} dir="down" id={id} />
      <div className={`dag__tier dag__tier--${TARGETS.length}`}>
        {TARGETS.map((t) => {
          const value = fills[`${word.en}:${t.code}`] || '';
          const verdict = value.trim() ? mark(value, word[t.code], t.code) : null;
          return (
            <label key={t.code} className={`dag__node dag__fill dag__fill--solo${verdict ? ` is-${verdict === 'right' ? 'right' : verdict === 'wrong' ? 'wrong' : 'almost'}` : ''}`}>
              <span className="dag__lang">{t.english}</span>
              <input className="dag__input" value={value} lang={t.code} onChange={(e) => setFill(`${word.en}:${t.code}`, e.target.value)} aria-label={`${word.en} in ${t.english}`} />
            </label>
          );
        })}
      </div>
    </div>
  );
}

function Chart({ chart, family, name, setName, fills, setFill, language, onPlay }) {
  const find = (en) => family.words.find((w) => w.en === en);
  const node = (en) =>
    en === 'me' ? (
      <MeNode key="me" name={name} setName={setName} language={language} />
    ) : find(en) ? (
      <PersonNode key={en} word={find(en)} fills={fills} setFill={setFill} language={language} onPlay={onPlay} />
    ) : null;
  return (
    <section className="dag" aria-label={chart.title}>
      <h2 className="section-title">{chart.title}</h2>
      {chart.layout === 'word' ? (
        <WordChart word={find(chart.tiers[0][0])} fills={fills} setFill={setFill} language={language} onPlay={onPlay} id={chart.id} />
      ) : (
        <div className="dag__tiers">
          {chart.tiers.map((tier, i) => (
            <div key={i} className="dag__tierwrap">
              {i > 0 && <Connector from={chart.tiers[i - 1].length} to={tier.length} dir={chart.dir} id={`${chart.id}-${i}`} />}
              {chart.notes?.[String(i)] && <p className="dag__note muted">{chart.notes[String(i)]}</p>}
              <div className={`dag__tier dag__tier--${tier.length}`}>{tier.map(node)}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function Images() {
  const { language } = useLanguage();
  const family = getSection('family');
  const [name, setNameState] = useState(() => load(NAME_KEY, ''));
  const [fills, setFills] = useState(() => load(FILL_KEY, {}));
  const target = TARGETS.find((t) => t.code === language);

  useEffect(() => {
    document.title = 'Game assets · GFS';
  }, []);

  const setName = (value) => {
    setNameState(value);
    save(NAME_KEY, value);
  };
  const setFill = (key, value) => {
    setFills((f) => {
      const next = { ...f, [key]: value };
      save(FILL_KEY, next);
      return next;
    });
  };
  const play = (word) => speak(word[language], language);

  // Library: every picture once, in topic order. Flat drawings load as their rendered pictures
  // (public/doodles), so a long library stays light on a phone.
  const library = useMemo(() => {
    const seen = new Set();
    return sections
      .filter((s) => s.kind !== 'numbers')
      .map((s) => ({
        id: s.id,
        title: s.title,
        items: s.words.filter((w) => w.icon && !seen.has(w.icon) && seen.add(w.icon)),
      }))
      .filter((g) => g.items.length);
  }, []);

  if (!family) return null;

  return (
    <main className="wrap page">
      <header className="page-head page-head--bar">
        <div>
          <h1>Game assets</h1>
          <p className="muted">
            Family charts from your point of view, labelled in {target.english}. Fill each person in German, French and Spanish: a box turns green when it's right.
          </p>
          <button type="button" className="btn btn--ghost dag__print" onClick={() => window.print()}>
            Print the charts
          </button>
        </div>
        <LanguagePill />
      </header>

      {assets.charts.map((c) => (
        <Chart key={c.id} chart={c} family={family} name={name} setName={setName} fills={fills} setFill={setFill} language={language} onPlay={play} />
      ))}

      <section className="library" aria-label="Picture library">
        <h2 className="section-title">Picture library</h2>
        <p className="muted">Every picture on the site, by topic. Tap one to hear it.</p>
        {library.map((g) => (
          <div key={g.id} className="library__group">
            <h3>
              {g.title} <span className="muted">{g.items.length}</span>
            </h3>
            <ul className="library__grid">
              {g.items.map((w) => (
                <li key={w.icon}>
                  <button type="button" className="library__item" onClick={() => play(w)}>
                    {isPerson(w.icon) ? (
                      <Doodle id={w.icon} size={56} />
                    ) : (
                      <img src={`doodles/${w.icon}.png`} alt="" width="56" height="56" loading="lazy" decoding="async" />
                    )}
                    <span lang={language}>{w[language]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
