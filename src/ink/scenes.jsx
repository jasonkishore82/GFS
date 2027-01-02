// The action pictures: ink people (and one walking stick figure) drawn as pure functions of
// time. A scene is { art: (u) => drawing, still, loop }: u runs from 0 to 1 over `loop`
// seconds, and `still` is the moment that reads best when nothing moves.
import antonyms2 from './scenes/antonyms2.jsx';
import daily from './scenes/daily.jsx';
import day9 from './scenes/day9.jsx';
import grade1 from './scenes/grade1.jsx';
import grammar from './scenes/grammar.jsx';
import people2 from './scenes/people2.jsx';
import routine from './scenes/routine.jsx';
import school from './scenes/school.jsx';
import things from './scenes/things.jsx';
import verbs1 from './scenes/verbs1.jsx';
import verbs2 from './scenes/verbs2.jsx';
import verbs3 from './scenes/verbs3.jsx';
import verbs4 from './scenes/verbs4.jsx';
import words2 from './scenes/words2.jsx';

export const SCENES = { ...antonyms2, ...daily, ...day9, ...grade1, ...grammar, ...people2, ...routine, ...school, ...things, ...verbs1, ...verbs2, ...verbs3, ...verbs4, ...words2 };

export const isScene = (id) => Boolean(SCENES[id]);
export function SceneArt({ id, u }) {
  const scene = SCENES[id];
  return scene.art(u ?? scene.still ?? 0);
}
