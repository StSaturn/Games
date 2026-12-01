// A tiny procedural soundscape: a low station hum plus a click for UI and a
// sting for unsettling moments. No audio files needed.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;

export function startAudio() {
  if (ctx) return;
  try {
    ctx = new AudioContext();
  } catch {
    return;
  }
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);

  // Fluorescent-light hum: 60 Hz with a soft second harmonic, slowly wavering.
  const hum = ctx.createGain();
  hum.gain.value = 0.05;
  hum.connect(master);
  for (const [freq, level] of [[60, 1], [120, 0.4], [180, 0.15]] as const) {
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = level;
    osc.connect(g).connect(hum);
    osc.start();
  }
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.13;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain).connect(hum.gain);
  lfo.start();
}

function blip(freq: number, dur: number, type: OscillatorType, vol: number, slideTo?: number) {
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur);
}

export const sfx = {
  click: () => blip(900, 0.05, 'square', 0.04),
  bell: () => {
    blip(1320, 0.9, 'sine', 0.12);
    blip(1980, 0.6, 'sine', 0.05);
  },
  sting: () => {
    blip(110, 1.8, 'sawtooth', 0.08, 55);
    blip(233, 1.5, 'sine', 0.06, 220);
  },
};

export function toggleMute(): boolean {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.5;
  return muted;
}

export function isMuted() {
  return muted;
}
