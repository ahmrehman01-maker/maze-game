# Maze Game

A browser-based maze game. The player navigates a 2D grid maze using the keyboard and wins when they reach the exit. Hand-designed levels, vanilla web stack, no frameworks.

## Goals

- Single-page game that runs by opening `index.html` in a browser.
- Three to five hand-designed levels of increasing difficulty.
- Move the player with arrow keys or WASD.
- Hitting a wall blocks movement; reaching the exit advances to the next level.
- After the final level, show a win screen with a "Play Again" button.

## Non-goals (out of scope for the MVP)

- Procedural maze generation
- Enemies, items, or combat
- Sound or music
- Saved progress / persistence
- Mobile touch controls

## Tech stack

- HTML5, CSS, vanilla JavaScript (ES6 modules are fine).
- No frameworks, no build step, no npm dependencies.
- Rendering via a CSS grid of `<div>` cells *or* a `<canvas>`. Either works; pick whichever the implementer finds simpler. CSS grid means almost no rendering code. Canvas is better if any stretch goal involves animation.

## File structure

```
/maze-game
  index.html        // entry point: container element, link CSS, load JS module
  styles.css        // styles for walls, paths, player, exit, win screen
  levels.js         // exported 2D arrays, one per level
  game.js           // state, input handling, rendering, level progression
```

## Data model

Levels are 2D arrays. Each cell is one of:

| Value | Meaning                |
|-------|------------------------|
| 0     | Path (walkable)        |
| 1     | Wall (blocks movement) |
| 2     | Player start position  |
| 3     | Exit                   |

Example level (10 x 10):

```js
export const level1 = [
  [1,1,1,1,1,1,1,1,1,1],
  [1,2,0,0,0,1,0,0,0,1],
  [1,1,1,1,0,1,0,1,0,1],
  [1,0,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,3,1],
];
```

Player state:

```js
{ x: <col>, y: <row>, levelIndex: <number> }
```

## Controls

- Arrow keys or WASD: move one cell in that direction if the target cell is not a wall.
- One key press equals one cell of movement. No held-key auto-repeat in the MVP.

## Visual style

Simple and readable. Suggested:

- Walls: dark gray or black
- Paths: light gray or white
- Player: a colored dot or filled circle (blue)
- Exit: a contrasting color (green or yellow)
- Each cell roughly 32px on desktop

A faint grid line between cells is optional. The whole maze should fit on screen without scrolling on a normal laptop.

## Acceptance criteria

The MVP is done when all of the following are true:

1. Opening `index.html` shows the first level with the player on the start cell.
2. Pressing arrow keys or WASD moves the player one cell in the corresponding direction.
3. Attempts to move into a wall do nothing (player stays put).
4. Stepping onto the exit cell loads the next level.
5. After the final level, a win screen appears with a "Play Again" button that resets to level 1.
6. The page works in current Chrome, Firefox, and Safari with no console errors.

## Suggested build order

1. Render a static level from `levels.js` (no player, no movement).
2. Draw the player on the start cell.
3. Wire up keyboard input and movement, including wall collision.
4. Add exit detection and level progression.
5. Add the win screen and reset behavior.
6. Design the remaining levels in `levels.js`.

## Stretch goals (after MVP, not before)

- Move counter or run timer
- Best time per level in `localStorage`
- Animated player movement between cells
- A level select screen
- Procedurally generated bonus levels
