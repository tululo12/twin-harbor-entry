# TWIN HARBOR — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tululo12/twin-harbor-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tululo12/twin-harbor-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A bright twin-panel harbor. Two almost-identical scenes sit side by side —
one original, one changed. Seven big differences hide in plain sight:
a sail that changed colour, a missing flag, a lighthouse lamp gone dark,
a fish that vanished, a roof repainted, birds that multiplied, a buoy
turned another colour.

## How to play

- Click or tap a difference on **either** panel. Found spots get a big
  green ring on both twins.
- A wrong click costs one of your **3 hearts** and shakes the frame.
- You have **90 seconds** per level. Find all **7 differences** to win.
- Press **H** for a hint (it pulses one unfound spot, score penalty),
  **R** to restart, **Enter** to start.
- Win a level and the harbor changes again: levels 2 and 3 hide a fresh
  set of seven differences, and your score carries over.

## Run

Open `game/index.html` in any browser. Screenshot presets are honest
states of the real game: `?shot=cover`, `?shot=play`, `?shot=victory`,
`?shot=defeat`.

## Build

`main.ts` (Node standard library only) copies `game/` and `screenshots/`
into the output directory and writes a deterministic `dossier.json`.

MIT licensed. No external assets, no network calls — every pixel is drawn
in code on a 1024×640 canvas.
