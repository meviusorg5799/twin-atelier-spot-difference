// zoom-lens.js — a brass magnifier that follows the cursor; both panels zoom in sync,
// so comparing a detail never means losing your place in the twin.
import { S, PANELS, currentCase } from './state.js';
import { GOLD, INK } from './painters.js';

export function drawZoom(c, t) {
  if (!S.zoom || S.screen !== 'hunt') return;
  const cs = currentCase();
  const focus = S.mouse.panel >= 0
    ? { x: S.mouse.x - PANELS[S.mouse.panel].px, y: S.mouse.y - PANELS[S.mouse.panel].py }
    : { x: S.cursor.x, y: S.cursor.y };
  const R = 104, MAG = 1.9;
  for (const p of PANELS) {
    const cx = p.px + focus.x, cy = p.py + focus.y;
    c.save();
    c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
    c.fillStyle = '#fdf6e3'; c.fillRect(cx - R, cy - R, R * 2, R * 2);
    c.translate(cx, cy); c.scale(MAG, MAG); c.translate(-focus.x, -focus.y);
    cs.draw(c, p.variant, t);
    c.restore();
    // brass rim + handle
    c.strokeStyle = GOLD; c.lineWidth = 9;
    c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(cx, cy, R - 7, 0, 7); c.stroke();
    c.strokeStyle = '#7a4a2b'; c.lineWidth = 15; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cx + R * 0.72, cy + R * 0.72); c.lineTo(cx + R * 1.12, cy + R * 1.12); c.stroke();
    c.fillStyle = INK; c.font = 'bold 17px Georgia,serif'; c.textAlign = 'center';
    c.fillText('×1.9', cx, cy - R - 14);
  }
}
