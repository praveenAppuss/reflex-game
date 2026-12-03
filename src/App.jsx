import { useCallback, useEffect, useRef } from 'react'
import Footer from './components/Footer.jsx'
import GameHistory from './components/GameHistory.jsx'
import GamePanel from './components/GamePanel.jsx'
import Hero from './components/Hero.jsx'
import HowToPlay from './components/HowToPlay.jsx'
import Navbar from './components/Navbar.jsx'
import StatsCards from './components/StatsCards.jsx'
import { usePersistentStats } from './hooks/usePersistentStats.js'
import { useReactionGame } from './hooks/useReactionGame.js'
import { useSoundPreference } from './hooks/useSoundPreference.js'
import { GAME_STATES } from './utils/reactionGame.js'
import './App.css'

function isIgnoredKeyboardTarget(target) {
  if (!(target instanceof Element)) {
    return false
  }
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return true
  }
  if (target.closest('header, footer')) {
    return true
  }
  const interactive = target.closest('button, a')
  if (
    interactive &&
    !interactive.classList.contains('btn-arena-start') &&
    !interactive.classList.contains('btn-primary')
  ) {
    return true
  }
  return false
}

function App() {
  const {
    personalBestAverage,
    bestSingleReaction,
    totalGames,
    totalAttempts,
    overallAverage,
    history,
    recordCompletedSession,
    clearHistory,
  } = usePersistentStats()

  const { soundEnabled, toggleSound } = useSoundPreference()

  const {
    phase,
    reactionTime,
    attempts,
    currentRound,
    totalRounds,
    sessionStats,
    startTest,
    nextRound,
    retryRound,
    playAgain,
    handlePanelInteraction,
    canKeyboardAdvance,
  } = useReactionGame({
    onSessionComplete: recordCompletedSession,
    soundEnabled,
  })

  const panelRef = useRef(null)

  const focusAndStart = useCallback(() => {
    startTest()
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    panelRef.current?.focus({ preventScroll: true })
  }, [startTest])

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if (event.code !== 'Space' && event.key !== ' ') {
        return
      }
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) {
        return
      }
      if (isIgnoredKeyboardTarget(event.target)) {
        return
      }

      event.preventDefault()

      if (phase === GAME_STATES.WAITING || phase === GAME_STATES.GO) {
        handlePanelInteraction()
        return
      }

      if (phase === GAME_STATES.READY) {
        focusAndStart()
        return
      }

      if (!canKeyboardAdvance()) {
        return
      }

      if (phase === GAME_STATES.RESULT) {
        nextRound()
        panelRef.current?.focus({ preventScroll: true })
        return
      }

      if (phase === GAME_STATES.TOO_EARLY) {
        retryRound()
        panelRef.current?.focus({ preventScroll: true })
        return
      }

      if (phase === GAME_STATES.SESSION_COMPLETE) {
        playAgain()
        panelRef.current?.focus({ preventScroll: true })
      }
    }

    window.addEventListener('keydown', handleGlobalKeyDown)
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown)
    }
  }, [
    phase,
    handlePanelInteraction,
    focusAndStart,
    nextRound,
    retryRound,
    playAgain,
    canKeyboardAdvance,
  ])

  return (
    <div className="app-layout">
      <Navbar soundEnabled={soundEnabled} onToggleSound={toggleSound} />
      <main className="main-content">
        <Hero onStartTest={focusAndStart} />
        <GamePanel
          phase={phase}
          reactionTime={reactionTime}
          attempts={attempts}
          currentRound={currentRound}
          totalRounds={totalRounds}
          sessionStats={sessionStats}
          onStartTest={startTest}
          onNextRound={nextRound}
          onRetryRound={retryRound}
          onPlayAgain={playAgain}
          onPanelInteraction={handlePanelInteraction}
          panelRef={panelRef}
        />
        <StatsCards
          personalBestAverage={personalBestAverage}
          bestSingleReaction={bestSingleReaction}
          overallAverage={overallAverage}
          totalAttempts={totalAttempts}
          totalGames={totalGames}
        />
        <GameHistory
          history={history}
          totalGames={totalGames}
          personalBestAverage={personalBestAverage}
          onClearHistory={clearHistory}
        />
        <HowToPlay />
      </main>
      <Footer />
    </div>
  )
}

export default App
