// scenes-clockmaker.js — Case 5: The Clockmaker's Bench (10 forgeries, hard).
import { PW, PH, INK, TEAL, CREAM, PAPER, VERM, OCHRE, COBALT, GOLD, BROWN, PINK,
  fill, circ, ell, line, poly, text, gear, clockFace, mug, rng } from './painters.js';

function pocketWatch(c, x, y, r, hh, mm, col = GOLD) {
  line(c, col, 4, x, y - r - 26, x, y - r - 6);
  ring0(c, col, x, y - r - 30, 9);
  circ(c, col, x, y, r); circ(c, CREAM, x, y, r - 7);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, INK, 2.4, x + Math.cos(a) * (r - 15), y + Math.sin(a) * (r - 15), x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10)); }
  const ha = (hh % 12) * Math.PI / 6 - Math.PI / 2, ma = mm * Math.PI / 30 - Math.PI / 2;
  line(c, INK, 5, x, y, x + Math.cos(ha) * (r - 22), y + Math.sin(ha) * (r - 22));
  line(c, VERM, 3.4, x, y, x + Math.cos(ma) * (r - 14), y + Math.sin(ma) * (r - 14));
  circ(c, INK, x, y, 4);
}
function ring0(c, col, x, y, r) { c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }

export function drawClockmaker(c, v, t) {
  const F = v === 'forged';
  fill(c, '#f6e7c8', 0, 0, PW, PH);
  // pegboard wall
  const r = rng(9);
  for (let x = 24; x < PW; x += 36) for (let y = 24; y < 300; y += 36) circ(c, 'rgba(122,74,43,.28)', x, y, 3.4);
  fill(c, '#e0bd85', 0, 330, PW, PH - 330);                 // bench top
  fill(c, '#c99e5f', 0, 330, PW, 16);
  for (let i = 0; i < 7; i++) line(c, 'rgba(122,74,43,.35)', 3, i * 88, 346, i * 88 - 26, PH);

  // blueprint pinned left (its arrow is mirrored)
  fill(c, '#2456c8', 22, 36, 150, 196, 6);
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3;
  c.beginPath(); c.arc(76, 104, 38, 0, 7); c.stroke();
  c.beginPath(); c.arc(76, 104, 24, 0, 7); c.stroke();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, 'rgba(255,255,255,.85)', 3, 76 + Math.cos(a) * 38, 104 + Math.sin(a) * 38, 76 + Math.cos(a) * 48, 104 + Math.sin(a) * 48); }
  line(c, '#fff', 4, 36, 188, 118, 188);
  poly(c, '#fff', F ? [[36, 188], [58, 176], [58, 200]] : [[118, 188], [96, 176], [96, 200]]); // DIFF arrow mirrored
  line(c, 'rgba(255,255,255,.7)', 3, 36, 212, 150, 212); line(c, 'rgba(255,255,255,.7)', 3, 36, 224, 124, 224);
  circ(c, VERM, 34, 48, 8); circ(c, VERM, 160, 48, 8);

  // great gear centre-top (turned: its ruby marker moves)
  gear(c, 268, 112, 62, GOLD, 11, 0.2);
  gear(c, 356, 76, 34, '#b07a45', 9, -0.3);
  gear(c, 196, 66, 27, TEAL, 8, 0.5);
  const ma = F ? 2.4 : -0.9;
  circ(c, VERM, 268 + Math.cos(ma) * 44, 112 + Math.sin(ma) * 44, 10); // DIFF gear turned
  circ(c, 'rgba(255,255,255,.7)', 268 + Math.cos(ma) * 44 - 3, 112 + Math.sin(ma) * 44 - 3, 3.4);

  // hanging pocket watches (middle one tells a forged hour)
  pocketWatch(c, 438, 112, 40, 10, 10);
  pocketWatch(c, 512, 104, 34, F ? 6 : 2, 30, '#b07a45'); // DIFF watch time
  // cuckoo clock right (bird appears only in forgery)
  poly(c, BROWN, [[452, 238], [496, 196], [540, 238]]);
  fill(c, '#a5713d', 460, 238, 72, 76, 5);
  clockFace(c, 496, 272, 26, 12, 0);
  fill(c, INK, 482, 216, 28, 24, 10);
  if (F) { ell(c, COBALT, 496, 228, 13, 10); circ(c, COBALT, 508, 220, 8); poly(c, OCHRE, [[514, 218], [526, 222], [514, 226]]); circ(c, '#fff', 510, 218, 2.4); } // DIFF cuckoo added

  // shelf of jars + key on a hook (key missing)
  fill(c, BROWN, 196, 216, 190, 11, 3);
  [[222, VERM], [258, TEAL], [294, OCHRE]].forEach(([x, col]) => {
    fill(c, 'rgba(255,255,255,.8)', x - 15, 172, 30, 44, 8); circ(c, col, x, 196, 11); fill(c, GOLD, x - 16, 164, 32, 10, 4);
  });
  circ(c, GOLD, 348, 196, 8);
  if (!F) { // DIFF key missing
    ring0(c, GOLD, 348, 216, 13); line(c, GOLD, 7, 348, 228, 348, 262);
    line(c, GOLD, 6, 348, 248, 364, 248); line(c, GOLD, 6, 348, 262, 362, 262);
  }

  // lamp left (shade repainted)
  line(c, INK, 9, 66, 330, 66, 252); ell(c, INK, 66, 334, 36, 10);
  line(c, INK, 8, 66, 252, 118, 214);
  poly(c, F ? COBALT : TEAL, [[92, 238], [118, 196], [158, 214], [140, 252]]); // DIFF lamp shade
  circ(c, '#ffe9a8', 126, 240, 13);
  poly(c, 'rgba(255,233,168,.35)', [[104, 252], [152, 252], [196, 346], [66, 346]]);

  // open watch movement on the bench
  circ(c, GOLD, 232, 382, 56); circ(c, '#fdf6e3', 232, 382, 47);
  gear(c, 214, 366, 24, GOLD, 9, 0.4); gear(c, 256, 392, 18, TEAL, 8, -0.2); gear(c, 218, 406, 14, VERM, 8, 0.9);
  circ(c, '#c22', 232, 382, 7);
  // springs + screws tray (screw count changes)
  fill(c, TEAL, 316, 388, 118, 44, 8); fill(c, '#0b4543', 324, 396, 102, 28, 6);
  const screws = F ? 4 : 6;
  for (let i = 0; i < screws; i++) { const x = 340 + i * 16, y = 404 + (i % 2) * 12; circ(c, '#d8dee6', x, y, 6); line(c, INK, 2.4, x - 4, y, x + 4, y); } // DIFF screw count
  // coil spring beside tray
  c.strokeStyle = '#8a93a3'; c.lineWidth = 5; c.beginPath();
  for (let i = 0; i <= 40; i++) { const x = 452 + i * 1.7, y = 404 + Math.sin(i * 0.95) * 13; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();

  // tools: screwdriver (handle repainted), pliers, tweezers
  c.save(); c.translate(120, 404); c.rotate(0.5);
  fill(c, F ? COBALT : VERM, -52, -13, 62, 26, 12); // DIFF screwdriver handle
  fill(c, '#c8cfd8', 10, -5, 62, 10, 4); poly(c, '#9aa3b0', [[72, -5], [92, 0], [72, 5]]);
  c.restore();
  c.save(); c.translate(392, 352); c.rotate(-0.35);
  line(c, '#9aa3b0', 9, 0, 0, 44, -16); line(c, '#9aa3b0', 9, 0, 0, 44, 16);
  line(c, VERM, 11, 0, 0, -40, -14); line(c, VERM, 11, 0, 0, -40, 14); circ(c, INK, 0, 0, 7);
  c.restore();

  // hourglass right (sand forged to the top bulb)
  fill(c, BROWN, 478, 330, 58, 10, 4); fill(c, BROWN, 478, 424, 58, 10, 4);
  line(c, BROWN, 7, 484, 340, 484, 424); line(c, BROWN, 7, 530, 340, 530, 424);
  poly(c, 'rgba(190,230,240,.75)', [[490, 342], [524, 342], [507, 380]]);
  poly(c, 'rgba(190,230,240,.75)', [[490, 422], [524, 422], [507, 384]]);
  if (F) poly(c, OCHRE, [[494, 346], [520, 346], [507, 374]]);       // DIFF sand moved
  else { poly(c, OCHRE, [[494, 418], [520, 418], [507, 392]]); line(c, OCHRE, 3, 507, 382, 507, 404); }

  mug(c, 160, 306, 0.8, F ? TEAL : VERM); // DIFF bench mug colour
  text(c, 'TICK · TOCK', 268, 306, 19, 'rgba(122,74,43,.85)');
  for (let i = 0; i < 18; i++) circ(c, 'rgba(201,151,31,.45)', r() * PW, 300 + r() * 140, 2);
}
