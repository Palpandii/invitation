// Sound engine — everything is synthesized with Web Audio (no audio files needed).
// Background music: a clean, soft wedding instrumental — piano/celesta melody
// (D major pentatonic, the Mohanam scale) over a warm string pad and gentle bass.
// Only pure sine/triangle tones are used, so there is no buzz or hiss.
// Chain: voices -> bus -> (dry + smooth reverb) -> gentle limiter -> master -> speakers

let ctx = null;
let bus = null;
let musicBus = null;
let muted = false;
let musicOn = false;
let musicTimer = null;
let opened = false;

try { muted = localStorage.getItem("wi-mute") === "1"; } catch (e) { }

// ---------- Volumes (lower = softer) ----------
const MASTER_VOLUME = 0.6;
const MUSIC_VOLUME = 0.5;
const SFX = 0.5; // multiplier for click / tap / sparkle sounds

// ---------- Notes ----------
const N = (name) => {
  const map = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };
  const m = name.match(/^([A-G]#?)(\d)$/);
  const midi = (Number(m[2]) + 1) * 12 + map[m[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
};
const PENTA_HIGH = ["D6", "E6", "F#6", "A6", "B6"].map(N);

// Chords (one per bar) — I, vi, IV, V — the classic warm, emotional progression
const CHORDS = [
  { bass: "D2", pad: ["D3", "F#3", "A3", "D4"] },
  { bass: "B1", pad: ["B2", "D3", "F#3", "B3"] },
  { bass: "G1", pad: ["G2", "B2", "D3", "G3"] },
  { bass: "A1", pad: ["A2", "C#3", "E3", "A3"] },
];

// Original melody, 8 bars x 4 beats — [note, beats]; null = rest
const MELODY = [
  [["F#5", 1], ["A5", 1], ["B5", 1], ["A5", 1]],
  [["F#5", 2], ["D5", 1], ["E5", 1]],
  [["D5", 1], ["E5", 1], ["B4", 2]],
  [["E5", 1], ["F#5", 1], ["E5", 2]],
  [["F#5", 1], ["A5", 1], ["D6", 2]],
  [["B5", 1], ["A5", 1], ["F#5", 2]],
  [["E5", 1], ["D5", 1], ["B4", 1], ["D5", 1]],
  [["E5", 2], ["D5", 2]],
];
const BEAT = 0.68; // seconds per beat (slow and graceful, ~88 bpm)
const BAR = BEAT * 4;

// ---------- Setup ----------
// Smooth, dark reverb tail (filtered noise impulse — no hiss)
const makeImpulse = (c, seconds = 3, decay = 3.5) => {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let y = 0;
    for (let i = 0; i < len; i++) {
      const p = i / len;
      const a = 0.25 + 0.7 * p; // gets darker as it decays
      y = y * a + (Math.random() * 2 - 1) * (1 - a);
      d[i] = y * Math.pow(1 - p, decay) * 2.2;
    }
  }
  return buf;
};

const getCtx = () => {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();

    // gentle safety limiter (only touches loud peaks)
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.knee.value = 6;
    limiter.ratio.value = 6;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.25;

    // tame harsh highs a little
    const tone = ctx.createBiquadFilter();
    tone.type = "highshelf";
    tone.frequency.value = 5000;
    tone.gain.value = -4;

    const master = ctx.createGain();
    master.gain.value = MASTER_VOLUME;
    tone.connect(limiter).connect(master).connect(ctx.destination);

    bus = ctx.createGain();
    const verb = ctx.createConvolver();
    verb.buffer = makeImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    bus.connect(tone);
    bus.connect(verb).connect(wet).connect(tone);

    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(bus);

    document.addEventListener("visibilitychange", () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend();
      else ctx.resume();
    });
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

// ---------- Instruments ----------
// Soft electric-piano / celesta tone (2-operator FM with pure sines)
const piano = (f, t0 = 0, dur = 1.5, vol = 0.12, out, bright = 1) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + Math.max(0, t0);
  const carrier = c.createOscillator();
  const mod = c.createOscillator();
  const modGain = c.createGain();
  const amp = c.createGain();
  carrier.type = "sine";
  mod.type = "sine";
  carrier.frequency.value = f;
  mod.frequency.value = f * 2;
  // brightness only at the start of the note, then a pure mellow tone
  modGain.gain.setValueAtTime(f * 0.9 * bright, now);
  modGain.gain.exponentialRampToValueAtTime(f * 0.02, now + 0.5);
  mod.connect(modGain).connect(carrier.frequency);
  const tail = dur + 1.2;
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(vol, now + 0.006);
  amp.gain.exponentialRampToValueAtTime(vol * 0.35, now + 0.4);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + tail);
  carrier.connect(amp).connect(out || bus);
  carrier.start(now); mod.start(now);
  carrier.stop(now + tail + 0.05); mod.stop(now + tail + 0.05);
};

