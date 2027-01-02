import { GROUND, clamp, ease, inScene, mix } from '../figure.jsx';

// Shared movement for the action pictures.

// where a point of a figure's own grid lands in the 96 x 96 scene
export const spot = (at, s, bust) => (x, y) => (bust ? inScene(at, s, [x, y]) : [at[0] + x * s, at[1] + (y - GROUND) * s]);
export const blinkAt = (u, ...times) => (times.some((t) => Math.abs(u - t) < 0.022) ? 1 : 0);
// one figure's part of the loop: 0 before a, 1 after b, eased
export const part = (u, a, b) => ease((u - a) / (b - a));
// in by b, out again after c
export const span = (u, a, b, c, d) => part(u, a, b) * (1 - part(u, c, d));

const FLOOR = GROUND - 15;
// One foot of a side-on stride at phase v: down and moving back, then lifted through.
function foot(v, { reach, stance, lift, kick = 0 }) {
  const u = ((v % 1) + 1) % 1;
  if (u < stance) {
    const f = u / stance;
    const heel = ease((f - 0.62) / 0.38);
    return { to: [mix(reach, -reach, f), FLOOR - 9 * heel], r: mix(-16 * (1 - ease(f / 0.2)), 30, heel) };
  }
  const f = (u - stance) / (1 - stance);
  return { to: [mix(-reach, reach, (1 - Math.cos(Math.PI * f)) / 2), FLOOR - 9 * (1 - f) - lift * Math.sin(Math.PI * f) - kick * Math.sin(Math.PI * Math.min(1, f * 1.45))], r: mix(30, -16, ease(f)) };
}
// A figure walking to the right (turn it with `turn`): spread this into Fig's props.
export function walking(u, { reach = 33, arms = true } = {}) {
  const g = { reach, stance: 0.6, lift: 12 };
  const swing = Math.cos(u * Math.PI * 2);
  return {
    drop: 6 + 3 * Math.cos((u - 0.1) * Math.PI * 4),
    lean: 3,
    legL: foot(u, g),
    legR: foot(u + 0.5, g),
    ...(arms && { armL: { to: [-32 * swing + 4, 300 - 10 * Math.abs(swing)], bend: -1 }, armR: { to: [32 * swing + 6, 300 - 10 * Math.abs(swing)], bend: -1 } }),
  };
}
export function running(u) {
  const g = { reach: 47, stance: 0.34, lift: 24, kick: 30 };
  const s = Math.cos(u * Math.PI * 2);
  return {
    drop: 13 - 12 * Math.abs(Math.sin((u + 0.07) * Math.PI * 2)),
    lean: 13,
    legL: foot(u, g),
    legR: foot(u + 0.5, g),
    armL: { to: [22 - 48 * s, 262 + 6 * s], bend: -1, hand: 'fist' },
    armR: { to: [30 + 48 * s, 262 - 6 * s], bend: -1, hand: 'fist' },
  };
}
export const between = (v, a, b) => clamp((v - a) / (b - a));
