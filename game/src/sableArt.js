// SABLE, the Frost Duelist — P2. Lean, tall, long coat, rapier.
// Drawn facing right; the caller mirrors with scale(-1, 1) when facing left.
// Local space: origin at the feet centre, x from -37 to +37, y -168..0.
import { COLOURS } from './config.js';

export function drawSable(ctx, f, t) {
  const bob = f.state === 'walk' ? Math.sin(t * 0.4 + 2) * 2 : 0;
  const crouch = (f.state === 'crouch' || f.state === 'block') ? 24 : 0;
  const flash = f.flash > 0;
  ctx.save();
  ctx.translate(f.x + 37, f.y + 168 + bob);
  if (f.facing === -1) ctx.scale(-1, 1);

  const coat = flash ? '#ffffff' : '#1d3a5c';
  const coatDark = flash ? '#ffffff' : '#12263d';
  const skin = flash ? '#ffffff' : '#e8c8a8';
  const frost = flash ? '#ffffff' : COLOURS.sable;
  const frostGlow = flash ? '#ffffff' : COLOURS.sableGlow;

  // Legs: slim, long coat tails.
  ctx.fillStyle = coatDark;
  ctx.fillRect(-16, -70 + crouch * 0.5, 13, 70 - crouch * 0.5);
  ctx.fillRect(3, -70 + crouch * 0.5, 13, 70 - crouch * 0.5);
  ctx.fillStyle = '#0d1622';
  ctx.fillRect(-20, -12, 18, 12);
  ctx.fillRect(2, -12, 18, 12);

  // Long coat, flaring at the bottom.
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-20, -126 + crouch);
  ctx.lineTo(20, -126 + crouch);
  ctx.lineTo(28, -48 + crouch * 0.5);
  ctx.lineTo(-28, -48 + crouch * 0.5);
  ctx.closePath();
  ctx.fill();
  // Frost trim down the front.
  ctx.strokeStyle = frost;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -126 + crouch); ctx.lineTo(0, -56 + crouch * 0.5); ctx.stroke();
  // Belt.
  ctx.fillStyle = '#0d1622';
  ctx.fillRect(-20, -72 + crouch * 0.5, 40, 8);
  ctx.fillStyle = frost;
  ctx.fillRect(-4, -72 + crouch * 0.5, 8, 8);

  // Head: sharp jaw, silver hair swept back, high collar.
  ctx.fillStyle = skin;
  ctx.fillRect(-11, -150 + crouch, 22, 24);
  ctx.fillStyle = '#dfe8f0';
  ctx.fillRect(-13, -156 + crouch, 26, 10); // hair
  ctx.fillRect(-13, -156 + crouch, 6, 22);
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(2, -144 + crouch, 4, 4); // eye
  // High collar.
  ctx.fillStyle = coatDark;
  ctx.fillRect(-14, -130 + crouch, 28, 10);

  // Rapier arm: extended forward, thin blade with a frost glint.
  const attacking = f.state === 'attack';
  const armAngle = attacking ? -0.15 : 0.1;
  ctx.save();
  ctx.translate(16, -112 + crouch);
  ctx.rotate(armAngle);
  ctx.fillStyle = coat;
  ctx.fillRect(-4, -6, 30, 12);
  ctx.fillStyle = skin;
  ctx.fillRect(22, -6, 10, 12);
  // Rapier: long thin blade.
  ctx.strokeStyle = '#dfe8f0';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(96, -2); ctx.stroke();
  ctx.strokeStyle = frostGlow;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(30, -1); ctx.lineTo(96, -3); ctx.stroke();
  // Guard.
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(26, -10, 6, 20);
  ctx.restore();

  // Rear arm, hand near the chest.
  ctx.fillStyle = coat;
  ctx.fillRect(-26, -112 + crouch, 12, 30);
  ctx.fillStyle = skin;
  ctx.fillRect(-26, -86 + crouch, 12, 10);

  // Frost glint at the chest when the special is ready (soft, radial).
  if (f.meter >= 100) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.25 + 1);
    const g = ctx.createRadialGradient(0, -104 + crouch, 4, 0, -104 + crouch, 32 + 8 * pulse);
    g.addColorStop(0, `rgba(55, 200, 255, ${0.35 + 0.25 * pulse})`);
    g.addColorStop(1, 'rgba(55, 200, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -104 + crouch, 32 + 8 * pulse, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
