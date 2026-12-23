import { useEffect, useState } from 'react';

// Hash-based routes need no server configuration, so the site works on any static host.
//   #/              Learning Timeline
//   #/day/3         a day
//   #/cards         Word cards (all sections)
//   #/cards/birds   one section
//   #/body          Parts of the body
//   #/progress      Progress
//   #/play          Play (planned, see GAME.md)
function parse(hash) {
  const path = hash.replace(/^#/, '') || '/';
  let m = path.match(/^\/day\/(\d+)\/?$/);
  if (m) return { name: 'day', day: Number(m[1]) };
  m = path.match(/^\/cards\/([a-z-]+)\/?$/);
  if (m) return m[1] === 'body' ? { name: 'body' } : { name: 'section', section: m[1] };
  if (/^\/animals\/?$/.test(path)) return { name: 'section', section: 'animals' };
  if (/^\/cards\/?$/.test(path)) return { name: 'cards' };
  if (/^\/body\/?$/.test(path)) return { name: 'body' };
  if (/^\/progress\/?$/.test(path)) return { name: 'progress' };
  if (/^\/play\/?$/.test(path)) return { name: 'play' };
  return { name: 'home' };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parse(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const homeHref = '#/';
export const dayHref = (n) => `#/day/${n}`;
export const cardsHref = '#/cards';
export const sectionHref = (id) => (id === 'body' ? '#/body' : `#/cards/${id}`);
export const bodyHref = '#/body';
export const progressHref = '#/progress';
export const playHref = '#/play';
