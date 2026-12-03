import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  GAME_STATES,
  TOTAL_ROUNDS,
  calculateReactionTime,
  calculateSessionStats,
  getRandomDelay,
} from '../utils/reactionGame.js'
import {
  playFalseStartSound,
  playSignalSound,
  playStartSound,
  playSuccessSound,
} from '../utils/sound.js'

const KEYBOARD_RESTART_GUARD_MS = 250

export function useReactionGame({
  onSessionComplete,
  soundEnabled = true,
} = {}) {
  const [phase, setPhase] = useState(GAME_STATES.READY)
  const [reactionTime, setReactionTime] = useState(null)
  const [attempts, setAttempts] = useState([])

  const phaseRef = useRef(GAME_STATES.READY)
  const attemptsRef = useRef([])
  const timerRef = useRef(null)
  const goStartTimeRef = useRef(null)
  const transitionTimestampRef = useRef(0)
  const sessionSeqRef = useRef(1)
  const onSessionCompleteRef = useRef(onSessionComplete)
  const soundEnabledRef = useRef(soundEnabled)

  useEffect(() => {
    onSessionCompleteRef.current = onSessionComplete
  }, [onSessionComplete])

  useEffect(() => {
    soundEnabledRef.current = soundEnabled
  }, [soundEnabled])

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const armRoundTimer = useCallback(() => {
    clearPendingTimer()
    goStartTimeRef.current = null
    setReactionTime(null)

    phaseRef.current = GAME_STATES.WAITING
    setPhase(GAME_STATES.WAITING)
    playStartSound(soundEnabledRef.current)

    const delay = getRandomDelay()
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      if (phaseRef.current !== GAME_STATES.WAITING) {
        return
      }
      goStartTimeRef.current = performance.now()
      phaseRef.current = GAME_STATES.GO
      setPhase(GAME_STATES.GO)
      playSignalSound(soundEnabledRef.current)
    }, delay)
  }, [clearPendingTimer])

  const startTest = useCallback(() => {
    if (phaseRef.current !== GAME_STATES.READY) {
      return
    }
    if (attemptsRef.current.length >= TOTAL_ROUNDS) {
      return
    }
    armRoundTimer()
  }, [armRoundTimer])

  const nextRound = useCallback(() => {
    if (phaseRef.current !== GAME_STATES.RESULT) {
      return
    }
    if (attemptsRef.current.length >= TOTAL_ROUNDS) {
      return
    }
    armRoundTimer()
  }, [armRoundTimer])

  const retryRound = useCallback(() => {
    if (phaseRef.current !== GAME_STATES.TOO_EARLY) {
      return
    }
    if (attemptsRef.current.length >= TOTAL_ROUNDS) {
      return
    }
    armRoundTimer()
  }, [armRoundTimer])

  const playAgain = useCallback(() => {
    clearPendingTimer()
    goStartTimeRef.current = null
    attemptsRef.current = []
    sessionSeqRef.current += 1
    setAttempts([])
    setReactionTime(null)
    phaseRef.current = GAME_STATES.READY
    setPhase(GAME_STATES.READY)
  }, [clearPendingTimer])

  const handlePanelInteraction = useCallback(() => {
    const currentPhase = phaseRef.current

    if (currentPhase === GAME_STATES.WAITING) {
      clearPendingTimer()
      goStartTimeRef.current = null
      transitionTimestampRef.current = performance.now()
      phaseRef.current = GAME_STATES.TOO_EARLY
      setPhase(GAME_STATES.TOO_EARLY)
      playFalseStartSound(soundEnabledRef.current)
      return
    }

    if (currentPhase === GAME_STATES.GO) {
      const clickTimestamp = performance.now()
      const startTime = goStartTimeRef.current
      if (startTime === null) {
        return
      }
      if (attemptsRef.current.length >= TOTAL_ROUNDS) {
        return
      }

      const measuredMs = calculateReactionTime(startTime, clickTimestamp)
      const nextAttempts = [...attemptsRef.current, measuredMs]
      const isSessionDone = nextAttempts.length >= TOTAL_ROUNDS
      const nextPhase = isSessionDone
        ? GAME_STATES.SESSION_COMPLETE
        : GAME_STATES.RESULT

      // Lock state synchronously before React state updates so rapid extra clicks are ignored.
      phaseRef.current = nextPhase
      attemptsRef.current = nextAttempts
      goStartTimeRef.current = null
      transitionTimestampRef.current = clickTimestamp

      setReactionTime(measuredMs)
      setAttempts(nextAttempts)
      setPhase(nextPhase)
      playSuccessSound(soundEnabledRef.current)

      if (isSessionDone) {
        const completedAt = new Date().toISOString()
        const sessionId = `${completedAt}-${sessionSeqRef.current}`
        onSessionCompleteRef.current?.({
          id: sessionId,
          completedAt,
          attempts: nextAttempts,
        })
      }
    }
  }, [clearPendingTimer])

  const canKeyboardAdvance = useCallback(() => {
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

  const sessionStats = useMemo(
    () => calculateSessionStats(attempts),
    [attempts],
  )

  const currentRound = useMemo(() => {
    if (phase === GAME_STATES.SESSION_COMPLETE) {
      return TOTAL_ROUNDS
    }
    if (phase === GAME_STATES.RESULT) {
      return attempts.length
    }
    return Math.min(attempts.length + 1, TOTAL_ROUNDS)
  }, [phase, attempts.length])

  return {
    phase,
    reactionTime,
    attempts,
    currentRound,
    totalRounds: TOTAL_ROUNDS,
    sessionStats,
    startTest,
    nextRound,
    retryRound,
    playAgain,
    handlePanelInteraction,
    canKeyboardAdvance,
  }
}
