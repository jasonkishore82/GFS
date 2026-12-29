import { useRef } from 'react';
import { getIllustration } from '../illustrations/index.jsx';
import InkPerson from '../ink/InkPerson.jsx';
import InkScene from '../ink/InkScene.jsx';
import { isPerson } from '../ink/people.js';
import { isScene } from '../ink/scenes.jsx';
import { useStage } from '../lib/stage.js';

// Draws a word's picture. Three kinds, picked by the picture's id:
// - an action picture with ink people in it (src/ink/scenes.jsx),
// - an ink portrait, for a word that names a person (src/ink/people.js),
// - a flat 2D vector made of solid shapes, for everything else (src/illustrations).
// `plays` lets a scene rest after so many loops; pointing at it or tapping it plays it again.
// Pictures take turns to move (src/lib/stage.js); `animate` is for a picture on its own.
export default function Doodle({ id, label, index = 0, size = 96, className = '', animate = false, plays }) {
  if (isScene(id)) return <InkScene id={id} label={label} size={size} animate={animate} plays={plays} className={className} />;
  if (isPerson(id)) return <InkPerson id={id} size={size} animate={animate} plays={plays} />;
  return <FlatDoodle id={id} label={label} index={index} size={size} className={className} />;
}

function FlatDoodle({ id, label, index, size, className }) {
  const ref = useRef(null);
  const live = useStage(ref);
  const drawing = getIllustration(id);

  if (!drawing) return null;

  return (
    <svg
      ref={ref}
      className={`doodle${live ? ' is-live' : ''} ${className}`.trim()}
      viewBox="0 0 96 96"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={{ '--i': index }}
    >
      {drawing.art}
    </svg>
  );
}
