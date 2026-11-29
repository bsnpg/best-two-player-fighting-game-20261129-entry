// Fighter state machine. States: idle, walk, jump, crouch, block, attack,
// hitstun, blockstun, ko. The fighter knows its facing, health, meter and
// round wins; physics and drawing live in their own files.
import {
  MAX_HEALTH, METER_MAX, WALK_SPEED, DASH_SPEED, DASH_FRAMES,
  JUMP_VEL, GRAVITY, FLOOR_Y, FIGHTER_H, CROUCH_H,
  METER_ON_HIT, METER_ON_BLOCK, METER_ON_WHIFF,
} from './config.js';
import { moveDef, moveTotal, moveDamage } from './moves.js';

export function makeFighter(id, name, x, facing) {
  return {
    id, name, x, y: FLOOR_Y - FIGHTER_H,
    vx: 0, vy: 0, facing, // facing: 1 = right, -1 = left
    state: 'idle',
    stateFrame: 0,
    health: MAX_HEALTH,
    meter: 0,
    roundsWon: 0,
    attack: null,      // current move name
    attackFrame: 0,
    attackHit: false,  // whether this swing already connected
    dashDir: 0, dashFrames: 0,
    onGround: true,
    blocking: false,
    ko: false,
    flash: 0,          // white flash frames after being hit
  };
}

export function resetFighter(f, x, facing) {
  f.x = x; f.y = FLOOR_Y - FIGHTER_H;
  f.vx = 0; f.vy = 0; f.facing = facing;
  f.state = 'idle'; f.stateFrame = 0;
  f.health = MAX_HEALTH; f.meter = 0;
  f.attack = null; f.attackFrame = 0; f.attackHit = false;
  f.dashDir = 0; f.dashFrames = 0;
  f.onGround = true; f.blocking = false; f.ko = false; f.flash = 0;
}

function startAttack(f, name) {
  f.attack = name;
  f.attackFrame = 0;
  f.attackHit = false;
  f.state = 'attack';
  f.stateFrame = 0;
  if (!f.onGround && name === 'airJab') f.state = 'attack';
}

// One frame of fighter logic. `inp` is the player's input for this frame,
// `opp` the other fighter (for facing). Returns events for the game to act on.
export function updateFighter(f, inp, opp, events) {
  f.stateFrame++;
  if (f.flash > 0) f.flash--;

  // Face the opponent while standing on the ground and not mid-attack.
  if (f.onGround && f.state !== 'attack' && f.state !== 'hitstun' && f.state !== 'blockstun' && !f.ko) {
    f.facing = opp.x >= f.x ? 1 : -1;
  }

  if (f.ko) { f.vx = 0; return; }

  switch (f.state) {
    case 'hitstun':
    case 'blockstun': {
      if (f.stateFrame >= (f.state === 'hitstun' ? 12 : 8)) {
        f.state = 'idle'; f.stateFrame = 0;
      }
      break;
    }
    case 'attack': {
      f.attackFrame++;
      const total = moveTotal(f.attack);
      if (f.attackFrame >= total) {
        f.attack = null; f.attackFrame = 0;
        f.state = f.onGround ? 'idle' : 'jump';
        f.stateFrame = 0;
      }
      break;
    }
    default: {
      // Idle / walk / jump / crouch / block: read input.
      f.blocking = false;
      const away = inp.left && f.facing === 1 || inp.right && f.facing === -1;
      const toward = inp.right && f.facing === 1 || inp.left && f.facing === -1;

      if (inp.block || (away && f.onGround)) {
        f.blocking = true;
        f.state = 'block'; f.vx = 0;
      } else if (inp.jump && f.onGround) {
        f.vy = JUMP_VEL; f.onGround = false; f.state = 'jump';
        events.push({ type: 'jump', who: f.id });
      } else if (!f.onGround) {
        f.state = 'jump';
      } else if (inp.dashLeft || inp.dashRight) {
        f.dashDir = inp.dashLeft ? -1 : 1;
        f.dashFrames = DASH_FRAMES;
        f.state = 'walk';
        events.push({ type: 'dash', who: f.id });
      } else if (toward || (inp.left || inp.right)) {
        f.state = 'walk';
        f.vx = (inp.left ? -WALK_SPEED : 0) + (inp.right ? WALK_SPEED : 0);
        if (inp.left && inp.right) f.vx = 0;
      } else if (inp.block) {
        f.state = 'crouch';
      } else {
        f.state = 'idle'; f.vx = 0;
      }

      // Attacks (ground only, except air jab). Not while blocking.
      if (f.onGround && !f.blocking) {
        if (inp.special && f.meter >= METER_MAX) { f.meter = 0; startAttack(f, 'special'); events.push({ type: 'attack', who: f.id, move: 'special' }); }
        else if (inp.heavy) { startAttack(f, 'heavy'); events.push({ type: 'attack', who: f.id, move: 'heavy' }); }
        else if (inp.kick) { startAttack(f, 'kick'); events.push({ type: 'attack', who: f.id, move: 'kick' }); }
        else if (inp.jab) { startAttack(f, 'jab'); events.push({ type: 'attack', who: f.id, move: 'jab' }); }
      } else if (inp.jab && f.attack !== 'airJab') {
        startAttack(f, 'airJab'); events.push({ type: 'attack', who: f.id, move: 'airJab' });
      }
      break;
    }
  }

  // Dash velocity overrides walk.
  if (f.dashFrames > 0) {
    f.dashFrames--;
    f.vx = f.dashDir * DASH_SPEED;
    if (f.dashFrames === 0) f.vx = 0;
  }

  // Air control while jumping.
  if (!f.onGround && f.state === 'jump') {
    if (inp.left) f.vx = -WALK_SPEED * 0.55;
    else if (inp.right) f.vx = WALK_SPEED * 0.55;
  }
}

export function applyHit(defender, attacker, moveName, blocked, counter) {
  const dmg = blocked ? 1 : moveDamage(moveName, counter);
  defender.health = Math.max(0, defender.health - dmg);
  defender.flash = 4;
  if (blocked) {
    defender.state = 'blockstun'; defender.stateFrame = 0;
    defender.meter = Math.min(METER_MAX, defender.meter + METER_ON_BLOCK);
    defender.x -= defender.facing * 4;
  } else {
    defender.state = 'hitstun'; defender.stateFrame = 0;
    defender.x -= defender.facing * (moveName === 'heavy' || moveName === 'special' ? 9 : 4);
    if (defender.health <= 0) {
      defender.ko = true;
      defender.state = 'ko'; defender.stateFrame = 0;
    }
  }
  attacker.meter = Math.min(METER_MAX, attacker.meter + METER_ON_HIT);
  return dmg;
}

export function applyWhiff(attacker) {
  attacker.meter = Math.min(METER_MAX, attacker.meter + METER_ON_WHIFF);
}

export function fighterHeight(f) {
  return f.state === 'crouch' || f.state === 'block' ? CROUCH_H : FIGHTER_H;
}
