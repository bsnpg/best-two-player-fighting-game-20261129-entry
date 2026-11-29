// Stage props: furnace, anvil, hanging chains, moon. Static silhouettes
// with one flickering furnace mouth. Kept dark so the fighters stay bright.
import { CANVAS_W, FLOOR_Y } from './config.js';

export function drawStageProps(ctx, t) {
  // Moon, low in the dusk sky on the right — clear of the HUD.
  ctx.fillStyle = '#e8e4d8';
  ctx.beginPath();
  ctx.arc(1140, 190, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(26,18,38,0.5)';
  ctx.beginPath(); ctx.arc(1130, 182, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1152, 200, 5, 0, Math.PI * 2); ctx.fill();

  // Furnace, far left: stone arch with a flickering mouth.
  ctx.fillStyle = '#1c1420';
  ctx.beginPath();
  ctx.moveTo(40, FLOOR_Y);
  ctx.lineTo(40, 380);
  ctx.quadraticCurveTo(40, 300, 130, 300);
  ctx.quadraticCurveTo(220, 300, 220, 380);
  ctx.lineTo(220, FLOOR_Y);
  ctx.closePath();
  ctx.fill();
  const flick = 0.75 + 0.25 * Math.sin(t * 0.3) * Math.sin(t * 0.11);
  ctx.fillStyle = `rgba(255, 110, 20, ${0.85 * flick})`;
  ctx.beginPath();
  ctx.moveTo(80, FLOOR_Y);
  ctx.lineTo(80, 470);
  ctx.quadraticCurveTo(130, 430, 180, 470);
  ctx.lineTo(180, FLOOR_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = `rgba(255, 200, 90, ${0.7 * flick})`;
  ctx.beginPath();
  ctx.moveTo(100, FLOOR_Y);
  ctx.lineTo(100, 500);
  ctx.quadraticCurveTo(130, 475, 160, 500);
  ctx.lineTo(160, FLOOR_Y);
  ctx.closePath();
  ctx.fill();

  // Anvil, centre-back, low and dark.
  ctx.fillStyle = '#120e16';
  ctx.fillRect(590, 540, 100, 18);
  ctx.fillRect(610, 558, 60, 62);
  ctx.fillRect(580, 528, 120, 14);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(580, 528, 120, 3);

  // Hanging chains, two, swaying almost imperceptibly.
  ctx.strokeStyle = '#0f0b13';
  ctx.lineWidth = 5;
  for (const cx of [420, 880]) {
    const sway = Math.sin(t * 0.02 + cx) * 3;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx + sway, 210);
    ctx.stroke();
    ctx.fillStyle = '#0f0b13';
    ctx.beginPath();
    ctx.arc(cx + sway, 222, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far rooftops, a dark skyline behind the courtyard.
  ctx.fillStyle = '#171021';
  ctx.fillRect(300, 470, 120, 150);
  ctx.beginPath();
  ctx.moveTo(300, 470); ctx.lineTo(360, 420); ctx.lineTo(420, 470); ctx.closePath();
  ctx.fill();
  ctx.fillRect(940, 500, 110, 120);
  ctx.beginPath();
  ctx.moveTo(940, 500); ctx.lineTo(995, 455); ctx.lineTo(1050, 500); ctx.closePath();
  ctx.fill();

  // A few lit windows, warm dots in the dark.
  ctx.fillStyle = 'rgba(255, 190, 90, 0.55)';
  ctx.fillRect(330, 500, 10, 14);
  ctx.fillRect(370, 530, 10, 14);
  ctx.fillRect(970, 530, 10, 14);
}
