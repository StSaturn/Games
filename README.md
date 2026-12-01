# Unclaimed

A short horror game. You run the overnight lost-and-found desk at a train station.
People come to the window to claim what they lost. Inspect the item, ask questions,
then hand it over or refuse. Not everyone is the owner. Not everyone is alive.

This repo holds the **Night 1 demo** (about 10 minutes), aimed at a free itch.io release
before any Steam spend.

## Stack

- [Phaser 3](https://phaser.io) + TypeScript, bundled with Vite
- All art is drawn in code; all sound is generated with Web Audio (no asset files yet)
- Steam packaging (Electron + steamworks.js) comes later, once the demo proves interest

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Run locally with hot reload |
| `npm run build` | Type-check and build to `dist/` |
| `npm test` | Play the whole demo in headless Chromium, save screenshots to `tests/screens/` |
| `npm run package:itch` | Build and zip `dist/` as `unclaimed-web.zip` for an itch.io HTML upload |
| `npm run build:single` | Build one self-contained HTML file in `dist-single/` |

`npm test` needs Playwright with Chromium available (`npm i -D playwright && npx playwright install chromium` on a fresh machine).

## Layout

- `src/data/night1.ts`: all Night 1 writing (claimants, items, clues, questions, outcomes)
- `src/scenes/`: title, desk (main gameplay) and end-of-shift report
- `src/draw.ts`: code-drawn window, claimants and items
- `src/audio.ts`: procedural hum and sound effects

## itch.io upload (when ready)

1. `npm run package:itch`
2. On itch.io: create a project, set Kind to HTML, upload `unclaimed-web.zip`, tick "This file will be played in the browser", set the viewport to 960 x 540 and enable fullscreen.
