import { useEffect, useRef, useState } from 'react';
import { SCENES, SceneArt } from './scenes.jsx';
import { lessMotion, useStage } from '../lib/stage.js';

// An action picture (see scenes.jsx). It rests on its clearest moment; when its turn to move
// comes it plays on from there, and it always finishes the loop before it rests again.
export default function InkScene({ id, label, size = 96, animate = false, className = '' }) {
  const ref = useRef(null);
  const staged = useStage(ref);
  const { still = 0, loop } = SCENES[id];
  const [u, setU] = useState(still);
  const wanted = useRef(false);
  wanted.current = Boolean(loop) && (staged || animate) && !lessMotion();
  const go = useRef(null);

  useEffect(() => {
    let raf = 0;
    let from = 0;
    let drawn = 0;
    const frame = (now) => {
      if (!from) from = now;
      const t = (now - from) / 1000 / loop;
      if (t >= 1) {
        from += Math.floor(t) * loop * 1000;
        if (!wanted.current) {
          raf = 0;
          setU(still);
          return;
        }
      }
      // Thirty drawings a second look as smooth as sixty, for half the work and battery.
      if (now - drawn > 30) {
        drawn = now;
        setU((still + t) % 1);
      }
      raf = requestAnimationFrame(frame);
    };
    go.current = () => {
      if (raf || !wanted.current) return;
      from = 0;
      raf = requestAnimationFrame(frame);
    };
    go.current();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
  }, [loop, still]);

  useEffect(() => { go.current?.(); }, [staged, animate]);

  return (
    <svg
      ref={ref}
      className={`doodle doodle--ink ${className}`.trim()}
      viewBox="0 0 96 96"
      width={size}
      height={size}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <SceneArt id={id} u={u} />
    </svg>
  );
}
