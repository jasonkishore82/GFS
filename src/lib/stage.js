import { useEffect, useState } from 'react';

// Which pictures may move. A page can hold a hundred, so at most two move at a time: the one
// nearest the middle of the screen, and the one under the pointer, in focus or last tapped.
// Everything else is a still, and nothing off screen moves. With reduced motion, nothing does.
const items = new Map(); // node -> { seen, set, on }
let chosen = null; // the picture the person is pointing at, or tapped last
let timer = 0;
let observer = null;

export const lessMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function settle() {
  const middle = window.innerHeight / 2;
  const centre = window.innerWidth / 2;
  let best = null;
  let least = Infinity;
  if (!lessMotion() && !document.hidden) {
    items.forEach((it, node) => {
      if (!it.seen) return;
      const r = node.getBoundingClientRect();
      const far = Math.hypot((r.left + r.width / 2 - centre) * 0.6, r.top + r.height / 2 - middle);
      if (far < least) { least = far; best = node; }
    });
  }
  items.forEach((it, node) => {
    const on = !lessMotion() && it.seen && (node === best || node === chosen);
    if (on !== it.on) { it.on = on; it.set(on); }
  });
}
const soon = (ms = 140) => { clearTimeout(timer); timer = setTimeout(settle, ms); };

function point(event) {
  let next = null;
  items.forEach((it, node) => {
    if (it.seen && (node.closest('button, a, article, label, li') || node).contains(event.target)) next = node;
  });
  if (next && next !== chosen) { chosen = next; soon(40); }
}

function start() {
  observer = new IntersectionObserver((list) => {
    list.forEach((e) => { const it = items.get(e.target); if (it) it.seen = e.isIntersecting; });
    soon();
  }, { threshold: 0.5 });
  window.addEventListener('scroll', () => soon(), { passive: true, capture: true });
  window.addEventListener('resize', () => soon());
  document.addEventListener('visibilitychange', () => soon(0));
  document.addEventListener('pointerover', point, { passive: true });
  document.addEventListener('pointerdown', point, { passive: true });
  document.addEventListener('focusin', point);
}

// true while the picture in `ref` is one of those that may move
export function useStage(ref) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    if (!observer) start();
    items.set(node, { seen: false, on: false, set: setOn });
    observer.observe(node);
    return () => {
      observer.unobserve(node);
      items.delete(node);
      if (chosen === node) chosen = null;
      soon();
    };
  }, [ref]);
  return on;
}
