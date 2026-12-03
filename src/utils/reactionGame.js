export const GAME_STATES = {
  READY: 'ready',
  WAITING: 'waiting',
  GO: 'go',
  RESULT: 'result',
  TOO_EARLY: 'too-early',
  SESSION_COMPLETE: 'session-complete',
}

export const TOTAL_ROUNDS = 5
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
 * Computes aggregate statistics for the current five-round session.
 */
export function calculateSessionStats(attempts) {
  if (!Array.isArray(attempts) || attempts.length === 0) {
    return {
      completedRounds: 0,
      averageReaction: null,
      bestReaction: null,
    }
  }

  const completedRounds = attempts.length
  const total = attempts.reduce((sum, value) => sum + value, 0)
  const averageReaction = Math.round(total / completedRounds)
  const bestReaction = Math.min(...attempts)

  return {
    completedRounds,
    averageReaction,
    bestReaction,
  }
}

/**
 * Returns an encouraging message tailored to a single round reaction time.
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
  return 'Warming up! Stay locked in on the next signal.'
}

/**
 * Returns an encouraging summary message for a completed five-round session.
 */
export function getSessionFeedback(averageMs) {
  if (averageMs < 190) {
    return 'Outstanding consistency! Elite reflex speed across all five rounds.'
  }
  if (averageMs < 235) {
    return 'Impressive run! Fast, controlled reactions from start to finish.'
  }
  if (averageMs < 280) {
    return 'Solid benchmark! Your timing is sharp and steady.'
  }
  if (averageMs < 340) {
    return 'Strong effort! Another five-round set will tighten your average.'
  }
  return 'Warmup complete! Play another session to push your average lower.'
}
