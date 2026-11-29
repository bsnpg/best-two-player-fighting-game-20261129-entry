// Per-frame game update: input -> fighters -> physics -> collision ->
// particles -> HUD data. Owns hit-stop, screen shake and the KO slow-down.
// Returns nothing; the match object and fighters carry the state.
import { updateFighter, applyHit, applyWhiff } from './fighter.js';
import { stepPhysics, separate } from './fighterPhysics.js';
import { attackLands, impactPoint } from './hitboxes.js';
import { moveDef } from './moves.js';
import { burstHit, burstBlock, burstSpecial } from './sparks.js';
import { puffDust, dashTrail, ambientEmber } from './dust.js';
import { updateParticles } from './particles.js';
import { sfx } from './audio.js';
import { PHASE, tickMatch, tickPhase } from './match.js';
import { COLOURS } from './config.js';

export function makeGameState(p1, p2, match) {
  return {
    p1, p2, match,
    frame: 0,
    hitstop: 0,      // frames the action is frozen after a hit
    shake: 0,        // screen shake magnitude
    slowmo: 0,       // frames of KO slow motion
    paused: false,
    prevPhase: PHASE.TITLE,
  };
}

export function updateGame(g, inp1, inp2) {
  const { p1, p2, match } = g;
  g.frame++;

  // Ambient embers drift up from the furnace every few frames.
  if (g.frame % 6 === 0) ambientEmber();
  updateParticles();

  // Pause toggle.
  if (inp1.pause || inp2.pause) {
    if (match.phase === PHASE.FIGHT) { match.phase = PHASE.PAUSED; g.paused = true; }
    else if (match.phase === PHASE.PAUSED) { match.phase = PHASE.FIGHT; g.paused = false; }
  }
  if (match.phase === PHASE.PAUSED) return;

  // Phase timers (intro -> fight, roundEnd -> next round / matchEnd).
  const changed = tickPhase(match, p1, p2);
  if (changed === 'fight') sfx.bell();
  if (changed === 'matchEnd') sfx.win();

  if (match.phase !== PHASE.FIGHT) return;

  // Hit-stop freezes everything except particles.
  if (g.hitstop > 0) { g.hitstop--; return; }
  // KO slow motion: update at half rate.
  if (g.slowmo > 0) {
    g.slowmo--;
    if (g.frame % 2 === 0) return;
  }

  // Face-aware block: holding away counts as blocking.
  inp1.heldAway = inp1.left && p1.facing === 1 || inp1.right && p1.facing === -1;
  inp2.heldAway = inp2.left && p2.facing === 1 || inp2.right && p2.facing === -1;

  const events = [];
  updateFighter(p1, inp1, p2, events);
  updateFighter(p2, inp2, p1, events);

  for (const ev of events) {
    if (ev.type === 'jump') { sfx.jump(); puffDust(ev.who === p1.id ? p1.x + 37 : p2.x + 37, 620, 4); }
    if (ev.type === 'dash') {
      sfx.dash();
      const f = ev.who === p1.id ? p1 : p2;
      dashTrail(f.x + 37, 620, f.facing);
    }
    if (ev.type === 'attack') {
      const f = ev.who === p1.id ? p1 : p2;
      if (ev.move === 'special') sfx.special();
      else if (ev.move === 'heavy') sfx.heavy();
      else sfx.whiff();
      void f;
    }
  }

  stepPhysics(p1);
  stepPhysics(p2);
  separate(p1, p2);

  // Landing dust.
  if (p1.onGround && p1.vy === 0 && p1.state === 'jump') puffDust(p1.x + 37, 620, 3);

  // Resolve attacks: each swing hits at most once.
  resolveAttacks(g);

  // Round timer / KO / timeout.
  const result = tickMatch(match, p1, p2);
  if (result === 'ko') {
    sfx.ko();
    g.slowmo = 45;
    g.shake = 8;
  } else if (result === 'timeout') {
    sfx.bell();
  }

  if (g.shake > 0) g.shake = Math.max(0, g.shake - 0.5);
}

function resolveAttacks(g) {
  const { p1, p2 } = g;
  for (const [attacker, defender] of [[p1, p2], [p2, p1]]) {
    if (attacker.state !== 'attack' || !attacker.attack || attacker.attackHit) continue;
    if (!attackLands(attacker, defender)) {
      // Whiff: when the active window ends without a hit, grant meter once.
      if (attacker.attackFrame >= moveDef(attacker.attack).startup + moveDef(attacker.attack).active) {
        attacker.attackHit = true;
        applyWhiff(attacker);
      }
      continue;
    }
    attacker.attackHit = true;
    const blocked = defender.blocking && defender.onGround;
    const counter = defender.state === 'attack';
    const pt = impactPoint(attacker, defender);
    const colour = attacker.id === 'p1' ? COLOURS.kara : COLOURS.sable;
    const power = attacker.attack === 'special' ? 4 : attacker.attack === 'heavy' ? 3 : attacker.attack === 'kick' ? 2 : 1;
    applyHit(defender, attacker, attacker.attack, blocked, counter);
    if (blocked) {
      burstBlock(pt.x, pt.y);
      sfx.block();
      g.hitstop = 2;
    } else {
      if (attacker.attack === 'special') burstSpecial(pt.x, pt.y, colour, attacker.id === 'p2');
      else burstHit(pt.x, pt.y, colour, power);
      if (attacker.attack === 'heavy') sfx.heavy();
      else if (attacker.attack !== 'special') sfx.hit();
      g.hitstop = moveDef(attacker.attack).hitstop;
      g.shake = Math.max(g.shake, moveDef(attacker.attack).shake);
    }
  }
}
