import { useCallback, useEffect, useRef } from 'react'
import Footer from './components/Footer.jsx'
import GamePanel from './components/GamePanel.jsx'
import Hero from './components/Hero.jsx'
import HowToPlay from './components/HowToPlay.jsx'
import Navbar from './components/Navbar.jsx'
import StatsCards from './components/StatsCards.jsx'
import { useReactionGame } from './hooks/useReactionGame.js'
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
  return false
}

function App() {
  const {
    phase,
    reactionTime,
    startTest,
    restartTest,
    handlePanelInteraction,
    canKeyboardRestart,
  } = useReactionGame()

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

      if (canKeyboardRestart()) {
        restartTest()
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
    restartTest,
    canKeyboardRestart,
  ])

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Hero onStartTest={focusAndStart} />
        <GamePanel
          phase={phase}
          reactionTime={reactionTime}
          onStartTest={startTest}
          onRestartTest={restartTest}
          onPanelInteraction={handlePanelInteraction}
          panelRef={panelRef}
        />
        <StatsCards />
        <HowToPlay />
      </main>
      <Footer />
    </div>
  )
}

export default App
