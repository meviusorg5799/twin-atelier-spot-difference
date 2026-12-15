// scenes-gallery.js — Case 6: Grand Gallery Finale (12 forgeries, densest).
// The four earlier cases hang here as mini-paintings; the forger has touched each one.
import { PW, PH, INK, TEAL, CREAM, VERM, OCHRE, COBALT, GOLD, LEAF, BROWN, PINK,
  fill, circ, ell, line, poly, text, sun, cloud, pot, plant, flower, cat, stripes } from './painters.js';

function frame(c, x, y, w, h) {
  fill(c, GOLD, x - 8, y - 8, w + 16, h + 16, 6);
  fill(c, '#8a6414', x - 3, y - 3, w + 6, h + 6, 4);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
}
function unframe(c) { c.restore(); }
function statue(c, x, orbCol) {
  fill(c, '#cfd6dd', x - 30, 356, 60, 58, 6);            // plinth
  fill(c, '#aeb8c2', x - 36, 348, 72, 12, 4);
  ell(c, '#e8edf1', x, 292, 26, 58);                     // robe
  poly(c, '#dfe6ec', [[x - 26, 348], [x, 238], [x + 26, 348]]);
  circ(c, '#eef2f5', x, 222, 19);                        // head
  ell(c, '#cfd6dd', x, 206, 20, 9);                      // hair bun band
  line(c, '#e8edf1', 13, x + 18, 262, x + 46, 224);      // raised arm
  circ(c, orbCol, x + 50, 214, 15);                      // orb
  circ(c, 'rgba(255,255,255,.7)', x + 45, 208, 5);
  line(c, '#e8edf1', 13, x - 18, 262, x - 38, 302);
}
function visitor(c, x, y, s, coat, hat) {
  circ(c, '#f2c49b', x, y - 52 * s, 17 * s);
  ell(c, hat, x, y - 66 * s, 27 * s, 8 * s); fill(c, hat, x - 16 * s, y - 84 * s, 32 * s, 20 * s, 7 * s);
  poly(c, coat, [[x - 24 * s, y + 44 * s], [x - 15 * s, y - 34 * s], [x + 15 * s, y - 34 * s], [x + 24 * s, y + 44 * s]]);
  line(c, INK, 9 * s, x - 10 * s, y + 44 * s, x - 12 * s, y + 78 * s);
  line(c, INK, 9 * s, x + 10 * s, y + 44 * s, x + 13 * s, y + 78 * s);
}

