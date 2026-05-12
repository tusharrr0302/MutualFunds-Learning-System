import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FRIENDS = [
  { id: 'ayaan', name: 'Ayaan', emoji: '👦', amount: 1000 },
  { id: 'riya', name: 'Riya', emoji: '👧', amount: 800 },
  { id: 'kabir', name: 'Kabir', emoji: '🧒', amount: 1200 },
  { id: 'meera', name: 'Meera', emoji: '👩', amount: 600 },
  { id: 'vivaan', name: 'Vivaan', emoji: '👱', amount: 900 },
]

const SPORTS = [
  { id: 'cricket', name: 'Cricket', emoji: '🏏', color: '#FF6B35' },
  { id: 'football', name: 'Football', emoji: '⚽', color: '#7C3AED' },
  { id: 'basketball', name: 'Basketball', emoji: '🏀', color: '#EF4444' },
  { id: 'badminton', name: 'Badminton', emoji: '🏸', color: '#4CAF50' },
]

const EVENTS = [
  { sport: 'football', change: 40, label: '⚽ Football World Cup Boom!', good: true },
  { sport: 'cricket', change: -30, label: '🏏 Cricket scandal! Team loses', good: false },
  { sport: 'badminton', change: 35, label: '🏸 Badminton star goes viral!', good: true },
  { sport: 'basketball', change: -20, label: '🏀 Basketball season cancelled', good: false },
]

