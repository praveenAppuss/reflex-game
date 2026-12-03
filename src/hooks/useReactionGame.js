import { useCallback, useEffect, useRef, useState } from 'react'
import {
  GAME_STATES,
  calculateReactionTime,
  getRandomDelay,
} from '../utils/reactionGame.js'

const KEYBOARD_RESTART_GUARD_MS = 250

export function useReactionGame() {
  const [phase, setPhase] = useState(GAME_STATES.READY)
  const [reactionTime, setReactionTime] = useState(null)

  const phaseRef = useRef(GAME_STATES.READY)
  const timerRef = useRef(null)
  const goStartTimeRef = useRef(null)
  const transitionTimestampRef = useRef(0)

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const startTest = useCallback(() => {
    // Prevent accidental duplicate timers while already armed or active.
    if (
      phaseRef.current === GAME_STATES.WAITING ||
      phaseRef.current === GAME_STATES.GO
    ) {
      return
    }

    clearPendingTimer()
    goStartTimeRef.current = null
    setReactionTime(null)

    phaseRef.current = GAME_STATES.WAITING
    setPhase(GAME_STATES.WAITING)

    const delay = getRandomDelay()
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      if (phaseRef.current !== GAME_STATES.WAITING) {
        return
      }
      goStartTimeRef.current = performance.now()
      phaseRef.current = GAME_STATES.GO
      setPhase(GAME_STATES.GO)
    }, delay)
  }, [clearPendingTimer])

  const handlePanelInteraction = useCallback(() => {
    const currentPhase = phaseRef.current

    if (currentPhase === GAME_STATES.WAITING) {
      clearPendingTimer()
      goStartTimeRef.current = null
      transitionTimestampRef.current = performance.now()
      phaseRef.current = GAME_STATES.TOO_EARLY
      setPhase(GAME_STATES.TOO_EARLY)
      return
    }

    if (currentPhase === GAME_STATES.GO) {
      const clickTimestamp = performance.now()
      const startTime = goStartTimeRef.current
      if (startTime === null) {
        return
      }

      // Lock state synchronously so rapid extra clicks cannot overwrite result.
      phaseRef.current = GAME_STATES.RESULT
      goStartTimeRef.current = null
      transitionTimestampRef.current = clickTimestamp

      const measuredMs = calculateReactionTime(startTime, clickTimestamp)
      setReactionTime(measuredMs)
      setPhase(GAME_STATES.RESULT)
    }
  }, [clearPendingTimer])

  const restartTest = useCallback(() => {
    if (
      phaseRef.current === GAME_STATES.WAITING ||
      phaseRef.current === GAME_STATES.GO
    ) {
      return
    }
    startTest()
  }, [startTest])

  const resetToReady = useCallback(() => {
    clearPendingTimer()
    goStartTimeRef.current = null
    setReactionTime(null)
    phaseRef.current = GAME_STATES.READY
    setPhase(GAME_STATES.READY)
  }, [clearPendingTimer])

  const canKeyboardRestart = useCallback(() => {
    return (
      performance.now() - transitionTimestampRef.current >=
      KEYBOARD_RESTART_GUARD_MS
    )
  }, [])

  useEffect(() => {
    return () => {
      clearPendingTimer()
    }
  }, [clearPendingTimer])

  return {
    phase,
    reactionTime,
    startTest,
    restartTest,
    resetToReady,
    handlePanelInteraction,
    canKeyboardRestart,
  }
}