export function drawGallery(c, v, t) {
  const F = v === 'forged';
  fill(c, '#fbf0d8', 0, 0, PW, PH);
  // skylight (a cloud drifts in only in the forgery)
  poly(c, '#aee3f2', [[150, 0], [410, 0], [452, 62], [108, 62]]);
  c.strokeStyle = GOLD; c.lineWidth = 6;
  line(c, GOLD, 6, 216, 0, 196, 62); line(c, GOLD, 6, 280, 0, 280, 62); line(c, GOLD, 6, 344, 0, 364, 62);
  line(c, GOLD, 6, 108, 62, 452, 62);
  sun(c, 238, 30, 17);
  if (F) cloud(c, 356, 34, 0.55); // DIFF skylight cloud added
  poly(c, 'rgba(255,240,190,.4)', [[150, 62], [410, 62], [470, 330], [90, 330]]);
  // floor
  fill(c, '#e6cf9f', 0, 356, PW, PH - 356);
  for (let i = 0; i < 8; i++) line(c, 'rgba(122,74,43,.3)', 3, i * 80, 356, i * 80 - 36, PH);
  // central rug diamond (repainted)
  poly(c, VERM, [[280, 392], [392, 424], [280, 452], [168, 424]]);
  poly(c, F ? COBALT : OCHRE, [[280, 404], [352, 424], [280, 444], [208, 424]]); // DIFF rug diamond

  // mini-painting 1: greenhouse (its sun is painted out)
  frame(c, 36, 96, 104, 128);
  fill(c, '#bfe8ef', 36, 96, 104, 128);
  if (!F) sun(c, 62, 122, 14); // DIFF mini sun missing
  pot(c, 88, 186, 0.8); plant(c, 88, 182, 0.75);
  cat(c, 104, 150, 0.42);
  unframe(c);
  // mini-painting 2: fish market (awning recoloured)
  frame(c, 166, 96, 104, 128);
  fill(c, '#aee3f2', 166, 96, 104, 70); fill(c, '#3d9db8', 166, 160, 104, 64);
  stripes(c, 176, 112, 84, 26, F ? [VERM, CREAM] : [TEAL, CREAM], 6); // DIFF mini awning
  poly(c, BROWN, [[196, 196], [244, 196], [234, 210], [206, 210]]);
  poly(c, VERM, [[222, 150], [222, 194], [248, 194]]);
  unframe(c);
  // mini-painting 3: observatory (telescope recoloured)
  frame(c, 296, 96, 104, 128);
  fill(c, '#173a5e', 296, 96, 104, 128);
  circ(c, '#ffe9a8', 322, 122, 5); circ(c, '#ffe9a8', 356, 112, 4); circ(c, '#ffe9a8', 376, 140, 5); circ(c, '#fff3b0', 372, 118, 11);
  c.save(); c.translate(348, 182); c.rotate(-0.6);
  fill(c, F ? COBALT : GOLD, -44, -10, 88, 20, 9); // DIFF mini telescope
  fill(c, INK, 38, -13, 12, 26, 4); c.restore();
  line(c, BROWN, 6, 348, 190, 324, 222); line(c, BROWN, 6, 348, 190, 372, 222);
  unframe(c);
  // mini-painting 4: tea room (teapot recoloured)
  frame(c, 426, 96, 104, 128);
  fill(c, '#fbeed3', 426, 96, 104, 128);
  flower(c, 452, 122, 11, PINK); flower(c, 504, 122, 11, PINK);
  ell(c, F ? TEAL : VERM, 478, 178, 34, 27); // DIFF mini teapot
  poly(c, F ? TEAL : VERM, [[448, 172], [424, 152], [432, 186]]);
  circ(c, GOLD, 478, 146, 7);
  ell(c, CREAM, 478, 212, 46, 9);
  unframe(c);
  // plaques under minis
  for (const x of [88, 218, 348, 478]) fill(c, GOLD, x - 26, 236, 52, 11, 3);
  // hall plaque (numeral forged)
  fill(c, '#17453f', 228, 258, 104, 34, 6);
  text(c, F ? 'HALL IV' : 'HALL VI', 280, 276, 24, CREAM); // DIFF hall numeral

  // statues (left orb repainted)
  statue(c, 62, F ? VERM : COBALT); // DIFF statue orb
  statue(c, 498, OCHRE);

  // bench with cushion (repainted)
  fill(c, BROWN, 196, 372, 168, 14, 5);
  fill(c, F ? PINK : TEAL, 206, 354, 148, 20, 9); // DIFF bench cushion
  line(c, BROWN, 9, 214, 386, 214, 420); line(c, BROWN, 9, 346, 386, 346, 420);

  // rope barrier (one rope recoloured)
  for (const x of [118, 280, 442]) { line(c, GOLD, 8, x, 330, x, 402); circ(c, GOLD, x, 324, 10); ell(c, GOLD, x, 406, 22, 7); }
  c.strokeStyle = VERM; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(118, 336); c.quadraticCurveTo(199, 376, 280, 336); c.stroke();
  c.strokeStyle = F ? COBALT : VERM; // DIFF rope colour
  c.beginPath(); c.moveTo(280, 336); c.quadraticCurveTo(361, 376, 442, 336); c.stroke();

  // potted palms flanking (right pot repainted)
  pot(c, 150, 404, 0.95); plant(c, 150, 400, 0.95, Math.sin(t) * 0.02);
  pot(c, 410, 404, 0.95, F ? COBALT : '#c45a32'); plant(c, 410, 400, 0.95, -Math.sin(t) * 0.02); // DIFF palm pot

  // visitors admiring (one hat repainted)
  visitor(c, 222, 362, 0.62, TEAL, F ? PINK : OCHRE); // DIFF visitor hat
  visitor(c, 338, 366, 0.58, COBALT, VERM);
  text(c, 'THE TWIN COLLECTION', 280, 84, 19, 'rgba(122,74,43,.9)');
}
