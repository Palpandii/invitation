// Sound engine — all sounds are synthesized with Web Audio (no audio files needed).
// Signal chain: voices -> bus -> (dry + reverb) -> compressor -> master -> speakers
// The compressor keeps every sound loud and clear without distortion.

let ctx = null;
let bus = null;        // everything plays into this
let musicBus = null;   // background music has its own volume
let muted = false;
let musicOn = false;
let musicTimer = null;
let droneNodes = [];
let opened = false;

try { muted = localStorage.getItem("wi-mute") === "1"; } catch (e) {}

// Mohanam (major pentatonic) — a pleasant, auspicious scale: C D E G A
const NOTE = {
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
  C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760.0,
  C3: 130.81, G3: 196.0,
};
const TAP_NOTES = [NOTE.C6, NOTE.D6, NOTE.E6, NOTE.G6, NOTE.A6, NOTE.G5, NOTE.A5];

// Small hall reverb, generated once
const makeImpulse = (c, seconds = 2.4, decay = 3) => {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
};

const getCtx = () => {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 12;
    comp.ratio.value = 4;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;

    const master = ctx.createGain();
    master.gain.value = 0.95;
    comp.connect(master).connect(ctx.destination);

    bus = ctx.createGain();
    bus.gain.value = 1;

    const verb = ctx.createConvolver();
    verb.buffer = makeImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.28;

    bus.connect(comp);                       // dry
    bus.connect(verb).connect(wet).connect(comp); // reverb

    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(bus);

    // Pause audio when the tab is hidden, resume when visible
    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend();
      else ctx.resume();
    });
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

// One sine partial with a clean attack and natural decay
const partial = (c, out, f, start, dur, vol) => {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(f, start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(out);
  o.start(start);
  o.stop(start + dur + 0.05);
};

// Bright, clear bell (harmonic partials)
const bell = (f, t0 = 0, dur = 1.6, vol = 0.2, out) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + t0;
  const dest = out || bus;
  partial(c, dest, f, now, dur, vol);
  partial(c, dest, f * 2, now, dur * 0.6, vol * 0.45);
  partial(c, dest, f * 3, now, dur * 0.35, vol * 0.2);
  partial(c, dest, f * 4.2, now, dur * 0.2, vol * 0.1);
};

// Temple bell (inharmonic partials, long ring)
const templeBell = (f = 196, t0 = 0, vol = 0.32) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + t0;
  [[1, 1, 4.5], [2.76, 0.55, 3], [5.4, 0.3, 2], [8.93, 0.15, 1.2], [0.5, 0.35, 5]].forEach(([m, a, d]) =>
    partial(c, bus, f * m, now, d, vol * a)
  );
};

// Soft airy whoosh for opening the card
const whoosh = (vol = 0.3) => {
  const c = getCtx();
  if (!c) return;
  const len = Math.floor(c.sampleRate * 1.3);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const p = i / len;
    d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * p) * Math.pow(1 - p, 0.6);
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 0.9;
  f.frequency.setValueAtTime(400, c.currentTime);
  f.frequency.exponentialRampToValueAtTime(4000, c.currentTime + 1.2);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(bus);
  src.start();
};

// ---------- Background music: tanpura-style drone + gentle Mohanam melody ----------
const MELODY = [
  "E5", "G5", "A5", "G5", "E5", "D5", "C5", null,
  "D5", "E5", "G5", "E5", "D5", "C5", null, null,
  "G4", "A4", "C5", "D5", "E5", "D5", "C5", null,
  "A4", "C5", "D5", "E5", "G5", "E5", "D5", "C5",
  null, null, null, null,
];
const STEP = 0.62; // seconds per melody step

