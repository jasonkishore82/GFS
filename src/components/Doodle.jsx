import { useEffect, useRef, useState } from 'react';
import { getIllustration, SPOTS } from '../illustrations/index.jsx';

// Draws a word's picture in the flat 2D style: flat colour shapes, then crisp navy lines on top.
// Animations only run while the doodle is on screen.
export default function Doodle({ id, label, index = 0, size = 96 }) {
  // A drawing has one spot colour; the animals also use spot2 and spot3 (classes f2 and f3).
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
      className={`doodle${visible ? ' is-live' : ''}`}
      viewBox="0 0 96 96"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      style={{
        '--spot': SPOTS[drawing.spot],
        '--spot-2': SPOTS[drawing.spot2 || drawing.spot],
        '--spot-3': SPOTS[drawing.spot3 || 'cream'],
        '--i': index,
      }}
    >
      <g className="pass-colour">{drawing.art}</g>
      <g className="pass-ink">{drawing.art}</g>
    </svg>
  );
}

// One shared set of filters for every doodle on the page.
export function DoodleFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="doodle-wobble" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="doodle-wobble-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
