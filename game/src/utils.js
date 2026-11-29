// Small math helpers used across the game. No state, no side effects.
export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// Axis-aligned box overlap. Boxes are {x, y, w, h} with x/y the top-left.
export function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// Distance between two fighters' centres, used for facing and range checks.
export function centreDistance(a, b) {
  return Math.abs(a.cx - b.cx);
}
