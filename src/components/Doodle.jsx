import { useEffect, useRef, useState } from 'react';
import { getIllustration } from '../illustrations/index.jsx';
import InkPerson from '../ink/InkPerson.jsx';
import { isPerson } from '../ink/people.js';

// Draws a word's picture: a flat 2D vector made of solid shapes, no outlines.
// Its small animation only runs while the picture is on screen.
// People words are drawn as ink portraits instead (see src/ink).
export default function Doodle({ id, label, index = 0, size = 96, className = '', animate = false }) {
  if (isPerson(id)) return <InkPerson id={id} size={size} animate={animate} />;
  return <FlatDoodle id={id} label={label} index={index} size={size} className={className} />;
}

function FlatDoodle({ id, label, index, size, className }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const drawing = getIllustration(id);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '40px',
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!drawing) return null;

  return (
    <svg
      ref={ref}
      className={`doodle${visible ? ' is-live' : ''} ${className}`.trim()}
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
