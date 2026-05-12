import { motion } from 'framer-motion'

export default function HeroScreen({ onStart }) {
  return (
    <section className="min-h-screen bg-[#FFF8EE] flex items-center justify-center pt-16 px-6">
      <div className="text-center max-w-3xl mx-auto">
        {/* Character */}
        <motion.div
          className="text-9xl mb-6 inline-block"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          👦
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1
            className="font-fredoka text-7xl md:text-9xl leading-tight mb-4"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FFD700, #4CAF50)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Vifinity
          </h1>
          <p className="font-nunito text-xl md:text-2xl text-gray-600 font-semibold mb-2">
            Learn investing through{' '}
            <span className="text-[#FF6B35]">play</span> and{' '}
            <span className="text-[#4CAF50]">experimentation</span>
          </p>
          <p className="text-gray-400 text-base mb-10">
            For students of classes 6–10 · 8 interactive worlds
          </p>
        </motion.div>

        {/* Feature pills */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {[
            { label: '8 Worlds', emoji: '🌍' },
            { label: 'Mini-Games', emoji: '🎮' },
            { label: 'Simulations', emoji: '⚡' },
            { label: 'No Boring Charts', emoji: '🚫' },
          ].map((item) => (
            <div
              key={item.label}
              className="game-card px-5 py-2.5 flex items-center gap-2"
            >
              <span>{item.emoji}</span>
              <span className="font-bold text-gray-700 text-sm">{item.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          onClick={onStart}
          className="fun-btn bg-[#FF6B35] text-white font-fredoka text-2xl px-12 py-5 rounded-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Start Adventure! 🎮
        </motion.button>

        <motion.p
          className="mt-4 text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Free · No sign-up needed
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 text-sm flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span>Scroll to explore</span>
        <span>👇</span>
      </motion.div>
    </section>
  )
}
