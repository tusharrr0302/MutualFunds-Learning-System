import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CRASH_STORY = [
  { emoji: '📈', label: 'Jan: Markets booming!', value: 100, color: '#4CAF50' },
  { emoji: '🤨', label: 'Feb: Small dip...', value: 92, color: '#FFD700' },
  { emoji: '😟', label: 'Mar: Crash begins!', value: 75, color: '#FF6B35' },
  { emoji: '😱', label: 'Apr: RED everywhere!', value: 55, color: '#EF4444' },
  { emoji: '💥', label: 'May: -45% crash!', value: 55, color: '#EF4444' },
]

const RECOVERY_STORY = [
  { emoji: '😰', label: 'Year 1: Still low', value: 58, color: '#FF6B35' },
  { emoji: '🤞', label: 'Year 2: Tiny recovery', value: 68, color: '#FFD700' },
  { emoji: '😊', label: 'Year 3: Recovering!', value: 82, color: '#4CAF50' },
  { emoji: '🎉', label: 'Year 4: New highs!', value: 105, color: '#4CAF50' },
  { emoji: '🚀', label: 'Year 5: 40% UP!', value: 140, color: '#4CAF50' },
]

export default function World7MarketCrash({ onComplete }) {
  const [phase, setPhase] = useState('intro') // intro | crash | choice | recovery | lesson
  const [crashStep, setCrashStep] = useState(0)
  const [choice, setChoice] = useState(null)
  const [recoveryStep, setRecoveryStep] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [shaking, setShaking] = useState(false)

  const startCrash = () => {
    setPhase('crash')
    let step = 0
    const run = () => {
      if (step >= CRASH_STORY.length) {
        setTimeout(() => setPhase('choice'), 500)
        return
      }
      setCrashStep(step)
      if (step >= 2) {
        setShaking(true)
        setTimeout(() => setShaking(false), 600)
      }
      step++
      setTimeout(run, 1000)
    }
    run()
  }

  const makeChoice = (c) => {
    setChoice(c)
    setPhase('recovery')
    let step = 0
    const run = () => {
      if (step >= RECOVERY_STORY.length) {
        setTimeout(() => setPhase('lesson'), 500)
        return
      }
      setRecoveryStep(step)
      step++
      setTimeout(run, 1200)
    }
    setTimeout(run, 500)
  }

  const currentCrash = CRASH_STORY[Math.min(crashStep, CRASH_STORY.length - 1)]
  const currentRecovery = RECOVERY_STORY[Math.min(recoveryStep, RECOVERY_STORY.length - 1)]

  const sellValue = 55 // sold at crash
  const stayValue = choice === 'stay' ? 140 : sellValue

  return (
    <section className="world-bg-7 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#EF4444] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 7
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          Market Crash Survival! 📉
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Patience • Emotional Control • Long-term Investing
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Intro */}
        {phase === 'intro' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-8 bg-orange-50">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <motion.div
                  className="text-8xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  😊
                </motion.div>
                <div>
                  <div className="speech-bubble mb-4">
                    <p className="font-fredoka text-xl">
                      "I invested ₹10,000 in a mutual fund.<br/>
                      It was growing nicely! Until... one day..."
                    </p>
                  </div>
                  <div className="bg-green-100 rounded-xl p-3 border-2 border-green-300">
                    <p className="font-fredoka text-lg">Portfolio value: <span className="text-[#4CAF50]">₹10,000 ✅</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                className="fun-btn bg-[#EF4444] text-white font-fredoka text-2xl px-12 py-5 rounded-2xl"
                onClick={startCrash}
                whileHover={{ scale: 1.05 }}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                💥 Watch the Market Crash!
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Crash */}
        {phase === 'crash' && (
          <motion.div
            className={shaking ? 'screen-shake' : ''}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="game-card p-8 mb-8">
              {/* Portfolio value bar */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-600">Portfolio Value</span>
                  <motion.span
                    key={crashStep}
                    className="font-fredoka text-2xl"
                    style={{ color: currentCrash?.color }}
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                  >
                    ₹{Math.round(10000 * (currentCrash?.value || 100) / 100).toLocaleString()}
                  </motion.span>
                </div>
                <div className="h-8 bg-gray-100 rounded-full overflow-hidden border-2 border-gray-200">
                  <motion.div
                    className="h-full rounded-full flex items-center pl-3"
                    style={{ background: currentCrash?.color || '#4CAF50' }}
                    animate={{ width: `${currentCrash?.value || 100}%` }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-white font-bold text-sm">
                      {currentCrash?.value}%
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-5 gap-2">
                {CRASH_STORY.map((item, i) => (
                  <motion.div
                    key={i}
                    className={`text-center p-2 rounded-xl border-2 transition-all ${
                      i <= crashStep ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={{
                      borderColor: i <= crashStep ? item.color : '#E5E7EB',
                      background: i <= crashStep ? `${item.color}20` : 'white',
                    }}
                    animate={i === crashStep ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <div className="text-xs font-bold text-gray-600">{item.label}</div>
                  </motion.div>
                ))}
              </div>

              {crashStep >= 4 && (
                <motion.div
                  className="mt-6 bg-red-100 rounded-2xl p-4 border-2 border-red-400 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="font-fredoka text-2xl text-red-600">
                    📉 CRASH! Portfolio dropped 45%!<br/>
                    ₹10,000 → ₹5,500
                  </p>
                  <p className="text-red-400 font-semibold mt-2">
                    RED everywhere! People are panicking!
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* Choice */}
        {phase === 'choice' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="game-card p-8 mb-8 bg-red-50">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">😰</div>
                <h3 className="font-fredoka text-3xl">The Big Decision!</h3>
                <p className="text-gray-600 font-semibold mt-2">
                  Markets crashed 45%. ₹10,000 is now ₹5,500. What do you do?
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.button
                  onClick={() => makeChoice('sell')}
                  className="game-card p-6 text-center bg-red-100 cursor-pointer hover:bg-red-200 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="text-5xl mb-3">😰</div>
                  <div className="font-fredoka text-xl text-red-600">SELL EVERYTHING!</div>
                  <div className="text-gray-600 font-semibold text-sm mt-2">
                    "I'm getting out before it gets worse!"
                  </div>
                </motion.button>

                <motion.button
                  onClick={() => makeChoice('stay')}
                  className="game-card p-6 text-center bg-green-100 cursor-pointer hover:bg-green-200 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="text-5xl mb-3">😌</div>
                  <div className="font-fredoka text-xl text-green-600">STAY INVESTED</div>
                  <div className="text-gray-600 font-semibold text-sm mt-2">
                    "Markets always recover. I'll wait!"
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recovery */}
        {phase === 'recovery' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-6">
              <h3 className="font-fredoka text-2xl text-center mb-6">
                ⏭️ Fast forward 5 years...
              </h3>

              {/* Recovery bar */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-600">Market Recovery</span>
                  <motion.span
                    key={recoveryStep}
                    className="font-fredoka text-2xl"
                    style={{ color: currentRecovery?.color }}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                  >
                    {currentRecovery?.value}% of original
                  </motion.span>
                </div>
                <div className="h-8 bg-gray-100 rounded-full overflow-hidden border-2 border-gray-200">
                  <motion.div
                    className="h-full rounded-full flex items-center pl-3"
                    style={{ background: currentRecovery?.color }}
                    animate={{ width: `${Math.min(currentRecovery?.value || 55, 100)}%` }}
                    transition={{ duration: 0.8 }}
                  >
                    <span className="text-white font-bold text-sm">
                      ₹{Math.round(10000 * (currentRecovery?.value || 55) / 100).toLocaleString()}
                    </span>
                  </motion.div>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {RECOVERY_STORY.map((item, i) => (
                  <motion.div
                    key={i}
                    className={`text-center p-2 rounded-xl border-2 transition-all ${
                      i <= recoveryStep ? 'opacity-100' : 'opacity-30'
                    }`}
                    style={{
                      borderColor: i <= recoveryStep ? item.color : '#E5E7EB',
                      background: i <= recoveryStep ? `${item.color}20` : 'white',
                    }}
                  >
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <div className="text-xs font-bold text-gray-600">{item.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Lesson */}
        {phase === 'lesson' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="game-card p-8 mb-6">
              <div className="text-center mb-8">
                <div className="text-6xl mb-3">
                  {choice === 'stay' ? '🎉' : '😢'}
                </div>
                <h3 className="font-fredoka text-3xl">
                  {choice === 'stay' ? 'Smart move!' : 'Costly mistake!'}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className={`rounded-2xl p-5 border-2 text-center ${
                  choice === 'sell' ? 'bg-red-100 border-red-400 ring-4 ring-red-300' : 'bg-red-50 border-red-200 opacity-70'
                }`}>
                  <div className="text-4xl mb-2">😰</div>
                  <div className="font-fredoka text-xl text-red-600">You Sold</div>
                  <div className="font-fredoka text-3xl text-red-500">₹5,500</div>
                  <div className="text-sm text-red-400 font-bold">Lost ₹4,500 forever</div>
                </div>

                <div className={`rounded-2xl p-5 border-2 text-center ${
                  choice === 'stay' ? 'bg-green-100 border-green-400 ring-4 ring-green-300' : 'bg-green-50 border-green-200 opacity-70'
                }`}>
                  <div className="text-4xl mb-2">😌</div>
                  <div className="font-fredoka text-xl text-green-600">Stayed Invested</div>
                  <div className="font-fredoka text-3xl text-green-500">₹14,000</div>
                  <div className="text-sm text-green-400 font-bold">40% profit! 🚀</div>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { emoji: '🌊', insight: 'Markets go up and down — this is NORMAL!' },
                  { emoji: '⏰', insight: 'Time in the market beats timing the market' },
                  { emoji: '😌', insight: 'Staying calm during crashes is the #1 investing skill' },
                  { emoji: '📈', insight: 'In the long run, markets have ALWAYS recovered and grown' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-blue-50 rounded-xl p-3 border-l-4 border-blue-400 font-semibold text-gray-700 flex gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <span className="text-xl">{item.emoji}</span>
                    <span>{item.insight}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {!completed && (
              <div className="text-center">
                <motion.button
                  className="fun-btn bg-[#FF6B35] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
                  onClick={() => { setCompleted(true); onComplete() }}
                  whileHover={{ scale: 1.05 }}
                >
                  🍕 The Pizza Ending! →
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
