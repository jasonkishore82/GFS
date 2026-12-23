import { useEffect, useRef, useState } from 'react';
import { getIllustration } from '../illustrations/index.jsx';

// Draws a word's picture: a flat 2D vector made of solid shapes, no outlines.
// Its small animation only runs while the picture is on screen.
export default function Doodle({ id, label, index = 0, size = 96, className = '' }) {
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
