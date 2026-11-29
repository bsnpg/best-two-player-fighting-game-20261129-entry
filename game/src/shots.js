// Deterministic screenshot states. ?shot=cover|title|play|end renders one
// frame of a staged moment: no input, no randomness, no animation loop.
// The game must already be loaded; this only poses the fighters and the HUD.
import { PHASE, startMatch } from './match.js';
import { resetFighter } from './fighter.js';
import { burstHit, burstSpecial } from './sparks.js';
import { puffDust } from './dust.js';
import { particlesInit } from './particles.js';

export function applyShot(shot, p1, p2, match, game) {
  particlesInit(20261130);
  if (shot === 'title') {
    match.phase = PHASE.TITLE;
    match.phaseFrame = 0;
    resetFighter(p1, 300, 1);
    resetFighter(p2, 1280 - 300 - 74, -1);
    p1.state = 'idle'; p2.state = 'idle';
    return;
  }

  // All fight shots start a match, then pose the fighters.
  startMatch(match, p1, p2);
  match.phase = PHASE.FIGHT;
  match.phaseFrame = 0;

  if (shot === 'cover') {
    // Mid-fight, round 2, Kara landing a heavy on Sable. Health shows damage.
    match.round = 2;
    match.timeLeft = 41;
    p1.roundsWon = 1; p2.roundsWon = 0;
    p1.x = 470; p1.y = 620 - 168; p1.facing = 1;
    p2.x = 660; p2.y = 620 - 168; p2.facing = -1;
    p1.health = 82; p2.health = 58;
    p1.meter = 64; p2.meter = 88;
    p1.state = 'attack'; p1.attack = 'heavy'; p1.attackFrame = 13;
    p2.state = 'hitstun'; p2.stateFrame = 3; p2.flash = 4;
    burstHit(700, 470, '#ff7a1a', 3);
    burstHit(716, 452, '#ffe066', 2);
    puffDust(500, 620, 5);
    return;
  }

  if (shot === 'play') {
    // Sable's special: frost lunge, Kara blocking. Round 1, late.
    match.round = 1;
    match.timeLeft = 23;
    p1.roundsWon = 0; p2.roundsWon = 0;
    p1.x = 560; p1.y = 620 - 168; p1.facing = 1;
    p2.x = 700; p2.y = 620 - 168; p2.facing = -1;
    p1.health = 64; p2.health = 71;
    p1.meter = 30; p2.meter = 0;
    p1.state = 'block'; p1.blocking = true;
    p2.state = 'attack'; p2.attack = 'special'; p2.attackFrame = 16;
    burstSpecial(640, 470, '#37c8ff', true);
    puffDust(730, 620, 4);
    return;
  }

  if (shot === 'end') {
    // Match over: Kara wins, Sable down. Rematch prompt shows.
    match.phase = PHASE.MATCH_END;
    match.round = 3;
    match.timeLeft = 12;
    p1.roundsWon = 2; p2.roundsWon = 1;
    p1.x = 520; p1.y = 620 - 168; p1.facing = 1;
    p2.x = 760; p2.y = 620 - 168; p2.facing = -1;
    p1.health = 34; p2.health = 0;
    p1.meter = 100; p2.meter = 46;
    p1.state = 'idle';
    p2.state = 'ko'; p2.ko = true; p2.y = 620 - 60;
    match.matchWinner = p1;
    burstHit(780, 500, '#ff7a1a', 2);
    return;
  }
}
