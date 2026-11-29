// EMBER & FROST — config: every tuning number lives here, one place.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;
export const FLOOR_Y = 620;

export const GRAVITY = 0.9;
export const WALK_SPEED = 4.2;
export const DASH_SPEED = 11;
export const DASH_FRAMES = 10;
export const JUMP_VEL = -16.5;
export const AIR_CONTROL = 0.55;

export const MAX_HEALTH = 100;
export const ROUND_TIME = 60;
export const ROUNDS_TO_WIN = 2;

export const METER_MAX = 100;
export const METER_ON_HIT = 8;
export const METER_ON_BLOCK = 4;
export const METER_ON_WHIFF = 2;

export const FIGHTER_W = 74;
export const FIGHTER_H = 168;
export const FIGHTER_SCALE = 1.3; // Visual scale of the fighters (hitboxes stay in game coords).
export const CROUCH_H = 118;
export const PUSHBACK_LIGHT = 3;
export const PUSHBACK_HEAVY = 9;
export const BLOCK_CHIP = 1;

export const COLOURS = {
  kara: '#ff7a1a',
  karaDark: '#b34700',
  karaGlow: '#ffb347',
  sable: '#37c8ff',
  sableDark: '#0b5fa5',
  sableGlow: '#aee9ff',
  stageDark: '#14101a',
  stageMid: '#241c2e',
  floor: '#2e2438',
  floorLine: '#4a3a5c',
  hudBg: '#0d0a12',
  hudBorder: '#5c4a72',
  timer: '#f5e6c8',
  white: '#f8f4ec',
  spark: '#ffe066',
  blockSpark: '#cfe8ff',
};

// Move table: reach in px from the fighter's front edge, frames at 60fps.
export const MOVES = {
  jab:     { damage: 4,  reach: 78,  startup: 4,  active: 3,  recovery: 8,  hitstop: 3, shake: 0, meter: 0 },
  kick:    { damage: 7,  reach: 100, startup: 7,  active: 3,  recovery: 12, hitstop: 5, shake: 0, meter: 0 },
  heavy:   { damage: 12, reach: 126, startup: 12, active: 4,  recovery: 20, hitstop: 8, shake: 6, meter: 0 },
  special: { damage: 20, reach: 148, startup: 15, active: 5,  recovery: 28, hitstop: 12, shake: 10, meter: 100 },
  airJab:  { damage: 4,  reach: 78,  startup: 3,  active: 4,  recovery: 10, hitstop: 3, shake: 0, meter: 0 },
};

export const P1_KEYS = {
  left: 'KeyA', right: 'KeyD', jump: 'KeyW', block: 'KeyS',
  jab: 'KeyF', kick: 'KeyG', heavy: 'KeyH', special: 'KeyT',
};
export const P2_KEYS = {
  left: 'ArrowLeft', right: 'ArrowRight', jump: 'ArrowUp', block: 'ArrowDown',
  jab: 'KeyK', kick: 'KeyL', heavy: 'Semicolon', special: 'KeyP',
};
