import { TOTAL_ROUNDS, calculateSessionStats } from './reactionGame.js'

export const STORAGE_KEY = 'reflex_game_stats_v1'
export const MAX_HISTORY_LENGTH = 10

export function createDefaultStats() {
  return {
    personalBestAverage: null,
    bestSingleReaction: null,
    totalGames: 0,
    totalAttempts: 0,
    totalReactionSum: 0,
    history: [],
  }
}

function isFiniteNonNegative(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function getStorage(storageOverride) {
  if (storageOverride) {
    return storageOverride
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
  } catch {
    return null
  }
  return null
}

function sanitizeHistoryEntry(entry, index) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return null
  }

  if (
    !Array.isArray(entry.attempts) ||
    entry.attempts.length !== TOTAL_ROUNDS ||
    !entry.attempts.every(isFiniteNonNegative)
  ) {
    return null
  }

  if (
    typeof entry.completedAt !== 'string' ||
    Number.isNaN(Date.parse(entry.completedAt))
  ) {
    return null
  }

  const normalizedAttempts = entry.attempts.map((ms) => Math.round(ms))
  const computed = calculateSessionStats(normalizedAttempts)

  const id =
    typeof entry.id === 'string' && entry.id.trim() !== ''
      ? entry.id
      : `${entry.completedAt}-${index}`

  return {
    id,
    completedAt: entry.completedAt,
    attempts: normalizedAttempts,
    averageReaction: isFiniteNonNegative(entry.averageReaction)
      ? Math.round(entry.averageReaction)
      : computed.averageReaction,
    bestReaction: isFiniteNonNegative(entry.bestReaction)
      ? Math.round(entry.bestReaction)
      : computed.bestReaction,
  }
}

export function sanitizeStoredStats(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return createDefaultStats()
  }

  const sanitizedHistory = Array.isArray(raw.history)
    ? raw.history
        .map((entry, idx) => sanitizeHistoryEntry(entry, idx))
        .filter(Boolean)
        .slice(0, MAX_HISTORY_LENGTH)
    : []

  const totalGames = isFiniteNonNegative(raw.totalGames)
    ? Math.floor(raw.totalGames)
    : sanitizedHistory.length

  const totalAttempts = isFiniteNonNegative(raw.totalAttempts)
    ? Math.floor(raw.totalAttempts)
    : sanitizedHistory.reduce((sum, item) => sum + item.attempts.length, 0)

  const totalReactionSum = isFiniteNonNegative(raw.totalReactionSum)
    ? Math.round(raw.totalReactionSum)
    : sanitizedHistory.reduce(
        (sum, item) =>
          sum + item.attempts.reduce((roundSum, ms) => roundSum + ms, 0),
        0,
      )

  if (totalGames === 0 || totalAttempts === 0) {
    return createDefaultStats()
  }

  const personalBestAverage = isFiniteNonNegative(raw.personalBestAverage)
    ? Math.round(raw.personalBestAverage)
    : sanitizedHistory.length > 0
      ? Math.min(...sanitizedHistory.map((item) => item.averageReaction))
      : null

  const bestSingleReaction = isFiniteNonNegative(raw.bestSingleReaction)
    ? Math.round(raw.bestSingleReaction)
    : sanitizedHistory.length > 0
      ? Math.min(...sanitizedHistory.map((item) => item.bestReaction))
      : null

  return {
    personalBestAverage,
    bestSingleReaction,
    totalGames,
    totalAttempts,
    totalReactionSum,
    history: sanitizedHistory,
  }
}

export function loadStoredStats(storageOverride) {
  const storage = getStorage(storageOverride)
  if (!storage) {
    return createDefaultStats()
  }

  try {
    const serialized = storage.getItem(STORAGE_KEY)
    if (!serialized) {
      return createDefaultStats()
    }
    const parsed = JSON.parse(serialized)
    return sanitizeStoredStats(parsed)
  } catch {
    return createDefaultStats()
  }
}

export function saveStoredStats(stats, storageOverride) {
  const storage = getStorage(storageOverride)
  if (!storage) {
    return false
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(stats))
    return true
  } catch {
    return false
  }
}

export function clearStoredStats(storageOverride) {
  const storage = getStorage(storageOverride)
  if (!storage) {
    return false
  }

  try {
    storage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export function applyCompletedSession(prevStats, session) {
  if (
    !session ||
    !Array.isArray(session.attempts) ||
    session.attempts.length !== TOTAL_ROUNDS ||
    !session.attempts.every(isFiniteNonNegative)
  ) {
    return prevStats
  }

  const normalizedAttempts = session.attempts.map((ms) => Math.round(ms))
  const { averageReaction, bestReaction } =
    calculateSessionStats(normalizedAttempts)
  const sessionSum = normalizedAttempts.reduce((sum, ms) => sum + ms, 0)

  const completedAt =
    typeof session.completedAt === 'string' &&
    !Number.isNaN(Date.parse(session.completedAt))
      ? session.completedAt
      : new Date().toISOString()

  const id =
    typeof session.id === 'string' && session.id.trim() !== ''
      ? session.id
      : `${completedAt}-${Math.random().toString(36).slice(2, 8)}`

  const newEntry = {
    id,
    completedAt,
    attempts: normalizedAttempts,
    averageReaction,
    bestReaction,
  }

  return {
    personalBestAverage:
      prevStats.personalBestAverage === null
        ? averageReaction
        : Math.min(prevStats.personalBestAverage, averageReaction),
    bestSingleReaction:
      prevStats.bestSingleReaction === null
        ? bestReaction
        : Math.min(prevStats.bestSingleReaction, bestReaction),
    totalGames: prevStats.totalGames + 1,
    totalAttempts: prevStats.totalAttempts + normalizedAttempts.length,
    totalReactionSum: prevStats.totalReactionSum + sessionSum,
    history: [newEntry, ...prevStats.history].slice(0, MAX_HISTORY_LENGTH),
  }
}

export function calculateOverallAverage(stats) {
  if (!stats || stats.totalAttempts <= 0) {
    return null
  }
  return Math.round(stats.totalReactionSum / stats.totalAttempts)
}
