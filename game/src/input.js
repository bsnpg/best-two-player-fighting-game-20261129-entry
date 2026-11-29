// Keyboard input: holds, fresh presses, and double-tap dash detection.
// P1 and P2 each get their own key map; both read from the same key set.
import { P1_KEYS, P2_KEYS } from './config.js';

const held = new Set();
const pressed = new Set();
const lastTap = new Map(); // key code -> frame of last tap

let frame = 0;

export function inputInit() {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    held.add(e.code);
    pressed.add(e.code);
    lastTap.set(e.code, frame);
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
  });
  window.addEventListener('keyup', (e) => held.delete(e.code));
  window.addEventListener('blur', () => { held.clear(); pressed.clear(); });
}

export function inputBeginFrame(f) {
  frame = f;
  // NOTE: pressed is NOT cleared here. It is cleared by inputEndFrame at the
  // end of the frame, after the game has read it. Clearing here would drop
  // any key pressed between frames before the game ever sees it.
}

export function inputEndFrame() {
  pressed.clear();
}

function isDown(map, action) {
  return held.has(map[action]);
}

function wasPressed(map, action) {
  return pressed.has(map[action]);
}

// True on the frame a direction key is tapped a second time within 14 frames.
function doubleTapped(map, action) {
  const code = map[action];
  if (!pressed.has(code)) return false;
  const prev = lastTap.get(code + ':prev') || -999;
  lastTap.set(code + ':prev', frame);
  return frame - prev <= 14 && prev >= 0;
}

export function readPlayer(map) {
  const left = isDown(map, 'left');
  const right = isDown(map, 'right');
  return {
    left, right,
    jump: wasPressed(map, 'jump'),
    block: isDown(map, 'block'),
    jab: wasPressed(map, 'jab'),
    kick: wasPressed(map, 'kick'),
    heavy: wasPressed(map, 'heavy'),
    special: wasPressed(map, 'special'),
    dashLeft: doubleTapped(map, 'left'),
    dashRight: doubleTapped(map, 'right'),
    // Holding away from the opponent blocks too (classic fighter behaviour).
    heldAway: false, // filled in by the game, which knows facing
  };
}

export function readP1() { return readPlayer(P1_KEYS); }
export function readP2() { return readPlayer(P2_KEYS); }

// Any of the start keys: Enter or Space.
export function startPressed() {
  return pressed.has('Enter') || pressed.has('Space');
}

export function rematchPressed() {
  return pressed.has('KeyR');
}

export function pausePressed() {
  return pressed.has('Escape');
}
