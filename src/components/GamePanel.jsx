function GamePanel() {
  return (
    <section id="arena" className="arena-section" aria-label="Reaction Test Panel">
      <div className="container">
        <div className="game-panel">
          <div className="game-panel-bar">
            <div className="panel-status">
              <span className="panel-status-indicator" aria-hidden="true" />
              <span>STATUS: STANDBY</span>
            </div>
            <div className="panel-meta">
              <span>MODE: VISUAL SIGNAL</span>
              <span className="meta-divider" aria-hidden="true">
                /
              </span>
              <span>UNIT: MS</span>
            </div>
          </div>

          <div className="game-panel-body">
            <div className="reticle-icon" aria-hidden="true">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="8" />
                <line x1="12" y1="2" x2="12" y2="6" />
                <line x1="12" y1="18" x2="12" y2="22" />
                <line x1="2" y1="12" x2="6" y2="12" />
                <line x1="18" y1="12" x2="22" y2="12" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>

            <h2 className="game-panel-title">READY TO TEST YOUR REFLEXES?</h2>

            <p className="game-panel-subtitle">
              Click the start button when you&apos;re ready.
            </p>

            <button
              type="button"
              className="btn-arena-start"
              aria-label="Start reaction test (UI placeholder)"
            >
              START TEST
            </button>
          </div>

          <div className="game-panel-footer">
            <span>Await green signal before clicking</span>
            <span className="panel-footer-hint">
              Shortcut: <kbd className="kbd-key kbd-key-sm">SPACE</kbd>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GamePanel
