import { useState, useEffect, useRef } from 'react'
import NavBar from './components/NavBar'
import HeroScreen from './components/HeroScreen'
import World1Ownership from './components/World1Ownership'
import World2Shares from './components/World2Shares'
import World3StockMarket from './components/World3StockMarket'
import World4MutualFunds from './components/World4MutualFunds'
import World5SIP from './components/World5SIP'
import World6Inflation from './components/World6Inflation'
import World7MarketCrash from './components/World7MarketCrash'
import World8Pizza from './components/World8Pizza'
import FinalCelebration from './components/FinalCelebration'

const SECTIONS = [
  { id: 'hero', label: '🌟 Dream', emoji: '🌟' },
  { id: 'world1', label: '🏭 Ownership', emoji: '🏭' },
  { id: 'world2', label: '📊 Shares', emoji: '📊' },
  { id: 'world3', label: '📈 Stock Market', emoji: '📈' },
  { id: 'world4', label: '🏦 Mutual Funds', emoji: '🏦' },
  { id: 'world5', label: '💰 SIPs', emoji: '💰' },
  { id: 'world6', label: '🔥 Inflation', emoji: '🔥' },
  { id: 'world7', label: '📉 Market Crash', emoji: '📉' },
  { id: 'world8', label: '🍕 Pizza Ending', emoji: '🍕' },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [completedWorlds, setCompletedWorlds] = useState(new Set())
  const sectionRefs = useRef({})

  useEffect(() => {
    const observers = {}
    SECTIONS.forEach(({ id }) => {
      const el = sectionRefs.current[id]
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { threshold: 0.3 }
      )
      observer.observe(el)
      observers[id] = observer
    })
    return () => {
      Object.values(observers).forEach(obs => obs.disconnect())
    }
  }, [])

  const scrollToSection = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth' })
  }

  const completeWorld = (worldId) => {
    setCompletedWorlds(prev => new Set([...prev, worldId]))
  }

  return (
    <div className="min-h-screen bg-[#FFF8EE] overflow-x-hidden">
      <NavBar
        sections={SECTIONS}
        activeSection={activeSection}
        completedWorlds={completedWorlds}
        onNavClick={scrollToSection}
      />

      <div ref={el => sectionRefs.current['hero'] = el}>
        <HeroScreen onStart={() => scrollToSection('world1')} />
      </div>

      <div ref={el => sectionRefs.current['world1'] = el}>
        <World1Ownership onComplete={() => completeWorld('world1')} />
      </div>

      <div ref={el => sectionRefs.current['world2'] = el}>
        <World2Shares onComplete={() => completeWorld('world2')} />
      </div>

      <div ref={el => sectionRefs.current['world3'] = el}>
        <World3StockMarket onComplete={() => completeWorld('world3')} />
      </div>

      <div ref={el => sectionRefs.current['world4'] = el}>
        <World4MutualFunds onComplete={() => completeWorld('world4')} />
      </div>

      <div ref={el => sectionRefs.current['world5'] = el}>
        <World5SIP onComplete={() => completeWorld('world5')} />
      </div>

      <div ref={el => sectionRefs.current['world6'] = el}>
        <World6Inflation onComplete={() => completeWorld('world6')} />
      </div>

      <div ref={el => sectionRefs.current['world7'] = el}>
        <World7MarketCrash onComplete={() => completeWorld('world7')} />
      </div>

      <div ref={el => sectionRefs.current['world8'] = el}>
        <World8Pizza onComplete={() => completeWorld('world8')} />
      </div>

      <FinalCelebration completedWorlds={completedWorlds} totalWorlds={8} />
    </div>
  )
}
