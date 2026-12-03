function Hero({ onStartTest }) {
  const handleStartClick = (event) => {
    event.preventDefault()
    onStartTest?.()
  }

  return (
    <section id="home" className="hero-section">
      <div className="container hero-inner">
        <div className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          <span>PRECISION REACTION BENCHMARK</span>
        </div>

        <p className="hero-brand-display" aria-hidden="true">
          REFLEX
        </p>

        <h1 className="hero-title">HOW FAST ARE YOUR REFLEXES?</h1>

        <p className="hero-subtitle">
          Test your reaction speed. Challenge yourself. Beat your personal best.
        </p>

        <div className="hero-cta-group">
          <a href="#arena" className="btn-primary" onClick={handleStartClick}>
            <span>START TEST</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <div className="shortcut-hint" aria-label="Keyboard shortcut hint">
            <span>Press</span>
            <kbd className="kbd-key">SPACE</kbd>
            <span>to start</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
