import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function World2Shares({ onComplete }) {
  const [numShares, setNumShares] = useState(100000)
  const [userShares, setUserShares] = useState(100)
  const [revealed, setRevealed] = useState(false)
  const [completed, setCompleted] = useState(false)

  const companyValue = 10000000 // ₹1 crore
  const sharePrice = Math.round(companyValue / numShares)
  const ownershipPct = ((userShares / numShares) * 100).toFixed(4)
  const holdingValue = userShares * sharePrice

  const tiles = Math.min(numShares, 400)
  const tileRows = Math.ceil(tiles / 20)

  return (
    <section className="world-bg-2 py-20 px-4 relative overflow-hidden min-h-screen">
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#7C3AED] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 2
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          Turn Ownership into Shares! 📊
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Shares • Stock Price • Ownership %
        </p>
      </motion.div>

      <div className="max-w-5xl mx-auto">
        {/* Story */}
        <motion.div
          className="game-card p-8 mb-10 bg-purple-50"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <motion.div
              className="text-7xl"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              👦✨
            </motion.div>
            <div className="flex-1">
              <div className="speech-bubble">
                <p className="font-fredoka text-xl md:text-2xl">
                  "My company is famous now! Many people want to invest.<br/>
                  But buying the WHOLE company is too expensive!<br/>
                  What if I divide it into tiny pieces?" 🤔
                </p>
              </div>
              <div className="mt-6 p-4 bg-yellow-100 rounded-2xl border-2 border-yellow-300">
                <p className="font-fredoka text-xl">
                  💡 Each tiny piece = <span className="text-[#FF6B35]">1 SHARE</span>
                </p>
                <p className="text-gray-600 font-semibold mt-1">
                  The company was divided into many tiny pieces so ANYONE can own a part!
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Visual transformation */}
        {!revealed ? (
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {/* Big company block */}
              <motion.div
                className="w-40 h-40 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl flex items-center justify-center text-white font-fredoka text-center cursor-pointer border-4 border-orange-700 shadow-xl"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div>
                  <div className="text-4xl mb-1">🏭</div>
                  <div>₹1 Crore<br/>Company</div>
                </div>
              </motion.div>

              <motion.div
                className="text-5xl font-fredoka"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                ➡️
              </motion.div>

              <motion.button
                className="fun-btn bg-[#7C3AED] text-white font-fredoka px-8 py-4 rounded-2xl text-xl"
                onClick={() => setRevealed(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ✨ Divide into Shares!
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            {/* Share tiles visualization */}
            <div className="game-card p-6 mb-8">
              <h3 className="font-fredoka text-2xl text-center mb-4">
                🎨 The company divided into {numShares.toLocaleString()} shares!
              </h3>
              <div className="flex flex-wrap gap-0.5 justify-center mb-4 max-h-[200px] overflow-hidden">
                {Array.from({ length: Math.min(tiles, 300) }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-sm"
                    style={{
                      background: i < Math.min(userShares * (300 / numShares), 300)
                        ? '#FF6B35'
                        : `hsl(${(i * 7) % 360}, 60%, 70%)`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.002, duration: 0.2 }}
                  />
                ))}
                {tiles > 300 && (
                  <div className="text-gray-400 text-sm mt-2 w-full text-center">
                    ... and {(numShares - 300).toLocaleString()} more
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 justify-center text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded-sm bg-[#FF6B35]" />
                  <span className="font-bold">Your shares ({userShares})</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded-sm bg-blue-300" />
                  <span className="font-bold">Others' shares</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Interactive sliders */}
        {revealed && (
          <motion.div
            className="grid md:grid-cols-2 gap-6 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Share count slider */}
            <div className="game-card p-6">
              <h3 className="font-fredoka text-xl mb-4">
                ⚙️ Change number of shares
              </h3>
              <input
                type="range"
                min="1000"
                max="1000000"
                step="1000"
                value={numShares}
                onChange={e => {
                  setNumShares(Number(e.target.value))
                  setUserShares(prev => Math.min(prev, Number(e.target.value)))
                }}
                className="w-full mb-4"
              />
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-purple-50 rounded-2xl p-3 text-center border-2 border-purple-200">
                  <div className="font-fredoka text-2xl text-[#7C3AED]">
                    {numShares.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-gray-500">Total Shares</div>
                </div>
                <div className="bg-orange-50 rounded-2xl p-3 text-center border-2 border-orange-200">
                  <div className="font-fredoka text-2xl text-[#FF6B35]">
                    ₹{sharePrice.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-gray-500">Price per Share</div>
                </div>
              </div>
            </div>

            {/* Your shares slider */}
            <div className="game-card p-6">
              <h3 className="font-fredoka text-xl mb-4">
                🛒 How many shares do YOU buy?
              </h3>
              <input
                type="range"
                min="1"
                max={Math.min(numShares, 10000)}
                value={userShares}
                onChange={e => setUserShares(Number(e.target.value))}
                className="w-full mb-4"
              />
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-50 rounded-2xl p-3 text-center border-2 border-green-200">
                  <div className="font-fredoka text-2xl text-[#4CAF50]">
                    {ownershipPct}%
                  </div>
                  <div className="text-xs font-bold text-gray-500">You Own</div>
                </div>
                <div className="bg-yellow-50 rounded-2xl p-3 text-center border-2 border-yellow-200">
                  <div className="font-fredoka text-2xl text-yellow-600">
                    ₹{holdingValue.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-gray-500">Your Value</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Key insight box */}
        {revealed && (
          <motion.div
            className="game-card p-6 bg-gradient-to-br from-purple-50 to-pink-50 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="font-fredoka text-2xl text-center mb-4">🧠 The Magic Formula</h3>
            <div className="flex flex-wrap items-center justify-center gap-4 text-center">
              <div className="bg-white rounded-2xl p-4 border-2 border-purple-200 shadow">
                <div className="text-3xl mb-1">🏭</div>
                <div className="font-fredoka text-lg">Company Value</div>
                <div className="text-gray-500 font-bold">₹1 Crore</div>
              </div>
              <div className="font-fredoka text-3xl">÷</div>
              <div className="bg-white rounded-2xl p-4 border-2 border-purple-200 shadow">
                <div className="text-3xl mb-1">📊</div>
                <div className="font-fredoka text-lg">Total Shares</div>
                <div className="text-gray-500 font-bold">{numShares.toLocaleString()}</div>
              </div>
              <div className="font-fredoka text-3xl">=</div>
              <div className="bg-[#7C3AED] text-white rounded-2xl p-4 shadow-lg">
                <div className="text-3xl mb-1">💰</div>
                <div className="font-fredoka text-lg">Share Price</div>
                <div className="font-bold">₹{sharePrice.toLocaleString()}</div>
              </div>
            </div>

            <div className="mt-6 text-center p-4 bg-yellow-100 rounded-2xl border-2 border-yellow-300">
              <p className="font-fredoka text-xl">
                🎯 More shares = Cheaper price each = More people can buy!
              </p>
            </div>
          </motion.div>
        )}

        {revealed && !completed && (
          <motion.div className="text-center">
            <motion.button
              className="fun-btn bg-[#7C3AED] text-white font-fredoka text-xl px-10 py-4 rounded-2xl"
              onClick={() => { setCompleted(true); onComplete() }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🎉 I understand Shares! Continue →
            </motion.button>
          </motion.div>
        )}

        {completed && (
          <motion.div
            className="game-card p-6 bg-purple-50 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' }}
          >
            <div className="text-6xl mb-3">🎊</div>
            <h3 className="font-fredoka text-3xl text-[#7C3AED]">World 2 Complete!</h3>
            <p className="text-gray-600 font-semibold mt-2">You mastered Shares & Stock Pricing! 📊</p>
          </motion.div>
        )}
      </div>

      <div className="world-divider mt-20" />
    </section>
  )
}
