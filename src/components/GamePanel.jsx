import { GAME_STATES, getReactionFeedback } from '../utils/reactionGame.js'

const STATUS_LABELS = {
  [GAME_STATES.READY]: 'STATUS: STANDBY',
  [GAME_STATES.WAITING]: 'STATUS: ARMED · WAIT',
  [GAME_STATES.GO]: 'STATUS: SIGNAL ACTIVE',
  [GAME_STATES.RESULT]: 'STATUS: MEASURED',
  [GAME_STATES.TOO_EARLY]: 'STATUS: FALSE START',
}

function PanelIcon({ phase }) {
  if (phase === GAME_STATES.WAITING) {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 14" />
      </svg>
    )
  }

  if (phase === GAME_STATES.GO) {
    return (
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  }

  if (phase === GAME_STATES.RESULT) {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="8.5 12.5 11 15 15.5 9.5" />
      </svg>
    )
  }

  if (phase === GAME_STATES.TOO_EARLY) {
    return (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  }

  return (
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
  )
}

function GamePanel({
  phase,
  reactionTime,
  onStartTest,
  onRestartTest,
  onPanelInteraction,
  panelRef,
}) {
  const isInteractiveSurface =
    phase === GAME_STATES.WAITING || phase === GAME_STATES.GO

  const handleSurfacePointerDown = (event) => {
    if (!isInteractiveSurface) {
      return
    }
    if (event.button !== undefined && event.button !== 0) {
      return
    }
    onPanelInteraction()
  }

  const handleSurfaceKeyDown = (event) => {
    if (!isInteractiveSurface) {
      return
    }
    if (event.key === 'Enter' && !event.repeat) {
      event.preventDefault()
      onPanelInteraction()
    }
  }

  const stopEventPropagation = (event) => {
    event.stopPropagation()
  }

  const handleStartClick = (event) => {
    event.stopPropagation()
    onStartTest()
    panelRef?.current?.focus({ preventScroll: true })
  }

  const handleRestartClick = (event) => {
    event.stopPropagation()
    onRestartTest()
    panelRef?.current?.focus({ preventScroll: true })
  }

  const getFooterHint = () => {
    if (phase === GAME_STATES.WAITING) {
      return 'Do not click before the panel turns neon green'
    }
    if (phase === GAME_STATES.GO) {
      return 'Signal active — tap, click, or press Space now'
    }
    if (phase === GAME_STATES.RESULT) {
      return 'Click TRY AGAIN or press Space for another round'
    }
    if (phase === GAME_STATES.TOO_EARLY) {
      return 'Wait for the green signal before reacting'
    }
    return 'Await green signal before clicking'
  }

  return (
    <section id="arena" className="arena-section" aria-label="Reaction Test Panel">
      <div className="container">
        <div
          ref={panelRef}
          className={`game-panel game-panel--${phase}`}
          onPointerDown={handleSurfacePointerDown}
          onKeyDown={handleSurfaceKeyDown}
          tabIndex={-1}
          role={isInteractiveSurface ? 'button' : undefined}
          aria-live="polite"
          aria-label={
            phase === GAME_STATES.WAITING
              ? 'Waiting for green signal. Do not click yet.'
              : phase === GAME_STATES.GO
                ? 'Green signal active! Click now!'
                : undefined
          }
        >
          <div className="game-panel-bar">
            <div className="panel-status">
              <span className="panel-status-indicator" aria-hidden="true" />
              <span>{STATUS_LABELS[phase]}</span>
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
              <PanelIcon phase={phase} />
            </div>

            {phase === GAME_STATES.READY && (
              <>
                <h2 className="game-panel-title">READY TO TEST YOUR REFLEXES?</h2>
                <p className="game-panel-subtitle">
                  Click the start button when you&apos;re ready.
                </p>
                <button
                  type="button"
                  className="btn-arena-start"
                  onPointerDown={stopEventPropagation}
                  onClick={handleStartClick}
                >
                  START TEST
                </button>
              </>
            )}

            {phase === GAME_STATES.WAITING && (
              <>
                <h2 className="game-panel-title">WAIT FOR GREEN...</h2>
                <p className="game-panel-subtitle">
                  Stay focused. Clicking before the green signal resets the round.
                </p>
              </>
            )}

            {phase === GAME_STATES.GO && (
              <>
                <h2 className="game-panel-title game-panel-title--go">
                  CLICK NOW!
                </h2>
                <p className="game-panel-subtitle game-panel-subtitle--go">
                  Tap anywhere inside the panel or press Space!
                </p>
              </>
            )}

            {phase === GAME_STATES.RESULT && (
              <>
                <p className="result-readout">{reactionTime} ms</p>
                <h2 className="game-panel-title result-headline">
                  REACTION MEASURED
                </h2>
                <p className="game-panel-subtitle">
                  {getReactionFeedback(reactionTime)}
                </p>
                <button
                  type="button"
                  className="btn-arena-start"
                  onPointerDown={stopEventPropagation}
                  onClick={handleRestartClick}
                >
                  TRY AGAIN
                </button>
              </>
            )}

            {phase === GAME_STATES.TOO_EARLY && (
              <>
                <h2 className="game-panel-title">TOO EARLY!</h2>
                <p className="game-panel-subtitle">
                  You clicked before the green signal appeared. Wait for the
                  panel to turn neon green.
                </p>
                <button
                  type="button"
                  className="btn-arena-start btn-arena-retry"
                  onPointerDown={stopEventPropagation}
                  onClick={handleRestartClick}
                >
                  TRY AGAIN
                </button>
              </>
            )}
          </div>

          <div className="game-panel-footer">
            <span>{getFooterHint()}</span>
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
