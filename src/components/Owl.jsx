import { useEffect, useId, useRef, useState } from 'react';

// Finneas, the GFS owl: a flat 2D vector of simple shapes in a small palette,
// with a slow blink and head tilt. The word doodles keep their pencil style.
export const OWL = {
  navy: '#262b63',
  feather: '#8a5a4a',
  wing: '#6b3a2e',
  belly: '#f6f3ee',
  shade: '#dde2ea',
  gold: '#f8c249',
  coral: '#f2736d',
  leaf: '#1f5c99',
};

export function OwlArt({ id = 'finneas', perch = true }) {
  const clip = `${id}-body`;
  const body =
    'M34 52 C34 36 46 26 60 26 C74 26 86 36 86 52 V97 C86 101 83 104 79 104 H41 C37 104 34 101 34 97 Z';
  return (
    <>
      <defs>
        <clipPath id={clip}>
          <path d={body} />
        </clipPath>
      </defs>

      {perch && (
        <>
          <path fill={OWL.navy} d="M10 105 H106 a3.5 3.5 0 0 1 0 7 H10 a3.5 3.5 0 0 1 0 -7 Z" />
          <path fill={OWL.leaf} d="M96 105 C96 96 104 90 112 90 C112 99 105 105 96 105 Z" />
          <path stroke={OWL.belly} strokeWidth="1" fill="none" d="M99 102 L109 93" />
        </>
      )}

      <g className="a-tilt">
        <path fill={OWL.navy} d="M37 44 L33 18 L54 32 Z M83 44 L87 18 L66 32 Z" />
        <path fill={OWL.feather} d={body} />
        <g clipPath={`url(#${clip})`}>
          <path fill={OWL.wing} d="M41 60 C29 62 25 78 27 94 C28 101 34 104 41 104 Z" />
          <path fill={OWL.wing} d="M79 60 C91 62 95 78 93 94 C92 101 86 104 79 104 Z" />
          <path fill={OWL.belly} d="M46 72 C46 63 52 59 60 59 C68 59 74 63 74 72 V104 H46 Z" />
          <path fill={OWL.shade} d="M46 90 H74 V104 H46 Z" />
          <path fill={OWL.navy} opacity="0.1" d="M30 82 H90 V90 H30 Z" />
        </g>
        <path
          stroke={OWL.belly}
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          d="M31 74 q5 -2 9 0 M31 82 q5 -2 9 0 M89 74 q-5 -2 -9 0 M89 82 q-5 -2 -9 0"
        />
        <path
          stroke={OWL.navy}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          d="M53 72 l3 3 l3 -3 M61 72 l3 3 l3 -3 M57 80 l3 3 l3 -3"
        />

        <circle fill={OWL.gold} cx="48.5" cy="48" r="14" />
        <circle fill={OWL.gold} cx="71.5" cy="48" r="14" />
        <circle fill={OWL.belly} cx="48.5" cy="48" r="9.5" />
        <circle fill={OWL.belly} cx="71.5" cy="48" r="9.5" />
        <g className="a-blink">
          <circle fill={OWL.navy} cx="50" cy="48.5" r="5" />
          <circle fill={OWL.navy} cx="70" cy="48.5" r="5" />
          <circle fill={OWL.belly} cx="51.6" cy="46.8" r="1.5" />
          <circle fill={OWL.belly} cx="71.6" cy="46.8" r="1.5" />
        </g>
        <path fill={OWL.coral} d="M55 60 H65 L60 69 Z" />
        <path stroke={OWL.belly} strokeWidth="1.2" strokeLinecap="round" fill="none" d="M38 32 q9 -4 17 1 M65 33 q8 -5 17 -1" />
      </g>

      <path fill={OWL.coral} d="M43 106 a6 5 0 0 1 12 0 Z M65 106 a6 5 0 0 1 12 0 Z" />
    </>
  );
}

// perch={false} leaves out his own bar and leaf, for when he sits on something the page draws.
export default function Owl({ size = 120, label = 'Finneas the owl', className = '', perch = true }) {
  const ref = useRef(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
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
    >
      <OwlArt id={`finneas-${uid}`} perch={perch} />
    </svg>
  );
}
