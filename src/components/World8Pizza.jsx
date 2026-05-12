import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PIZZA_SHOPS = [
  { id: 'a', name: "Mario's", emoji: '🍕', color: '#FF6B35' },
  { id: 'b', name: "Raj's", emoji: '🍕', color: '#7C3AED' },
  { id: 'c', name: "Sneha's", emoji: '🍕', color: '#4CAF50' },
  { id: 'd', name: "Khan's", emoji: '🍕', color: '#EF4444' },
]

const SLICES_PER_PIZZA = 8

export default function World8Pizza({ onComplete }) {
  const [phase, setPhase] = useState('pizza') // pizza | mutual | learn | done
  const [selectedSlices, setSelectedSlices] = useState([])
  const [selectedShop, setSelectedShop] = useState(null)
  const [completed, setCompleted] = useState(false)

  const toggleSlice = (sliceIdx) => {
    setSelectedSlices(prev =>
      prev.includes(sliceIdx)
        ? prev.filter(s => s !== sliceIdx)
        : [...prev, sliceIdx]
    )
  }

  return (
    <section className="world-bg-8 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#FF6B35] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 8 — FINALE
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          The Pizza Masterclass! 🍕
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          The tastiest way to understand everything!
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Pizza = Company */}
        {phase === 'pizza' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="game-card p-8 mb-8 bg-orange-50">
              <h3 className="font-fredoka text-2xl text-center mb-6">
                🍕 A Pizza = A Company!
              </h3>

              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Pizza visual */}
                <div className="relative w-56 h-56 mx-auto">
                  <svg viewBox="-1 -1 2 2" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                    {Array.from({ length: SLICES_PER_PIZZA }).map((_, i) => {
                      const startAngle = (i / SLICES_PER_PIZZA) * Math.PI * 2
                      const endAngle = ((i + 1) / SLICES_PER_PIZZA) * Math.PI * 2
                      const x1 = Math.cos(startAngle) * 0.95
                      const y1 = Math.sin(startAngle) * 0.95
                      const x2 = Math.cos(endAngle) * 0.95
                      const y2 = Math.sin(endAngle) * 0.95
                      const isSelected = selectedSlices.includes(i)
                      const hue = (i / SLICES_PER_PIZZA) * 360

                      return (
                        <motion.path
                          key={i}
                          d={`M0,0 L${x1},${y1} A0.95,0.95 0 0,1 ${x2},${y2} Z`}
                          fill={isSelected ? `hsl(${hue},70%,55%)` : `hsl(${hue},40%,80%)`}
                          stroke="white"
                          strokeWidth="0.04"
                          style={{ cursor: 'pointer' }}
                          onClick={() => toggleSlice(i)}
                          whileHover={{ scale: 1.05 }}
                          animate={isSelected ? { scale: 1.08 } : { scale: 1 }}
                        />
                      )
                    })}
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-4xl pointer-events-none">
                    🍕
                  </div>
                </div>

                <div className="flex-1">
                  <div className="space-y-4">
                    <div className="bg-white rounded-2xl p-4 border-2 border-orange-200">
                      <p className="font-fredoka text-xl">🍕 Whole Pizza = Company</p>
                      <p className="text-gray-600 font-semibold">Worth ₹800 (the whole company)</p>
                    </div>
                    <div className="bg-white rounded-2xl p-4 border-2 border-orange-200">
                      <p className="font-fredoka text-xl">🍕÷8 = One Slice = One Share</p>
                      <p className="text-gray-600 font-semibold">₹100 per slice (per share)</p>
                    </div>
                    <div className="bg-orange-100 rounded-2xl p-4 border-2 border-orange-300">
                      <p className="font-fredoka text-xl text-[#FF6B35]">
                        You own {selectedSlices.length} slices = {Math.round(selectedSlices.length / 8 * 100)}% of the company!
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-gray-400 text-sm">
                    👆 Tap pizza slices to "buy shares"!
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                className="fun-btn bg-[#FF6B35] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
                onClick={() => setPhase('mutual')}
                whileHover={{ scale: 1.05 }}
              >
                🏪 Now what about Mutual Funds? →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Mutual Fund = Pizza Expert */}
        {phase === 'mutual' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="game-card p-8 mb-8 bg-green-50">
              <h3 className="font-fredoka text-2xl text-center mb-6">
                🧑‍🍳 The Pizza Expert!
              </h3>

              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <motion.div
                  className="text-7xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🧑‍🍳
                </motion.div>
                <div className="speech-bubble flex-1">
                  <p className="font-fredoka text-lg">
                    "You don't know which pizza shop has the best pizza?<br/>
                    Don't worry! Give me your money and I'll taste ALL shops<br/>
                    and buy the BEST slices for you!" 🍕✨
                  </p>
                </div>
              </div>

              <p className="font-fredoka text-xl text-center mb-6 text-gray-700">
                Which pizza shops should our expert buy from?
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {PIZZA_SHOPS.map(shop => (
                  <motion.button
                    key={shop.id}
                    onClick={() => setSelectedShop(shop.id === selectedShop ? null : shop.id)}
                    className={`p-4 rounded-2xl border-3 text-center transition-all ${
                      selectedShop === shop.id
                        ? 'ring-4 scale-105'
                        : 'hover:scale-102'
                    }`}
                    style={{
                      borderColor: shop.color,
                      background: selectedShop === shop.id ? `${shop.color}25` : 'white',
                      ringColor: shop.color,
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="text-4xl mb-2">{shop.emoji}</div>
                    <div className="font-fredoka text-lg" style={{ color: shop.color }}>
                      {shop.name}
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="bg-yellow-100 rounded-2xl p-4 border-2 border-yellow-300 text-center">
                <p className="font-fredoka text-xl">
                  💡 The expert buys from ALL shops! = <span className="text-[#FF6B35]">Diversification!</span>
                </p>
                <p className="text-gray-600 font-semibold mt-1">
                  If one pizza shop goes bad, others are still tasty! 🍕🍕🍕
                </p>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                className="fun-btn bg-[#4CAF50] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
                onClick={() => setPhase('learn')}
                whileHover={{ scale: 1.05 }}
              >
                🎓 See what I learned! →
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Final learnings */}
        {phase === 'learn' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="game-card p-8 mb-8 bg-gradient-to-br from-yellow-50 to-orange-50">
              <div className="text-center mb-8">
                <motion.div
                  className="text-7xl mb-4"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🍕🎉🍕
                </motion.div>
                <h3 className="font-fredoka text-3xl">The Pizza Summary!</h3>
              </div>

              <div className="space-y-4">
                {[
                  {
                    emoji: '🍕',
                    title: 'Pizza = Company',
                    desc: 'A business that creates products or services',
                    color: '#FF6B35',
                  },
                  {
                    emoji: '🍕÷8',
                    title: 'Pizza Slice = Share',
                    desc: 'Owning 1 slice = owning a tiny part of the company',
                    color: '#7C3AED',
                  },
                  {
                    emoji: '🧑‍🍳',
                    title: 'Pizza Expert = Fund Manager',
                    desc: 'Expert who knows which "pizzas" (companies) are best',
                    color: '#4CAF50',
                  },
                  {
                    emoji: '🍕🍕🍕',
                    title: 'Slices from MANY shops = Mutual Fund',
                    desc: 'Spread money across many companies for safety!',
                    color: '#EF4444',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4 bg-white rounded-2xl p-4 border-2"
                    style={{ borderColor: item.color }}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                  >
                    <div className="text-4xl">{item.emoji}</div>
                    <div>
                      <div className="font-fredoka text-xl" style={{ color: item.color }}>
                        {item.title}
                      </div>
                      <div className="text-gray-600 font-semibold">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Friends eating pizza */}
            <motion.div
              className="game-card p-6 bg-amber-50 text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="flex justify-center gap-4 text-5xl mb-4">
                {['👦', '👧', '🧒', '👩', '👱'].map((e, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {e}
                  </motion.span>
                ))}
              </div>
              <p className="font-fredoka text-xl text-gray-700">
                Aarav and friends sit together, sharing pizza & knowledge! 🎉
              </p>
            </motion.div>

            {!completed && (
              <div className="text-center">
                <motion.button
                  className="fun-btn bg-gradient-to-r from-[#FF6B35] to-[#FFD700] text-white font-fredoka text-2xl px-12 py-5 rounded-3xl"
                  onClick={() => { setCompleted(true); onComplete(); setPhase('done') }}
                  whileHover={{ scale: 1.05 }}
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  🚀 Complete My Adventure!
                </motion.button>
              </div>
            )}
          </motion.div>
        )}

        {phase === 'done' && (
          <motion.div
            className="game-card p-8 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="text-8xl mb-4">🎊</div>
            <h3 className="font-fredoka text-4xl text-[#FF6B35]">World 8 Complete!</h3>
            <p className="font-fredoka text-2xl mt-2 text-gray-600">
              Scroll down to claim your certificate! 🏆
            </p>
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
