// scenes-observatory.js — Case 3: Alpine Observatory (9 forgeries).
import { PW, PH, INK, TEAL, CREAM, PAPER, VERM, OCHRE, COBALT, GOLD, LEAF, BROWN, PINK,
  fill, circ, ell, line, poly, text, clockFace, mug, rng } from './painters.js';

export function drawObservatory(c, v, t) {
  const F = v === 'forged';
  fill(c, '#f3e3c2', 0, 0, PW, PH);                       // warm plaster wall
  fill(c, '#e2c491', 0, 392, PW, PH - 392);               // floorboards
  c.strokeStyle = 'rgba(122,74,43,.4)'; c.lineWidth = 3;
  for (let i = 0; i < 8; i++) line(c, 'rgba(122,74,43,.4)', 3, i * 80, 392, i * 80 - 30, PH);

  // arched window with snowy peaks
  c.save();
  c.beginPath(); c.moveTo(196, 300); c.lineTo(196, 130); c.arc(280, 130, 84, Math.PI, 0); c.lineTo(364, 300); c.closePath(); c.clip();
  const g = c.createLinearGradient(0, 40, 0, 300); g.addColorStop(0, '#7ec8e8'); g.addColorStop(1, '#e8f6ff');
  c.fillStyle = g; c.fillRect(190, 40, 180, 264);
  // crescent moon, mirrored by the forger
  circ(c, '#fff3b0', 322, 92, 24);
  circ(c, '#8ecfe9', F ? 310 : 334, 86, 21); // DIFF moon mirrored
  poly(c, '#5b7fa6', [[196, 300], [252, 168], [308, 300]]);
  poly(c, '#47698f', [[262, 300], [330, 190], [380, 300]]);
  poly(c, '#ffffff', [[252, 168], [232, 206], [246, 198], [254, 214], [264, 198], [274, 208]]);
  poly(c, '#ffffff', [[330, 190], [314, 220], [328, 212], [336, 226], [346, 214]]);
  if (!F) { line(c, INK, 4, 252, 168, 252, 128); poly(c, VERM, [[252, 128], [282, 137], [252, 148]]); } // DIFF summit flag missing
  for (let i = 0; i < 7; i++) { const x = 210 + i * 24; poly(c, '#2e6b4f', [[x, 300], [x + 11, 264], [x + 22, 300]]); }
  c.restore();
  c.strokeStyle = BROWN; c.lineWidth = 10;
  c.beginPath(); c.moveTo(196, 300); c.lineTo(196, 130); c.arc(280, 130, 84, Math.PI, 0); c.lineTo(364, 300); c.stroke();
  line(c, BROWN, 7, 280, 48, 280, 300); line(c, BROWN, 7, 196, 196, 364, 196);
  fill(c, BROWN, 184, 300, 192, 14, 4);

  // star chart, left wall (a star is erased)
  fill(c, '#173a5e', 26, 44, 140, 176, 8);
  c.strokeStyle = GOLD; c.lineWidth = 5; c.strokeRect(26, 44, 140, 176);
  const stars = [[52, 84], [84, 66], [112, 92], [96, 128], [128, 150], [66, 160], [140, 76], [44, 196], [118, 196]];
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2;
  c.beginPath(); stars.slice(0, 6).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  stars.forEach(([x, y], i) => { if (F && i === 3) return; circ(c, '#ffe9a8', x, y, i < 6 ? 6 : 4); }); // DIFF star missing
  c.strokeStyle = 'rgba(255,233,168,.6)'; c.lineWidth = 2;
  c.beginPath(); c.arc(96, 128, 34, 0, 7); c.stroke();
  text(c, 'LYRA', 96, 206, 19, '#ffe9a8');

  // wall clock (hands forged to a different hour)
  clockFace(c, 470, 92, 44, F ? 9 : 4, 10); // DIFF time changed

  // bookshelf right (one book vanishes)
  fill(c, BROWN, 404, 196, 132, 10, 3); fill(c, BROWN, 404, 282, 132, 10, 3);
  const books = [VERM, TEAL, OCHRE, COBALT, LEAF, PINK];
  books.forEach((col, i) => { if (F && i === 3) return; fill(c, col, 412 + i * 20, 150, 17, 46, 3); fill(c, 'rgba(255,255,255,.5)', 412 + i * 20, 160, 17, 6); }); // DIFF book missing
  books.slice().reverse().forEach((col, i) => { fill(c, col, 412 + i * 20, 236, 17, 46, 3); fill(c, 'rgba(255,255,255,.5)', 412 + i * 20, 246, 17, 6); });

  // telescope on tripod, centre (tube repainted cobalt)
  line(c, BROWN, 9, 268, 330, 218, 428); line(c, BROWN, 9, 282, 330, 282, 432); line(c, BROWN, 9, 296, 330, 348, 428);
  c.save(); c.translate(282, 322); c.rotate(-0.62);
  fill(c, F ? COBALT : GOLD, -118, -21, 236, 42, 18); // DIFF tube colour
  fill(c, 'rgba(255,255,255,.4)', -118, -21, 236, 12, 6);
  fill(c, INK, 104, -26, 26, 52, 8);
  ell(c, '#bfe8ef', 128, 0, 8, 22);
  fill(c, VERM, -134, -13, 20, 26, 6);
  circ(c, INK, -60, 0, 9); circ(c, INK, 30, 0, 9);
  c.restore();
  circ(c, BROWN, 282, 330, 15);

  // desk with orrery, mugs and scarf
  fill(c, '#8a5a34', 16, 356, 190, 16, 4);
  line(c, BROWN, 9, 34, 372, 34, 436); line(c, BROWN, 9, 188, 372, 188, 436);
  // orrery: brass arms and planets (one planet missing)
  line(c, GOLD, 5, 84, 356, 84, 300); circ(c, '#ffd34d', 84, 292, 15);
  const planets = [[46, 316, 10, VERM], [84, 262, 8, COBALT], [126, 306, 12, OCHRE], [118, 344, 7, LEAF]];
  planets.forEach(([x, y, r, col], i) => {
    line(c, GOLD, 3, 84, 300, x, y);
    if (F && i === 2) return; // DIFF planet missing
    circ(c, col, x, y, r); circ(c, 'rgba(255,255,255,.5)', x - r * 0.3, y - r * 0.3, r * 0.32);
  });
  ell(c, BROWN, 84, 360, 34, 9);
  mug(c, 164, 330, 0.95, F ? TEAL : VERM); // DIFF mug colour
  // steam curls, identical in both panels
  c.strokeStyle = 'rgba(23,58,58,.45)'; c.lineWidth = 3;
  for (const dx of [-8, 6]) { c.beginPath(); c.moveTo(164 + dx, 300); c.quadraticCurveTo(158 + dx, 284, 166 + dx, 270); c.stroke(); }

  // scarf on a hook (stripe pattern forged)
  circ(c, GOLD, 396, 330, 8);
  const scarfCols = F ? [COBALT, CREAM] : [VERM, OCHRE];
  for (let i = 0; i < 5; i++) fill(c, scarfCols[i % 2], 372, 336 + i * 17, 34, 17, 3); // DIFF scarf pattern
  for (let i = 0; i < 5; i++) fill(c, scarfCols[(i + 1) % 2], 410, 336 + i * 13, 26, 13, 3);
  for (let i = 0; i < 4; i++) line(c, OCHRE, 3, 378 + i * 8, 421, 378 + i * 8, 436);

  // globe + stool right
  circ(c, '#7ec8e8', 488, 352, 40);
  ell(c, LEAF, 470, 336, 20, 13, 0.5); ell(c, LEAF, 502, 366, 17, 11, -0.4); ell(c, '#57a75a', 486, 330, 12, 8);
  c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.ellipse(488, 352, 46, 40, 0.5, 0, 7); c.stroke();
  line(c, BROWN, 8, 488, 392, 488, 420); ell(c, BROWN, 488, 426, 34, 9);
  // rug
  ell(c, VERM, 300, 434, 150, 17); ell(c, OCHRE, 300, 434, 112, 12); ell(c, TEAL, 300, 434, 70, 8);
  const r = rng(3); for (let i = 0; i < 26; i++) circ(c, 'rgba(201,151,31,.5)', r() * PW, 20 + r() * 380, 2);
}
