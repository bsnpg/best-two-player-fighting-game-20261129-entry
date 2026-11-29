// HUD orchestrator: health + timer + pips on top, meters at the bottom.
import { drawHealth } from './hudHealth.js';
import { drawMeters } from './hudMeter.js';

export function drawHUD(ctx, p1, p2, timeLeft, round) {
  drawHealth(ctx, p1, p2, timeLeft, round);
  drawMeters(ctx, p1, p2);
}
