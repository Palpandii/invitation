// Sound engine — everything is synthesized with Web Audio (no audio files needed).
// Background music: a soft nadaswaram-style melody in Raga Mohanam over a tanpura
// drone, with gentle temple bells and a soft drum, for a South Indian wedding feel.
// Chain: voices -> bus -> (dry + reverb) -> compressor -> master -> speakers

let ctx = null;
let bus = null;
let musicBus = null;
let muted = false;
let musicOn = false;
let musicTimer = null;
let musicNodes = [];
let reed = null; // the melody voice
let opened = false;

try { muted = localStorage.getItem("wi-mute") === "1"; } catch (e) { }

// ---------- Volumes (lower = softer) ----------
const MASTER_VOLUME = 0.55;
const MUSIC_VOLUME = 0.45;
const SFX = 0.55; // multiplier for click / tap / sparkle sounds

// ---------- Raga Mohanam: S R2 G3 P D2 (Sa = D) ----------
const SA = 293.66; // D4
const R = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3 };
// note name like "G", "S'" (upper octave) or "D." (lower octave)
const freq = (n) => {
  let mult = 1;
  let base = n;
  if (n.endsWith("'")) { mult = 2; base = n.slice(0, -1); }
  if (n.endsWith(".")) { mult = 0.5; base = n.slice(0, -1); }
  return SA * R[base] * mult;
};
const HIGH = ["S'", "R'", "G'", "P'", "D'"].map((n) => SA * 2 * R[n[0]]);

// Original melody — [note, beats]; null = rest
const MELODY = [
  // phrase 1
  ["G", 1], ["P", 1], ["D", 2], ["P", 1], ["G", 1], ["R", 2],
  ["G", 1], ["R", 1], ["S", 1], ["R", 1], ["G", 3], [null, 1],
  // phrase 2
  ["P", 1], ["D", 1], ["S'", 2], ["D", 1], ["P", 1], ["G", 2],
  ["R", 1], ["G", 1], ["P", 1], ["G", 1], ["R", 2], ["S", 2],
  // phrase 3
  ["S'", 2], ["D", 1], ["P", 1], ["D", 2], ["P", 1], ["G", 1],
  ["P", 1], ["G", 1], ["R", 1], ["G", 1], ["P", 3], [null, 1],
  // phrase 4 (resolves home)
  ["G", 1], ["P", 1], ["D", 1], ["S'", 1], ["D", 1], ["P", 1], ["G", 1], ["R", 1],
  ["G", 2], ["R", 1], ["S", 1], ["D.", 1], ["S", 3],
  [null, 4],
];
const BEAT = 0.62; // seconds per beat (slow, graceful)

// ---------- Setup ----------
const makeImpulse = (c, seconds = 2.8, decay = 3.2) => {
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
    comp.threshold.value = -20;
    comp.knee.value = 15;
    comp.ratio.value = 3;
    comp.attack.value = 0.005;
    comp.release.value = 0.3;

    const master = ctx.createGain();
    master.gain.value = MASTER_VOLUME;
    comp.connect(master).connect(ctx.destination);

    bus = ctx.createGain();
    const verb = ctx.createConvolver();
    verb.buffer = makeImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    bus.connect(comp);
    bus.connect(verb).connect(wet).connect(comp);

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
const partial = (c, out, f, start, dur, vol, attack = 0.008) => {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(f, start);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(out);
  o.start(start);
  o.stop(start + dur + 0.05);
};

// Soft, warm bell (fewer high partials = less harsh)
const bell = (f, t0 = 0, dur = 1.6, vol = 0.1, out) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + t0;
  const dest = out || bus;
  partial(c, dest, f, now, dur, vol, 0.012);
  partial(c, dest, f * 2, now, dur * 0.5, vol * 0.25, 0.012);
  partial(c, dest, f * 3, now, dur * 0.25, vol * 0.08, 0.012);
};

