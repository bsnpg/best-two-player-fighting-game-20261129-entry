// Hit sparks: the star burst + ring that lands on a clean hit.
// Coloured by the attacker's palette; bigger for heavy and special.
import { spawnParticle } from './particles.js';
import { makeRng, range } from './random.js';

const rng = makeRng(4242);

export function burstHit(x, y, colour, power) {
  const n = power >= 3 ? 16 : power === 2 ? 11 : 7;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + rng() * 0.4;
    const sp = range(rng, 2, 2 + power * 1.6);
    spawnParticle({
      type: 'spark', x, y,
      vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1,
      grav: 0.12, drag: 0.92,
      size: range(rng, 5, 5 + power * 3),
      rot: rng() * Math.PI,
      colour: i % 3 === 0 ? '#ffffff' : colour,
      life: 14 + power * 4, maxLife: 14 + power * 4,
    });
  }
  spawnParticle({
    type: 'ring', x, y, vx: 0, vy: 0, grav: 0,
    size: 10 + power * 8, colour, life: 12, maxLife: 12,
  });
}

export function burstBlock(x, y) {
  for (let i = 0; i < 6; i++) {
    const ang = -Math.PI / 2 + (rng() - 0.5) * 2.2;
    spawnParticle({
      type: 'spark', x, y,
      vx: Math.cos(ang) * range(rng, 1.5, 3), vy: Math.sin(ang) * range(rng, 1.5, 3),
      grav: 0.1, drag: 0.94,
      size: 4, rot: rng() * Math.PI,
      colour: '#cfe8ff', life: 10, maxLife: 10,
    });
  }
}

export function burstSpecial(x, y, colour, frost) {
  burstHit(x, y, colour, 4);
  const n = 14;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2;
    spawnParticle({
      type: frost ? 'shard' : 'ember', x, y,
      vx: Math.cos(ang) * range(rng, 3, 6), vy: Math.sin(ang) * range(rng, 2, 4) - 2,
      grav: frost ? 0.15 : -0.02, drag: 0.96,
      size: range(rng, 4, 9), rot: rng() * Math.PI, seed: i,
      colour: frost ? '#aee9ff' : '#ffb347',
      life: 30, maxLife: 30,
    });
  }
}
