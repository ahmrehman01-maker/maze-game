# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Browser-based maze game. Single-page, no build step, no dependencies. Open `index.html` directly in a browser to run.

## Running the game

```bash
open index.html          # macOS
# or serve locally to avoid ES module CORS restrictions in some browsers:
python3 -m http.server 8080
```

No build, lint, or test commands — the stack is vanilla HTML/CSS/JS with ES6 modules.

## Intended file structure

```
index.html   — entry point; mounts container, links styles.css, loads game.js as a module
styles.css   — visual styling (walls, paths, player, exit, win screen)
levels.js    — exports one 2D array per level
game.js      — all game logic: state, input handling, rendering, level progression
```

## Data model

Levels are 2D arrays exported from `levels.js`. Cell values:

| Value | Meaning       |
|-------|---------------|
| 0     | Path          |
| 1     | Wall          |
| 2     | Player start  |
| 3     | Exit          |

Player state object: `{ x: <col>, y: <row>, levelIndex: <number> }`

## Architecture notes

- Rendering is done via a CSS grid of `<div>` cells (no canvas). Each cell is ~32 px.
- `game.js` reads the current level array, builds the grid DOM on load/level-change, places the player element, and re-renders on each move.
- Input is handled via `keydown` listener for Arrow keys and WASD. One keypress = one cell of movement; no held-key auto-repeat.
- Level progression: stepping onto cell value `3` increments `levelIndex` and re-renders. After the last level, show a win screen with a "Play Again" button that resets to level 1.
- Wall collision: before moving, check that the target cell is not value `1`. If it is, ignore the keypress.

## Spec reference

Full requirements, acceptance criteria, visual style guide, and stretch goals are in `maze-game.md`.
