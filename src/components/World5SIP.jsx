import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MONTHLY = 500
const BANK_RATE = 0.04
const FUND_RATE = 0.12

function calculateGrowth(age, choice) {
  const years = Math.max(0, age - 15)
  const months = years * 12
  const rate = choice === 'spend' ? 0 : choice === 'bank' ? BANK_RATE / 12 : FUND_RATE / 12
  if (choice === 'spend') return 0
  let total = 0
  for (let i = 0; i < months; i++) {
    total = (total + MONTHLY) * (1 + rate)
  }
  return Math.round(total)
}

const AGE_EMOJIS = {
  15: { plant: '🌱', label: 'Just starting!' },
  20: { plant: '🌿', label: 'Growing nicely!' },
  25: { plant: '🌳', label: 'A real tree!' },
  30: { plant: '🌲', label: 'Forest forming!' },
  35: { plant: '🌲🌲', label: 'Multiple trees!' },
  40: { plant: '🌲🌲🌲', label: 'Financial forest!' },
}

export default function World5SIP({ onComplete }) {
  const [choice, setChoice] = useState(null)
  const [age, setAge] = useState(15)
  const [completed, setCompleted] = useState(false)

  const bankValue = calculateGrowth(age, 'bank')
  const fundValue = calculateGrowth(age, choice === 'fund' ? 'fund' : 'bank')
  const spendValue = 0

  const ageInfo = AGE_EMOJIS[Math.round(age / 5) * 5] || AGE_EMOJIS[40]
  const years = age - 15
  const months = years * 12

  const displayValue = choice === 'spend' ? 0 : choice === 'bank' ? bankValue : calculateGrowth(age, 'fund')

  return (
    <section className="world-bg-5 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#4CAF50] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 5
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          SIPs & Compounding Magic! 💰
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: SIP • Compounding • Long-term Investing
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Setup */}
        <motion.div
          className="game-card p-8 mb-8 bg-green-50"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <motion.div
              className="text-7xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              👦
            </motion.div>
            <div className="flex-1">
              <div className="speech-bubble mb-4">
                <p className="font-fredoka text-xl">
                  "I get ₹500 pocket money every month!<br/>
                  What should I do with it? 🤔"
                </p>
              </div>
              <div className="bg-yellow-100 rounded-2xl p-4 border-2 border-yellow-300">
                <p className="font-fredoka text-lg">
                  💡 <span className="text-[#FF6B35]">SIP</span> = Systematic Investment Plan
                </p>
                <p className="text-gray-600 font-semibold">
                  Invest a SMALL amount EVERY MONTH — automatically!
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Choice buttons */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { id: 'spend', emoji: '🍕🎮🍦', label: 'Spend it all!', sub: 'Fun now, nothing later', color: '#EF4444', bg: 'bg-red-50' },
            { id: 'bank', emoji: '🏦', label: 'Save in Bank', sub: '4% interest yearly', color: '#3B82F6', bg: 'bg-blue-50' },
            { id: 'fund', emoji: '📈', label: 'Invest via SIP', sub: '12% return yearly', color: '#4CAF50', bg: 'bg-green-50' },
          ].map(opt => (
            <motion.button
              key={opt.id}
              onClick={() => setChoice(opt.id)}
              className={`game-card p-6 text-center cursor-pointer transition-all ${opt.bg} ${
                choice === opt.id ? 'ring-4 ring-offset-2' : ''
              }`}
              style={choice === opt.id ? { ringColor: opt.color, borderColor: opt.color } : {}}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="text-5xl mb-3">{opt.emoji}</div>
              <div className="font-fredoka text-xl" style={{ color: opt.color }}>{opt.label}</div>
              <div className="text-gray-500 text-sm font-semibold mt-1">{opt.sub}</div>
              {choice === opt.id && (
                <motion.div
                  className="mt-2 text-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                >
                  ✅ Selected!
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Time machine */}
        {choice && (
          <motion.div
            className="game-card p-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-fredoka text-2xl text-center mb-6">
              ⏰ Time Machine — Drag to the future!
            </h3>

            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-bold text-gray-600">Your Age</span>
                <span className="font-fredoka text-2xl text-[#FF6B35]">
                  {Math.round(age)} years old
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="40"
                step="1"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Age 15 (Start)</span>
                <span>Age 25</span>
                <span>Age 40</span>
              </div>
            </div>

            {/* Plant visualization */}
            <div className="text-center mb-6">
              <motion.div
                key={Math.round(age / 5)}
                className="text-8xl"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring' }}
              >
                {choice === 'spend' ? '😅' :
                 age <= 17 ? '🌱' :
                 age <= 22 ? '🌿' :
                 age <= 28 ? '🌳' : '🌲🌲🌲'}
              </motion.div>
              <div className="font-fredoka text-lg text-gray-600 mt-2">
                {choice === 'spend'
                  ? 'All spent, nothing to show! 😢'
                  : ageInfo?.label || 'Growing!'}
              </div>
            </div>

            {/* Value display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 rounded-2xl p-4 text-center border-2 border-red-200">
                <div className="text-2xl mb-1">🍕</div>
                <div className="font-fredoka text-2xl text-red-500">₹0</div>
                <div className="text-xs font-bold text-gray-500">If spent all</div>
                <div className="text-xs text-gray-400">Nothing saved!</div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 text-center border-2 border-blue-200">
                <div className="text-2xl mb-1">🏦</div>
                <motion.div
                  key={age + 'bank'}
                  className="font-fredoka text-2xl text-blue-500"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                >
                  ₹{bankValue.toLocaleString()}
                </motion.div>
                <div className="text-xs font-bold text-gray-500">Bank (4% p.a.)</div>
                <div className="text-xs text-gray-400">{years} years × ₹500/month</div>
              </div>

              <div className={`rounded-2xl p-4 text-center border-2 ${
                choice === 'fund' ? 'bg-green-100 border-green-400 scale-105 shadow-lg' : 'bg-green-50 border-green-200'
              }`}>
                <div className="text-2xl mb-1">📈</div>
                <motion.div
                  key={age + 'fund'}
                  className="font-fredoka text-2xl text-green-600"
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                >
                  ₹{calculateGrowth(age, 'fund').toLocaleString()}
                </motion.div>
                <div className="text-xs font-bold text-gray-500">Mutual Fund (12% p.a.)</div>
                <div className="text-xs text-gray-400">SIP for {years} years</div>
              </div>
            </div>

            {/* Compounding insight */}
            {age >= 30 && choice === 'fund' && (
              <motion.div
                className="bg-yellow-100 rounded-2xl p-4 border-2 border-yellow-300 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="font-fredoka text-xl">
                  🤯 Mind-blowing: Mutual fund gives{' '}
                  <span className="text-[#4CAF50]">
                    {Math.round(calculateGrowth(age, 'fund') / Math.max(1, bankValue) * 10) / 10}x MORE
                  </span>{' '}
                  than bank!
                </p>
                <p className="text-gray-600 font-semibold mt-1">
                  This is the MAGIC of compounding — interest on interest! 🌱
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Compounding explainer */}
        <motion.div
          className="game-card p-6 bg-gradient-to-br from-green-50 to-yellow-50 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-fredoka text-2xl text-center mb-4">
            🔮 The Compounding Secret!
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { emoji: '🌱', year: 'Year 1', value: '₹6,000', note: 'You invested ₹6,000' },
              { emoji: '🌳', year: 'Year 10', value: '₹1.1 Lakh', note: '₹60k invested → ₹1.1L' },
              { emoji: '🌲', year: 'Year 25', value: '₹9.5 Lakh', note: '₹1.5L invested → ₹9.5L!' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="text-center bg-white rounded-2xl p-4 border-2 border-green-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="text-5xl mb-2">{item.emoji}</div>
                <div className="font-fredoka text-lg text-gray-500">{item.year}</div>
                <div className="font-fredoka text-2xl text-[#4CAF50]">{item.value}</div>
                <div className="text-xs text-gray-400 mt-1">{item.note}</div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-4">
            <p className="font-fredoka text-xl text-[#FF6B35]">
              💡 Same ₹500/month → 25x more growth!
            </p>
          </div>
        </motion.div>

        {choice && !completed && (
          <div className="text-center">
            <motion.button
              className="fun-btn bg-[#4CAF50] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
              onClick={() => { setCompleted(true); onComplete() }}
              whileHover={{ scale: 1.05 }}
            >
              🔥 Learn about Inflation! →
            </motion.button>
          </div>
        )}

        {completed && (
          <motion.div
            className="game-card p-6 bg-green-50 text-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="text-6xl mb-3">🌲</div>
            <h3 className="font-fredoka text-3xl text-[#4CAF50]">World 5 Complete!</h3>
            <p className="text-gray-600 font-semibold">You mastered SIPs & Compounding! 💰</p>
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
