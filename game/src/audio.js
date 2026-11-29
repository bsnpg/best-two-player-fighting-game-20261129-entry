// WebAudio synth voices. No audio files, no network. Created lazily on first
// user gesture so the browser's autoplay policy never blocks it.
let ctx = null;
let master = null;

export function audioInit() {
  if (ctx) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
  } catch (e) {
    ctx = null;
  }
}

function tone(freq, dur, type, vol, slideTo) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g); g.connect(master);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noise(dur, vol, lowpass) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(filter); filter.connect(g); g.connect(master);
  src.start(t);
}

export const sfx = {
  hit() { tone(180, 0.09, 'square', 0.5, 60); noise(0.08, 0.35, 900); },
  heavy() { tone(110, 0.16, 'square', 0.7, 40); noise(0.14, 0.5, 600); },
  block() { tone(1200, 0.06, 'triangle', 0.35, 900); noise(0.05, 0.2, 4000); },
  whiff() { noise(0.07, 0.15, 1800); },
  jump() { tone(300, 0.12, 'sine', 0.2, 620); },
  dash() { noise(0.09, 0.2, 2400); },
  special() { tone(90, 0.35, 'sawtooth', 0.7, 30); noise(0.3, 0.55, 500); tone(1400, 0.2, 'triangle', 0.25, 200); },
  bell() { tone(880, 0.5, 'sine', 0.4); tone(1320, 0.4, 'sine', 0.25); },
  ko() { tone(70, 0.6, 'sawtooth', 0.8, 25); noise(0.5, 0.6, 400); },
  win() { tone(523, 0.18, 'triangle', 0.4); setTimeout(() => tone(659, 0.18, 'triangle', 0.4), 140); setTimeout(() => tone(784, 0.35, 'triangle', 0.45), 280); },
};
