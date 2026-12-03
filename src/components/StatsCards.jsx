function StatIcon({ id }) {
  if (id === 'personal-best') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  }

  if (id === 'average-reaction') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    )
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  )
}

function StatsCards({
  personalBestAverage,
  bestSingleReaction,
  overallAverage,
  totalAttempts,
  totalGames,
}) {
  const statsItems = [
    {
      id: 'personal-best',
      label: 'PERSONAL BEST',
      value: personalBestAverage !== null ? personalBestAverage : '--',
      unit: 'ms',
      description:
        bestSingleReaction !== null
          ? `Best session avg · fastest click ${bestSingleReaction} ms`
          : 'Lowest completed-session average',
      accent: 'green',
    },
    {
      id: 'average-reaction',
      label: 'AVERAGE REACTION',
      value: overallAverage !== null ? overallAverage : '--',
      unit: 'ms',
      description:
        totalAttempts > 0
          ? `Mean across ${totalAttempts} successful attempts`
          : 'Mean across all successful attempts',
      accent: 'cyan',
    },
    {
      id: 'total-attempts',
      label: 'TOTAL ATTEMPTS',
      value: totalAttempts > 0 ? totalAttempts : '--',
      unit: 'runs',
      description:
        totalGames > 0
          ? `${totalGames} completed ${totalGames === 1 ? 'game' : 'games'}`
          : 'No completed games recorded yet',
      accent: 'neutral',
    },
  ]

  return (
    <section id="stats" className="section-block" aria-labelledby="stats-heading">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-kicker">TELEMETRY</span>
            <h2 id="stats-heading" className="section-title">
              Lifetime Statistics
            </h2>
          </div>

          {totalGames > 0 && (
            <div className="stats-summary-pills">
              <span className="summary-pill">
                GAMES: <strong>{totalGames}</strong>
              </span>
              {bestSingleReaction !== null && (
                <span className="summary-pill summary-pill--green">
                  BEST CLICK: <strong>{bestSingleReaction} ms</strong>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="stats-grid">
          {statsItems.map((stat) => (
            <article
              key={stat.id}
              className={`stat-card stat-card--${stat.accent}`}
            >
              <div className="stat-card-top">
                <span className="stat-label">{stat.label}</span>
                <span className={`stat-icon stat-icon--${stat.accent}`}>
                  <StatIcon id={stat.id} />
                </span>
              </div>

              <div className="stat-value-row">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-unit">{stat.unit}</span>
              </div>

              <p className="stat-description">{stat.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsCards
