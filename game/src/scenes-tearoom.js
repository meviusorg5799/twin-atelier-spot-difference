// scenes-tearoom.js — Case 4: Botanical Tea Room (9 forgeries).
import { PW, PH, INK, TEAL, CREAM, VERM, OCHRE, COBALT, GOLD, LEAF, LEAF2, BROWN, PINK,
  fill, circ, ell, line, poly, text, clockFace, pot, leaf, plant, flower, sign } from './painters.js';

function teapot(c, x, y, s, col) {
  ell(c, col, x, y, 46 * s, 36 * s);
  poly(c, col, [[x - 40 * s, y - 8 * s], [x - 74 * s, y - 34 * s], [x - 62 * s, y + 6 * s]]); // spout
  c.strokeStyle = col; c.lineWidth = 10 * s; c.beginPath(); c.arc(x + 50 * s, y - 2 * s, 24 * s, -1.25, 1.25); c.stroke();
  ell(c, col, x, y - 34 * s, 24 * s, 10 * s); circ(c, GOLD, x, y - 46 * s, 8 * s);
  flower(c, x - 8 * s, y + 2 * s, 11 * s, CREAM, OCHRE);
  ell(c, 'rgba(255,255,255,.4)', x - 22 * s, y - 16 * s, 12 * s, 20 * s, 0.4);
}
function cup(c, x, y, s, col, dots) {
  poly(c, col, [[x - 26 * s, y - 18 * s], [x + 26 * s, y - 18 * s], [x + 19 * s, y + 16 * s], [x - 19 * s, y + 16 * s]]);
  c.strokeStyle = col; c.lineWidth = 6 * s; c.beginPath(); c.arc(x + 30 * s, y - 2 * s, 12 * s, -1.2, 1.2); c.stroke();
  ell(c, '#c98a4b', x, y - 18 * s, 26 * s, 6 * s);
  if (dots) { circ(c, CREAM, x - 10 * s, y, 5 * s); circ(c, CREAM, x + 8 * s, y + 4 * s, 5 * s); }
  else fill(c, CREAM, x - 23 * s, y - 4 * s, 46 * s, 7 * s);
  ell(c, CREAM, x, y + 22 * s, 34 * s, 7 * s);
}

export function drawTeaRoom(c, v, t) {
  const F = v === 'forged';
  fill(c, '#fbeed3', 0, 0, PW, PH);
  // wallpaper: diamond lattice with a flower in each cell
  c.strokeStyle = 'rgba(23,128,122,.35)'; c.lineWidth = 3;
  for (let x = -PH; x < PW; x += 56) { line(c, 'rgba(23,128,122,.35)', 3, x, 0, x + 300, 300); line(c, 'rgba(23,128,122,.35)', 3, x + 300, 0, x, 300); }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    const x = 56 + i * 112, y = 52 + j * 104;
    const forgedMedallion = F && i === 1 && j === 0;
    flower(c, x, y, 13, forgedMedallion ? COBALT : PINK, OCHRE); // DIFF wallpaper medallion
  }
  fill(c, TEAL, 0, 300, PW, 14);                       // dado rail
  fill(c, '#e8d3ac', 0, 314, PW, PH - 314);
  for (let i = 0; i < 8; i++) line(c, 'rgba(122,74,43,.3)', 3, i * 80, 314, i * 80 - 24, PH);

  // hanging plants (one pot vanishes)
  const sway = Math.sin(t * 0.8) * 0.03;
  [[86, 96], [474, 88], [280, 66]].forEach(([x, y], i) => {
    if (F && i === 1) { line(c, BROWN, 3, x, 0, x, y - 30); circ(c, GOLD, x, y - 26, 6); return; } // DIFF hanging plant missing
    line(c, BROWN, 3, x - 24, 0, x, y - 8); line(c, BROWN, 3, x + 24, 0, x, y - 8); line(c, BROWN, 3, x, 0, x, y - 8);
    pot(c, x, y, 0.85, i === 2 ? COBALT : '#c45a32');
    plant(c, x, y - 6, 0.8, sway);
    for (let k = 0; k < 4; k++) { const tx = x - 30 + k * 20; line(c, LEAF, 3, tx, y + 26, tx + Math.sin(t + k) * 3, y + 62 + (k % 2) * 16); leaf(c, tx, y + 58 + (k % 2) * 16, 20, 1.2, LEAF2); }
  });

  // menu board + clock
  sign(c, 150, 196, 128, 84, F ? 'TEA · 8' : 'TEA · 5', '#17453f', CREAM, 34); // DIFF menu price
  text(c, 'rose · mint · honey', 150, 252, 16, INK);
  clockFace(c, 420, 196, 42, F ? 3 : 10, 5); // DIFF clock time

  // shelf with jars
  fill(c, BROWN, 300, 268, 150, 10, 3);
  [[322, VERM], [358, OCHRE], [394, TEAL], [428, PINK]].forEach(([x, col]) => {
    fill(c, 'rgba(255,255,255,.75)', x - 14, 228, 28, 40, 7); circ(c, col, x, 250, 10); fill(c, GOLD, x - 15, 220, 30, 10, 4);
  });

  // table
  ell(c, CREAM, 280, 388, 238, 44);
  ell(c, '#f3dfba', 280, 382, 238, 44);
  c.strokeStyle = PINK; c.lineWidth = 4; c.beginPath(); c.ellipse(280, 382, 214, 37, 0, 0, 7); c.stroke();
  line(c, BROWN, 12, 280, 420, 280, 452); ell(c, BROWN, 280, 450, 60, 8);

  // chairs with cushions (one cushion repainted)
  for (const [x, flip] of [[52, 1], [508, -1]]) {
    fill(c, BROWN, x - 30, 318, 60, 66, 10);
    fill(c, x < 280 && F ? COBALT : VERM, x - 24, 356, 48, 34, 9); // DIFF cushion colour (left)
    line(c, BROWN, 8, x - 22, 390, x - 22, 446); line(c, BROWN, 8, x + 22, 390, x + 22, 446);
    circ(c, GOLD, x, 332, 7);
  }

  // cake stand with cherries (count changes)
  line(c, GOLD, 7, 150, 382, 150, 336); ell(c, GOLD, 150, 386, 42, 9);
  ell(c, CREAM, 150, 334, 66, 15);
  fill(c, '#f7c8d8', 96, 292, 108, 42, 10);
  fill(c, '#fff', 96, 292, 108, 16, 8);
  for (let i = 0; i < 6; i++) ell(c, '#fff', 108 + i * 18, 310, 10, 8);
  const cherries = F ? 3 : 5;
  for (let i = 0; i < cherries; i++) { const x = 112 + i * 20; circ(c, VERM, x, 288, 9); line(c, LEAF, 3, x, 280, x + 6, 268); } // DIFF cherry count

  // hero teapot (repainted) + small pot
  teapot(c, 292, 330, 1.05, F ? TEAL : VERM); // DIFF teapot colour
  teapot(c, 452, 356, 0.62, COBALT);

  // cups: one pattern forged from stripe to spots
  cup(c, 196, 392, 0.95, OCHRE, F); // DIFF cup pattern
  cup(c, 372, 398, 0.95, TEAL, false);
  // sugar cubes (one extra in the forgery)
  fill(c, '#fff', 322, 408, 18, 18, 4); fill(c, '#fff', 342, 408, 18, 18, 4); fill(c, '#fff', 332, 390, 18, 18, 4);
  if (F) fill(c, '#fff', 362, 408, 18, 18, 4); // DIFF sugar added
  c.strokeStyle = 'rgba(23,58,58,.25)'; c.lineWidth = 2; c.strokeRect(322, 408, 18, 18); c.strokeRect(342, 408, 18, 18);
  // vase of roses
  poly(c, COBALT, [[492, 410], [500, 362], [524, 362], [532, 410]]);
  line(c, LEAF, 4, 512, 362, 496, 326); line(c, LEAF, 4, 512, 362, 512, 318); line(c, LEAF, 4, 512, 362, 530, 328);
  flower(c, 494, 320, 14, VERM); flower(c, 512, 310, 15, PINK); flower(c, 532, 322, 13, OCHRE);
}
