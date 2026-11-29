// End screens: KO call, round winner, match winner with rematch, pause.
import { CANVAS_W, CANVAS_H, COLOURS } from './config.js';
import { shade, bigText } from './screens.js';

export function drawKo(ctx) {
  bigText(ctx, 'K.O.', 300, 150, '#ff3b30');
}

export function drawRoundEnd(ctx, winnerName, colour) {
  shade(ctx, 0.4);
  bigText(ctx, winnerName + ' TAKES THE ROUND', 320, 64, colour);
}

export function drawMatchEnd(ctx, winnerName, colour) {
  shade(ctx, 0.6);
  bigText(ctx, winnerName + ' WINS', 260, 92, colour);
  ctx.font = 'italic 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = COLOURS.white;
  ctx.fillText('The forge falls silent. The duel is decided.', CANVAS_W / 2, 340);
  const pulse = 0.75 + 0.25 * Math.sin(Date.now() * 0.004);
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillStyle = `rgba(248, 244, 236, ${pulse})`;
  ctx.fillText('PRESS R FOR A REMATCH', CANVAS_W / 2, 440);
}

export function drawPaused(ctx) {
  shade(ctx, 0.6);
  bigText(ctx, 'PAUSED', 320, 72, COLOURS.white);
  ctx.font = '20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(248,244,236,0.8)';
  ctx.fillText('Press Esc to resume', CANVAS_W / 2, 400);
}
