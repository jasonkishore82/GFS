// Arrow keys for a row of choices (tabs, the language switch): left and right move to the one
// beside and pick it, Home and End go to the ends. Only the chosen one is a Tab stop.
export function onArrows(event, count, at, pick) {
  const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: count - 1 }[event.key];
  if (to === undefined || event.ctrlKey || event.metaKey || event.altKey) return;
  event.preventDefault();
  const next = (to + count) % count;
  pick(next);
  event.currentTarget.querySelectorAll('button')[next]?.focus();
}
