import { useEffect, useState } from 'react'

const DATE_FORMATTER = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function formatSessionTimestamp(isoString) {
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) {
    return 'Unknown date'
  }
  return DATE_FORMATTER.format(date)
}

function GameHistory({
  history,
  totalGames,
  personalBestAverage,
  onClearHistory,
}) {
  const [confirmingClear, setConfirmingClear] = useState(false)
  const hasSavedData = totalGames > 0 || history.length > 0

  const handleConfirmClear = () => {
    onClearHistory()
    setConfirmingClear(false)
  }

  useEffect(() => {
    if (!confirmingClear) {
      return
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setConfirmingClear(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [confirmingClear])

  return (
    <section
      id="history"
      className="section-block"
      aria-labelledby="history-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">RECENT LOGS</span>
            <h2 id="history-heading" className="section-title">
              Game History
            </h2>
          </div>

          {!confirmingClear ? (
            <button
              type="button"
              className="btn-clear-history"
              onClick={() => setConfirmingClear(true)}
              disabled={!hasSavedData}
            >
              CLEAR HISTORY
            </button>
          ) : (
            <div
              className="clear-confirm-bar"
              role="alertdialog"
              aria-label="Confirm clearing saved statistics and history"
            >
              <span className="clear-confirm-text">
                Clear all saved stats and history?
              </span>
              <div className="clear-confirm-actions">
                <button
                  type="button"
                  className="btn-confirm-clear"
                  onClick={handleConfirmClear}
                >
                  CONFIRM
                </button>
                <button
                  type="button"
                  className="btn-cancel-clear"
                  onClick={() => setConfirmingClear(false)}
                >
                  CANCEL
                </button>
              </div>
            </div>
          )}
        </div>

        {history.length === 0 ? (
          <div className="history-empty-card">
            <p className="history-empty-title">No completed sessions yet</p>
            <p className="history-empty-subtitle">
              Complete a five-round test to save your reaction times and build
              your personal benchmark history.
            </p>
          </div>
        ) : (
          <ol className="history-list" aria-label="Most recent completed games">
            {history.map((session, index) => {
              const isPersonalBest =
                personalBestAverage !== null &&
                session.averageReaction === personalBestAverage

              return (
                <li
                  key={session.id}
                  className={`history-item ${isPersonalBest ? 'is-pb' : ''}`}
                >
                  <div className="history-item-meta">
                    <div className="history-item-heading">
                      <span className="history-index">#{index + 1}</span>
                      <time
                        className="history-date"
                        dateTime={session.completedAt}
                      >
                        {formatSessionTimestamp(session.completedAt)}
                      </time>
                      {isPersonalBest && (
                        <span className="history-pb-badge">BEST AVG</span>
                      )}
                    </div>

                    <div className="history-summary-metrics">
                      <span className="history-metric">
                        AVG <strong>{session.averageReaction} ms</strong>
                      </span>
                      <span className="history-metric history-metric--best">
                        BEST <strong>{session.bestReaction} ms</strong>
                      </span>
                    </div>
                  </div>

                  <div
                    className="history-attempts-row"
                    aria-label="Five round reaction times"
                  >
                    {session.attempts.map((ms, roundIdx) => (
                      <span
                        key={roundIdx}
                        className={`history-attempt-pill ${
                          ms === session.bestReaction ? 'is-best' : ''
                        }`}
                      >
                        <span className="attempt-round">R{roundIdx + 1}</span>
                        <span className="attempt-ms">{ms} ms</span>
                      </span>
                    ))}
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}

export default GameHistory
