// Tiny synthesized sounds — no audio files, everything is WebAudio.
// A soft paw-step, a pickup chime, the match strike, the great lamp catching.
// Sound starts only after the player's first click, as browsers require.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, { type = "sine", gain = 0.08, attack = 0.01, decay = 0.35, delay = 0 } = {}) {
  const ac = ensureContext();
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + attack + decay + 0.05);
}

export const sounds = {
  step() { tone(180 + Math.random() * 40, { type: "triangle", gain: 0.015, decay: 0.08 }); },
  pickup() { tone(880, { gain: 0.05, decay: 0.25 }); tone(1318, { gain: 0.04, decay: 0.35, delay: 0.09 }); },
  trade() { [659, 880, 1108].forEach((f, i) => tone(f, { gain: 0.05, decay: 0.4, delay: i * 0.1 })); },
  unlock() { tone(240, { type: "square", gain: 0.03, decay: 0.12 }); tone(520, { gain: 0.05, decay: 0.3, delay: 0.12 }); },
  pour() { tone(320, { type: "sine", gain: 0.04, attack: 0.2, decay: 0.8 }); },
  match() { tone(2400, { type: "sawtooth", gain: 0.012, decay: 0.18 }); tone(392, { gain: 0.05, decay: 0.6, delay: 0.16 }); },
  lampLit() { [523, 659, 784, 1046].forEach((f, i) => tone(f, { gain: 0.055, decay: 0.9, delay: i * 0.14 })); },
  crank() { tone(140, { type: "triangle", gain: 0.06, decay: 0.5 }); tone(210, { type: "triangle", gain: 0.05, decay: 0.6, delay: 0.25 }); },
  gull() { tone(1560, { type: "sawtooth", gain: 0.02, decay: 0.16 }); tone(1240, { type: "sawtooth", gain: 0.02, decay: 0.22, delay: 0.18 }); },
};
