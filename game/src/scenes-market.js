// scenes-market.js — Case 2: Noon Fish Market (8 forgeries).
import { PW, PH, INK, TEAL, CREAM, VERM, OCHRE, COBALT, GOLD, LEAF, BROWN, PINK,
  fill, circ, ell, line, poly, text, sky, sun, cloud, bird, fish, sign, stripes, rng } from './painters.js';

function crate(c, x, y, w, h) {
  fill(c, '#b07a45', x, y, w, h, 4);
  c.strokeStyle = '#7a4a2b'; c.lineWidth = 3;
  for (let i = 1; i < 3; i++) line(c, '#7a4a2b', 3, x + 4, y + i * h / 3, x + w - 4, y + i * h / 3);
  c.strokeRect(x + 3, y + 3, w - 6, h - 6);
}
function stall(c, x, awningCols) {
  line(c, BROWN, 9, x + 12, 150, x + 12, 372); line(c, BROWN, 9, x + 196, 150, x + 196, 372);
  // awning with scalloped edge
  c.save(); c.beginPath(); c.moveTo(x - 8, 158); c.lineTo(x + 26, 92); c.lineTo(x + 182, 92); c.lineTo(x + 216, 158); c.closePath(); c.clip();
  stripes(c, x - 8, 88, 224, 76, awningCols, 8); c.restore();
  for (let i = 0; i < 8; i++) ell(c, awningCols[i % awningCols.length], x + 6 + i * 28, 160, 15, 10);
  fill(c, '#8a5a34', x, 322, 208, 16, 4); // counter
}

