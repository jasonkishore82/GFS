// The action pictures: ink people (and one walking stick figure) drawn as pure functions of
// time. A scene is { art: (u) => drawing, still, loop }: u runs from 0 to 1 over `loop`
// seconds, and `still` is the moment that reads best when nothing moves.
import day9 from './scenes/day9.jsx';

export const SCENES = { ...day9 };

export const isScene = (id) => Boolean(SCENES[id]);
export function SceneArt({ id, u }) {
  const scene = SCENES[id];
  return scene.art(u ?? scene.still ?? 0);
}
