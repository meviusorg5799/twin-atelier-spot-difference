# The Twin Atelier — Spot the Forgery

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/meviusorg5799/twin-atelier-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/meviusorg5799/twin-atelier-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

You are the restorer-inspector of a sunlit art atelier. Each case hangs two twin
paintings in gilt frames — the **ORIGINAL** and a **SUSPECT COPY** — and somewhere in
the copy a forger has been at work. Stamp every forged detail with a vermilion wax
seal before the gallery bell runs out.

Built for the make.fun bounty **best-spot-the-difference-game-20261215-0400**.

## The six cases

1. **Sunlit Greenhouse** — 7 forgeries, gentle: a cobalt cat collar, a missing bunting flag…
2. **Noon Fish Market** — 8: repainted awnings, a vanished gull, a price sign that jumped.
3. **Alpine Observatory** — 9: a mirrored moon, an erased star, a planet missing from the orrery.
4. **Botanical Tea Room** — 9: spotted cups, stolen cherries, wallpaper gone cobalt.
5. **The Clockmaker's Bench** — 10 small lies in brass: a turned gear, a cuckoo that shouldn't be.
6. **Grand Gallery Finale** — 12: the first four cases hang as mini-paintings, each forged again.

Difference kinds, named in the found-log as they fall: colour swapped, object missing,
object added, moved, pattern changed, count changed, number changed, rotated, mirrored.

## How to play

- **Click** a differing detail on either painting to seal it. Wrong clicks blot ink and cost seconds.
- **Arrows / WASD** move the inspection ring (Tab swaps panel), **Enter/Space** stamps.
- **H** — brass-compass hint: pulses the quadrant holding a forgery (−150, −10s, limited).
- **Z** — zoom lens, magnifying both twins in sync. **1–6** choose a case.
- **L** ledger · **D** difficulty (in the ledger) · **P** pause · **R** restart · **M** mute · **?** help.
- Three difficulty sets (Apprentice / Journeyman / Master Restorer), streak scoring with a
  rising chime, time and no-hint bonuses, star ratings, a campaign ledger with best times,
  and a seeded daily case order.

Every scene is drawn procedurally on canvas; every sound is synthesised with WebAudio.
Idle animation is identical in both panels, so it can never fake a difference.

## Run it

Static files, no build step, no network: serve `game/` with any static server and open
`game/index.html` in desktop Chrome.

```
node main.ts            # hands the entry in: copies game/ + screenshots/ to /output
MAKEFUN_OUTPUT_DIR=out node main.ts   # local stand-in for /output
```

Deterministic screenshot staging: `game/index.html?demo=cover|market|ledger|finale|complete`.

## Layout

- `game/src/cases.js` — the six cases and every forgery's hiding place
- `game/src/scenes-*.js` — one painter per case (greenhouse, market, observatory, tea room, clockmaker, gallery)
- `game/src/painters.js` — shared brushwork and props
- `game/src/render-panels.js` — gilt frames, counter, bell timer, found-log
- `game/src/markers.js`, `hint-compass.js`, `zoom-lens.js`, `ledger.js`, `differences.js`, `input.js`, `audio.js`, `state.js`, `main.js`

MIT licensed; see `LICENSE`.