// Small temple bell (inharmonic, long ring)
const templeBell = (f = SA, t0 = 0, vol = 0.14, out) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + t0;
  const dest = out || bus;
  [[1, 1, 3.5], [2.76, 0.4, 2.2], [5.4, 0.18, 1.4], [0.5, 0.3, 4]].forEach(([m, a, d]) =>
    partial(c, dest, f * m, now, d, vol * a, 0.004)
  );
};

// Soft low drum (thavil / mridangam feel, very gentle)
const drum = (t0, vol = 0.18, out) => {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + t0;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(150, now);
  o.frequency.exponentialRampToValueAtTime(70, now + 0.18);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
  o.connect(g).connect(out || bus);
  o.start(now);
  o.stop(now + 0.4);
};

// Airy whoosh when the card opens
const whoosh = (vol = 0.16) => {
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
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(350, c.currentTime);
  f.frequency.exponentialRampToValueAtTime(2800, c.currentTime + 1.2);
  const g = c.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(bus);
  src.start();
};

// ---------- Nadaswaram-style reed voice (one voice, so notes glide into each other) ----------
const createReed = (c) => {
  const o1 = c.createOscillator();
  const o2 = c.createOscillator();
  const vib = c.createOscillator();
  const vibDepth = c.createGain();
  const lp = c.createBiquadFilter();
  const body = c.createBiquadFilter();
  const amp = c.createGain();
  const mix2 = c.createGain();

  o1.type = "sawtooth";
  o2.type = "triangle";
  mix2.gain.value = 0.6;
  lp.type = "lowpass";
  lp.frequency.value = 1700;   // takes the buzz off — sweet, not sharp
  lp.Q.value = 0.7;
  body.type = "peaking";       // reed "nasal" colour
  body.frequency.value = 1100;
  body.Q.value = 1.2;
  body.gain.value = 4;
  amp.gain.value = 0.0001;

  vib.frequency.value = 5.2;   // gentle vibrato
  vibDepth.gain.value = 0;
  vib.connect(vibDepth);
  vibDepth.connect(o1.frequency);
  vibDepth.connect(o2.frequency);

  o1.connect(lp);
  o2.connect(mix2).connect(lp);
  lp.connect(body).connect(amp).connect(musicBus);

  o1.frequency.value = SA;
  o2.frequency.value = SA;
  o1.start(); o2.start(); vib.start();
  musicNodes.push(o1, o2, vib);
  return { o1, o2, amp, vibDepth };
};

const playReedNote = (f, start, dur) => {
  const { o1, o2, amp, vibDepth } = reed;
  const glide = 0.06; // small slide between notes (gamaka feel)
  [o1, o2].forEach((o) => o.frequency.setTargetAtTime(f, start, glide / 3));
  // vibrato fades in on longer notes
  vibDepth.gain.cancelScheduledValues(start);
  vibDepth.gain.setValueAtTime(0, start);
  if (dur > 0.5) vibDepth.gain.linearRampToValueAtTime(f * 0.012, start + Math.min(0.45, dur * 0.6));
  // soft breath-like swell
  amp.gain.cancelScheduledValues(start);
  amp.gain.setTargetAtTime(0.16, start, 0.035);
  amp.gain.setTargetAtTime(0.12, start + 0.12, 0.2);
  amp.gain.setTargetAtTime(0.05, start + dur - 0.06, 0.03); // slight dip before next note
};

const reedRest = (start) => {
  reed.amp.gain.cancelScheduledValues(start);
  reed.amp.gain.setTargetAtTime(0.0001, start, 0.08);
};

