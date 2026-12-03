const STEPS = [
  {
    number: '01',
    title: 'Click START TEST.',
    description:
      'Initiate a round from the test arena to arm the visual signal detector.',
    icon: 'start',
  },
  {
    number: '02',
    title: 'Wait until the screen turns green.',
    description:
      'Stay focused during the randomized delay. Reacting early resets the attempt.',
    icon: 'wait',
  },
  {
    number: '03',
    title: 'Click as quickly as possible.',
    description:
      'Trigger your response the instant the signal flips to measure reaction speed.',
    icon: 'click',
  },
]

function StepIcon({ type }) {
  if (type === 'start') {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="6 3 20 12 6 21 6 3" />
      </svg>
    )
  }

  if (type === 'wait') {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

function HowToPlay() {
  return (
    <section
      id="how-to-play"
      className="section-block"
      aria-labelledby="how-to-play-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">PROTOCOL</span>
          <h2 id="how-to-play-heading" className="section-title">
            How to Play
          </h2>
        </div>

        <ol className="steps-grid">
          {STEPS.map((step) => (
            <li key={step.number} className="step-card">
              <div className="step-card-header">
                <span className="step-number">{step.number}</span>
                <span className="step-icon-wrap">
                  <StepIcon type={step.icon} />
                </span>
              </div>

              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowToPlay
