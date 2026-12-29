import { useEffect } from 'react';
import { getSection, grammarTopics, sections } from '../data/index.js';
import { bodyHref, familyPortraitHref, grammarHref, sectionHref } from '../lib/router.js';
import { TOPIC_GROUPS } from '../lib/plates.js';
import Doodle from '../components/Doodle.jsx';

// The topics, in groups that share a plate colour. Topics with their own activities come
// first, as rows, with Antonyms on top as the user asked; a new topic that no group lists goes under "More topics".
const ACTIVE = ['antonyms', 'body'];

function groupTopics() {
  const listed = new Set([...ACTIVE, ...TOPIC_GROUPS.flatMap((g) => g.ids)]);
  const groups = TOPIC_GROUPS.map((g) => ({
    ...g,
    topics: g.ids.filter((id) => !ACTIVE.includes(id)).map(getSection).filter(Boolean),
  }));
  const rest = sections.filter((s) => !listed.has(s.id));
  if (rest.length) groups.push({ id: 'more', title: 'More topics', plate: 'sky', topics: rest });
  return groups.filter((g) => g.topics.length);
}

const goTo = (id) => {
  const heading = document.getElementById(`topics-${id}`);
  if (!heading) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  heading.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  heading.focus({ preventScroll: true });
};

export default function Words() {
  useEffect(() => {
    document.title = 'Words · GFS';
  }, []);
  const antonyms = getSection('antonyms');
  const body = getSection('body');
  const groups = groupTopics();
  const active = [
    antonyms && {
      href: sectionHref(antonyms.id),
      art: ['big', 'small'],
      plate: 'butter',
      title: antonyms.title,
      text: `${antonyms.pairs.length} pairs of opposites, a matching game and a quiz`,
    },
    { href: grammarHref, art: ['pronoun-we'], plate: 'lilac', title: 'Grammar', text: `${grammarTopics.length} parts, each with a table and a quiz` },
    body && { href: bodyHref, art: [body.cover || 'hand'], plate: 'sky', title: body.title, text: `${body.count} parts to find on a drawing` },
    { href: familyPortraitHref, art: ['family'], plate: 'blush', title: 'Family portrait', text: 'Who is who in a family photo' },
  ].filter(Boolean);

  return (
    <main className="wrap page words">
      <header className="page-head">
        <h1>Words</h1>
        <p className="muted">
          {sections.length} topics. Open one to see its pictures and hear each word.
        </p>
        <nav className="jump" aria-label="Topic groups">
          {groups.map((g) => (
            <button key={g.id} type="button" onClick={() => goTo(g.id)}>
              {g.title}
            </button>
          ))}
        </nav>
      </header>

      <ul className="rows" aria-label="With activities">
        {active.map((a) => (
          <li key={a.href}>
            <a className="row" href={a.href} data-plate={a.plate}>
              <span className="plate row__art" aria-hidden="true">
                {a.art.map((id) => (
                  <Doodle key={id} id={id} size={a.art.length > 1 ? 44 : 64} />
                ))}
              </span>
              <span className="row__text">
                <strong>{a.title}</strong>
                <span>{a.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      {groups.map((g) => (
        <section key={g.id} data-plate={g.plate}>
          <h2 className="section-title" id={`topics-${g.id}`} tabIndex={-1}>
            {g.title}
          </h2>
          <ul className="topics">
            {g.topics.map((s) => (
              <li key={s.id}>
                <a className="topic" href={sectionHref(s.id)}>
                  <span className="plate topic__art" aria-hidden="true">
                    {s.cover ? <Doodle id={s.cover} size={104} /> : <span className="topic__numeral">123</span>}
                  </span>
                  <strong>{s.title}</strong>
                  <span className="muted">
                    {s.count} {s.kind === 'numbers' ? 'numbers' : 'words'}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
