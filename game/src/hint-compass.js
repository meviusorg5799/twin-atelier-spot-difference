// hint-compass.js — the brass compass: it pulses the quadrant holding a forgery,
// costs score and time, and never marks the spot for you.
import { S, PANELS, currentCase } from './state.js';
import { GOLD, VERM, INK } from './painters.js';
import { sfx } from './audio.js';

export function useHint(now) {
  if (S.screen !== 'hunt' || S.paused || S.hintsLeft <= 0) return false;
  const cs = currentCase();
  const left = cs.diffs.map((d, i) => i).filter(i => !S.found.has(i));
  if (!left.length) return false;
  // deterministic pick: the unfound forgery nearest the inspection cursor
  left.sort((a, b) => {
    const da = (cs.diffs[a].x - S.cursor.x) ** 2 + (cs.diffs[a].y - S.cursor.y) ** 2;
    const db = (cs.diffs[b].x - S.cursor.x) ** 2 + (cs.diffs[b].y - S.cursor.y) ** 2;
    return da - db;
  });
  S.hint = { diff: left[0], born: now, until: now + 4200 };
  S.hintsLeft--; S.hintsUsed++;
  S.score = Math.max(0, S.score - 150);
  S.timeLeft = Math.max(1, S.timeLeft - 10);
  S.message = 'The compass trembles toward one quadrant… (−150 · −10s)';
  sfx.hint();
  return true;
}

export function drawHint(c, now) {
  if (!S.hint || now > S.hint.until) { S.hint = null; return; }
  const d = currentCase().diffs[S.hint.diff];
  const qx = d.x < 280 ? 0 : 280, qy = d.y < 226 ? 0 : 226;      // quadrant of the painting
  const pulse = 0.5 + 0.5 * Math.sin(now / 160);
  for (const p of PANELS) {
    c.save();
    c.fillStyle = `rgba(233,161,59,${0.10 + 0.13 * pulse})`;
    c.fillRect(p.px + qx, p.py + qy, 280, 226);
    c.strokeStyle = `rgba(201,151,31,${0.55 + 0.45 * pulse})`;
    c.lineWidth = 5; c.setLineDash([16, 10]); c.lineDashOffset = -now / 28;
    c.strokeRect(p.px + qx + 5, p.py + qy + 5, 270, 216);
    c.restore();
  }
}
export function drawCompass(c, now) {
  if (!S.hint || now > S.hint.until) return;
  // the compass itself, sweeping over the found-log's right end
  const x = 776, y = 669, sweep = Math.sin(now / 300) * 0.9;
  c.save(); c.translate(x, y);
  c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 27, 0, 7); c.fill();
  c.fillStyle = '#fdf6e3'; c.beginPath(); c.arc(0, 0, 21, 0, 7); c.fill();
  c.rotate(sweep);
  c.fillStyle = VERM; c.beginPath(); c.moveTo(0, -19); c.lineTo(6, 0); c.lineTo(-6, 0); c.closePath(); c.fill();
  c.fillStyle = INK; c.beginPath(); c.moveTo(0, 19); c.lineTo(6, 0); c.lineTo(-6, 0); c.closePath(); c.fill();
  c.restore();
}
