// Shared screen helpers: dimming shade and big centred serif type.
import { CANVAS_W, CANVAS_H } from './config.js';

export function shade(ctx, alpha) {
  ctx.fillStyle = `rgba(10, 6, 14, ${alpha})`;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
}

export function bigText(ctx, text, y, size, colour) {
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillText(text, CANVAS_W / 2 + 3, y + 3);
  ctx.fillStyle = colour;
  ctx.fillText(text, CANVAS_W / 2, y);
}
