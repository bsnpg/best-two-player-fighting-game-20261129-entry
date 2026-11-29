// Main: canvas setup, the 60fps loop, rendering order, screen shake.
// Rendering: stage -> shadows -> fighters -> particles -> HUD -> screens.
import { CANVAS_W, CANVAS_H, COLOURS, FIGHTER_SCALE } from './config.js';
import { makeFighter } from './fighter.js';
import { makeMatch, PHASE, startMatch } from './match.js';
import { makeGameState, updateGame } from './game.js';
import { drawStage } from './stage.js';
import { drawKara } from './karaArt.js';
import { drawSable } from './sableArt.js';
import { drawParticles, particlesInit } from './particles.js';
import { drawHUD } from './hud.js';
import { drawTitle, drawRoundIntro } from './titleScreen.js';
import { drawKo, drawRoundEnd, drawMatchEnd, drawPaused } from './endScreen.js';
import { inputInit, inputBeginFrame, inputEndFrame, readP1, readP2, startPressed, rematchPressed, pausePressed } from './input.js';
import { audioInit } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

const p1 = makeFighter('p1', 'KARA', 300, 1);
const p2 = makeFighter('p2', 'SABLE', CANVAS_W - 300 - 74, -1);
const match = makeMatch(p1, p2);
const game = makeGameState(p1, p2, match);
particlesInit(20261130);

// Debug hook for automated play-tests (read-only state).
window.__game = { p1, p2, match, game };

let frame = 0;

function drawShadow(f) {
  const w = 90 - Math.max(0, (620 - (f.y + 168)) * 0.12);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(f.x + 37, 624, w / 2, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function render() {
  ctx.save();
  if (game.shake > 0) {
    ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
  }
  drawStage(ctx, frame);

  // Contact shadows.
  drawShadow(p1);
  drawShadow(p2);

  // Fighters, in the order they stand (left first). Each is drawn visually
  // scaled 1.3x around its own feet so both fighters read BIG in the frame
  // (the 2-second test). Hitboxes stay in game coordinates.
  const order = p1.x <= p2.x ? [p1, p2] : [p2, p1];
  for (const f of order) {
    const cx = f.x + 37;
    const feetY = f.y + 168;
    ctx.save();
    ctx.translate(cx, feetY);
    ctx.scale(FIGHTER_SCALE, FIGHTER_SCALE);
    ctx.translate(-cx, -feetY);
    if (f.id === 'p1') drawKara(ctx, f, frame);
    else drawSable(ctx, f, frame);
    ctx.restore();
  }

  drawParticles(ctx);
  ctx.restore();

  drawHUD(ctx, p1, p2, match.timeLeft, match.round);

  if (match.phase === PHASE.TITLE) drawTitle(ctx, frame);
  else if (match.phase === PHASE.INTRO) drawRoundIntro(ctx, match.round);
  else if (match.phase === PHASE.FIGHT && (p1.ko || p2.ko)) drawKo(ctx);
  else if (match.phase === PHASE.ROUND_END && match.winner) {
    drawRoundEnd(ctx, match.winner.name, match.winner.id === 'p1' ? COLOURS.kara : COLOURS.sable);
  } else if (match.phase === PHASE.MATCH_END && match.matchWinner) {
    drawMatchEnd(ctx, match.matchWinner.name, match.matchWinner.id === 'p1' ? COLOURS.kara : COLOURS.sable);
  } else if (match.phase === PHASE.PAUSED) drawPaused(ctx);
}

function loop() {
  frame++;
  inputBeginFrame(frame);
  audioInit();

  const inp1 = readP1();
  const inp2 = readP2();
  inp1.pause = pausePressed();
  inp2.pause = false;

  if (match.phase === PHASE.TITLE && startPressed()) {
    startMatch(match, p1, p2);
  } else if (match.phase === PHASE.MATCH_END && rematchPressed()) {
    startMatch(match, p1, p2);
  }

  updateGame(game, inp1, inp2);
  render();
  inputEndFrame();
  requestAnimationFrame(loop);
}

// Screenshot mode: ?shot=cover|title|play|end sets a deterministic state
// and renders exactly one frame. Used by the screenshot script, not by players.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  import('./shots.js').then((m) => {
    m.applyShot(shot, p1, p2, match, game);
    render();
  });
} else {
  inputInit();
  requestAnimationFrame(loop);
}
