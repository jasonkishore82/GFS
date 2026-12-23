import { useEffect } from 'react';
import Owl from '../components/Owl.jsx';
import { homeHref } from '../lib/router.js';

const LEVELS = [
  'Sleeping',
  'My room',
  'Waking up',
  'Living room',
  'Dining room',
  'Kitchen',
  'Getting dressed',
  'On the road',
  'At work',
  'Lunch',
  'Evening at home',
];

// Placeholder for the game described in GAME.md. Nothing here is playable yet.
export default function Play() {
  useEffect(() => {
    document.title = 'Play · GFS';
  }, []);
  return (
    <main className="wrap page">
      <section className="hello">
        <div className="hello__text">
          <h1>Play</h1>
          <p className="muted">
            Each room of the day will be a level: explore it, find each object by ear, then name it. This section isn't
            playable yet.
          </p>
          <a className="btn btn--ghost" href={homeHref}>
            Back to lessons
          </a>
        </div>
        <figure className="hello__owl">
          <Owl size={130} />
        </figure>
      </section>
      <h2 className="section-title">Planned levels</h2>
      <ol className="levels">
        {LEVELS.map((name, i) => (
          <li key={name}>
            <span className="path__badge">{i + 1}</span>
            {name}
          </li>
        ))}
      </ol>
    </main>
  );
}
