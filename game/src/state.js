// state.js — one plain object holds the whole hunt; every module reads it, input writes it.
import { CASES, DIFFICULTIES } from './cases.js';

export const W = 1280, H = 720;
// Twin gilt frames: outer rects, and the painting rect inside each.
export const PANELS = [
  { x: 24, y: 96, w: 600, h: 512, px: 44, py: 116, pw: 560, ph: 452, variant: 'orig', name: 'ORIGINAL' },
  { x: 656, y: 96, w: 600, h: 512, px: 676, py: 116, pw: 560, ph: 452, variant: 'forged', name: 'SUSPECT COPY' },
];

function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}
export function seededOrder(seed) { // daily case order, same for everyone that day
  const idx = CASES.map((_, i) => i);
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

export const S = {
  screen: 'hunt',            // hunt | ledger | complete | verdict | howto
  caseIndex: 4,              // open on the Clockmaker: the richest first frame
  difficulty: 1,
  seed: dailySeed(),
  order: [],
  found: new Set(), foundOrder: [], log: [],
  score: 0, streak: 0, bestStreak: 0, misclicks: 0, hintsUsed: 0, hintsLeft: 3,
  timeLeft: 330, timeTotal: 330, elapsed: 0, lastTickSecond: -1,
  paused: false, zoom: false, muted: false, demo: false, frozen: false,
  cursor: { panel: 1, x: 280, y: 226 },   // keyboard inspection cursor, painting space
  mouse: { x: -99, y: -99, panel: -1 },
  hint: null,                // {diff, until} quadrant pulse
  blots: [],                 // ink blots from misclicks {panel,x,y,until}
  stamps: [],                // seal-stamp animations {diff, born}
  shake: 0, flash: null, confetti: [], completeAt: 0, stars: 0, bonus: 0,
  records: {},               // caseId -> {stars, best, score}
  message: '',
};
S.order = seededOrder(S.seed);

export function currentCase() { return CASES[S.caseIndex]; }
export function difficulty() { return DIFFICULTIES[S.difficulty]; }

export function startCase(index, keepScore = false) {
  S.caseIndex = ((index % CASES.length) + CASES.length) % CASES.length;
  const cs = currentCase(), df = difficulty();
  S.found = new Set(); S.foundOrder = []; S.log = [];
  S.streak = 0; S.misclicks = 0; S.hintsUsed = 0; S.hintsLeft = df.hints;
  S.timeTotal = Math.round(cs.seconds * df.timeMul);
  S.timeLeft = S.timeTotal; S.elapsed = 0; S.lastTickSecond = -1;
  S.paused = false; S.hint = null; S.blots = []; S.stamps = []; S.confetti = [];
  S.screen = 'hunt'; S.message = '';
  if (!keepScore) { /* score is campaign-wide; a fresh case keeps it */ }
  S.cursor = { panel: 1, x: 280, y: 226 };
}
export function remaining() { return currentCase().diffs.length - S.found.size; }
export function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}
