# AGENTS.md

## Cursor Cloud specific instructions

This repository contains three independent projects with no shared build tooling or monorepo setup.

### Projects overview

| Project | Path | Stack | Run command |
|---|---|---|---|
| **AthleteTracker** | `/workspace/athletes/` | Next.js 14, React 18, TypeScript, Tailwind CSS | `npm run dev` (port 3000) |
| **PyAdventure** | `/workspace/` (root-level `.py` files) | Python 3 (stdlib only) | `python3 game.py` (interactive CLI) |
| **Toroidal World** | `/workspace/test3/toroidal-world/` | Vanilla HTML + JS | Open `index.html` in a browser |

### AthleteTracker (primary web app)

- **Install deps:** `cd athletes && npm install`
- **Dev server:** `npm run dev` — serves on `localhost:3000`
- **Lint:** `npm run lint` — runs ESLint via `next lint`. Pre-existing lint warnings/errors exist in the codebase (unescaped entities, `<img>` instead of `next/image`).
- **Build:** `npm run build`
- The `.eslintrc.json` file must exist for `npm run lint` to work non-interactively; without it, `next lint` launches an interactive prompt.
- Uses **mock data only** (`src/data/mockData.ts`); no backend API or database is required.

### PyAdventure

- Runs with `python3 game.py` from the repo root. Uses only the Python standard library — no `pip install` needed.
- The game is interactive (reads from stdin); pipe input or use `echo` for automated testing.

### Toroidal World

- Static HTML/JS — no dependencies, no build step. Serve with any static file server or open `index.html` directly.
