import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const INVESTORS = [
  { id: 'raj', name: 'Uncle Raj', emoji: '👨‍💼', amount: 3000000, color: '#FF6B35', max: 50 },
  { id: 'siya', name: 'Aunt Siya', emoji: '👩‍💼', amount: 1000000, color: '#7C3AED', max: 20 },
  { id: 'kabir', name: 'Kabir', emoji: '🧑', amount: 500000, color: '#4CAF50', max: 10 },
  { id: 'priya', name: 'Priya', emoji: '👧', amount: 200000, color: '#FFD700', max: 5 },
  { id: 'you', name: 'You!', emoji: '⭐', amount: 300000, color: '#EF4444', max: 5 },
]

const TOTAL_TARGET = 10000000 // 1 crore

const QUIZ_QUESTIONS = [
  {
    question: 'Who owns the BIGGEST part of the company?',
    options: ['Aunt Siya', 'Uncle Raj', 'Kabir', 'Priya'],
    correct: 1,
    explanation: 'Uncle Raj invested the most (₹30L), so he owns the biggest slice! 🎉',
  },
  {
    question: 'If the company earns ₹1 lakh profit, who earns the MOST?',
    options: ['Kabir', 'You!', 'Uncle Raj', 'Aunt Siya'],
    correct: 2,
    explanation: 'Uncle Raj has the most ownership, so he gets the biggest share of profits! 💰',
  },
]

