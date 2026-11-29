// Stage: the forge courtyard at dusk. Muted, dark, never fighting the sprites.
// Warm furnace glow on the left, cool moonlight on the right, stone floor.
import { CANVAS_W, CANVAS_H, FLOOR_Y, COLOURS } from './config.js';
import { drawStageProps } from './stageProps.js';

export function drawStage(ctx, t) {
  // Sky: vertical gradient, dusk purple to deep ink.
  const sky = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  sky.addColorStop(0, '#1a1226');
  sky.addColorStop(0.55, '#2a1a33');
  sky.addColorStop(1, '#3a2230');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, FLOOR_Y);

  // Warm furnace glow, left. Cool moon glow, right.
  const warm = ctx.createRadialGradient(150, 470, 20, 150, 470, 420);
  warm.addColorStop(0, 'rgba(255, 122, 26, 0.28)');
  warm.addColorStop(1, 'rgba(255, 122, 26, 0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, CANVAS_W, FLOOR_Y);
  const cool = ctx.createRadialGradient(1150, 130, 20, 1150, 130, 380);
  cool.addColorStop(0, 'rgba(55, 200, 255, 0.16)');
  cool.addColorStop(1, 'rgba(55, 200, 255, 0)');
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, CANVAS_W, FLOOR_Y);

  drawStageProps(ctx, t);

  // Floor: dark stone with perspective lines and a centre seam.
  ctx.fillStyle = COLOURS.floor;
  ctx.fillRect(0, FLOOR_Y, CANVAS_W, CANVAS_H - FLOOR_Y);
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.fillRect(0, FLOOR_Y, CANVAS_W, 3);
  ctx.strokeStyle = COLOURS.floorLine;
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const x = 120 + i * 180;
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_Y);
    ctx.lineTo(x - 60 + i * 18, CANVAS_H);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, FLOOR_Y + 46);
  ctx.lineTo(CANVAS_W, FLOOR_Y + 46);
  ctx.stroke();

  // Soft contact shadows under the fighters are drawn by the game, not here.
}
