// markers.js — wax-seal rings on found forgeries, ink blots on misclicks, gold-leaf confetti.
import { S, PANELS } from './state.js';
import { currentCase } from './state.js';
import { VERM, GOLD, CREAM } from './painters.js';

export function drawMarkers(c, now) {
  const cs = currentCase();
  S.foundOrder.forEach((di, n) => {
    const d = cs.diffs[di];
    const stamp = S.stamps.find(s => s.diff === di);
    const age = stamp ? Math.min(1, (now - stamp.born) / 380) : 1;
    const scale = 1.9 - 0.9 * (1 - Math.pow(1 - age, 3));       // stamp slams in, then settles
    for (const p of PANELS) {
      const x = p.px + d.x, y = p.py + d.y, r = Math.max(30, d.r * 0.78) * scale;
      c.save();
      c.globalAlpha = 0.25 + 0.75 * age;
      c.strokeStyle = VERM; c.lineWidth = 7;
      c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
      c.beginPath(); c.arc(x, y, r + 5, 0, 7); c.stroke();
      // wax seal + number tag at the ring's shoulder
      const sx = x + r * 0.72, sy = y - r * 0.72;
      c.fillStyle = VERM; c.beginPath(); c.arc(sx, sy, 17, 0, 7); c.fill();
      c.strokeStyle = '#8f2312'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, 17, 0, 7); c.stroke();
      c.fillStyle = CREAM; c.font = 'bold 19px Georgia,serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(String(n + 1), sx, sy + 1);
      if (age < 1) { // ring pulse while the seal lands
        c.strokeStyle = `rgba(214,60,34,${0.7 * (1 - age)})`; c.lineWidth = 5;
        c.beginPath(); c.arc(x, y, r + 26 * age, 0, 7); c.stroke();
      }
      c.restore();
    }
  });
  // ink blots fade over two seconds
  S.blots = S.blots.filter(b => now < b.until);
  for (const b of S.blots) {
    const p = PANELS[b.panel], x = p.px + b.x, y = p.py + b.y;
    const a = Math.min(1, (b.until - now) / 900);
    c.save(); c.globalAlpha = 0.85 * a; c.fillStyle = '#1d2b53';
    c.beginPath(); c.arc(x, y, 17, 0, 7); c.fill();
    for (let i = 0; i < 7; i++) {
      const ang = i * 2.4, dist = 20 + (i % 3) * 8;
      c.beginPath(); c.arc(x + Math.cos(ang) * dist, y + Math.sin(ang) * dist, 4 + (i % 3) * 2, 0, 7); c.fill();
    }
    c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 9, y - 9); c.lineTo(x + 9, y + 9); c.moveTo(x + 9, y - 9); c.lineTo(x - 9, y + 9); c.stroke();
    c.restore();
  }
}
export function spawnConfetti(now) {
  S.confetti = [];
  for (let i = 0; i < 130; i++) {
    S.confetti.push({
      x: 140 + Math.random() * 1000, y: -30 - Math.random() * 260,
      vx: -26 + Math.random() * 52, vy: 90 + Math.random() * 130,
      rot: Math.random() * 7, vr: -3 + Math.random() * 6,
      col: [GOLD, VERM, '#17807a', '#e9a13b', '#fdf6e3'][i % 5], born: now,
    });
  }
}
export function drawConfetti(c, now, dt) {
  for (const p of S.confetti) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    if (p.y > 740) continue;
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
    c.fillStyle = p.col; c.fillRect(-7, -4, 14, 8); c.restore();
  }
  S.confetti = S.confetti.filter(p => p.y <= 760);
}
