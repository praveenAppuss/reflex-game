import {
  GAME_STATES,
  getReactionFeedback,
  getSessionFeedback,
} from '../utils/reactionGame.js'
import { buildShareOnXUrl } from '../utils/share.js'

const STATUS_LABELS = {
  [GAME_STATES.READY]: 'STATUS: STANDBY',
  [GAME_STATES.WAITING]: 'STATUS: ARMED · WAIT',
  [GAME_STATES.GO]: 'STATUS: SIGNAL ACTIVE',
  [GAME_STATES.RESULT]: 'STATUS: ROUND COMPLETE',
  [GAME_STATES.TOO_EARLY]: 'STATUS: FALSE START',
  [GAME_STATES.SESSION_COMPLETE]: 'STATUS: SESSION COMPLETE',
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

  if (phase === GAME_STATES.RESULT || phase === GAME_STATES.SESSION_COMPLETE) {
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

function RoundProgress({ attemptsCount, totalRounds, phase }) {
  return (
    <div
      className="round-progress"
      aria-label={`Session progress: ${attemptsCount} of ${totalRounds} rounds completed`}
    >
      {Array.from({ length: totalRounds }, (_, index) => {
        const isCompleted = index < attemptsCount
        const isCurrent =
          index === attemptsCount &&
          phase !== GAME_STATES.SESSION_COMPLETE &&
          phase !== GAME_STATES.RESULT
        return (
          <span
            key={index}
            className={`round-pip ${isCompleted ? 'is-completed' : ''} ${
              isCurrent ? 'is-current' : ''
            }`}
          />
        )
      })}
    </div>
  )
}

function GamePanel({
  phase,
  reactionTime,
  attempts,
  currentRound,
  totalRounds,
  sessionStats,
  onStartTest,
  onNextRound,
  onRetryRound,
  onPlayAgain,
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

  const handleNextRoundClick = (event) => {
    event.stopPropagation()
    onNextRound()
    panelRef?.current?.focus({ preventScroll: true })
  }

  const handleRetryClick = (event) => {
    event.stopPropagation()
    onRetryRound()
    panelRef?.current?.focus({ preventScroll: true })
  }

  const handlePlayAgainClick = (event) => {
    event.stopPropagation()
    onPlayAgain()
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
      return 'Click NEXT ROUND or press Space to continue'
    }
    if (phase === GAME_STATES.TOO_EARLY) {
      return 'False start not counted — retry this round'
    }
    if (phase === GAME_STATES.SESSION_COMPLETE) {
      return 'Click PLAY AGAIN or press Space to reset session'
    }
    return 'Five-round reaction benchmark'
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
              ? `Round ${currentRound} of ${totalRounds}. Waiting for green signal. Do not click yet.`
              : phase === GAME_STATES.GO
                ? `Round ${currentRound} of ${totalRounds}. Green signal active! Click now!`
                : undefined
          }
        >
          <div className="game-panel-bar">
            <div className="panel-status">
              <span className="panel-status-indicator" aria-hidden="true" />
              <span>{STATUS_LABELS[phase]}</span>
            </div>

            <div className="panel-round-group">
              <span className="panel-round-badge">
                ROUND {currentRound} / {totalRounds}
              </span>
              <RoundProgress
                attemptsCount={attempts.length}
                totalRounds={totalRounds}
                phase={phase}
              />
            </div>

            <div className="panel-meta">
              <span>MODE: 5-ROUND</span>
              <span className="meta-divider" aria-hidden="true">
                /
              </span>
              <span>UNIT: MS</span>
            </div>
          </div>

          <div key={`${phase}-${currentRound}`} className="game-panel-body">
            {phase !== GAME_STATES.SESSION_COMPLETE && (
              <div className="reticle-icon" aria-hidden="true">
                <PanelIcon phase={phase} />
              </div>
            )}

            {phase === GAME_STATES.READY && (
              <>
                <h2 className="game-panel-title">READY TO TEST YOUR REFLEXES?</h2>
                <p className="game-panel-subtitle">
                  Click the start button when you&apos;re ready to begin a
                  five-round session.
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
                  Round {currentRound} of {totalRounds} — stay focused and wait
                  for the green signal.
                </p>
              </>
            )}

            {phase === GAME_STATES.GO && (
              <>
                <h2 className="game-panel-title game-panel-title--go">
                  CLICK NOW!
                </h2>
                <p className="game-panel-subtitle game-panel-subtitle--go">
                  Round {currentRound} of {totalRounds} — tap anywhere or press
                  Space!
                </p>
              </>
            )}

            {phase === GAME_STATES.RESULT && (
              <>
                <p className="result-readout">{reactionTime} ms</p>
                <h2 className="game-panel-title result-headline">
                  ROUND {currentRound} / {totalRounds} COMPLETE
                </h2>
                <p className="game-panel-subtitle">
                  {getReactionFeedback(reactionTime)}
                </p>
                <button
                  type="button"
                  className="btn-arena-start"
                  onPointerDown={stopEventPropagation}
                  onClick={handleNextRoundClick}
                >
                  NEXT ROUND
                </button>
              </>
            )}

            {phase === GAME_STATES.TOO_EARLY && (
              <>
                <h2 className="game-panel-title">TOO EARLY!</h2>
                <p className="game-panel-subtitle">
                  You clicked before the green signal appeared. Round{' '}
                  {currentRound} was not counted.
                </p>
                <button
                  type="button"
                  className="btn-arena-start btn-arena-retry"
                  onPointerDown={stopEventPropagation}
                  onClick={handleRetryClick}
                >
                  TRY AGAIN
                </button>
              </>
            )}

            {phase === GAME_STATES.SESSION_COMPLETE && (
              <div className="session-summary">
                <div className="session-summary-header">
                  <div className="reticle-icon reticle-icon--summary" aria-hidden="true">
                    <PanelIcon phase={phase} />
                  </div>
                  <span className="session-complete-badge">
                    TOTAL ROUNDS COMPLETED: {sessionStats.completedRounds}/
                    {totalRounds}
                  </span>
                  <h2 className="game-panel-title">SESSION RESULTS</h2>
                  <p className="game-panel-subtitle session-summary-feedback">
                    {getSessionFeedback(sessionStats.averageReaction)}
                  </p>
                </div>

                <div className="session-metrics-grid">
                  <div className="session-metric-box">
                    <span className="session-metric-label">
                      AVERAGE REACTION
                    </span>
                    <span className="session-metric-value">
                      {sessionStats.averageReaction} ms
                    </span>
                  </div>
                  <div className="session-metric-box session-metric-box--best">
                    <span className="session-metric-label">BEST REACTION</span>
                    <span className="session-metric-value">
                      {sessionStats.bestReaction} ms
                    </span>
                  </div>
                </div>

                <div
                  className="session-rounds-list"
                  aria-label="All five round reaction times"
                >
                  {attempts.map((time, index) => {
                    const isBest = time === sessionStats.bestReaction
                    return (
                      <div
                        key={index}
                        className={`session-round-chip ${
                          isBest ? 'is-best' : ''
                        }`}
                      >
                        <span className="session-round-index">
                          R{index + 1}
                        </span>
                        <span className="session-round-time">{time} ms</span>
                      </div>
                    )
                  })}
                </div>

                <div className="session-actions">
                  <button
                    type="button"
                    className="btn-arena-start"
                    onPointerDown={stopEventPropagation}
                    onClick={handlePlayAgainClick}
                  >
                    PLAY AGAIN
                  </button>

                  <a
                    href={buildShareOnXUrl({
                      averageReaction: sessionStats.averageReaction,
                      bestReaction: sessionStats.bestReaction,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-share-x"
                    onPointerDown={stopEventPropagation}
                    onClick={stopEventPropagation}
                    aria-label="Share your REFLEX score on X (opens in a new tab)"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>SHARE ON X</span>
                  </a>
                </div>
              </div>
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
