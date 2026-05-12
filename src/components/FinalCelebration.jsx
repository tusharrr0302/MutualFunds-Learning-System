import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CONFETTI_COLORS = ['#FF6B35', '#FFD700', '#4CAF50', '#7C3AED', '#EF4444', '#3B82F6', '#FF69B4']
const LEARNING_CARDS = [
  { emoji: '📊', title: 'Shares', desc: 'Tiny ownership pieces in companies', color: '#7C3AED' },
  { emoji: '🏦', title: 'Mutual Funds', desc: 'Experts invest your money wisely', color: '#4CAF50' },
  { emoji: '🧺', title: 'Diversification', desc: "Don't put all eggs in one basket", color: '#FF6B35' },
  { emoji: '💰', title: 'SIP', desc: 'Invest small amounts every month', color: '#3B82F6' },
  { emoji: '⏰', title: 'Long-term', desc: 'Patience = wealth growth', color: '#EF4444' },
  { emoji: '🔥', title: 'Inflation', desc: 'Invest to beat rising prices', color: '#FFD700' },
  { emoji: '😌', title: 'Stay Calm', desc: 'Never panic-sell in a crash', color: '#FF69B4' },
  { emoji: '🍕', title: 'Shares = Slices', desc: 'Every company is a pizza!', color: '#4CAF50' },
]

function ConfettiPiece({ x, color, delay, duration }) {
  return (
    <motion.div
      className="fixed pointer-events-none z-40 text-2xl"
      style={{ left: `${x}%`, top: '-5%' }}
      initial={{ y: 0, opacity: 1, rotate: 0 }}
      animate={{
        y: '120vh',
        opacity: [1, 1, 0],
        rotate: Math.random() * 720 - 360,
      }}
      transition={{ duration, delay, ease: 'linear' }}
    >
      {['🎉', '⭐', '🎊', '💫', '✨', '🪙'][Math.floor(Math.random() * 6)]}
    </motion.div>
  )
}

export default function FinalCelebration({ completedWorlds, totalWorlds }) {
  const [confetti, setConfetti] = useState([])
  const [celebrating, setCelebrating] = useState(false)
  const isComplete = completedWorlds.size >= totalWorlds

  useEffect(() => {
    if (isComplete && !celebrating) {
      setCelebrating(true)
      const pieces = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 3,
      }))
      setConfetti(pieces)
    }
  }, [isComplete])

  return (
    <section className="py-20 px-4 relative overflow-hidden min-h-screen flex items-center justify-center bg-[#FFF8EE]">
      {/* Confetti */}
      <AnimatePresence>
        {confetti.map(piece => (
          <ConfettiPiece key={piece.id} {...piece} />
        ))}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto w-full">
        {/* Hero celebration */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring' }}
        >
          <motion.div
            className="text-9xl mb-6 inline-block"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🏆
          </motion.div>

          <h2 className="font-fredoka text-5xl md:text-7xl mb-4" style={{
            background: 'linear-gradient(135deg, #FF6B35, #FFD700, #4CAF50, #7C3AED)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Adventure Complete!
          </h2>

          <motion.div
            className="font-fredoka text-3xl md:text-4xl text-gray-700 mb-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚀 You completed the Vifinity adventure!
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="bg-white rounded-full px-6 py-3 border-2 border-orange-200 font-bold text-gray-600">
              {completedWorlds.size}/{totalWorlds} worlds completed
            </div>
            <div className="bg-[#FF6B35] text-white rounded-full px-6 py-3 font-fredoka text-lg">
              {isComplete ? '🎓 Finance Expert!' : '🌱 Keep exploring!'}
            </div>
          </div>
        </motion.div>

        {/* Characters celebrating */}
        <motion.div
          className="flex justify-center gap-4 md:gap-8 text-5xl md:text-7xl mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {['👦', '👧', '🧒', '👩', '👱', '🧑‍💼'].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{
                y: [0, -20, 0],
                rotate: [0, i % 2 === 0 ? 10 : -10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>

        {/* Learning cards */}
        <div className="mb-12">
          <h3 className="font-fredoka text-3xl text-center mb-8 text-gray-800">
            📚 What you've learned:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {LEARNING_CARDS.map((card, i) => (
              <motion.div
                key={i}
                className="game-card p-5 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: Math.random() > 0.5 ? 1 : -1 }}
              >
                <div className="text-4xl mb-2">{card.emoji}</div>
                <div className="font-fredoka text-lg" style={{ color: card.color }}>
                  {card.title}
                </div>
                <div className="text-xs text-gray-500 font-semibold mt-1 leading-tight">
                  {card.desc}
                </div>
                <div className="mt-2 text-green-500 text-lg">✅</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificate */}
        <motion.div
          className="game-card p-8 md:p-12 text-center relative overflow-hidden mb-8"
          style={{ background: 'linear-gradient(135deg, #FFF8EE, #FFF0D6)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {/* Decorative corners */}
          <div className="absolute top-3 left-3 text-4xl opacity-30">🌟</div>
          <div className="absolute top-3 right-3 text-4xl opacity-30">🌟</div>
          <div className="absolute bottom-3 left-3 text-4xl opacity-30">🌟</div>
          <div className="absolute bottom-3 right-3 text-4xl opacity-30">🌟</div>

          <div className="text-5xl mb-4">🎓</div>
          <div className="font-fredoka text-sm text-gray-400 mb-2 uppercase tracking-widest">
            Certificate of Completion
          </div>
          <h3 className="font-fredoka text-4xl md:text-5xl text-[#FF6B35] mb-4">
            Junior Finance Explorer
          </h3>
          <p className="font-nunito text-lg text-gray-600 font-semibold mb-6 max-w-lg mx-auto">
            Has completed the Vifinity Finance course and understands
            Stocks, Mutual Funds, Diversification, SIPs, and Long-term Investing.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            {['Shares', 'Mutual Funds', 'SIP', 'Diversification', 'Compounding', 'Inflation', 'Market Patience'].map(skill => (
              <span key={skill} className="bg-[#FF6B35] text-white rounded-full px-4 py-1 font-bold text-sm">
                ✅ {skill}
              </span>
            ))}
          </div>

          <div className="font-fredoka text-2xl text-gray-400">
            — Vifinity 🚀
          </div>
        </motion.div>

        {/* Final message */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="speech-bubble inline-block max-w-2xl mx-auto mb-8">
            <p className="font-fredoka text-2xl">
              🚀 "The best time to start investing was yesterday. The second best time is TODAY!"
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
