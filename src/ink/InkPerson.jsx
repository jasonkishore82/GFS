import { useMemo } from 'react';
import InkScene from './InkScene.jsx';
import { PEOPLE } from './people.js';
import { portrait } from './portraits.jsx';

// One or more ink people, from the hips up, for a word that names a person or a feeling. They
// take turns to move like the other pictures; `animate` is for one on its own. `look` draws
// someone who isn't in people.js. A group is wider than one picture, so its faces stay readable.
export default function InkPerson({ id, look, size = 96, animate = false, mood = 'idle', plays }) {
  const who = look || PEOPLE[id];
  const scene = useMemo(() => (who ? portrait(id || 'me', who, mood) : null), [id, who, mood]);
  if (!scene) return null;
  return (
    <span className="ink-person" style={{ minWidth: size, height: size }} aria-hidden="true">
      <InkScene scene={scene} size={size} animate={animate} plays={plays} />
    </span>
  );
}
