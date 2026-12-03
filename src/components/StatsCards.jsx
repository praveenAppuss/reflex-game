const STATS_ITEMS = [
  {
    id: 'personal-best',
    label: 'PERSONAL BEST',
    value: '--',
    unit: 'ms',
    description: 'Fastest single response recorded',
    accent: 'green',
  },
  {
    id: 'average-reaction',
    label: 'AVERAGE REACTION',
    value: '--',
    unit: 'ms',
    description: 'Mean reaction latency across runs',
    accent: 'cyan',
  },
  {
    id: 'total-attempts',
    label: 'TOTAL ATTEMPTS',
    value: '--',
    unit: 'runs',
    description: 'Completed benchmark rounds',
    accent: 'neutral',
  },
]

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

function StatsCards() {
  return (
    <section id="stats" className="section-block" aria-labelledby="stats-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">TELEMETRY</span>
          <h2 id="stats-heading" className="section-title">
            Performance Overview
          </h2>
        </div>

        <div className="stats-grid">
          {STATS_ITEMS.map((stat) => (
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
