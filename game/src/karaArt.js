// KARA, the Ember Smith — P1. Broad shoulders, leather apron, forge hammer.
// Drawn facing right; the caller mirrors with scale(-1, 1) when facing left.
// All coordinates are in the fighter's local space: origin at the feet centre,
// x from -37 to +37, y from -168 (head) to 0 (floor).
import { COLOURS } from './config.js';

export function drawKara(ctx, f, t) {
  const bob = f.state === 'walk' ? Math.sin(t * 0.35) * 3 : 0;
  const crouch = (f.state === 'crouch' || f.state === 'block') ? 26 : 0;
  const flash = f.flash > 0;
  ctx.save();
  ctx.translate(f.x + 37, f.y + 168 + bob);
  if (f.facing === -1) ctx.scale(-1, 1);

  const body = flash ? '#ffffff' : '#3a2a22';
  const apron = flash ? '#ffffff' : '#5a3a22';
  const skin = flash ? '#ffffff' : '#e8b48c';
  const ember = flash ? '#ffffff' : COLOURS.kara;
  const emberDark = flash ? '#ffffff' : COLOURS.karaDark;

  // Legs: wide stance, heavy boots.
  ctx.fillStyle = body;
  ctx.fillRect(-26, -58 + crouch * 0.5, 20, 58 - crouch * 0.5);
  ctx.fillRect(6, -58 + crouch * 0.5, 20, 58 - crouch * 0.5);
  ctx.fillStyle = '#241a14';
  ctx.fillRect(-30, -12, 26, 12);
  ctx.fillRect(4, -12, 26, 12);

  // Apron over the torso.
  ctx.fillStyle = apron;
  ctx.beginPath();
  ctx.moveTo(-30, -118 + crouch);
  ctx.lineTo(30, -118 + crouch);
  ctx.lineTo(24, -52 + crouch * 0.5);
  ctx.lineTo(-24, -52 + crouch * 0.5);
  ctx.closePath();
  ctx.fill();
  // Apron straps.
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-18, -118 + crouch); ctx.lineTo(-12, -96 + crouch); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, -118 + crouch); ctx.lineTo(12, -96 + crouch); ctx.stroke();

  // Belt with a glowing ember buckle.
  ctx.fillStyle = '#1c130c';
  ctx.fillRect(-30, -66 + crouch * 0.5, 60, 10);
  ctx.fillStyle = ember;
  ctx.fillRect(-6, -66 + crouch * 0.5, 12, 10);

  // Head: beard, bandana, broad jaw.
  ctx.fillStyle = skin;
  ctx.fillRect(-14, -152 + crouch, 28, 26);
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(-14, -132 + crouch, 28, 12); // beard
  ctx.fillStyle = emberDark;
  ctx.fillRect(-16, -154 + crouch, 32, 8); // bandana
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(2, -146 + crouch, 5, 5); // eye

  // Arms + hammer. Arm pose depends on state.
  const attacking = f.state === 'attack';
  const armAngle = attacking ? -0.9 : 0.15;
  ctx.save();
  ctx.translate(20, -108 + crouch);
  ctx.rotate(armAngle);
  ctx.fillStyle = body;
  ctx.fillRect(-6, -8, 34, 16);
  ctx.fillStyle = skin;
  ctx.fillRect(24, -8, 12, 16);
  // Hammer: long handle, heavy head, ember edge.
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(28, -46, 8, 78);
  ctx.fillStyle = '#8a8f96';
  ctx.fillRect(14, -58, 36, 22);
  ctx.fillStyle = ember;
  ctx.fillRect(14, -58, 36, 4);
  ctx.restore();

  // Rear arm (resting on the hip).
  ctx.fillStyle = body;
  ctx.fillRect(-32, -108 + crouch, 14, 34);
  ctx.fillStyle = skin;
  ctx.fillRect(-32, -78 + crouch, 14, 12);

  // Ember glow at the chest when the special is ready (soft, radial).
  if (f.meter >= 100) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.25);
    const g = ctx.createRadialGradient(0, -100 + crouch, 4, 0, -100 + crouch, 34 + 8 * pulse);
    g.addColorStop(0, `rgba(255, 122, 26, ${0.35 + 0.25 * pulse})`);
    g.addColorStop(1, 'rgba(255, 122, 26, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -100 + crouch, 34 + 8 * pulse, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
