import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STOCKS = [
  { id: 'aarav', name: "Aarav's Toys", emoji: '🎲', trend: 'up', change: '+24%', color: '#4CAF50' },
  { id: 'rocket', name: 'RocketBikes', emoji: '🚲', trend: 'up', change: '+18%', color: '#4CAF50' },
  { id: 'sunny', name: 'Sunny Snacks', emoji: '🍪', trend: 'crash', change: '-35%', color: '#EF4444' },
  { id: 'crypto', name: 'CryptoMoon', emoji: '🌙', trend: 'crash', change: '-67%', color: '#EF4444' },
  { id: 'edu', name: 'EduWorld', emoji: '📚', trend: 'up', change: '+12%', color: '#4CAF50' },
  { id: 'fashion', name: 'FastFashion', emoji: '👗', trend: 'crash', change: '-41%', color: '#EF4444' },
]

const CHAOS_ITEMS = ['📊', '❓', '💸', '📉', '📈', '⚡', '🔮', '❗', '🎰']

export default function World3StockMarket({ onComplete }) {
  const [phase, setPhase] = useState('intro') // intro | game | result
  const [timeLeft, setTimeLeft] = useState(15)
  const [picked, setPicked] = useState([])
  const [shaking, setShaking] = useState(false)
  const [chaosItems, setChaosItems] = useState([])
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const items = CHAOS_ITEMS.map((emoji, i) => ({
      emoji,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 10,
      delay: i * 0.5,
    }))
    setChaosItems(items)
  }, [])

  useEffect(() => {
    if (phase !== 'game') return
    if (timeLeft <= 0) {
      setPhase('result')
      return
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000)
    return () => clearTimeout(timer)
  }, [phase, timeLeft])

  const pickStock = useCallback((stock) => {
    if (picked.includes(stock.id) || picked.length >= 3) return
    setPicked(prev => [...prev, stock.id])
    if (stock.trend === 'crash') {
      setShaking(true)
      setTimeout(() => setShaking(false), 600)
    }
  }, [picked])

  const goodPicks = picked.filter(id => STOCKS.find(s => s.id === id)?.trend === 'up').length
  const badPicks = picked.filter(id => STOCKS.find(s => s.id === id)?.trend === 'crash').length

  return (
    <section className="world-bg-3 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#EF4444] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 3
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          Stock Market Chaos! 📈
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Why picking stocks is HARD
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Intro */}
        {phase === 'intro' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="game-card p-8 mb-8 bg-red-50 relative overflow-hidden">
              {/* Chaos floating elements */}
              {chaosItems.map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute text-3xl opacity-30 select-none pointer-events-none"
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 360],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: item.delay,
                  }}
                >
                  {item.emoji}
                </motion.div>
              ))}

              <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                <motion.div
                  className="text-7xl"
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  😰
                </motion.div>
                <div>
                  <div className="speech-bubble mb-4">
                    <p className="font-fredoka text-xl">
                      "I'm Rohan! I want to invest in stocks but...<br/>
                      THIS IS SO CONFUSING! 😵"
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      '❓ Which company is safe?',
                      '📈 Which stock will grow?',
                      '💸 What if I lose money?',
                      '🎰 Is it just gambling?',
                    ].map(q => (
                      <motion.div
                        key={q}
                        className="bg-white rounded-full px-4 py-2 text-sm font-bold border-2 border-red-200"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.5 + Math.random(), repeat: Infinity }}
                      >
                        {q}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="font-fredoka text-2xl mb-6 text-gray-700">
                Think you can pick winning stocks? 🤔
              </p>
              <motion.button
                className="fun-btn bg-[#EF4444] text-white font-fredoka text-2xl px-12 py-5 rounded-2xl"
                onClick={() => setPhase('game')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⚡ Start the 15-Second Challenge!
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Game Phase */}
        {phase === 'game' && (
          <motion.div
            className={shaking ? 'screen-shake' : ''}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {/* Timer */}
            <div className="text-center mb-6">
              <motion.div
                className={`inline-block font-fredoka text-5xl px-8 py-4 rounded-2xl ${
                  timeLeft <= 5 ? 'bg-red-100 text-red-500' : 'bg-orange-100 text-[#FF6B35]'
                }`}
                animate={timeLeft <= 5 ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                ⏱️ {timeLeft}s
              </motion.div>
              <p className="font-bold text-gray-500 mt-2">
                Pick up to 3 stocks! ({picked.length}/3 picked)
              </p>
            </div>

            {/* Stock cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              {STOCKS.map((stock) => {
                const isPicked = picked.includes(stock.id)
                return (
                  <motion.button
                    key={stock.id}
                    onClick={() => pickStock(stock)}
                    className={`game-card p-4 text-center cursor-pointer transition-all ${
                      isPicked ? 'opacity-60 scale-95' : ''
                    }`}
                    whileHover={!isPicked ? { scale: 1.05, rotate: Math.random() > 0.5 ? 1 : -1 } : {}}
                    whileTap={!isPicked ? { scale: 0.95 } : {}}
                    disabled={isPicked || picked.length >= 3}
                  >
                    <div className="text-5xl mb-2">{stock.emoji}</div>
                    <div className="font-fredoka text-base leading-tight">{stock.name}</div>
                    {!isPicked && (
                      <motion.div
                        className="mt-2 text-gray-400 text-xs font-bold"
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        ??? %
                      </motion.div>
                    )}
                    {isPicked && (
                      <div className="mt-2 font-fredoka text-base" style={{ color: stock.color }}>
                        {stock.change}
                      </div>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* Result Phase */}
        {phase === 'result' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="game-card p-8 mb-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">
                  {goodPicks > badPicks ? '🎉' : goodPicks === badPicks ? '😐' : '😰'}
                </div>
                <h3 className="font-fredoka text-3xl">
                  {goodPicks > badPicks ? 'Not bad!' :
                   goodPicks === badPicks ? 'Mixed results!' : 'Ouch! That hurt!'}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {STOCKS.map(stock => {
                  const wasPicked = picked.includes(stock.id)
                  return (
                    <motion.div
                      key={stock.id}
                      className={`p-3 rounded-2xl border-2 ${
                        wasPicked
                          ? stock.trend === 'up'
                            ? 'bg-green-100 border-green-400'
                            : 'bg-red-100 border-red-400'
                          : 'bg-gray-50 border-gray-200 opacity-60'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: wasPicked ? 1 : 0.5, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{stock.emoji}</span>
                        <div>
                          <div className="font-bold text-sm">{stock.name}</div>
                          <div className="font-fredoka" style={{ color: stock.color }}>
                            {stock.change}
                          </div>
                        </div>
                        {wasPicked && (
                          <div className="ml-auto text-xl">
                            {stock.trend === 'up' ? '✅' : '💥'}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Rohan's revelation */}
              <div className="bg-blue-50 rounded-2xl p-5 border-2 border-blue-200">
                <div className="flex items-start gap-3">
                  <span className="text-4xl">😌</span>
                  <div className="speech-bubble">
                    <p className="font-fredoka text-lg">
                      "This is TOO hard alone! I need a smarter way to invest!" 
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key insight */}
            <motion.div
              className="game-card p-6 bg-gradient-to-br from-red-50 to-orange-50 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="font-fredoka text-2xl text-center mb-3">💡 What you just learned:</h3>
              <div className="space-y-2">
                {[
                  '🎲 Stock picking feels like guessing — even experts get it wrong!',
                  '📊 You need INFORMATION, TIME, and EXPERTISE to pick well',
                  '😰 Picking wrong stocks can mean LOSING real money',
                  '🤔 There has to be a BETTER way for regular people...',
                ].map((insight, i) => (
                  <motion.div
                    key={i}
                    className="bg-white rounded-xl p-3 font-semibold text-gray-700 border-l-4 border-[#FF6B35]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.2 }}
                  >
                    {insight}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {!completed && (
              <div className="text-center">
                <motion.button
                  className="fun-btn bg-[#4CAF50] text-white font-fredoka text-2xl px-12 py-5 rounded-2xl"
                  onClick={() => { setCompleted(true); onComplete() }}
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  🏦 Discover Mutual Funds →
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