// Tanpura drone (Sa – Pa – Sa)
const startDrone = (c) => {
  [[SA / 2, 0.05], [SA * 0.75, 0.035], [SA, 0.03]].forEach(([f, v], i) => {
    const o = c.createOscillator();
    const o2 = c.createOscillator();
    const g = c.createGain();
    const lfo = c.createOscillator();
    const lfoG = c.createGain();
    const lp = c.createBiquadFilter();
    o.type = "triangle";
    o2.type = "sine";
    o.frequency.value = f;
    o2.frequency.value = f * 1.002;
    lp.type = "lowpass";
    lp.frequency.value = 800;
    g.gain.value = v;
    lfo.frequency.value = 0.15 + i * 0.06;
    lfoG.gain.value = v * 0.35;
    lfo.connect(lfoG).connect(g.gain);
    o.connect(lp);
    o2.connect(lp);
    lp.connect(g).connect(musicBus);
    o.start(); o2.start(); lfo.start();
    musicNodes.push(o, o2, lfo);
  });
};

const startMusic = () => {
  const c = getCtx();
  if (!c || musicOn || muted) return;
  musicOn = true;
  startDrone(c);
  reed = createReed(c);

  musicBus.gain.cancelScheduledValues(c.currentTime);
  musicBus.gain.setValueAtTime(0.0001, c.currentTime);
  musicBus.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, c.currentTime + 3);

  let i = 0;
  let beatCount = 0;
  let next = c.currentTime + 1.2; // let the drone settle first
  musicTimer = setInterval(() => {
    while (next < c.currentTime + 0.5) {
      const [note, beats] = MELODY[i % MELODY.length];
      const dur = beats * BEAT;
      if (note) playReedNote(freq(note), next, dur);
      else reedRest(next);

      // gentle percussion & bells, once per beat of this note
      for (let b = 0; b < beats; b++) {
        const t = next + b * BEAT - c.currentTime;
        const bar = beatCount % 4;
        if (bar === 0) drum(t, 0.16, musicBus);
        if (bar === 2) drum(t, 0.09, musicBus);
        if (beatCount % 16 === 0) templeBell(SA * 2, t, 0.07, musicBus);
        beatCount++;
      }
      next += dur;
      i++;
    }
  }, 120);
};

const stopMusic = () => {
  if (!ctx || !musicOn) return;
  musicOn = false;
  clearInterval(musicTimer);
  const now = ctx.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setValueAtTime(Math.max(musicBus.gain.value, 0.0001), now);
  musicBus.gain.exponentialRampToValueAtTime(0.0001, now + 1);
  const nodes = musicNodes;
  musicNodes = [];
  reed = null;
  setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (e) { } }), 1100);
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
      if (opened) startMusic();
    }
    return muted;
  },
  unlock() { getCtx(); },

  // Gentle rising bells (Mohanam)
  chime() {
    if (muted) return;
    ["S", "G", "P", "D", "S'"].forEach((n, i) => bell(freq(n) * 2, i * 0.16, 2.2, 0.08 * SFX * 1.6));
  },

  // Opening the card: soft whoosh + temple bell + chime, then the wedding music
  open() {
    opened = true;
    if (muted) return;
    whoosh();
    templeBell(SA, 0.3, 0.16);
    setTimeout(() => Sound.chime(), 900);
    setTimeout(() => startMusic(), 2400);
  },

  click() {
    if (muted) return;
    bell(freq("P") * 2, 0, 0.6, 0.09 * SFX);
    bell(freq("S'") * 2, 0.08, 0.8, 0.08 * SFX);
  },

  // Tap anywhere with flowers — a note from the same raga, so it blends with the music
  tap() {
    if (muted) return;
    const f = HIGH[Math.floor(Math.random() * HIGH.length)];
    bell(f, 0, 1.0, 0.09 * SFX);
  },

  hover() {
    if (muted) return;
    bell(freq("G") * 4, 0, 0.25, 0.025 * SFX);
  },

  sparkle() {
    if (muted) return;
    ["P", "D", "S'", "R'"].forEach((n, i) => bell(freq(n[0]) * (n.includes("'") ? 4 : 2), i * 0.09, 0.9, 0.06 * SFX));
  },

  templeBell() {
    if (muted) return;
    templeBell(SA / 2 * 1.5, 0, 0.16 * SFX * 1.4);
  },

  startMusic,
  stopMusic,
};

export default Sound;