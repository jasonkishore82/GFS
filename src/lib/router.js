import { useEffect, useLayoutEffect, useState } from 'react';
import { LEARN } from './features.js';
import { TARGETS, lastSchoolLanguage } from './language.jsx';
import { stopSpeech } from './speech.js';

// Hash-based routes need no server configuration, so the site works on any static host.
//   #/               Welcome: Finneas and two doors, GFS School and Learning Lab
//   #/school         GFS School: pick German, French or Spanish. Each is a school of its own
//   #/school/de      the German school: the 12 grades; a grade marked open in data/grades.js can be opened
//   #/school/de/1    Grade 1; #/school/de/1/colours a unit, #/school/de/1/colours/paint an assignment, #/school/de/1/test
//   #/school/1/...   the old addresses, sent on to the school opened last
//   #/learn          Learn: the lesson path (off, see features.js: opens Words)
//   #/lesson/d3-2    a lesson on that path (off with it: opens Words)
//   #/day/3          a day's full word list
//   #/newyear        sent on to /newyear/, the New Year page (newyear/index.html, src/newyear)
//   #/words          Learning Lab's first page: the topics. Unknown addresses open it too
//   #/words/birds    one topic's word cards
//   #/words/antonyms Antonyms: opposite pairs, a matching game and a quiz (also #/antonyms)
//   #/body           Parts of the body (a topic under Words)
//   #/interactive/family  Family portrait (Interactive learning, under Words)
//   #/grammar        Grammar, a section under Words, with its interactive subsections
//   #/grammar/pronouns  one subsection: its table and a short quiz
//   #/images         Game assets: drawings for the interactive learning games (also /images/)
//   #/routine        the days
//   #/progress       Progress
//   #/assessment     Assessments, one per day
//   #/assessment/3   Assessment 3 as a quiz (a test of Day 3)
//   #/exam/3         Assessment 3 as an exam: type each answer
//   #/assessment/t/animals, #/exam/t/animals   the Animals topic as a quiz or an exam
function parse(hash) {
  const path = hash.replace(/^#/, '') || '/';
  if (path === '/') return { name: 'welcome' };
  const school = path.match(/^\/school(?:\/([a-z]+))?(?:\/(\d+))?(?:\/([a-z]+))?(?:\/([a-z0-9-]+))?\/?$/);
  if (school) {
    const [, lang, grade, unit, act] = school;
    if (!TARGETS.some((t) => t.code === lang)) return { name: 'schools' };
    return grade === '1' ? { name: 'grade1', lang, unit, act } : { name: 'school', lang };
  }
  if (/^\/learn\/?$/.test(path)) return { name: LEARN ? 'learn' : 'words' };
  let m = path.match(/^\/lesson\/([a-z0-9-]+)\/?$/);
  if (m) return LEARN ? { name: 'lesson', lesson: m[1] } : { name: 'words' };
  m = path.match(/^\/assessment\/(\d+)\/?$/);
  if (m) return { name: 'lesson', lesson: `a-${m[1]}` };
  m = path.match(/^\/assessment\/t\/([a-z-]+)\/?$/);
  if (m) return { name: 'lesson', lesson: `t-${m[1]}` };
  m = path.match(/^\/exam\/(\d+)\/?$/);
  if (m) return { name: 'exam', test: `a-${m[1]}` };
  m = path.match(/^\/exam\/t\/([a-z-]+)\/?$/);
  if (m) return { name: 'exam', test: `t-${m[1]}` };
  m = path.match(/^\/day\/(\d+)\/?$/);
  if (m) return { name: 'day', day: Number(m[1]) };
  m = path.match(/^\/(?:words|cards)\/([a-z-]+)\/?$/);
  if (m) return m[1] === 'body' ? { name: 'body' } : { name: 'section', section: m[1] };
  if (/^\/animals\/?$/.test(path)) return { name: 'section', section: 'animals' };
  if (/^\/antonyms\/?$/.test(path)) return { name: 'section', section: 'antonyms' };
  if (/^\/(?:words|cards)\/?$/.test(path)) return { name: 'words' };
  if (/^\/body\/?$/.test(path)) return { name: 'body' };
  if (/^\/interactive\/family\/?$/.test(path)) return { name: 'family' };
  m = path.match(/^\/grammar\/([a-z-]+)\/?$/);
  if (m) return { name: 'grammar-topic', topic: m[1] };
  if (/^\/grammar\/?$/.test(path)) return { name: 'grammar' };
  if (/^\/images\/?$/.test(path)) return { name: 'images' };
  if (/^\/routine\/?$/.test(path)) return { name: 'routine' };
  if (/^\/progress\/?$/.test(path)) return { name: 'progress' };
  if (/^\/(?:assessment|play)\/?$/.test(path)) return { name: 'assessment' };
  return { name: LEARN ? 'learn' : 'words' };
}

// Old School addresses had no language in them.
function current() {
  if (/^#\/newyear\/?$/i.test(window.location.hash)) {
    window.location.replace('newyear/');
    return { name: 'newyear' };
  }
  const old = window.location.hash.match(/^#\/school\/1(\/.*)?$/);
  if (old) {
    const lang = lastSchoolLanguage();
    window.history.replaceState(null, '', lang ? `#/school/${lang}/1${old[1] || ''}` : '#/school');
  }
  return parse(window.location.hash);
}

// How far down each address was scrolled, so Back returns to the same place in a long list.
// A link always opens its page at the top.
const places = new Map();
let top = 0;

export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    let here = window.location.hash;
    let link = 0; // when a link was last pressed
    const onClick = (e) => {
      if (e.target.closest?.('a[href^="#"]')) link = Date.now();
      places.set(here, window.scrollY);
    };
    const onScroll = () => {
      if (window.location.hash === here) places.set(here, window.scrollY);
    };
    const onChange = () => {
      stopSpeech();
      const next = current();
      here = window.location.hash;
      top = Date.now() - link < 1000 ? 0 : places.get(here) || 0;
      link = 0;
      setRoute(next);
    };
    window.addEventListener('click', onClick, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onChange);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onChange);
    };
  }, []);
  // Once the new page is drawn. The first page is left where the browser puts it.
  const [first] = useState(route);
  useLayoutEffect(() => {
    if (route !== first) window.scrollTo(0, top);
  }, [route, first]);
  return route;
}

export const welcomeHref = '#/';
export const schoolHref = '#/school';
export const gradesHref = (lang) => `#/school/${lang}`;
export const gradeHref = (lang, n) => `#/school/${lang}/${n}`;
export const grade1Href = (lang, unit, act) => [gradeHref(lang, 1), unit, act].filter(Boolean).join('/');
// Where Learning Lab starts.
export const homeHref = LEARN ? '#/learn' : '#/words';
export const lessonHref = (id) => `#/lesson/${id}`;
export const dayHref = (n) => `#/day/${n}`;
export const wordsHref = '#/words';
export const cardsHref = wordsHref;
export const sectionHref = (id) => (id === 'body' ? '#/body' : `#/words/${id}`);
export const bodyHref = '#/body';
export const familyPortraitHref = '#/interactive/family';
export const grammarHref = '#/grammar';
export const grammarTopicHref = (id) => `#/grammar/${id}`;
export const imagesHref = '#/images';
export const routineHref = '#/routine';
export const progressHref = '#/progress';
export const assessmentHref = '#/assessment';
export const assessmentTestHref = (n) => `#/assessment/${n}`;
export const examHref = (n) => `#/exam/${n}`;
export const topicTestHref = (id) => `#/assessment/t/${id}`;
export const topicExamHref = (id) => `#/exam/t/${id}`;
