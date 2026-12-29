// Every picture on the site, by id. The style is flat 2D vector, the same as Finneas:
// flat fills from one palette (flat/kit.jsx), no outlines, shading as hard-edged colour
// blocks, at most a few thin straight detail lines. Each id is the English word's slug
// (or animal-<name>, bird-<name> for the sections). To add a drawing, add it to one of
// the files in ./flat and its id to ids.json. New drawings keep to this style.
import ids from './ids.json';
import animals from './flat/animals.jsx';
import day1 from './flat/day1.jsx';
import day2 from './flat/day2.jsx';
import day3 from './flat/day3.jsx';
import day4 from './flat/day4.jsx';
import day5 from './flat/day5.jsx';
import day6 from './flat/day6.jsx';
import extra from './flat/extra.jsx';
import family2 from './flat/family2.jsx';
import topics1 from './flat/topics1.jsx';
import topics2 from './flat/topics2.jsx';
import topics3 from './flat/topics3.jsx';
import topics4 from './flat/topics4.jsx';
import topics5 from './flat/topics5.jsx';
import colours2 from './flat/colours2.jsx';
import more1 from './flat/more1.jsx';
import more2 from './flat/more2.jsx';
import more3 from './flat/more3.jsx';
import more4 from './flat/more4.jsx';
import more5 from './flat/more5.jsx';
import tech2 from './flat/tech2.jsx';
import flags2 from './flat/flags2.jsx';
import adj2 from './flat/adj2.jsx';
import days7to9 from './flat/days7to9.jsx';
import workplaces from './flat/workplaces.jsx';
import schoollife from './flat/schoollife.jsx';
import collegelife from './flat/collegelife.jsx';
import worklife from './flat/worklife.jsx';
import romance from './flat/romance.jsx';
import pronouns from './flat/pronouns.jsx';
import grammar2 from './flat/grammar2.jsx';
import verbs2 from './flat/verbs2.jsx';
import verbs3 from './flat/verbs3.jsx';
import verbs4 from './flat/verbs4.jsx';
import antonyms from './flat/antonyms.jsx';

const drawings = { ...animals, ...day1, ...day2, ...day3, ...day4, ...day5, ...day6, ...extra, ...family2, ...topics1, ...topics2, ...topics3, ...topics4, ...topics5, ...colours2, ...more1, ...more2, ...more3, ...more4, ...more5, ...tech2, ...flags2, ...adj2, ...days7to9, ...workplaces, ...schoollife, ...collegelife, ...worklife, ...romance, ...pronouns, ...grammar2, ...verbs2, ...verbs3, ...verbs4, ...antonyms };

export function getIllustration(id) {
  return drawings[id] ? { art: drawings[id], flat: true } : undefined;
}

export const illustrationIds = ids;

if (import.meta.env.DEV) {
  const missing = ids.filter((id) => !drawings[id]);
  const unlisted = Object.keys(drawings).filter((id) => !ids.includes(id));
  if (missing.length || unlisted.length) console.warn('Drawing ids out of sync', { missing, unlisted });
}
