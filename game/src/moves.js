// Move table: every attack's reach, timing, damage and feel, in one place.
// Frames are at 60fps. startup = frames before the hitbox goes live,
// active = frames the hitbox is live, recovery = frames before control returns.
import { MOVES } from './config.js';

export function moveDef(name) {
  return MOVES[name];
}

// Total frames from button press to control returning.
export function moveTotal(name) {
  const m = MOVES[name];
  return m.startup + m.active + m.recovery;
}

// Is the move in its active (hitting) window at this many frames in?
export function moveIsActive(name, framesIn) {
  const m = MOVES[name];
  return framesIn >= m.startup && framesIn < m.startup + m.active;
}

// Damage dealt, with a small bonus when the attack lands as a counter-hit.
export function moveDamage(name, counter) {
  return MOVES[name].damage + (counter ? 2 : 0);
}
