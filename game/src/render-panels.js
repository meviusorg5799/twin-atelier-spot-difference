// render-panels.js — the gallery wall: gilt twin frames, plaques, the big counter,
// the draining gallery-bell timer, progress seals and the found-log.
import { S, W, H, PANELS, currentCase, remaining, fmtTime, difficulty } from './state.js';
import { INK, TEAL, CREAM, VERM, OCHRE, GOLD, COBALT, fill, circ, ell, line, poly, text, rr, rng } from './painters.js';
import { drawMarkers, drawConfetti } from './markers.js';
import { drawHint, drawCompass } from './hint-compass.js';
import { drawZoom } from './zoom-lens.js';
import { drawLedger, drawComplete, drawVerdict, drawHowTo } from './ledger.js';

export const BUTTONS = [
  { id: 'hint', x: 828, y: 632, w: 128, h: 62, label: () => `HINT ×${S.hintsLeft}` },
  { id: 'zoom', x: 966, y: 632, w: 118, h: 62, label: () => S.zoom ? 'ZOOM ON' : 'ZOOM' },
  { id: 'ledger', x: 1094, y: 632, w: 162, h: 62, label: () => 'LEDGER' },
];

function frame(c, p, cs) {
  // gilt frame with corner rosettes
  fill(c, '#a8791a', p.x, p.y, p.w, p.h, 14);
  fill(c, GOLD, p.x + 6, p.y + 6, p.w - 12, p.h - 12, 11);
  fill(c, '#8a6414', p.x + 14, p.y + 14, p.w - 28, p.h - 28, 8);
  for (const [cx, cy] of [[p.x + 22, p.y + 22], [p.x + p.w - 22, p.y + 22], [p.x + 22, p.y + p.h - 22], [p.x + p.w - 22, p.y + p.h - 22]]) {
    circ(c, '#e9c65a', cx, cy, 13); circ(c, '#8a6414', cx, cy, 6);
  }
  // the painting itself
  c.save(); c.beginPath(); c.rect(p.px, p.py, p.pw, p.ph); c.clip();
  c.translate(p.px, p.py);
  cs.draw(c, p.variant, S.frozen ? 1.35 : performance.now() / 1000);
  c.restore();
  c.strokeStyle = 'rgba(23,58,58,.55)'; c.lineWidth = 3; c.strokeRect(p.px, p.py, p.pw, p.ph);
  // brass plaque
  const pw2 = 300;
  fill(c, '#8a6414', p.x + p.w / 2 - pw2 / 2, p.py + p.ph + 12, pw2, 34, 8);
  fill(c, '#e9c65a', p.x + p.w / 2 - pw2 / 2 + 4, p.py + p.ph + 16, pw2 - 8, 26, 6);
  text(c, p.name, p.x + p.w / 2, p.py + p.ph + 30, 23, '#4a3608');
}

function hud(c, now) {
  const cs = currentCase();
  text(c, 'THE TWIN ATELIER', 26, 30, 34, TEAL, 'Georgia,serif', 'left');
  text(c, `${cs.title} · ${difficulty().name}`, 28, 60, 19, '#7a4a2b', 'Georgia,serif', 'left', 'normal');
  // the counter the whole hunt turns on
  const found = S.found.size, rem = remaining();
  fill(c, TEAL, 430, 8, 420, 58, 14);
  c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, 430, 8, 420, 58, 14); c.stroke();
  text(c, `${found} FOUND  ·  ${rem} REMAIN`, W / 2, 38, 38, CREAM);
  // progress seals
  cs.diffs.forEach((_, i) => {
    const x = W / 2 + (i - (cs.diffs.length - 1) / 2) * 30;
    circ(c, i < found ? VERM : 'rgba(23,58,58,.16)', x, 82, 11);
    if (i < found) text(c, String(i + 1), x, 83, 13, CREAM);
  });
  // score, streak flame, clock
  text(c, `SCORE ${S.score}`, 1010, 28, 27, INK, 'Georgia,serif', 'right');
  if (S.streak >= 2) {
    const fx = 884, fy = 58, fl = 1 + Math.sin(now / 90) * 0.12;
    poly(c, VERM, [[fx, fy - 20 * fl], [fx + 13, fy + 8], [fx - 13, fy + 8]]);
    poly(c, OCHRE, [[fx, fy - 9 * fl], [fx + 7, fy + 8], [fx - 7, fy + 8]]);
    text(c, `streak ×${S.streak}`, 904, 60, 21, VERM, 'Georgia,serif', 'left');
  } else text(c, S.muted ? 'muted (M)' : 'sound on (M)', 1010, 60, 17, '#7a4a2b', 'Georgia,serif', 'right', 'normal');
  const urgent = S.timeLeft <= 30;
  text(c, fmtTime(S.timeLeft), 1186, 34, 40, urgent && Math.floor(now / 400) % 2 ? VERM : INK);
  text(c, 'to the bell', 1186, 64, 16, '#7a4a2b', 'Georgia,serif', 'center', 'normal');
  // gallery-bell timer bar
  const frac = Math.max(0, S.timeLeft / S.timeTotal);
  fill(c, 'rgba(23,58,58,.14)', 24, 88, W - 48, 0); // (seals row sits here; bar below frames instead)
  fill(c, 'rgba(23,58,58,.14)', 24, 612, W - 48, 12, 6);
  const col = frac > 0.45 ? TEAL : frac > 0.2 ? OCHRE : VERM;
  if (frac > 0) fill(c, col, 24, 612, (W - 48) * frac, 12, 6);
  // bell riding the end of the bar
  const bx = 24 + (W - 48) * frac;
  circ(c, GOLD, bx, 606, 13); poly(c, GOLD, [[bx - 15, 618], [bx + 15, 618], [bx + 8, 600], [bx - 8, 600]]);
  circ(c, '#8a6414', bx, 620, 5);
}

