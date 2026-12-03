import Footer from './components/Footer.jsx'
import GamePanel from './components/GamePanel.jsx'
import Hero from './components/Hero.jsx'
import HowToPlay from './components/HowToPlay.jsx'
import Navbar from './components/Navbar.jsx'
import StatsCards from './components/StatsCards.jsx'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Hero />
        <GamePanel />
        <StatsCards />
        <HowToPlay />
      </main>
      <Footer />
    </div>
  )
}

export default App