// Warm string pad for one chord (detuned triangles, softly filtered, slow swell)
const pad = (notes, t0, dur, vol = 0.022) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + Math.max(0, t0);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1100;
  lp.Q.value = 0.5;
  const amp = c.createGain();
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(vol, now + 0.9);
  amp.gain.setValueAtTime(vol, now + dur - 0.2);
  amp.gain.linearRampToValueAtTime(0.0001, now + dur + 1.0);
  lp.connect(amp).connect(musicBus);
  notes.forEach((n) => {
    [-4, 4].forEach((cents) => {
      const o = c.createOscillator();
      o.type = "triangle";
      o.frequency.value = N(n);
      o.detune.value = cents;
      o.connect(lp);
      o.start(now);
      o.stop(now + dur + 1.1);
    });
  });
};

// Soft bass note
const bass = (n, t0, dur, vol = 0.09) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + Math.max(0, t0);
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.value = N(n) * 2; // one octave up so it is heard on phone speakers
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now + 0.05);
  g.gain.exponentialRampToValueAtTime(vol * 0.4, now + dur * 0.8);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.4);
  o.connect(g).connect(musicBus);
  o.start(now);
  o.stop(now + dur + 0.5);
};

// Small temple bell (pure sines, inharmonic ring)
const templeBell = (f = N("D5"), t0 = 0, vol = 0.08, out) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + Math.max(0, t0);
  [[1, 1, 3.2], [2.76, 0.35, 2], [5.4, 0.12, 1.2]].forEach(([m, a, d]) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = "sine";
    o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol * a, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + d);
    o.connect(g).connect(out || bus);
    o.start(now);
    o.stop(now + d + 0.05);
  });
};

// Harp-like upward glissando (for opening the card)
const harpGliss = (t0 = 0, vol = 0.07) => {
  const notes = ["D4", "E4", "F#4", "A4", "B4", "D5", "E5", "F#5", "A5", "B5", "D6"];
  notes.forEach((n, i) => piano(N(n), t0 + i * 0.07, 1.6, vol, bus, 0.6));
};

// ---------- Background music scheduler ----------
const startMusic = () => {
  const c = getCtx();
  if (!c || musicOn || muted) return;
  musicOn = true;

  musicBus.gain.cancelScheduledValues(c.currentTime);
  musicBus.gain.setValueAtTime(0.0001, c.currentTime);
  musicBus.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, c.currentTime + 4);

  let bar = 0;
  let next = c.currentTime + 0.4;
  musicTimer = setInterval(() => {
    while (next < c.currentTime + 0.6) {
      const t = next - c.currentTime;
      const chord = CHORDS[bar % 4];
      pad(chord.pad, t, BAR);
      bass(chord.bass, t, BEAT * 2);
      bass(chord.bass, t + BEAT * 2, BEAT * 2, 0.06);

      // melody starts after two intro bars
      if (bar >= 2) {
        let beat = 0;
        MELODY[(bar - 2) % MELODY.length].forEach(([n, beats]) => {
          if (n) piano(N(n), t + beat * BEAT, beats * BEAT, 0.13, musicBus);
          beat += beats;
        });
      }
      // a soft high sparkle every 4 bars
      if (bar % 4 === 0) piano(N("A6"), t + BEAT * 3.5, 1.2, 0.025, musicBus, 0.5);

      bar++;
      next += BAR;
    }
  }, 150);
};

const stopMusic = () => {
  if (!ctx || !musicOn) return;
  musicOn = false;
  clearInterval(musicTimer);
  const now = ctx.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
  musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
  // notes already scheduled fade out with the bus and stop on their own
};

// ---------- Public API ----------
const Sound = {
  isMuted: () => muted,
  toggle() {
    muted = !muted;
    try { localStorage.setItem("wi-mute", muted ? "1" : "0"); } catch (e) { }
    if (muted) stopMusic();
    else {
      Sound.chime();
      if (opened) {
        // let the previous fade finish before starting again
        setTimeout(() => { if (!muted) startMusic(); }, 300);
      }
    }
    return muted;
  },
  unlock() { getCtx(); },

  // Gentle rising chime
  chime() {
    if (muted) return;
    ["D5", "F#5", "A5", "D6"].forEach((n, i) => piano(N(n), i * 0.14, 1.5, 0.09 * SFX * 1.5));
  },

  // Opening the card: harp glissando + soft bell, then the music fades in
  open() {
    opened = true;
    if (muted) return;
    harpGliss(0.05);
    templeBell(N("D5"), 0.9, 0.06);
    setTimeout(() => startMusic(), 1800);
  },

  click() {
    if (muted) return;
    piano(N("A5"), 0, 0.5, 0.1 * SFX);
    piano(N("D6"), 0.07, 0.7, 0.08 * SFX);
  },

  // Tap anywhere with flowers — a celesta note in the same key, so it blends with the music
  tap() {
    if (muted) return;
    const f = PENTA_HIGH[Math.floor(Math.random() * PENTA_HIGH.length)];
    piano(f, 0, 0.8, 0.09 * SFX, bus, 0.7);
  },

  hover() {
    if (muted) return;
    piano(N("F#6"), 0, 0.3, 0.025 * SFX, bus, 0.4);
  },

  sparkle() {
    if (muted) return;
    ["A5", "B5", "D6", "E6"].forEach((n, i) => piano(N(n), i * 0.09, 0.7, 0.06 * SFX, bus, 0.6));
  },

  templeBell() {
    if (muted) return;
    templeBell(N("A4"), 0, 0.1 * SFX * 1.4);
  },

  startMusic,
  stopMusic,
};

export default Sound;