export function drawMarket(c, v, t) {
  const F = v === 'forged';
  sky(c, '#aee3f2', '#fff3cf');
  sun(c, 512, 54, 26);
  cloud(c, 120, 46, 0.7); cloud(c, 330, 34, 0.55);
  // sea + boats
  fill(c, '#3d9db8', 0, 176, PW, 74);
  const r = rng(7);
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3;
  for (let i = 0; i < 22; i++) { const x = r() * PW, y = 186 + r() * 54; c.beginPath(); c.arc(x, y, 12, 0.15, Math.PI - 0.15); c.stroke(); }
  // boat whose sail is repainted in the forgery
  poly(c, BROWN, [[252, 222], [322, 222], [306, 242], [266, 242]]);
  line(c, BROWN, 5, 287, 222, 287, 146);
  poly(c, F ? COBALT : VERM, [[291, 150], [291, 218], [330, 218]]); // DIFF sail colour
  poly(c, CREAM, [[283, 156], [283, 218], [252, 218]]);
  circ(c, GOLD, 287, 142, 6);
  // small boat right
  poly(c, TEAL, [[452, 232], [512, 232], [498, 248], [464, 248]]);
  line(c, BROWN, 4, 482, 232, 482, 182);
  poly(c, OCHRE, [[486, 186], [486, 228], [512, 228]]);

  // gulls (one vanishes in the forgery)
  const bob = Math.sin(t * 2.1) * 3;
  bird(c, 66, 96 + bob, 0.85); bird(c, 168, 66 - bob, 0.7);
  if (!F) bird(c, 452, 104 + bob, 0.9); // DIFF gull missing

  // quay
  fill(c, '#e6cf9f', 0, 250, PW, PH - 250);
  c.strokeStyle = 'rgba(122,74,43,.35)'; c.lineWidth = 3;
  for (let i = 0; i < 8; i++) line(c, 'rgba(122,74,43,.35)', 3, i * 80, 250, i * 80 - 40, PH);
  line(c, 'rgba(122,74,43,.35)', 3, 0, 372, PW, 372);

  // two stalls; left awning pattern is forged
  stall(c, 18, F ? [VERM, CREAM] : [TEAL, CREAM]); // DIFF awning pattern
  stall(c, 334, [OCHRE, CREAM]);

  // vendor behind left counter (hat repainted)
  circ(c, '#f2c49b', 122, 238, 27);
  ell(c, F ? PINK : OCHRE, 122, 214, 44, 13); // DIFF hat colour
  fill(c, F ? PINK : OCHRE, 96, 190, 52, 26, 10);
  circ(c, INK, 112, 238, 3.4); circ(c, INK, 132, 238, 3.4);
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(122, 248, 10, 0.2, Math.PI - 0.2); c.stroke();
  poly(c, TEAL, [[84, 322], [92, 266], [152, 266], [160, 322]]);
  fill(c, CREAM, 104, 272, 36, 50, 5); // apron
  line(c, '#f2c49b', 13, 92, 282, 58, 312); line(c, '#f2c49b', 13, 152, 282, 188, 306);

  // fish on ice, left counter
  fill(c, '#dff2f7', 30, 296, 184, 28, 8);
  fish(c, 72, 308, 0.85, '#7fb6d9'); fish(c, 140, 304, 0.8, '#e88b3a', -1); fish(c, 196, 310, 0.75, '#9fd0a8');

  // price sign on right stall
  line(c, BROWN, 5, 438, 176, 438, 214);
  sign(c, 438, 152, 104, 52, F ? '21' : '12', CREAM, VERM, 38); // DIFF price number
  text(c, 'per kilo', 438, 196, 16, INK);

  // hanging fish string, right stall
  line(c, BROWN, 3, 352, 176, 524, 176);
  fish(c, 386, 206, 0.62, '#7fb6d9'); fish(c, 452, 210, 0.62, '#e8b13a', -1); fish(c, 514, 204, 0.58, '#d97b8f');

  // scales centre (brass weight missing in forgery)
  line(c, INK, 7, 286, 252, 286, 356);
  fill(c, INK, 258, 356, 56, 12, 4);
  line(c, INK, 6, 226, 258, 346, 258);
  circ(c, GOLD, 286, 252, 10);
  line(c, INK, 3, 232, 258, 214, 296); line(c, INK, 3, 232, 258, 250, 296);
  ell(c, GOLD, 232, 300, 30, 10);
  fish(c, 232, 288, 0.55, '#7fb6d9');
  line(c, INK, 3, 340, 258, 322, 296); line(c, INK, 3, 340, 258, 358, 296);
  ell(c, GOLD, 340, 300, 30, 10);
  if (!F) { fill(c, '#8a6d1f', 328, 268, 24, 26, 5); circ(c, '#8a6d1f', 340, 264, 8); } // DIFF weight missing

  // front crate of fish (count changes)
  crate(c, 52, 376, 176, 62);
  fish(c, 96, 372, 0.9, '#7fb6d9'); fish(c, 158, 366, 0.9, '#e88b3a', -1);
  if (!F) fish(c, 208, 374, 0.8, '#9fd0a8'); // DIFF fish count
  crate(c, 248, 388, 120, 50);
  circ(c, VERM, 278, 384, 16); circ(c, OCHRE, 312, 380, 16); circ(c, VERM, 344, 386, 15); // crabs/tomatoes
  line(c, INK, 3, 266, 372, 252, 360); line(c, INK, 3, 290, 372, 302, 358);

  // right foreground: rope coil in original, barrel added by forger
  if (F) { // DIFF barrel added
    fill(c, '#9a6536', 472, 352, 66, 88, 12);
    c.strokeStyle = '#5f3c1c'; c.lineWidth = 6;
    line(c, '#5f3c1c', 6, 472, 376, 538, 376); line(c, '#5f3c1c', 6, 472, 416, 538, 416);
    ell(c, '#c08b52', 505, 354, 33, 11);
  } else {
    c.strokeStyle = '#c9a35f'; c.lineWidth = 11;
    c.beginPath(); c.ellipse(505, 420, 44, 20, 0, 0, 7); c.stroke();
    c.beginPath(); c.ellipse(505, 412, 32, 14, 0, 0, 7); c.stroke();
    circ(c, GOLD, 548, 404, 7);
  }
  text(c, 'FRESH TODAY', 438, 428, 20, TEAL);
}