export default function World1Ownership({ onComplete }) {
  const [investments, setInvestments] = useState({})
  const [dragging, setDragging] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [quizPhase, setQuizPhase] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizDone, setQuizDone] = useState(false)
  const [floatingCoins, setFloatingCoins] = useState([])

  const totalInvested = Object.values(investments).reduce((a, b) => a + b, 0)
  const progress = Math.min((totalInvested / TOTAL_TARGET) * 100, 100)
  const isComplete = totalInvested >= TOTAL_TARGET

  const handleDrop = useCallback((investorId) => {
    const investor = INVESTORS.find(i => i.id === investorId)
    if (!investor) return
    if (investments[investorId]) return // already invested

    setInvestments(prev => ({ ...prev, [investorId]: investor.amount }))
    setIsDragOver(false)

    // Floating coin animation
    const coin = { id: Date.now(), x: Math.random() * 60 + 20 }
    setFloatingCoins(prev => [...prev, coin])
    setTimeout(() => setFloatingCoins(prev => prev.filter(c => c.id !== coin.id)), 1500)
  }, [investments])

  const removeInvestor = (id) => {
    setInvestments(prev => {
      const copy = { ...prev }
      delete copy[id]
      return copy
    })
  }

  const handleAnswer = (index) => {
    setSelectedAnswer(index)
    setTimeout(() => {
      if (quizIndex < QUIZ_QUESTIONS.length - 1) {
        setQuizIndex(prev => prev + 1)
        setSelectedAnswer(null)
      } else {
        setQuizDone(true)
        onComplete()
      }
    }, 2000)
  }

  const currentQ = QUIZ_QUESTIONS[quizIndex]
  const totalForOwnership = Object.values(investments).reduce((a, b) => a + b, 0) || 1

  return (
    <section className="world-bg-1 py-20 px-4 relative overflow-hidden min-h-screen">
      {/* World label */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="inline-block bg-[#FF6B35] text-white font-fredoka text-sm px-6 py-2 rounded-full mb-4">
          🌍 WORLD 1
        </div>
        <h2 className="font-fredoka text-4xl md:text-6xl text-[#1a1a1a]">
          Aarav Builds a Toy Company! 🏭
        </h2>
        <p className="text-gray-500 mt-3 text-lg font-semibold">
          Learn: Ownership • Equity • Stakeholders
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        {/* Story panel */}
        <motion.div
          className="game-card p-8 mb-10 bg-amber-50"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <motion.div
              className="text-8xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              👦
            </motion.div>
            <div className="flex-1">
              <div className="speech-bubble mb-6">
                <p className="font-poppins text-2xl px-4 mt-2 text-color-[#FF6B35]">
                  "I want to build the BIGGEST toy company in World!"
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <div className="bg-red-100 rounded-2xl p-4 text-center border-2 border-red-300">
                  <div className="font-fredoka text-3xl text-red-500">₹1 Crore</div>
                  <div className="text-sm text-red-400 font-bold">needed 💸</div>
                </div>
                <div className="text-3xl">vs</div>
                <div className="bg-green-100 rounded-2xl p-4 text-center border-2 border-green-300">
                  <div className="font-fredoka text-3xl text-green-500">₹0</div>
                  <div className="text-sm text-green-400 font-bold">Aarav has 😅</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* The big insight */}
        <motion.div
          className="text-center mb-10 p-6 rounded-3xl bg-gradient-to-r from-orange-100 to-yellow-100 border-3 border-orange-200"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-fredoka text-2xl md:text-3xl text-gray-800">
            💡 "What if friends and family help?"
          </p>
          <p className="text-gray-600 mt-2 font-semibold text-lg">
            When people give money to help build a company, they become <span className="text-[#FF6B35] font-bold">tiny owners</span> of it!
          </p>
        </motion.div>

        {!quizPhase ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Investors panel */}
            <div>
              <h3 className="font-fredoka text-2xl mb-4 text-center">
                🧲 Drag investors into the company machine!
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {INVESTORS.map((investor) => {
                  const invested = !!investments[investor.id]
                  return (
                    <motion.div
                      key={investor.id}
                      className={`game-card p-4 flex items-center gap-4 cursor-grab active:cursor-grabbing ${
                        invested ? 'opacity-40' : ''
                      }`}
                      draggable={!invested}
                      onDragStart={() => setDragging(investor.id)}
                      onDragEnd={() => setDragging(null)}
                      whileHover={!invested ? { scale: 1.02 } : {}}
                      whileTap={!invested ? { scale: 0.98 } : {}}
                      style={{ borderLeft: `6px solid ${investor.color}` }}
                    >
                      <span className="text-4xl">{investor.emoji}</span>
                      <div className="flex-1">
                        <div className="font-fredoka text-xl">{investor.name}</div>
                        <div className="font-bold text-gray-500">
                          ₹{(investor.amount / 100000).toFixed(0)} Lakh
                        </div>
                      </div>
                      {invested ? (
                        <span className="text-green-500 font-bold text-xl">✅ Invested!</span>
                      ) : (
                        <motion.button
                          className="fun-btn bg-white px-4 py-2 rounded-xl text-sm font-bold"
                          style={{ background: investor.color, color: 'white' }}
                          onClick={() => handleDrop(investor.id)}
                          whileTap={{ scale: 0.9 }}
                        >
                          Add! 💰
                        </motion.button>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Company machine / drop zone */}
            <div>
              <h3 className="font-fredoka text-2xl mb-4 text-center">
                🏭 Aarav's Toy Company
              </h3>

              {/* Drop zone */}
              <motion.div
                className={`drop-zone min-h-[200px] rounded-3xl p-6 mb-6 flex flex-col items-center justify-center relative overflow-hidden ${
                  isDragOver ? 'drag-over' : ''
                }`}
                onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={(e) => { e.preventDefault(); if (dragging) handleDrop(dragging) }}
              >
                {/* Factory visual */}
                <motion.div
                  className="text-center"
                  animate={{ scale: 0.9 + (progress / 100) * 0.3 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-7xl mb-2">
                    {progress < 30 ? '🏗️' : progress < 70 ? '🏭' : '🏙️'}
                  </div>
                  <div className="font-fredoka text-lg text-gray-500">
                    {progress < 30 ? 'Under Construction...' :
                     progress < 70 ? 'Growing!' :
                     isComplete ? '🎉 Complete!' : 'Almost there!'}
                  </div>
                </motion.div>

                {/* Floating coins */}
                <AnimatePresence>
                  {floatingCoins.map(coin => (
                    <motion.div
                      key={coin.id}
                      className="absolute text-2xl pointer-events-none"
                      style={{ left: `${coin.x}%`, bottom: '20%' }}
                      initial={{ opacity: 1, y: 0 }}
                      animate={{ opacity: 0, y: -80 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5 }}
                    >
                      🪙
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Progress bar */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-gray-600">Money raised</span>
                  <span className="font-fredoka text-lg text-[#FF6B35]">
                    ₹{(totalInvested / 100000).toFixed(0)}L / ₹100L
                  </span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Ownership visualization */}
              {Object.keys(investments).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h4 className="font-fredoka text-xl mb-3 text-center">🎨 Ownership Breakdown</h4>
                  <div className="rounded-2xl overflow-hidden h-14 flex border-3 border-gray-800 shadow-lg">
                    {INVESTORS.filter(inv => investments[inv.id]).map(inv => {
                      const pct = (investments[inv.id] / totalForOwnership) * 100
                      return (
                        <motion.div
                          key={inv.id}
                          className="flex items-center justify-center text-white font-bold text-xs relative overflow-hidden"
                          style={{ width: `${pct}%`, background: inv.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          title={`${inv.name}: ${pct.toFixed(0)}%`}
                        >
                          <span className="truncate px-1">{inv.emoji} {pct.toFixed(0)}%</span>
                        </motion.div>
                      )
                    })}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {INVESTORS.filter(inv => investments[inv.id]).map(inv => {
                      const pct = ((investments[inv.id] / totalForOwnership) * 100).toFixed(1)
                      return (
                        <div key={inv.id} className="flex items-center gap-1 text-xs font-bold">
                          <div className="w-3 h-3 rounded-sm" style={{ background: inv.color }} />
                          {inv.name}: {pct}%
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}

              {/* Complete button */}
              {isComplete && !quizPhase && (
                <motion.button
                  className="fun-btn w-full mt-6 bg-[#4CAF50] text-white font-fredoka text-xl py-4 rounded-2xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                  onClick={() => setQuizPhase(true)}
                  whileHover={{ scale: 1.02 }}
                >
                  🎉 Company funded! Take the Quiz →
                </motion.button>
              )}
            </div>
          </div>
        ) : (
          /* Quiz Phase */
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {!quizDone ? (
              <div className="game-card p-8">
                <div className="text-center mb-6">
                  <div className="inline-block bg-purple-100 text-purple-700 font-bold px-4 py-2 rounded-full text-sm mb-4">
                    Quiz {quizIndex + 1} of {QUIZ_QUESTIONS.length}
                  </div>
                  <h3 className="font-fredoka text-2xl md:text-3xl">{currentQ.question}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {currentQ.options.map((opt, i) => {
                    let bgClass = 'bg-white hover:bg-orange-50'
                    if (selectedAnswer !== null) {
                      if (i === currentQ.correct) bgClass = 'bg-green-100 border-green-500'
                      else if (i === selectedAnswer && i !== currentQ.correct) bgClass = 'bg-red-100 border-red-500'
                    }
                    return (
                      <motion.button
                        key={i}
                        onClick={() => selectedAnswer === null && handleAnswer(i)}
                        className={`fun-btn p-4 rounded-2xl text-center font-bold text-lg ${bgClass}`}
                        whileHover={selectedAnswer === null ? { scale: 1.03 } : {}}
                        whileTap={selectedAnswer === null ? { scale: 0.97 } : {}}
                        animate={selectedAnswer === i && i !== currentQ.correct ? {
                          x: [0, -10, 10, -10, 10, 0]
                        } : {}}
                        transition={{ duration: 0.4 }}
                      >
                        {opt}
                        {selectedAnswer !== null && i === currentQ.correct && ' ✅'}
                        {selectedAnswer === i && i !== currentQ.correct && ' ❌'}
                      </motion.button>
                    )
                  })}
                </div>

                <AnimatePresence>
                  {selectedAnswer !== null && (
                    <motion.div
                      className="mt-6 p-4 rounded-2xl bg-blue-50 border-2 border-blue-200"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="font-bold text-blue-800">{currentQ.explanation}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                className="game-card p-8 text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <div className="text-8xl mb-4">🎉</div>
                <h3 className="font-fredoka text-4xl text-[#FF6B35] mb-4">World 1 Complete!</h3>
                <div className="bg-orange-50 rounded-2xl p-5 mb-6">
                  <p className="font-fredoka text-2xl mb-2">You learned:</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {['🏭 Ownership', '💼 Equity', '👥 Stakeholders'].map(t => (
                      <span key={t} className="bg-white px-4 py-2 rounded-full font-bold text-gray-700 border-2 border-orange-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-500 font-semibold">Scroll down to continue to World 2! 👇</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* World divider */}
      <div className="world-divider mt-20" />
    </section>
  )
}
