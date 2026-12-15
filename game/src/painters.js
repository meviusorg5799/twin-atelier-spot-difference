// painters.js — shared brushwork: palette, shapes and little props every scene reuses.
// Scenes draw in a local 560 x 452 painting space; the panel renderer scales nothing,
// so a difference that is fair here is fair on screen.
export const PW = 560, PH = 452;
export const INK = '#173a3a', TEAL = '#0f5e5c', TEAL2 = '#17807a', CREAM = '#fdf6e3',
  PAPER = '#f7ead0', VERM = '#d63c22', OCHRE = '#e9a13b', COBALT = '#2456c8',
  GOLD = '#c9971f', LEAF = '#2e7d46', LEAF2 = '#57a75a', BROWN = '#7a4a2b', PINK = '#ef8fb5';

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function fill(c, col, x, y, w, h, r = 0) { c.fillStyle = col; if (r) { rr(c, x, y, w, h, r); c.fill(); } else c.fillRect(x, y, w, h); }
export function circ(c, col, x, y, r) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
export function ell(c, col, x, y, rx, ry, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); }
export function line(c, col, w, x1, y1, x2, y2) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
export function ring(c, col, w, x, y, r) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
export function poly(c, col, pts) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fill(); }
export function text(c, s, x, y, size, col = INK, font = 'Georgia,serif', align = 'center', weight = 'bold') {
  c.fillStyle = col; c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
// Deterministic pseudo-random from a seed, so both panels share identical texture.
export function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export function sky(c, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}
export function sun(c, x, y, r = 34) {
  circ(c, '#ffe9a8', x, y, r + 16); circ(c, '#ffd34d', x, y, r);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, '#ffcf4d', 5, x + Math.cos(a) * (r + 8), y + Math.sin(a) * (r + 8), x + Math.cos(a) * (r + 24), y + Math.sin(a) * (r + 24)); }
}
export function cloud(c, x, y, s = 1, col = '#ffffff') {
  ell(c, col, x, y, 42 * s, 20 * s); ell(c, col, x - 30 * s, y + 6 * s, 30 * s, 15 * s); ell(c, col, x + 32 * s, y + 6 * s, 32 * s, 16 * s);
}
export function pot(c, x, y, s = 1, col = '#c45a32') {
  poly(c, col, [[x - 26 * s, y], [x + 26 * s, y], [x + 19 * s, y + 42 * s], [x - 19 * s, y + 42 * s]]);
  fill(c, '#a84a28', x - 30 * s, y - 10 * s, 60 * s, 13 * s, 4);
  line(c, '#8f3d20', 3, x - 20 * s, y + 16 * s, x + 20 * s, y + 16 * s);
}
export function leaf(c, x, y, len, ang, col = LEAF) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.fillStyle = col; c.beginPath(); c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0); c.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0); c.fill();
  line(c, 'rgba(255,255,255,.45)', 2, 4, 0, len - 6, 0); c.restore();
}
export function plant(c, x, y, s = 1, sway = 0) {
  for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.42 + sway; leaf(c, x, y, (52 + (i % 3) * 14) * s, a, i % 2 ? LEAF : LEAF2); }
}
export function flower(c, x, y, r, petal, centre = '#ffd34d') {
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ell(c, petal, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75, r * 0.5, a); }
  circ(c, centre, x, y, r * 0.55);
}
export function cat(c, x, y, s = 1, fur = '#e88b3a', collar = VERM) {
  ell(c, fur, x, y, 44 * s, 26 * s);                       // body
  circ(c, fur, x + 40 * s, y - 22 * s, 24 * s);             // head
  poly(c, fur, [[x + 24 * s, y - 40 * s], [x + 32 * s, y - 62 * s], [x + 42 * s, y - 42 * s]]);
  poly(c, fur, [[x + 44 * s, y - 44 * s], [x + 56 * s, y - 62 * s], [x + 60 * s, y - 38 * s]]);
  poly(c, PINK, [[x + 29 * s, y - 43 * s], [x + 33 * s, y - 55 * s], [x + 38 * s, y - 43 * s]]);
  // tail curling up
  c.strokeStyle = fur; c.lineWidth = 13 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 42 * s, y); c.quadraticCurveTo(x - 74 * s, y - 8 * s, x - 66 * s, y - 48 * s); c.stroke();
  line(c, '#c96a24', 5 * s, x - 18 * s, y - 22 * s, x - 14 * s, y + 4 * s);
  line(c, '#c96a24', 5 * s, x + 2 * s, y - 25 * s, x + 6 * s, y + 2 * s);
  // collar + bell
  c.strokeStyle = collar; c.lineWidth = 9 * s; c.beginPath(); c.arc(x + 40 * s, y - 20 * s, 22 * s, 0.5, 2.4); c.stroke();
  circ(c, GOLD, x + 30 * s, y + 2 * s, 7 * s);
  circ(c, INK, x + 48 * s, y - 26 * s, 3.4 * s); circ(c, INK, x + 60 * s, y - 24 * s, 3.4 * s);
  ell(c, PINK, x + 62 * s, y - 15 * s, 5 * s, 3.4 * s);
  line(c, '#fff', 1.6, x + 58 * s, y - 14 * s, x + 82 * s, y - 18 * s);
  line(c, '#fff', 1.6, x + 58 * s, y - 10 * s, x + 80 * s, y - 6 * s);
  ell(c, fur, x + 34 * s, y + 24 * s, 18 * s, 8 * s); ell(c, fur, x - 24 * s, y + 24 * s, 18 * s, 8 * s);
}
export function bird(c, x, y, s = 1, col = '#ffffff') {
  ell(c, col, x, y, 26 * s, 16 * s); circ(c, col, x + 24 * s, y - 12 * s, 12 * s);
  poly(c, OCHRE, [[x + 34 * s, y - 14 * s], [x + 52 * s, y - 9 * s], [x + 34 * s, y - 5 * s]]);
  circ(c, INK, x + 27 * s, y - 15 * s, 2.6 * s);
  ell(c, '#d9e6ee', x - 4 * s, y - 2 * s, 18 * s, 10 * s, -0.35);
  poly(c, col, [[x - 24 * s, y - 4 * s], [x - 44 * s, y - 14 * s], [x - 40 * s, y + 4 * s]]);
  line(c, OCHRE, 3 * s, x + 4 * s, y + 15 * s, x + 4 * s, y + 26 * s);
  line(c, OCHRE, 3 * s, x + 14 * s, y + 15 * s, x + 14 * s, y + 26 * s);
}
export function fish(c, x, y, s = 1, col = '#7fb6d9', flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ell(c, col, 0, 0, 34, 15);
  poly(c, col, [[-30, 0], [-52, -16], [-52, 16]]);
  ell(c, 'rgba(255,255,255,.55)', 4, 5, 24, 8);
  circ(c, INK, 20, -4, 3.4);
  c.strokeStyle = 'rgba(23,58,58,.5)'; c.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(6 - i * 12, 0, 11, -1, 1); c.stroke(); }
  c.restore();
}
export function sign(c, x, y, w, h, label, bg = CREAM, fg = INK, size = 26) {
  fill(c, bg, x - w / 2, y - h / 2, w, h, 6);
  c.strokeStyle = BROWN; c.lineWidth = 3; rr(c, x - w / 2, y - h / 2, w, h, 6); c.stroke();
  text(c, label, x, y + 1, size, fg);
}
export function mug(c, x, y, s = 1, col = VERM) {
  fill(c, col, x - 20 * s, y - 24 * s, 40 * s, 48 * s, 7 * s);
  c.strokeStyle = col; c.lineWidth = 7 * s; c.beginPath(); c.arc(x + 26 * s, y, 14 * s, -1.2, 1.2); c.stroke();
  fill(c, '#6b3a1e', x - 20 * s, y - 24 * s, 40 * s, 9 * s, 4 * s);
  circ(c, 'rgba(255,255,255,.85)', x, y + 4 * s, 8 * s);
}
export function gear(c, x, y, r, col = GOLD, teeth = 9, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col;
  for (let i = 0; i < teeth; i++) { c.save(); c.rotate(i * 2 * Math.PI / teeth); c.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.34); c.restore(); }
  c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(0, 0, r * 0.68, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.arc(0, 0, r * 0.6, 0, 7); c.fill();
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; circ(c, 'rgba(0,0,0,.28)', Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, r * 0.13); }
  circ(c, '#5c4310', 0, 0, r * 0.18); c.restore();
}
export function clockFace(c, x, y, r, hh, mm, face = CREAM) {
  circ(c, GOLD, x, y, r + 5); circ(c, face, x, y, r);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, INK, i % 3 ? 2 : 4, x + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)); }
  const ha = (hh % 12 + mm / 60) * Math.PI / 6 - Math.PI / 2, ma = mm * Math.PI / 30 - Math.PI / 2;
  line(c, INK, 6, x, y, x + Math.cos(ha) * r * 0.52, y + Math.sin(ha) * r * 0.52);
  line(c, VERM, 4, x, y, x + Math.cos(ma) * r * 0.8, y + Math.sin(ma) * r * 0.8);
  circ(c, INK, x, y, 5);
}
export function bunting(c, x1, y1, x2, y2, sag, cols, missing = -1, swapAt = -1) {
  const n = 9;
  c.strokeStyle = 'rgba(23,58,58,.65)'; c.lineWidth = 2.5; c.beginPath();
  for (let i = 0; i <= 24; i++) { const t = i / 24, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  for (let i = 0; i < n; i++) {
    if (i === missing) continue;
    const t = (i + 0.5) / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    const col = i === swapAt ? '#222222' : cols[i % cols.length];
    poly(c, col, [[x - 17, y], [x + 17, y], [x, y + 34]]);
  }
}
export function stripes(c, x, y, w, h, cols, n = 8) {
  for (let i = 0; i < n; i++) fill(c, cols[i % cols.length], x + i * w / n, y, w / n + 1, h);
}
