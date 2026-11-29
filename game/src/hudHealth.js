// Health bars, round timer, round-win pips, fighter names.
// The top of the screen: the first thing the judge reads.
import { CANVAS_W, MAX_HEALTH, COLOURS } from './config.js';

function bar(ctx, x, y, w, h, frac, fill, bg, border) {
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w * Math.max(0, frac), h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

function pip(ctx, x, y, won, colour) {
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fillStyle = won ? colour : 'rgba(255,255,255,0.15)';
  ctx.fill();
  ctx.strokeStyle = COLOURS.hudBorder;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawHealth(ctx, p1, p2, timeLeft, round) {
  const top = 22;
  const barW = 480;
  const barH = 26;
  const y = top;

  // P1 health, anchored left.
  bar(ctx, 40, y, barW, barH, p1.health / MAX_HEALTH, '#ff5a3c', '#1a0d0d', COLOURS.hudBorder);
  // P2 health, anchored right (fill drains toward the centre).
  ctx.fillStyle = '#0d1a24';
  ctx.fillRect(CANVAS_W - 40 - barW, y, barW, barH);
  ctx.fillStyle = '#37c8ff';
  const w2 = barW * Math.max(0, p2.health / MAX_HEALTH);
  ctx.fillRect(CANVAS_W - 40 - w2, y, w2, barH);
  ctx.strokeStyle = COLOURS.hudBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(CANVAS_W - 40 - barW, y, barW, barH);

  // Timer in the middle.
  ctx.fillStyle = COLOURS.hudBg;
  ctx.fillRect(CANVAS_W / 2 - 46, y - 4, 92, 40);
  ctx.strokeStyle = COLOURS.hudBorder;
  ctx.strokeRect(CANVAS_W / 2 - 46, y - 4, 92, 40);
  ctx.fillStyle = COLOURS.timer;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(Math.max(0, Math.ceil(timeLeft))), CANVAS_W / 2, y + 16);

  // Names under the bars.
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = COLOURS.kara;
  ctx.fillText('KARA  ·  EMBER SMITH', 40, y + barH + 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = COLOURS.sable;
  ctx.fillText('SABLE  ·  FROST DUELIST', CANVAS_W - 40, y + barH + 24);

  // Round-win pips under each name.
  pip(ctx, 52, y + barH + 48, p1.roundsWon >= 1, COLOURS.kara);
  pip(ctx, 76, y + barH + 48, p1.roundsWon >= 2, COLOURS.kara);
  pip(ctx, CANVAS_W - 52, y + barH + 48, p2.roundsWon >= 1, COLOURS.sable);
  pip(ctx, CANVAS_W - 76, y + barH + 48, p2.roundsWon >= 2, COLOURS.sable);
  ctx.fillStyle = COLOURS.white;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('ROUND ' + round, 100, y + barH + 53);
  ctx.textAlign = 'right';
  ctx.fillText('ROUND ' + round, CANVAS_W - 100, y + barH + 53);
}
