# REFLEX – Reaction Time Challenge

A focused, browser-based reaction-time game built with React and Vite. Measure your visual reaction latency in milliseconds across five-round sessions, track lifetime statistics in `localStorage`, and share your benchmark results on X.

---

## Live Demo

> **Status:** _Deployment pending — a live demo link will be added once hosted._

When deployed, setting the `VITE_APP_URL` environment variable automatically appends the live URL to shared X posts.

---

## Screenshots

> **Status:** _Screenshots have not been captured yet._

Recommended views to capture and add here:

| View | Description |
| :--- | :--- |
| **Standby & Hero** | Landing view showing the `REFLEX` header, `START TEST` CTA, and central dark game panel. |
| **Active Signal (`CLICK NOW!`)** | High-contrast `#B6FF5C` neon-green flash state during a round. |
| **Session Results & History** | Completed `5 / 5` summary card with all five round times, `SHARE ON X`, lifetime stats, and recent session logs. |
| **Mobile Layout (`390px`)** | Responsive mobile view with stacked statistics cards, compact navigation drawer, and touch-ready controls. |

---

## Key Features

- **Reaction-Time Testing:** Measures response latency using `performance.now()` after a randomized 2–5 second wait, with immediate false-start (`TOO EARLY!`) detection that cancels pending timers.
- **Five-Round Challenge:** Tracks `ROUND 1 / 5` through `ROUND 5 / 5` with visual progress pips, per-round feedback, and a `NEXT ROUND` flow that excludes false starts from completed attempts.
- **Average & Best Reaction Time:** Calculates both per-session average/best times and lifetime personal best session average, fastest single click, and mean latency across all valid attempts.
- **Persistent Statistics (`localStorage`):** Saves lifetime totals and session records locally with schema validation and safe fallbacks for missing or corrupted storage data.
- **Game History:** Displays the 10 most recent completed five-round sessions (newest first) with timestamps, session averages, best rounds, and a confirmed `CLEAR HISTORY` action that does not interrupt active rounds.
- **Sound Controls:** Synthesizes subtle audio cues for round start, green signal, successful click, and false start via the Web Audio API, paired with a persisted navbar mute toggle.
- **Keyboard & Touch Support:** Supports `Space` to start, react, and advance rounds without scrolling the page (ignoring editable inputs and non-arena controls), alongside zero-delay `pointerdown` touch input.
- **Share Results on X:** Generates a formatted X intent link on the session summary screen containing average reaction time, best reaction time, a challenge prompt, and an optional configured deployment URL.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile widths (tested down to `320px` CSS layouts) and respects `prefers-reduced-motion`.

---

## Technologies Used

- **React** (`^19.3.1`) — Component-driven UI and custom hooks
- **Vite** (`^8.4.0`) — Fast development server and production bundler
- **JavaScript (ES Modules)** — Modular game logic, Web Audio cues, and storage utilities
- **CSS** — Custom design tokens, responsive Grid/Flexbox layouts, and keyframe animations
- **Browser `localStorage`** — Client-side persistence for statistics, history, and sound preference

---

## How to Play

1. Click **START TEST** (or press **Space**) to begin Round 1 of 5.
2. Wait steadily while the panel reads **WAIT FOR GREEN...** — clicking or pressing **Space** early triggers a false start (**TOO EARLY!**), which does not count toward your five rounds.
3. Click/tap the panel or press **Space** as soon as the surface turns neon green (**CLICK NOW!**).
4. Review your millisecond score and click **NEXT ROUND** (or press **Space**) until all five valid rounds are complete.
5. Inspect your five-round summary (`5 / 5`), lifetime statistics, and recent history—then click **PLAY AGAIN** or **SHARE ON X**.

---

## Installation & Local Development

### Prerequisites

- **Node.js** (v18+ recommended; verified on v24)
- **npm**

### Setup

```bash
# Clone the repository
git clone https://github.com/praveenAppuss/reflex-game.git
cd reflex-game

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Optional Environment Variable

To include your deployed URL in **SHARE ON X** posts, define `VITE_APP_URL` in your environment or `.env` file before building:

```env
VITE_APP_URL=https://your-deployed-url.example.com
```

### Linting

```bash
npm run lint
```

---

## Production Build

```bash
# Build optimized static assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
reflex/
├── public/
│   └── favicon.svg                 # Brand SVG favicon
├── src/
│   ├── components/
│   │   ├── Footer.jsx              # Footer branding and repository link
│   │   ├── GameHistory.jsx         # Recent 10 sessions log & clear history dialog
│   │   ├── GamePanel.jsx           # Interactive arena across all game states
│   │   ├── Hero.jsx                # Hero headline, CTA, and shortcut hint
│   │   ├── HowToPlay.jsx           # Three-step instructions section
│   │   ├── Navbar.jsx              # Sticky navigation, sound toggle, mobile menu
│   │   └── StatsCards.jsx          # Lifetime statistics dashboard cards
│   ├── hooks/
│   │   ├── usePersistentStats.js   # Persisted stats & history state management
│   │   ├── useReactionGame.js      # Five-round state machine, timers, & audio triggers
│   │   └── useSoundPreference.js   # Persisted sound toggle hook
│   ├── utils/
│   │   ├── reactionGame.js         # Delay generation, scoring, & feedback helpers
│   │   ├── share.js                # X intent URL and share message builder
│   │   ├── sound.js                # Web Audio API cue synthesizer & sound storage
│   │   └── storage.js              # Safe localStorage persistence & sanitization
│   ├── App.css                     # Application layout, state styles, & breakpoints
│   ├── App.jsx                     # Root composition & global Space shortcut handler
│   ├── index.css                   # Design tokens, base typography, & motion rules
│   └── main.jsx                    # React application entry point
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Future Improvements

- Deploy the production build and update the **Live Demo** link and `VITE_APP_URL`.
- Add optional timing modes (such as audio-only cues or multi-target reflex drills).
- Visualize reaction-time trends across recent sessions with an inline sparkline chart.
