// Hitboxes: attack reach vs hurtbox overlap, facing-aware.
// The attacker's front edge is the edge facing the defender.
import { FIGHTER_W } from './config.js';
import { moveDef, moveIsActive } from './moves.js';
import { boxesOverlap } from './utils.js';
import { fighterHeight } from './fighter.js';

export function hurtbox(f) {
  return { x: f.x, y: f.y, w: FIGHTER_W, h: fighterHeight(f) };
}

// The attack box while a move is in its active window; null otherwise.
export function attackBox(f) {
  if (f.state !== 'attack' || !f.attack) return null;
  if (!moveIsActive(f.attack, f.attackFrame)) return null;
  const m = moveDef(f.attack);
  const h = fighterHeight(f);
  const front = f.facing === 1 ? f.x + FIGHTER_W : f.x;
  const boxX = f.facing === 1 ? front : front - m.reach;
  // Attacks hit at torso height (and slightly lower for kicks).
  const yOff = f.attack === 'kick' ? h * 0.45 : h * 0.25;
  return { x: boxX, y: f.y + yOff, w: m.reach, h: h * 0.5 };
}

// Does attacker a's live attack box touch defender d's hurtbox?
export function attackLands(a, d) {
  const box = attackBox(a);
  if (!box) return false;
  return boxesOverlap(box, hurtbox(d));
}

// Where the hit connects, for sparks: the front edge of the defender.
export function impactPoint(attacker, defender) {
  const box = attackBox(attacker);
  const x = attacker.facing === 1
    ? Math.min(box.x + box.w, defender.x + FIGHTER_W)
    : Math.max(box.x, defender.x);
  return { x, y: box.y + box.h / 2 };
}
