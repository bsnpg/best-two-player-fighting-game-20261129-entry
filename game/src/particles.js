// Particles: a single list of short-lived visual bits. Update + draw.
// Types: spark (star), ember (drifting glow), dust (soft puff), shard (ice).
import { makeRng, range } from './random.js';

let particles = [];
let rng = makeRng(1337);

export function particlesInit(seed) {
  particles = [];
  rng = makeRng(seed || 1337);
}

export function spawnParticle(p) {
  particles.push(p);
}

export function updateParticles() {
  for (const p of particles) {
    p.life--;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.grav || 0;
    p.vx *= p.drag || 1;
    if (p.type === 'ember') { p.vy -= 0.02; p.x += Math.sin((p.life + p.seed) * 0.1) * 0.3; }
  }
  particles = particles.filter((p) => p.life > 0);
}

export function drawParticles(ctx) {
  for (const p of particles) {
    const a = Math.max(0, p.life / p.maxLife);
    if (p.type === 'spark') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.colour;
      ctx.fillRect(-p.size, -1.5, p.size * 2, 3);
      ctx.fillRect(-1.5, -p.size, 3, p.size * 2);
      ctx.restore();
    } else if (p.type === 'ember') {
      ctx.globalAlpha = a * 0.9;
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * a + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.type === 'dust') {
      ctx.globalAlpha = a * 0.35;
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (1.6 - a * 0.6), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.type === 'shard') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      ctx.globalAlpha = a;
      ctx.fillStyle = p.colour;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 0.5, 0);
      ctx.lineTo(0, p.size);
      ctx.lineTo(-p.size * 0.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (p.type === 'ring') {
      ctx.globalAlpha = a;
      ctx.strokeStyle = p.colour;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (1.6 - a), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  ctx.globalAlpha = 1;
}

export function particleCount() { return particles.length; }
export { range };