function bottomBar(c) {
  // found-log: the forgery types named as they fall
  fill(c, '#fff8e6', 24, 632, 788, 74, 12);
  c.strokeStyle = GOLD; c.lineWidth = 3; rr(c, 24, 632, 788, 74, 12); c.stroke();
  if (S.message) text(c, S.message, 44, 650, 20, VERM, 'Georgia,serif', 'left');
  const lines = S.log.slice(S.message ? -1 : -2);
  if (!lines.length && !S.message)
    text(c, 'Click a differing detail on either painting to stamp it. H hint · Z zoom · ? help', 44, 670, 21, INK, 'Georgia,serif', 'left', 'normal');
  lines.forEach((s, i) => text(c, s, 44, (S.message ? 678 : 654) + i * 26, 20, INK, 'Georgia,serif', 'left', 'normal'));
  for (const b of BUTTONS) {
    const active = (b.id === 'zoom' && S.zoom) || (b.id === 'hint' && S.hint);
    fill(c, active ? VERM : TEAL, b.x, b.y, b.w, b.h, 12);
    c.strokeStyle = GOLD; c.lineWidth = 3; rr(c, b.x, b.y, b.w, b.h, 12); c.stroke();
    text(c, b.label(), b.x + b.w / 2, b.y + b.h / 2 + 1, 22, CREAM);
  }
}

export function render(c, now, dt) {
  const cs = currentCase();
  // sunlit gallery wall + dust motes (outside the paintings: never a false difference)
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#fdf3d8'); g.addColorStop(1, '#f3dfba');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = rng(17);
  c.fillStyle = 'rgba(201,151,31,.4)';
  for (let i = 0; i < 34; i++) {
    const x = r() * W, y = (r() * H + (S.frozen ? 0 : now / 60 * (0.4 + r()))) % H;
    c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill();
  }
  c.save();
  if (S.shake > 0) { const m = S.shake * 9; c.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m); }
  for (const p of PANELS) frame(c, p, cs);
  drawHint(c, now);
  drawMarkers(c, now);
  // keyboard inspection ring (mirrored faintly on the twin)
  if (S.screen === 'hunt' && !S.paused) {
    PANELS.forEach((p, i) => {
      const x = p.px + S.cursor.x, y = p.py + S.cursor.y;
      c.strokeStyle = i === S.cursor.panel ? COBALT : 'rgba(36,86,200,.4)';
      c.lineWidth = i === S.cursor.panel ? 5 : 3;
      c.setLineDash(i === S.cursor.panel ? [] : [8, 7]);
      c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke(); c.setLineDash([]);
      if (i === S.cursor.panel) { circ(c, COBALT, x, y, 5); }
    });
  }
  drawZoom(c, S.frozen ? 1.35 : now / 1000);
  c.restore();
  hud(c, now);
  bottomBar(c);
  drawCompass(c, now);
  if (S.timeLeft <= 10 && S.screen === 'hunt' && !S.frozen) { // last-seconds vignette
    const vg = c.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 780);
    vg.addColorStop(0, 'rgba(214,60,34,0)');
    vg.addColorStop(1, `rgba(214,60,34,${0.22 + 0.14 * Math.sin(now / 160)})`);
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
  }
  if (S.paused && S.screen === 'hunt') {
    c.fillStyle = 'rgba(23,58,58,.55)'; c.fillRect(0, 0, W, H);
    text(c, 'PAUSED', W / 2, 330, 64, CREAM);
    text(c, 'The bell waits. Press P to resume.', W / 2, 388, 26, '#ffe9a8');
  }
  if (S.screen === 'ledger') drawLedger(c, now);
  if (S.screen === 'howto') drawHowTo(c);
  if (S.screen === 'complete') drawComplete(c, now);
  if (S.screen === 'verdict') drawVerdict(c);
  drawConfetti(c, now, dt);
}
