// scenes-greenhouse.js — Case 1: Sunlit Greenhouse (7 forgeries, gentle).
// variant 'orig' paints the true painting; 'forged' paints the suspect copy.
import { PW, PH, INK, TEAL, CREAM, VERM, OCHRE, COBALT, GOLD, LEAF, LEAF2, BROWN, PINK,
  fill, circ, ell, line, poly, text, sky, sun, cloud, pot, leaf, plant, flower, cat, bunting, sign, rng } from './painters.js';

export function drawGreenhouse(c, v, t) {
  const F = v === 'forged';
  sky(c, '#bfe8ef', '#fdf3cf');
  sun(c, 78, 72, 30);
  cloud(c, 300, 58, 0.8); cloud(c, 492, 96, 0.65);
  // glasshouse panes
  c.strokeStyle = 'rgba(15,94,92,.55)'; c.lineWidth = 6;
  for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 140, 0); c.lineTo(i * 140 - 40, 330); c.stroke(); }
  for (let i = 0; i <= 3; i++) { c.beginPath(); c.moveTo(0, i * 108); c.lineTo(PW, i * 108 - 26); c.stroke(); }
  poly(c, 'rgba(255,255,255,.20)', [[150, 0], [250, 0], [130, 330], [40, 330]]);
  // distant hedge
  fill(c, '#8fce8a', 0, 288, PW, 60);
  const r = rng(41);
  for (let i = 0; i < 46; i++) circ(c, i % 2 ? '#79bd74' : '#a5dd9d', r() * PW, 292 + r() * 48, 13 + r() * 12);
  // floor tiles
  fill(c, '#e8c99a', 0, 348, PW, PH - 348);
  c.strokeStyle = 'rgba(122,74,43,.4)'; c.lineWidth = 3;
  for (let i = 0; i <= 7; i++) { c.beginPath(); c.moveTo(i * 84 - 30, 348); c.lineTo(i * 84 - 66, PH); c.stroke(); }
  line(c, 'rgba(122,74,43,.4)', 3, 0, 398, PW, 398);

  bunting(c, 16, 26, 544, 10, 44, [VERM, OCHRE, TEAL, COBALT, PINK], F ? 4 : -1); // DIFF flag missing

  // chalk sign with the day's number
  line(c, BROWN, 6, 498, 128, 498, 210);
  sign(c, 498, 104, 92, 58, F ? 'No. 9' : 'No. 7', '#17453f', CREAM, 30); // DIFF number

  // sunflower trio (forgery loses one bloom)
  for (const [x, h] of [[52, 150], [96, 188], [140, 138]]) {
    line(c, LEAF, 7, x, 348, x + 4, 348 - h);
    leaf(c, x, 348 - h * 0.45, 44, -0.5); leaf(c, x, 348 - h * 0.62, 40, Math.PI + 0.5);
  }
  flower(c, 56, 196, 21, OCHRE, BROWN); flower(c, 100, 156, 25, OCHRE, BROWN);
  if (!F) flower(c, 144, 206, 19, OCHRE, BROWN); // DIFF count

  // monstera in a big pot, centre-left (forgery drops its tallest leaf)
  pot(c, 238, 372, 1.35);
  const sway = Math.sin(t * 0.9) * 0.02;
  for (let i = 0; i < 6; i++) {
    if (F && i === 2) continue; // DIFF leaf missing
    const a = -2.7 + i * 0.46 + sway;
    leaf(c, 238, 366, 96 + (i % 3) * 22, a, i % 2 ? '#1f6b3d' : LEAF);
  }
  circ(c, '#1f6b3d', 238, 362, 12);

  // shelf of small pots, right of centre
  fill(c, BROWN, 318, 238, 150, 12, 3);
  line(c, BROWN, 5, 330, 250, 330, 276); line(c, BROWN, 5, 456, 250, 456, 276);
  pot(c, 348, 202, 0.72); plant(c, 348, 198, 0.62, sway);
  pot(c, 398, 202, 0.72, COBALT); flower(c, 398, 168, 15, PINK); line(c, LEAF, 5, 398, 200, 398, 182);
  pot(c, 444, 202, 0.72, OCHRE); plant(c, 444, 198, 0.55, -sway);

  // watering can (forgery repaints it vermilion)
  const can = F ? VERM : TEAL;
  ell(c, can, 116, 404, 44, 34);
  poly(c, can, [[80, 392], [34, 356], [46, 344], [88, 376]]);       // spout
  ell(c, can, 40, 350, 15, 10, -0.7);                                // rose head
  c.strokeStyle = can; c.lineWidth = 10; c.beginPath(); c.arc(158, 398, 24, -1.3, 1.3); c.stroke();
  fill(c, 'rgba(255,255,255,.35)', 92, 382, 14, 40, 7);
  circ(c, GOLD, 116, 404, 9);
  for (let i = 0; i < 5; i++) circ(c, '#7fc4e8', 22 + i * 7, 372 + i * 9, 3.4); // drips

  // seedling tray
  fill(c, BROWN, 300, 408, 128, 30, 5);
  for (let i = 0; i < 4; i++) { const x = 322 + i * 30; line(c, LEAF, 4, x, 408, x, 384); leaf(c, x, 386, 24, -0.9); leaf(c, x, 386, 24, Math.PI + 0.9, LEAF2); }

  // cat on the sill (collar forged cobalt)
  fill(c, '#d9b078', 392, 352, 168, 16, 4);
  cat(c, 462, 318, 1.05, '#e88b3a', F ? COBALT : VERM); // DIFF collar

  // butterfly only in the forgery
  if (F) { // DIFF added
    ell(c, COBALT, 196, 128, 20, 13, -0.6); ell(c, COBALT, 232, 128, 20, 13, 0.6);
    ell(c, PINK, 200, 146, 15, 10, 0.5); ell(c, PINK, 228, 146, 15, 10, -0.5);
    ell(c, INK, 214, 138, 5, 17);
  } else {
    // a watering hose coil keeps the corner honest in the original
    c.strokeStyle = '#2e7d46'; c.lineWidth = 8;
    c.beginPath(); c.arc(214, 138, 26, 0, 7); c.stroke();
    c.beginPath(); c.arc(214, 138, 15, 0, 7); c.stroke();
    circ(c, GOLD, 240, 156, 6);
  }
  text(c, 'EST. 1911', 52, 428, 17, 'rgba(122,74,43,.8)');
}