const startDrone = () => {
  const c = getCtx();
  if (!c) return;
  [NOTE.C3, NOTE.G3, NOTE.C4].forEach((f, i) => {
    const o = c.createOscillator();
    const o2 = c.createOscillator();
    const g = c.createGain();
    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    const lp = c.createBiquadFilter();
    o.type = "triangle";
    o2.type = "sine";
    o.frequency.value = f;
    o2.frequency.value = f * 1.003; // slight detune for warmth
    lp.type = "lowpass";
    lp.frequency.value = 900;
    g.gain.value = 0.05 - i * 0.012;
    lfo.frequency.value = 0.18 + i * 0.07;
    lfoGain.gain.value = 0.015;
    lfo.connect(lfoGain).connect(g.gain);
    o.connect(lp);
    o2.connect(lp);
    lp.connect(g).connect(musicBus);
    o.start(); o2.start(); lfo.start();
    droneNodes.push(o, o2, lfo);
  });
};

const startMusic = () => {
  const c = getCtx();
  if (!c || musicOn || muted) return;
  musicOn = true;
  startDrone();
  musicBus.gain.cancelScheduledValues(c.currentTime);
  musicBus.gain.setValueAtTime(0.0001, c.currentTime);
  musicBus.gain.exponentialRampToValueAtTime(0.85, c.currentTime + 2.5);

  let step = 0;
  let nextTime = c.currentTime + 0.3;
  musicTimer = setInterval(() => {
    while (nextTime < c.currentTime + 0.4) {
      const n = MELODY[step % MELODY.length];
      if (n) bell(NOTE[n], nextTime - c.currentTime, 1.8, 0.11, musicBus);
      // light high sparkle every bar
      if (step % 8 === 0) bell(NOTE.C6, nextTime - c.currentTime + STEP / 2, 0.9, 0.035, musicBus);
      step++;
      nextTime += STEP;
    }
  }, 100);
};

const stopMusic = () => {
  if (!ctx || !musicOn) return;
  musicOn = false;
  clearInterval(musicTimer);
  const now = ctx.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
  musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  const nodes = droneNodes;
  droneNodes = [];
  setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (e) {} }), 900);
};

// ---------- Public API ----------
const Sound = {
  isMuted: () => muted,
  toggle() {
    muted = !muted;
    try { localStorage.setItem("wi-mute", muted ? "1" : "0"); } catch (e) {}
    if (muted) stopMusic();
    else {
      Sound.chime();
      if (opened) startMusic();
    }
    return muted;
  },
  unlock() { getCtx(); },

  // Rising bell arpeggio
  chime() {
    if (muted) return;
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.E6].forEach((f, i) => bell(f, i * 0.12, 2.4, 0.2));
  },

  // Opening the invitation: whoosh + temple bell + chime, then background music
  open() {
    opened = true;
    if (muted) return;
    whoosh();
    templeBell(196, 0.25, 0.28);
    setTimeout(() => Sound.chime(), 800);
    setTimeout(() => startMusic(), 2600);
  },

  // Button / link press
  click() {
    if (muted) return;
    bell(NOTE.G5, 0, 0.7, 0.2);
    bell(NOTE.C6, 0.07, 0.9, 0.18);
  },

  // Tap anywhere (with the flower burst) — a random note, so taps sound musical
  tap() {
    if (muted) return;
    const f = TAP_NOTES[Math.floor(Math.random() * TAP_NOTES.length)];
    bell(f, 0, 1.1, 0.2);
    bell(f * 1.5, 0.05, 0.6, 0.06);
  },

  // Mouse hover on buttons (desktop)
  hover() {
    if (muted) return;
    bell(NOTE.E6, 0, 0.25, 0.05);
  },

  // Section appears on scroll
  sparkle() {
    if (muted) return;
    [NOTE.G5, NOTE.C6, NOTE.E6, NOTE.G6].forEach((f, i) => bell(f, i * 0.07, 0.9, 0.11));
  },

  // Deep temple bell (used for the Events section)
  templeBell() {
    if (muted) return;
    templeBell(196, 0, 0.32);
  },

  startMusic,
  stopMusic,
};

export default Sound;
