# REFLEX

A precision reaction-time browser game built with React, Vite, JavaScript, and CSS.

## Features

- **Five-Round Reaction Sessions:** High-precision `performance.now()` timing across five valid rounds (`ROUND 1 / 5` – `ROUND 5 / 5`) with randomized 2–5 second delays.
- **False-Start Protection:** Detects premature clicks/taps/keypresses, cancels pending timers, and lets players retry the current round without corrupting session averages.
- **Persistent Lifetime Statistics & History:** Saves personal best session average, fastest single click, completed games, total attempts, and the 10 most recent sessions in `localStorage` with safe data validation and confirmed history clearing.
- **Audio & Ergonomics:** Synthesized Web Audio API cues with persisted mute preference, smooth state transitions respecting `prefers-reduced-motion`, full `Space` keyboard support, responsive mobile touch controls, and **Share on X** score summary.

## Tech Stack

- **Framework:** React
- **Build Tool:** Vite
- **Language:** JavaScript (ES Modules)
- **Styling:** CSS

## Project Structure

```text
reflex/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── GameHistory.jsx
│   │   ├── GamePanel.jsx
│   │   ├── Hero.jsx
│   │   ├── HowToPlay.jsx
│   │   ├── Navbar.jsx
│   │   └── StatsCards.jsx
│   ├── hooks/
│   │   ├── usePersistentStats.js
│   │   ├── useReactionGame.js
│   │   └── useSoundPreference.js
│   ├── utils/
│   │   ├── reactionGame.js
│   │   ├── share.js
│   │   └── sound.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Start the Vite development server with HMR.
- `npm run build` — Build the application for production into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run Oxlint across the codebase.
