// ledger.js — the campaign ledger: six cases with stamps, stars and best times,
// the AUTHENTICATED stamp moment, the final verdict, and the how-to card.
import { S, W, H, fmtTime, currentCase } from './state.js';
import { CASES, DIFFICULTIES } from './cases.js';
import { INK, TEAL, CREAM, VERM, OCHRE, GOLD, fill, circ, ell, line, poly, text, rr } from './painters.js';

export function starRow(c, x, y, n, size = 17) {
  for (let i = 0; i < 3; i++) {
    const sx = x + (i - 1) * (size * 2 + 8);
    c.fillStyle = i < n ? OCHRE : 'rgba(23,58,58,.18)';
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? size * 0.45 : size;
      const px = sx + Math.cos(a) * r, py = y + Math.sin(a) * r;
      k ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  }
}
function parchment(c) {
  fill(c, '#f3e3c2', 0, 0, W, H);
  fill(c, '#fdf6e3', 54, 40, W - 108, H - 80, 18);
  c.strokeStyle = GOLD; c.lineWidth = 5; rr(c, 54, 40, W - 108, H - 80, 18); c.stroke();
  c.strokeStyle = 'rgba(201,151,31,.5)'; c.lineWidth = 2; rr(c, 68, 54, W - 136, H - 108, 14); c.stroke();
}
export function drawLedger(c, now) {
  parchment(c);
  text(c, 'THE TWIN ATELIER', W / 2, 96, 46, TEAL);
  text(c, 'Campaign ledger · spot every forgery before the gallery bell', W / 2, 134, 22, INK, 'Georgia,serif', 'center', 'normal');
  text(c, `Daily seed ${S.seed} · today's order ${S.order.map(i => i + 1).join(' → ')} · score ${S.score}`, W / 2, 164, 19, '#7a4a2b');
  // difficulty sets
  DIFFICULTIES.forEach((df, i) => {
    const x = 330 + i * 230, sel = S.difficulty === i;
    fill(c, sel ? TEAL : '#efe0bd', x - 104, 186, 208, 58, 12);
    if (sel) { c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, x - 104, 186, 208, 58, 12); c.stroke(); }
    text(c, df.name.toUpperCase(), x, 206, 18, sel ? CREAM : INK);
    text(c, df.blurb, x, 229, 16, sel ? '#ffe9a8' : '#7a4a2b', 'Georgia,serif', 'center', 'normal');
  });
  // six case cards
  CASES.forEach((cs, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 118 + col * 368, y = 268 + row * 168, w = 336, h = 146;
    const rec = S.records[cs.id];
    fill(c, i === S.caseIndex ? '#fff8e6' : '#f8ecd2', x, y, w, h, 14);
    c.strokeStyle = i === S.caseIndex ? VERM : GOLD; c.lineWidth = i === S.caseIndex ? 5 : 3;
    rr(c, x, y, w, h, 14); c.stroke();
    // mini twin thumbnails, painted live by the case itself
    for (const [k, variant] of [[0, 'orig'], [1, 'forged']]) {
      c.save(); c.beginPath(); c.rect(x + 16 + k * 158, y + 12, 150, 72); c.clip();
      c.translate(x + 16 + k * 158, y + 12); c.scale(150 / 560, 72 / 452);
      cs.draw(c, variant, 1.2); c.restore();
      c.strokeStyle = GOLD; c.lineWidth = 3; c.strokeRect(x + 16 + k * 158, y + 12, 150, 72);
    }
    text(c, `${i + 1}. ${cs.title.replace(/^The /, '')}`, x + 16, y + 104, 18, INK, 'Georgia,serif', 'left');
    text(c, `${cs.diffs.length} forgeries`, x + w - 16, y + 104, 17, VERM, 'Georgia,serif', 'right');
    starRow(c, x + 62, y + 130, rec ? rec.stars : 0, 14);
    if (rec) { // wax stamp on solved cases
      text(c, `best ${fmtTime(rec.best)}`, x + 116, y + 130, 16, '#7a4a2b', 'Georgia,serif', 'left', 'normal');
      c.save(); c.translate(x + 262, y + 128); c.rotate(-0.14);
      c.strokeStyle = VERM; c.lineWidth = 4; rr(c, -62, -17, 124, 34, 8); c.stroke();
      text(c, 'AUTHENTIC', 0, 1, 18, VERM); c.restore();
    } else text(c, 'press ' + (i + 1) + ' to inspect', x + w - 16, y + 130, 17, TEAL, 'Georgia,serif', 'right');
  });
  text(c, 'Click a case (or press 1–6) · D changes difficulty · L returns to the hunt', W / 2, 624, 20, INK);
}
export function drawComplete(c, now) {
  const cs = currentCase();
  const age = Math.min(1, (now - S.completeAt) / 500);
  c.fillStyle = 'rgba(23,58,58,.45)'; c.fillRect(0, 0, W, H);
  fill(c, CREAM, 340, 150, 600, 420, 20);
  c.strokeStyle = GOLD; c.lineWidth = 6; rr(c, 340, 150, 600, 420, 20); c.stroke();
  text(c, cs.title, W / 2, 206, 38, TEAL);
  text(c, `All ${cs.diffs.length} forgeries found in ${fmtTime(S.elapsed)}`, W / 2, 246, 24, INK);
  starRow(c, W / 2, 302, S.stars, 30);
  text(c, `time bonus +${S.bonus}${S.hintsUsed === 0 ? ' · no-hint bonus +300' : ''} · misclicks ${S.misclicks}`, W / 2, 352, 21, '#7a4a2b');
  text(c, `score ${S.score} · best streak ×${S.bestStreak}`, W / 2, 386, 23, INK);
  // the stamp slams in
  c.save(); c.translate(W / 2, 462); c.rotate(-0.09);
  const s = 2.1 - 1.1 * (1 - Math.pow(1 - age, 3));
  c.scale(s, s); c.globalAlpha = 0.35 + 0.65 * age;
  c.strokeStyle = VERM; c.lineWidth = 7; rr(c, -208, -42, 416, 84, 14); c.stroke();
  c.lineWidth = 2.5; rr(c, -196, -31, 392, 62, 10); c.stroke();
  text(c, 'AUTHENTICATED', 0, 2, 46, VERM);
  c.restore();
  text(c, 'Enter / click — next case · L — ledger', W / 2, 540, 21, TEAL);
}
export function drawVerdict(c) {
  parchment(c);
  text(c, 'THE GALLERY VERDICT', W / 2, 130, 50, TEAL);
  const solved = CASES.filter(cs => S.records[cs.id]).length;
  const stars = CASES.reduce((a, cs) => a + (S.records[cs.id]?.stars || 0), 0);
  text(c, `${solved} of 6 cases authenticated · ${stars} of 18 stars · final score ${S.score}`, W / 2, 190, 27, INK);
  const title = stars >= 16 ? 'Master Restorer of the Twin Atelier'
    : stars >= 11 ? 'Journeyman Inspector, sharp of eye'
    : stars >= 6 ? 'Apprentice with a promising eye' : 'The forger sends his regards';
  text(c, title, W / 2, 252, 34, VERM);
  CASES.forEach((cs, i) => {
    const y = 316 + i * 52, rec = S.records[cs.id];
    text(c, `${i + 1}. ${cs.title}`, 360, y, 24, INK, 'Georgia,serif', 'left');
    starRow(c, 820, y, rec ? rec.stars : 0, 16);
    text(c, rec ? fmtTime(rec.best) : '—', 940, y, 22, '#7a4a2b');
  });
  text(c, 'Enter — hunt again · L — ledger', W / 2, 656, 22, TEAL);
}
export function drawHowTo(c) {
  parchment(c);
  text(c, 'HOW TO INSPECT A TWIN', W / 2, 108, 42, TEAL);
  const lines = [
    'Two paintings hang side by side: the ORIGINAL and a SUSPECT COPY.',
    'Click any detail that differs — on either panel — to stamp it with a wax seal.',
    'Find every forgery before the gallery bell runs out. A wrong click costs time.',
    '',
    'Arrows / WASD move the inspection ring · Enter or Space stamps',
    'H brass-compass hint (quadrant only) · Z zoom lens · 1–6 choose a case',
    'L ledger (D there changes difficulty) · P pause · R restart · M mute',
    '',
    'Streaks raise your chime and your score. Hints cost 150 and ten seconds.',
    'Finish with time to spare, without hints, for the full three stars.',
  ];
  lines.forEach((s, i) => text(c, s, W / 2, 178 + i * 46, 25, INK, 'Georgia,serif', 'center', i < 3 ? 'bold' : 'normal'));
  text(c, 'Press ? or Esc to return', W / 2, 640, 22, VERM);
}
