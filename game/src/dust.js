// Dust and ambient embers: landing puffs, dash trails, furnace embers
// drifting up through the stage. Quiet, never competing with the fighters.
import { spawnParticle } from './particles.js';
import { makeRng, range } from './random.js';

const rng = makeRng(777);

export function puffDust(x, y, n) {
  for (let i = 0; i < (n || 5); i++) {
    spawnParticle({
      type: 'dust', x: x + range(rng, -14, 14), y: y - range(rng, 0, 4),
      vx: range(rng, -0.8, 0.8), vy: range(rng, -0.9, -0.2),
      grav: -0.01, size: range(rng, 5, 10),
      colour: '#8a7a96', life: 22, maxLife: 22,
    });
  }
}

export function dashTrail(x, y, facing) {
  for (let i = 0; i < 4; i++) {
    spawnParticle({
      type: 'dust', x: x - facing * i * 8, y: y - 6,
      vx: -facing * range(rng, 0.5, 1.5), vy: range(rng, -0.4, 0),
      grav: 0, size: range(rng, 4, 8),
      colour: '#6a5a7a', life: 16, maxLife: 16,
    });
  }
}

// One ambient ember rising from the furnace side of the stage.
export function ambientEmber() {
  spawnParticle({
    type: 'ember',
    x: range(rng, 90, 320), y: 600,
    vx: range(rng, -0.2, 0.2), vy: range(rng, -1.4, -0.7),
    grav: 0, size: range(rng, 1.5, 3.5), seed: rng() * 10,
    colour: rng() < 0.5 ? '#ff7a1a' : '#ffb347',
    life: 120, maxLife: 120,
  });
}
