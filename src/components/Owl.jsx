import { useEffect, useRef, useState } from 'react';

// Finneas, the GFS owl. Drawn like the word doodles (a shifted colour pass under
// wobbly ink lines), with a few more colours and a slow blink and head tilt.
export const COLOURS = {
  '--spot': '#c9a27a', // feathers
  '--spot-2': '#f2c35b', // beak and feet
  '--spot-3': '#f3e3c3', // chest
  '--spot-4': '#b5d1a4', // leaf
};

export function OwlArt() {
  return (
    <>
      <path className="bold" d="M6 110 C38 105 78 108 114 103" />
      <path d="M90 106 C96 99 103 97 110 97" />
      <path className="f4" d="M104 97 C104 89 111 85 116 86 C116 93 110 98 104 97 Z" />
      <path className="thin" d="M105 96 L113 88" />

      <g className="a-tilt">
        <path
          className="f"
          d="M34 44 L29 20 L45 32 C53 28 67 28 75 32 L91 20 L86 44 C95 58 95 80 85 94 C79 102 70 106 60 106 C50 106 41 102 35 94 C25 80 25 58 34 44 Z"
        />
        <path className="f3" d="M44 72 C44 62 51 58 60 58 C69 58 76 62 76 72 C76 89 70 100 60 100 C50 100 44 89 44 72 Z" />
        <path
          className="thin"
          d="M51 72 q2.5 3 5 0 M59 72 q2.5 3 5 0 M55 80 q2.5 3 5 0 M63 80 q2.5 3 5 0 M51 80 q2 2.5 4 0 M55 88 q2.5 3 5 0 M59 94 q2 2.5 4 0"
        />
        <path className="f" d="M35 60 C26 70 28 88 39 95 C42 84 43 72 41 61 Z" />
        <path className="f" d="M85 60 C94 70 92 88 81 95 C78 84 77 72 79 61 Z" />
        <path className="thin" d="M33 72 q4 4 8 3 M33 81 q4 4 8 2 M87 72 q-4 4 -8 3 M87 81 q-4 4 -8 2" />

        <circle className="fp" cx="47" cy="47" r="11.5" />
        <circle className="fp" cx="73" cy="47" r="11.5" />
        <g className="a-blink">
          <circle className="dot" cx="48.5" cy="48" r="5" />
          <circle className="dot" cx="71.5" cy="48" r="5" />
          <circle className="hl" cx="50.3" cy="46.2" r="1.6" />
          <circle className="hl" cx="73.3" cy="46.2" r="1.6" />
        </g>
        <path className="thin" d="M36 34 q11 -6 22 1 M62 35 q11 -7 22 -1" />
        <path className="f2" d="M55.5 57 H64.5 L60 66 Z" />
      </g>

      <path className="f2" d="M49 103 l-3 6 M52.5 103.5 v6.5 M56 103 l3 6 M64 103 l-3 6 M67.5 103.5 v6.5 M71 103 l3 6" />
    </>
  );
}

export default function Owl({ size = 120, label = 'Finneas the owl', className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`doodle owl${visible ? ' is-live' : ''} ${className}`.trim()}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={COLOURS}
    >
      <g className="pass-colour" filter="url(#doodle-wobble-soft)">
        <g transform="translate(3.2 3.4)">
          <OwlArt />
        </g>
      </g>
      <g className="pass-ink" filter="url(#doodle-wobble)">
        <OwlArt />
      </g>
    </svg>
  );
}
