import { useEffect, useState } from 'react';

// Hash-based routes (#/ and #/day/3) need no server configuration,
// so the site works on any static host.
function parse(hash) {
  const path = hash.replace(/^#/, '') || '/';
  const match = path.match(/^\/day\/(\d+)\/?$/);
  if (match) return { name: 'day', day: Number(match[1]) };
  const section = path.match(/^\/(animals)\/?$/);
  if (section) return { name: 'section', section: section[1] };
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

export const dayHref = (n) => `#/day/${n}`;
export const homeHref = '#/';
export const sectionHref = (id) => `#/${id}`;
