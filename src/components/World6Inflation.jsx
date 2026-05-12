import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ITEMS = [
  {
    id: 'burger',
    emoji: '🍔',
    name: 'Burger',
    basePrice: 50,
    prices: { 0: 50, 5: 67, 10: 91, 15: 122, 20: 164 },
  },
  {
    id: 'toy',
    emoji: '🎮',
    name: 'Gaming Console',
    basePrice: 20000,
    prices: { 0: 20000, 5: 26800, 10: 35950, 15: 48200, 20: 64600 },
  },
  {
    id: 'college',
    emoji: '🎓',
    name: 'College Fees/yr',
    basePrice: 100000,
    prices: { 0: 100000, 5: 134000, 10: 179000, 15: 240000, 20: 321000 },
  },
  {
    id: 'house',
    emoji: '🏠',
    name: 'Apartment',
    basePrice: 5000000,
    prices: { 0: 5000000, 5: 6700000, 10: 8950000, 15: 12000000, 20: 16000000 },
  },
]

export default function World6Inflation({ onComplete }) {
  const [years, setYears] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [showComparison, setShowComparison] = useState(false)

  const cashValue = 100000
  const investedValue = Math.round(100000 * Math.pow(1.12, years))
  const inflationValue = Math.round(100000 * Math.pow(1.06, years))

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`
    if (price >= 1000) return `₹${(price / 1000).toFixed(1)}K`
    return `₹${price}`
  }

  return (
    <section className="world-bg-6 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#EF4444] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 6
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          The Inflation Monster! 🔥
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Inflation • Why money loses value
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Explainer */}
        <motion.div
          className="game-card p-8 mb-8 bg-red-50"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <motion.div
              className="text-8xl"
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔥
            </motion.div>
            <div>
              <div className="speech-bubble mb-4">
                <p className="font-fredoka text-xl">
                  "Inflation is like a monster that slowly EATS your money!<br/>
                  Even if you don't spend, ₹100 today buys LESS tomorrow!"
                </p>
              </div>
              <div className="bg-red-100 rounded-2xl p-4 border-2 border-red-300">
                <p className="font-fredoka text-xl text-red-600">
                  🇮🇳 India's average inflation: ~6% per year
                </p>
                <p className="text-gray-600 font-semibold mt-1">
                  Prices roughly DOUBLE every 12 years! 😱
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Price Time Machine */}
        <div className="game-card p-8 mb-8">
          <h3 className="font-fredoka text-2xl text-center mb-6">
            ⏰ Watch Prices Inflate Over Time!
          </h3>

          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-gray-600">Years from now</span>
              <span className="font-fredoka text-2xl text-[#EF4444]">+{years} years</span>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              step="5"
              value={years}
              onChange={e => setYears(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Today</span>
              <span>+5 yrs</span>
              <span>+10 yrs</span>
              <span>+15 yrs</span>
              <span>+20 yrs</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ITEMS.map(item => {
              const price = item.prices[years] || item.basePrice
              const increase = Math.round(((price - item.basePrice) / item.basePrice) * 100)
              return (
                <motion.div
                  key={item.id}
                  className="text-center bg-white rounded-2xl p-4 border-2 border-gray-200"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-4xl mb-2">{item.emoji}</div>
                  <div className="font-bold text-gray-600 text-sm mb-2">{item.name}</div>
                  <motion.div
                    key={years + item.id}
                    className="font-fredoka text-xl text-[#EF4444]"
                    initial={{ scale: 1.3, color: '#EF4444' }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {formatPrice(price)}
                  </motion.div>
                  {years > 0 && (
                    <div className="text-xs font-bold text-red-400 mt-1">
                      +{increase}% more! 📈
                    </div>
                  )}
                  {years === 0 && (
                    <div className="text-xs text-gray-400 mt-1">Current price</div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* The big question */}
        <motion.div
          className="game-card p-6 bg-orange-50 mb-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="font-fredoka text-3xl mb-3">
            💡 What happens to ₹1 Lakh over {years} years?
          </div>
          <motion.button
            className="fun-btn bg-[#FF6B35] text-white font-fredoka px-8 py-3 rounded-2xl text-lg"
            onClick={() => setShowComparison(true)}
            whileHover={{ scale: 1.05 }}
          >
            Show me! →
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showComparison && (
            <motion.div
              className="game-card p-8 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h3 className="font-fredoka text-2xl text-center mb-6">
                ₹1 Lakh comparison after {years} years
              </h3>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {[
                  {
                    emoji: '💵',
                    label: 'Cash in mattress',
                    value: cashValue,
                    realValue: Math.round(cashValue / Math.pow(1.06, years)),
                    color: '#EF4444',
                    bg: 'bg-red-50',
                    border: 'border-red-200',
                    note: `Real value only ${formatPrice(Math.round(cashValue / Math.pow(1.06, years)))} today!`,
                  },
                  {
                    emoji: '🏦',
                    label: 'Bank FD (7%/yr)',
                    value: Math.round(cashValue * Math.pow(1.07, years)),
                    realValue: Math.round(cashValue * Math.pow(1.07 / 1.06, years)),
                    color: '#3B82F6',
                    bg: 'bg-blue-50',
                    border: 'border-blue-200',
                    note: 'Barely beats inflation',
                  },
                  {
                    emoji: '📈',
                    label: 'Mutual Fund (12%/yr)',
                    value: investedValue,
                    realValue: Math.round(investedValue / Math.pow(1.06, years)),
                    color: '#4CAF50',
                    bg: 'bg-green-50',
                    border: 'border-green-200',
                    note: 'BEATS inflation handily!',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={`rounded-2xl p-5 border-2 text-center ${item.bg} ${item.border}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="text-4xl mb-2">{item.emoji}</div>
                    <div className="font-bold text-gray-600 text-sm mb-2">{item.label}</div>
                    <div className="font-fredoka text-2xl" style={{ color: item.color }}>
                      {formatPrice(item.value)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{item.note}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="bg-yellow-100 rounded-2xl p-5 border-2 border-yellow-300 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <p className="font-fredoka text-2xl text-gray-800">
                  🔑 Key Takeaway:
                </p>
                <p className="text-gray-700 font-semibold mt-2 text-lg">
                  "Money that sits still SHRINKS! Only investing helps your money GROW faster than inflation!"
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {showComparison && !completed && (
          <div className="text-center">
            <motion.button
              className="fun-btn bg-[#EF4444] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
              onClick={() => { setCompleted(true); onComplete() }}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              📉 Experience a Market Crash! →
            </motion.button>
          </div>
        )}

        {completed && (
          <motion.div
            className="game-card p-6 bg-orange-50 text-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="text-6xl mb-3">🔥</div>
            <h3 className="font-fredoka text-3xl text-[#EF4444]">World 6 Complete!</h3>
            <p className="text-gray-600 font-semibold">You understand Inflation! 💡</p>
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
