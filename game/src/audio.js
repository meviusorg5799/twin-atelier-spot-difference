// audio.js — every sound is synthesised live: seal stamps, chimes, the gallery bell.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', vol = 0.16) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, a.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, a.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
function thud() {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(120, a.currentTime);
  o.frequency.exponentialRampToValueAtTime(46, a.currentTime + 0.22);
  g.gain.setValueAtTime(0.3, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.26);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + 0.3);
}
export const sfx = {
  find(streak) { // chime arpeggio climbs with the streak
    const base = 523 * Math.pow(2, Math.min(streak, 8) / 12);
    tone(base, 0, 0.35, 'triangle', 0.2); tone(base * 1.25, 0.07, 0.35, 'triangle', 0.18);
    tone(base * 1.5, 0.14, 0.5, 'triangle', 0.18); thud();
  },
  wrong() { tone(196, 0, 0.25, 'square', 0.07); tone(147, 0.08, 0.3, 'square', 0.07); thud(); },
  hint() { tone(880, 0, 0.4, 'sine', 0.12); tone(1175, 0.12, 0.5, 'sine', 0.1); },
  tick() { tone(1568, 0, 0.07, 'square', 0.05); },
  bell() { for (let i = 0; i < 3; i++) { tone(659, i * 0.42, 0.9, 'sine', 0.22); tone(988, i * 0.42, 0.7, 'sine', 0.1); } },
  stamp() { thud(); tone(392, 0.05, 0.6, 'triangle', 0.2); tone(523, 0.16, 0.6, 'triangle', 0.2); tone(659, 0.27, 0.9, 'triangle', 0.22); tone(784, 0.38, 1.1, 'triangle', 0.2); },
  click() { tone(740, 0, 0.08, 'triangle', 0.08); },
};
