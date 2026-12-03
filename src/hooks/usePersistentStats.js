import { useCallback, useMemo, useRef, useState } from 'react'
import {
  applyCompletedSession,
  calculateOverallAverage,
  clearStoredStats,
  createDefaultStats,
  loadStoredStats,
  saveStoredStats,
} from '../utils/storage.js'

export function usePersistentStats(storageOverride) {
  const [stats, setStats] = useState(() => loadStoredStats(storageOverride))
  const statsRef = useRef(stats)
  const recordedSessionIdsRef = useRef(new Set())

  const recordCompletedSession = useCallback(
    (session) => {
      if (!session || !session.id) {
        return
      }
      // Prevent duplicate persistence for the same completed session.
      if (recordedSessionIdsRef.current.has(session.id)) {
        return
      }

      const nextStats = applyCompletedSession(statsRef.current, session)
      if (nextStats === statsRef.current) {
        return
      }

      recordedSessionIdsRef.current.add(session.id)
      statsRef.current = nextStats
      saveStoredStats(nextStats, storageOverride)
      setStats(nextStats)
    },
    [storageOverride],
  )

  const clearHistory = useCallback(() => {
    const resetStats = createDefaultStats()
    statsRef.current = resetStats
    clearStoredStats(storageOverride)
    setStats(resetStats)
  }, [storageOverride])

  const overallAverage = useMemo(
    () => calculateOverallAverage(stats),
    [stats],
  )

  return {
    personalBestAverage: stats.personalBestAverage,
    bestSingleReaction: stats.bestSingleReaction,
    totalGames: stats.totalGames,
    totalAttempts: stats.totalAttempts,
    overallAverage,
    history: stats.history,
    recordCompletedSession,
    clearHistory,
  }
}
