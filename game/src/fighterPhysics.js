// Fighter physics: gravity, floor, facing push, corner clamp, separation.
// Pure position integration; the state machine decides intent.
import { GRAVITY, FLOOR_Y, FIGHTER_W, CANVAS_W } from './config.js';
import { fighterHeight } from './fighter.js';

const WALL = 46; // stage edge margin

export function stepPhysics(f) {
  // Gravity while airborne.
  if (!f.onGround) {
    f.vy += GRAVITY;
    f.y += f.vy;
    const h = fighterHeight(f);
    if (f.y >= FLOOR_Y - h) {
      f.y = FLOOR_Y - h;
      f.vy = 0;
      f.onGround = true;
      if (f.state === 'jump') { f.state = 'idle'; f.stateFrame = 0; }
    }
  }
  f.x += f.vx;
  f.x = Math.max(WALL, Math.min(CANVAS_W - WALL - FIGHTER_W, f.x));
}

// Keep the two fighters from overlapping: push the lighter one back.
export function separate(a, b) {
  const aRight = a.x + FIGHTER_W;
  const bRight = b.x + FIGHTER_W;
  if (aRight > b.x && a.x < bRight) {
    const overlap = Math.min(aRight - b.x, bRight - a.x);
    const push = overlap / 2 + 0.5;
    if (a.x < b.x) { a.x -= push; b.x += push; }
    else { a.x += push; b.x -= push; }
    a.x = Math.max(WALL, Math.min(CANVAS_W - WALL - FIGHTER_W, a.x));
    b.x = Math.max(WALL, Math.min(CANVAS_W - WALL - FIGHTER_W, b.x));
  }
}