export default function World4MutualFunds({ onComplete }) {
  const [phase, setPhase] = useState('story') // story | pool | diversify | game | result
  const [allocations, setAllocations] = useState({ cricket: 25, football: 25, basketball: 25, badminton: 25 })
  const [eventLog, setEventLog] = useState([])
  const [portfolioValue, setPortfolioValue] = useState(4500)
  const [riskScore, setRiskScore] = useState(50)
  const [divScore, setDivScore] = useState(50)
  const [gameRunning, setGameRunning] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [currentEvent, setCurrentEvent] = useState(null)
  const [poolFilled, setPoolFilled] = useState(0)
  const [coinAnimations, setCoinAnimations] = useState([])

  const totalAlloc = Object.values(allocations).reduce((a, b) => a + b, 0)

  const updateAllocation = (sportId, value) => {
    const others = SPORTS.filter(s => s.id !== sportId)
    const remaining = 100 - value
    const newAllocs = { ...allocations, [sportId]: value }
    const otherTotal = others.reduce((a, s) => a + allocations[s.id], 0)
    if (otherTotal > 0) {
      others.forEach(s => {
        newAllocs[s.id] = Math.round((allocations[s.id] / otherTotal) * remaining)
      })
    } else {
      const perOther = Math.floor(remaining / others.length)
      others.forEach(s => { newAllocs[s.id] = perOther })
    }
    setAllocations(newAllocs)

    // Calculate diversification score
    const vals = Object.values(newAllocs)
    const maxV = Math.max(...vals)
    const divS = Math.round(100 - (maxV - 25) * 2)
    setDivScore(Math.max(0, Math.min(100, divS)))
  }

  const startGame = () => {
    setGameRunning(true)
    setEventLog([])
    let value = 4500
    let eIdx = 0

    const run = () => {
      if (eIdx >= EVENTS.length) {
        setPortfolioValue(value)
        setGameRunning(false)
        setPhase('result')
        return
      }
      const ev = EVENTS[eIdx]
      const sportAlloc = allocations[ev.sport] / 100
      const impact = value * sportAlloc * (ev.change / 100)
      value = Math.round(value + impact)
      setPortfolioValue(value)
      setCurrentEvent(ev)
      setEventLog(prev => [...prev, { ...ev, impact: Math.round(impact), newValue: value }])
      eIdx++
      setTimeout(run, 1800)
    }
    setTimeout(run, 500)
  }

  const fillPool = () => {
    FRIENDS.forEach((friend, i) => {
      setTimeout(() => {
        setPoolFilled(prev => prev + 1)
        const coin = { id: `${friend.id}-${Date.now()}`, x: 20 + Math.random() * 60 }
        setCoinAnimations(prev => [...prev, coin])
        setTimeout(() => setCoinAnimations(prev => prev.filter(c => c.id !== coin.id)), 1200)
      }, i * 400)
    })
  }

  return (
    <section className="world-bg-4 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#4CAF50] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 4
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          Mutual Funds Save the Day! 🏦
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Mutual Funds • Fund Manager • Diversification
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Story Phase */}
        {phase === 'story' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Hero entrance */}
            <motion.div
              className="game-card p-8 mb-8 bg-gradient-to-br from-green-50 to-blue-50"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="text-8xl mb-3"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🧑‍💼
                </motion.div>
                <div className="speech-bubble mx-auto max-w-lg">
                  <p className="font-fredoka text-xl">
                    "Instead of investing alone and guessing... 
                    what if EVERYONE pools their money together and 
                    I — a professional — invest it wisely?" 💪
                  </p>
                </div>
                <p className="mt-4 text-[#4CAF50] font-fredoka text-2xl">
                  Meet the Fund Manager! 🏆
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { emoji: '👥', title: '1000+ People', desc: 'All contribute small amounts' },
                  { emoji: '🏊', title: 'Giant Money Pool', desc: 'Combined = Much more power!' },
                  { emoji: '🧑‍💼', title: 'Expert Invests', desc: 'Professional makes smart choices' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-2xl p-4 text-center border-2 border-green-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="text-4xl mb-2">{item.emoji}</div>
                    <div className="font-fredoka text-lg">{item.title}</div>
                    <div className="text-gray-500 text-sm font-semibold">{item.desc}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="text-center">
              <motion.button
                className="fun-btn bg-[#4CAF50] text-white font-fredoka text-2xl px-12 py-5 rounded-2xl"
                onClick={() => { setPhase('pool'); fillPool() }}
                whileHover={{ scale: 1.05 }}
              >
                🏊 Fill the Money Pool! →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Pool Phase */}
        {phase === 'pool' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-8">
              <h3 className="font-fredoka text-2xl text-center mb-6">
                💰 Friends are contributing to the Mutual Fund!
              </h3>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {FRIENDS.map((friend, i) => (
                  <motion.div
                    key={friend.id}
                    className={`text-center p-4 rounded-2xl border-3 transition-all ${
                      poolFilled > i
                        ? 'bg-green-100 border-green-400'
                        : 'bg-gray-50 border-gray-200 opacity-50'
                    }`}
                    animate={poolFilled > i ? { scale: [1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-4xl mb-1">{friend.emoji}</div>
                    <div className="font-bold text-sm">{friend.name}</div>
                    <div className="text-[#4CAF50] font-fredoka">₹{friend.amount}</div>
                    {poolFilled > i && <div className="text-green-500 text-lg mt-1">✅</div>}
                  </motion.div>
                ))}
              </div>

              {/* Pool visualization */}
              <div className="relative bg-blue-50 rounded-3xl border-4 border-blue-300 h-32 overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-400 to-blue-300 flex items-center justify-center"
                  animate={{ height: `${(poolFilled / FRIENDS.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                >
                  {poolFilled > 0 && (
                    <div className="font-fredoka text-white text-xl">
                      ₹{FRIENDS.slice(0, poolFilled).reduce((a, f) => a + f.amount, 0).toLocaleString()} 💧
                    </div>
                  )}
                </motion.div>
                <AnimatePresence>
                  {coinAnimations.map(coin => (
                    <motion.div
                      key={coin.id}
                      className="absolute text-2xl"
                      style={{ left: `${coin.x}%`, bottom: '100%' }}
                      initial={{ y: 0, opacity: 1 }}
                      animate={{ y: 100, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1 }}
                    >
                      🪙
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {poolFilled >= FRIENDS.length && (
                <motion.div className="text-center mt-6">
                  <p className="font-fredoka text-xl text-[#4CAF50] mb-4">
                    🎉 Pool filled! Now let's learn DIVERSIFICATION!
                  </p>
                  <motion.button
                    className="fun-btn bg-[#FF6B35] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
                    onClick={() => setPhase('diversify')}
                    whileHover={{ scale: 1.05 }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    🏏 Learn Diversification →
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Diversify Phase */}
        {phase === 'diversify' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-8 bg-orange-50">
              <h3 className="font-fredoka text-2xl text-center mb-6">
                🏏 The Sports Analogy!
              </h3>

              {/* Bad example */}
              <motion.div
                className="bg-red-50 rounded-2xl p-5 border-2 border-red-300 mb-4"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">❌</span>
                  <div>
                    <div className="font-fredoka text-xl text-red-600 mb-2">
                      Bad Coach: Buys ONLY cricket bats!
                    </div>
                    <p className="text-gray-600 font-semibold">
                      If cricket becomes unpopular... 💥 EVERYTHING crashes!
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {Array(8).fill('🏏').map((e, i) => (
                    <span key={i} className="text-2xl">{e}</span>
                  ))}
                  <span className="text-gray-400 font-bold">→ cricket crashes →</span>
                  <span className="text-3xl">💔</span>
                </div>
              </motion.div>

              {/* Good example */}
              <motion.div
                className="bg-green-50 rounded-2xl p-5 border-2 border-green-300 mb-6"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">✅</span>
                  <div>
                    <div className="font-fredoka text-xl text-green-600 mb-2">
                      Smart Coach: Buys from ALL sports!
                    </div>
                    <p className="text-gray-600 font-semibold">
                      If cricket fails, others survive! 🛡️
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3 flex-wrap items-center">
                  {['🏏', '⚽', '🏀', '🏸', '🎾', '🏒'].map((e, i) => (
                    <span key={i} className="text-2xl">{e}</span>
                  ))}
                  <span className="text-gray-400 font-bold">→ cricket crashes →</span>
                  <span className="text-3xl">😊</span>
                  <span className="font-bold text-green-600">Still safe!</span>
                </div>
              </motion.div>

              <div className="bg-yellow-100 rounded-2xl p-4 border-2 border-yellow-300 text-center">
                <p className="font-fredoka text-2xl">
                  🎯 This is called <span className="text-[#FF6B35]">DIVERSIFICATION!</span>
                </p>
                <p className="text-gray-600 font-semibold mt-1">
                  "Don't put all your eggs in one basket!" 🧺
                </p>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                className="fun-btn bg-[#4CAF50] text-white font-fredoka text-2xl px-12 py-5 rounded-2xl"
                onClick={() => setPhase('game')}
                whileHover={{ scale: 1.05 }}
              >
                🎮 Be the Fund Manager! →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Game Phase */}
        {phase === 'game' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-fredoka text-2xl">
                  🧑‍💼 You are the Fund Manager!
                </h3>
                <div className="text-right">
                  <div className="font-fredoka text-3xl text-[#4CAF50]">
                    ₹{portfolioValue.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500 font-bold">Portfolio Value</div>
                </div>
              </div>

              {/* Allocate money */}
              <p className="font-semibold text-gray-600 mb-4">
                Allocate the ₹4,500 pool across sports:
              </p>

              {SPORTS.map(sport => (
                <div key={sport.id} className="mb-4">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{sport.emoji}</span>
                      <span className="font-bold">{sport.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-fredoka text-lg" style={{ color: sport.color }}>
                        {allocations[sport.id]}%
                      </span>
                      <span className="text-gray-400 text-sm">
                        (₹{Math.round(4500 * allocations[sport.id] / 100)})
                      </span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="70"
                    value={allocations[sport.id]}
                    onChange={e => updateAllocation(sport.id, Number(e.target.value))}
                    className="w-full"
                    disabled={gameRunning}
                    style={{ accentColor: sport.color }}
                  />
                </div>
              ))}

              {/* Scores */}
              <div className="grid grid-cols-2 gap-4 mt-4 mb-6">
                <div className="bg-green-50 rounded-2xl p-3 text-center border-2 border-green-200">
                  <div className="font-fredoka text-3xl" style={{
                    color: divScore > 70 ? '#4CAF50' : divScore > 40 ? '#FFD700' : '#EF4444'
                  }}>
                    {divScore}%
                  </div>
                  <div className="text-xs font-bold text-gray-500">Diversification Score</div>
                  <div className="text-xs text-gray-400">
                    {divScore > 70 ? '🛡️ Well diversified!' : divScore > 40 ? '⚠️ Moderate risk' : '🚨 Too concentrated!'}
                  </div>
                </div>
                <div className="bg-orange-50 rounded-2xl p-3 text-center border-2 border-orange-200">
                  <div className="font-fredoka text-3xl text-[#FF6B35]">
                    {Object.keys(allocations).filter(k => allocations[k] > 5).length}
                  </div>
                  <div className="text-xs font-bold text-gray-500">Sports Invested</div>
                  <div className="text-xs text-gray-400">
                    {Object.keys(allocations).filter(k => allocations[k] > 5).length >= 4 ? '✅ All 4 sports!' : 'Try to cover more!'}
                  </div>
                </div>
              </div>

              {!gameRunning && (
                <motion.button
                  className="fun-btn w-full bg-[#4CAF50] text-white font-fredoka text-xl py-4 rounded-2xl"
                  onClick={startGame}
                  whileHover={{ scale: 1.02 }}
                >
                  ⚡ Simulate Random Events!
                </motion.button>
              )}

              {/* Event log */}
              <AnimatePresence>
                {eventLog.map((ev, i) => (
                  <motion.div
                    key={i}
                    className={`mt-3 p-3 rounded-xl border-2 font-bold ${
                      ev.good ? 'bg-green-50 border-green-300 text-green-700' : 'bg-red-50 border-red-300 text-red-700'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {ev.label} | Impact: {ev.impact > 0 ? '+' : ''}₹{ev.impact} → Total: ₹{ev.newValue.toLocaleString()}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Result Phase */}
        {phase === 'result' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="game-card p-8 text-center mb-6">
              <div className="text-7xl mb-4">
                {portfolioValue >= 4500 ? '🎉' : portfolioValue >= 4000 ? '😐' : '😰'}
              </div>
              <h3 className="font-fredoka text-4xl mb-2">
                {portfolioValue >= 4500 ? 'Great diversification!' :
                 portfolioValue >= 4000 ? 'Not bad!' : 'More diversification needed!'}
              </h3>
              <div className="font-fredoka text-5xl text-[#4CAF50] mb-2">
                ₹{portfolioValue.toLocaleString()}
              </div>
              <p className="text-gray-500 font-semibold mb-6">
                Final portfolio value (started with ₹4,500)
              </p>

              <div className="bg-green-50 rounded-2xl p-5 border-2 border-green-200 mb-6">
                <p className="font-fredoka text-xl">✅ Key Learning:</p>
                <p className="text-gray-700 font-semibold mt-2">
                  Spreading money across different investments (diversification)
                  helps protect against any single one failing!
                </p>
              </div>

              {!completed && (
                <motion.button
                  className="fun-btn bg-[#4CAF50] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
                  onClick={() => { setCompleted(true); onComplete() }}
                  whileHover={{ scale: 1.05 }}
                >
                  💰 Learn about SIPs! →
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
