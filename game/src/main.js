// main.js — boot, the frame loop, the gallery-bell countdown, and deterministic
// demo staging (?demo=cover|market|ledger|finale|complete) for screenshots.
import { S, W, H, startCase, currentCase } from './state.js';
import { CASES } from './cases.js';
import { render } from './render-panels.js';
import { bindInput } from './input.js';
import { attemptMark, timeExpired } from './differences.js';
import { useHint } from './hint-compass.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const c = canvas.getContext('2d');

function stageDemo(name) {
  S.demo = true; S.frozen = true;
  const now = performance.now();
  const find = (caseIdx, n) => {
    startCase(caseIdx, true);
    const cs = currentCase();
    for (let i = 0; i < n; i++) attemptMark(1, cs.diffs[i].x, cs.diffs[i].y, now - 900);
    S.stamps = S.stamps.map(s => ({ ...s, born: now - 900 }));
  };
  if (name === 'cover') {          // Clockmaker mid-hunt: 4 sealed, 6 still hiding
    find(4, 4);
    S.timeLeft = 196; S.elapsed = 134; S.score = 1150; S.streak = 4; S.bestStreak = 4;
    S.cursor = { panel: 1, x: 404, y: 410 };
    S.message = '';
  } else if (name === 'market') {  // Fish Market with zoom lens + compass quadrant
    find(1, 3);
    S.timeLeft = 168; S.elapsed = 102; S.score = 820; S.streak = 3;
    S.zoom = true; S.mouse = { x: 676 + 340, y: 116 + 284, panel: 1 };
    S.cursor = { panel: 1, x: 340, y: 284 };
    S.hintsLeft = 2; S.hintsUsed = 1;
    S.hint = { diff: 5, born: now - 600, until: now + 60000 };
    S.message = 'The compass trembles toward one quadrant… (−150 · −10s)';
  } else if (name === 'ledger') {
    S.score = 3420;
    S.records = {
      greenhouse: { stars: 3, best: 96 }, market: { stars: 2, best: 141 },
      observatory: { stars: 3, best: 158 }, tearoom: { stars: 2, best: 173 },
    };
    startCase(4, true); S.screen = 'ledger';
  } else if (name === 'finale') {  // Grand Gallery, dense hunt, hot streak
    find(5, 5);
    S.timeLeft = 214; S.elapsed = 146; S.score = 2680; S.streak = 5; S.bestStreak = 5;
    S.cursor = { panel: 0, x: 361, y: 356 };
  } else if (name === 'complete') {
    find(0, CASES[0].diffs.length);
    S.elapsed = 84; S.completeAt = now - 900; S.confetti = [];
  }
}
const params = new URLSearchParams(location.search);
const demo = params.get('demo');
if (demo) stageDemo(demo);
else if (params.has('case')) { S.frozen = true; startCase(Number(params.get('case')) - 1, true); }
else startCase(4, true);
bindInput(canvas);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (S.screen === 'hunt' && !S.paused && !S.frozen) {
    S.timeLeft -= dt; S.elapsed += dt;
    const sec = Math.ceil(S.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== S.lastTickSecond) { S.lastTickSecond = sec; sfx.tick(); }
    if (S.timeLeft <= 0) { S.timeLeft = 0; timeExpired(now); }
  }
  if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 3.2);
  render(c, now, S.frozen ? 0 : dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// a small handle for headless play-tests; harmless in the browser
window.__atelier = { S, startCase, attemptMark, useHint, CASES };
