// Meter bars: special charge at the bottom of the screen. A full bar glows
// and names its key, so the player knows the special is ready.
import { CANVAS_W, METER_MAX, COLOURS } from './config.js';

export function drawMeters(ctx, p1, p2) {
  const mw = 380, mh = 14, my = 688;
  // P1 meter, anchored left.
  ctx.fillStyle = '#1a0d0d';
  ctx.fillRect(40, my, mw, mh);
  ctx.fillStyle = p1.meter >= METER_MAX ? COLOURS.karaGlow : COLOURS.karaDark;
  ctx.fillRect(40, my, mw * Math.max(0, p1.meter / METER_MAX), mh);
  ctx.strokeStyle = COLOURS.hudBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(40, my, mw, mh);
  // P2 meter, anchored right.
  ctx.fillStyle = '#0d1a24';
  ctx.fillRect(CANVAS_W - 40 - mw, my, mw, mh);
  ctx.fillStyle = p2.meter >= METER_MAX ? COLOURS.sableGlow : COLOURS.sableDark;
  const w3 = mw * Math.max(0, p2.meter / METER_MAX);
  ctx.fillRect(CANVAS_W - 40 - w3, my, w3, mh);
  ctx.strokeStyle = COLOURS.hudBorder;
  ctx.strokeRect(CANVAS_W - 40 - mw, my, mw, mh);

  ctx.fillStyle = p1.meter >= METER_MAX ? COLOURS.karaGlow : 'rgba(248,244,236,0.7)';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(p1.meter >= METER_MAX ? 'SPECIAL READY [T]' : 'SPECIAL', 40, my - 8);
  ctx.fillStyle = p2.meter >= METER_MAX ? COLOURS.sableGlow : 'rgba(248,244,236,0.7)';
  ctx.textAlign = 'right';
  ctx.fillText(p2.meter >= METER_MAX ? 'SPECIAL READY [P]' : 'SPECIAL', CANVAS_W - 40, my - 8);
}
