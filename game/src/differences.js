// differences.js — judging a stamp: hit, already-found, or ink-blot misclick;
// scoring, streaks, star rating and the case-complete bookkeeping.
import { S, currentCase, difficulty, startCase } from './state.js';
import { CASES } from './cases.js';
import { sfx } from './audio.js';
import { spawnConfetti } from './markers.js';

export function attemptMark(panel, x, y, now) {
  if (S.screen !== 'hunt' || S.paused) return 'ignored';
  const cs = currentCase();
  let best = -1, bestDist = 1e9;
  cs.diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  const d = cs.diffs[best];
  if (bestDist <= d.r) {
    if (S.found.has(best)) { S.message = 'Already sealed — that forgery is in the log.'; return 'already'; }
    S.found.add(best); S.foundOrder.push(best);
    S.stamps.push({ diff: best, born: now });
    S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak);
    const gained = 200 + (S.streak - 1) * 50;
    S.score += gained;
    S.log.push(`${S.foundOrder.length}. Forged (${d.kind}): ${d.label}  +${gained}`);
    S.message = '';
    if (S.hint && S.hint.diff === best) S.hint = null;
    sfx.find(S.streak);
    if (S.found.size === cs.diffs.length) completeCase(now);
    return 'found';
  }
  // misclick: ink blot, lost seconds, broken streak
  S.misclicks++; S.streak = 0; S.shake = 1;
  const penalty = difficulty().penalty;
  S.timeLeft = Math.max(0, S.timeLeft - penalty);
  S.blots.push({ panel, x, y, until: now + 2100 });
  S.message = `Ink blot! No forgery there — the bell steals ${penalty} seconds.`;
  sfx.wrong();
  return 'wrong';
}

export function completeCase(now) {
  const cs = currentCase();
  S.bonus = Math.round(S.timeLeft) * 5;
  S.score += S.bonus + (S.hintsUsed === 0 ? 300 : 0);
  S.stars = S.misclicks === 0 && S.hintsUsed === 0 ? 3
    : (S.misclicks <= 3 && S.hintsUsed <= 1 ? 2 : 1);
  const prev = S.records[cs.id];
  S.records[cs.id] = {
    stars: Math.max(prev?.stars || 0, S.stars),
    best: prev ? Math.min(prev.best, S.elapsed) : S.elapsed,
    score: S.score,
  };
  S.completeAt = now;
  S.screen = 'complete';
  spawnConfetti(now);
  sfx.stamp(); sfx.bell();
}
export function timeExpired(now) {
  const cs = currentCase();
  S.message = `The gallery bell! ${cs.diffs.length - S.found.size} forgeries escaped — press R to try the case again.`;
  S.paused = true;               // freeze the frame so the player can study what was missed
  S.screen = 'hunt';
  sfx.bell();
}
export function nextCase() {
  const solved = CASES.every(cs => S.records[cs.id]);
  if (solved && S.caseIndex === CASES.length - 1) { S.screen = 'verdict'; return; }
  startCase(S.caseIndex + 1, true);
}
