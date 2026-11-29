// Title screen and round intro: the game's name, the two fighters, and the
// controls, so a new player knows how to fight in one glance.
import { CANVAS_W, COLOURS } from './config.js';
import { shade, bigText } from './screens.js';

export function drawTitle(ctx, t) {
  shade(ctx, 0.55);
  const pulse = 0.75 + 0.25 * Math.sin(t * 0.08);
  bigText(ctx, 'EMBER  &  FROST', 170, 84, COLOURS.white);
  ctx.font = 'italic 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = COLOURS.karaGlow;
  ctx.fillText('—  Duel of the Twin Forges  —', CANVAS_W / 2, 230);

  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = COLOURS.kara;
  ctx.fillText('KARA', 300, 330);
  ctx.fillStyle = COLOURS.white;
  ctx.font = '19px Georgia, serif';
  ctx.fillText('Ember Smith — hammer, heavy', 300, 364);
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = COLOURS.sable;
  ctx.fillText('SABLE', CANVAS_W - 300, 330);
  ctx.fillStyle = COLOURS.white;
  ctx.font = '19px Georgia, serif';
  ctx.fillText('Frost Duelist — rapier, fast', CANVAS_W - 300, 364);

  // Dark backing panels behind the controls so they read over the fighters.
  // Near-opaque: the fighters' light heads would show through a sheer panel.
  ctx.fillStyle = 'rgba(10, 8, 16, 0.88)';
  ctx.fillRect(285, 418, 340, 66);
  ctx.fillRect(655, 418, 340, 66);

  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = COLOURS.kara;
  ctx.fillText('P1 — A/D move · W jump · S block', 300, 440);
  ctx.fillText('F jab · G kick · H heavy · T special', 300, 470);
  ctx.textAlign = 'right';
  ctx.fillStyle = COLOURS.sable;
  ctx.fillText('P2 — Arrow keys move · Up jump · Down block', CANVAS_W - 300, 440);
  ctx.fillText('K jab · L kick · ; heavy · P special', CANVAS_W - 300, 470);

  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(248, 244, 236, ${pulse})`;
  ctx.fillText('PRESS ENTER TO FIGHT  ·  BEST OF 3', CANVAS_W / 2, 560);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = 'rgba(248,244,236,0.65)';
  ctx.fillText('Double-tap a direction to dash · Block holds back an attack · Fill the meter for a special', CANVAS_W / 2, 600);
}

export function drawRoundIntro(ctx, round) {
  shade(ctx, 0.25);
  bigText(ctx, 'ROUND ' + round, 300, 96, COLOURS.white);
  bigText(ctx, 'FIGHT!', 420, 120, COLOURS.karaGlow);
}
