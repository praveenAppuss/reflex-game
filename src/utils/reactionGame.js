export const GAME_STATES = {
  READY: 'ready',
  WAITING: 'waiting',
  GO: 'go',
  RESULT: 'result',
  TOO_EARLY: 'too-early',
}

export const MIN_DELAY_MS = 2000
export const MAX_DELAY_MS = 5000

/**
 * Generates a randomized waiting delay between 2000ms and 5000ms.
 */
export function getRandomDelay(randomFn = Math.random) {
  const clampedRandom = Math.min(Math.max(randomFn(), 0), 0.999999)
  return Math.round(
    MIN_DELAY_MS + clampedRandom * (MAX_DELAY_MS - MIN_DELAY_MS),
  )
}

/**
 * Calculates reaction latency in whole milliseconds from high-res timestamps.
 */
export function calculateReactionTime(startTime, endTime) {
  if (typeof startTime !== 'number' || typeof endTime !== 'number') {
    return null
  }
  return Math.max(0, Math.round(endTime - startTime))
}

/**
 * Returns an encouraging message tailored to the measured reaction time.
 */
export function getReactionFeedback(reactionMs) {
  if (reactionMs < 180) {
    return 'Lightning fast! Elite-tier reflexes.'
  }
  if (reactionMs < 230) {
    return 'Blazing speed! Well above average.'
  }
  if (reactionMs < 280) {
    return 'Sharp reaction! Solid focus and timing.'
  }
  if (reactionMs < 350) {
    return 'Good effort! Try another round to shave off a few milliseconds.'
  }
  return 'Warming up! Stay locked in and give it another shot.'
}
