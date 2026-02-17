# Dr. Haggis 🦔

**An arcade platformer starring a plushie hedgehog doctor — trapped in an IKEA-like store.**

> "An apple a day keeps the doctor away… so the apples are COMING FOR YOU."

## Game concept

- **Character**: Dr. Haggis — a soft, spiky plushie hedgehog in a tiny doctor's coat
- **Level 1**: IKEA Escape — climb upward through towering warehouse shelves to find the EXIT
- **Enemy**: Angry apple enemies that patrol the platforms
- **Controls**: Arrow keys / WASD + Space to jump (double-jump supported), or virtual D-pad on mobile
- **Stomp mechanic**: Land on top of an apple to defeat it (+100 pts) — it squashes with a satisfying crunch

## Tech stack

| Tool | Purpose |
|------|---------|
| [Phaser 3](https://phaser.io/) | 2D game engine |
| [Vite](https://vitejs.dev/) | Fast dev server & bundler |
| Vanilla JS (ES Modules) | Game logic |

All graphics are generated **procedurally** at runtime — no external image assets needed.

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in a browser (or on mobile via your local IP).

## Build for production

```bash
npm run build
# Output in dist/
```

## Project structure

```
src/
  main.js              # Phaser game config & bootstrap
  scenes/
    BootScene.js       # Generates all textures procedurally
    MenuScene.js       # Animated title screen
    Level1Scene.js     # "IKEA Escape" — the first level
    UIScene.js         # HUD overlay (lives + score)
  entities/
    DrHaggis.js        # Player character
    Apple.js           # Enemy
```
