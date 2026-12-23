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
      <section className="hello card">
        <div className="hello__text">
          <p className="eyebrow">Play</p>
          <h1>A day with Finneas.</h1>
          <p className="muted">
            Each room of the day will be a level: explore it, find each object by ear, then name it. This section isn't
            playable yet.
          </p>
          <a className="button button--quiet" href={homeHref}>
            Back to the timeline
          </a>
        </div>
        <figure className="hello__owl">
          <Owl size={130} />
        </figure>
      </section>
      <h2 className="section-title">Planned levels</h2>
      <ol className="levels">
        {LEVELS.map((name, i) => (
          <li key={name} className="card">
            <span className="path__badge">{i + 1}</span>
            {name}
          </li>
        ))}
      </ol>
    </main>
  );
}
