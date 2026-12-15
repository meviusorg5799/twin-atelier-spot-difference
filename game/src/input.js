// input.js — mouse and keyboard: click either panel, arrows/WASD + Enter to stamp,
// H hint, Z zoom, 1–6 cases, L ledger, D difficulty, P pause, R restart, M mute.
import { S, PANELS, startCase } from './state.js';
import { CASES, DIFFICULTIES } from './cases.js';
import { attemptMark, nextCase } from './differences.js';
import { useHint } from './hint-compass.js';
import { BUTTONS } from './render-panels.js';
import { setMuted, sfx } from './audio.js';

export function panelAt(mx, my) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (mx >= p.px && mx < p.px + p.pw && my >= p.py && my < p.py + p.ph)
      return { panel: i, x: mx - p.px, y: my - p.py };
  }
  return null;
}
export function bindInput(canvas) {
  const toGame = e => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height };
  };
  canvas.addEventListener('mousemove', e => {
    const m = toGame(e), hit = panelAt(m.x, m.y);
    S.mouse = { x: m.x, y: m.y, panel: hit ? hit.panel : -1 };
    if (hit) S.cursor = { panel: hit.panel, x: hit.x, y: hit.y };
  });
  canvas.addEventListener('mousedown', e => {
    const m = toGame(e), now = performance.now();
    if (S.screen === 'complete') { nextCase(); return; }
    if (S.screen === 'verdict') { S.screen = 'ledger'; return; }
    if (S.screen === 'ledger') {
      // difficulty pills
      DIFFICULTIES.forEach((_, i) => {
        const x = 330 + i * 230;
        if (m.x > x - 104 && m.x < x + 104 && m.y > 186 && m.y < 244) { S.difficulty = i; sfx.click(); }
      });
      CASES.forEach((_, i) => {
        const x = 118 + (i % 3) * 368, y = 268 + Math.floor(i / 3) * 168;
        if (m.x > x && m.x < x + 336 && m.y > y && m.y < y + 146) { startCase(i, true); sfx.click(); }
      });
      return;
    }
    if (S.screen !== 'hunt') return;
    for (const b of BUTTONS) {
      if (m.x > b.x && m.x < b.x + b.w && m.y > b.y && m.y < b.y + b.h) {
        if (b.id === 'hint') useHint(now);
        if (b.id === 'zoom') { S.zoom = !S.zoom; sfx.click(); }
        if (b.id === 'ledger') { S.screen = 'ledger'; sfx.click(); }
        return;
      }
    }
    const hit = panelAt(m.x, m.y);
    if (hit) { S.cursor = { panel: hit.panel, x: hit.x, y: hit.y }; attemptMark(hit.panel, hit.x, hit.y, now); }
  });
  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase(), now = performance.now();
    const step = e.shiftKey ? 42 : 18;
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    if (k === 'arrowleft' || k === 'a') S.cursor.x = Math.max(8, S.cursor.x - step);
    else if (k === 'arrowright' || (k === 'd' && S.screen === 'hunt')) S.cursor.x = Math.min(552, S.cursor.x + step);
    else if (k === 'arrowup' || k === 'w') S.cursor.y = Math.max(8, S.cursor.y - step);
    else if (k === 'arrowdown' || k === 's') S.cursor.y = Math.min(444, S.cursor.y + step);
    else if (k === 'tab') { e.preventDefault(); S.cursor.panel = 1 - S.cursor.panel; }
    else if (k === 'enter' || k === ' ') {
      if (S.screen === 'complete') nextCase();
      else if (S.screen === 'verdict') S.screen = 'ledger';
      else attemptMark(S.cursor.panel, S.cursor.x, S.cursor.y, now);
    }
    else if (k === 'h') useHint(now);
    else if (k === 'z') { S.zoom = !S.zoom; sfx.click(); }
    else if (k === 'l') S.screen = S.screen === 'ledger' ? 'hunt' : 'ledger';
    else if (k === 'd' && S.screen === 'ledger') { S.difficulty = (S.difficulty + 1) % DIFFICULTIES.length; startCase(S.caseIndex, true); }
    else if (k === 'p') { if (S.screen === 'hunt') S.paused = !S.paused; }
    else if (k === 'r') startCase(S.caseIndex, true);
    else if (k === 'm') { S.muted = !S.muted; setMuted(S.muted); }
    else if (k === '?' || k === '/') S.screen = S.screen === 'howto' ? 'hunt' : 'howto';
    else if (k === 'escape') { if (S.screen !== 'hunt') S.screen = 'hunt'; else S.paused = false; }
    else if (k >= '1' && k <= '6') startCase(Number(k) - 1, true);
  });
}
